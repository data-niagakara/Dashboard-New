# DESIGN.md

Panduan desain frontend (Laravel + Tailwind CSS). Gaya visual mengacu pada referensi dashboard "Payr" (layout floating, kartu putih lembut, tombol pill, gradasi tipis). Warna dan logo memakai brand perusahaan kami.

Aturan untuk AI/developer: baca file ini sebelum mengubah UI. Hanya ubah tampilan, jangan ubah controller, model, route, validasi, `@csrf`, `name` input, atau `wire:model`.

---

## 1. Prinsip

1. Lega dan tenang: banyak ruang kosong, satu fokus utama per layar.
2. Kartu putih bersudut besar di atas latar abu-biru muda.
3. Warna brand dipakai hemat: navy untuk aksi dan struktur, teal untuk aksen dan highlight.
4. Angka penting ditampilkan besar dan tebal.
5. Semua elemen interaktif punya hover, focus, dan disabled state yang jelas.

## 2. Warna

Daftarkan di tema Tailwind.

| Token | Hex | Pemakaian |
|---|---|---|
| `brand-navy` | `#295B80` | Tombol utama, teks judul, ikon aktif |
| `brand-navy-dark` | `#1F4866` | Hover tombol utama |
| `brand-teal` | `#4DB8BB` | Aksen, indikator, ikon, grafik, progress |
| `brand-teal-soft` | `#E6F6F7` | Menu aktif, chip, latar highlight |
| `brand-teal-mid` | `#CDEDEF` | Ujung gradasi kartu hero |
| `app-bg` | `#EEF2F5` | Latar halaman (di luar shell) |
| `shell-bg` | `#F7F9FB` | Latar area konten |
| `surface` | `#FFFFFF` | Kartu, sidebar |
| `line` | `#E3E8EE` | Border dan pemisah |
| `ink` | `#1B2733` | Teks utama |
| `ink-soft` | `#5B6B7A` | Teks sekunder, label |
| `ink-faint` | `#8A97A5` | Placeholder, hari non-aktif |

Status (latar lembut + teks gelap):

| Status | Latar | Teks | Titik |
|---|---|---|---|
| Success | `#E3F6EC` | `#14663A` | `#22A861` |
| Processing | `#FFF3D6` | `#8A5A00` | `#F5A524` |
| Failed | `#FDE6E6` | `#9B1C1C` | `#E5484D` |
| Info | `#E6F6F7` | `#1F4866` | `#4DB8BB` |

Aturan kontras:
- Teal `#4DB8BB` terlalu terang untuk teks kecil di latar putih. Jangan dipakai sebagai warna teks.
- Di atas latar teal gunakan teks `ink` atau navy gelap, bukan putih.
- Tombol utama memakai navy dengan teks putih (kontras AA).

Gradasi hero: `linear-gradient(135deg, #FFFFFF 0%, #E6F6F7 45%, #CDEDEF 100%)`, ditambah 2-3 lengkung garis tipis (opacity 10-20%) sebagai dekorasi, selaras dengan bentuk diagonal membulat pada logo.

## 3. Tailwind Config

Tailwind v3 (`tailwind.config.js`):

```js
export default {
  content: [
    "./resources/**/*.blade.php",
    "./resources/**/*.js",
    "./resources/**/*.vue",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#295B80",
          "navy-dark": "#1F4866",
          teal: "#4DB8BB",
          "teal-soft": "#E6F6F7",
          "teal-mid": "#CDEDEF",
        },
        app: "#EEF2F5",
        shell: "#F7F9FB",
        line: "#E3E8EE",
        ink: { DEFAULT: "#1B2733", soft: "#5B6B7A", faint: "#8A97A5" },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: { card: "20px", control: "12px" },
      boxShadow: {
        card: "0 1px 2px rgba(27,39,51,.04), 0 4px 16px rgba(27,39,51,.04)",
        shell: "0 24px 60px rgba(27,39,51,.12)",
      },
    },
  },
};
```

Tailwind v4 (`resources/css/app.css`):

```css
@import "tailwindcss";

@theme {
  --color-brand-navy: #295B80;
  --color-brand-navy-dark: #1F4866;
  --color-brand-teal: #4DB8BB;
  --color-brand-teal-soft: #E6F6F7;
  --color-brand-teal-mid: #CDEDEF;
  --color-app: #EEF2F5;
  --color-shell: #F7F9FB;
  --color-line: #E3E8EE;
  --color-ink: #1B2733;
  --color-ink-soft: #5B6B7A;
  --color-ink-faint: #8A97A5;
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 20px;
  --radius-control: 12px;
  --shadow-card: 0 1px 2px rgb(27 39 51 / .04), 0 4px 16px rgb(27 39 51 / .04);
}
```

Font: Plus Jakarta Sans (400, 500, 600, 700, 800), dimuat lewat `<link>` di layout.

## 4. Tipografi

