<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\MonthlyRevenueTarget;
use App\Services\RecentStaffOptions;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OperationsReportController extends Controller
{
    public function transactions(Request $request, string $page): JsonResponse
    {
        $rules = ['after' => ['nullable', 'integer', 'min:0']];
        if ($page !== 'customers') {
            $rules += ['from' => ['required', 'date_format:Y-m-d'], 'to' => ['required', 'date_format:Y-m-d', 'after_or_equal:from']];
        }
        $filters = $request->validate($rules);
        $sales = DB::table('eridigma_transactions')->where('id', '>', $filters['after'] ?? 0)
            ->select('id', 'invoice_date', 'status', 'adv_platform', 'cs_ro', 'adv', 'cs_name', 'omset');
        if ($page === 'customers') {
            $sales->addSelect('customer_name', 'customer_phone', 'shipping_fee');
        } else {
            $sales->whereBetween('invoice_date', [$filters['from'], $filters['to']]);
        }
        if ($page === 'returns') {
            $sales->whereRaw("LOWER(status) = 'return'")->addSelect('code', 'tracking_no', 'return_date', 'expedition', 'province');
        }
        $rows = $sales->orderBy('id')->limit(1000)->get();
        $details = DB::table('eridigma_transaction_details')->whereIntegerInRaw('transaction_id', $rows->pluck('id'))
            ->orderBy('id')->get(['transaction_id', 'product_name', 'quantity', 'omset'])->groupBy('transaction_id');
        foreach ($rows as $row) {
            $row->items = $details->get($row->id, []);
        }
        $result = ['rows' => $rows, 'after' => $rows->count() === 1000 ? $rows->last()->id : null];
        if (empty($filters['after']) && in_array($page, ['weekly', 'customers'], true)) {
            $result['advertisers'] = RecentStaffOptions::advertisers();
            if ($page === 'customers') {
                $platform = "LOWER(REPLACE(TRIM(COALESCE(adv_platform, '')), ' ', ''))";
                $crm = DB::table('eridigma_transactions')->whereRaw("$platform NOT IN ('shopee', 'tiktokshop') AND ($platform = 'crm' OR cs_ro = true)");
                $result['crm_names'] = RecentStaffOptions::customerServices($crm);
            }
        }
        if (empty($filters['after']) && in_array($page, ['products', 'weekly'], true)) {
            $dates = [$filters['from'], $filters['to']];
            $result['products'] = DB::table('eridigma_transaction_details')->distinct()->orderBy('product_name')->pluck('product_name');
            $result['budgets'] = DB::table('ad_spends')->whereBetween('date', $dates)
                ->get(['date', 'platform', 'adv as advertiser', 'product_name as product', 'amount as budget']);
            if ($page === 'weekly') {
                $result['marketplace'] = DB::table('marketplace_entries')->whereBetween('date', $dates)->get(['date', 'channel', 'kind', 'advertiser', 'amount']);
                $target = MonthlyRevenueTarget::forMonth((int) substr($dates[1], 0, 4), (int) substr($dates[1], 5, 2));
                $result['target'] = $target['target_revenue'];
                $result['pareto'] = $target['pareto'];
            }
        }

        return response()->json($result)->header('Cache-Control', 'private, no-store');
    }
}
