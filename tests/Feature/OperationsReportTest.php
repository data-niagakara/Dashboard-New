<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class OperationsReportTest extends TestCase
{
    use RefreshDatabase;

    public function test_reports_share_synced_orders_and_include_only_their_requested_dimensions(): void
    {
        $this->travelTo(now('Asia/Jakarta')->setDate(2026, 12, 16));
        $this->getJson('/api/v1/operations/customers')->assertUnauthorized();
        $this->actingAs(User::factory()->create());
        $order = DB::table('eridigma_transactions')->insertGetId(['source_id' => 'a', 'invoice_date' => '2026-12-11',
            'omset' => 100, 'status' => 'Return', 'adv' => 'Tim A', 'adv_platform' => 'Shopee', 'customer_name' => 'A']);
        foreach (['Paket 2', 'Paket 3'] as $product) {
            DB::table('eridigma_transaction_details')->insert(['transaction_id' => $order, 'source_detail_id' => $product,
                'product_name' => $product, 'quantity' => 1, 'omset' => 50]);
        }
        DB::table('eridigma_transactions')->insert(['source_id' => 'b', 'invoice_date' => '2026-12-12', 'status' => 'Success']);
        $range = '?from=2026-12-01&to=2026-12-31';
        $this->getJson('/api/v1/operations/products'.$range)->assertOk()->assertJsonCount(2, 'products')
            ->assertJsonCount(2, 'rows.0.items')->assertJsonMissingPath('rows.0.customer_name');
        $this->getJson('/api/v1/operations/weekly'.$range)->assertOk()->assertJsonCount(2, 'rows')->assertJsonPath('marketplace', []);
        $this->getJson('/api/v1/operations/returns'.$range)->assertOk()->assertJsonCount(1, 'rows')->assertJsonPath('rows.0.status', 'Return');
        $this->getJson('/api/v1/operations/customers')->assertOk()->assertJsonPath('rows.0.customer_name', 'A');
        $this->getJson('/api/v1/operations/products'.$range.'&after='.$order)->assertOk()->assertJsonCount(1, 'rows');
        $this->getJson('/api/v1/marketplaces/shopee/report'.$range.'&adv=Tim%20B')->assertOk()
            ->assertJsonPath('advertisers', ['Tim A'])->assertJsonPath('stores', ['Nature Craft Indonesia', 'Farma.Life', 'Naturavita.id'])->assertJsonCount(0, 'sales');
        $this->postJson('/api/v1/marketplaces/tiktok/admin', ['date' => '2026-12-11', 'store' => 'Farma.Life', 'components' => array_fill(0, 9, 0)])
            ->assertUnprocessable()->assertJsonValidationErrors('store');
    }

    public function test_staff_choices_follow_recent_invoice_dates_independently_of_the_report_period(): void
    {
        $this->travelTo(now('Asia/Jakarta')->setDate(2026, 12, 16)->startOfDay());
        $this->actingAs(User::factory()->create());
        foreach (['Past' => '2026-09-15', 'First' => '2026-09-16', 'Today' => '2026-12-16', 'Future' => '2026-12-17'] as $name => $date) {
            foreach (['CRM', 'Shopee', 'Tiktokshop'] as $platform) {
                DB::table('eridigma_transactions')->insert([
                    'source_id' => $platform.$name, 'invoice_date' => $date, 'status' => 'Success',
                    'adv_platform' => $platform, 'adv' => $platform.$name, 'cs_name' => 'Staff'.$name, 'cs_ro' => true,
                ]);
            }
        }
        $oldPeriod = '?from=2026-09-01&to=2026-09-15';
        $this->getJson('/api/v1/advertiser/dashboard'.$oldPeriod)->assertOk()->assertJsonPath('data.advertisers', ['CRMFirst', 'CRMToday']);
        $all = ['CRMFirst', 'CRMToday', 'ShopeeFirst', 'ShopeeToday', 'TiktokshopFirst', 'TiktokshopToday'];
        $this->getJson('/api/v1/cs-crm/dashboard'.$oldPeriod)->assertOk()->assertJsonPath('options.staff', ['StaffFirst', 'StaffToday'])
            ->assertJsonPath('options.advertisers', $all);
        foreach (['shopee' => 'Shopee', 'tiktok' => 'Tiktokshop'] as $channel => $platform) {
            $this->getJson('/api/v1/marketplaces/'.$channel.'/report'.$oldPeriod)->assertOk()
                ->assertJsonPath('advertisers', [$platform.'First', $platform.'Today'])->assertJsonCount(1, 'sales');
        }
        $this->getJson('/api/v1/operations/weekly'.$oldPeriod)->assertOk()->assertJsonPath('advertisers', $all)->assertJsonCount(3, 'rows');
        $this->getJson('/api/v1/operations/customers')->assertOk()->assertJsonPath('advertisers', $all)
            ->assertJsonPath('crm_names', ['StaffFirst', 'StaffToday'])->assertJsonCount(12, 'rows');
    }
}
