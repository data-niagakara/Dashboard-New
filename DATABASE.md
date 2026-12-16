# Desain Database

## Kondisi saat ini

Dashboard MVP kini menyimpan transaksi API Eridigma di database aplikasi lokal (SQLite pada development). Tidak perlu membuat database terpisah untuk prototipe ini; gunakan database aplikasi yang sama. Sebelum produksi, pindahkan konfigurasi ke MySQL/PostgreSQL terkelola dan atur backup.

| Tabel aplikasi | Kolom dan tipe | Indeks/kunci | Alasan |
|---|---|---|---|
| `eridigma_transactions` | `id` bigint; `source_id` varchar(64); `code` varchar(128) nullable; `invoice_date` date; `adv_platform` varchar(100) nullable; `adv`, `cs_name`, `province`, `expedition` varchar(255) nullable; `cs_ro` boolean nullable; `status` varchar(64); `return_date` date nullable; `shipping_fee`, `omset` decimal(18,2) nullable; `customer_name` varchar(255) nullable; `customer_phone` varchar(64) nullable; source timestamps; timestamps | PK `id`; unique `source_id`; indexes `(invoice_date, status)`, `(invoice_date, status, adv_platform)`, `(invoice_date, cs_ro)` | Fakta transaksi dari API Eridigma untuk tren, filter advertiser, segmentasi pelanggan, provinsi, ekspedisi, retur, dan data transaksi ADV. `customer_name`/`customer_phone` adalah PII; akses dibatasi lewat halaman login dan data disimpan hanya karena tabel transaksi ADV memerlukannya. |
| `eridigma_transaction_details` | `id` bigint; `source_detail_id` varchar(64); `transaction_id` bigint; `product_name` varchar(255); `quantity` unsigned integer; `omset` decimal(18,2) nullable; timestamps | PK `id`; unique `source_detail_id`; FK `transaction_id` → `eridigma_transactions.id` (cascade delete); index `product_name` | Menyimpan baris produk dari API untuk filter produk dan perhitungan omset/kuantitas per produk. |
| `ad_spends` | `id` bigint; `date` date; `platform` varchar(100); `adv`, `product_name` varchar(255); `amount` decimal(18,2); `impressions`, `lead_dashboard` unsigned bigint default 0; timestamps | PK `id`; index `(date, adv, product_name)` | Menyimpan setiap input budget secara permanen. Nilai budget dijumlahkan sesuai tanggal/filter dan ikut ke total budget dashboard; impresi dan lead disimpan per input. |
| `monthly_targets` | `id` bigint; `year` unsigned smallint; `month` unsigned tinyint; `target_revenue` decimal(18,2); timestamps | PK `id`; unique `(year, month)` | Satu target revenue bersama untuk tiap bulan, dipakai halaman dashboard dan menjadi dasar alokasi target ADV/Soscom 20%. |
| `eridigma_sync_runs` | `id` bigint; `type` varchar(24); `since_date` date nullable; `next_page` unsigned integer; `records_read`, `records_stored` unsigned bigint; `status` varchar(24); `last_error` text nullable; `started_at`, `finished_at` timestamp; timestamps | PK `id`; index `(type, since_date, status)` dan `(status, started_at)` | Menyimpan checkpoint impor histori dan status sinkronisasi supaya backfill bisa dilanjutkan setelah berhenti/gagal. |

Tabel infrastruktur Laravel di bawah tetap ada untuk akun, sesi, cache, antrean, dan reset password.

Tabel infrastruktur Laravel berikut tersedia untuk akun, sesi, cache, antrean, dan reset password. Database lokal pengembangan menggunakan SQLite; deployment perlu menjalankan migration yang sama pada database hosting.

