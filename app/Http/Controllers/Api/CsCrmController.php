<?php

namespace App\Http\Controllers\Api;

use App\Services\MonthlyRevenueTarget;
use App\Services\RecentStaffOptions;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CsCrmController
{
    public function dashboard(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'from' => ['required', 'date_format:Y-m-d'],
            'to' => ['required', 'date_format:Y-m-d', 'after_or_equal:from'],
            'cs' => ['nullable', 'string', 'max:255'],
        ]);
        $range = [$filters['from'], $filters['to']];
        $name = $filters['cs'] ?? null;
        $platform = "LOWER(TRIM(COALESCE(t.adv_platform, '')))";
        $social = "($platform LIKE '%meta%' OR $platform = 'soscom')";
        $repeat = "($platform = 'crm' OR ($social AND t.cs_ro = true))";
        $segment = "CASE WHEN $repeat THEN 'crm' ELSE 'cs' END";
        $teams = DB::table('eridigma_transactions as t')
            ->whereRaw("(($social AND t.cs_ro = false) OR $repeat)");
        $orders = (clone $teams)->whereBetween('t.invoice_date', $range);
        $reports = DB::table('cs_reports')->whereBetween('date', $range);
        if ($name !== null) {
            $orders->where('t.cs_name', $name);
            $reports->where('cs', $name);
        }

        $daily = (clone $orders)->select('t.invoice_date as date', 't.status')
            ->selectRaw("$segment AS team, COUNT(*) AS orders, SUM(t.omset) AS gross")
            ->selectRaw('COALESCE(SUM(CASE WHEN t.status = ? THEN t.shipping_fee ELSE 0 END), 0) AS shipping', ['Return'])
            ->groupBy('t.invoice_date', 't.status')->groupByRaw($segment)->get();
        $products = (clone $orders)->join('eridigma_transaction_details as d', 't.id', '=', 'd.transaction_id')
            ->select('t.invoice_date as date', 'd.product_name as product')
            ->selectRaw("$segment AS team, SUM(d.quantity) AS quantity, SUM(d.omset) AS revenue")
            ->groupBy('t.invoice_date', 'd.product_name')->groupByRaw($segment)->get();
        $tracking = (clone $orders)->whereIn('t.status', ['On Delivery', 'Packing', 'Waiting For Payment', 'Waiting for Payment'])
            ->orderByDesc('t.invoice_date')->orderByDesc('t.id')
            ->get(['t.source_id', 't.code', 't.invoice_date', 't.status', 't.tracking_no', 't.customer_name', 't.customer_phone', 't.shipping_fee', 't.expedition']);
        $month = CarbonImmutable::parse($range[0]);
        $target = MonthlyRevenueTarget::forMonth($month->year, $month->month);
        $options = [
            'staff' => RecentStaffOptions::customerServices($teams),
            'advertisers' => RecentStaffOptions::advertisers(),
            'products' => DB::table('eridigma_transaction_details')->distinct()->orderBy('product_name')->pluck('product_name'),
        ];

        return response()->json([
            'daily' => $daily,
            'products' => $products,
            'tracking' => $tracking,
            'reports' => $reports->orderByDesc('date')->orderByDesc('id')->get(),
            'budget' => $name !== null ? null : DB::table('ad_spends')->whereBetween('date', $range)->whereRaw("(LOWER(platform) LIKE '%meta%' OR LOWER(TRIM(platform)) = 'soscom')")
                ->groupBy('date')->selectRaw('date, SUM(amount) as amount')->pluck('amount', 'date'),
            'closing_target' => DB::table('cs_closing_targets')->where('month', $month->startOfMonth()->toDateString())->value('rate'),
            'monthly_target' => $target['target_revenue'],
            'pareto' => $target['pareto'],
            'options' => $options,
        ])->header('Cache-Control', 'private, no-store');
    }

    public function target(Request $request): JsonResponse
    {
        $data = $request->validate(['month' => ['required', 'date_format:Y-m'], 'rate' => ['required', 'numeric', 'between:0,100']]);
        DB::table('cs_closing_targets')->upsert([[
            'month' => $data['month'].'-01',
            'rate' => $data['rate'],
            'created_at' => now(),
            'updated_at' => now(),
        ]], ['month'], ['rate', 'updated_at']);

        return response()->json(['rate' => (float) $data['rate']]);
    }

    public function save(Request $request, ?int $id = null): JsonResponse
    {
        $values = $request->validate([
            'date' => ['required', 'date_format:Y-m-d'],
            'cs' => ['required', 'string', 'max:255', 'exists:eridigma_transactions,cs_name'],
            'advertiser' => ['required', 'string', 'max:255', 'exists:eridigma_transactions,adv'],
            'product' => ['required', 'string', 'max:255', 'exists:eridigma_transaction_details,product_name'],
            'platform' => ['required', 'string', 'max:100'],
            'lead_cs' => ['required', 'integer', 'min:0', 'max:4294967295'],
        ]);
        $values['updated_at'] = now();
        if ($id === null) {
            $id = DB::table('cs_reports')->insertGetId($values + ['created_at' => now()]);

            return response()->json(['id' => $id], 201);
        }
        $row = DB::table('cs_reports')->where('id', $id);
        abort_unless($row->exists(), 404);
        $row->update($values);

        return response()->json(['id' => $id]);
    }

    public function destroy(int $id): JsonResponse
    {
        abort_unless(DB::table('cs_reports')->where('id', $id)->delete(), 404);

        return response()->json(['deleted' => true]);
    }
}
