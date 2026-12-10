@verbatim
<section id="return-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Return</h1>
            <p class="subtitle">Return berdasarkan platform, produk, ekspedisi, dan provinsi (berdasarkan tanggal pemesanan)</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="return" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <span class="status-pill" id="returnStatus">—</span>
          </div>
        </div>

        <section class="filters" aria-label="Filter Return">
          <div class="date-row">
            <label>Bulan
              <select id="returnMonth"></select>
            </label>
            <button class="apply-btn" id="returnApplyBtn" type="button">Terapkan</button>
          </div>
        </section>

        <div id="returnCards"></div>

        <h2 class="rt-title">Return Based on Produk</h2>
        <div id="returnProductGrid" class="rt-grid4"></div>

        <h2 class="rt-title">Return Based on Ekspedisi</h2>
        <div id="returnExpeditionGrid" class="rt-grid4"></div>

        <h2 class="rt-title">Return Based on Provinsi</h2>
        <div id="returnProvinceGrid" class="rt-grid4"></div>

        <section class="card panel" style="margin-top:18px">
          <div class="panel-header">
            <h2>Data Customer Return</h2>
            <span class="panel-note" id="returnTableNote">—</span>
          </div>
          <div class="rt-search">
            <input type="search" id="returnSearch" placeholder="Cari nomor order, nomor resi, atau advertiser">
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table rt-detail-table">
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nomor Order</th>
                  <th>Nomor Resi</th>
                  <th>Tanggal Pemesanan</th>
                  <th>Tanggal Return</th>
                  <th>Selisih</th>
                  <th>Platform</th>
                  <th>Advertiser</th>
                </tr>
              </thead>
              <tbody id="returnTableBody">
                <tr><td colspan="8">Memuat data…</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </section>
@endverbatim