| Tabel | Kolom dan tipe saat ini | Indeks/kunci | Alasan |
|---|---|---|---|
| `users` | `id` bigint; `name` varchar; `email` varchar; `email_verified_at` timestamp nullable; `password` varchar; `remember_token` varchar nullable; `created_at`, `updated_at` timestamp | PK `id`; unique `email` | Akun login admin bawaan Laravel; batasi pembuatan akun melalui seed/setup aman, bukan registrasi terbuka. |
| `password_reset_tokens` | `email` varchar; `token` varchar; `created_at` timestamp nullable | PK `email` | Reset password framework. |
| `sessions` | `id` varchar; `user_id` bigint nullable; `ip_address` varchar(45) nullable; `user_agent` text nullable; `payload` long text; `last_activity` integer | PK `id`; index `user_id`, `last_activity` | Sesi database Laravel jika driver session menggunakannya. |
| `cache` | `key` varchar; `value` medium text; `expiration` bigint | PK `key`; index `expiration` | Cache database Laravel jika driver terkait dipakai. |
| `cache_locks` | `key` varchar; `owner` varchar; `expiration` bigint | PK `key`; index `expiration` | Lock untuk cache/database driver. |
| `jobs` | `id` bigint; `queue` varchar; `payload` long text; `attempts` unsigned smallint; `reserved_at`, `available_at`, `created_at` unsigned integer | PK `id`; index `queue` | Queue database Laravel jika dikonfigurasi. |
| `job_batches` | `id` varchar; `name` varchar; `total_jobs`, `pending_jobs`, `failed_jobs` integer; `failed_job_ids` long text; `options` medium text nullable; `cancelled_at`, `created_at`, `finished_at` integer nullable sesuai migration | PK `id` | Batch queue Laravel. |
| `failed_jobs` | `id` bigint; `uuid` varchar; `connection`, `queue` varchar; `payload`, `exception` long text; `failed_at` timestamp | PK `id`; unique `uuid`; index `(connection, queue, failed_at)` | Catatan job gagal Laravel. |

## Model domain usulan (belum diterapkan)

Finalisasi setelah audit kolom Sheet/API, sampel historis, definisi metrik, dan volume. Hindari membuat tabel yang menyimpan metrik turunan saja; simpan fakta dasar dan hitung agregat dari fakta tersebut.

| Tabel usulan | Kolom inti dan tipe | Indeks/kunci usulan | Alasan desain |
|---|---|---|---|
| `sales_orders` | `id` bigint; `source` varchar(32); `source_order_id` varchar(128); `platform` varchar(32); `store_id` FK; `ordered_at` timestamp; `paid_at` timestamp nullable; `status` varchar(32); `currency` char(3); `gross_amount`, `discount_amount`, `shipping_amount`, `net_amount` decimal(18,2); timestamps | unique `(source, source_order_id)`; index `(ordered_at, platform)`; index `(store_id, ordered_at)`; index `status` | Fakta pesanan kanonis; ID sumber menjaga impor idempotent. Jumlah dan definisi final mengikuti data sumber. |
| `order_items` | `id`; `sales_order_id` FK; `product_id` FK nullable; `source_product_id` varchar(128) nullable; `quantity` integer; `unit_price`, `discount_amount`, `line_amount` decimal(18,2) | FK; index `(product_id, sales_order_id)`; unique kandidat `(sales_order_id, source_product_id)` perlu validasi | Analisis produk, paket, dan nilai per item. |
| `products` | `id`; `source_product_id` varchar(128) nullable; `sku` varchar(100) nullable; `name` varchar(255); `is_active` boolean; timestamps | unique kandidat `(source_product_id)` atau `(sku)` sesuai sumber | Dimensi produk yang konsisten lintas halaman. |
| `stores` | `id`; `platform` varchar(32); `source_store_id` varchar(128); `name` varchar(150); `is_active` boolean; timestamps | unique `(platform, source_store_id)` | Dimensi toko untuk Shopee/Tiktokshop dan sumber lain. |
| `order_returns` | `id`; `sales_order_id` FK; `source_return_id` varchar(128) nullable; `status` varchar(32); `returned_at` timestamp nullable; `amount` decimal(18,2); `cost_amount` decimal(18,2) nullable; timestamps | unique kandidat `(source, source_return_id)`; index `(status, returned_at)`; index `(sales_order_id, returned_at)` | Membedakan return/refund dari fakta penjualan dan memungkinkan beban return. Perlu audit sumber. |
| `marketing_spends` | `id`; `source` varchar(32); `source_record_id` varchar(128) nullable; `platform` varchar(32); `store_id` FK nullable; `advertiser_id` FK nullable; `spent_on` date; `campaign` varchar(255) nullable; `spend_amount` decimal(18,2); `impressions`, `clicks`, `leads` bigint nullable; timestamps | unique `(source, source_record_id)` jika ID tersedia; index `(spent_on, platform)`; index `(advertiser_id, spent_on)` | Fakta belanja dan interaksi pemasaran untuk ROAS/CAC. |
| `advertisers` | `id`; `name` varchar(150); `is_active` boolean; timestamps | unique atau index `name` berdasarkan aturan duplikasi yang disepakati | Dimensi pengguna/kelompok advertiser. |
| `customers` | `id`; `source_customer_id` varchar(128) nullable; `first_order_at` timestamp nullable; `created_at`, `updated_at` | unique kandidat `(source, source_customer_id)`; index `first_order_at` | Analisis pelanggan baru/ulang dan CLV. PII sebaiknya disimpan terpisah/terenkripsi atau tidak diimpor bila tidak diperlukan. |
| `order_customer` / relasi order | `sales_order_id` FK; `customer_id` FK; metadata atribusi first/last touch bila sumber tersedia | unique `(sales_order_id, customer_id)`; index `(customer_id, sales_order_id)` | Hubungan pelanggan dan order serta analisis lifecycle. Bentuk final mengikuti model customer satu/lebih per order. |
| `cs_reports` | `id`; `source` varchar(32); `source_record_id` varchar(128) nullable; `reported_on` date; `user_id` FK nullable; `advertiser_id` FK nullable; `platform` varchar(32) nullable; `product_id` FK nullable; `leads`, `valid_leads`, `closings` bigint; `notes` text nullable; timestamps | unique sumber jika tersedia; index `(reported_on, user_id)`; index `(reported_on, advertiser_id)` | Laporan CS terstruktur dan metrik konversi. Kolom perlu disesuaikan pada audit sheet. |
| `budget_entries` | `id`; `source` varchar(32); `source_record_id` varchar(128) nullable; `period_start`, `period_end` date; `platform` varchar(32) nullable; `store_id`, `advertiser_id`, `product_id` FK nullable; `budget_amount`, `target_revenue` decimal(18,2); `status` varchar(24); `created_by` FK nullable; timestamps | index `(period_start, period_end)`; index `(platform, period_start)`; unique sumber bila tersedia | Menyimpan rencana/pengajuan terpisah dari spend aktual; status dan approval perlu disepakati. |
| `marketplace_fee_rules` | `id`; `platform` varchar(32); `fee_type` varchar(40); `rate` decimal(9,6) nullable; `fixed_amount` decimal(18,2) nullable; `valid_from`, `valid_to` date nullable; timestamps | index `(platform, fee_type, valid_from, valid_to)` | Tarif biaya bersejarah harus berversi, tidak ditimpa saat kebijakan berubah. |
| `data_import_runs` | `id`; `source` varchar(80); `started_at`, `finished_at` timestamp nullable; `status` varchar(24); `records_read`, `records_created`, `records_updated`, `records_rejected` integer; `error_summary` text nullable; `source_cursor` varchar(255) nullable | index `(source, started_at)`; index `(status, started_at)` | Audit sinkronisasi, diagnosis stale data, dan kontrol impor ulang. |
| `monthly_revenue_targets` | Tidak digunakan; target yang sudah diterapkan tersimpan pada tabel `monthly_targets` di atas. | — | Baris usulan lama dipertahankan sebagai catatan desain, bukan migration yang perlu dibuat. |

