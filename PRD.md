# Product Requirements Document — Dashboard Sales Niagakara

**Status:** Draft untuk ditinjau bersama owner/atasan dan partner API  
**Versi:** 1.0  
**Terakhir diperbarui:** 10 Desember 2026

PRD ini menetapkan kebutuhan produk untuk dashboard sales yang dibangun ulang. Detail metrik ada di [Metric.md](Metric.md), spesifikasi halaman di [PAGES.md](PAGES.md), integrasi di [API.md](API.md), rancangan data di [DATABASE.md](DATABASE.md), dan workflow di [PLAN.md](PLAN.md).

## 1. Ringkasan produk

### Masalah

Data penjualan tersedia di OMS melalui API, tetapi belum digunakan langsung oleh dashboard. Pelaporan saat ini bergantung pada penarikan dan pengolahan manual melalui Google Sheets, sehingga owner perlu melakukan hitung ulang untuk melihat performa periode tertentu.

### Tujuan

Membangun dashboard internal yang mengambil transaksi dari API Eridigma x Partner melalui backend Laravel, menyimpan data yang diperlukan di database, lalu menampilkan ringkasan dan laporan yang dapat difilter serta diekspor.

### Hasil yang diharapkan

- Owner melihat kondisi penjualan hari ini dan bulan berjalan saat membuka dashboard.
- Owner meninjau tren dan membandingkan channel untuk periode terpilih.
- MVP hanya menampilkan satu halaman data, yaitu Dashboard; halaman lain dipertimbangkan setelah MVP diterima.
- Angka dapat ditelusuri ke transaksi sumber dan waktu sinkronisasi.

## 2. Pengguna dan akses

- **Pengguna utama:** satu orang yang menjalankan peran owner sekaligus admin IT.
- **Akses:** wajib login; tidak ada registrasi umum atau dashboard publik.
- **Akun:** dibuat melalui proses administrasi tertutup. Akun admin kedua dapat ditambahkan kemudian jika disetujui.
- **Perangkat:** desktop sebagai penggunaan utama; tetap responsif untuk tablet dan ponsel.

## 3. Cakupan MVP

### Termasuk

1. Login admin, logout, sesi aman, dan pembatasan percobaan login.
2. Satu halaman Dashboard awal setelah login.
3. Kartu omset yang menjumlahkan transaksi berstatus `Success` saja; `Return` dan `Cancelled` dikecualikan.
4. Ringkasan jumlah order sukses dan AOV, bila field/order ID yang diperlukan tersedia.
5. Kontribusi omset per platform `Soscom`, `CRM`, `Shopee`, dan `Tiktokshop`.
6. Ringkasan status order, kontribusi platform, periode bulan berjalan, serta waktu/hasil pengambilan data.
7. Kondisi loading, kosong, dan gagal memuat yang jelas.
8. View Dashboard memanggil endpoint internal Laravel; endpoint tersebut membaca API Eridigma dari server.

### Tidak termasuk dalam MVP

- Semua halaman selain Login dan Dashboard, termasuk halaman transaksi terpisah.
- Input target revenue, ekspor CSV, detail return, dan administrasi data.
- Laporan iklan/advertiser (CAC, ROAS, spend), workflow CRM/CS, budgeting, dan input manual.
- Finance/margin sebelum HPP, biaya admin, pajak, dan arus kas tersedia.
- Customer Management/CLV dan tampilan PII.
- Dashboard publik atau API data tanpa login.
- Mematikan Google Sheets sebelum migrasi dan rekonsiliasi disetujui.

## 4. Alur pengguna

1. Admin membuka aplikasi dan melihat halaman login.
2. Setelah login, Dashboard menampilkan ringkasan hari ini dan bulan berjalan.
3. Dashboard memuat ringkasan hari ini dan bulan berjalan dari transaksi API.
4. Kartu omset, kontribusi platform, status, dan transaksi terbaru ditampilkan; hanya status `Success` yang masuk omset.
5. Admin memeriksa waktu/status sinkronisasi.
6. Admin logout; Dashboard dan endpoint data tidak dapat diakses tanpa sesi login.

## 5. Kebutuhan fungsional dan kriteria penerimaan

| ID | Kebutuhan | Kriteria penerimaan |
|---|---|---|
| FR-01 | Login admin | Pengunjung tanpa sesi diarahkan ke login; registrasi umum tidak tersedia; logout mengakhiri sesi. |
| FR-02 | Ringkasan hari ini dan bulan berjalan | Keduanya terlihat saat Dashboard dibuka dan memakai zona waktu Asia/Jakarta. |
| FR-03 | Refresh data | Admin dapat meminta ulang data API dari Dashboard; saat gagal, sistem menampilkan pesan error dan tidak mengubah kegagalan menjadi omset nol. |
| FR-04 | Metrik penjualan | Omset, jumlah order, dan AOV dihitung dari transaksi berstatus `Success`. |
| FR-05 | Platform dan status | Dashboard menampilkan kontribusi omset sukses per platform dan jumlah transaksi per status bulan berjalan. |
| FR-06 | Status sinkronisasi | Admin melihat waktu dan hasil sinkronisasi; kegagalan tidak disamarkan sebagai total nol. |
| FR-07 | Cakupan satu halaman | Setelah login hanya Dashboard dirender; route/view halaman lain ditunda dari MVP. |

