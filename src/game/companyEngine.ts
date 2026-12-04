import {
  ACQUISITION_TARGETS,
  BANKRUPTCY_LOSS_STREAK_LIMIT,
  buildCompanyProductFromTemplate,
  COMPANIES_FOR_SALE,
  COMPANY_PRESETS_BY_TRACK,
  createInitialFacilities,
  FACILITY_TEMPLATES,
  FLAGSHIP_PRODUCT_TEMPLATES,
  getCountryBusinessEconomics,
  getCredibilityCreditMultiplier,
  getCredibilityTier,
  getExchangeForCountry,
  getProductCatalogForTrack,
  IPO_CREDIBILITY_REQUIREMENT,
  IPO_PROFIT_YEARS_REQUIREMENT,
  IPO_VALUATION_REQUIREMENT_USD,
  MACRO_CYCLE_SPECS,
  MAX_CEO_YEARLY_ACTIONS,
  MAX_COMPANY_PRODUCTS,
  MIN_STARTUP_SEED_USD,
  MORALE_ACTIVITIES,
  PAY_TIER_LIST,
  PORTFOLIO_PRODUCT_CATALOG,
  PRODUCT_PRICING_TIERS,
  STARTUP_SECTORS,
  type StartupSectorSpec,
} from '../data/company';
import type {
  CompanyFacility,
  CompanyProduct,
  CompanyState,
  ConsultantProductAdvice,
  ConsultantReport,
  CorporateBankruptcySummary,
  CorporateDilemmaEvent,
  CorporateFiscalReport,
  EmployeePayTier,
  FacilityKind,
  LaunchedProductRecord,
  LifeState,
  LocalizedText,
  LogEntry,
  MacroEconomyCycle,
  MarketCycle,
  MoraleActivityId,
  ProductCategoryId,
  ProductLifecycleStage,
  ProductPricingTier,
} from '../types';
import {
  clampStat,
  getYearlyActionCount,
  makeId,
  withIncrementedYearlyAction,
} from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface CompanyActionOutcome {
  life: LifeState;
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative';
  cashDeltaPersonal?: number;
}

export function getPayTierConfig(tierId: EmployeePayTier) {
  return PAY_TIER_LIST.find((t) => t.id === tierId) ?? PAY_TIER_LIST[1];
}

export function getTotalFacilityCapacity(co: CompanyState): number {
  const facilities = co.facilities ?? [];
  if (facilities.length === 0) return Math.max(12_000, co.employees * 400);
  return facilities.reduce((sum, f) => sum + f.capacityUnits, 0);
}

export function getTotalFacilityStaffCap(co: CompanyState): number {
  const facilities = co.facilities ?? [];
  if (facilities.length === 0) return Math.max(60, co.employees + 30);
  return facilities.reduce((sum, f) => sum + f.staffCap, 0);
}

export function getTotalFacilityBookValue(co: CompanyState): number {
  return (co.facilities ?? []).reduce((sum, f) => sum + (f.owned ? f.bookValueUsd : 0), 0);
}

export function getTotalFacilityRent(co: CompanyState): number {
  return (co.facilities ?? []).reduce((sum, f) => sum + f.annualRentUsd, 0);
}

export function getMaxCorporateLoanUsd(co: CompanyState): {
  maxAdditionalUsd: number;
  aprPct: number | null;
  blocked: boolean;
} {
  const cred = clampStat(co.credibility ?? 55);
  const tier = getCredibilityTier(cred);
  const credMult = getCredibilityCreditMultiplier(cred);
  if (tier.loanAprPct === null || credMult <= 0 || cred < 30) {
    return { maxAdditionalUsd: 0, aprPct: null, blocked: true };
  }
  const equityBase = Math.max(250_000, co.valuation * 0.45 + Math.max(0, co.cashReserves));
  const totalLimit = Math.round(equityBase * Math.max(0.85, tier.maxLoanMultipleOfEquity) * credMult);
  const maxAdditionalUsd = Math.max(0, totalLimit - co.debt);
  return { maxAdditionalUsd, aprPct: tier.loanAprPct, blocked: false };
}

export function estimateCompanySaleValuationUsd(co: CompanyState): number {
  const cred = clampStat(co.credibility ?? 55);
  const credTier = getCredibilityTier(cred);
  const ebitda = Math.max(0, co.netProfit + Math.round(co.debt * 0.08));
  const bookFacilities = getTotalFacilityBookValue(co);
  const industryMult = 3.2 + Math.min(2.2, co.rndLevel * 0.25);
  const operatingVal = Math.max(
    bookFacilities,
    ebitda * industryMult + co.annualRevenue * 0.42
  );
  const grossVal = Math.round(operatingVal * credTier.valuationMultiplier + Math.max(0, co.cashReserves));
  return Math.max(0, grossVal - co.debt);
}

export function ensureCompanyHydrated(co: CompanyState, countryCode: string): CompanyState {
  const credibility = clampStat(
    typeof co.credibility === 'number' && Number.isFinite(co.credibility)
      ? co.credibility
      : Math.round((co.brandReputation + co.boardApproval) * 0.45)
  );
  const consecutiveLossYears =
    typeof co.consecutiveLossYears === 'number' && Number.isFinite(co.consecutiveLossYears)
      ? Math.max(0, Math.min(BANKRUPTCY_LOSS_STREAK_LIMIT, Math.floor(co.consecutiveLossYears)))
      : 0;
  const macroCycle: MacroEconomyCycle =
    co.macroCycle === 'expansion' ||
    co.macroCycle === 'stable' ||
    co.macroCycle === 'high_inflation' ||
    co.macroCycle === 'recession'
      ? co.macroCycle
      : co.marketCycle === 'bull'
      ? 'expansion'
      : co.marketCycle === 'recession'
      ? 'recession'
      : 'stable';
  const employeeCompetence = clampStat(
    typeof co.employeeCompetence === 'number' && Number.isFinite(co.employeeCompetence)
      ? co.employeeCompetence
      : 62
  );

  let products = Array.isArray(co.products) ? co.products : [];
  if (products.length === 0) {
    const catalog = getProductCatalogForTrack(co.trackId);
    const tpl1 = catalog[0];
    const tpl2 = catalog[1];
    const targetRev = Math.max(250_000, co.annualRevenue);
    const units1 = Math.max(
      200,
      Math.round((targetRev * 0.62) / Math.max(10, tpl1.marketBasePriceUsd))
    );
    const firstProd = buildCompanyProductFromTemplate(tpl1, units1, credibility);
    products = [firstProd];
    if (tpl2 && targetRev >= 900_000) {
      const units2 = Math.max(
        180,
        Math.round((targetRev * 0.38) / Math.max(10, tpl2.marketBasePriceUsd))
      );
      products.push(buildCompanyProductFromTemplate(tpl2, units2, credibility));
    }
  }

  let facilities = Array.isArray(co.facilities) ? co.facilities : [];
  if (facilities.length === 0) {
    const totalProdUnits = products.reduce((sum, p) => sum + (p.retired ? 0 : p.productionUnits), 0);
    facilities = createInitialFacilities(
      co.employees,
      countryCode,
      Math.max(8_000, Math.round(totalProdUnits * 1.4))
    );
  }

  return {
    ...co,
    credibility,
    consecutiveLossYears,
    macroCycle,
    employeeCompetence,
    products,
    facilities,
    lastFiscalReport: co.lastFiscalReport ?? null,
    consultantReport: co.consultantReport ?? null,
    consultantUsedThisYear: Boolean(co.consultantUsedThisYear),
    auditUsedThisYear: Boolean(co.auditUsedThisYear),
    moraleActivityUsedThisYear: Boolean(co.moraleActivityUsedThisYear),
    loanBorrowedThisYear: Boolean(co.loanBorrowedThisYear),
  };
}

export function createInitialCompanyForCeo(
  life: LifeState,
  trackId: string,
  startingCeoSalary: number
): CompanyState {
  const preset = COMPANY_PRESETS_BY_TRACK[trackId] ?? COMPANY_PRESETS_BY_TRACK.finance;
  const exchangeName = getExchangeForCountry(life.countryCode);
  const ticker = life.countryCode === 'VN' ? `${preset.tickerBase}N` : preset.tickerBase;
  const econ = getCountryBusinessEconomics(life.countryCode);
  const initialRevenue = Math.round(2_400_000 * econ.marketDemandScale);
  const initialEmployees = 42;
  const tier = PAY_TIER_LIST.find((p) => p.id === 'competitive')!;
  const initialCredibility = clampStat(life.personalCredibility ?? 62);
  const initialExpenses = Math.round(
    initialEmployees * tier.avgSalaryUsd * econ.wageMultiplier +
      initialRevenue * 0.42 +
      startingCeoSalary
  );

  const baseCompany: CompanyState = {
    id: makeId('co'),
    name: preset.name,
    sector: preset.sector,
    trackId,
    foundedAge: life.age,
    valuation: Math.round(4_200_000 * econ.marketDemandScale),
    annualRevenue: initialRevenue,
    operatingExpenses: initialExpenses,
    netProfit: initialRevenue - initialExpenses,
    cashReserves: Math.round(1_200_000 * econ.marketDemandScale),
    debt: 0,
    marketSharePct: 3.2,
    employeeMorale: 74,
    employeeCompetence: 66,
    brandReputation: 64,
    boardApproval: 76,
    credibility: initialCredibility,
    consecutiveLossYears: 0,
    macroCycle: 'stable',
    employees: initialEmployees,
    payTier: 'competitive',
    ceoSalary: startingCeoSalary,
    ceoBonusPct: 10,
    dividendPayoutPct: 15,
    rndLevel: 1,
    consecutiveProfitYears: 0,
    acquiredIds: [],
    marketCycle: 'sideways',
    isPublic: false,
    exchangeName,
    ticker,
    stockPrice: 4.2,
    prevStockPrice: 4.2,
    totalShares: 1_000_000,
    ceoOwnershipPct: 0.6,
    ipoYearAge: null,
    yearlyActionsUsed: 0,
    launchedProducts: [],
  };

  return ensureCompanyHydrated(baseCompany, life.countryCode);
}

function nextMacroCycle(current: MacroEconomyCycle, rng: () => number): MacroEconomyCycle {
  const r = rng();
  // Low roll (< 0.18) consistently triggers recession so deterministic stress tests remain reliable
  if (r < 0.18) return 'recession';
  if (r < 0.36) return 'high_inflation';
  if (r < 0.72) return current === 'recession' ? 'stable' : 'stable';
  return 'expansion';
}

function advanceProductLifecycle(
  stage: ProductLifecycleStage,
  yearsActive: number
): ProductLifecycleStage {
  if (yearsActive <= 1) return 'launch';
  if (yearsActive <= 4) return 'growth';
  if (yearsActive <= 8) return 'mature';
  return 'declining';
}

function computeProductDemandUnits(
  product: CompanyProduct,
  co: CompanyState,
  macro: MacroEconomyCycle,
  countryCode: string,
  morale: number,
  competence: number,
  credibility: number
): { demandUnits: number; effectiveDemandPct: number; optimalMinPrice: number; optimalMaxPrice: number } {
  const econ = getCountryBusinessEconomics(countryCode);
  const macroSpec = MACRO_CYCLE_SPECS[macro];
  const credTier = getCredibilityTier(credibility);
  const tpl = PORTFOLIO_PRODUCT_CATALOG.find((p) => p.templateId === product.templateId);
  const baseMarketCap = tpl ? tpl.marketCapUnits : Math.max(4_000, product.productionUnits * 2);

  // Scale ceiling modestly for M&A & large buyouts while still enforcing real market saturation
  const enterpriseScale = Math.max(
    1,
    Math.min(45, Math.sqrt(Math.max(1, co.annualRevenue / 1_600_000)) * (1 + co.acquiredIds.length * 0.22))
  );
  const saturationCap = Math.round(
    baseMarketCap * econ.marketDemandScale * enterpriseScale * (1 + Math.min(0.6, co.rndLevel * 0.08))
  );

  const lifecycleFactor =
    product.lifecycleStage === 'launch'
      ? 0.88
      : product.lifecycleStage === 'growth'
      ? 1.08
      : product.lifecycleStage === 'mature'
      ? 0.94
      : 0.66;

  // Price elasticity: overpricing aggressively collapses volume; underpricing lifts volume with diminishing returns
  const priceRatio = product.unitPriceUsd / Math.max(1, product.marketBasePriceUsd);
  let priceFactor = 1.0;
  if (priceRatio > 1.04) {
    priceFactor = Math.max(0.06, Math.pow(1 / priceRatio, 2.55));
  } else if (priceRatio < 0.96) {
    priceFactor = 1 + Math.min(0.42, (1 - priceRatio) * 1.15);
  }

  const qualityFactor = 0.62 + (product.quality / 100) * 0.52;
  const competitionHeadwind = Math.max(0.38, 1.18 - (product.competition / 100) * 0.62);
  const staffExecutionFactor = 0.8 + ((morale * 0.45 + competence * 0.55) / 100) * 0.34;
  const marketingRatio =
    product.marketingBudgetUsd /
    Math.max(15_000, product.marketBasePriceUsd * Math.max(200, product.productionUnits) * 0.1);
  // Diminishing returns on marketing
  const marketingFactor = 0.86 + Math.min(0.32, Math.log1p(Math.max(0, marketingRatio)) * 0.22);

  const rawDemandPct = Math.max(
    8,
    Math.min(
      100,
      Math.round(
        product.demand *
          lifecycleFactor *
          macroSpec.demandMultiplier *
          credTier.demandMultiplier *
          qualityFactor *
          competitionHeadwind
      )
    )
  );

  const demandUnits = Math.max(
    0,
    Math.min(
      saturationCap,
      Math.round(
        saturationCap *
          (product.demand / 100) *
          0.62 *
          lifecycleFactor *
          macroSpec.demandMultiplier *
          credTier.demandMultiplier *
          qualityFactor *
          competitionHeadwind *
          staffExecutionFactor *
          marketingFactor *
          priceFactor
      )
    )
  );

  const optimalMinPrice = Math.max(5, Math.round(product.marketBasePriceUsd * (0.9 + (product.quality - 65) * 0.002)));
  const optimalMaxPrice = Math.max(
    optimalMinPrice + 2,
    Math.round(product.marketBasePriceUsd * (1.08 + (product.quality - 65) * 0.0035))
  );

  return { demandUnits, effectiveDemandPct: rawDemandPct, optimalMinPrice, optimalMaxPrice };
}

