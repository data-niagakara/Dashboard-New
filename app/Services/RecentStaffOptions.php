<?php

namespace App\Services;

use Carbon\CarbonImmutable;
use Illuminate\Database\Query\Builder;
use Illuminate\Support\Facades\DB;

class RecentStaffOptions
{
    /** @return list<string> */
    public static function advertisers(?Builder $transactions = null): array
    {
        return self::names('adv', $transactions ?? DB::table('eridigma_transactions'));
    }

    /** @return list<string> */
    public static function customerServices(Builder $transactions): array
    {
        return self::names('cs_name', $transactions);
    }

    /** @return list<string> */
    private static function names(string $column, Builder $transactions): array
    {
        $today = CarbonImmutable::today('Asia/Jakarta');

        return (clone $transactions)->whereBetween('invoice_date', [
            $today->subMonthsNoOverflow(3)->toDateString(),
            $today->toDateString(),
        ])->whereNotNull($column)->whereRaw("TRIM($column) <> ''")
            ->distinct()->orderBy($column)->pluck($column)->all();
    }
}
