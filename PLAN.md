# Workflow Pembangunan Ulang Dashboard

Dokumen ini adalah urutan kerja yang bisa diikuti pemilik dashboard dan developer dari persiapan sampai sistem baru menggantikan dashboard lama. Tiap tahap menghasilkan sesuatu yang bisa diperiksa sebelum melanjutkan.

## Keputusan yang sudah ditetapkan

- Gunakan repository Laravel ini untuk pembangunan ulang; pertahankan dashboard lama sebagai referensi sampai sistem baru diterima. Kerjakan implementasi pada branch/worktree terpisah agar perubahan lama tidak tercampur.
- Dashboard bersifat internal; halaman pertama adalah login admin.
- MVP memakai satu akun owner/admin IT; registrasi umum tidak disediakan.
- Sumber transaksi baru adalah API Eridigma x Partner.
- Google Sheets dan `public/js/dashboard.js` dipakai sebagai referensi migrasi, bukan sumber utama setelah cutover.
- [data/mock/dashboard.json](data/mock/dashboard.json) sudah dibuat berisi data fiktif berdasarkan field yang dikenali dashboard lama. File ini belum terhubung ke UI dan belum merupakan endpoint API.
- Baseline definisi metrik awal berada di [Metric.md](Metric.md). Metrik baru dianggap valid setelah arti field dan status transaksi dari API cocok dengan definisi tersebut.

## MVP yang dipilih

MVP menampilkan satu pengalaman: **Login Admin → Dashboard awal**. Tidak ada halaman lain yang dibangun/ditampilkan dan tidak ada kebutuhan API untuk halaman selain Dashboard pada fase ini.

Dashboard menampilkan omset dari transaksi berstatus `Success` saja, ringkasan order, kontribusi platform (`Soscom`, `CRM`, `Shopee`, `Tiktokshop`), status transaksi, tren ringkas, dan waktu sinkronisasi. `Cancelled` dan `Return` dikecualikan dari omset. Nilai omset per transaksi memakai field `omset`; implementasi menandai definisi sumber tersebut dan tetap perlu rekonsiliasi terhadap laporan yang disetujui.

Dashboard MVP mengambil data lewat endpoint Laravel yang membaca database lokal. API Eridigma tidak diminta ulang setiap kali halaman dibuka. Fixture dummy tetap tersedia untuk referensi/prototipe, tetapi tidak dipakai sebagai fallback diam-diam jika API gagal. Daftar transaksi penuh, target bulanan, ekspor CSV, detail return, dan halaman lain menjadi fase lanjutan.

## Prototipe pertama

Buat satu halaman Dashboard awal (ditambah layar Login sebagai gerbang akses). Dashboard membaca API internal Laravel dari database lokal; tampilkan omset `Success`, kontribusi empat platform, ringkasan status, transaksi terbaru, rentang tanggal, waktu sinkronisasi, serta kondisi loading/kosong/error.

Tujuan review: menyetujui hierarki, kartu, label, dan angka yang diterima API. Jangan membuat view untuk halaman lain pada tahap ini. Data tetap lewat backend Laravel; API key tidak pernah dikirim ke browser.

## Workflow langkah demi langkah

### 1. Amankan dan petakan sistem yang lama

**Yang dilakukan pemilik:** jangan hapus atau ubah Google Sheets dan dashboard lama dulu. Pastikan ada salinan/backup dari sheet, formula, Apps Script, serta contoh laporan.

**Yang dilakukan developer:** inventaris setiap sheet/tab, kolom, formula, endpoint Apps Script, input manual, filter, dan halaman. Tandai mana yang menjadi acuan dan mana yang sudah tidak dipakai.

**Hasil:** peta kolom/sumber-ke-halaman dan salinan data historis yang bisa dipakai untuk rekonsiliasi. Catat lokasi salinan tanpa menaruh token rahasia di repo.

### 2. Lengkapi akses dan dokumentasi API Eridigma

**Yang dilakukan pemilik:** minta partner melengkapi data berikut. Jangan mengirim password/token di chat atau memasukkannya ke file repo.

- Base URL dan environment sandbox/production.
- Mekanisme autentikasi, nama header/parameter, cara memperoleh token, masa berlaku, dan proses rotasi.
- Nama header/parameter dan prefix yang tepat untuk mengirim Company ID sebagai API key.
- Contoh request dan response `GetAllTransaction` yang sudah menyamarkan credential serta data pribadi.
- Daftar status transaksi dan arti setiap field nominal, tanggal, pelanggan, produk, toko, diskon, ongkir, return/refund.
- Pagination, rentang histori, timezone, rate limit, SLA, serta izin menyimpan data transaksi.

