# Spesifikasi Halaman

Dokumen ini menginventarisasi navigasi dan konten UI yang sudah ada sebagai titik awal pembangunan ulang. Nama halaman dapat berubah setelah ruang lingkup dan pengguna disepakati.

## Kerangka aplikasi

- **Shell**: identitas Niagakara, navigasi samping, area konten, navigasi responsif, pemilih periode/filter, status pemuatan/kosong/gagal, waktu pembaruan data.
- **Data**: halaman mengambil data dari API aplikasi; browser tidak mengakses Google Sheets secara langsung.
- **Akses**: halaman pertama adalah login admin. Setelah autentikasi berhasil, admin masuk ke dashboard. MVP memakai satu akun owner/admin IT; pembuatan akun terbuka tidak disediakan.
- **Perilaku bersama**: filter tanggal, filter dimensi yang relevan, refresh, ekspor bila dibutuhkan, penanganan nol/null, satuan IDR, zona waktu `Asia/Jakarta`.

## Ruang lingkup MVP

MVP hanya memiliki **Login Admin** dan **satu halaman Dashboard**. Setelah login, admin langsung masuk ke dashboard awal. Halaman advertiser, CS, CRM, marketplace khusus, produk, return, customer management, finance, budgeting, transaksi terpisah, dan laporan lain tidak dibuat atau ditampilkan pada MVP.

Dashboard membaca data lokal melalui API internal Laravel; konektor server mengambil data API Eridigma dan menyimpannya ke database. Dashboard menampilkan omset transaksi `Success`, ringkasan per platform, status transaksi, tren ringkas, waktu sinkronisasi, serta filter tanggal mulai dan akhir. `Cancelled` dan `Return` tidak masuk hitungan omset. Target revenue, daftar transaksi lengkap, ekspor, dan dashboard per halaman ditunda sampai diminta sebagai fase berikutnya.

Dashboard awal yang berjalan memakai API internal Laravel dan database. Fixture fiktif `data/mock/dashboard.json` hanya menjadi referensi; autentikasi admin dan proteksi endpoint diterapkan pada aplikasi.

## Halaman

| ID | Nama | Tujuan / isi yang sudah tampak | Filter dan interaksi utama |
|---|---|---|---|
| `dashboard` | Dashboard | Penjualan hari ini/bulan berjalan, order unik, AOV, progres target bulanan, tren dan ringkasan channel, status sinkronisasi | Preset/rentang tanggal; isi target bulanan; buka daftar transaksi; ekspor CSV. |
| `advertiser` | Report Advertiser Soscom | Performa advertiser, Only Meta dan After CRM, budgeting rekomendasi, target harian, laporan dan transaksi | Tanggal, advertiser, produk; refresh; pengelolaan budgeting. |
| `cs` | Customer Service | Performa/rekap tim CS dan laporan CS | Tanggal, nama CS, advertiser, platform, produk; input laporan. |
| `crm` | CRM | Revenue CRM, pelanggan baru/retensi, produk utama/cross-sell, status order, laporan harian | Tanggal dan CRM; refresh. |
| `shopee` | Shopee | Performa toko, belanja iklan, biaya admin, status order, laporan, hasil input budget | Tanggal, toko; budgeting; refresh. |
| `tiktok` | Tiktokshop | Performa toko, iklan/admin, PAM, status order, laporan, hasil input budget | Tanggal, toko; budgeting; refresh. |
| `weekly-budgeting` | Review Weekly & Budgeting | Perbandingan minggu sebelumnya, advertiser/CRM/produk, target revenue dan proposal budget periode berikut | Pemilihan minggu; parameter HPP, PAM, admin/pajak; simpan proposal. |
| `product` | Product | Tren omset mingguan, kontribusi channel, ringkasan dan produk utama | Bulan, produk, produk utama; refresh. |
| `return` | Return | Analisis return berdasarkan produk, ekspedisi, provinsi, dan customer | Bulan; detail return. |
| `customer-management` | Customer Management | Customer Lifetime Value, segmentasi/kategori dan daftar pelanggan untuk aktivitas lanjutan | CRM, advertiser, kategori; perlu kontrol akses ketat/PII. |
| `finance` | Finance | Snapshot revenue, biaya, margin, arus kas | Periode/channel; UI saat ini dummy, harus menunggu definisi dan data finance. |
| `admin-marketplace` | Admin Marketplace | Biaya admin marketplace dan ringkasan per platform/toko | Tanggal, platform, toko; input/maintenance biaya bila disepakati. |

Seluruh halaman lama dalam katalog di bawah hanya menjadi referensi kebutuhan. Hanya `dashboard` yang dirender setelah login di MVP; halaman lain ditunda dan tidak membutuhkan integrasi API atau tampilan view pada fase ini.

## Login admin

- **Tujuan**: mengunci seluruh dashboard untuk admin.
- **Halaman pertama**: form email dan password; setelah login sukses, redirect ke Dashboard. Jika sudah login, buka Dashboard langsung.
- **Akun**: satu atau dua admin dibuat melalui proses aman oleh pemilik aplikasi; tidak ada registrasi publik. Sediakan reset password dan logout.
- **Sesi**: cookie sesi HttpOnly, Secure di HTTPS, SameSite, proteksi CSRF, throttling percobaan login, dan invalidasi sesi saat logout.
- **Izin**: semua halaman dan endpoint data memerlukan autentikasi; jangan hanya menyembunyikan navigasi di browser.
- **Akses publik**: tidak ada halaman dashboard publik pada rancangan ini. Jangan expose data API tanpa autentikasi.

## Kriteria penerimaan bersama

- Angka di kartu, tabel, dan grafik untuk filter yang sama memakai definisi yang sama.
- Pengguna dapat membedakan nilai nol, data tidak tersedia, dan data belum dimuat.
- Timestamp pembaruan dan rentang periode terlihat.
- Filter tervalidasi dan setiap halaman/endpoint data mensyaratkan sesi admin yang sah.
- Halaman customer membatasi data pribadi dan mematuhi kebijakan retensi.
