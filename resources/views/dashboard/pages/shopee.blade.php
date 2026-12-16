@verbatim
<section id="shopee-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Performa Shopee</h1>
            <p class="subtitle">Ringkasan performa marketplace Shopee</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="shopee" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <div class="status-pill" id="shopeeStatus">Menunggu data Shopee...</div>
          </div>
        </div>

        <section class="filters" aria-label="Filter Shopee">
          <div class="date-row">
            <label>Tanggal awal
              <input id="shopeeStartDate" type="date">
            </label>
            <label>Tanggal akhir
              <input id="shopeeEndDate" type="date">
            </label>
            <label>Advertiser
              <select id="shopeeAdvSelect"><option value="">Semua Advertiser</option></select>
            </label>
            <label>Toko
              <select id="shopeeStoreSelect">
                <option value="all">Semua Toko</option>
              </select>
            </label>
            <button class="apply-btn" id="applyShopeeFilter">Terapkan</button>
            <button class="panel-action" id="openShopeeBudgetInput" type="button">Input Budget Shopee</button>
          </div>
          <div class="quick-row" id="shopeeQuickFilters">
            <button data-range="thisMonth" class="active">Bulan ini</button>
            <button data-range="lastMonth">Bulan lalu</button>
            <button data-range="last3">3 bulan lalu</button>
            <button data-range="last6">6 bulan lalu</button>
            <button data-range="thisYear">Tahun ini</button>
            <button data-range="lastYear">Tahun lalu</button>
          </div>
        </section>

        <!-- Target & Budgeting Summary Banner -->
        <section class="card panel" style="margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div style="flex: 1;">
              <span style="font-size: 13px; color: var(--muted); font-weight: 500;">Target Bulanan Shopee (<span data-channel-share="shopee">—</span>)</span>
              <strong id="shopeeTargetDisplay" style="font-size: 18px; color: var(--ink); margin-left: 8px;">Rp0</strong>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; flex: 2;">
              <span style="font-size: 13px; color: var(--muted);">Pencapaian:</span>
              <strong id="shopeeActualDisplay" style="font-size: 14px;">Rp0</strong>
              <div style="flex-grow: 1; background: var(--soft); height: 10px; border-radius: 5px; overflow: hidden; position: relative;">
                <div id="shopeeProgressFill" style="background: var(--teal); width: 0%; height: 100%; transition: width 0.3s;"></div>
              </div>
              <span id="shopeeProgressPercent" style="font-size: 13px; font-weight: bold; color: var(--teal); min-width: 45px;">0%</span>
            </div>
          </div>
        </section>

        <!-- Rencana Budgeting Proposal Panel -->
        <section class="card panel" style="margin-bottom: 16px;">
          <div class="panel-header">
            <h2>Rencana Budgeting (Rekomendasi Terpilih)</h2>
            <span class="panel-note">Rencana mingguan tersimpan yang beririsan dengan periode filter</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table">
              <thead>
                <tr>
                  <th>Nama ADV</th>
                  <th>Produk</th>
                  <th>Budget</th>
                  <th>Target Revenue</th>
                  <th>Target CAC</th>
                </tr>
              </thead>
              <tbody id="shopeeProposalTableBody">
                <tr><td colspan="5">Belum ada proposal yang disimpan.</td></tr>
              </tbody>
            </table>
          </div>
        </section>
    

    


        <section class="card panel shopee-main-card">
          <div id="shopeeMarginAlert" class="margin-alert">
            <span id="shopeeMarginAlertIcon" class="icon">—</span>
            <div class="text">
              <strong id="shopeeMarginAlertTitle">Menunggu data margin</strong>
              <small id="shopeeMarginAlertSubtext">Margin dihitung setelah data periode terpilih tersedia.</small>
            </div>
          </div>
          <div class="advertiser-main-grid advertiser-main-grid-10">
            <div class="advertiser-metric"><span>Gross Omset</span><strong id="shopeeGross">Rp0</strong></div>
            <div class="advertiser-metric"><span>Budget Iklan + Admin</span><strong id="shopeeBudgetAdmin">Rp0</strong></div>
            <div class="advertiser-metric highlight"><span>CAC</span><strong id="shopeeCac">0%</strong></div>
            <div class="advertiser-metric highlight"><span>HPP acuan</span><strong id="shopeeHpp">0%</strong></div>
            <div class="advertiser-metric highlight"><span>CAC + HPP</span><strong id="shopeeCacHppTotal">0%</strong></div>
            <div class="advertiser-metric"><span>ROAS</span><strong id="shopeeRoas">0.00x</strong></div>
            <div class="advertiser-metric"><span>Proyeksi</span><strong id="shopeeProjection">Rp0</strong></div>
            <div class="advertiser-metric"><span>Return</span><strong id="shopeeReturn">Rp0 (0%)</strong></div>
            <div class="advertiser-metric"><span>Beban Return</span><strong id="shopeeReturnCost">Rp0</strong></div>
            <div class="advertiser-metric"><span>Nett Omset</span><strong id="shopeeNett">Rp0</strong></div>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="shopee-panel-title">Status Pesanan</h2>
            <span class="panel-note">berdasarkan order Shopee</span>
          </div>
          <div class="table-scroll">
            <table class="status-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Jumlah</th>
                  <th>Omset</th>
                  <th>Persentase</th>
                </tr>
              </thead>
              <tbody id="shopeeStatusBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="shopee-panel-title">Report Daily</h2>
            <span class="panel-note">Baris total dan tanggal tetap terlihat saat scroll</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table shopee-daily-table">
              <thead>
                <tr>
                  <th class="market-head-main">Tanggal</th>
                  <th class="market-head-main">Budget Iklan</th>
                  <th class="market-head-main">Omset Eridigma</th>
                  <th class="market-head-main">CAC Eridigma</th>
                  <th class="market-head-main">ROAS Eridigma</th>
                  <th class="market-head-blue">Omset Data Order</th>
                  <th class="market-head-blue">CAC Data Order</th>
                  <th class="market-head-blue">ROAS Data Order</th>
                  <th class="market-head-red">Estimasi Admin Quickcount</th>
                  <th class="market-head-red">CAC Eridigma Quickcount</th>
                  <th class="market-head-red">ROAS Eridigma Quickcount</th>
                  <th class="market-head-green">Admin</th>
                  <th class="market-head-green">Total Budget + Admin</th>
                  <th class="market-head-green">CAC After Admin</th>
                  <th class="market-head-green">ROAS After Admin</th>
                  <th>Growth</th>
                </tr>
              </thead>
              <tbody id="shopeeDailyReportBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="shopee-panel-title">Hasil Input Budget Shopee</h2>
            <span class="panel-note">Input budget tersimpan untuk periode terpilih</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table shopee-daily-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Nama Advertiser</th>
                  <th>Toko Shopee</th>
                  <th>Iklan Toko</th>
                  <th>Omset Toko</th>
                  <th>Budget Produk</th>
                  <th>Impresi Produk</th>
                  <th>Klik Produk</th>
                  <th>Total Budget</th>
                  <th>Sumber</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody id="shopeeBudgetInputBody"></tbody>
            </table>
          </div>
        </section>
      </section>
@endverbatim

