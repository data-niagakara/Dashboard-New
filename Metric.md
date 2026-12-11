# Katalog Metrik

Dokumen ini adalah baseline metrik pembangunan ulang berdasarkan UI lama dan konvensi analitik yang dipilih. Semua nilai uang menggunakan IDR. Timestamp ditampilkan dalam zona waktu `Asia/Jakarta`. Angka API partner harus dipetakan ke definisi kanonis berikut; jangan menganggap nama field API sama dengan definisi bisnis.

## Prinsip definisi

- Setiap metrik perlu memiliki nama kanonis, rumus, satuan, periode tanggal, dimensi, sumber, aturan nilai kosong, dan pemilik definisi.
- Simpan nilai dasar (misalnya revenue, biaya iklan, jumlah order) dan hitung rasio/proyeksi dari nilai dasar pada backend agar setiap halaman konsisten.
- Gunakan tanggal kejadian yang sesuai metrik (misalnya tanggal order untuk cohort order dan tanggal biaya untuk belanja); normalisasi waktu ke UTC lalu tampilkan dalam `Asia/Jakarta`.
- Persentase disimpan sebagai desimal atau nilai dasar dengan presisi; jangan menyimpan string tampilan seperti `12%`.

## Dimensi dari API yang sudah dikonfirmasi

- **Status transaksi sumber:** `Success`, `On Delivery`, `Packing`, `On Progress`, `Cancelled`, `Return`. Hanya `Success` dihitung sebagai omset. `Cancelled` dan `Return` dikecualikan; semua status dapat tetap ditampilkan sebagai ringkasan transaksi.
- **Platform/channel:** kategori bisnis yang diminta adalah `Soscom`, `CRM`, `Shopee`, `Tiktokshop`. Gunakan nilai aktual `advPlatform`; response live juga mengandung `Meta`, yang harus tetap menjadi kategori terpisah sampai owner menyetujui pemetaannya ke Soscom.
- **Advertiser dan CS:** data kategori/dimensi yang berasal dari `adv` dan `customerService`, bukan daftar enum tertutup. Contoh nama advertiser: `adv.Ihsan`, `LeaderSurya`, `MuhammadMultazim`; contoh CS: `CS Deli Indri Julianti`, `CS Pipij`. Gunakan ID sumber bila tersedia untuk menghindari pemecahan metrik saat nama berubah.
- **Produk:** gunakan `transactionDetails[].product.name` sebagai label produk dan `productId` sebagai identitas sumber. Dropdown contoh yang terlihat mencakup Vitameal, Eyebost, Freshmag, Etawalin, Vitasma Kids, Waji, Zymuno, dan varian/paket lain; daftar lengkap harus diambil dari API, bukan ditanam tetap di UI.
- **Pagination API:** halaman pertama memakai indeks `page=0`; `size` dikirim sebagai parameter query.

## Pemetaan per halaman

| Halaman | Metrik dan ringkasan yang teridentifikasi | Catatan definisi |
|---|---|---|
| Dashboard MVP | Omset hari ini dan bulan berjalan untuk status `Success`; order sukses; AOV; kontribusi platform; jumlah per status; transaksi terbaru; waktu API | `Return` dan `Cancelled` tidak masuk omset. Data saat ini dibaca langsung melalui API Laravel dan belum disimpan di database. |
| Rasio Omset Platform | Omset dan proporsi kontribusi per `Soscom`, `CRM`, `Shopee`, dan `Tiktokshop` | Rasio kontribusi = omset platform ÷ total omset platform terpilih × 100%; jelaskan filter periode dan status transaksi yang dipakai. Jangan menyamakan rasio kontribusi dengan ROAS atau Ad Cost Ratio. |
| Report Advertiser Soscom | Gross omset Only Meta; budget iklan; CAC Only Meta; proyeksi; return dan beban return; nett omset; Gross Omset CRM/After CRM; CAC After CRM; daily revenue vs target; laporan harian; budgeting dan transaksi | Kartu persentase yang saat ini berlabel CAC sebaiknya dinamai Ad Cost Ratio; CAC ditampilkan sebagai IDR per pelanggan baru. |
| Customer Service | Lead CS/dashboard; laporan CS; perbandingan hasil per CS/advertiser/produk | Tetapkan lead masuk, lead valid, closing, dan rentang waktu penghitungan. |
| CRM | Gross omset; omset new customer; retention rate; proyeksi gross omset; return; beban return; nett omset; revenue vs target; produk utama vs cross-sell; status pesanan; laporan harian | Definisi customer baru/ulang serta retention cohort dan window perlu ditetapkan. |
| Shopee | Gross omset; budget iklan + admin; CAC; HPP; Ad Cost Ratio + HPP Ratio; ROAS; proyeksi; return; beban return; nett omset; status pesanan; daily report; omset/CAC/ROAS data order; estimasi PAM; budget | Biaya admin/pajak ditampilkan terpisah dari Nett Omset. Status partner dipetakan ke status kanonis. |
| Tiktokshop | Gross omset; budget iklan + admin; CAC; HPP; Ad Cost Ratio + HPP Ratio; ROAS; proyeksi; return; beban return; nett omset; estimasi PAM; status pesanan; daily report; budget | Definisi diselaraskan dengan Shopee; biaya admin/pajak tetap terpisah. |
| Review Weekly & Budgeting | Total gross revenue; perbandingan minggu ke minggu; revenue advertiser; revenue After CRM; revenue produk; target revenue; pengajuan budget; HPP; PAM minimum; admin/pajak marketplace | Minggu ditampilkan Senin–Minggu. Konfirmasi apakah periode evaluasi memakai minggu kalender atau minggu sebelumnya otomatis. |
| Product | Omset mingguan; omset per channel; ringkasan produk; produk utama | Tentukan atribusi channel dan penanganan produk/paket. |
| Return | Return menurut produk, ekspedisi, provinsi; jumlah/nilai return; data customer return | UI menyatakan berdasar tanggal pemesanan. Definisi status return dan biaya beban return perlu dipastikan. |
| Customer Management | Customer Lifetime Value; kategori; aktivitas order; CS pada first order; CRM pada last order | CLV awal memakai Nett Omset 180 hari per pelanggan; halaman hanya admin dan tidak menampilkan PII yang tidak diperlukan. |
| Finance | Total revenue; ringkasan biaya, margin, arus kas; revenue per channel | Saat ini diberi keterangan dummy; perlakukan sebagai rancangan sampai sumber finance tersedia. |
| Admin Marketplace | Ringkasan biaya admin; revenue; order processing fee; biaya Shopee dan Tiktokshop | Tentukan tarif efektif, pajak, refund, dan pembulatan. |

