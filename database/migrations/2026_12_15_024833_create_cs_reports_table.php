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
        Schema::create('cs_reports', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->string('cs');
            $table->string('advertiser');
            $table->string('platform', 100);
            $table->string('product');
            $table->unsignedInteger('lead_cs');
            $table->timestamps();
            $table->index(['date', 'cs']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cs_reports');
    }
};
