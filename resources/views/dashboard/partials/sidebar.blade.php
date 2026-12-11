<aside class="sidebar">
    <div class="sidebar-top">
        <div class="brand">
            <img src="https://cdn.phototourl.com/member/2026-08-18-34756943-176f-45a8-8a61-3de896b78097.jpg" alt="Logo Niagakara">
            <div>
                <strong>NIAGAKARA MITRA JUARA</strong>
                <span>Sales Dashboard</span>
            </div>
        </div>
    </div>

    <nav class="nav" aria-label="Menu utama">
        <button class="active" data-page="dashboard" type="button">
            <span class="dot"></span>
            <span class="nav-full">Dashboard</span>
            <span class="nav-short">Dash</span>
        </button>
    </nav>

    <form method="POST" action="{{ route('logout') }}" class="mt-auto">
        @csrf
        <button type="submit" class="ui-button ui-button--secondary w-full">Keluar</button>
    </form>
</aside>

