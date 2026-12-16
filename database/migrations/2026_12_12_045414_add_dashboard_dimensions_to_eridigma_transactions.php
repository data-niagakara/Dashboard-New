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
            $table->string('adv', 255)->nullable();
            $table->string('cs_name', 255)->nullable();
            $table->string('province', 255)->nullable();
            $table->string('expedition', 255)->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('eridigma_transactions', function (Blueprint $table): void {
            $table->dropColumn(['adv', 'cs_name', 'province', 'expedition']);
        });
    }
};
