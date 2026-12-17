<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

class MonthlyRevenueTarget
{
    public const CHANNELS = ['soscom' => 'Soscom', 'crm' => 'CRM', 'shopee' => 'Shopee', 'tiktok' => 'TikTok Shop'];

    /** @return array{target_revenue: float, pareto: ?array<string, float>, available: bool} */
    public static function forMonth(int $year, int $month): array
    {
        $row = DB::table('monthly_targets')->where(compact('year', 'month'))->first(['target_revenue', 'pareto']);
        $shares = isset($row->pareto) ? json_decode($row->pareto, true, flags: JSON_THROW_ON_ERROR) : null;
        if (isset($shares['adv'], $shares['cs'])) {
            $shares['soscom'] = round($shares['adv'] + $shares['cs'], 2);
            unset($shares['adv'], $shares['cs']);
        }

        return [
            'target_revenue' => (float) ($row->target_revenue ?? 0),
            'pareto' => $shares,
            'available' => $row !== null,
        ];
    }
}
