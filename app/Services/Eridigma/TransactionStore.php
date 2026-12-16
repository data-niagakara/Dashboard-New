<?php

namespace App\Services\Eridigma;

use App\Services\ProvinceExtractor;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Throwable;

class TransactionStore
{
    public function __construct(private ProvinceExtractor $provinceExtractor) {}

    /** @param list<array<string, mixed>> $records */
    public function upsert(array $records): int
    {
        $now = CarbonImmutable::now('UTC')->toDateTimeString();
        $rows = [];
        $details = [];

        foreach ($records as $record) {
            $invoiceDate = $this->invoiceDate($record['invoiceDate'] ?? null);

            if ($invoiceDate === null || ! isset($record['id'])) {
                continue;
            }

            $rows[] = [
                'source_id' => (string) $record['id'],
                'code' => isset($record['code']) ? mb_substr((string) $record['code'], 0, 128) : null,
                'tracking_no' => isset($record['trackingNo']) ? mb_substr(trim((string) $record['trackingNo']), 0, 255) : null,
                'invoice_date' => $invoiceDate,
                'adv_platform' => isset($record['advPlatform']) ? mb_substr((string) $record['advPlatform'], 0, 100) : null,
                'adv' => isset($record['adv']) ? mb_substr(trim((string) $record['adv']), 0, 255) : null,
                'cs_name' => $this->customerServiceName($record),
                'cs_ro' => array_key_exists('csRo', $record) ? (bool) $record['csRo'] : null,
                'province' => $this->provinceExtractor->extract(
                    is_string($record['billingAddress'] ?? null) ? $record['billingAddress'] : null,
                ),
                'expedition' => isset($record['shipVia']) ? mb_substr(trim((string) $record['shipVia']), 0, 255) : null,
                'status' => mb_substr(trim((string) ($record['status'] ?? 'Unknown')) ?: 'Unknown', 0, 64),
                'return_date' => $this->invoiceDate($record['returnDate'] ?? null),
                'shipping_fee' => is_numeric($record['shippingFee'] ?? null) ? (float) $record['shippingFee'] : null,
                'customer_name' => $this->customerName($record),
                'customer_phone' => $this->customerPhone($record),
                'omset' => is_numeric($record['omset'] ?? null) ? (float) $record['omset'] : null,
                'source_created_at' => $this->sourceTimestamp($record['createdAt'] ?? null),
                'source_updated_at' => $this->sourceTimestamp($record['updatedAt'] ?? null),
                'created_at' => $now,
                'updated_at' => $now,
            ];

            foreach (is_array($record['transactionDetails'] ?? null) ? $record['transactionDetails'] : [] as $index => $detail) {
                if (! is_array($detail)) {
                    continue;
                }

                $product = is_array($detail['product'] ?? null) ? $detail['product'] : [];
                $productName = trim((string) ($product['name'] ?? $detail['productName'] ?? $detail['name'] ?? ''));
                if ($productName === '') {
                    continue;
                }

                $quantity = max(1, (int) ($detail['quantity'] ?? 1));
                $detailOmset = is_numeric($detail['omset'] ?? null)
                    ? (float) $detail['omset']
                    : (is_numeric($detail['unitPrice'] ?? null) ? (float) $detail['unitPrice'] * $quantity : null);

                $details[] = [
                    'source_id' => (string) $record['id'],
                    'source_detail_id' => mb_substr((string) ($detail['id'] ?? $record['id'].'-'.$index), 0, 64),
                    'product_name' => mb_substr($productName, 0, 255),
                    'quantity' => $quantity,
                    'omset' => $detailOmset,
                    'created_at' => $now,
                    'updated_at' => $now,
                ];
            }
        }

        foreach (array_chunk($rows, 500) as $chunk) {
            DB::table('eridigma_transactions')->upsert(
                $chunk,
                ['source_id'],
                ['code', 'tracking_no', 'invoice_date', 'adv_platform', 'adv', 'cs_name', 'cs_ro', 'province', 'expedition', 'status', 'return_date', 'shipping_fee', 'customer_name', 'customer_phone', 'omset', 'source_created_at', 'source_updated_at', 'updated_at'],
            );
        }

        $sourceIds = array_values(array_unique(array_column($details, 'source_id')));
        $transactionIds = [];

        foreach (array_chunk($sourceIds, 500) as $sourceIdChunk) {
            $transactionIds += DB::table('eridigma_transactions')
                ->whereIn('source_id', $sourceIdChunk)
                ->pluck('id', 'source_id')
                ->all();
        }

        $detailRows = [];
        foreach ($details as $detail) {
            $transactionId = $transactionIds[$detail['source_id']] ?? null;
            if ($transactionId === null) {
                continue;
            }

            unset($detail['source_id']);
            $detail['transaction_id'] = $transactionId;
            $detailRows[] = $detail;
        }

        foreach (array_chunk($detailRows, 500) as $chunk) {
            DB::table('eridigma_transaction_details')->upsert(
                $chunk,
                ['source_detail_id'],
                ['transaction_id', 'product_name', 'quantity', 'omset', 'updated_at'],
            );
        }

        return count($rows);
    }

    /** @param array<string, mixed> $record */
    private function customerServiceName(array $record): ?string
    {
        $customerService = is_array($record['customerService'] ?? null) ? $record['customerService'] : [];
        $name = $customerService['name'] ?? null;

        return is_string($name) && trim($name) !== '' ? mb_substr(trim($name), 0, 255) : null;
    }

    /** @param array<string, mixed> $record */
    private function customerName(array $record): ?string
    {
        $customer = is_array($record['customer'] ?? null) ? $record['customer'] : [];
        $name = $customer['name'] ?? null;

        return is_string($name) && trim($name) !== '' ? mb_substr(trim($name), 0, 255) : null;
    }

    /** @param array<string, mixed> $record */
    private function customerPhone(array $record): ?string
    {
        $customer = is_array($record['customer'] ?? null) ? $record['customer'] : [];
        $phone = $customer['phone'] ?? null;

        return is_string($phone) && trim($phone) !== '' ? mb_substr(trim($phone), 0, 64) : null;
    }

    private function invoiceDate(mixed $value): ?string
    {
        $date = (string) $value;

        if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) !== 1) {
            return null;
        }

        [$year, $month, $day] = array_map('intval', explode('-', $date));

        return checkdate($month, $day, $year) ? $date : null;
    }

    private function sourceTimestamp(mixed $value): ?string
    {
        if (! is_string($value) || trim($value) === '') {
            return null;
        }

        try {
            return CarbonImmutable::parse($value)->utc()->toDateTimeString();
        } catch (Throwable) {
            return null;
        }
    }
}
