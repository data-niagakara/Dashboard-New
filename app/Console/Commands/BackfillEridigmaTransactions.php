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

#[Signature('app:backfill-eridigma-transactions {--from=2024-01-01} {--max-pages=50} {--refresh : Re-read existing transactions to populate expanded dashboard details}')]
#[Description('Import or refresh historical Eridigma transactions in resumable page batches')]
class BackfillEridigmaTransactions extends Command
{
    public function handle(TransactionClient $client, TransactionStore $store): int
    {
        $sinceDate = (string) $this->option('from');
        $maxPages = (int) $this->option('max-pages');
        $runType = $this->option('refresh') ? 'refresh' : 'backfill';

        if (! $this->isValidDate($sinceDate) || $maxPages < 1 || $maxPages > 100) {
            $this->error('Tanggal --from harus YYYY-MM-DD dan --max-pages harus antara 1 dan 100.');

            return self::INVALID;
        }

        $run = DB::table('eridigma_sync_runs')
            ->where('type', $runType)
            ->whereDate('since_date', $sinceDate)
            ->orderByDesc('id')
            ->first();

        if ($run?->status === 'completed') {
            $this->info('Backfill untuk tanggal tersebut sudah selesai.');

            return self::SUCCESS;
        }

        $now = CarbonImmutable::now('UTC')->toDateTimeString();

        if ($run === null) {
            $runId = DB::table('eridigma_sync_runs')->insertGetId([
                'type' => $runType,
                'since_date' => $sinceDate,
                'next_page' => 0,
                'records_read' => 0,
                'records_stored' => 0,
                'status' => 'running',
                'started_at' => $now,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $nextPage = 0;
            $recordsRead = 0;
            $recordsStored = 0;
        } else {
            $runId = (int) $run->id;
            $nextPage = (int) $run->next_page;
            $recordsRead = (int) $run->records_read;
            $recordsStored = (int) $run->records_stored;

            DB::table('eridigma_sync_runs')->where('id', $runId)->update([
                'status' => 'running',
                'last_error' => null,
                'finished_at' => null,
                'updated_at' => $now,
            ]);
        }

        $pageSize = (int) config('services.eridigma.page_size', 100);
        $processedPages = 0;

        try {
            while ($processedPages < $maxPages) {
                $page = $client->page($nextPage);
                $recordsRead += count($page['content']);
                $inRange = array_values(array_filter($page['content'], fn (array $record): bool => $this->isValidDate((string) ($record['invoiceDate'] ?? ''))
                    && (string) $record['invoiceDate'] >= $sinceDate
                ));
                $recordsStored += $store->upsert($inRange);
                $processedPages++;

                $allDatesAreOlder = $page['content'] !== [] && count(array_filter(
                    $page['content'],
                    fn (array $record): bool => $this->isValidDate((string) ($record['invoiceDate'] ?? ''))
                        && (string) $record['invoiceDate'] < $sinceDate,
                )) === count($page['content']);

                $nextPage++;
                $completed = $allDatesAreOlder
                    || ($page['total_pages'] !== null && $nextPage >= $page['total_pages'])
                    || ($page['last_page'] !== null && $nextPage > $page['last_page'])
                    || $page['has_next'] === false
                    || ($page['total_pages'] === null && $page['last_page'] === null && $page['has_next'] === null
                        && count($page['content']) < $pageSize);
                $updatedAt = CarbonImmutable::now('UTC')->toDateTimeString();

                DB::table('eridigma_sync_runs')->where('id', $runId)->update([
                    'next_page' => $nextPage,
                    'records_read' => $recordsRead,
                    'records_stored' => $recordsStored,
                    'status' => $completed ? 'completed' : 'running',
                    'finished_at' => $completed ? $updatedAt : null,
                    'updated_at' => $updatedAt,
                ]);

                if ($completed) {
                    $this->info(sprintf(
                        'Backfill selesai: %s record dibaca, %s record disimpan sampai page %s.',
                        number_format($recordsRead, 0, ',', '.'),
                        number_format($recordsStored, 0, ',', '.'),
                        $nextPage - 1,
                    ));

                    return self::SUCCESS;
                }

                $this->line(sprintf('Page %d selesai (%s record).', $nextPage - 1, count($page['content'])));
            }
        } catch (Throwable $exception) {
            $failedAt = CarbonImmutable::now('UTC')->toDateTimeString();
            DB::table('eridigma_sync_runs')->where('id', $runId)->update([
                'next_page' => $nextPage,
                'records_read' => $recordsRead,
                'records_stored' => $recordsStored,
                'status' => 'failed',
                'last_error' => $exception->getMessage(),
                'finished_at' => $failedAt,
                'updated_at' => $failedAt,
            ]);

            $this->error(sprintf('Gagal di page %d. Progress tersimpan dan dapat dilanjutkan: %s', $nextPage, $exception->getMessage()));

            return self::FAILURE;
        }

        $pausedAt = CarbonImmutable::now('UTC')->toDateTimeString();
        DB::table('eridigma_sync_runs')->where('id', $runId)->update([
            'next_page' => $nextPage,
            'records_read' => $recordsRead,
            'records_stored' => $recordsStored,
            'status' => 'paused',
            'updated_at' => $pausedAt,
        ]);

        $this->info(sprintf(
            'Batch selesai: %s halaman diproses. Jalankan kembali perintah yang sama untuk melanjutkan dari page %d.',
            $processedPages,
            $nextPage,
        ));

        return self::SUCCESS;
    }

    private function isValidDate(string $date): bool
    {
        if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) !== 1) {
            return false;
        }

        [$year, $month, $day] = array_map('intval', explode('-', $date));

        return checkdate($month, $day, $year);
    }
}