## 6. Definisi metrik awal

Definisi berikut menjadi baseline. Field, status, dan nominal partner harus dipetakan ke definisi ini sebelum angka dianggap final.

- **Omset:** jumlah field `omset` untuk transaksi berstatus `Success` pada periode; `Return` dan `Cancelled` tidak dihitung.
- **Jumlah order sukses:** jumlah ID transaksi unik berstatus `Success` pada periode.
- **Rasio kontribusi platform:** omset `Success` per platform dibagi total omset `Success` bulan berjalan.
- **AOV:** omset `Success` bulan berjalan dibagi jumlah order `Success`; jika tidak ada order, tampilkan N/A.

Definisi metrik lengkap ada di Metric.md. CAC, ROAS, HPP, CLV, dan metrik iklan tidak dihitung dari data transaksi saja bila field sumbernya tidak tersedia.

## 7. Kebutuhan non-fungsional

- **Keamanan:** semua halaman dan endpoint data wajib login; credential API hanya di server dan tidak dicatat ke log.
- **Privasi:** tarik/tampilkan hanya data pribadi yang diperlukan. CSV mengikuti batas akses UI.
- **Keandalan:** kegagalan upstream ditampilkan sebagai error; respons error tidak disamarkan sebagai data nol.
- **Performa:** konektor memiliki timeout dan batas pagination agar permintaan tidak berjalan tanpa batas; waktu muat live perlu diukur saat host API dapat dijangkau.
- **Konsistensi:** satu response internal menjadi sumber untuk kartu, ringkasan platform, status, dan daftar transaksi.
- **Responsif/aksesibilitas:** dapat digunakan pada lebar 360, 768, dan 1440 px; form memiliki label, error, focus state, dan dukungan keyboard.
- **Lokalisasi:** bahasa Indonesia, mata uang IDR, zona waktu Asia/Jakarta.
- **Arsitektur:** konektor partner berada di backend Laravel; browser mengakses API internal, bukan Google Sheets atau API partner langsung.

## 8. Data dan integrasi

- **Sumber transaksi rencana:** API Eridigma x Partner, endpoint GetAllTransaction.
- **Status awal:** pemilik proyek melaporkan request Postman mendapat 200 OK.
- **Sudah dikonfirmasi pemilik:** Company ID berfungsi sebagai API key; request GetAllTransaction di Postman memberi 200 OK.
- **Sudah diketahui:** base URL yang diuji, header `x-api-key`, response ber-envelope `content`, dan pagination mulai dari `page=0`.
- **Masih perlu dipastikan:** metadata lengkap pagination, arti/rekonsiliasi field nominal, batas histori, rate limit, dan retensi.
- **Alur data MVP:** API partner → konektor server-side Laravel → ringkasan API internal terautentikasi → view Dashboard. Penyimpanan dan sinkronisasi terjadwal menjadi tahap berikutnya.
- **Sistem lama:** Google Sheets dan Apps Script menjadi referensi, migrasi, serta alat rekonsiliasi sampai cutover disetujui.
- **Fixture prototipe:** data/mock/dashboard.json; semua nilai fiktif dan tidak untuk laporan produksi.

## 9. Asumsi dan dependensi

- Partner memberi akses sah untuk membaca dan menyimpan transaksi.
- API menyediakan ID order stabil, waktu transaksi, nilai, status, dan channel/platform; field aktual harus diverifikasi.
- MVP memakai satu akun owner/admin; pembuatan akun dilakukan tertutup.
- Database produksi dan jadwal sinkronisasi dipilih setelah volume dan batas API diketahui.
- Target revenue merupakan input internal; perubahan target memperbarui waktu perubahan dan akun admin.

## 10. Pertanyaan terbuka untuk klien, atasan, dan partner

### API dan data

- Apakah base URL yang diuji merupakan production atau sandbox?
- Bisakah partner memberikan metadata pagination lengkap, batas histori, rate limit, dan timezone?
- Field mana yang menjadi gross, net, diskon, ongkir, refund, dan return?
- Apakah API mengirim channel, platform, toko, produk, dan ID order stabil?
- Seberapa sering data boleh disinkronkan dan berapa lama boleh disimpan?

### Kebijakan laporan

- Status order apa yang masuk hitungan penjualan?
- Kartu utama memakai gross atau net? Apakah ongkir termasuk?
- Perbandingan channel memakai nilai penjualan, jumlah order, atau keduanya?
- Apakah pembanding periode memakai durasi sama tepat sebelumnya? Usulan baseline: ya.
- Kolom apa yang boleh diekspor ke CSV?
- Apakah target bulanan boleh diubah kapan saja, dan apakah perubahan lama perlu riwayat audit?

### Operasional

- Siapa pemilik akun admin dan bagaimana pemulihan akses dilakukan?
- Berapa batas keterlambatan data yang dapat diterima?
- Siapa yang memeriksa rekonsiliasi dan menyetujui cutover dari Google Sheets?
- Apakah target waktu muat 3 detik untuk laporan data lokal dapat diterima?

## 11. Referensi teknis project

Project saat ini memakai Laravel 13, Blade, dan Tailwind CSS 4. Spesifikasi metrik, halaman, API, database, serta workflow masing-masing dipelihara di dokumen terpisah yang ditautkan di bagian awal.
