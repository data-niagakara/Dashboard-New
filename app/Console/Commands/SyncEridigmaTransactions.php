<?php

namespace App\Console\Commands;

use App\Services\Eridigma\TransactionClient;
use App\Services\Eridigma\TransactionStore;
use Carbon\CarbonImmutable;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Throwable;

#[Signature('app:sync-eridigma-transactions')]
#[Description('Synchronize transactions from the current month into the local database')]
class SyncEridigmaTransactions extends Command
{
    public function handle(TransactionClient $client, TransactionStore $store): int
    {
        $now = CarbonImmutable::now('Asia/Jakarta');
        $sinceDate = $now->startOfMonth()->toDateString();
        $startedAt = CarbonImmutable::now('UTC');
        $runId = DB::table('eridigma_sync_runs')->insertGetId([
            'type' => 'incremental',
            'since_date' => $sinceDate,
            'next_page' => 0,
            'records_read' => 0,
            'records_stored' => 0,
            'status' => 'running',
            'started_at' => $startedAt->toDateTimeString(),
            'created_at' => $startedAt->toDateTimeString(),
            'updated_at' => $startedAt->toDateTimeString(),
        ]);

        try {
            $records = $client->all($sinceDate);
            $stored = $store->upsert($records);
            $finishedAt = CarbonImmutable::now('UTC')->toDateTimeString();

            DB::table('eridigma_sync_runs')->where('id', $runId)->update([
                'records_read' => count($records),
                'records_stored' => $stored,
                'status' => 'completed',
                'finished_at' => $finishedAt,
                'updated_at' => $finishedAt,
            ]);
        } catch (Throwable $exception) {
            $failedAt = CarbonImmutable::now('UTC')->toDateTimeString();
            DB::table('eridigma_sync_runs')->where('id', $runId)->update([
                'status' => 'failed',
                'last_error' => $exception->getMessage(),
                'finished_at' => $failedAt,
                'updated_at' => $failedAt,
            ]);

            $this->error('Sinkronisasi gagal: '.$exception->getMessage());

            return self::FAILURE;
        }

        $this->info(sprintf('Sinkronisasi selesai. %s transaksi bulan ini dibaca dan disimpan.', number_format($stored, 0, ',', '.')));

        return self::SUCCESS;
    }
}
