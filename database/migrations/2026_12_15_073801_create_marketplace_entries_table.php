<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('marketplace_entries', function (Blueprint $table): void {
            $table->id();
            $table->string('channel', 12);
            $table->string('kind', 10);
            $table->date('date');
            $table->string('store');
            $table->string('advertiser')->nullable();
            $table->decimal('amount', 18, 2);
            $table->json('details');
            $table->timestamps();
            $table->index(['channel', 'date', 'store']);
            $table->index(['kind', 'date']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('marketplace_entries');
    }
};
