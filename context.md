# Konteks Proyek Dashboard Niagakara

Dokumen ini menjadi titik awal untuk melanjutkan pekerjaan pada chat atau AI lain. Baca `AGENTS.md` terlebih dahulu dan ikuti aturan di dalamnya. Jangan menimpa atau membuang perubahan lokal yang sudah ada.

## Ringkasan

Dashboard internal Laravel untuk memantau transaksi Eridigma x Partner. MVP saat ini berfokus pada login dan dashboard utama; halaman ADV juga telah mulai memakai data API dan menyimpan input budgeting ke database. Frontend lama masih memiliki fitur/halaman lain dan sebagian integrasi Google Sheets. Jangan menganggap semua halaman sudah dimigrasikan ke API.

- Framework: Laravel `^13.17`, PHP `^8.3`.
- Frontend: Blade, JavaScript biasa, Vite, Tailwind CSS v4 (`@tailwindcss/vite`). Ikuti versi terpasang; jangan upgrade atau menambah dependency tanpa kebutuhan dan persetujuan.
- Database lokal saat pekerjaan terakhir: SQLite. Migrasi aplikasi menggunakan Laravel dan tetap menjadi sumber struktur database.
- Login memakai session Laravel. Route dashboard dan endpoint data berada di middleware `auth`.
- Zona waktu bisnis: `Asia/Jakarta`.
- Jangan membaca, menyalin, atau menampilkan nilai rahasia dari `.env`. Credential Eridigma tidak boleh dikirim ke browser, chat, dokumentasi, log, atau repository.

## Dokumen rujukan

- `AGENTS.md`: aturan kerja wajib.
- `PRD.md`: kebutuhan produk.
- `PAGES.md`: spesifikasi halaman.
- `Metric.md`: definisi metrik dan aturan bisnis. Periksa terhadap implementasi; beberapa bagian mungkin belum diperbarui.
- `DATABASE.md`: tabel dan alasan desain. Periksa terhadap migration terbaru.
- `PLAN.md`: workflow dan fase proyek; beberapa bagian dapat mendeskripsikan rencana awal yang belum sesuai cakupan aktual.
- `API.md`: integrasi dan konfigurasi Eridigma. Sebagian catatan histori di file ini lebih lama daripada hasil backfill terbaru; gunakan catatan terkini di bawah.
- `Design.md`: panduan desain UI.

Jika `.ai/rules/` tersedia, buka `index.md`, baca semua aturan yang sesuai dengan file yang akan disentuh, dan cari kata kunci di direktori tersebut sebelum mengedit.

## Arsitektur yang berjalan

1. Backend Laravel mengambil transaksi Eridigma menggunakan `App\Services\Eridigma\TransactionClient`.
2. `App\Services\Eridigma\TransactionStore` menyimpan/memperbarui transaksi dan detail produk secara idempotent ke database lokal.
3. Dashboard browser meminta endpoint internal Laravel, bukan API Eridigma langsung.
4. Semua route dashboard/API dilindungi login. API key hanya dibaca di server dari environment/config.
5. Dashboard utama dirender dari Blade `resources/views/dashboard.blade.php` dan partials/pages di `resources/views/dashboard/` dengan logika frontend besar di `public/js/dashboard.js`.

File utama:

- `routes/web.php`
- `app/Http/Controllers/Api/DashboardDataController.php`
- `app/Http/Controllers/Api/AdvertiserDashboardController.php`
- `app/Services/Eridigma/TransactionClient.php`
- `app/Services/Eridigma/TransactionStore.php`
- `app/Services/ProvinceExtractor.php`
- `public/js/dashboard.js`
- `resources/views/dashboard/pages/dashboard.blade.php`
- `resources/views/dashboard/pages/advertiser.blade.php`
- `resources/css/app.css`

Route aktif utama:

- `GET /api/v1/dashboard/data?from=YYYY-MM-DD&to=YYYY-MM-DD`
- `PUT /api/v1/dashboard/monthly-target`
- `GET /api/v1/advertiser/dashboard?from=&to=&adv=&product_name=`
- `POST /api/v1/advertiser/budgets`
- `PUT /api/v1/advertiser/budgets/{id}`
- `DELETE /api/v1/advertiser/budgets/{id}`

Lihat `routes/web.php` untuk middleware, nama route, dan batas rate saat ini.

## API Eridigma

