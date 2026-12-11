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
        Schema::create('eridigma_transactions', function (Blueprint $table): void {
            $table->id();
            $table->string('source_id', 64)->unique();
            $table->string('code', 128)->nullable();
            $table->date('invoice_date');
            $table->string('adv_platform', 100)->nullable();
            $table->string('status', 64);
            $table->decimal('omset', 18, 2)->nullable();
            $table->timestamp('source_created_at')->nullable();
            $table->timestamp('source_updated_at')->nullable();
            $table->timestamps();

            $table->index(['invoice_date', 'status']);
            $table->index(['invoice_date', 'status', 'adv_platform']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('eridigma_transactions');
    }
};
