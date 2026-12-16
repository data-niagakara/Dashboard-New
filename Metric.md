# Spesifikasi Logika & Rumus Metrik (Backend Calculation Only)

Dokumen ini mendefinisikan aturan bisnis, sumber field data, dan rumus perhitungan metrik untuk backend Laravel (`DashboardController` / `AnalyticsService`). Dokumen ini hanya mengatur logika perhitungan angka tanpa mengatur tampilan antarmuka (UI/HTML/CSS).

## 1. Sumber Data Input & Filter

Seluruh metrik dihitung secara dinamis berdasarkan parameter filter yang dikirim dari request:

- **Rentang Tanggal (`start_date`, `end_date`):** Memfilter kolom `invoice_date` pada tabel transaksi dan `spend_date` pada tabel budget iklan.
- **Filter Opsional (`adv`, `product_name`):** Jika diisi, seluruh query agregasi transaksi dan budget iklan wajib menyertakan klausa filter sesuai parameter tersebut.
- **Data Transaksi (`eridigma_transactions`):** Menggunakan field `omset` (nilai produk kotor sebelum ongkir `shippingFee`), `status`, dan `invoice_date`. Gross Omset mencakup seluruh status. Net Omset adalah Gross Omset dikurangi omset berstatus `Return`; `shipping_fee` return ditampilkan terpisah.
- **Platform (`adv_platform`, dari field API `advPlatform`):** Normalisasi tanpa membedakan huruf besar/kecil. Jika nilainya mengandung `meta` (termasuk `Meta WA`), kelompokkan sebagai `Soscom`. Nilai yang mengandung `shopee`, `tiktok`, atau `crm` masing-masing dikelompokkan sebagai `Shopee`, `Tiktokshop`, atau `CRM`. Nilai lain menggunakan nama sumbernya setelah spasi dirapikan agar nilai yang belum dikenal tidak hilang.
- **Data Input Manual:**
    - `monthly_targets.target_revenue`: Target omset bulanan yang diinput manual, dengan satu baris per bulan.
    - `ad_spends.amount`: Biaya iklan per input yang tersimpan permanen; totalnya dijumlahkan menurut `date`, `adv`, `product_name`, dan platform.

## 2. Definisi & Rumus Metrik Utama

1. **Gross Omset**
    - **Definisi:** Total omset seluruh transaksi dan status pada periode terpilih.
    - **Rumus:** `SUM(eridigma_transactions.omset)` dengan `invoice_date` dalam rentang filter, tanpa mengecualikan status.

2. **Total Order**
    - **Definisi:** Jumlah seluruh transaksi/status pada periode terpilih.
    - **Rumus:** `COUNT(eridigma_transactions.id)` dengan `invoice_date` dalam rentang filter.

3. **Net Omset**
    - **Rumus:** `Gross Omset - SUM(omset WHERE status = 'Return')`.
    - `shipping_fee` pada transaksi Return ditampilkan sebagai Beban Return dan tidak dikurangkan lagi dari Net Omset.

4. **Growth Omset (%)**
    - **Definisi:** Persentase kenaikan atau penurunan Gross Omset dibandingkan periode sebelumnya dengan durasi jumlah hari yang sama (misal: 1–12 Des dibandingkan dengan 1–12 Nov, atau dibandingkan panjang hari tepat sebelum `start_date`).
    - **Rumus:** `((Gross Omset Periode Ini - Gross Omset Periode Sebelumnya) / Gross Omset Periode Sebelumnya) * 100`
    - **Edge Case:** Jika `Gross Omset Periode Sebelumnya == 0`, kembalikan nilai `0` atau `null`.

5. **Budget Iklan (Ad Spend)**
    - **Definisi:** Total pengeluaran biaya iklan yang diinput pada periode dan filter terpilih.
    - **Rumus:** `SUM(ad_spends.amount)` pada rentang `date` dan filter `adv` / `product_name` yang aktif.

6. **CAC (Customer Acquisition Cost %)**
    - **Definisi:** Rasio persentase biaya iklan terhadap pendapatan kotor (_cost-to-revenue ratio_).
    - **Rumus:** `(Budget Iklan / Gross Omset) * 100`
    - **Edge Case:** Jika `Gross Omset == 0`, kembalikan `0`.

