<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('eridigma_transactions', function (Blueprint $table): void {
            $table->boolean('cs_ro')->nullable();
            $table->date('return_date')->nullable();
            $table->decimal('shipping_fee', 18, 2)->nullable();
            $table->string('customer_name', 255)->nullable();
            $table->string('customer_phone', 64)->nullable();
            $table->index(['invoice_date', 'cs_ro']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('eridigma_transactions', function (Blueprint $table): void {
            $table->dropIndex(['invoice_date', 'cs_ro']);
            $table->dropColumn(['cs_ro', 'return_date', 'shipping_fee', 'customer_name', 'customer_phone']);
        });
    }
};
