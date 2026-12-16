<?php

namespace App\Services;

use Illuminate\Support\Facades\DB;

class MonthlyRevenueTarget
{
    /** @return array{target_revenue: float, pareto: ?array<string, float>, available: bool} */
    public static function forMonth(int $year, int $month): array
    {
        $row = DB::table('monthly_targets')->where(compact('year', 'month'))->first(['target_revenue', 'pareto']);

        return [
            'target_revenue' => (float) ($row->target_revenue ?? 0),
            'pareto' => isset($row->pareto) ? json_decode($row->pareto, true, flags: JSON_THROW_ON_ERROR) : null,
            'available' => $row !== null,
        ];
    }
}
