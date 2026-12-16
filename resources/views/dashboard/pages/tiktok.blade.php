@verbatim
<section id="tiktok-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Performa Tiktokshop</h1>
            <p class="subtitle">Ringkasan performa marketplace Tiktokshop</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="tiktok" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <div class="status-pill" id="tiktokStatus">Menunggu data Tiktokshop...</div>
          </div>
        </div>

        <section class="filters" aria-label="Filter Tiktokshop">
          <div class="date-row">
            <label>Tanggal awal
              <input id="tiktokStartDate" type="date">
            </label>
            <label>Tanggal akhir
              <input id="tiktokEndDate" type="date">
            </label>
            <label>Advertiser
              <select id="tiktokAdvSelect"><option value="">Semua Advertiser</option></select>
            </label>
            <label>Toko
              <select id="tiktokStoreSelect">
                <option value="all">Semua Toko</option>
              </select>
            </label>
            <button class="apply-btn" id="applyTiktokFilter">Terapkan</button>
            <button class="panel-action" id="openTiktokBudgetInput" type="button">Input Budget Tiktokshop</button>
          </div>
          <div class="quick-row" id="tiktokQuickFilters">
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
              <span style="font-size: 13px; color: var(--muted); font-weight: 500;">Target Bulanan Tiktokshop (<span data-channel-share="tiktok">—</span>)</span>
              <strong id="tiktokTargetDisplay" style="font-size: 18px; color: var(--ink); margin-left: 8px;">Rp0</strong>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; flex: 2;">
              <span style="font-size: 13px; color: var(--muted);">Pencapaian:</span>
              <strong id="tiktokActualDisplay" style="font-size: 14px;">Rp0</strong>
              <div style="flex-grow: 1; background: var(--soft); height: 10px; border-radius: 5px; overflow: hidden; position: relative;">
                <div id="tiktokProgressFill" style="background: var(--teal); width: 0%; height: 100%; transition: width 0.3s;"></div>
              </div>
              <span id="tiktokProgressPercent" style="font-size: 13px; font-weight: bold; color: var(--teal); min-width: 45px;">0%</span>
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
              <tbody id="tiktokProposalTableBody">
                <tr><td colspan="5">Belum ada proposal yang disimpan.</td></tr>
              </tbody>
            </table>
          </div>
        </section>
    

    


        <section class="card panel tiktok-main-card">
          <div id="tiktokMarginAlert" class="margin-alert">
            <span id="tiktokMarginAlertIcon" class="icon">—</span>
            <div class="text">
              <strong id="tiktokMarginAlertTitle">Menunggu data margin</strong>
              <small id="tiktokMarginAlertSubtext">Margin dihitung setelah data periode terpilih tersedia.</small>
            </div>
          </div>
          <div class="advertiser-main-grid advertiser-main-grid-10">
            <div class="advertiser-metric"><span>Gross Omset</span><strong id="tiktokGross">Rp0</strong></div>
            <div class="advertiser-metric"><span>Budget Iklan + Admin</span><strong id="tiktokBudgetAdmin">Rp0</strong></div>
            <div class="advertiser-metric highlight"><span>CAC</span><strong id="tiktokCac">0%</strong></div>
            <div class="advertiser-metric highlight"><span>HPP acuan</span><strong id="tiktokHpp">0%</strong></div>
            <div class="advertiser-metric highlight"><span>CAC + HPP</span><strong id="tiktokCacHppTotal">0%</strong></div>
            <div class="advertiser-metric"><span>ROAS</span><strong id="tiktokRoas">0.00x</strong></div>
            <div class="advertiser-metric"><span>Proyeksi</span><strong id="tiktokProjection">Rp0</strong></div>
            <div class="advertiser-metric"><span>Return</span><strong id="tiktokReturn">Rp0 (0%)</strong></div>
            <div class="advertiser-metric"><span>Beban Return</span><strong id="tiktokReturnCost">Rp0</strong></div>
            <div class="advertiser-metric"><span>Nett Omset</span><strong id="tiktokNett">Rp0</strong></div>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <div>
              <h2 class="tiktok-panel-title">Estimasi PAM</h2>
              <span class="panel-note" style="text-align:left; display:block; margin-top:2px;">CAC diisi manual per tanggal, tersimpan ke Google Sheet (sinkron ke semua device/user) &mdash; 7 baris terakhir yang terlihat, scroll untuk tanggal sebelumnya</span>
            </div>
            <div class="panel-header-actions">
              <button class="panel-action" id="editTiktokPamCac" type="button">&#9999;&#65039; Edit CAC</button>
              <button class="panel-action pam-save-btn hidden" id="saveTiktokPamCac" type="button">&#128190; Simpan CAC</button>
              <button class="panel-action pam-cancel-btn hidden" id="cancelTiktokPamCac" type="button">&#10005; Batal</button>
              <button class="panel-action" id="openTiktokPamSettings" type="button">&#9881; Atur HPP / Admin / Affiliate</button>
            </div>
          </div>
          <div class="daily-table-wrap pam-table-wrap">
            <table class="daily-table tiktok-daily-table pam-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>HPP</th>
                  <th>CAC</th>
                  <th>Admin</th>
                  <th>Affiliate</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody id="tiktokPamBody"></tbody>
            </table>
          </div>
          <div class="panel-note" id="tiktokPamStatus" style="margin-top:8px; text-align:left;"></div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="tiktok-panel-title">Status Pesanan</h2>
            <span class="panel-note">berdasarkan order Tiktokshop</span>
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
              <tbody id="tiktokStatusBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="tiktok-panel-title">Report Daily</h2>
            <span class="panel-note">Baris total dan tanggal tetap terlihat saat scroll</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table tiktok-daily-table">
              <thead>
                <tr>
                  <th class="market-head-main">Tanggal</th>
                  <th class="market-head-main">Budget Iklan</th>
                  <th class="market-head-main">Omset Eridigma</th>
                  <th class="market-head-main">CAC Eridigma</th>
                  <th class="market-head-main">ROAS Eridigma</th>
                  <th class="market-head-blue">Omset Dashboard</th>
                  <th class="market-head-blue">CAC Dashboard</th>
                  <th class="market-head-blue">ROAS Dashboard</th>
                  <th class="market-head-blue">Impresi</th>
                  <th class="market-head-blue">Lead Dashboard</th>
                  <th class="market-head-blue">Cost Per Lead</th>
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
              <tbody id="tiktokDailyReportBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2 class="tiktok-panel-title">Hasil Input Budget Tiktokshop</h2>
            <span class="panel-note">Input budget tersimpan untuk periode terpilih</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table tiktok-daily-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Nama Advertiser</th>
                  <th>Toko Tiktokshop</th>
                  <th>Budget Iklan</th>
                  <th>Omset Dashboard</th>
                  <th>Impresi</th>
                  <th>Lead Dashboard</th>
                  <th>Sumber</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody id="tiktokBudgetInputBody"></tbody>
            </table>
          </div>
        </section>
      </section>
@endverbatim

