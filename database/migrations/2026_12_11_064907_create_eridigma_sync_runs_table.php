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
        Schema::create('eridigma_sync_runs', function (Blueprint $table): void {
            $table->id();
            $table->string('type', 24);
            $table->date('since_date')->nullable();
            $table->unsignedInteger('next_page')->default(0);
            $table->unsignedBigInteger('records_read')->default(0);
            $table->unsignedBigInteger('records_stored')->default(0);
            $table->string('status', 24)->default('running');
            $table->text('last_error')->nullable();
            $table->timestamp('started_at');
            $table->timestamp('finished_at')->nullable();
            $table->timestamps();

            $table->index(['type', 'since_date', 'status']);
            $table->index(['status', 'started_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('eridigma_sync_runs');
    }
};
