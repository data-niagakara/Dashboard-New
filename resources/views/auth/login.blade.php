<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>Masuk | Niagakara Dashboard</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen bg-brand-bg text-brand-ink antialiased">
    <main class="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">
        <section class="relative hidden overflow-hidden bg-brand-navy px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
            <div class="absolute -right-24 -top-24 size-96 rounded-full border border-white/10"></div>
            <div class="absolute -right-8 -top-8 size-64 rounded-full border border-white/10"></div>
            <div class="absolute bottom-24 right-16 h-1 w-40 -skew-x-24 rounded-full bg-brand-teal"></div>
            <div class="relative flex items-center gap-3">
                <span class="grid size-12 place-items-center rounded-2xl bg-white text-xl font-extrabold text-brand-navy">N</span>
                <div>
                    <p class="m-0 text-sm font-extrabold tracking-[.18em]">NIAGAKARA</p>
                    <p class="m-0 text-xs text-white/70">Mitra Juara</p>
                </div>
            </div>
            <div class="relative max-w-lg">
                <p class="mb-4 text-sm font-semibold uppercase tracking-[.2em] text-brand-teal">Sales dashboard</p>
                <h1 class="mb-5 text-4xl font-extrabold leading-tight text-white xl:text-5xl">Pantau performa penjualan dalam satu tampilan.</h1>
                <p class="m-0 max-w-md text-base leading-7 text-white/75">Masuk untuk melihat ringkasan transaksi dan kontribusi setiap platform.</p>
            </div>
            <p class="relative m-0 text-xs text-white/60">Akses khusus admin</p>
        </section>

        <section class="grid min-h-screen place-items-center px-5 py-10 sm:px-8">
            <div class="w-full max-w-md">
                <div class="mb-8 flex items-center gap-3 lg:hidden">
                    <span class="grid size-11 place-items-center rounded-2xl bg-brand-navy text-lg font-extrabold text-white">N</span>
                    <div>
                        <p class="m-0 text-sm font-extrabold tracking-[.16em] text-brand-navy">NIAGAKARA</p>
                        <p class="m-0 text-xs text-brand-muted">Mitra Juara</p>
                    </div>
                </div>

                <div class="mb-8">
                    <p class="mb-2 text-sm font-semibold text-brand-navy">Selamat datang</p>
                    <h2 class="mb-2 text-3xl font-extrabold tracking-tight text-brand-ink">Masuk ke dashboard</h2>
                    <p class="m-0 text-sm leading-6 text-brand-muted">Gunakan akun admin yang diberikan untuk melanjutkan.</p>
                </div>

                <form method="POST" action="{{ route('login.store') }}" class="grid gap-5">
                    @csrf
                    <div class="grid gap-2">
                        <label for="email" class="text-sm font-semibold text-brand-ink">Email</label>
                        <input id="email" name="email" type="email" value="{{ old('email') }}" required autofocus autocomplete="username"
                            class="h-12 w-full rounded-xl border border-brand-line bg-white px-4 text-sm text-brand-ink shadow-sm outline-none transition placeholder:text-brand-muted/70 focus:border-brand-navy focus:ring-4 focus:ring-brand-navy/10"
                            placeholder="nama@perusahaan.com" aria-describedby="email-error">
                        @error('email')
                            <p id="email-error" class="m-0 text-sm font-medium text-rose-700" role="alert">{{ $message }}</p>
                        @enderror
                    </div>

                    <div class="grid gap-2">
                        <label for="password" class="text-sm font-semibold text-brand-ink">Kata sandi</label>
                        <input id="password" name="password" type="password" required autocomplete="current-password"
                            class="h-12 w-full rounded-xl border border-brand-line bg-white px-4 text-sm text-brand-ink shadow-sm outline-none transition focus:border-brand-navy focus:ring-4 focus:ring-brand-navy/10"
                            placeholder="Masukkan kata sandi">
                        @error('password')
                            <p class="m-0 text-sm font-medium text-rose-700" role="alert">{{ $message }}</p>
                        @enderror
                    </div>

                    <label class="flex cursor-pointer items-center gap-2 text-sm text-brand-muted">
                        <input type="checkbox" name="remember" value="1" class="size-4 rounded border-brand-line accent-brand-navy">
                        Ingat saya di perangkat ini
                    </label>

                    <button type="submit" class="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-navy px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#234f70] focus:outline-none focus:ring-4 focus:ring-brand-navy/20">
                        Masuk
                        <span aria-hidden="true">→</span>
                    </button>
                </form>

                <p class="mt-8 border-t border-brand-line pt-5 text-center text-xs leading-5 text-brand-muted">Dashboard ini hanya dapat diakses oleh admin yang terdaftar.</p>
            </div>
        </section>
    </main>
</body>
</html>
