@verbatim
<section id="product-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Product</h1>
            <p class="subtitle">Omset per minggu dan kontribusi per channel</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="product" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <span class="status-pill" id="productStatus">—</span>
          </div>
        </div>

        <section class="filters" aria-label="Filter Product">
          <div class="date-row">
            <label>Bulan ini — awal
              <input type="date" id="productStartDate">
            </label>
            <label>Bulan ini — akhir
              <input type="date" id="productEndDate">
            </label>
            <label>Produk
              <select id="productSelect">
                <option value="all">Semua Produk</option>
              </select>
            </label>
            <button class="apply-btn" id="productApplyBtn">Terapkan</button>
          </div>
        </section>

        <!-- KPI row -->
        <section class="kpi-grid" id="productKpiGrid" style="grid-template-columns:repeat(4,minmax(0,1fr))"></section>

        <!-- Grafik 1: Omset per Minggu -->
        <section class="card panel" style="margin-bottom:18px">
          <div class="panel-header">
            <h2>Omset per Minggu</h2>
            <span class="panel-note" id="productWeeklyNote">bulan ini vs bulan lalu</span>
          </div>
          <div style="position:relative;height:300px">
            <canvas id="productWeeklyChart"></canvas>
          </div>
        </section>

        <!-- Grafik 2: Pareto per Channel -->
        <section class="card panel" style="margin-bottom:18px">
          <div class="panel-header">
            <h2>Omset per Channel</h2>
            <span class="panel-note" id="productParetoNote">bulan ini</span>
          </div>
          <div style="position:relative;height:300px">
            <canvas id="productParetoChart"></canvas>
          </div>
        </section>

        <!-- Summary table -->
        <section class="card panel">
          <div class="panel-header">
            <h2>Ringkasan Produk</h2>
            <span class="panel-note" id="productTableNote">—</span>
          </div>
          <div class="daily-table-wrap" style="max-height:400px">
            <table class="daily-table" style="min-width:700px">
              <thead>
                <tr>
                  <th>Produk</th>
                  <th style="text-align:right">Transaksi</th>
                  <th style="text-align:right">Omset Bulan Ini</th>
                  <th style="text-align:right">Omset Bulan Lalu</th>
                  <th style="text-align:right">Growth</th>
                  <th style="text-align:right">Kontribusi</th>
                </tr>
              </thead>
              <tbody id="productTableBody"></tbody>
            </table>
          </div>
        </section>

        <!-- Produk Utama: monitor harian CAC + HPP per produk yang dibudget tim Advertiser -->
        <section class="card panel">
          <div class="panel-header">
            <h2>Produk Utama</h2>
            <span class="panel-note" id="produkUtamaNote">bulan berjalan</span>
          </div>
          <div class="filters" aria-label="Filter Produk Utama" style="margin-bottom:14px">
            <div class="date-row">
              <label>Bulan
                <input type="month" id="produkUtamaMonth">
              </label>
              <label>Produk Utama
                <select id="produkUtamaFilter">
                  <option value="all">Pilih Produk Utama</option>
                </select>
              </label>
              <button class="apply-btn" id="produkUtamaApplyBtn">Terapkan</button>
            </div>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table produk-utama-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Budget</th>
                  <th>Omset</th>
                  <th>CAC</th>
                  <th>HPP</th>
                  <th>CAC+HPP</th>
                  <th>Keterangan</th>
                </tr>
              </thead>
              <tbody id="produkUtamaBody">
                <tr><td colspan="7">Pilih produk utama dulu di filter di atas.</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </section>
@endverbatim

