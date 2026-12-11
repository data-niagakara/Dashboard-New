<?php

namespace App\Http\Controllers\Api;

use Carbon\CarbonImmutable;
use Illuminate\Database\Query\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardDataController
{
    public function __invoke(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d'],
        ]);

        $now = CarbonImmutable::now('Asia/Jakarta');
        $from = $filters['from'] ?? $now->startOfMonth()->toDateString();
        $to = $filters['to'] ?? $now->toDateString();

        if ($from > $to) {
            return response()->json(['message' => 'Tanggal mulai harus sebelum atau sama dengan tanggal akhir.'], 422);
        }

        $periodQuery = DB::table('eridigma_transactions')->whereBetween('invoice_date', [$from, $to]);
        $successQuery = (clone $periodQuery)->where('status', 'Success');
        $summary = $successQuery
            ->selectRaw('COALESCE(SUM(omset), 0) AS omset, COUNT(*) AS success_orders')
            ->first();

        $omset = (float) ($summary->omset ?? 0);
        $successOrders = (int) ($summary->success_orders ?? 0);
        $platforms = $this->platforms($successQuery, $omset);
        $statuses = $this->statuses((clone $periodQuery));
        $transactions = $this->recentTransactions((clone $periodQuery));
        $recordsInRange = (clone $periodQuery)->count();
        $lastSyncedAt = DB::table('eridigma_sync_runs')
            ->where('status', 'completed')
            ->max('finished_at');

        return response()->json([
            'data' => [
                'summary' => [
                    'omset' => $omset,
                    'success_orders' => $successOrders,
                    'aov' => $successOrders > 0 ? $omset / $successOrders : 0,
                ],
                'platforms' => $platforms,
                'statuses' => $statuses,
                'transactions' => $transactions,
            ],
            'meta' => [
                'source' => 'Database lokal Eridigma',
                'period' => ['from' => $from, 'to' => $to, 'timezone' => 'Asia/Jakarta'],
                'last_synced_at' => $lastSyncedAt,
                'records_in_range' => $recordsInRange,
            ],
        ])->header('Cache-Control', 'no-store');
    }

    /**
     * @return list<array{name: string, omset: float, orders: int, contribution: float}>
     */
    private function platforms(Builder $query, float $totalOmset): array
    {
        $totals = array_fill_keys(['Soscom', 'CRM', 'Shopee', 'Tiktokshop'], ['omset' => 0.0, 'orders' => 0]);

        foreach ($query->select('adv_platform')->selectRaw('COALESCE(SUM(omset), 0) AS omset, COUNT(*) AS orders')
            ->groupBy('adv_platform')->get() as $row) {
            $name = trim((string) $row->adv_platform) ?: 'Lainnya';
            $totals[$name] = ['omset' => (float) $row->omset, 'orders' => (int) $row->orders];
        }

        $platforms = [];

        foreach ($totals as $name => $values) {
            $platforms[] = [
                'name' => $name,
                'omset' => $values['omset'],
                'orders' => $values['orders'],
                'contribution' => $totalOmset > 0 ? ($values['omset'] / $totalOmset) * 100 : 0,
            ];
        }

        usort($platforms, static fn (array $left, array $right): int => $right['omset'] <=> $left['omset']);

        return $platforms;
    }

    /**
     * @return list<array{name: string, count: int}>
     */
    private function statuses(Builder $query): array
    {
        $counts = array_fill_keys(['Success', 'On Delivery', 'Packing', 'On Progress', 'Cancelled', 'Return'], 0);

        foreach ($query->select('status')->selectRaw('COUNT(*) AS count')->groupBy('status')->get() as $row) {
            $counts[$row->status] = (int) $row->count;
        }

        $statuses = [];

        foreach ($counts as $name => $count) {
            $statuses[] = ['name' => $name, 'count' => $count];
        }

        return $statuses;
    }

    /**
     * @return list<array{id: string, code: string, date: string, platform: string, status: string, omset: float|null}>
     */
    private function recentTransactions(Builder $query): array
    {
        return $query->select(['source_id', 'code', 'invoice_date', 'adv_platform', 'status', 'omset'])
            ->orderByDesc('invoice_date')
            ->orderByDesc('source_updated_at')
            ->limit(10)
            ->get()
            ->map(static fn (object $record): array => [
                'id' => (string) $record->source_id,
                'code' => (string) ($record->code ?? '—'),
                'date' => (string) $record->invoice_date,
                'platform' => (string) ($record->adv_platform ?? 'Lainnya'),
                'status' => (string) $record->status,
                'omset' => $record->status === 'Success' && is_numeric($record->omset)
                    ? (float) $record->omset
                    : null,
            ])->all();
    }
}
