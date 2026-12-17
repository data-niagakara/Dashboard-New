<?php

namespace App\Http\Controllers\Api;

use App\Services\MonthlyRevenueTarget;
use App\Services\RecentStaffOptions;
use Carbon\CarbonImmutable;
use Illuminate\Database\Query\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdvertiserDashboardController
{
    public function __invoke(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'from' => ['required', 'date_format:Y-m-d'],
            'to' => ['required', 'date_format:Y-m-d'],
            'adv' => ['nullable', 'string', 'max:255'],
            'product_name' => ['nullable', 'string', 'max:255'],
        ]);

        if ($filters['from'] > $filters['to']) {
            return response()->json(['message' => 'Tanggal mulai harus sebelum atau sama dengan tanggal akhir.'], 422);
        }

        $from = CarbonImmutable::createFromFormat('!Y-m-d', $filters['from'], 'Asia/Jakarta');
        $to = CarbonImmutable::createFromFormat('!Y-m-d', $filters['to'], 'Asia/Jakarta');
        $advertiser = $filters['adv'] ?? null;
        $productName = $filters['product_name'] ?? null;

        $newCustomer = $this->newCustomerQuery($from->toDateString(), $to->toDateString(), $advertiser, $productName);
        $repeatCustomer = $this->repeatCustomerQuery($from->toDateString(), $to->toDateString(), $advertiser, $productName);

        $grossOnlyMeta = $this->grossRevenue(clone $newCustomer, $productName);
        $grossCrm = $this->grossRevenue(clone $repeatCustomer, $productName);
        $grossAfterCrm = $grossOnlyMeta + $grossCrm;
        $returnOnlyMeta = $this->returnRevenue(clone $newCustomer, $productName);
        $returnCrm = $this->returnRevenue(clone $repeatCustomer, $productName);
        $returnAfterCrm = $returnOnlyMeta + $returnCrm;
        $returnCostOnlyMeta = $this->returnCost(clone $newCustomer);
        $returnCostCrm = $this->returnCost(clone $repeatCustomer);
        $returnCostAfterCrm = $returnCostOnlyMeta + $returnCostCrm;

        $budgetQuery = $this->budgetQuery($from->toDateString(), $to->toDateString(), $advertiser, $productName);
        $budgetMeta = (float) (clone $budgetQuery)->whereRaw("(LOWER(platform) LIKE '%meta%' OR LOWER(TRIM(platform)) = 'soscom')")->sum('amount');

        $target = MonthlyRevenueTarget::forMonth($from->year, $from->month);
        $soscomShare = $target['pareto']['soscom'] ?? 20;
        $targetMeta = $target['target_revenue'] * $soscomShare / 100;
        $targetAfterCrm = $targetMeta;
        $daysInMonth = $from->daysInMonth;
        $projectionEnd = $to->greaterThan(CarbonImmutable::now('Asia/Jakarta'))
            ? CarbonImmutable::now('Asia/Jakarta')
            : $to;
        $elapsedDays = $projectionEnd->lessThan($from)
            ? 1
            : max(1, min($daysInMonth, (int) $from->diffInDays($projectionEnd) + 1));
        $projectionOnlyMeta = ($grossOnlyMeta / $elapsedDays) * $daysInMonth;
        $projectionAfterCrm = ($grossAfterCrm / $elapsedDays) * $daysInMonth;

        $summary = [
            'gross_only_meta' => $grossOnlyMeta,
            'budget_meta' => $budgetMeta,
            'cac_only_meta' => $this->ratio($budgetMeta, $grossOnlyMeta) * 100,
            'projection_only_meta' => $projectionOnlyMeta,
            'target_meta' => $targetMeta,
            'adv_share' => $soscomShare,
            'projection_target_difference_only_meta' => $this->percentageDifference($projectionOnlyMeta, $targetMeta),
            'return_only_meta' => $returnOnlyMeta,
            'return_rate_only_meta' => $this->ratio($returnOnlyMeta, $grossOnlyMeta) * 100,
            'return_cost_only_meta' => $returnCostOnlyMeta,
            'nett_only_meta' => $grossOnlyMeta - $returnOnlyMeta,
            'gross_crm' => $grossCrm,
            'gross_after_crm' => $grossAfterCrm,
            'cac_after_crm' => $this->ratio($budgetMeta, $grossAfterCrm) * 100,
            'projection_after_crm' => $projectionAfterCrm,
            'target_after_crm' => $targetAfterCrm,
            'projection_target_difference_after_crm' => $this->percentageDifference($projectionAfterCrm, $targetAfterCrm),
            'return_after_crm' => $returnAfterCrm,
            'return_rate_after_crm' => $this->ratio($returnAfterCrm, $grossAfterCrm) * 100,
            'return_cost_after_crm' => $returnCostAfterCrm,
            'nett_after_crm' => $grossAfterCrm - $returnAfterCrm,
            'elapsed_days' => $elapsedDays,
            'days_in_month' => $daysInMonth,
        ];

        return response()->json([
            'data' => [
                'summary' => $summary,
                'advertisers' => $this->advertisers(),
                'products' => $this->products(),
                'daily_trend' => $this->dailyTrend($from, $to, $advertiser, $productName),
                'transactions' => $this->transactions($from->toDateString(), $to->toDateString(), $advertiser, $productName),
                'budgets' => $this->budgetRows($from->toDateString(), $to->toDateString(), $advertiser, $productName),
            ],
            'meta' => [
                'period' => ['from' => $from->toDateString(), 'to' => $to->toDateString(), 'timezone' => 'Asia/Jakarta'],
                'transaction_limit' => 1000,
            ],
        ])->header('Cache-Control', 'no-store');
    }

    public function storeBudget(Request $request): JsonResponse
    {
        $attributes = $this->validatedBudget($request);
        $id = DB::table('ad_spends')->insertGetId([
            ...$attributes,
            'created_at' => now('UTC'),
            'updated_at' => now('UTC'),
        ]);

        return response()->json(['id' => $id, 'message' => 'Input budgeting berhasil disimpan.'], 201);
    }

    public function updateBudget(Request $request, int $id): JsonResponse
    {
        $attributes = $this->validatedBudget($request);
        $updated = DB::table('ad_spends')->where('id', $id)->update([
            ...$attributes,
            'updated_at' => now('UTC'),
        ]);

        if ($updated === 0 && ! DB::table('ad_spends')->where('id', $id)->exists()) {
            return response()->json(['message' => 'Input budgeting tidak ditemukan.'], 404);
        }

        return response()->json(['message' => 'Input budgeting berhasil diperbarui.']);
    }

    public function destroyBudget(int $id): JsonResponse
    {
        $deleted = DB::table('ad_spends')->where('id', $id)->delete();

        if ($deleted === 0) {
            return response()->json(['message' => 'Input budgeting tidak ditemukan.'], 404);
        }

        return response()->json(['message' => 'Input budgeting berhasil dihapus.']);
    }

    /** @return array{date: string, platform: string, adv: string, product_name: string, amount: float, impressions: int, lead_dashboard: int} */
    private function validatedBudget(Request $request): array
    {
        $input = $request->validate([
            'date' => ['required', 'date_format:Y-m-d'],
            'platform' => ['required', 'string', 'max:100'],
            'adv' => ['required', 'string', 'max:255'],
            'product_name' => ['required', 'string', 'max:255'],
            'amount' => ['required', 'numeric', 'min:0'],
            'impressions' => ['nullable', 'integer', 'min:0'],
            'lead_dashboard' => ['nullable', 'integer', 'min:0'],
        ]);

        return [
            'date' => $input['date'],
            'platform' => trim($input['platform']),
            'adv' => trim($input['adv']),
            'product_name' => trim($input['product_name']),
            'amount' => (float) $input['amount'],
            'impressions' => (int) ($input['impressions'] ?? 0),
            'lead_dashboard' => (int) ($input['lead_dashboard'] ?? 0),
        ];
    }

    private function newCustomerQuery(string $from, string $to, ?string $advertiser, ?string $productName): Builder
    {
        $query = $this->filteredTransactions($from, $to, $advertiser, $productName)
            ->whereRaw("(LOWER(adv_platform) LIKE '%meta%' OR LOWER(TRIM(adv_platform)) = 'soscom')")
            ->where('cs_ro', false);

        return $query;
    }

    private function repeatCustomerQuery(string $from, string $to, ?string $advertiser, ?string $productName): Builder
    {
        return $this->filteredTransactions($from, $to, $advertiser, $productName)
            ->whereRaw("(LOWER(TRIM(adv_platform)) = 'crm' OR ((LOWER(adv_platform) LIKE '%meta%' OR LOWER(TRIM(adv_platform)) = 'soscom') AND cs_ro = true))");
    }

    private function filteredTransactions(string $from, string $to, ?string $advertiser, ?string $productName): Builder
    {
        $query = DB::table('eridigma_transactions')->whereBetween('eridigma_transactions.invoice_date', [$from, $to]);

        if ($advertiser !== null && $advertiser !== '') {
            $query->where('eridigma_transactions.adv', $advertiser);
        }

        if ($productName !== null && $productName !== '') {
            $query->whereExists(function (Builder $builder) use ($productName): void {
                $builder->selectRaw('1')
                    ->from('eridigma_transaction_details as filter_details')
                    ->whereColumn('filter_details.transaction_id', 'eridigma_transactions.id')
                    ->where('filter_details.product_name', $productName);
            });
        }

        return $query;
    }

    private function grossRevenue(Builder $query, ?string $productName): float
    {
        return $this->sumTransactionRevenue($query, $productName);
    }

    private function returnRevenue(Builder $query, ?string $productName): float
    {
        $this->whereReturned($query);

        return $this->sumTransactionRevenue($query, $productName);
    }

    private function returnCost(Builder $query): float
    {
        $this->whereReturned($query);

        return (float) $query->sum('shipping_fee');
    }

    private function whereReturned(Builder $query): void
    {
        $query->where('status', 'Return');
    }

    private function sumTransactionRevenue(Builder $query, ?string $productName): float
    {
        if ($productName === null || $productName === '') {
            return (float) $query->sum('omset');
        }

        $aggregate = $query->selectRaw(
            'COALESCE(SUM((SELECT COALESCE(SUM(revenue_details.omset), 0) FROM eridigma_transaction_details AS revenue_details WHERE revenue_details.transaction_id = eridigma_transactions.id AND revenue_details.product_name = ?)), 0) AS aggregate_revenue',
            [$productName],
        )->first();

        return (float) ($aggregate->aggregate_revenue ?? 0);
    }

    private function ratio(float $numerator, float $denominator): float
    {
        return $denominator > 0 ? $numerator / $denominator : 0;
    }

    private function percentageDifference(float $value, float $target): float
    {
        return $target > 0 ? (($value - $target) / $target) * 100 : 0;
    }

    /** @return list<string> */
    private function advertisers(): array
    {
        $transactions = DB::table('eridigma_transactions')
            ->whereRaw("(LOWER(TRIM(adv_platform)) = 'crm' OR ((LOWER(adv_platform) LIKE '%meta%' OR LOWER(TRIM(adv_platform)) = 'soscom') AND cs_ro IS NOT NULL))");

        return RecentStaffOptions::advertisers($transactions);
    }

    /** @return list<string> */
    private function products(): array
    {
        return DB::table('eridigma_transaction_details as details')
            ->join('eridigma_transactions as transactions', 'transactions.id', '=', 'details.transaction_id')
            ->whereRaw("(LOWER(TRIM(transactions.adv_platform)) = 'crm' OR ((LOWER(transactions.adv_platform) LIKE '%meta%' OR LOWER(TRIM(transactions.adv_platform)) = 'soscom') AND transactions.cs_ro IS NOT NULL))")
            ->distinct()
            ->orderBy('details.product_name')
            ->pluck('details.product_name')
            ->map(static fn (mixed $value): string => (string) $value)
            ->all();
    }

    /** @return list<array<string, mixed>> */
    private function dailyTrend(CarbonImmutable $from, CarbonImmutable $to, ?string $advertiser, ?string $productName): array
    {
        $meta = $this->newCustomerQuery($from->toDateString(), $to->toDateString(), $advertiser, $productName);
        $metaByDate = $this->dailyGross(clone $meta, $productName);
        $closings = (clone $meta)->groupBy('invoice_date')->selectRaw('invoice_date, COUNT(*) AS orders')->pluck('orders', 'invoice_date');
        $quantities = (clone $meta)->join('eridigma_transaction_details as d', 'eridigma_transactions.id', '=', 'd.transaction_id')
            ->when($productName, fn (Builder $query) => $query->where('d.product_name', $productName))
            ->groupBy('invoice_date')->selectRaw('invoice_date, SUM(d.quantity) AS units')->pluck('units', 'invoice_date');
        $leads = DB::table('cs_reports')->whereBetween('date', [$from->toDateString(), $to->toDateString()])
            ->whereRaw("(LOWER(platform) LIKE '%meta%' OR LOWER(TRIM(platform)) = 'soscom')")
            ->when($advertiser, fn (Builder $query) => $query->where('advertiser', $advertiser))
            ->when($productName, fn (Builder $query) => $query->where('product', $productName))
            ->groupBy('date')->selectRaw('date, SUM(lead_cs) AS leads')->pluck('leads', 'date');
        $crmByDate = $this->dailyGross($this->repeatCustomerQuery($from->toDateString(), $to->toDateString(), $advertiser, $productName), $productName);
        $budgetByDate = $this->budgetQuery($from->toDateString(), $to->toDateString(), $advertiser, $productName)
            ->whereRaw("(LOWER(platform) LIKE '%meta%' OR LOWER(TRIM(platform)) = 'soscom')")
            ->select('date')
            ->selectRaw('COALESCE(SUM(amount), 0) AS budget, COALESCE(SUM(impressions), 0) AS impressions, COALESCE(SUM(lead_dashboard), 0) AS lead_dashboard')
            ->groupBy('date')
            ->get()
            ->keyBy('date');

        $series = [];
        for ($day = $from; $day->lessThanOrEqualTo($to); $day = $day->addDay()) {
            $date = $day->toDateString();
            $budget = $budgetByDate->get($date);
            $series[] = [
                'date' => $date,
                'closing' => (int) ($closings[$date] ?? 0),
                'quantity' => (int) ($quantities[$date] ?? 0),
                'lead_cs' => isset($leads[$date]) ? (int) $leads[$date] : null,
                'meta_omset' => (float) ($metaByDate[$date] ?? 0),
                'crm_omset' => (float) ($crmByDate[$date] ?? 0),
                'budget' => (float) ($budget->budget ?? 0),
                'impressions' => (int) ($budget->impressions ?? 0),
                'lead_dashboard' => (int) ($budget->lead_dashboard ?? 0),
            ];
        }

        return $series;
    }

    /** @return array<string, float> */
    private function dailyGross(Builder $query, ?string $productName): array
    {
        if ($productName !== null && $productName !== '') {
            return $query->select('invoice_date')
                ->selectRaw('COALESCE(SUM((SELECT COALESCE(SUM(revenue_details.omset), 0) FROM eridigma_transaction_details AS revenue_details WHERE revenue_details.transaction_id = eridigma_transactions.id AND revenue_details.product_name = ?)), 0) AS revenue', [$productName])
                ->groupBy('invoice_date')
                ->get()
                ->mapWithKeys(static fn (object $row): array => [(string) $row->invoice_date => (float) $row->revenue])
                ->all();
        }

        return $query
            ->select('invoice_date')
            ->selectRaw('COALESCE(SUM(omset), 0) AS revenue')
            ->groupBy('invoice_date')
            ->get()
            ->mapWithKeys(static fn (object $row): array => [(string) $row->invoice_date => (float) $row->revenue])
            ->all();
    }

    /** @return list<array<string, mixed>> */
    private function transactions(string $from, string $to, ?string $advertiser, ?string $productName): array
    {
        $query = $this->filteredTransactions($from, $to, $advertiser, $productName)
            ->whereRaw("(LOWER(TRIM(adv_platform)) = 'crm' OR ((LOWER(adv_platform) LIKE '%meta%' OR LOWER(TRIM(adv_platform)) = 'soscom') AND cs_ro IS NOT NULL))");

        $transactions = $query->select([
            'eridigma_transactions.id',
            'eridigma_transactions.invoice_date',
            'eridigma_transactions.customer_name',
            'eridigma_transactions.customer_phone',
            'eridigma_transactions.cs_name',
            'eridigma_transactions.cs_ro',
            'eridigma_transactions.adv_platform',
            'eridigma_transactions.status',
            'eridigma_transactions.omset',
        ])->orderByDesc('eridigma_transactions.invoice_date')
            ->limit(1000)
            ->get();

        $transactionIds = $transactions->pluck('id')->all();
        $detailsByTransaction = DB::table('eridigma_transaction_details')
            ->whereIn('transaction_id', $transactionIds)
            ->when($productName !== null && $productName !== '', static fn (Builder $query): Builder => $query->where('product_name', $productName))
            ->get(['transaction_id', 'product_name', 'quantity', 'omset'])
            ->groupBy('transaction_id');

        return $transactions->map(static function (object $transaction) use ($detailsByTransaction): array {
            $details = $detailsByTransaction->get($transaction->id, collect());
            $isRepeat = (bool) $transaction->cs_ro
                || str_contains(mb_strtolower((string) $transaction->adv_platform), 'crm');

            return [
                'id' => (int) $transaction->id,
                'date' => (string) $transaction->invoice_date,
                'customer_name' => (string) ($transaction->customer_name ?? ''),
                'customer_phone' => (string) ($transaction->customer_phone ?? ''),
                'type' => $isRepeat ? 'Repeat' : 'New',
                'product' => $details->pluck('product_name')->implode(', '),
                'quantity' => (int) $details->sum('quantity'),
                'omset' => $details->isNotEmpty() && $details->sum('omset') > 0
                    ? (float) $details->sum('omset')
                    : (float) ($transaction->omset ?? 0),
                'status' => (string) $transaction->status,
            ];
        })->all();
    }

    private function budgetQuery(string $from, string $to, ?string $advertiser, ?string $productName): Builder
    {
        $query = DB::table('ad_spends')->whereBetween('date', [$from, $to]);

        if ($advertiser !== null && $advertiser !== '') {
            $query->where('adv', $advertiser);
        }

        if ($productName !== null && $productName !== '') {
            $query->where('product_name', $productName);
        }

        return $query;
    }

    /** @return list<array<string, mixed>> */
    private function budgetRows(string $from, string $to, ?string $advertiser, ?string $productName): array
    {
        return $this->budgetQuery($from, $to, $advertiser, $productName)
            ->orderByDesc('date')
            ->orderByDesc('id')
            ->get()
            ->map(static fn (object $row): array => [
                'id' => (int) $row->id,
                'date' => (string) $row->date,
                'platform' => (string) $row->platform,
                'advertiser' => (string) $row->adv,
                'product' => (string) $row->product_name,
                'budget' => (float) $row->amount,
                'impressions' => (int) $row->impressions,
                'leadDashboard' => (int) $row->lead_dashboard,
                'source' => 'Database',
                'editable' => true,
            ])->all();
    }
}
