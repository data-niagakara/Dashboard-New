@verbatim
<section id="cs-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Performa CS &amp; CRM</h1>
            <p class="subtitle">CS: pelanggan baru Soscom/Meta · CRM: platform CRM dan repeat order Soscom/Meta</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="cs" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <div class="status-pill" id="csStatus">Menunggu data CS...</div>
          </div>
        </div>

        <section class="filters" aria-label="Filter customer service">
          <div class="date-row">
            <label>Bulan
              <input id="csMonth" type="month">
            </label>
            <label>Tanggal awal
              <input id="csStartDate" type="date">
            </label>
            <label>Tanggal akhir
              <input id="csEndDate" type="date">
            </label>
            <label>Nama CS / CRM
              <select id="csSelect">
                <option value="all">Semua CS / CRM</option>
              </select>
            </label>
            <button class="apply-btn" id="applyCsFilter">Terapkan</button>
            <button class="panel-action" id="openCsReportInput" type="button">Input Laporan CS</button>
          </div>
          <div class="quick-row" id="csQuickFilters">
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
              <span style="font-size: 13px; color: var(--muted); font-weight: 500;">Target Bulanan Soscom (<span data-channel-share="cs">—</span>)</span>
              <strong id="csTargetDisplay" style="font-size: 18px; color: var(--ink); margin-left: 8px;">Rp0</strong>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; flex: 2;">
              <span style="font-size: 13px; color: var(--muted);">Pencapaian:</span>
              <strong id="csActualDisplay" style="font-size: 14px;">Rp0</strong>
              <div style="flex-grow: 1; background: var(--soft); height: 10px; border-radius: 5px; overflow: hidden; position: relative;">
                <div id="csProgressFill" style="background: var(--teal); width: 0%; height: 100%; transition: width 0.3s;"></div>
              </div>
              <span id="csProgressPercent" style="font-size: 13px; font-weight: bold; color: var(--teal); min-width: 45px;">0%</span>
            </div>
          </div>
        </section>

        <section class="card panel" style="margin-bottom: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div style="flex: 1;">
              <span style="font-size: 13px; color: var(--muted); font-weight: 500;">Target Bulanan CRM (<span data-channel-share="crm">—</span>)</span>
              <strong id="crmTargetDisplay" style="font-size: 18px; color: var(--ink); margin-left: 8px;">Rp0</strong>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; flex: 2;">
              <span style="font-size: 13px; color: var(--muted);">Pencapaian:</span>
              <strong id="crmActualDisplay" style="font-size: 14px;">Rp0</strong>
              <div style="flex-grow: 1; background: var(--soft); height: 10px; border-radius: 5px; overflow: hidden; position: relative;">
                <div id="crmProgressFill" style="background: var(--teal); width: 0%; height: 100%; transition: width 0.3s;"></div>
              </div>
              <span id="crmProgressPercent" style="font-size: 13px; font-weight: bold; color: var(--teal); min-width: 45px;">0%</span>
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
              <tbody id="csProposalTableBody">
                <tr><td colspan="5">Belum ada proposal yang disimpan.</td></tr>
              </tbody>
            </table>
          </div>
        </section>
    

    


        <section class="card panel cs-main-card">
          <h2>Customer Service</h2>
          <div class="advertiser-main-grid">
            <div class="advertiser-metric"><span>Gross Omset</span><strong id="csGross">Rp0</strong></div>
            <div class="advertiser-metric"><span>Lead CS</span><strong id="csLead">0</strong></div>
            <div class="advertiser-metric"><span>Closing</span><strong id="csClosing">0 (0%)</strong></div>
            <div class="advertiser-metric"><span>Proyeksi Omset</span><strong id="csProjection">Rp0</strong></div>
            <div class="advertiser-metric"><span>Return</span><strong id="csReturn">Rp0 (0%)</strong></div>
            <div class="advertiser-metric"><span>Beban Return</span><strong id="csReturnCost">Rp0</strong></div>
            <div class="advertiser-metric"><span>Nett Omset</span><strong id="csNett">Rp0</strong></div>
          </div>
        </section>

        <section class="card panel crm-main-card">
          <h2>CRM</h2>
          <div class="advertiser-main-grid">
            <div class="advertiser-metric"><span>Gross Omset</span><strong id="crmGross">Rp0</strong></div>
            <div class="advertiser-metric"><span>Omset New Customer</span><strong id="crmNewGross">Rp0</strong></div>
            <div class="advertiser-metric"><span title="Gross omset CRM dibagi omset new customer Soscom">Retention Rate</span><strong id="crmRetention">0%</strong></div>
            <div class="advertiser-metric"><span>Proyeksi Gross Omset</span><strong id="crmProjection">Rp0</strong></div>
            <div class="advertiser-metric"><span>Return</span><strong id="crmReturn">Rp0 (0%)</strong></div>
            <div class="advertiser-metric"><span>Beban Return</span><strong id="crmReturnCost">Rp0</strong></div>
            <div class="advertiser-metric"><span>Nett Omset</span><strong id="crmNett">Rp0</strong></div>
          </div>
        </section>
        <section class="card panel cs-chart-card">
          <div class="panel-header">
            <h2>Closing Rate Harian vs Target Closing Rate</h2>
            <button class="panel-action" id="openCrTarget">Set Target CR</button>
          </div>
          <div class="chart-wrap">
            <canvas id="csChart"></canvas>
          </div>
        </section>

        <section class="card panel crm-chart-card">
          <div class="panel-header">
            <h2>Omset Harian CRM vs Target Omset</h2>
            <span class="panel-note" id="crmChartPeriod">Target sementara Rp0</span>
          </div>
          <div class="chart-wrap">
            <canvas id="crmRevenueChart"></canvas>
          </div>
        </section>
        <section class="card panel">
          <div class="panel-header">
            <h2 class="crm-panel-title">Omset CRM per Produk Utama dan Cross-selling</h2>
            <span class="panel-note">berdasarkan tanggal harian</span>
          </div>
          <div class="chart-wrap chart-scroll-wrap">
            <canvas id="crmStackChart"></canvas>
          </div>
        </section>
        <section class="card panel">
          <div class="panel-header">
            <h2 class="cs-panel-title">Status Pesanan</h2>
            <span class="panel-note">berdasarkan omset CS dan CRM</span>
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
              <tbody id="csStatusBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="cs-panel-title">Daily Report CS</h2>
            <span class="panel-note">Baris total dan tanggal tetap terlihat saat scroll</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table cs-daily-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Lead CS</th>
                  <th>Closing</th>
                  <th>Quantity</th>
                  <th>Closing Rate</th>
                  <th>Upsell</th>
                  <th>Omset</th>
                  <th>Growth</th>
                </tr>
              </thead>
              <tbody id="csDailyReportBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="crm-panel-title">Daily Report CRM</h2>
            <span class="panel-note">Baris total dan tanggal tetap terlihat saat scroll</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table crm-daily-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Budget Iklan</th>
                  <th>Omset CRM</th>
                  <th>Omset New Customer</th>
                  <th>Retention</th>
                  <th>Total Omset</th>
                  <th>CAC after CRM</th>
                  <th>PAM (%)</th>
                  <th>Growth</th>
                </tr>
              </thead>
              <tbody id="crmDailyReportBody"></tbody>
            </table>
          </div>
        </section>
        <section class="card panel">
          <div class="panel-header">
            <h2 class="cs-panel-title">Data Input Laporan CS</h2>
            <span class="panel-note">laporan tersimpan sesuai filter</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table cs-daily-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Nama CS</th>
                  <th>Nama Adv</th>
                  <th>Platform</th>
                  <th>Nama Produk</th>
                  <th>Lead CS</th>
                  <th>Sumber</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody id="csReportInputBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="cs-panel-title">Tracking Paket</h2>
            <span class="panel-note">follow up status pengiriman</span>
          </div>
          <div class="tracking-grid">
            <div class="tracking-stat"><span>On Delivery</span><strong id="csTrackDelivery">0 (0%)</strong></div>
            <div class="tracking-stat"><span>Packing</span><strong id="csTrackPacking">0 (0%)</strong></div>
            <div class="tracking-stat"><span>Waiting For Payment</span><strong id="csTrackWaiting">0 (0%)</strong></div>
          </div>
          <div class="tracking-controls">
            <label>Rentang Hari
              <select id="csTrackDayFilter">
                <option value="all">Semua Rentang</option>
              </select>
            </label>
            <label>Status
              <select id="csTrackStatusFilter">
                <option value="all">Semua Status</option>
              </select>
            </label>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table tracking-table cs-tracking-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Order ID</th>
                  <th>Nomor Resi</th>
                  <th>Nama Customer</th>
                  <th>Nomor Customer</th>
                  <th>Total Ongkir</th>
                  <th>Ekspedisi</th>
                  <th>Status</th>
                  <th>Rentang Hari</th>
                  <th>Follow Up</th>
                  <th>Keterangan</th>
                </tr>
              </thead>
              <tbody id="csTrackingBody"></tbody>
            </table>
          </div>
        </section>

      </section>
@endverbatim

