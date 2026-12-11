<?php

namespace App\Services\Eridigma;

use Illuminate\Support\Facades\Http;
use RuntimeException;
use Throwable;

class TransactionClient
{
    /**
     * @return array{
     *     content: list<array<string, mixed>>,
     *     total_pages: int|null,
     *     last_page: int|null,
     *     has_next: bool|null,
     *     page_size: int
     * }
     */
    public function page(int $page): array
    {
        $baseUrl = rtrim((string) config('services.eridigma.base_url'), '/');
        $path = trim((string) config('services.eridigma.transactions_path'), '/');
        $header = trim((string) config('services.eridigma.api_key_header'));
        $apiKey = trim((string) config('services.eridigma.api_key'));
        $pageSize = (int) config('services.eridigma.page_size', 100);

        if ($page < 0 || $baseUrl === '' || $path === '' || $header === '' || $apiKey === '' || $pageSize < 1) {
            throw new RuntimeException('Konfigurasi request API Eridigma tidak valid.');
        }

        try {
            $response = Http::withHeaders([$header => $apiKey])
                ->acceptJson()
                ->connectTimeout(5)
                ->timeout(15)
                ->retry(2, 250, throw: false)
                ->get($baseUrl.'/'.$path, ['page' => $page, 'size' => $pageSize]);
        } catch (Throwable $exception) {
            throw new RuntimeException('Gagal menghubungi API Eridigma.', previous: $exception);
        }

        if (! $response->successful()) {
            throw new RuntimeException('API Eridigma mengembalikan HTTP '.$response->status().'.');
        }

        $payload = $response->json();
        $content = is_array($payload) ? ($payload['content'] ?? null) : null;

        if (! is_array($content)) {
            throw new RuntimeException('Format response API Eridigma tidak sesuai: content tidak ditemukan.');
        }

        foreach ($content as $record) {
            if (! is_array($record) || ! isset($record['id'])) {
                throw new RuntimeException('Format transaksi API Eridigma tidak memiliki ID.');
            }
        }

        return [
            'content' => array_values($content),
            'total_pages' => $this->totalPages($payload, $pageSize),
            'last_page' => $this->lastPage($payload),
            'has_next' => $this->hasNextPage($payload),
            'page_size' => $pageSize,
        ];
    }

    /** @return list<array<string, mixed>> */
    public function all(?string $sinceDate = null): array
    {
        $maxPages = (int) config('services.eridigma.max_pages', 100);
        $records = [];

        for ($page = 0; $page < $maxPages; $page++) {
            $response = $this->page($page);
            $content = $response['content'];
            $everyRecordIsOlder = $sinceDate !== null && $content !== [];

            foreach ($content as $record) {
                $date = (string) ($record['invoiceDate'] ?? '');
                if ($sinceDate !== null && (preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) !== 1 || $date >= $sinceDate)) {
                    $everyRecordIsOlder = false;
                }

                $records[(string) $record['id']] = $record;
            }

            if ($everyRecordIsOlder || $this->isLastPage($page, $response)
                || ($response['total_pages'] === null && $response['last_page'] === null && $response['has_next'] === null
                    && count($content) < $response['page_size'])) {
                return array_values($records);
            }
        }

        throw new RuntimeException('Batas pagination API Eridigma tercapai; data mungkin belum lengkap.');
    }

    /** @param array<string, mixed> $payload */
    private function totalPages(array $payload, int $pageSize): ?int
    {
        foreach ([$payload['meta'] ?? [], $payload['pagination'] ?? [], $payload] as $section) {
            if (! is_array($section)) {
                continue;
            }

            foreach (['totalPages', 'total_pages', 'pageCount', 'page_count'] as $key) {
                if (isset($section[$key]) && is_numeric($section[$key])) {
                    return (int) $section[$key];
                }
            }

            foreach (['totalElements', 'total_elements', 'totalRecords', 'total_records', 'totalCount', 'total_count'] as $key) {
                if (isset($section[$key]) && is_numeric($section[$key])) {
                    return (int) ceil((int) $section[$key] / $pageSize);
                }
            }
        }

        return null;
    }

    /** @param array<string, mixed> $payload */
    private function lastPage(array $payload): ?int
    {
        foreach ([$payload['meta'] ?? [], $payload['pagination'] ?? [], $payload] as $section) {
            if (! is_array($section)) {
                continue;
            }

            foreach (['lastPage', 'last_page'] as $key) {
                if (isset($section[$key]) && is_numeric($section[$key])) {
                    return (int) $section[$key];
                }
            }
        }

        return null;
    }

    /** @param array<string, mixed> $payload */
    private function hasNextPage(array $payload): ?bool
    {
        foreach ([$payload['meta'] ?? [], $payload['pagination'] ?? [], $payload] as $section) {
            if (! is_array($section)) {
                continue;
            }

            foreach (['hasNext', 'has_next', 'hasNextPage', 'has_next_page'] as $key) {
                if (array_key_exists($key, $section)) {
                    return (bool) $section[$key];
                }
            }
        }

        return null;
    }

    /**
     * @param  array{total_pages: int|null, last_page: int|null, has_next: bool|null}  $response
     */
    private function isLastPage(int $page, array $response): bool
    {
        return ($response['total_pages'] !== null && $page + 1 >= $response['total_pages'])
            || ($response['last_page'] !== null && $page >= $response['last_page'])
            || $response['has_next'] === false;
    }
}