7. **ROAS (Return on Ad Spend)**
    - **Definisi:** Rasio pengembalian pendapatan kotor untuk setiap rupiah biaya iklan yang dikeluarkan.
    - **Rumus:** `Gross Omset / Budget Iklan` (dibulatkan 2 angka di belakang koma, format kelipatan `x`).
    - **Edge Case:** Jika `Budget Iklan == 0`, kembalikan `0`.

8. **AOV (Average Order Value)**
    - **Definisi:** Rata-rata nilai omset per transaksi pada periode terpilih.
    - **Rumus:** `Gross Omset / Total Order`
    - **Edge Case:** Jika `Total Order == 0`, kembalikan `0`.

9. **Proyeksi Omset & Selisih Target (%)**
    - **Definisi:** Estimasi total omset yang akan tercapai hingga akhir bulan berjalan berdasarkan rata-rata omset harian saat ini.
    - **Rumus Proyeksi:** `(Gross Omset Bulan Berjalan / Jumlah Hari Berjalan) * Total Hari dalam Bulan`
    - **Rumus Persentase Terhadap Target:** `((Proyeksi Omset - Target Revenue Bulanan) / Target Revenue Bulanan) * 100`
    - **Edge Case:** Jika `Target Revenue Bulanan == 0` atau belum diatur, kembalikan persentase `0`.

## 3. Logika Target Revenue

- **Target Revenue Bulanan:** Diambil dari `monthly_targets.target_revenue` berdasarkan `year` dan `month` yang dipilih.
- **Persentase Pencapaian Target Bulanan:** `(Gross Omset / Target Revenue Bulanan) * 100`; Gross Omset mencakup seluruh status.
- **Target Revenue Mingguan:** Dihitung otomatis dengan membagi target bulanan menjadi empat (`Target Revenue Bulanan / 4`).

## 4. Halaman ADV / Soscom

Filter tanggal, advertiser, dan produk berlaku pada transaksi Eridigma dan input budgeting. Daftar advertiser berasal dari `eridigma_transactions.adv`; daftar produk berasal dari `eridigma_transaction_details.product_name`.

- **Only Meta / New Customer (CS):** platform Soscom atau mengandung Meta, dan cs_ro = false. Filter nama petugas memakai customerService.name.
- **Gross Omset Only Meta:** `SUM(eridigma_transactions.omset)` seluruh status untuk segmen Only Meta.
- **Budget Iklan Meta:** `SUM(ad_spends.amount)` untuk tanggal, advertiser, produk, dan platform yang mengandung `meta`. Setiap input baru menjadi baris tersendiri, sehingga total terus bertambah.
- **CAC Only Meta:** `(Budget Iklan Meta / Gross Omset Only Meta) * 100`; hasil `0` bila gross omset `0`.
- **Proyeksi Only Meta:** `(Gross Omset Only Meta / hari_berjalan) * total_hari_bulan`.
- **Selisih Target Only Meta:** `((Proyeksi Only Meta - target_meta) / target_meta) * 100`; `target_meta` memakai alokasi 20% dari `monthly_targets.target_revenue`; hasil `0` bila target `0`.
- **Return Only Meta:** omset transaksi berstatus `Return`; rasio return adalah `(Return Only Meta / Gross Omset Only Meta) * 100`.
- **Beban Return Only Meta:** `SUM(shipping_fee)` transaksi Return di segmen Only Meta; tampilkan terpisah.
- **Net Omset Only Meta:** `Gross Omset Only Meta - Return Only Meta`. Beban return tidak dikurangkan lagi dari Net Omset.
- **CRM / Repeat Customer:** platform CRM, atau transaksi Soscom/Meta dengan cs_ro = true. Setiap transaksi masuk paling banyak satu segmen.
- **After CRM:** gabungan Only Meta dan CRM, dengan Budget Iklan Meta yang sama untuk CAC. `target_after_crm` memakai alokasi 20% yang sama dari target bulanan.
- **Return After CRM:** jumlah omset Return Only Meta dan CRM; beban return adalah jumlah `shipping_fee` transaksi Return dan ditampilkan terpisah.
- **Net Omset After CRM:** `Gross Omset After CRM - Return After CRM`; beban return tidak dikurangkan lagi.
- **Catatan field return:** API Eridigma dapat mengirim `returnDate` pada transaksi berstatus `Success`; karena status API lebih dapat diandalkan, klasifikasi return metrik memakai `status = 'Return'`.