**Yang dilakukan developer:** ulangi request baca di Postman menggunakan environment aman; simpan contoh response yang sudah disensor sebagai fixture terpisah. Catat status, field, pagination, dan perilaku error.

**Gate:** Company ID sudah dikonfirmasi sebagai API key. Sebelum koneksi produksi, catat base URL, lokasi/nama header atau parameter key, izin data, dan contoh payload. Status `200 OK` belum menjelaskan schema response atau pagination.

### 3. Tetapkan cakupan rilis pertama

Rilis pertama yang disarankan:

1. Login admin dan pengelolaan sesi.
2. Dashboard ringkasan dengan filter periode.
3. Daftar/detail transaksi dan laporan marketplace (Shopee/Tiktokshop) yang didukung API.
4. Return dan pembatalan jika status/nominalnya tersedia di API.
5. Waktu pembaruan dan status sinkronisasi.

Advertiser, CS, CRM, budgeting, Finance, Customer Management, dan fitur input manual masuk gelombang berikutnya, kecuali data dan aturan bisnisnya sudah jelas serta dibutuhkan untuk operasional hari pertama.

**Yang dilakukan pemilik:** tandai kebutuhan yang wajib ada pada hari peluncuran dan tunjuk orang yang menyetujui angka laporan.

**Yang dilakukan developer:** petakan daftar halaman di `PAGES.md` ke MVP, gelombang berikut, dan halaman yang tidak akan dibangun ulang.

**Hasil:** kriteria penerimaan Login dan satu halaman Dashboard.

### 4. Cocokkan definisi metrik dengan payload API

**Yang dilakukan developer:** buat mapping `field/status API → field kanonis → metrik → halaman`. Gunakan rumus di `Metric.md` sebagai baseline; tandai metrik yang tidak dapat dihitung dari payload.

**Yang dilakukan pemilik:** tinjau sampel hitungan periode tertentu dan setujui apakah angka sesuai istilah bisnis. Jika definisi perlu berubah, ubah `Metric.md` sebelum UI dibuat.

**Hasil:** kamus metrik dan mapping data yang disetujui; nilai yang tidak didukung sumber ditampilkan sebagai “belum tersedia”, bukan angka perkiraan tanpa label.

### 5. Selesaikan rancangan database dan impor

**Yang dilakukan developer:** finalisasi `DATABASE.md` dari payload nyata dan perkiraan volume. Tentukan database produksi, kunci unik partner, relasi order/item/customer, penyimpanan status historis, dan strategi menyimpan/memperbarui data.

Rancang sinkronisasi yang aman diulang: simpan watermark/cursor, cegah duplikasi dengan ID eksternal, catat hasil impor, retry saat gagal, dan rekonsiliasi jumlah record/nilai.

**Hasil:** ERD dan migration plan yang siap ditinjau. Jangan membuat tabel turunan sebelum fakta sumber dan query utama diketahui.

### 6. Tetapkan keamanan dan operasional

- Admin dibuat secara tertutup oleh pemilik aplikasi; tidak ada pendaftaran publik.
- Login memakai session cookie aman, CSRF, pembatasan percobaan login, reset password, dan logout.
- Koneksi API partner hanya dilakukan backend; credential disimpan di secret manager/environment deployment.
- Seluruh halaman/API data memerlukan login admin. Batasi data pribadi yang ditarik dan ditampilkan.
- Tentukan backup, masa retensi, siapa yang dapat mengubah data manual, serta audit perubahan.

**Hasil:** checklist keamanan dan konfigurasi deployment yang tidak menyimpan credential di git atau browser.

### 7. Bangun satu Dashboard

Alur aktif: API partner → konektor Laravel → database lokal → endpoint ringkasan → view Dashboard. Fixture [data/mock/dashboard.json](data/mock/dashboard.json) bukan fallback live. Pastikan UI membedakan nilai nol, data kosong, dan kegagalan sinkronisasi.

**Hasil:** satu view Dashboard membaca kontrak endpoint internal; perhitungan dilakukan di backend.

### 8. Persistenkan dan jadwalkan sinkronisasi

**Yang dilakukan developer:** simpan transaksi ke database, jalankan backfill historis bertahap yang bisa dilanjutkan, jadwalkan sinkronisasi incremental, dan rekonsiliasi jumlah/nilai.

**Yang dilakukan pemilik:** sediakan credential melalui jalur rahasia deployment yang disepakati dan pastikan partner memberi izin penggunaan data.

