@verbatim
<section id="advertiser-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Performa Advertiser Soscom</h1>
            <p class="subtitle">Ringkasan performa advertiser dari kanal Soscom</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="advertiser" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <div class="status-pill" id="advertiserStatus">Menunggu data advertiser...</div>
          </div>
        </div>

        <section class="filters" aria-label="Filter advertiser soscom">
          <div class="date-row">
            <label>Tanggal awal
              <input id="advStartDate" type="date">
            </label>
            <label>Tanggal akhir
              <input id="advEndDate" type="date">
            </label>
            <label>Advertiser
              <select id="advertiserSelect">
                <option value="all">Semua Advertiser</option>
              </select>
            </label>
            <label>Produk
              <select id="advProductSelect">
                <option value="all">Semua Produk</option>
              </select>
            </label>
            <button class="apply-btn" id="applyAdvertiserFilter">Terapkan</button>
            <button class="panel-action" id="openBudgetingInput" type="button">Input Budgeting</button>
          </div>
          <div class="quick-row" id="advertiserQuickFilters">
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
              <span style="font-size: 13px; color: var(--muted); font-weight: 500;">Target Bulanan Soscom (<span data-channel-share="adv">—</span>)</span>
              <strong id="advertiserTargetDisplay" style="font-size: 18px; color: var(--ink); margin-left: 8px;">Rp0</strong>
            </div>
            <div style="display: flex; flex-direction: column; gap: 10px; flex: 2;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 13px; color: var(--muted); min-width: 150px;">Pencapaian Only Meta:</span>
                <strong id="advertiserActualDisplay" style="font-size: 14px; min-width: 110px;">Rp0</strong>
                <div style="flex-grow: 1; background: var(--soft); height: 10px; border-radius: 5px; overflow: hidden; position: relative;">
                  <div id="advertiserProgressFill" style="background: var(--teal); width: 0%; height: 100%; transition: width 0.3s;"></div>
                </div>
                <span id="advertiserProgressPercent" style="font-size: 13px; font-weight: bold; color: var(--teal); min-width: 45px;">0%</span>
              </div>
              <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 13px; color: var(--muted); min-width: 150px;">Pencapaian After CRM:</span>
                <strong id="advertiserActualAfterDisplay" style="font-size: 14px; min-width: 110px;">Rp0</strong>
                <div style="flex-grow: 1; background: var(--soft); height: 10px; border-radius: 5px; overflow: hidden; position: relative;">
                  <div id="advertiserProgressAfterFill" style="background: var(--blue); width: 0%; height: 100%; transition: width 0.3s;"></div>
                </div>
                <span id="advertiserProgressAfterPercent" style="font-size: 13px; font-weight: bold; color: var(--blue); min-width: 45px;">0%</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Rencana Budgeting Proposal Panel -->
        <section class="card panel" style="margin-bottom: 16px;">
          <div class="panel-header">
            <h2>Rencana Budgeting (Rekomendasi Terpilih)</h2>
            <span class="panel-note">Berdasarkan data budgeting yang disimpan terakhir</span>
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
              <tbody id="advertiserProposalTableBody">
                <tr><td colspan="5">Belum ada proposal yang disimpan.</td></tr>
              </tbody>
            </table>
          </div>
        </section>
    

    


        <section class="card panel advertiser-main-card">
          <div class="advertiser-group-title">Only Meta <small>Type transaksi NEW CUSTOMER</small></div>
          <div class="advertiser-main-grid">
            <div class="advertiser-metric"><span>Gross Omset Only Meta</span><strong id="advGross">Rp0</strong></div>
            <div class="advertiser-metric"><span>Budget Iklan</span><strong id="advBudget">Rp0</strong></div>
            <div class="advertiser-metric"><span>CAC Only Meta</span><strong id="advCac">0%</strong></div>
            <div class="advertiser-metric"><span>Proyeksi Only Meta</span><strong id="advProjection">Rp0</strong><small id="advProjectionTargetDiff">Selisih target 0%</small></div>
            <div class="advertiser-metric"><span>Return Only Meta</span><strong id="advReturn">Rp0 (0%)</strong></div>
            <div class="advertiser-metric"><span>Beban Return (Shipping Fee)</span><strong id="advReturnCost">Rp0</strong></div>
            <div class="advertiser-metric"><span>Net Omset Only Meta</span><strong id="advNett">Rp0</strong></div>
          </div>
          <div class="advertiser-group-title advertiser-group-title-after">After CRM <small>NEW CUSTOMER + REPEAT CUSTOMER</small></div>
          <div class="advertiser-main-grid">
            <div class="advertiser-metric"><span>Gross Omset CRM</span><strong id="advGrossCrm">Rp0</strong></div>
            <div class="advertiser-metric"><span>Gross Omset After CRM</span><strong id="advGrossAfter">Rp0</strong></div>
            <div class="advertiser-metric"><span>CAC After CRM</span><strong id="advCacAfter">0%</strong></div>
            <div class="advertiser-metric"><span>Proyeksi After CRM</span><strong id="advProjectionAfter">Rp0</strong><small id="advProjectionAfterTargetDiff">Selisih target 0%</small></div>
            <div class="advertiser-metric"><span>Return After CRM</span><strong id="advReturnAfter">Rp0 (0%)</strong></div>
            <div class="advertiser-metric"><span>Beban Return After CRM (Shipping Fee)</span><strong id="advReturnCostAfter">Rp0</strong></div>
            <div class="advertiser-metric"><span>Net Omset After CRM</span><strong id="advNettAfter">Rp0</strong></div>
          </div>
        </section>

        <section class="card panel advertiser-chart-card">
          <div class="panel-header">
            <h2>Omset Harian vs Target Omset</h2>
            <span class="panel-note" id="advChartPeriod">Target sementara Rp0</span>
          </div>
          <div class="chart-wrap">
            <canvas id="advertiserChart"></canvas>
          </div>
        </section>

        

