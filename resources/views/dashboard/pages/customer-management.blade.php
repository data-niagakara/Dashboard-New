@verbatim
<section id="customer-management-page" class="hidden">
        <div class="topbar">
          <div>
            <h1>Customer Management</h1>
            <p class="subtitle">Customer Lifetime Value — riwayat lengkap transaksi per customer (sumber: data Eridigma)</p>
          </div>
          <div class="status-pill" id="clvStatus">Menunggu data CLV...</div>
        </div>

        <section class="filters" aria-label="Filter Customer Lifetime Value">
          <div class="date-row">
            <label>Cari Customer
              <input type="text" id="clvSearchInput" class="clv-search-input" placeholder="Nama atau nomor customer">
            </label>
            <label>Nama CRM
              <select id="clvCrmFilter">
                <option value="all">Semua CRM</option>
              </select>
            </label>
            <label>Nama ADV
              <select id="clvAdvFilter">
                <option value="all">Semua ADV</option>
              </select>
            </label>
            <label>Kategori
              <select id="clvKategoriFilter">
                <option value="all">Semua Kategori</option>
                <option value="Aktif">Aktif</option>
                <option value="Perlu Follow-up">Perlu Follow-up</option>
                <option value="At Risk">At Risk</option>
                <option value="Dormant">Dormant</option>
                <option value="Lost/Churn">Lost/Churn</option>
              </select>
            </label>
            <button class="apply-btn" id="clvApplyFilter">Terapkan</button>
            <button class="apply-btn" id="clvRefreshData" type="button">Muat Ulang Data</button>
          </div>
        </section>

        <section class="kpi-grid">
          <article class="card kpi"><div><span>Total Customer</span><strong id="clvTotalCustomer">0</strong></div><small id="clvTotalCustomerNote">sesuai filter aktif</small></article>
          <article class="card kpi"><div><span>Total Omset (Lifetime)</span><strong id="clvTotalOmset">Rp0</strong></div><small>akumulasi semua transaksi Eridigma</small></article>
          <article class="card kpi"><div><span>Rata-rata Omset / Customer</span><strong id="clvAvgOmset">Rp0</strong></div><small>Total omset ÷ jumlah customer</small></article>
          <article class="card kpi"><div><span>Perlu Perhatian</span><strong id="clvNeedAttention">0</strong></div><small>At Risk + Dormant + Lost/Churn</small></article>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2>Customer Lifetime Value</h2>
            <span class="panel-note" id="clvTableNote">urut berdasarkan omset tertinggi</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table clv-table">
              <colgroup>
                <col style="width:2.8%">
                <col style="width:8.5%">
                <col style="width:9.4%">
                <col style="width:7.5%">
                <col style="width:5.7%">
                <col style="width:5.7%">
                <col style="width:4.7%">
                <col style="width:3.8%">
                <col style="width:12.3%">
                <col style="width:6.6%">
                <col style="width:6.6%">
                <col style="width:7.5%">
                <col style="width:3.8%">
                <col style="width:7.5%">
                <col style="width:7.6%">
              </colgroup>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nomor Customer</th>
                  <th>Nama Customer</th>
                  <th>Omset</th>
                  <th>First Transaksi</th>
                  <th>Last Transaksi</th>
                  <th>Total Transaksi</th>
                  <th>QTY</th>
                  <th>Nama Produk</th>
                  <th>Nama CS (First Order)</th>
                  <th>Nama CRM (Last Order)</th>
                  <th>Nama ADV (First Transaksi)</th>
                  <th>Hari Rentang</th>
                  <th>Ongkir</th>
                  <th>Kategori</th>
                </tr>
              </thead>
              <tbody id="clvTableBody">
                <tr><td colspan="15">Data CLV belum dimuat.</td></tr>
              </tbody>
            </table>
          </div>
          <div class="clv-pagination" id="clvPagination"></div>
        </section>

        <section class="card panel">
          <div class="panel-header">
            <h2>Panduan Kategori &amp; Tujuan Blasting</h2>
            <span class="panel-note">kategori dihitung dari |Hari Rentang| sejak Last Transaksi</span>
          </div>
          <div class="daily-table-wrap">
            <table class="daily-table clv-legend-table">
              <thead>
                <tr>
                  <th>Kategori</th>
                  <th>Rentang Hari (abs value)</th>
                  <th>Tujuan Blasting</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><span class="status-chip kategori-chip status-clv-aktif">Aktif</span></td><td>0-30 hari</td><td class="clv-legend-note">Cross-sell / upsell produk baru, program loyalti</td></tr>
                <tr><td><span class="status-chip kategori-chip status-clv-followup">Perlu Follow-up</span></td><td>31-60 hari</td><td class="clv-legend-note">Reminder restock (apalagi produk yang konsumsinya rutin)</td></tr>
                <tr><td><span class="status-chip kategori-chip status-clv-atrisk">At Risk</span></td><td>61-90 hari</td><td class="clv-legend-note">Promo diskon / voucher biar balik order</td></tr>
                <tr><td><span class="status-chip kategori-chip status-clv-dormant">Dormant</span></td><td>91-180 hari</td><td class="clv-legend-note">Reaktivasi dengan penawaran lebih agresif</td></tr>
                <tr><td><span class="status-chip kategori-chip status-clv-churn">Lost/Churn</span></td><td>&gt;180 hari</td><td class="clv-legend-note">Win-back campaign atau exclude dari blasting reguler (biar gak buang budget)</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </section>
@endverbatim