| Peran | Ukuran | Berat | Catatan |
|---|---|---|---|
| Angka hero | 56-64px | 700-800 | `tracking-tight`, mis. nominal utama |
| Judul halaman | 24px | 700 | "Overview" |
| Judul kartu | 16px | 600 | |
| Teks isi | 14px | 400-500 | |
| Label kecil | 12px | 500 | `text-ink-soft`, header tabel |
| Angka poin | 32px | 700 | |

Gunakan `tabular-nums` untuk semua angka uang dan tabel.

## 5. Spacing, Radius, Shadow

- Spacing kelipatan 4px, utama 8, 16, 24, 32.
- Padding kartu 20-24px. Jarak antar kartu 16-24px.
- Radius: shell 32px, kartu 20px, input dan tombol kotak 12px, tombol utama dan chip `rounded-full`.
- Shadow tipis (`shadow-card`). Border 1px `line` bila kartu perlu dipertegas.

## 6. Layout

Struktur halaman (desktop):

```
┌──────────────────────────────────────────────────────┐
│ app-bg                                               │
│  ┌── shell (rounded-[32px], shadow-shell, p-3) ────┐ │
│  │ ┌─────────┐  Overview                           │ │
│  │ │ Sidebar │  ┌───────────────┐ ┌─────────────┐ │ │
│  │ │ 264px   │  │ Hero card     │ │ Calendar    │ │ │
│  │ │         │  └───────────────┘ └─────────────┘ │ │
│  │ │         │  ┌──────┐ ┌──────┐ ┌────────────┐  │ │
│  │ │         │  │Stat 1│ │Stat 2│ │ Promo/CTA  │  │ │
│  │ │         │  └──────┘ └──────┘ └────────────┘  │ │
│  │ │         │  Payments (tabel)                   │ │
│  │ └─────────┘                                     │ │
│  └─────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘
```

- Wrapper: `min-h-screen bg-app p-4 lg:p-8`.
- Shell: `mx-auto max-w-[1440px] rounded-[32px] bg-shell p-3 shadow-shell`.
- Grid: sidebar `w-64` tetap, konten `flex-1`.
- Baris atas konten: `grid lg:grid-cols-[1.4fr_1fr] gap-4`.
- Baris stat: `grid md:grid-cols-3 gap-4`.
- Breakpoint: 360px (1 kolom), 768px (2 kolom), 1024px+ (sidebar tampil), 1440px (lebar maksimum).
- Mobile: sidebar menjadi drawer dengan tombol hamburger, shell tanpa radius besar dan tanpa shadow.

## 7. Komponen

Buat sebagai Blade component di `resources/views/components/` (atau komponen JS bila Inertia).

### 7.1 Sidebar
- Kartu putih `rounded-card`, tinggi penuh, `flex flex-col`.
- Atas: logo perusahaan (file asli, tinggi 32px) dan tombol lonceng 40px `rounded-xl bg-shell` dengan titik notifikasi teal.
- Menu: ikon 20px + label, tinggi 44px, `rounded-xl`, `text-ink-soft`.
  - Hover: `bg-shell text-ink`.
  - Aktif: `bg-brand-teal-soft text-brand-navy font-semibold`, ikon `text-brand-navy`.
- Bawah (didorong `mt-auto`): tautan Help & Support, Privacy Policy, tombol CTA lebar penuh, lalu kartu profil.
- Profil: avatar bulat 36px, nama (14px, 600), email (12px, `ink-soft`), ikon chevron up-down; klik membuka dropdown (profil, logout).

### 7.2 Tombol

| Varian | Kelas inti |
|---|---|
| Primary | `rounded-full bg-brand-navy text-white px-5 h-11 font-semibold hover:bg-brand-navy-dark` |
| Soft (di atas gradasi) | `rounded-full bg-brand-teal text-ink px-5 h-11 font-semibold hover:brightness-95` |
| Secondary | `rounded-full bg-white border border-line text-ink hover:bg-shell` |
| Ghost | `rounded-full text-ink-soft hover:bg-shell` |
| Icon | `h-10 w-10 rounded-xl bg-shell grid place-items-center` |

- Boleh memakai ikon di kanan label (mis. ikon kartu, plus).
- Focus: `focus-visible:ring-2 ring-brand-teal ring-offset-2`.
- Disabled: `opacity-50 cursor-not-allowed`.
- Satu tombol primary per area.

### 7.3 Kartu hero (nominal utama)
- Kartu `rounded-card` dengan gradasi hero dan lengkung dekoratif.
- Kiri atas: label kecil ("Tagihan Anda"), kanan atas: pemilih/badge (mis. periode).
- Tengah: angka besar 56-64px.
- Bawah: teks penting (mis. tanggal jatuh tempo, 32px, 600) dan tombol Soft di kanan bawah.
- Di bawah kartu: aksi tambahan kecil di tengah (mis. "Tambah ...", ghost, ikon plus).
- Badge pojok: `rounded-full bg-white/80 text-xs px-2 py-1` dengan titik emas/teal.

### 7.4 Kalender
- Header: bulan dan tahun (dropdown), tombol panah kiri/kanan (icon button bulat).
- Grid 7 kolom, nama hari 12px `ink-soft`, tanggal 14px, tinggi sel 40px.
- Hari ini: lingkaran border teal. Tanggal jatuh tempo: pil `bg-brand-teal-soft`. Hari di luar bulan: `ink-faint`.
- Legenda di bawah: titik hijau "Paid", titik biru "Due".

