<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class DailyTransactionSummaryTest extends TestCase
{
    use RefreshDatabase;

    public function test_daily_totals_count_each_invoice_once_and_sum_all_its_units(): void
    {
        $this->actingAs(User::factory()->create());
        $orders = [
            ['2026-12-01', 'Meta Interaksi WA', 100, false],
            ['2026-12-01', 'META', 70, true],
            ['2026-12-01', 'Shopee', 50, false],
            ['2026-12-01', 'TikTok Shop', 20, false],
            ['2026-12-01', 'CRM', 10, true],
            ['2026-12-02', 'TikTok', 80, false],
            ['2026-11-30', 'Meta', 200, false],
        ];
        foreach ($orders as $index => [$date, $platform, $omset, $repeat]) {
            $id = DB::table('eridigma_transactions')->insertGetId([
                'source_id' => (string) $index, 'invoice_date' => $date, 'adv_platform' => $platform,
                'status' => $index === 1 ? 'Return' : 'Success', 'omset' => $omset, 'cs_ro' => $repeat,
            ]);
            if ($index === 0) {
                foreach ([2, 3] as $quantity) {
                    DB::table('eridigma_transaction_details')->insert([
                        'transaction_id' => $id, 'source_detail_id' => (string) $quantity,
                        'product_name' => 'Produk '.$quantity, 'quantity' => $quantity,
                    ]);
                }
            }
        }

        $this->getJson('/api/v1/dashboard/data?from=2026-12-01&to=2026-12-02')->assertOk()
            ->assertJsonPath('data.daily_summary.0', [
                'date' => '2026-12-01', 'invoices' => 5, 'quantity' => 5,
                'meta' => 170, 'shopee' => 50, 'tiktok' => 20, 'omset' => 250,
            ])->assertJsonPath('data.daily_summary.1.tiktok', 0)
            ->assertJsonPath('data.daily_summary.1.quantity', 0)
            ->assertJsonPath('data.summary.gross_omset', 330)
            ->assertJsonCount(2, 'data.daily_summary')
            ->assertJsonPath('data.daily_trend.0', ['date' => '2026-12-01', 'omset' => 250]);
    }
}
