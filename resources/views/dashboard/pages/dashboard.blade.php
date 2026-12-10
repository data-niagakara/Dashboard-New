@verbatim
<section id="dashboard-page">
        <div class="topbar">
          <div>
            <h1>Overview Performa Niagakara Mitra Juara</h1>
            <p class="subtitle">Ringkasan performa bisnis</p>
          </div>
          <div class="topbar-actions">
            <button class="refresh-btn page-refresh-btn" data-refresh-page="dashboard" type="button" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</button>
            <div class="status-pill" id="sourceStatus">Memuat data real Google Sheets...</div>
          </div>
        </div>

        <section class="filters" aria-label="Filter dashboard">
          <div class="date-row">
            <label>Tanggal awal
              <input id="startDate" type="date">
            </label>
            <label>Tanggal akhir
              <input id="endDate" type="date">
            </label>
            <button class="apply-btn" id="applyFilter">Terapkan</button>
          </div>
          <div class="quick-row" id="quickFilters">
            <button data-range="thisMonth" class="active">Bulan ini</button>
            <button data-range="lastMonth">Bulan lalu</button>
            <button data-range="last3">3 bulan lalu</button>
            <button data-range="last6">6 bulan lalu</button>
            <button data-range="thisYear">Tahun ini</button>
            <button data-range="lastYear">Tahun lalu</button>
          </div>
        </section>

        <!-- Target Cards -->
        <section class="target-cards-section">
          <article class="card target-card">
            <div class="target-header">
              <div>
                <span class="target-label">Target Revenue Bulanan</span>
                <input type="text" id="monthlyTargetInput" class="target-input" placeholder="Masukkan target bulanan..." inputmode="numeric">
              </div>
              <button class="btn-save-target" id="saveMonthlyTarget">Simpan Target</button>
            </div>
            <div class="target-progress">
              <div class="progress-info">
                <strong id="monthlyRevenueAchieved">Rp0</strong>
                <span class="progress-percentage" id="monthlyProgressPercent">0%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" id="monthlyProgressFill" style="width: 0%"></div>
              </div>
              <small>dari target <span id="monthlyTargetDisplay">Rp0</span></small>
            </div>
          </article>

          <article class="card target-card">
            <div class="target-header">
              <span class="target-label">Target Revenue Mingguan</span>
              <small class="target-note">Auto-calc dari target bulanan ÷ 4</small>
            </div>
            <div class="target-progress">
              <div class="progress-info">
                <strong id="weeklyRevenueAchieved">Rp0</strong>
                <span class="progress-percentage" id="weeklyProgressPercent">0%</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" id="weeklyProgressFill" style="width: 0%"></div>
              </div>

              <small>dari target <span id="weeklyTargetDisplay">Rp0</span></small>
              <div id="weeklyDeficitDisplay" style="font-size: 11px; color: #c2415d; margin-top: 4px; font-weight: 500;"></div>
          <div style="display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 8px; font-size: 13px;">
            <div id="autoSaveStatus" style="color: #666;">Simpan manual (tombol Save & Kunci)</div>
            <div id="lastSaveTime" style="color: #888;">Terakhir: -</div>
          </div>

            </div>
          </article>
        </section>

        <section class="kpi-grid">
          <article class="card kpi">
            <div>
              <span>Gross Omset</span>
              <strong id="grossOmset">Rp0</strong>
            </div>
            <small id="grossMeta">0 transaksi valid</small>
          </article>
          <article class="card kpi">
            <div>
              <span>Growth Omset</span>
              <strong id="growthOmset">0%</strong>
            </div>
            <small id="growthMeta">Dibanding periode sebelumnya</small>
          </article>
          <article class="card kpi">
            <div>
              <span>Budget Iklan</span>
              <strong id="dashboardBudget">Rp0</strong>
            </div>
            <small>Advertiser + Shopee + Tiktokshop</small>
          </article>
          <article class="card kpi">
            <div>
              <span>CAC</span>
              <strong id="dashboardCac">0%</strong>
            </div>
            <small>Budget dibanding gross omset</small>
          </article>
          <article class="card kpi">
            <div>
              <span>ROAS</span>
              <strong id="dashboardRoas">0.00x</strong>
            </div>
            <small>Gross omset dibanding budget</small>
          </article>
          <article class="card kpi">
            <div>
              <span>Proyeksi Omset</span>
              <strong id="projection">Rp0</strong>
            </div>
            <small id="projectionMeta">Berdasarkan rata-rata harian periode</small>
          </article>
          <article class="card kpi">
            <div>
              <span>Total Order</span>
              <strong id="totalOrder">0</strong>
            </div>
            <small>Jumlah transaksi pada periode filter</small>
          </article>
          <article class="card kpi">
            <div>
              <span>AOV</span>
              <strong id="aov">Rp0</strong>
            </div>
            <small>Average order value</small>
          </article>
          <article class="card kpi">
            <div>
              <span>Return</span>
              <strong id="returnCount">0</strong>
            </div>
            <small>Omset return dan rasionya</small>
          </article>
        </section>

        <section class="content-grid">
          <article class="card panel">
            <div class="panel-header">
              <h2>Tren Omset Harian</h2>
              <span class="panel-note" id="periodLabel">-</span>
            </div>
            <div class="chart-wrap">
              <canvas id="revenueChart"></canvas>
            </div>
          </article>

          <article class="card panel">
            <div class="panel-header">
              <h2>Rasio Omset</h2>
              <span class="panel-note">berdasarkan sumber data</span>
            </div>
            <div class="ratio-list">
              <div class="ratio-item">
                <div class="ratio-top"><strong>Soscom</strong><span id="newRatio">0%</span></div>
                <div class="bar"><i class="bar-new" id="newBar"></i></div>
                <div class="ratio-amount" id="newAmount">Rp0</div>
              </div>
              <div class="ratio-item">
                <div class="ratio-top"><strong>CRM</strong><span id="repeatRatio">0%</span></div>
                <div class="bar"><i class="bar-repeat" id="repeatBar"></i></div>
                <div class="ratio-amount" id="repeatAmount">Rp0</div>
              </div>
              <div class="ratio-item">
                <div class="ratio-top"><strong>Shopee</strong><span id="shopeeRatio">0%</span></div>
                <div class="bar"><i class="bar-shopee" id="shopeeBar"></i></div>
                <div class="ratio-amount" id="shopeeAmount">Rp0</div>
              </div>
              <div class="ratio-item">
                <div class="ratio-top"><strong>Tiktokshop</strong><span id="tiktokRatio">0%</span></div>
                <div class="bar"><i class="bar-tiktok" id="tiktokBar"></i></div>
                <div class="ratio-amount" id="tiktokAmount">Rp0</div>
              </div>
            </div>
          </article>
        </section>

        <section class="content-grid">
          <article class="card panel">
            <div class="panel-header">
              <h2>Rasio Status Order</h2>
              <span class="panel-note">berdasarkan omset</span>
            </div>
            <div class="ratio-list" id="statusRatios"></div>
          </article>
          <article class="card panel">
            <div class="panel-header">
              <h2>Catatan Status</h2>
              <span class="panel-note">ringkasan periode</span>
            </div>
            <div class="ratio-list" id="statusSummary"></div>
          </article>
        </section>

        <section class="rank-grid">
          <article class="card panel">
            <div class="panel-header">
              <h2>Top Produk</h2>
              <span class="panel-note">berdasarkan omset</span>
            </div>
            <div class="rank-list" id="topProducts"></div>
          </article>

          <article class="card panel">
            <div class="panel-header">
              <h2>Rank Advertiser</h2>
              <span class="panel-note">berdasarkan omset</span>
            </div>
            <div class="rank-list" id="topAdvertisers"></div>
          </article>

          <article class="card panel">
            <div class="panel-header">
              <h2>Rank CS</h2>
              <span class="panel-note">berdasarkan omset</span>
            </div>
            <div class="rank-list" id="topCs"></div>
          </article>

          <article class="card panel">
            <div class="panel-header">
              <h2>Rank CRM</h2>
              <span class="panel-note">berdasarkan omset</span>
            </div>
            <div class="rank-list" id="topCrm"></div>
          </article>
        </section>

        <section class="rank-grid">
          <article class="card panel">
            <div class="panel-header">
              <h2>Provinsi</h2>
              <span class="panel-note">return & success tertinggi</span>
            </div>
            <div class="rank-list" id="provinceInsights"></div>
          </article>

          <article class="card panel">
            <div class="panel-header">
              <h2>Produk</h2>
              <span class="panel-note">return & success tertinggi</span>
            </div>
            <div class="rank-list" id="productStatusInsights"></div>
          </article>

          <article class="card panel">
            <div class="panel-header">
              <h2>Ekspedisi</h2>
              <span class="panel-note">return & success tertinggi</span>
            </div>
            <div class="rank-list" id="expeditionInsights"></div>
          </article>
        </section>
      </section>
@endverbatim