function maybeGenerateCorporateDilemma(
  co: CompanyState,
  hasBargainSupplier: boolean,
  rng: () => number
): CorporateDilemmaEvent | null {
  const triggerChance = hasBargainSupplier ? 0.34 : 0.22;
  if (rng() > triggerChance) return null;

  const roll = rng();
  const scaleCash = Math.max(35_000, Math.round(co.annualRevenue * 0.08));

  if (hasBargainSupplier || roll < 0.18) {
    const recallCost = Math.max(45_000, Math.round(co.annualRevenue * 0.11));
    return {
      id: makeId('dilemma'),
      scenarioId: 'product_flaw_recall',
      icon: 'productRecall',
      title: { en: 'Quality Inspection Alert: Viral Product Flaw', vi: 'Cảnh báo Chất lượng: Lỗi Sản phẩm Lan truyền' },
      prompt: {
        en: `Independent reviewers uncovered a defect in a recent batch from ${co.name.en}. Issuing a voluntary recall hurts short-term cash but protects corporate credibility; covering it up risks regulatory sanctions.`,
        vi: `Kiểm định độc lập phát hiện lỗi kỹ thuật trên lô hàng gần đây của ${co.name.vi}. Thu hồi tự nguyện sẽ tốn chi phí trước mắt nhưng bảo vệ Tín nhiệm doanh nghiệp; che giấu có thể dẫn đến kiện tụng và phạt nặng.`,
      },
      choices: [
        {
          id: 'voluntary_recall',
          label: { en: 'Issue Voluntary Recall & Refund Buyers', vi: 'Thu hồi Tự nguyện & Hoàn tiền Khách hàng' },
          costUsd: recallCost,
          hint: { en: 'Protects Credibility & Brand', vi: 'Bảo vệ Tín nhiệm & Thương hiệu' },
        },
        {
          id: 'quiet_patch',
          label: { en: 'Quietly Replace Defective Units Only', vi: 'Âm thầm Đổi trả Riêng các Lô Lỗi' },
          costUsd: Math.round(recallCost * 0.4),
          hint: { en: 'Moderate risk if media escalates', vi: 'Rủi ro trung bình nếu truyền thông phanh phui' },
        },
        {
          id: 'cover_up',
          label: { en: 'Deny Defect & Suppress Reports', vi: 'Phủ nhận Lỗi & Bưng bít Thông tin' },
          costUsd: 0,
          hint: { en: 'High risk of scandal & Credibility crash', vi: 'Nguy cơ bê bối lớn và sụt mạnh Tín nhiệm' },
        },
      ],
    };
  }

  if (roll < 0.35) {
    const bridgeCost = Math.max(30_000, Math.round(scaleCash * 0.85));
    return {
      id: makeId('dilemma'),
      scenarioId: 'supplier_bankruptcy',
      icon: 'supplierNetwork',
      title: { en: 'Key Supplier Insolvency Disruption', vi: 'Đứt gãy Nguồn cung: Đối tác Phá sản' },
      prompt: {
        en: 'One of your primary component suppliers filed for insolvency overnight, threatening next quarter’s shipments unless you secure emergency air-freight stock.',
        vi: 'Một nhà cung ứng linh kiện chính vừa nộp đơn phá sản đột ngột, đe dọa lịch giao hàng quý tới nếu công ty không nhập hàng khẩn cấp.',
      },
      choices: [
        {
          id: 'emergency_airfreight',
          label: { en: 'Pay Emergency Expedited Logistics', vi: 'Chi Phí Vận tải Khẩn cấp Giữ Tiến độ' },
          costUsd: bridgeCost,
          hint: { en: 'Maintains delivery reliability & Credibility', vi: 'Giữ vững uy tín giao hàng và Tín nhiệm' },
        },
        {
          id: 'delay_shipments',
          label: { en: 'Delay Customer Deliveries 60 Days', vi: 'Hoãn Giao hàng 60 Ngày để Tiết kiệm' },
          costUsd: 0,
          hint: { en: 'Saves cash but lowers Credibility & demand', vi: 'Giữ tiền mặt nhưng giảm Tín nhiệm và nhu cầu' },
        },
      ],
    };
  }

  if (roll < 0.52) {
    const settlementCost = Math.max(25_000, Math.round(co.employees * 1_650));
    return {
      id: makeId('dilemma'),
      scenarioId: 'worker_union_demand',
      icon: 'facilitiesPayroll',
      title: { en: 'Workforce Bargaining & Overtime Dispute', vi: 'Tranh chấp Phúc lợi & Giờ làm Nhân sự' },
      prompt: {
        en: `Staff representatives at ${co.name.en} submitted a formal petition demanding improved overtime stipends and safety upgrades across facilities.`,
        vi: `Đại diện người lao động tại ${co.name.vi} gửi kiến nghị chính thức yêu cầu cải thiện phụ cấp tăng ca và tiêu chuẩn an toàn làm việc.`,
      },
      choices: [
        {
          id: 'approve_package',
          label: { en: 'Approve Welfare & Safety Stipend', vi: 'Chấp thuận Gói Phúc lợi & An toàn' },
          costUsd: settlementCost,
          hint: { en: 'Boosts Morale, Competence & Credibility', vi: 'Tăng Tinh thần, Năng lực & Tín nhiệm' },
        },
        {
          id: 'negotiate_half',
          label: { en: 'Negotiate Compromise Package', vi: 'Đàm phán Gói Thỏa hiệp Trung dung' },
          costUsd: Math.round(settlementCost * 0.45),
          hint: { en: 'Balanced cost and steady morale', vi: 'Cân bằng chi phí và giữ ổn định nội bộ' },
        },
        {
          id: 'reject_union',
          label: { en: 'Reject Demands Firmly', vi: 'Từ chối Kiến nghị Cứng rắn' },
          costUsd: 0,
          hint: { en: 'Risks walkouts & Morale drop', vi: 'Nguy cơ đình công và sụt giảm Tinh thần' },
        },
      ],
    };
  }

  if (roll < 0.68) {
    const buyoutOffer = Math.max(
      250_000,
      Math.round(estimateCompanySaleValuationUsd(co) * (1.12 + rng() * 0.14))
    );
    return {
      id: makeId('dilemma'),
      scenarioId: 'rival_acquisition_offer',
      icon: 'acquisition',
      title: { en: 'Unsolicited Rival Acquisition Bid', vi: 'Đề nghị Mua lại từ Tập đoàn Đối thủ' },
      prompt: {
        en: `A regional conglomerate has approached your board with an all-cash acquisition bid for ${co.name.en}. You may accept and cash out cleanly, or reject to stay independent.`,
        vi: `Một tập đoàn cùng ngành gửi đề nghị mua lại toàn bộ ${co.name.vi} bằng tiền mặt. Bạn có thể chấp nhận để thoái vốn an toàn hoặc từ chối để giữ quyền tự chủ.`,
      },
      offerAmountUsd: buyoutOffer,
      choices: [
        {
          id: 'accept_buyout',
          label: { en: 'Accept Buyout & Exit Cleanly', vi: 'Chấp thuận Bán Công ty & Thoái vốn' },
          costUsd: buyoutOffer,
          hint: { en: 'Proceeds deposited after capital gains tax', vi: 'Tiền bán sau thuế chuyển vào ví cá nhân' },
        },
        {
          id: 'reject_buyout',
          label: { en: 'Reject Bid & Stay Independent', vi: 'Từ chối Đề nghị & Tiếp tục Điều hành' },
          costUsd: 0,
          hint: { en: 'Signals confidence (+Credibility)', vi: 'Khẳng định vị thế độc lập (+Tín nhiệm)' },
        },
      ],
    };
  }

  if (roll < 0.84) {
    const auditAdjust = Math.max(28_000, Math.round(scaleCash * 0.75));
    return {
      id: makeId('dilemma'),
      scenarioId: 'tax_audit',
      icon: 'corporateLoanDebt',
      title: { en: 'National Revenue Service Tax Audit', vi: 'Thanh tra Thuế Doanh nghiệp Định kỳ' },
      prompt: {
        en: 'Tax inspectors flagged discrepancies in prior depreciation deductions and requested either immediate voluntary reconciliation or formal contested hearings.',
        vi: 'Cơ quan thuế phát hiện chênh lệch trong hồ sơ khấu hao tài sản và yêu cầu đối soát nộp bổ sung hoặc giải trình pháp lý chính thức.',
      },
      choices: [
        {
          id: 'full_compliance',
          label: { en: 'Cooperate & Settle Tax Assessment', vi: 'Hợp tác Minh bạch & Nộp Bổ sung Thuế' },
          costUsd: auditAdjust,
          hint: { en: 'Clean record & +Credibility', vi: 'Hồ sơ sạch và tăng Tín nhiệm' },
        },
        {
          id: 'contest_legal',
          label: { en: 'Hire Tax Counsel to Contest Claim', vi: 'Thuê Luật sư Thuế Kháng nghị' },
          costUsd: Math.round(auditAdjust * 0.35),
          hint: { en: '55% chance to waive assessment', vi: '55% cơ hội được miễn giảm khoản truy thu' },
        },
      ],
    };
  }

  const fineUsd = Math.max(30_000, Math.round(scaleCash * 0.8));
  return {
    id: makeId('dilemma'),
    scenarioId: 'regulatory_fine',
    icon: 'corpCredibility',
    title: { en: 'Industry Compliance & Standards Review', vi: 'Kiểm tra Tuân thủ Tiêu chuẩn Ngành' },
    prompt: {
      en: 'Regulators updated environmental and data-governance rules affecting your sector. Upgrading compliance systems now prevents penalties later.',
      vi: 'Cơ quan quản lý ban hành tiêu chuẩn mới về dữ liệu và môi trường cho ngành của bạn. Nâng cấp hệ thống tuân thủ ngay giúp tránh án phạt về sau.',
    },
    choices: [
      {
        id: 'upgrade_compliance',
        label: { en: 'Upgrade Compliance Infrastructure', vi: 'Đầu tư Nâng cấp Hệ thống Tuân thủ' },
        costUsd: fineUsd,
        hint: { en: 'Boosts Credibility & Board Approval', vi: 'Tăng Tín nhiệm & Ủng hộ HĐQT' },
      },
      {
        id: 'pay_minimum_fine',
        label: { en: 'Pay Administrative Fine & Defer', vi: 'Nộp Phạt Hành chính & Trì hoãn' },
        costUsd: Math.round(fineUsd * 0.55),
        hint: { en: 'Lower immediate cost, -Credibility', vi: 'Giảm chi trước mắt nhưng mất Tín nhiệm' },
      },
    ],
  };
}

