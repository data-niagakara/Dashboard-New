const SHEETS = {
      webot: {
        id: "1GbKWkojWFT71dS2wP4Qa5WyYKrEYuk6lQEZuaHw-v9M",
        sheet: "ALL DATA"
      },
      marketplace: {
        id: "19W15h2w_gDsL6v8Chts6QbjeixEgqS9mYAo-iieUUR0",
        sheet: "ALL DATA"
      },
      advertiserResult: {
        id: "1LYB6dgoV53O-ap1hE7E8WGw-aNW4_a-h4_ytJTZ-kV0",
        sheet: "Soscom"
      },
      advertiserBudget: {
        id: "1aZ_Ern-dJUlmCpMU4IIEdj9lHD7XWfgynB0bnUpkPNs",
        sheet: "Budget Iklan"
      },
      shopeeResultMp: {
        id: "1iMrd37QqLjoeGu0VStDt6f-NMmEaRG37d7dzF3THQAs",
        sheet: "Shopee"
      },
      tiktokResult: {
        id: "1MfmcmhMg5HY4tld-Yewenp859rc58GRe0fRb9C3YNE0",
        sheet: "Tiktokshop"
      },
      csResult: {
        id: "1xF7qyMgiNPgtBLwps-YqqesZ3GZH9Ta7CoYg51ZHuMU",
        sheet: "Result"
      },
      csReport: {
        id: "1VacAQil0NY-A7VP9x1uvWijh8bOoIPOOM0t3e0ZpgsM",
        sheet: "Laporan CS"
      },
      adminShopeeSummary: {
        id: "12QWmjnuqQs2j1TTKHChWENy4WrrzKFrWMxpWZMQ1uW0",
        sheet: "Admin Shopee"
      },
      adminTiktokSummary: {
        id: "12QWmjnuqQs2j1TTKHChWENy4WrrzKFrWMxpWZMQ1uW0",
        sheet: "Admin Tiktokshop"
      }
    };

    const BUDGETING_WRITE_ENDPOINT = "https://script.google.com/macros/s/AKfycbyJ2EydbxAnqbDLkozGgvCNZb9GlPxdyg2qbc004-WkoZ09XnuJf7-pzNikSBTfr_ZoNg/exec";
    const CS_REPORT_WRITE_ENDPOINT = "https://script.google.com/macros/s/AKfycbzoCvbZRW2cGuLe-H_RyZ3yn8FdtN5a-chE8N3Ghygum5t-yJkUIavJzFZaBZxEZlM_/exec";
    const SHOPEE_BUDGET_WRITE_ENDPOINT = "https://script.google.com/macros/s/AKfycbwVNfv1-D-GjbwPTBKCABqhuGXeWrb1LMWMPDJKm4h4_gCL6ytwGh0ZQraLaWYw5Q4P/exec";
    const TIKTOK_BUDGET_WRITE_ENDPOINT = "https://script.google.com/macros/s/AKfycbxKzJpCLeLeWwEEoGJb8PkTF56VRpfoGSZQWgWV26YK9QMmflJyrRqOyYKkFFLpZdW-RQ/exec";

    const WEBOT_COLUMNS = {
      date: "A",
      group: "B",
      channel: "C",
      paymentMethod: "D",
      store: "E",
      team: "F",
      advertiser: "G",
      platformAdvertiser: "H",
      platformCrm: "I",
      fullName: "J",
      transactionType: "K",
      orderNumber: "L",
      awb: "M",
      customerPhone: "N",
      customerName: "O",
      billingAddress: "P",
      note: "Q",
      productCode: "R",
      productName: "S",
      quantity: "T",
      unitPrice: "U",
      totalPerline: "V",
      expedition: "W",
      shippingDiscount: "X",
      codFee: "Y",
      codDiscount: "Z",
      shippingFee: "AA",
      returnCost: "AB",
      totalShipping: "AC",
      warehouse: "AD",
      jaPerTeam: "AE",
      csName: "AF",
      status: "AG",
      closing: "AH",
      completionDate: "AI",
      returnReason: "AJ",
      inputMonth: "AK",
      month: "AL",
      firstOrder: "AN"
    };

    const WEBOT_BASE_QUERY = `select ${Object.values(WEBOT_COLUMNS).join(",")}`;
    const MARKETPLACE_BASE_QUERY = "select A,C,D,F,G,H,I,K,O,U,Y,Z,AD,AE";

    function webotQuery(start, end) {
      if (!start || !end) return WEBOT_BASE_QUERY;
      return `${WEBOT_BASE_QUERY} where A >= date '${dateKey(start)}' and A <= date '${dateKey(end)}'`;
    }

    function marketplaceQuery(start, end) {
      if (!start || !end) return MARKETPLACE_BASE_QUERY;
      return `${MARKETPLACE_BASE_QUERY} where C >= date '${dateKey(start)}' and C <= date '${dateKey(end)}'`;
    }

    const EXCLUDED_WEBOT_STATUS = new Set(["cancelled", "canceled", "draft", "waiting for payment"]);
    const els = {
      appShell: document.getElementById("appShell"),
      sidebarToggle: document.getElementById("sidebarToggle"),
      sourceStatus: document.getElementById("sourceStatus"),
      advertiserStatus: document.getElementById("advertiserStatus"),
      csStatus: document.getElementById("csStatus"),
      crmStatus: document.getElementById("crmStatus"),
      startDate: document.getElementById("startDate"),
      endDate: document.getElementById("endDate"),
      advStartDate: document.getElementById("advStartDate"),
      advEndDate: document.getElementById("advEndDate"),
      csStartDate: document.getElementById("csStartDate"),
      csEndDate: document.getElementById("csEndDate"),
      crmStartDate: document.getElementById("crmStartDate"),
      crmEndDate: document.getElementById("crmEndDate"),
      shopeeStartDate: document.getElementById("shopeeStartDate"),
      shopeeEndDate: document.getElementById("shopeeEndDate"),
      tiktokStartDate: document.getElementById("tiktokStartDate"),
      tiktokEndDate: document.getElementById("tiktokEndDate"),
      advertiserSelect: document.getElementById("advertiserSelect"),
      advProductSelect: document.getElementById("advProductSelect"),
      csSelect: document.getElementById("csSelect"),
      crmSelect: document.getElementById("crmSelect"),
      shopeeStoreSelect: document.getElementById("shopeeStoreSelect"),
      tiktokStoreSelect: document.getElementById("tiktokStoreSelect"),
      applyFilter: document.getElementById("applyFilter"),
      applyAdvertiserFilter: document.getElementById("applyAdvertiserFilter"),
      applyCsFilter: document.getElementById("applyCsFilter"),
      applyCrmFilter: document.getElementById("applyCrmFilter"),
      applyShopeeFilter: document.getElementById("applyShopeeFilter"),
      applyTiktokFilter: document.getElementById("applyTiktokFilter"),
      quickFilters: document.getElementById("quickFilters"),
      advertiserQuickFilters: document.getElementById("advertiserQuickFilters"),
      csQuickFilters: document.getElementById("csQuickFilters"),
      crmQuickFilters: document.getElementById("crmQuickFilters"),
      shopeeQuickFilters: document.getElementById("shopeeQuickFilters"),
      tiktokQuickFilters: document.getElementById("tiktokQuickFilters"),
      grossOmset: document.getElementById("grossOmset"),
      netOmset: document.getElementById("netOmset"),
      grossMeta: document.getElementById("grossMeta"),
      growthOmset: document.getElementById("growthOmset"),
      growthMeta: document.getElementById("growthMeta"),
      dashboardBudget: document.getElementById("dashboardBudget"),
      dashboardCac: document.getElementById("dashboardCac"),
      dashboardRoas: document.getElementById("dashboardRoas"),
      projection: document.getElementById("projection"),
      projectionMeta: document.getElementById("projectionMeta"),
      totalOrder: document.getElementById("totalOrder"),
      aov: document.getElementById("aov"),
      returnCount: document.getElementById("returnCount"),
      periodLabel: document.getElementById("periodLabel"),
      statusRatios: document.getElementById("statusRatios"),
      topProducts: document.getElementById("topProducts"),
      topAdvertisers: document.getElementById("topAdvertisers"),
      topCs: document.getElementById("topCs"),
      topCrm: document.getElementById("topCrm"),
      productRankModal: document.getElementById("productRankModal"),
      productRankModalTitle: document.getElementById("productRankModalTitle"),
      productRankModalNote: document.getElementById("productRankModalNote"),
      productRankModalBody: document.getElementById("productRankModalBody"),
      closeProductRankModal: document.getElementById("closeProductRankModal"),
      provinceInsights: document.getElementById("provinceInsights"),
      productStatusInsights: document.getElementById("productStatusInsights"),
      expeditionInsights: document.getElementById("expeditionInsights"),
      advGross: document.getElementById("advGross"),
      advBudget: document.getElementById("advBudget"),
      advCac: document.getElementById("advCac"),
      advProjection: document.getElementById("advProjection"),
      advReturn: document.getElementById("advReturn"),
      advReturnCost: document.getElementById("advReturnCost"),
      advNett: document.getElementById("advNett"),
      advGrossCrm: document.getElementById("advGrossCrm"),
      advGrossAfter: document.getElementById("advGrossAfter"),
      advCacAfter: document.getElementById("advCacAfter"),
      advProjectionAfter: document.getElementById("advProjectionAfter"),
      advReturnAfter: document.getElementById("advReturnAfter"),
      advReturnCostAfter: document.getElementById("advReturnCostAfter"),
      advNettAfter: document.getElementById("advNettAfter"),
      advertiserActualAfterDisplay: document.getElementById("advertiserActualAfterDisplay"),
      advertiserProgressAfterFill: document.getElementById("advertiserProgressAfterFill"),
      advertiserProgressAfterPercent: document.getElementById("advertiserProgressAfterPercent"),
      advChartPeriod: document.getElementById("advChartPeriod"),
      dailyReportBody: document.getElementById("dailyReportBody"),
      advTransactionBody: document.getElementById("advTransactionBody"),
      openBudgetingInput: document.getElementById("openBudgetingInput"),
      budgetingInputModal: document.getElementById("budgetingInputModal"),
      budgetingInputForm: document.getElementById("budgetingInputForm"),
      closeBudgetingInput: document.getElementById("closeBudgetingInput"),
      budgetingDateInput: document.getElementById("budgetingDateInput"),
      budgetingPlatformInput: document.getElementById("budgetingPlatformInput"),
      budgetingAdvertiserInput: document.getElementById("budgetingAdvertiserInput"),
      budgetingProductInput: document.getElementById("budgetingProductInput"),
      budgetingBudgetInput: document.getElementById("budgetingBudgetInput"),
      budgetingImpressionsInput: document.getElementById("budgetingImpressionsInput"),
      budgetingLeadInput: document.getElementById("budgetingLeadInput"),
      budgetingInputBody: document.getElementById("budgetingInputBody"),
      csGross: document.getElementById("csGross"),
      csLead: document.getElementById("csLead"),
      csClosing: document.getElementById("csClosing"),
      csProjection: document.getElementById("csProjection"),
      csReturn: document.getElementById("csReturn"),
      csReturnCost: document.getElementById("csReturnCost"),
      csNett: document.getElementById("csNett"),
      csStatusBody: document.getElementById("csStatusBody"),
      csDailyReportBody: document.getElementById("csDailyReportBody"),
      csTrackDelivery: document.getElementById("csTrackDelivery"),
      csTrackPacking: document.getElementById("csTrackPacking"),
      csTrackWaiting: document.getElementById("csTrackWaiting"),
      csTrackDayFilter: document.getElementById("csTrackDayFilter"),
      csTrackStatusFilter: document.getElementById("csTrackStatusFilter"),
      csTrackingBody: document.getElementById("csTrackingBody"),
      openCsReportInput: document.getElementById("openCsReportInput"),
      csReportInputModal: document.getElementById("csReportInputModal"),
      csReportInputForm: document.getElementById("csReportInputForm"),
      closeCsReportInput: document.getElementById("closeCsReportInput"),
      csReportDateInput: document.getElementById("csReportDateInput"),
      csReportCsInput: document.getElementById("csReportCsInput"),
      csReportAdvertiserInput: document.getElementById("csReportAdvertiserInput"),
      csReportPlatformInput: document.getElementById("csReportPlatformInput"),
      csReportProductInput: document.getElementById("csReportProductInput"),
      csReportLeadInput: document.getElementById("csReportLeadInput"),
      csReportInputBody: document.getElementById("csReportInputBody"),
      crmGross: document.getElementById("crmGross"),
      crmNewGross: document.getElementById("crmNewGross"),
      crmRetention: document.getElementById("crmRetention"),
      crmProjection: document.getElementById("crmProjection"),
      crmReturn: document.getElementById("crmReturn"),
      crmReturnCost: document.getElementById("crmReturnCost"),
      crmNett: document.getElementById("crmNett"),
      crmStatusBody: document.getElementById("crmStatusBody"),
      crmDailyReportBody: document.getElementById("crmDailyReportBody"),
      crmChartPeriod: document.getElementById("crmChartPeriod"),
      crmTrackDelivery: document.getElementById("crmTrackDelivery"),
      crmTrackPacking: document.getElementById("crmTrackPacking"),
      crmTrackWaiting: document.getElementById("crmTrackWaiting"),
      crmTrackDayFilter: document.getElementById("crmTrackDayFilter"),
      crmTrackStatusFilter: document.getElementById("crmTrackStatusFilter"),
      crmTrackingBody: document.getElementById("crmTrackingBody"),
      shopeeStatus: document.getElementById("shopeeStatus"),
      shopeeGross: document.getElementById("shopeeGross"),
      shopeeBudgetAdmin: document.getElementById("shopeeBudgetAdmin"),
      shopeeCac: document.getElementById("shopeeCac"),
      shopeeHpp: document.getElementById("shopeeHpp"),
      shopeeCacHppTotal: document.getElementById("shopeeCacHppTotal"),
      shopeeMarginAlert: document.getElementById("shopeeMarginAlert"),
      shopeeMarginAlertIcon: document.getElementById("shopeeMarginAlertIcon"),
      shopeeMarginAlertTitle: document.getElementById("shopeeMarginAlertTitle"),
      shopeeMarginAlertSubtext: document.getElementById("shopeeMarginAlertSubtext"),
      shopeeRoas: document.getElementById("shopeeRoas"),
      shopeeProjection: document.getElementById("shopeeProjection"),
      shopeeReturn: document.getElementById("shopeeReturn"),
      shopeeReturnCost: document.getElementById("shopeeReturnCost"),
      shopeeNett: document.getElementById("shopeeNett"),
      shopeeStatusBody: document.getElementById("shopeeStatusBody"),
      shopeeDailyReportBody: document.getElementById("shopeeDailyReportBody"),
      openShopeeBudgetInput: document.getElementById("openShopeeBudgetInput"),
      shopeeBudgetInputModal: document.getElementById("shopeeBudgetInputModal"),
      shopeeBudgetInputForm: document.getElementById("shopeeBudgetInputForm"),
      closeShopeeBudgetInput: document.getElementById("closeShopeeBudgetInput"),
      shopeeBudgetDateInput: document.getElementById("shopeeBudgetDateInput"),
      shopeeBudgetAdvertiserInput: document.getElementById("shopeeBudgetAdvertiserInput"),
      shopeeBudgetStoreInput: document.getElementById("shopeeBudgetStoreInput"),
      shopeeStoreAdsInput: document.getElementById("shopeeStoreAdsInput"),
      shopeeStoreRevenueInput: document.getElementById("shopeeStoreRevenueInput"),
      shopeeProductInputs: document.getElementById("shopeeProductInputs"),
      shopeeBudgetInputBody: document.getElementById("shopeeBudgetInputBody"),
      tiktokStatus: document.getElementById("tiktokStatus"),
      tiktokGross: document.getElementById("tiktokGross"),
      tiktokBudgetAdmin: document.getElementById("tiktokBudgetAdmin"),
      tiktokCac: document.getElementById("tiktokCac"),
      tiktokHpp: document.getElementById("tiktokHpp"),
      tiktokCacHppTotal: document.getElementById("tiktokCacHppTotal"),
      tiktokMarginAlert: document.getElementById("tiktokMarginAlert"),
      tiktokMarginAlertIcon: document.getElementById("tiktokMarginAlertIcon"),
      tiktokMarginAlertTitle: document.getElementById("tiktokMarginAlertTitle"),
      tiktokMarginAlertSubtext: document.getElementById("tiktokMarginAlertSubtext"),
      tiktokRoas: document.getElementById("tiktokRoas"),
      tiktokProjection: document.getElementById("tiktokProjection"),
      tiktokReturn: document.getElementById("tiktokReturn"),
      tiktokReturnCost: document.getElementById("tiktokReturnCost"),
      tiktokNett: document.getElementById("tiktokNett"),
      tiktokStatusBody: document.getElementById("tiktokStatusBody"),
      tiktokDailyReportBody: document.getElementById("tiktokDailyReportBody"),
      openTiktokBudgetInput: document.getElementById("openTiktokBudgetInput"),
      tiktokBudgetInputModal: document.getElementById("tiktokBudgetInputModal"),
      tiktokBudgetInputForm: document.getElementById("tiktokBudgetInputForm"),
      closeTiktokBudgetInput: document.getElementById("closeTiktokBudgetInput"),
      tiktokBudgetDateInput: document.getElementById("tiktokBudgetDateInput"),
      tiktokBudgetAdvertiserInput: document.getElementById("tiktokBudgetAdvertiserInput"),
      tiktokBudgetStoreInput: document.getElementById("tiktokBudgetStoreInput"),
      tiktokBudgetInput: document.getElementById("tiktokBudgetInput"),
      tiktokDashboardRevenueInput: document.getElementById("tiktokDashboardRevenueInput"),
      tiktokImpressionsInput: document.getElementById("tiktokImpressionsInput"),
      tiktokLeadDashboardInput: document.getElementById("tiktokLeadDashboardInput"),
      tiktokBudgetInputBody: document.getElementById("tiktokBudgetInputBody"),
      tiktokPamBody: document.getElementById("tiktokPamBody"),
      tiktokPamStatus: document.getElementById("tiktokPamStatus"),
      editTiktokPamCac: document.getElementById("editTiktokPamCac"),
      saveTiktokPamCac: document.getElementById("saveTiktokPamCac"),
      cancelTiktokPamCac: document.getElementById("cancelTiktokPamCac"),
      openTiktokPamSettings: document.getElementById("openTiktokPamSettings"),
      tiktokPamSettingsModal: document.getElementById("tiktokPamSettingsModal"),
      tiktokPamHppInput: document.getElementById("tiktokPamHppInput"),
      tiktokPamAdminInput: document.getElementById("tiktokPamAdminInput"),
      tiktokPamAffiliateInput: document.getElementById("tiktokPamAffiliateInput"),
      closeTiktokPamSettings: document.getElementById("closeTiktokPamSettings"),
      saveTiktokPamSettings: document.getElementById("saveTiktokPamSettings"),
      crmStackTooltip: document.getElementById("crmStackTooltip"),
      crTargetModal: document.getElementById("crTargetModal"),
      crTargetInput: document.getElementById("crTargetInput"),
      openCrTarget: document.getElementById("openCrTarget"),
      closeCrTarget: document.getElementById("closeCrTarget"),
      saveCrTarget: document.getElementById("saveCrTarget"),
      tooltip: document.getElementById("tooltip"),
      comingPage: document.getElementById("coming-page"),
      advertiserPage: document.getElementById("advertiser-page"),
      csPage: document.getElementById("cs-page"),
      crmPage: document.getElementById("crm-page"),
      shopeePage: document.getElementById("shopee-page"),
      tiktokPage: document.getElementById("tiktok-page"),
      weeklyBudgetingPage: document.getElementById("weekly-budgeting-page"),
      weekPeriodSelect: document.getElementById("weekPeriodSelect"),
      weeklyAdvertiserTitle: document.getElementById("weeklyAdvertiserTitle"),
      weeklyAdvertiserStatus: document.getElementById("weeklyAdvertiserStatus"),
      weeklyTotalBudget: document.getElementById("weeklyTotalBudget"),
      weeklyTotalRevenue: document.getElementById("weeklyTotalRevenue"),
      weeklyTotalCac: document.getElementById("weeklyTotalCac"),
      weeklyPamKpi: document.getElementById("weeklyPamKpi"),
      weeklyPeriodNote: document.getElementById("weeklyPeriodNote"),
      weeklyAdvertiserBody: document.getElementById("weeklyAdvertiserBody"),
      weeklyPamBody: document.getElementById("weeklyPamBody"),
      weeklyAfterCrmBody: document.getElementById("weeklyAfterCrmBody"),
      weeklyAfterCrmPamBody: document.getElementById("weeklyAfterCrmPamBody"),
      weeklyProductBody: document.getElementById("weeklyProductBody"),
      nextWeekBudgetTitle: document.getElementById("nextWeekBudgetTitle"),
      weeklyHppInput: document.getElementById("weeklyHppInput"),
      weeklyMinPamInput: document.getElementById("weeklyMinPamInput"),
      weeklyShopeeAdminInput: document.getElementById("weeklyShopeeAdminInput"),
      weeklyShopeeTaxInput: document.getElementById("weeklyShopeeTaxInput"),
      weeklyTiktokAdminInput: document.getElementById("weeklyTiktokAdminInput"),
      addBudgetProposalRow: document.getElementById("addBudgetProposalRow"),
      resetBudgetProposalRows: document.getElementById("resetBudgetProposalRows"),
      unlockProposalBtn: document.getElementById("unlockProposalBtn"),
      proposalLockBadge: document.getElementById("proposalLockBadge"),
      saveRecommendationBtn: document.getElementById("saveRecommendationBtn"),
      budgetRecommendationBody: document.getElementById("budgetRecommendationBody"),
      budgetProposalPamBody: document.getElementById("budgetProposalPamBody"),
      weeklyPlatformOptions: document.getElementById("weeklyPlatformOptions"),
      weeklyProductOptions: document.getElementById("weeklyProductOptions"),
      productPage: document.getElementById("product-page"),
      returnPage: document.getElementById("return-page"),
      returnStatus: document.getElementById("returnStatus"),
      returnMonth: document.getElementById("returnMonth"),
      returnApplyBtn: document.getElementById("returnApplyBtn"),
      returnSearch: document.getElementById("returnSearch"),
      returnCards: document.getElementById("returnCards"),
      returnProductGrid: document.getElementById("returnProductGrid"),
      returnExpeditionGrid: document.getElementById("returnExpeditionGrid"),
      returnProvinceGrid: document.getElementById("returnProvinceGrid"),
      returnTableBody: document.getElementById("returnTableBody"),
      returnTableNote: document.getElementById("returnTableNote"),
      customerManagementPage: document.getElementById("customer-management-page"),
      clvStatus: document.getElementById("clvStatus"),
      clvSearchInput: document.getElementById("clvSearchInput"),
      clvCrmFilter: document.getElementById("clvCrmFilter"),
      clvAdvFilter: document.getElementById("clvAdvFilter"),
      clvKategoriFilter: document.getElementById("clvKategoriFilter"),
      clvApplyFilter: document.getElementById("clvApplyFilter"),
      clvRefreshData: document.getElementById("clvRefreshData"),
      clvTotalCustomer: document.getElementById("clvTotalCustomer"),
      clvTotalCustomerNote: document.getElementById("clvTotalCustomerNote"),
      clvTotalOmset: document.getElementById("clvTotalOmset"),
      clvAvgOmset: document.getElementById("clvAvgOmset"),
      clvNeedAttention: document.getElementById("clvNeedAttention"),
      clvTableBody: document.getElementById("clvTableBody"),
      clvTableNote: document.getElementById("clvTableNote"),
      clvPagination: document.getElementById("clvPagination"),
      financePage: document.getElementById("finance-page"),
      adminMarketplacePage: document.getElementById("admin-marketplace-page"),
      adminMarketplaceStatus: document.getElementById("adminMarketplaceStatus"),
      adminMarketplaceStartDate: document.getElementById("adminMarketplaceStartDate"),
      adminMarketplaceEndDate: document.getElementById("adminMarketplaceEndDate"),
      adminMarketplacePlatformFilter: document.getElementById("adminMarketplacePlatformFilter"),
      adminMarketplaceStoreFilter: document.getElementById("adminMarketplaceStoreFilter"),
      applyAdminMarketplaceFilter: document.getElementById("applyAdminMarketplaceFilter"),
      adminMarketplaceQuickFilters: document.getElementById("adminMarketplaceQuickFilters"),
      openAdminMarketplaceInput: document.getElementById("openAdminMarketplaceInput"),
      adminMarketplaceInputModal: document.getElementById("adminMarketplaceInputModal"),
      adminMarketplaceInputForm: document.getElementById("adminMarketplaceInputForm"),
      closeAdminMarketplaceInput: document.getElementById("closeAdminMarketplaceInput"),
      nextAdminMarketplaceInput: document.getElementById("nextAdminMarketplaceInput"),
      backAdminMarketplaceInput: document.getElementById("backAdminMarketplaceInput"),
      adminMarketplaceStepOne: document.getElementById("adminMarketplaceStepOne"),
      adminMarketplaceStepTwo: document.getElementById("adminMarketplaceStepTwo"),
      adminMarketplaceDateInput: document.getElementById("adminMarketplaceDateInput"),
      adminMarketplacePlatformInput: document.getElementById("adminMarketplacePlatformInput"),
      adminMarketplaceStoreInput: document.getElementById("adminMarketplaceStoreInput"),
      adminMarketplaceDynamicFields: document.getElementById("adminMarketplaceDynamicFields"),
      adminMarketplacePlatformCount: document.getElementById("adminMarketplacePlatformCount"),
      adminMarketplaceStoreCount: document.getElementById("adminMarketplaceStoreCount"),
      adminMarketplaceRowCount: document.getElementById("adminMarketplaceRowCount"),
      adminShopeeBody: document.getElementById("adminShopeeBody"),
      adminTiktokBody: document.getElementById("adminTiktokBody"),
      dashboardPage: document.getElementById("dashboard-page"),
      comingTitle: document.getElementById("comingTitle"),
      productStartDate: document.getElementById("productStartDate"),
      productEndDate: document.getElementById("productEndDate"),
      productSelect: document.getElementById("productSelect"),
      productApplyBtn: document.getElementById("productApplyBtn"),
      productStatus: document.getElementById("productStatus"),
      productKpiGrid: document.getElementById("productKpiGrid"),
      productWeeklyChart: document.getElementById("productWeeklyChart"),
      productParetoChart: document.getElementById("productParetoChart"),
      productTableBody: document.getElementById("productTableBody"),
      productWeeklyNote: document.getElementById("productWeeklyNote"),
      productTableNote: document.getElementById("productTableNote"),
      produkUtamaMonth: document.getElementById("produkUtamaMonth"),
      produkUtamaFilter: document.getElementById("produkUtamaFilter"),
      produkUtamaApplyBtn: document.getElementById("produkUtamaApplyBtn"),
      produkUtamaBody: document.getElementById("produkUtamaBody"),
      produkUtamaNote: document.getElementById("produkUtamaNote"),
      // Target Cards Elements
      monthlyTargetInput: document.getElementById("monthlyTargetInput"),
      saveMonthlyTarget: document.getElementById("saveMonthlyTarget"),
      monthlyRevenueAchieved: document.getElementById("monthlyRevenueAchieved"),
      monthlyProgressPercent: document.getElementById("monthlyProgressPercent"),
      monthlyProgressFill: document.getElementById("monthlyProgressFill"),
      monthlyTargetDisplay: document.getElementById("monthlyTargetDisplay"),
      weeklyRevenueAchieved: document.getElementById("weeklyRevenueAchieved"),
      weeklyProgressPercent: document.getElementById("weeklyProgressPercent"),
      weeklyProgressFill: document.getElementById("weeklyProgressFill"),
      weeklyTargetDisplay: document.getElementById("weeklyTargetDisplay")
    };

    const ratioEls = {
      new: [document.getElementById("newRatio"), document.getElementById("newBar"), document.getElementById("newAmount")],
      repeat: [document.getElementById("repeatRatio"), document.getElementById("repeatBar"), document.getElementById("repeatAmount")],
      shopee: [document.getElementById("shopeeRatio"), document.getElementById("shopeeBar"), document.getElementById("shopeeAmount")],
      tiktok: [document.getElementById("tiktokRatio"), document.getElementById("tiktokBar"), document.getElementById("tiktokAmount")]
    };

    let allRows = [];
    let apiProductRankings = [];
    let productRankModalTrigger = null;
    let chartPoints = [];
    let hoveredPoint = -1;
    let hoveredAdvertiserPoint = -1;
    let externalBudgetInputs = [];
    let externalCsReportInputs = [];
    let externalShopeeBudgetInputs = [];
    let externalTiktokBudgetInputs = [];
    let adminShopeeSummaryRows = [];
    let adminTiktokSummaryRows = [];
    let weeklyProposalRows = [];
    let weeklyProposalSeed = "";
    let weeklyProposalLockedPeriod = null; // Store locked period key (e.g., "2026-07-01|2026-07-07")
    let lastLoadedProposalPeriodKey = null; // Guards against reloading (and clobbering edits) mid-session
    let activePage = "dashboard";
    let resizeRenderTimer = 0;
    let supportDataLoaded = false;
    let supportDataLoading = false;
    let coreDataLoading = false;
    let loadedRangeStart = null;
    let loadedRangeEnd = null;
    let advertiserBudgetInputs = [];
    let csReportInputs = [];
    let shopeeBudgetInputs = [];
    let tiktokBudgetInputs = [];
    let editingBudgetingId = "";
    let editingCsReportId = "";
    let editingShopeeBudgetId = "";
    let editingTiktokBudgetId = "";
    const BUDGETING_STORAGE_KEY = "niagakaraAdvertiserBudgetingInputs";
    const CS_REPORT_STORAGE_KEY = "niagakaraCsReportInputs";
    const SHOPEE_BUDGET_STORAGE_KEY = "niagakaraShopeeBudgetInputs";
    const TIKTOK_BUDGET_STORAGE_KEY = "niagakaraTiktokBudgetInputs";

    // ========== ESTIMASI PAM (TIKTOKSHOP) ==========
    // Spreadsheet + Apps Script Web App KHUSUS fitur ini — terpisah dari
    // SYNC_WEB_APP_URL yang dipakai MonthlyTargets/WeeklyProposals. Isi 2
    // konstanta di bawah setelah spreadsheet & Apps Script-nya di-deploy
    // (lihat file Code.gs yang dikirim terpisah beserta panduan setup-nya).
    const TIKTOK_PAM_SHEET_ID = "1-k5dgjNbuezaYqcSpcK2p84M_sQjYd_TQBP5QNs2SUQ"; // ID spreadsheet "Estimasi PAM Tiktokshop" (dari URL sheet-nya)
    const TIKTOK_PAM_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzVyatC50FAb3mJxC2CdKaxi1gc1uwMF_m76ctIjzyW7KqcsIz4vpao1HmeB3c0UFXa/exec"; // URL Web App hasil deploy Code.gs punya spreadsheet di atas
    const TIKTOK_PAM_CAC_SHEET_NAME = "PamCacDaily";
    const TIKTOK_PAM_SETTINGS_SHEET_NAME = "PamSettings";
    const TIKTOK_PAM_CAC_STORAGE_KEY = "niagakaraTiktokPamCacByDate";
    const TIKTOK_PAM_SETTINGS_STORAGE_KEY = "niagakaraTiktokPamSettings";
    const TIKTOK_PAM_DEFAULT_SETTINGS = { hpp: 47, admin: 15, affiliate: 8 };
    let tiktokPamCacByDate = {};
    let tiktokPamSettings = { ...TIKTOK_PAM_DEFAULT_SETTINGS };
    // false = kolom CAC tampil sebagai teks (klik "Edit CAC" dulu buat ubah);
    // true = kolom CAC jadi <input> yang bisa diedit, sampai "Simpan CAC"/"Batal" diklik.
    let tiktokPamEditMode = false;

    const SHOPEE_BUDGET_PRODUCTS = [
      "Vitameal", "Waji", "Eyebost", "Eyebost Pro", "Vitasma", "Vitummy", "Bruv"
    ];

    function currency(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
      }).format(value || 0);
    }

    function percent(value) {
      if (!Number.isFinite(value)) return "0%";
      return `${value >= 0 ? "" : "-"}${Math.abs(value).toFixed(1)}%`;
    }

    function roas(value) {
      if (!Number.isFinite(value)) return "0.00x";
      return `${value.toFixed(2)}x`;
    }

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function toInputDate(date) {
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
    }

    function dateKey(date) {
      return toInputDate(date);
    }

    function startOfDay(date) {
      return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    function addDays(date, days) {
      const next = new Date(date);
      next.setDate(next.getDate() + days);
      return next;
    }

    function addMonths(date, months) {
      const next = new Date(date);
      next.setMonth(next.getMonth() + months);
      return next;
    }

    function parseMoney(raw) {
      if (raw === null || raw === undefined || raw === "") return 0;
      if (typeof raw === "number") return raw;
      let normalized = String(raw).replace(/[^\d,.-]/g, "");
      const hasComma = normalized.includes(",");
      const hasDot = normalized.includes(".");
      if (hasComma && hasDot) {
        normalized = normalized.replace(/\./g, "").replace(",", ".");
      } else if (hasDot && /^\-?\d{1,3}(\.\d{3})+$/.test(normalized)) {
        normalized = normalized.replace(/\./g, "");
      } else if (hasComma && /^\-?\d{1,3}(,\d{3})+$/.test(normalized)) {
        normalized = normalized.replace(/,/g, "");
      } else if (hasComma) {
        normalized = normalized.replace(",", ".");
      }
      const value = Number(normalized);
      return Number.isFinite(value) ? value : 0;
    }

    function normalizePlainNumberInput(input) {
      const cleaned = String(input.value || "").replace(/[^\d]/g, "");
      if (input.value !== cleaned) input.value = cleaned;
    }

    function isAdvertiserLabel(value) {
      const normalized = normalizeCompare(value);
      return normalized.startsWith("adv ") || normalized.startsWith("adv.");
    }

    function isBudgetPlatformLabel(value) {
      const normalized = normalizeCompare(value);
      return ["meta", "meta interaksi wa", "meta interaksi bx", "tiktok", "google"].includes(normalized);
    }

    function isBudgetProductLabel(value) {
      const text = cleanLabel(value, "");
      const normalized = normalizeCompare(text);
      if (!text || normalized === "-" || normalized === "tanpa produk" || isAdvertiserLabel(text) || isBudgetPlatformLabel(text)) return false;
      if (/^[\d.,\s]+$/.test(text)) return false;
      return text.length > 2;
    }

    function readBudgetingRowByLayout(row, index, sourceName, layout) {
      const date = parseDateValue(getField(row, layout.date));
      const platform = layout.platform ? cleanLabel(getField(row, layout.platform), "") : "Meta";
      const advertiser = cleanLabel(getField(row, layout.advertiser), "");
      const product = canonicalProductName(cleanLabel(getField(row, layout.product), ""));
      if (!date || !isBudgetPlatformLabel(platform) || !isAdvertiserLabel(advertiser) || !isBudgetProductLabel(product)) return null;
      const budget = parseMoney(getField(row, layout.budget));
      const impressions = parseMoney(getField(row, layout.impressions));
      const leadDashboard = parseMoney(getField(row, layout.leadDashboard));
      const inputId = cleanLabel(getField(row, ["Input ID", "ID Input", "ID"]), "");
      return {
        id: inputId || `sheet-${sourceName}-${dateKey(date)}-${index}`,
        date: dateKey(date),
        platform,
        advertiser,
        product,
        budget,
        impressions,
        leadDashboard,
        source: sourceName,
        editable: Boolean(inputId)
      };
    }

    function normalizeBudgetingRows(rows, sourceName) {
      const layouts = [
        {
          date: ["Tanggal", "Date", "Tanggal Iklan", "Tanggal Budget"],
          platform: ["Platform", "Platform Iklan", "Media", "Channel Iklan"],
          advertiser: ["Nama Advertiser", "Advertiser", "Adv", "Nama Adv"],
          product: ["Produk", "Product", "Nama Produk", "ProductName"],
          budget: ["Budget Iklan", "Budget", "Nominal Budget", "Spend", "Biaya Iklan"],
          impressions: ["Impresi", "Impression", "Impressions", "Jumlah Impresi"],
          leadDashboard: ["Lead Dashboard", "Lead", "Leads", "Lead Dashgo", "Dashboard Lead"]
        },
        { date: ["A"], platform: ["B"], advertiser: ["C"], product: ["D"], budget: ["E"], impressions: ["F"], leadDashboard: ["G"] },
        { date: ["B"], platform: ["C"], advertiser: ["D"], product: ["E"], budget: ["F"], impressions: ["G"], leadDashboard: ["H"] },
        { date: ["A"], platform: ["C"], advertiser: ["D"], product: ["E"], budget: ["F"], impressions: ["G"], leadDashboard: ["H"] },
        { date: ["B"], platform: ["D"], advertiser: ["E"], product: ["F"], budget: ["G"], impressions: ["H"], leadDashboard: ["I"] },
        { date: ["A"], platform: null, advertiser: ["B"], product: ["C"], budget: ["D"], impressions: ["E"], leadDashboard: ["F"] },
        { date: ["B"], platform: null, advertiser: ["C"], product: ["D"], budget: ["E"], impressions: ["F"], leadDashboard: ["G"] }
      ];
      return rows.map((row, index) => {
        for (const layout of layouts) {
          const parsed = readBudgetingRowByLayout(row, index, sourceName, layout);
          if (parsed) return parsed;
        }
        return null;
      }).filter(Boolean);
    }

    function normalizeCsReportRows(rows, sourceName) {
      return rows.map((row, index) => {
        const date = parseDateValue(getField(row, [
          "Tanggal", "Date", "Tanggal Laporan", "Tanggal Input", "A", "B", "Column 1", "Column 2"
        ]));
        const cs = normalizeStaffName(getField(row, [
          "Nama CS", "CS", "Customer Service", "Nama Customer Service", "B", "C", "Column 2", "Column 3"
        ]), "");
        const advertiser = cleanLabel(getField(row, [
          "Nama Adv", "Nama Advertiser", "Advertiser", "Adv", "C", "D", "Column 3", "Column 4"
        ]), "");
        const platform = cleanLabel(getField(row, [
          "Platform", "Platform Iklan", "Media", "Channel Iklan", "D", "E", "Column 4", "Column 5"
        ]), "Meta");
        const product = cleanLabel(getField(row, [
          "Nama Produk", "Produk", "Product", "ProductName", "E", "F", "Column 5", "Column 6"
        ]), "");
        const leadCs = parseMoney(getField(row, [
          "Lead CS", "Lead", "Leads", "Jumlah Lead CS", "F", "G", "Column 6", "Column 7"
        ]));
        const inputId = cleanLabel(getField(row, ["Input ID", "ID Input", "ID"]), "");
        return {
          id: inputId || `cs-sheet-${sourceName}-${date ? dateKey(date) : "blank"}-${index}`,
          date: date ? dateKey(date) : "",
          cs,
          advertiser,
          platform,
          product,
          leadCs,
          source: sourceName,
          editable: Boolean(inputId)
        };
      }).filter(row => row.date && row.cs && row.product);
    }

    function productKey(name) {
      return String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "");
    }

    function emptyShopeeProductMetrics() {
      return Object.fromEntries(SHOPEE_BUDGET_PRODUCTS.map(product => [product, {
        budget: 0,
        impressions: 0,
        clicks: 0
      }]));
    }

    function shopeeProductMetric(item, product, field) {
      return item.products?.[product]?.[field] || 0;
    }

    function totalShopeeProductMetric(item, field) {
      return SHOPEE_BUDGET_PRODUCTS.reduce((total, product) => total + shopeeProductMetric(item, product, field), 0);
    }

    function totalShopeeBudget(item) {
      return (item.storeAds || 0) + totalShopeeProductMetric(item, "budget");
    }

    function normalizeShopeeBudgetRows(rows, sourceName) {
      return rows.map((row, index) => {
        const date = parseDateValue(getField(row, [
          "Tanggal", "Date", "Tanggal Iklan", "Tanggal Budget", "A", "B", "Column 1", "Column 2"
        ]));
        const advertiser = cleanLabel(getField(row, [
          "Nama Advertiser", "Advertiser", "Nama Adv", "Adv", "B", "C", "Column 2", "Column 3"
        ]), "");
        const store = cleanLabel(getField(row, [
          "Toko Shopee", "Toko", "Nama Toko", "Store", "Shop", "C", "D", "Column 3", "Column 4"
        ]), "");
        const storeAds = parseMoney(getField(row, [
          "Iklan Toko", "Budget Toko", "Budget Iklan Toko", "D", "E", "Column 4", "Column 5"
        ]));
        const storeRevenue = parseMoney(getField(row, [
          "Omset Toko", "Omset", "Revenue Toko", "E", "F", "Column 5", "Column 6"
        ]));
        const products = emptyShopeeProductMetrics();
        SHOPEE_BUDGET_PRODUCTS.forEach(product => {
          products[product] = {
            budget: parseMoney(getField(row, [
              `Budget ${product}`, `${product} Budget`, `Budget Produk ${product}`, `${product} Ads`
            ])),
            impressions: parseMoney(getField(row, [
              `Impresi ${product}`, `Impresi (Dilihat) ${product}`, `Dilihat ${product}`, `${product} Impresi`, `${product} Dilihat`
            ])),
            clicks: parseMoney(getField(row, [
              `Klik ${product}`, `Klik (Pengunjung) ${product}`, `Pengunjung ${product}`, `${product} Klik`, `${product} Pengunjung`
            ]))
          };
        });
        const inputId = cleanLabel(getField(row, ["Input ID", "ID Input", "ID"]), "");
        return {
          id: inputId || `shopee-sheet-${sourceName}-${date ? dateKey(date) : "blank"}-${index}`,
          date: date ? dateKey(date) : "",
          advertiser,
          store,
          storeAds,
          storeRevenue,
          products,
          source: sourceName,
          editable: Boolean(inputId)
        };
      }).filter(row => row.date && row.store);
    }

    function normalizeTiktokBudgetRows(rows, sourceName) {
      return rows.map((row, index) => {
        const date = parseDateValue(getField(row, [
          "Tanggal", "Date", "Tanggal Iklan", "Tanggal Budget", "A", "B", "Column 1", "Column 2"
        ]));
        const advertiser = cleanLabel(getField(row, [
          "Nama Advertiser", "Advertiser", "Nama Adv", "Adv", "B", "C", "Column 2", "Column 3"
        ]), "");
        const store = cleanLabel(getField(row, [
          "Toko Tiktokshop", "Toko TikTokshop", "Toko", "Nama Toko", "Store", "Shop", "C", "D", "Column 3", "Column 4"
        ]), "");
        const budget = parseMoney(getField(row, [
          "Budget Iklan Tiktokshop", "Budget Tiktokshop", "Budget Iklan", "Budget", "D", "E", "Column 4", "Column 5"
        ]));
        const dashboardRevenue = parseMoney(getField(row, [
          "Omset Dashboard", "Omset Dashboard Tiktokshop", "Dashboard Revenue", "Omset", "F", "Column 6"
        ]));
        const impressions = parseMoney(getField(row, [
          "Impresi Tiktokshop", "Impresi", "Impressions", "G", "Column 7"
        ]));
        const leadDashboard = parseMoney(getField(row, [
          "Lead Dashboard", "Lead Dashboard Tiktokshop", "Lead", "Leads", "H", "Column 8"
        ]));
        const inputId = cleanLabel(getField(row, ["Input ID", "ID Input", "ID"]), "");
        return {
          id: inputId || `tiktok-sheet-${sourceName}-${date ? dateKey(date) : "blank"}-${index}`,
          date: date ? dateKey(date) : "",
          advertiser,
          store,
          budget,
          dashboardRevenue,
          impressions,
          leadDashboard,
          source: sourceName,
          editable: Boolean(inputId)
        };
      }).filter(row => row.date && row.store);
    }

    function normalizeAdminShopeeRows(rows) {
      return rows.map((row, index) => {
        const date = parseDateValue(getField(row, ["Tanggal", "Date", "A", "Column 1"]));
        const store = cleanLabel(getField(row, ["Toko", "Toko Shopee", "Nama Toko", "Store", "B", "Column 2"]), "");
        const subtotalPesanan = parseMoney(getField(row, ["Subtotal Pesanan", "Subtotal Order", "Revenue", "C", "Column 3"]));
        const voucher = parseMoney(getField(row, ["Voucher & Potongan Harga", "Voucher dan Potongan Harga", "Voucher", "Potongan Harga", "D", "Column 4"]));
        const subtotalOngkir = parseMoney(getField(row, ["Subtotal Ongkir", "Ongkir", "Shipping", "Shipping Fee", "E", "Column 5"]));
        const biayaLainnya = parseMoney(getField(row, ["Biaya Lainnya", "Biaya Lain", "Other Fee", "F", "Column 6"]));
        const biayaGratisOngkirXtra = parseMoney(getField(row, ["Biaya Gratis Ongkir XTRA", "Gratis Ongkir XTRA", "G", "Column 7"]));
        const biayaPlatform = parseMoney(getField(row, ["Biaya Platform", "Platform Fee", "I", "Column 9"]));
        const biayaLayanan = parseMoney(getField(row, ["Biaya Layanan", "Service Fee", "J", "Column 10"]));
        const biayaPromosi = parseMoney(getField(row, ["Biaya Promosi", "Promotion Fee", "K", "Column 11"]));
        const subtotalBiayaLayananTambahan = parseMoney(getField(row, ["Subtotal Biaya Layanan Tambahan", "L", "Column 12"]));
        const pajak = parseMoney(getField(row, ["Pajak", "Tax", "M", "Column 13"]));
        const biayaAms = parseMoney(getField(row, ["Biaya AMS", "AMS", "P", "Column 16"]));
        const biayaLiveExtra = parseMoney(getField(row, ["Biaya Live Extra", "Live Extra", "Q", "Column 17"]));
        const affiliateFreeSampleShippingFee = parseMoney(getField(row, ["Affiliate Free Sample Shipping Fee", "Free Sample Shipping Fee", "Affiliate Free Sample", "R", "Column 18"]));
        const adjustmentReturn = parseMoney(getField(row, ["Penyesuaian saldo pengembalian barang/dana setelah dana dilepaskan", "Penyesuaian Pengembalian Barang/Dana", "Penyesuaian Saldo Pengembalian", "S", "Column 19"]));
        const adjustmentPremium = parseMoney(getField(row, ["Penyesuaian Saldo Penjual untuk Biaya Premi", "Penyesuaian Biaya Premi", "Biaya Premi", "T", "Column 20"]));
        // Total Penghasilan & Admin (PDF) dibaca langsung dari sheet sumber (bukan dihitung ulang),
        // karena sejak data Agustus 2026 Shopee menambahkan komponen biaya baru (Biaya Platform,
        // Biaya Layanan, Biaya Promosi, Pajak, Biaya Gratis Ongkir XTRA) sehingga rumus lama
        // (Subtotal Pesanan - Voucher - Subtotal Ongkir - Biaya Lainnya) sudah tidak sesuai lagi
        // dengan nilai di sheet "Admin Shopee". Rumus lama dipakai hanya sebagai fallback.
        const totalPenghasilanRaw = getField(row, ["Total Penghasilan", "N", "Column 14"]);
        const totalPenghasilanFallback = subtotalPesanan - voucher - subtotalOngkir - biayaLainnya - biayaGratisOngkirXtra - biayaPlatform - biayaLayanan - biayaPromosi - subtotalBiayaLayananTambahan - pajak;
        const totalPenghasilan = hasFieldValue(totalPenghasilanRaw) ? parseMoney(totalPenghasilanRaw) : totalPenghasilanFallback;
        const adminPdfRaw = getField(row, ["Admin (PDF)", "Admin PDF", "O", "Column 15"]);
        const adminPdf = hasFieldValue(adminPdfRaw) ? parseMoney(adminPdfRaw) : (subtotalPesanan - totalPenghasilan);
        const adminExcel = biayaAms + biayaLiveExtra + affiliateFreeSampleShippingFee + adjustmentReturn + adjustmentPremium;
        const totalAdmin = adminPdf + adminExcel;
        return {
          id: `admin-shopee-${date ? dateKey(date) : "blank"}-${index}`,
          date,
          store,
          subtotalPesanan,
          voucher,
          subtotalOngkir,
          biayaGratisOngkirXtra,
          biayaLainnya,
          biayaPlatform,
          biayaLayanan,
          biayaPromosi,
          subtotalBiayaLayananTambahan,
          pajak,
          totalPenghasilan,
          adminPdf,
          biayaAms,
          biayaLiveExtra,
          affiliateFreeSampleShippingFee,
          adjustmentReturn,
          adjustmentPremium,
          adminExcel,
          totalAdmin
        };
      }).filter(row => row.date && row.store);
    }

    function normalizeAdminTiktokRows(rows) {
      return rows.map((row, index) => {
        const date = parseDateValue(getField(row, ["Tanggal", "Date", "A", "Column 1"]));
        const store = cleanLabel(getField(row, ["Toko", "Toko Tiktokshop", "Toko TikTokshop", "Nama Toko", "Store", "C", "Column 3"]), "");
        const revenue = parseMoney(getField(row, ["Revenue", "Omset", "Subtotal", "D", "Column 4"]));
        const platformFee = parseMoney(getField(row, ["Platform Fee", "Biaya Platform", "E", "Column 5"]));
        const shippingCost = parseMoney(getField(row, ["Shipping Cost", "Ongkir", "Biaya Ongkir", "F", "Column 6"]));
        const affiliateCommision = parseMoney(getField(row, ["Affiliate Commision", "Affiliate Commission", "Komisi Affiliate", "G", "Column 7"]));
        const affiliateStoreAds = parseMoney(getField(row, ["Komisi Iklan Toko afiliasi", "Komisi Iklan Toko Afiliasi", "Iklan Toko Afiliasi", "H", "Column 8"]));
        const dynamicCommision = parseMoney(getField(row, ["Dynamic Comission", "Dynamic Commision", "Dynamic Commission", "I", "Column 9"]));
        const exclusiveAccessFee = parseMoney(getField(row, ["Biaya akses keuntungan eksklusif", "Biaya Akses Keuntungan Eksklusif", "Exclusive Benefit Fee", "J", "Column 10"]));
        const cashbackFee = parseMoney(getField(row, ["Bonus Cashback Service Fee", "Cashback Service Fee", "K", "Column 11"]));
        const orderProcessingFee = parseMoney(getField(row, ["Order Processing Fee", "Processing Fee", "L", "Column 12"]));
        const totalBiayaAdmin = [
          platformFee,
          shippingCost,
          affiliateCommision,
          affiliateStoreAds,
          dynamicCommision,
          exclusiveAccessFee,
          cashbackFee,
          orderProcessingFee
        ].reduce((total, value) => total + Math.abs(value || 0), 0);
        const totalPendapatan = revenue - totalBiayaAdmin;
        return {
          id: `admin-tiktok-${date ? dateKey(date) : "blank"}-${index}`,
          date,
          store,
          revenue,
          platformFee,
          shippingCost,
          affiliateCommision,
          affiliateStoreAds,
          dynamicCommision,
          exclusiveAccessFee,
          cashbackFee,
          orderProcessingFee,
          totalBiayaAdmin,
          totalPendapatan
        };
      }).filter(row => row.date && row.store);
    }

    function parseDateValue(raw) {
      if (!raw) return null;
      if (raw instanceof Date && !Number.isNaN(raw)) return startOfDay(raw);
      if (typeof raw === "string") {
        const gviz = raw.match(/^Date\((\d+),(\d+),(\d+)/);
        if (gviz) return new Date(Number(gviz[1]), Number(gviz[2]), Number(gviz[3]));
        const clean = raw.trim();
        const parts = clean.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
        if (parts) {
          const year = parts[3].length === 2 ? Number(`20${parts[3]}`) : Number(parts[3]);
          return new Date(year, Number(parts[2]) - 1, Number(parts[1]));
        }
        const parsed = new Date(clean);
        if (!Number.isNaN(parsed)) return startOfDay(parsed);
      }
      return null;
    }

    function normalizeStatus(status) {
      return String(status || "").trim();
    }

    // Ambil nomor order / resi sebagai teks utuh (tanpa notasi ilmiah, tanpa digit hilang).
    function getIdText(row, names) {
      for (const name of names) {
        const formatted = row[`${name}__f`];
        if (hasFieldValue(formatted)) {
          const text = String(formatted).trim();
          return /^[\d.,\s]+$/.test(text) ? text.replace(/[^\d]/g, "") : text;
        }
      }
      const raw = getField(row, names);
      if (typeof raw === "number" && Number.isFinite(raw)) {
        return raw.toLocaleString("fullwide", { useGrouping: false, maximumFractionDigits: 0 });
      }
      return raw;
    }

    function getField(row, names) {
      const keys = Object.keys(row);
      for (const name of names) {
        if (hasFieldValue(row[name])) return row[name];
        const found = keys.find(key => normalizeFieldKey(key) === normalizeFieldKey(name));
        if (found && hasFieldValue(row[found])) return row[found];
      }
      return "";
    }

    function hasFieldValue(value) {
      return value !== undefined && value !== null && String(value).trim() !== "";
    }

    function normalizeFieldKey(value) {
      return String(value || "")
        .replace(/[_\-.]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
    }

    function cellValue(cell) {
      if (!cell) return "";
      if (cell.v !== undefined && cell.v !== null) return cell.v;
      if (cell.f !== undefined && cell.f !== null) return cell.f;
      return "";
    }

    const USE_MOCK_DASHBOARD = true;
    const MOCK_DASHBOARD_URL = "/api/v1/dashboard/data";
    const ADVERTISER_DASHBOARD_URL = "/api/v1/advertiser/dashboard";
    let mockDashboardPromise = null;
    let savedMonthlyTarget = null;
    let editingTargetMonth = null;
    let targetSavePending = false;
    let eridigmaDashboardRequest = 0;
    let advertiserDashboardRequest = 0;
    let advertiserApiLoaded = false;
    let advertiserApiBudgetRows = [];
    let advertiserApiOptions = { advertisers: [], products: [] };

    function setDailySummaryMessage(message) {
      document.getElementById("dailySummaryBody").innerHTML = '<tr><td colspan="10">' + escapeHtml(message) + '</td></tr>';
      document.getElementById("dailySummaryTotal").replaceChildren();
    }

    function renderDailySummary(rows) {
      if (!rows.length) {
        setDailySummaryMessage("Belum ada transaksi pada periode ini.");
        return;
      }

      function cells(label, row) {
        const amounts = [row.meta, row.shopee, row.tiktok].map(amount =>
          '<td class="summary-share">' + percent(percentRatio(amount, row.omset)) + '</td><td>' + currency(amount) + '</td>'
        ).join("");
        return '<tr><th scope="row">' + escapeHtml(label) + '</th><td>' + row.invoices.toLocaleString("id-ID") +
          '</td><td>' + row.quantity.toLocaleString("id-ID") + '</td>' + amounts + '<td class="summary-gross">' + currency(row.omset) + '</td></tr>';
      }

      const totals = {invoices:0, quantity:0, meta:0, shopee:0, tiktok:0, omset:0};
      const formatter = new Intl.DateTimeFormat("id-ID", {day:"numeric", month:"short", year:"numeric"});
      const body = [...rows].reverse().map(row => {
        for (const key of Object.keys(totals)) totals[key] += row[key];
        const [year, month, day] = row.date.split("-").map(Number);
        return cells(formatter.format(new Date(year, month - 1, day)), row);
      }).join("");
      document.getElementById("dailySummaryBody").innerHTML = body;
      document.getElementById("dailySummaryTotal").innerHTML = cells("Total periode", totals);
    }

    async function renderEridigmaDashboard(start, end) {
      const requestId = ++eridigmaDashboardRequest;
      const query = new URLSearchParams({
        from: dateKey(start),
        to: dateKey(end)
      });

      setDailySummaryMessage("Memuat transaksi…");
      try {
        const response = await fetch(`${MOCK_DASHBOARD_URL}?${query}`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`API dashboard merespons ${response.status}`);
        }

        const payload = await response.json();
        if (requestId !== eridigmaDashboardRequest) return;

        const { summary, platforms, statuses, rankings, insights, daily_trend: dailyTrend } = payload.data || {};
        const totalOrders = Number(summary?.total_orders || 0);
        const totalOmset = Number(summary?.gross_omset ?? summary?.omset ?? 0);
        const allTransactions = Number(payload.meta?.records_in_range || 0);

        els.grossOmset.textContent = currency(totalOmset);
        els.grossMeta.textContent = `${totalOrders.toLocaleString("id-ID")} transaksi semua status`;
        els.netOmset.textContent = currency(Number(summary?.net_omset || 0));
        els.totalOrder.textContent = totalOrders.toLocaleString("id-ID");
        els.aov.textContent = currency(Number(summary?.aov || 0));

        els.growthOmset.textContent = percent(Number(summary?.growth_omset || 0));
        els.growthMeta.textContent = `${currency(Number(summary?.previous_omset || 0))} pada periode sebelumnya`;
        els.dashboardBudget.textContent = currency(Number(summary?.ad_spend || 0));
        els.dashboardCac.textContent = percent(Number(summary?.cac || 0));
        els.dashboardRoas.textContent = roas(Number(summary?.roas || 0));
        els.projection.textContent = currency(Number(summary?.projection || 0));
        els.projectionMeta.textContent = summary?.monthly_target_source_available
          ? `Selisih target ${percent(Number(summary?.projection_target_difference || 0))} · Target ${currency(Number(summary?.target_revenue || 0))}`
          : "Target bulanan belum tersedia di database";

        const targetRevenue = Number(summary?.target_revenue || 0);
        const month = dateKey(start).slice(0, 7);
        if (month !== getActiveMonthKeyFromDashboard()) return;
        if (savedMonthlyTarget?.month !== month) {
          document.getElementById("monthlyTargetFeedback").textContent = "";
        }
        savedMonthlyTarget = {month, value: targetRevenue, shares: summary?.pareto};
        document.getElementById("monthlyTargetAmount").textContent = currency(targetRevenue);
        document.getElementById("editMonthlyTarget").disabled = targetSavePending;
        updateTargetProgress(
          Number(summary?.week_progress_omset || 0),
          Number(summary?.month_progress_omset || 0),
          targetRevenue,
        );

        const budgetNote = els.dashboardBudget.closest(".kpi")?.querySelector("small");
        if (budgetNote && !summary?.ad_spend_source_available) {
          budgetNote.textContent = "Data biaya iklan belum tersedia · dihitung Rp0";
        }

        const returnOrders = Number(summary?.return_orders ?? statuses?.find(status => status.name === "Return")?.count ?? 0);
        els.returnCount.textContent = returnOrders.toLocaleString("id-ID");

        renderDailySummary(payload.data.daily_summary || []);
        chartPoints = buildApiDailySeries(dailyTrend || [], start, end);
        drawChart();

        const platformElements = {
          Soscom: ratioEls.new,
          CRM: ratioEls.repeat,
          Shopee: ratioEls.shopee,
          Tiktokshop: ratioEls.tiktok
        };
        (platforms || []).forEach(platform => {
          const elements = platformElements[platform.name];
          if (!elements) return;
          const contribution = Number(platform.contribution || 0);
          elements[0].textContent = percent(contribution);
          elements[1].style.width = `${Math.min(100, Math.max(0, contribution))}%`;
          elements[2].textContent = currency(Number(platform.omset || 0));
        });

        els.statusRatios.innerHTML = (statuses || []).map(status => {
          const count = Number(status.count || 0);
          const share = Number(status.contribution || 0);
          return `
            <div class="ratio-item">
              <div class="ratio-top"><strong>${escapeHtml(status.name)}</strong><span>${percent(share)}</span></div>
              <div class="bar"><i class="${statusBarClass(status.name)}" style="width:${Math.min(100, Math.max(0, share))}%"></i></div>
              <div class="ratio-amount">${currency(Number(status.omset || 0))} <span aria-label="jumlah transaksi">· ${count.toLocaleString("id-ID")} transaksi</span></div>
            </div>
          `;
        }).join("") || `<div class="ratio-amount">Belum ada data status pada periode ini.</div>`;

        renderApiProductRanks(els.topProducts, rankings?.products || []);
        renderApiRankList(els.topAdvertisers, rankings?.advertisers || []);
        renderApiRankList(els.topCs, rankings?.cs || []);
        renderApiRankList(els.topCrm, rankings?.crm || []);
        renderApiStatusInsightCard(els.provinceInsights, insights?.province);
        renderApiStatusInsightCard(els.productStatusInsights, insights?.product);
        renderApiStatusInsightCard(els.expeditionInsights, insights?.expedition);

        els.sourceStatus.textContent = `${allTransactions.toLocaleString("id-ID")} transaksi dari API Eridigma · Sinkronisasi ${payload.meta?.last_synced_at || "belum tersedia"}`;
      } catch (error) {
        if (requestId !== eridigmaDashboardRequest) return;
        setDailySummaryMessage("Ringkasan transaksi gagal dimuat. Gunakan Refresh Data untuk mencoba lagi.");
        console.error("Gagal memuat data dashboard Eridigma:", error);
        els.sourceStatus.textContent = `Data API Eridigma gagal dimuat: ${error.message}`;
      }
    }

    async function loadMockDashboardData(force = false) {
      if (force || !mockDashboardPromise) {
        mockDashboardPromise = fetch(`${MOCK_DASHBOARD_URL}?t=${Date.now()}`, { cache: "no-store" })
          .then(res => {
            if (!res.ok) throw new Error(`Gagal memuat mock data (${res.status})`);
            return res.json();
          });
      }
      return mockDashboardPromise;
    }

    function filterMockRowsByDateQuery(rows, queryText, dateField) {
      const match = String(queryText || "").match(/date '(\d{4}-\d{2}-\d{2})'.*date '(\d{4}-\d{2}-\d{2})'/i);
      if (!match) return rows;
      const [, startStr, endStr] = match;
      return rows.filter(row => {
        const raw = String(row?.[dateField] || "").slice(0, 10);
        if (!raw) return false;
        return raw >= startStr && raw <= endStr;
      });
    }

    function resolveMockDatasetKey(id, sheetName) {
      if (id === SHEETS.webot.id && sheetName === SHEETS.webot.sheet) return { key: "webot", dateField: "Date" };
      if (id === SHEETS.marketplace.id && sheetName === SHEETS.marketplace.sheet) return { key: "marketplace", dateField: "Order_Date" };
      if (id === SHEETS.advertiserResult.id && sheetName === SHEETS.advertiserResult.sheet) return { key: "advertiser_result" };
      if (id === SHEETS.advertiserBudget.id && sheetName === SHEETS.advertiserBudget.sheet) return { key: "advertiser_budget" };
      if (id === SHEETS.shopeeResultMp.id && sheetName === SHEETS.shopeeResultMp.sheet) return { key: "shopee_result" };
      if (id === SHEETS.tiktokResult.id && sheetName === SHEETS.tiktokResult.sheet) return { key: "tiktok_result" };
      if (id === SHEETS.csResult.id && sheetName === SHEETS.csResult.sheet) return { key: "cs_result" };
      if (id === SHEETS.csReport.id && sheetName === SHEETS.csReport.sheet) return { key: "cs_report" };
      if (id === SHEETS.adminShopeeSummary.id && sheetName === SHEETS.adminShopeeSummary.sheet) return { key: "admin_shopee" };
      if (id === SHEETS.adminTiktokSummary.id && sheetName === SHEETS.adminTiktokSummary.sheet) return { key: "admin_tiktok" };
      return null;
    }

    function loadGoogleSheet(id, sheetName, queryText = "select *") {
      if (USE_MOCK_DASHBOARD) {
        return loadMockDashboardData().then(mockData => {
          const datasets = mockData?.datasets || {};
          const mapping = resolveMockDatasetKey(id, sheetName);
          if (!mapping) return [];
          const rows = Array.isArray(datasets[mapping.key]) ? datasets[mapping.key].map(item => ({ ...item })) : [];
          return mapping.dateField ? filterMockRowsByDateQuery(rows, queryText, mapping.dateField) : rows;
        });
      }
      return new Promise((resolve, reject) => {
        const callback = `sheetCallback_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
        const script = document.createElement("script");
        const selectedColumns = parseSelectedColumns(queryText);
        const timeout = window.setTimeout(() => {
          cleanup();
          reject(new Error("Google Sheet terlalu lama merespons"));
        }, 120000);

        function cleanup() {
          window.clearTimeout(timeout);
          delete window[callback];
          script.remove();
        }

        window[callback] = (payload) => {
          cleanup();
          if (!payload || payload.status === "error") {
            reject(new Error(payload?.errors?.[0]?.detailed_message || "Google Sheet tidak bisa dibaca"));
            return;
          }
          const cols = (payload.table.cols || []).map((col, index) => ({
            label: col.label || "",
            id: col.id || "",
            fallback: `Column ${index + 1}`
          }));
          const rows = (payload.table.rows || []).map(row => {
            const item = {};
            cols.forEach((col, index) => {
              const value = cellValue(row.c[index]);
              const formattedValue = row.c[index]?.f ?? "";
              const explicitColumn = selectedColumns[index] || columnLetter(index + 1);
              [col.label, col.id, col.fallback, explicitColumn, `__col_${index + 1}`].filter(Boolean).forEach(key => item[key] = value);
              if (formattedValue) item[`__formatted_col_${index + 1}`] = formattedValue;
              if (formattedValue && typeof value === "number" && Math.abs(value) >= 1e10) {
                [col.label, col.id, explicitColumn].filter(Boolean).forEach(key => item[`${key}__f`] = formattedValue);
              }
            });
            return item;
          });
          resolve(rows);
        };

        const query = encodeURIComponent(queryText);
        script.src = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?sheet=${encodeURIComponent(sheetName)}&headers=1&tq=${query}&tqx=out:json;responseHandler:${callback}&cache=${Date.now()}`;
        script.onerror = () => {
          cleanup();
          reject(new Error("Koneksi ke Google Sheet gagal"));
        };
        document.head.appendChild(script);
      });
    }

    function rangeQuery(baseQuery, dateColumn, start, end) {
      return `${baseQuery} where ${dateColumn} >= date '${dateKey(start)}' and ${dateColumn} <= date '${dateKey(end)}'`;
    }

    function settledRows(result) {
      return result.status === "fulfilled" ? result.value : [];
    }

    function parseSelectedColumns(queryText) {
      const match = String(queryText || "").match(/select\s+(.+?)(?:\s+where|\s+group|\s+order|\s+limit|$)/i);
      if (!match || match[1].trim() === "*") return [];
      return match[1].split(",").map(item => item.trim().replace(/`/g, "").toUpperCase());
    }

    function columnLetter(number) {
      let text = "";
      let current = number;
      while (current > 0) {
        const mod = (current - 1) % 26;
        text = String.fromCharCode(65 + mod) + text;
        current = Math.floor((current - mod) / 26);
      }
      return text;
    }

    function normalizeWebot(rows) {
      return rows.map(row => {
        const status = normalizeStatus(getField(row, ["Status", WEBOT_COLUMNS.status]));
        const customerType = getField(row, ["Type Customer", "Type Transaksi", WEBOT_COLUMNS.transactionType]) || "-";
        const phoneRaw = getField(row, ["__formatted_col_14", "Customer Phone Number", WEBOT_COLUMNS.customerPhone, "Column 14", "__col_14", "Customer Phone", "Phone Number"]);
        return {
          source: "Webot",
          orderId: cleanLabel(getIdText(row, ["Order Number", "invoice_number", WEBOT_COLUMNS.orderNumber]), ""),
          resi: cleanLabel(getIdText(row, ["Awb", "AWB", "Nomor Resi", "No Resi", "Resi", WEBOT_COLUMNS.awb, "Column 13"]), "-"),
          date: parseDateValue(getField(row, ["Date", WEBOT_COLUMNS.date])),
          returnDate: parseDateValue(getField(row, [WEBOT_COLUMNS.completionDate])),
          revenue: parseMoney(getField(row, ["Total Perline", WEBOT_COLUMNS.totalPerline])),
          status,
          channel: cleanLabel(getField(row, ["Kanal", "kanal", WEBOT_COLUMNS.channel]), "Tanpa kanal"),
          platformAdvertiser: cleanLabel(getField(row, ["Platform Adv", "Platform Advertiser", WEBOT_COLUMNS.platformAdvertiser]), "Tanpa platform"),
          type: normalizeCustomerType(customerType),
          product: cleanLabel(getField(row, ["ProductName", "Product Name", "name_produk", WEBOT_COLUMNS.productName]), "Tanpa produk"),
          quantity: parseMoney(getField(row, ["Quantity", "quantity", WEBOT_COLUMNS.quantity])),
          returnCost: parseMoney(getField(row, ["Ongkir", "ongkir", WEBOT_COLUMNS.returnCost])),
          trackingCost: parseMoney(getField(row, ["Total Ongkir", "Ongkir Tracking", "Ongkir Customer", WEBOT_COLUMNS.totalShipping, "Column 29"])),
          closing: parseMoney(getField(row, ["Closing", "closing", WEBOT_COLUMNS.closing])),
          province: extractProvince(getField(row, ["Provinsi", "provinsi", "Billing Address"])),
          expedition: cleanExpedition(getField(row, ["Ekspedisi", "ship_via", "Ship Via", WEBOT_COLUMNS.expedition])),
          advertiser: cleanLabel(getField(row, ["Adv", "Advertiser", "adv", WEBOT_COLUMNS.advertiser]), "Tanpa advertiser"),
          cs: normalizeStaffName(getField(row, ["Nama CS", "name_cs", "CS", WEBOT_COLUMNS.csName]), "Tanpa CS"),
          customerPhoneRaw: cleanLabel(phoneRaw, ""),
          customerPhone: cleanPhone(phoneRaw),
          customerName: cleanLabel(getField(row, ["Customer Display Name", "Nama Customer", "Customer Name", "Nama Penerima", WEBOT_COLUMNS.customerName, "Column 15"]), "Tanpa nama"),
          valid: !EXCLUDED_WEBOT_STATUS.has(status.toLowerCase())
        };
      }).filter(row => row.date && row.revenue > 0 && row.valid);
    }

    function cleanLabel(raw, fallback) {
      const value = String(raw || "").trim();
      return value && value !== "-" ? value : fallback;
    }

    function canonicalProductName(raw) {
      const value = cleanLabel(raw, "Tanpa produk");
      const normalized = normalizeCompare(value).replace(/\s+/g, " ");
      if (normalized.includes("you & milk diabalance") && normalized.includes("200 gr")) {
        return "You & Milk Diabalance 200 gr";
      }
      return value;
    }

    function cleanPhone(raw) {
      const digits = String(raw || "").replace(/[^\d]/g, "");
      if (!digits) return "";
      if (digits.startsWith("62")) return digits;
      if (digits.startsWith("0")) return `62${digits.slice(1)}`;
      return digits;
    }

    function normalizeStaffName(raw, fallback) {
      const cleaned = cleanLabel(raw, fallback).replace(/\./g, " ").replace(/\s+/g, " ").trim();
      if (/^cs\b/i.test(cleaned)) return cleaned.replace(/^cs\b/i, "CS");
      if (/^crm\b/i.test(cleaned)) return cleaned.replace(/^crm\b/i, "CRM");
      return cleaned;
    }

    // Daftar 38 provinsi + variasi penulisan, dipakai untuk ambil nama provinsi saja dari billing address.
    const PROVINCE_LIST = [
      ["Aceh", ["aceh", "nanggroe aceh darussalam"]],
      ["Sumatera Utara", ["sumatera utara", "sumatra utara", "sumut"]],
      ["Sumatera Barat", ["sumatera barat", "sumatra barat", "sumbar"]],
      ["Riau", ["riau"]],
      ["Kepulauan Riau", ["kepulauan riau", "kep riau", "kepri"]],
      ["Jambi", ["jambi"]],
      ["Sumatera Selatan", ["sumatera selatan", "sumatra selatan", "sumsel"]],
      ["Kepulauan Bangka Belitung", ["kepulauan bangka belitung", "bangka belitung", "babel"]],
      ["Bengkulu", ["bengkulu"]],
      ["Lampung", ["lampung"]],
      ["DKI Jakarta", ["dki jakarta", "daerah khusus ibukota jakarta", "daerah khusus ibu kota jakarta"]],
      ["Banten", ["banten"]],
      ["Jawa Barat", ["jawa barat", "jabar"]],
      ["Jawa Tengah", ["jawa tengah", "jateng"]],
      ["DI Yogyakarta", ["di yogyakarta", "d i yogyakarta", "daerah istimewa yogyakarta", "diy"]],
      ["Jawa Timur", ["jawa timur", "jatim"]],
      ["Bali", ["bali"]],
      ["Nusa Tenggara Barat", ["nusa tenggara barat", "ntb"]],
      ["Nusa Tenggara Timur", ["nusa tenggara timur", "ntt"]],
      ["Kalimantan Barat", ["kalimantan barat", "kalbar"]],
      ["Kalimantan Tengah", ["kalimantan tengah", "kalteng"]],
      ["Kalimantan Selatan", ["kalimantan selatan", "kalsel"]],
      ["Kalimantan Timur", ["kalimantan timur", "kaltim"]],
      ["Kalimantan Utara", ["kalimantan utara", "kaltara"]],
      ["Sulawesi Utara", ["sulawesi utara", "sulut"]],
      ["Gorontalo", ["gorontalo"]],
      ["Sulawesi Tengah", ["sulawesi tengah", "sulteng"]],
      ["Sulawesi Barat", ["sulawesi barat", "sulbar"]],
      ["Sulawesi Selatan", ["sulawesi selatan", "sulsel"]],
      ["Sulawesi Tenggara", ["sulawesi tenggara", "sultra"]],
      ["Maluku", ["maluku"]],
      ["Maluku Utara", ["maluku utara"]],
      ["Papua", ["papua"]],
      ["Papua Barat", ["papua barat"]],
      ["Papua Barat Daya", ["papua barat daya"]],
      ["Papua Selatan", ["papua selatan"]],
      ["Papua Tengah", ["papua tengah"]],
      ["Papua Pegunungan", ["papua pegunungan"]]
    ];
    // Cadangan kalau yang tertulis hanya nama kota/DKI tanpa kata "DKI" atau "Provinsi".
    const PROVINCE_WEAK_ALIASES = [["jakarta", "DKI Jakarta"], ["yogyakarta", "DI Yogyakarta"], ["jogja", "DI Yogyakarta"]];

    function findProvinceName(text) {
      const normalized = ` ${String(text || "").toLowerCase().replace(/[^a-z]+/g, " ").trim()} `;
      if (normalized.trim() === "") return "";
      let best = null;
      PROVINCE_LIST.forEach(([name, aliases]) => {
        aliases.forEach(alias => {
          const needle = ` ${alias} `;
          const index = normalized.lastIndexOf(needle);
          if (index < 0) return;
          const end = index + needle.length;
          if (!best || end > best.end || (end === best.end && alias.length > best.length)) {
            best = { name, end, length: alias.length };
          }
        });
      });
      if (best) return best.name;
      for (const [alias, name] of PROVINCE_WEAK_ALIASES) {
        if (normalized.includes(` ${alias} `)) return name;
      }
      return "";
    }

    function extractProvince(raw) {
      const value = String(raw || "").trim();
      if (!value) return "Tanpa provinsi";
      const match = value.match(/Provinsi:\s*([^,\n\r]+)/i);
      if (match) {
        const labeled = cleanLabel(match[1], "");
        return findProvinceName(labeled) || labeled || "Tanpa provinsi";
      }
      const found = findProvinceName(value);
      if (found) return found;
      // Teks pendek tanpa koma/angka (mis. kolom provinsi marketplace dengan nama tak dikenal) dipertahankan apa adanya.
      if (value.length <= 30 && !/[,\d\n\r]/.test(value)) return cleanLabel(value, "Tanpa provinsi");
      return "Tanpa provinsi";
    }

    function cleanExpedition(raw) {
      const value = String(raw || "").trim();
      if (!value || value === "-" || value.toLowerCase() === "tanpa ekspedisi") return "";
      return value;
    }

    function normalizeCustomerType(raw) {
      const value = String(raw || "-").trim();
      const normalized = value.toLowerCase();
      if (normalized.includes("repeat")) return "Repeat";
      if (normalized.includes("new")) return "New";
      return value || "-";
    }

    function normalizeMarketplace(rows) {
      return rows.map(row => {
        const platform = String(getField(row, ["Platform", "platform", "F"]) || "-").trim() || "-";
        return {
          source: "Marketplace",
          orderId: cleanLabel(getIdText(row, ["invoice_number", "Order Number", "A", "Column 1"]), ""),
          date: parseDateValue(getField(row, ["Order_Date", "order_date", "C"])),
          returnDate: parseDateValue(getField(row, ["date status", "Date Status", "Z"])),
          resi: cleanLabel(getIdText(row, ["resi/awb", "Resi", "D"]), "-"),
          revenue: parseMoney(getField(row, ["Omset", "omset", "K"])),
          status: normalizeStatus(getField(row, ["Status", "status", "Y"])) || "All",
          channel: cleanLabel(getField(row, ["Kanal", "kanal", "C"]), "Marketplace"),
          type: platform,
          store: cleanLabel(getField(row, ["Toko", "Nama Toko", "Store", "Shop", "Shop Name", "shop_name", "name_store", "Nama Store", "G"]), platform),
          product: cleanLabel(getField(row, ["ProductName", "Product Name", "name_produk", "O"]), "Tanpa produk"),
          quantity: parseMoney(getField(row, ["Quantity", "quantity", "U"])),
          returnCost: parseMoney(getField(row, ["Ongkir", "ongkir", "AD"])),
          closing: parseMoney(getField(row, ["Closing", "closing"])),
          province: extractProvince(getField(row, ["Provinsi", "provinsi", "Billing Address"])),
          expedition: cleanExpedition(getField(row, ["Ekspedisi", "ship_via", "Ship Via", "H"])),
          advertiser: cleanLabel(getField(row, ["Adv", "Advertiser", "adv", "Nama Advertiser", "I"]), "Tanpa advertiser"),
          cs: normalizeStaffName(getField(row, ["Nama CS", "name_cs", "CS", "AE"]), "Tanpa CS"),
          valid: true
        };
      }).filter(row => row.date && row.revenue > 0);
    }

    function rangePreset(name) {
      const now = new Date();
      const y = now.getFullYear();
      const m = now.getMonth();
      if (name === "lastMonth") return [new Date(y, m - 1, 1), new Date(y, m, 0)];
      if (name === "last3") return [new Date(y, m - 3, 1), new Date(y, m, 0)];
      if (name === "last6") return [new Date(y, m - 6, 1), new Date(y, m, 0)];
      if (name === "thisYear") return [new Date(y, 0, 1), now];
      if (name === "lastYear") return [new Date(y - 1, 0, 1), new Date(y - 1, 11, 31)];
      return [new Date(y, m, 1), now];
    }

    function updateInputs(start, end) {
      els.startDate.value = toInputDate(start);
      els.endDate.value = toInputDate(end);
    }

    function getSelectedRange() {
      return [parseDateValue(els.startDate.value), parseDateValue(els.endDate.value)];
    }

    function rowsInRange(start, end) {
      const s = startOfDay(start);
      const e = startOfDay(end);
      return allRows.filter(row => row.date >= s && row.date <= e);
    }

    function sumRows(rows) {
      return rows.reduce((total, row) => total + row.revenue, 0);
    }

    function isReturnStatus(status) {
      return String(status || "").toLowerCase().includes("return");
    }

    function isCancelledStatus(status) {
      return String(status || "").toLowerCase().includes("cancel");
    }

    function statusGroup(status) {
      const value = String(status || "Lainnya").toLowerCase();
      if (value.includes("success") || value.includes("complete") || value.includes("delivered")) return "Success";
      if (value.includes("return")) return "Return";
      if (value.includes("cancel")) return "Cancelled";
      if (value.includes("draft")) return "Draft";
      if (value.includes("waiting")) return "Waiting Payment";
      if (value.includes("process") || value.includes("ship") || value.includes("paid")) return "Process";
      return cleanLabel(status, "Lainnya");
    }

    function statusBarClass(label) {
      const value = String(label || "").toLowerCase();
      if (value.includes("success")) return "bar-success";
      if (value.includes("return") || value.includes("cancel")) return "bar-return";
      if (value.includes("process") || value.includes("waiting")) return "bar-process";
      return "bar-other";
    }

    function uniqueOrderKey(row) {
      return `${row.source}|${row.orderId || dateKey(row.date) + "|" + row.product + "|" + row.revenue}`;
    }

    function countUniqueOrders(rows) {
      return new Set(rows.map(uniqueOrderKey)).size;
    }

    function aggregateRank(rows, field, limit = 5) {
      const map = new Map();
      rows.forEach(row => {
        const name = row[field] || "Lainnya";
        const item = map.get(name) || { name, revenue: 0, quantity: 0, orders: 0, orderKeys: new Set() };
        item.revenue += row.revenue || 0;
        item.quantity += row.quantity || 0;
        item.orderKeys.add(uniqueOrderKey(row));
        item.orders = item.orderKeys.size;
        map.set(name, item);
      });
      return [...map.values()]
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, limit);
    }

    function normalizeCompare(value) {
      return String(value || "").replace(/\./g, " ").replace(/\s+/g, " ").trim().toLowerCase();
    }

    function sameNormalizedValue(a, b) {
      return normalizeCompare(a) === normalizeCompare(b);
    }

    function sameProductValue(a, b) {
      return sameNormalizedValue(a, b) || sameNormalizedValue(canonicalProductName(a), canonicalProductName(b));
    }

    function mergeSheetAndLocalInputs(sheetRows, localRows, keyGetter) {
      // keyGetter(item) must return { idKey, contentKey }:
      //   - idKey: a stable id-based key, only when the item carries a REAL,
      //     already-synced id (e.g. read back from the sheet's "Input ID"
      //     column, or a locally-submitted id). null when there's no real id.
      //   - contentKey: always present, built from the row's actual field
      //     values. This is the fallback match used whenever an id-based
      //     match isn't possible yet (e.g. a freshly-submitted local row
      //     whose sheet echo hasn't caught up with the same id yet, because
      //     the sheet hasn't been re-read, or the Apps Script backend
      //     hasn't been redeployed to write the id back).
      //
      // A row counts as "already present" if EITHER key matches something
      // already seen. Relying on idKey alone breaks the moment one side has
      // resolved its id and the other hasn't caught up yet, which is exactly
      // what caused rows to be double-counted after Edit/Delete support was
      // added (local rows became id-keyed immediately on submit, while their
      // sheet echo stayed content-keyed until the id round-tripped).
      const result = [];
      const idKeys = new Set();
      const contentKeys = new Set();

      const isDuplicate = (idKey, contentKey) => (idKey && idKeys.has(idKey)) || contentKeys.has(contentKey);
      const remember = (idKey, contentKey) => {
        if (idKey) idKeys.add(idKey);
        contentKeys.add(contentKey);
      };

      sheetRows.forEach(item => {
        const { idKey, contentKey } = keyGetter(item);
        if (isDuplicate(idKey, contentKey)) return;
        remember(idKey, contentKey);
        result.push({ ...item, source: item.source || "sheet" });
      });

      localRows.forEach(item => {
        const { idKey, contentKey } = keyGetter(item);
        if (isDuplicate(idKey, contentKey)) return;
        remember(idKey, contentKey);
        result.push({ ...item, source: "local" });
      });

      return result;
    }

    function inputDateKey(value) {
      const parsed = parseDateValue(value);
      return parsed ? dateKey(parsed) : String(value || "").trim();
    }

    function advertiserRows(rows) {
      const excluded = new Set(["adv niagakara_crm", "adv surya_mp"]);
      return rows.filter(row => row.advertiser && !excluded.has(normalizeCompare(row.advertiser)));
    }

    function csRows(rows) {
      return rows.filter(row => {
        const name = normalizeCompare(row.cs);
        return name.startsWith("cs ") && name !== "cs niagakara_mp";
      });
    }

    function crmRows(rows) {
      return rows.filter(row => normalizeCompare(row.cs).startsWith("crm "));
    }

    function previousRange(start, end) {
      const days = Math.max(1, Math.round((startOfDay(end) - startOfDay(start)) / 86400000) + 1);
      const previousEnd = addDays(startOfDay(start), -1);
      const previousStart = addDays(previousEnd, -(days - 1));
      return [previousStart, previousEnd];
    }

    function buildDailySeries(rows, start, end) {
      const map = new Map();
      rows.forEach(row => map.set(dateKey(row.date), (map.get(dateKey(row.date)) || 0) + row.revenue));
      const series = [];
      for (let cursor = startOfDay(start); cursor <= end; cursor = addDays(cursor, 1)) {
        series.push({ date: new Date(cursor), value: map.get(dateKey(cursor)) || 0 });
      }
      return series;
    }

    function buildApiDailySeries(rows, start, end) {
      const totalsByDate = new Map(rows.map(row => [String(row.date).slice(0, 10), Number(row.omset || 0)]));
      const series = [];
      for (let cursor = startOfDay(start); cursor <= startOfDay(end); cursor = addDays(cursor, 1)) {
        series.push({ date: new Date(cursor), value: totalsByDate.get(dateKey(cursor)) || 0 });
      }
      return series;
    }

    function projectionFrom(rows, start, end) {
      const today = startOfDay(new Date());
      const selectedStart = startOfDay(start);
      const selectedEnd = startOfDay(end);
      const daysWithData = Math.max(1, Math.round((selectedEnd - selectedStart) / 86400000) + 1);
      const total = sumRows(rows);
      const avgDaily = total / daysWithData;
      if (selectedStart.getMonth() === selectedEnd.getMonth() && selectedStart.getFullYear() === selectedEnd.getFullYear()) {
        const monthDays = new Date(selectedStart.getFullYear(), selectedStart.getMonth() + 1, 0).getDate();
        return {
          value: avgDaily * monthDays,
          note: `Estimasi penuh ${selectedStart.toLocaleDateString("id-ID", { month: "long", year: "numeric" })}`
        };
      }
      const remainingDays = Math.max(0, Math.round((selectedEnd - today) / 86400000));
      return {
        value: total + avgDaily * remainingDays,
        note: "Estimasi sampai akhir tanggal filter"
      };
    }

    const ID_HOLIDAYS_2026 = new Set([
      "2026-01-01", "2026-01-16", "2026-02-17", "2026-03-19", "2026-03-20",
      "2026-03-21", "2026-03-22", "2026-03-23", "2026-03-24", "2026-04-03",
      "2026-04-05", "2026-05-01", "2026-05-14", "2026-05-15", "2026-05-27",
      "2026-05-28", "2026-05-31", "2026-06-01", "2026-06-16", "2026-08-17",
      "2026-08-25", "2026-12-24", "2026-12-25"
    ]);

    function isHolidayDate(date) {
      return date.getDay() === 0 || ID_HOLIDAYS_2026.has(dateKey(date));
    }

    function longIndonesianDate(date) {
      return date.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
      });
    }

    function advertiserSourceRows() {
      const excluded = new Set(["adv niagakara_crm", "adv niagakara"]);
      return allRows.filter(row =>
        row.source === "Webot" &&
        normalizeCompare(row.channel) === "soscom" &&
        row.advertiser &&
        !excluded.has(normalizeCompare(row.advertiser))
      );
    }

    function previousWeekRange() {
      const today = startOfDay(new Date());
      const day = today.getDay();
      const mondayThisWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((day + 6) % 7));
      const mondayLastWeek = new Date(mondayThisWeek.getFullYear(), mondayThisWeek.getMonth(), mondayThisWeek.getDate() - 7);
      const sundayLastWeek = new Date(mondayLastWeek.getFullYear(), mondayLastWeek.getMonth(), mondayLastWeek.getDate() + 6);
      return [mondayLastWeek, sundayLastWeek];
    }

    function generateWeekPeriods() {
      // Pekan 1 dimulai pada 29 Desember 2025 (Senin)
      const startDate = new Date(2025, 11, 29); // month 11 = December (0-indexed)
      const today = startOfDay(new Date());
      const day = today.getDay();

      // Cari hari Senin minggu ini
      const mondayThisWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((day + 6) % 7));

      // Pekan terakhir yang sudah selesai adalah minggu lalu (sebelum Senin minggu ini)
      const lastCompletedMonday = new Date(mondayThisWeek.getFullYear(), mondayThisWeek.getMonth(), mondayThisWeek.getDate() - 7);

      const periods = [];
      let currentMonday = new Date(startDate);
      let weekNumber = 1;

      // Generate semua pekan dari Pekan 1 sampai pekan terakhir yang sudah selesai
      while (currentMonday <= lastCompletedMonday) {
        const sunday = new Date(currentMonday.getFullYear(), currentMonday.getMonth(), currentMonday.getDate() + 6);

        periods.push({
          weekNumber: weekNumber,
          start: new Date(currentMonday),
          end: new Date(sunday),
          label: formatWeekPeriodLabel(weekNumber, currentMonday, sunday)
        });

        // Pindah ke Senin berikutnya
        currentMonday = new Date(currentMonday.getFullYear(), currentMonday.getMonth(), currentMonday.getDate() + 7);
        weekNumber++;
      }

      return periods;
    }

    function formatWeekPeriodLabel(weekNumber, start, end) {
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
      const startDay = start.getDate();
      const endDay = end.getDate();
      const startMonth = monthNames[start.getMonth()];
      const endMonth = monthNames[end.getMonth()];

      if (start.getMonth() === end.getMonth()) {
        return `Pekan ${weekNumber} (${startDay.toString().padStart(2, '0')} - ${endDay.toString().padStart(2, '0')} ${startMonth})`;
      } else {
        return `Pekan ${weekNumber} (${startDay.toString().padStart(2, '0')} ${startMonth} - ${endDay.toString().padStart(2, '0')} ${endMonth})`;
      }
    }

    function populateWeekPeriodSelect() {
      const periods = generateWeekPeriods();

      if (periods.length === 0) {
        els.weekPeriodSelect.innerHTML = '<option value="">Belum ada data</option>';
        return;
      }

      // Urutkan dari yang terbaru ke yang terlama (reverse)
      const reversedPeriods = [...periods].reverse();

      const options = reversedPeriods.map(period => {
        const value = `${period.weekNumber}|${period.start.toISOString()}|${period.end.toISOString()}`;
        return `<option value="${value}">${period.label}</option>`;
      }).join('');

      els.weekPeriodSelect.innerHTML = options;

      // Select pekan terakhir (minggu lalu) sebagai default
      if (reversedPeriods.length > 0) {
        const lastPeriod = reversedPeriods[0];
        const defaultValue = `${lastPeriod.weekNumber}|${lastPeriod.start.toISOString()}|${lastPeriod.end.toISOString()}`;
        els.weekPeriodSelect.value = defaultValue;
      }
    }

    function getSelectedWeekRange() {
      const selectedValue = els.weekPeriodSelect.value;

      if (!selectedValue) {
        return previousWeekRange();
      }

      const [weekNumber, startISO, endISO] = selectedValue.split('|');
      const start = new Date(startISO);
      const end = new Date(endISO);

      return [start, end];
    }

    function compactPeriodLabel(start, end) {
      const month = new Intl.DateTimeFormat("id-ID", { month: "long" });
      if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
        return `${start.getDate()} - ${end.getDate()} ${month.format(end)} ${end.getFullYear()}`;
      }
      if (start.getFullYear() === end.getFullYear()) {
        return `${start.getDate()} ${month.format(start)} - ${end.getDate()} ${month.format(end)} ${end.getFullYear()}`;
      }
      return `${start.getDate()} ${month.format(start)} ${start.getFullYear()} - ${end.getDate()} ${month.format(end)} ${end.getFullYear()}`;
    }

    function activeAdvertiserNames() {
      const [start, end] = previousWeekRange();
      const active = [...new Set(advertiserSourceRows()
        .filter(row => row.date >= start && row.date <= end)
        .map(row => row.advertiser))]
        .sort((a, b) => a.localeCompare(b, "id-ID"));
      if (active.length) return active;
      return [...new Set(advertiserSourceRows().map(row => row.advertiser))]
        .sort((a, b) => a.localeCompare(b, "id-ID"));
    }

    function mainProductNames(rows = allRows) {
      return [...new Set(rows
        .map(row => row.product)
        .filter(product => product && isMainProduct(product)))]
        .sort((a, b) => a.localeCompare(b, "id-ID"));
    }

    function grossAdvertiserRows(rows) {
      return rows.filter(row => !EXCLUDED_WEBOT_STATUS.has(String(row.status || "").toLowerCase()));
    }

    function advertiserRowsInRange(start, end) {
      const selectedAdvertiser = els.advertiserSelect.value;
      const selectedProduct = els.advProductSelect.value;
      return advertiserSourceRows().filter(row =>
        row.date >= startOfDay(start) &&
        row.date <= startOfDay(end) &&
        (selectedAdvertiser === "all" || row.advertiser === selectedAdvertiser) &&
        (selectedProduct === "all" || row.product === selectedProduct)
      );
    }

    // ===== Basis omset menu Advertiser: Only Meta (New Customer) vs CRM (Repeat Customer) =====
    // Type transaksi dibaca dari kolom K Webot lewat normalizeCustomerType() => "New" / "Repeat".
    // Baris dengan type kosong / selain keduanya tidak masuk Only Meta maupun CRM.
    function isNewCustomerRow(row) {
      return row.type === "New";
    }

    function isRepeatCustomerRow(row) {
      return row.type === "Repeat";
    }

    function customerTypeLabel(row) {
      if (isNewCustomerRow(row)) return "NEW CUSTOMER";
      if (isRepeatCustomerRow(row)) return "REPEAT CUSTOMER";
      return "-";
    }

    // Only Meta: aturan advertiser lama (kanal Soscom, tanpa adv niagakara_crm / adv niagakara) + type New Customer
    function advertiserMetaRowsInRange(start, end) {
      return grossAdvertiserRows(advertiserRowsInRange(start, end).filter(isNewCustomerRow));
    }

    // CRM: kanal Soscom, SEMUA advertiser (termasuk adv niagakara_crm dll, tidak ada pengecualian) + type Repeat Customer
    function advertiserCrmSourceRows() {
      return allRows.filter(row =>
        row.source === "Webot" &&
        normalizeCompare(row.channel) === "soscom" &&
        row.advertiser &&
        isRepeatCustomerRow(row)
      );
    }

    // Filter tanggal + dropdown Advertiser + dropdown Produk berlaku sama seperti Only Meta
    function advertiserCrmRowsInRange(start, end) {
      const selectedAdvertiser = els.advertiserSelect.value;
      const selectedProduct = els.advProductSelect.value;
      return grossAdvertiserRows(advertiserCrmSourceRows().filter(row =>
        row.date >= startOfDay(start) &&
        row.date <= startOfDay(end) &&
        (selectedAdvertiser === "all" || row.advertiser === selectedAdvertiser) &&
        (selectedProduct === "all" || row.product === selectedProduct)
      ));
    }

    // Sumber dropdown Advertiser & Produk di menu Advertiser: gabungan baris Only Meta + CRM
    function advertiserFilterSourceRows() {
      return advertiserSourceRows().concat(advertiserCrmSourceRows());
    }

    // Sama seperti activeAdvertiserNames() (aktif pekan lalu, fallback semua), tapi memasukkan advertiser CRM
    function advertiserFilterNames() {
      const source = advertiserFilterSourceRows();
      const [start, end] = previousWeekRange();
      const active = [...new Set(source
        .filter(row => row.date >= start && row.date <= end)
        .map(row => row.advertiser))]
        .sort((a, b) => a.localeCompare(b, "id-ID"));
      if (active.length) return active;
      return [...new Set(source.map(row => row.advertiser))]
        .sort((a, b) => a.localeCompare(b, "id-ID"));
    }

    function advertiserSummary(rows) {
      const gross = sumRows(rows);
      const returnRows = rows.filter(row => isReturnStatus(row.status));
      const returnRevenue = sumRows(returnRows);
      const returnCost = returnRows.reduce((total, row) => total + (row.returnCost || 0), 0);
      return {
        gross,
        returnRevenue,
        returnCost,
        returnRate: percentRatio(returnRevenue, gross),
        nett: gross - returnRevenue - returnCost
      };
    }

    function populateAdvertiserFilter() {
      const currentValue = els.advertiserSelect.value || "all";
      const currentProduct = els.advProductSelect.value || "all";
      if (advertiserApiLoaded) {
        els.advertiserSelect.innerHTML = `<option value="all">Semua Advertiser</option>` +
          advertiserApiOptions.advertisers.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
        els.advertiserSelect.value = advertiserApiOptions.advertisers.includes(currentValue) ? currentValue : "all";
        els.advProductSelect.innerHTML = `<option value="all">Semua Produk</option>` +
          advertiserApiOptions.products.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
        els.advProductSelect.value = advertiserApiOptions.products.includes(currentProduct) ? currentProduct : "all";
        return;
      }
      els.advertiserSelect.replaceChildren(new Option("Semua Advertiser", "all"));

      const products = mainProductNames(advertiserFilterSourceRows());
      els.advProductSelect.innerHTML = `<option value="all">Semua Produk</option>` +
        products.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
      els.advProductSelect.value = products.includes(currentProduct) ? currentProduct : "all";
    }

    function loadBudgetingInputs() {
      try {
        advertiserBudgetInputs = JSON.parse(localStorage.getItem(BUDGETING_STORAGE_KEY) || "[]")
          .filter(item => item && item.date && item.advertiser && item.product)
          .map(item => ({ ...item, source: "local" }));
      } catch {
        advertiserBudgetInputs = [];
      }
    }

    function saveBudgetingInputs() {
      localStorage.setItem(BUDGETING_STORAGE_KEY, JSON.stringify(advertiserBudgetInputs));
    }

    function advertiserBudgetRowsInRange(start, end) {
      const selectedAdvertiser = els.advertiserSelect.value;
      const selectedProduct = els.advProductSelect.value;
      const sourceRows = advertiserApiLoaded ? advertiserApiBudgetRows : combinedBudgetInputs();
      return sourceRows
        .filter(item => {
          const date = parseDateValue(item.date);
          return date &&
            date >= startOfDay(start) &&
            date <= startOfDay(end) &&
            (selectedAdvertiser === "all" || sameNormalizedValue(item.advertiser, selectedAdvertiser)) &&
            (selectedProduct === "all" || sameProductValue(item.product, selectedProduct));
        })
        .sort((a, b) => parseDateValue(b.date) - parseDateValue(a.date));
    }

    function advertiserBudgetInputKey(item) {
      const contentKey = [
        inputDateKey(item.date),
        normalizeCompare(item.platform),
        normalizeCompare(item.advertiser),
        normalizeCompare(canonicalProductName(item.product)),
        item.budget || 0,
        item.impressions || 0,
        item.leadDashboard || 0
      ].join("|");
      const idKey = item.editable && item.id ? `id:${item.id}` : null;
      return { idKey, contentKey };
    }

    function combinedBudgetInputs() {
      if (advertiserApiLoaded) return advertiserApiBudgetRows;
      return mergeSheetAndLocalInputs(externalBudgetInputs, advertiserBudgetInputs, advertiserBudgetInputKey);
    }

    function allAdvertiserBudgetByDate(start, end) {
      const byDate = new Map();
      combinedBudgetInputs().forEach(item => {
        const date = parseDateValue(item.date);
        if (!date || date < startOfDay(start) || date > startOfDay(end)) return;
        const key = dateKey(date);
        byDate.set(key, (byDate.get(key) || 0) + (item.budget || 0));
      });
      return byDate;
    }

    function selectSavedStaff(input, name) {
      if (name && !Array.from(input.options).some(option => option.value === name)) {
        input.add(new Option(name + " (tersimpan)", name));
      }
      input.value = name || "";
    }

    function populateBudgetingInputOptions(item = null) {
      const [start, end] = getAdvertiserRange();
      if (start && end) {
        els.budgetingDateInput.min = dateKey(start);
        els.budgetingDateInput.max = dateKey(end);
      }

      const advertisers = advertiserApiOptions.advertisers;
      els.budgetingAdvertiserInput.innerHTML = advertisers.map(name =>
        `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`
      ).join("");

      const products = advertiserApiLoaded ? advertiserApiOptions.products : mainProductNames(advertiserSourceRows());
      els.budgetingProductInput.innerHTML = products.map(name =>
        `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`
      ).join("");

      if (item) {
        els.budgetingDateInput.value = item.date;
        els.budgetingPlatformInput.value = item.platform || "Meta";
        selectSavedStaff(els.budgetingAdvertiserInput, item.advertiser);
        els.budgetingProductInput.value = item.product;
      } else {
        const today = startOfDay(new Date());
        const defaultDate = start && end && today >= startOfDay(start) && today <= startOfDay(end) ? today : start;
        els.budgetingDateInput.value = defaultDate ? dateKey(defaultDate) : "";
        els.budgetingPlatformInput.value = "Meta";
        if (els.advertiserSelect.value !== "all") els.budgetingAdvertiserInput.value = els.advertiserSelect.value;
        if (els.advProductSelect.value !== "all") els.budgetingProductInput.value = els.advProductSelect.value;
      }
    }

    function openBudgetingInputModal(item = null) {
      editingBudgetingId = item?.id || "";
      populateBudgetingInputOptions(item);
      els.budgetingBudgetInput.value = item?.budget || "";
      els.budgetingImpressionsInput.value = item?.impressions || "";
      els.budgetingLeadInput.value = item?.leadDashboard || "";
      els.budgetingInputModal.classList.remove("hidden");
    }

    function closeBudgetingInputModal() {
      editingBudgetingId = "";
      els.budgetingInputForm.reset();
      els.budgetingInputModal.classList.add("hidden");
    }

    async function handleBudgetingSubmit(event) {
      event.preventDefault();
      const isEdit = Boolean(editingBudgetingId);
      const payload = {
        date: els.budgetingDateInput.value,
        platform: els.budgetingPlatformInput.value,
        adv: els.budgetingAdvertiserInput.value,
        product_name: els.budgetingProductInput.value,
        amount: parseMoney(els.budgetingBudgetInput.value),
        impressions: parseMoney(els.budgetingImpressionsInput.value),
        lead_dashboard: parseMoney(els.budgetingLeadInput.value)
      };
      const endpoint = isEdit
        ? `/api/v1/advertiser/budgets/${encodeURIComponent(editingBudgetingId)}`
        : "/api/v1/advertiser/budgets";

      try {
        const response = await fetch(endpoint, {
          method: isEdit ? "PUT" : "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]')?.content || ""
          },
          body: JSON.stringify(payload)
        });
        if (!response.ok) {
          const result = await response.json().catch(() => ({}));
          throw new Error(result.message || "Input budgeting gagal disimpan.");
        }

        closeBudgetingInputModal();
        await loadAdvertiserDashboard();
        render();
      } catch (error) {
        alert(error.message || "Input budgeting gagal disimpan.");
      }
    }

    function syncBudgetingInput(payload, action = "create") {
      if (!BUDGETING_WRITE_ENDPOINT) return;
      fetch(BUDGETING_WRITE_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          id: payload.id,
          action,
          tanggal: payload.date,
          platform: payload.platform,
          namaAdvertiser: payload.advertiser,
          namaProduk: payload.product,
          budget: payload.budget,
          impresi: payload.impressions,
          leadDashboard: payload.leadDashboard
        })
      }).catch(() => {});
    }

    async function deleteBudgetingInput(id) {
      if (!id) return;
      const response = await fetch(`/api/v1/advertiser/budgets/${encodeURIComponent(id)}`, {
        method: "DELETE",
        credentials: "same-origin",
        headers: {
          "Accept": "application/json",
          "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]')?.content || ""
        }
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || "Input budgeting gagal dihapus.");
      }
    }

    function renderAdvertiserBudgetingInputs() {
      const [start, end] = getAdvertiserRange();
      if (!start || !end) return;
      const rows = advertiserBudgetRowsInRange(start, end);
      const totals = rows.reduce((acc, row) => {
        acc.budget += row.budget || 0;
        acc.impressions += row.impressions || 0;
        acc.leadDashboard += row.leadDashboard || 0;
        return acc;
      }, { budget: 0, impressions: 0, leadDashboard: 0 });
      const totalRow = `
        <tr class="total-row">
          ${reportCell("TOTAL")}
          ${reportCell("-")}
          ${reportCell(`${rows.length.toLocaleString("id-ID")} inputan`)}
          ${reportCell("-")}
          ${reportCell(currency(totals.budget))}
          ${reportCell(totals.impressions.toLocaleString("id-ID"))}
          ${reportCell(totals.leadDashboard.toLocaleString("id-ID"))}
          ${reportCell("-")}
          ${reportCell("-")}
        </tr>
      `;
      const bodyRows = rows.map(row => `
        <tr>
          ${reportCell(longIndonesianDate(parseDateValue(row.date)))}
          ${reportCell(escapeHtml(row.platform || "-"))}
          ${reportCell(escapeHtml(row.advertiser))}
          ${reportCell(escapeHtml(row.product))}
          ${reportCell(currency(row.budget))}
          ${reportCell((row.impressions || 0).toLocaleString("id-ID"))}
          ${reportCell((row.leadDashboard || 0).toLocaleString("id-ID"))}
          ${reportCell(row.editable ? `<span class="row-actions"><button class="row-action" data-budget-action="edit" data-id="${escapeHtml(row.id)}">Edit</button><button class="row-action danger" data-budget-action="delete" data-id="${escapeHtml(row.id)}">Hapus</button></span>` : `<span class="panel-note">${escapeHtml(row.source || "Sheet")}</span>`)}
        </tr>
      `).join("");
      els.budgetingInputBody.innerHTML = totalRow + (bodyRows || `
        <tr>
          <td colspan="4">Belum ada inputan budgeting</td>
          ${reportCell(currency(0))}
          ${reportCell("0")}
          ${reportCell("0")}
          ${reportCell("-")}
        </tr>
      `);
    }

    function updateAdvertiserInputs(start, end) {
      els.advStartDate.value = toInputDate(start);
      els.advEndDate.value = toInputDate(end);
    }

    function getAdvertiserRange() {
      return [parseDateValue(els.advStartDate.value), parseDateValue(els.advEndDate.value)];
    }

    function dateRangeSeries(start, end) {
      const series = [];
      for (let cursor = startOfDay(start); cursor <= end; cursor = addDays(cursor, 1)) {
        series.push(new Date(cursor));
      }
      return series;
    }

    // rows = baris Only Meta (New Customer). Omset, Closing, Quantity dihitung dari baris ini;
    // crmRevenue diisi dari baris Repeat Customer (lihat advertiserCrmRowsInRange).
    function buildAdvertiserDailyRows(rows, start, end) {
      const validRows = grossAdvertiserRows(rows);
      const byDate = new Map();
      validRows.forEach(row => {
        const key = dateKey(row.date);
        const item = byDate.get(key) || {
          date: row.date, revenue: 0, budget: 0, impressions: 0, leadDashboard: 0,
          leadCs: 0, closing: 0, quantity: 0, crmRevenue: 0
        };
        item.revenue += row.revenue || 0;
        item.closing += row.closing || 0;
        item.quantity += row.quantity || 0;
        byDate.set(key, item);
      });
      advertiserBudgetRowsInRange(start, end).forEach(row => {
        const date = parseDateValue(row.date);
        if (!date) return;
        const key = dateKey(date);
        const item = byDate.get(key) || {
          date, revenue: 0, budget: 0, impressions: 0, leadDashboard: 0,
          leadCs: 0, closing: 0, quantity: 0, crmRevenue: 0
        };
        item.budget += row.budget || 0;
        item.impressions += row.impressions || 0;
        item.leadDashboard += row.leadDashboard || 0;
        byDate.set(key, item);
      });
      const selectedAdvertiser = els.advertiserSelect.value;
      const selectedProduct = els.advProductSelect.value;
      combinedCsReportInputs().forEach(row => {
        const date = parseDateValue(row.date);
        if (!date || date < startOfDay(start) || date > startOfDay(end)) return;
        if (selectedAdvertiser !== "all" && !sameNormalizedValue(row.advertiser, selectedAdvertiser)) return;
        if (selectedProduct !== "all" && !sameProductValue(row.product, selectedProduct)) return;
        const key = dateKey(date);
        const item = byDate.get(key) || {
          date, revenue: 0, budget: 0, impressions: 0, leadDashboard: 0,
          leadCs: 0, closing: 0, quantity: 0, crmRevenue: 0
        };
        item.leadCs += row.leadCs || 0;
        byDate.set(key, item);
      });
      // Omset CRM = type Repeat Customer (kanal Soscom, semua advertiser), ikut filter tanggal/advertiser/produk
      advertiserCrmRowsInRange(start, end).forEach(row => {
        const date = row.date;
        if (!date) return;
        const key = dateKey(date);
        const item = byDate.get(key) || {
          date, revenue: 0, budget: 0, impressions: 0, leadDashboard: 0,
          leadCs: 0, closing: 0, quantity: 0, crmRevenue: 0
        };
        item.crmRevenue += row.revenue || 0;
        byDate.set(key, item);
      });
      return dateRangeSeries(start, end).map(date => byDate.get(dateKey(date)) || {
        date, revenue: 0, budget: 0, impressions: 0, leadDashboard: 0,
        leadCs: 0, closing: 0, quantity: 0, crmRevenue: 0
      });
    }

    function advertiserProjection(rows, start, end) {
      return projectionFrom(grossAdvertiserRows(rows), start, end).value;
    }

    function percentRatio(numerator, denominator) {
      return denominator > 0 ? numerator / denominator * 100 : 0;
    }

    function projectionGrowth(currentProjection, previousProjection) {
      return previousProjection > 0
        ? ((currentProjection - previousProjection) / previousProjection) * 100
        : null;
    }

    function setProjectionMetric(element, currentProjection, previousProjection) {
      const growth = projectionGrowth(currentProjection, previousProjection);
      const detail = previousProjection > 0
        ? `Growth proyeksi dari periode sebelumnya (${currency(previousProjection)})`
        : "Data periode sebelumnya belum tersedia";
      const growthTag = growth === null
        ? `<span class="projection-growth" title="${escapeHtml(detail)}" style="opacity:0.45">— belum ada data pembanding</span>`
        : `<span class="projection-growth ${growth >= 0 ? "positive" : "negative"}" title="${escapeHtml(detail)}">${growth >= 0 ? "&uarr;" : "&darr;"} ${percent(growth)}</span>`;
      element.innerHTML = `
        <span class="projection-value">
          <span>${currency(currentProjection)}</span>
          ${growthTag}
        </span>
      `;
    }

    function csSourceRows() {
      return allRows.filter(row => {
        const name = normalizeCompare(row.cs);
        return row.source === "Webot" &&
          normalizeCompare(row.channel) === "soscom" &&
          name.startsWith("cs ") &&
          name !== "cs niagakara";
      });
    }

    function populateCsFilter() {
      const currentValue = els.csSelect.value || "all";
      const names = [...new Set(csSourceRows().map(row => row.cs))]
        .sort((a, b) => a.localeCompare(b, "id-ID"));
      els.csSelect.innerHTML = `<option value="all">Semua CS</option>` +
        names.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
      els.csSelect.value = names.includes(currentValue) ? currentValue : "all";
    }

    function loadCsReportInputs() {
      try {
        csReportInputs = JSON.parse(localStorage.getItem(CS_REPORT_STORAGE_KEY) || "[]")
          .filter(item => item && item.date && item.cs && item.product)
          .map(item => ({ ...item, source: "local" }));
      } catch {
        csReportInputs = [];
      }
    }

    function saveCsReportInputs() {
      localStorage.setItem(CS_REPORT_STORAGE_KEY, JSON.stringify(csReportInputs));
    }

    function csReportRowsInRange(start, end) {
      const selectedCs = els.csSelect.value;
      return combinedCsReportInputs().filter(item => {
        const date = parseDateValue(item.date);
        return date &&
          date >= startOfDay(start) &&
          date <= startOfDay(end) &&
          (selectedCs === "all" || sameNormalizedValue(item.cs, selectedCs));
      });
    }

    function csReportInputKey(item) {
      const contentKey = [
        item.date,
        normalizeCompare(item.cs),
        normalizeCompare(item.advertiser),
        normalizeCompare(item.platform),
        normalizeCompare(item.product),
        item.leadCs || 0
      ].join("|");
      const idKey = item.editable && item.id ? `id:${item.id}` : null;
      return { idKey, contentKey };
    }

    function combinedCsReportInputs() {
      return mergeSheetAndLocalInputs(externalCsReportInputs, csReportInputs, csReportInputKey);
    }

    function populateCsReportInputOptions() {
      const [start, end] = getCsRange();
      if (start && end) {
        els.csReportDateInput.min = dateKey(start);
        els.csReportDateInput.max = dateKey(end);
      }
      const today = startOfDay(new Date());
      const defaultDate = start && end && today >= startOfDay(start) && today <= startOfDay(end) ? today : start;
      els.csReportDateInput.value = defaultDate ? dateKey(defaultDate) : "";

      const options = csCrmData.options;
      for (const [input, names] of [[els.csReportCsInput, options.staff], [els.csReportAdvertiserInput, options.advertisers], [els.csReportProductInput, options.products]]) {
        input.replaceChildren(...names.map(name => new Option(name, name)));
      }
      if (els.csSelect.value !== "all") els.csReportCsInput.value = els.csSelect.value;
      els.csReportPlatformInput.value = "Meta";
    }

    function openCsReportInputModal(item = null) {
      editingCsReportId = item?.id || "";
      populateCsReportInputOptions();
      if (item) {
        els.csReportDateInput.value = item.date;
        selectSavedStaff(els.csReportCsInput, item.cs);
        selectSavedStaff(els.csReportAdvertiserInput, item.advertiser);
        els.csReportPlatformInput.value = item.platform || "Meta";
        els.csReportProductInput.value = item.product;
        els.csReportLeadInput.value = item.leadCs ?? "";
      } else {
        els.csReportLeadInput.value = "";
      }
      els.csReportInputModal.classList.remove("hidden");
    }

    function closeCsReportInputModal() {
      editingCsReportId = "";
      els.csReportInputForm.reset();
      els.csReportInputModal.classList.add("hidden");
    }

    async function handleCsReportSubmit(event) {
      event.preventDefault();
      const button = els.csReportInputForm.querySelector('[type="submit"]');
      if (button.disabled) return;
      button.disabled = true;
      try {
        const path = editingCsReportId ? "reports/" + editingCsReportId : "reports";
        await csCrmApi(path, editingCsReportId ? "PUT" : "POST", {
          date: els.csReportDateInput.value, cs: els.csReportCsInput.value,
          advertiser: els.csReportAdvertiserInput.value, product: els.csReportProductInput.value,
          platform: els.csReportPlatformInput.value, lead_cs: parseMoney(els.csReportLeadInput.value)
        });
        closeCsReportInputModal();
        await renderCsReport();
      } catch (error) { alert(error.message); }
      finally { button.disabled = false; }
    }

    function renderCsReportInputs() {
      const [start, end] = getCsRange();
      if (!start || !end) return;
      const rows = csCrmData.reports.map(row => ({...row, id: String(row.id), leadCs: Number(row.lead_cs), editable: true, source: "Dashboard"}))
        .sort((a, b) => parseDateValue(b.date) - parseDateValue(a.date));
      const totalLead = rows.reduce((total, row) => total + (row.leadCs || 0), 0);
      const totalRow = `
        <tr class="total-row">
          ${reportCell("TOTAL")}
          ${reportCell(`${rows.length.toLocaleString("id-ID")} inputan`)}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell(totalLead.toLocaleString("id-ID"))}
          ${reportCell("-")}
          ${reportCell("-")}
        </tr>
      `;
      const bodyRows = rows.map(row => `
        <tr>
          ${reportCell(longIndonesianDate(parseDateValue(row.date)))}
          ${reportCell(escapeHtml(row.cs || "-"))}
          ${reportCell(escapeHtml(row.advertiser || "-"))}
          ${reportCell(escapeHtml(row.platform || "-"))}
          ${reportCell(escapeHtml(row.product || "-"))}
          ${reportCell((row.leadCs || 0).toLocaleString("id-ID"))}
          ${reportCell(escapeHtml(row.source || "Sheet"))}
          ${reportCell(row.editable ? `<span class="row-actions"><button class="row-action" data-cs-input-action="edit" data-id="${escapeHtml(row.id)}">Edit</button><button class="row-action danger" data-cs-input-action="delete" data-id="${escapeHtml(row.id)}">Hapus</button></span>` : `<span class="panel-note">${escapeHtml(row.source || "Sheet")}</span>`)}
        </tr>
      `).join("");
      els.csReportInputBody.innerHTML = totalRow + (bodyRows || `
        <tr>
          ${reportCell("Belum ada input laporan CS")}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell("0")}
          ${reportCell("-")}
          ${reportCell("-")}
        </tr>
      `);
    }

    function updateCsInputs(start, end) {
      document.getElementById("csMonth").value =
        start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear() ? dateKey(start).slice(0,7) : "";
      els.csStartDate.value = toInputDate(start);
      els.csEndDate.value = toInputDate(end);
    }

    function getCsRange() {
      return [parseDateValue(els.csStartDate.value), parseDateValue(els.csEndDate.value)];
    }

    function csRowsInRange(start, end) {
      const selectedCs = els.csSelect.value;
      return csSourceRows().filter(row =>
        row.date >= startOfDay(start) &&
        row.date <= startOfDay(end) &&
        (selectedCs === "all" || row.cs === selectedCs)
      );
    }

    function buildCsDailyRows(rows, start, end) {
      const validRows = grossAdvertiserRows(rows);
      const byDate = new Map();
      validRows.forEach(row => {
        const key = dateKey(row.date);
        const item = byDate.get(key) || {
          date: row.date, revenue: 0, leadCs: 0, closing: 0, quantity: 0
        };
        item.revenue += row.revenue || 0;
        item.closing += row.closing || 0;
        item.quantity += row.quantity || 0;
        byDate.set(key, item);
      });
      csReportRowsInRange(start, end).forEach(row => {
        const date = parseDateValue(row.date);
        if (!date) return;
        const key = dateKey(date);
        const item = byDate.get(key) || {
          date, revenue: 0, leadCs: 0, closing: 0, quantity: 0
        };
        item.leadCs += row.leadCs || 0;
        byDate.set(key, item);
      });
      return dateRangeSeries(start, end).map(date => byDate.get(dateKey(date)) || {
        date, revenue: 0, leadCs: 0, closing: 0, quantity: 0
      });
    }

    function getCrTarget() {
      const value = Number(csCrmData?.closing_target ?? localStorage.getItem("niagakaraTargetCr") ?? 0);
      return Number.isFinite(value) ? value : 0;
    }

    function csStatusGroup(status) {
      const value = String(status || "").toLowerCase();
      if (value.includes("success") || value.includes("complete")) return "Success";
      if (value.includes("delivery") || value.includes("delivered") || value.includes("on delivery") || value.includes("ship")) return "On Delivery";
      if (value.includes("packing") || value.includes("process")) return "Packing";
      if (value.includes("waiting") || value.includes("unpaid")) return "Waiting for Payment";
      if (value.includes("return")) return "Return";
      return "";
    }

    const MAIN_PRODUCTS = ["vitameal less sugar", "vitameal", "you & milk diabalance", "eyebost pro", "eyebost", "waji"];

    function crmSourceRows() {
      return allRows.filter(row => {
        const name = normalizeCompare(row.cs);
        return row.source === "Webot" && name.startsWith("crm ");
      });
    }

    function crmNewCustomerSourceRows() {
      return allRows.filter(row => {
        const name = normalizeCompare(row.cs);
        return row.source === "Webot" &&
          normalizeCompare(row.channel) === "soscom" &&
          name.startsWith("cs ") &&
          name !== "cs niagakara";
      });
    }

    function populateCrmFilter() {
      const currentValue = els.crmSelect.value || "all";
      const names = [...new Set(crmSourceRows().map(row => row.cs))]
        .sort((a, b) => a.localeCompare(b, "id-ID"));
      els.crmSelect.innerHTML = `<option value="all">Semua CRM</option>` +
        names.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
      els.crmSelect.value = names.includes(currentValue) ? currentValue : "all";
    }

    function updateCrmInputs(start, end) {
      els.crmStartDate.value = toInputDate(start);
      els.crmEndDate.value = toInputDate(end);
    }

    function getCrmRange() {
      return [parseDateValue(els.crmStartDate.value), parseDateValue(els.crmEndDate.value)];
    }

    function crmRowsInRange(start, end) {
      const selectedCrm = els.crmSelect.value;
      return crmSourceRows().filter(row =>
        row.date >= startOfDay(start) &&
        row.date <= startOfDay(end) &&
        (selectedCrm === "all" || row.cs === selectedCrm)
      );
    }

    function crmNewCustomerRowsInRange(start, end) {
      return crmNewCustomerSourceRows().filter(row =>
        row.date >= startOfDay(start) &&
        row.date <= startOfDay(end)
      );
    }

    function isMainProduct(product) {
      const name = normalizeCompare(product);
      return MAIN_PRODUCTS.some(item => name.includes(item));
    }

    function buildCrmDailyRows(crmRows, newCustomerRows, start, end) {
      const validCrmRows = grossAdvertiserRows(crmRows);
      const validNewCustomerRows = grossAdvertiserRows(newCustomerRows);
      const byDate = new Map();

      validCrmRows.forEach(row => {
        const key = dateKey(row.date);
        const item = byDate.get(key) || {
          date: row.date, budget: 0, crmRevenue: 0, newRevenue: 0, totalRevenue: 0,
          mainRevenue: 0, crossRevenue: 0, transactions: new Set(), mainProducts: new Map(), crossProducts: new Map()
        };
        const revenue = row.revenue || 0;
        item.crmRevenue += revenue;
        item.totalRevenue += revenue;
        item.transactions.add(uniqueOrderKey(row));
        const productMap = isMainProduct(row.product) ? item.mainProducts : item.crossProducts;
        const existing = productMap.get(row.product) || 0;
        productMap.set(row.product, existing + revenue);
        if (isMainProduct(row.product)) item.mainRevenue += revenue;
        else item.crossRevenue += revenue;
        byDate.set(key, item);
      });

      validNewCustomerRows.forEach(row => {
        const key = dateKey(row.date);
        const item = byDate.get(key) || {
          date: row.date, budget: 0, crmRevenue: 0, newRevenue: 0, totalRevenue: 0,
          mainRevenue: 0, crossRevenue: 0, transactions: new Set(), mainProducts: new Map(), crossProducts: new Map()
        };
        const revenue = row.revenue || 0;
        item.newRevenue += revenue;
        item.totalRevenue += revenue;
        item.transactions.add(uniqueOrderKey(row));
        const productMap = isMainProduct(row.product) ? item.mainProducts : item.crossProducts;
        const existing = productMap.get(row.product) || 0;
        productMap.set(row.product, existing + revenue);
        if (isMainProduct(row.product)) item.mainRevenue += revenue;
        else item.crossRevenue += revenue;
        byDate.set(key, item);
      });
      allAdvertiserBudgetByDate(start, end).forEach((budget, key) => {
        const date = parseDateValue(key);
        if (!date) return;
        const item = byDate.get(key) || {
          date, budget: 0, crmRevenue: 0, newRevenue: 0, totalRevenue: 0,
          mainRevenue: 0, crossRevenue: 0, transactions: new Set(), mainProducts: new Map(), crossProducts: new Map()
        };
        item.budget += budget;
        byDate.set(key, item);
      });
      return dateRangeSeries(start, end).map(date => byDate.get(dateKey(date)) || {
        date, budget: 0, crmRevenue: 0, newRevenue: 0, totalRevenue: 0,
        mainRevenue: 0, crossRevenue: 0, transactions: new Set(), mainProducts: new Map(), crossProducts: new Map()
      });
    }

    function useLatestCrmMonthIfCurrentIsEmpty() {
      const [start, end] = getCrmRange();
      const source = crmSourceRows();
      const newCustomerSource = crmNewCustomerSourceRows();
      const combinedSource = source.concat(newCustomerSource);
      if ((crmRowsInRange(start, end).length || crmNewCustomerRowsInRange(start, end).length) || !combinedSource.length) return false;
      const latest = combinedSource.reduce((max, row) => row.date > max ? row.date : max, combinedSource[0].date);
      updateCrmInputs(new Date(latest.getFullYear(), latest.getMonth(), 1), new Date(latest.getFullYear(), latest.getMonth() + 1, 0));
      els.crmQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
      return true;
    }

    function shopeeSourceRows() {
      return allRows.filter(row => row.source === "Marketplace" && normalizeCompare(row.type).includes("shopee"));
    }

    function populateShopeeFilter() {
      populateMarketStores("shopee");
    }

    function updateShopeeInputs(start, end) {
      els.shopeeStartDate.value = toInputDate(start);
      els.shopeeEndDate.value = toInputDate(end);
    }

    function getShopeeRange() {
      return [parseDateValue(els.shopeeStartDate.value), parseDateValue(els.shopeeEndDate.value)];
    }

    function shopeeRowsInRange(start, end) {
      const selectedStore = els.shopeeStoreSelect.value;
      return shopeeSourceRows().filter(row =>
        row.date >= startOfDay(start) &&
        row.date <= startOfDay(end) &&
        (selectedStore === "all" || row.store === selectedStore)
      );
    }

    function loadShopeeBudgetInputs() {
      try {
        shopeeBudgetInputs = JSON.parse(localStorage.getItem(SHOPEE_BUDGET_STORAGE_KEY) || "[]")
          .filter(item => item && item.date && item.store)
          .map(item => ({ ...item, source: "local" }));
      } catch {
        shopeeBudgetInputs = [];
      }
    }

    function saveShopeeBudgetInputs() {
      localStorage.setItem(SHOPEE_BUDGET_STORAGE_KEY, JSON.stringify(shopeeBudgetInputs));
    }

    function shopeeBudgetInputKey(item) {
      const contentKey = [
        inputDateKey(item.date),
        normalizeCompare(item.advertiser),
        normalizeCompare(item.store),
        item.storeAds || 0,
        item.storeRevenue || 0,
        totalShopeeBudget(item)
      ].join("|");
      const idKey = item.editable && item.id ? `id:${item.id}` : null;
      return { idKey, contentKey };
    }

    function combinedShopeeBudgetInputs() {
      return mergeSheetAndLocalInputs(externalShopeeBudgetInputs, shopeeBudgetInputs, shopeeBudgetInputKey);
    }

    function shopeeBudgetRowsInRange(start, end) {
      const selectedStore = els.shopeeStoreSelect.value;
      return combinedShopeeBudgetInputs().filter(item => {
        const date = parseDateValue(item.date);
        return date &&
          date >= startOfDay(start) &&
          date <= startOfDay(end) &&
          (selectedStore === "all" || sameNormalizedValue(item.store, selectedStore));
      });
    }

    function buildShopeeProductInputBlocks() {
      els.shopeeProductInputs.innerHTML = SHOPEE_BUDGET_PRODUCTS.map(product => {
        const key = productKey(product);
        return `
          <div class="product-input-block">
            <h3>Produk ${escapeHtml(product)}</h3>
            <div class="form-grid">
              <label>Budget ${escapeHtml(product)}
                <input data-shopee-product="${escapeHtml(product)}" data-field="budget" id="shopee-${key}-budget" type="text" inputmode="numeric" placeholder="Contoh: 100,000">
              </label>
              <label>Impresi (Dilihat) ${escapeHtml(product)}
                <input data-shopee-product="${escapeHtml(product)}" data-field="impressions" id="shopee-${key}-impressions" type="text" inputmode="numeric" placeholder="Contoh: 10,000">
              </label>
              <label>Klik (Pengunjung) ${escapeHtml(product)}
                <input data-shopee-product="${escapeHtml(product)}" data-field="clicks" id="shopee-${key}-clicks" type="text" inputmode="numeric" placeholder="Contoh: 500">
              </label>
            </div>
          </div>
        `;
      }).join("");
      els.shopeeProductInputs.querySelectorAll("input").forEach(input => {
        input.addEventListener("input", () => normalizePlainNumberInput(input));
      });
    }

    function populateShopeeBudgetInputOptions() {
      const [start, end] = getShopeeRange();
      if (start && end) {
        els.shopeeBudgetDateInput.min = dateKey(start);
        els.shopeeBudgetDateInput.max = dateKey(end);
      }
      const today = startOfDay(new Date());
      const defaultDate = start && end && today >= startOfDay(start) && today <= startOfDay(end) ? today : start;
      els.shopeeBudgetDateInput.value = defaultDate ? dateKey(defaultDate) : "";

      marketBudgetOptions("shopee");
      if (els.shopeeStoreSelect.value !== "all") els.shopeeBudgetStoreInput.value = els.shopeeStoreSelect.value;
    }

    function openShopeeBudgetInputModal(item = null) {
      editingShopeeBudgetId = item?.id || "";
      buildShopeeProductInputBlocks();
      populateShopeeBudgetInputOptions();
      if (item) {
        els.shopeeBudgetDateInput.value = item.date;
        selectSavedStaff(els.shopeeBudgetAdvertiserInput, item.advertiser);
        els.shopeeBudgetStoreInput.value = item.store;
        els.shopeeStoreAdsInput.value = item.storeAds || "";
        els.shopeeStoreRevenueInput.value = item.storeRevenue || "";
        els.shopeeProductInputs.querySelectorAll("input[data-shopee-product]").forEach(input => {
          const product = input.dataset.shopeeProduct;
          const field = input.dataset.field;
          input.value = item.products?.[product]?.[field] || "";
        });
      } else {
        els.shopeeStoreAdsInput.value = "";
        els.shopeeStoreRevenueInput.value = "";
      }
      els.shopeeBudgetInputModal.classList.remove("hidden");
    }

    function closeShopeeBudgetInputModal() {
      editingShopeeBudgetId = "";
      els.shopeeBudgetInputForm.reset();
      els.shopeeBudgetInputModal.classList.add("hidden");
    }

    async function handleShopeeBudgetSubmit(event) {
      event.preventDefault();
      const products = emptyShopeeProductMetrics();
      els.shopeeProductInputs.querySelectorAll("input[data-shopee-product]").forEach(input => {
        const product = input.dataset.shopeeProduct;
        const field = input.dataset.field;
        products[product][field] = parseMoney(input.value);
      });
      const payload = {
        id: editingShopeeBudgetId || `shopee-budget-${Date.now()}`,
        date: els.shopeeBudgetDateInput.value,
        advertiser: els.shopeeBudgetAdvertiserInput.value,
        store: els.shopeeBudgetStoreInput.value,
        storeAds: parseMoney(els.shopeeStoreAdsInput.value),
        storeRevenue: parseMoney(els.shopeeStoreRevenueInput.value),
        products,
        source: "local",
        editable: true
      };
      await saveMarketForm("shopee", "budget", payload, editingShopeeBudgetId, event.currentTarget, closeShopeeBudgetInputModal);
    }

    function renderShopeeBudgetInputs() {
      const [start, end] = getShopeeRange();
      if (!start || !end) return;
      const rows = marketData.shopee?.entries.filter(row => row.kind === "budget") || [];
      const totals = rows.reduce((acc, row) => {
        acc.storeAds += row.storeAds || 0;
        acc.storeRevenue += row.storeRevenue || 0;
        acc.productBudget += totalShopeeProductMetric(row, "budget");
        acc.productImpressions += totalShopeeProductMetric(row, "impressions");
        acc.productClicks += totalShopeeProductMetric(row, "clicks");
        return acc;
      }, { storeAds: 0, storeRevenue: 0, productBudget: 0, productImpressions: 0, productClicks: 0 });
      const totalRow = `
        <tr class="total-row">
          ${reportCell("TOTAL")}
          ${reportCell(`${rows.length.toLocaleString("id-ID")} inputan`)}
          ${reportCell("-")}
          ${reportCell(currency(totals.storeAds))}
          ${reportCell(currency(totals.storeRevenue))}
          ${reportCell(currency(totals.productBudget))}
          ${reportCell(totals.productImpressions.toLocaleString("id-ID"))}
          ${reportCell(totals.productClicks.toLocaleString("id-ID"))}
          ${reportCell(currency(totals.storeAds + totals.productBudget))}
          ${reportCell("-")}
          ${reportCell("-")}
        </tr>
      `;
      const bodyRows = rows.map(row => `
        <tr>
          ${reportCell(longIndonesianDate(parseDateValue(row.date)))}
          ${reportCell(escapeHtml(row.advertiser || "-"))}
          ${reportCell(escapeHtml(row.store || "-"))}
          ${reportCell(currency(row.storeAds))}
          ${reportCell(currency(row.storeRevenue))}
          ${reportCell(currency(totalShopeeProductMetric(row, "budget")))}
          ${reportCell(totalShopeeProductMetric(row, "impressions").toLocaleString("id-ID"))}
          ${reportCell(totalShopeeProductMetric(row, "clicks").toLocaleString("id-ID"))}
          ${reportCell(currency(totalShopeeBudget(row)))}
          ${reportCell(escapeHtml(row.source || "Sheet"))}
          ${reportCell(row.editable ? `<span class="row-actions"><button class="row-action" data-shopee-input-action="edit" data-id="${escapeHtml(row.id)}">Edit</button><button class="row-action danger" data-shopee-input-action="delete" data-id="${escapeHtml(row.id)}">Hapus</button></span>` : `<span class="panel-note">${escapeHtml(row.source || "Sheet")}</span>`)}
        </tr>
      `).join("");
      els.shopeeBudgetInputBody.innerHTML = totalRow + (bodyRows || `
        <tr>
          ${reportCell("Belum ada input budget Shopee")}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell(currency(0))}
          ${reportCell(currency(0))}
          ${reportCell(currency(0))}
          ${reportCell("0")}
          ${reportCell("0")}
          ${reportCell(currency(0))}
          ${reportCell("-")}
          ${reportCell("-")}
        </tr>
      `);
    }

    const marketData = { shopee: null, tiktok: null };
    const marketRequests = { shopee: 0, tiktok: 0 };

    async function marketApi(channel, path, method = "GET", body) {
      const response = await fetch("/api/v1/marketplaces/" + channel + "/" + path, {
        method, cache: "no-store", headers: { Accept: "application/json", "Content-Type": "application/json",
          "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content },
        body: body ? JSON.stringify(body) : undefined
      });
      const data = await response.json();
      if (!response.ok) throw new Error(Object.values(data.errors || {}).flat()[0] || data.message || "Permintaan gagal.");
      return data;
    }

    function populateMarketStores(channel) {
      const select = els[channel + "StoreSelect"];
      const selected = select.value;
      const names = marketData[channel]?.stores || [];
      select.replaceChildren(new Option("Semua Toko", "all"), ...names.map(name => new Option(name, name)));
      select.value = names.includes(selected) ? selected : "all";
    }

    function marketBudgetOptions(channel) {
      const data = marketData[channel];
      for (const [field, names] of [["Store", data?.stores], ["Advertiser", data?.advertisers]]) {
        els[channel + "Budget" + field + "Input"]
          .replaceChildren(new Option("Pilih " + (field === "Store" ? "toko" : "advertiser"), ""), ...(names || []).map(name => new Option(name, name)));
      }
      const adv = document.getElementById(channel + "AdvSelect").value;
      if (adv) els[channel + "BudgetAdvertiserInput"].value = adv;
    }

    async function saveMarketForm(channel, kind, payload, id, form, close) {
      if (form.dataset.saving) return;
      form.dataset.saving = "true";
      try {
        await marketApi(channel, kind + (id ? "/" + id : ""), id ? "PUT" : "POST", payload);
        close();
        if (kind === "admin") await renderAdminMarketplacePage();
        else await renderMarketReport(channel);
      } catch (error) {
        alert("Gagal menyimpan input. " + error.message);
      } finally {
        delete form.dataset.saving;
      }
    }

    async function deleteMarketBudget(channel, id, button) {
      button.disabled = true;
      try {
        await marketApi(channel, "budget/" + id, "DELETE");
        await renderMarketReport(channel);
      } catch (error) {
        alert("Gagal menghapus budget. " + error.message);
      } finally {
        button.disabled = false;
      }
    }

    function renderShopeeReport() {
      return renderMarketReport("shopee");
    }

    async function renderMarketReport(channel) {
      if (activePage !== channel) return;
      const id = ++marketRequests[channel];
      const [start, end] = channel === "shopee" ? getShopeeRange() : getTiktokRange();
      const status = els[channel + "Status"];
      if (!start || !end || start > end) {
        status.textContent = "Periksa tanggal awal dan tanggal akhir.";
        return;
      }
      const store = els[channel + "StoreSelect"].value;
      const scoped = Boolean(store && store !== "all");
      const query = new URLSearchParams({from: dateKey(start), to: dateKey(end)});
      if (scoped) query.set("store", store);
      const advSelect = document.getElementById(channel + "AdvSelect");
      const adv = advSelect.value;
      if (adv) query.set("adv", adv);
      status.textContent = "Memuat laporan…";
      try {
        const data = await marketApi(channel, "report?" + query);
        if (id !== marketRequests[channel] || activePage !== channel) return;
        marketData[channel] = data;
        advSelect.replaceChildren(new Option("Semua Advertiser",""), ...data.advertisers.map(name => new Option(name,name)));
        advSelect.value = adv;
        populateMarketStores(channel);
        const daily = dateRangeSeries(start, end).map(date => ({
          date, gross: 0, budget: 0, manual: 0, admin: 0, impressions: 0, leads: 0, returned: 0, shipping: 0
        }));
        const days = new Map(daily.map(row => [dateKey(row.date), row]));
        const statuses = new Map();
        let orders = 0;
        data.sales.forEach(sale => {
          const day = days.get(sale.invoice_date);
          const gross = Number(sale.gross);
          const count = Number(sale.orders);
          day.gross += gross;
          orders += count;
          if (isReturnStatus(sale.status)) {
            day.returned += gross;
            day.shipping += Number(sale.shipping);
          }
          const group = statuses.get(sale.status) || {count: 0, gross: 0};
          group.count += count;
          group.gross += gross;
          statuses.set(sale.status, group);
        });
        data.entries.forEach(entry => {
          const day = days.get(entry.date);
          if (entry.kind === "admin") day.admin += entry.amount;
          else {
            day.budget += entry.amount;
            day.manual += Number(entry.storeRevenue || entry.dashboardRevenue || 0);
            day.impressions += Number(entry.impressions || 0);
            day.leads += Number(entry.leadDashboard || 0);
          }
        });
        const totals = {};
        for (const key of ["gross","budget","manual","admin","impressions","leads","returned","shipping"]) {
          totals[key] = daily.reduce((sum, row) => sum + row[key], 0);
        }
        const cost = totals.budget + totals.admin;
        const cac = percentRatio(cost, totals.gross);
        const today = startOfDay(new Date());
        const elapsed = daily.filter(row => row.date <= today).length;
        const sameMonth = dateKey(start).slice(0,7) === dateKey(end).slice(0,7);
        const monthDays = new Date(end.getFullYear(), end.getMonth()+1, 0).getDate();
        const metrics = {
          Gross: currency(totals.gross), Cac: percent(cac), Roas: cost ? roas(totals.gross / cost) : "—",
          Return: currency(totals.returned) + " (" + percent(percentRatio(totals.returned, totals.gross)) + ")",
          ReturnCost: currency(totals.shipping), Nett: currency(totals.gross - totals.returned),
          Projection: sameMonth && elapsed ? currency(totals.gross / elapsed * monthDays) : "—"
        };
        for (const [key, value] of Object.entries(metrics)) els[channel + key].textContent = scoped ? "—" : value;
        els[channel + "BudgetAdmin"].textContent = currency(cost);
        renderMarginAlert(channel, cac, !scoped && totals.gross > 0);
        const table = els[channel + "StatusBody"];
        table.innerHTML = [...statuses].map(([name, row]) => "<tr><td>" + orderStatusBadge(name) + "</td>" +
          reportCell(row.count.toLocaleString("id-ID")) + reportCell(currency(row.gross)) +
          reportCell(percent(percentRatio(row.gross, totals.gross))) + "</tr>").join("") ||
          '<tr><td colspan="4">' + (scoped ? "Nama toko belum tersedia pada transaksi API." : "Belum ada transaksi pada periode ini.") + '</td></tr>';
        renderMarketDaily(channel, daily, totals, scoped);
        if (channel === "shopee") renderShopeeBudgetInputs();
        else { renderTiktokBudgetInputs(); renderTiktokPamTable(); }
        const monthGross = daily.filter(row => row.date.getMonth() === end.getMonth() && row.date.getFullYear() === end.getFullYear())
          .reduce((sum, row) => sum + row.gross, 0);
        showChannelShare(channel, getChannelShare(channel, data.pareto));
        updateChannelTargetBannerWithCustom(channel, getChannelTarget(data.monthly_target, channel, data.pareto), monthGross);
        if (scoped) {
          document.getElementById(channel+"ActualDisplay").textContent = "—";
          document.getElementById(channel+"ProgressPercent").textContent = "—";
        }
        renderBudgetingProposalTable(channel, "#" + channel + "ProposalTableBody");
        status.textContent = scoped ? "Filter toko berlaku pada input budget dan admin. Nama toko belum tersedia pada transaksi Eridigma." :
          orders.toLocaleString("id-ID") + " transaksi Eridigma";
        if (adv) status.textContent += " · Biaya admin tercatat per toko. CAC dan ROAS advertiser memakai budget iklan saja.";
      } catch (error) {
        if (id === marketRequests[channel]) status.textContent = "Laporan gagal diperbarui. " + error.message;
      }
    }

    function renderMarketDaily(channel, rows, totals, scoped) {
      const ratio = (amount, base) => base > 0 ? percent(100 * amount / base) : "—";
      const multiple = (gross, cost) => cost > 0 ? roas(gross / cost) : "—";
      const cells = (row, label, previous) => {
        const cost = row.budget + row.admin;
        const api = value => scoped ? "—" : value;
        const values = [label, currency(row.budget), api(currency(row.gross)), api(ratio(row.budget, row.gross)),
          api(multiple(row.gross, row.budget)), currency(row.manual), ratio(row.budget, row.manual), multiple(row.manual, row.budget)];
        if (channel === "tiktok") values.push(row.impressions.toLocaleString("id-ID"), row.leads.toLocaleString("id-ID"),
          row.leads ? currency(row.budget / row.leads) : "—");
        const estimatedRate = channel === "shopee" ? 25 : 17;
        const estimatedCost = row.budget + row.gross * estimatedRate / 100;
        values.push(percent(estimatedRate), api(ratio(estimatedCost, row.gross)), api(multiple(row.gross, estimatedCost)),
          currency(row.admin), currency(cost), api(ratio(cost, row.gross)), api(multiple(row.gross, cost)),
          api(previous > 0 ? ratio(row.gross - previous, previous) : "—"));
        return values.map(value => reportCell(value)).join("");
      };
      els[channel + "DailyReportBody"].innerHTML = '<tr class="total-row">' + cells(totals, "TOTAL", null) + "</tr>" +
        rows.map((row, index) => "<tr>" + cells(row, longIndonesianDate(row.date), rows[index-1]?.gross) + "</tr>").join("");
    }

    function tiktokSourceRows() {
      return allRows.filter(row => row.source === "Marketplace" && normalizeCompare(row.type).includes("tiktok"));
    }

    function marketplaceRows() {
      return allRows.filter(row => row.source === "Marketplace");
    }

    let adminStores = {};
    let savedAdminRows = [];
    let adminMarketRequest = 0;

    function marketplacePlatforms() {
      return ["Shopee", "Tiktokshop"];
    }

    function marketplaceStores(platform = "all") {
      return platform === "all" ? Object.values(adminStores).flat() : adminStores[platform === "Shopee" ? "shopee" : "tiktok"] || [];
    }

    function updateAdminMarketplaceInputs(start, end) {
      els.adminMarketplaceStartDate.value = toInputDate(start);
      els.adminMarketplaceEndDate.value = toInputDate(end);
    }

    function getAdminMarketplaceRange() {
      return [parseDateValue(els.adminMarketplaceStartDate.value), parseDateValue(els.adminMarketplaceEndDate.value)];
    }

    function populateAdminMarketplaceFilters() {
      const currentPlatform = els.adminMarketplacePlatformFilter.value || "all";
      const currentStore = els.adminMarketplaceStoreFilter.value || "all";
      const platforms = marketplacePlatforms();
      els.adminMarketplacePlatformFilter.innerHTML = `<option value="all">Semua Platform</option>` +
        platforms.map(platform => `<option value="${escapeHtml(platform)}">${escapeHtml(platform)}</option>`).join("");
      els.adminMarketplacePlatformFilter.value = platforms.includes(currentPlatform) ? currentPlatform : "all";
      populateAdminMarketplaceStoreFilter(currentStore);
    }

    function populateAdminMarketplaceStoreFilter(currentStore = "all") {
      const stores = marketplaceStores(els.adminMarketplacePlatformFilter.value || "all");
      els.adminMarketplaceStoreFilter.innerHTML = `<option value="all">Semua Toko</option>` +
        stores.map(store => `<option value="${escapeHtml(store)}">${escapeHtml(store)}</option>`).join("");
      els.adminMarketplaceStoreFilter.value = stores.includes(currentStore) ? currentStore : "all";
    }

    function adminSummaryRowsInRange(rows, start, end) {
      const store = els.adminMarketplaceStoreFilter.value;
      return rows
        .filter(row =>
          row.date >= startOfDay(start) &&
          row.date <= startOfDay(end) &&
          (store === "all" || row.store === store)
        )
        .sort((a, b) => b.date - a.date);
    }

    function adminTotal(rows, field) {
      return rows.reduce((total, row) => total + (row[field] || 0), 0);
    }

    function adminAmountByDate(rows, start, end, selectedStore, field) {
      const byDate = new Map();
      rows.forEach(row => {
        if (
          row.date < startOfDay(start) ||
          row.date > startOfDay(end) ||
          (selectedStore !== "all" && row.store !== selectedStore)
        ) return;
        const key = dateKey(row.date);
        byDate.set(key, (byDate.get(key) || 0) + (row[field] || 0));
      });
      return byDate;
    }

    function dashboardBudgetInRange(start, end) {
      const advertiserBudget = combinedBudgetInputs().reduce((total, item) => {
        const date = parseDateValue(item.date);
        if (!date || date < startOfDay(start) || date > startOfDay(end)) return total;
        return total + (item.budget || 0);
      }, 0);
      const shopeeBudget = combinedShopeeBudgetInputs().reduce((total, item) => {
        const date = parseDateValue(item.date);
        if (!date || date < startOfDay(start) || date > startOfDay(end)) return total;
        return total + totalShopeeBudget(item);
      }, 0);
      const tiktokBudget = combinedTiktokBudgetInputs().reduce((total, item) => {
        const date = parseDateValue(item.date);
        if (!date || date < startOfDay(start) || date > startOfDay(end)) return total;
        return total + (item.budget || 0);
      }, 0);
      const shopeeAdmin = adminShopeeSummaryRows.reduce((total, row) =>
        row.date >= startOfDay(start) && row.date <= startOfDay(end) ? total + (row.totalAdmin || 0) : total, 0);
      const tiktokAdmin = adminTiktokSummaryRows.reduce((total, row) =>
        row.date >= startOfDay(start) && row.date <= startOfDay(end) ? total + (row.totalBiayaAdmin || 0) : total, 0);
      return {
        advertiserBudget,
        shopeeBudget,
        tiktokBudget,
        shopeeAdmin,
        tiktokAdmin,
        total: advertiserBudget + shopeeBudget + tiktokBudget + shopeeAdmin + tiktokAdmin
      };
    }

    function weeklyRowsInRange(start, end) {
      const budgetRows = weeklyReport.budgets.filter(item => {
        const date = parseDateValue(item.date);
        const product = canonicalProductName(item.product);
        return date &&
          date >= startOfDay(start) &&
          date <= startOfDay(end) &&
          Boolean(product);
      });
      const revenueRows = weeklyReport.rows.filter(row => row.segment === "ADV").filter(row =>
        row.date >= startOfDay(start) && row.date <= startOfDay(end)
      );
      const budgetMap = new Map();
      budgetRows.forEach(item => {
        const advertiser = cleanLabel(item.advertiser, "Tanpa advertiser");
        const product = canonicalProductName(item.product);
        const platform = cleanLabel(item.platform, "Meta");
        const key = `${normalizeCompare(advertiser)}|${normalizeCompare(platform)}|${normalizeCompare(product)}`;
        const current = budgetMap.get(key) || { advertiser, platform, product, budget: 0 };
        current.budget += item.budget || 0;
        budgetMap.set(key, current);
      });

      const revenueByAdvertiserPlatformProduct = new Map();
      const revenueByAdvertiser = new Map();
      revenueRows.forEach(row => {
        const advertiser = cleanLabel(row.advertiser, "Tanpa advertiser");
        const platform = cleanLabel(row.platformAdvertiser, "Tanpa platform");
        const product = canonicalProductName(row.product);
        const productKeyValue = `${normalizeCompare(advertiser)}|${normalizeCompare(platform)}|${normalizeCompare(product)}`;
        revenueByAdvertiserPlatformProduct.set(productKeyValue, (revenueByAdvertiserPlatformProduct.get(productKeyValue) || 0) + (row.revenue || 0));
        const advertiserKeyValue = normalizeCompare(advertiser);
        revenueByAdvertiser.set(advertiserKeyValue, {
          name: advertiser,
          revenue: (revenueByAdvertiser.get(advertiserKeyValue)?.revenue || 0) + (row.revenue || 0)
        });
      });

      revenueByAdvertiserPlatformProduct.forEach((revenue, key) => {
        const [advertiserKeyValue, platformKeyValue, productKeyValue] = key.split("|");
        const hasBudgetRow = [...budgetMap.values()].some(item =>
          normalizeCompare(item.advertiser) === advertiserKeyValue &&
          normalizeCompare(item.platform) === platformKeyValue &&
          normalizeCompare(item.product) === productKeyValue &&
          key.startsWith(`${normalizeCompare(item.advertiser)}|${normalizeCompare(item.platform)}|`)
        );
        if (!hasBudgetRow) {
          const revenueRow = revenueRows.find(row =>
            `${normalizeCompare(row.advertiser)}|${normalizeCompare(row.platformAdvertiser)}|${normalizeCompare(canonicalProductName(row.product))}` === key
          );
          if (revenueRow) {
            const platform = cleanLabel(revenueRow.platformAdvertiser, "Tanpa platform");
            const product = canonicalProductName(revenueRow.product);
            const mapKey = `${normalizeCompare(revenueRow.advertiser)}|${normalizeCompare(platform)}|${normalizeCompare(product)}`;
            budgetMap.set(mapKey, {
              advertiser: revenueRow.advertiser,
              platform,
              product,
              budget: 0
            });
          }
        }
      });

      const detailRows = [...budgetMap.values()].map(item => {
        const revenue = revenueByAdvertiserPlatformProduct.get(`${normalizeCompare(item.advertiser)}|${normalizeCompare(item.platform)}|${normalizeCompare(item.product)}`) || 0;
        return { ...item, revenue, cac: percentRatio(item.budget, revenue) };
      }).sort((a, b) =>
        a.advertiser.localeCompare(b.advertiser, "id-ID") ||
        a.platform.localeCompare(b.platform, "id-ID") ||
        a.product.localeCompare(b.product, "id-ID")
      );

      const advertiserTotals = new Map();
      detailRows.forEach(row => {
        const key = normalizeCompare(row.advertiser);
        const current = advertiserTotals.get(key) || { budget: 0, revenue: revenueByAdvertiser.get(key)?.revenue || 0 };
        current.budget += row.budget || 0;
        advertiserTotals.set(key, current);
      });

      return { detailRows, advertiserTotals };
    }

    function weeklyProductRowsInRange(start, end) {
      const budgetByProduct = new Map();
      weeklyReport.budgets.forEach(item => {
        const date = parseDateValue(item.date);
        if (!date || date < startOfDay(start) || date > startOfDay(end)) return;
        const product = canonicalProductName(item.product);
        budgetByProduct.set(product, (budgetByProduct.get(product) || 0) + (item.budget || 0));
      });
      const grossByProduct = new Map();
      weeklyReport.rows.filter(row => row.segment === "ADV").filter(row =>
        row.date >= startOfDay(start) && row.date <= startOfDay(end)
      ).forEach(row => {
        const product = canonicalProductName(row.product);
        grossByProduct.set(product, (grossByProduct.get(product) || 0) + (row.revenue || 0));
      });
      const crmByProduct = new Map();
      weeklyReport.rows.filter(row => row.segment === "CRM").filter(row =>
        row.date >= startOfDay(start) && row.date <= startOfDay(end)
      ).forEach(row => {
        const product = canonicalProductName(row.product);
        crmByProduct.set(product, (crmByProduct.get(product) || 0) + (row.revenue || 0));
      });
      const products = [...new Set([...budgetByProduct.keys(), ...grossByProduct.keys(), ...crmByProduct.keys()])]
        .filter(product => product && product !== "Tanpa produk")
        .sort((a, b) => a.localeCompare(b, "id-ID"));
      return products.map(product => {
        const budget = budgetByProduct.get(product) || 0;
        const grossRevenue = grossByProduct.get(product) || 0;
        const crmRevenue = crmByProduct.get(product) || 0;
        const totalRevenue = grossRevenue + crmRevenue;
        return {
          product,
          budget,
          grossRevenue,
          crmRevenue,
          totalRevenue,
          pureCac: percentRatio(budget, grossRevenue),
          afterCrmCac: percentRatio(budget, totalRevenue)
        };
      }).sort((a, b) => b.totalRevenue - a.totalRevenue);
    }

    function nextWeekRangeFrom(start) {
      const nextStart = addDays(startOfDay(start), 7);
      return [nextStart, addDays(nextStart, 6)];
    }

    function budgetScaleFromPam(pamRate, budget, revenue) {
      if (budget > 0 && revenue <= 0) return { factor: 0.5, status: "Reduce" };
      if (pamRate >= 20) return { factor: 1.2, status: "Scale" };
      if (pamRate >= 13) return { factor: 1.1, status: "Scale ringan" };
      if (pamRate >= 8) return { factor: 1, status: "Maintain" };
      if (pamRate >= 0) return { factor: 0.8, status: "Optimize" };
      return { factor: 0.5, status: "Reduce" };
    }

    function recommendationAdminRate(platform, shopeeAdmin, shopeeTax, tiktokAdmin) {
      const value = normalizeCompare(platform);
      if (value.includes("shopee")) return shopeeAdmin + shopeeTax;
      if (value.includes("tiktok")) return tiktokAdmin;
      return 0;
    }

    
    // ========== PARETO ALLOCATION ENGINE ==========
    const PARETO_PLATFORMS = {
        shopee: 45,
        soscom: 20,
        crm: 25,
        tiktokshop: 10
    };

    const PARETO_ADVERTISERS = {
        'multazim': 10,
        'other': 10
    };

    const PARETO_PRODUCTS = {
        'multazim': {
            'you & milk': 5,
            'eyebost pro': 5
        }
    };

    function getPreviousWeekDeficit(currentStart, currentEnd) {
        const savedTarget = weeklyReport.target;
        if (!savedTarget || savedTarget <= 0) return 0;
        
        const baseWeeklyTarget = savedTarget / 4;
        
        // Calculate previous week's date range
        const prevStart = new Date(currentStart.getTime() - 7 * 24 * 60 * 60 * 1000);
        const prevEnd = new Date(currentEnd.getTime() - 7 * 24 * 60 * 60 * 1000);
        
        // Sum revenue of previous week
        const prevRows = weeklyReport.rows.filter(row => row.date >= prevStart && row.date <= prevEnd);
        const prevRevenue = prevRows.reduce((sum, r) => sum + (r.revenue || 0), 0);
        
        // Deficit is target - actual
        return Math.max(0, baseWeeklyTarget - prevRevenue);
    }

    function buildParetoBudgetRecommendations(detailRows, settings, targetCrmRevenue = 0, weeklyTarget = 0) {
        if (weeklyTarget <= 0) {
            return buildBudgetRecommendations(detailRows, settings, targetCrmRevenue);
        }

        // Segment proposal rows by platform
        const shopeeRows = [];
        const tiktokshopRows = [];
        const soscomRows = [];
        const crmRows = [];

        detailRows.forEach(row => {
            const platform = (row.platform || '').toLowerCase();
            if (platform.includes('shopee')) {
                shopeeRows.push(row);
            } else if (platform.includes('tiktokshop')) {
                tiktokshopRows.push(row);
            } else if (platform.includes('meta') || platform.includes('facebook') || platform.includes('instagram') || platform.includes('google') || platform.includes('tiktok')) {
                soscomRows.push(row);
            } else {
                crmRows.push(row);
            }
        });

        // Calculate targets per category based on pareto
        const shares = weeklyReport.pareto;
        const platformShares = shares ? {shopee:shares.shopee, tiktokshop:shares.tiktok, soscom:shares.soscom, crm:shares.crm} : PARETO_PLATFORMS;
        const shopeeTotalTarget = (weeklyTarget * platformShares.shopee) / 100;
        const tiktokshopTotalTarget = (weeklyTarget * platformShares.tiktokshop) / 100;
        const soscomTotalTarget = (weeklyTarget * platformShares.soscom) / 100;
        const crmTotalTarget = (weeklyTarget * platformShares.crm) / 100;

        return detailRows.map((row, index) => {
            const platform = (row.platform || '').toLowerCase();
            const advertiser = (row.advertiser || '').toLowerCase();
            const product = (row.product || '').toLowerCase();
            
            let targetRevenue = 0;
            let paretoPercent = 0;

            if (platform.includes('shopee')) {
                targetRevenue = shopeeRows.length > 0 ? shopeeTotalTarget / shopeeRows.length : 0;
                paretoPercent = platformShares.shopee / (shopeeRows.length || 1);
            } else if (platform.includes('tiktokshop')) {
                targetRevenue = tiktokshopRows.length > 0 ? tiktokshopTotalTarget / tiktokshopRows.length : 0;
                paretoPercent = platformShares.tiktokshop / (tiktokshopRows.length || 1);
            } else if (platform.includes('meta') || platform.includes('facebook') || platform.includes('instagram') || platform.includes('google') || platform.includes('tiktok')) {
                // Soscom/Meta - divided by advertisers and products
                // Count unique soscom advertisers
                const uniqueAdv = [...new Set(soscomRows.map(r => (r.advertiser || '').toLowerCase()))];
                const advCount = uniqueAdv.length || 1;
                
                // Let's check advertiser specific pareto
                let advTarget = soscomTotalTarget / advCount;
                let advPercent = platformShares.soscom / advCount;
                
                if (!shares && advertiser.includes('multazim')) {
                    advTarget = (weeklyTarget * PARETO_ADVERTISERS.multazim) / 100;
                    advPercent = PARETO_ADVERTISERS.multazim;
                }

                // Count products for this advertiser
                const advProductRows = soscomRows.filter(r => (r.advertiser || '').toLowerCase() === advertiser);
                const uniqueProducts = [...new Set(advProductRows.map(r => (r.product || '').toLowerCase()))];
                const prodCount = (shares ? advProductRows.length : uniqueProducts.length) || 1;

                targetRevenue = advTarget / prodCount;
                paretoPercent = advPercent / prodCount;
            } else {
                targetRevenue = crmRows.length > 0 ? crmTotalTarget / crmRows.length : 0;
                paretoPercent = platformShares.crm / (crmRows.length || 1);
            }

            // Recommended Budget = targetRevenue * (historicalCAC / 100)
            const adminRate = recommendationAdminRate(row.platform, settings.shopeeAdmin, settings.shopeeTax, settings.tiktokAdmin);
            const historicalCac = row.cac || 20; // Default fallback to 20% CAC
            const recommendedBudget = targetRevenue * (historicalCac / 100);
            const adminCost = targetRevenue * adminRate / 100;
            const budgetAdmin = recommendedBudget + adminCost;
            const targetCac = historicalCac;
            const estimatedPamValue = targetRevenue - (targetRevenue * settings.hpp / 100) - budgetAdmin;
            const estimatedPamRate = percentRatio(estimatedPamValue, targetRevenue);

            return {
                ...row,
                recommendedBudget,
                targetCac,
                budgetAdmin,
                estimatedPamRate,
                status: 'Pareto ' + paretoPercent.toFixed(1) + '%',
                targetRevenue,
                safe: true
            };
        });
    }

    function makeProposalRowFromPareto(recommendation, index, settings) {
        return {
            id: 'pareto-' + index + '-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
            advertiser: recommendation.advertiser || '',
            platform: recommendation.platform || '',
            product: recommendation.product || '',
            mode: 'recommendation',
            recommendationBudget: recommendation.recommendedBudget || 0,
            recommendationTargetCac: recommendation.targetCac || 0,
            recommendationTargetRevenue: recommendation.targetRevenue || 0,
            manualBudget: '',
            manualTargetCac: '',
            crmRevenue: '',
            adminRate: recommendation.adminRate || 0,
            status: recommendation.status || ''
        };
    }


    function buildBudgetRecommendations(detailRows, settings, targetCrmRevenue = 0) {
      const baseRows = detailRows.map(row => {
        const adminRate = recommendationAdminRate(row.platform, settings.shopeeAdmin, settings.shopeeTax, settings.tiktokAdmin);
        const lastPamValue = row.revenue - (row.revenue * settings.hpp / 100) - row.budget;
        const lastPamRate = percentRatio(lastPamValue, row.revenue);
        const scale = budgetScaleFromPam(lastPamRate, row.budget, row.revenue);
        const targetRevenue = row.revenue > 0
          ? row.revenue * scale.factor
          : (row.budget > 0 ? row.budget / 0.75 : 0);
        const baseBudget = row.budget > 0
          ? row.budget * scale.factor
          : targetRevenue * 0.1;
        const adminCost = targetRevenue * adminRate / 100;
        return { ...row, adminRate, lastPamRate, scale, targetRevenue, baseBudget, adminCost };
      });
      const totalTargetRevenue = baseRows.reduce((total, row) => total + (row.targetRevenue || 0), 0) + targetCrmRevenue;
      const totalAdminCost = baseRows.reduce((total, row) => total + (row.adminCost || 0), 0);
      const maxBudgetPool = Math.max(0, totalTargetRevenue * ((100 - settings.hpp - settings.minPam) / 100) - totalAdminCost);
      const totalWeight = baseRows.reduce((total, row) => total + (row.baseBudget || row.targetRevenue || 0), 0);
      return baseRows.map(row => {
        const weight = row.baseBudget || row.targetRevenue || 0;
        const recommendedBudget = totalWeight > 0 ? maxBudgetPool * (weight / totalWeight) : 0;
        const budgetAdmin = recommendedBudget + row.adminCost;
        const targetCac = percentRatio(recommendedBudget, row.targetRevenue);
        const estimatedPamValue = row.targetRevenue - (row.targetRevenue * settings.hpp / 100) - row.adminCost - recommendedBudget;
        const estimatedPamRate = percentRatio(estimatedPamValue, row.targetRevenue);
        const status = row.targetRevenue <= 0
          ? "Belum ada data"
          : `Maksimal ${row.scale.status}`;
        return {
          ...row,
          recommendedBudget,
          targetCac,
          budgetAdmin,
          estimatedPamRate,
          status,
          safe: true
        };
      });
    }

    function weeklyMarketplaceRowsInRange(start, end) {
      const marketplaceRows = [];
      [
        {
          platform: "Shopee",
          rows: weeklyReport.rows.filter(row => row.segment === "Shopee").filter(row => row.date >= startOfDay(start) && row.date <= startOfDay(end)),
          budgets: weeklyReport.marketplace.filter(row => row.channel === "shopee" && row.kind === "budget"),
          budgetValue: item => Number(item.amount)
        },
        {
          platform: "Tiktokshop",
          rows: weeklyReport.rows.filter(row => row.segment === "Tiktokshop").filter(row => row.date >= startOfDay(start) && row.date <= startOfDay(end)),
          budgets: weeklyReport.marketplace.filter(row => row.channel === "tiktok" && row.kind === "budget"),
          budgetValue: item => Number(item.amount)
        }
      ].forEach(group => {
        const revenueMap = new Map();
        group.rows.forEach(row => {
          const advertiser = cleanLabel(row.advertiser, group.platform);
          const key = normalizeCompare(advertiser);
          const item = revenueMap.get(key) || {
            advertiser,
            platform: group.platform,
            product: group.platform,
            budget: 0,
            revenue: 0
          };
          item.revenue += row.revenue || 0;
          revenueMap.set(key, item);
        });
        group.budgets.forEach(item => {
          const date = parseDateValue(item.date);
          if (!date || date < startOfDay(start) || date > startOfDay(end)) return;
          const advertiser = cleanLabel(item.advertiser, group.platform);
          const key = normalizeCompare(advertiser);
          const row = revenueMap.get(key) || {
            advertiser,
            platform: group.platform,
            product: group.platform,
            budget: 0,
            revenue: 0
          };
          row.budget += group.budgetValue(item);
          revenueMap.set(key, row);
        });
        marketplaceRows.push(...[...revenueMap.values()].map(row => ({
          ...row,
          cac: percentRatio(row.budget, row.revenue)
        })));
      });
      return marketplaceRows;
    }

    function withWeeklyAdminRows(rows, start, end) {
      const from = dateKey(start);
      const to = dateKey(end);
      const fees = new Map();
      weeklyReport.marketplace.filter(item => item.kind === "admin" && item.date >= from && item.date <= to)
        .forEach(item => {
          const platform = item.channel === "shopee" ? "shopee" : "tiktokshop";
          fees.set(platform, (fees.get(platform) || 0) + Number(item.amount));
        });
      const weights = new Map();
      rows.forEach(row => {
        const platform = normalizeCompare(row.platform);
        weights.set(platform, (weights.get(platform) || 0) + Math.max(0, row.revenue || row.budget || 0));
      });
      const reviewed = rows.map(row => {
        const platform = normalizeCompare(row.platform);
        const weight = weights.get(platform);
        const adminCost = weight ? (fees.get(platform) || 0) * Math.max(0, row.revenue || row.budget || 0) / weight : 0;
        const budgetAdmin = row.budget + adminCost;
        return {...row, adminCost, budgetAdmin, cacAfterAdmin: percentRatio(budgetAdmin, row.revenue)};
      });
      fees.forEach((adminCost, platform) => {
        if (adminCost && !weights.get(platform)) reviewed.push({
          advertiser:"Belum teralokasi", platform:platform === "shopee" ? "Shopee" : "Tiktokshop",
          product:"Biaya admin toko", budget:0, revenue:0, cac:0, adminCost, budgetAdmin:adminCost, cacAfterAdmin:0
        });
      });
      return reviewed;
    }

    function budgetProposalSeed(rows, settings, targetCrmRevenue = 0) {
      return `${rows.map(row => `${row.advertiser}|${row.platform}|${row.product}|${Math.round(row.budget)}|${Math.round(row.revenue)}`).join("~")}||crm:${Math.round(targetCrmRevenue)}`;
    }

    function proposalAdminDefault(platform, settings) {
      const value = normalizeCompare(platform);
      if (value.includes("shopee")) return settings.shopeeAdmin + settings.shopeeTax;
      if (value.includes("tiktok")) return settings.tiktokAdmin;
      return 0;
    }

    function isCrmRow(row) {
      return normalizeCompare(row.advertiser) === "crm" || normalizeCompare(row.platform) === "crm";
    }

    function makeProposalRow(row, index, settings) {
      return {
        id: `proposal-${Date.now()}-${index}-${Math.floor(Math.random() * 10000)}`,
        mode: "recommendation",
        advertiser: row.advertiser,
        platform: row.platform,
        product: row.product,
        lastBudget: row.budget || 0,
        lastRevenue: row.revenue || 0,
        lastPamRate: row.lastPamRate || 0,
        recommendationBudget: row.recommendedBudget || 0,
        recommendationTargetRevenue: row.targetRevenue || 0,
        recommendationTargetCac: row.targetCac || 0,
        adminRate: proposalAdminDefault(row.platform, settings),
        manualBudget: "",
        manualTargetCac: "",
        crmRevenue: "",
        custom: false
      };
    }

    function ensureBudgetProposalRows(recommendations, settings, targetCrmRevenue = 0, weeklyTarget = 0) {
      const [start, end] = getSelectedWeekRange();
      const periodKey = `${dateKey(start)}|${dateKey(end)}`;
      const seed = JSON.stringify([weeklyTarget, weeklyReport.pareto, budgetProposalSeed(recommendations, settings, targetCrmRevenue)]);

      // If this period is locked, don't rebuild proposal rows
      if (weeklyProposalLockedPeriod === periodKey && weeklyProposalRows.length) {
        return;
      }

      // If seed is same and we have rows, don't rebuild
      if (weeklyProposalSeed === seed && weeklyProposalRows.length) return;

      if (weeklyTarget > 0) {
          const paretoRecs = buildParetoBudgetRecommendations(recommendations, settings, targetCrmRevenue, weeklyTarget);
          weeklyProposalRows = paretoRecs.map((row, index) => makeProposalRowFromPareto(row, index, settings));
      } else {
          weeklyProposalRows = recommendations.map((row, index) => makeProposalRow(row, index, settings));
      }
      weeklyProposalSeed = seed;
    }

    function effectiveProposal(row, settings) {
      if (isCrmRow(row)) {
        const targetRevenue = parseMoney(row.crmRevenue) || 0;
        const estimatedPamValue = targetRevenue - (targetRevenue * settings.hpp / 100);
        const estimatedPamRate = percentRatio(estimatedPamValue, targetRevenue);
        return {
          budget: 0,
          targetRevenue,
          targetCac: 0,
          adminCost: 0,
          budgetAdmin: 0,
          estimatedPamRate,
          safe: estimatedPamRate >= settings.minPam,
          status: targetRevenue ? "Revenue CRM" : "Isi Target Revenue",
          isCrm: true
        };
      }
      const manualBudget = parseMoney(row.manualBudget);
      const manualTargetCac = Number(row.manualTargetCac || 0);
      const useRecommendation = row.mode !== "manual";
      const budget = useRecommendation ? row.recommendationBudget : manualBudget;
      const targetCac = useRecommendation ? row.recommendationTargetCac : manualTargetCac;
      const targetRevenue = targetCac > 0 ? budget / (targetCac / 100) : (useRecommendation ? row.recommendationTargetRevenue : 0);
      const adminRate = Number(row.adminRate || 0);
      const adminCost = targetRevenue * adminRate / 100;
      const budgetAdmin = budget + adminCost;
      const estimatedPamValue = targetRevenue - (targetRevenue * settings.hpp / 100) - budgetAdmin;
      const estimatedPamRate = percentRatio(estimatedPamValue, targetRevenue);
      const safe = estimatedPamRate >= settings.minPam;
      return {
        budget,
        targetRevenue,
        targetCac,
        adminCost,
        budgetAdmin,
        estimatedPamRate,
        safe,
        status: targetRevenue ? (safe ? "Aman" : "Cek ulang") : "Manual kosong",
        isCrm: false
      };
    }

    function renderProposalOptions() {
      const platforms = [...new Set(weeklyReport.rows.map(row => row.platformAdvertiser).filter(Boolean))].sort();
      const products = [...new Set([...weeklyReport.products, "Shopee", "Tiktokshop"])];
      els.weeklyPlatformOptions.innerHTML = platforms.map(item => `<option value="${escapeHtml(item)}"></option>`).join("");
      els.weeklyProductOptions.innerHTML = products.map(item => `<option value="${escapeHtml(item)}"></option>`).join("");
    }

    function proposalAdvertiserOptions(current) {
      const recent = weeklyReport.advertisers || [];
      const names = current && !recent.includes(current) ? [current, ...recent] : recent;
      return '<option value="">Pilih advertiser</option>' + names.map(name =>
        '<option value="' + escapeHtml(name) + '"' + (name === current ? ' selected' : '') + '>' +
          escapeHtml(name) + '</option>'
      ).join("");
    }

    function renderBudgetProposalRows(settings) {
      renderProposalOptions();
      const locked = isCurrentProposalLocked();
      const disabledAttr = locked ? " disabled" : "";
      const rowDetails = weeklyProposalRows.map(row => ({ row, calc: effectiveProposal(row, settings) }));
      const nonCrmDetails = rowDetails.filter(item => !item.calc.isCrm);
      const hasCrmRows = rowDetails.some(item => item.calc.isCrm);
      const totalsBeforeCrm = proposalTotals(nonCrmDetails);
      const totalsAfterCrm = proposalTotals(rowDetails);
      const totalCacBefore = percentRatio(totalsBeforeCrm.budget, totalsBeforeCrm.targetRevenue);
      const totalCacAfterAdminBefore = percentRatio(totalsBeforeCrm.budgetAdmin, totalsBeforeCrm.targetRevenue);
      const totalCacAfter = percentRatio(totalsAfterCrm.budget, totalsAfterCrm.targetRevenue);
      const totalCacAfterAdminAfter = percentRatio(totalsAfterCrm.budgetAdmin, totalsAfterCrm.targetRevenue);
      const groups = new Map();
      rowDetails.forEach(item => {
        const key = `${normalizeCompare(item.row.advertiser)}|${normalizeCompare(item.row.platform)}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(item);
      });
      const bodyRows = [...groups.values()].map(items => {
        const groupTotals = items.reduce((acc, item) => {
          acc.budget += item.calc.budget || 0;
          acc.targetRevenue += item.calc.targetRevenue || 0;
          acc.adminCost += item.calc.adminCost || 0;
          acc.budgetAdmin += item.calc.budgetAdmin || 0;
          return acc;
        }, { budget: 0, targetRevenue: 0, adminCost: 0, budgetAdmin: 0 });
        const groupCac = percentRatio(groupTotals.budget, groupTotals.targetRevenue);
        const groupCacAfterAdmin = percentRatio(groupTotals.budgetAdmin, groupTotals.targetRevenue);
        const adminLabels = [...new Set(items.map(item => `${Number(item.row.adminRate || 0)}%`))];
        return items.map((item, index) => {
          const row = item.row;
          const calc = item.calc;
          const isCrm = calc.isCrm;
          return `
            <tr data-proposal-id="${escapeHtml(row.id)}"${isCrm ? ' style="background:#f5f3ff;"' : ""}>
              <td><select class="table-input" data-proposal-field="advertiser"${disabledAttr}>${proposalAdvertiserOptions(row.advertiser)}</select></td>
              <td><input class="table-input" data-proposal-field="platform" list="weeklyPlatformOptions" value="${escapeHtml(row.platform)}"${disabledAttr}></td>
              <td><input class="table-input" data-proposal-field="product" list="weeklyProductOptions" value="${escapeHtml(row.product)}"${disabledAttr}></td>
              <td>${isCrm ? `<span style="font-size:12px;font-weight:600;color:#6d28d9;">CRM</span>` : `
                <select class="table-input" data-proposal-field="mode"${disabledAttr}>
                  <option value="recommendation"${row.mode !== "manual" ? " selected" : ""}>Pakai rekomendasi</option>
                  <option value="manual"${row.mode === "manual" ? " selected" : ""}>Manual</option>
                </select>
              `}</td>
              <td>${isCrm ? "-" : `<input class="table-input" data-proposal-field="manualBudget" type="text" inputmode="numeric" placeholder="${currency(row.recommendationBudget)}" value="${row.mode === "manual" ? escapeHtml(row.manualBudget) : escapeHtml(String(Math.round(row.recommendationBudget || 0)))}"${row.mode !== "manual" ? " readonly" : ""}${disabledAttr}>`}</td>
              <td>${isCrm ? `<input class="table-input" data-proposal-field="crmRevenue" type="text" inputmode="numeric" placeholder="Isi target revenue CRM" value="${escapeHtml(String(row.crmRevenue || ""))}"${disabledAttr}>` : currency(calc.targetRevenue)}</td>
              <td>${isCrm ? "-" : `<input class="table-input" data-proposal-field="manualTargetCac" type="number" min="0" step="0.1" placeholder="${percent(row.recommendationTargetCac)}" value="${row.mode === "manual" ? escapeHtml(row.manualTargetCac) : (row.recommendationTargetCac || 0).toFixed(1)}"${row.mode !== "manual" ? " readonly" : ""}${disabledAttr}>`}</td>
              ${index === 0 ? `
                <td rowspan="${items.length}">${currency(groupTotals.budget)}</td>
                <td rowspan="${items.length}">${currency(groupTotals.targetRevenue)}</td>
                <td rowspan="${items.length}">${groupTotals.targetRevenue ? percent(groupCac) : "-"}</td>
                <td rowspan="${items.length}">${currency(groupTotals.adminCost)}</td>
                <td rowspan="${items.length}">${adminLabels.length === 1 ? adminLabels[0] : "-"}</td>
                <td rowspan="${items.length}">${currency(groupTotals.budgetAdmin)}</td>
                <td rowspan="${items.length}">${groupTotals.targetRevenue ? percent(groupCacAfterAdmin) : "-"}</td>
              ` : ""}
              <td><button class="row-action danger" data-delete-proposal type="button"${disabledAttr}>Hapus</button></td>
            </tr>
          `;
        }).join("");
      }).join("");
      els.budgetRecommendationBody.innerHTML = bodyRows ? `
        ${bodyRows}
        <tr class="total-row">
          <td>Total Pengajuan Before CRM</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>${currency(totalsBeforeCrm.budget)}</td>
          <td>${currency(totalsBeforeCrm.targetRevenue)}</td>
          <td>${percent(totalCacBefore)}</td>
          <td>${currency(totalsBeforeCrm.adminCost)}</td>
          <td>-</td>
          <td>${currency(totalsBeforeCrm.budgetAdmin)}</td>
          <td>${percent(totalCacAfterAdminBefore)}</td>
          <td>-</td>
        </tr>
        <tr class="total-row">
          <td>Total Pengajuan After CRM</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>${currency(totalsAfterCrm.budget)}</td>
          <td>${currency(totalsAfterCrm.targetRevenue)}</td>
          <td>${percent(totalCacAfter)}</td>
          <td>${currency(totalsAfterCrm.adminCost)}</td>
          <td>-</td>
          <td>${currency(totalsAfterCrm.budgetAdmin)}</td>
          <td>${percent(totalCacAfterAdminAfter)}</td>
          <td>-</td>
        </tr>
      ` : `<tr><td colspan="15">Belum ada draft pengajuan. Ketik "CRM" di kolom Nama ADV atau Kanal untuk menambah baris target revenue CRM.</td></tr>`;
      els.budgetProposalPamBody.innerHTML = pamSummaryHtml({
        hppRate: settings.hpp,
        revenue: totalsBeforeCrm.targetRevenue,
        budget: totalsBeforeCrm.budget,
        budgetAdmin: totalsBeforeCrm.budgetAdmin,
        minPam: settings.minPam,
        extraAfterAdmin: hasCrmRows ? {
          label: "PAM After Admin + CRM",
          revenue: totalsAfterCrm.targetRevenue,
          budgetAdmin: totalsBeforeCrm.budgetAdmin
        } : null
      });
      updateProposalLockUI();
    }

    function proposalTotals(rowDetails) {
      return rowDetails.reduce((acc, item) => {
        acc.budget += item.calc.budget || 0;
        acc.targetRevenue += item.calc.targetRevenue || 0;
        acc.adminCost += item.calc.adminCost || 0;
        acc.budgetAdmin += item.calc.budgetAdmin || 0;
        return acc;
      }, { budget: 0, targetRevenue: 0, adminCost: 0, budgetAdmin: 0 });
    }

    function crmRevenueInRange(start, end) {
      return weeklyReport.rows.filter(row => row.segment === "CRM").filter(row =>
        row.date >= startOfDay(start) && row.date <= startOfDay(end)
      ).reduce((total, row) => total + (row.revenue || 0), 0);
    }

    function pamSummaryHtml({ hppRate, revenue, budget, budgetAdmin = budget, minPam, extraAfterAdmin = null }) {
      const hppValue = revenue * hppRate / 100;
      const pamBeforeValue = revenue - hppValue - budget;
      const pamBeforeRate = percentRatio(pamBeforeValue, revenue);
      const pamAfterValue = revenue - hppValue - budgetAdmin;
      const pamAfterRate = percentRatio(pamAfterValue, revenue);
      const hasAdmin = budgetAdmin !== budget;
      let extraRow = "";
      if (extraAfterAdmin) {
        const exRevenue = extraAfterAdmin.revenue || 0;
        const exBudgetAdmin = extraAfterAdmin.budgetAdmin || 0;
        const exHppValue = exRevenue * hppRate / 100;
        const exPamValue = exRevenue - exHppValue - exBudgetAdmin;
        const exPamRate = percentRatio(exPamValue, exRevenue);
        extraRow = `<div class="pam-summary-row"><span>${escapeHtml(extraAfterAdmin.label)}</span><strong class="${exPamRate >= minPam ? "good" : "bad"}">${percent(exPamRate)}</strong><span>${currency(exPamValue)}</span></div>`;
      }
      return `
        <div class="pam-summary-row"><span>HPP</span><strong>${percent(hppRate)}</strong><span>${currency(hppValue)}</span></div>
        <div class="pam-summary-row"><span>PAM</span><strong class="${pamBeforeRate >= minPam ? "good" : "bad"}">${percent(pamBeforeRate)}</strong><span>${currency(pamBeforeValue)}</span></div>
        ${hasAdmin ? `<div class="pam-summary-row"><span>PAM After Admin</span><strong class="${pamAfterRate >= minPam ? "good" : "bad"}">${percent(pamAfterRate)}</strong><span>${currency(pamAfterValue)}</span></div>` : ""}
        ${extraRow}
        <div class="pam-summary-row"><span>Minimal PAM</span><strong>${percent(minPam)}</strong><span>${(hasAdmin ? pamAfterRate : pamBeforeRate) >= minPam ? "Aman" : "Belum aman"}</span></div>
      `;
    }


    function renderWeeklyAfterCrm(reviewRows, totalBudget, totalRevenue, crmRevenue, settings) {
      const totalAdmin = reviewRows.reduce((total, row) => total + (row.adminCost || 0), 0);
      const totalBudgetAdmin = totalBudget + totalAdmin;
      const totalRevenueAfterCrm = totalRevenue + crmRevenue;
      const totalCacAfterCrm = percentRatio(totalBudget, totalRevenueAfterCrm);
      const totalCacAfterAdminCrm = percentRatio(totalBudgetAdmin, totalRevenueAfterCrm);
      const body = reviewRows.map(row => `
        <tr>
          <td>${escapeHtml(row.advertiser)}</td>
          <td>${escapeHtml(row.platform)}</td>
          <td>${escapeHtml(row.product)}</td>
          <td>${currency(row.budget)}</td>
          <td>${currency(row.revenue)}</td>
          <td>${row.revenue ? percent(row.cac) : "-"}</td>
          <td>${currency(row.budget)}</td>
          <td>${currency(row.revenue)}</td>
          <td>${row.revenue ? percent(row.cac) : "-"}</td>
          <td>${row.adminCost ? currency(row.adminCost) : "-"}</td>
          <td>${currency(row.budgetAdmin || row.budget)}</td>
          <td>${row.revenue ? percent(row.cacAfterAdmin || row.cac) : "-"}</td>
        </tr>
      `).join("");
      els.weeklyAfterCrmBody.innerHTML = `
        ${body || `<tr><td colspan="12">Belum ada data weekly pada periode ini.</td></tr>`}
        <tr>
          <td>Omset CRM</td>
          <td>CRM</td>
          <td>-</td>
          <td>${currency(0)}</td>
          <td>${currency(crmRevenue)}</td>
          <td>-</td>
          <td>${currency(0)}</td>
          <td>${currency(crmRevenue)}</td>
          <td>-</td>
          <td>-</td>
          <td>${currency(0)}</td>
          <td>-</td>
        </tr>
        <tr class="total-row">
          <td>Total After CRM</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>${currency(totalBudget)}</td>
          <td>${currency(totalRevenueAfterCrm)}</td>
          <td>${percent(totalCacAfterCrm)}</td>
          <td>${currency(totalAdmin)}</td>
          <td>${currency(totalBudgetAdmin)}</td>
          <td>${percent(totalCacAfterAdminCrm)}</td>
        </tr>
      `;
      els.weeklyAfterCrmPamBody.innerHTML = pamSummaryHtml({
        hppRate: settings.hpp,
        revenue: totalRevenueAfterCrm,
        budget: totalBudget,
        budgetAdmin: totalBudgetAdmin,
        minPam: settings.minPam
      });
    }

    function currentWeeklySettings() {
      return {
        hpp: Number(els.weeklyHppInput.value || 46),
        minPam: Number(els.weeklyMinPamInput.value || 13),
        shopeeAdmin: Number(els.weeklyShopeeAdminInput.value || 18),
        shopeeTax: Number(els.weeklyShopeeTaxInput.value || 11),
        tiktokAdmin: Number(els.weeklyTiktokAdminInput.value || 16)
      };
    }

    function addManualBudgetProposalRow() {
      const settings = currentWeeklySettings();
      weeklyProposalRows.push({
        id: `manual-proposal-${Date.now()}`,
        mode: "manual",
        advertiser: "",
        platform: "Meta",
        product: "",
        lastBudget: 0,
        lastRevenue: 0,
        lastPamRate: 0,
        recommendationBudget: 0,
        recommendationTargetRevenue: 0,
        recommendationTargetCac: 0,
        adminRate: proposalAdminDefault("Meta", settings),
        manualBudget: "",
        manualTargetCac: "",
        crmRevenue: "",
        custom: true
      });
      renderWeeklyBudgetingPage();
    }

    function updateProposalRow(id, field, value, shouldRender = false) {
      const row = weeklyProposalRows.find(item => item.id === id);
      if (!row) return;
      row[field] = value;
      if (field === "platform") row.adminRate = proposalAdminDefault(value, currentWeeklySettings());
      if (field === "mode" && value === "manual") {
        row.manualBudget = "";
        row.manualTargetCac = "";
      }
      if (shouldRender) renderWeeklyBudgetingPage();
    }

    // ─── TARGET MANAGEMENT & WARNING SYSTEM ──────────────────────────────────
    // Target bulanan & revenue progress tracking

    function updateTargetProgress(weeklyRevenue, monthlyRevenue, monthlyTarget) {
      if (!monthlyTarget || monthlyTarget <= 0) {
        // Reset progress if no target set
        els.monthlyRevenueAchieved.textContent = currency(monthlyRevenue);
        els.monthlyProgressPercent.textContent = "0%";
        els.monthlyProgressFill.style.width = "0%";
        els.monthlyTargetDisplay.textContent = "Rp0";

        els.weeklyRevenueAchieved.textContent = currency(weeklyRevenue);
        els.weeklyProgressPercent.textContent = "0%";
        els.weeklyProgressFill.style.width = "0%";
        els.weeklyTargetDisplay.textContent = "Rp0";
        return;
      }

      // Monthly progress
      const monthlyProgress = Math.min((monthlyRevenue / monthlyTarget) * 100, 100);
      els.monthlyRevenueAchieved.textContent = currency(monthlyRevenue);
      els.monthlyProgressPercent.textContent = `${monthlyProgress.toFixed(1)}%`;
      els.monthlyProgressFill.style.width = `${monthlyProgress}%`;
      els.monthlyTargetDisplay.textContent = currency(monthlyTarget);

      // Weekly progress (based on weekly portion of monthly target)
      const weeklyTarget = monthlyTarget / 4; // 4 weeks in a month
      const weeklyProgress = Math.min((weeklyRevenue / weeklyTarget) * 100, 100);
      els.weeklyRevenueAchieved.textContent = currency(weeklyRevenue);
      els.weeklyProgressPercent.textContent = `${weeklyProgress.toFixed(1)}%`;
      els.weeklyProgressFill.style.width = `${weeklyProgress}%`;
      els.weeklyTargetDisplay.textContent = currency(weeklyTarget);

      // Update progress bar color based on percentage
      els.monthlyProgressFill.className = "progress-fill";
      els.weeklyProgressFill.className = "progress-fill";

      if (monthlyProgress >= 100) els.monthlyProgressFill.classList.add("success");
      else if (monthlyProgress >= 75) els.monthlyProgressFill.classList.add("warning");

      if (weeklyProgress >= 100) els.weeklyProgressFill.classList.add("success");
      else if (weeklyProgress >= 75) els.weeklyProgressFill.classList.add("warning");
    }

    // Warning system for Shopee/Tiktok revenue > 60%
    function checkRevenueDistribution(reviewRows) {
      const platformTotals = new Map();
      let totalRevenue = 0;

      reviewRows.forEach(row => {
        const platform = row.platform;
        const revenue = row.revenue || 0;

        if (!platformTotals.has(platform)) {
          platformTotals.set(platform, 0);
        }
        platformTotals.set(platform, platformTotals.get(platform) + revenue);
        totalRevenue += revenue;
      });

      const warnings = [];
      if (totalRevenue <= 0) return warnings;

      // Check Shopee revenue percentage
      const shopeeRevenue = platformTotals.get("Shopee") || 0;
      const shopeePercent = totalRevenue > 0 ? (shopeeRevenue / totalRevenue) * 100 : 0;
      if (shopeePercent > 60) {
        warnings.push({
          platform: "Shopee",
          percentage: shopeePercent,
          revenue: shopeeRevenue,
          message: `Revenue Shopee ${shopeePercent.toFixed(1)}% > 60% (Rp${currency(shopeeRevenue).replace("Rp", "")})`
        });
      }

      // Check Tiktokshop revenue percentage
      const tiktokRevenue = platformTotals.get("Tiktokshop") || 0;
      const tiktokPercent = totalRevenue > 0 ? (tiktokRevenue / totalRevenue) * 100 : 0;
      if (tiktokPercent > 60) {
        warnings.push({
          platform: "Tiktokshop",
          percentage: tiktokPercent,
          revenue: tiktokRevenue,
          message: `Revenue Tiktokshop ${tiktokPercent.toFixed(1)}% > 60% (Rp${currency(tiktokRevenue).replace("Rp", "")})`
        });
      }

      return warnings;
    }

    function applyRevenueWarnings(warnings) {
      // For now, we'll show warnings in console and display them
      if (warnings.length === 0) return;

      console.warn("⚠️ Revenue Distribution Warnings:", warnings);

      // We'll add visual warnings later when we implement the UI
      warnings.forEach(warning => {
        console.warn(`  • ${warning.message}`);
      });
    }

    // WoW (Week-over-Week) comparison
    function calculateWoWComparison(currentWeekData, previousWeekData) {
      if (!currentWeekData || !previousWeekData) {
        return {
          budget: { value: 0, percent: 0, direction: 'neutral' },
          revenue: { value: 0, percent: 0, direction: 'neutral' },
          cac: { value: 0, percent: 0, direction: 'neutral' },
          pam: { value: 0, percent: 0, direction: 'neutral' }
        };
      }

      const wow = {
        budget: calculateChange(currentWeekData.totalBudget, previousWeekData.totalBudget),
        revenue: calculateChange(currentWeekData.totalRevenue, previousWeekData.totalRevenue),
        cac: calculateChange(currentWeekData.totalCac, previousWeekData.totalCac, true),
        pam: calculateChange(currentWeekData.pamRate, previousWeekData.pamRate, true)
      };

      return wow;
    }

    function calculateChange(current, previous, isPercentage = false) {
      if (previous === 0 || previous === null || previous === undefined) {
        return { value: 0, percent: 0, direction: 'neutral' };
      }

      const change = current - previous;
      const percent = isPercentage ? change : (change / previous) * 100;

      return {
        value: change,
        percent: Math.abs(percent),
        direction: percent > 0 ? 'up' : percent < 0 ? 'down' : 'neutral'
      };
    }

    const reportCache = new Map();
    let weeklyReport = {rows: [], budgets: [], marketplace: [], products: []};
    let productReport = {rows: [], products: []};
    let returnRows = [];
    const reportVersions = {};

    function operationLines(sale) {
      const platform = String(sale.adv_platform || "").trim();
      const normalized = platform.toLowerCase().replace(/\s+/g, "");
      const marketplace = ["shopee", "tiktokshop"].includes(normalized);
      const repeat = Number(sale.cs_ro) === 1 || normalized === "crm";
      const segment = marketplace ? (normalized === "shopee" ? "Shopee" : "Tiktokshop") :
        repeat ? "CRM" : normalized.includes("meta") ? "ADV" : "Lainnya";
      const base = {
        segment, source: marketplace ? "Marketplace" : "Webot", platformAdvertiser: platform,
        type: marketplace ? segment : repeat ? "Repeat Customer" : "New Customer",
        advertiser: sale.adv || "", cs: sale.cs_name || "", orderId: String(sale.code || sale.id),
        date: parseDateValue(sale.invoice_date), status: sale.status, resi: sale.tracking_no,
        returnDate: parseDateValue(sale.return_date), province: sale.province, expedition: sale.expedition,
        customerName: sale.customer_name, customerPhoneRaw: sale.customer_phone, customerPhone: cleanPhone(sale.customer_phone),
        returnCost: sale.shipping_fee == null ? null : Number(sale.shipping_fee)
      };
      const lines = sale.items.map(item => ({...base, product: item.product_name, quantity: Number(item.quantity), revenue: Number(item.omset)}));
      const remainder = Math.round(100 * (Number(sale.omset) - lines.reduce((sum, item) => sum + item.revenue, 0))) / 100;
      if (remainder || !lines.length) lines.push({...base, product: "Tanpa rincian produk", quantity: 0, revenue: remainder});
      return lines;
    }

    async function fetchOperations(page, start, end) {
      const query = new URLSearchParams();
      if (start && end) { query.set("from", dateKey(start)); query.set("to", dateKey(end)); }
      let result;
      do {
        const response = await fetch("/api/v1/operations/" + page + "?" + query, {cache:"no-store", headers:{Accept:"application/json"}});
        if (!response.ok) throw new Error("HTTP " + response.status);
        const data = await response.json();
        if (!result) result = {...data, rows:[], budgets:(data.budgets || []).map(row => ({...row, budget:Number(row.budget)}))};
        for (const sale of data.rows) result.rows.push(...operationLines(sale));
        if (!data.after) return result;
        query.set("after", data.after);
      } while (true);
    }

    async function periodReport(page, start, end, status, scope = page) {
      const key = dateKey(start) + "|" + dateKey(end);
      const version = reportVersions[scope] = (reportVersions[scope] || 0) + 1;
      let cached = reportCache.get(scope);
      if (cached?.key !== key) {
        status.textContent = "Memuat data Eridigma…";
        cached = {key, promise:fetchOperations(page, start, end)};
        reportCache.set(scope, cached);
      }
      try {
        const data = await cached.promise;
        return version === reportVersions[scope] ? data : null;
      } catch (error) {
        if (reportCache.get(scope) === cached) reportCache.delete(scope);
        if (version === reportVersions[scope]) status.textContent = "Gagal memuat data Eridigma. " + error.message;
        return null;
      }
    }

    async function renderWeeklyBudgetingPage() {
      if (activePage !== "weekly-budgeting") return;
      const [start, end] = getSelectedWeekRange();
      const data = await periodReport("weekly", addDays(start,-21), end, els.weeklyAdvertiserStatus);
      if (!data || activePage !== "weekly-budgeting") return;
      weeklyReport = data;
      const periodKeyNow = `${dateKey(start)}|${dateKey(end)}`;
      if (periodKeyNow !== lastLoadedProposalPeriodKey) {
        loadProposalForCurrentPeriod();
        lastLoadedProposalPeriodKey = periodKeyNow;
      }
      const [nextStart, nextEnd] = nextWeekRangeFrom(start);
      const label = compactPeriodLabel(start, end);
      const settings = currentWeeklySettings();
      const { detailRows, advertiserTotals } = weeklyRowsInRange(start, end);
      const marketplaceReviewRows = weeklyMarketplaceRowsInRange(start, end);
      const reviewRows = withWeeklyAdminRows(detailRows.concat(marketplaceReviewRows), start, end);
      const proposalSourceRows = reviewRows;
      const productRows = weeklyProductRowsInRange(start, end);
      const weeklyCrmRevenue = crmRevenueInRange(start, end);
      const targetCrmRevenue = weeklyCrmRevenue;
      const [cStart, cEnd] = getSelectedWeekRange();
      const prevDeficit = getPreviousWeekDeficit(cStart, cEnd);
      const baseWeeklyTarget = (weeklyReport.target || 0) / 4;
      const weeklyTarget = baseWeeklyTarget > 0 ? baseWeeklyTarget + prevDeficit : 0;

      // Update deficit display in UI
      const deficitDiv = document.getElementById('weeklyDeficitDisplay');
      if (deficitDiv) {
          if (prevDeficit > 0) {
              deficitDiv.innerHTML = 'Defisit Pekan Lalu: <strong style="color:#c2415d;">' + currency(prevDeficit) + '</strong> (Target baru: ' + currency(weeklyTarget) + ')';
          } else {
              deficitDiv.innerHTML = '';
          }
      }

      const budgetRecommendations = buildBudgetRecommendations(proposalSourceRows, settings, targetCrmRevenue);
      ensureBudgetProposalRows(budgetRecommendations, settings, targetCrmRevenue, weeklyTarget);
      const totalBudget = reviewRows.reduce((total, row) => total + (row.budget || 0), 0);
      const totalRevenue = reviewRows.reduce((total, row) => total + (row.revenue || 0), 0);
      const totalAdmin = reviewRows.reduce((total, row) => total + (row.adminCost || 0), 0);
      const totalBudgetAdmin = totalBudget + totalAdmin;
      const totalCac = percentRatio(totalBudget, totalRevenue);
      const totalCacAfterAdmin = percentRatio(totalBudgetAdmin, totalRevenue);
      const hppRate = settings.hpp;
      const pamValue = totalRevenue - (totalRevenue * hppRate / 100) - totalBudget;
      const pamRate = percentRatio(pamValue, totalRevenue);

      els.weeklyAdvertiserTitle.textContent = `Performa Advertiser Periode ${label}`;
      els.nextWeekBudgetTitle.textContent = `Pengajuan Budget Marketing Advertiser Periode ${compactPeriodLabel(nextStart, nextEnd)}`;
      els.weeklyPeriodNote.textContent = `${start.toLocaleDateString("id-ID")} - ${end.toLocaleDateString("id-ID")}`;
      els.weeklyAdvertiserStatus.textContent = `${reviewRows.length.toLocaleString("id-ID")} baris review`;
      els.weeklyTotalBudget.textContent = currency(totalBudget);
      els.weeklyTotalRevenue.textContent = currency(totalRevenue);
      els.weeklyTotalCac.textContent = percent(totalCac);
      els.weeklyPamKpi.textContent = percent(pamRate);
      els.weeklyPamKpi.className = pamValue >= 0 ? "delta-up" : "delta-down";

      const rowsByAdvertiser = new Map();
      const allAdvertiserTotals = new Map();
      reviewRows.forEach(row => {
        const key = normalizeCompare(row.advertiser);
        if (!rowsByAdvertiser.has(key)) rowsByAdvertiser.set(key, []);
        rowsByAdvertiser.get(key).push(row);
        const current = allAdvertiserTotals.get(key) || { budget: 0, revenue: 0, adminCost: 0, budgetAdmin: 0 };
        current.budget += row.budget || 0;
        current.revenue += row.revenue || 0;
        current.adminCost += row.adminCost || 0;
        current.budgetAdmin += row.budgetAdmin || row.budget || 0;
        allAdvertiserTotals.set(key, current);
      });

      const body = [];
      rowsByAdvertiser.forEach((rows, key) => {
        const totals = allAdvertiserTotals.get(key) || advertiserTotals.get(key) || { budget: 0, revenue: 0, adminCost: 0, budgetAdmin: 0 };
        rows.forEach((row, index) => {
          body.push(`
            <tr>
              ${index === 0 ? `<td rowspan="${rows.length}">${escapeHtml(row.advertiser)}</td>` : ""}
              <td>${escapeHtml(row.platform)}</td>
              <td>${escapeHtml(row.product)}</td>
              <td>${currency(row.budget)}</td>
              <td>${currency(row.revenue)}</td>
              <td>${row.revenue ? percent(row.cac) : "-"}</td>
              ${index === 0 ? `
                <td rowspan="${rows.length}">${currency(totals.budget)}</td>
                <td rowspan="${rows.length}">${currency(totals.revenue)}</td>
                <td rowspan="${rows.length}">${totals.revenue ? percent(percentRatio(totals.budget, totals.revenue)) : "-"}</td>
                <td rowspan="${rows.length}">${totals.adminCost ? currency(totals.adminCost) : "-"}</td>
                <td rowspan="${rows.length}">${currency(totals.budgetAdmin || totals.budget)}</td>
                <td rowspan="${rows.length}">${totals.revenue ? percent(percentRatio(totals.budgetAdmin || totals.budget, totals.revenue)) : "-"}</td>
              ` : ""}
            </tr>
          `);
        });
      });
      els.weeklyAdvertiserBody.innerHTML = `
        ${body.join("") || `<tr><td colspan="12">Belum ada data weekly pada periode ini.</td></tr>`}
        <tr class="total-row">
          <td>Total</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>-</td>
          <td>${currency(totalBudget)}</td>
          <td>${currency(totalRevenue)}</td>
          <td>${percent(totalCac)}</td>
          <td>${currency(totalAdmin)}</td>
          <td>${currency(totalBudgetAdmin)}</td>
          <td>${percent(totalCacAfterAdmin)}</td>
        </tr>
      `;
      els.weeklyPamBody.innerHTML = `
        <div class="pam-summary-row"><span>HPP</span><strong>${percent(hppRate)}</strong><span>${currency(totalRevenue * hppRate / 100)}</span></div>
        <div class="pam-summary-row"><span>PAM</span><strong class="${pamRate >= settings.minPam ? "good" : "bad"}">${percent(pamRate)}</strong><span>${currency(pamValue)}</span></div>
        <div class="pam-summary-row"><span>PAM After Admin</span><strong class="${percentRatio(totalRevenue - (totalRevenue * hppRate / 100) - totalBudgetAdmin, totalRevenue) >= settings.minPam ? "good" : "bad"}">${percent(percentRatio(totalRevenue - (totalRevenue * hppRate / 100) - totalBudgetAdmin, totalRevenue))}</strong><span>${currency(totalRevenue - (totalRevenue * hppRate / 100) - totalBudgetAdmin)}</span></div>
      `;
      renderWeeklyAfterCrm(reviewRows, totalBudget, totalRevenue, weeklyCrmRevenue, settings);
      els.weeklyProductBody.innerHTML = productRows.map(row => `
        <tr>
          <td>${escapeHtml(row.product)}</td>
          <td>${currency(row.budget)}</td>
          <td>${currency(row.grossRevenue)}</td>
          <td>${currency(row.crmRevenue)}</td>
          <td>${currency(row.totalRevenue)}</td>
          <td>${row.grossRevenue ? percent(row.pureCac) : "-"}</td>
          <td>${row.totalRevenue ? percent(row.afterCrmCac) : "-"}</td>
        </tr>
      `).join("") || `<tr><td colspan="7">Belum ada data produk pada periode ini.</td></tr>`;
      renderBudgetProposalRows(settings);
      renderWoWComparison();
      if (typeof Chart !== "undefined") renderTrendChart();
    }

    function renderAdminShopeeTable(start, end, source) {
      const platform = normalizeCompare(els.adminMarketplacePlatformFilter.value);
      if (platform !== "all" && !platform.includes("shopee")) {
        els.adminShopeeBody.innerHTML = `<tr><td colspan="21">Filter platform sedang bukan Shopee.</td></tr>`;
        return;
      }
      const rows = adminSummaryRowsInRange(source, start, end);
      if (!rows.length) {
        els.adminShopeeBody.innerHTML = `<tr><td colspan="21">Belum ada data Admin Shopee pada filter ini.</td></tr>`;
        return;
      }
      els.adminShopeeBody.innerHTML = `
        <tr class="total-row">
          <td>Total</td>
          <td>${rows.length.toLocaleString("id-ID")} baris</td>
          <td>${currency(adminTotal(rows, "subtotalPesanan"))}</td>
          <td>${currency(adminTotal(rows, "voucher"))}</td>
          <td>${currency(adminTotal(rows, "subtotalOngkir"))}</td>
          <td>${currency(adminTotal(rows, "biayaGratisOngkirXtra"))}</td>
          <td>${currency(adminTotal(rows, "biayaLainnya"))}</td>
          <td>${currency(adminTotal(rows, "biayaPlatform"))}</td>
          <td>${currency(adminTotal(rows, "biayaLayanan"))}</td>
          <td>${currency(adminTotal(rows, "biayaPromosi"))}</td>
          <td>${currency(adminTotal(rows, "subtotalBiayaLayananTambahan"))}</td>
          <td>${currency(adminTotal(rows, "pajak"))}</td>
          <td>${currency(adminTotal(rows, "totalPenghasilan"))}</td>
          <td>${currency(adminTotal(rows, "adminPdf"))}</td>
          <td>${currency(adminTotal(rows, "biayaAms"))}</td>
          <td>${currency(adminTotal(rows, "biayaLiveExtra"))}</td>
          <td>${currency(adminTotal(rows, "affiliateFreeSampleShippingFee"))}</td>
          <td>${currency(adminTotal(rows, "adjustmentReturn"))}</td>
          <td>${currency(adminTotal(rows, "adjustmentPremium"))}</td>
          <td>${currency(adminTotal(rows, "adminExcel"))}</td>
          <td>${currency(adminTotal(rows, "totalAdmin"))}</td>
        </tr>
        ${rows.map(row => `
          <tr>
            <td>${longIndonesianDate(row.date)}</td>
            <td>${escapeHtml(row.store)}</td>
            <td>${currency(row.subtotalPesanan)}</td>
            <td>${currency(row.voucher)}</td>
            <td>${currency(row.subtotalOngkir)}</td>
            <td>${currency(row.biayaGratisOngkirXtra)}</td>
            <td>${currency(row.biayaLainnya)}</td>
            <td>${currency(row.biayaPlatform)}</td>
            <td>${currency(row.biayaLayanan)}</td>
            <td>${currency(row.biayaPromosi)}</td>
            <td>${currency(row.subtotalBiayaLayananTambahan)}</td>
            <td>${currency(row.pajak)}</td>
            <td>${currency(row.totalPenghasilan)}</td>
            <td>${currency(row.adminPdf)}</td>
            <td>${currency(row.biayaAms)}</td>
            <td>${currency(row.biayaLiveExtra)}</td>
            <td>${currency(row.affiliateFreeSampleShippingFee)}</td>
            <td>${currency(row.adjustmentReturn)}</td>
            <td>${currency(row.adjustmentPremium)}</td>
            <td>${currency(row.adminExcel)}</td>
            <td>${currency(row.totalAdmin)}</td>
          </tr>
        `).join("")}
      `;
    }

    function renderAdminTiktokTable(start, end, source) {
      const platform = normalizeCompare(els.adminMarketplacePlatformFilter.value);
      if (platform !== "all" && !platform.includes("tiktok")) {
        els.adminTiktokBody.innerHTML = `<tr><td colspan="13">Filter platform sedang bukan Tiktokshop.</td></tr>`;
        return;
      }
      const rows = adminSummaryRowsInRange(source, start, end);
      if (!rows.length) {
        els.adminTiktokBody.innerHTML = `<tr><td colspan="13">Belum ada data Admin Tiktokshop pada filter ini.</td></tr>`;
        return;
      }
      els.adminTiktokBody.innerHTML = `
        <tr class="total-row">
          <td>Total</td>
          <td>${rows.length.toLocaleString("id-ID")} baris</td>
          <td>${currency(adminTotal(rows, "revenue"))}</td>
          <td>${currency(adminTotal(rows, "platformFee"))}</td>
          <td>${currency(adminTotal(rows, "shippingCost"))}</td>
          <td>${currency(adminTotal(rows, "affiliateCommision"))}</td>
          <td>${currency(adminTotal(rows, "affiliateStoreAds"))}</td>
          <td>${currency(adminTotal(rows, "dynamicCommision"))}</td>
          <td>${currency(adminTotal(rows, "exclusiveAccessFee"))}</td>
          <td>${currency(adminTotal(rows, "cashbackFee"))}</td>
          <td>${currency(adminTotal(rows, "orderProcessingFee"))}</td>
          <td>${currency(adminTotal(rows, "totalBiayaAdmin"))}</td>
          <td>${currency(adminTotal(rows, "totalPendapatan"))}</td>
        </tr>
        ${rows.map(row => `
          <tr>
            <td>${longIndonesianDate(row.date)}</td>
            <td>${escapeHtml(row.store)}</td>
            <td>${currency(row.revenue)}</td>
            <td>${currency(row.platformFee)}</td>
            <td>${currency(row.shippingCost)}</td>
            <td>${currency(row.affiliateCommision)}</td>
            <td>${currency(row.affiliateStoreAds)}</td>
            <td>${currency(row.dynamicCommision)}</td>
            <td>${currency(row.exclusiveAccessFee)}</td>
            <td>${currency(row.cashbackFee)}</td>
            <td>${currency(row.orderProcessingFee)}</td>
            <td>${currency(row.totalBiayaAdmin)}</td>
            <td>${currency(row.totalPendapatan)}</td>
          </tr>
        `).join("")}
      `;
    }

    async function renderAdminMarketplacePage() {
      if (activePage !== "admin-marketplace") return;
      const id = ++adminMarketRequest;
      const [start, end] = getAdminMarketplaceRange();
      if (!start || !end || start > end) {
        els.adminMarketplaceStatus.textContent = "Periksa tanggal filter.";
        return;
      }
      try {
        const query = new URLSearchParams({from: dateKey(start), to: dateKey(end)});
        const response = await fetch("/api/v1/marketplaces/admin?" + query, {headers: {Accept: "application/json"}, cache: "no-store"});
        if (!response.ok) throw new Error("HTTP " + response.status);
        const data = await response.json();
        if (id !== adminMarketRequest) return;
        adminStores = data.stores;
        savedAdminRows = data.rows.map(row => {
          const type = row.channel === "shopee" ? "Shopee" : "Tiktokshop";
          const raw = {Tanggal: row.date, Toko: row.store};
          adminMarketplaceFieldsFor(type).forEach((name, index) => raw[name] = row.components[index]);
          const normalized = type === "Shopee" ? normalizeAdminShopeeRows([raw]) : normalizeAdminTiktokRows([raw]);
          return {...normalized[0], type};
        });
        populateAdminMarketplaceFilters();
        const platform = els.adminMarketplacePlatformFilter.value;
        const rows = adminSummaryRowsInRange(savedAdminRows.filter(row => platform === "all" || row.type === platform), start, end);
        els.adminMarketplacePlatformCount.textContent = new Set(rows.map(row => row.type)).size;
        els.adminMarketplaceStoreCount.textContent = new Set(rows.map(row => row.store)).size;
        els.adminMarketplaceRowCount.textContent = rows.length;
        els.adminMarketplaceStatus.textContent = rows.length + " input biaya admin tersimpan";
        renderAdminShopeeTable(start, end, rows.filter(row => row.type === "Shopee"));
        renderAdminTiktokTable(start, end, rows.filter(row => row.type === "Tiktokshop"));
      } catch (error) {
        if (id === adminMarketRequest) els.adminMarketplaceStatus.textContent = "Gagal memuat biaya admin. " + error.message;
      }
    }

    function populateAdminMarketplaceInputOptions() {
      const [start, end] = getAdminMarketplaceRange();
      if (start && end) {
        els.adminMarketplaceDateInput.min = dateKey(start);
        els.adminMarketplaceDateInput.max = dateKey(end);
      }
      const today = startOfDay(new Date());
      const defaultDate = start && end && today >= startOfDay(start) && today <= startOfDay(end) ? today : start;
      els.adminMarketplaceDateInput.value = defaultDate ? dateKey(defaultDate) : "";

      const platforms = marketplacePlatforms();
      els.adminMarketplacePlatformInput.innerHTML = platforms.map(platform =>
        `<option value="${escapeHtml(platform)}">${escapeHtml(platform)}</option>`
      ).join("");
      if (els.adminMarketplacePlatformFilter.value !== "all") els.adminMarketplacePlatformInput.value = els.adminMarketplacePlatformFilter.value;
      populateAdminMarketplaceInputStores();
    }

    function populateAdminMarketplaceInputStores() {
      const store = els.adminMarketplaceStoreFilter.value;
      const stores = marketplaceStores(els.adminMarketplacePlatformInput.value);
      els.adminMarketplaceStoreInput.replaceChildren(...stores.map(name => new Option(name, name)));
      if (stores.includes(store)) els.adminMarketplaceStoreInput.value = store;
    }

    function adminMarketplaceFieldsFor(platform) {
      const value = normalizeCompare(platform);
      if (value.includes("shopee")) {
        return [
          "Subtotal Pesanan",
          "Voucher & Potongan Harga",
          "Subtotal Ongkir",
          "Biaya Lainnya",
          "Biaya AMS",
          "Biaya Live Extra",
          "Affiliate Free Sample Shipping Fee",
          "Penyesuaian saldo pengembalian barang/dana setelah dana dilepaskan",
          "Penyesuaian Saldo Penjual untuk Biaya Premi"
        ];
      }
      if (value.includes("tiktok")) {
        return [
          "Revenue",
          "Platform Fee",
          "Shipping Cost",
          "Affiliate Commision",
          "Komisi Iklan Toko afiliasi",
          "Dynamic Comission",
          "Biaya akses keuntungan eksklusif",
          "Bonus Cashback Service Fee",
          "Order Processing Fee"
        ];
      }
      return [];
    }

    function renderAdminMarketplaceDynamicFields() {
      const fields = adminMarketplaceFieldsFor(els.adminMarketplacePlatformInput.value);
      els.adminMarketplaceDynamicFields.innerHTML = fields.map((field, index) => `
        <label>${escapeHtml(field)}
          <input data-admin-marketplace-field="${index}" type="text" inputmode="numeric" placeholder="Contoh: 100,000">
        </label>
      `).join("") || `<p class="panel-note">Field belum tersedia untuk platform ini.</p>`;
      els.adminMarketplaceDynamicFields.querySelectorAll("input").forEach(input => {
        input.addEventListener("input", () => normalizePlainNumberInput(input));
      });
    }

    function openAdminMarketplaceInputModal() {
      populateAdminMarketplaceInputOptions();
      els.adminMarketplaceStepOne.classList.remove("hidden");
      els.adminMarketplaceStepTwo.classList.add("hidden");
      els.adminMarketplaceInputModal.classList.remove("hidden");
    }

    function closeAdminMarketplaceInputModal() {
      els.adminMarketplaceInputForm.reset();
      els.adminMarketplaceStepOne.classList.remove("hidden");
      els.adminMarketplaceStepTwo.classList.add("hidden");
      els.adminMarketplaceInputModal.classList.add("hidden");
    }

    function goToAdminMarketplaceStepTwo() {
      if (!els.adminMarketplaceInputForm.reportValidity()) return;
      renderAdminMarketplaceDynamicFields();
      els.adminMarketplaceStepOne.classList.add("hidden");
      els.adminMarketplaceStepTwo.classList.remove("hidden");
    }

    function backToAdminMarketplaceStepOne() {
      els.adminMarketplaceStepTwo.classList.add("hidden");
      els.adminMarketplaceStepOne.classList.remove("hidden");
    }

    async function handleAdminMarketplaceSubmit(event) {
      event.preventDefault();
      const channel = els.adminMarketplacePlatformInput.value === "Shopee" ? "shopee" : "tiktok";
      const components = [...els.adminMarketplaceDynamicFields.querySelectorAll("input")].map(input => parseMoney(input.value));
      await saveMarketForm(channel, "admin", {date: els.adminMarketplaceDateInput.value,
        store: els.adminMarketplaceStoreInput.value, components}, null, event.currentTarget, closeAdminMarketplaceInputModal);
    }

    function populateTiktokFilter() {
      populateMarketStores("tiktok");
    }

    function updateTiktokInputs(start, end) {
      els.tiktokStartDate.value = toInputDate(start);
      els.tiktokEndDate.value = toInputDate(end);
    }

    function getTiktokRange() {
      return [parseDateValue(els.tiktokStartDate.value), parseDateValue(els.tiktokEndDate.value)];
    }

    function tiktokRowsInRange(start, end) {
      const selectedStore = els.tiktokStoreSelect.value;
      return tiktokSourceRows().filter(row =>
        row.date >= startOfDay(start) &&
        row.date <= startOfDay(end) &&
        (selectedStore === "all" || row.store === selectedStore) &&
        !isCancelledStatus(row.status)
      );
    }

    function loadTiktokBudgetInputs() {
      try {
        tiktokBudgetInputs = JSON.parse(localStorage.getItem(TIKTOK_BUDGET_STORAGE_KEY) || "[]")
          .filter(item => item && item.date && item.store)
          .map(item => ({ ...item, source: "local" }));
      } catch {
        tiktokBudgetInputs = [];
      }
    }

    function saveTiktokBudgetInputs() {
      localStorage.setItem(TIKTOK_BUDGET_STORAGE_KEY, JSON.stringify(tiktokBudgetInputs));
    }

    function tiktokBudgetInputKey(item) {
      const contentKey = [
        inputDateKey(item.date),
        normalizeCompare(item.advertiser),
        normalizeCompare(item.store),
        item.budget || 0,
        item.dashboardRevenue || 0,
        item.impressions || 0,
        item.leadDashboard || 0
      ].join("|");
      const idKey = item.editable && item.id ? `id:${item.id}` : null;
      return { idKey, contentKey };
    }

    function combinedTiktokBudgetInputs() {
      return mergeSheetAndLocalInputs(externalTiktokBudgetInputs, tiktokBudgetInputs, tiktokBudgetInputKey);
    }

    function tiktokBudgetRowsInRange(start, end) {
      const selectedStore = els.tiktokStoreSelect.value;
      return combinedTiktokBudgetInputs().filter(item => {
        const date = parseDateValue(item.date);
        return date &&
          date >= startOfDay(start) &&
          date <= startOfDay(end) &&
          (selectedStore === "all" || sameNormalizedValue(item.store, selectedStore));
      });
    }

    function populateTiktokBudgetInputOptions() {
      const [start, end] = getTiktokRange();
      if (start && end) {
        els.tiktokBudgetDateInput.min = dateKey(start);
        els.tiktokBudgetDateInput.max = dateKey(end);
      }
      const today = startOfDay(new Date());
      const defaultDate = start && end && today >= startOfDay(start) && today <= startOfDay(end) ? today : start;
      els.tiktokBudgetDateInput.value = defaultDate ? dateKey(defaultDate) : "";

      marketBudgetOptions("tiktok");
      if (els.tiktokStoreSelect.value !== "all") els.tiktokBudgetStoreInput.value = els.tiktokStoreSelect.value;
    }

    function openTiktokBudgetInputModal(item = null) {
      editingTiktokBudgetId = item?.id || "";
      populateTiktokBudgetInputOptions();
      if (item) {
        els.tiktokBudgetDateInput.value = item.date;
        selectSavedStaff(els.tiktokBudgetAdvertiserInput, item.advertiser);
        els.tiktokBudgetStoreInput.value = item.store;
        els.tiktokBudgetInput.value = item.budget || "";
        els.tiktokDashboardRevenueInput.value = item.dashboardRevenue || "";
        els.tiktokImpressionsInput.value = item.impressions || "";
        els.tiktokLeadDashboardInput.value = item.leadDashboard || "";
      } else {
        els.tiktokBudgetInput.value = "";
        els.tiktokDashboardRevenueInput.value = "";
        els.tiktokImpressionsInput.value = "";
        els.tiktokLeadDashboardInput.value = "";
      }
      els.tiktokBudgetInputModal.classList.remove("hidden");
    }

    function closeTiktokBudgetInputModal() {
      editingTiktokBudgetId = "";
      els.tiktokBudgetInputForm.reset();
      els.tiktokBudgetInputModal.classList.add("hidden");
    }

    async function handleTiktokBudgetSubmit(event) {
      event.preventDefault();
      const payload = {
        id: editingTiktokBudgetId || `tiktok-budget-${Date.now()}`,
        date: els.tiktokBudgetDateInput.value,
        advertiser: els.tiktokBudgetAdvertiserInput.value,
        store: els.tiktokBudgetStoreInput.value,
        budget: parseMoney(els.tiktokBudgetInput.value),
        dashboardRevenue: parseMoney(els.tiktokDashboardRevenueInput.value),
        impressions: parseMoney(els.tiktokImpressionsInput.value),
        leadDashboard: parseMoney(els.tiktokLeadDashboardInput.value),
        source: "local",
        editable: true
      };
      await saveMarketForm("tiktok", "budget", payload, editingTiktokBudgetId, event.currentTarget, closeTiktokBudgetInputModal);
    }

    function renderTiktokBudgetInputs() {
      const [start, end] = getTiktokRange();
      if (!start || !end) return;
      const rows = marketData.tiktok?.entries.filter(row => row.kind === "budget") || [];
      const totals = rows.reduce((acc, row) => {
        acc.budget += row.budget || 0;
        acc.dashboardRevenue += row.dashboardRevenue || 0;
        acc.impressions += row.impressions || 0;
        acc.leadDashboard += row.leadDashboard || 0;
        return acc;
      }, { budget: 0, dashboardRevenue: 0, impressions: 0, leadDashboard: 0 });
      const totalRow = `
        <tr class="total-row">
          ${reportCell("TOTAL")}
          ${reportCell(`${rows.length.toLocaleString("id-ID")} inputan`)}
          ${reportCell("-")}
          ${reportCell(currency(totals.budget))}
          ${reportCell(currency(totals.dashboardRevenue))}
          ${reportCell(totals.impressions.toLocaleString("id-ID"))}
          ${reportCell(totals.leadDashboard.toLocaleString("id-ID"))}
          ${reportCell("-")}
        </tr>
      `;
      const bodyRows = rows.map(row => `
        <tr>
          ${reportCell(longIndonesianDate(parseDateValue(row.date)))}
          ${reportCell(escapeHtml(row.advertiser || "-"))}
          ${reportCell(escapeHtml(row.store || "-"))}
          ${reportCell(currency(row.budget))}
          ${reportCell(currency(row.dashboardRevenue))}
          ${reportCell((row.impressions || 0).toLocaleString("id-ID"))}
          ${reportCell((row.leadDashboard || 0).toLocaleString("id-ID"))}
          ${reportCell(escapeHtml(row.source || "Sheet"))}
          ${reportCell(row.editable ? `<span class="row-actions"><button class="row-action" data-tiktok-input-action="edit" data-id="${escapeHtml(row.id)}">Edit</button><button class="row-action danger" data-tiktok-input-action="delete" data-id="${escapeHtml(row.id)}">Hapus</button></span>` : `<span class="panel-note">${escapeHtml(row.source || "Sheet")}</span>`)}
        </tr>
      `).join("");
      els.tiktokBudgetInputBody.innerHTML = totalRow + (bodyRows || `
        <tr>
          ${reportCell("Belum ada input budget Tiktokshop")}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell(currency(0))}
          ${reportCell(currency(0))}
          ${reportCell("0")}
          ${reportCell("0")}
          ${reportCell("-")}
        </tr>
      `);
    }

    // Banner "Cek Margin (CAC + HPP)" di halaman Performa Tiktokshop & Shopee: HPP
    // dianggap tetap 47%, dijumlah sama CAC berjalan buat kasih notifikasi cepat.
    const MARKETPLACE_HPP_PERCENT = 47;

    function marginAlertInfo(total) {
      if (total > 100) return { className: "keterangan-danger", icon: "!", title: "Biaya melebihi omset", advice: "kurangi biaya atau evaluasi harga jual sebelum menambah budget" };
      if (total === 100) return { className: "keterangan-caution", icon: "=", title: "Titik impas", advice: "seluruh omset terserap oleh iklan, admin, dan HPP" };
      return { className: "keterangan-safe", icon: "✓", title: "Aman, bisa digas", advice: "masih ada sisa omset setelah iklan, admin, dan HPP" };
    }

    function renderMarginAlert(prefix, cac, available) {
      const total = cac + MARKETPLACE_HPP_PERCENT;
      const info = available ? marginAlertInfo(total) : { className: "keterangan-caution", icon: "—", title: "Margin belum tersedia" };
      els[`${prefix}Hpp`].textContent = percent(MARKETPLACE_HPP_PERCENT);
      els[`${prefix}CacHppTotal`].textContent = available ? percent(total) : "—";
      els[`${prefix}MarginAlert`].className = `margin-alert ${info.className}`;
      els[`${prefix}MarginAlertIcon`].textContent = info.icon;
      els[`${prefix}MarginAlertTitle`].textContent = info.title;
      els[`${prefix}MarginAlertSubtext`].textContent = !available ? "Perhitungan memerlukan omset Eridigma pada cakupan ini." :
        `CAC ${percent(cac)} + HPP ${percent(MARKETPLACE_HPP_PERCENT)} = ${percent(total)} — ${info.advice}`;
    }

    function renderTiktokReport() {
      return renderMarketReport("tiktok");
    }

    function render() {
      const [start, end] = getSelectedRange();
      if (!start || !end) return;
      const current = rowsInRange(start, end);
      const [prevStart, prevEnd] = previousRange(start, end);
      const previous = rowsInRange(prevStart, prevEnd);
      const gross = sumRows(current);
      const prevGross = sumRows(previous);
      const growth = prevGross > 0 ? ((gross - prevGross) / prevGross) * 100 : null;
      const projected = projectionFrom(current, start, end);
      const previousProjected = projectionFrom(previous, prevStart, prevEnd);
      const totalOrder = countUniqueOrders(current);
      const returnRows = current.filter(row => isReturnStatus(row.status));
      const returnRevenue = sumRows(returnRows);
      const returnRate = gross > 0 ? returnRevenue / gross * 100 : 0;
      const aov = totalOrder > 0 ? gross / totalOrder : 0;
      const dashboardBudget = dashboardBudgetInRange(start, end);
      const dashboardCac = percentRatio(dashboardBudget.total, gross);
      const dashboardRoas = dashboardBudget.total > 0 ? gross / dashboardBudget.total : 0;

      const buckets = {
        new: sumRows(current.filter(row => row.source === "Webot" && row.type.toLowerCase() === "new")),
        repeat: sumRows(current.filter(row => row.source === "Webot" && row.type.toLowerCase() === "repeat")),
        shopee: sumRows(current.filter(row => row.type.toLowerCase().includes("shopee"))),
        tiktok: sumRows(current.filter(row => row.type.toLowerCase().includes("tiktok")))
      };

      const ratios = Object.fromEntries(Object.entries(buckets).map(([key, value]) => [key, gross > 0 ? value / gross * 100 : 0]));

      els.grossOmset.textContent = currency(gross);
      els.netOmset.textContent = currency(gross - returnRevenue);
      els.grossMeta.textContent = `${current.length.toLocaleString("id-ID")} transaksi valid`;
      els.growthOmset.textContent = growth === null ? "—" : percent(growth);
      els.growthOmset.className = growth === null ? "" : (growth >= 0 ? "delta-up" : "delta-down");
      els.growthMeta.textContent = growth === null ? "Data periode sebelumnya belum tersedia" : `${currency(prevGross)} pada periode sebelumnya`;
      els.dashboardBudget.textContent = currency(dashboardBudget.total);
      els.dashboardCac.textContent = percent(dashboardCac);
      els.dashboardRoas.textContent = roas(dashboardRoas);
      setProjectionMetric(els.projection, projected.value, previousProjected.value);
      els.projectionMeta.textContent = projected.note;
      els.totalOrder.textContent = totalOrder.toLocaleString("id-ID");
      els.aov.textContent = currency(aov);
      els.returnCount.textContent = `${currency(returnRevenue)} (${percent(returnRate)})`;
      els.periodLabel.textContent = `${start.toLocaleDateString("id-ID")} - ${end.toLocaleDateString("id-ID")}`;

      Object.entries(ratios).forEach(([key, value]) => {
        ratioEls[key][0].textContent = percent(value);
        ratioEls[key][1].style.width = `${Math.min(100, Math.max(0, value))}%`;
        ratioEls[key][2].textContent = currency(buckets[key]);
      });

      chartPoints = buildDailySeries(current, start, end);
      drawChart();
      renderStatusRatios(current, gross);
      renderRanks(current);
      renderStatusInsights(current);
      renderEridigmaDashboard(start, end);
    }

    function renderStatusInsights(rows) {
      renderStatusInsightCard(els.provinceInsights, rows, "province");
      renderStatusInsightCard(els.productStatusInsights, rows, "product");
      renderStatusInsightCard(els.expeditionInsights, rows.filter(row => row.expedition), "expedition");
    }

    function renderRanks(rows) {
      renderRankList(els.topProducts, aggregateRank(rows, "product"), "qty");
      renderRankList(els.topAdvertisers, aggregateRank(advertiserRows(rows), "advertiser"), "order");
      renderRankList(els.topCs, aggregateRank(csRows(rows), "cs"), "order");
      renderRankList(els.topCrm, aggregateRank(crmRows(rows), "cs"), "order");
    }

    function renderStatusRatios(rows, gross) {
      const grouped = aggregateStatus(rows);
      const topStatuses = grouped.slice(0, 6);
      els.statusRatios.innerHTML = topStatuses.length ? topStatuses.map(item => {
        const pct = gross > 0 ? item.revenue / gross * 100 : 0;
        return `
          <div class="ratio-item">
            <div class="ratio-top"><strong>${escapeHtml(item.name)}</strong><span>${percent(pct)}</span></div>
            <div class="bar"><i class="${statusBarClass(item.name)}" style="width:${Math.min(100, Math.max(0, pct))}%"></i></div>
            <div class="ratio-amount">${currency(item.revenue)}</div>
          </div>
        `;
      }).join("") : `<div class="ratio-amount">Belum ada data status pada periode ini.</div>`;

    }

    function aggregateStatus(rows) {
      const map = new Map();
      rows.forEach(row => {
        const name = statusGroup(row.status);
        const item = map.get(name) || { name, revenue: 0, orders: 0, orderKeys: new Set() };
        item.revenue += row.revenue || 0;
        item.orderKeys.add(uniqueOrderKey(row));
        item.orders = item.orderKeys.size;
        map.set(name, item);
      });
      return [...map.values()].sort((a, b) => b.revenue - a.revenue);
    }

    function aggregateByStatusAndField(rows, statusName, field, limit = 5) {
      const filtered = rows.filter(row => statusGroup(row.status) === statusName);
      const total = sumRows(filtered);
      const ranked = aggregateRank(filtered, field, limit);
      return { total, ranked };
    }

    function renderStatusInsightCard(target, rows, field) {
      const returnData = aggregateByStatusAndField(rows, "Return", field, 5);
      const successData = aggregateByStatusAndField(rows, "Success", field, 5);
      target.innerHTML = `
        ${renderInsightGroup("Return tertinggi", returnData, "bar-return")}
        ${renderInsightGroup("Success tertinggi", successData, "bar-success")}
      `;
    }

    function renderInsightGroup(title, data, barClass) {
      if (!data.ranked.length) {
        return `
          <div class="ratio-item">
            <div class="ratio-top"><strong>${title}</strong><span>0%</span></div>
            <div class="bar"><i class="${barClass}" style="width:0%"></i></div>
            <div class="ratio-amount">Belum ada data</div>
          </div>
        `;
      }
      return `
        <div class="ratio-item">
          <div class="ratio-top"><strong>${title}</strong><span>${data.ranked.length} data</span></div>
        </div>
        ${data.ranked.map((item, index) => {
          const pct = data.total > 0 ? item.revenue / data.total * 100 : 0;
          return `
            <div class="rank-item ${index === 0 ? "winner" : ""}" title="${item.name}">
              <div class="rank-number">${index === 0 ? "🏆 1" : index + 1}</div>
              <div class="rank-main">
                <strong>${escapeHtml(item.name)}</strong>
                <span>${percent(pct)} dari ${title.toLowerCase()}</span>
              </div>
              <div class="rank-value">
                <strong>${currency(item.revenue)}</strong>
                <span>${item.orders.toLocaleString("id-ID")} order</span>
              </div>
            </div>
          `;
        }).join("")}
      `;
    }

    function renderApiStatusInsightCard(target, data = {}) {
      const empty = { total: 0, ranked: [] };
      target.innerHTML = `
        ${renderInsightGroup("Return tertinggi", data.return || empty, "bar-return")}
        ${renderInsightGroup("Success tertinggi", data.success || empty, "bar-success")}
      `;
    }

    function renderApiRankList(target, items) {
      if (!items.length) {
        target.innerHTML = `<div class="rank-item"><div class="rank-number">-</div><div class="rank-main"><strong>Belum ada data</strong><span>Sesuaikan filter periode</span></div><div class="rank-value"><strong>${currency(0)}</strong><span>0 order</span></div></div>`;
        return;
      }

      const totalRevenue = items.reduce((total, item) => total + Number(item.revenue || 0), 0);
      target.innerHTML = items.map((item, index) => `
        <div class="rank-item ${index === 0 ? "winner" : ""}" title="${escapeHtml(item.name)}">
          <div class="rank-number">${index === 0 ? "🏆 1" : index + 1}</div>
          <div class="rank-main">
            <strong>${escapeHtml(item.name)}</strong>
            <span>${Number(item.orders || 0).toLocaleString("id-ID")} order</span>
          </div>
          <div class="rank-value">
            <strong>${currency(Number(item.revenue || 0))}</strong>
            <span>${percent(totalRevenue > 0 ? Number(item.revenue || 0) / totalRevenue * 100 : 0)}</span>
          </div>
        </div>
      `).join("");
    }

    function renderApiProductRanks(target, items) {
      apiProductRankings = items;
      if (!items.length) {
        renderApiRankList(target, items);
        return;
      }

      const totalRevenue = items.reduce((total, item) => total + Number(item.revenue || 0), 0);
      target.innerHTML = items.map((item, index) => `
          <button class="rank-item rank-product-trigger ${index === 0 ? "winner" : ""}" type="button" data-product-family="${escapeHtml(item.name)}" aria-haspopup="dialog" title="Lihat rincian omset ${escapeHtml(item.name)}">
            <div class="rank-number">${index === 0 ? "🏆 1" : index + 1}</div>
            <div class="rank-main">
              <strong>${escapeHtml(item.name)}</strong>
              <span>${Number(item.quantity || 0).toLocaleString("id-ID")} qty · ${Number(item.orders || 0).toLocaleString("id-ID")} order · klik untuk rincian</span>
            </div>
            <div class="rank-value">
              <strong>${currency(Number(item.revenue || 0))}</strong>
              <span>${percent(totalRevenue > 0 ? Number(item.revenue || 0) / totalRevenue * 100 : 0)}</span>
            </div>
          </button>
        `).join("");
    }

    function setupProductRankModal() {
      els.topProducts.addEventListener("click", event => {
        const trigger = event.target.closest("[data-product-family]");
        if (!trigger) return;

        const product = apiProductRankings.find(item => item.name === trigger.dataset.productFamily);
        if (!product) return;

        productRankModalTrigger = trigger;
        els.productRankModalTitle.textContent = `Rincian ${product.name}`;
        const variants = Array.isArray(product.variants) ? product.variants : [];
        els.productRankModalNote.textContent = `${variants.length} nama produk dari API · diurutkan berdasarkan omset Success`;
        els.productRankModalBody.innerHTML = variants.length ? variants.map((variant, index) => `
          <div class="rank-item ${index === 0 ? "winner" : ""}">
            <div class="rank-number">${index === 0 ? "🏆 1" : index + 1}</div>
            <div class="rank-main">
              <strong>${escapeHtml(variant.name)}</strong>
              <span>${Number(variant.quantity || 0).toLocaleString("id-ID")} qty · ${Number(variant.orders || 0).toLocaleString("id-ID")} order</span>
            </div>
            <div class="rank-value"><strong>${currency(Number(variant.revenue || 0))}</strong></div>
          </div>
        `).join("") : `<div class="rank-item"><div class="rank-number">-</div><div class="rank-main"><strong>Rincian belum tersedia</strong><span>Detail produk belum diterima dari API</span></div><div class="rank-value"><strong>${currency(0)}</strong></div></div>`;

        els.productRankModal.classList.remove("hidden");
        els.closeProductRankModal.focus();
      });

      const closeModal = () => {
        els.productRankModal.classList.add("hidden");
        productRankModalTrigger?.focus();
      };

      els.closeProductRankModal.addEventListener("click", closeModal);
      els.productRankModal.addEventListener("click", event => {
        if (event.target === els.productRankModal) closeModal();
      });
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !els.productRankModal.classList.contains("hidden")) {
          closeModal();
        }
      });
    }

    function renderRankList(target, items, metaType) {
      if (!items.length) {
        target.innerHTML = `<div class="rank-item"><div class="rank-number">-</div><div class="rank-main"><strong>Belum ada data</strong><span>Sesuaikan filter periode</span></div><div class="rank-value"><strong>${currency(0)}</strong><span>-</span></div></div>`;
        return;
      }
      target.innerHTML = items.map((item, index) => {
        const meta = metaType === "qty"
          ? `${item.quantity.toLocaleString("id-ID")} qty`
          : `${item.orders.toLocaleString("id-ID")} order`;
        return `
          <div class="rank-item ${index === 0 ? "winner" : ""}" title="${item.name}">
            <div class="rank-number">${index === 0 ? "🏆 1" : index + 1}</div>
            <div class="rank-main">
              <strong>${escapeHtml(item.name)}</strong>
              <span>${meta}</span>
            </div>
            <div class="rank-value">
              <strong>${currency(item.revenue)}</strong>
              <span>${percent(sumRows(items) > 0 ? item.revenue / sumRows(items) * 100 : 0)}</span>
            </div>
          </div>
        `;
      }).join("");
    }

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[char]));
    }

    function labelRatio(key) {
      return {
        new: "New",
        repeat: "Repeat",
        shopee: "Shopee",
        tiktok: "Tiktokshop"
      }[key] || key;
    }

    function drawChart() {
      const canvas = document.getElementById("revenueChart");
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const padLeft = 58;
      const padRight = 22;
      const padTop = 24;
      const padBottom = 42;
      const width = rect.width - padLeft - padRight;
      const height = rect.height - padTop - padBottom;
      const max = Math.max(1, ...chartPoints.map(point => point.value));
      const step = chartPoints.length > 1 ? width / (chartPoints.length - 1) : width;

      ctx.strokeStyle = "#dde4ee";
      ctx.lineWidth = 1;
      ctx.fillStyle = "#697586";
      ctx.font = "12px Inter, Arial";
      for (let i = 0; i <= 4; i++) {
        const y = padTop + height * i / 4;
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(rect.width - padRight, y);
        ctx.stroke();
        const value = max - max * i / 4;
        ctx.fillText(shortMoney(value), 0, y + 4);
      }

      const points = chartPoints.map((point, index) => ({
        x: padLeft + index * step,
        y: padTop + height - (point.value / max) * height,
        raw: point
      }));

      if (points.length) {
        const gradient = ctx.createLinearGradient(0, padTop, 0, padTop + height);
        gradient.addColorStop(0, "rgba(37, 99, 235, 0.22)");
        gradient.addColorStop(1, "rgba(37, 99, 235, 0.00)");
        ctx.beginPath();
        points.forEach((point, index) => {
          if (index === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.lineTo(points[points.length - 1].x, padTop + height);
        ctx.lineTo(points[0].x, padTop + height);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        points.forEach((point, index) => {
          if (index === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.strokeStyle = "#2563eb";
        ctx.lineWidth = 3;
        ctx.stroke();

        points.forEach((point, index) => {
          if (index !== hoveredPoint && chartPoints.length > 32 && index % 3 !== 0) return;
          ctx.beginPath();
          ctx.arc(point.x, point.y, index === hoveredPoint ? 5 : 3, 0, Math.PI * 2);
          ctx.fillStyle = index === hoveredPoint ? "#101820" : "#2563eb";
          ctx.fill();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2;
          ctx.stroke();
        });

        ctx.fillStyle = "#697586";
        const labelEvery = Math.max(1, Math.ceil(points.length / 7));
        points.forEach((point, index) => {
          if (index % labelEvery !== 0 && index !== points.length - 1) return;
          const label = `${pad(point.raw.date.getDate())}/${pad(point.raw.date.getMonth() + 1)}`;
          ctx.fillText(label, point.x - 16, rect.height - 14);
        });
      }

      canvas._points = points;
    }

    function shortMoney(value) {
      if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}M`;
      if (value >= 1000000) return `${(value / 1000000).toFixed(1)}jt`;
      if (value >= 1000) return `${Math.round(value / 1000)}rb`;
      return String(Math.round(value));
    }

    // Bar progress kedua di banner target Advertiser: pencapaian After CRM (Only Meta + CRM)
    // terhadap target yang sama dengan bar Only Meta (Soscom 20% Pareto Share).
    function updateAdvertiserAfterCrmTargetBanner(monthlyTarget, revenue) {
      if (!monthlyTarget || monthlyTarget <= 0) {
        monthlyTarget = loadMonthlyTargetByMonth() || 0;
      }
      const target = getChannelTarget(monthlyTarget, 'advertiser');
      if (target <= 0) return;
      const pct = revenue > 0 ? Math.round((revenue / target) * 100) : 0;
      if (els.advertiserActualAfterDisplay) els.advertiserActualAfterDisplay.textContent = currency(revenue);
      if (els.advertiserProgressAfterFill) els.advertiserProgressAfterFill.style.width = Math.min(100, pct) + '%';
      if (els.advertiserProgressAfterPercent) els.advertiserProgressAfterPercent.textContent = pct + '%';
    }

    function renderAdvertiserReport() {
      renderBudgetingProposalTable('advertiser', '#advertiserProposalTableBody');
      return loadAdvertiserDashboard();
    }

    async function loadAdvertiserDashboard() {
      const [start, end] = getAdvertiserRange();
      if (!start || !end) return;

      const requestId = ++advertiserDashboardRequest;
      const query = new URLSearchParams({ from: dateKey(start), to: dateKey(end) });
      if (els.advertiserSelect.value && els.advertiserSelect.value !== "all") query.set("adv", els.advertiserSelect.value);
      if (els.advProductSelect.value && els.advProductSelect.value !== "all") query.set("product_name", els.advProductSelect.value);

      try {
        const response = await fetch(`${ADVERTISER_DASHBOARD_URL}?${query}`, {
          cache: "no-store",
          credentials: "same-origin",
          headers: { "Accept": "application/json" }
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.message || `API ADV merespons ${response.status}`);
        if (requestId !== advertiserDashboardRequest) return;

        const previousAdvertiser = els.advertiserSelect.value || "all";
        const previousProduct = els.advProductSelect.value || "all";
        advertiserApiOptions = {
          advertisers: Array.isArray(payload.data?.advertisers) ? payload.data.advertisers : [],
          products: Array.isArray(payload.data?.products) ? payload.data.products : []
        };
        advertiserApiLoaded = true;
        populateAdvertiserFilter();
        if (previousAdvertiser !== els.advertiserSelect.value || previousProduct !== els.advProductSelect.value) {
          return loadAdvertiserDashboard();
        }

        renderApiAdvertiserDashboard(payload.data || {}, payload.meta || {});
      } catch (error) {
        if (requestId !== advertiserDashboardRequest) return;
        console.error("Gagal memuat dashboard ADV dari API:", error);
        els.advertiserStatus.textContent = `Data API ADV gagal dimuat: ${error.message}`;
      }
    }

    function renderApiAdvertiserDashboard(data, meta) {
      const summary = data.summary || {};
      const money = (value) => currency(Number(value || 0));
      const percentValue = (value) => percent(Number(value || 0));

      els.advGross.textContent = money(summary.gross_only_meta);
      els.advBudget.textContent = money(summary.budget_meta);
      els.advCac.textContent = percentValue(summary.cac_only_meta);
      els.advProjection.textContent = money(summary.projection_only_meta);
      els.advReturn.textContent = `${money(summary.return_only_meta)} (${percentValue(summary.return_rate_only_meta)})`;
      els.advReturnCost.textContent = money(summary.return_cost_only_meta);
      els.advNett.textContent = money(summary.nett_only_meta);
      els.advGrossCrm.textContent = money(summary.gross_crm);
      els.advGrossAfter.textContent = money(summary.gross_after_crm);
      els.advCacAfter.textContent = percentValue(summary.cac_after_crm);
      els.advProjectionAfter.textContent = money(summary.projection_after_crm);
      els.advReturnAfter.textContent = `${money(summary.return_after_crm)} (${percentValue(summary.return_rate_after_crm)})`;
      els.advReturnCostAfter.textContent = money(summary.return_cost_after_crm);
      els.advNettAfter.textContent = money(summary.nett_after_crm);

      const onlyMetaDifference = document.getElementById("advProjectionTargetDiff");
      const afterCrmDifference = document.getElementById("advProjectionAfterTargetDiff");
      if (onlyMetaDifference) onlyMetaDifference.textContent = `Selisih target ${percentValue(summary.projection_target_difference_only_meta)}`;
      if (afterCrmDifference) afterCrmDifference.textContent = `Selisih target ${percentValue(summary.projection_target_difference_after_crm)}`;

      showChannelShare("adv", summary.adv_share);
      const targetMeta = Number(summary.target_meta || 0);
      const targetAfterCrm = Number(summary.target_after_crm || 0);
      const actualMeta = Number(summary.gross_only_meta || 0);
      const actualAfterCrm = Number(summary.gross_after_crm || 0);
      const setTargetProgress = (targetId, actualId, fillId, percentId, target, actual) => {
        const targetElement = document.getElementById(targetId);
        const actualElement = document.getElementById(actualId);
        const fillElement = document.getElementById(fillId);
        const percentElement = document.getElementById(percentId);
        const achieved = target > 0 ? Math.round(actual / target * 100) : 0;
        if (targetElement) targetElement.textContent = money(target);
        if (actualElement) actualElement.textContent = money(actual);
        if (fillElement) fillElement.style.width = `${Math.min(100, Math.max(0, achieved))}%`;
        if (percentElement) percentElement.textContent = `${achieved}%`;
      };
      setTargetProgress("advertiserTargetDisplay", "advertiserActualDisplay", "advertiserProgressFill", "advertiserProgressPercent", targetMeta, actualMeta);
      setTargetProgress("advertiserTargetDisplay", "advertiserActualAfterDisplay", "advertiserProgressAfterFill", "advertiserProgressAfterPercent", targetAfterCrm, actualAfterCrm);

      const dailyRows = (data.daily_trend || []).map(row => ({
        date: parseDateValue(row.date),
        revenue: Number(row.meta_omset || 0),
        crmRevenue: Number(row.crm_omset || 0),
        budget: Number(row.budget || 0),
        impressions: Number(row.impressions || 0),
        leadDashboard: Number(row.lead_dashboard || 0),
        leadCs: row.lead_cs,
        closing: Number(row.closing),
        quantity: Number(row.quantity)
      }));
      drawAdvertiserChart(dailyRows, targetMeta);
      renderDailyReport(dailyRows);

      const transactionRows = (data.transactions || []).map(row => ({
        id: row.id,
        date: parseDateValue(row.date),
        customerName: row.customer_name,
        customerPhone: row.customer_phone,
        type: row.type,
        product: row.product,
        quantity: Number(row.quantity || 0),
        revenue: Number(row.omset || 0),
        status: row.status
      }));
      renderAdvertiserTransactions(transactionRows);

      advertiserApiBudgetRows = Array.isArray(data.budgets) ? data.budgets : [];
      renderAdvertiserBudgetingInputs();
      els.advChartPeriod.textContent = `${meta.period?.from || ""} – ${meta.period?.to || ""}`;
      els.advertiserStatus.textContent = `${transactionRows.length.toLocaleString("id-ID")} transaksi API ditampilkan${transactionRows.length >= Number(meta.transaction_limit || 0) ? ` (maks. ${meta.transaction_limit})` : ""}`;
    }

    function drawAdvertiserChart(rows, targetRevenue = null) {
      const canvas = document.getElementById("advertiserChart");
      if (targetRevenue !== null) canvas.dataset.targetRevenue = targetRevenue;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const padLeft = 58;
      const padRight = 22;
      const padTop = 34;
      const padBottom = 42;
      const width = rect.width - padLeft - padRight;
      const height = rect.height - padTop - padBottom;
      const [startRange] = getAdvertiserRange();
      const daysInMonth = startRange ? new Date(startRange.getFullYear(), startRange.getMonth() + 1, 0).getDate() : new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
      const monthlyTarget = loadMonthlyTargetByMonth();
      const targetBase = targetRevenue === null ? monthlyTarget * 0.20 : targetRevenue;
      const target = targetBase / daysInMonth;
      // Dua garis: Only Meta (row.revenue) dan After CRM (row.revenue + row.crmRevenue)
      const afterRevenueOf = row => (row.revenue || 0) + (row.crmRevenue || 0);
      const max = Math.max(1, target, ...rows.map(row => row.revenue), ...rows.map(afterRevenueOf));
      const step = rows.length > 1 ? width / (rows.length - 1) : width;

      ctx.strokeStyle = "#dde4ee";
      ctx.lineWidth = 1;
      ctx.fillStyle = "#697586";
      ctx.font = "12px Inter, Arial";
      for (let i = 0; i <= 4; i++) {
        const y = padTop + height * i / 4;
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(rect.width - padRight, y);
        ctx.stroke();
        ctx.fillText(shortMoney(max - max * i / 4), 0, y + 4);
      }

      const points = rows.map((row, index) => ({
        x: padLeft + index * step,
        y: padTop + height - (row.revenue / max) * height,
        row
      }));
      const afterPoints = rows.map((row, index) => ({
        x: padLeft + index * step,
        y: padTop + height - (afterRevenueOf(row) / max) * height
      }));
      const targetY = padTop + height - (target / max) * height;

      // Legenda garis
      const legendItems = [
        { label: "Only Meta", color: "#082b45", dashed: false },
        { label: "After CRM", color: "#2563eb", dashed: false },
        { label: "Target harian", color: "#dc2626", dashed: true }
      ];
      ctx.font = "12px Inter, Arial";
      let legendX = padLeft;
      legendItems.forEach(item => {
        ctx.beginPath();
        ctx.moveTo(legendX, 12);
        ctx.lineTo(legendX + 22, 12);
        ctx.strokeStyle = item.color;
        ctx.lineWidth = item.dashed ? 2 : 3;
        ctx.setLineDash(item.dashed ? [6, 5] : []);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#697586";
        ctx.fillText(item.label, legendX + 28, 16);
        legendX += 28 + ctx.measureText(item.label).width + 20;
      });

      ctx.beginPath();
      ctx.moveTo(padLeft, targetY);
      ctx.lineTo(rect.width - padRight, targetY);
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (points.length) {
        // Garis After CRM (digambar dulu supaya garis Only Meta tetap di atas)
        ctx.beginPath();
        afterPoints.forEach((point, index) => index === 0 ? ctx.moveTo(point.x, point.y) : ctx.lineTo(point.x, point.y));
        ctx.strokeStyle = "#2563eb";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.beginPath();
        points.forEach((point, index) => index === 0 ? ctx.moveTo(point.x, point.y) : ctx.lineTo(point.x, point.y));
        ctx.strokeStyle = "#082b45";
        ctx.lineWidth = 3;
        ctx.stroke();

        if (hoveredAdvertiserPoint >= 0 && points[hoveredAdvertiserPoint]) {
          const active = points[hoveredAdvertiserPoint];
          ctx.beginPath();
          ctx.moveTo(active.x, padTop);
          ctx.lineTo(active.x, padTop + height);
          ctx.strokeStyle = "rgba(8, 43, 69, 0.22)";
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(active.x, active.y, 7, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = "#082b45";
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(active.x, active.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = "#082b45";
          ctx.fill();

          // Titik hover untuk garis After CRM
          const activeAfter = afterPoints[hoveredAdvertiserPoint];
          if (activeAfter) {
            ctx.beginPath();
            ctx.arc(activeAfter.x, activeAfter.y, 7, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#2563eb";
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(activeAfter.x, activeAfter.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = "#2563eb";
            ctx.fill();
          }
        }

        const labelEvery = Math.max(1, Math.ceil(points.length / 8));
        ctx.fillStyle = "#697586";
        points.forEach((point, index) => {
          if (index % labelEvery !== 0 && index !== points.length - 1) return;
          ctx.fillText(`${pad(point.row.date.getDate())}/${pad(point.row.date.getMonth() + 1)}`, point.x - 16, rect.height - 14);
        });
      }
      canvas._advertiserPoints = points;
    }

    function reportCell(value, className = "") {
      return `<td class="${className}">${value}</td>`;
    }

    const unavailablePam = '<span title="Biaya aktual untuk menghitung PAM belum tersedia">—</span>';

    function orderStatusBadge(status) {
      const colors = new Map([
        ["success", "status-success"], ["on delivery", "status-delivery"], ["packing", "status-packing"],
        ["on progress", "status-waiting"], ["waiting for payment", "status-waiting"],
        ["return", "status-return"], ["cancelled", "status-cancelled"]
      ]);
      const label = String(status || "Tanpa status");
      return '<span class="status-chip ' + (colors.get(label.toLowerCase()) || "status-cancelled") + '">' + escapeHtml(label) + '</span>';
    }

    function calculateDailyReportRow(row, previousRevenue) {
      const budget = row.budget || 0;
      const cac = percentRatio(budget, row.revenue);
      const crmRevenue = row.crmRevenue || 0;
      const totalRevenue = row.revenue + crmRevenue;
      const cacAfterCrm = percentRatio(budget, totalRevenue);
      const closingRate = percentRatio(row.closing, row.leadCs);
      const upsell = row.closing > 0 ? row.quantity / row.closing : 0;
      const costLeadDashboard = row.leadDashboard > 0 ? budget / row.leadDashboard : 0;
      const costLeadCs = row.leadCs > 0 ? budget / row.leadCs : 0;
      const growth = previousRevenue > 0 ? ((row.revenue - previousRevenue) / previousRevenue) * 100 : null;
      return { budget, cac, crmRevenue, totalRevenue, cacAfterCrm, closingRate, upsell, costLeadDashboard, costLeadCs, growth };
    }

    function renderDailyReport(rows) {
      const totals = rows.reduce((acc, row) => {
        acc.revenue += row.revenue;
        acc.budget += row.budget;
        acc.impressions += row.impressions;
        acc.leadDashboard += row.leadDashboard;
        acc.leadCs += row.leadCs;
        acc.closing += row.closing;
        acc.quantity += row.quantity;
        acc.crmRevenue += row.crmRevenue || 0;
        return acc;
      }, { revenue: 0, budget: 0, impressions: 0, leadDashboard: 0, leadCs: 0, closing: 0, quantity: 0, crmRevenue: 0 });
      const hasLeadInput = rows.some(row => row.leadCs != null);
      const totalCalc = calculateDailyReportRow(totals, 0);
      const totalRow = `
        <tr class="total-row">
          ${reportCell("TOTAL")}
          ${reportCell(currency(totals.revenue))}
          ${reportCell(currency(totals.budget))}
          ${reportCell(percent(totalCalc.cac))}
          ${reportCell(currency(totalCalc.crmRevenue))}
          ${reportCell(currency(totalCalc.totalRevenue))}
          ${reportCell(percent(totalCalc.cacAfterCrm))}
          ${reportCell(totals.impressions.toLocaleString("id-ID"))}
          ${reportCell(totals.leadDashboard.toLocaleString("id-ID"))}
          ${reportCell(hasLeadInput ? totals.leadCs.toLocaleString("id-ID") : "—")}
          ${reportCell(totals.closing.toLocaleString("id-ID"))}
          ${reportCell(totals.quantity.toLocaleString("id-ID"))}
          ${reportCell(totals.leadCs > 0 ? percent(totalCalc.closingRate) : "—")}
          ${reportCell(totalCalc.upsell.toFixed(2))}
          ${reportCell(currency(totalCalc.costLeadDashboard))}
          ${reportCell(totals.leadCs > 0 ? currency(totalCalc.costLeadCs) : "—")}
          ${reportCell(unavailablePam)}
          ${reportCell(unavailablePam)}
          ${reportCell("-")}
        </tr>
      `;

      let previousRevenue = 0;
      const bodyRows = rows.map(row => {
        const calc = calculateDailyReportRow(row, previousRevenue);
        previousRevenue = row.revenue;
        const growthClass = calc.growth === null ? "" : (calc.growth >= 0 ? "positive-cell" : "negative-cell");
        const growthText = calc.growth === null ? "—" : `${calc.growth >= 0 ? "↑" : "↓"} ${percent(calc.growth)}`;
        return `
          <tr>
            ${reportCell(longIndonesianDate(row.date), isHolidayDate(row.date) ? "holiday-cell" : "")}
            ${reportCell(currency(row.revenue))}
            ${reportCell(currency(calc.budget))}
            ${reportCell(percent(calc.cac))}
            ${reportCell(currency(calc.crmRevenue))}
            ${reportCell(currency(calc.totalRevenue))}
            ${reportCell(percent(calc.cacAfterCrm))}
            ${reportCell(row.impressions.toLocaleString("id-ID"))}
            ${reportCell(row.leadDashboard.toLocaleString("id-ID"))}
            ${reportCell(row.leadCs?.toLocaleString("id-ID") ?? "—")}
            ${reportCell(row.closing.toLocaleString("id-ID"))}
            ${reportCell(row.quantity.toLocaleString("id-ID"))}
            ${reportCell(row.leadCs > 0 ? percent(calc.closingRate) : "—")}
            ${reportCell(calc.upsell.toFixed(2))}
            ${reportCell(currency(calc.costLeadDashboard))}
            ${reportCell(row.leadCs > 0 ? currency(calc.costLeadCs) : "—")}
            ${reportCell(unavailablePam)}
            ${reportCell(unavailablePam)}
            ${reportCell(growthText, growthClass)}
          </tr>
        `;
      }).join("");
      els.dailyReportBody.innerHTML = totalRow + bodyRows;
    }

    function renderAdvertiserTransactions(rows) {
      const sorted = [...rows].sort((a, b) => b.date - a.date);
      const totalRow = `
        <tr class="total-row">
          ${reportCell("TOTAL")}
          ${reportCell(`${countUniqueOrders(sorted).toLocaleString("id-ID")} transaksi`)}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell("-")}
          ${reportCell(sorted.reduce((total, row) => total + (row.quantity || 0), 0).toLocaleString("id-ID"))}
          ${reportCell(currency(sumRows(sorted)))}
          ${reportCell("-")}
        </tr>
      `;
      const bodyRows = sorted.map(row => `
        <tr>
          ${reportCell(longIndonesianDate(row.date), isHolidayDate(row.date) ? "holiday-cell" : "")}
          ${reportCell(escapeHtml(displayCustomerPhone(row)))}
          ${reportCell(escapeHtml(row.customerName || "-"))}
          ${reportCell(escapeHtml(customerTypeLabel(row)), isRepeatCustomerRow(row) ? "type-cell-repeat" : "type-cell-new")}
          ${reportCell(escapeHtml(row.product || "-"))}
          ${reportCell((row.quantity || 0).toLocaleString("id-ID"))}
          ${reportCell(currency(row.revenue))}
          ${reportCell(orderStatusBadge(row.status))}
        </tr>
      `).join("");
      els.advTransactionBody.innerHTML = totalRow + bodyRows;
    }

    function displayCustomerPhone(row) {
      const phone = row.customerPhoneRaw || row.customerPhone || "";
      return formatDisplayPhone(phone) || "-";
    }

    function formatDisplayPhone(raw) {
      const digits = String(raw || "").replace(/[^\d]/g, "");
      if (!digits) return "";
      if (digits.startsWith("62")) return `0${digits.slice(2)}`;
      return digits;
    }

    function trackingStatusGroup(status) {
      const value = String(status || "").toLowerCase();
      if (value.includes("delivery") || value.includes("delivered") || value.includes("on delivery")) return "On Delivery";
      if (value.includes("packing")) return "Packing";
      if (value.includes("waiting")) return "Waiting For Payment";
      return "";
    }

    function trackingDayRange(row) {
      const today = startOfDay(new Date());
      const days = Math.max(0, Math.floor((today - startOfDay(row.date)) / 86400000));
      return days;
    }

    function trackingStorageKey(row, suffix) {
      return `tracking:${escapeHtml(row.sourceId || uniqueOrderKey(row))}:${suffix}`;
    }

    function trackingMessage(row, status) {
      const name = row.customerName || "kak";
      const expedition = row.expedition || "ekspedisi";
      if (status === "On Delivery") {
        return `Halo kak ${name} paket anda sedang dalam perjalanan menuju rumah ka oleh ekspedisi ${expedition}. Mohon ditunggu. Terima kasih`;
      }
      if (status === "Packing") {
        return `Halo kak ${name} paket anda sudah diproses dan akan segera dikirim oleh tim ekspedisi ${expedition}. Mohon ditunggu. Terima kasih`;
      }
      return `Halo ka ${name} kami menunggu pembayaran melalui transfernya ya ka. Supaya paket segera kami proses. Terima kasih`;
    }

    function whatsappUrl(row, status) {
      if (!row.customerPhone) return "#";
      return `https://wa.me/${row.customerPhone}?text=${encodeURIComponent(trackingMessage(row, status))}`;
    }

    function updateTrackingFilters(prefix, rows) {
      const daySelect = els[`${prefix}TrackDayFilter`];
      const statusSelect = els[`${prefix}TrackStatusFilter`];
      const currentDay = daySelect.value || "all";
      const currentStatus = statusSelect.value || "all";
      const days = [...new Set(rows.map(trackingDayRange))].sort((a, b) => a - b);
      daySelect.innerHTML = `<option value="all">Semua Rentang</option>` +
        days.map(day => `<option value="${day}">${day} hari</option>`).join("");
      daySelect.value = days.map(String).includes(currentDay) ? currentDay : "all";
      const statuses = ["On Delivery", "Packing", "Waiting For Payment"].filter(status => rows.some(row => trackingStatusGroup(row.status) === status));
      statusSelect.innerHTML = `<option value="all">Semua Status</option>` +
        statuses.map(status => `<option value="${escapeHtml(status)}">${escapeHtml(status)}</option>`).join("");
      statusSelect.value = statuses.includes(currentStatus) ? currentStatus : "all";
    }

    function renderTrackingSection(prefix, rows, ordersInPeriod = null) {
      const trackingRows = rows.filter(row => trackingStatusGroup(row.status));
      const totalOrders = Math.max(1, ordersInPeriod ?? countUniqueOrders(rows));
      const countByStatus = status => countUniqueOrders(trackingRows.filter(row => trackingStatusGroup(row.status) === status));
      const delivery = countByStatus("On Delivery");
      const packing = countByStatus("Packing");
      const waiting = countByStatus("Waiting For Payment");
      els[`${prefix}TrackDelivery`].textContent = `${delivery.toLocaleString("id-ID")} (${percent(delivery / totalOrders * 100)})`;
      els[`${prefix}TrackPacking`].textContent = `${packing.toLocaleString("id-ID")} (${percent(packing / totalOrders * 100)})`;
      els[`${prefix}TrackWaiting`].textContent = `${waiting.toLocaleString("id-ID")} (${percent(waiting / totalOrders * 100)})`;
      updateTrackingFilters(prefix, trackingRows);

      const selectedDay = els[`${prefix}TrackDayFilter`].value;
      const selectedStatus = els[`${prefix}TrackStatusFilter`].value;
      const filtered = trackingRows.filter(row =>
        (selectedDay === "all" || String(trackingDayRange(row)) === selectedDay) &&
        (selectedStatus === "all" || trackingStatusGroup(row.status) === selectedStatus)
      );

      els[`${prefix}TrackingBody`].innerHTML = filtered.map(row => {
        const status = trackingStatusGroup(row.status);
        const clicked = localStorage.getItem(trackingStorageKey(row, status)) === "1";
        const note = localStorage.getItem(trackingStorageKey(row, "note")) || "";
        return `
          <tr>
            ${reportCell(longIndonesianDate(row.date), isHolidayDate(row.date) ? "holiday-cell" : "")}
            ${reportCell(escapeHtml(row.orderId || "-"))}
            ${reportCell(escapeHtml(row.resi || "-"))}
            ${reportCell(escapeHtml(row.customerName || "-"))}
            ${reportCell(row.customerPhone ? `<a class="wa-link" href="${whatsappUrl(row, status)}" target="_blank" data-track-key="${trackingStorageKey(row, status)}">${escapeHtml(row.customerPhoneRaw || row.customerPhone)}</a>` : escapeHtml(row.customerPhoneRaw || "-"))}
            ${reportCell(currency(row.trackingCost || row.returnCost || 0))}
            ${reportCell(escapeHtml(row.expedition || "-"))}
            ${reportCell(orderStatusBadge(row.status))}
            ${reportCell(`${trackingDayRange(row).toLocaleString("id-ID")} hari`)}
            ${reportCell(`
              <div class="follow-grid">
                <label class="follow-box">WFP<input type="checkbox" ${status === "Waiting For Payment" && clicked ? "checked" : ""} disabled></label>
                <label class="follow-box">Packing<input type="checkbox" ${status === "Packing" && clicked ? "checked" : ""} disabled></label>
                <label class="follow-box">On Delivery<input type="checkbox" ${status === "On Delivery" && clicked ? "checked" : ""} disabled></label>
              </div>
            `)}
            ${reportCell(`<textarea class="tracking-note" data-note-key="${trackingStorageKey(row, "note")}" placeholder="Isi keterangan...">${escapeHtml(note)}</textarea>`)}
          </tr>
        `;
      }).join("") || `<tr><td colspan="11">Belum ada data tracking pada filter ini.</td></tr>`;
    }

    let csCrmRequest = 0;
    let csCrmData = null;

    async function csCrmApi(path, method = "GET", body) {
      const response = await fetch("/api/v1/cs-crm/" + path, {
        method, cache: "no-store",
        headers: { Accept: "application/json", "Content-Type": "application/json",
          "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').content },
        body: body ? JSON.stringify(body) : undefined
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(Object.values(error.errors || {}).flat()[0] || error.message || "Gagal memuat laporan.");
      }
      return response.json();
    }

    async function renderCsReport() {
      if (activePage !== "cs") return;
      const id = ++csCrmRequest;
      const [start, end] = getCsRange();
      if (!start || !end || start > end) {
        els.csStatus.textContent = "Periksa tanggal awal dan akhir.";
        return;
      }
      const query = new URLSearchParams({from: dateKey(start), to: dateKey(end)});
      const staff = els.csSelect.value;
      if (staff && staff !== "all") query.set("cs", staff);
      els.csStatus.textContent = "Memuat laporan CS dan CRM…";
      els.openCsReportInput.disabled = true;
      try {
        const data = await csCrmApi("dashboard?" + query);
        if (id !== csCrmRequest || activePage !== "cs") return;
        csCrmData = data;
        els.csSelect.replaceChildren(new Option("Semua CS / CRM", "all"),
          ...data.options.staff.map(name => new Option(name, name)));
        els.csSelect.value = staff || "all";
        renderTeamMetrics(data, start, end);
        renderCsReportInputs();
        renderBudgetingProposalTable("cs-crm", "#csProposalTableBody");
        els.csStatus.textContent = "Data Eridigma · " + query.get("from") + " – " + query.get("to");
        els.openCsReportInput.disabled = false;
      } catch (error) {
        if (id === csCrmRequest) els.csStatus.textContent = "Laporan gagal diperbarui. " + error.message;
      }
    }

    function renderTeamMetrics(data, start, end) {
      const days = dateRangeSeries(start, end);
      const series = new Map(days.map(date => [dateKey(date), {
        date, revenue: 0, closing: 0, quantity: 0, leadCs: null, newRevenue: 0, crmRevenue: 0,
        totalRevenue: 0, mainRevenue: 0, crossRevenue: 0, mainProducts: new Map(), crossProducts: new Map(),
        orders: 0, budget: data.budget == null ? null : Number(data.budget[dateKey(date)] || 0)
      }]));
      const summary = {cs: {gross:0, returned:0, shipping:0, orders:0}, crm: {gross:0, returned:0, shipping:0, orders:0}};
      const statuses = new Map();
      let newRevenue = 0;
      for (const row of data.daily) {
        const team = summary[row.team], day = series.get(row.date);
        const gross = Number(row.gross), orders = Number(row.orders);
        team.gross += gross;
        team.orders += orders;
        team.shipping += Number(row.shipping);
        if (row.status === "Return") team.returned += gross;
        if (row.team === "cs") {
          day.revenue += gross;
          day.newRevenue += gross;
          newRevenue += gross;
          day.totalRevenue += gross;
          day.closing += orders;
        } else {
          day.crmRevenue += gross;
          day.totalRevenue += gross;
          day.orders += orders;
        }
        const status = statuses.get(row.status) || {gross:0, orders:0};
        status.gross += gross;
        status.orders += orders;
        statuses.set(row.status, status);
      }
      for (const row of data.products) {
        const day = series.get(row.date);
        if (row.team === "cs") {
          day.quantity += Number(row.quantity);
          continue;
        }
        const main = isMainProduct(row.product);
        const products = main ? day.mainProducts : day.crossProducts;
        products.set(row.product, Number(row.revenue));
        if (main) day.mainRevenue += Number(row.revenue);
        else day.crossRevenue += Number(row.revenue);
      }
      let leads = 0;
      for (const report of data.reports) {
        if (!/meta/i.test(report.platform) && report.platform.trim().toLowerCase() !== "soscom") continue;
        series.get(report.date).leadCs += Number(report.lead_cs);
        leads += Number(report.lead_cs);
      }
      const monthDays = new Date(start.getFullYear(), start.getMonth()+1, 0).getDate();
      const elapsed = Math.max(1, days.filter(day => day <= new Date()).length);
      for (const [prefix, team] of Object.entries(summary)) {
        els[prefix+"Gross"].textContent = currency(team.gross);
        els[prefix+"Return"].textContent = currency(team.returned) + " (" + percent(percentRatio(team.returned, team.gross)) + ")";
        els[prefix+"ReturnCost"].textContent = currency(team.shipping);
        els[prefix+"Nett"].textContent = currency(team.gross-team.returned);
        els[prefix+"Projection"].textContent = currency(team.gross / elapsed * monthDays);
        showChannelShare(prefix, getChannelShare(prefix, data.pareto));
        const target = getChannelTarget(data.monthly_target, prefix, data.pareto);
        const progress = percentRatio(team.gross, target);
        document.getElementById(prefix+"TargetDisplay").textContent = currency(target);
        document.getElementById(prefix+"ActualDisplay").textContent = currency(team.gross);
        document.getElementById(prefix+"ProgressPercent").textContent = percent(progress);
        document.getElementById(prefix+"ProgressFill").style.width = Math.min(100,progress)+"%";
      }
      els.csLead.textContent = leads.toLocaleString("id-ID");
      els.csClosing.textContent = summary.cs.orders.toLocaleString("id-ID") + " (" + percent(percentRatio(summary.cs.orders, leads)) + ")";
      els.crmNewGross.textContent = currency(newRevenue);
      els.crmRetention.textContent = percent(percentRatio(summary.crm.gross,newRevenue));
      const daily = [...series.values()];
      drawCsChart(daily);
      drawCrmRevenueChart(daily);
      drawCrmStackChart(daily);
      renderCsDailyReport(daily);
      renderCrmDailyReport(daily);
      const gross = summary.cs.gross + summary.crm.gross;
      els.csStatusBody.innerHTML = [...statuses].sort((a,b)=> b[1].gross-a[1].gross).map(([status, row]) =>
        "<tr>" + [orderStatusBadge(status),row.orders,currency(row.gross),percent(percentRatio(row.gross,gross))].map(v=>reportCell(v)).join("") + "</tr>"
      ).join("") || '<tr><td colspan="4">Belum ada pesanan pada periode ini.</td></tr>';
      els.crmChartPeriod.textContent = "Target harian " + currency(getChannelTarget(data.monthly_target, "crm", data.pareto) / monthDays);
      const tracking = data.tracking.map(row => ({
        date:parseDateValue(row.invoice_date), source:"Eridigma", orderId:row.code || row.source_id, sourceId:row.source_id,
        status:row.status, resi:row.tracking_no, expedition:row.expedition, customerName:row.customer_name,
        trackingCost:Number(row.shipping_fee), customerPhoneRaw:row.customer_phone,
        customerPhone:String(row.customer_phone || "").replace(/\D/g,"").replace(/^0/,"62")
      }));
      renderTrackingSection("cs", tracking, summary.cs.orders + summary.crm.orders);
    }

    function drawCsChart(rows) {
      const canvas = document.getElementById("csChart");
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const padLeft = 58;
      const padRight = 22;
      const padTop = 24;
      const padBottom = 42;
      const width = rect.width - padLeft - padRight;
      const height = rect.height - padTop - padBottom;
      const target = getCrTarget();
      const rates = rows.map(row => percentRatio(row.closing, row.leadCs));
      const max = Math.max(100, target, ...rates);
      const step = rows.length > 1 ? width / (rows.length - 1) : width;

      ctx.strokeStyle = "#dde4ee";
      ctx.lineWidth = 1;
      ctx.fillStyle = "#697586";
      ctx.font = "12px Inter, Arial";
      for (let i = 0; i <= 4; i++) {
        const y = padTop + height * i / 4;
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(rect.width - padRight, y);
        ctx.stroke();
        ctx.fillText(percent(max - max * i / 4), 0, y + 4);
      }

      const targetY = padTop + height - (target / max) * height;
      ctx.beginPath();
      ctx.moveTo(padLeft, targetY);
      ctx.lineTo(rect.width - padRight, targetY);
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      const points = rows.map((row, index) => ({
        x: padLeft + index * step,
        y: padTop + height - (percentRatio(row.closing, row.leadCs) / max) * height,
        row
      }));
      if (points.length) {
        ctx.beginPath();
        points.forEach((point, index) => index === 0 ? ctx.moveTo(point.x, point.y) : ctx.lineTo(point.x, point.y));
        ctx.strokeStyle = "#2d145f";
        ctx.lineWidth = 3;
        ctx.stroke();
        points.forEach((point, index) => {
          if (rows.length > 32 && index % 3 !== 0) return;
          ctx.beginPath();
          ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
          ctx.fillStyle = "#2d145f";
          ctx.fill();
        });
        const labelEvery = Math.max(1, Math.ceil(points.length / 8));
        ctx.fillStyle = "#697586";
        points.forEach((point, index) => {
          if (index % labelEvery !== 0 && index !== points.length - 1) return;
          ctx.fillText(`${pad(point.row.date.getDate())}/${pad(point.row.date.getMonth() + 1)}`, point.x - 16, rect.height - 14);
        });
      }
    }

    function renderCsStatusTable(rows) {
      const validRows = rows.filter(row => {
        const group = csStatusGroup(row.status);
        return ["Success", "On Delivery", "Packing", "Waiting for Payment", "Return"].includes(group);
      });
      const totalRevenue = sumRows(validRows);
      const statusOrder = [
        ["Success", "status-success", "status-progress-success"],
        ["On Delivery", "status-delivery", "status-progress-delivery"],
        ["Packing", "status-packing", "status-progress-packing"],
        ["Waiting for Payment", "status-waiting", "status-progress-waiting"],
        ["Return", "status-return", "status-progress-return"]
      ];
      els.csStatusBody.innerHTML = statusOrder.map(([name, className, progressClass]) => {
        const statusRows = validRows.filter(row => csStatusGroup(row.status) === name);
        const amount = sumRows(statusRows);
        const count = countUniqueOrders(statusRows);
        const pct = percentRatio(amount, totalRevenue);
        return `
          <tr>
            <td><span class="status-chip ${className}">${name}</span></td>
            <td>${count.toLocaleString("id-ID")}</td>
            <td>${currency(amount)}</td>
            <td>
              <div class="status-progress ${progressClass}">
                <div class="status-progress-top"><span>${percent(pct)}</span></div>
                <div class="status-progress-track"><i style="width:${Math.min(100, Math.max(0, pct))}%"></i></div>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }

    function renderCsDailyReport(rows) {
      const totals = rows.reduce((acc, row) => {
        acc.leadCs += row.leadCs;
        acc.closing += row.closing;
        acc.quantity += row.quantity;
        acc.revenue += row.revenue;
        return acc;
      }, { leadCs: 0, closing: 0, quantity: 0, revenue: 0 });
      const totalClosingRate = percentRatio(totals.closing, totals.leadCs);
      const totalUpsell = totals.closing > 0 ? totals.quantity / totals.closing : 0;
      const totalRow = `
        <tr class="total-row">
          ${reportCell("TOTAL")}
          ${reportCell(rows.some(row => row.leadCs != null) ? totals.leadCs.toLocaleString("id-ID") : "—")}
          ${reportCell(totals.closing.toLocaleString("id-ID"))}
          ${reportCell(totals.quantity.toLocaleString("id-ID"))}
          ${reportCell(totals.leadCs > 0 ? percent(totalClosingRate) : "—")}
          ${reportCell(totalUpsell.toFixed(2))}
          ${reportCell(currency(totals.revenue))}
          ${reportCell("-")}
        </tr>
      `;
      let previousRevenue = 0;
      const bodyRows = rows.map(row => {
        const closingRate = percentRatio(row.closing, row.leadCs);
        const upsell = row.closing > 0 ? row.quantity / row.closing : 0;
        const growth = previousRevenue > 0 ? ((row.revenue - previousRevenue) / previousRevenue) * 100 : null;
        const growthClass = growth === null ? "" : (growth >= 0 ? "positive-cell" : "negative-cell");
        const growthText = growth === null ? "—" : `${growth >= 0 ? "&uarr;" : "&darr;"} ${percent(growth)}`;
        previousRevenue = row.revenue;
        return `
          <tr>
            ${reportCell(longIndonesianDate(row.date), isHolidayDate(row.date) ? "holiday-cell" : "")}
            ${reportCell(row.leadCs?.toLocaleString("id-ID") ?? "—")}
            ${reportCell(row.closing.toLocaleString("id-ID"))}
            ${reportCell(row.quantity.toLocaleString("id-ID"))}
            ${reportCell(row.leadCs > 0 ? percent(closingRate) : "—")}
            ${reportCell(upsell.toFixed(2))}
            ${reportCell(currency(row.revenue))}
            ${reportCell(growthText, growthClass)}
          </tr>
        `;
      }).join("");
      els.csDailyReportBody.innerHTML = totalRow + bodyRows;
    }

    function drawCrmRevenueChart(rows) {
      const canvas = document.getElementById("crmRevenueChart");
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const padLeft = 58, padRight = 22, padTop = 24, padBottom = 42;
      const width = rect.width - padLeft - padRight;
      const height = rect.height - padTop - padBottom;
      const [startRange] = getCsRange();
      const daysInMonth = startRange ? new Date(startRange.getFullYear(), startRange.getMonth() + 1, 0).getDate() : new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
      const monthlyTarget = csCrmData.monthly_target;
      const target = getChannelTarget(monthlyTarget, "crm", csCrmData.pareto) / daysInMonth;
      const max = Math.max(1, target, ...rows.map(row => row.crmRevenue));
      const step = rows.length > 1 ? width / (rows.length - 1) : width;

      ctx.strokeStyle = "#dde4ee";
      ctx.lineWidth = 1;
      ctx.fillStyle = "#697586";
      ctx.font = "12px Inter, Arial";
      for (let i = 0; i <= 4; i++) {
        const y = padTop + height * i / 4;
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(rect.width - padRight, y);
        ctx.stroke();
        ctx.fillText(shortMoney(max - max * i / 4), 0, y + 4);
      }

      const targetY = padTop + height - (target / max) * height;
      ctx.beginPath();
      ctx.moveTo(padLeft, targetY);
      ctx.lineTo(rect.width - padRight, targetY);
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      const points = rows.map((row, index) => ({
        x: padLeft + index * step,
        y: padTop + height - (row.crmRevenue / max) * height,
        row
      }));
      ctx.beginPath();
      points.forEach((point, index) => index === 0 ? ctx.moveTo(point.x, point.y) : ctx.lineTo(point.x, point.y));
      ctx.strokeStyle = "#14532d";
      ctx.lineWidth = 3;
      ctx.stroke();
      points.forEach((point, index) => {
        if (rows.length > 32 && index % 3 !== 0) return;
        ctx.beginPath();
        ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#14532d";
        ctx.fill();
      });
      const labelEvery = Math.max(1, Math.ceil(points.length / 8));
      ctx.fillStyle = "#697586";
      points.forEach((point, index) => {
        if (index % labelEvery !== 0 && index !== points.length - 1) return;
        ctx.fillText(`${pad(point.row.date.getDate())}/${pad(point.row.date.getMonth() + 1)}`, point.x - 16, rect.height - 14);
      });
    }

    function drawCrmStackChart(rows) {
      const canvas = document.getElementById("crmStackChart");
      const parentWidth = canvas.parentElement ? canvas.parentElement.clientWidth : canvas.clientWidth;
      const desiredWidth = Math.max(parentWidth, Math.min(8000 / (window.devicePixelRatio || 1), rows.length * 78 + 80));
      canvas.style.width = `${desiredWidth}px`;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const padLeft = 58, padRight = 22, padTop = 24, padBottom = 58;
      const width = rect.width - padLeft - padRight;
      const height = rect.height - padTop - padBottom;
      const max = Math.max(1, ...rows.map(row => row.mainRevenue + row.crossRevenue));
      const slot = rows.length ? width / rows.length : width;
      const barWidth = Math.max(1, Math.min(58, slot * 0.74));
      const bars = [];

      ctx.strokeStyle = "#dde4ee";
      ctx.lineWidth = 1;
      ctx.fillStyle = "#697586";
      ctx.font = "12px Inter, Arial";
      for (let i = 0; i <= 4; i++) {
        const y = padTop + height * i / 4;
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(rect.width - padRight, y);
        ctx.stroke();
        ctx.fillText(shortMoney(max - max * i / 4), 0, y + 4);
      }

      rows.forEach((row, index) => {
        const total = row.mainRevenue + row.crossRevenue;
        const x = padLeft + index * slot + (slot - barWidth) / 2;
        const baseY = padTop + height;
        const mainH = total ? (row.mainRevenue / max) * height : 0;
        const crossH = total ? (row.crossRevenue / max) * height : 0;
        const mainY = baseY - mainH;
        const crossY = mainY - crossH;

        ctx.fillStyle = "#15803d";
        ctx.fillRect(x, mainY, barWidth, mainH);
        ctx.fillStyle = "#2563eb";
        ctx.fillRect(x, crossY, barWidth, crossH);

        if (total > 0 && barWidth >= 35) {
          ctx.fillStyle = "#18212f";
          ctx.font = "11px Inter, Arial";
          ctx.textAlign = "center";
          ctx.fillText(shortMoney(total), x + barWidth / 2, Math.max(12, crossY - 6));
          if (mainH > 36) {
            ctx.fillStyle = "#ffffff";
            ctx.font = "600 10px Inter, Arial";
            const centerY = mainY + mainH / 2;
            ctx.fillText(shortMoney(row.mainRevenue), x + barWidth / 2, centerY - 4);
            ctx.fillText(percent(percentRatio(row.mainRevenue, total)), x + barWidth / 2, centerY + 10);
          }
          if (crossH > 36) {
            ctx.fillStyle = "#ffffff";
            ctx.font = "600 10px Inter, Arial";
            const centerY = crossY + crossH / 2;
            ctx.fillText(shortMoney(row.crossRevenue), x + barWidth / 2, centerY - 4);
            ctx.fillText(percent(percentRatio(row.crossRevenue, total)), x + barWidth / 2, centerY + 10);
          }
        }
        bars.push({ x, y: crossY, width: barWidth, height: mainH + crossH, row });
      });

      ctx.textAlign = "left";
      const labelEvery = Math.max(1, Math.ceil(rows.length / 8));
      rows.forEach((row, index) => {
        if (index % labelEvery !== 0 && index !== rows.length - 1) return;
        const x = padLeft + index * slot + (slot - barWidth) / 2;
        ctx.fillStyle = "#697586";
        ctx.fillText(`${pad(row.date.getDate())}/${pad(row.date.getMonth() + 1)}`, x - 8, rect.height - 32);
      });

      ctx.fillStyle = "#15803d";
      ctx.fillRect(padLeft, rect.height - 18, 10, 10);
      ctx.fillStyle = "#18212f";
      ctx.fillText("Produk Utama", padLeft + 16, rect.height - 9);
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(padLeft + 125, rect.height - 18, 10, 10);
      ctx.fillStyle = "#18212f";
      ctx.fillText("Cross Selling", padLeft + 141, rect.height - 9);

      canvas._crmBars = bars;
    }

    function productBreakdownLines(map) {
      return [...map.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([name, value]) => `<div class="line"><span>${escapeHtml(name)}</span><strong>${currency(value)}</strong></div>`)
        .join("") || `<div class="line"><span>Tidak ada</span><strong>${currency(0)}</strong></div>`;
    }

    function showCrmStackTooltip(event, bar) {
      const row = bar.row;
      const total = row.mainRevenue + row.crossRevenue;
      els.crmStackTooltip.innerHTML = `
        <h3>${longIndonesianDate(row.date)}</h3>
        <div class="line"><span>Total omzet</span><strong>${currency(total)}</strong></div>
        <div class="line"><span>Jumlah transaksi</span><strong>${row.orders.toLocaleString("id-ID")}</strong></div>
        <div class="line tooltip-cross"><span>Cross Selling</span><strong>${currency(row.crossRevenue)} (${percent(percentRatio(row.crossRevenue, total))})</strong></div>
        ${productBreakdownLines(row.crossProducts)}
        <div class="line tooltip-main"><span>Produk Utama</span><strong>${currency(row.mainRevenue)} (${percent(percentRatio(row.mainRevenue, total))})</strong></div>
        ${productBreakdownLines(row.mainProducts)}
        <div class="line"><span>Total keseluruhan</span><strong>${currency(total)}</strong></div>
      `;
      els.crmStackTooltip.style.left = `${event.clientX}px`;
      els.crmStackTooltip.style.top = `${event.clientY}px`;
      els.crmStackTooltip.style.opacity = "1";
    }

    function renderCrmStatusTable(rows) {
      const validRows = rows.filter(row => ["Success", "On Delivery", "Packing", "Waiting for Payment", "Return"].includes(csStatusGroup(row.status)));
      const totalRevenue = sumRows(validRows);
      const statusOrder = [
        ["Success", "status-success", "status-progress-success"],
        ["On Delivery", "status-delivery", "status-progress-delivery"],
        ["Packing", "status-packing", "status-progress-packing"],
        ["Waiting for Payment", "status-waiting", "status-progress-waiting"],
        ["Return", "status-return", "status-progress-return"]
      ];
      els.crmStatusBody.innerHTML = statusOrder.map(([name, className, progressClass]) => {
        const statusRows = validRows.filter(row => csStatusGroup(row.status) === name);
        const amount = sumRows(statusRows);
        const count = countUniqueOrders(statusRows);
        const pct = percentRatio(amount, totalRevenue);
        return `
          <tr>
            <td><span class="status-chip ${className}">${name}</span></td>
            <td>${count.toLocaleString("id-ID")}</td>
            <td>${currency(amount)}</td>
            <td><div class="status-progress ${progressClass}"><div class="status-progress-top"><span>${percent(pct)}</span></div><div class="status-progress-track"><i style="width:${Math.min(100, Math.max(0, pct))}%"></i></div></div></td>
          </tr>
        `;
      }).join("");
    }

    function renderCrmDailyReport(rows) {
      const totals = rows.reduce((acc, row) => {
        acc.budget += row.budget;
        acc.crmRevenue += row.crmRevenue;
        acc.newRevenue += row.newRevenue;
        acc.totalRevenue += row.totalRevenue;
        return acc;
      }, { budget: 0, crmRevenue: 0, newRevenue: 0, totalRevenue: 0 });
      const budgetAvailable = rows.some(row => row.budget != null);
      const totalRetention = percentRatio(totals.crmRevenue, totals.newRevenue);
      const totalCac = percentRatio(totals.budget, totals.totalRevenue);
      const totalRow = `
        <tr class="total-row">
          ${reportCell("TOTAL")}
          ${reportCell(budgetAvailable ? currency(totals.budget) : "—")}
          ${reportCell(currency(totals.crmRevenue))}
          ${reportCell(currency(totals.newRevenue))}
          ${reportCell(percent(totalRetention))}
          ${reportCell(currency(totals.totalRevenue))}
          ${reportCell(budgetAvailable && totals.totalRevenue > 0 ? percent(totalCac) : "—")}
          ${reportCell(unavailablePam)}
          ${reportCell("-")}
        </tr>
      `;
      let previousRevenue = 0;
      const bodyRows = rows.map(row => {
        const retention = percentRatio(row.crmRevenue, row.newRevenue);
        const totalRevenue = row.totalRevenue;
        const cac = percentRatio(row.budget, totalRevenue);
        const growth = previousRevenue > 0 ? ((totalRevenue - previousRevenue) / previousRevenue) * 100 : null;
        const growthText = growth === null ? "—" : `${growth >= 0 ? "&uarr;" : "&darr;"} ${percent(growth)}`;
        const growthClass = growth === null ? "" : (growth >= 0 ? "positive-cell" : "negative-cell");
        previousRevenue = totalRevenue;
        return `
          <tr>
            ${reportCell(longIndonesianDate(row.date), isHolidayDate(row.date) ? "holiday-cell" : "")}
            ${reportCell(row.budget != null ? currency(row.budget) : "—")}
            ${reportCell(currency(row.crmRevenue))}
            ${reportCell(currency(row.newRevenue))}
            ${reportCell(percent(retention))}
            ${reportCell(currency(totalRevenue))}
            ${reportCell(row.budget != null && totalRevenue > 0 ? percent(cac) : "—")}
            ${reportCell(unavailablePam)}
            ${reportCell(growthText, growthClass)}
          </tr>
        `;
      }).join("");
      els.crmDailyReportBody.innerHTML = totalRow + bodyRows;
    }

    function setupChartHover() {
      const canvas = document.getElementById("revenueChart");
      canvas.addEventListener("mousemove", event => {
        const points = canvas._points || [];
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        let nearest = -1;
        let distance = Infinity;
        points.forEach((point, index) => {
          const d = Math.hypot(point.x - x, point.y - y);
          if (d < distance) {
            distance = d;
            nearest = index;
          }
        });
        if (nearest >= 0 && distance < 26) {
          hoveredPoint = nearest;
          const point = points[nearest].raw;
          els.tooltip.innerHTML = `${point.date.toLocaleDateString("id-ID")}<br><strong>${currency(point.value)}</strong>`;
          els.tooltip.style.left = `${event.clientX}px`;
          els.tooltip.style.top = `${event.clientY}px`;
          els.tooltip.style.opacity = "1";
          drawChart();
        } else {
          hoveredPoint = -1;
          els.tooltip.style.opacity = "0";
          drawChart();
        }
      });
      canvas.addEventListener("mouseleave", () => {
        hoveredPoint = -1;
        els.tooltip.style.opacity = "0";
        drawChart();
      });

      const advertiserCanvas = document.getElementById("advertiserChart");
      advertiserCanvas.addEventListener("mousemove", event => {
        const points = advertiserCanvas._advertiserPoints || [];
        const rect = advertiserCanvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        let nearest = -1;
        let distance = Infinity;
        points.forEach((point, index) => {
          const d = Math.abs(point.x - x);
          if (d < distance) {
            distance = d;
            nearest = index;
          }
        });
        if (nearest >= 0 && distance < 28) {
          hoveredAdvertiserPoint = nearest;
          const point = points[nearest].row;
          els.tooltip.innerHTML = `${longIndonesianDate(point.date)}<strong>Only Meta: ${currency(point.revenue)}</strong><strong style="color:#2563eb">After CRM: ${currency((point.revenue || 0) + (point.crmRevenue || 0))}</strong>`;
          els.tooltip.style.left = `${event.clientX}px`;
          els.tooltip.style.top = `${event.clientY}px`;
          els.tooltip.style.opacity = "1";
          drawAdvertiserChart(points.map(item => item.row), Number(advertiserCanvas.dataset.targetRevenue));
        } else {
          hoveredAdvertiserPoint = -1;
          els.tooltip.style.opacity = "0";
          drawAdvertiserChart(points.map(item => item.row), Number(advertiserCanvas.dataset.targetRevenue));
        }
      });
      advertiserCanvas.addEventListener("mouseleave", () => {
        hoveredAdvertiserPoint = -1;
        els.tooltip.style.opacity = "0";
        drawAdvertiserChart((advertiserCanvas._advertiserPoints || []).map(item => item.row), Number(advertiserCanvas.dataset.targetRevenue));
      });
    }

    // ========== CUSTOMER LIFETIME VALUE (Customer Management) ==========
    // Halaman ini butuh riwayat SELURUH transaksi Webot per customer (bukan cuma
    // rentang tanggal yang lagi dipilih di dashboard utama), jadi datanya ditarik
    // terpisah dari allRows: sekali fetch semua baris Webot tanpa filter tanggal,
    // di-cache di memori (dan lewat loadGoogleSheetCached juga di-cache session),
    // baru dihitung agregasi per customer di browser.
    let clvLoaded = false;
    let clvLoading = false;
    let clvRows = [];
    let clvCurrentPage = 1;
    const CLV_PAGE_SIZE = 10;

    // Bikin daftar nomor halaman ala "1 2 3 ... 2216" (selalu tampilkan halaman
    // pertama, terakhir, dan beberapa halaman di sekitar halaman aktif, sisanya "...").
    function clvPaginationRange(current, total) {
      const delta = 1;
      const pages = [];
      for (let i = 1; i <= total; i++) {
        if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
          pages.push(i);
        }
      }
      const withDots = [];
      let prev = 0;
      pages.forEach(page => {
        if (prev) {
          if (page - prev === 2) withDots.push(prev + 1);
          else if (page - prev > 2) withDots.push("...");
        }
        withDots.push(page);
        prev = page;
      });
      return withDots;
    }

    function clvKategoriFromHariRentang(hariRentang) {
      const abs = Math.abs(hariRentang);
      if (abs <= 30) return "Aktif";
      if (abs <= 60) return "Perlu Follow-up";
      if (abs <= 90) return "At Risk";
      if (abs <= 180) return "Dormant";
      return "Lost/Churn";
    }

    function clvKategoriClass(kategori) {
      switch (kategori) {
        case "Aktif": return "status-clv-aktif";
        case "Perlu Follow-up": return "status-clv-followup";
        case "At Risk": return "status-clv-atrisk";
        case "Dormant": return "status-clv-dormant";
        default: return "status-clv-churn";
      }
    }

    function buildCustomerLifetimeValueRows(webotRows) {
      // Urutkan dulu dari tanggal paling lama ke paling baru supaya baris pertama
      // yang ketemu per customer otomatis jadi "First Transaksi", dan baris
      // terakhir yang ketemu otomatis jadi "Last Transaksi".
      const sorted = webotRows.slice().sort((a, b) => a.date - b.date);
      const byCustomer = new Map();

      sorted.forEach(row => {
        const key = row.customerPhone || (row.customerName && normalizeCompare(row.customerName) !== "anonim" ? `nama:${normalizeCompare(row.customerName)}` : "");
        if (!key) return;
        let entry = byCustomer.get(key);
        if (!entry) {
          entry = {
            phone: row.customerPhoneRaw || row.customerPhone || "-",
            name: row.customerName || "Tanpa nama",
            omset: 0,
            totalQty: 0,
            firstDate: row.date,
            lastDate: row.date,
            products: new Map(), // key dinormalisasi (trim + lowercase) -> nama asli buat ditampilkan, biar "Vitameal" & "vitameal " gak keitung dobel
            csFirst: row.cs,
            crmLast: "",
            crmNames: new Set(), advNames: new Set(),
            advFirst: row.advertiser,
            ongkirSet: new Set(), // Set biar nominal ongkir yang sama persis gak keulang di kolom Ongkir
            orderIdSet: new Set(),
            rowsWithoutOrderId: 0
          };
          byCustomer.set(key, entry);
        }
        entry.omset += row.revenue || 0;
        entry.totalQty += row.quantity || 0;
        if (row.product && row.product !== "Tanpa rincian produk") {
          const productKey = normalizeCompare(row.product);
          if (!entry.products.has(productKey)) entry.products.set(productKey, row.product);
        }
        if (row.returnCost != null) entry.ongkirSet.add(Math.round(row.returnCost));
        if (row.orderId) entry.orderIdSet.add(row.orderId);
        else entry.rowsWithoutOrderId += 1;
        entry.lastDate = row.date;
        if (row.segment === "CRM" && row.cs) { entry.crmLast = row.cs; entry.crmNames.add(row.cs); }
        if (row.advertiser) entry.advNames.add(row.advertiser);
      });

      const today = startOfDay(new Date());
      const result = [];
      byCustomer.forEach(entry => {
        const hariRentang = Math.round((startOfDay(entry.lastDate) - today) / 86400000);
        result.push({
          phone: entry.phone,
          name: entry.name,
          omset: entry.omset,
          firstDate: entry.firstDate,
          lastDate: entry.lastDate,
          totalTransaksi: entry.orderIdSet.size + entry.rowsWithoutOrderId,
          totalQty: entry.totalQty,
          products: [...entry.products.values()],
          csFirst: entry.csFirst,
          crmLast: entry.crmLast,
          crmNames: [...entry.crmNames], advNames: [...entry.advNames],
          advFirst: entry.advFirst,
          ongkirList: [...entry.ongkirSet],
          hariRentang,
          kategori: clvKategoriFromHariRentang(hariRentang)
        });
      });

      result.sort((a, b) => b.omset - a.omset);
      return result;
    }

    async function ensureClvDataLoaded(forceRefresh = false) {
      if (clvLoading) return;
      if (clvLoaded && !forceRefresh) return;
      clvLoading = true;
      els.clvStatus.textContent = "Memuat seluruh riwayat transaksi Eridigma...";
      try {
        const data = await fetchOperations("customers");
        clvRows = buildCustomerLifetimeValueRows(data.rows);
        clvLoaded = true;
        populateClvFilters(data.crm_names, data.advertisers);
        els.clvStatus.textContent = `${clvRows.length.toLocaleString("id-ID")} customer terbaca (riwayat Eridigma)`;
      } catch (error) {
        console.warn("Gagal memuat data Customer Lifetime Value:", error);
        els.clvStatus.textContent = `Gagal memuat data CLV: ${error.message}. Coba klik Muat Ulang Data.`;
      } finally {
        clvLoading = false;
      }
    }

    function populateClvFilters(crmNames, advNames) {
      const category = els.clvKategoriFilter.value;
      const categories = [...new Set(clvRows.map(row => row.kategori))];
      els.clvKategoriFilter.replaceChildren(new Option("Semua Kategori", "all"), ...categories.map(name => new Option(name, name)));
      els.clvKategoriFilter.value = categories.includes(category) ? category : "all";

      const currentCrm = els.clvCrmFilter.value || "all";
      els.clvCrmFilter.innerHTML = `<option value="all">Semua CRM</option>` +
        crmNames.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
      els.clvCrmFilter.value = crmNames.includes(currentCrm) ? currentCrm : "all";

      const currentAdv = els.clvAdvFilter.value || "all";
      els.clvAdvFilter.innerHTML = `<option value="all">Semua ADV</option>` +
        advNames.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
      els.clvAdvFilter.value = advNames.includes(currentAdv) ? currentAdv : "all";
    }

    function filteredClvRows() {
      const search = normalizeCompare(els.clvSearchInput.value || "");
      const crmFilter = els.clvCrmFilter.value || "all";
      const advFilter = els.clvAdvFilter.value || "all";
      const kategoriFilter = els.clvKategoriFilter.value || "all";

      return clvRows.filter(row => {
        if (crmFilter !== "all" && !row.crmNames.includes(crmFilter)) return false;
        if (advFilter !== "all" && !row.advNames.includes(advFilter)) return false;
        if (kategoriFilter !== "all" && row.kategori !== kategoriFilter) return false;
        if (search) {
          const haystack = normalizeCompare(`${row.name} ${row.phone}`);
          if (!haystack.includes(search)) return false;
        }
        return true;
      });
    }

    function renderClvPagination(totalRows) {
      if (!els.clvPagination) return;
      const totalPages = Math.max(1, Math.ceil(totalRows / CLV_PAGE_SIZE));
      if (clvCurrentPage > totalPages) clvCurrentPage = totalPages;
      if (clvCurrentPage < 1) clvCurrentPage = 1;

      if (totalPages <= 1) {
        els.clvPagination.innerHTML = "";
        return;
      }

      const pages = clvPaginationRange(clvCurrentPage, totalPages);
      const pageButtons = pages.map(page => {
        if (page === "...") return `<span class="clv-dots">...</span>`;
        return `<button type="button" data-clv-page="${page}" class="${page === clvCurrentPage ? "active" : ""}">${page}</button>`;
      }).join("");

      els.clvPagination.innerHTML = `
        <button type="button" data-clv-page="${clvCurrentPage - 1}" ${clvCurrentPage <= 1 ? "disabled" : ""}>‹ Prev</button>
        ${pageButtons}
        <button type="button" data-clv-page="${clvCurrentPage + 1}" ${clvCurrentPage >= totalPages ? "disabled" : ""}>Next ›</button>
      `;
    }

    function renderCustomerLifetimeValuePage() {
      if (!els.clvTableBody) return;
      const rows = filteredClvRows();
      const totalPages = Math.max(1, Math.ceil(rows.length / CLV_PAGE_SIZE));
      if (clvCurrentPage > totalPages) clvCurrentPage = totalPages;
      if (clvCurrentPage < 1) clvCurrentPage = 1;
      const pageStart = (clvCurrentPage - 1) * CLV_PAGE_SIZE;
      const pageRows = rows.slice(pageStart, pageStart + CLV_PAGE_SIZE);

      if (!clvRows.length) {
        els.clvTableBody.innerHTML = `<tr><td colspan="15">${clvLoading ? "Memuat data CLV..." : "Data CLV belum dimuat."}</td></tr>`;
      } else if (!rows.length) {
        els.clvTableBody.innerHTML = `<tr><td colspan="15">Tidak ada customer yang cocok dengan filter.</td></tr>`;
      } else {
        els.clvTableBody.innerHTML = pageRows.map((row, index) => `
          <tr>
            <td>${pageStart + index + 1}</td>
            <td class="clv-ellipsis" title="${escapeHtml(row.phone)}">${escapeHtml(row.phone)}</td>
            <td class="clv-ellipsis" title="${escapeHtml(row.name)}">${escapeHtml(row.name)}</td>
            <td class="clv-ellipsis">${currency(row.omset)}</td>
            <td class="clv-ellipsis">${dateKey(row.firstDate)}</td>
            <td class="clv-ellipsis">${dateKey(row.lastDate)}</td>
            <td class="clv-ellipsis">${row.totalTransaksi.toLocaleString("id-ID")}</td>
            <td class="clv-ellipsis">${row.totalQty.toLocaleString("id-ID")}</td>
            <td class="clv-clamp" title="${escapeHtml(row.products.join(", "))}"><div class="clv-clamp-inner">${escapeHtml(row.products.join(", "))}</div></td>
            <td class="clv-ellipsis" title="${escapeHtml(row.csFirst)}">${escapeHtml(row.csFirst)}</td>
            <td class="clv-ellipsis" title="${escapeHtml(row.crmLast)}">${escapeHtml(row.crmLast)}</td>
            <td class="clv-ellipsis" title="${escapeHtml(row.advFirst)}">${escapeHtml(row.advFirst)}</td>
            <td class="clv-ellipsis">${row.hariRentang}</td>
            <td class="clv-clamp" title="${escapeHtml(row.ongkirList.map(value => Math.round(value).toLocaleString("id-ID")).join(", "))}"><div class="clv-clamp-inner">${escapeHtml(row.ongkirList.map(value => Math.round(value).toLocaleString("id-ID")).join(", "))}</div></td>
            <td class="clv-ellipsis"><span class="status-chip kategori-chip ${clvKategoriClass(row.kategori)}">${escapeHtml(row.kategori)}</span></td>
          </tr>
        `).join("");
      }

      renderClvPagination(rows.length);

      const totalOmset = rows.reduce((sum, row) => sum + row.omset, 0);
      const needAttention = rows.filter(row => row.kategori === "At Risk" || row.kategori === "Dormant" || row.kategori === "Lost/Churn").length;
      els.clvTotalCustomer.textContent = rows.length.toLocaleString("id-ID");
      els.clvTotalCustomerNote.textContent = rows.length === clvRows.length ? "semua customer" : `dari ${clvRows.length.toLocaleString("id-ID")} total customer`;
      els.clvTotalOmset.textContent = currency(totalOmset);
      els.clvAvgOmset.textContent = currency(rows.length ? totalOmset / rows.length : 0);
      els.clvNeedAttention.textContent = needAttention.toLocaleString("id-ID");

      if (els.clvTableNote) {
        if (!rows.length) {
          els.clvTableNote.textContent = "urut berdasarkan omset tertinggi";
        } else {
          const shownStart = pageStart + 1;
          const shownEnd = Math.min(rows.length, pageStart + pageRows.length);
          els.clvTableNote.textContent = `Menampilkan ${shownStart.toLocaleString("id-ID")}-${shownEnd.toLocaleString("id-ID")} dari ${rows.length.toLocaleString("id-ID")} customer (urut omset tertinggi)`;
        }
      }
    }

    function renderClvFromFilterChange() {
      clvCurrentPage = 1;
      renderCustomerLifetimeValuePage();
    }

    async function openCustomerLifetimeValuePage() {
      renderCustomerLifetimeValuePage();
      await ensureClvDataLoaded();
      renderClvFromFilterChange();
    }

    function setupCustomerLifetimeValueFilters() {
      els.clvApplyFilter.addEventListener("click", renderClvFromFilterChange);
      els.clvKategoriFilter.addEventListener("change", renderClvFromFilterChange);
      els.clvCrmFilter.addEventListener("change", renderClvFromFilterChange);
      els.clvAdvFilter.addEventListener("change", renderClvFromFilterChange);
      els.clvSearchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") renderClvFromFilterChange();
      });
      els.clvRefreshData.addEventListener("click", async () => {
        await ensureClvDataLoaded(true);
        renderClvFromFilterChange();
      });
      els.clvPagination.addEventListener("click", event => {
        const button = event.target.closest("button[data-clv-page]");
        if (!button || button.disabled) return;
        const page = parseInt(button.dataset.clvPage, 10);
        if (!Number.isFinite(page)) return;
        clvCurrentPage = page;
        renderCustomerLifetimeValuePage();
      });
    }

    function setupNavigation() {
      els.appShell.classList.add("sidebar-collapsed");
      els.sidebarToggle.addEventListener("click", () => {
        els.appShell.classList.toggle("sidebar-collapsed");
      });
      document.querySelectorAll(".nav button").forEach(button => {
        button.addEventListener("click", () => {
          document.querySelectorAll(".nav button").forEach(item => item.classList.remove("active"));
          button.classList.add("active");
          const page = button.dataset.page;
          activePage = page;
          if (window.matchMedia("(max-width: 1120px)").matches) {
            els.appShell.classList.add("sidebar-collapsed");
          }
          els.dashboardPage.classList.add("hidden");
          els.advertiserPage.classList.add("hidden");
          els.csPage.classList.add("hidden");
          els.shopeePage.classList.add("hidden");
          els.tiktokPage.classList.add("hidden");
          els.weeklyBudgetingPage.classList.add("hidden");
          els.productPage.classList.add("hidden");
          els.returnPage.classList.add("hidden");
          els.customerManagementPage.classList.add("hidden");
          els.financePage.classList.add("hidden");
          els.adminMarketplacePage.classList.add("hidden");
          els.comingPage.classList.add("hidden");
          if (page === "dashboard") {
            els.dashboardPage.classList.remove("hidden");
            render();
            return;
          }
          if (page === "advertiser") {
            els.advertiserPage.classList.remove("hidden");
            loadSupportDataInBackground();
            renderAdvertiserReport();
            return;
          }
          if (page === "cs") {
            els.csPage.classList.remove("hidden");
            renderCsReport();
            return;
          }
          if (page === "shopee") {
            els.shopeePage.classList.remove("hidden");
            renderShopeeReport();
            return;
          }
          if (page === "tiktok") {
            els.tiktokPage.classList.remove("hidden");
            renderTiktokReport();
            return;
          }
          if (page === "weekly-budgeting") {
            els.weeklyBudgetingPage.classList.remove("hidden");
            reportCache.delete("weekly");
            populateWeekPeriodSelect();
            renderWeeklyBudgetingPage();
            return;
          }
          if (page === "product") {
            els.productPage.classList.remove("hidden");
            renderProductPage();
            return;
          }
          if (page === "return") {
            els.returnPage.classList.remove("hidden");
            renderReturnPage();
            return;
          }
          if (page === "customer-management") {
            els.customerManagementPage.classList.remove("hidden");
            openCustomerLifetimeValuePage();
            return;
          }
          if (page === "finance") {
            els.financePage.classList.remove("hidden");
            return;
          }
          if (page === "admin-marketplace") {
            els.adminMarketplacePage.classList.remove("hidden");
            renderAdminMarketplacePage();
            return;
          }
          els.comingPage.classList.remove("hidden");
          els.comingTitle.textContent = `${button.textContent.trim()} coming soon ....`;
        });
      });
    }

    function setupFilters() {
      els.quickFilters.addEventListener("click", event => {
        const button = event.target.closest("button[data-range]");
        if (!button) return;
        els.quickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        updateInputs(...rangePreset(button.dataset.range));
        const [start, end] = getSelectedRange();
        ensureCoreDataForRange(start, end).then(() => render());
        render();
      });
      els.applyFilter.addEventListener("click", () => {
        els.quickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        const [start, end] = getSelectedRange();
        ensureCoreDataForRange(start, end).then(() => render());
        render();
      });
      els.advertiserQuickFilters.addEventListener("click", event => {
        const button = event.target.closest("button[data-range]");
        if (!button) return;
        els.advertiserQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        updateAdvertiserInputs(...rangePreset(button.dataset.range));
        renderAdvertiserReport();
      });
      els.applyAdvertiserFilter.addEventListener("click", () => {
        els.advertiserQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        renderAdvertiserReport();
      });
      els.advertiserSelect.addEventListener("change", renderAdvertiserReport);
      els.advProductSelect.addEventListener("change", renderAdvertiserReport);
      els.openBudgetingInput.addEventListener("click", () => openBudgetingInputModal());
      els.closeBudgetingInput.addEventListener("click", closeBudgetingInputModal);
      els.budgetingInputModal.addEventListener("click", event => {
        if (event.target === els.budgetingInputModal) closeBudgetingInputModal();
      });
      els.budgetingInputForm.addEventListener("submit", handleBudgetingSubmit);
      [els.budgetingBudgetInput, els.budgetingImpressionsInput, els.budgetingLeadInput].forEach(input => {
        input.addEventListener("input", () => normalizePlainNumberInput(input));
      });
      els.budgetingInputBody.addEventListener("click", event => {
        const button = event.target.closest("[data-budget-action]");
        if (!button) return;
        const id = button.dataset.id;
        const item = combinedBudgetInputs().find(row => String(row.id) === String(id));
        if (!item) return;
        if (button.dataset.budgetAction === "edit") {
          openBudgetingInputModal(item);
          return;
        }
        if (!confirm("Yakin mau menghapus input budgeting ini?")) return;
        deleteBudgetingInput(id)
          .then(() => loadAdvertiserDashboard())
          .then(() => render())
          .catch(error => alert(error.message || "Input budgeting gagal dihapus."));
      });
      document.getElementById("csMonth").addEventListener("change", event => {
        if (!event.target.value) return;
        const [year, month] = event.target.value.split("-").map(Number);
        updateCsInputs(new Date(year, month - 1, 1), new Date(year, month, 0));
        els.csQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        renderCsReport();
      });
      els.csQuickFilters.addEventListener("click", event => {
        const button = event.target.closest("button[data-range]");
        if (!button) return;
        els.csQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        updateCsInputs(...rangePreset(button.dataset.range));
        renderCsReport();
      });
      els.applyCsFilter.addEventListener("click", () => {
        const [start, end] = getCsRange();
        if (start && end) updateCsInputs(start, end);
        els.csQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        renderCsReport();
      });
      els.csSelect.addEventListener("change", renderCsReport);
      els.csTrackDayFilter.addEventListener("change", renderCsReport);
      els.csTrackStatusFilter.addEventListener("change", renderCsReport);
      els.openCsReportInput.addEventListener("click", () => openCsReportInputModal());
      els.closeCsReportInput.addEventListener("click", closeCsReportInputModal);
      els.csReportInputModal.addEventListener("click", event => {
        if (event.target === els.csReportInputModal) closeCsReportInputModal();
      });
      els.csReportInputForm.addEventListener("submit", handleCsReportSubmit);
      els.csReportLeadInput.addEventListener("input", () => normalizePlainNumberInput(els.csReportLeadInput));
      els.csReportInputBody.addEventListener("click", async event => {
        const button = event.target.closest("[data-cs-input-action]");
        if (!button) return;
        const id = button.dataset.id;
        const item = csCrmData.reports.find(row => String(row.id) === id);
        if (!item) return;
        if (button.dataset.csInputAction === "edit") {
          openCsReportInputModal({...item, leadCs: item.lead_cs});
          return;
        }
        if (!confirm("Hapus laporan CS ini?")) return;
        try {
          await csCrmApi("reports/" + id, "DELETE");
          await renderCsReport();
        } catch (error) { alert(error.message); }
      });
      els.shopeeQuickFilters.addEventListener("click", event => {
        const button = event.target.closest("button[data-range]");
        if (!button) return;
        els.shopeeQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        updateShopeeInputs(...rangePreset(button.dataset.range));
        renderShopeeReport();
      });
      els.applyShopeeFilter.addEventListener("click", () => {
        els.shopeeQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        renderShopeeReport();
      });
      document.getElementById("shopeeAdvSelect").addEventListener("change", renderShopeeReport);
      els.shopeeStoreSelect.addEventListener("change", renderShopeeReport);
      els.openShopeeBudgetInput.addEventListener("click", () => openShopeeBudgetInputModal());
      els.closeShopeeBudgetInput.addEventListener("click", closeShopeeBudgetInputModal);
      els.shopeeBudgetInputModal.addEventListener("click", event => {
        if (event.target === els.shopeeBudgetInputModal) closeShopeeBudgetInputModal();
      });
      els.shopeeBudgetInputForm.addEventListener("submit", handleShopeeBudgetSubmit);
      [els.shopeeStoreAdsInput, els.shopeeStoreRevenueInput].forEach(input => {
        input.addEventListener("input", () => normalizePlainNumberInput(input));
      });
      els.shopeeBudgetInputBody.addEventListener("click", event => {
        const button = event.target.closest("[data-shopee-input-action]");
        if (!button) return;
        const id = button.dataset.id;
        const item = marketData.shopee?.entries.find(row => row.id === id);
        if (!item) return;
        if (button.dataset.shopeeInputAction === "edit") {
          openShopeeBudgetInputModal(item);
          return;
        }
        if (confirm("Hapus input budget ini?")) deleteMarketBudget("shopee", id, button);
      });
      els.tiktokQuickFilters.addEventListener("click", event => {
        const button = event.target.closest("button[data-range]");
        if (!button) return;
        els.tiktokQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        updateTiktokInputs(...rangePreset(button.dataset.range));
        renderTiktokReport();
      });
      els.applyTiktokFilter.addEventListener("click", () => {
        els.tiktokQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        renderTiktokReport();
      });
      document.getElementById("tiktokAdvSelect").addEventListener("change", renderTiktokReport);
      els.tiktokStoreSelect.addEventListener("change", renderTiktokReport);
      els.openTiktokBudgetInput.addEventListener("click", () => openTiktokBudgetInputModal());
      els.closeTiktokBudgetInput.addEventListener("click", closeTiktokBudgetInputModal);
      els.tiktokBudgetInputModal.addEventListener("click", event => {
        if (event.target === els.tiktokBudgetInputModal) closeTiktokBudgetInputModal();
      });
      els.tiktokBudgetInputForm.addEventListener("submit", handleTiktokBudgetSubmit);
      [els.tiktokBudgetInput, els.tiktokDashboardRevenueInput, els.tiktokImpressionsInput, els.tiktokLeadDashboardInput].forEach(input => {
        input.addEventListener("input", () => normalizePlainNumberInput(input));
      });
      els.tiktokBudgetInputBody.addEventListener("click", event => {
        const button = event.target.closest("[data-tiktok-input-action]");
        if (!button) return;
        const id = button.dataset.id;
        const item = marketData.tiktok?.entries.find(row => row.id === id);
        if (!item) return;
        if (button.dataset.tiktokInputAction === "edit") {
          openTiktokBudgetInputModal(item);
          return;
        }
        if (confirm("Hapus input budget ini?")) deleteMarketBudget("tiktok", id, button);
      });
      els.adminMarketplaceQuickFilters.addEventListener("click", event => {
        const button = event.target.closest("button[data-range]");
        if (!button) return;
        els.adminMarketplaceQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        updateAdminMarketplaceInputs(...rangePreset(button.dataset.range));
        renderAdminMarketplacePage();
      });
      els.applyAdminMarketplaceFilter.addEventListener("click", () => {
        els.adminMarketplaceQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
        renderAdminMarketplacePage();
      });
      els.adminMarketplacePlatformFilter.addEventListener("change", () => {
        populateAdminMarketplaceStoreFilter();
        renderAdminMarketplacePage();
      });
      els.adminMarketplaceStoreFilter.addEventListener("change", renderAdminMarketplacePage);
      els.openAdminMarketplaceInput.addEventListener("click", openAdminMarketplaceInputModal);
      els.closeAdminMarketplaceInput.addEventListener("click", closeAdminMarketplaceInputModal);
      els.adminMarketplaceInputModal.addEventListener("click", event => {
        if (event.target === els.adminMarketplaceInputModal) closeAdminMarketplaceInputModal();
      });
      els.adminMarketplacePlatformInput.addEventListener("change", populateAdminMarketplaceInputStores);
      els.nextAdminMarketplaceInput.addEventListener("click", goToAdminMarketplaceStepTwo);
      els.backAdminMarketplaceInput.addEventListener("click", backToAdminMarketplaceStepOne);
      els.adminMarketplaceInputForm.addEventListener("submit", handleAdminMarketplaceSubmit);
      [
        els.weeklyHppInput,
        els.weeklyMinPamInput,
        els.weeklyShopeeAdminInput,
        els.weeklyShopeeTaxInput,
        els.weeklyTiktokAdminInput
      ].forEach(input => input.addEventListener("input", renderWeeklyBudgetingPage));
      els.weekPeriodSelect.addEventListener("change", () => {
        // renderWeeklyBudgetingPage() otomatis load data tersimpan utk periode yang baru dipilih
        renderWeeklyBudgetingPage();
      });
      els.addBudgetProposalRow.addEventListener("click", () => {
        if (isCurrentProposalLocked()) { alert("Data periode ini terkunci. Klik Unlock / Edit dulu untuk menambah baris."); return; }
        addManualBudgetProposalRow();
      });
      els.resetBudgetProposalRows.addEventListener("click", () => {
        if (isCurrentProposalLocked()) { alert("Data periode ini terkunci. Klik Unlock / Edit dulu untuk reset."); return; }
        weeklyProposalRows = [];
        weeklyProposalSeed = "";
        const key = currentPeriodKey();
        delete budgetingSavesByPeriod[key];
        persistBudgetingSaves();
        renderWeeklyBudgetingPage();
      });
      els.unlockProposalBtn.addEventListener("click", () => {
        if (!isCurrentProposalLocked()) return;
        if (!confirm("Buka kunci data budgeting & CRM periode ini supaya bisa diedit lagi?")) return;
        unlockCurrentProposal();
        renderWeeklyBudgetingPage();
      });
      els.budgetRecommendationBody.addEventListener("input", event => {
        if (isCurrentProposalLocked()) return;
        const input = event.target.closest("[data-proposal-field]");
        const row = event.target.closest("[data-proposal-id]");
        if (!input || !row) return;
        updateProposalRow(row.dataset.proposalId, input.dataset.proposalField, input.value);
      });
      els.budgetRecommendationBody.addEventListener("change", event => {
        if (isCurrentProposalLocked()) return;
        const input = event.target.closest("[data-proposal-field]");
        const row = event.target.closest("[data-proposal-id]");
        if (!input || !row) return;
        updateProposalRow(row.dataset.proposalId, input.dataset.proposalField, input.value, true);
      });
      els.budgetRecommendationBody.addEventListener("click", event => {
        if (isCurrentProposalLocked()) return;
        const button = event.target.closest("[data-delete-proposal]");
        const row = event.target.closest("[data-proposal-id]");
        if (!button || !row) return;
        weeklyProposalRows = weeklyProposalRows.filter(item => item.id !== row.dataset.proposalId);
        renderWeeklyBudgetingPage();
      });
      els.openCrTarget.addEventListener("click", () => {
        els.crTargetInput.value = getCrTarget() || "";
        els.crTargetModal.classList.remove("hidden");
      });
      els.closeCrTarget.addEventListener("click", () => els.crTargetModal.classList.add("hidden"));
      els.saveCrTarget.addEventListener("click", async () => {
        const value = Number(els.crTargetInput.value || 0);
        if (!els.crTargetInput.reportValidity()) return;
        try {
          await csCrmApi("closing-target", "PUT", {month: els.csStartDate.value.slice(0,7), rate: value});
        } catch (error) { alert(error.message); return; }
        els.crTargetModal.classList.add("hidden");
        renderCsReport();
      });
      window.addEventListener("resize", () => {
        window.clearTimeout(resizeRenderTimer);
        resizeRenderTimer = window.setTimeout(renderCurrentPage, 180);
      });
      document.addEventListener("click", event => {
        const link = event.target.closest("[data-track-key]");
        if (!link) return;
        localStorage.setItem(link.dataset.trackKey, "1");
        window.setTimeout(() => {
          if (activePage === "cs") renderCsReport();
        }, 250);
      });
      document.addEventListener("input", event => {
        const note = event.target.closest("[data-note-key]");
        if (!note) return;
        localStorage.setItem(note.dataset.noteKey, note.value);
      });
    }

    function setupCrmStackTooltip() {
      const canvas = document.getElementById("crmStackChart");
      canvas.addEventListener("mousemove", event => {
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const bar = (canvas._crmBars || []).find(item =>
          x >= item.x && x <= item.x + item.width &&
          y >= item.y && y <= item.y + item.height
        );
        if (bar) showCrmStackTooltip(event, bar);
        else els.crmStackTooltip.style.opacity = "0";
      });
      canvas.addEventListener("mouseleave", () => {
        els.crmStackTooltip.style.opacity = "0";
      });
    }

    function useLatestDataMonthIfCurrentIsEmpty() {
      const [start, end] = getSelectedRange();
      if (rowsInRange(start, end).length || !allRows.length) return false;
      const latest = allRows.reduce((max, row) => row.date > max ? row.date : max, allRows[0].date);
      const latestStart = new Date(latest.getFullYear(), latest.getMonth(), 1);
      const latestEnd = new Date(latest.getFullYear(), latest.getMonth() + 1, 0);
      updateInputs(latestStart, latestEnd);
      els.quickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
      return true;
    }

    function useLatestAdvertiserMonthIfCurrentIsEmpty() {
      const [start, end] = getAdvertiserRange();
      if (advertiserRowsInRange(start, end).length || !advertiserSourceRows().length) return false;
      const latest = advertiserSourceRows().reduce((max, row) => row.date > max ? row.date : max, advertiserSourceRows()[0].date);
      const latestStart = new Date(latest.getFullYear(), latest.getMonth(), 1);
      const latestEnd = new Date(latest.getFullYear(), latest.getMonth() + 1, 0);
      updateAdvertiserInputs(latestStart, latestEnd);
      els.advertiserQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
      return true;
    }

    function useLatestCsMonthIfCurrentIsEmpty() {
      const [start, end] = getCsRange();
      const source = csSourceRows();
      if (csRowsInRange(start, end).length || !source.length) return false;
      const latest = source.reduce((max, row) => row.date > max ? row.date : max, source[0].date);
      updateCsInputs(new Date(latest.getFullYear(), latest.getMonth(), 1), new Date(latest.getFullYear(), latest.getMonth() + 1, 0));
      els.csQuickFilters.querySelectorAll("button").forEach(item => item.classList.remove("active"));
      return true;
    }

    function populateAllFilters() {
      populateAdvertiserFilter();
      populateShopeeFilter();
      populateTiktokFilter();
      populateAdminMarketplaceFilters();
    }


    // ─── PRODUCT PAGE ─────────────────────────────────────────────────────────

    let productWeeklyChartInstance = null;
    let productParetoChartInstance = null;
    const EXCLUDED_PRODUCT_STATUS = new Set(["draft", "waiting for payment", "cancelled", "canceled"]);
    const PRODUCT_CHANNELS = ["ADV", "CRM", "Shopee", "Tiktokshop", "Lainnya"];

    function productChannelLabel(row) {
      if (row.segment) return row.segment;
      // Marketplace → platform langsung
      if (row.source === "Marketplace") {
        const t = String(row.type || "").trim();
        if (/tiktok/i.test(t)) return "Tiktokshop";
        if (/shopee/i.test(t)) return "Shopee";
        return null;
      }
      // Webot → dari cs name
      const cs = String(row.cs || "").trim();
      if (/^cs\b/i.test(cs)) return "ADV";
      if (/^crm\b/i.test(cs)) return "CRM";
      return null;
    }

    function productWajiName(name) {
      if (/waji/i.test(String(name || ""))) return "Waji";
      return name;
    }

    function productNormName(name) {
      return name || "Tanpa rincian produk";
    }

    function isProductStatusValid(row) {
      return !EXCLUDED_PRODUCT_STATUS.has(String(row.status || "").toLowerCase());
    }

    function productRowsForRange(start, end) {
      const s = startOfDay(start);
      const e = startOfDay(end);
      return productReport.rows.filter(row =>
        row.date >= s && row.date <= e &&
        isProductStatusValid(row) &&
        productChannelLabel(row) !== null
      );
    }

    function weekLabel(date) {
      const d = date.getDate();
      if (d <= 7) return "Minggu 1";
      if (d <= 14) return "Minggu 2";
      if (d <= 21) return "Minggu 3";
      return "Minggu 4";
    }

    function productWeekGroups(rows) {
      // returns { "Minggu 1": total, "Minggu 2": total, "Minggu 3": total, "Minggu 4": total }
      const groups = { "Minggu 1": 0, "Minggu 2": 0, "Minggu 3": 0, "Minggu 4": 0 };
      rows.forEach(row => {
        const lbl = weekLabel(row.date);
        groups[lbl] = (groups[lbl] || 0) + row.revenue;
      });
      return groups;
    }

    function populateProductFilter() {
      const current = els.productSelect.value || "all";
      const names = [...new Set(productReport.products.map(productNormName).filter(Boolean))].sort((a, b) => a.localeCompare(b, "id-ID"));
      els.productSelect.innerHTML = `<option value="all">Semua Produk</option>` +
        names.map(n => `<option value="${escapeHtml(n)}"${n === current ? " selected" : ""}>${escapeHtml(n)}</option>`).join("");
    }

    function getProductRange() {
      return [parseDateValue(els.productStartDate.value), parseDateValue(els.productEndDate.value)];
    }

    function prevMonthRange(start) {
      const y = start.getFullYear();
      const m = start.getMonth();
      return [new Date(y, m - 1, 1), new Date(y, m, 0)];
    }

    function filterByProduct(rows, selectedProduct) {
      if (selectedProduct === "all") return rows;
      return rows.filter(row => productNormName(row.product) === selectedProduct);
    }

    // ========== PRODUK UTAMA (monitor CAC + HPP harian, di halaman Product) ==========
    // "Produk Utama" = produk yang sudah diisi budget oleh tim Advertiser (sheet
    // Result/Budget Iklan + input manual), BUKAN daftar MAIN_PRODUCTS yang dipakai
    // di bagian lain aplikasi. Omset dihitung dari data Webot saja (tanpa marketplace).
    const PRODUK_UTAMA_HPP_PERCENT = 47;

    function populateProdukUtamaFilter() {
      if (!els.produkUtamaFilter) return;
      const currentValue = els.produkUtamaFilter.value || "all";
      const names = [...productReport.products]
        .sort((a, b) => a.localeCompare(b, "id-ID"));
      els.produkUtamaFilter.innerHTML = `<option value="all">Pilih Produk Utama</option>` +
        names.map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join("");
      els.produkUtamaFilter.value = names.includes(currentValue) ? currentValue : "all";
    }

    // Ambang batas CAC + HPP (hasil konfirmasi): >=100% / 95-99.9% / 90-94.9% / <90%,
    // masing-masing pita gak tumpang tindih.
    function produkUtamaKeteranganInfo(total) {
      if (total >= 100) return { className: "keterangan-danger", text: "Turunkan budget dan naikan omset CRM" };
      if (total >= 95) return { className: "keterangan-warning", text: "Tahan budget atau naikan omset" };
      if (total >= 90) return { className: "keterangan-caution", text: "Perhatikan budget dan omset CRM" };
      return { className: "keterangan-safe", text: "Aman untuk naikin budget" };
    }

    // budget=0 & omset=0 -> CAC dianggap 0% (gak ada apa-apa). budget>0 & omset=0 ->
    // CAC dianggap tak terhingga (null) supaya kena pita >=100% tanpa perlu bagi 0.
    function produkUtamaCalc(budget, omset) {
      const cac = omset > 0 ? (budget / omset) * 100 : (budget > 0 ? null : 0);
      const total = cac === null ? 100 + PRODUK_UTAMA_HPP_PERCENT : cac + PRODUK_UTAMA_HPP_PERCENT;
      return { cac, total, info: produkUtamaKeteranganInfo(total) };
    }

    function defaultProdukUtamaMonthValue() {
      const now = new Date();
      return `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
    }

    // Baca <input type="month">, balikin [awal bulan, akhir baris yang ditampilkan].
    // Kalau bulan yang dipilih adalah bulan berjalan, akhir baris dipotong sampai
    // hari ini aja (bukan sampai akhir bulan) biar gak nampilin baris kosong buat
    // tanggal yang belum kejadian.
    function produkUtamaRangeFromMonthInput() {
      const raw = (els.produkUtamaMonth && els.produkUtamaMonth.value) || defaultProdukUtamaMonthValue();
      const [yearStr, monthStr] = raw.split("-");
      const year = parseInt(yearStr, 10);
      const month = parseInt(monthStr, 10) - 1;
      const monthStart = startOfDay(new Date(year, month, 1));
      const monthEnd = startOfDay(new Date(year, month + 1, 0));
      const today = startOfDay(new Date());
      const rangeEnd = monthEnd < today ? monthEnd : today;
      return [monthStart, rangeEnd];
    }

    async function renderProdukUtamaTable() {
      if (!els.produkUtamaBody) return;
      populateProdukUtamaFilter();
      if (els.produkUtamaMonth && !els.produkUtamaMonth.value) {
        els.produkUtamaMonth.value = defaultProdukUtamaMonthValue();
      }
      const selectedProduct = els.produkUtamaFilter.value || "all";

      if (selectedProduct === "all") {
        els.produkUtamaBody.innerHTML = `<tr><td colspan="7">Pilih produk utama dulu di filter di atas.</td></tr>`;
        if (els.produkUtamaNote) els.produkUtamaNote.textContent = "bulan berjalan";
        return;
      }

      const [rangeStart, rangeEnd] = produkUtamaRangeFromMonthInput();

      if (rangeEnd < rangeStart) {
        els.produkUtamaBody.innerHTML = `<tr><td colspan="7">Belum ada data untuk bulan ini.</td></tr>`;
        if (els.produkUtamaNote) els.produkUtamaNote.textContent = `${selectedProduct} — belum ada data`;
        return;
      }

      const data = await periodReport("products", rangeStart, rangeEnd, els.produkUtamaNote, "mainProduct");
      if (!data || activePage !== "product") return;

      const budgetByDate = new Map();
      data.budgets.forEach(item => {
        if (item.product !== selectedProduct) return;
        const date = parseDateValue(item.date);
        if (!date || date < rangeStart || date > rangeEnd) return;
        const key = dateKey(date);
        budgetByDate.set(key, (budgetByDate.get(key) || 0) + (item.budget || 0));
      });

      const omsetByDate = new Map();
      data.rows.forEach(row => {
        if (row.source !== "Webot") return;
        if (!row.date || row.date < rangeStart || row.date > rangeEnd) return;
        if (row.product !== selectedProduct) return;
        const key = dateKey(row.date);
        omsetByDate.set(key, (omsetByDate.get(key) || 0) + (row.revenue || 0));
      });

      let totalBudget = 0;
      let totalOmset = 0;
      const rowsHtml = [];
      for (let cursor = rangeStart; cursor <= rangeEnd; cursor = addDays(cursor, 1)) {
        const key = dateKey(cursor);
        const budget = budgetByDate.get(key) || 0;
        const omset = omsetByDate.get(key) || 0;
        totalBudget += budget;
        totalOmset += omset;
        const { cac, info } = produkUtamaCalc(budget, omset);
        rowsHtml.push(`
          <tr>
            ${reportCell(longIndonesianDate(cursor), isHolidayDate(cursor) ? "holiday-cell" : "")}
            <td>${currency(budget)}</td>
            <td>${currency(omset)}</td>
            <td>${cac === null ? "-" : percent(cac)}</td>
            <td>${PRODUK_UTAMA_HPP_PERCENT}%</td>
            <td>${percent(cac === null ? 100 + PRODUK_UTAMA_HPP_PERCENT : cac + PRODUK_UTAMA_HPP_PERCENT)}</td>
            <td><span class="status-chip keterangan-chip ${info.className}">${escapeHtml(info.text)}</span></td>
          </tr>
        `);
      }

      const totalCalc = produkUtamaCalc(totalBudget, totalOmset);
      const totalRowHtml = `
        <tr class="total-row">
          <td>TOTAL</td>
          <td>${currency(totalBudget)}</td>
          <td>${currency(totalOmset)}</td>
          <td>${totalCalc.cac === null ? "-" : percent(totalCalc.cac)}</td>
          <td>${PRODUK_UTAMA_HPP_PERCENT}%</td>
          <td>${percent(totalCalc.total)}</td>
          <td><span class="status-chip keterangan-chip ${totalCalc.info.className}">${escapeHtml(totalCalc.info.text)}</span></td>
        </tr>
      `;

      els.produkUtamaBody.innerHTML = totalRowHtml + (rowsHtml.join("") || `<tr><td colspan="7">Belum ada data untuk bulan ini.</td></tr>`);
      if (els.produkUtamaNote) {
        els.produkUtamaNote.textContent = `${dateKey(rangeStart)} s.d. ${dateKey(rangeEnd)} — ${selectedProduct}`;
      }
    }

    function setupProdukUtamaFilter() {
      if (!els.produkUtamaApplyBtn) return;
      populateProdukUtamaFilter();
      if (els.produkUtamaMonth) els.produkUtamaMonth.value = defaultProdukUtamaMonthValue();
      els.produkUtamaApplyBtn.addEventListener("click", renderProdukUtamaTable);
      els.produkUtamaFilter.addEventListener("change", renderProdukUtamaTable);
      if (els.produkUtamaMonth) els.produkUtamaMonth.addEventListener("change", renderProdukUtamaTable);
    }

    async function renderProductPage() {
      if (activePage !== "product") return;
      if (!els.productStartDate || !els.productEndDate) return;

      const [thisStart, thisEnd] = getProductRange();
      if (!thisStart || !thisEnd || thisStart > thisEnd) {
        els.productStatus.textContent = "Periksa tanggal awal dan akhir.";
        return;
      }

      const [prevStart, prevEnd] = prevMonthRange(thisStart);
      const data = await periodReport("products", prevStart, thisEnd, els.productStatus);
      if (!data || activePage !== "product") return;
      productReport = data;
      const selectedProduct = els.productSelect.value || "all";

      // All rows for both periods (untuk populate filter pakai bulan ini dulu)
      const thisAllRows = productRowsForRange(thisStart, thisEnd);
      populateProductFilter();

      // Apply filter produk
      const thisRows = filterByProduct(thisAllRows, selectedProduct);
      const prevRows = filterByProduct(productRowsForRange(prevStart, prevEnd), selectedProduct);

      // ── KPI ──
      const thisTotal = thisRows.reduce((s, r) => s + r.revenue, 0);
      const prevTotal = prevRows.reduce((s, r) => s + r.revenue, 0);
      const growth = prevTotal > 0 ? ((thisTotal - prevTotal) / prevTotal) * 100 : null;
      const topChannel = (() => {
        const byChannel = {};
        thisRows.forEach(r => {
          const ch = productChannelLabel(r);
          if (ch) byChannel[ch] = (byChannel[ch] || 0) + r.revenue;
        });
        return Object.entries(byChannel).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
      })();
      const uniqueProducts = new Set(thisRows.map(r => productNormName(r.product))).size;

      els.productKpiGrid.innerHTML = `
        <article class="card kpi"><div><span>Total Omset Bulan Ini</span><strong>${currency(thisTotal)}</strong></div><small>${countUniqueOrders(thisRows).toLocaleString("id-ID")} transaksi</small></article>
        <article class="card kpi"><div><span>Total Omset Bulan Lalu</span><strong>${currency(prevTotal)}</strong></div><small>${countUniqueOrders(prevRows).toLocaleString("id-ID")} transaksi</small></article>
        <article class="card kpi"><div><span>Growth</span><strong>${growth === null ? "—" : percent(growth)}</strong></div><small>${growth === null ? "tidak ada data pembanding" : growth >= 0 ? "naik dari bulan lalu" : "turun dari bulan lalu"}</small></article>
        <article class="card kpi"><div><span>Top Channel</span><strong>${escapeHtml(topChannel)}</strong></div><small>${uniqueProducts} produk terjual</small></article>
      `;

      // ── WEEKLY LINE CHART ──
      const WEEKS = ["Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4"];
      const thisWeeks = productWeekGroups(thisRows);
      const prevWeeks = productWeekGroups(prevRows);

      if (productWeeklyChartInstance) { productWeeklyChartInstance.destroy(); productWeeklyChartInstance = null; }
      productWeeklyChartInstance = new Chart(els.productWeeklyChart, {
        type: "line",
        data: {
          labels: WEEKS,
          datasets: [
            {
              label: "Bulan Ini",
              data: WEEKS.map(w => thisWeeks[w] || 0),
              borderColor: "#2563eb",
              backgroundColor: "rgba(37,99,235,0.10)",
              pointBackgroundColor: "#2563eb",
              tension: 0.35,
              fill: true,
              pointRadius: 5
            },
            {
              label: "Bulan Lalu",
              data: WEEKS.map(w => prevWeeks[w] || 0),
              borderColor: "#94a3b8",
              backgroundColor: "rgba(148,163,184,0.07)",
              pointBackgroundColor: "#94a3b8",
              tension: 0.35,
              fill: true,
              borderDash: [5, 4],
              pointRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "top", labels: { font: { size: 12 } } },
            tooltip: {
              callbacks: {
                label: ctx => ` ${ctx.dataset.label}: ${currency(ctx.parsed.y)}`
              }
            }
          },
          scales: {
            y: {
              ticks: {
                callback: v => {
                  if (v >= 1e9) return `${(v / 1e9).toFixed(1)}M`;
                  if (v >= 1e6) return `${(v / 1e6).toFixed(0)}jt`;
                  if (v >= 1e3) return `${(v / 1e3).toFixed(0)}rb`;
                  return v;
                },
                font: { size: 11 }
              },
              grid: { color: "rgba(0,0,0,0.05)" }
            },
            x: { grid: { display: false }, ticks: { font: { size: 11 } } }
          }
        }
      });

      // ── PARETO GROUPED BAR CHART (per minggu, tiap minggu ada 4 channel) ──
      const CHANNEL_COLORS = {
        "ADV": "#2563eb",
        "CRM": "#7c3aed",
        "Shopee": "#f97316",
        "Tiktokshop": "#e11d48", "Lainnya": "#64748b"
      };

      // Hitung omset per channel per minggu
      // weekChannelMap[week][channel] = total omset
      const weekChannelMap = {};
      WEEKS.forEach(w => {
        weekChannelMap[w] = {};
        PRODUCT_CHANNELS.forEach(ch => { weekChannelMap[w][ch] = 0; });
      });
      thisRows.forEach(row => {
        const ch = productChannelLabel(row);
        const w = weekLabel(row.date);
        if (ch && weekChannelMap[w] && weekChannelMap[w][ch] !== undefined) {
          weekChannelMap[w][ch] += row.revenue;
        }
      });

      // Hitung total per minggu (untuk persen)
      const weekTotals = {};
      WEEKS.forEach(w => {
        weekTotals[w] = PRODUCT_CHANNELS.reduce((s, ch) => s + weekChannelMap[w][ch], 0);
      });

      if (productParetoChartInstance) { productParetoChartInstance.destroy(); productParetoChartInstance = null; }
      productParetoChartInstance = new Chart(els.productParetoChart, {
        plugins: [ChartDataLabels],
        type: "bar",
        data: {
          labels: WEEKS,
          datasets: PRODUCT_CHANNELS.map(ch => ({
            label: ch,
            data: WEEKS.map(w => weekChannelMap[w][ch]),
            backgroundColor: CHANNEL_COLORS[ch],
            borderRadius: 4,
            borderSkipped: false
          }))
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "top", labels: { font: { size: 11 }, boxWidth: 12 } },
            tooltip: {
              callbacks: {
                label: ctx => {
                  const w = WEEKS[ctx.dataIndex];
                  const total = weekTotals[w];
                  const pct = total > 0 ? (ctx.parsed.y / total * 100).toFixed(1) : "0.0";
                  return ` ${ctx.dataset.label}: ${currency(ctx.parsed.y)} (${pct}%)`;
                }
              }
            },
            datalabels: {
              anchor: "end",
              align: "end",
              formatter: (value, ctx) => {
                const w = WEEKS[ctx.dataIndex];
                const total = weekTotals[w];
                if (!total || value === 0) return "";
                return (value / total * 100).toFixed(1) + "%";
              },
              color: "#18212f",
              font: { size: 10, weight: "700" }
            }
          },
          scales: {
            y: {
              ticks: {
                callback: v => {
                  if (v >= 1e6) return `${(v / 1e6).toFixed(0)}jt`;
                  if (v >= 1e3) return `${(v / 1e3).toFixed(0)}rb`;
                  return v;
                },
                font: { size: 11 }
              },
              grid: { color: "rgba(0,0,0,0.05)" }
            },
            x: { grid: { display: false }, ticks: { font: { size: 12 } } }
          }
        }
      });

      // ── SUMMARY TABLE ──
      const productMap = new Map();
      thisRows.forEach(row => {
        const name = productNormName(row.product) || "Tanpa produk";
        const item = productMap.get(name) || { name, thisRevenue: 0, count: 0, orders: new Set() };
        item.thisRevenue += row.revenue;
        item.orders.add(row.orderId);
        item.count = item.orders.size;
        productMap.set(name, item);
      });
      prevRows.forEach(row => {
        const name = productNormName(row.product) || "Tanpa produk";
        const item = productMap.get(name) || { name, thisRevenue: 0, count: 0, orders: new Set() };
        item.prevRevenue = (item.prevRevenue || 0) + row.revenue;
        productMap.set(name, item);
      });

      const sortedProducts = [...productMap.values()].sort((a, b) => b.thisRevenue - a.thisRevenue);
      const grandTotal = sortedProducts.reduce((s, p) => s + p.thisRevenue, 0);

      const totalPrev = sortedProducts.reduce((s, p) => s + (p.prevRevenue || 0), 0);
      const totalGrowth = totalPrev > 0 ? ((grandTotal - totalPrev) / totalPrev) * 100 : null;
      const totalCount = countUniqueOrders(thisRows);

      const growthCell = (thisRev, prevRev) => {
        if (!prevRev) return `<span class="product-growth-neu">—</span>`;
        const g = ((thisRev - prevRev) / prevRev) * 100;
        const cls = g >= 0 ? "product-growth-pos" : "product-growth-neg";
        const arrow = g >= 0 ? "▲" : "▼";
        return `<span class="${cls}">${arrow} ${percent(g)}</span>`;
      };

      els.productTableBody.innerHTML =
        `<tr class="total-row">
          <td>Total</td>
          <td style="text-align:right">${totalCount.toLocaleString("id-ID")}</td>
          <td style="text-align:right">${currency(grandTotal)}</td>
          <td style="text-align:right">${currency(totalPrev)}</td>
          <td style="text-align:right">${growthCell(grandTotal, totalPrev)}</td>
          <td style="text-align:right">100%</td>
        </tr>` +
        sortedProducts.map(p => {
          const kontribusi = grandTotal > 0 ? (p.thisRevenue / grandTotal * 100).toFixed(1) + "%" : "—";
          return `<tr>
            <td>${escapeHtml(p.name)}</td>
            <td style="text-align:right">${p.count.toLocaleString("id-ID")}</td>
            <td style="text-align:right">${currency(p.thisRevenue)}</td>
            <td style="text-align:right">${currency(p.prevRevenue || 0)}</td>
            <td style="text-align:right">${growthCell(p.thisRevenue, p.prevRevenue || 0)}</td>
            <td style="text-align:right">${kontribusi}</td>
          </tr>`;
        }).join("");

      els.productTableNote.textContent = `${sortedProducts.length} produk — bulan ini vs bulan lalu`;
      els.productStatus.textContent = `${countUniqueOrders(thisRows).toLocaleString("id-ID")} transaksi bulan ini`;

      renderProdukUtamaTable();
    }

    function setupProductPage() {
      const [thisStart, thisEnd] = rangePreset("thisMonth");
      els.productStartDate.value = toInputDate(thisStart);
      els.productEndDate.value = toInputDate(thisEnd);
      els.productApplyBtn.addEventListener("click", renderProductPage);
      els.productSelect.addEventListener("change", renderProductPage);
    }
    // ─────────────────────────────────────────────────────────────────────────

    // ========== MENU RETURN ==========
    const RETURN_GROUPS = [
      { key: "all", label: "All Platform", cls: "rt-all" },
      { key: "soscom", label: "Soscom Meta", cls: "rt-soscom" },
      { key: "shopee", label: "Shopee", cls: "rt-shopee" },
      { key: "tiktok", label: "TikTokShop", cls: "rt-tiktok" }
    ];
    const RETURN_MAX_ROWS = 10;
    const RETURN_TABLE_LIMIT = 200;

    function getReturnRange() {
      const match = /^(\d{4})-(\d{2})$/.exec((els.returnMonth && els.returnMonth.value) || "");
      if (!match) return rangePreset("thisMonth");
      const year = Number(match[1]);
      const month = Number(match[2]);
      return [new Date(year, month - 1, 1), new Date(year, month, 0)];
    }

    // Webot = Soscom Meta (New Customer per Adv, Repeat = CRM). Marketplace = Shopee / TikTokShop.
    function returnClassify(row) {
      if (row.segment === "Lainnya") return {group:"other", repeat:false, platform:row.platformAdvertiser || "Lainnya", advertiser:row.advertiser};
      if (row.source === "Webot") {
        const isRepeat = normalizeCompare(row.type).includes("repeat");
        return {
          group: "soscom",
          repeat: isRepeat,
          platform: isRepeat ? "Repeat Customer" : "New Customer",
          advertiser: isRepeat ? "CRM" : (row.advertiser || "Tanpa advertiser")
        };
      }
      const platform = normalizeCompare(row.type);
      if (platform.includes("shopee")) return { group: "shopee", repeat: false, platform: "Shopee", advertiser: row.advertiser || "Tanpa advertiser" };
      if (platform.includes("tiktok")) return { group: "tiktok", repeat: false, platform: "Tiktokshop", advertiser: row.advertiser || "Tanpa advertiser" };
      return null;
    }

    function collectReturnItems() {
      const [start, end] = getReturnRange();
      const rangeStart = startOfDay(start);
      const rangeEnd = startOfDay(end);
      const items = [];
      returnRows.forEach(row => {
        if (!row.date || row.date < rangeStart || row.date > rangeEnd) return;
        if (!isReturnStatus(row.status)) return;
        const info = returnClassify(row);
        if (!info) return;
        items.push(Object.assign({ row }, info));
      });
      return items;
    }

    function returnSum(items) {
      return items.reduce((total, item) => total + (item.row.revenue || 0), 0);
    }

    function returnPct(value, total) {
      return total > 0 ? `${(value / total * 100).toFixed(2).replace(".", ",")}%` : "0,00%";
    }

    function returnItemsForGroup(items, key) {
      return key === "all" ? items : items.filter(item => item.group === key);
    }

    function returnAggregate(items, keyFn) {
      const map = new Map();
      items.forEach(item => {
        const key = keyFn(item);
        map.set(key, (map.get(key) || 0) + (item.row.revenue || 0));
      });
      return [...map.entries()].sort((a, b) => b[1] - a[1]);
    }

    function returnDateText(date) {
      return date ? date.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }) : "-";
    }

    function renderReturnCards(items) {
      const total = returnSum(items);
      const groupItems = key => returnItemsForGroup(items, key);
      const cardHtml = (cls, title, value, pctText, note) => `
        <article class="rt-card ${cls}">
          <div class="rt-card-head"><span>${escapeHtml(title)}</span><small>Pareto %</small></div>
          <div class="rt-card-body"><strong>${currency(value)}</strong><span>${pctText}</span></div>
          ${note ? `<div class="rt-card-note">${escapeHtml(note)}</div>` : ""}
        </article>`;
      const orderNote = list => `${countUniqueOrders(list.map(item => item.row)).toLocaleString("id-ID")} order`;

      const soscomItems = groupItems("soscom");
      const soscomTotal = returnSum(soscomItems);
      const shopeeItems = groupItems("shopee");
      const tiktokItems = groupItems("tiktok");

      let html = `<div class="rt-cards">`;
      html += cardHtml("rt-all", "Total All Return", total, "100%", orderNote(items));
      html += cardHtml("rt-soscom", "Total Return Soscom", soscomTotal, returnPct(soscomTotal, total), orderNote(soscomItems));
      html += cardHtml("rt-shopee", "Total Return Shopee", returnSum(shopeeItems), returnPct(returnSum(shopeeItems), total), orderNote(shopeeItems));
      html += cardHtml("rt-tiktok", "Total Return TikTokShop", returnSum(tiktokItems), returnPct(returnSum(tiktokItems), total), orderNote(tiktokItems));
      html += `</div>`;

      const newItems = soscomItems.filter(item => !item.repeat);
      const crmItems = soscomItems.filter(item => item.repeat);
      const perAdv = returnAggregate(newItems, item => item.advertiser);
      html += `<div class="rt-subtitle">Soscom Meta: New Customer per Advertiser dan Repeat Customer (CRM)</div><div class="rt-sub-cards">`;
      perAdv.forEach(([name, value]) => {
        html += cardHtml("rt-soscom", name, value, returnPct(value, soscomTotal), "New Customer");
      });
      html += cardHtml("rt-crm", "CRM", returnSum(crmItems), returnPct(returnSum(crmItems), soscomTotal), "Repeat Customer");
      html += `</div>`;
      els.returnCards.innerHTML = html;
    }

    function renderReturnBreakdown(container, items, keyFn, header, emptyLabel) {
      container.innerHTML = RETURN_GROUPS.map(group => {
        const list = returnItemsForGroup(items, group.key);
        const total = returnSum(list);
        let entries = returnAggregate(list, item => keyFn(item) || emptyLabel);
        if (entries.length > RETURN_MAX_ROWS) {
          const rest = entries.slice(RETURN_MAX_ROWS - 1);
          entries = entries.slice(0, RETURN_MAX_ROWS - 1);
          entries.push([`Lainnya (${rest.length})`, rest.reduce((sum, entry) => sum + entry[1], 0)]);
        }
        const rows = entries.length
          ? entries.map(([label, value]) => `<div class="rt-row"><span title="${escapeHtml(label)}">${escapeHtml(label)}</span><span>${currency(value)}</span><span>${returnPct(value, total)}</span></div>`).join("")
          : `<div class="rt-empty">Belum ada return.</div>`;
        return `<div class="rt-box ${group.cls}">
          <div class="rt-box-title">${escapeHtml(group.label)}</div>
          <div class="rt-row rt-head-row"><span>${escapeHtml(header)}</span><span>Return</span><span>Pareto %</span></div>
          ${rows}
        </div>`;
      }).join("");
    }

    function buildReturnOrders(items) {
      const map = new Map();
      items.forEach((item, index) => {
        const row = item.row;
        const key = `${row.source}|${row.orderId || row.resi || index}`;
        const existing = map.get(key);
        if (!existing) {
          map.set(key, {
            orderId: row.orderId || "-",
            resi: row.resi && row.resi !== "-" ? row.resi : "-",
            orderDate: row.date,
            returnDate: row.returnDate || null,
            platform: item.platform,
            advertiser: item.advertiser,
            group: item.group,
            repeat: item.repeat
          });
          return;
        }
        if (existing.resi === "-" && row.resi && row.resi !== "-") existing.resi = row.resi;
        if (!existing.returnDate && row.returnDate) existing.returnDate = row.returnDate;
      });
      return [...map.values()].sort((a, b) => {
        const aTime = a.returnDate ? a.returnDate.getTime() : 0;
        const bTime = b.returnDate ? b.returnDate.getTime() : 0;
        if (bTime !== aTime) return bTime - aTime;
        return (b.orderDate ? b.orderDate.getTime() : 0) - (a.orderDate ? a.orderDate.getTime() : 0);
      });
    }

    function returnPlatformTag(order) {
      if (order.group === "other") return '<span class="rt-tag">' + escapeHtml(order.platform) + '</span>';
      if (order.group === "shopee") return `<span class="rt-tag rt-tag-shopee">Shopee</span>`;
      if (order.group === "tiktok") return `<span class="rt-tag rt-tag-tiktok">Tiktokshop</span>`;
      return order.repeat
        ? `<span class="rt-tag rt-tag-repeat">Repeat Customer</span>`
        : `<span class="rt-tag rt-tag-new">New Customer</span>`;
    }

    function renderReturnTable(items) {
      const orders = buildReturnOrders(items);
      const keyword = normalizeCompare((els.returnSearch && els.returnSearch.value) || "").trim();
      const filtered = keyword
        ? orders.filter(order => normalizeCompare(`${order.orderId} ${order.resi} ${order.advertiser}`).includes(keyword))
        : orders;
      const shown = filtered.slice(0, RETURN_TABLE_LIMIT);
      els.returnTableNote.textContent = filtered.length > shown.length
        ? `menampilkan ${shown.length.toLocaleString("id-ID")} dari ${filtered.length.toLocaleString("id-ID")} order return`
        : `${filtered.length.toLocaleString("id-ID")} order return`;
      if (!shown.length) {
        els.returnTableBody.innerHTML = `<tr><td colspan="8">${keyword ? "Tidak ada order yang cocok dengan pencarian." : "Belum ada data return di bulan ini."}</td></tr>`;
        return;
      }
      els.returnTableBody.innerHTML = shown.map((order, index) => {
        let diff = "-";
        if (order.orderDate && order.returnDate) {
          const days = Math.round((order.returnDate - order.orderDate) / 86400000);
          diff = `${days} hari`;
        }
        return `<tr>
          <td>${index + 1}</td>
          <td>${escapeHtml(order.orderId)}</td>
          <td>${escapeHtml(order.resi)}</td>
          <td>${returnDateText(order.orderDate)}</td>
          <td>${returnDateText(order.returnDate)}</td>
          <td>${diff}</td>
          <td>${returnPlatformTag(order)}</td>
          <td>${escapeHtml(order.advertiser)}</td>
        </tr>`;
      }).join("");
    }

    async function renderReturnPage() {
      if (!els.returnPage) return;
      const [start, end] = getReturnRange();
      const data = await periodReport("returns", start, end, els.returnStatus);
      if (!data) return;
      returnRows = data.rows;
      const items = collectReturnItems();
      renderReturnCards(items);
      renderReturnBreakdown(els.returnProductGrid, items, item => canonicalProductName(item.row.product), "Nama Produk", "Tanpa produk");
      renderReturnBreakdown(els.returnExpeditionGrid, items, item => item.row.expedition, "Nama Ekspedisi", "Tanpa ekspedisi");
      renderReturnBreakdown(els.returnProvinceGrid, items, item => item.row.province, "Provinsi", "Tanpa provinsi");
      renderReturnTable(items);
      const orderCount = countUniqueOrders(items.map(item => item.row));
      els.returnStatus.textContent = `${orderCount.toLocaleString("id-ID")} order return (${els.returnMonth.selectedOptions[0] ? els.returnMonth.selectedOptions[0].textContent : "bulan ini"})`;
    }

    function setupReturnPage() {
      if (!els.returnMonth) return;
      const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      const now = new Date();
      const options = [];
      for (let i = 0; i < 36; i++) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        options.push(`<option value="${value}">${monthNames[date.getMonth()]} ${date.getFullYear()}</option>`);
      }
      els.returnMonth.innerHTML = options.join("");
      els.returnMonth.value = options.length ? `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}` : "";
      els.returnApplyBtn.addEventListener("click", renderReturnPage);
      els.returnMonth.addEventListener("change", renderReturnPage);
      els.returnSearch.addEventListener("input", () => renderReturnTable(collectReturnItems()));
    }
    // ─────────────────────────────────────────────────────────────────────────

    function renderCurrentPage() {
      if (activePage === "advertiser") return renderAdvertiserReport();
      if (activePage === "cs") return renderCsReport();
      if (activePage === "shopee") return renderShopeeReport();
      if (activePage === "tiktok") return renderTiktokReport();
      if (activePage === "weekly-budgeting") return renderWeeklyBudgetingPage();
      if (activePage === "admin-marketplace") return renderAdminMarketplacePage();
      if (activePage === "product") return renderProductPage();
      if (activePage === "return") return renderReturnPage();
      return render();
    }

    function renderAllReports() {
      render();
      renderAdvertiserReport();
      renderCsReport();
      renderShopeeReport();
      renderTiktokReport();
      renderWeeklyBudgetingPage();
      renderAdminMarketplacePage();
    }

    function applyLatestFallbacks() {
      if (activePage === "dashboard" && useLatestDataMonthIfCurrentIsEmpty()) {
        els.sourceStatus.textContent += ", menampilkan bulan data terakhir";
      }
      if (activePage === "advertiser" && useLatestAdvertiserMonthIfCurrentIsEmpty()) {
        els.advertiserStatus.textContent = "Menampilkan bulan data Soscom terakhir";
      }
    }

    function applySupportingRows(results) {
      const [advertiserResultSheet, advertiserBudgetSheet, shopeeResultMpSheet, tiktokResultSheet, csResultSheet, csReportSheet, adminShopeeSheet, adminTiktokSheet] = results;
      externalBudgetInputs = normalizeBudgetingRows(settledRows(advertiserResultSheet), "Result")
        .concat(normalizeBudgetingRows(settledRows(advertiserBudgetSheet), "Budget Iklan"));
      externalShopeeBudgetInputs = normalizeShopeeBudgetRows(settledRows(shopeeResultMpSheet), "Result MP");
      externalTiktokBudgetInputs = normalizeTiktokBudgetRows(settledRows(tiktokResultSheet), "Tiktokshop");
      externalCsReportInputs = normalizeCsReportRows(settledRows(csResultSheet), "Result CS")
        .concat(normalizeCsReportRows(settledRows(csReportSheet), "Laporan CS"));
      adminShopeeSummaryRows = normalizeAdminShopeeRows(settledRows(adminShopeeSheet));
      adminTiktokSummaryRows = normalizeAdminTiktokRows(settledRows(adminTiktokSheet));
      return [
        [advertiserResultSheet, "Result budgeting belum terbaca"],
        [advertiserBudgetSheet, "Budget Iklan belum terbaca"],
        [shopeeResultMpSheet, "Result MP Shopee belum terbaca"],
        [tiktokResultSheet, "Budget Tiktokshop belum terbaca"],
        [csResultSheet, "Result CS belum terbaca"],
        [csReportSheet, "Laporan CS belum terbaca"],
        [adminShopeeSheet, "Admin Shopee belum terbaca"],
        [adminTiktokSheet, "Admin Tiktokshop belum terbaca"]
      ].filter(([result]) => result.status === "rejected").map(([, note]) => note);
    }

    function applyCoreRows(webotRows, marketplaceRows) {
      allRows = normalizeWebot(webotRows).concat(normalizeMarketplace(marketplaceRows));
      populateAllFilters();
    }

    function nextFrame() {
      return new Promise(resolve => window.setTimeout(resolve, 0));
    }

    async function normalizeRowsInChunks(rows, normalizer, chunkSize = 700) {
      const normalized = [];
      for (let index = 0; index < rows.length; index += chunkSize) {
        normalized.push(...normalizer(rows.slice(index, index + chunkSize)));
        await nextFrame();
      }
      return normalized;
    }

    async function applyCoreRowsAsync(webotRows, marketplaceRows, rangeStart = null, rangeEnd = null) {
      const normalizedWebot = await normalizeRowsInChunks(webotRows, normalizeWebot);
      const normalizedMarketplace = await normalizeRowsInChunks(marketplaceRows, normalizeMarketplace);
      allRows = normalizedWebot.concat(normalizedMarketplace);
      if (rangeStart) loadedRangeStart = rangeStart;
      if (rangeEnd) loadedRangeEnd = rangeEnd;
      populateAllFilters();
    }

    function isRangeCovered(start, end) {
      if (!loadedRangeStart || !loadedRangeEnd) return false;
      return start >= loadedRangeStart && end <= loadedRangeEnd;
    }

    function isPrevRangeLoaded(start) {
      if (!loadedRangeStart) return false;
      const prevEnd = addDays(startOfDay(start), -1);
      return prevEnd >= loadedRangeStart;
    }

    async function ensureCoreDataForRange(start, end) {
      if (!start || !end || coreDataLoading) return;
      // Hitung periode sebelumnya juga
      const [prevStart] = [previousRange(start, end)[0]];
      const fetchStart = prevStart < (loadedRangeStart || start) ? prevStart : start;
      const fetchEnd = end > (loadedRangeEnd || end) ? end : end;
      if (isRangeCovered(fetchStart, fetchEnd)) return;
      coreDataLoading = true;
      try {
        els.sourceStatus.textContent = "Memuat data untuk rentang yang dipilih...";
        const [webotResult, marketplaceResult] = await Promise.allSettled([
          loadGoogleSheetCached(SHEETS.webot.id, SHEETS.webot.sheet, webotQuery(fetchStart, fetchEnd)),
          loadGoogleSheetCached(SHEETS.marketplace.id, SHEETS.marketplace.sheet, marketplaceQuery(fetchStart, fetchEnd)),
        ]);
        const webotRows = settledRows(webotResult);
        const marketplaceRows = settledRows(marketplaceResult);
        await applyCoreRowsAsync(webotRows, marketplaceRows, fetchStart, fetchEnd);
        els.sourceStatus.textContent = `${allRows.length.toLocaleString("id-ID")} baris terbaca`;
        applyLatestFallbacks();
        renderCurrentPage();
      } catch (error) {
        console.warn(error);
        els.sourceStatus.textContent = `Gagal memuat data rentang ini: ${error.message}`;
      } finally {
        coreDataLoading = false;
      }
    }

    // Force-refresh (dipakai tombol "Refresh Data" per menu): sengaja TIDAK lewat
    // isRangeCovered()/loadGoogleSheetCached() supaya benar-benar narik ulang dari
    // Google Sheets, bukan dari cache 10 menit atau cache "rentang udah kebaca".
    // Meniru pola ensureClvDataLoaded(true) yang sudah ada. Cakupan rentang yang
    // ditarik ulang mengikuti logika ensureCoreDataForRange (union periode ini +
    // periode sebelumnya) supaya cakupan data yang sudah termuat tidak menyusut.
    async function forceRefreshCoreDataForRange(start, end) {
      if (USE_MOCK_DASHBOARD) {
        mockDashboardPromise = null;
      }
      if (!start || !end) return;
      const [prevStart] = [previousRange(start, end)[0]];
      const fetchStart = prevStart < (loadedRangeStart || start) ? prevStart : start;
      const fetchEnd = end > (loadedRangeEnd || end) ? end : end;
      const webotQ = webotQuery(fetchStart, fetchEnd);
      const marketplaceQ = marketplaceQuery(fetchStart, fetchEnd);
      const [webotResult, marketplaceResult] = await Promise.allSettled([
        loadGoogleSheet(SHEETS.webot.id, SHEETS.webot.sheet, webotQ),
        loadGoogleSheet(SHEETS.marketplace.id, SHEETS.marketplace.sheet, marketplaceQ),
      ]);
      const webotRows = settledRows(webotResult);
      const marketplaceRows = settledRows(marketplaceResult);
      // Perbarui juga cache sesi supaya pemuatan lain yang masih pakai
      // loadGoogleSheetCached (mis. navigasi ke menu lain) ikut lihat data segar ini.
      if (webotResult.status === "fulfilled") saveToCache(SHEETS.webot.id, SHEETS.webot.sheet, webotQ, webotRows);
      if (marketplaceResult.status === "fulfilled") saveToCache(SHEETS.marketplace.id, SHEETS.marketplace.sheet, marketplaceQ, marketplaceRows);
      await applyCoreRowsAsync(webotRows, marketplaceRows, fetchStart, fetchEnd);
      applyLatestFallbacks();
      const failedNotes = [];
      if (webotResult.status === "rejected") failedNotes.push("Webot gagal ditarik ulang");
      if (marketplaceResult.status === "rejected") failedNotes.push("Marketplace gagal ditarik ulang");
      return failedNotes;
    }

    // Sama seperti supportingSheetPromises(), tapi lewat loadGoogleSheet langsung
    // (tanpa cache) — dipakai tombol Refresh Data supaya data input pendukung
    // (Result Soscom/Budget Iklan/Result MP Shopee/Tiktokshop/Result CS/Laporan
    // CS/Admin Shopee & Tiktokshop) ikut ditarik ulang, bukan cuma data inti.
    async function forceRefreshSupportingData() {
      const specs = [
        SHEETS.advertiserResult, SHEETS.advertiserBudget, SHEETS.shopeeResultMp, SHEETS.tiktokResult,
        SHEETS.csResult, SHEETS.csReport, SHEETS.adminShopeeSummary, SHEETS.adminTiktokSummary
      ];
      const results = await Promise.allSettled(specs.map(spec => loadGoogleSheet(spec.id, spec.sheet, "select *")));
      results.forEach((result, index) => {
        if (result.status === "fulfilled") saveToCache(specs[index].id, specs[index].sheet, "select *", result.value);
      });
      return applySupportingRows(results);
    }

    function supportingSheetPromises() {
      return [
        loadGoogleSheetCached(SHEETS.advertiserResult.id, SHEETS.advertiserResult.sheet, "select *"),
        loadGoogleSheetCached(SHEETS.advertiserBudget.id, SHEETS.advertiserBudget.sheet, "select *"),
        loadGoogleSheetCached(SHEETS.shopeeResultMp.id, SHEETS.shopeeResultMp.sheet, "select *"),
        loadGoogleSheetCached(SHEETS.tiktokResult.id, SHEETS.tiktokResult.sheet, "select *"),
        loadGoogleSheetCached(SHEETS.csResult.id, SHEETS.csResult.sheet, "select *"),
        loadGoogleSheetCached(SHEETS.csReport.id, SHEETS.csReport.sheet, "select *"),
        loadGoogleSheetCached(SHEETS.adminShopeeSummary.id, SHEETS.adminShopeeSummary.sheet, "select *"),
        loadGoogleSheetCached(SHEETS.adminTiktokSummary.id, SHEETS.adminTiktokSummary.sheet, "select *")
      ];
    }

    async function loadFullDataInBackground() {
      try {
        els.sourceStatus.textContent += " | Sinkronisasi data lengkap berjalan...";
        const [bgStart, bgEnd] = rangePreset("thisYear");
        const [webotResult, marketplaceResult, ...supportResults] = await Promise.allSettled([
          loadGoogleSheet(SHEETS.webot.id, SHEETS.webot.sheet, webotQuery(bgStart, bgEnd)),
          loadGoogleSheet(SHEETS.marketplace.id, SHEETS.marketplace.sheet, marketplaceQuery(bgStart, bgEnd)),
          ...supportingSheetPromises()
        ]);
        const sourceNotes = [];
        if (webotResult.status === "rejected") sourceNotes.push("Webot lengkap belum terbaca");
        if (marketplaceResult.status === "rejected") sourceNotes.push("Marketplace lengkap belum terbaca");
        sourceNotes.push(...applySupportingRows(supportResults));
        const webotRows = settledRows(webotResult);
        const marketplaceRows = settledRows(marketplaceResult);
        if (webotRows.length || marketplaceRows.length) {
          await applyCoreRowsAsync(webotRows, marketplaceRows, bgStart, bgEnd);
        }
        els.sourceStatus.textContent = `${allRows.length.toLocaleString("id-ID")} baris data lengkap tersinkron${sourceNotes.length ? ` (${sourceNotes.join(", ")})` : ""}`;
        applyLatestFallbacks();
        renderAllReports();
      } catch (error) {
        console.warn(error);
        els.sourceStatus.textContent += ` | Sinkronisasi data lengkap belum berhasil: ${error.message}`;
      }
    }

    async function loadSupportDataInBackground() {
      if (supportDataLoaded || supportDataLoading) return;
      supportDataLoading = true;
      try {
        const results = await Promise.allSettled(supportingSheetPromises());
        const notes = applySupportingRows(results);
        supportDataLoaded = notes.length === 0;
        els.sourceStatus.textContent += ` | Data input tersinkron${notes.length ? ` (${notes.join(", ")})` : ""}`;
        renderCurrentPage();
      } catch (error) {
        console.warn(error);
        els.sourceStatus.textContent += ` | Data input belum berhasil tersinkron: ${error.message}`;
      } finally {
        supportDataLoading = false;
      }
    }

    function scheduleSupportDataLoad() {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(loadSupportDataInBackground, { timeout: 4000 });
      } else {
        window.setTimeout(loadSupportDataInBackground, 1800);
      }
    }

    function scheduleCoreFullDataLoad() {
      const run = async () => {
        await loadFullDataInBackground();
      };
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(run, { timeout: 2500 });
      } else {
        window.setTimeout(run, 1200);
      }
    }

    // ─── SESSION CACHE ────────────────────────────────────────────────────────
    const CACHE_TTL_MS = 10 * 60 * 1000; // 10 menit

    function cacheKey(id, sheet, query = "") {
      const q = query.replace(/\s+/g, "_").slice(0, 100);
      return `ngk_cache__${id}__${sheet}__${q}`;
    }

    function cacheTimestampKey(id, sheet, query = "") {
      const q = query.replace(/\s+/g, "_").slice(0, 100);
      return `ngk_cache_ts__${id}__${sheet}__${q}`;
    }

    function saveToCache(id, sheet, query, data) {
      try {
        const key = cacheKey(id, sheet, query);
        const tsKey = cacheTimestampKey(id, sheet, query);
        sessionStorage.setItem(key, JSON.stringify(data));
        sessionStorage.setItem(tsKey, String(Date.now()));
      } catch (_) { /* kuota penuh, skip */ }
    }

    function loadFromCache(id, sheet, query = "") {
      try {
        const tsKey = cacheTimestampKey(id, sheet, query);
        const ts = Number(sessionStorage.getItem(tsKey) || 0);
        if (!ts || Date.now() - ts > CACHE_TTL_MS) return null;
        const raw = sessionStorage.getItem(cacheKey(id, sheet, query));
        return raw ? JSON.parse(raw) : null;
      } catch (_) { return null; }
    }

    async function loadGoogleSheetCached(id, sheet, query) {
      if (USE_MOCK_DASHBOARD) return loadGoogleSheet(id, sheet, query);
      const cached = loadFromCache(id, sheet, query);
      if (cached) return cached;
      const fresh = await loadGoogleSheet(id, sheet, query);
      saveToCache(id, sheet, query, fresh);
      return fresh;
    }
    // ─────────────────────────────────────────────────────────────────────────

    // Setup for target management
    
    // ==========================================
    // NEW FEATURES IMPLEMENTATION FOR DASHBOARD
    // ==========================================

    const PROPOSAL_STORAGE_KEY = 'ngkr_budgeting_proposal_by_period'; // { [periodKey]: { rows, locked, savedAt } }
    let myTrendChart = null;
    let budgetingSavesByPeriod = {};

    function loadBudgetingSavesFromStorage() {
        try {
            budgetingSavesByPeriod = JSON.parse(localStorage.getItem(PROPOSAL_STORAGE_KEY) || '{}');
            if (!budgetingSavesByPeriod || typeof budgetingSavesByPeriod !== 'object') budgetingSavesByPeriod = {};
        } catch (e) {
            console.warn('Gagal load data budgeting tersimpan:', e);
            budgetingSavesByPeriod = {};
        }
    }

    function persistBudgetingSaves() {
        try {
            localStorage.setItem(PROPOSAL_STORAGE_KEY, JSON.stringify(budgetingSavesByPeriod));
            if (typeof syncSaveProposalsToCloud === 'function') {
                syncSaveProposalsToCloud(budgetingSavesByPeriod);
            }
        } catch (e) {
            console.warn('Gagal menyimpan data budgeting:', e);
        }
    }

    function currentPeriodKey() {
        const [start, end] = getSelectedWeekRange();
        return `${dateKey(start)}|${dateKey(end)}`;
    }

    function isCurrentProposalLocked() {
        return weeklyProposalLockedPeriod === currentPeriodKey();
    }

    // Panggil tiap kali periode/minggu berganti: load draft/data tersimpan utk periode itu
    function loadProposalForCurrentPeriod() {
        const key = currentPeriodKey();
        const saved = budgetingSavesByPeriod[key];
        if (saved && Array.isArray(saved.rows) && saved.rows.length) {
            weeklyProposalRows = saved.rows;
            weeklyProposalSeed = `loaded:${key}`;
            weeklyProposalLockedPeriod = saved.locked ? key : null;
        } else {
            weeklyProposalRows = [];
            weeklyProposalSeed = "";
            weeklyProposalLockedPeriod = null;
        }
        updateProposalLockUI();
    }

    // Simpan draft (tidak mengunci) - dipakai misalnya setelah bulk import
    function persistDraftProposal() {
        const key = currentPeriodKey();
        const existing = budgetingSavesByPeriod[key];
        budgetingSavesByPeriod[key] = {
            rows: weeklyProposalRows,
            locked: existing ? !!existing.locked : false,
            savedAt: new Date().toISOString()
        };
        persistBudgetingSaves();
        updateLastSaveTime();
    }

    // Simpan & kunci data budgeting+CRM utk periode aktif (dipicu tombol "Save & Kunci Rekomendasi")
    function saveAndLockCurrentProposal() {
        const key = currentPeriodKey();
        budgetingSavesByPeriod[key] = {
            rows: weeklyProposalRows,
            locked: true,
            savedAt: new Date().toISOString()
        };
        persistBudgetingSaves();
        weeklyProposalLockedPeriod = key;
        updateLastSaveTime();
        updateProposalLockUI();
    }

    // Buka kunci data periode aktif supaya bisa diedit lagi
    function unlockCurrentProposal() {
        const key = currentPeriodKey();
        if (budgetingSavesByPeriod[key]) {
            budgetingSavesByPeriod[key].locked = false;
            persistBudgetingSaves();
        }
        weeklyProposalLockedPeriod = null;
        updateProposalLockUI();
    }

    // Update tampilan badge/tombol kunci sesuai status periode aktif
    function updateProposalLockUI() {
        const locked = isCurrentProposalLocked();
        if (els.proposalLockBadge) {
            els.proposalLockBadge.style.display = "inline-block";
            if (locked) {
                els.proposalLockBadge.textContent = "🔒 Data periode ini terkunci (tersimpan)";
                els.proposalLockBadge.style.background = "#fee2e2";
                els.proposalLockBadge.style.color = "#991b1b";
            } else {
                els.proposalLockBadge.textContent = "✏️ Mode edit — belum dikunci";
                els.proposalLockBadge.style.background = "#dcfce7";
                els.proposalLockBadge.style.color = "#166534";
            }
        }
        if (els.unlockProposalBtn) els.unlockProposalBtn.style.display = locked ? "inline-block" : "none";
        if (els.saveRecommendationBtn) els.saveRecommendationBtn.style.display = locked ? "none" : "inline-block";
        if (els.addBudgetProposalRow) els.addBudgetProposalRow.disabled = locked;
        if (els.resetBudgetProposalRows) els.resetBudgetProposalRows.disabled = locked;
    }

    function updateLastSaveTime() {
        const timeEl = document.getElementById('lastSaveTime');
        if (timeEl) {
            const now = new Date();
            const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            timeEl.textContent = 'Terakhir disimpan: ' + timeStr;
        }
    }

    // Bulk Import Setup & Logic
    function setupBulkImport() {
        const btnToggle = document.getElementById('bulkImportToggle');
        const area = document.getElementById('bulkImportArea');
        const btnParse = document.getElementById('parseBulkCSV');
        const btnCancel = document.getElementById('cancelBulkImport');
        const btnFile = document.getElementById('bulkImportFile');

        if (!btnToggle) return;

        btnToggle.addEventListener('click', () => {
            area.style.display = area.style.display === 'none' ? 'block' : 'none';
            if (area.style.display === 'block') {
                document.getElementById('bulkImportTextarea').focus();
            }
        });

        btnCancel.addEventListener('click', () => {
            area.style.display = 'none';
            document.getElementById('bulkImportTextarea').value = '';
            document.getElementById('bulkImportPreview').innerHTML = '';
        });

        btnParse.addEventListener('click', () => {
            if (isCurrentProposalLocked()) {
                alert('Data periode ini terkunci. Klik Unlock / Edit dulu sebelum import.');
                return;
            }
            const text = document.getElementById('bulkImportTextarea').value.trim();
            if (!text) {
                alert('Masukkan data CSV terlebih dahulu');
                return;
            }
            parseBulkTextData(text);
        });

        // Add file upload support
        const fileInputContainer = document.createElement('div');
        fileInputContainer.style.marginTop = '12px';
        fileInputContainer.innerHTML = `
            <label class="panel-action" style="cursor: pointer; display: inline-block;">
                Upload CSV / Excel
                <input type="file" id="fileUploadInput" accept=".csv,.txt,.xlsx,.xls" style="display: none;">
            </label>
        `;
        area.insertBefore(fileInputContainer, area.firstChild);

        document.getElementById('fileUploadInput').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(evt) {
                const data = evt.target.result;
                if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
                    // Excel Parsing using SheetJS
                    try {
                        const workbook = XLSX.read(data, { type: 'binary' });
                        const firstSheetName = workbook.SheetNames[0];
                        const worksheet = workbook.Sheets[firstSheetName];
                        const csv = XLSX.utils.sheet_to_csv(worksheet);
                        document.getElementById('bulkImportTextarea').value = csv;
                        parseBulkTextData(csv);
                    } catch (err) {
                        alert('Gagal membaca file Excel: ' + err.message);
                    }
                } else {
                    // Plain CSV text
                    document.getElementById('bulkImportTextarea').value = data;
                    parseBulkTextData(data);
                }
            };

            if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
                reader.readAsBinaryString(file);
            } else {
                reader.readAsText(file, 'UTF-8');
            }
        });
    }

    function parseBulkTextData(text) {
        const lines = text.split('\n').filter(line => line.trim());
        const rows = [];
        let successCount = 0;
        let errorCount = 0;

        lines.forEach((line, index) => {
            // Support comma or tab separators
            const delimiter = line.includes('\t') ? '\t' : ',';
            const columns = line.split(delimiter).map(col => col.trim().replace(/^"|"$/g, ''));
            
            if (columns.length >= 4) {
                const advertiser = columns[0];
                const platform = columns[1];
                const product = columns[2];
                const budgetStr = columns[3];
                const cacStr = columns[4] || '0';

                const budget = parseFloat(budgetStr.replace(/[^0-9.-]+/g, '')) || 0;
                const cac = parseFloat(cacStr.replace(/[^0-9.-]+/g, '')) || 0;

                if (advertiser && platform && product) {
                    rows.push({
                        id: 'bulk-' + Date.now() + '-' + index + '-' + Math.random().toString(36).substr(2, 5),
                        advertiser: advertiser,
                        platform: platform,
                        product: product,
                        mode: 'manual',
                        manualBudget: String(budget),
                        manualTargetCac: cac,
                        recommendationBudget: budget,
                        recommendationTargetCac: cac,
                        adminRate: platform.toLowerCase().includes('shopee') ? 18 : 
                                  platform.toLowerCase().includes('tiktok') ? 16 : 0
                    });
                    successCount++;
                } else {
                    errorCount++;
                }
            } else {
                errorCount++;
            }
        });

        if (rows.length > 0) {
            weeklyProposalRows = weeklyProposalRows.concat(rows);
            document.getElementById('bulkImportPreview').innerHTML = `
                <div style="color: #15803d; font-weight: bold; margin-top: 8px;">
                    ✅ Berhasil mengimpor ${successCount} baris!
                </div>
            `;
            if (typeof renderWeeklyBudgetingPage === 'function') {
                renderWeeklyBudgetingPage();
            }
            persistDraftProposal();
        } else {
            document.getElementById('bulkImportPreview').innerHTML = `
                <div style="color: #b91c1c; font-weight: bold; margin-top: 8px;">
                    ❌ Gagal mengimpor data. Periksa format kolom.
                </div>
            `;
        }
    }

    // Export to Excel / CSV
    function setupExportFunctions() {
        const btnExport = document.getElementById('exportBudgetProposal');
        if (btnExport) {
            btnExport.addEventListener('click', () => {
                if (weeklyProposalRows.length === 0) {
                    alert('Tidak ada data budgeting untuk diexport');
                    return;
                }

                // Generate sheet using SheetJS
                try {
                    const data = weeklyProposalRows.map(row => {
                        const budget = row.mode === 'manual' ? parseFloat(row.manualBudget) : (row.recommendationBudget || 0);
                        const cac = row.mode === 'manual' ? parseFloat(row.manualTargetCac) : (row.recommendationTargetCac || 0);
                        const revenue = cac > 0 ? (budget / (cac / 100)) : 0;
                        return {
                            'Nama ADV': row.advertiser,
                            'Platform/Kanal': row.platform,
                            'Produk': row.product,
                            'Mode': row.mode || 'recommendation',
                            'Budget': budget,
                            'Target Revenue': revenue,
                            'Target CAC (%)': cac,
                            'Admin Rate (%)': row.adminRate || 0
                        };
                    });

                    const worksheet = XLSX.utils.json_to_sheet(data);
                    const workbook = XLSX.utils.book_new();
                    XLSX.utils.book_append_sheet(workbook, worksheet, 'Budget Proposal');
                    XLSX.writeFile(workbook, 'Weekly_Budget_Proposal_' + new Date().toISOString().split('T')[0] + '.xlsx');
                } catch (err) {
                    // Fallback to CSV if SheetJS fails
                    console.error('SheetJS export failed, falling back to CSV', err);
                    let csv = 'Nama ADV,Platform/Kanal,Produk,Mode,Budget,Target Revenue,Target CAC (%),Admin Rate (%)\n';
                    weeklyProposalRows.forEach(row => {
                        const budget = row.mode === 'manual' ? parseFloat(row.manualBudget) : (row.recommendationBudget || 0);
                        const cac = row.mode === 'manual' ? parseFloat(row.manualTargetCac) : (row.recommendationTargetCac || 0);
                        const revenue = cac > 0 ? (budget / (cac / 100)) : 0;
                        csv += `"${row.advertiser}","${row.platform}","${row.product}","${row.mode}",${budget},${revenue},${cac},${row.adminRate || 0}\n`;
                    });

                    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                    const link = document.createElement('a');
                    link.href = URL.createObjectURL(blob);
                    link.setAttribute('download', 'Weekly_Budget_Proposal_' + new Date().toISOString().split('T')[0] + '.csv');
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                }
            });
        }

        const btnExportChart = document.getElementById('exportChartData');
        if (btnExportChart) {
            btnExportChart.addEventListener('click', () => {
                alert('Mengekspor data chart tren...');
                // Logic to export chart data
            });
        }
    }

    // Save Recommendation Action
    function setupSaveRecommendation() {
        const btnSave = document.getElementById('saveRecommendationBtn');
        if (btnSave) {
            btnSave.addEventListener('click', () => {
                if (weeklyProposalRows.length === 0) {
                    alert('Tidak ada data budgeting untuk disimpan');
                    return;
                }

                if (confirm('Simpan & kunci semua rekomendasi budgeting (termasuk baris CRM) untuk periode ini? Setelah dikunci, ganti filter/periode tidak akan mengubah data ini lagi sampai lu klik Unlock / Edit.')) {
                    saveAndLockCurrentProposal();
                    if (typeof renderWeeklyBudgetingPage === 'function') renderWeeklyBudgetingPage();
                    alert('Rekomendasi budgeting & CRM berhasil disimpan dan dikunci!');
                }
            });
        }
    }

    // Pareto 60% Warnings Check
    function checkParetoWarnings() {
        const warningDiv = document.getElementById('revenueDistributionWarning');
        const warningMsg = document.getElementById('warningMessage');
        if (!warningDiv || !warningMsg) return;

        let totalRevenue = 0;
        let shopeeRevenue = 0;
        let tiktokRevenue = 0;

        weeklyProposalRows.forEach(row => {
            const budget = row.mode === 'manual' ? parseFloat(row.manualBudget) : (row.recommendationBudget || 0);
            const cac = row.mode === 'manual' ? parseFloat(row.manualTargetCac) : (row.recommendationTargetCac || 0);
            const revenue = cac > 0 ? (budget / (cac / 100)) : 0;

            totalRevenue += revenue;
            const platformLower = (row.platform || '').toLowerCase();
            if (platformLower.includes('shopee')) {
                shopeeRevenue += revenue;
            } else if (platformLower.includes('tiktok')) {
                tiktokRevenue += revenue;
            }
        });

        if (totalRevenue > 0) {
            const shopeePercent = (shopeeRevenue / totalRevenue) * 100;
            const tiktokPercent = (tiktokRevenue / totalRevenue) * 100;

            let warnings = [];
            if (shopeePercent > 60) {
                warnings.push(`Shopee (${shopeePercent.toFixed(1)}%)`);
            }
            if (tiktokPercent > 60) {
                warnings.push(`TikTokShop (${tiktokPercent.toFixed(1)}%)`);
            }

            if (warnings.length > 0) {
                warningDiv.style.display = 'block';
                warningMsg.innerHTML = `Revenue share <strong>${warnings.join(' & ')}</strong> melebihi batas pareto 60% dari total target revenue!`;
                
                // Add red highlights to proposal inputs
                document.querySelectorAll('#budgetRecommendationBody tr').forEach(tr => {
                    const platformCell = tr.querySelector('td:nth-child(2) input');
                    if (platformCell) {
                        const val = platformCell.value.toLowerCase();
                        if ((val.includes('shopee') && shopeePercent > 60) || (val.includes('tiktok') && tiktokPercent > 60)) {
                            tr.style.backgroundColor = '#fef2f2';
                            tr.style.border = '1px solid #fca5a5';
                        } else {
                            tr.style.backgroundColor = '';
                            tr.style.border = '';
                        }
                    }
                });
            } else {
                warningDiv.style.display = 'none';
                document.querySelectorAll('#budgetRecommendationBody tr').forEach(tr => {
                    tr.style.backgroundColor = '';
                    tr.style.border = '';
                });
            }
        } else {
            warningDiv.style.display = 'none';
        }
    }

    // Week-over-Week Comparison Render
    function renderWoWComparison() {
        const grid = document.getElementById('wowComparisonGrid');
        if (!grid) return;

        const [start, end] = getSelectedWeekRange();
        const [prevStart, prevEnd] = [new Date(start.getTime() - 7 * 24 * 60 * 60 * 1000), new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000)];

        // Independent calculation - directly from actual data, not affected by target/budgeting
        const currentWeekRows = weeklyRowsInRange(start, end).detailRows.concat(weeklyMarketplaceRowsInRange(start, end));
        const prevWeekRows = weeklyRowsInRange(prevStart, prevEnd).detailRows.concat(weeklyMarketplaceRowsInRange(prevStart, prevEnd));

        // Calculate metrics
        const curBudget = currentWeekRows.reduce((sum, r) => sum + (r.budget || 0), 0);
        const curRevenue = currentWeekRows.reduce((sum, r) => sum + (r.revenue || 0), 0);
        const curCac = curRevenue > 0 ? (curBudget / curRevenue) * 100 : 0;
        
        const prevBudget = prevWeekRows.reduce((sum, r) => sum + (r.budget || 0), 0);
        const prevRevenue = prevWeekRows.reduce((sum, r) => sum + (r.revenue || 0), 0);
        const prevCac = prevRevenue > 0 ? (prevBudget / prevRevenue) * 100 : 0;

        const formatPercentChange = (cur, prev) => {
            if (prev === 0) return cur > 0 ? '+100%' : '0%';
            const change = ((cur - prev) / prev) * 100;
            return (change >= 0 ? '+' : '') + change.toFixed(1) + '%';
        };

        const getDirectionClass = (cur, prev, lowerIsBetter = false) => {
            if (cur === prev) return 'neutral';
            const better = lowerIsBetter ? cur < prev : cur > prev;
            return better ? 'delta-up' : 'delta-down';
        };

        const getArrow = (direction) => {
            return direction === 'delta-up' ? '▲' : direction === 'delta-down' ? '▼' : '●';
        };

        const budgetDir = getDirectionClass(curBudget, prevBudget, true);
        const revenueDir = getDirectionClass(curRevenue, prevRevenue);
        const cacDir = getDirectionClass(curCac, prevCac, true);

        grid.innerHTML = `
            <div class="card kpi" style="margin: 0; border: 1px solid var(--line);">
                <span>Budget WoW</span>
                <strong>${currency(curBudget)}</strong>
                <small class="${budgetDir}" style="font-weight: bold; margin-top: 4px; display: flex; align-items: center; gap: 4px;">
                    ${getArrow(budgetDir)} ${formatPercentChange(curBudget, prevBudget)} dibanding minggu lalu
                </small>
            </div>
            <div class="card kpi" style="margin: 0; border: 1px solid var(--line);">
                <span>Gross Revenue WoW</span>
                <strong>${currency(curRevenue)}</strong>
                <small class="${revenueDir}" style="font-weight: bold; margin-top: 4px; display: flex; align-items: center; gap: 4px;">
                    ${getArrow(revenueDir)} ${formatPercentChange(curRevenue, prevRevenue)} dibanding minggu lalu
                </small>
            </div>
            <div class="card kpi" style="margin: 0; border: 1px solid var(--line);">
                <span>CAC WoW</span>
                <strong>${curCac.toFixed(1)}%</strong>
                <small class="${cacDir}" style="font-weight: bold; margin-top: 4px; display: flex; align-items: center; gap: 4px;">
                    ${getArrow(cacDir)} ${formatPercentChange(curCac, prevCac)} dibanding minggu lalu
                </small>
            </div>
            <div class="card kpi" style="margin: 0; border: 1px solid var(--line);">
                <span>Omset Margin WoW</span>
                <strong>${currency(curRevenue - curBudget)}</strong>
                <small class="${getDirectionClass(curRevenue - curBudget, prevRevenue - prevBudget)}" style="font-weight: bold; margin-top: 4px; display: flex; align-items: center; gap: 4px;">
                    ${getArrow(getDirectionClass(curRevenue - curBudget, prevRevenue - prevBudget))} ${formatPercentChange(curRevenue - curBudget, prevRevenue - prevBudget)} dibanding minggu lalu
                </small>
            </div>
        `;
    }

    // Chart.js Trend Chart Implementation
    function renderTrendChart() {
        const ctx = document.getElementById('trendChart');
        if (!ctx) return;

        const [start, end] = getSelectedWeekRange();
        
        // Generate last 4 weeks data points
        const weeks = [];
        for (let i = 3; i >= 0; i--) {
            const wStart = new Date(start.getTime() - i * 7 * 24 * 60 * 60 * 1000);
            const wEnd = new Date(end.getTime() - i * 7 * 24 * 60 * 60 * 1000);
            weeks.push({ start: wStart, end: wEnd, label: compactPeriodLabel(wStart, wEnd) });
        }

        const labels = weeks.map(w => w.label);
        const budgets = [];
        const revenues = [];
        const cacs = [];

        weeks.forEach(w => {
            const data = weeklyRowsInRange(w.start, w.end).detailRows.concat(weeklyMarketplaceRowsInRange(w.start, w.end));
            const b = data.reduce((sum, r) => sum + (r.budget || 0), 0);
            const r = data.reduce((sum, r) => sum + (r.revenue || 0), 0);
            const c = r > 0 ? (b / r) * 100 : 0;

            budgets.push(b);
            revenues.push(r);
            cacs.push(c.toFixed(1));
        });

        if (myTrendChart) {
            myTrendChart.destroy();
        }

        myTrendChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Budget Iklan',
                        data: budgets,
                        borderColor: '#2563eb',
                        backgroundColor: 'rgba(37, 99, 235, 0.1)',
                        yAxisID: 'y',
                        tension: 0.1,
                        fill: true
                    },
                    {
                        label: 'Gross Revenue',
                        data: revenues,
                        borderColor: '#0f766e',
                        backgroundColor: 'rgba(15, 118, 110, 0.1)',
                        yAxisID: 'y',
                        tension: 0.1,
                        fill: true
                    },
                    {
                        label: 'CAC (%)',
                        data: cacs,
                        borderColor: '#b7791f',
                        backgroundColor: 'transparent',
                        yAxisID: 'y1',
                        tension: 0.1,
                        borderDash: [5, 5]
                    }
                ]
            },
            options: {
                responsive: true,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Rupiah (IDR)'
                        },
                        ticks: {
                            callback: function(value) {
                                return 'Rp ' + (value / 1000000).toFixed(0) + 'jt';
                            }
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'CAC %'
                        },
                        grid: {
                            drawOnChartArea: false, // only want the grid lines for one axis to show up
                        },
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Hook in target monthly calculation progress
    function updateMonthlyAndWeeklyTargetProgress() {
        const savedTarget = loadMonthlyTarget();
        if (savedTarget > 0) {
            const monthlyRevenue = calculateMonthlyRevenue();
            const weeklyRevenue = calculateWeeklyRevenueForSelectedRange();

            const monthlyPercent = Math.min(100, Math.round((monthlyRevenue / savedTarget) * 100));
            const weeklyTarget = savedTarget / 4;
            const weeklyPercent = Math.min(100, Math.round((weeklyRevenue / weeklyTarget) * 100));

            // Update UI elements
            const monAch = document.getElementById('monthlyRevenueAchieved');
            const monPct = document.getElementById('monthlyProgressPercent');
            const monFill = document.getElementById('monthlyProgressFill');
            const monDisp = document.getElementById('monthlyTargetDisplay');

            const wkAch = document.getElementById('weeklyRevenueAchieved');
            const wkPct = document.getElementById('weeklyProgressPercent');
            const wkFill = document.getElementById('weeklyProgressFill');
            const wkDisp = document.getElementById('weeklyTargetDisplay');

            if (monAch) monAch.textContent = currency(monthlyRevenue);
            if (monPct) monPct.textContent = monthlyPercent + '%';
            if (monFill) monFill.style.width = monthlyPercent + '%';
            if (monDisp) monDisp.textContent = currency(savedTarget);

            if (wkAch) wkAch.textContent = currency(weeklyRevenue);
            if (wkPct) wkPct.textContent = weeklyPercent + '%';
            if (wkFill) wkFill.style.width = weeklyPercent + '%';
            if (wkDisp) wkDisp.textContent = currency(weeklyTarget);
        }
    }

    function calculateWeeklyRevenueForSelectedRange() {
        const [start, end] = getSelectedWeekRange();
        const currentWeekRows = weeklyRowsInRange(start, end).detailRows;
        return currentWeekRows.reduce((sum, r) => sum + (r.revenue || 0), 0);
    }

    // Init All Custom Setup
    
    // ========== CRM TARGET MANAGEMENT ==========
    const CRM_TARGET_STORAGE_KEY = 'ngkr_crm_target_history';
    
    function loadCrmTargetByMonth(monthKey = null) {
        try {
            const key = monthKey || getActiveMonthKeyFromDashboard();
            const saved = localStorage.getItem(CRM_TARGET_STORAGE_KEY);
            if (!saved) return 0;
            const targets = JSON.parse(saved);
            return targets[key] || 0;
        } catch (_) {
            return 0;
        }
    }
    
    function saveCrmTargetByMonth(value, monthKey = null) {
        try {
            const key = monthKey || getActiveMonthKeyFromDashboard();
            const saved = localStorage.getItem(CRM_TARGET_STORAGE_KEY) || '{}';
            const targets = JSON.parse(saved);
            targets[key] = value > 0 ? value : 0;
            localStorage.setItem(CRM_TARGET_STORAGE_KEY, JSON.stringify(targets));
            return true;
        } catch (_) {
            return false;
        }
    }
    
    
    function updateChannelTargetBannerWithCustom(pageType, customTarget, activeRevenue) {
        

        const percent = customTarget > 0 ? Math.round((activeRevenue / customTarget) * 100) : 0;
        const safePercent = Math.min(100, percent);

        const displayElements = {
            'shopee': { target: 'shopeeTargetDisplay', actual: 'shopeeActualDisplay', fill: 'shopeeProgressFill', percent: 'shopeeProgressPercent' },
            'tiktok': { target: 'tiktokTargetDisplay', actual: 'tiktokActualDisplay', fill: 'tiktokProgressFill', percent: 'tiktokProgressPercent' },
            'advertiser': { target: 'advertiserTargetDisplay', actual: 'advertiserActualDisplay', fill: 'advertiserProgressFill', percent: 'advertiserProgressPercent' },
            'cs': { target: 'csTargetDisplay', actual: 'csActualDisplay', fill: 'csProgressFill', percent: 'csProgressPercent' },
            'crm': { target: 'crmTargetDisplay', actual: 'crmActualDisplay', fill: 'crmProgressFill', percent: 'crmProgressPercent' }
        };

        const els = displayElements[pageType.toLowerCase()];
        if (!els) return;

        const targetEl = document.getElementById(els.target);
        const actualEl = document.getElementById(els.actual);
        const fillEl = document.getElementById(els.fill);
        const percentEl = document.getElementById(els.percent);

        if (targetEl) targetEl.textContent = currency(customTarget);
        if (actualEl) actualEl.textContent = currency(activeRevenue);
        if (fillEl) fillEl.style.width = safePercent + '%';
        if (percentEl) percentEl.textContent = percent + '%';
    }


    function setupAllNewFeatures() {
        console.log('setupAllNewFeatures started');
        loadBudgetingSavesFromStorage();
        loadProposalForCurrentPeriod();
        lastLoadedProposalPeriodKey = currentPeriodKey();
        setupBulkImport();
        setupExportFunctions();
        setupSaveRecommendation();

        // Hook on update chart button
        const btnUpdateTrend = document.getElementById('updateTrendChart');
        if (btnUpdateTrend) {
            btnUpdateTrend.addEventListener('click', () => {
                renderTrendChart();
                alert('Trend Chart Updated!');
            });
        }

        // Run updates on initial load
        setTimeout(() => {
            checkParetoWarnings();
        }, 1000);
    }


    
    // ========== CLOUD SYNC CONFIGURATION (GOOGLE APPS SCRIPT) ==========
    // Paste URL Web App hasil deploy Apps Script Anda di sini untuk mengaktifkan sinkronisasi cloud
    const SYNC_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbyqaCseV_6lu5-YwqOpOoKH1mVjyDMaiqSbvU7vEOiVewI3OF9BiZXTJyarxuZhb5Cg/exec"; 

    // Google Sheets suka otomatis mengubah teks "2026-08" jadi cell bertipe Date.
    // Kalau itu terjadi, nilai mentah (row.c[i].v) yang kebaca balik oleh gviz jadi
    // string serialized "Date(2026,7,1)", bukan "2026-08" lagi — akibatnya key target
    // bulanan gak match pas dicocokkan dan target kelihatan kosong buat user lain.
    // Fungsi ini menormalkan kembali ke format "YYYY-MM" apa pun bentuk mentahnya.
    function normalizeMonthKeyFromSheet(rawValue, formattedValue) {
        const formatted = typeof formattedValue === "string" ? formattedValue.trim() : "";
        if (/^\d{4}-\d{2}$/.test(formatted)) return formatted;

        const raw = typeof rawValue === "string" ? rawValue.trim() : "";
        const dateMatch = raw.match(/^Date\((\d{4}),\s*(\d{1,2})(?:,\s*\d{1,2})?\)$/);
        if (dateMatch) {
            const year = dateMatch[1];
            const month = String(Number(dateMatch[2]) + 1).padStart(2, "0"); // bulan JS Date 0-indexed
            return `${year}-${month}`;
        }
        if (/^\d{4}-\d{2}$/.test(raw)) return raw;
        return raw || formatted;
    }

    async function syncLoadFromCloud() {
        if (!SYNC_WEB_APP_URL) return;
        try {
            console.log("Memuat data sinkronisasi dari cloud...");
            const SYNC_SHEET_ID = "1VZgzzblh9iUmQyAitNuGcitUMSDgNYET_YVhW5ykYac";

            // Load MonthlyTargets via Google Visualization API (JSONP)
            try {
                const targetRows = await loadGoogleSheet(SYNC_SHEET_ID, "MonthlyTargets", "select *");
                if (targetRows && targetRows.length) {
                    const targets = {};
                    targetRows.forEach(row => {
                        const rawKey = row["MonthKey"] || row["A"] || "";
                        const formattedKey = row["__formatted_col_1"] || "";
                        const key = normalizeMonthKeyFromSheet(rawKey, formattedKey);
                        const val = parseFloat(row["TargetValue"] || row["B"]) || 0;
                        if (key && val) targets[key] = val;
                    });
                    if (Object.keys(targets).length) {
                        localStorage.setItem(MONTHLY_TARGETS_KEY, JSON.stringify(targets));
                    }
                }
            } catch (e) {
                console.warn("Gagal load MonthlyTargets dari cloud:", e);
            }

            // Load WeeklyProposals via Google Visualization API (JSONP)
            try {
                const proposalRows = await loadGoogleSheet(SYNC_SHEET_ID, "WeeklyProposals", "select *");
                if (proposalRows && proposalRows.length) {
                    const proposals = {};
                    proposalRows.forEach(row => {
                        const key = row["PeriodKey"] || row["A"] || "";
                        const rowsJsonStr = row["RowsJSON"] || row["B"] || "[]";
                        const locked = String(row["Locked"] || row["C"] || "").toUpperCase() === "TRUE";
                        const savedAt = row["LastUpdated"] || row["D"] || "";
                        if (key) {
                            let rows = [];
                            try { rows = JSON.parse(rowsJsonStr); } catch (_) {}
                            proposals[key] = { rows, locked, savedAt };
                        }
                    });
                    if (Object.keys(proposals).length) {
                        localStorage.setItem(PROPOSAL_STORAGE_KEY, JSON.stringify(proposals));
                    }
                }
            } catch (e) {
                console.warn("Gagal load WeeklyProposals dari cloud:", e);
            }

            console.log("Sinkronisasi cloud berhasil dimuat!");
        } catch (e) {
            console.warn("Gagal sinkronisasi cloud saat startup (menggunakan data lokal):", e);
        }
    }

    async function syncSaveTargetsToCloud(targets) {
        if (!SYNC_WEB_APP_URL) return;
        try {
            await fetch(SYNC_WEB_APP_URL, {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "text/plain" },
                body: JSON.stringify({ action: "saveTargets", targets })
            });
            console.log("Target bulanan disinkronkan ke cloud!");
        } catch (e) {
            console.warn("Gagal sinkronisasi target ke cloud:", e);
        }
    }

    async function syncSaveProposalsToCloud(proposals) {
        if (!SYNC_WEB_APP_URL) return;
        try {
            await fetch(SYNC_WEB_APP_URL, {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "text/plain" },
                body: JSON.stringify({ action: "saveProposals", proposals })
            });
            console.log("Proposal budgeting disinkronkan ke cloud!");
        } catch (e) {
            console.warn("Gagal sinkronisasi proposal ke cloud:", e);
        }
    }

    // ========== ESTIMASI PAM (TIKTOKSHOP) — cloud sync ke spreadsheet KHUSUS ==========
    // Beda spreadsheet/Web App dari SYNC_WEB_APP_URL di atas — lihat TIKTOK_PAM_SHEET_ID
    // & TIKTOK_PAM_WEB_APP_URL. Baca via Google Visualization API (publik, read-only),
    // simpan lewat fetch POST no-cors ke Apps Script (Code.gs terpisah), sama persis
    // pola syncLoadFromCloud/syncSaveXToCloud di atas.

    function loadTiktokPamFromStorage() {
        try {
            const rawCac = localStorage.getItem(TIKTOK_PAM_CAC_STORAGE_KEY);
            tiktokPamCacByDate = rawCac ? JSON.parse(rawCac) : {};
        } catch (e) {
            tiktokPamCacByDate = {};
        }
        try {
            const rawSettings = localStorage.getItem(TIKTOK_PAM_SETTINGS_STORAGE_KEY);
            const parsed = rawSettings ? JSON.parse(rawSettings) : {};
            tiktokPamSettings = { ...TIKTOK_PAM_DEFAULT_SETTINGS, ...parsed };
        } catch (e) {
            tiktokPamSettings = { ...TIKTOK_PAM_DEFAULT_SETTINGS };
        }
    }

    function saveTiktokPamCacToStorage() {
        localStorage.setItem(TIKTOK_PAM_CAC_STORAGE_KEY, JSON.stringify(tiktokPamCacByDate));
    }

    function saveTiktokPamSettingsToStorage() {
        localStorage.setItem(TIKTOK_PAM_SETTINGS_STORAGE_KEY, JSON.stringify(tiktokPamSettings));
    }

    // Status baca-cloud terakhir, dipakai renderTiktokPamTable() buat kasih tau
    // user kalau angka yang tampil mungkin belum sinkron (bukan cuma "mode lokal").
    let tiktokPamCloudReadOk = null; // null = belum pernah dicoba, true/false = hasil percobaan terakhir

    async function syncLoadTiktokPamFromCloud() {
        if (!TIKTOK_PAM_SHEET_ID) return;
        let cacOk = false;
        try {
            const cacRows = await loadGoogleSheet(TIKTOK_PAM_SHEET_ID, TIKTOK_PAM_CAC_SHEET_NAME, "select *");
            const byDate = {};
            (cacRows || []).forEach(row => {
                const key = String(row["DateKey"] || row["A"] || "").trim();
                const val = parseFloat(row["CacPercent"] ?? row["B"]);
                if (key && Number.isFinite(val)) byDate[key] = val;
            });
            // MERGE, bukan replace penuh: cloud adalah sumber kebenaran bersama antar
            // device/user, tapi kalau hasil baca gviz kebetulan kosong/parsial (misal
            // konsistensi Google Sheets yang belum langsung ke-refresh di sisi mereka),
            // data yang sudah kebaca sebelumnya di device ini tetap dipertahankan,
            // bukan malah dihapus/ditimpa kosong.
            tiktokPamCacByDate = { ...tiktokPamCacByDate, ...byDate };
            saveTiktokPamCacToStorage();
            cacOk = true;
        } catch (e) {
            console.warn("Gagal load CAC Estimasi PAM Tiktokshop dari cloud (pakai cache lokal) — cek apakah spreadsheet-nya sudah di-share 'Anyone with the link - Viewer':", e);
        }
        let settingsOk = false;
        try {
            const settingsRows = await loadGoogleSheet(TIKTOK_PAM_SHEET_ID, TIKTOK_PAM_SETTINGS_SHEET_NAME, "select *");
            if (settingsRows && settingsRows.length) {
                const row = settingsRows[0];
                const hpp = parseFloat(row["Hpp"] ?? row["A"]);
                const admin = parseFloat(row["Admin"] ?? row["B"]);
                const affiliate = parseFloat(row["Affiliate"] ?? row["C"]);
                const next = { ...tiktokPamSettings };
                if (Number.isFinite(hpp)) next.hpp = hpp;
                if (Number.isFinite(admin)) next.admin = admin;
                if (Number.isFinite(affiliate)) next.affiliate = affiliate;
                tiktokPamSettings = next;
                saveTiktokPamSettingsToStorage();
            }
            settingsOk = true;
        } catch (e) {
            console.warn("Gagal load setting Estimasi PAM Tiktokshop dari cloud (pakai cache lokal):", e);
        }
        tiktokPamCloudReadOk = cacOk && settingsOk;
        return tiktokPamCloudReadOk;
    }

    // Dulu simpan CAC/setting pakai fetch({mode:"no-cors"}) — itu "fire-and-forget",
    // dashboard gak bisa tahu apakah simpan-nya BENERAN berhasil di sisi server atau
    // enggak (opaque response, gak bisa dibaca). Sekarang dipindah ke pola JSONP yang
    // sama seperti loadGoogleSheet() (request via <script src>, respons beneran
    // kebaca lewat callback) — jadi tombol "Simpan CAC" bisa kasih tau user dengan
    // pasti: berhasil, atau gagal (dan kalau gagal, kenapa). Ini BUTUH Code.gs yang
    // sudah di-update (doGet nerima ?action=saveCac/saveSettings) — lihat
    // PANDUAN-SETUP-PAM-TIKTOK.md. Kalau Code.gs di spreadsheet belum di-update,
    // panggilan ini otomatis gagal dengan pesan yang jelas (bukan diam-diam).
    function callTiktokPamCloudJsonp(params) {
        return new Promise((resolve, reject) => {
            if (!TIKTOK_PAM_WEB_APP_URL) { resolve({ status: "skip" }); return; }
            const callback = `pamCloudCallback_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
            const script = document.createElement("script");
            const timeout = window.setTimeout(() => {
                cleanup();
                reject(new Error("Simpan ke Google Sheet terlalu lama merespons (cek koneksi / apakah Code.gs sudah di-deploy versi terbaru)"));
            }, 20000);

            function cleanup() {
                window.clearTimeout(timeout);
                delete window[callback];
                script.remove();
            }

            window[callback] = (payload) => {
                cleanup();
                if (!payload || payload.status === "error") {
                    reject(new Error((payload && payload.message) || "Gagal menyimpan ke Google Sheet"));
                    return;
                }
                resolve(payload);
            };

            const query = Object.entries({ ...params, callback })
                .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v === undefined || v === null ? "" : v)}`)
                .join("&");
            script.src = `${TIKTOK_PAM_WEB_APP_URL}?${query}`;
            script.onerror = () => {
                cleanup();
                reject(new Error("Koneksi ke Google Sheet gagal (cek URL Web App / akses internet)"));
            };
            document.head.appendChild(script);
        });
    }

    function saveTiktokPamCacToCloud(dateKey, value) {
        if (!TIKTOK_PAM_WEB_APP_URL) return Promise.resolve({ status: "skip" });
        return callTiktokPamCloudJsonp({ action: "saveCac", dateKey, cacPercent: value === undefined ? "" : value });
    }

    function saveTiktokPamSettingsToCloud(settings) {
        if (!TIKTOK_PAM_WEB_APP_URL) return Promise.resolve({ status: "skip" });
        return callTiktokPamCloudJsonp({ action: "saveSettings", ...settings });
    }

    // Ambang batas sama persis dengan produkUtamaKeteranganInfo (Total = HPP + CAC + Admin + Affiliate)
    function tiktokPamTotalInfo(total) {
        if (total >= 100) return { className: "keterangan-danger", text: "Turunkan budget" };
        if (total >= 95) return { className: "keterangan-warning", text: "Tahan budget" };
        if (total >= 90) return { className: "keterangan-caution", text: "Waspada" };
        return { className: "keterangan-safe", text: "Aman" };
    }

    function pamLockedCell(value) {
        return `<span class="pam-locked"><span class="pam-lock-icon">&#128274;</span>${percent(value)}</span>`;
    }

    function pamTotalChip(total) {
        if (total === null) return `<span class="status-chip keterangan-chip keterangan-safe">&mdash;</span>`;
        const info = tiktokPamTotalInfo(total);
        return `<span class="status-chip keterangan-chip ${info.className}" title="${escapeHtml(info.text)}">${percent(total)}</span>`;
    }

    function pamCacCell(key, hasCac, cacValue) {
        if (tiktokPamEditMode) {
            return `<input type="text" inputmode="decimal" class="pam-cac-input" data-pam-date="${key}" value="${hasCac ? cacValue : ""}" placeholder="0.0">`;
        }
        return hasCac
            ? `<span class="pam-cac-view">${percent(cacValue)}</span>`
            : `<span class="pam-cac-empty">&mdash;</span>`;
    }

    // Tampilkan/sembunyikan tombol "Edit CAC" / "Simpan CAC" / "Batal" sesuai mode aktif.
    function syncTiktokPamActionButtons() {
        if (els.editTiktokPamCac) els.editTiktokPamCac.classList.toggle("hidden", tiktokPamEditMode);
        if (els.saveTiktokPamCac) els.saveTiktokPamCac.classList.toggle("hidden", !tiktokPamEditMode);
        if (els.cancelTiktokPamCac) els.cancelTiktokPamCac.classList.toggle("hidden", !tiktokPamEditMode);
    }

    function renderTiktokPamTable() {
        if (!els.tiktokPamBody) return;
        const [start, end] = getTiktokRange();
        if (!start || !end) {
            els.tiktokPamBody.innerHTML = "";
            return;
        }

        const settings = tiktokPamSettings;
        const baseTotal = settings.hpp + settings.admin + settings.affiliate;
        const dates = dateRangeSeries(start, end).slice().reverse(); // tanggal terbaru di atas

        let cacSum = 0;
        let cacCount = 0;

        const rowsHtml = dates.map(date => {
            const key = dateKey(date);
            const cacValue = tiktokPamCacByDate[key];
            const hasCac = typeof cacValue === "number" && Number.isFinite(cacValue);
            if (hasCac) {
                cacSum += cacValue;
                cacCount += 1;
            }
            const total = hasCac ? baseTotal + cacValue : null;
            return `
              <tr>
                ${reportCell(longIndonesianDate(date), isHolidayDate(date) ? "holiday-cell" : "")}
                <td>${pamLockedCell(settings.hpp)}</td>
                <td>${pamCacCell(key, hasCac, cacValue)}</td>
                <td>${pamLockedCell(settings.admin)}</td>
                <td>${pamLockedCell(settings.affiliate)}</td>
                <td>${pamTotalChip(total)}</td>
              </tr>
            `;
        }).join("");

        const avgCac = cacCount > 0 ? cacSum / cacCount : null;
        const avgTotal = avgCac === null ? null : baseTotal + avgCac;
        const totalRowHtml = `
          <tr class="total-row">
            <td>RATA-RATA / TOTAL</td>
            <td>${pamLockedCell(settings.hpp)}</td>
            <td>${avgCac === null ? "&mdash;" : percent(avgCac)}</td>
            <td>${pamLockedCell(settings.admin)}</td>
            <td>${pamLockedCell(settings.affiliate)}</td>
            <td>${pamTotalChip(avgTotal)}</td>
          </tr>
        `;

        els.tiktokPamBody.innerHTML = totalRowHtml + rowsHtml;
        syncTiktokPamActionButtons();
        if (els.tiktokPamStatus) {
            if (!TIKTOK_PAM_SHEET_ID) {
                els.tiktokPamStatus.textContent = "Mode lokal: spreadsheet Estimasi PAM belum disambungkan, CAC & setting baru tersimpan di browser ini.";
            } else if (tiktokPamCloudReadOk === false) {
                els.tiktokPamStatus.textContent = "Belum berhasil membaca data cloud (cek koneksi, atau pastikan spreadsheet Estimasi PAM di-share \"Anyone with the link – Viewer\") — angka di bawah masih dari cache browser ini.";
            } else if (tiktokPamEditMode) {
                els.tiktokPamStatus.textContent = "Mode edit — ubah CAC di kolom lalu klik \"Simpan CAC\", atau \"Batal\" untuk membatalkan.";
            } else {
                els.tiktokPamStatus.textContent = "CAC & setting tersimpan ke Google Sheet — klik \"Refresh Data\" di atas untuk menarik input terbaru dari user/device lain kapan saja.";
            }
        }
    }

    // Dipanggil pas klik "Simpan CAC": kumpulin semua input CAC yang sedang tampil,
    // bandingkan dengan data yang tersimpan, lalu kirim SATU per SATU tanggal yang
    // berubah ke Google Sheet (lewat JSONP, jadi hasilnya beneran kebaca — bukan
    // fire-and-forget) dan kasih tau user persis berapa yang berhasil/gagal.
    async function handleSaveTiktokPamCac() {
        if (!els.tiktokPamBody || !els.saveTiktokPamCac || els.saveTiktokPamCac.classList.contains("is-loading")) return;

        const inputs = Array.from(els.tiktokPamBody.querySelectorAll(".pam-cac-input"));
        const changes = [];
        inputs.forEach(input => {
            const key = input.dataset.pamDate;
            if (!key) return;
            const raw = String(input.value || "").replace(",", ".").trim();
            const existing = tiktokPamCacByDate[key];
            const existingHas = typeof existing === "number" && Number.isFinite(existing);
            if (raw === "") {
                if (existingHas) changes.push({ key, value: undefined, storedValue: "" });
                return;
            }
            const parsed = parseFloat(raw);
            if (!Number.isFinite(parsed)) return; // isian gak valid, abaikan aja
            if (!existingHas || existing !== parsed) {
                changes.push({ key, value: parsed, storedValue: parsed });
            }
        });

        if (!changes.length) {
            tiktokPamEditMode = false;
            renderTiktokPamTable();
            return;
        }

        els.saveTiktokPamCac.classList.add("is-loading");
        els.saveTiktokPamCac.disabled = true;
        if (els.tiktokPamStatus) els.tiktokPamStatus.textContent = `Menyimpan ${changes.length} data CAC ke Google Sheet...`;

        // Optimistic update: local cache & tampilan langsung berubah duluan,
        // biar user gak nunggu network buat lihat hasil edit-nya sendiri.
        changes.forEach(({ key, value }) => {
            if (value === undefined) delete tiktokPamCacByDate[key];
            else tiktokPamCacByDate[key] = value;
        });
        saveTiktokPamCacToStorage();

        const results = await Promise.allSettled(
            changes.map(({ key, storedValue }) => saveTiktokPamCacToCloud(key, storedValue))
        );
        const failed = changes.filter((_, index) => results[index].status === "rejected");
        failed.forEach((change, index) => {
            const result = results[changes.indexOf(change)];
            console.warn(`Gagal simpan CAC tanggal ${change.key} ke Google Sheet:`, result && result.reason);
        });

        els.saveTiktokPamCac.classList.remove("is-loading");
        els.saveTiktokPamCac.disabled = false;
        tiktokPamEditMode = false;
        renderTiktokPamTable();

        if (els.tiktokPamStatus) {
            if (failed.length) {
                els.tiktokPamStatus.textContent = `${changes.length - failed.length} dari ${changes.length} data CAC tersimpan ke Google Sheet, ${failed.length} GAGAL (cek koneksi / pastikan Code.gs sudah versi terbaru) — klik "Edit CAC" lagi buat coba simpan ulang.`;
            } else {
                els.tiktokPamStatus.textContent = `${changes.length} data CAC berhasil tersimpan ke Google Sheet — user/device lain akan lihat setelah klik "Refresh Data".`;
            }
        }
    }

    function setupTiktokPamFeature() {
        if (!els.tiktokPamBody) return;

        els.tiktokPamBody.addEventListener("input", event => {
            const input = event.target.closest(".pam-cac-input");
            if (!input) return;
            const cleaned = input.value.replace(/[^\d.,]/g, "");
            if (input.value !== cleaned) input.value = cleaned;
        });

        els.tiktokPamBody.addEventListener("keydown", event => {
            if (event.key === "Enter" && event.target.classList.contains("pam-cac-input")) {
                event.preventDefault();
                event.target.blur();
            }
        });

        // CAC TIDAK lagi tersimpan otomatis pas blur/klik-di-luar — sekarang harus
        // eksplisit lewat tombol "Simpan CAC" (lihat handleSaveTiktokPamCac()), supaya
        // user tahu pasti kapan datanya benar-benar terkirim ke Google Sheet, dan bisa
        // ubah banyak tanggal sekaligus sebelum dikirim satu per satu.
        if (els.editTiktokPamCac) {
            els.editTiktokPamCac.addEventListener("click", () => {
                tiktokPamEditMode = true;
                renderTiktokPamTable();
            });
        }
        if (els.cancelTiktokPamCac) {
            els.cancelTiktokPamCac.addEventListener("click", () => {
                tiktokPamEditMode = false;
                renderTiktokPamTable();
            });
        }
        if (els.saveTiktokPamCac) {
            els.saveTiktokPamCac.addEventListener("click", handleSaveTiktokPamCac);
        }

        if (els.openTiktokPamSettings) {
            els.openTiktokPamSettings.addEventListener("click", () => {
                els.tiktokPamHppInput.value = tiktokPamSettings.hpp;
                els.tiktokPamAdminInput.value = tiktokPamSettings.admin;
                els.tiktokPamAffiliateInput.value = tiktokPamSettings.affiliate;
                els.tiktokPamSettingsModal.classList.remove("hidden");
            });
            els.closeTiktokPamSettings.addEventListener("click", () => {
                els.tiktokPamSettingsModal.classList.add("hidden");
            });
            els.tiktokPamSettingsModal.addEventListener("click", event => {
                if (event.target === els.tiktokPamSettingsModal) els.tiktokPamSettingsModal.classList.add("hidden");
            });
            els.saveTiktokPamSettings.addEventListener("click", async () => {
                const hpp = parseFloat(els.tiktokPamHppInput.value);
                const admin = parseFloat(els.tiktokPamAdminInput.value);
                const affiliate = parseFloat(els.tiktokPamAffiliateInput.value);
                const next = {
                    hpp: Number.isFinite(hpp) ? hpp : tiktokPamSettings.hpp,
                    admin: Number.isFinite(admin) ? admin : tiktokPamSettings.admin,
                    affiliate: Number.isFinite(affiliate) ? affiliate : tiktokPamSettings.affiliate
                };
                tiktokPamSettings = next;
                saveTiktokPamSettingsToStorage();
                els.tiktokPamSettingsModal.classList.add("hidden");
                renderTiktokPamTable();
                if (els.tiktokPamStatus) els.tiktokPamStatus.textContent = "Menyimpan setting HPP/Admin/Affiliate ke Google Sheet...";
                try {
                    await saveTiktokPamSettingsToCloud(next);
                    if (els.tiktokPamStatus) els.tiktokPamStatus.textContent = "Setting HPP/Admin/Affiliate tersimpan ke Google Sheet — user/device lain akan lihat setelah klik \"Refresh Data\".";
                } catch (error) {
                    console.warn("Gagal simpan setting Estimasi PAM Tiktokshop ke cloud:", error);
                    if (els.tiktokPamStatus) els.tiktokPamStatus.textContent = `Gagal simpan setting ke Google Sheet: ${error.message}`;
                }
            });
        }
    }

    // ========== TOMBOL "REFRESH DATA" DI SETIAP MENU ==========
    // Supaya user bisa narik ulang data (bypass cache 10 menit & cache rentang
    // yang sudah kebaca) tanpa harus reload seluruh halaman (F5). Setiap menu
    // narik ulang data inti (Webot+Marketplace) utk rentang tanggal aktifnya
    // sendiri, plus data pendukung terkait, lalu render ulang halaman itu saja.
    const PAGE_REFRESH_HANDLERS = {
      dashboard: async () => {
        await forceRefreshCoreDataForRange(...getSelectedRange());
        render();
      },
      advertiser: renderAdvertiserReport,
      cs: renderCsReport,
      shopee: renderShopeeReport,
      tiktok: async () => {
        await Promise.all([renderTiktokReport(), syncLoadTiktokPamFromCloud()]);
        renderTiktokPamTable();
      },
      "weekly-budgeting": async () => {
        reportCache.delete("weekly");
        await syncLoadFromCloud();
        return renderWeeklyBudgetingPage();
      },
      product: () => { reportCache.delete("products"); reportCache.delete("mainProduct"); return renderProductPage(); },
      "return": () => { reportCache.delete("returns"); return renderReturnPage(); },
      "admin-marketplace": renderAdminMarketplacePage
    };

    const PAGE_REFRESH_STATUS_ELS = {
      dashboard: () => els.sourceStatus,
      advertiser: () => els.advertiserStatus,
      cs: () => els.csStatus,
      crm: () => els.crmStatus,
      shopee: () => els.shopeeStatus,
      tiktok: () => els.tiktokStatus,
      "weekly-budgeting": () => els.weeklyAdvertiserStatus,
      product: () => els.productStatus,
      "return": () => els.returnStatus,
      "admin-marketplace": () => els.adminMarketplaceStatus
    };

    function setupRefreshButtons() {
      document.querySelectorAll(".page-refresh-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
          const pageKey = btn.dataset.refreshPage;
          const handler = PAGE_REFRESH_HANDLERS[pageKey];
          if (!handler || btn.classList.contains("is-loading")) return;
          const statusElGetter = PAGE_REFRESH_STATUS_ELS[pageKey];
          const statusEl = statusElGetter ? statusElGetter() : null;
          btn.classList.add("is-loading");
          btn.disabled = true;
          if (statusEl) statusEl.textContent = "Memuat ulang data...";
          try {
            await handler();
          } catch (error) {
            console.warn(`Gagal refresh data menu "${pageKey}":`, error);
            if (statusEl) statusEl.textContent = `Gagal refresh data: ${error.message}`;
          } finally {
            btn.classList.remove("is-loading");
            btn.disabled = false;
          }
        });
      });
    }

    // ========== MULTI-MONTH TARGET HISTORY ==========
    const MONTHLY_TARGETS_KEY = 'ngkr_monthly_targets_history';

    function getMonthKey(date = new Date()) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        return year + '-' + month;
    }

    function getActiveMonthKeyFromDashboard() {
        const startDateVal = els.startDate ? els.startDate.value : '';
        if (startDateVal) {
            return startDateVal.substring(0, 7);
        }
        return getMonthKey();
    }

    function loadAllMonthlyTargets() {
        try {
            const saved = localStorage.getItem(MONTHLY_TARGETS_KEY);
            return saved ? JSON.parse(saved) : {};
        } catch (_) {
            return {};
        }
    }

    function loadMonthlyTargetByMonth(monthKey = null) {
        const key = monthKey || getActiveMonthKeyFromDashboard();
        const targets = loadAllMonthlyTargets();
        return targets[key] || 0;
    }

    function saveMonthlyTargetByMonth(value, monthKey = null) {
        try {
            const key = monthKey || getActiveMonthKeyFromDashboard();
            const targets = loadAllMonthlyTargets();
            targets[key] = value > 0 ? value : 0;
            localStorage.setItem(MONTHLY_TARGETS_KEY, JSON.stringify(targets));
            if (typeof syncSaveTargetsToCloud === 'function') {
                syncSaveTargetsToCloud(targets);
            }
            return true;
        } catch (_) {
            return false;
        }
    }

    function loadMonthlyTarget() {
        return loadMonthlyTargetByMonth();
    }

    function saveMonthlyTarget(value) {
        return saveMonthlyTargetByMonth(value);
    }

    const legacyChannelShares = {soscom:20, crm:25, shopee:45, tiktok:10};

    function getChannelShare(channel, shares) {
      const key = ["advertiser", "adv", "cs"].includes(channel) ? "soscom" : channel;
      return (shares || legacyChannelShares)[key];
    }

    function getChannelTarget(monthlyTarget, channel, shares) {
      return Number(monthlyTarget || 0) * getChannelShare(channel, shares) / 100;
    }

    function showChannelShare(key, share) {
      document.querySelectorAll('[data-channel-share="' + key + '"]').forEach(label => {
        label.textContent = Number(share).toLocaleString("id-ID") + "%";
      });
    }

    function updateChannelTargetBanner(pageType, monthlyTarget, activeRevenue) {
        // Ensure we have a valid monthly target
        if (!monthlyTarget || monthlyTarget <= 0) {
            monthlyTarget = loadMonthlyTargetByMonth() || 0;
        }
        
        const target = getChannelTarget(monthlyTarget, pageType);
        if (target <= 0) return;

        const percent = activeRevenue > 0 ? Math.round((activeRevenue / target) * 100) : 0;
        const safePercent = Math.min(100, percent);

        const displayElements = {
            'shopee': { target: 'shopeeTargetDisplay', actual: 'shopeeActualDisplay', fill: 'shopeeProgressFill', percent: 'shopeeProgressPercent' },
            'tiktok': { target: 'tiktokTargetDisplay', actual: 'tiktokActualDisplay', fill: 'tiktokProgressFill', percent: 'tiktokProgressPercent' },
            'advertiser': { target: 'advertiserTargetDisplay', actual: 'advertiserActualDisplay', fill: 'advertiserProgressFill', percent: 'advertiserProgressPercent' },
            'cs': { target: 'csTargetDisplay', actual: 'csActualDisplay', fill: 'csProgressFill', percent: 'csProgressPercent' },
            'crm': { target: 'crmTargetDisplay', actual: 'crmActualDisplay', fill: 'crmProgressFill', percent: 'crmProgressPercent' }
        };

        const els = displayElements[pageType.toLowerCase()];
        if (!els) return;

        const targetEl = document.getElementById(els.target);
        const actualEl = document.getElementById(els.actual);
        const fillEl = document.getElementById(els.fill);
        const percentEl = document.getElementById(els.percent);

        if (targetEl) targetEl.textContent = currency(target);
        if (actualEl) actualEl.textContent = currency(activeRevenue);
        if (fillEl) fillEl.style.width = safePercent + '%';
        if (percentEl) percentEl.textContent = percent + '%';
    }

    function getBudgetingProposalsByChannel(channel) {
        const key = currentPeriodKey();
        const saved = budgetingSavesByPeriod[key];
        let rows = saved?.rows?.length ? saved.rows : weeklyProposalRows;
        if (channel === "shopee" || channel === "tiktok") {
            const [start, end] = channel === "shopee" ? getShopeeRange() : getTiktokRange();
            if (!start || !end) return [];
            const from = dateKey(start);
            const to = dateKey(end);
            rows = Object.entries(budgetingSavesByPeriod).filter(([period]) => {
                const [weekStart, weekEnd] = period.split("|");
                return weekStart <= to && weekEnd >= from;
            }).flatMap(([, plan]) => plan.rows || []);
        }
        
        if (!rows || !rows.length) return [];

        try {
            const channelLower = (channel || '').toLowerCase();

            return rows.filter(row => {
                const platform = (row.platform || '').toLowerCase();
                if (channelLower === 'shopee') return platform.includes('shopee');
                if (channelLower === 'tiktok') return platform.includes('tiktokshop') || platform === 'tiktokshop';
                if (channelLower === 'crm') return platform === 'crm' || platform.includes('crm');
                if (channelLower === 'advertiser') {
                    // Hanya ambil data dengan kolom kanal Meta saja
                    return platform === 'meta' || platform.includes('meta');
                }
                if (channelLower === 'cs' || channelLower === 'cs-crm') {
                    if (channelLower === 'cs-crm' && platform.includes('crm')) return true;
                    return platform.includes('meta') || platform.includes('facebook') || platform.includes('instagram') || platform.includes('google') || (platform.includes('tiktok') && !platform.includes('tiktokshop'));
                }
                return false;
            });
        } catch (_) {
            return [];
        }
    }

    function renderBudgetingProposalTable(channel, tableBodySelector) {
        const proposals = getBudgetingProposalsByChannel(channel);
        const tbody = document.querySelector(tableBodySelector);
        if (!tbody) return;
        if (!proposals.length) {
            tbody.innerHTML = '<tr><td colspan="5">Belum ada rekomendasi terpilih.</td></tr>';
            return;
        }

        let totalBudget = 0;
        let totalRevenue = 0;

        const settings = currentWeeklySettings();
        const rows = proposals.map(row => {
            const {budget, targetCac: cac, targetRevenue: revenue} = effectiveProposal(row, settings);

            totalBudget += budget;
            totalRevenue += revenue;

            const rowHTML = '<tr><td>' + escapeHtml(row.advertiser || '-') + '</td><td>' + escapeHtml(row.product || '-') + '</td><td>' + currency(budget) + '</td><td>' + currency(revenue) + '</td><td>' + (cac > 0 ? cac.toFixed(1) + '%' : '-') + '</td></tr>';
            return rowHTML;
        });

        const avgCac = totalRevenue > 0 ? ((totalBudget / totalRevenue) * 100).toFixed(1) : 0;

        tbody.innerHTML = rows.join('') + '<tr class="total-row" style="font-weight: bold; background: var(--soft);"><td>Total Proposal</td><td>-</td><td>' + currency(totalBudget) + '</td><td>' + currency(totalRevenue) + '</td><td>' + avgCac + '%</td></tr>';
    }


    
    function updateDashboardTargetProgress() {
        const monthlyTarget = loadMonthlyTarget();
        if (monthlyTarget <= 0) return;

        // Get actual revenue for current month (from dashboard filter dates)
        const [filterStart, filterEnd] = getSelectedRange ? getSelectedRange() : rangePreset('thisMonth');
        const monthStart = filterStart;
        const monthEnd = filterEnd;
        
        const monthlyRows = allRows.filter(row => {
            const rowDate = row.date ? parseDateValue(row.date) : null;
            return rowDate && rowDate >= startOfDay(monthStart) && rowDate <= startOfDay(monthEnd);
        });

        const monthlyRevenue = monthlyRows.reduce((total, row) => total + (row.revenue || 0), 0);
        const monthlyPercent = Math.min(100, Math.round((monthlyRevenue / monthlyTarget) * 100));

        // Update monthly progress
        const monthlyTargetDisplay = document.getElementById('monthlyTargetDisplay');
        const monthlyAchievedEl = document.getElementById('monthlyRevenueAchieved');
        const monthlyProgressPercent = document.getElementById('monthlyProgressPercent');
        const monthlyProgressFill = document.getElementById('monthlyProgressFill');

        if (monthlyTargetDisplay) monthlyTargetDisplay.textContent = currency(monthlyTarget);
        if (monthlyAchievedEl) monthlyAchievedEl.textContent = currency(monthlyRevenue);
        if (monthlyProgressPercent) monthlyProgressPercent.textContent = monthlyPercent + '%';
        if (monthlyProgressFill) monthlyProgressFill.style.width = monthlyPercent + '%';

        // Calculate weekly revenue from current week's start up to today (or filter end)
        const today = new Date();
        const currentDay = today.getDate();
        
        // Determine which week we're in (1-7, 8-14, 15-21, 22-31)
        let weekStart, weekEnd;
        if (currentDay <= 7) {
            weekStart = new Date(today.getFullYear(), today.getMonth(), 1);
            weekEnd = new Date(today.getFullYear(), today.getMonth(), 7);
        } else if (currentDay <= 14) {
            weekStart = new Date(today.getFullYear(), today.getMonth(), 8);
            weekEnd = new Date(today.getFullYear(), today.getMonth(), 14);
        } else if (currentDay <= 21) {
            weekStart = new Date(today.getFullYear(), today.getMonth(), 15);
            weekEnd = new Date(today.getFullYear(), today.getMonth(), 21);
        } else {
            weekStart = new Date(today.getFullYear(), today.getMonth(), 22);
            weekEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0); // last day of month
        }
        
        // But only count up to today or filter end (whichever is earlier)
        const actualWeekEnd = monthEnd < today ? monthEnd : today;
        
        const weeklyTarget = monthlyTarget / 4;

        const weeklyRows = allRows.filter(row => {
            const rowDate = row.date ? parseDateValue(row.date) : null;
            return rowDate && rowDate >= startOfDay(weekStart) && rowDate <= startOfDay(actualWeekEnd);
        });

        const weeklyRevenue = weeklyRows.reduce((total, row) => total + (row.revenue || 0), 0);
        const weeklyPercent = Math.min(100, Math.round((weeklyRevenue / weeklyTarget) * 100));

        // Update weekly progress
        const weeklyTargetDisplay = document.getElementById('weeklyTargetDisplay');
        const weeklyAchievedEl = document.getElementById('weeklyRevenueAchieved');
        const weeklyProgressPercent = document.getElementById('weeklyProgressPercent');
        const weeklyProgressFill = document.getElementById('weeklyProgressFill');

        if (weeklyTargetDisplay) weeklyTargetDisplay.textContent = currency(weeklyTarget);
        if (weeklyAchievedEl) weeklyAchievedEl.textContent = currency(weeklyRevenue);
        if (weeklyProgressPercent) weeklyProgressPercent.textContent = weeklyPercent + '%';
        if (weeklyProgressFill) weeklyProgressFill.style.width = weeklyPercent + '%';
    }


    function updateParetoQuota() {
      const fields = document.querySelectorAll("#monthlyPareto [data-share]");
      const target = parseMoney(els.monthlyTargetInput.value);
      const shares = {};
      let remaining = 10000;
      let complete = true;
      for (const field of fields) {
        const key = field.dataset.share;
        const value = field.valueAsNumber;
        const valid = Number.isFinite(value) && value >= 0 && value <= 100 && !field.validity.stepMismatch;
        complete &&= valid;
        shares[key] = value;
        if (Number.isFinite(value)) remaining -= Math.round(value * 100);
        document.querySelector('[data-share-amount="' + key + '"]').textContent = valid ? currency(target * value / 100) : "";
      }
      const label = Math.abs(remaining / 100).toLocaleString("id-ID");
      const allocation = document.getElementById("paretoRemaining");
      allocation.textContent = remaining < 0 ? "Kelebihan alokasi " + label + "%"
        : remaining > 0 ? "Alokasi tersedia " + label + "%"
        : complete ? "Target teralokasi 100%" : "Lengkapi persentase setiap kanal";
      allocation.classList.toggle("over-allocated", remaining < 0);
      if (editingTargetMonth) els.saveMonthlyTarget.disabled = targetSavePending || !complete || remaining !== 0;
      return complete && remaining === 0 ? shares : null;
    }

    function setupTargetManagement() {
      const input = els.monthlyTargetInput;
      const button = els.saveMonthlyTarget;
      const feedback = document.getElementById("monthlyTargetFeedback");
      const pareto = document.getElementById("monthlyPareto");
      const dialog = document.getElementById("monthlyTargetDialog");
      const edit = document.getElementById("editMonthlyTarget");
      const cancel = document.getElementById("cancelMonthlyTarget");
      const errorMessage = document.getElementById("monthlyTargetError");
      pareto.addEventListener("input", updateParetoQuota);
      input.addEventListener("input", updateParetoQuota);
      edit.addEventListener("click", () => {
        if (targetSavePending || !savedMonthlyTarget || savedMonthlyTarget.month !== getActiveMonthKeyFromDashboard()) return;
        editingTargetMonth = savedMonthlyTarget.month;
        document.getElementById("monthlyTargetPeriod").textContent = new Intl.DateTimeFormat("id-ID", {
          month: "long", year: "numeric"
        }).format(parseDateValue(editingTargetMonth + "-01"));
        input.value = formatCurrencyInput(savedMonthlyTarget.value);
        for (const field of pareto.querySelectorAll("[data-share]")) {
          field.value = savedMonthlyTarget.shares?.[field.dataset.share] ?? "";
        }
        errorMessage.textContent = "";
        updateParetoQuota();
        dialog.showModal();
        input.select();
      });
      cancel.addEventListener("click", () => dialog.close());
      dialog.addEventListener("cancel", event => {
        if (targetSavePending) event.preventDefault();
      });
      dialog.addEventListener("close", () => { editingTargetMonth = null; });
      document.getElementById("monthlyTargetForm").addEventListener("submit", async event => {
        event.preventDefault();
        const month = editingTargetMonth;
        if (targetSavePending || !month || month !== getActiveMonthKeyFromDashboard()) return;
        const raw = input.value.trim();
        if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(raw)) {
          errorMessage.textContent = "Masukkan rupiah bulat, misalnya 5.000.000.";
          return;
        }
        const shares = updateParetoQuota();
        if (!shares) return;
        const value = Number(raw.replace(/\./g, ""));
        const [year, monthNumber] = month.split("-").map(Number);
        targetSavePending = true;
        errorMessage.textContent = "";
        cancel.disabled = true;
        edit.disabled = true;
        pareto.disabled = true;
        button.disabled = true;
        input.readOnly = true;
        try {
          const response = await fetch("/api/v1/dashboard/monthly-target", {
            method: "PUT", credentials: "same-origin",
            headers: {"Content-Type":"application/json", Accept:"application/json",
              "X-CSRF-TOKEN":document.querySelector('meta[name="csrf-token"]').content},
            body: JSON.stringify({year, month:monthNumber, target_revenue:value, pareto:shares})
          });
          if (!response.ok) throw new Error("Target gagal disimpan.");
          savedMonthlyTarget = {month, value, shares};
          document.getElementById("monthlyTargetAmount").textContent = currency(value);
          reportCache.delete("weekly");
          feedback.textContent = "Target " + month + " tersimpan.";
          dialog.close();
          await renderEridigmaDashboard(...getSelectedRange());
        } catch (error) {
          errorMessage.textContent = error.message;
        } finally {
          targetSavePending = false;
          input.readOnly = false;
          pareto.disabled = false;
          cancel.disabled = false;
          edit.disabled = false;
          if (dialog.open) updateParetoQuota();
          else edit.focus();
        }
      });
    }

    function updateMonthlyTargetDisplay(targetValue) {
      // Format and display the saved target
      if (targetValue > 0) {
        els.monthlyTargetDisplay.textContent = currency(targetValue);
        els.weeklyTargetDisplay.textContent = currency(targetValue / 4); // Weekly target = monthly ÷ 4
      } else {
        els.monthlyTargetDisplay.textContent = "Rp0";
        els.weeklyTargetDisplay.textContent = "Rp0";
      }
    }

    function formatCurrencyInput(value) {
      // Format numeric value for input field
      return value.toLocaleString("id-ID", { maximumFractionDigits: 0 });
    }

    // Function to calculate monthly revenue (sum of revenue for current month)
    function calculateMonthlyRevenue() {
      const [monthStart, monthEnd] = rangePreset("thisMonth");
      const allRowsForMonth = allRows.filter(row => {
        const rowDate = row.date ? parseDateValue(row.date) : null;
        return rowDate && rowDate >= startOfDay(monthStart) && rowDate <= startOfDay(monthEnd);
      });

      return allRowsForMonth.reduce((total, row) => total + (row.revenue || 0), 0);
    }

    async function init() {
      loadTiktokPamFromStorage();
      if (typeof syncLoadFromCloud === 'function') {
        await syncLoadFromCloud();
      }
      await syncLoadTiktokPamFromCloud();
      loadBudgetingInputs();
      loadCsReportInputs();
      loadShopeeBudgetInputs();
      loadTiktokBudgetInputs();
      setupNavigation();
      setupFilters();
      setupProductRankModal();
      setupProductPage();
      setupReturnPage();
      setupProdukUtamaFilter();
      setupChartHover();
      setupCrmStackTooltip();
      setupTargetManagement(); // Setup target management
      setupCustomerLifetimeValueFilters();
      setupTiktokPamFeature();
      setupRefreshButtons();
      setupAllNewFeatures();
      updateInputs(...rangePreset("thisMonth"));
      updateAdvertiserInputs(...rangePreset("thisMonth"));
      updateCsInputs(...rangePreset("thisMonth"));
      renderEridigmaDashboard(...getSelectedRange());
      updateShopeeInputs(...rangePreset("thisMonth"));
      updateTiktokInputs(...rangePreset("thisMonth"));
      updateAdminMarketplaceInputs(...rangePreset("thisMonth"));

      // FASE 1: Load core data (webot + marketplace) — prioritas utama
      // Load 2 bulan (bulan lalu + bulan ini) supaya growth langsung bisa dihitung
      try {
        els.sourceStatus.textContent = "Memuat data utama...";
        const [thisStart, thisEnd] = rangePreset("thisMonth");
        const [lastStart] = rangePreset("lastMonth");
        const initStart = lastStart;   // mulai dari awal bulan lalu
        const initEnd = thisEnd;       // sampai akhir bulan ini
        const [webotResult, marketplaceResult] = await Promise.allSettled([
          loadGoogleSheetCached(SHEETS.webot.id, SHEETS.webot.sheet, webotQuery(initStart, initEnd)),
          loadGoogleSheetCached(SHEETS.marketplace.id, SHEETS.marketplace.sheet, marketplaceQuery(initStart, initEnd)),
        ]);
        const webotRows = settledRows(webotResult);
        const marketplaceRows = settledRows(marketplaceResult);
        await applyCoreRowsAsync(webotRows, marketplaceRows, initStart, initEnd);
        if (!allRows.length) throw new Error("Kolom data belum terbaca");
        const sourceNotes = [];
        if (webotResult.status === "rejected") sourceNotes.push("Webot belum terbaca");
        if (marketplaceResult.status === "rejected") sourceNotes.push("Marketplace belum terbaca");
        els.sourceStatus.textContent = USE_MOCK_DASHBOARD
          ? `${allRows.length.toLocaleString("id-ID")} baris terbaca (Mock: dashboard.json)`
          : `${allRows.length.toLocaleString("id-ID")} baris terbaca${sourceNotes.length ? ` (${sourceNotes.join(", ")})` : ""}`;
        applyLatestFallbacks();
      } catch (error) {
        console.warn(error);
        allRows = [];
        els.sourceStatus.textContent = `Data real belum berhasil terbaca: ${error.message}. Coba refresh beberapa saat lagi.`;
      }

      // Render hanya halaman aktif dulu, bukan semua sekaligus
      renderCurrentPage();

      // FASE 2: Load supporting sheets di background setelah dashboard tampil
      scheduleSupportDataLoad();
    }

    init();
  
    // ========== INTEGRATION HOOKS ==========
    function setupPageTargetBanners() {
        // This will be called when each page loads
        const activePage = document.querySelector('.page:not(.hidden)')?.id?.replace('-page', '') || 
                         window.activePage || 'dashboard';
        
        if (activePage === 'advertiser' || 
            activePage === 'cs' || activePage === 'crm') {
            
            // Get monthly target for active month
            const monthlyTarget = loadMonthlyTargetByMonth();
            
            // Calculate active revenue for this channel
            let activeRevenue = 0;
            
            // This should be calculated based on actual data for each channel
            // For now, we'll use a placeholder - you can implement actual calculation
            if (typeof updateChannelTargetBanner === 'function') {
                updateChannelTargetBanner(activePage, monthlyTarget, activeRevenue);
            }
            
            // Render budgeting proposal table if exists
            const proposalContainer = document.getElementById(activePage + 'ProposalTableBody');
            if (proposalContainer && typeof renderBudgetingProposalTable === 'function') {
                renderBudgetingProposalTable(activePage, '#' + activePage + 'ProposalTableBody');
            }
        }
    }
    
    // Hook into page navigation to update banners
    const originalSetupNavigation = window.setupNavigation;
    if (typeof originalSetupNavigation === 'function') {
        window.setupNavigation = function() {
            originalSetupNavigation();
            
            // Override page change to update banners
            document.querySelectorAll('.nav button').forEach(button => {
                const originalClick = button.onclick;
                if (originalClick) {
                    button.onclick = function(e) {
                        originalClick.call(this, e);
                        setTimeout(setupPageTargetBanners, 100);
                    };
                }
            });
        };
    }

      
