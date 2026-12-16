<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>Masuk | Niagakara Dashboard</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-brand-bg text-brand-ink antialiased">
    <main class="grid min-h-dvh place-items-center px-4 py-8">
        <x-ui.card class="w-full max-w-md p-6 sm:p-9" aria-labelledby="login-title">
            <header class="mb-7 text-center">
                <img src="{{ asset('images/logo-niagakara.jpg') }}" alt="Niagakara Mitra Juara"
                    class="mx-auto mb-5 h-16 w-auto max-w-full object-contain">
                <h1 id="login-title" class="mb-2 text-2xl font-extrabold text-brand-navy">Masuk ke dashboard</h1>
                <p class="m-0 text-sm leading-6 text-brand-muted">Gunakan akun admin Anda untuk melanjutkan.</p>
            </header>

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
        </x-ui.card>
    </main>
</body>
</html>
