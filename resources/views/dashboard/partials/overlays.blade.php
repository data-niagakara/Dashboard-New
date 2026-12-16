@verbatim
<div class="tooltip" id="tooltip"></div>
  <div class="stack-tooltip" id="crmStackTooltip"></div>
  <div class="modal-backdrop hidden" id="productRankModal">
    <section class="modal product-rank-modal" role="dialog" aria-modal="true" aria-labelledby="productRankModalTitle" tabindex="-1">
      <div class="product-rank-modal-header">
        <h2 id="productRankModalTitle">Rincian Omset Produk</h2>
        <button class="product-rank-modal-close" id="closeProductRankModal" type="button" aria-label="Tutup rincian produk">×</button>
      </div>
      <p class="panel-note" id="productRankModalNote"></p>
      <div class="rank-list" id="productRankModalBody"></div>
    </section>
  </div>
  <div class="modal-backdrop hidden" id="crTargetModal">
    <div class="modal">
      <h2>Target Closing Rate Harian</h2>
      <input id="crTargetInput" type="number" min="0" max="100" step="0.01" required placeholder="Contoh: 80">
      <div class="modal-actions">
        <button id="closeCrTarget">Batal</button>
        <button class="primary" id="saveCrTarget">Input</button>
      </div>
    </div>
  </div>
  <div class="modal-backdrop hidden" id="tiktokPamSettingsModal">
    <div class="modal">
      <h2>Atur HPP / Admin / Affiliate</h2>
      <label>HPP (%)
        <input id="tiktokPamHppInput" type="number" min="0" max="100" step="0.1" placeholder="Contoh: 47">
      </label>
      <label>Admin (%)
        <input id="tiktokPamAdminInput" type="number" min="0" max="100" step="0.1" placeholder="Contoh: 15">
      </label>
      <label>Affiliate (%)
        <input id="tiktokPamAffiliateInput" type="number" min="0" max="100" step="0.1" placeholder="Contoh: 8">
      </label>
      <div class="modal-actions">
        <button id="closeTiktokPamSettings">Batal</button>
        <button class="primary" id="saveTiktokPamSettings">Simpan</button>
      </div>
    </div>
  </div>
  <div class="modal-backdrop hidden" id="budgetingInputModal">
    <form class="modal" id="budgetingInputForm">
      <h2>Input Budgeting</h2>
      <label>Tanggal
        <input id="budgetingDateInput" type="date" required>
      </label>
      <label>Platform
        <select id="budgetingPlatformInput" required>
          <option value="Meta">Meta</option>
          <option value="Meta Interaksi WA">Meta Interaksi WA</option>
          <option value="Meta Interaksi Bx">Meta Interaksi Bx</option>
          <option value="Tiktok">Tiktok</option>
          <option value="Google">Google</option>
        </select>
      </label>
      <label>Nama Advertiser
        <select id="budgetingAdvertiserInput" required></select>
      </label>
      <label>Produk
        <select id="budgetingProductInput" required></select>
      </label>
      <label>Budget Iklan
        <input id="budgetingBudgetInput" type="text" inputmode="numeric" placeholder="Contoh: 359,520" required>
      </label>
      <label>Impresi
        <input id="budgetingImpressionsInput" type="text" inputmode="numeric" placeholder="Contoh: 25,000">
      </label>
      <label>Lead Dashboard
        <input id="budgetingLeadInput" type="text" inputmode="numeric" placeholder="Contoh: 120">
      </label>
      <div class="modal-actions">
        <button id="closeBudgetingInput" type="button">Batal</button>
        <button class="primary" type="submit">Simpan</button>
      </div>
    </form>
  </div>
  <div class="modal-backdrop hidden" id="csReportInputModal">
    <form class="modal" id="csReportInputForm">
      <h2>Input Laporan CS</h2>
      <label>Tanggal
        <input id="csReportDateInput" type="date" required>
      </label>
      <label>Nama CS
        <select id="csReportCsInput" required></select>
      </label>
      <label>Nama Adv
        <select id="csReportAdvertiserInput" required></select>
      </label>
      <label>Platform
        <select id="csReportPlatformInput" required>
          <option value="Meta">Meta</option>
          <option value="Meta Interaksi WA">Meta Interaksi WA</option>
          <option value="Meta Interaksi Bx">Meta Interaksi Bx</option>
          <option value="Tiktok">Tiktok</option>
          <option value="Google">Google</option>
        </select>
      </label>
      <label>Nama Produk
        <select id="csReportProductInput" required></select>
      </label>
      <label>Lead CS
        <input id="csReportLeadInput" type="text" inputmode="numeric" placeholder="Contoh: 120" required>
      </label>
      <div class="modal-actions">
        <button id="closeCsReportInput" type="button">Batal</button>
        <button class="primary" type="submit">Simpan</button>
      </div>
    </form>
  </div>
  <div class="modal-backdrop hidden" id="shopeeBudgetInputModal">
    <form class="modal wide-modal" id="shopeeBudgetInputForm">
      <h2>Input Budget Shopee</h2>
      <div class="form-grid">
        <label>Tanggal
          <input id="shopeeBudgetDateInput" type="date" required>
        </label>
        <label>Nama Advertiser
          <select id="shopeeBudgetAdvertiserInput" required></select>
        </label>
        <label>Toko Shopee
          <select id="shopeeBudgetStoreInput" required></select>
        </label>
        <label>Iklan Toko
          <input id="shopeeStoreAdsInput" type="text" inputmode="numeric" placeholder="Contoh: 359,520">
        </label>
        <label>Omset Toko
          <input id="shopeeStoreRevenueInput" type="text" inputmode="numeric" placeholder="Contoh: 2,500,000">
        </label>
      </div>
      <div id="shopeeProductInputs"></div>
      <div class="modal-actions">
        <button id="closeShopeeBudgetInput" type="button">Batal</button>
        <button class="primary" type="submit">Simpan</button>
      </div>
    </form>
  </div>
  <div class="modal-backdrop hidden" id="tiktokBudgetInputModal">
    <form class="modal" id="tiktokBudgetInputForm">
      <h2>Input Budget Tiktokshop</h2>
      <label>Tanggal
        <input id="tiktokBudgetDateInput" type="date" required>
      </label>
      <label>Nama Advertiser
        <select id="tiktokBudgetAdvertiserInput" required></select>
      </label>
      <label>Toko Tiktokshop
        <select id="tiktokBudgetStoreInput" required></select>
      </label>
      <label>Budget Iklan Tiktokshop
        <input id="tiktokBudgetInput" type="text" inputmode="numeric" placeholder="Contoh: 359,520">
      </label>
      <label>Omset Dashboard Tiktokshop
        <input id="tiktokDashboardRevenueInput" type="text" inputmode="numeric" placeholder="Contoh: 2,500,000">
      </label>
      <label>Impresi Tiktokshop
        <input id="tiktokImpressionsInput" type="text" inputmode="numeric" placeholder="Contoh: 25,000">
      </label>
      <label>Lead Dashboard Tiktokshop
        <input id="tiktokLeadDashboardInput" type="text" inputmode="numeric" placeholder="Contoh: 120">
      </label>
      <div class="modal-actions">
        <button id="closeTiktokBudgetInput" type="button">Batal</button>
        <button class="primary" type="submit">Simpan</button>
      </div>
    </form>
  </div>
  <div class="modal-backdrop hidden" id="adminMarketplaceInputModal">
    <form class="modal wide-modal" id="adminMarketplaceInputForm">
      <h2>Input Admin Marketplace</h2>
      <section id="adminMarketplaceStepOne">
        <div class="form-grid">
          <label>Tanggal
            <input id="adminMarketplaceDateInput" type="date" required>
          </label>
          <label>Platform
            <select id="adminMarketplacePlatformInput" required></select>
          </label>
          <label>Toko
            <select id="adminMarketplaceStoreInput" required></select>
          </label>
        </div>
        <div class="step-actions">
          <button id="closeAdminMarketplaceInput" type="button">Batal</button>
          <button class="primary" id="nextAdminMarketplaceInput" type="button">Next</button>
        </div>
      </section>
      <section id="adminMarketplaceStepTwo" class="hidden">
        <div id="adminMarketplaceDynamicFields" class="form-grid"></div>
        <div class="modal-actions">
          <button id="backAdminMarketplaceInput" type="button">Kembali</button>
          <button class="primary" type="submit">Simpan</button>
        </div>
      </section>
    </form>
  </div>
@endverbatim

