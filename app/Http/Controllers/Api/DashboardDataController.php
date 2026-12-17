<?php

namespace App\Http\Controllers\Api;

use App\Services\MonthlyRevenueTarget;
use Carbon\CarbonImmutable;
use Illuminate\Database\Query\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\ValidationException;

class DashboardDataController
{
    public function storeMonthlyTarget(Request $request): JsonResponse
    {
        $channels = implode(',', array_keys(MonthlyRevenueTarget::CHANNELS));
        $target = $request->validate([
            'year' => ['required', 'integer', 'between:2000,2100'],
            'month' => ['required', 'integer', 'between:1,12'],
            'target_revenue' => ['required', 'numeric', 'min:0'],
            'pareto' => ['required', 'array:'.$channels, 'required_array_keys:'.$channels],
            'pareto.*' => ['required', 'numeric', 'decimal:0,2', 'between:0,100'],
        ]);

        $shares = array_map('floatval', $target['pareto']);
        if (array_sum(array_map(static fn (float $share): int => (int) round($share * 100), $shares)) !== 10000) {
            throw ValidationException::withMessages(['pareto' => 'Total alokasi pareto harus tepat 100%.']);
        }

        $now = CarbonImmutable::now('UTC')->toDateTimeString();
        DB::table('monthly_targets')->upsert(
            [[
                'year' => $target['year'],
                'month' => $target['month'],
                'target_revenue' => $target['target_revenue'],
                'pareto' => json_encode($shares, JSON_THROW_ON_ERROR),
                'created_at' => $now,
                'updated_at' => $now,
            ]],
            ['year', 'month'],
            ['target_revenue', 'pareto', 'updated_at'],
        );

        return response()->json(['message' => 'Target revenue bulanan berhasil disimpan.']);
    }