Konfigurasi yang dipakai: base URL `https://api-erdigma.zcode.id/company`, path `/transactions`, header `x-api-key`, pagination `page` mulai 0 dan `size` maksimal 100 berdasarkan verifikasi sebelumnya. Variabel env terkait: `ERIDIGMA_BASE_URL`, `ERIDIGMA_TRANSACTIONS_PATH`, `ERIDIGMA_API_KEY`, `ERIDIGMA_API_KEY_HEADER`, `ERIDIGMA_PAGE_SIZE`, `ERIDIGMA_MAX_PAGES`. Jangan menaruh nilai key asli di dokumen ini.

Sinkronisasi histori dilakukan bertahap menggunakan:

```powershell
php artisan app:backfill-eridigma-transactions --from=2024-01-02 --max-pages=100 --refresh --no-interaction
```

Opsi `--refresh` diperlukan untuk memperbarui kolom baru pada data lama. Perintah dapat dilanjutkan dengan checkpoint; periksa help command sebelum mengubah opsi atau mengulang rentang.

Hasil refresh terakhir pada 12 Desember 2026: run `11` selesai pada `next_page=663`, membaca 66.300 record, menyimpan/memperbarui 66.300 record batch, database memiliki 66.212 transaksi unik dari tanggal 2024-02-22 sampai 2026-12-12, dan 12 record memiliki `cs_ro = NULL` karena sumber tidak memberi nilai. Jumlah record yang dibaca API tidak selalu sama dengan jumlah ID unik karena data API dapat berubah saat pagination berlangsung; lakukan rekonsiliasi sebelum memakai histori untuk laporan final.

Jadwal sinkronisasi biasa ada di konfigurasi aplikasi/scheduler. Di lokal gunakan `php artisan schedule:work` jika ingin tugas terjadwal berjalan. Polling bukan real-time; real-time membutuhkan webhook dari partner.

## Skema data ringkas

- `eridigma_transactions`: fakta transaksi; `source_id` unik, `invoice_date`, `status`, `omset`, `adv_platform`, `adv`, `cs_name`, `cs_ro`, `province`, `expedition`, return/shipping fields, dan field customer terbatas.
- `eridigma_transaction_details`: produk/kuantitas/omset per item; relasi ke transaksi dan ID detail sumber unik.
- `ad_spends`: input budgeting iklan per tanggal, platform, advertiser, produk, amount, impresi, dan leads. Setiap input disimpan sebagai baris tersendiri.
- `monthly_targets`: target revenue bersama dengan kunci unik tahun + bulan.
- `eridigma_sync_runs`: checkpoint, jumlah record, status, dan error sinkronisasi.
- Tabel Laravel `users`, sessions/cache/jobs juga digunakan sesuai konfigurasi.

Migration aplikasi berada di `database/migrations/`. Gunakan migration sebagai acuan tipe/constraint aktual, bukan hanya tabel ringkas ini atau `DATABASE.md`.

## Aturan metrik yang sudah disepakati

### Dashboard utama

- Status order sumber yang diharapkan: `Success`, `On Delivery`, `Packing`, `On Progress`, `Cancelled`, `Return`.
- Gross Omset utama menjumlahkan nilai `omset` seluruh transaksi/status; Net Omset = Gross Omset dikurangi omset berstatus `Return`. Beban shipping fee Return ditampilkan terpisah.
- Growth membandingkan periode sebelumnya dengan durasi yang sama.
- Budget iklan berasal dari jumlah baris `ad_spends` sesuai rentang tanggal/filter. CAC, ROAS, proyeksi, pertumbuhan, dan progres target memakai Gross Omset semua status. Total Order menghitung semua transaksi; AOV = Gross Omset / Total Order.
- Target revenue disimpan per bulan pada `monthly_targets`. Progress minggu/bulan diambil dari Gross Omset semua status.
- **Rasio Status Order terbaru:** daftar status dan jumlahnya berasal dari agregasi data API lokal. Setiap status menampilkan jumlah transaksi, `SUM(omset)`, dan kontribusi persentase terhadap total omset gabungan semua status pada periode terpilih. Status tak dikenal dari API ditampilkan juga; status yang belum muncul pada periode tetap bernilai 0.
- Nilai omset per status adalah nilai `omset` dari transaksi untuk status tersebut, bukan hanya order Success.

### ADV / Soscom

