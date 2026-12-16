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
        Schema::create('ad_spends', function (Blueprint $table): void {
            $table->id();
            $table->date('date');
            $table->string('platform', 100);
            $table->string('adv', 255);
            $table->string('product_name', 255);
            $table->decimal('amount', 18, 2);
            $table->unsignedBigInteger('impressions')->default(0);
            $table->unsignedBigInteger('lead_dashboard')->default(0);
            $table->timestamps();

            $table->index(['date', 'adv', 'product_name']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ad_spends');
    }
};
