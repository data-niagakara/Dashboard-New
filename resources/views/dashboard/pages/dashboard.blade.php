<section id="dashboard-page">
        <div class="topbar">
          <div>
            <h1>Overview Performa Niagakara Mitra Juara</h1>
            <p class="subtitle">Ringkasan performa bisnis</p>
          </div>
          <div class="topbar-actions">
            <x-ui.button variant="secondary" class="refresh-btn page-refresh-btn" data-refresh-page="dashboard" title="Muat ulang data tanpa reload halaman"><span class="refresh-icon">⟳</span> Refresh Data</x-ui.button>
            <div class="status-pill" id="sourceStatus">Menghubungkan ke API Eridigma...</div>
          </div>
        </div>

        <section class="filters" aria-label="Filter dashboard">
          <div class="date-row">
            <x-ui.input label="Tanggal awal" id="startDate" type="date" value="{{ now('Asia/Jakarta')->startOfMonth()->toDateString() }}" />
            <x-ui.input label="Tanggal akhir" id="endDate" type="date" value="{{ now('Asia/Jakarta')->toDateString() }}" />
            <x-ui.button id="applyFilter" class="apply-btn">Terapkan</x-ui.button>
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
          <x-ui.card class="target-card">
            <div class="target-header">
              <div>
                <span class="target-label">Target Revenue Bulanan</span>
                <strong id="monthlyTargetAmount" class="text-xl tabular-nums">Rp0</strong>
              </div>
              <button class="btn-save-target" type="button" disabled id="editMonthlyTarget" aria-haspopup="dialog" aria-controls="monthlyTargetDialog">Edit Target</button>
            </div>
            <small id="monthlyTargetFeedback" role="status"></small>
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
          </x-ui.card>

          <x-ui.card class="target-card">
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


            </div>
          </x-ui.card>
        </section>

        <dialog id="monthlyTargetDialog" class="modal m-auto w-[calc(100%-2rem)] max-h-[90dvh] overflow-y-auto backdrop:bg-slate-950/50" aria-labelledby="monthlyTargetTitle">
          <form id="monthlyTargetForm">
            <h2 id="monthlyTargetTitle">Edit Target Revenue Bulanan</h2>
            <p id="monthlyTargetPeriod" class="mb-4 text-sm text-slate-600"></p>
            <label for="monthlyTargetInput">Target revenue (Rp)
              <input type="text" required id="monthlyTargetInput" placeholder="Contoh 100.000.000" inputmode="numeric" autofocus>
            </label>
            <fieldset id="monthlyPareto">
              <legend>Alokasi target bulanan</legend>
              <div class="pareto-inputs">
                @foreach (\App\Services\MonthlyRevenueTarget::CHANNELS as $key => $label)
                  <div class="pareto-row">
                    <label for="share-{{ $key }}">{{ $label }}<span aria-hidden="true">:</span><span class="sr-only"> (persen)</span></label>
                    <div class="pareto-entry">
                      <input id="share-{{ $key }}" type="number" data-share="{{ $key }}" aria-describedby="share-value-{{ $key }}" required min="0" max="100" step="0.01" inputmode="decimal" placeholder="—">
                      <span aria-hidden="true">%</span>
                    </div>
                    <small id="share-value-{{ $key }}" data-share-amount="{{ $key }}"></small>
                  </div>
                @endforeach
              </div>
              <output id="paretoRemaining" aria-live="polite">Alokasi tersedia 100%</output>
            </fieldset>
            <p id="monthlyTargetError" role="alert"></p>
            <div class="modal-actions">
              <button type="button" id="cancelMonthlyTarget">Batal</button>
              <button type="submit" id="saveMonthlyTarget" class="primary disabled:opacity-50">Simpan Target</button>
            </div>
          </form>
        </dialog>

        <section class="kpi-grid">
          <x-ui.card class="kpi kpi-revenue">
            <div>
              <span>Gross Omset</span>
              <strong id="grossOmset">Rp0</strong>
            </div>
            <small id="grossMeta">Omset dari semua status</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-revenue">
            <div>
              <span>Net Omset</span>
              <strong id="netOmset">Rp0</strong>
            </div>
            <small>Gross omset dikurangi omset Return</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-revenue">
            <div>
              <span>Growth Omset</span>
              <strong id="growthOmset">0%</strong>
            </div>
            <small id="growthMeta">Dibanding periode sebelumnya</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-advertising">
            <div>
              <span>Budget Iklan</span>
              <strong id="dashboardBudget">Rp0</strong>
            </div>
            <small>Advertiser + Shopee + Tiktokshop</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-advertising">
            <div>
              <span>CAC</span>
              <strong id="dashboardCac">0%</strong>
            </div>
            <small>Budget dibanding gross omset</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-advertising">
            <div>
              <span>ROAS</span>
              <strong id="dashboardRoas">0.00x</strong>
            </div>
            <small>Gross omset dibanding budget</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-revenue">
            <div>
              <span>Proyeksi Omset</span>
              <strong id="projection">Rp0</strong>
            </div>
            <small id="projectionMeta">Berdasarkan rata-rata harian periode</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-orders">
            <div>
              <span>Total Order</span>
              <strong id="totalOrder">0</strong>
            </div>
            <small>Jumlah transaksi semua status</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-orders">
            <div>
              <span>AOV</span>
              <strong id="aov">Rp0</strong>
            </div>
            <small>Average order value</small>
          </x-ui.card>
          <x-ui.card class="kpi kpi-return">
            <div>
              <span>Return</span>
              <strong id="returnCount">0</strong>
            </div>
            <small>Jumlah transaksi berstatus Return</small>
          </x-ui.card>
        </section>

        <section class="content-grid overview-reports">
          <x-ui.card class="panel overview-trend">
            <div class="panel-header">
              <h2>Tren Omset Harian</h2>
              <span class="panel-note" id="periodLabel">-</span>
            </div>
            <div class="chart-wrap">
              <canvas id="revenueChart"></canvas>
            </div>
          </x-ui.card>

          <x-ui.card class="panel transaction-summary" aria-labelledby="dailySummaryTitle">
            <div class="panel-header">
              <h2 id="dailySummaryTitle">Daily Summary Transaction</h2>
            </div>
            <div class="summary-scroll" role="region" aria-labelledby="dailySummaryTitle" tabindex="0">
              <table class="summary-table">
                <caption class="sr-only">Jumlah invoice, unit produk, dan kontribusi omset per kanal berdasarkan tanggal invoice</caption>
                <thead>
                  <tr>
                    <th rowspan="2" scope="col">Tanggal</th>
                    <th rowspan="2" scope="col">Invoice tercetak</th>
                    <th rowspan="2" scope="col">Qty</th>
                    <th colspan="2" scope="colgroup" class="summary-meta">Soscom · Meta (CS &amp; CRM)</th>
                    <th colspan="2" scope="colgroup" class="summary-shopee">Shopee</th>
                    <th colspan="2" scope="colgroup" class="summary-tiktok">TikTok Shop</th>
                    <th rowspan="2" scope="col">Total Omset</th>
                  </tr>
                  <tr>
                    @foreach (['Meta', 'Shopee', 'TikTok Shop'] as $channel)
                      <th scope="col">Rasio</th><th scope="col">Omset (Rp)</th>
                    @endforeach
                  </tr>
                </thead>
                <tbody id="dailySummaryBody"><tr><td colspan="10">Memuat transaksi…</td></tr></tbody>
                <tfoot id="dailySummaryTotal"></tfoot>
              </table>
            </div>
            <p class="summary-note">Rasio dihitung dari total omset pada baris yang sama. Total mencakup seluruh kanal dan status transaksi.</p>
          </x-ui.card>
          <x-ui.card class="panel overview-revenue-ratio">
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
          </x-ui.card>

          <x-ui.card class="panel overview-status">
            <div class="panel-header">
              <h2>Rasio Status Order</h2>
              <span class="panel-note">rasio dihitung dari omset tiap status</span>
            </div>
            <div class="ratio-list" id="statusRatios"></div>
          </x-ui.card>
        </section>

        <section class="rank-grid rank-grid-three">
          <x-ui.card class="panel">
            <div class="panel-header">
              <h2>Top Produk</h2>
              <span class="panel-note">berdasarkan omset</span>
            </div>
            <div class="rank-list" id="topProducts"></div>
          </x-ui.card>

          <x-ui.card class="panel">
            <div class="panel-header">
              <h2>Rank Advertiser</h2>
              <span class="panel-note">berdasarkan omset</span>
            </div>
            <div class="rank-list" id="topAdvertisers"></div>
          </x-ui.card>

          <x-ui.card class="panel">
            <div class="panel-header">
              <h2>Rank CS &amp; CRM</h2>
              <span class="panel-note">berdasarkan omset</span>
            </div>
            <h3 class="rank-section-title">Customer Service</h3>
            <div class="rank-list" id="topCs"></div>
            <h3 class="rank-section-title rank-section-title-divider">CRM</h3>
            <div class="rank-list" id="topCrm"></div>
          </x-ui.card>
        </section>

        <section class="rank-grid rank-grid-three">
          <x-ui.card class="panel">
            <div class="panel-header">
              <h2>Provinsi</h2>
              <span class="panel-note">return & success tertinggi</span>
            </div>
            <div class="rank-list" id="provinceInsights"></div>
          </x-ui.card>

          <x-ui.card class="panel">
            <div class="panel-header">
              <h2>Produk</h2>
              <span class="panel-note">return & success tertinggi</span>
            </div>
            <div class="rank-list" id="productStatusInsights"></div>
          </x-ui.card>

          <x-ui.card class="panel">
            <div class="panel-header">
              <h2>Ekspedisi</h2>
              <span class="panel-note">return & success tertinggi</span>
            </div>
            <div class="rank-list" id="expeditionInsights"></div>
          </x-ui.card>
        </section>
      </section>