- Semua `advPlatform` yang mengandung kata `meta` (case-insensitive; termasuk Meta WA/varian Meta) masuk kelompok Meta/Soscom.
- Data CS disimpan dari `customerService.name`, bukan `fullName`.
- CS / Only Meta: platform Soscom atau mengandung Meta dan cs_ro false. CRM: platform CRM atau repeat order Soscom/Meta (cs_ro true). Nama petugas adalah filter tambahan.
- Daily Report ADV dan CS memakai jumlah transaksi sebagai closing, jumlah unit dari detail transaksi, dan lead manual dari cs_reports. Retention membandingkan omset CRM dengan omset CS/new customer. PAM menunggu biaya aktual.
- Gross Omset Only Meta dan After CRM menjumlahkan seluruh status pada segmen masing-masing. Return pada metrik ADV menggunakan status `Return`; jangan mengklasifikasi `returnDate` saja karena API juga mengirim tanggal itu pada sebagian transaksi Success.
- Beban return berasal dari `shipping_fee` transaksi Return. Net Omset segmen = Gross Omset - omset Return; shipping fee ditampilkan terpisah dan tidak dikurangkan lagi.
- Budget Meta merupakan akumulasi `ad_spends` platform Meta pada tanggal/filter aktif. Input baru menambah nilai total dan ditampilkan di tabel.
- Target Only Meta dan After CRM sementara masing-masing memakai alokasi 20% dari target global bulanan. Ganti hanya setelah pemilik menetapkan target segmen yang terpisah.
- Filter ADV: tanggal, advertiser dari `adv`, produk dari detail transaksi API.

## Pekerjaan terbaru

- Backend menghitung status count, omset, dan contribution; frontend kartu Rasio Status Order menampilkan rasio omset, nominal rupiah, dan jumlah transaksi.
- KPI dashboard utama kini menampilkan Gross Omset semua status dan Net Omset (gross dikurangi omset Return). Halaman ADV memakai gross seluruh status pada segmen Only Meta/After CRM, memisahkan Beban Return dari `shipping_fee`, dan menghitung Net Omset tanpa mengurangi shipping fee.
- Input target bulanan tersimpan ke database dan nilai progres bulanan/mingguan diperbarui dari API.
- Dashboard ADV mengambil data/filter API, menyimpan input budget, dan menghitung Only Meta/After CRM.
- Ranking dan insight dashboard utama, ekstraksi provinsi dari alamat, serta mapping platform juga sudah diimplementasikan.
- Build frontend terakhir berhasil. Beberapa perubahan PHP terakhir diformat dengan Pint pada file target.

## Pekerjaan lanjutan yang disarankan

1. Perbarui `Metric.md`, `DATABASE.md`, `API.md`, `PAGES.md`, dan `PLAN.md` agar tidak ada definisi lama yang berlawanan dengan implementasi terbaru (khususnya formula status, data backfill, dan status halaman lama).
2. Jalankan aplikasi dan tinjau dashboard pada desktop/mobile; pastikan daftar Rasio Status Order terbaca dan angka persentasenya masuk akal pada beberapa rentang tanggal.
3. Buat coverage tes Laravel untuk agregasi status per omset, periode kosong, status tak dikenal, dan filter periode saat diminta/diizinkan oleh instruksi proyek.
4. Rekonsiliasi pagination/jumlah transaksi dengan partner; minta snapshot/cursor atau filter tanggal API untuk impor histori yang konsisten.
5. Rancang penyimpanan produksi terkelola, backup, jadwal sinkronisasi, dan rotasi credential. Jangan deploy SQLite lokal sebagai database multi-pengguna.
6. Migrasikan halaman yang masih memakai Google Sheets hanya setelah prioritas dan kontrak data per halaman disepakati.

## Cara verifikasi umum

```powershell
php artisan route:list --except-vendor
php artisan migrate:status
php -l app/Http/Controllers/Api/DashboardDataController.php
node --check public/js/dashboard.js
npm run build
```

Jika mengubah file PHP, jalankan Pint sesuai `AGENTS.md` (`vendor/bin/pint --dirty --format agent`). Bila Pint `--dirty` gagal karena berkas lain yang tidak terkait tidak writable, jalankan Pint pada file yang diubah dan laporkan batasan tersebut. Jangan menjalankan/menambahkan test kecuali pengguna meminta atau instruksi terbaru mengharuskannya.

## Kondisi Git saat catatan dibuat

Ada banyak perubahan lokal yang belum di-commit, termasuk controller, service, migration, Blade, CSS, JavaScript, dan dokumen. Sebelum melakukan perubahan besar, commit, reset, atau pindah branch, tinjau `git status --short` dan `git diff`. Jangan menjalankan reset/clean atau menimpa perubahan tersebut.
