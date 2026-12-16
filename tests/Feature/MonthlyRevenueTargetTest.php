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
        $shares = ['adv' => 12.75, 'cs' => 7.25, 'crm' => 25, 'shopee' => 45, 'tiktok' => 10];
        $url = '/api/v1/dashboard/monthly-target';
        $target = ['year' => 2026, 'month' => 12, 'target_revenue' => 1000000];
        DB::table('monthly_targets')->insert(['year' => 2026, 'month' => 11, 'target_revenue' => 2000000]);
        $this->putJson($url, $target + ['pareto' => $shares])->assertOk();
        foreach ([['cs' => null], ['cs' => 7.26], ['adv' => 1], ['adv' => -1], ['cs' => 7.251]] as $change) {
            $this->putJson($url, [...$target, 'target_revenue' => 200, 'pareto' => [...$shares, ...$change]])->assertUnprocessable();
        }
        $range = '?from=2026-12-01&to=2026-12-15';
        $this->getJson('/api/v1/dashboard/data'.$range)->assertOk()->assertJsonPath('data.summary.target_revenue', 1000000)
            ->assertJsonPath('data.summary.pareto.cs', 7.25);
        $this->getJson('/api/v1/advertiser/dashboard'.$range)->assertOk()->assertJsonPath('data.summary.target_meta', 127500);
        foreach (['/api/v1/marketplaces/shopee/report', '/api/v1/marketplaces/tiktok/report', '/api/v1/cs-crm/dashboard', '/api/v1/operations/weekly'] as $report) {
            $this->getJson($report.$range)->assertOk()->assertJsonPath('pareto.adv', 12.75);
        }
        $this->putJson($url, $target + ['pareto' => [...$shares, 'adv' => 20, 'cs' => 0]])->assertOk();
        $this->getJson('/api/v1/cs-crm/dashboard'.$range)->assertJsonPath('pareto.cs', 0);
        $this->getJson('/api/v1/dashboard/data?from=2026-11-01&to=2026-11-30')->assertOk()
            ->assertJsonPath('data.summary.target_revenue', 2000000)->assertJsonPath('data.summary.pareto', null);
    }
}
