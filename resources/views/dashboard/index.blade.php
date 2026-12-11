<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>Dashboard Penjualan | Niagakara</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen bg-brand-bg text-brand-ink antialiased">
    <main class="mx-auto grid min-h-screen w-full max-w-[1440px] content-start gap-6 px-4 py-5 sm:px-6 sm:py-8 lg:px-10">
        <header class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-line bg-white px-5 py-4 shadow-sm sm:px-6">
            <div class="flex min-w-0 items-center gap-3">
                <span class="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-navy text-lg font-extrabold text-white">N</span>
                <div class="min-w-0">
                    <p class="m-0 truncate text-xs font-extrabold tracking-[.16em] text-brand-navy">NIAGAKARA MITRA JUARA</p>
                    <p class="m-0 text-xs text-brand-muted">Dashboard penjualan</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <span id="sync-status" class="hidden text-xs font-medium text-brand-muted sm:inline" role="status" aria-live="polite">Menyiapkan data…</span>
                <button id="refresh-dashboard" type="button" class="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-brand-line bg-white px-4 text-sm font-semibold text-brand-navy transition hover:bg-brand-bg focus:outline-none focus:ring-4 focus:ring-brand-navy/15 disabled:cursor-wait disabled:opacity-60">
                    <span aria-hidden="true">↻</span> Muat ulang
                </button>
                <form method="POST" action="{{ route('logout') }}">
                    @csrf
                    <button type="submit" class="inline-flex h-10 items-center justify-center rounded-xl bg-brand-navy px-4 text-sm font-semibold text-white transition hover:bg-[#234f70] focus:outline-none focus:ring-4 focus:ring-brand-navy/20">Keluar</button>
                </form>
            </div>
        </header>

        <section>
            <div>
                <p class="mb-1 text-sm font-semibold text-brand-navy">Ringkasan bisnis</p>
                <h1 class="m-0 text-2xl font-extrabold tracking-tight text-brand-ink sm:text-3xl">Performa penjualan</h1>
            </div>
        </section>

        <form id="date-filter" class="grid items-end gap-3 rounded-2xl border border-brand-line bg-white p-4 shadow-sm sm:grid-cols-[1fr_1fr_auto] sm:p-5">
            <label for="from-date" class="grid gap-2 text-sm font-semibold text-brand-ink">
                Tanggal mulai
                <input id="from-date" name="from" type="date" required value="{{ now('Asia/Jakarta')->startOfMonth()->toDateString() }}" class="h-11 w-full rounded-xl border border-brand-line bg-white px-3 text-sm text-brand-ink outline-none focus:border-brand-navy focus:ring-4 focus:ring-brand-navy/10">
            </label>
            <label for="to-date" class="grid gap-2 text-sm font-semibold text-brand-ink">
                Tanggal akhir
                <input id="to-date" name="to" type="date" required value="{{ now('Asia/Jakarta')->toDateString() }}" class="h-11 w-full rounded-xl border border-brand-line bg-white px-3 text-sm text-brand-ink outline-none focus:border-brand-navy focus:ring-4 focus:ring-brand-navy/10">
            </label>
            <button id="apply-date-filter" type="submit" class="inline-flex h-11 items-center justify-center rounded-xl bg-brand-navy px-5 text-sm font-semibold text-white transition hover:bg-[#234f70] focus:outline-none focus:ring-4 focus:ring-brand-navy/20 disabled:cursor-wait disabled:opacity-60">Terapkan</button>
            <p id="period-label" class="m-0 text-xs text-brand-muted sm:col-span-3">Pilih rentang tanggal untuk melihat histori penjualan.</p>
        </form>

        <div id="dashboard-error" class="hidden rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800" role="alert"></div>

        <section class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Metrik omset">
            <article class="rounded-2xl border border-brand-line bg-white p-5 shadow-sm">
                <p class="m-0 text-sm font-medium text-brand-muted">Omset pada periode</p>
                <p id="period-omset" class="mb-1 mt-3 text-2xl font-extrabold tracking-tight text-brand-ink">—</p>
                <p class="m-0 text-xs text-brand-muted">Hanya transaksi berstatus Success</p>
            </article>
            <article class="rounded-2xl border border-brand-line bg-white p-5 shadow-sm">
                <p class="m-0 text-sm font-medium text-brand-muted">Order sukses pada periode</p>
                <p id="success-orders" class="mb-1 mt-3 text-2xl font-extrabold tracking-tight text-brand-ink">—</p>
                <p class="m-0 text-xs text-brand-muted">ID transaksi unik berstatus Success</p>
            </article>
            <article class="rounded-2xl border border-brand-line bg-white p-5 shadow-sm">
                <p class="m-0 text-sm font-medium text-brand-muted">Rata-rata per order (AOV)</p>
                <p id="period-aov" class="mb-1 mt-3 text-2xl font-extrabold tracking-tight text-brand-ink">—</p>
                <p class="m-0 text-xs text-brand-muted">Omset dibagi jumlah order Success</p>
            </article>
            <article class="rounded-2xl border border-brand-line bg-white p-5 shadow-sm">
                <p class="m-0 text-sm font-medium text-brand-muted">Total transaksi pada periode</p>
                <p id="period-records" class="mb-1 mt-3 text-2xl font-extrabold tracking-tight text-brand-ink">—</p>
                <p class="m-0 text-xs text-brand-muted">Semua status, termasuk Return dan Cancelled</p>
            </article>
        </section>

        <section class="grid gap-4 xl:grid-cols-[1.15fr_.85fr]">
            <article class="min-w-0 rounded-2xl border border-brand-line bg-white p-5 shadow-sm sm:p-6">
                <div class="mb-5 flex flex-wrap items-start justify-between gap-2">
                    <div>
                        <h2 class="m-0 text-base font-bold text-brand-ink">Kontribusi omset per platform</h2>
                        <p class="mb-0 mt-1 text-xs text-brand-muted">Hanya transaksi berstatus Success</p>
                    </div>
                    <span id="fetched-count" class="rounded-full bg-brand-bg px-3 py-1 text-xs font-semibold text-brand-muted">— transaksi tersimpan</span>
                </div>
                <div id="platform-list" class="grid gap-4" aria-live="polite">
                    <p class="m-0 text-sm text-brand-muted">Memuat data platform…</p>
                </div>
            </article>

            <article class="min-w-0 rounded-2xl border border-brand-line bg-white p-5 shadow-sm sm:p-6">
                <h2 class="m-0 text-base font-bold text-brand-ink">Status transaksi pada periode</h2>
                <p class="mb-5 mt-1 text-xs text-brand-muted">Semua status ditampilkan; hanya Success masuk omset.</p>
                <div id="status-list" class="flex flex-wrap gap-2" aria-live="polite">
                    <p class="m-0 text-sm text-brand-muted">Memuat status…</p>
                </div>
            </article>
        </section>

        <section class="min-w-0 overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-brand-line px-5 py-4 sm:px-6">
                <div>
                    <h2 class="m-0 text-base font-bold text-brand-ink">Transaksi terbaru pada periode</h2>
                    <p class="mb-0 mt-1 text-xs text-brand-muted">Return dan Cancelled tetap terlihat, tetapi tidak dihitung sebagai omset.</p>
                </div>
                <span id="last-sync" class="text-xs text-brand-muted">Sinkronisasi: —</span>
            </div>
            <div class="w-full overflow-x-auto">
                <table class="w-full min-w-[680px] border-collapse text-left text-sm">
                    <thead class="bg-brand-bg text-xs uppercase tracking-wide text-brand-muted">
                        <tr>
                            <th class="px-5 py-3 font-semibold sm:px-6">Tanggal</th>
                            <th class="px-5 py-3 font-semibold">Kode transaksi</th>
                            <th class="px-5 py-3 font-semibold">Platform</th>
                            <th class="px-5 py-3 font-semibold">Status</th>
                            <th class="px-5 py-3 text-right font-semibold sm:px-6">Omset</th>
                        </tr>
                    </thead>
                    <tbody id="transaction-rows" class="divide-y divide-brand-line">
                        <tr><td colspan="5" class="px-5 py-8 text-center text-sm text-brand-muted">Mengambil transaksi dari API…</td></tr>
                    </tbody>
                </table>
            </div>
        </section>

        <p class="m-0 text-center text-xs text-brand-muted">Sumber data: API Eridigma x Partner · waktu ditampilkan dalam WIB</p>
    </main>

    <script>
        (() => {
            const endpoint = @json(route('api.v1.dashboard.data'));
            const statusStyles = {
                'Success': 'bg-emerald-100 text-emerald-800',
                'On Delivery': 'bg-sky-100 text-sky-900',
                'Packing': 'bg-amber-100 text-amber-900',
                'On Progress': 'bg-blue-100 text-blue-900',
                'Cancelled': 'bg-rose-100 text-rose-800',
                'Return': 'bg-orange-100 text-orange-900',
            };
            const currency = new Intl.NumberFormat('id-ID', {
                style: 'currency', currency: 'IDR', maximumFractionDigits: 0,
            });
            const number = new Intl.NumberFormat('id-ID');
            const date = new Intl.DateTimeFormat('id-ID', {
                day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta',
            });
            const dateTime = new Intl.DateTimeFormat('id-ID', {
                dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta',
            });

            const setText = (id, value) => {
                document.getElementById(id).textContent = value;
            };

            function renderPlatforms(platforms) {
                const container = document.getElementById('platform-list');
                container.replaceChildren();

                if (!platforms.length) {
                    const empty = document.createElement('p');
                    empty.className = 'm-0 text-sm text-brand-muted';
                    empty.textContent = 'Belum ada transaksi Success pada periode ini.';
                    container.append(empty);
                    return;
                }

                for (const platform of platforms) {
                    const row = document.createElement('div');
                    row.className = 'grid gap-2';
                    const details = document.createElement('div');
                    details.className = 'flex items-center justify-between gap-3 text-sm';
                    const label = document.createElement('span');
                    label.className = 'font-semibold text-brand-ink';
                    label.textContent = platform.name;
                    const value = document.createElement('span');
                    value.className = 'text-right font-semibold tabular-nums text-brand-ink';
                    value.textContent = `${currency.format(platform.omset)} · ${Number(platform.contribution).toFixed(1)}%`;
                    details.append(label, value);

                    const track = document.createElement('div');
                    track.className = 'h-2 overflow-hidden rounded-full bg-brand-bg';
                    const fill = document.createElement('div');
                    fill.className = 'h-full rounded-full bg-brand-teal';
                    fill.style.width = `${Math.max(0, Math.min(100, Number(platform.contribution) || 0))}%`;
                    track.append(fill);
                    const orders = document.createElement('p');
                    orders.className = 'm-0 text-xs text-brand-muted';
                    orders.textContent = `${number.format(platform.orders)} order sukses`;
                    row.append(details, track, orders);
                    container.append(row);
                }
            }

            function renderStatuses(statuses) {
                const container = document.getElementById('status-list');
                container.replaceChildren();

                for (const status of statuses) {
                    const badge = document.createElement('span');
                    badge.className = `inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[status.name] || 'bg-slate-100 text-slate-700'}`;
                    badge.textContent = `${status.name} · ${number.format(status.count)}`;
                    container.append(badge);
                }
            }

            function renderTransactions(transactions) {
                const body = document.getElementById('transaction-rows');
                body.replaceChildren();

                if (!transactions.length) {
                    const row = document.createElement('tr');
                    const cell = document.createElement('td');
                    cell.colSpan = 5;
                    cell.className = 'px-5 py-8 text-center text-sm text-brand-muted';
                    cell.textContent = 'Belum ada transaksi pada periode ini.';
                    row.append(cell);
                    body.append(row);
                    return;
                }

                for (const transaction of transactions) {
                    const row = document.createElement('tr');
                    row.className = 'transition hover:bg-brand-bg/70';
                    const dateCell = document.createElement('td');
                    dateCell.className = 'whitespace-nowrap px-5 py-3.5 text-brand-muted sm:px-6';
                    const parsedDate = new Date(`${transaction.date}T00:00:00+07:00`);
                    dateCell.textContent = Number.isNaN(parsedDate.getTime()) ? '—' : date.format(parsedDate);

                    const codeCell = document.createElement('td');
                    codeCell.className = 'whitespace-nowrap px-5 py-3.5 font-semibold text-brand-ink';
                    codeCell.textContent = transaction.code || '—';

                    const platformCell = document.createElement('td');
                    platformCell.className = 'whitespace-nowrap px-5 py-3.5 text-brand-muted';
                    platformCell.textContent = transaction.platform || 'Lainnya';

                    const statusCell = document.createElement('td');
                    statusCell.className = 'whitespace-nowrap px-5 py-3.5';
                    const badge = document.createElement('span');
                    badge.className = `inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[transaction.status] || 'bg-slate-100 text-slate-700'}`;
                    badge.textContent = transaction.status || 'Tidak diketahui';
                    statusCell.append(badge);

                    const amountCell = document.createElement('td');
                    amountCell.className = 'whitespace-nowrap px-5 py-3.5 text-right font-semibold tabular-nums text-brand-ink sm:px-6';
                    amountCell.textContent = transaction.omset === null ? '—' : currency.format(Number(transaction.omset) || 0);
                    row.append(dateCell, codeCell, platformCell, statusCell, amountCell);
                    body.append(row);
                }
            }

            function render(payload) {
                const { data, meta } = payload;
                setText('period-omset', currency.format(data.summary.omset));
                setText('success-orders', number.format(data.summary.success_orders));
                setText('period-aov', currency.format(data.summary.aov));
                setText('period-records', number.format(meta.records_in_range));
                setText('period-label', `${date.format(new Date(`${meta.period.from}T00:00:00+07:00`))} – ${date.format(new Date(`${meta.period.to}T00:00:00+07:00`))}`);
                setText('fetched-count', `${number.format(meta.records_in_range)} transaksi tersimpan`);
                setText('last-sync', meta.last_synced_at
                    ? `Update terakhir: ${dateTime.format(new Date(`${meta.last_synced_at.replace(' ', 'T')}Z`))}`
                    : 'Belum pernah disinkronkan');
                setText('sync-status', meta.last_synced_at ? `Data lokal · ${meta.source}` : 'Database menunggu sinkronisasi');
                renderPlatforms(data.platforms);
                renderStatuses(data.statuses);
                renderTransactions(data.transactions);
            }

            async function loadDashboard() {
                const button = document.getElementById('refresh-dashboard');
                const applyButton = document.getElementById('apply-date-filter');
                const error = document.getElementById('dashboard-error');
                button.disabled = true;
                applyButton.disabled = true;
                error.classList.add('hidden');
                setText('sync-status', 'Mengambil data tersimpan…');

                try {
                    const from = document.getElementById('from-date').value;
                    const to = document.getElementById('to-date').value;

                    if (!from || !to || from > to) {
                        throw new Error('Tanggal mulai harus sebelum atau sama dengan tanggal akhir.');
                    }

                    const query = new URLSearchParams({ from, to });
                    const response = await fetch(`${endpoint}?${query}`, {
                        headers: { Accept: 'application/json' },
                        cache: 'no-store',
                    });

                    if (response.status === 401) {
                        window.location.assign(@json(route('login')));
                        return;
                    }

                    const payload = await response.json();
                    if (!response.ok) {
                        throw new Error(payload.message || 'Data dashboard belum dapat dimuat.');
                    }

                    render(payload);
                } catch (exception) {
                    setText('sync-status', 'Data belum dapat dimuat');
                    error.textContent = exception.message || 'Terjadi kesalahan saat mengambil data.';
                    error.classList.remove('hidden');
                } finally {
                    button.disabled = false;
                    applyButton.disabled = false;
                }
            }

            document.getElementById('date-filter').addEventListener('submit', event => {
                event.preventDefault();
                loadDashboard();
            });
            document.getElementById('refresh-dashboard').addEventListener('click', loadDashboard);
            loadDashboard();
        })();
    </script>
</body>
</html>