## Kamus rumus kanonis untuk implementasi awal

Gunakan definisi konsisten ini di semua halaman. Saat kontrak API diterima, mapping status dan field partner dicatat di `API.md`; perubahan definisi setelah itu harus dicatat sebagai perubahan bisnis.

| Metrik | Rumus kandidat | Keputusan yang dibutuhkan |
|---|---|---|
| Omset | Jumlah field `omset` pada order dengan status `Success` | `Return` dan `Cancelled` tidak dihitung. Nilai status lain tidak ikut omset. |
| Nett Omset | Gross omset dikurangi diskon dan refund/return yang disetujui | Tidak dikurangi biaya iklan, HPP, admin, atau pajak marketplace. |
| Return Rate | Jumlah order dengan return/refund disetujui ÷ jumlah order dibayar pada cohort tanggal order | Tampilkan persentase jumlah order; nilai rupiah return ditampilkan terpisah. |
| Beban Return | Jumlah biaya langsung return yang benar-benar ditanggung perusahaan | Jangan mengasumsikan total nilai refund sebagai biaya return; komponen harus tersedia dari sumber. |
| ROAS | Revenue teratribusi ÷ belanja iklan, ditampilkan sebagai kelipatan | Jika API hanya memberi revenue toko tanpa atribusi, labeli sebagai blended ROAS dan jangan samakan dengan ROAS kampanye. |
| CAC | Belanja iklan teratribusi ÷ jumlah pelanggan baru teratribusi, ditampilkan IDR/pelanggan | Persentase biaya iklan terhadap revenue adalah **Ad Cost Ratio**, bukan CAC; sesuaikan label kartu lama. |
| Ad Cost Ratio | Belanja iklan ÷ revenue teratribusi × 100% | Definisikan jendela atribusi dan sumber revenue. |
| HPP Ratio | HPP barang terjual ÷ Nett Omset × 100% | HPP memakai biaya per produk yang berlaku saat transaksi. |
| Ad Cost + HPP Ratio | Ad Cost Ratio + HPP Ratio | Komponen harus memakai basis revenue yang sama. Biaya admin/pajak ditampilkan terpisah. |
| Retention Rate | Pelanggan pada cohort order pertama yang membuat order kedua dalam 90 hari ÷ seluruh pelanggan pada cohort tersebut | Cohort dikelompokkan menurut bulan order pertama; tampilkan hanya cohort yang sudah matang 90 hari. |
| CLV 180 Hari | Total Nett Omset dari pelanggan selama 180 hari setelah order pertamanya | Untuk keputusan profitabilitas, sediakan CLV margin hanya bila HPP dan biaya layanan lengkap. |
| Proyeksi Periode | Omset aktual periode ÷ hari kalender berlalu × total hari kalender periode | Tidak dipakai jika periode belum dimulai; tampilkan sebagai estimasi run-rate, bukan target. |
| Target Closing Rate Harian | Jumlah order berhasil dari lead pada hari yang sama ÷ lead valid yang diterima hari itu | Bila atribusi lead-ke-order tidak tersedia, tampilkan metrik sebagai belum tersedia. |
| Perubahan WoW | (nilai minggu ini − nilai minggu pembanding) ÷ nilai minggu pembanding × 100% | Minggu kalender Senin–Minggu; tangani pembanding nol dengan `N/A`, bukan pembagian nol. |
| Budget Usage | Belanja aktual ÷ budget disetujui × 100% | Gunakan budget yang disetujui, bukan usulan. |
| Pencapaian Target Bulanan | Penjualan aktual bulan berjalan ÷ target revenue bulan tersebut × 100% | Bila target belum diisi, tampilkan status target kosong; jangan tampilkan pembagian nol. |

## Aturan pemetaan data sumber

- Status yang masuk omset sudah ditetapkan owner sebagai `Success`; validasi nominal `omset` dan tanggal tetap direkonsiliasi terhadap laporan sumber sebelum dianggap final.
- Jika status atau field wajib tidak ada, jangan membuat nilai pengganti diam-diam; tandai metrik tidak lengkap dan tampilkan kualitas/cakupan datanya.
- Metrik Finance, HPP, return cost, CS closing, dan budget hanya dihitung jika sumber datanya tersedia dan dapat direkonsiliasi.
- Data per customer atau per order hanya untuk halaman admin yang berwenang; dashboard tidak menampilkan PII yang tidak diperlukan.
