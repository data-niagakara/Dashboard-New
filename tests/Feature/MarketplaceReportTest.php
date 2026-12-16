<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class MarketplaceReportTest extends TestCase
{
    use RefreshDatabase;

    public function test_budget_changes_flow_to_the_dashboard_once_and_fees_stay_separate(): void
    {
        $this->actingAs(User::factory()->create());
        foreach (['Shopee', 'Tiktokshop'] as $platform) {
            DB::table('eridigma_transactions')->insert(['source_id' => $platform, 'invoice_date' => '2026-12-01', 'adv_platform' => $platform, 'adv' => 'Tim', 'status' => 'Packing']);
        }
        $base = '/api/v1/marketplaces/';
        $period = '?from=2026-12-01&to=2026-12-15';
        $details = ['date' => '2026-12-10', 'store' => 'Nature Craft Indonesia', 'advertiser' => 'Tim'];
        $shopee = $details + ['storeAds' => 15, 'storeRevenue' => 100, 'products' => ['Vitameal' => ['budget' => 25, 'clicks' => 3, 'impressions' => 6]]];
        $id = $this->postJson($base.'shopee/budget', $shopee)->assertOk()->json('id');
        $this->postJson($base.'tiktok/budget', ['store' => 'Farmalife'] + $details + ['budget' => 12, 'dashboardRevenue' => 90, 'impressions' => 80, 'leadDashboard' => 9])->assertOk();
        $this->postJson($base.'shopee/admin', $details + ['components' => [100, 1, 2, 3, 0, 0, 0, 0, 0]])->assertOk();
        $dashboard = '/api/v1/dashboard/data'.$period;
        $this->getJson($dashboard)->assertOk()->assertJsonPath('data.summary.ad_spend', 52);
        $this->getJson($dashboard.'&product_name=Vitameal')->assertOk()->assertJsonPath('data.summary.ad_spend', 25);
        $this->getJson($base.'shopee/report'.$period)->assertOk()->assertJsonCount(2, 'entries')->assertJsonPath('entries.0.amount', 6);
        $this->putJson($base.'shopee/budget/'.$id, [...$shopee, 'storeAds' => 30])->assertOk();
        $this->getJson($dashboard)->assertOk()->assertJsonPath('data.summary.ad_spend', 67);
        $this->deleteJson($base.'tiktok/budget/'.$id)->assertNotFound();
        $this->deleteJson($base.'shopee/budget/'.$id)->assertOk();
        $this->getJson($dashboard)->assertOk()->assertJsonPath('data.summary.ad_spend', 12);
    }

    public function test_sales_are_scoped_to_marketplace_and_date_with_each_order_counted_once(): void
    {
        $this->actingAs(User::factory()->create());
        foreach ([['Shopee', 'Success', 100], ['Shopee', 'Return', 20], ['TikTok Shop', 'Success', 60], ['Meta', 'Success', 30]] as [$platform, $status, $gross]) {
            DB::table('eridigma_transactions')->insert(['source_id' => $platform.$status, 'invoice_date' => '2026-12-05',
                'adv_platform' => $platform, 'status' => $status, 'omset' => $gross, 'shipping_fee' => 5]);
        }
        $report = '/api/v1/marketplaces/shopee/report?from=2026-12-01&to=2026-12-10';
        $sales = $this->getJson($report)->assertOk()->assertJsonCount(2, 'sales')->json('sales');
        $this->assertEquals(120, array_sum(array_column($sales, 'gross')));
        $this->assertEquals(2, array_sum(array_column($sales, 'orders')));
        $this->getJson($report.'&store=Toko')->assertOk()->assertJsonCount(0, 'sales');
        $this->getJson(str_replace('shopee', 'tiktok', $report))->assertOk()->assertJsonCount(1, 'sales');
    }
}
