---
name: Executive Business Dashboard
description: Dashboard eksekutif bertema terang, bernuansa biru lembut, untuk memantau penjualan, pendapatan, dan pelanggan.

colors:
  primary: "#3A6EFE"
  primary-soft: "#B4BCE2"
  primary-muted: "#DFE5F8"
  background: "#E6E8EA"
  canvas: "#E7F0FD"
  surface: "#F1F7FA"
  surface-raised: "#FFFFFF"
  text-primary: "#101214"
  text-secondary: "#5F6670"
  text-muted: "#8A9099"
  border: "#E3E9EF"
  chart-neutral: "#C4C9CE"
  legend-neutral: "#D3D9DB"
  success: "#0F8A5F"
  success-bg: "#DAFFEC"
  danger: "#D92D4A"
  danger-bg: "#FFECEF"

typography:
  fontFamily:
    display: "Poppins, sans-serif"
    body: "Inter, sans-serif"
  page-title:   { family: display, size: 24px, weight: 400, lineHeight: 32px }
  metric-lg:    { family: display, size: 28px, weight: 400, lineHeight: 36px }
  metric-md:    { family: display, size: 24px, weight: 400, lineHeight: 32px }
  card-title:   { family: body, size: 16px, weight: 500, lineHeight: 24px }
  section-label: { family: body, size: 14px, weight: 400, lineHeight: 20px }
  control:      { family: body, size: 13px, weight: 400, lineHeight: 18px }
  caption:      { family: body, size: 12px, weight: 400, lineHeight: 16px }
  micro:        { family: body, size: 11px, weight: 400, lineHeight: 14px }

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px

rounded:
  sm: 6px
  md: 8px
  lg: 12px
  full: 9999px

components:
  card:
    background: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  nav-item:
    size: 60px
    rounded: "{rounded.full}"
    background: "{colors.surface}"
    iconColor: "{colors.text-primary}"
  nav-item-active:
    background: "{colors.primary}"
    iconColor: "{colors.surface-raised}"
  icon-button:
    size: 56px
    rounded: "{rounded.full}"
    background: "{colors.surface-raised}"
  card-action:
    size: 36px
    rounded: "{rounded.md}"
    background: "{colors.surface-raised}"
  dropdown:
    height: 32px
    rounded: "{rounded.sm}"
    background: "{colors.surface-raised}"
    typography: "{typography.control}"
  delta-positive:
    textColor: "{colors.success}"
    background: "{colors.success-bg}"
    rounded: "{rounded.sm}"
  delta-negative:
    textColor: "{colors.danger}"
    background: "{colors.danger-bg}"
    rounded: "{rounded.sm}"
  tooltip:
    background: "{colors.surface-raised}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
---

# Executive Business Dashboard: Design System

> Disusun dari satu screenshot. Warna diambil dari piksel gambar lalu dirapikan. Warna teks, ukuran, font, dan state interaksi adalah **perkiraan atau usulan**. Cocokkan dengan file desain asli jika ada.

## 1. Overview

Dashboard satu layar untuk pimpinan bisnis: angka utama terbaca sekilas, tren dan komposisi ada di bawahnya.

Karakter visual:
- **Tenang dan lapang.** Permukaan biru sangat muda, hampir tanpa garis dan bayangan.
- **Satu warna aksen.** Biru hanya untuk navigasi aktif dan data yang disorot.
- **Angka sebagai fokus.** Nilai metrik besar dengan bobot reguler, keterangan kecil dan pudar.
- **Sudut lembut.** Kartu sedikit membulat, tombol navigasi bulat penuh.

## 2. Colors

| Token | Hex | Pemakaian |
|---|---|---|
| `primary` | `#3A6EFE` | Nav aktif, garis grafik, bar tersorot, segmen donut utama, titik penanda |
| `primary-soft` | `#B4BCE2` | Tutup atas bar yang tidak aktif |
| `primary-muted` | `#DFE5F8` | Badan bar yang tidak aktif |
| `background` | `#E6E8EA` | Latar di luar frame |
| `canvas` | `#E7F0FD` | Latar aplikasi |
| `surface` | `#F1F7FA` | Kartu dan panel |
| `surface-raised` | `#FFFFFF` | Tombol ikon, dropdown, tooltip |
| `text-primary` | `#101214` | Judul dan nilai metrik |
| `text-secondary` | `#5F6670` | Label seksi, legenda, sumbu |
| `text-muted` | `#8A9099` | Elemen dekoratif saja (lihat Aksesibilitas) |
| `chart-neutral` | `#C4C9CE` | Garis sparkline dan arsiran "Others" |
| `success` / `success-bg` | `#0F8A5F` / `#DAFFEC` | Perubahan naik |
| `danger` / `danger-bg` | `#D92D4A` / `#FFECEF` | Perubahan turun |

## 3. Typography

- **Poppins** untuk judul halaman dan angka metrik.
- **Inter** untuk label, keterangan, kontrol, dan grafik.
- Hierarki dibangun dari ukuran dan warna, bukan ketebalan. Hindari bold.
- Gunakan `font-variant-numeric: tabular-nums` pada sumbu dan tabel.
- Format angka: `132.5K`, `$52.8M`, `8,944`, `72%`, `+8.3%`.

## 4. Layout

Acuan desktop **1440 × 960 px**.