**Gate:** koneksi live dan metadata pagination harus dapat diverifikasi; mulai dari subset transaksi sebelum sinkronisasi penuh.

### 9. Verifikasi angka dan akses

- Uji rumus penting dan filter tanggal/platform.
- Pastikan endpoint data menolak pengunjung yang belum login.
- Cocokkan jumlah transaksi dan total nominal per hari/platform antara API baru, fixture, dan dashboard/sheet lama.
- Selidiki setiap selisih; jangan cutover dengan selisih material yang belum disetujui.
- Simulasikan API lambat/gagal, halaman kosong, retry impor, dan credential kedaluwarsa.

**Hasil:** catatan rekonsiliasi dengan selisih, penyebab, keputusan, dan persetujuan pemilik angka.

### 10. Pilot, cutover, dan tutup sistem lama

1. Jalankan dashboard baru berdampingan dengan sistem lama untuk periode yang disepakati.
2. Beri akses kepada admin, kumpulkan masalah penggunaan, lalu perbaiki isu prioritas.
3. Ambil backup final, tentukan waktu cutover, dan siapkan cara kembali ke sistem lama.
4. Jadikan sheet lama read-only setelah dashboard baru diterima.
5. Arsipkan sheet dan Apps Script. Hapus credential lama/rotasi secret setelah koneksi baru stabil dan pemilik menyetujui.

**Hasil:** dashboard baru menjadi sumber kerja; sistem lama tetap tersedia sebagai arsip sampai masa retensi berakhir.

## Status checklist

### Persiapan

- [x] Menetapkan login admin sebagai halaman awal, tanpa akses publik.
- [x] Menetapkan API Eridigma x Partner sebagai sumber transaksi baru.
- [x] Membuat fixture sintetis [data/mock/dashboard.json](data/mock/dashboard.json) berdasarkan field dashboard lama.
- [x] Menetapkan baseline metrik pada `Metric.md`.
- [x] Memilih repository saat ini dan menyarankan branch/worktree terpisah untuk implementasi baru.
- [x] Menentukan MVP satu Dashboard setelah Login; halaman lain ditunda.
- [ ] Menerima detail autentikasi, base URL, dan contoh response resmi dari partner.
- [ ] Membuat inventaris Google Sheets/Apps Script dan salinan histori.
- [x] Memilih Dashboard sebagai satu-satunya halaman data MVP; login sebagai gerbang.
- [x] Menetapkan hanya transaksi `Success` yang dihitung sebagai omset; `Cancelled` dan `Return` dikecualikan.
- [ ] Menyetujui mapping status dan nominal transaksi terhadap `Metric.md`.

### Implementasi

- [x] Buat tabel transaksi dan catatan checkpoint sinkronisasi pada database lokal; database produksi masih perlu dipilih.
- [x] Bangun login/logout admin dan fondasi akses.
- [x] Buat endpoint data internal yang hanya dapat diakses admin.
- [x] Hubungkan endpoint Dashboard ke adapter Eridigma server-side dengan pagination mulai dari page 0.
- [x] Verifikasi request live `200 OK`, page size 100, dan penghentian pagination saat data melewati awal bulan.
- [x] Bangun sinkronisasi transaksi idempotent dan checkpoint impor; jadwal berjalan tiap 15 menit setelah scheduler aktif.
- [x] Tampilkan ringkasan dan transaksi dari endpoint internal Dashboard pada satu view.
- [x] Impor histori sampai halaman terakhir API: 66.099 ID unik lokal, tanggal tertua 2024-03-05. Januari–Februari 2024 tidak ada pada hasil API yang tersedia.
- [ ] Rekonsiliasi jumlah/nilai karena jumlah ID unik lokal berbeda dari `totalElements` API yang pernah dilaporkan; pagination nomor halaman bisa bergeser saat data berubah.

### Peluncuran

- [ ] Selesaikan pengujian, pemeriksaan akses, dan rekonsiliasi.
- [ ] Jalankan pilot berdampingan dengan sistem lama.
- [ ] Backup, cutover, dan siapkan rollback.
- [ ] Arsipkan sistem lama dan rotasi credential terkait.

## Definition of Done

- Semua halaman dan endpoint data hanya dapat digunakan admin yang sudah login.
- Metrik MVP memakai definisi yang disetujui dan dapat ditelusuri ke field sumber.
- Impor dapat diulang tanpa duplikasi; waktu data terbaru dan kegagalan terlihat oleh admin.
- Data baru telah direkonsiliasi terhadap sumber lama dan ada backup/rollback.
- Credential partner tidak tersimpan di repositori, browser, atau log.
