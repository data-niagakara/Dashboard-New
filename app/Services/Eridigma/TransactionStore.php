<?php

namespace App\Services\Eridigma;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Throwable;

class TransactionStore
{
    /** @param list<array<string, mixed>> $records */
    public function upsert(array $records): int
    {
        $now = CarbonImmutable::now('UTC')->toDateTimeString();
        $rows = [];

        foreach ($records as $record) {
            $invoiceDate = $this->invoiceDate($record['invoiceDate'] ?? null);

            if ($invoiceDate === null || ! isset($record['id'])) {
                continue;
            }

            $rows[] = [
                'source_id' => (string) $record['id'],
                'code' => isset($record['code']) ? mb_substr((string) $record['code'], 0, 128) : null,
                'invoice_date' => $invoiceDate,
                'adv_platform' => isset($record['advPlatform']) ? mb_substr((string) $record['advPlatform'], 0, 100) : null,
                'status' => mb_substr(trim((string) ($record['status'] ?? 'Unknown')) ?: 'Unknown', 0, 64),
                'omset' => is_numeric($record['omset'] ?? null) ? (float) $record['omset'] : null,
                'source_created_at' => $this->sourceTimestamp($record['createdAt'] ?? null),
                'source_updated_at' => $this->sourceTimestamp($record['updatedAt'] ?? null),
                'created_at' => $now,
                'updated_at' => $now,
            ];
        }

        foreach (array_chunk($rows, 500) as $chunk) {
            DB::table('eridigma_transactions')->upsert(
                $chunk,
                ['source_id'],
                ['code', 'invoice_date', 'adv_platform', 'status', 'omset', 'source_created_at', 'source_updated_at', 'updated_at'],
            );
        }

        return count($rows);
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