    public function __invoke(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d'],
            'adv' => ['nullable', 'string', 'max:255'],
            'product_name' => ['nullable', 'string', 'max:255'],
        ]);

        $now = CarbonImmutable::now('Asia/Jakarta');
        $from = $filters['from'] ?? $now->startOfMonth()->toDateString();
        $to = $filters['to'] ?? $now->toDateString();

        if ($from > $to) {
            return response()->json(['message' => 'Tanggal mulai harus sebelum atau sama dengan tanggal akhir.'], 422);
        }

        $startDate = CarbonImmutable::createFromFormat('!Y-m-d', $from, 'Asia/Jakarta');
        $endDate = CarbonImmutable::createFromFormat('!Y-m-d', $to, 'Asia/Jakarta');
        $periodDays = (int) $startDate->diffInDays($endDate) + 1;
        $previousEnd = $startDate->subDay();
        $previousStart = $previousEnd->subDays($periodDays - 1);

        $periodQuery = DB::table('eridigma_transactions')->whereBetween('invoice_date', [$from, $to]);
        $summary = (clone $periodQuery)
            ->selectRaw('COALESCE(SUM(omset), 0) AS gross_omset, COUNT(*) AS total_orders')
            ->first();

        $grossOmset = (float) ($summary->gross_omset ?? 0);
        $totalOrders = (int) ($summary->total_orders ?? 0);
        $successOrders = (int) (clone $periodQuery)->where('status', 'Success')->count();
        $returnOmset = (float) (clone $periodQuery)->where('status', 'Return')->sum('omset');
        $returnOrders = (int) (clone $periodQuery)->where('status', 'Return')->count();
        $netOmset = $grossOmset - $returnOmset;
        $previousOmset = (float) DB::table('eridigma_transactions')
            ->whereBetween('invoice_date', [$previousStart->toDateString(), $previousEnd->toDateString()])
            ->sum('omset');
        $growthOmset = $previousOmset > 0 ? (($grossOmset - $previousOmset) / $previousOmset) * 100 : 0;

        $adSpendQuery = null;
        if (Schema::hasTable('ad_spends') && Schema::hasColumn('ad_spends', 'date') && Schema::hasColumn('ad_spends', 'amount')) {
            $adSpendQuery = DB::table('ad_spends')->whereBetween('date', [$from, $to]);

            if (isset($filters['adv']) && Schema::hasColumn('ad_spends', 'adv')) {
                $adSpendQuery->where('adv', $filters['adv']);
            }

            if (isset($filters['product_name']) && Schema::hasColumn('ad_spends', 'product_name')) {
                $adSpendQuery->where('product_name', $filters['product_name']);
            }
        }

        $adSpend = $adSpendQuery === null ? 0.0 : (float) $adSpendQuery->sum('amount');
        $marketplaceSpend = DB::table('marketplace_entries')->where('kind', 'budget')->whereBetween('date', [$from, $to])
            ->when(isset($filters['adv']), fn ($query) => $query->where('advertiser', $filters['adv']));
        if (isset($filters['product_name'])) {
            foreach ($marketplaceSpend->where('channel', 'shopee')->select('details')->cursor() as $entry) {
                $details = json_decode($entry->details, true, flags: JSON_THROW_ON_ERROR);
                $adSpend += (float) ($details['products'][$filters['product_name']]['budget'] ?? 0);
            }
        } else {
            $adSpend += (float) $marketplaceSpend->sum('amount');
        }

        $cac = $grossOmset > 0 ? ($adSpend / $grossOmset) * 100 : 0;
        $roas = $adSpend > 0 ? round($grossOmset / $adSpend, 2) : 0;

        $monthDays = $startDate->daysInMonth;
        $projectionEnd = $endDate->greaterThan($now) ? $now : $endDate;
        $elapsedDays = $projectionEnd->lessThan($startDate)
            ? 1
            : min($monthDays, (int) $startDate->diffInDays($projectionEnd) + 1);
        $projection = ($grossOmset / $elapsedDays) * $monthDays;
        $target = MonthlyRevenueTarget::forMonth($startDate->year, $startDate->month);
        $targetRevenue = $target['target_revenue'];
        $monthlyTargetAvailable = $target['available'];

        $projectionTargetDifference = $targetRevenue > 0
            ? (($projection - $targetRevenue) / $targetRevenue) * 100
            : 0;

        $targetMonthStart = $startDate->startOfMonth();
        $targetMonthEnd = $targetMonthStart->endOfMonth();
        $targetProgressEnd = $targetMonthEnd->lessThan($now) ? $targetMonthEnd : $now;
        $monthProgressOmset = (float) DB::table('eridigma_transactions')
            ->whereBetween('invoice_date', [$targetMonthStart->toDateString(), $targetProgressEnd->toDateString()])
            ->sum('omset');
        $weekStartDay = (int) (floor(($targetProgressEnd->day - 1) / 7) * 7) + 1;
        $weekStart = $targetMonthStart->setDay($weekStartDay);
        $weekProgressOmset = (float) DB::table('eridigma_transactions')
            ->whereBetween('invoice_date', [$weekStart->toDateString(), $targetProgressEnd->toDateString()])
            ->sum('omset');

        $platforms = $this->platforms(clone $periodQuery, $grossOmset);
        $rankings = $this->rankings($from, $to);
        $insights = [
            'province' => $this->transactionStatusRanks($from, $to, 'province'),
            'product' => $this->productStatusRanks($from, $to),
            'expedition' => $this->transactionStatusRanks($from, $to, 'expedition'),
        ];
        $statuses = $this->statuses((clone $periodQuery));
        $transactions = $this->recentTransactions((clone $periodQuery));
        $dailySummary = $this->dailySummary($from, $to);
        $recordsInRange = (clone $periodQuery)->count();
        $lastSyncedAt = DB::table('eridigma_sync_runs')
            ->where('status', 'completed')
            ->max('finished_at');

        return response()->json([
            'data' => [
                'summary' => [
                    'omset' => $grossOmset,
                    'gross_omset' => $grossOmset,
                    'net_omset' => $netOmset,
                    'return_omset' => $returnOmset,
                    'total_orders' => $totalOrders,
                    'return_orders' => $returnOrders,
                    'success_orders' => $successOrders,
                    'aov' => $totalOrders > 0 ? $grossOmset / $totalOrders : 0,
                    'previous_omset' => $previousOmset,
                    'growth_omset' => $growthOmset,
                    'ad_spend' => $adSpend,
                    'ad_spend_source_available' => $adSpendQuery !== null,
                    'cac' => $cac,
                    'roas' => $roas,
                    'projection' => $projection,
                    'elapsed_days' => $elapsedDays,
                    'month_days' => $monthDays,
                    'target_revenue' => $targetRevenue,
                    'pareto' => $target['pareto'],
                    'monthly_target_source_available' => $monthlyTargetAvailable,
                    'projection_target_difference' => $projectionTargetDifference,
                    'month_progress_omset' => $monthProgressOmset,
                    'week_progress_omset' => $weekProgressOmset,
                ],
                'platforms' => $platforms,
                'rankings' => $rankings,
                'insights' => $insights,
                'statuses' => $statuses,
                'transactions' => $transactions,
                'daily_trend' => array_map(static fn (array $day): array => ['date' => $day['date'], 'omset' => $day['omset']], $dailySummary),
                'daily_summary' => $dailySummary,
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
            $name = $this->platformGroup((string) $row->adv_platform);
            $totals[$name] ??= ['omset' => 0.0, 'orders' => 0];
            $totals[$name]['omset'] += (float) $row->omset;
            $totals[$name]['orders'] += (int) $row->orders;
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
     * @return list<array{name: string, count: int, omset: float, contribution: float}>
     */
    private function statuses(Builder $query): array
    {
        $totals = array_fill_keys(
            ['Success', 'On Delivery', 'Packing', 'On Progress', 'Cancelled', 'Return'],
            ['count' => 0, 'omset' => 0.0],
        );

        foreach ($query->select('status')
            ->selectRaw('COUNT(*) AS count, COALESCE(SUM(omset), 0) AS omset')
            ->groupBy('status')
            ->get() as $row) {
            $name = trim((string) $row->status);
            if ($name === '') {
                $name = 'Tidak diketahui';
            }

            $totals[$name] ??= ['count' => 0, 'omset' => 0.0];
            $totals[$name]['count'] = (int) $row->count;
            $totals[$name]['omset'] = (float) $row->omset;
        }

        $totalStatusOmset = array_sum(array_column($totals, 'omset'));
        $statuses = [];

        foreach ($totals as $name => $values) {
            $statuses[] = [
                'name' => $name,
                'count' => $values['count'],
                'omset' => $values['omset'],
                'contribution' => $totalStatusOmset > 0 ? ($values['omset'] / $totalStatusOmset) * 100 : 0,
            ];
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
            ->map(fn (object $record): array => [
                'id' => (string) $record->source_id,
                'code' => (string) ($record->code ?? '—'),
                'date' => (string) $record->invoice_date,
                'platform' => $this->platformGroup((string) $record->adv_platform),
                'status' => (string) $record->status,
                'omset' => is_numeric($record->omset)
                    ? (float) $record->omset
                    : null,
            ])->all();
    }

    /** @return list<array{date: string, invoices: int, quantity: int, meta: float, shopee: float, tiktok: float, omset: float}> */
    private function dailySummary(string $from, string $to): array
    {
        $quantities = DB::table('eridigma_transactions as t')
            ->join('eridigma_transaction_details as d', 'd.transaction_id', '=', 't.id')
            ->whereBetween('t.invoice_date', [$from, $to])
            ->groupBy('t.invoice_date')
            ->selectRaw('t.invoice_date, SUM(d.quantity) AS units')
            ->pluck('units', 'invoice_date');

        $platform = "LOWER(REPLACE(TRIM(COALESCE(adv_platform, '')), ' ', ''))";

        return DB::table('eridigma_transactions')
            ->whereBetween('invoice_date', [$from, $to])
            ->select('invoice_date as date')
            ->selectRaw('COUNT(*) AS invoices, COALESCE(SUM(omset), 0) AS omset')
            ->selectRaw("SUM(CASE WHEN $platform LIKE ? THEN omset ELSE 0 END) AS meta", ['%meta%'])
            ->selectRaw("SUM(CASE WHEN $platform = ? THEN omset ELSE 0 END) AS shopee", ['shopee'])
            ->selectRaw("SUM(CASE WHEN $platform = ? THEN omset ELSE 0 END) AS tiktok", ['tiktokshop'])
            ->groupBy('invoice_date')
            ->orderBy('invoice_date')
            ->get()
            ->map(static fn (object $row): array => [
                'date' => (string) $row->date,
                'invoices' => (int) $row->invoices,
                'quantity' => (int) $quantities->get($row->date, 0),
                'meta' => (float) $row->meta,
                'shopee' => (float) $row->shopee,
                'tiktok' => (float) $row->tiktok,
                'omset' => (float) $row->omset,
            ])->all();
    }

    private function platformGroup(string $platform): string
    {
        $displayName = trim((string) preg_replace('/\s+/u', ' ', $platform));
        $normalized = mb_strtolower($displayName);

        if ($normalized === '') {
            return 'Lainnya';
        }

        if (str_contains($normalized, 'meta')) {
            return 'Soscom';
        }

        if (str_contains($normalized, 'shopee')) {
            return 'Shopee';
        }

        if (str_contains($normalized, 'tiktok')) {
            return 'Tiktokshop';
        }

        if (str_contains($normalized, 'crm')) {
            return 'CRM';
        }

        return $displayName;
    }

    /** @return array{products: list<array<string, mixed>>, advertisers: list<array<string, mixed>>, cs: list<array<string, mixed>>, crm: list<array<string, mixed>>} */
    private function rankings(string $from, string $to): array
    {
        $allStatusQuery = DB::table('eridigma_transactions')
            ->whereBetween('invoice_date', [$from, $to]);
        $crmQuery = clone $allStatusQuery;
        $crmQuery->whereRaw("LOWER(COALESCE(adv_platform, '')) LIKE ?", ['%crm%'])
            ->whereRaw("LOWER(COALESCE(adv_platform, '')) NOT LIKE ?", ['%meta%'])
            ->whereRaw("LOWER(COALESCE(adv_platform, '')) NOT LIKE ?", ['%shopee%'])
            ->whereRaw("LOWER(COALESCE(adv_platform, '')) NOT LIKE ?", ['%tiktok%']);

        return [
            'products' => $this->topProductFamilies($from, $to),
            'advertisers' => $this->transactionRanks(clone $allStatusQuery, 'adv'),
            'cs' => $this->transactionRanks(clone $allStatusQuery, 'cs_name'),
            'crm' => $this->transactionRanks($crmQuery, 'cs_name'),
        ];
    }

    /** @return list<array{name: string, revenue: float, quantity: int, orders: int, variants: list<array{name: string, revenue: float, quantity: int, orders: int}>}> */
    private function topProductFamilies(string $from, string $to): array
    {
        $products = DB::table('eridigma_transaction_details as details')
            ->join('eridigma_transactions as transactions', 'transactions.id', '=', 'details.transaction_id')
            ->whereBetween('transactions.invoice_date', [$from, $to])
            ->select('details.product_name')
            ->selectRaw('COALESCE(SUM(details.omset), 0) AS revenue, SUM(details.quantity) AS quantity, COUNT(DISTINCT details.transaction_id) AS orders')
            ->groupBy('details.product_name')
            ->orderByDesc('revenue')
            ->get();

        $families = [
            'You & Milk' => ['revenue' => 0.0, 'quantity' => 0, 'orders' => 0, 'variants' => []],
            'Eyebost' => ['revenue' => 0.0, 'quantity' => 0, 'orders' => 0, 'variants' => []],
            'Vitameal' => ['revenue' => 0.0, 'quantity' => 0, 'orders' => 0, 'variants' => []],
        ];

        foreach ($products as $product) {
            $name = trim((string) $product->product_name);
            $normalized = mb_strtolower($name);
            $family = match (true) {
                str_contains($normalized, 'you & milk'), str_contains($normalized, 'you and milk') => 'You & Milk',
                str_contains($normalized, 'eyebost') => 'Eyebost',
                str_contains($normalized, 'vitameal') => 'Vitameal',
                default => null,
            };

            if ($family === null) {
                continue;
            }

            $revenue = (float) $product->revenue;
            $quantity = (int) $product->quantity;
            $orders = (int) $product->orders;
            $families[$family]['revenue'] += $revenue;
            $families[$family]['quantity'] += $quantity;
            $families[$family]['orders'] += $orders;
            $families[$family]['variants'][] = [
                'name' => $name,
                'revenue' => $revenue,
                'quantity' => $quantity,
                'orders' => $orders,
            ];
        }

        $results = [];
        foreach ($families as $name => $values) {
            $results[] = ['name' => $name, ...$values];
        }

        usort($results, static fn (array $left, array $right): int => $right['revenue'] <=> $left['revenue']);

        return $results;
    }

    /** @return list<array{name: string, revenue: float, orders: int}> */
    private function transactionRanks(Builder $query, string $dimension): array
    {
        return $query->whereNotNull($dimension)
            ->whereRaw("TRIM({$dimension}) <> ''")
            ->select($dimension)
            ->selectRaw('COALESCE(SUM(omset), 0) AS revenue, COUNT(*) AS orders')
            ->groupBy($dimension)
            ->orderByDesc('revenue')
            ->limit(5)
            ->get()
            ->map(fn (object $row): array => [
                'name' => (string) $row->{$dimension},
                'revenue' => (float) $row->revenue,
                'orders' => (int) $row->orders,
            ])->all();
    }

    /** @return array{return: array{total: float, ranked: list<array{name: string, revenue: float, orders: int}>}, success: array{total: float, ranked: list<array{name: string, revenue: float, orders: int}>}} */
    private function transactionStatusRanks(string $from, string $to, string $dimension): array
    {
        $query = DB::table('eridigma_transactions')
            ->whereBetween('invoice_date', [$from, $to])
            ->whereIn('status', ['Return', 'Success']);

        if ($dimension !== 'province') {
            $query->whereNotNull($dimension)->whereRaw("TRIM({$dimension}) <> ''");
        }

        $rows = $query
            ->select($dimension)
            ->selectRaw("COALESCE(SUM(CASE WHEN status = 'Return' THEN omset ELSE 0 END), 0) AS return_revenue")
            ->selectRaw("COALESCE(SUM(CASE WHEN status = 'Success' THEN omset ELSE 0 END), 0) AS success_revenue")
            ->selectRaw("SUM(CASE WHEN status = 'Return' THEN 1 ELSE 0 END) AS return_orders")
            ->selectRaw("SUM(CASE WHEN status = 'Success' THEN 1 ELSE 0 END) AS success_orders")
            ->groupBy($dimension)
            ->get();

        return $this->rankStatusGroups($rows, $dimension);
    }

    /** @return array{return: array{total: float, ranked: list<array{name: string, revenue: float, orders: int}>}, success: array{total: float, ranked: list<array{name: string, revenue: float, orders: int}>}} */
    private function productStatusRanks(string $from, string $to): array
    {
        $rows = DB::table('eridigma_transaction_details as details')
            ->join('eridigma_transactions as transactions', 'transactions.id', '=', 'details.transaction_id')
            ->whereBetween('transactions.invoice_date', [$from, $to])
            ->whereIn('transactions.status', ['Return', 'Success'])
            ->select('details.product_name')
            ->selectRaw("COALESCE(SUM(CASE WHEN transactions.status = 'Return' THEN details.omset ELSE 0 END), 0) AS return_revenue")
            ->selectRaw("COALESCE(SUM(CASE WHEN transactions.status = 'Success' THEN details.omset ELSE 0 END), 0) AS success_revenue")
            ->selectRaw("COUNT(DISTINCT CASE WHEN transactions.status = 'Return' THEN transactions.id END) AS return_orders")
            ->selectRaw("COUNT(DISTINCT CASE WHEN transactions.status = 'Success' THEN transactions.id END) AS success_orders")
            ->groupBy('details.product_name')
            ->get();

        return $this->rankStatusGroups($rows, 'product_name');
    }

    /**
     * @param  Collection<int, object>  $rows
     * @return array{return: array{total: float, ranked: list<array{name: string, revenue: float, orders: int}>}, success: array{total: float, ranked: list<array{name: string, revenue: float, orders: int}>}}
     */
    private function rankStatusGroups(Collection $rows, string $nameColumn): array
    {
        $groups = ['return' => ['total' => 0.0, 'ranked' => []], 'success' => ['total' => 0.0, 'ranked' => []]];

        foreach ($rows as $row) {
            foreach (['return', 'success'] as $status) {
                $revenue = (float) $row->{$status.'_revenue'};
                $orders = (int) $row->{$status.'_orders'};
                if ($revenue <= 0) {
                    continue;
                }

                $groups[$status]['total'] += $revenue;
                $groups[$status]['ranked'][] = [
                    'name' => trim((string) ($row->{$nameColumn} ?? '')) ?: ($nameColumn === 'province' ? 'Tidak ada provinsi' : 'Tanpa data'),
                    'revenue' => $revenue,
                    'orders' => $orders,
                ];
            }
        }

        foreach ($groups as &$group) {
            usort($group['ranked'], static fn (array $left, array $right): int => $right['revenue'] <=> $left['revenue']);
            $group['ranked'] = array_slice($group['ranked'], 0, 5);
        }
        unset($group);

        return $groups;
    }
}
