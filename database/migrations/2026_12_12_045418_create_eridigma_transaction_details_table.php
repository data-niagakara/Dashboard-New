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
        Schema::create('eridigma_transaction_details', function (Blueprint $table): void {
            $table->id();
            $table->string('source_detail_id', 64)->unique();
            $table->foreignId('transaction_id')->constrained('eridigma_transactions')->cascadeOnDelete();
            $table->string('product_name', 255);
            $table->unsignedInteger('quantity')->default(1);
            $table->decimal('omset', 18, 2)->nullable();
            $table->timestamps();

            $table->index('product_name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('eridigma_transaction_details');
    }
};
