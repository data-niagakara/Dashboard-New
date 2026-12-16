<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\MonthlyRevenueTarget;
use App\Services\RecentStaffOptions;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class MarketplaceController extends Controller
{
    private const STORES = [
        'shopee' => ['Nature Craft Indonesia', 'Farma.Life', 'Naturavita.id'],
        'tiktok' => ['Farmalife'],
    ];

    public function admin(Request $request): JsonResponse
    {
        $dates = $request->validate(['from' => ['required', 'date_format:Y-m-d'], 'to' => ['required', 'date_format:Y-m-d', 'after_or_equal:from']]);
        $rows = DB::table('marketplace_entries')->where('kind', 'admin')->whereBetween('date', [$dates['from'], $dates['to']])
            ->orderByDesc('date')->get()->map(static fn (object $row): array => [
                'channel' => $row->channel, 'store' => $row->store, 'date' => $row->date,
                'components' => json_decode($row->details, true, flags: JSON_THROW_ON_ERROR)['components'],
            ]);

        return response()->json(['rows' => $rows, 'stores' => self::STORES]);
    }

    public function report(Request $request, string $channel): JsonResponse
    {
        $range = $request->validate([
            'from' => ['required', 'date_format:Y-m-d'],
            'to' => ['required', 'date_format:Y-m-d', 'after_or_equal:from'],
            'store' => ['nullable', 'string', 'max:255'],
            'adv' => ['nullable', 'string', 'max:255'],
        ]);
        $dates = [$range['from'], $range['to']];
        $platform = $channel === 'shopee' ? 'shopee' : 'tiktokshop';
        $sales = DB::table('eridigma_transactions')
            ->whereRaw("LOWER(REPLACE(TRIM(adv_platform), ' ', '')) = ?", [$platform]);
        $entries = DB::table('marketplace_entries')->where('channel', $channel);
        $store = $range['store'] ?? null;
        $adv = $range['adv'] ?? null;
        $end = CarbonImmutable::parse($range['to']);
        $rows = (clone $entries)->whereBetween('date', $dates)
            ->when($store !== null, fn ($query) => $query->where('store', $store))
            ->when($adv !== null, fn ($query) => $query->where('advertiser', $adv))
            ->orderByDesc('date')->orderByDesc('id')->get()
            ->map(static fn (object $row): array => [
                ...json_decode($row->details, true, flags: JSON_THROW_ON_ERROR),
                'id' => (string) $row->id, 'kind' => $row->kind, 'date' => $row->date,
                'advertiser' => $row->advertiser, 'store' => $row->store, 'amount' => (float) $row->amount,
                'editable' => true, 'source' => 'Database',
            ]);

        $target = MonthlyRevenueTarget::forMonth($end->year, $end->month);

        return response()->json([
            'entries' => $rows,
            'stores' => self::STORES[$channel],
            'advertisers' => RecentStaffOptions::advertisers($sales),
            'sales' => $store === null ? $sales->when($adv !== null, fn ($query) => $query->where('adv', $adv))->whereBetween('invoice_date', $dates)
                ->select('invoice_date', 'status')->selectRaw('COUNT(*) AS orders, SUM(omset) AS gross, SUM(shipping_fee) AS shipping')
                ->groupBy('invoice_date', 'status')->orderBy('invoice_date')->get() : [],
            'monthly_target' => $target['target_revenue'],
            'pareto' => $target['pareto'],
        ])->header('Cache-Control', 'no-store');
    }

    public function save(Request $request, string $channel, string $kind, ?int $id = null): JsonResponse
    {
        $money = ['required', 'numeric', 'min:0', 'max:999999999999'];
        $rules = ['date' => ['required', 'date_format:Y-m-d'], 'store' => ['required', Rule::in(self::STORES[$channel])]];
        if ($kind === 'admin') {
            $rules['components'] = ['required', 'array', 'size:9', 'list'];
            $rules['components.*'] = $money;
        } else {
            $platform = $channel === 'shopee' ? 'shopee' : 'tiktokshop';
            $rules['advertiser'] = ['required', 'string', 'max:255', Rule::exists('eridigma_transactions', 'adv')
                ->where(fn ($query) => $query->whereRaw("LOWER(REPLACE(TRIM(adv_platform), ' ', '')) = ?", [$platform]))];
            if ($channel === 'shopee') {
                $rules += ['storeAds' => $money, 'storeRevenue' => $money, 'products' => ['required', 'array', 'max:100'],
                    'products.*' => ['array:budget,impressions,clicks'], 'products.*.budget' => $money,
                    'products.*.impressions' => $money, 'products.*.clicks' => $money];
            } else {
                foreach (['budget', 'dashboardRevenue', 'impressions', 'leadDashboard'] as $field) {
                    $rules[$field] = $money;
                }
            }
        }
        $data = $request->validate($rules);
        $amount = match (true) {
            $kind === 'admin' => array_sum(array_slice($data['components'], 1)),
            $channel === 'shopee' => $data['storeAds'] + array_sum(array_column($data['products'], 'budget')),
            default => $data['budget'],
        };
        $values = [
            'date' => $data['date'], 'store' => $data['store'], 'advertiser' => $data['advertiser'] ?? null,
            'amount' => $amount, 'details' => json_encode($data, JSON_THROW_ON_ERROR), 'updated_at' => now(),
        ];
        if ($id === null) {
            $id = DB::table('marketplace_entries')->insertGetId([...$values, 'kind' => $kind, 'channel' => $channel, 'created_at' => now()]);
        } else {
            $entry = DB::table('marketplace_entries')->where(compact('id', 'channel', 'kind'));
            abort_unless($entry->update($values) || $entry->exists(), 404);
        }

        return response()->json(['id' => $id]);
    }

    public function destroy(string $channel, string $kind, int $id): JsonResponse
    {
        abort_unless(DB::table('marketplace_entries')->where(compact('id', 'kind', 'channel'))->delete(), 404);

        return response()->json(['deleted' => true]);
    }
}