export function simulateCompanyYear(
  life: LifeState,
  rng = Math.random
): {
  company: CompanyState | null;
  personalDividendUsd: number;
  personalBonusUsd: number;
  oustedOrBankrupt: boolean;
  fiscalReport: CorporateFiscalReport | null;
  bankruptcySummary: CorporateBankruptcySummary | null;
  corporateDilemma: CorporateDilemmaEvent | null;
  logs: Omit<LogEntry, 'id' | 'age'>[];
} {
  if (!life.company || !life.career || life.career.retired || !life.career.isCeo) {
    return {
      company: life.company,
      personalDividendUsd: 0,
      personalBonusUsd: 0,
      oustedOrBankrupt: false,
      fiscalReport: null,
      bankruptcySummary: null,
      corporateDilemma: null,
      logs: [],
    };
  }

  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const econ = getCountryBusinessEconomics(life.countryCode);
  const logs: Omit<LogEntry, 'id' | 'age'>[] = [];
  const tier = getPayTierConfig(co.payTier);

  const credBefore = clampStat(co.credibility ?? 55);
  let credibility = credBefore;
  let morale = clampStat(co.employeeMorale + tier.moraleDeltaPerYear);
  let competence = clampStat((co.employeeCompetence ?? 62) + (co.payTier === 'top_talent' ? 3 : co.payTier === 'below_market' ? -3 : 1));
  let reputation = co.brandReputation;
  let boardApproval = co.boardApproval;
  let employees = co.employees;

  // Macro cycle shift
  const nextMacro = nextMacroCycle(co.macroCycle ?? 'stable', rng);
  const macroSpec = MACRO_CYCLE_SPECS[nextMacro];
  const nextMarketCycle: MarketCycle =
    nextMacro === 'expansion' ? 'bull' : nextMacro === 'recession' ? 'recession' : 'sideways';

  // Underpaying staff walkout risk
  let strikeOutputFactor = 1.0;
  if (co.payTier === 'below_market' && rng() < 0.35) {
    strikeOutputFactor = 0.82;
    employees = Math.max(8, Math.round(employees * 0.9));
    reputation = clampStat(reputation - 6);
    morale = clampStat(morale - 8);
    credibility = clampStat(credibility - 5);
    logs.push({
      text: {
        en: `${co.name.en} suffered staff walkouts over below-market wages, reducing annual output.`,
        vi: `${co.name.vi} đối mặt làn sóng nghỉ việc do mức lương thấp, làm sụt giảm sản lượng năm.`,
      },
      tone: 'negative',
      icon: 'facilitiesPayroll',
    });
  }

  // Simulate each active product with real upfront COGS, saturation cap, and unsold inventory write-off
  const totalFacilityCapacity = getTotalFacilityCapacity(co);
  let remainingCapacity = Math.round(totalFacilityCapacity * strikeOutputFactor);
  let totalUnitsProduced = 0;
  let totalUnitsSold = 0;
  let grossRevenueUsd = 0;
  let totalCogsUsd = 0;
  let totalWriteOffUsd = 0;
  let totalMarketingUsd = 0;
  let recallPenaltyUsd = 0;
  let hasBargainSupplier = false;

  const updatedProducts: CompanyProduct[] = (co.products ?? []).map((prod) => {
    if (prod.retired) return prod;
    const supplier =
      prod.suppliers.find((s) => s.id === prod.supplierId) ?? prod.suppliers[0];
    if (supplier.tier === 'bargain') hasBargainSupplier = true;

    const produced = Math.max(0, Math.min(prod.productionUnits, remainingCapacity));
    remainingCapacity = Math.max(0, remainingCapacity - produced);

    const { demandUnits } = computeProductDemandUnits(
      prod,
      co,
      nextMacro,
      life.countryCode,
      morale,
      competence,
      credibility
    );

    // Slight annual market volatility (±8%)
    const jitter = 0.92 + rng() * 0.16;
    const finalDemandUnits = Math.max(0, Math.round(demandUnits * jitter));
    const sold = Math.min(produced, finalDemandUnits);
    const unsold = Math.max(0, produced - sold);

    const effectiveUnitCost = Math.max(1, Math.round(supplier.unitCostUsd * macroSpec.supplierCostMultiplier));
    const prodCogs = produced * effectiveUnitCost;
    const prodRevenue = sold * prod.unitPriceUsd;
    const writeOff = Math.round(unsold * effectiveUnitCost * (prod.perishableDecayPct / 100));

    totalUnitsProduced += produced;
    totalUnitsSold += sold;
    grossRevenueUsd += prodRevenue;
    totalCogsUsd += prodCogs;
    totalWriteOffUsd += writeOff;
    totalMarketingUsd += prod.marketingBudgetUsd;

    // Supplier defective batch risk
    if (produced > 0 && supplier.defectRiskPct >= 15 && rng() * 100 < supplier.defectRiskPct * 0.65) {
      const defectCost = Math.round(prodRevenue * 0.12 + 22_000);
      recallPenaltyUsd += defectCost;
      credibility = clampStat(credibility - 9);
      reputation = clampStat(reputation - 7);
      logs.push({
        text: {
          en: `Defective batch from low-cost supplier on ${prod.name.en} triggered refunds and damaged Corporate Credibility.`,
          vi: `Lô hàng kém chất lượng từ nhà cung cấp giá rẻ cho ${prod.name.vi} gây bồi thường và làm giảm Tín nhiệm doanh nghiệp.`,
        },
        tone: 'negative',
        icon: 'productRecall',
      });
    }

    // Evolve product lifecycle, demand, competition & quality for next year
    const nextYears = prod.yearsActive + 1;
    const nextLifecycle = advanceProductLifecycle(prod.lifecycleStage, nextYears);
    const rivalPressure = rng() < 0.25 ? 5 : rng() < 0.55 ? 2 : -1;
    const nextCompetition = clampStat(prod.competition + rivalPressure);
    const demandDrift =
      nextLifecycle === 'declining'
        ? -6
        : nextLifecycle === 'mature'
        ? -2
        : nextLifecycle === 'growth'
        ? 2
        : 3;
    const nextDemand = Math.max(18, Math.min(96, Math.round(prod.demand + demandDrift + (rng() * 8 - 4))));
    const nextQuality = clampStat(
      Math.round(supplier.quality * 0.72 + competence * 0.18 + Math.min(18, co.rndLevel * 2.5))
    );

    return {
      ...prod,
      yearsActive: nextYears,
      lifecycleStage: nextLifecycle,
      competition: nextCompetition,
      demand: nextDemand,
      quality: nextQuality,
      lastUnitsProduced: produced,
      lastUnitsSold: sold,
      lastRevenueUsd: prodRevenue,
      lastCogsUsd: prodCogs,
      lastWriteOffUsd: writeOff,
    };
  });

  // Operating Expenses (realistic, scaled by country wage/rent tiers)
  const payrollUsd = Math.round(employees * tier.avgSalaryUsd * econ.wageMultiplier * 1.18);
  const facilityOverheadUsd = getTotalFacilityRent(co);
  const rndMaintenanceUsd = Math.round(co.rndLevel * 38_000 * econ.facilityCostMultiplier);
  const credTierNow = getCredibilityTier(credibility);
  const effectiveDebtApr = credTierNow.loanAprPct !== null ? credTierNow.loanAprPct / 100 : 0.28;
  const debtInterestUsd = Math.round(co.debt * effectiveDebtApr);
  const inventoryHandlingCostUsd = Math.round(totalWriteOffUsd * 0.18);

  const totalOperatingExpenses =
    totalCogsUsd +
    inventoryHandlingCostUsd +
    recallPenaltyUsd +
    payrollUsd +
    facilityOverheadUsd +
    totalMarketingUsd +
    rndMaintenanceUsd +
    co.ceoSalary +
    debtInterestUsd;

  const preTaxProfitUsd = grossRevenueUsd - totalOperatingExpenses;
  const corporateTaxUsd =
    preTaxProfitUsd > 0 ? Math.round(preTaxProfitUsd * econ.corporateTaxRate) : 0;
  const netProfitUsd = preTaxProfitUsd - corporateTaxUsd;

  let nextCash = Math.round(co.cashReserves + netProfitUsd);
  let nextProfitYears = netProfitUsd > 0 ? co.consecutiveProfitYears + 1 : 0;
  let nextLossYears = netProfitUsd <= 0 ? (co.consecutiveLossYears ?? 0) + 1 : 0;

  // Personal Bonus (taxed personally, deducted from company treasury only if profitable)
  let personalBonusUsd = 0;
  if (netProfitUsd > 0 && co.ceoBonusPct > 0 && nextCash > 80_000) {
    const rawBonus = Math.round(co.ceoSalary * (co.ceoBonusPct / 100));
    const grossBonus = Math.min(rawBonus, Math.round(netProfitUsd * 0.28));
    if (grossBonus > 0) {
      nextCash -= grossBonus;
      // 22% personal executive bonus tax
      personalBonusUsd = Math.round(grossBonus * 0.78);
    }
  }

  // Excessive CEO compensation or losses penalize Board Approval, Morale & Credibility
  const lavishPay = co.ceoSalary >= 600_000 || co.ceoBonusPct >= 30 || co.ceoSalary > Math.max(300_000, grossRevenueUsd * 0.14);
  if (netProfitUsd <= 0 && lavishPay) {
    boardApproval = clampStat(boardApproval - 16);
    morale = clampStat(morale - 9);
    credibility = clampStat(credibility - 15);
    logs.push({
      text: {
        en: 'The Board and creditors condemned excessive CEO pay amid annual operating losses.',
        vi: 'HĐQT và các chủ nợ chỉ trích mức lương thưởng CEO quá cao trong lúc doanh nghiệp thua lỗ.',
      },
      tone: 'negative',
      icon: 'hrPayroll',
    });
  } else if (netProfitUsd <= 0) {
    boardApproval = clampStat(boardApproval - 7);
    const credLoss = nextLossYears >= 3 ? 16 : 11;
    credibility = clampStat(credibility - credLoss);
    logs.push({
      text: {
        en: `Fiscal loss recorded! Unprofitable Streak: ${nextLossYears} / ${BANKRUPTCY_LOSS_STREAK_LIMIT} Years (Credibility -${credLoss}%).`,
        vi: `Doanh nghiệp ghi nhận lỗ năm! Chuỗi thua lỗ: ${nextLossYears} / ${BANKRUPTCY_LOSS_STREAK_LIMIT} năm (Tín nhiệm -${credLoss}%).`,
      },
      tone: 'negative',
      icon: 'bankruptcyAlert',
    });
  } else {
    boardApproval = clampStat(boardApproval + 4);
    const margin = netProfitUsd / Math.max(1, grossRevenueUsd);
    const credGain = margin >= 0.14 ? 7 : 5;
    credibility = clampStat(credibility + credGain);
    reputation = clampStat(reputation + 2);
  }

  // High unsold inventory warning
  if (totalUnitsProduced > 0 && totalUnitsSold < totalUnitsProduced * 0.72) {
    logs.push({
      text: {
        en: `Overproduction alert: ${(totalUnitsProduced - totalUnitsSold).toLocaleString()} unsold units were written off at year-end.`,
        vi: `Cảnh báo tồn kho: ${(totalUnitsProduced - totalUnitsSold).toLocaleString()} sản phẩm tồn kho đã bị khấu hao cuối năm.`,
      },
      tone: 'negative',
      icon: 'productPortfolio',
    });
  }

  // Automatic annual dividend payout for public companies (with 20% personal dividend tax)
  let personalDividendUsd = 0;
  if (co.isPublic && netProfitUsd > 0 && co.dividendPayoutPct > 0 && nextCash > netProfitUsd + 250_000) {
    const totalDiv = Math.round(netProfitUsd * (co.dividendPayoutPct / 100));
    if (totalDiv > 0 && nextCash - totalDiv >= 250_000) {
      nextCash -= totalDiv;
      personalDividendUsd = Math.round(totalDiv * co.ceoOwnershipPct * 0.8);
      if (personalDividendUsd > 0) {
        logs.push({
          text: {
            en: `${co.ticker} distributed annual shareholder dividends (your net after-tax share):`,
            vi: `Cổ phiếu ${co.ticker} chi trả cổ tức năm (phần thực nhận sau thuế của bạn):`,
          },
          tone: 'positive',
          icon: 'dividend',
          amountUsd: personalDividendUsd,
        });
      }
    }
  }

  // Realistic EBITDA-grounded Valuation & Stock Price (anti-infinite-wealth)
  const credTierAfter = getCredibilityTier(credibility);
  const ebitda = Math.max(0, preTaxProfitUsd + debtInterestUsd);
  const bookFacilities = getTotalFacilityBookValue(co);
  const industryMultiple = 3.2 + Math.min(2.2, co.rndLevel * 0.25);
  const nextValuation = Math.max(
    120_000,
    Math.round(
      Math.max(bookFacilities, ebitda * industryMultiple + grossRevenueUsd * 0.45) *
        credTierAfter.valuationMultiplier +
        Math.max(0, nextCash) -
        co.debt
    )
  );

  const prevPrice = co.stockPrice;
  let nextStockPrice = prevPrice;
  if (co.isPublic) {
    const revGrowthPct = Math.max(
      -0.35,
      Math.min(0.35, (grossRevenueUsd - co.annualRevenue) / Math.max(1, co.annualRevenue))
    );
    const marginPct = Math.max(-0.35, Math.min(0.35, netProfitUsd / Math.max(1, grossRevenueUsd)));
    const momentum =
      1 +
      revGrowthPct * 0.55 +
      marginPct * 0.45 +
      (nextMacro === 'expansion' ? 0.06 : nextMacro === 'recession' ? -0.12 : 0);
    const fundamentalTarget = nextValuation / Math.max(1, co.totalShares);
    nextStockPrice = Math.max(
      0.5,
      Number((prevPrice * momentum * 0.5 + fundamentalTarget * 0.5).toFixed(2))
    );
  } else {
    nextStockPrice = Math.max(0.5, Number((nextValuation / Math.max(1, co.totalShares)).toFixed(2)));
  }

  const headlineNote: LocalizedText =
    netProfitUsd > 0
      ? {
          en: `Profitable fiscal year under ${macroSpec.label.en}. Credibility rose to ${credibility}%.`,
          vi: `Năm tài chính có lãi trong bối cảnh ${macroSpec.label.vi}. Tín nhiệm đạt ${credibility}%.`,
        }
      : {
          en: `Operating loss recorded (${nextLossYears}/${BANKRUPTCY_LOSS_STREAK_LIMIT} consecutive loss years). Trim output, adjust pricing, or cut fixed costs.`,
          vi: `Ghi nhận lỗ hoạt động (${nextLossYears}/${BANKRUPTCY_LOSS_STREAK_LIMIT} năm thua lỗ liên tiếp). Cần giảm sản lượng, điều chỉnh giá hoặc cắt định phí.`,
        };

  const fiscalReport: CorporateFiscalReport = {
    yearAge: life.age,
    companyName: co.name,
    macroCycle: nextMacro,
    unitsProduced: totalUnitsProduced,
    unitsSold: totalUnitsSold,
    unsoldWriteOffUsd: totalWriteOffUsd,
    grossRevenueUsd,
    cogsUsd: totalCogsUsd,
    payrollUsd,
    facilityOverheadUsd,
    marketingUsd: totalMarketingUsd,
    rndMaintenanceUsd,
    debtInterestUsd,
    corporateTaxUsd,
    netProfitUsd,
    cashReservesAfterUsd: nextCash,
    consecutiveLossYears: nextLossYears,
    credibilityBefore: credBefore,
    credibilityAfter: credibility,
    headlineNote,
  };

  // Check Mandatory 5-Year Consecutive Loss Bankruptcy OR Unpayable Insolvency
  const triggeredByStreak = nextLossYears >= BANKRUPTCY_LOSS_STREAK_LIMIT;
  const triggeredByInsolvency =
    nextCash < -Math.max(1_800_000, grossRevenueUsd * 0.9) &&
    co.debt > Math.max(2_000_000, grossRevenueUsd * 1.25);

  if (triggeredByStreak || triggeredByInsolvency) {
    const fireSalePct = 0.32 + rng() * 0.13; // 32% - 45% distressed liquidation
    const inventoryBook = Math.round(totalCogsUsd * 0.15);
    const liquidationProceedsUsd = Math.round((bookFacilities + inventoryBook) * fireSalePct);
    const severanceAndPayables = Math.round(payrollUsd * 0.4 + facilityOverheadUsd * 0.5);
    const totalLiabilitiesUsd =
      co.debt + Math.max(0, -nextCash) + severanceAndPayables;
    const rawDeficiency = Math.max(
      Math.round(Math.max(150_000, co.valuation * 0.25)),
      totalLiabilitiesUsd - liquidationProceedsUsd
    );
    const personalCashSeizedUsd = Math.min(Math.max(0, life.cash), rawDeficiency);
    const remainingDeficiency = Math.max(0, rawDeficiency - personalCashSeizedUsd);
    // Ensure bankruptcy always leaves meaningful debt penalty unless personal cash covered huge deficiency cleanly
    const statutoryPenalty =
      remainingDeficiency > 0
        ? remainingDeficiency
        : Math.round(rawDeficiency * 0.25);
    const popularityDrop = 45 + Math.round(rng() * 22);
    const spouse = life.relationships.find((r) => r.role === 'spouse' && r.alive);
    const divorced = Boolean(spouse && spouse.relationship < 65);

    const bankruptcySummary: CorporateBankruptcySummary = {
      yearAge: life.age,
      companyName: co.name,
      reason: triggeredByStreak ? 'five_loss_years' : 'insolvency',
      liquidationProceedsUsd,
      totalLiabilitiesUsd,
      personalCashSeizedUsd,
      unpaidDebtCarriedUsd: statutoryPenalty,
      popularityDrop,
      banUntilAge: life.age + BANKRUPTCY_LOSS_STREAK_LIMIT,
      divorced,
    };

    logs.push({
      text: {
        en: triggeredByStreak
          ? `BANKRUPTCY DECLARED: ${co.name.en} collapsed after ${BANKRUPTCY_LOSS_STREAK_LIMIT} consecutive unprofitable years! Assets were liquidated at fire-sale prices and unpaid liabilities transferred to your personal debt.`
          : `BANKRUPTCY DECLARED: ${co.name.en} defaulted on unpayable corporate liabilities and entered forced liquidation!`,
        vi: triggeredByStreak
          ? `TUYÊN BỐ PHÁ SẢN: ${co.name.vi} sụp đổ sau ${BANKRUPTCY_LOSS_STREAK_LIMIT} năm thua lỗ liên tiếp! Tài sản bị thanh lý giá rẻ và phần nợ tồn đọng đã chuyển thành nợ cá nhân của bạn.`
          : `TUYÊN BỐ PHÁ SẢN: ${co.name.vi} mất khả năng thanh toán và bị cưỡng chế thanh lý toàn bộ tài sản!`,
      },
      tone: 'negative',
      icon: 'bankruptcyAlert',
      amountUsd: -statutoryPenalty,
    });

    return {
      company: null,
      personalDividendUsd: 0,
      personalBonusUsd: 0,
      oustedOrBankrupt: true,
      fiscalReport,
      bankruptcySummary,
      corporateDilemma: null,
      logs,
    };
  }

  // Board No-Confidence Ouster (public / minority-owned companies when Credibility < 30% or Board Approval < 30%)
  const isOusted =
    co.isPublic &&
    co.ceoOwnershipPct < 0.5 &&
    (boardApproval < 30 || credibility < 30);

  if (isOusted) {
    logs.push({
      text: {
        en: `Board No-Confidence Vote: With ownership under 50% and low Credibility/Approval, shareholders removed you as CEO of ${co.name.en}.`,
        vi: `HĐQT bỏ phiếu bất tín nhiệm: Do nắm dưới 50% cổ phần và chỉ số Tín nhiệm/Ủng hộ quá thấp, bạn đã bị bãi nhiệm khỏi ghế CEO ${co.name.vi}.`,
      },
      tone: 'negative',
      icon: 'corpCredibility',
    });
    return {
      company: null,
      personalDividendUsd,
      personalBonusUsd,
      oustedOrBankrupt: true,
      fiscalReport,
      bankruptcySummary: null,
      corporateDilemma: null,
      logs,
    };
  }

  const nextShare = Math.min(
    92,
    Math.max(0.4, Number((co.marketSharePct + (netProfitUsd > 0 ? 0.35 : -0.4)).toFixed(1)))
  );

  const nextCompany: CompanyState = {
    ...co,
    annualRevenue: grossRevenueUsd,
    operatingExpenses: totalOperatingExpenses,
    netProfit: netProfitUsd,
    cashReserves: nextCash,
    valuation: nextValuation,
    marketSharePct: nextShare,
    employeeMorale: morale,
    employeeCompetence: competence,
    brandReputation: reputation,
    boardApproval,
    credibility,
    consecutiveProfitYears: nextProfitYears,
    consecutiveLossYears: nextLossYears,
    macroCycle: nextMacro,
    employees,
    marketCycle: nextMarketCycle,
    prevStockPrice: prevPrice,
    stockPrice: nextStockPrice,
    yearlyActionsUsed: 0,
    products: updatedProducts,
    lastFiscalReport: fiscalReport,
    consultantUsedThisYear: false,
    auditUsedThisYear: false,
    moraleActivityUsedThisYear: false,
    loanBorrowedThisYear: false,
  };

  const corporateDilemma = maybeGenerateCorporateDilemma(nextCompany, hasBargainSupplier, rng);

  return {
    company: nextCompany,
    personalDividendUsd,
    personalBonusUsd,
    oustedOrBankrupt: false,
    fiscalReport,
    bankruptcySummary: null,
    corporateDilemma,
    logs,
  };
}

// ==================== PRODUCT PORTFOLIO & SUPPLIER ACTIONS ====================

