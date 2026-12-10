@verbatim
<section id="admin-marketplace-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Admin Marketplace</h1>
            <p class="subtitle">Input dan kontrol biaya admin marketplace</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="admin-marketplace" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <div class="status-pill" id="adminMarketplaceStatus">Menunggu data Marketplace...</div>
          </div>
        </div>

        <section class="filters" aria-label="Filter Admin Marketplace">
          <div class="date-row">
            <label>Tanggal awal
              <input id="adminMarketplaceStartDate" type="date">
            </label>
            <label>Tanggal akhir
              <input id="adminMarketplaceEndDate" type="date">
            </label>
            <label>Platform
              <select id="adminMarketplacePlatformFilter">
                <option value="all">Semua Platform</option>
              </select>
            </label>
            <label>Toko
              <select id="adminMarketplaceStoreFilter">
                <option value="all">Semua Toko</option>
              </select>
            </label>
            <button class="apply-btn" id="applyAdminMarketplaceFilter">Terapkan</button>
            <button class="panel-action" id="openAdminMarketplaceInput" type="button">Input Admin Marketplace</button>
          </div>
          <div class="quick-row" id="adminMarketplaceQuickFilters">
            <button data-range="thisMonth" class="active">Bulan ini</button>
            <button data-range="lastMonth">Bulan lalu</button>
            <button data-range="last3">3 bulan lalu</button>
            <button data-range="last6">6 bulan lalu</button>
            <button data-range="thisYear">Tahun ini</button>
            <button data-range="lastYear">Tahun lalu</button>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2>Ringkasan Admin Marketplace</h2>
            <span class="panel-note">dummy sementara, hasil input menyusul</span>
          </div>
          <div class="tracking-grid">
            <div class="tracking-stat"><span>Total Platform</span><strong id="adminMarketplacePlatformCount">0</strong></div>
            <div class="tracking-stat"><span>Total Toko</span><strong id="adminMarketplaceStoreCount">0</strong></div>
            <div class="tracking-stat"><span>Baris Marketplace</span><strong id="adminMarketplaceRowCount">0</strong></div>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <div>
              <h2>Admin Shopee</h2>
              <span class="panel-note">berdasarkan Summary Admin MP - Admin Shopee</span>
            </div>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table shopee-daily-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Toko</th>
                  <th>Subtotal Pesanan</th>
                  <th>Voucher & Potongan Harga</th>
                  <th>Subtotal Ongkir</th>
                  <th>Biaya Gratis Ongkir XTRA</th>
                  <th>Biaya Lainnya</th>
                  <th>Biaya Platform</th>
                  <th>Biaya Layanan</th>
                  <th>Biaya Promosi</th>
                  <th>Subtotal Biaya Layanan Tambahan</th>
                  <th>Pajak</th>
                  <th>Total Penghasilan</th>
                  <th>Admin (PDF)</th>
                  <th>Biaya AMS</th>
                  <th>Biaya Live Extra</th>
                  <th>Affiliate Free Sample Shipping Fee</th>
                  <th>Penyesuaian Pengembalian Barang/Dana</th>
                  <th>Penyesuaian Biaya Premi</th>
                  <th>Admin (Excel)</th>
                  <th>Total Admin</th>
                </tr>
              </thead>
              <tbody id="adminShopeeBody"></tbody>
            </table>
          </div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <div>
              <h2>Admin Tiktokshop</h2>
              <span class="panel-note">berdasarkan Summary Admin MP - Admin Tiktokshop</span>
            </div>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table tiktok-daily-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Toko</th>
                  <th>Revenue</th>
                  <th>Platform Fee</th>
                  <th>Shipping Cost</th>
                  <th>Affiliate Commision</th>
                  <th>Komisi Iklan Toko Afiliasi</th>
                  <th>Dynamic Commision</th>
                  <th>Biaya Akses Keuntungan Eksklusif</th>
                  <th>Bonus Cashback Service Fee</th>
                  <th>Order Processing Fee</th>
                  <th>Total Biaya Admin</th>
                  <th>Total Pendapatan</th>
                </tr>
              </thead>
              <tbody id="adminTiktokBody"></tbody>
            </table>
          </div>
        </section>
      </section>
@endverbatim

