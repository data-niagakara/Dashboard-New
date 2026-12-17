<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class MonthlyRevenueTargetTest extends TestCase
{
    use RefreshDatabase;

    public function test_allocation_is_validated_atomically_and_consumed_by_the_correct_month(): void
    {
        $this->actingAs(User::factory()->create());
        $shares = ['soscom' => 20.75, 'crm' => 24.25, 'shopee' => 45, 'tiktok' => 10];
        $url = '/api/v1/dashboard/monthly-target';
        $target = ['year' => 2026, 'month' => 12, 'target_revenue' => 1000000];
        DB::table('monthly_targets')->insert(['year' => 2026, 'month' => 11, 'target_revenue' => 2000000]);
        $this->putJson($url, $target + ['pareto' => $shares])->assertOk();
        foreach ([['soscom' => null], ['crm' => 24.26], ['adv' => 0], ['soscom' => -1], ['soscom' => 20.751]] as $change) {
            $this->putJson($url, [...$target, 'target_revenue' => 200, 'pareto' => [...$shares, ...$change]])->assertUnprocessable();
        }
        $range = '?from=2026-12-01&to=2026-12-15';
        $this->getJson('/api/v1/dashboard/data'.$range)->assertOk()->assertJsonPath('data.summary.target_revenue', 1000000)
            ->assertJsonPath('data.summary.pareto.soscom', 20.75);
        $this->getJson('/api/v1/advertiser/dashboard'.$range)->assertOk()->assertJsonPath('data.summary.target_meta', 207500);
        foreach (['/api/v1/marketplaces/shopee/report', '/api/v1/marketplaces/tiktok/report', '/api/v1/cs-crm/dashboard', '/api/v1/operations/weekly'] as $report) {
            $this->getJson($report.$range)->assertOk()->assertJsonPath('pareto.soscom', 20.75);
        }
        $this->putJson($url, $target + ['pareto' => [...$shares, 'soscom' => 0, 'crm' => 45]])->assertOk();
        $this->getJson('/api/v1/cs-crm/dashboard'.$range)->assertJsonPath('pareto.soscom', 0);
        $this->getJson('/api/v1/dashboard/data?from=2026-11-01&to=2026-11-30')->assertOk()
            ->assertJsonPath('data.summary.target_revenue', 2000000)->assertJsonPath('data.summary.pareto', null);
    }

    public function test_existing_adv_and_cs_shares_can_be_edited_as_one_soscom_allocation(): void
    {
        $this->actingAs(User::factory()->create());
        $target = ['year' => 2026, 'month' => 12, 'target_revenue' => 1000000];
        DB::table('monthly_targets')->insert($target + [
            'pareto' => json_encode(['adv' => 18.65, 'cs' => 6.7, 'crm' => 24.65, 'shopee' => 40, 'tiktok' => 10]),
        ]);
        $url = '/api/v1/dashboard/data?from=2026-12-01&to=2026-12-31';
        $shares = $this->getJson($url)->assertOk()->assertJsonCount(4, 'data.summary.pareto')
            ->assertJsonPath('data.summary.pareto.soscom', 25.35)->json('data.summary.pareto');

        $this->putJson('/api/v1/dashboard/monthly-target', $target + ['pareto' => [...$shares, 'soscom' => 30, 'crm' => 20]])->assertOk();
        $this->getJson($url)->assertOk()->assertJsonPath('data.summary.pareto.soscom', 30)
            ->assertJsonPath('data.summary.pareto.crm', 20)->assertJsonCount(4, 'data.summary.pareto');
    }
}