```
┌──────┬───────────────────────────────────────────────┐
│ Logo │ Judul halaman              [Cari][Notif][Foto]│
├──────┼───────────────────────────────────────────────┤
│      │ [KPI 1] [KPI 2] [KPI 3] [KPI 4] [KPI 5]       │
│ Nav  ├──────────────────────────────┬────────────────┤
│      │ Total Sales (line)  ~60%     │ Quarterly ~40% │
│      ├─────────────────────┬────────┴───┬────────────┤
│      │ Top Products (donut)│ Best Month │ Slowest    │
│ Help │                     │ Male Cust. │ Age Group  │
└──────┴─────────────────────┴────────────┴────────────┘
```

- **Sidebar:** lebar ±120px, hanya ikon. Menu utama di atas, bantuan menempel di bawah.
- **Header:** tinggi ±120px.
- **Baris KPI:** 5 kolom sama lebar, tinggi ±176px.
- **Baris grafik:** rasio ±3:2, tinggi ±336px.
- **Baris bawah:** donut ±44%, sisanya grid 2 × 2.
- **Gap antar kartu:** 8px. Padding dalam kartu: 16px.

### Responsif (usulan)

| Lebar | Perubahan |
|---|---|
| ≥ 1280px | Layout penuh seperti di atas |
| 768–1279px | KPI 3 kolom, grafik ditumpuk, grid bawah di bawah donut |
| < 768px | 1 kolom, sidebar menjadi bottom navigation |

## 5. Elevation & Depth

Desain nyaris datar. Kedalaman dibentuk oleh perbedaan terang antara `canvas`, `surface`, dan `surface-raised`.

| Level | Elemen | Shadow |
|---|---|---|
| 0 | Canvas | Tidak ada |
| 1 | Kartu | Tidak ada |
| 2 | Tombol ikon, dropdown | `0 1px 3px rgba(16,24,40,.04)` |
| 3 | Tooltip | `0 8px 24px rgba(16,24,40,.08)` |

## 6. Shapes

- Kartu: radius 8px.
- Dropdown dan badge: radius 6px.
- Nav, tombol header, avatar: lingkaran penuh.
- Bar chart: radius atas 12px.
- Donut: ujung segmen membulat, ada celah antar segmen.
- Ikon: gaya outline, garis ±1.5px, ukuran 20px.

## 7. Components

### KPI Card
- Kiri atas: `card-title`. Kanan atas: `card-action` berikon panah ↗.
- Kiri bawah: nilai (`metric-lg`), lalu keterangan maksimal 2 baris (`micro`).
- Kanan bawah: badge delta di atas **histogram sparkline** (garis tipis vertikal, skala 0–100, satu penanda titik `primary`).

### Line Chart
- Header: label, nilai besar, badge delta, teks pembanding ("vs last month").
- Kontrol kanan atas: dropdown periode dan produk.
- Garis lurus antar titik, tebal 1.5px, `primary`, tanpa area fill.
- Gridline horizontal putus-putus tipis. Sumbu Y di **kanan**.
- Hover: titik penanda dan tooltip (bulan, nilai, delta).

### Bar Chart (Quarterly)
- Bar default: badan `primary-muted`, tutup 4px `primary-soft`.
- Bar tersorot: `primary` solid dengan label "Growth: +2.1%" di atasnya.
- Tanpa sumbu Y dan gridline.

### Donut Chart (Top Products)
- Produk utama: `primary` solid.
- "Others": **arsiran garis vertikal** `chart-neutral`, sehingga bisa dibedakan tanpa mengandalkan warna.
- Legenda di tengah lingkaran.

### Stat Card
- `card-title`, nilai `metric-md`, satu baris keterangan `caption`.
- Contoh: Best Month, Slowest Month, Male Customers, Dominant Age Group.

### Navigasi
- Item aktif: lingkaran `primary` dengan ikon putih. Item lain: lingkaran `surface`.
- Setiap ikon wajib punya `aria-label` dan tooltip.

### State interaksi (usulan)

| State | Perlakuan |
|---|---|
| Hover | Kartu dan tombol sedikit lebih terang, shadow level 2 |
| Focus | Outline 2px `primary`, offset 2px |
| Loading | Skeleton seukuran konten |
| Kosong | Teks "Belum ada data untuk periode ini" |
| Error | Pesan singkat dengan tombol "Coba lagi" |

## 8. Aksesibilitas

- Teks keterangan di mockup sangat pudar dan kecil. Pakai `text-secondary` untuk semua teks informatif, minimal 12px.
- Delta selalu memakai ikon ▲/▼ dan tanda +/−, bukan warna saja.
- Target sentuh minimal 44 × 44px (`card-action` perlu area klik diperluas).
- Sediakan alternatif tabel atau ringkasan teks untuk tiap grafik.

## 9. Do's and Don'ts

**Do**
- Pakai biru hanya untuk hal yang aktif atau disorot.
- Beri konteks pada tiap angka (periode dan pembanding).
- Jaga struktur kartu tetap konsisten.

**Don't**
- Menambah warna aksen baru tanpa makna data.
- Memberi border tebal atau shadow berat pada kartu.
- Memakai gradient dekoratif.

## 10. Catatan Konten pada Mockup

Perbaiki sebelum dipakai dengan data asli:

1. Grafik kuartal menampilkan **Q5**. Satu tahun hanya punya Q1–Q4. Jika maksudnya lima periode, ganti labelnya.
2. **Customer Retention** menunjukkan −8.3%, tetapi keterangannya menyebut naik 4%.
3. **Best Month 15,800 sales** melebihi batas sumbu grafik bulanan (10K).
4. Delta **8.3%** berulang di semua KPI, kemungkinan data placeholder.
5. Dua kartu bernama **Total Sales** menampilkan 132.5K dan 8,944 tanpa penjelasan periode yang cukup.