## Tipe, presisi, dan integritas

- Nilai uang: `decimal(18,2)` untuk IDR kecuali perhitungan sumber memang membutuhkan presisi lain; hindari floating point.
- Rasio: `decimal(9,6)` atau hitung dari nilai dasar; sepakati format persentase sebelum API.
- Tanggal bisnis: `date`; waktu kejadian: timestamp yang disimpan konsisten dalam UTC dan ditampilkan menurut zona waktu bisnis yang disetujui.
- ID eksternal disimpan bersama `source`, bukan diasumsikan unik global.
- Gunakan foreign key untuk hubungan internal dan unique constraint untuk mencegah impor duplikat.
- Indeks tambahan hanya ditetapkan berdasarkan query filter aktual; hindari indeks semua kolom.
- Nilai agregat yang di-cache/materialisasi perlu memiliki timestamp dan strategi invalidasi. Jangan jadikan cache sumber kebenaran.

## Keputusan yang belum final

- DB produksi: PostgreSQL/MySQL atau pilihan lain; SQLite tetap cocok untuk lokal/testing, bukan keputusan produksi.
- Jumlah pengguna dan peran (owner, CS, advertiser, dan lainnya) akan dirancang pada tahap akses/otorisasi berikutnya; tabel target bulanan tetap menyimpan satu target bersama per bulan.
- Jangan menyimpan credential API Eridigma sebagai kolom tabel biasa.
- Kredensial Eridigma disimpan sebagai secret deployment terenkripsi/secret manager; jangan masuk ke tabel aplikasi, repositori, atau log.
- Sumber order dan definisi unique order ID lintas platform.
- Retensi raw/import records, kebutuhan audit perubahan manual, dan apakah diperlukan tabel staging.
- Nama dan telepon pelanggan saat ini disimpan pada transaksi untuk tabel ADV; tetapkan masa retensi dan batasi akses sebelum production.
- Perkiraan volume, SLA query, dan kebutuhan agregat harian/mingguan yang dipersistenkan.
