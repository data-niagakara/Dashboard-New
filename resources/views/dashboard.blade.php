<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Niagakara | Dashboard</title>
    <link rel="icon" type="image/jpeg" href="{{ asset('images/logo-niagakara.jpg') }}">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="antialiased text-slate-900 selection:bg-teal-100 selection:text-teal-900">
    <div class="app" id="appShell">
        @include('dashboard.partials.sidebar')
        <main>
        @include('dashboard.pages.dashboard')
        @include('dashboard.pages.advertiser')
        @include('dashboard.pages.cs')
        @include('dashboard.pages.shopee')
        @include('dashboard.pages.tiktok')
        @include('dashboard.pages.weekly-budgeting')
        @include('dashboard.pages.product')
        @include('dashboard.pages.return')
        @include('dashboard.pages.customer-management')
        @include('dashboard.pages.finance')
        @include('dashboard.pages.admin-marketplace')
        @include('dashboard.pages.coming')
        </main>
    </div>

    @include('dashboard.partials.overlays')
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2.2.0/dist/chartjs-plugin-datalabels.min.js"></script>
    <script src="{{ asset('js/dashboard.js') }}"></script>
</body>
</html>