<section class="card panel">
          <div class="panel-header">
            <h2>Daily Report</h2>
            <span class="panel-note">Baris total dan tanggal tetap terlihat saat scroll</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table advertiser-daily-table weekly-review-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Omset Only Meta</th>
                  <th>Budget</th>
                  <th>CAC Only Meta</th>
                  <th>Omset CRM</th>
                  <th>Omset After CRM</th>
                  <th>CAC After CRM</th>
                  <th>Impresi</th>
                  <th>Lead Dashboard</th>
                  <th>Lead CS</th>
                  <th>Closing</th>
                  <th>Quantity</th>
                  <th>Closing Rate</th>
                  <th>Upsell</th>
                  <th>Cost Lead Dashboard</th>
                  <th>Cost Lead CS</th>
                  <th>PAM Only Meta (%)</th>
                  <th>PAM After CRM (%)</th>
                  <th>Growth</th>
                </tr>
              </thead>
              <tbody id="dailyReportBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2>Data Transaksi</h2>
            <span class="panel-note">berdasarkan filter advertiser dan produk &mdash; NEW CUSTOMER + REPEAT CUSTOMER (After CRM)</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table transaction-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Nomor Customer</th>
                  <th>Nama Customer</th>
                  <th>Type Transaksi</th>
                  <th>Nama Produk</th>
                  <th>Quantity</th>
                  <th>Omset</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody id="advTransactionBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2>Hasil Inputan</h2>
            <span class="panel-note">budget iklan, impresi, dan lead dashboard</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table transaction-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Platform</th>
                  <th>Nama Advertiser</th>
                  <th>Produk</th>
                  <th>Budget Iklan</th>
                  <th>Impresi</th>
                  <th>Lead Dashboard</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody id="budgetingInputBody"></tbody>
            </table>
          </div>
        </section>
      </section>
@endverbatim

