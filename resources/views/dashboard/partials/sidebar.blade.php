<aside class="sidebar">
    <div class="sidebar-top">
        <div class="brand">
            <img src="{{ asset('images/logo-niagakara.jpg') }}" alt="Logo Niagakara">
            <div>
                <strong>NIAGAKARA MITRA JUARA</strong>
                <span>Report Sales Niagakara</span>
            </div>
        </div>
        <button class="sidebar-toggle" id="sidebarToggle" type="button" aria-label="Lipat atau buka menu">☰</button>
    </div>

    <nav class="nav" aria-label="Menu utama">
        <button class="active" data-page="dashboard" type="button" title="Dashboard">
            <span class="dot"></span>
            <span class="nav-full">Dashboard</span>
            <span class="nav-short">Dash</span>
        </button>
        <button data-page="advertiser" type="button" title="Report Advertiser Soscom">
            <span class="dot"></span>
            <span class="nav-full">Report Advertiser Soscom</span>
            <span class="nav-short">ADV</span>
        </button>
        <button data-page="cs" type="button" title="CS &amp; CRM">
            <span class="dot"></span>
            <span class="nav-full">CS &amp; CRM</span>
            <span class="nav-short">CS/CRM</span>
        </button>
        <button data-page="shopee" type="button" title="Shopee">
            <span class="dot"></span>
            <span class="nav-full">Shopee</span>
            <span class="nav-short">Shop</span>
        </button>
        <button data-page="tiktok" type="button" title="Tiktokshop">
            <span class="dot"></span>
            <span class="nav-full">Tiktokshop</span>
            <span class="nav-short">TKshop</span>
        </button>
        <button data-page="weekly-budgeting" type="button" title="Review weekly &amp; Budgeting">
            <span class="dot"></span>
            <span class="nav-full">Review weekly &amp; Budgeting</span>
            <span class="nav-short">W&amp;B</span>
        </button>
        <button data-page="product" type="button" title="Product">
            <span class="dot"></span>
            <span class="nav-full">Product</span>
            <span class="nav-short">Pro</span>
        </button>
        <button data-page="return" type="button" title="Return">
            <span class="dot"></span>
            <span class="nav-full">Return</span>
            <span class="nav-short">Ret</span>
        </button>
        <button data-page="customer-management" type="button" title="Customer Management">
            <span class="dot"></span>
            <span class="nav-full">Customer Management</span>
            <span class="nav-short">Cust</span>
        </button>
        <button data-page="finance" type="button" title="Finance">
            <span class="dot"></span>
            <span class="nav-full">Finance</span>
            <span class="nav-short">Fin</span>
        </button>
        <button class="nav-sub" data-page="admin-marketplace" type="button" title="Admin Marketplace">
            <span class="dot"></span>
            <span class="nav-full">Admin Marketplace</span>
            <span class="nav-short">Admin</span>
        </button>
    </nav>

    <form method="POST" action="{{ route('logout') }}" class="mt-auto">
        @csrf
        <button type="submit" class="ui-button ui-button--secondary w-full">Keluar</button>
    </form>
</aside>

