# API dan Integrasi Data

Dokumen tambahan untuk memulai ulang dashboard yang saat ini membaca sebagian data Google Sheets langsung dari browser dan menulis sebagian input melalui Google Apps Script. Integrasi sumber baru direncanakan memakai API Eridigma x Partner. Dokumentasi yang diterima: [Postman API documentation](https://documenter.getpostman.com/view/24712210/2sBXVfjBXN#e7c77dd6-89df-4f1f-80ba-b8bae452dff2).

## Prinsip arsitektur

1. Browser dashboard hanya berkomunikasi dengan API aplikasi Laravel.
2. API partner dibaca server-side, transaksi disimpan di database aplikasi, dan browser membaca data lokal agar halaman tidak meminta ribuan halaman partner setiap kali dibuka.
3. Kredensial Google/API eksternal disimpan sebagai secret server-side, tidak dikirim ke JavaScript.
4. Semua endpoint data dashboard hanya dapat diakses admin yang sudah login; tidak ada API publik.
5. Google Sheets dapat tetap menjadi sumber sementara selama migrasi, tetapi strategi cutover dan rekonsiliasi harus jelas.
6. API Eridigma hanya dihubungi backend Laravel; jangan meletakkan Company ID atau token partner pada JavaScript/browser.

## Inventaris integrasi terlihat saat ini

- Data dibaca lewat Google Visualization API/JSONP dari beberapa spreadsheet/tab.
- Input budgeting, laporan CS, budget Shopee/Tiktokshop, budgeting mingguan, dan estimasi PAM menggunakan beberapa Apps Script Web App.
- Ada cache browser `sessionStorage` untuk pembacaan sheet.
- Konfigurasi sumber dan URL Apps Script berada di `public/js/dashboard.js`.
- Route `GET /api/v1/dashboard/data` sudah dibuat dan dilindungi sesi admin; halaman Dashboard memanggilnya dari browser.
- Pemilik proyek telah mengonfirmasi dari partner bahwa Company ID berfungsi sebagai API key.
- Request `GetAllTransaction` memakai `GET`, base URL `https://api-erdigma.zcode.id/company`, path `/transactions`, header `x-api-key`, serta query pagination `page` dan `size` menurut konfigurasi yang diberikan pemilik proyek.
- Request tersebut telah diuji di Postman dan mendapat `200 OK`. Response memakai envelope `content` dan pagination dimulai dari `page=0`.
- Uji Laravel server-side setelah konfigurasi sertifikat CA: `200 OK` dengan `page_size=100`; konektor mengambil 700 record sampai menemukan halaman yang seluruh tanggalnya lebih lama dari awal bulan.

## Impor historis dan filter periode

- Dashboard memakai `GET /api/v1/dashboard/data?from=YYYY-MM-DD&to=YYYY-MM-DD`; endpoint memvalidasi rentang tanggal dan menghitung data dari `eridigma_transactions` lokal.
- API partner menerima maksimal `size=100` pada verifikasi yang dilakukan. Meminta data lama langsung dari halaman Dashboard menyebabkan banyak request berurutan dan berisiko timeout/HTTP 502. Menurunkan `size` menambah jumlah halaman; solusi yang dipakai adalah backfill bertahap ke database.
- Jalankan `php artisan app:backfill-eridigma-transactions --from=2024-01-01 --max-pages=100`. Setiap batch menyimpan checkpoint; jalankan lagi perintah yang sama untuk melanjutkan dari page terakhir. Histori 2024 belum tersedia di filter sampai backfill mencapai periode itu dan berstatus selesai.
- Sinkronisasi bulan berjalan dijadwalkan setiap 15 menit melalui Laravel Scheduler. Untuk lokal, jalankan `php artisan schedule:work`; di server, aktifkan pemanggilan `schedule:run` setiap menit. Interval ini mendekati otomatis, bukan real-time. Real-time memerlukan webhook/event dari partner.
- Uji live terbaru: endpoint partner merespons dan sinkronisasi 700 transaksi bulan ini berhasil tersimpan. Backfill mencapai halaman terakhir yang dilaporkan API (page 661): 66.200 record halaman dibaca, 66.099 ID transaksi unik tersimpan, dengan tanggal tertua 2024-03-05. Data 2024 tersedia mulai tanggal tersebut; API belum memberikan data Januari–Februari 2024.
- Ada selisih antara jumlah halaman yang dibaca (66.200), jumlah ID unik lokal (66.099), dan `totalElements=66.158` yang pernah terlihat pada response sebelumnya. Pagination berbasis nomor halaman dapat bergeser ketika data baru masuk selama proses impor. Cocokkan jumlah dan total harian dengan partner sebelum menganggap histori sebagai angka final; minta cursor/snapshot pagination atau filter tanggal server-side jika diperlukan rekonsiliasi tepat.

## Pemetaan respons transaksi yang sudah diterima

Contoh response menunjukkan envelope top-level `content` berupa array transaksi. Field yang terlihat dan pemetaan awalnya:

| Field API | Pemetaan awal | Catatan |
|---|---|---|
| `id` | ID eksternal transaksi | UUID; calon kunci upsert unik. Pastikan stabil antar halaman/sinkronisasi. |
| `code` | Kode invoice/order yang ditampilkan | Simpan sebagai kode yang bisa dicari; jangan mengganti ID eksternal. |
| `trackingNo`, `shipVia` | Nomor resi dan ekspedisi | Opsional dan mungkin belum tersedia sebelum order dikirim. |
| `invoiceDate` | Tanggal bisnis order | Format contoh `YYYY-MM-DD`; konfirmasi bahwa ini tanggal laporan yang benar. |
| `omset`, `cod` | Nilai transaksi dan nilai COD | `omset` dijumlahkan hanya untuk status `Success`; `cod` tidak ikut dijumlahkan. `Cancelled` dan `Return` dikecualikan. |
| `status` | Status order sumber | Nilai yang dikonfirmasi: `Success`, `On Delivery`, `Packing`, `On Progress`, `Cancelled`, `Return`. Simpan nilai sumber persis; hanya `Success` masuk perhitungan omset. |
| `adv`, `advPlatform` | Advertiser dan channel/platform | Nilai platform yang diharapkan: `Soscom`, `CRM`, `Shopee`, `Tiktokshop`; response live juga berisi `Meta`, yang belum dipetakan ke kategori lain. Nama advertiser seperti `adv.Ihsan`, `LeaderSurya`, dan `MuhammadMultazim` adalah nilai dimensi, bukan enum tetap. |
| `customerService` | CS yang menangani transaksi | Nama contoh: `CS Deli Indri Julianti`, `CS Pipij`. Perlakukan nama sebagai data sumber yang bisa berubah; gunakan ID bila tersedia untuk penggabungan historis. |
| `createdAt`, `updatedAt` | Timestamp sumber | ISO timestamp UTC pada contoh; gunakan `updatedAt` untuk deteksi perubahan record. |
| `transactionDetails[]` | Baris produk/order item | Petakan `productId`, `product.name`, `unitPrice`, `quantity`, `omset`. Satu transaksi bisa memiliki beberapa item. |
| `hppPartner`, `hppKulakin` | Komponen biaya produk | Dikeluarkan dari KPI MVP sampai arti, sumber, dan izin penggunaannya disetujui. |
| `customer`, `customerService` | Data customer dan CS terkait | Hindari menyimpan/menampilkan PII yang tidak diperlukan; nama/ID bisa disamarkan atau dikeluarkan dari MVP. |
| `returnDate`, `shippingFee`, `discount`, `adminFee` | Field return dan komponen nilai/biaya | Contoh bernilai `null`/nol; jangan anggap nol berarti tidak ada sebelum aturan null dan kelengkapan data dikonfirmasi. |

Pemetaan tersebut masih perlu direkonsiliasi terhadap laporan bisnis. Dashboard menampilkan metrik sebagai “Omset” dan menghitung `omset` hanya pada transaksi `Success` sesuai keputusan owner.

### Informasi payload yang masih dibutuhkan

- Metadata pagination lengkap bila tersedia, terutama total halaman/record dan penanda halaman terakhir. Konektor memakai `page=0` sebagai halaman awal dan fallback berhenti saat jumlah record lebih kecil daripada `size`.
- Arti teknis field `cod`, `hppPartner`, `hppKulakin`, timezone timestamp, dan kebijakan record yang berubah setelah dibuat.

Daftar ID/sheet, Apps Script, kontrak kolom, dan pemilik akun harus dipindahkan ke inventaris rahasia/internal saat audit. Jangan menyalin token/URL tulis aktif ke dokumentasi yang akan dipublikasikan.

## Kontrak endpoint aplikasi

Awalan `/api/v1` untuk endpoint stabil dan berversi. Endpoint Dashboard pertama sudah dibuat; endpoint lain di tabel masih rancangan.

| Endpoint | Akses | Tujuan |
|---|---|---|
| `GET /api/v1/dashboard/data` | Internal, sesi admin | Mengambil transaksi dari API Eridigma di backend dan mengembalikan ringkasan Dashboard yang sudah dinormalisasi. Pagination dimulai dari page 0; kredensial tidak dikirim ke browser. |
| `GET /api/v1/dashboard/summary?from=&to=` | Internal | KPI ikhtisar dengan filter periode. |
| `GET /api/v1/transactions?from=&to=&platform=&store_id=&status=&q=&page=` | Internal | Daftar transaksi dengan filter, pencarian, dan pagination. |
| `GET /api/v1/transactions/export.csv?from=&to=&platform=&store_id=&status=&q=` | Internal | Ekspor CSV menggunakan filter laporan yang sama. |
| `GET /api/v1/settings/monthly-revenue-targets/{year}/{month}` | Internal | Membaca target revenue bulan tertentu. |
| `PUT /api/v1/settings/monthly-revenue-targets/{year}/{month}` | Internal | Menyimpan atau memperbarui target revenue bulanan. |
| `GET /api/v1/sync/status` | Internal | Status dan waktu sinkronisasi terbaru. |
| `GET /api/v1/advertisers/performance?from=&to=&advertiser_id=&product_id=` | Internal | Performa dan rincian advertiser. |
| `GET /api/v1/marketplaces/{platform}/summary?from=&to=&store_id=` | Internal | Ringkasan marketplace. |
| `GET /api/v1/returns?from=&to=&platform=&product_id=` | Internal | Analisis return dan rincian berizin. |
| `GET /api/v1/customers/lifetime-value?from=&to=&category=` | Internal, izin khusus | CLV/segmentasi tanpa PII di response bila tidak diperlukan. |
| `POST /api/v1/budgets` | Internal dengan izin tulis | Membuat pengajuan budget dan validasi bisnis. |
| `POST /api/v1/cs-reports` | Internal dengan izin tulis | Menyimpan laporan CS. |

## Format response yang disarankan

```json
{
  "data": {},
  "meta": {
    "period": { "from": "2026-01-01", "to": "2026-01-31", "timezone": "Asia/Jakarta" },
    "generated_at": "2026-02-01T00:00:00Z",
    "data_as_of": "2026-02-01T00:00:00Z"
  }
}
```

Error menggunakan HTTP status yang tepat dan format konsisten (`message`, `code`, `errors` untuk validasi). Endpoint daftar wajib punya pagination atau batas rentang tanggal. Data kosong harus berbeda dari kegagalan upstream.

## Fixture JSON sementara

`data/mock/dashboard.json` berisi data sintetis untuk seluruh grup sumber yang saat ini dibaca/dinormalisasi `public/js/dashboard.js`: transaksi Webot dan marketplace, budgeting advertiser, Shopee/Tiktokshop, laporan CS, dan ringkasan biaya admin. Nama field sengaja mengikuti header kolom yang dikenali normalizer JavaScript saat ini.

Fixture tersebut adalah contoh kontrak lama dashboard dan bukan API yang berjalan atau koneksi yang sudah dipasang ke UI. Perbarui fixture atau buat fixture respons partner terpisah setelah response lengkap disamarkan. Jangan gunakan fixture sintetis untuk produksi.

## Keamanan dan operasi

- Gunakan autentikasi Laravel untuk API internal; otorisasi per resource/peran, bukan hanya menyembunyikan menu.
- Semua endpoint data aplikasi mensyaratkan sesi admin; jangan membuat endpoint publik untuk dashboard.
- Simpan OAuth/service account secret dan Apps Script token di secret manager/environment produksi; rotasi semua URL/token tulis yang saat ini terpapar di JavaScript.
- Validasi tanggal, dimensi, enum platform, ukuran halaman, dan filter di server.
- Catat run impor, jumlah record, watermark, error, dan waktu data terbaru; jangan menulis payload sensitif ke log.
- Tetapkan retry dengan backoff, idempotency key/upstream ID, timeout, dan alert kegagalan.
- Tetapkan CORS hanya untuk origin yang diperlukan; CORS bukan autentikasi.

## Detail yang harus diminta dari partner

- Konfirmasi apakah base URL yang diberikan merupakan production atau sandbox dan apakah ada versi API.
- Konfirmasi bahwa header `x-api-key` tidak memerlukan prefix tambahan.
- Company ID telah dikonfirmasi sebagai API key; jangan kirim nilainya di URL atau body kecuali kontrak partner secara eksplisit mewajibkannya.
- Scope/izin minimum untuk membaca transaksi, serta proses rotasi/revoke key.
- Batas tanggal, pagination/cursor, timezone, limit/rate limit, dan rentang histori `GetAllTransaction`.
- Contoh response sukses dan error yang sudah disamarkan, termasuk field transaksi, status final/batal/return, nilai uang, customer/order ID, produk, dan waktu tiap kejadian.
- Apakah ada webhook atau hanya polling; frekuensi sinkronisasi dan ekspektasi SLA.
- Konfirmasi apakah semua data transaksi yang dikembalikan boleh disimpan di dashboard dan berapa lama.

Dokumentasi Postman yang diberikan tidak dapat dibuka melalui pemeriksa dokumentasi yang tersedia pada sesi ini. Detail di atas berasal dari konfigurasi yang dilaporkan pemilik proyek; cocokkan kembali dengan Postman request sebelum dipakai di konektor produksi.

## Konfigurasi environment Laravel

Simpan konfigurasi berikut di file `.env` lokal atau secret manager deployment. Jangan isi key sungguhan di `.env.example`, repositori, browser, atau chat. Pastikan base URL/path sesuai dengan request sukses Postman.

```dotenv
ERIDIGMA_BASE_URL=https://api-erdigma.zcode.id/company
ERIDIGMA_API_KEY=
ERIDIGMA_API_KEY_HEADER=x-api-key
ERIDIGMA_TRANSACTIONS_PATH=/transactions
ERIDIGMA_PAGE_SIZE=100
ERIDIGMA_MAX_PAGES=100
```

`ERIDIGMA_API_KEY_HEADER` memakai nama header dari request Postman. Pagination dikirim sebagai query request (`page=0`, `size=100` secara default), bukan bagian path `.env`. Ukuran halaman maksimum yang telah dicoba adalah 100; API membalas `400` untuk 500. Dashboard meminta data mulai dari hari pertama bulan ini dan berhenti saat halaman berikutnya seluruhnya lebih lama dari tanggal itu. Laravel membaca konfigurasi melalui `config/services.php`, lalu client HTTP server-side mengirim request. Setelah mengubah `.env`, bersihkan cache konfigurasi saat perlu (`php artisan config:clear`).