export function launchPortfolioProduct(
  life: LifeState,
  templateId: string
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp đang hoạt động.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (getYearlyActionCount(life, 'corp_launch_product') >= 1) {
    return {
      life,
      message: {
        en: 'Already launched a new product line this year (max 1/yr). Age up to introduce another.',
        vi: 'Đã ra mắt dòng sản phẩm mới trong năm nay (tối đa 1 lần/năm). Hãy sang tuổi mới.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const activeProducts = (co.products ?? []).filter((p) => !p.retired);
  if (activeProducts.length >= MAX_COMPANY_PRODUCTS) {
    return {
      life,
      message: {
        en: `Maximum ${MAX_COMPANY_PRODUCTS} active product lines allowed. Retire an older line first.`,
        vi: `Tối đa ${MAX_COMPANY_PRODUCTS} dòng sản phẩm hoạt động cùng lúc. Hãy ngừng sản xuất dòng cũ trước.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const tpl = PORTFOLIO_PRODUCT_CATALOG.find((p) => p.templateId === templateId);
  if (!tpl) {
    return {
      life,
      message: { en: 'Product blueprint not found.', vi: 'Không tìm thấy mẫu sản phẩm này.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const econ = getCountryBusinessEconomics(life.countryCode);
  const launchCost = Math.round(tpl.launchCostUsd * econ.facilityCostMultiplier);
  if (co.cashReserves < launchCost) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash reserves to fund product tooling and launch.',
        vi: 'Quỹ tiền mặt doanh nghiệp không đủ để triển khai dây chuyền sản phẩm mới.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const totalCap = getTotalFacilityCapacity(co);
  const usedUnits = activeProducts.reduce((s, p) => s + p.productionUnits, 0);
  const freeCap = Math.max(200, Math.min(Math.round(tpl.marketCapUnits * 0.25), totalCap - usedUnits));
  const newProd = buildCompanyProductFromTemplate(tpl, freeCap, co.credibility ?? 55);
  newProd.lifecycleStage = 'launch';

  const nextCo: CompanyState = {
    ...co,
    cashReserves: co.cashReserves - launchCost,
    products: [...(co.products ?? []), newProd],
    brandReputation: clampStat(co.brandReputation + 2),
  };

  return {
    life: {
      ...life,
      yearlyActionCounts: withIncrementedYearlyAction(life, 'corp_launch_product'),
      company: nextCo,
    },
    message: {
      en: `Launched ${tpl.name.en} into your active product portfolio.`,
      vi: `Đã ra mắt ${tpl.name.vi} vào danh mục sản phẩm hoạt động.`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

export function updateProductControls(
  life: LifeState,
  productId: string,
  patch: Partial<{
    unitPriceUsd: number;
    productionUnits: number;
    marketingBudgetUsd: number;
  }>
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const totalCap = getTotalFacilityCapacity(co);
  const otherUnits = (co.products ?? [])
    .filter((p) => !p.retired && p.id !== productId)
    .reduce((s, p) => s + p.productionUnits, 0);
  const maxForThis = Math.max(0, totalCap - otherUnits);

  const nextProducts = (co.products ?? []).map((p) => {
    if (p.id !== productId) return p;
    const minPrice = Math.max(2, Math.round(p.marketBasePriceUsd * 0.45));
    const maxPrice = Math.round(p.marketBasePriceUsd * 2.4);
    const nextPrice =
      typeof patch.unitPriceUsd === 'number'
        ? Math.max(minPrice, Math.min(maxPrice, Math.round(patch.unitPriceUsd)))
        : p.unitPriceUsd;
    const nextUnits =
      typeof patch.productionUnits === 'number'
        ? Math.max(0, Math.min(maxForThis, Math.round(patch.productionUnits)))
        : p.productionUnits;
    const nextMarketing =
      typeof patch.marketingBudgetUsd === 'number'
        ? Math.max(0, Math.min(5_000_000, Math.round(patch.marketingBudgetUsd)))
        : p.marketingBudgetUsd;
    return {
      ...p,
      unitPriceUsd: nextPrice,
      productionUnits: nextUnits,
      marketingBudgetUsd: nextMarketing,
    };
  });

  return {
    life: { ...life, company: { ...co, products: nextProducts } },
    message: {
      en: 'Updated production plan, pricing, and marketing allocation.',
      vi: 'Đã cập nhật giá bán, sản lượng sản xuất và ngân sách tiếp thị.',
    },
    tone: 'neutral',
    sound: 'click',
  };
}

export function retirePortfolioProduct(
  life: LifeState,
  productId: string
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const activeCount = (co.products ?? []).filter((p) => !p.retired).length;
  if (activeCount <= 1) {
    return {
      life,
      message: {
        en: 'At least one active product line must remain operational.',
        vi: 'Doanh nghiệp cần duy trì ít nhất một dòng sản phẩm đang hoạt động.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const target = (co.products ?? []).find((p) => p.id === productId);
  const nextProducts = (co.products ?? []).map((p) =>
    p.id === productId ? { ...p, retired: true, productionUnits: 0, marketingBudgetUsd: 0 } : p
  );
  return {
    life: { ...life, company: { ...co, products: nextProducts } },
    message: {
      en: `Discontinued ${target?.name.en ?? 'product line'} to prevent further unsold inventory losses.`,
      vi: `Đã ngừng sản xuất ${target?.name.vi ?? 'dòng sản phẩm'} để tránh thua lỗ tồn kho.`,
    },
    tone: 'neutral',
    sound: 'click',
  };
}

export function selectProductSupplier(
  life: LifeState,
  productId: string,
  supplierId: string
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (getYearlyActionCount(life, 'corp_supplier_change') >= 2) {
    return {
      life,
      message: {
        en: 'Supplier contract negotiation limit reached for this year (max 2/yr).',
        vi: 'Đã đạt giới hạn chuyển đổi nhà cung cấp trong năm nay (tối đa 2 lần/năm).',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const cred = clampStat(co.credibility ?? 55);
  const prod = (co.products ?? []).find((p) => p.id === productId);
  if (!prod) {
    return {
      life,
      message: { en: 'Product line not found.', vi: 'Không tìm thấy sản phẩm.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const sup = prod.suppliers.find((s) => s.id === supplierId);
  if (!sup) {
    return {
      life,
      message: { en: 'Supplier not found.', vi: 'Không tìm thấy nhà cung cấp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (cred < sup.minCredibility) {
    return {
      life,
      message: {
        en: `Contract refused: ${sup.name.en} requires at least ${sup.minCredibility}% Corporate Credibility (current: ${cred}%).`,
        vi: `Từ chối ký hợp đồng: ${sup.name.vi} yêu cầu Tín nhiệm tối thiểu ${sup.minCredibility}% (hiện tại: ${cred}%).`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const nextProducts = (co.products ?? []).map((p) =>
    p.id === productId
      ? {
          ...p,
          supplierId: sup.id,
          quality: clampStat(Math.round(sup.quality * 0.78 + (co.employeeCompetence ?? 62) * 0.22)),
        }
      : p
  );

  return {
    life: {
      ...life,
      yearlyActionCounts: withIncrementedYearlyAction(life, 'corp_supplier_change'),
      company: { ...co, products: nextProducts },
    },
    message: {
      en: `Switched ${prod.name.en} supplier to ${sup.name.en} (Quality ${sup.quality}%).`,
      vi: `Đã chuyển nhà cung cấp của ${prod.name.vi} sang ${sup.name.vi} (Chất lượng ${sup.quality}%).`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

// ==================== FACILITIES & HR ACTIONS ====================

export function acquireCompanyFacility(
  life: LifeState,
  kind: FacilityKind,
  mode: 'buy' | 'lease'
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (getYearlyActionCount(life, 'corp_facility_action') >= 2) {
    return {
      life,
      message: {
        en: 'Annual facility expansion/upgrade limit reached (max 2/yr).',
        vi: 'Đã đạt giới hạn mở rộng/nâng cấp cơ sở trong năm nay (tối đa 2 lần/năm).',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if ((co.facilities ?? []).length >= 8) {
    return {
      life,
      message: {
        en: 'Facility limit reached (8). Upgrade existing sites or close underutilized ones.',
        vi: 'Đã đạt giới hạn 8 cơ sở. Hãy nâng cấp cơ sở hiện tại hoặc đóng cửa nơi kém hiệu quả.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const econ = getCountryBusinessEconomics(life.countryCode);
  const tpl = FACILITY_TEMPLATES[kind];
  const upfrontCost =
    mode === 'buy'
      ? Math.round(tpl.purchasePriceUsd * econ.facilityCostMultiplier)
      : Math.round(tpl.annualRentUsd * 0.4 * econ.facilityCostMultiplier);

  if (co.cashReserves < upfrontCost) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash reserves for this facility expansion.',
        vi: 'Quỹ tiền mặt doanh nghiệp không đủ để mở rộng cơ sở này.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const newFac: CompanyFacility = {
    id: makeId(`fac_${kind}`),
    kind,
    name: tpl.name,
    level: 1,
    capacityUnits: tpl.capacityUnits,
    staffCap: tpl.staffCap,
    annualRentUsd: Math.round(
      (mode === 'buy' ? tpl.ownedAnnualMaintenanceUsd : tpl.annualRentUsd) *
        econ.facilityCostMultiplier
    ),
    bookValueUsd: mode === 'buy' ? upfrontCost : 0,
    owned: mode === 'buy',
  };

  return {
    life: {
      ...life,
      yearlyActionCounts: withIncrementedYearlyAction(life, 'corp_facility_action'),
      company: {
        ...co,
        cashReserves: co.cashReserves - upfrontCost,
        facilities: [...(co.facilities ?? []), newFac],
      },
    },
    message: {
      en:
        mode === 'buy'
          ? `Purchased ${tpl.name.en} (+${tpl.capacityUnits.toLocaleString()} annual unit capacity).`
          : `Leased ${tpl.name.en} (+${tpl.capacityUnits.toLocaleString()} annual unit capacity).`,
      vi:
        mode === 'buy'
          ? `Đã mua ${tpl.name.vi} (+${tpl.capacityUnits.toLocaleString()} sản lượng công suất/năm).`
          : `Đã thuê ${tpl.name.vi} (+${tpl.capacityUnits.toLocaleString()} sản lượng công suất/năm).`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

export function upgradeCompanyFacility(
  life: LifeState,
  facilityId: string
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (getYearlyActionCount(life, 'corp_facility_action') >= 2) {
    return {
      life,
      message: {
        en: 'Annual facility expansion/upgrade limit reached (max 2/yr).',
        vi: 'Đã đạt giới hạn mở rộng/nâng cấp cơ sở trong năm nay (tối đa 2 lần/năm).',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const fac = (co.facilities ?? []).find((f) => f.id === facilityId);
  if (!fac) {
    return {
      life,
      message: { en: 'Facility not found.', vi: 'Không tìm thấy cơ sở.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (fac.level >= 5) {
    return {
      life,
      message: { en: 'Facility is already at maximum Level 5.', vi: 'Cơ sở đã đạt cấp tối đa (Cấp 5).' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const econ = getCountryBusinessEconomics(life.countryCode);
  const tpl = FACILITY_TEMPLATES[fac.kind];
  const upgradeCost = Math.round(tpl.purchasePriceUsd * 0.55 * fac.level * econ.facilityCostMultiplier);
  if (co.cashReserves < upgradeCost) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash reserves to upgrade this facility.',
        vi: 'Quỹ tiền mặt doanh nghiệp không đủ để nâng cấp cơ sở này.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const nextFacilities = (co.facilities ?? []).map((f) =>
    f.id === facilityId
      ? {
          ...f,
          level: f.level + 1,
          capacityUnits: f.capacityUnits + tpl.capacityUnits,
          staffCap: f.staffCap + tpl.staffCap,
          annualRentUsd: Math.round(f.annualRentUsd * 1.45),
          bookValueUsd: f.owned ? f.bookValueUsd + Math.round(upgradeCost * 0.75) : f.bookValueUsd,
        }
      : f
  );

  return {
    life: {
      ...life,
      yearlyActionCounts: withIncrementedYearlyAction(life, 'corp_facility_action'),
      company: {
        ...co,
        cashReserves: co.cashReserves - upgradeCost,
        facilities: nextFacilities,
      },
    },
    message: {
      en: `Upgraded ${fac.name.en} to Level ${fac.level + 1}.`,
      vi: `Đã nâng cấp ${fac.name.vi} lên Cấp ${fac.level + 1}.`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

export function sellOrCloseFacility(
  life: LifeState,
  facilityId: string
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const facilities = co.facilities ?? [];
  if (facilities.length <= 1) {
    return {
      life,
      message: {
        en: 'Cannot close your last remaining headquarters facility.',
        vi: 'Không thể đóng cửa cơ sở trụ sở cuối cùng.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const target = facilities.find((f) => f.id === facilityId);
  if (!target) {
    return {
      life,
      message: { en: 'Facility not found.', vi: 'Không tìm thấy cơ sở.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const saleProceeds = target.owned ? Math.round(target.bookValueUsd * 0.72) : 0;
  const remainingFacilities = facilities.filter((f) => f.id !== facilityId);
  const newStaffCap = remainingFacilities.reduce((s, f) => s + f.staffCap, 0);
  const nextEmployees = Math.min(co.employees, Math.max(8, newStaffCap));

  return {
    life: {
      ...life,
      company: {
        ...co,
        cashReserves: co.cashReserves + saleProceeds,
        facilities: remainingFacilities,
        employees: nextEmployees,
      },
    },
    message: {
      en: target.owned
        ? `Sold ${target.name.en} to reduce fixed overhead and replenish cash reserves.`
        : `Terminated lease on ${target.name.en} to lower annual overhead.`,
      vi: target.owned
        ? `Đã bán ${target.name.vi} để giảm định phí và bổ sung quỹ tiền mặt.`
        : `Đã chấm dứt hợp đồng thuê ${target.name.vi} để cắt giảm chi phí cố định hàng năm.`,
    },
    tone: 'neutral',
    sound: 'click',
  };
}

export function runCompanyMoraleActivity(
  life: LifeState,
  activityId: MoraleActivityId
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if (co.moraleActivityUsedThisYear) {
    return {
      life,
      message: {
        en: 'Annual workforce engagement program already completed this year.',
        vi: 'Chương trình nâng cao tinh thần nhân sự năm nay đã được thực hiện.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const spec = MORALE_ACTIVITIES.find((a) => a.id === activityId) ?? MORALE_ACTIVITIES[0];
  const econ = getCountryBusinessEconomics(life.countryCode);
  const cost = Math.max(
    Math.round(spec.minCostUsd * econ.wageMultiplier),
    Math.round(co.employees * spec.costPerEmployeeUsd * econ.wageMultiplier)
  );
  if (co.cashReserves < cost) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash reserves for this staff program.',
        vi: 'Quỹ tiền mặt doanh nghiệp không đủ cho chương trình nhân sự này.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  return {
    life: {
      ...life,
      company: {
        ...co,
        cashReserves: co.cashReserves - cost,
        employeeMorale: clampStat(co.employeeMorale + spec.moraleGain),
        employeeCompetence: clampStat((co.employeeCompetence ?? 62) + spec.competenceGain),
        credibility: clampStat((co.credibility ?? 55) + spec.credibilityGain),
        moraleActivityUsedThisYear: true,
      },
    },
    message: {
      en: `Completed ${spec.name.en}: Morale +${spec.moraleGain}%, Competence +${spec.competenceGain}%.`,
      vi: `Hoàn tất ${spec.name.vi}: Tinh thần +${spec.moraleGain}%, Năng lực +${spec.competenceGain}%.`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

// ==================== CONSULTANT, AUDIT, LOANS & OUTRIGHT SALE ====================

export function hireBusinessConsultant(life: LifeState): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if (co.consultantUsedThisYear && co.consultantReport?.yearAge === life.age) {
    return {
      life,
      message: {
        en: 'Consultant forecast for this fiscal year is already active below.',
        vi: 'Báo cáo cố vấn cho năm tài chính này đã sẵn sàng bên dưới.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const econ = getCountryBusinessEconomics(life.countryCode);
  const feeUsd = econ.consultantFeeUsd;
  if (co.cashReserves < feeUsd) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash reserves to retain a business consultant.',
        vi: 'Quỹ tiền mặt công ty không đủ để thuê cố vấn doanh nghiệp.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const macro = co.macroCycle ?? 'stable';
  const cred = clampStat(co.credibility ?? 55);
  const morale = co.employeeMorale;
  const competence = co.employeeCompetence ?? 62;

  const productAdvice: ConsultantProductAdvice[] = (co.products ?? [])
    .filter((p) => !p.retired)
    .map((prod) => {
      const est = computeProductDemandUnits(
        prod,
        co,
        macro,
        life.countryCode,
        morale,
        competence,
        cred
      );
      const supplier = prod.suppliers.find((s) => s.id === prod.supplierId) ?? prod.suppliers[0];
      const supplierWarning: LocalizedText | null =
        supplier.defectRiskPct >= 15
          ? {
              en: `High defect risk (${supplier.defectRiskPct}%) with ${supplier.name.en}. Upgrade supplier when Credibility permits.`,
              vi: `Rủi ro lỗi cao (${supplier.defectRiskPct}%) từ ${supplier.name.vi}. Nên nâng cấp nhà cung cấp khi đủ Tín nhiệm.`,
            }
          : prod.lifecycleStage === 'declining'
          ? {
              en: 'Product is in late decline—consider retiring it and launching a fresh line.',
              vi: 'Sản phẩm đang ở giai đoạn suy thoái—cân nhắc ngừng sản xuất để chuyển sang dòng mới.',
            }
          : null;
      return {
        productId: prod.id,
        productName: prod.name,
        forecastDemandPct: est.effectiveDemandPct,
        minRecommendedPriceUsd: est.optimalMinPrice,
        maxRecommendedPriceUsd: est.optimalMaxPrice,
        suggestedUnits: Math.max(100, Math.round(est.demandUnits * 0.94)),
        supplierWarning,
      };
    });

  const advisorNote: LocalizedText =
    (co.consecutiveLossYears ?? 0) >= 2
      ? {
          en: 'Priority turnaround: align output closely to suggested units to stop unsold write-offs and trim excess facilities.',
          vi: 'Ưu tiên tái cấu trúc: điều chỉnh sản lượng sát mức khuyến nghị để chấm dứt lỗ tồn kho và cắt giảm cơ sở dư thừa.',
        }
      : macro === 'recession' || macro === 'high_inflation'
      ? {
          en: 'Macro headwinds ahead: keep inventory lean and avoid aggressive price hikes that collapse demand.',
          vi: 'Kinh tế vĩ mô đang bất lợi: giữ tồn kho gọn nhẹ và tránh tăng giá bán quá mức gây sụt giảm đơn hàng.',
        }
      : {
          en: 'Market conditions support disciplined pricing near the upper recommended band and steady quality upgrades.',
          vi: 'Điều kiện thị trường thuận lợi để định giá gần ngưỡng trên khuyến nghị và nâng dần chất lượng nguồn cung.',
        };

  const report: ConsultantReport = {
    yearAge: life.age,
    macroForecast: macro,
    advisorNote,
    productAdvice,
  };

  return {
    life: {
      ...life,
      company: {
        ...co,
        cashReserves: co.cashReserves - feeUsd,
        consultantReport: report,
        consultantUsedThisYear: true,
      },
    },
    message: {
      en: 'Business consultant delivered a full product demand and pricing diagnostic.',
      vi: 'Cố vấn doanh nghiệp đã hoàn tất báo cáo dự báo nhu cầu và khung giá tối ưu.',
    },
    tone: 'positive',
    sound: 'positive',
  };
}

export function runCorporateFinancialAudit(life: LifeState): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if (co.auditUsedThisYear) {
    return {
      life,
      message: {
        en: 'Independent financial audit has already been published this year.',
        vi: 'Báo cáo kiểm toán độc lập năm nay đã được công bố.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const econ = getCountryBusinessEconomics(life.countryCode);
  const feeUsd = econ.auditFeeUsd;
  if (co.cashReserves < feeUsd) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash reserves for an external audit.',
        vi: 'Quỹ tiền mặt doanh nghiệp không đủ để thuê kiểm toán độc lập.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const credBoost = (co.consecutiveLossYears ?? 0) === 0 ? 7 : 4;
  return {
    life: {
      ...life,
      company: {
        ...co,
        cashReserves: co.cashReserves - feeUsd,
        credibility: clampStat((co.credibility ?? 55) + credBoost),
        boardApproval: clampStat(co.boardApproval + 4),
        auditUsedThisYear: true,
      },
    },
    message: {
      en: `Published clean audited financials: Corporate Credibility +${credBoost}%.`,
      vi: `Công bố báo cáo kiểm toán minh bạch: Tín nhiệm doanh nghiệp +${credBoost}%.`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

export function borrowCorporateLoan(
  life: LifeState,
  amountUsd: number
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.age < 18) {
    return {
      life,
      message: {
        en: 'Commercial bank loans are restricted to borrowers aged 18+.',
        vi: 'Ngân hàng thương mại không cấp tín dụng cho người dưới 18 tuổi.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if ((life.businessBanUntilAge ?? 0) > life.age) {
    return {
      life,
      message: {
        en: `Commercial lenders rejected credit due to your active bankruptcy restriction until age ${life.businessBanUntilAge}.`,
        vi: `Ngân hàng từ chối cấp tín dụng do lệnh hạn chế sau phá sản đến tuổi ${life.businessBanUntilAge}.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if (
    (co.cashReserves < 0 && co.debt > 0) ||
    (life.cash < 0 && ((life.totalPersonalDebt ?? 0) > 0 || (life.bankruptcyDebtUsd ?? 0) > 0))
  ) {
    return {
      life,
      message: {
        en: 'Credit frozen: settle negative cash balances or overdue debt before applying for new loans.',
        vi: 'Tín dụng bị đóng băng: hãy xử lý số dư âm hoặc khoản nợ quá hạn trước khi vay thêm.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const { maxAdditionalUsd, aprPct, blocked } = getMaxCorporateLoanUsd(co);
  if (blocked || aprPct === null || maxAdditionalUsd <= 0) {
    return {
      life,
      message: {
        en: 'Banks refused credit: Corporate Credibility must be ≥ 30% and within your solvency credit limit.',
        vi: 'Ngân hàng từ chối cho vay: Tín nhiệm phải từ 30% trở lên và không vượt trần hạn mức nợ.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (co.loanBorrowedThisYear || getYearlyActionCount(life, 'corporate_loan') >= 1) {
    return {
      life,
      message: {
        en: 'Corporate loan limit reached for this year (max 1 loan application/yr). Age up to apply again.',
        vi: 'Đã sử dụng hết lượt vay doanh nghiệp trong năm nay (tối đa 1 lần/năm). Hãy sang tuổi mới.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const requested = Math.round(amountUsd);
  if (!Number.isFinite(requested) || requested <= 0 || requested > maxAdditionalUsd) {
    return {
      life,
      message: {
        en: 'Requested corporate loan exceeds your remaining solvency credit ceiling.',
        vi: 'Số tiền vay doanh nghiệp vượt quá hạn mức tín dụng còn lại.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  return {
    life: {
      ...life,
      yearlyActionCounts: withIncrementedYearlyAction(life, 'corporate_loan'),
      company: {
        ...co,
        cashReserves: co.cashReserves + requested,
        debt: co.debt + requested,
        loanBorrowedThisYear: true,
      },
    },
    message: {
      en: `Secured corporate credit facility at ${aprPct}% annual interest.`,
      vi: `Đã giải ngân khoản vay doanh nghiệp với lãi suất ${aprPct}%/năm.`,
    },
    tone: 'neutral',
    sound: 'click',
  };
}

export function repayCorporateLoan(
  life: LifeState,
  amountUsd: number
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có doanh nghiệp.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if (co.debt <= 0) {
    return {
      life,
      message: { en: 'Your company has zero corporate debt.', vi: 'Doanh nghiệp hiện không còn dư nợ vay.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const repayAmt = Math.min(co.debt, Math.max(0, co.cashReserves), Math.max(10_000, Math.round(amountUsd)));
  if (repayAmt <= 0) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash reserves to pay down debt.',
        vi: 'Quỹ tiền mặt doanh nghiệp chưa đủ để trả nợ vay.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const fullyCleared = co.debt - repayAmt === 0;
  const credBoost = fullyCleared ? 6 : 3;
  return {
    life: {
      ...life,
      company: {
        ...co,
        cashReserves: co.cashReserves - repayAmt,
        debt: co.debt - repayAmt,
        credibility: clampStat((co.credibility ?? 55) + credBoost),
        boardApproval: clampStat(co.boardApproval + 3),
      },
    },
    message: {
      en: fullyCleared
        ? `Cleared all corporate debt cleanly! Corporate Credibility +${credBoost}%.`
        : `Paid down corporate debt ahead of schedule (Credibility +${credBoost}%).`,
      vi: fullyCleared
        ? `Đã tất toán toàn bộ nợ doanh nghiệp! Tín nhiệm +${credBoost}%.`
        : `Đã trả bớt nợ vay doanh nghiệp trước hạn (Tín nhiệm +${credBoost}%).`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

export function sellCompanyOutright(life: LifeState): CompanyActionOutcome {
  if (!life.company || !life.career?.isCeo) {
    return {
      life,
      message: { en: 'No company available to sell.', vi: 'Không có doanh nghiệp để chuyển nhượng.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const netEquityVal = estimateCompanySaleValuationUsd(co);
  const yearsHeld = Math.max(0, life.age - co.foundedAge);
  const isEarlyFireSale = yearsHeld < 3;
  // Minimum 3-year holding period: selling within first 2 years incurs -35% fire-sale liquidation penalty
  const liquidationMultiplier = isEarlyFireSale ? 0.65 : 1;
  const grossOwnerShare = Math.round(netEquityVal * liquidationMultiplier * co.ceoOwnershipPct);
  // 20% capital gains tax on corporate exit
  const netProceeds = Math.round(grossOwnerShare * 0.8);

  const nextLife: LifeState = {
    ...life,
    cash: life.cash + netProceeds,
    personalCredibility: clampStat(Math.max(life.personalCredibility ?? 60, co.credibility ?? 60)),
    formerCareers: [...life.formerCareers, life.career.title],
    career: null,
    company: null,
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, netProceeds > 0 ? 12 : -4)
      ),
    },
  };

  return {
    life: nextLife,
    cashDeltaPersonal: netProceeds,
    message: {
      en:
        netProceeds > 0
          ? isEarlyFireSale
            ? `Liquidated ${co.name.en} early (held ${yearsHeld}y < 3y minimum): -35% fire-sale discount and 20% capital gains tax applied before depositing proceeds.`
            : `Closed the sale of ${co.name.en}! After-tax exit proceeds were deposited into your personal account.`
          : `Transferred ownership of ${co.name.en} to buyers to exit lingering liabilities without bankruptcy.`,
      vi:
        netProceeds > 0
          ? isEarlyFireSale
            ? `Thanh lý gấp ${co.name.vi} trước hạn (mới nắm giữ ${yearsHeld}/3 năm): bị chiết khấu -35% giá trị và trừ 20% thuế lãi vốn trước khi chuyển vào tài khoản.`
            : `Hoàn tất thương vụ bán ${co.name.vi}! Khoản tiền sau thuế đã chuyển về tài khoản cá nhân.`
          : `Đã chuyển nhượng ${co.name.vi} cho đối tác để rút lui an toàn trước khi phá sản.`,
    },
    tone: netProceeds > 0 ? (isEarlyFireSale ? 'neutral' : 'milestone') : 'neutral',
    sound: netProceeds > 0 ? 'positive' : 'click',
  };
}

export function resolveCorporateDilemma(
  life: LifeState,
  dilemma: CorporateDilemmaEvent,
  choiceId: string,
  rng = Math.random
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'Company is no longer active.', vi: 'Doanh nghiệp không còn hoạt động.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const choice = dilemma.choices.find((c) => c.id === choiceId) ?? dilemma.choices[0];
  const cost = choice.costUsd ?? 0;

  if (dilemma.scenarioId === 'rival_acquisition_offer' && choiceId === 'accept_buyout') {
    const grossOffer = dilemma.offerAmountUsd ?? estimateCompanySaleValuationUsd(co);
    const ownerNet = Math.round(grossOffer * co.ceoOwnershipPct * 0.8);
    return {
      life: {
        ...life,
        cash: life.cash + ownerNet,
        personalCredibility: clampStat(Math.max(life.personalCredibility ?? 60, (co.credibility ?? 60) + 4)),
        formerCareers: life.career ? [...life.formerCareers, life.career.title] : life.formerCareers,
        career: null,
        company: null,
        stats: {
          ...life.stats,
          happiness: clampStat(
            life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 14)
          ),
        },
      },
      cashDeltaPersonal: ownerNet,
      message: {
        en: `Accepted the rival buyout offer for ${co.name.en}! After-tax proceeds have been credited to your personal cash.`,
        vi: `Đã chấp thuận đề nghị mua lại ${co.name.vi}! Tiền chuyển nhượng sau thuế đã cộng vào ví cá nhân.`,
      },
      tone: 'milestone',
      sound: 'positive',
    };
  }

  let nextCash = co.cashReserves;
  let nextCred = clampStat(co.credibility ?? 55);
  let nextMorale = co.employeeMorale;
  let nextComp = co.employeeCompetence ?? 62;
  let nextBoard = co.boardApproval;
  let nextRep = co.brandReputation;
  let message: LocalizedText = { en: 'Executive decision recorded.', vi: 'Quyết định điều hành đã được ghi nhận.' };
  let tone: LogEntry['tone'] = 'neutral';

  switch (dilemma.scenarioId) {
    case 'product_flaw_recall': {
      if (choiceId === 'voluntary_recall') {
        nextCash -= cost;
        nextCred = clampStat(nextCred + 5);
        nextRep = clampStat(nextRep + 3);
        tone = 'positive';
        message = {
          en: 'Your transparent voluntary recall won consumer respect (Credibility +5%).',
          vi: 'Quyết định thu hồi minh bạch nhận được sự tôn trọng từ khách hàng (Tín nhiệm +5%).',
        };
      } else if (choiceId === 'quiet_patch') {
        nextCash -= cost;
        if (rng() < 0.45) {
          nextCred = clampStat(nextCred - 10);
          nextRep = clampStat(nextRep - 8);
          tone = 'negative';
          message = {
            en: 'Media leaked the quiet replacement campaign, eroding Corporate Credibility (-10%).',
            vi: 'Truyền thông phanh phui chiến dịch đổi trả âm thầm, khiến Tín nhiệm giảm -10%.',
          };
        } else {
          nextCred = clampStat(nextCred - 2);
          message = {
            en: 'Affected units were quietly replaced with minimal public fallout.',
            vi: 'Các lô lỗi đã được thay thế êm thấm với tác động dư luận ở mức thấp.',
          };
        }
      } else {
        // cover_up
        if (rng() < 0.72) {
          const penalty = Math.max(60_000, Math.round(co.annualRevenue * 0.14));
          nextCash -= penalty;
          nextCred = clampStat(nextCred - 24);
          nextBoard = clampStat(nextBoard - 16);
          nextRep = clampStat(nextRep - 18);
          tone = 'negative';
          message = {
            en: 'Whistleblowers exposed the cover-up! Regulators issued steep penalties and Credibility plummeted (-24%).',
            vi: 'Người tố giác phanh phui vụ che giấu! Cơ quan quản lý phạt nặng và Tín nhiệm lao dốc (-24%).',
          };
        } else {
          nextCred = clampStat(nextCred - 6);
          message = {
            en: 'The controversy faded for now, though skeptical analysts downgraded brand trust.',
            vi: 'Lùm xùm tạm lắng xuống nhưng giới phân tích vẫn hạ đánh giá uy tín thương hiệu.',
          };
        }
      }
      break;
    }

    case 'supplier_bankruptcy': {
      if (choiceId === 'emergency_airfreight') {
        nextCash -= cost;
        nextCred = clampStat(nextCred + 4);
        tone = 'positive';
        message = {
          en: 'Emergency logistics protected customer shipments and strengthened Credibility (+4%).',
          vi: 'Phương án vận tải khẩn cấp giữ đúng tiến độ giao hàng và tăng Tín nhiệm (+4%).',
        };
      } else {
        nextCred = clampStat(nextCred - 9);
        nextRep = clampStat(nextRep - 6);
        tone = 'negative';
        message = {
          en: 'Delayed deliveries frustrated major clients (Credibility -9%).',
          vi: 'Việc chậm giao hàng khiến nhiều đối tác lớn bất mãn (Tín nhiệm -9%).',
        };
      }
      break;
    }

    case 'worker_union_demand': {
      if (choiceId === 'approve_package') {
        nextCash -= cost;
        nextMorale = clampStat(nextMorale + 14);
        nextComp = clampStat(nextComp + 6);
        nextCred = clampStat(nextCred + 4);
        tone = 'positive';
        message = {
          en: 'Approved staff welfare upgrades: Morale +14%, Competence +6%, Credibility +4%.',
          vi: 'Thông qua gói phúc lợi nhân sự: Tinh thần +14%, Năng lực +6%, Tín nhiệm +4%.',
        };
      } else if (choiceId === 'negotiate_half') {
        nextCash -= cost;
        nextMorale = clampStat(nextMorale + 4);
        tone = 'neutral';
        message = {
          en: 'Signed a balanced compromise agreement with staff representatives.',
          vi: 'Đã ký kết thỏa thuận dung hòa với đại diện người lao động.',
        };
      } else {
        nextMorale = clampStat(nextMorale - 16);
        nextCred = clampStat(nextCred - 6);
        tone = 'negative';
        message = {
          en: 'Rejecting the petition sparked slowdown protests (Morale -16%, Credibility -6%).',
          vi: 'Việc bác bỏ kiến nghị gây phản ứng đình công cục bộ (Tinh thần -16%, Tín nhiệm -6%).',
        };
      }
      break;
    }

    case 'rival_acquisition_offer': {
      nextCred = clampStat(nextCred + 4);
      nextBoard = clampStat(nextBoard + 3);
      tone = 'positive';
      message = {
        en: 'You declined the buyout offer, signaling long-term confidence (+4% Credibility).',
        vi: 'Bạn từ chối bán công ty, thể hiện cam kết phát triển dài hạn (+4% Tín nhiệm).',
      };
      break;
    }

    case 'tax_audit': {
      if (choiceId === 'full_compliance') {
        nextCash -= cost;
        nextCred = clampStat(nextCred + 5);
        tone = 'positive';
        message = {
          en: 'Tax reconciliation concluded cleanly with zero infractions (Credibility +5%).',
          vi: 'Đối soát thuế hoàn tất minh bạch không vi phạm (Tín nhiệm +5%).',
        };
      } else {
        nextCash -= cost;
        if (rng() < 0.55) {
          nextCred = clampStat(nextCred + 2);
          tone = 'positive';
          message = {
            en: 'Tax counsel successfully overturned the assessment on appeal!',
            vi: 'Luật sư thuế bảo vệ thành công hồ sơ và được miễn khoản truy thu!',
          };
        } else {
          const backTax = Math.round(cost * 2.5);
          nextCash -= backTax;
          nextCred = clampStat(nextCred - 8);
          tone = 'negative';
          message = {
            en: 'Appeal failed—additional back-taxes and interest were assessed (Credibility -8%).',
            vi: 'Kháng nghị không thành công—công ty phải nộp bổ sung thuế và phạt chậm nộp (Tín nhiệm -8%).',
          };
        }
      }
      break;
    }

    case 'regulatory_fine': {
      if (choiceId === 'upgrade_compliance') {
        nextCash -= cost;
        nextCred = clampStat(nextCred + 6);
        nextBoard = clampStat(nextBoard + 4);
        tone = 'positive';
        message = {
          en: 'Modernized compliance infrastructure earned regulatory praise (Credibility +6%).',
          vi: 'Nâng cấp hệ thống tuân thủ đạt chuẩn cao giúp Tín nhiệm tăng +6%.',
        };
      } else {
        nextCash -= cost;
        nextCred = clampStat(nextCred - 8);
        tone = 'negative';
        message = {
          en: 'Paid the administrative penalty, leaving a public compliance mark (Credibility -8%).',
          vi: 'Nộp phạt hành chính để trì hoãn khiến hồ sơ Tín nhiệm bị giảm -8%.',
        };
      }
      break;
    }
  }

  return {
    life: {
      ...life,
      company: {
        ...co,
        cashReserves: nextCash,
        credibility: nextCred,
        employeeMorale: nextMorale,
        employeeCompetence: nextComp,
        boardApproval: nextBoard,
        brandReputation: nextRep,
      },
    },
    message,
    tone,
    sound: tone === 'negative' ? 'negative' : tone === 'positive' ? 'positive' : 'click',
  };
}

export function repayBankruptcyDebt(
  life: LifeState,
  amountUsd: number
): CompanyActionOutcome {
  const debt = Math.max(0, life.bankruptcyDebtUsd ?? 0);
  if (debt <= 0) {
    return {
      life,
      message: { en: 'You have no remaining bankruptcy debt.', vi: 'Bạn không còn khoản nợ phá sản nào.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const cleanPay = Math.min(debt, Math.max(0, life.cash), Math.round(amountUsd));
  if (cleanPay <= 0) {
    return {
      life,
      message: {
        en: 'Insufficient personal cash to make a bankruptcy debt payment.',
        vi: 'Tiền mặt cá nhân không đủ để thanh toán khoản nợ phá sản này.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const remaining = debt - cleanPay;
  const cleared = remaining === 0;
  const nextCred = clampStat((life.personalCredibility ?? 15) + (cleared ? 28 : 6));

  return {
    life: {
      ...life,
      cash: life.cash - cleanPay,
      bankruptcyDebtUsd: remaining,
      personalCredibility: nextCred,
      stats: {
        ...life.stats,
        happiness: clampStat(
          life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, cleared ? 12 : 3)
        ),
      },
      stress: clampStat(life.stress - (cleared ? 18 : 5)),
    },
    cashDeltaPersonal: -cleanPay,
    message: cleared
      ? {
          en: 'Bankruptcy debt fully paid off! Wage garnishment has ended and your credit standing is recovering.',
          vi: 'Đã thanh toán dứt điểm toàn bộ nợ phá sản! Lệnh khấu trừ thu nhập chấm dứt và tín nhiệm cá nhân đang phục hồi.',
        }
      : {
          en: 'Paid down your court-mandated bankruptcy debt balance.',
          vi: 'Đã thanh toán một phần dư nợ phá sản theo phán quyết tòa án.',
        },
    tone: 'positive',
    sound: 'positive',
  };
}

// ==================== PRESERVED CORE CEO ACTIONS (REBALANCED) ====================

export function updateCeoCompensation(
  life: LifeState,
  patch: Partial<{
    ceoSalary: number;
    ceoBonusPct: number;
    dividendPayoutPct: number;
    payTier: EmployeePayTier;
  }>
): LifeState {
  if (!life.company || !life.career || !life.career.isCeo) return life;
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const nextSalary =
    typeof patch.ceoSalary === 'number'
      ? Math.max(50_000, Math.min(5_000_000, Math.round(patch.ceoSalary)))
      : co.ceoSalary;
  const nextBonus =
    typeof patch.ceoBonusPct === 'number'
      ? Math.max(0, Math.min(100, Math.round(patch.ceoBonusPct)))
      : co.ceoBonusPct;
  const nextDiv =
    typeof patch.dividendPayoutPct === 'number'
      ? Math.max(0, Math.min(60, Math.round(patch.dividendPayoutPct)))
      : co.dividendPayoutPct;
  const nextTier = patch.payTier ?? co.payTier;

  return {
    ...life,
    peakSalary: Math.max(life.peakSalary, nextSalary),
    career: {
      ...life.career,
      salary: nextSalary,
    },
    company: {
      ...co,
      ceoSalary: nextSalary,
      ceoBonusPct: nextBonus,
      dividendPayoutPct: nextDiv,
      payTier: nextTier,
    },
  };
}

export function adjustCompanyHeadcount(
  life: LifeState,
  direction: 'hire' | 'downsize'
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No company under your leadership.', vi: 'Bạn chưa điều hành công ty nào.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const staffCap = getTotalFacilityStaffCap(co);

  if (direction === 'hire' && co.employees >= staffCap) {
    return {
      life,
      message: {
        en: `Headcount cap reached (${staffCap}). Acquire or upgrade an Office or Factory first.`,
        vi: `Đã chạm giới hạn nhân sự (${staffCap}). Hãy mua/thuê hoặc nâng cấp Văn phòng/Nhà máy trước.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  if (direction === 'downsize' && co.employees <= 6) {
    return {
      life,
      message: {
        en: 'Cannot downsize below core staff (6).',
        vi: 'Không thể cắt giảm dưới mức nhân sự cốt lõi (6).',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const delta = Math.max(2, Math.round(co.employees * 0.15));
  const nextEmployees =
    direction === 'hire'
      ? Math.min(staffCap, co.employees + delta)
      : Math.max(6, co.employees - delta);
  const actualDelta = Math.abs(nextEmployees - co.employees);
  const nextMorale = clampStat(co.employeeMorale + (direction === 'hire' ? 3 : -7));
  const nextComp = clampStat((co.employeeCompetence ?? 62) + (direction === 'hire' ? 2 : -1));

  const next: LifeState = {
    ...life,
    company: {
      ...co,
      employees: nextEmployees,
      employeeMorale: nextMorale,
      employeeCompetence: nextComp,
    },
  };
  const message: LocalizedText =
    direction === 'hire'
      ? {
          en: `Hired ${actualDelta} specialists (${nextEmployees} / ${staffCap} staff).`,
          vi: `Đã tuyển thêm ${actualDelta} nhân sự (${nextEmployees} / ${staffCap} người).`,
        }
      : {
          en: `Downsized ${actualDelta} roles to trim fixed payroll (${nextEmployees} remaining).`,
          vi: `Đã tinh giản ${actualDelta} vị trí để giảm quỹ lương cố định (còn ${nextEmployees} người).`,
        };
  return { life: next, message, tone: direction === 'hire' ? 'positive' : 'neutral', sound: 'click' };
}

export type CeoStrategyActionId = 'rnd' | 'marketing' | 'borrowLoan' | 'repayLoan';

export function runCeoStrategyAction(
  life: LifeState,
  action: CeoStrategyActionId,
  rng = Math.random
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có công ty.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);

  if (action === 'borrowLoan') {
    return borrowCorporateLoan(life, 1_000_000);
  }

  if (action === 'repayLoan') {
    return repayCorporateLoan(life, 1_000_000);
  }

  if (co.yearlyActionsUsed >= MAX_CEO_YEARLY_ACTIONS) {
    return {
      life,
      message: {
        en: `Executive limit reached (${MAX_CEO_YEARLY_ACTIONS}/yr). Age up to continue.`,
        vi: `Đã dùng hết ${MAX_CEO_YEARLY_ACTIONS} lượt chiến lược năm nay. Hãy sang tuổi mới.`,
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const stratKey = action === 'rnd' ? 'corp_rnd' : 'corp_marketing';
  if (getYearlyActionCount(life, stratKey) >= 1) {
    return {
      life,
      message: {
        en: 'Already executed this strategic initiative this year (max 1/yr). Age up to run again.',
        vi: 'Đã triển khai sáng kiến chiến lược này trong năm nay (tối đa 1 lần/năm). Hãy sang tuổi mới.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  if (action === 'rnd') {
    const cost = Math.max(150_000, Math.round(co.annualRevenue * 0.11));
    if (co.cashReserves < cost) {
      return {
        life,
        message: {
          en: 'Not enough corporate cash reserves for R&D.',
          vi: 'Quỹ tiền mặt công ty không đủ cho R&D.',
        },
        tone: 'negative',
        sound: 'negative',
      };
    }
    const rndQualityGain =
      life.stats.smarts >= 90 ? 6 : life.stats.smarts > 70 ? 5 : 4;
    const nextProducts = (co.products ?? []).map((p) =>
      p.retired ? p : { ...p, quality: clampStat(p.quality + rndQualityGain) }
    );
    const next: LifeState = {
      ...life,
      yearlyActionCounts: withIncrementedYearlyAction(life, 'corp_rnd'),
      stats: { ...life.stats, smarts: clampStat(life.stats.smarts + 2) },
      company: {
        ...co,
        cashReserves: co.cashReserves - cost,
        rndLevel: co.rndLevel + 1,
        brandReputation: clampStat(co.brandReputation + 3),
        credibility: clampStat((co.credibility ?? 55) + 3),
        products: nextProducts,
        yearlyActionsUsed: co.yearlyActionsUsed + 1,
      },
    };
    return {
      life: next,
      message: {
        en: `Completed R&D Tier ${next.company!.rndLevel}: Product Quality +${rndQualityGain}% and Credibility +3%.`,
        vi: `Hoàn tất R&D Cấp ${next.company!.rndLevel}: Chất lượng sản phẩm +${rndQualityGain}% và Tín nhiệm +3%.`,
      },
      tone: 'positive',
      sound: 'positive',
    };
  }

  // marketing
  const mktCost = Math.max(120_000, Math.round(co.annualRevenue * 0.09));
  if (co.cashReserves < mktCost) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash for brand awareness campaign.',
        vi: 'Quỹ tiền mặt công ty không đủ cho chiến dịch nhận diện thương hiệu.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const shareGain = Number((0.9 + rng() * 0.9).toFixed(1));
  const nextProducts = (co.products ?? []).map((p) =>
    p.retired ? p : { ...p, demand: Math.min(96, p.demand + 5) }
  );
  const next: LifeState = {
    ...life,
    yearlyActionCounts: withIncrementedYearlyAction(life, 'corp_marketing'),
    company: {
      ...co,
      cashReserves: co.cashReserves - mktCost,
      marketSharePct: Math.min(92, Number((co.marketSharePct + shareGain).toFixed(1))),
      brandReputation: clampStat(co.brandReputation + 4),
      products: nextProducts,
      yearlyActionsUsed: co.yearlyActionsUsed + 1,
    },
  };
  return {
    life: next,
    message: {
      en: `Brand campaign lifted Market Share (+${shareGain}%) and active product demand.`,
      vi: `Chiến dịch thương hiệu mở rộng Thị phần (+${shareGain}%) và thúc đẩy nhu cầu sản phẩm.`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

export function acquireCompetitor(
  life: LifeState,
  targetId: string,
  paymentMode: 'cash' | 'debt'
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có công ty.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (getYearlyActionCount(life, 'corp_mna') >= 1) {
    return {
      life,
      message: {
        en: 'Annual M&A transaction limit reached (max 1 acquisition per year).',
        vi: 'Đã đạt giới hạn thương vụ M&A trong năm nay (tối đa 1 thương vụ/năm).',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if (co.acquiredIds.includes(targetId)) {
    return {
      life,
      message: { en: 'Already acquired this company.', vi: 'Đã thâu tóm công ty này rồi.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const target = ACQUISITION_TARGETS.find((t) => t.id === targetId);
  if (!target) {
    return {
      life,
      message: { en: 'Target not found.', vi: 'Không tìm thấy đối thủ.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (paymentMode === 'cash' && co.cashReserves < target.priceUsd) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash—consider financing with debt if Credibility permits.',
        vi: 'Quỹ tiền mặt không đủ—hãy cân nhắc vay vốn nếu chỉ số Tín nhiệm cho phép.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (paymentMode === 'debt' && (co.credibility ?? 55) < 35) {
    return {
      life,
      message: {
        en: 'Banks refused M&A acquisition financing due to Credibility below 35%.',
        vi: 'Ngân hàng từ chối tài trợ nợ M&A vì Tín nhiệm dưới 35%.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const next: LifeState = {
    ...life,
    yearlyActionCounts: withIncrementedYearlyAction(life, 'corp_mna'),
    company: {
      ...co,
      cashReserves: paymentMode === 'cash' ? co.cashReserves - target.priceUsd : co.cashReserves,
      debt: paymentMode === 'debt' ? co.debt + target.priceUsd : co.debt,
      annualRevenue: co.annualRevenue + target.addedRevenueUsd,
      marketSharePct: Math.min(95, Number((co.marketSharePct + target.addedMarketSharePct).toFixed(1))),
      employees: co.employees + target.addedEmployees,
      brandReputation: clampStat(co.brandReputation + target.addedReputation),
      credibility: clampStat((co.credibility ?? 55) + 3),
      valuation: co.valuation + Math.round(target.priceUsd * 1.18),
      acquiredIds: [...co.acquiredIds, target.id],
      boardApproval: clampStat(co.boardApproval + 4),
    },
  };

  return {
    life: next,
    message: {
      en: `M&A Completed! Acquired ${target.name.en} (+${target.addedMarketSharePct}% Market Share).`,
      vi: `Thương vụ M&A thành công! Đã thâu tóm ${target.name.vi} (+${target.addedMarketSharePct}% Thị phần).`,
    },
    tone: 'milestone',
    sound: 'positive',
  };
}

export function takeCompanyPublicIpo(
  life: LifeState,
  rng = Math.random
): CompanyActionOutcome {
  if (!life.company) {
    return {
      life,
      message: { en: 'No active company.', vi: 'Chưa có công ty.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if (co.isPublic) {
    return {
      life,
      message: { en: 'Company is already publicly traded.', vi: 'Công ty đã niêm yết trên sàn.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const cred = clampStat(co.credibility ?? 55);
  if (
    co.valuation < IPO_VALUATION_REQUIREMENT_USD ||
    co.consecutiveProfitYears < IPO_PROFIT_YEARS_REQUIREMENT ||
    cred < IPO_CREDIBILITY_REQUIREMENT
  ) {
    return {
      life,
      message: {
        en: `IPO requires Valuation above threshold, ${IPO_PROFIT_YEARS_REQUIREMENT} consecutive profitable years, and Corporate Credibility of at least ${IPO_CREDIBILITY_REQUIREMENT}%.`,
        vi: `Niêm yết IPO yêu cầu đủ ngưỡng định giá, ${IPO_PROFIT_YEARS_REQUIREMENT} năm liên tiếp có lãi và chỉ số Tín nhiệm từ ${IPO_CREDIBILITY_REQUIREMENT}% trở lên.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const ceoStake = Number((0.55 + Math.round(rng() * 10) / 100).toFixed(2));
  const ipoProceeds = Math.round(co.valuation * 0.35);
  const postIpoValuation = co.valuation + ipoProceeds;
  const sharePrice = Math.max(5, Number((postIpoValuation / co.totalShares).toFixed(2)));
  const exchangeName = getExchangeForCountry(life.countryCode);

  const next: LifeState = {
    ...life,
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 18)
      ),
    },
    company: {
      ...co,
      isPublic: true,
      ipoYearAge: life.age,
      exchangeName,
      cashReserves: co.cashReserves + ipoProceeds,
      valuation: postIpoValuation,
      stockPrice: sharePrice,
      prevStockPrice: sharePrice,
      ceoOwnershipPct: ceoStake,
      boardApproval: clampStat(co.boardApproval + 10),
      credibility: clampStat(cred + 8),
    },
  };

  return {
    life: next,
    message: {
      en: `IPO BELL RUNG! ${co.name.en} (${co.ticker}) listed on ${exchangeName}!`,
      vi: `ĐÁNH CỒNG IPO THÀNH CÔNG! ${co.name.vi} (${co.ticker}) chính thức niêm yết trên ${exchangeName}!`,
    },
    tone: 'milestone',
    sound: 'positive',
  };
}

export function executeStockAction(
  life: LifeState,
  action: 'issueDividend' | 'sellShares' | 'buyback'
): CompanyActionOutcome {
  if (!life.company || !life.company.isPublic) {
    return {
      life,
      message: { en: 'Company must be public (IPO) first.', vi: 'Công ty cần niêm yết (IPO) trước.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const stockKey = `corp_stock_${action}`;
  if (getYearlyActionCount(life, stockKey) >= 1) {
    return {
      life,
      message: {
        en: 'This corporate equity action can only be executed once per calendar year.',
        vi: 'Nghiệp vụ cổ phiếu này chỉ được thực hiện tối đa 1 lần mỗi năm.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);

  if (action === 'issueDividend') {
    const payout = Math.max(250_000, Math.round(co.cashReserves * (Math.max(5, co.dividendPayoutPct) / 100)));
    if (co.cashReserves < payout + 250_000) {
      return {
        life,
        message: {
          en: 'Need larger corporate cash reserves before issuing dividends.',
          vi: 'Quỹ tiền mặt công ty cần lớn hơn để chia cổ tức.',
        },
        tone: 'negative',
        sound: 'negative',
      };
    }
    const personalShare = Math.round(payout * co.ceoOwnershipPct * 0.8);
    const next: LifeState = {
      ...life,
      yearlyActionCounts: withIncrementedYearlyAction(life, stockKey),
      cash: life.cash + personalShare,
      company: {
        ...co,
        cashReserves: co.cashReserves - payout,
        boardApproval: clampStat(co.boardApproval + 4),
      },
    };
    return {
      life: next,
      cashDeltaPersonal: personalShare,
      message: {
        en: 'Issued special dividend to shareholders (after-tax share deposited).',
        vi: 'Đã chi trả cổ tức đặc biệt (phần thực nhận sau thuế đã về ví cá nhân).',
      },
      tone: 'positive',
      sound: 'positive',
    };
  }

  if (action === 'sellShares') {
    if (co.ceoOwnershipPct <= 0.1) {
      return {
        life,
        message: {
          en: 'Minimum 10% executive stake required.',
          vi: 'Cần giữ tối thiểu 10% cổ phần điều hành.',
        },
        tone: 'negative',
        sound: 'negative',
      };
    }
    const stakeToSell = 0.05;
    const grossProceeds = Math.round(co.stockPrice * co.totalShares * stakeToSell);
    const netProceeds = Math.round(grossProceeds * 0.8);
    const nextStake = Number((co.ceoOwnershipPct - stakeToSell).toFixed(2));
    const nextStockPrice = Math.max(1, Number((co.stockPrice * 0.96).toFixed(2)));
    const next: LifeState = {
      ...life,
      yearlyActionCounts: withIncrementedYearlyAction(life, stockKey),
      cash: life.cash + netProceeds,
      company: {
        ...co,
        ceoOwnershipPct: nextStake,
        prevStockPrice: co.stockPrice,
        stockPrice: nextStockPrice,
        valuation: Math.round(nextStockPrice * co.totalShares),
        boardApproval: clampStat(co.boardApproval - 4),
        credibility: clampStat((co.credibility ?? 55) - 3),
      },
    };
    return {
      life: next,
      cashDeltaPersonal: netProceeds,
      message: {
        en: `Sold 5% personal stake (${Math.round(nextStake * 100)}% ownership remaining).`,
        vi: `Đã bán 5% cổ phần cá nhân (còn nắm giữ ${Math.round(nextStake * 100)}%).`,
      },
      tone: 'positive',
      sound: 'positive',
    };
  }

  const buybackCost = Math.max(300_000, Math.round(co.stockPrice * co.totalShares * 0.04));
  if (co.cashReserves < buybackCost + 200_000) {
    return {
      life,
      message: {
        en: 'Insufficient corporate cash reserves for stock buyback.',
        vi: 'Quỹ tiền mặt công ty không đủ để mua lại cổ phiếu quỹ.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const boostedPrice = Number((co.stockPrice * 1.07).toFixed(2));
  const nextStake = Math.min(0.85, Number((co.ceoOwnershipPct + 0.02).toFixed(3)));
  const next: LifeState = {
    ...life,
    yearlyActionCounts: withIncrementedYearlyAction(life, stockKey),
    company: {
      ...co,
      cashReserves: co.cashReserves - buybackCost,
      prevStockPrice: co.stockPrice,
      stockPrice: boostedPrice,
      valuation: Math.round(boostedPrice * co.totalShares),
      ceoOwnershipPct: nextStake,
      boardApproval: clampStat(co.boardApproval + 4),
      credibility: clampStat((co.credibility ?? 55) + 2),
    },
  };
  return {
    life: next,
    message: {
      en: `Completed stock buyback—${co.ticker} shares climbed +7%.`,
      vi: `Hoàn tất mua lại cổ phiếu quỹ—giá ${co.ticker} tăng +7%.`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

// ===================== DIRECT COMPANY OWNERSHIP (INJECT CAPITAL, STARTUP, BUYOUT) =====================

export function ceoInjectPersonalCapital(
  life: LifeState,
  amountUsd: number
): CompanyActionOutcome {
  if (!life.company || !life.career?.isCeo || life.career.retired) {
    return {
      life,
      message: {
        en: 'You must be an active CEO to inject personal capital.',
        vi: 'Bạn cần đang là CEO đương nhiệm để bơm vốn cá nhân.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (getYearlyActionCount(life, 'investment_tx') >= 2) {
    return {
      life,
      message: {
        en: 'Annual investment & capital injection limit reached (max 2/yr). Returns settle at next Age Up.',
        vi: 'Đã đạt giới hạn 2 giao dịch đầu tư/bơm vốn trong năm nay. Hãy sang tuổi mới để kết toán.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  const cleanAmount = Math.round(amountUsd);
  if (cleanAmount <= 0 || !Number.isFinite(cleanAmount)) {
    return {
      life,
      message: { en: 'Enter a valid investment amount.', vi: 'Vui lòng chọn số vốn đầu tư hợp lệ.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.cash < cleanAmount || life.cash < 0) {
    return {
      life,
      message: {
        en: 'Insufficient personal cash balance for this capital injection (investments cannot be debt-funded).',
        vi: 'Số dư tiền mặt cá nhân không đủ để bơm khoản vốn này (không thể đầu tư bằng tiền vay nợ).',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const ratio = cleanAmount / Math.max(200_000, co.valuation);
  const approvalBoost = Math.max(5, Math.min(25, Math.round(5 + ratio * 45)));
  const credBoost = Math.max(2, Math.min(10, Math.round(2 + ratio * 15)));

  let nextOwnership = co.ceoOwnershipPct;
  let equityGainPct = 0;
  if (co.ceoOwnershipPct < 1) {
    const rawGain = Math.min(1 - co.ceoOwnershipPct, cleanAmount / Math.max(1, co.valuation + cleanAmount));
    nextOwnership = Math.min(1, Number((co.ceoOwnershipPct + rawGain).toFixed(4)));
    equityGainPct = Number(((nextOwnership - co.ceoOwnershipPct) * 100).toFixed(2));
  }

  // Deferred settlement: cash reserves & equity update, while valuation & returns settle organically at Age Up
  const nextReserves = co.cashReserves + cleanAmount;

  const nextCompany: CompanyState = {
    ...co,
    cashReserves: nextReserves,
    boardApproval: clampStat(co.boardApproval + approvalBoost),
    credibility: clampStat((co.credibility ?? 55) + credBoost),
    ceoOwnershipPct: nextOwnership,
  };

  const next: LifeState = {
    ...life,
    cash: life.cash - cleanAmount,
    yearlyActionCounts: withIncrementedYearlyAction(life, 'investment_tx'),
    company: nextCompany,
  };

  const equityNoteEn =
    equityGainPct > 0
      ? ` & expanded CEO equity by +${equityGainPct.toFixed(1)}% (${(nextOwnership * 100).toFixed(1)}% total)`
      : '';
  const equityNoteVi =
    equityGainPct > 0
      ? ` & tăng cổ phần CEO thêm +${equityGainPct.toFixed(1)}% (tổng ${(nextOwnership * 100).toFixed(1)}%)`
      : '';

  return {
    life: next,
    cashDeltaPersonal: -cleanAmount,
    message: {
      en: `Injected personal capital into ${co.name.en}: Board Approval +${approvalBoost}%, Credibility +${credBoost}%${equityNoteEn}.`,
      vi: `Đã bơm vốn cá nhân vào ${co.name.vi}: Ủng hộ HĐQT +${approvalBoost}%, Tín nhiệm +${credBoost}%${equityNoteVi}.`,
    },
    tone: 'positive',
    sound: 'positive',
  };
}

export interface FoundStartupInput {
  companyName: string;
  sectorId: StartupSectorSpec['id'];
  seedInvestmentUsd: number;
}

export function foundStartupCompany(
  life: LifeState,
  input: FoundStartupInput
): CompanyActionOutcome {
  if (life.age < 18) {
    return {
      life,
      message: {
        en: 'You must be at least 18 years old to found a company.',
        vi: 'Bạn cần đủ 18 tuổi để thành lập doanh nghiệp.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.prisonYearsLeft > 0) {
    return {
      life,
      message: {
        en: 'Cannot register a company while incarcerated.',
        vi: 'Không thể thành lập doanh nghiệp khi đang thụ án.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if ((life.businessBanUntilAge ?? 0) > life.age) {
    return {
      life,
      message: {
        en: `Legal bankruptcy restriction active: you cannot incorporate a new company until age ${life.businessBanUntilAge}.`,
        vi: `Đang chịu lệnh cấm kinh doanh sau phá sản: bạn chỉ có thể mở doanh nghiệp mới từ tuổi ${life.businessBanUntilAge}.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const cleanSeed = Math.round(input.seedInvestmentUsd);
  if (cleanSeed < MIN_STARTUP_SEED_USD) {
    return {
      life,
      message: {
        en: 'Seed investment is below the statutory minimum capital requirement.',
        vi: 'Số vốn hạt giống thấp hơn mức vốn điều lệ tối thiểu để thành lập công ty.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.cash < cleanSeed) {
    return {
      life,
      message: {
        en: 'Insufficient personal cash for this seed investment.',
        vi: 'Tiền mặt cá nhân không đủ cho mức vốn hạt giống này.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const sector = STARTUP_SECTORS.find((s) => s.id === input.sectorId) ?? STARTUP_SECTORS[0];
  const trimmedName = input.companyName.trim();
  const safeName =
    trimmedName.length > 0 ? trimmedName.slice(0, 40) : `${life.name.split(' ')[0]} Ventures`;

  const letters = safeName.replace(/[^A-Za-z]/g, '').toUpperCase();
  const ticker =
    (letters.slice(0, 2) || sector.tickerPrefix) +
    (sector.tickerPrefix.slice(0, 1) || 'X') +
    (life.countryCode === 'VN' ? 'N' : '');

  const annualRevenue = Math.round(cleanSeed * Math.min(1.4, sector.revenueMultiple * 0.8));
  const employees = Math.max(6, Math.min(120, Math.round(cleanSeed / 25_000)));
  const ceoSalary = Math.min(320_000, Math.max(50_000, Math.round(cleanSeed * 0.12)));
  const netProfit = Math.round(annualRevenue * sector.marginFactor * 0.7);
  const operatingExpenses = Math.max(20_000, annualRevenue - netProfit);
  const hasMba = (life.education.completedPostgrads ?? []).includes('mba');
  const hasAiCert = (life.education.licenses ?? []).includes('ai_cloud');
  const mbaValMult = hasMba ? 1.1 : 1.0;
  const aiValMult = hasAiCert && sector.id === 'ai_software' ? 1.12 : 1.0;
  const valuation = Math.round(cleanSeed * Math.min(2.8, sector.valuationMultiple * 0.85) * mbaValMult * aiValMult);
  const totalShares = 1_000_000;
  const stockPrice = Number(Math.max(0.25, valuation / totalShares).toFixed(2));
  const initialBoardApproval = hasMba ? 95 : 90;
  const startingCred = clampStat(
    Math.min(72, Math.max(38, (life.personalCredibility ?? 56) + (hasMba ? 6 : 0)))
  );

  const newCompany = ensureCompanyHydrated(
    {
      id: makeId('startup'),
      name: { en: safeName, vi: safeName },
      sector: sector.name,
      trackId: sector.trackId,
      foundedAge: life.age,
      valuation,
      annualRevenue,
      operatingExpenses,
      netProfit,
      cashReserves: cleanSeed,
      debt: 0,
      marketSharePct: Number(Math.min(12, 0.7 + Math.log10(Math.max(10, cleanSeed / 1000)) * 1.1).toFixed(1)),
      employeeMorale: 82,
      employeeCompetence: hasMba ? 70 : 62,
      brandReputation: 58,
      boardApproval: initialBoardApproval,
      credibility: startingCred,
      consecutiveLossYears: 0,
      macroCycle: 'stable',
      employees,
      payTier: 'competitive',
      ceoSalary,
      ceoBonusPct: 10,
      dividendPayoutPct: 10,
      rndLevel: 1,
      consecutiveProfitYears: 0,
      acquiredIds: [],
      marketCycle: life.marketCycle ?? 'sideways',
      isPublic: false,
      exchangeName: getExchangeForCountry(life.countryCode),
      ticker,
      stockPrice,
      prevStockPrice: stockPrice,
      totalShares,
      ceoOwnershipPct: 1.0,
      ipoYearAge: null,
      yearlyActionsUsed: 0,
      launchedProducts: [],
    },
    life.countryCode
  );

  const former =
    life.career && !life.career.retired
      ? [...life.formerCareers, life.career.title]
      : life.formerCareers;

  const next: LifeState = {
    ...life,
    cash: life.cash - cleanSeed,
    peakSalary: Math.max(life.peakSalary, ceoSalary),
    formerCareers: former,
    presidency: null,
    uniformed: null,
    intelligence: null,
    company: newCompany,
    career: {
      trackId: sector.trackId,
      title: { en: `Founder & CEO (${safeName})`, vi: `Nhà sáng lập & CEO (${safeName})` },
      levelIndex: 6,
      salary: ceoSalary,
      performance: 80,
      supervisorApproval: 90,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
      isCeo: true,
      isPresident: false,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 12)
      ),
    },
  };

  return {
    life: next,
    cashDeltaPersonal: -cleanSeed,
    message: {
      en: `Founded ${safeName} in ${sector.name.en}! Manage production, suppliers, and Credibility carefully to scale sustainably.`,
      vi: `Đã thành lập ${safeName} trong lĩnh vực ${sector.name.vi}! Hãy quản trị chặt sản lượng, nhà cung cấp và Tín nhiệm để tăng trưởng bền vững.`,
    },
    tone: 'milestone',
    sound: 'positive',
  };
}

export function buyoutExistingCompany(
  life: LifeState,
  listingId: string
): CompanyActionOutcome {
  if (life.age < 18) {
    return {
      life,
      message: {
        en: 'You must be at least 18 years old to acquire a company.',
        vi: 'Bạn cần đủ 18 tuổi để mua lại doanh nghiệp.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.prisonYearsLeft > 0) {
    return {
      life,
      message: {
        en: 'Cannot execute corporate buyouts while incarcerated.',
        vi: 'Không thể thực hiện thương vụ mua lại khi đang thụ án.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if ((life.businessBanUntilAge ?? 0) > life.age) {
    return {
      life,
      message: {
        en: `Bankruptcy restriction prohibits corporate buyouts until age ${life.businessBanUntilAge}.`,
        vi: `Lệnh cấm sau phá sản không cho phép thâu tóm doanh nghiệp trước tuổi ${life.businessBanUntilAge}.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const buyoutKey = 'company_buyout';
  if (getYearlyActionCount(life, buyoutKey) >= 1) {
    return {
      life,
      message: {
        en: 'Regulatory review limits you to 1 corporate buyout per calendar year. Age up to acquire another company.',
        vi: 'Quy định chống độc quyền chỉ cho phép tối đa 1 thương vụ mua lại công ty mỗi năm. Hãy sang tuổi mới để tiếp tục.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const listing = COMPANIES_FOR_SALE.find((c) => c.id === listingId);
  if (!listing) {
    return {
      life,
      message: { en: 'Company listing not found.', vi: 'Không tìm thấy doanh nghiệp rao bán này.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.cash < listing.askingPriceUsd) {
    return {
      life,
      message: {
        en: 'Insufficient personal cash to buy out this company outright.',
        vi: 'Tiền mặt cá nhân không đủ để mua đứt doanh nghiệp này.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const ceoSalary = Math.min(5_000_000, Math.max(100_000, Math.round(listing.netProfitUsd * 0.1)));
  const totalShares = listing.valuationUsd >= 100_000_000 ? 10_000_000 : 1_000_000;
  const stockPrice = Number(Math.max(1, listing.valuationUsd / totalShares).toFixed(2));
  const operatingExpenses = Math.max(50_000, listing.annualRevenueUsd - listing.netProfitUsd);
  const startCred = clampStat(
    Math.min(82, Math.max(45, (life.personalCredibility ?? 64) + (listing.tier === 'megacap' ? 10 : 4)))
  );

  const boughtCompany = ensureCompanyHydrated(
    {
      id: makeId('buyout'),
      name: listing.name,
      sector: listing.sector,
      trackId: listing.trackId,
      foundedAge: life.age,
      valuation: listing.valuationUsd,
      annualRevenue: listing.annualRevenueUsd,
      operatingExpenses,
      netProfit: listing.netProfitUsd,
      cashReserves: listing.cashReservesUsd,
      debt: 0,
      marketSharePct: listing.marketSharePct,
      employeeMorale: 75,
      employeeCompetence: listing.tier === 'megacap' ? 78 : listing.tier === 'midcap' ? 70 : 64,
      brandReputation: 74,
      boardApproval: 86,
      credibility: startCred,
      consecutiveLossYears: 0,
      macroCycle: 'stable',
      employees: listing.employees,
      payTier: 'competitive',
      ceoSalary,
      ceoBonusPct: 12,
      dividendPayoutPct: 15,
      rndLevel: listing.tier === 'megacap' ? 4 : listing.tier === 'midcap' ? 2 : 1,
      consecutiveProfitYears: 1,
      acquiredIds: [],
      marketCycle: life.marketCycle ?? 'sideways',
      isPublic: false,
      exchangeName: getExchangeForCountry(life.countryCode),
      ticker: listing.ticker,
      stockPrice,
      prevStockPrice: stockPrice,
      totalShares,
      ceoOwnershipPct: 1.0,
      ipoYearAge: null,
      yearlyActionsUsed: 0,
      launchedProducts: [],
    },
    life.countryCode
  );

  const former =
    life.career && !life.career.retired
      ? [...life.formerCareers, life.career.title]
      : life.formerCareers;

  const next: LifeState = {
    ...life,
    yearlyActionCounts: withIncrementedYearlyAction(life, buyoutKey),
    cash: life.cash - listing.askingPriceUsd,
    peakSalary: Math.max(life.peakSalary, ceoSalary),
    formerCareers: former,
    presidency: null,
    uniformed: null,
    intelligence: null,
    company: boughtCompany,
    career: {
      trackId: listing.trackId,
      title: { en: `Owner & CEO (${listing.name.en})`, vi: `Chủ sở hữu & CEO (${listing.name.vi})` },
      levelIndex: 6,
      salary: ceoSalary,
      performance: 82,
      supervisorApproval: 86,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
      isCeo: true,
      isPresident: false,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 14)
      ),
    },
  };

  return {
    life: next,
    cashDeltaPersonal: -listing.askingPriceUsd,
    message: {
      en: `Buyout closed! You acquired 100% of ${listing.name.en} and took the helm as Owner & CEO.`,
      vi: `Thương vụ hoàn tất! Bạn đã mua đứt 100% ${listing.name.vi} và nắm quyền Chủ sở hữu & CEO.`,
    },
    tone: 'milestone',
    sound: 'positive',
  };
}

export interface LaunchProductInput {
  productName: string;
  categoryId: ProductCategoryId;
  pricingTier: ProductPricingTier;
  rdBudgetUsd: number;
  marketingBlitz: boolean;
}

export function launchFlagshipProduct(
  life: LifeState,
  input: LaunchProductInput,
  rng = Math.random
): CompanyActionOutcome {
  if (!life.company || !life.career?.isCeo || life.career.retired) {
    return {
      life,
      message: { en: 'Requires an active CEO role.', vi: 'Cần đang giữ vai trò CEO.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (getYearlyActionCount(life, 'corp_launch_product') >= 1) {
    return {
      life,
      message: {
        en: 'You can launch at most 1 product line per calendar year.',
        vi: 'Mỗi năm chỉ được ra mắt tối đa 1 dòng sản phẩm mới.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const co = ensureCompanyHydrated(life.company, life.countryCode);
  if (co.yearlyActionsUsed >= MAX_CEO_YEARLY_ACTIONS) {
    return {
      life,
      message: {
        en: 'Executive action limit reached for this year (4/4). Age up to continue.',
        vi: 'Đã dùng hết 4/4 lượt điều hành năm nay. Hãy sang tuổi mới.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const template =
    FLAGSHIP_PRODUCT_TEMPLATES.find((t) => t.id === input.categoryId) ??
    FLAGSHIP_PRODUCT_TEMPLATES[0];
  const pricing =
    PRODUCT_PRICING_TIERS.find((p) => p.id === input.pricingTier) ??
    PRODUCT_PRICING_TIERS[1];

  const cleanRd = Math.max(template.minRdUsd, Math.round(input.rdBudgetUsd));
  const marketingCost = input.marketingBlitz ? template.marketingCostUsd : 0;
  const totalCost = cleanRd + marketingCost;

  if (co.cashReserves < totalCost) {
    return {
      life,
      message: {
        en: 'Insufficient Corporate Cash Reserves for this R&D + Marketing budget.',
        vi: 'Quỹ tiền mặt công ty không đủ cho ngân sách R&D + Marketing này.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const trimmedName = input.productName.trim();
  const safeProductName =
    trimmedName.length > 0 ? trimmedName.slice(0, 42) : template.defaultProductName.en;

  const budgetRatio = Math.min(1, cleanRd / Math.max(500_000, co.annualRevenue * 0.35));
  const hasAiCert = (life.education.licenses ?? []).includes('ai_cloud');
  const aiViralBoost =
    hasAiCert && (input.categoryId === 'ai_model' || co.trackId === 'software') ? 0.06 : 0;
  const credBonus = ((co.credibility ?? 55) - 50) * 0.002;
  const viralChance = Math.min(
    0.65,
    0.18 +
      budgetRatio * 0.22 +
      Math.min(0.12, co.rndLevel * 0.02) +
      (input.marketingBlitz ? 0.08 : 0) +
      (life.stats.smarts >= 80 ? 0.05 : 0) +
      pricing.viralBonus +
      aiViralBoost +
      credBonus
  );
  const recallChance = Math.max(
    0.1,
    0.26 - budgetRatio * 0.1 - Math.min(0.08, co.rndLevel * 0.012)
  );

  const roll = rng();
  const reception: LaunchedProductRecord['reception'] =
    roll < viralChance ? 'viral_hit' : roll < 1 - recallChance ? 'steady' : 'recall';

  let revenueImpactPct = 0;
  let stockImpactPct = 0;
  let repDelta = 0;
  let boardDelta = 0;
  let credDelta = 0;
  let shareDelta = 0;
  let nextCash = co.cashReserves - totalCost;
  let nextRevenue = co.annualRevenue;
  let nextValuation = co.valuation;
  let nextStockPrice = co.stockPrice;

  if (reception === 'viral_hit') {
    const revMult = Math.min(1.28, 1 + (template.viralMultiplier - 1) * 0.55 * pricing.marginMultiplier);
    revenueImpactPct = Math.round((revMult - 1) * 100);
    stockImpactPct = Math.round(revenueImpactPct * 0.7);
    nextRevenue = Math.round(co.annualRevenue * revMult);
    nextCash += Math.round(totalCost * 1.15);
    nextValuation = Math.round(co.valuation * (1 + stockImpactPct / 100));
    nextStockPrice = Number((co.stockPrice * (1 + stockImpactPct / 100)).toFixed(2));
    repDelta = 9;
    boardDelta = 10;
    credDelta = 8;
    shareDelta = 2.8;
  } else if (reception === 'steady') {
    revenueImpactPct = Math.round(10 * pricing.marginMultiplier);
    stockImpactPct = Math.round(revenueImpactPct * 0.6);
    nextRevenue = Math.round(co.annualRevenue * (1 + revenueImpactPct / 100));
    nextCash += Math.round(totalCost * 0.55);
    nextValuation = Math.round(co.valuation * (1 + stockImpactPct / 100));
    nextStockPrice = Number((co.stockPrice * (1 + stockImpactPct / 100)).toFixed(2));
    repDelta = 4;
    boardDelta = 4;
    credDelta = 3;
    shareDelta = 1.1;
  } else {
    revenueImpactPct = -12;
    stockImpactPct = -16;
    nextRevenue = Math.max(100_000, Math.round(co.annualRevenue * 0.88));
    nextCash -= Math.round(totalCost * 0.35);
    nextValuation = Math.max(200_000, Math.round(co.valuation * 0.84));
    nextStockPrice = Math.max(1, Number((co.stockPrice * 0.84).toFixed(2)));
    repDelta = -12;
    boardDelta = -11;
    credDelta = -14;
    shareDelta = -1.8;
  }

  const record: LaunchedProductRecord = {
    id: makeId('prod'),
    name: safeProductName,
    categoryId: input.categoryId,
    pricingTier: input.pricingTier,
    rdBudgetUsd: cleanRd,
    marketingBlitz: input.marketingBlitz,
    launchedAge: life.age,
    reception,
    revenueImpactPct,
    stockImpactPct,
  };

  const nextProducts = (co.products ?? []).map((p) =>
    p.retired
      ? p
      : {
          ...p,
          demand: clampStat(p.demand + (reception === 'viral_hit' ? 10 : reception === 'steady' ? 4 : -8)),
        }
  );

  const nextCompany: CompanyState = {
    ...co,
    cashReserves: nextCash,
    annualRevenue: nextRevenue,
    valuation: nextValuation,
    prevStockPrice: co.stockPrice,
    stockPrice: nextStockPrice,
    brandReputation: clampStat(co.brandReputation + repDelta),
    boardApproval: clampStat(co.boardApproval + boardDelta),
    credibility: clampStat((co.credibility ?? 55) + credDelta),
    marketSharePct: Math.max(0.5, Math.min(95, Number((co.marketSharePct + shareDelta).toFixed(1)))),
    yearlyActionsUsed: co.yearlyActionsUsed + 1,
    launchedProducts: [record, ...(co.launchedProducts ?? [])].slice(0, 12),
    products: nextProducts,
  };

  const nextLife: LifeState = {
    ...life,
    company: nextCompany,
    yearlyActionCounts: withIncrementedYearlyAction(life, 'corp_launch_product'),
    fame:
      reception === 'viral_hit'
        ? { ...life.fame, level: clampStat(life.fame.level + 6), fans: life.fame.fans + 180_000 }
        : life.fame,
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness +
          applyLooksScaledHappinessDelta(
            life.stats.looks,
            reception === 'viral_hit' ? 12 : reception === 'steady' ? 4 : -10
          )
      ),
    },
  };

  const message: LocalizedText =
    reception === 'viral_hit'
      ? {
          en: `FLAGSHIP LAUNCH SUCCESS: "${safeProductName}" gained wide acclaim! Revenue +${revenueImpactPct}%, Credibility +${credDelta}%.`,
          vi: `RA MẮT SẢN PHẨM THÀNH CÔNG: "${safeProductName}" được thị trường đón nhận mạnh mẽ! Doanh thu +${revenueImpactPct}%, Tín nhiệm +${credDelta}%.`,
        }
      : reception === 'steady'
      ? {
          en: `Flagship Launch: "${safeProductName}" achieved steady commercial traction (+${revenueImpactPct}% revenue).`,
          vi: `Ra mắt Sản phẩm: "${safeProductName}" đạt doanh số ổn định (+${revenueImpactPct}% doanh thu).`,
        }
      : {
          en: `PRODUCT RECALL: "${safeProductName}" suffered severe defects! Credibility ${credDelta}%, Valuation ${stockImpactPct}%.`,
          vi: `THU HỒI SẢN PHẨM: "${safeProductName}" gặp lỗi nghiêm trọng! Tín nhiệm ${credDelta}%, Định giá ${stockImpactPct}%.`,
        };

  return {
    life: nextLife,
    message,
    tone: reception === 'viral_hit' ? 'milestone' : reception === 'steady' ? 'positive' : 'negative',
    sound: reception === 'recall' ? 'negative' : 'positive',
  };
}
