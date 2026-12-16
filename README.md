# Dashboard Penjualan Niagakara

Dashboard internal Niagakara Mitra Juara untuk memantau penjualan, retur, biaya iklan, dan pencapaian target. Admin masuk melalui `/login`, lalu memilih periode laporan di `/dashboard`. Aplikasi menggunakan Laravel 13, Blade, JavaScript, Tailwind CSS 4, dan Vite.

## Cara kerja data

Laravel mengambil transaksi dan detail produk dari API Eridigma, lalu menyimpannya di database aplikasi. Saat pengguna mengganti filter, dashboard membaca data yang sudah tersinkron melalui endpoint Laravel di `/api/v1`. Budget iklan, lead CS, biaya admin marketplace, dan target bulanan berasal dari input tim.

Kesegaran laporan mengikuti sinkronisasi terakhir. Beberapa fitur lama, termasuk sinkronisasi proposal budgeting dan pengaturan estimasi PAM TikTok Shop, masih memakai integrasi Google Sheets atau penyimpanan browser.

## Halaman utama

| Halaman | Kegunaan |
| --- | --- |
| Dashboard | Melihat gross dan net omset, pertumbuhan, CAC, ROAS, AOV, tren harian, rasio status, dan peringkat berdasarkan omset. |
| ADV | Membandingkan performa Only Meta dan After CRM, mencatat budget iklan, dan membaca laporan harian. |
| CS dan CRM | Memantau closing, lead, repeat order, retur, laporan harian, dan tracking paket. |
| Shopee dan TikTok Shop | Membandingkan omset dengan budget serta biaya admin, melihat status pesanan, dan mengelola input budget per toko. |
| Admin Marketplace | Mencatat rincian biaya per toko. Hasil input masuk ke laporan marketplace terkait. |
| W&B | Meninjau performa mingguan dan menyusun rencana budget. |
| Produk, Return, dan Customer Management | Menganalisis kontribusi produk, menelusuri pesanan retur, dan melihat riwayat transaksi pelanggan. |

**Gross omset** pada dashboard mencakup semua status. **Net omset** adalah gross omset dikurangi omset transaksi berstatus Return. Beban retur ditampilkan tersendiri. Daftar pilihan nama ADV dan CS/CRM menggunakan transaksi tiga bulan terakhir, sementara periode laporan tetap mengikuti filter pengguna.

Di kartu **Target Revenue Bulanan**, klik **Edit Target** untuk mengisi nominal dan membaginya ke ADV, CS, CRM, Shopee, dan TikTok Shop. Kelima persentase wajib diisi dan totalnya harus tepat 100%. Alokasi disimpan per bulan.

## Menjalankan proyek secara lokal

Contoh berikut menggunakan PowerShell dan SQLite. Siapkan PHP 8.3 atau lebih baru yang kompatibel dengan `composer.lock`, ekstensi `pdo_sqlite`, Composer 2, serta Node.js 22.12 atau lebih baru dengan npm.

### 1. Pasang dependensi

Dari direktori proyek, jalankan:

```powershell
composer install
npm ci
```

### 2. Siapkan lingkungan lokal

Pada instalasi baru, buat file `.env` di direktori proyek dengan konfigurasi berikut. Jika proyek sudah memiliki `.env`, gunakan konfigurasi yang ada. Simpan Company ID hanya di server atau mesin pengembangan.

```dotenv
APP_NAME="Dashboard Niagakara"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=sqlite

ERIDIGMA_BASE_URL=https://api-erdigma.zcode.id/company
ERIDIGMA_TRANSACTIONS_PATH=/transactions
ERIDIGMA_API_KEY=GANTI_DENGAN_COMPANY_ID
ERIDIGMA_API_KEY_HEADER=x-api-key
ERIDIGMA_PAGE_SIZE=100
ERIDIGMA_MAX_PAGES=100
```

Company ID dari mitra berfungsi sebagai API key. Client menambahkan parameter `page` dan `size` ketika mengirim request. Halaman pertama menggunakan `page=0`.

### 3. Buat database dan akun admin

Untuk **instalasi baru**, jalankan:

```powershell
if (!(Test-Path database/database.sqlite)) { New-Item database/database.sqlite -ItemType File }
php artisan key:generate
php artisan migrate
php artisan app:create-admin
```

Perintah terakhir meminta nama, email, dan kata sandi minimal 12 karakter. Pada instalasi yang sudah berjalan, pertahankan nilai `APP_KEY` yang digunakan aplikasi.

### 4. Buka dashboard

```powershell
npm run build
php artisan serve
```

Buka alamat yang ditampilkan Artisan, lalu masuk dengan akun admin. Untuk mengembangkan tampilan dengan pembaruan otomatis, jalankan `npm run dev` di terminal kedua.

## Mengisi dan memperbarui transaksi

**Bulan berjalan.** Setelah kredensial Eridigma terpasang, jalankan sinkronisasi pertama dari terminal lain:

```powershell
php artisan app:sync-eridigma-transactions
```

**Riwayat sejak 2024.** Gunakan perintah backfill untuk membaca data lama secara bertahap:

```powershell
php artisan app:backfill-eridigma-transactions --from=2024-01-01 --max-pages=50
```

Ulangi perintah dengan tanggal awal yang sama sampai muncul pesan selesai. Tiap eksekusi memproses maksimal 50 halaman pada contoh ini. Posisi halaman berikutnya, status, dan pesan kegagalan disimpan di tabel `eridigma_sync_runs`. Opsi `--refresh` menjalankan pembacaan ulang untuk melengkapi detail transaksi yang pernah diimpor.

**Pembaruan terjadwal.** Proyek menjadwalkan sinkronisasi bulan berjalan setiap 15 menit. Di lingkungan lokal, biarkan `php artisan schedule:work` berjalan di terminal tersendiri. Pada hosting, atur scheduler server untuk menjalankan `php artisan schedule:run` setiap menit dari direktori proyek. Pengguna mengakses aplikasi dan database yang sama melalui browser masing-masing.

## Verifikasi pengembangan

```powershell
php artisan test --compact tests/Feature/MarketplaceReportTest.php tests/Feature/OperationsReportTest.php tests/Feature/MonthlyRevenueTargetTest.php
node --check public/js/dashboard.js
npm run build
```

Pengujian fitur tersebut mencakup aliran budget ke dashboard, cakupan transaksi dan filter laporan, serta validasi alokasi target bulanan.

## Navigasi kode dan dokumentasi

| Lokasi | Isi |
| --- | --- |
| [routes/web.php](routes/web.php) | Route login, dashboard, dan API internal yang memakai sesi pengguna. |
| [app/Services/Eridigma](app/Services/Eridigma) | Client API, pagination, dan penyimpanan transaksi beserta detail produknya. |
| [app/Http/Controllers/Api](app/Http/Controllers/Api) | Perhitungan metrik dan endpoint laporan serta input manual. |
| [resources/views/dashboard](resources/views/dashboard) dan [public/js/dashboard.js](public/js/dashboard.js) | Halaman Blade, filter, grafik, dan interaksi dashboard. |
| [routes/console.php](routes/console.php) | Jadwal sinkronisasi. |

Untuk definisi bisnis dan spesifikasi, lihat [metrik](Metric.md), [halaman](PAGES.md), [skema database](DATABASE.md), dan [integrasi API](API.md). Tujuan produk, rencana kerja, serta catatan serah terima tersedia di [PRD](PRD.md), [PLAN](PLAN.md), dan [konteks proyek](context.md).
