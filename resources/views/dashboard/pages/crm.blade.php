@verbatim
<section id="crm-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Performa Customer Relationship Management</h1>
            <p class="subtitle">Ringkasan performa CRM dan retensi pelanggan</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="crm" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <div class="status-pill" id="crmStatus">Menunggu data CRM...</div>
          </div>
        </div>

        <section class="filters" aria-label="Filter CRM">
          <div class="date-row">
            <label>Tanggal awal
              <input id="crmStartDate" type="date">
            </label>
            <label>Tanggal akhir
              <input id="crmEndDate" type="date">
            </label>
            <label>Nama CRM
              <select id="crmSelect">
                <option value="all">Semua CRM</option>
              </select>
            </label>
            <button class="apply-btn" id="applyCrmFilter">Terapkan</button>
          </div>
          <div class="quick-row" id="crmQuickFilters">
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
              <tbody id="crmProposalTableBody">
                <tr><td colspan="5">Belum ada proposal yang disimpan.</td></tr>
              </tbody>
            </table>
          </div>
        </section>
    

    


        <section class="card panel crm-main-card">
          <div class="advertiser-main-grid">
            <div class="advertiser-metric"><span>Gross Omset</span><strong id="crmGross">Rp0</strong></div>
            <div class="advertiser-metric"><span>Omset New Customer</span><strong id="crmNewGross">Rp0</strong></div>
            <div class="advertiser-metric"><span>Retention Rate</span><strong id="crmRetention">0%</strong></div>
            <div class="advertiser-metric"><span>Proyeksi Gross Omset</span><strong id="crmProjection">Rp0</strong></div>
            <div class="advertiser-metric"><span>Return</span><strong id="crmReturn">Rp0 (0%)</strong></div>
            <div class="advertiser-metric"><span>Beban Return</span><strong id="crmReturnCost">Rp0</strong></div>
            <div class="advertiser-metric"><span>Nett Omset</span><strong id="crmNett">Rp0</strong></div>
          </div>
        </section>

        <section class="card panel crm-chart-card">
          <div class="panel-header">
            <h2>Omset Harian vs Target Omset</h2>
            <span class="panel-note" id="crmChartPeriod">Target sementara Rp0</span>
          </div>
          <div class="chart-wrap">
            <canvas id="crmRevenueChart"></canvas>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="crm-panel-title">Omset Produk Utama vs Crosselling</h2>
            <span class="panel-note">berdasarkan tanggal harian</span>
          </div>
          <div class="chart-wrap chart-scroll-wrap">
            <canvas id="crmStackChart"></canvas>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="crm-panel-title">Status Pesanan</h2>
            <span class="panel-note">berdasarkan order CRM</span>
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
              <tbody id="crmStatusBody"></tbody>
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
            <h2 class="crm-panel-title">Tracking Paket</h2>
            <span class="panel-note">follow up status pengiriman</span>
          </div>
          <div class="tracking-grid">
            <div class="tracking-stat"><span>On Delivery</span><strong id="crmTrackDelivery">0 (0%)</strong></div>
            <div class="tracking-stat"><span>Packing</span><strong id="crmTrackPacking">0 (0%)</strong></div>
            <div class="tracking-stat"><span>Waiting For Payment</span><strong id="crmTrackWaiting">0 (0%)</strong></div>
          </div>
          <div class="tracking-controls">
            <label>Rentang Hari
              <select id="crmTrackDayFilter">
                <option value="all">Semua Rentang</option>
              </select>
            </label>
            <label>Status
              <select id="crmTrackStatusFilter">
                <option value="all">Semua Status</option>
              </select>
            </label>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table tracking-table crm-tracking-table">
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
              <tbody id="crmTrackingBody"></tbody>
            </table>
          </div>
        </section>

      </section>
@endverbatim