### 7.5 Kartu statistik kecil
- Tiga kartu sejajar, tinggi sama, `p-5`.
- Poin/saldo: label dengan nama produk, angka 32px, ikon bulat teal kecil di samping, tautan "How it works" 12px.
- Progress/streak: stepper horizontal dengan titik (selesai = teal terisi dengan centang, aktif = lingkaran berborder, belum = abu), garis penghubung, label di bawah, dan chevron di kanan.
- Promo/ajakan: gradasi teal lembut, judul 16px 600, deskripsi 12px, tombol Soft di bawah.

### 7.6 Tabel
- Dibungkus kartu putih `rounded-card`, header `bg-shell` dengan teks 12px `ink-soft`.
- Baris tinggi 64px, pemisah `border-line`, hover `bg-shell/60`.
- Kolom contoh: metode (ikon + nama + 4 digit akhir), status, tanggal, jumlah (+ poin dengan titik emas).
- Angka rata kanan, `tabular-nums`.
- Footer: teks "Halaman 1 dari 3" dan tombol panah di pil abu `rounded-full`.
- Mobile: bungkus `overflow-x-auto`, atau ubah baris menjadi kartu bertumpuk.

### 7.7 Badge status
`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium` dengan titik 6px di kiri. Warna mengikuti tabel status. Selalu sertakan teks, jangan hanya warna.

### 7.8 Form
- Label di atas input, 14px 500.
- Input: `h-11 rounded-control border border-line bg-white px-3.5 text-sm placeholder:text-ink-faint`.
- Focus: `focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/30`.
- Error: border `#E5484D`, pesan 12px merah di bawah input, hubungkan dengan `aria-describedby`.
- Hint: 12px `ink-soft`.

### 7.9 Modal, Alert, Toast
- Modal: `rounded-card`, overlay `bg-ink/40 backdrop-blur-sm`, tutup dengan Esc dan klik overlay.
- Alert: kartu berwarna lembut sesuai tabel status, ikon di kiri.
- Toast/flash: kanan atas, hilang otomatis 4 detik, bisa ditutup.

### 7.10 State kosong, loading, error
- Empty state: ilustrasi/ikon di lingkaran `bg-brand-teal-soft`, judul, deskripsi, satu tombol aksi.
- Loading: skeleton `animate-pulse bg-line rounded` sesuai bentuk konten.
- Error: pesan jelas, tombol "Coba lagi".

## 8. Ikon

Lucide (atau Heroicons outline). Satu gaya saja, stroke 1.75, ukuran 20px di menu dan 16px di tombol. Jangan campur set ikon.

## 9. Gerak

- Durasi 150-250ms, easing `ease-out`.
- Hover tombol dan kartu: perubahan warna atau naik 1-2px, tanpa animasi berlebihan.
- Hormati `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

## 10. Aksesibilitas

- Kontras teks minimal WCAG AA (4.5:1).
- Semua elemen interaktif bisa dijangkau keyboard dengan focus ring terlihat.
- Ikon tanpa teks wajib punya `aria-label`.
- Tabel memakai `<th scope="col">`.
- Area sentuh minimal 40x40px di mobile.

## 11. Aturan Implementasi Laravel

- Satu layout utama: `resources/views/layouts/app.blade.php` (shell, sidebar, slot konten).
- Komponen: `x-button`, `x-input`, `x-select`, `x-card`, `x-badge`, `x-table`, `x-modal`, `x-alert`, `x-empty-state`, `x-stat-card`, `x-sidebar-link`.
- Penanda menu aktif: `request()->routeIs('...')`.
- Jangan membuat nama class dinamis seperti `bg-{{ $warna }}-500`. Gunakan peta lengkap, misalnya:

```php
$styles = [
    'success'    => 'bg-[#E3F6EC] text-[#14663A]',
    'processing' => 'bg-[#FFF3D6] text-[#8A5A00]',
    'failed'     => 'bg-[#FDE6E6] text-[#9B1C1C]',
];
```

- Logo ada di `public/images/logo.png` (atau SVG), jangan digambar ulang.
- Jalankan `npm run build` dan pastikan tanpa error.

## 12. Urutan Pengerjaan

1. Pasang warna tema, font, dan komponen dasar (tombol, kartu, badge, input).
2. Bangun layout utama dan sidebar.
3. Terapkan ke halaman dashboard, tunjukkan hasilnya, tunggu persetujuan.
4. Lanjutkan ke tabel dan halaman lain.
5. Cek responsif 360 / 768 / 1440px, kontras, dan navigasi keyboard.

## 13. Jangan

- Jangan memakai warna di luar token tanpa alasan.
- Jangan memakai teal sebagai warna teks kecil.
- Jangan menaruh lebih dari satu tombol primary dalam satu area.
- Jangan menambah library UI baru tanpa persetujuan.
- Jangan mengubah logika backend.