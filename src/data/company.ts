import type {
  CompanyFacility,
  CompanyProduct,
  EmployeePayTier,
  FacilityKind,
  LocalizedText,
  MacroEconomyCycle,
  MoraleActivityId,
  SupplierOption,
} from '../types';

export interface PayTierConfig {
  id: EmployeePayTier;
  label: LocalizedText;
  description: LocalizedText;
  avgSalaryUsd: number;
  productivityBonus: number;
  moraleDeltaPerYear: number;
  rndBoost: number;
}

export const PAY_TIER_LIST: PayTierConfig[] = [
  {
    id: 'below_market',
    label: { en: 'Below Market', vi: 'Thấp hơn thị trường' },
    description: {
      en: 'Cuts payroll costs, but hurts morale and risks strikes or talent flight.',
      vi: 'Tiết kiệm quỹ lương ngắn hạn, nhưng dễ gây đình công và chảy máu chất xám.',
    },
    avgSalaryUsd: 26000,
    productivityBonus: 0.85,
    moraleDeltaPerYear: -8,
    rndBoost: 0.75,
  },
  {
    id: 'competitive',
    label: { en: 'Competitive', vi: 'Cạnh tranh' },
    description: {
      en: 'Market-standard pay and solid health benefits.',
      vi: 'Mức lương chuẩn thị trường kèm chế độ phúc lợi ổn định.',
    },
    avgSalaryUsd: 42000,
    productivityBonus: 1.0,
    moraleDeltaPerYear: 1,
    rndBoost: 1.0,
  },
  {
    id: 'above_market',
    label: { en: 'Above Market', vi: 'Cao hơn thị trường' },
    description: {
      en: 'Strong retention, higher output, and faster product delivery.',
      vi: 'Giữ chân nhân sự giỏi, tăng năng suất và tốc độ ra mắt sản phẩm.',
    },
    avgSalaryUsd: 62000,
    productivityBonus: 1.16,
    moraleDeltaPerYear: 5,
    rndBoost: 1.22,
  },
  {
    id: 'top_talent',
    label: { en: 'Top Talent', vi: 'Đãi ngộ đỉnh cao' },
    description: {
      en: 'Elite packages attracting top engineers, surging R&D and morale.',
      vi: 'Gói đãi ngộ hàng đầu thu hút nhân tài xuất chúng, bứt phá R&D.',
    },
    avgSalaryUsd: 88000,
    productivityBonus: 1.34,
    moraleDeltaPerYear: 9,
    rndBoost: 1.48,
  },
];

export interface AcquisitionTarget {
  id: string;
  name: LocalizedText;
  sector: LocalizedText;
  priceUsd: number;
  addedRevenueUsd: number;
  addedMarketSharePct: number;
  addedEmployees: number;
  addedReputation: number;
}

export const ACQUISITION_TARGETS: AcquisitionTarget[] = [
  {
    id: 'acq_cloudbits',
    name: { en: 'CloudBits Studio', vi: 'CloudBits Studio' },
    sector: { en: 'SaaS Tools', vi: 'Phần mềm SaaS' },
    priceUsd: 950_000,
    addedRevenueUsd: 520_000,
    addedMarketSharePct: 2.2,
    addedEmployees: 18,
    addedReputation: 3,
  },
  {
    id: 'acq_nexlogix',
    name: { en: 'NexLogix Freight', vi: 'Vận tải NexLogix' },
    sector: { en: 'Supply Chain', vi: 'Chuỗi cung ứng' },
    priceUsd: 2_400_000,
    addedRevenueUsd: 1_350_000,
    addedMarketSharePct: 4.5,
    addedEmployees: 42,
    addedReputation: 4,
  },
  {
    id: 'acq_verve_ai',
    name: { en: 'Verve AI Labs', vi: 'Phòng Lab Verve AI' },
    sector: { en: 'Applied AI', vi: 'Trí tuệ nhân tạo' },
    priceUsd: 5_200_000,
    addedRevenueUsd: 2_900_000,
    addedMarketSharePct: 6.8,
    addedEmployees: 65,
    addedReputation: 7,
  },
  {
    id: 'acq_titan_retail',
    name: { en: 'Titan OmniRetail', vi: 'Hệ thống Titan Omni' },
    sector: { en: 'Enterprise Commerce', vi: 'Thương mại quy mô lớn' },
    priceUsd: 11_500_000,
    addedRevenueUsd: 6_400_000,
    addedMarketSharePct: 9.5,
    addedEmployees: 140,
    addedReputation: 8,
  },
];

export const COMPANY_PRESETS_BY_TRACK: Record<
  string,
  { name: LocalizedText; sector: LocalizedText; tickerBase: string }
> = {
  software: {
    name: { en: 'Vanguard Cloud Systems', vi: 'Tập đoàn Công nghệ Vanguard' },
    sector: { en: 'Enterprise Software & AI', vi: 'Phần mềm & Trí tuệ nhân tạo' },
    tickerBase: 'VGD',
  },
  finance: {
    name: { en: 'Apex Capital Holdings', vi: 'Tập đoàn Tài chính Apex' },
    sector: { en: 'Global Asset Management', vi: 'Quản lý Tài sản & Đầu tư' },
    tickerBase: 'APX',
  },
  lawyer: {
    name: { en: 'Sterling & Partners Advisory', vi: 'Tập đoàn Tư vấn Sterling' },
    sector: { en: 'Corporate Law & Advisory', vi: 'Pháp lý & Tư vấn Doanh nghiệp' },
    tickerBase: 'STL',
  },
  sales: {
    name: { en: 'NovaPulse Commerce Group', vi: 'Tập đoàn Thương mại NovaPulse' },
    sector: { en: 'Omni-Channel Commerce', vi: 'Thương mại Đa kênh' },
    tickerBase: 'NVP',
  },
  creative: {
    name: { en: 'Lumina Media Group', vi: 'Tập đoàn Truyền thông Lumina' },
    sector: { en: 'Entertainment & Design', vi: 'Giải trí & Thiết kế' },
    tickerBase: 'LMN',
  },
  culinary: {
    name: { en: 'Golden Hearth Hospitality', vi: 'Tập đoàn Ẩm thực Golden Hearth' },
    sector: { en: 'Hospitality & Dining', vi: 'Nhà hàng & Khách sạn' },
    tickerBase: 'GHH',
  },
  creator: {
    name: { en: 'Prism Digital Network', vi: 'Mạng lưới Truyền thông Prism' },
    sector: { en: 'Digital Media', vi: 'Truyền thông Số' },
    tickerBase: 'PRS',
  },
  doctor: {
    name: { en: 'Vitalis MedGroup', vi: 'Tập đoàn Y tế Vitalis' },
    sector: { en: 'Healthcare & Biotech', vi: 'Y tế & Công nghệ sinh học' },
    tickerBase: 'VTL',
  },
};

export function getExchangeForCountry(countryCode: string): string {
  switch (countryCode) {
    case 'VN':
      return 'HOSE (VN-Index)';
    case 'US':
      return 'NASDAQ';
    case 'JP':
      return 'TSE (Nikkei)';
    case 'UK':
      return 'LSE (FTSE)';
    case 'KR':
      return 'KRX (KOSPI)';
    default:
      return 'NYSE';
  }
}

export const IPO_VALUATION_REQUIREMENT_USD = 10_000_000;
export const IPO_PROFIT_YEARS_REQUIREMENT = 3;
export const IPO_CREDIBILITY_REQUIREMENT = 65;
export const BANKRUPTCY_LOSS_STREAK_LIMIT = 5;
export const MAX_COMPANY_PRODUCTS = 6;
export const MAX_CEO_YEARLY_ACTIONS = 4;
export const MIN_STARTUP_SEED_USD = 25_000;

export interface StartupSectorSpec {
  id: 'ai_software' | 'fintech' | 'ecommerce' | 'biotech' | 'green_energy' | 'gaming_media';
  name: LocalizedText;
  description: LocalizedText;
  trackId: string;
  tickerPrefix: string;
  revenueMultiple: number;
  valuationMultiple: number;
  marginFactor: number;
}

export const STARTUP_SECTORS: StartupSectorSpec[] = [
  {
    id: 'ai_software',
    name: { en: 'AI & Software', vi: 'AI & Phần mềm' },
    description: {
      en: 'High valuation multiple & rapid SaaS scalability.',
      vi: 'Hệ số định giá cao và khả năng mở rộng phần mềm nhanh.',
    },
    trackId: 'software',
    tickerPrefix: 'AI',
    revenueMultiple: 1.45,
    valuationMultiple: 3.4,
    marginFactor: 0.32,
  },
  {
    id: 'fintech',
    name: { en: 'Fintech', vi: 'Công nghệ Tài chính (Fintech)' },
    description: {
      en: 'Digital payments, lending, and high-margin financial rails.',
      vi: 'Thanh toán số, tín dụng và hạ tầng tài chính biên lợi nhuận cao.',
    },
    trackId: 'finance',
    tickerPrefix: 'FN',
    revenueMultiple: 1.55,
    valuationMultiple: 3.1,
    marginFactor: 0.34,
  },
  {
    id: 'ecommerce',
    name: { en: 'E-Commerce', vi: 'Thương mại Điện tử' },
    description: {
      en: 'Strong top-line revenue velocity & consumer reach.',
      vi: 'Tốc độ tăng trưởng doanh thu mạnh và độ phủ khách hàng rộng.',
    },
    trackId: 'sales',
    tickerPrefix: 'EC',
    revenueMultiple: 1.85,
    valuationMultiple: 2.5,
    marginFactor: 0.24,
  },
  {
    id: 'biotech',
    name: { en: 'Biotech & Pharma', vi: 'Công nghệ Sinh học & Dược' },
    description: {
      en: 'Deep R&D patents with blockbuster valuation upside.',
      vi: 'Bằng sáng chế R&D chuyên sâu với tiềm năng định giá đột phá.',
    },
    trackId: 'doctor',
    tickerPrefix: 'BT',
    revenueMultiple: 1.25,
    valuationMultiple: 3.6,
    marginFactor: 0.3,
  },
  {
    id: 'green_energy',
    name: { en: 'Green Energy', vi: 'Năng lượng Xanh' },
    description: {
      en: 'Solar grids, battery storage, and steady infrastructure yield.',
      vi: 'Điện mặt trời, pin lưu trữ và dòng tiền hạ tầng bền vững.',
    },
    trackId: 'software',
    tickerPrefix: 'GE',
    revenueMultiple: 1.4,
    valuationMultiple: 2.9,
    marginFactor: 0.28,
  },
  {
    id: 'gaming_media',
    name: { en: 'Gaming & Media', vi: 'Game & Truyền thông Số' },
    description: {
      en: 'Hit-driven studios, streaming IP, and viral brand appeal.',
      vi: 'Studio giải trí, bản quyền nội dung số và sức lan tỏa thương hiệu.',
    },
    trackId: 'creative',
    tickerPrefix: 'GM',
    revenueMultiple: 1.6,
    valuationMultiple: 2.8,
    marginFactor: 0.29,
  },
];

export interface CompanyForSale {
  id: string;
  tier: 'small' | 'midcap' | 'megacap';
  name: LocalizedText;
  sector: LocalizedText;
  trackId: string;
  ticker: string;
  annualRevenueUsd: number;
  netProfitUsd: number;
  cashReservesUsd: number;
  employees: number;
  valuationUsd: number;
  askingPriceUsd: number;
  marketSharePct: number;
}

export const COMPANIES_FOR_SALE: CompanyForSale[] = [
  // Tier 1: Small / Private Ventures ($950K - $3M)
  {
    id: 'buyout_roastery',
    tier: 'small',
    name: { en: 'Solstice Artisan Coffee Chain', vi: 'Chuỗi Cà phê Rang xay Solstice' },
    sector: { en: 'Hospitality & Retail', vi: 'F&B & Bán lẻ' },
    trackId: 'culinary',
    ticker: 'SLC',
    annualRevenueUsd: 380_000,
    netProfitUsd: 95_000,
    cashReservesUsd: 90_000,
    employees: 16,
    valuationUsd: 1_050_000,
    askingPriceUsd: 970_000,
    marketSharePct: 1.4,
  },
  {
    id: 'buyout_saas_studio',
    tier: 'small',
    name: { en: 'PulseMetric Analytics Studio', vi: 'Công ty Phần mềm PulseMetric' },
    sector: { en: 'AI & Software', vi: 'AI & Phần mềm' },
    trackId: 'software',
    ticker: 'PMX',
    annualRevenueUsd: 920_000,
    netProfitUsd: 260_000,
    cashReservesUsd: 240_000,
    employees: 24,
    valuationUsd: 1_830_000,
    askingPriceUsd: 1_690_000,
    marketSharePct: 2.2,
  },
  {
    id: 'buyout_logistics_regional',
    tier: 'small',
    name: { en: 'HarborLine Express Logistics', vi: 'Vận tải & Kho vận HarborLine' },
    sector: { en: 'E-Commerce & Logistics', vi: 'Thương mại & Logistics' },
    trackId: 'sales',
    ticker: 'HLX',
    annualRevenueUsd: 1_850_000,
    netProfitUsd: 410_000,
    cashReservesUsd: 380_000,
    employees: 42,
    valuationUsd: 3_100_000,
    askingPriceUsd: 2_850_000,
    marketSharePct: 3.1,
  },
  // Tier 2: Mid-Cap Companies ($25M - $165M)
  {
    id: 'buyout_fintech_mid',
    tier: 'midcap',
    name: { en: 'ClearVault Digital Payments', vi: 'Công ty Thanh toán số ClearVault' },
    sector: { en: 'Fintech', vi: 'Công nghệ Tài chính (Fintech)' },
    trackId: 'finance',
    ticker: 'CVP',
    annualRevenueUsd: 14_500_000,
    netProfitUsd: 3_800_000,
    cashReservesUsd: 4_200_000,
    employees: 145,
    valuationUsd: 29_200_000,
    askingPriceUsd: 26_850_000,
    marketSharePct: 6.4,
  },
  {
    id: 'buyout_green_mid',
    tier: 'midcap',
    name: { en: 'Helios Grid Solar Corp', vi: 'Tập đoàn Điện mặt trời Helios Grid' },
    sector: { en: 'Green Energy', vi: 'Năng lượng Xanh' },
    trackId: 'software',
    ticker: 'HGS',
    annualRevenueUsd: 42_000_000,
    netProfitUsd: 10_500_000,
    cashReservesUsd: 12_000_000,
    employees: 320,
    valuationUsd: 82_000_000,
    askingPriceUsd: 75_500_000,
    marketSharePct: 11.2,
  },
  {
    id: 'buyout_biotech_mid',
    tier: 'midcap',
    name: { en: 'Aegis BioTherapeutics', vi: 'Tập đoàn Dược sinh học Aegis Bio' },
    sector: { en: 'Biotech & Pharma', vi: 'Công nghệ Sinh học & Dược' },
    trackId: 'doctor',
    ticker: 'ABT',
    annualRevenueUsd: 78_000_000,
    netProfitUsd: 21_000_000,
    cashReservesUsd: 24_000_000,
    employees: 510,
    valuationUsd: 161_000_000,
    askingPriceUsd: 148_000_000,
    marketSharePct: 14.5,
  },
  // Tier 3: Mega-Cap Enterprises ($1.3B - $12B+)
  {
    id: 'buyout_gaming_mega',
    tier: 'megacap',
    name: { en: 'Valhalla Interactive Entertainment', vi: 'Đế chế Game & Media Valhalla' },
    sector: { en: 'Gaming & Media', vi: 'Game & Truyền thông Số' },
    trackId: 'creative',
    ticker: 'VIE',
    annualRevenueUsd: 620_000_000,
    netProfitUsd: 175_000_000,
    cashReservesUsd: 210_000_000,
    employees: 2400,
    valuationUsd: 1_445_000_000,
    askingPriceUsd: 1_330_000_000,
    marketSharePct: 24.0,
  },
  {
    id: 'buyout_ai_conglomerate',
    tier: 'megacap',
    name: { en: 'OmniCore Global Cloud & Semiconductors', vi: 'Tập đoàn Bán dẫn & AI OmniCore' },
    sector: { en: 'AI & Software', vi: 'AI & Phần mềm' },
    trackId: 'software',
    ticker: 'OMC',
    annualRevenueUsd: 4_800_000_000,
    netProfitUsd: 1_450_000_000,
    cashReservesUsd: 2_100_000_000,
    employees: 14500,
    valuationUsd: 12_150_000_000,
    askingPriceUsd: 11_200_000_000,
    marketSharePct: 38.5,
  },
];

export interface FlagshipProductTemplate {
  id: 'ai_model' | 'smartphone' | 'autonomous_ev' | 'breakthrough_drug' | 'blockbuster_game';
  name: LocalizedText;
  defaultProductName: LocalizedText;
  description: LocalizedText;
  minRdUsd: number;
  maxRdUsd: number;
  marketingCostUsd: number;
  viralMultiplier: number;
}

export const FLAGSHIP_PRODUCT_TEMPLATES: FlagshipProductTemplate[] = [
  {
    id: 'ai_model',
    name: { en: 'Foundation AI Model', vi: 'Mô hình AI Nền tảng' },
    defaultProductName: { en: 'ApexCore AI-9', vi: 'ApexCore AI-9' },
    description: {
      en: 'Frontier reasoning model with enterprise API licensing.',
      vi: 'Mô hình trí tuệ nhân tạo thế hệ mới cấp phép API doanh nghiệp.',
    },
    minRdUsd: 150_000,
    maxRdUsd: 50_000_000,
    marketingCostUsd: 200_000,
    viralMultiplier: 1.48,
  },
  {
    id: 'smartphone',
    name: { en: 'Next-Gen Smartphone', vi: 'Điện thoại Thông minh Thế hệ Mới' },
    defaultProductName: { en: 'NovaPhone Ultra', vi: 'NovaPhone Ultra' },
    description: {
      en: 'Custom silicon flagship hardware targeting global retail.',
      vi: 'Thiết bị di động flagship chip tùy biến hướng tới thị trường toàn cầu.',
    },
    minRdUsd: 200_000,
    maxRdUsd: 60_000_000,
    marketingCostUsd: 350_000,
    viralMultiplier: 1.42,
  },
  {
    id: 'autonomous_ev',
    name: { en: 'Autonomous EV', vi: 'Xe Điện Tự Hành' },
    defaultProductName: { en: 'Veloce E-Drive', vi: 'Veloce E-Drive' },
    description: {
      en: 'Solid-state battery electric vehicle with Level-4 autonomy.',
      vi: 'Xe điện pin thể rắn tích hợp công nghệ tự lái cấp độ 4.',
    },
    minRdUsd: 400_000,
    maxRdUsd: 100_000_000,
    marketingCostUsd: 500_000,
    viralMultiplier: 1.52,
  },
  {
    id: 'breakthrough_drug',
    name: { en: 'Breakthrough Drug', vi: 'Dược phẩm Đột phá' },
    defaultProductName: { en: 'BioCure-X', vi: 'BioCure-X' },
    description: {
      en: 'Patented clinical therapy with massive global licensing upside.',
      vi: 'Liệu pháp điều trị lâm sàng độc quyền với tiềm năng thương mại lớn.',
    },
    minRdUsd: 300_000,
    maxRdUsd: 80_000_000,
    marketingCostUsd: 250_000,
    viralMultiplier: 1.56,
  },
  {
    id: 'blockbuster_game',
    name: { en: 'Blockbuster Video Game', vi: 'Siêu phẩm Game AAA' },
    defaultProductName: { en: 'Chronicle: Zero', vi: 'Chronicle: Zero' },
    description: {
      en: 'Open-world digital franchise engineered for global launch.',
      vi: 'Tựa game thế giới mở quy mô lớn phát hành đồng loạt toàn cầu.',
    },
    minRdUsd: 100_000,
    maxRdUsd: 35_000_000,
    marketingCostUsd: 180_000,
    viralMultiplier: 1.44,
  },
];

export interface PricingTierSpec {
  id: 'budget' | 'mass_market' | 'luxury';
  label: LocalizedText;
  hint: LocalizedText;
  viralBonus: number;
  marginMultiplier: number;
}

export const PRODUCT_PRICING_TIERS: PricingTierSpec[] = [
  {
    id: 'budget',
    label: { en: 'Budget', vi: 'Phổ thông' },
    hint: { en: 'High volume, lower unit margin', vi: 'Sản lượng lớn, biên lợi nhuận vừa' },
    viralBonus: 0.08,
    marginMultiplier: 0.85,
  },
  {
    id: 'mass_market',
    label: { en: 'Mass-Market', vi: 'Đại chúng' },
    hint: { en: 'Balanced adoption & strong cashflow', vi: 'Cân bằng doanh số và dòng tiền' },
    viralBonus: 0.04,
    marginMultiplier: 1.0,
  },
  {
    id: 'luxury',
    label: { en: 'Luxury', vi: 'Xa xỉ' },
    hint: { en: 'Premium margin, picky critics', vi: 'Lợi nhuận cao, khắt khe chất lượng' },
    viralBonus: -0.03,
    marginMultiplier: 1.28,
  },
];

// ==================== REBALANCED BITLIFE-INSPIRED BUSINESS DATA ====================

export interface CountryBusinessEconomics {
  countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  wageMultiplier: number;
  corporateTaxRate: number; // 0.20 - 0.30
  facilityCostMultiplier: number;
  consultantFeeUsd: number;
  auditFeeUsd: number;
  marketDemandScale: number;
}

export const COUNTRY_BUSINESS_ECONOMICS: Record<string, CountryBusinessEconomics> = {
  VN: {
    countryCode: 'VN',
    wageMultiplier: 0.32,
    corporateTaxRate: 0.2,
    facilityCostMultiplier: 0.45,
    consultantFeeUsd: 12_000,
    auditFeeUsd: 8_000,
    marketDemandScale: 0.72,
  },
  US: {
    countryCode: 'US',
    wageMultiplier: 1.35,
    corporateTaxRate: 0.26,
    facilityCostMultiplier: 1.25,
    consultantFeeUsd: 65_000,
    auditFeeUsd: 45_000,
    marketDemandScale: 1.35,
  },
  KR: {
    countryCode: 'KR',
    wageMultiplier: 0.85,
    corporateTaxRate: 0.24,
    facilityCostMultiplier: 0.9,
    consultantFeeUsd: 35_000,
    auditFeeUsd: 24_000,
    marketDemandScale: 1.0,
  },
  JP: {
    countryCode: 'JP',
    wageMultiplier: 0.95,
    corporateTaxRate: 0.3,
    facilityCostMultiplier: 1.05,
    consultantFeeUsd: 42_000,
    auditFeeUsd: 28_000,
    marketDemandScale: 1.08,
  },
  UK: {
    countryCode: 'UK',
    wageMultiplier: 1.15,
    corporateTaxRate: 0.25,
    facilityCostMultiplier: 1.15,
    consultantFeeUsd: 52_000,
    auditFeeUsd: 36_000,
    marketDemandScale: 1.12,
  },
};

export function getCountryBusinessEconomics(countryCode: string): CountryBusinessEconomics {
  return COUNTRY_BUSINESS_ECONOMICS[countryCode] ?? COUNTRY_BUSINESS_ECONOMICS.US;
}

export interface CredibilityTierInfo {
  id: 'disgraced' | 'fragile' | 'standard' | 'trusted' | 'bluechip';
  min: number;
  max: number;
  label: LocalizedText;
  description: LocalizedText;
  barColorClass: string;
  badgeClass: string;
  demandMultiplier: number;
  valuationMultiplier: number;
  loanAprPct: number | null; // null = blocked
  maxLoanMultipleOfEquity: number;
}

export const CREDIBILITY_TIERS: CredibilityTierInfo[] = [
  {
    id: 'disgraced',
    min: 0,
    max: 19,
    label: { en: 'Disgraced / Blacklisted', vi: 'Mất tín nhiệm / Vỡ nợ' },
    description: {
      en: 'Banks block standard credit, premium suppliers refuse contracts, and customers abandon the brand.',
      vi: 'Ngân hàng từ chối cho vay, nhà cung cấp cao cấp cắt hợp đồng và khách hàng quay lưng.',
    },
    barColorClass: 'bg-rose-600',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
    demandMultiplier: 0.62,
    valuationMultiplier: 0.52,
    loanAprPct: null,
    maxLoanMultipleOfEquity: 0,
  },
  {
    id: 'fragile',
    min: 20,
    max: 44,
    label: { en: 'Fragile', vi: 'Tín nhiệm Thấp' },
    description: {
      en: 'Lenders demand predatory 20%–28% interest rates and buyers remain skeptical of your reliability.',
      vi: 'Tổ chức tín dụng áp lãi suất 20%–28%/năm và đối tác dè chừng năng lực thanh toán.',
    },
    barColorClass: 'bg-amber-500',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
    demandMultiplier: 0.82,
    valuationMultiplier: 0.78,
    loanAprPct: 24,
    maxLoanMultipleOfEquity: 0.35,
  },
  {
    id: 'standard',
    min: 45,
    max: 69,
    label: { en: 'Standard', vi: 'Ổn định' },
    description: {
      en: 'Normal commercial standing with standard credit access and reliable mid-tier suppliers.',
      vi: 'Uy tín thương mại ở mức tiêu chuẩn, tiếp cận vốn vay và đối tác trung cấp bình thường.',
    },
    barColorClass: 'bg-sky-500',
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-300',
    demandMultiplier: 1.0,
    valuationMultiplier: 1.0,
    loanAprPct: 11.5,
    maxLoanMultipleOfEquity: 0.75,
  },
  {
    id: 'trusted',
    min: 70,
    max: 89,
    label: { en: 'Highly Trusted', vi: 'Uy tín Cao' },
    description: {
      en: 'Unlocks preferential 5.5% expansion loans, elite supply chains, and stronger buyer loyalty.',
      vi: 'Mở khóa gói vay ưu đãi 5,5%/năm, nhà cung cấp hạng nhất và tỷ lệ khách quay lại cao.',
    },
    barColorClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    demandMultiplier: 1.14,
    valuationMultiplier: 1.24,
    loanAprPct: 5.5,
    maxLoanMultipleOfEquity: 1.25,
  },
  {
    id: 'bluechip',
    min: 90,
    max: 100,
    label: { en: 'Blue-Chip Titan', vi: 'Tín nhiệm Đỉnh cao' },
    description: {
      en: 'Institutional-grade 4.2% credit, top valuation multiples, and enduring market resilience.',
      vi: 'Lãi suất ưu đãi cấp định chế 4,2%/năm, hệ số định giá tối đa và sức chống chịu vượt trội.',
    },
    barColorClass: 'bg-indigo-600',
    badgeClass: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    demandMultiplier: 1.26,
    valuationMultiplier: 1.45,
    loanAprPct: 4.2,
    maxLoanMultipleOfEquity: 1.75,
  },
];

export function getCredibilityTier(score: number): CredibilityTierInfo {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  for (const tier of CREDIBILITY_TIERS) {
    if (clamped >= tier.min && clamped <= tier.max) return tier;
  }
  return CREDIBILITY_TIERS[2];
}

export function getCredibilityCreditMultiplier(credibility: number): number {
  const clamped = Math.max(0, Math.min(100, Math.round(credibility)));
  if (clamped < 30) return 0.0;
  if (clamped < 60) return 0.6;
  if (clamped < 75) return 1.0;
  return 1.35;
}

export interface MacroCycleSpec {
  id: MacroEconomyCycle;
  label: LocalizedText;
  description: LocalizedText;
  demandMultiplier: number;
  supplierCostMultiplier: number;
  badgeClass: string;
}

export const MACRO_CYCLE_SPECS: Record<MacroEconomyCycle, MacroCycleSpec> = {
  expansion: {
    id: 'expansion',
    label: { en: 'Economic Expansion', vi: 'Tăng trưởng Kinh tế' },
    description: {
      en: 'Strong consumer spending (+12% demand) with steady supplier pricing.',
      vi: 'Sức mua thị trường tích cực (+12% nhu cầu) và giá nguyên liệu ổn định.',
    },
    demandMultiplier: 1.12,
    supplierCostMultiplier: 1.0,
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
  stable: {
    id: 'stable',
    label: { en: 'Balanced Market', vi: 'Thị trường Ổn định' },
    description: {
      en: 'Normal demand levels and predictable operating costs.',
      vi: 'Nhu cầu tiêu dùng và chi phí vận hành duy trì ở mức cân bằng.',
    },
    demandMultiplier: 1.0,
    supplierCostMultiplier: 1.0,
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  high_inflation: {
    id: 'high_inflation',
    label: { en: 'High Inflation', vi: 'Lạm phát Cao' },
    description: {
      en: 'Supplier unit costs surge +24% and price-sensitive demand drops -14%.',
      vi: 'Chi phí nhà cung cấp tăng mạnh +24% trong khi nhu cầu tiêu dùng giảm -14%.',
    },
    demandMultiplier: 0.86,
    supplierCostMultiplier: 1.24,
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  recession: {
    id: 'recession',
    label: { en: 'Recession', vi: 'Suy thoái Kinh tế' },
    description: {
      en: 'Consumer demand contracts sharply (-30%) and overproduction triggers heavy write-offs.',
      vi: 'Tổng cầu sụt giảm sâu (-30%); sản xuất dư thừa sẽ gây lỗ tồn kho nặng nề.',
    },
    demandMultiplier: 0.7,
    supplierCostMultiplier: 1.08,
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-300',
  },
};

export interface PortfolioProductTemplate {
  templateId: string;
  trackIds: string[];
  name: LocalizedText;
  marketBasePriceUsd: number;
  baseUnitCostUsd: number;
  baseDemand: number; // 0 - 100
  baseCompetition: number; // 0 - 100
  perishableDecayPct: number; // 50 - 100
  marketCapUnits: number; // saturation cap at full demand
  launchCostUsd: number;
}

export const PORTFOLIO_PRODUCT_CATALOG: PortfolioProductTemplate[] = [
  // Software / AI / Green Energy
  {
    templateId: 'prod_cloud_suite',
    trackIds: ['software'],
    name: { en: 'Enterprise Cloud Suite', vi: 'Bộ Giải pháp Đám mây Doanh nghiệp' },
    marketBasePriceUsd: 420,
    baseUnitCostUsd: 145,
    baseDemand: 72,
    baseCompetition: 58,
    perishableDecayPct: 55,
    marketCapUnits: 9500,
    launchCostUsd: 65_000,
  },
  {
    templateId: 'prod_edge_ai_chip',
    trackIds: ['software'],
    name: { en: 'Edge AI Accelerator Module', vi: 'Mô-đun Tăng tốc AI Biên' },
    marketBasePriceUsd: 880,
    baseUnitCostUsd: 390,
    baseDemand: 78,
    baseCompetition: 64,
    perishableDecayPct: 68,
    marketCapUnits: 6200,
    launchCostUsd: 110_000,
  },
  {
    templateId: 'prod_cyber_shield',
    trackIds: ['software'],
    name: { en: 'Zero-Trust Security License', vi: 'Bản quyền Bảo mật Zero-Trust' },
    marketBasePriceUsd: 310,
    baseUnitCostUsd: 105,
    baseDemand: 74,
    baseCompetition: 52,
    perishableDecayPct: 50,
    marketCapUnits: 11000,
    launchCostUsd: 55_000,
  },
  {
    templateId: 'prod_smart_inverter',
    trackIds: ['software'],
    name: { en: 'Smart Grid Solar Inverter', vi: 'Biến tần Điện Mặt trời Thông minh' },
    marketBasePriceUsd: 1150,
    baseUnitCostUsd: 560,
    baseDemand: 68,
    baseCompetition: 48,
    perishableDecayPct: 62,
    marketCapUnits: 4800,
    launchCostUsd: 120_000,
  },
  {
    templateId: 'prod_home_battery',
    trackIds: ['software'],
    name: { en: 'Residential Energy Wall', vi: 'Pin Lưu trữ Điện Gia đình' },
    marketBasePriceUsd: 2400,
    baseUnitCostUsd: 1280,
    baseDemand: 65,
    baseCompetition: 55,
    perishableDecayPct: 60,
    marketCapUnits: 3200,
    launchCostUsd: 150_000,
  },
  {
    templateId: 'prod_dev_copilot',
    trackIds: ['software'],
    name: { en: 'Automated Code Workbench', vi: 'Nền tảng Tự động hóa Lập trình' },
    marketBasePriceUsd: 260,
    baseUnitCostUsd: 88,
    baseDemand: 80,
    baseCompetition: 68,
    perishableDecayPct: 52,
    marketCapUnits: 12500,
    launchCostUsd: 50_000,
  },
  // Finance / Fintech / Law
  {
    templateId: 'prod_pos_terminal',
    trackIds: ['finance', 'lawyer'],
    name: { en: 'Smart Merchant POS Terminal', vi: 'Thiết bị Thanh toán POS Thông minh' },
    marketBasePriceUsd: 340,
    baseUnitCostUsd: 155,
    baseDemand: 70,
    baseCompetition: 56,
    perishableDecayPct: 60,
    marketCapUnits: 10500,
    launchCostUsd: 60_000,
  },
  {
    templateId: 'prod_payroll_rail',
    trackIds: ['finance', 'lawyer'],
    name: { en: 'Cross-Border Payroll Rail', vi: 'Hệ thống Thanh toán Lương Xuyên biên giới' },
    marketBasePriceUsd: 520,
    baseUnitCostUsd: 195,
    baseDemand: 73,
    baseCompetition: 50,
    perishableDecayPct: 50,
    marketCapUnits: 8200,
    launchCostUsd: 80_000,
  },
  {
    templateId: 'prod_compliance_vault',
    trackIds: ['finance', 'lawyer'],
    name: { en: 'Regulatory Audit & Tax Vault', vi: 'Phần mềm Kiểm toán & Tuân thủ Thuế' },
    marketBasePriceUsd: 680,
    baseUnitCostUsd: 240,
    baseDemand: 69,
    baseCompetition: 44,
    perishableDecayPct: 50,
    marketCapUnits: 6800,
    launchCostUsd: 90_000,
  },
  {
    templateId: 'prod_wealth_advisory',
    trackIds: ['finance', 'lawyer'],
    name: { en: 'Automated Treasury Desk', vi: 'Gói Quản trị Nguồn vốn Tự động' },
    marketBasePriceUsd: 950,
    baseUnitCostUsd: 380,
    baseDemand: 66,
    baseCompetition: 58,
    perishableDecayPct: 55,
    marketCapUnits: 5200,
    launchCostUsd: 105_000,
  },
  {
    templateId: 'prod_fraud_engine',
    trackIds: ['finance', 'lawyer'],
    name: { en: 'Real-Time Anti-Fraud API', vi: 'Hệ thống Chống Gian lận Giao dịch' },
    marketBasePriceUsd: 460,
    baseUnitCostUsd: 165,
    baseDemand: 76,
    baseCompetition: 54,
    perishableDecayPct: 52,
    marketCapUnits: 9200,
    launchCostUsd: 75_000,
  },
  {
    templateId: 'prod_contract_ai',
    trackIds: ['finance', 'lawyer'],
    name: { en: 'Corporate Contract Suite', vi: 'Bộ Công cụ Soạn thảo Hợp đồng' },
    marketBasePriceUsd: 390,
    baseUnitCostUsd: 140,
    baseDemand: 67,
    baseCompetition: 46,
    perishableDecayPct: 50,
    marketCapUnits: 8800,
    launchCostUsd: 55_000,
  },
  // Sales / E-Commerce / Retail
  {
    templateId: 'prod_smart_appliance',
    trackIds: ['sales'],
    name: { en: 'Smart Home Air Purifier', vi: 'Máy Lọc Không khí Thông minh' },
    marketBasePriceUsd: 240,
    baseUnitCostUsd: 118,
    baseDemand: 74,
    baseCompetition: 62,
    perishableDecayPct: 72,
    marketCapUnits: 14000,
    launchCostUsd: 50_000,
  },
  {
    templateId: 'prod_ergo_furniture',
    trackIds: ['sales'],
    name: { en: 'Ergonomic Office Chair', vi: 'Ghế Công thái học Văn phòng' },
    marketBasePriceUsd: 320,
    baseUnitCostUsd: 158,
    baseDemand: 71,
    baseCompetition: 58,
    perishableDecayPct: 66,
    marketCapUnits: 11500,
    launchCostUsd: 62_000,
  },
  {
    templateId: 'prod_athletic_footwear',
    trackIds: ['sales'],
    name: { en: 'Carbon-Plate Running Shoes', vi: 'Giày Chạy bộ Đế Carbon' },
    marketBasePriceUsd: 165,
    baseUnitCostUsd: 76,
    baseDemand: 77,
    baseCompetition: 69,
    perishableDecayPct: 78,
    marketCapUnits: 18000,
    launchCostUsd: 45_000,
  },
  {
    templateId: 'prod_carry_luggage',
    trackIds: ['sales'],
    name: { en: 'Aluminum Cabin Suitcase', vi: 'Vali Nhôm Hàng không Cao cấp' },
    marketBasePriceUsd: 290,
    baseUnitCostUsd: 138,
    baseDemand: 65,
    baseCompetition: 51,
    perishableDecayPct: 65,
    marketCapUnits: 10000,
    launchCostUsd: 58_000,
  },
  {
    templateId: 'prod_wireless_audio',
    trackIds: ['sales'],
    name: { en: 'Noise-Canceling Earbuds', vi: 'Tai nghe Chống ồn Chủ động' },
    marketBasePriceUsd: 185,
    baseUnitCostUsd: 88,
    baseDemand: 79,
    baseCompetition: 72,
    perishableDecayPct: 80,
    marketCapUnits: 17500,
    launchCostUsd: 52_000,
  },
  {
    templateId: 'prod_eco_cookware',
    trackIds: ['sales'],
    name: { en: 'Ceramic Induction Cookware Set', vi: 'Bộ Nồi Từ Phủ Gốm Cao cấp' },
    marketBasePriceUsd: 210,
    baseUnitCostUsd: 98,
    baseDemand: 68,
    baseCompetition: 54,
    perishableDecayPct: 62,
    marketCapUnits: 12500,
    launchCostUsd: 48_000,
  },
  // Culinary / F&B / Hospitality
  {
    templateId: 'prod_specialty_roast',
    trackIds: ['culinary'],
    name: { en: 'Single-Origin Specialty Coffee Pack', vi: 'Cà phê Đặc sản Rang mộc Đóng gói' },
    marketBasePriceUsd: 28,
    baseUnitCostUsd: 12,
    baseDemand: 76,
    baseCompetition: 63,
    perishableDecayPct: 92,
    marketCapUnits: 65000,
    launchCostUsd: 30_000,
  },
  {
    templateId: 'prod_artisan_tea',
    trackIds: ['culinary'],
    name: { en: 'Cold-Brew Botanical Tea Case', vi: 'Thùng Trà Thảo mộc Ủ lạnh' },
    marketBasePriceUsd: 34,
    baseUnitCostUsd: 15,
    baseDemand: 72,
    baseCompetition: 59,
    perishableDecayPct: 95,
    marketCapUnits: 58000,
    launchCostUsd: 32_000,
  },
  {
    templateId: 'prod_ready_meals',
    trackIds: ['culinary'],
    name: { en: 'Chef-Curated Healthy Meal Box', vi: 'Hộp Bữa ăn Dinh dưỡng Đóng sẵn' },
    marketBasePriceUsd: 46,
    baseUnitCostUsd: 22,
    baseDemand: 74,
    baseCompetition: 66,
    perishableDecayPct: 100,
    marketCapUnits: 46000,
    launchCostUsd: 42_000,
  },
  {
    templateId: 'prod_bakery_gift',
    trackIds: ['culinary'],
    name: { en: 'Seasonal Artisan Pastry Box', vi: 'Hộp Bánh Thủ công Quà tặng' },
    marketBasePriceUsd: 54,
    baseUnitCostUsd: 25,
    baseDemand: 69,
    baseCompetition: 55,
    perishableDecayPct: 96,
    marketCapUnits: 40000,
    launchCostUsd: 38_000,
  },
  {
    templateId: 'prod_craft_sauce',
    trackIds: ['culinary'],
    name: { en: 'Fermented Gourmet Condiment Set', vi: 'Bộ Gia vị Ủ thủ công Cao cấp' },
    marketBasePriceUsd: 38,
    baseUnitCostUsd: 16,
    baseDemand: 66,
    baseCompetition: 48,
    perishableDecayPct: 82,
    marketCapUnits: 52000,
    launchCostUsd: 35_000,
  },
  {
    templateId: 'prod_protein_bar',
    trackIds: ['culinary'],
    name: { en: 'Plant-Based Nutrition Pack', vi: 'Gói Thanh Dinh dưỡng Thực vật' },
    marketBasePriceUsd: 42,
    baseUnitCostUsd: 19,
    baseDemand: 73,
    baseCompetition: 61,
    perishableDecayPct: 88,
    marketCapUnits: 48000,
    launchCostUsd: 36_000,
  },
  // Healthcare / Biotech / Pharma
  {
    templateId: 'prod_diagnostic_kit',
    trackIds: ['doctor'],
    name: { en: 'Rapid Clinical Diagnostic Kit', vi: 'Bộ Kit Xét nghiệm Lâm sàng Nhanh' },
    marketBasePriceUsd: 195,
    baseUnitCostUsd: 82,
    baseDemand: 78,
    baseCompetition: 52,
    perishableDecayPct: 85,
    marketCapUnits: 15000,
    launchCostUsd: 95_000,
  },
  {
    templateId: 'prod_smart_monitor',
    trackIds: ['doctor'],
    name: { en: 'Wearable Cardiac Telemetry Patch', vi: 'Miếng dán Theo dõi Nhịp tim Y tế' },
    marketBasePriceUsd: 420,
    baseUnitCostUsd: 188,
    baseDemand: 75,
    baseCompetition: 56,
    perishableDecayPct: 74,
    marketCapUnits: 9200,
    launchCostUsd: 120_000,
  },
  {
    templateId: 'prod_metabolic_therapy',
    trackIds: ['doctor'],
    name: { en: 'Metabolic Support Capsule Course', vi: 'Liệu trình Viên nang Hỗ trợ Chuyển hóa' },
    marketBasePriceUsd: 140,
    baseUnitCostUsd: 54,
    baseDemand: 73,
    baseCompetition: 60,
    perishableDecayPct: 88,
    marketCapUnits: 20000,
    launchCostUsd: 85_000,
  },
  {
    templateId: 'prod_sterile_pack',
    trackIds: ['doctor'],
    name: { en: 'Hospital Sterile Surgical Pack', vi: 'Bộ Dụng cụ Phẫu thuật Vô trùng' },
    marketBasePriceUsd: 310,
    baseUnitCostUsd: 142,
    baseDemand: 70,
    baseCompetition: 46,
    perishableDecayPct: 80,
    marketCapUnits: 11000,
    launchCostUsd: 90_000,
  },
  {
    templateId: 'prod_biologic_vial',
    trackIds: ['doctor'],
    name: { en: 'Targeted Biologic Therapy Vial', vi: 'Lọ Thuốc Sinh học Nhắm đích' },
    marketBasePriceUsd: 1250,
    baseUnitCostUsd: 540,
    baseDemand: 77,
    baseCompetition: 49,
    perishableDecayPct: 90,
    marketCapUnits: 4500,
    launchCostUsd: 165_000,
  },
  {
    templateId: 'prod_telemed_hub',
    trackIds: ['doctor'],
    name: { en: 'Clinic Telemedicine Station', vi: 'Trạm Khám bệnh Từ xa Phòng mạch' },
    marketBasePriceUsd: 890,
    baseUnitCostUsd: 410,
    baseDemand: 68,
    baseCompetition: 50,
    perishableDecayPct: 62,
    marketCapUnits: 5400,
    launchCostUsd: 110_000,
  },
  // Gaming / Media / Creative
  {
    templateId: 'prod_indie_franchise',
    trackIds: ['creative', 'creator'],
    name: { en: 'Tactical RPG Digital Edition', vi: 'Tựa Game Nhập vai Chiến thuật' },
    marketBasePriceUsd: 58,
    baseUnitCostUsd: 21,
    baseDemand: 76,
    baseCompetition: 65,
    perishableDecayPct: 60,
    marketCapUnits: 42000,
    launchCostUsd: 55_000,
  },
  {
    templateId: 'prod_streaming_series',
    trackIds: ['creative', 'creator'],
    name: { en: 'Original Sci-Fi Anthology License', vi: 'Bản quyền Series Khoa học Viễn tưởng' },
    marketBasePriceUsd: 180,
    baseUnitCostUsd: 78,
    baseDemand: 71,
    baseCompetition: 60,
    perishableDecayPct: 64,
    marketCapUnits: 16000,
    launchCostUsd: 85_000,
  },
  {
    templateId: 'prod_creator_kit',
    trackIds: ['creative', 'creator'],
    name: { en: 'Studio Broadcast Microphone Kit', vi: 'Bộ Micro Thu âm Phòng thu Chuyên nghiệp' },
    marketBasePriceUsd: 230,
    baseUnitCostUsd: 108,
    baseDemand: 73,
    baseCompetition: 58,
    perishableDecayPct: 68,
    marketCapUnits: 13500,
    launchCostUsd: 52_000,
  },
  {
    templateId: 'prod_vr_headset',
    trackIds: ['creative', 'creator'],
    name: { en: 'Lightweight Spatial Headset', vi: 'Kính Thực tế ảo Siêu nhẹ' },
    marketBasePriceUsd: 540,
    baseUnitCostUsd: 275,
    baseDemand: 69,
    baseCompetition: 62,
    perishableDecayPct: 76,
    marketCapUnits: 7800,
    launchCostUsd: 115_000,
  },
  {
    templateId: 'prod_collectible_art',
    trackIds: ['creative', 'creator'],
    name: { en: 'Limited Collector Figurine Line', vi: 'Dòng Mô hình Sưu tầm Giới hạn' },
    marketBasePriceUsd: 95,
    baseUnitCostUsd: 42,
    baseDemand: 72,
    baseCompetition: 54,
    perishableDecayPct: 72,
    marketCapUnits: 26000,
    launchCostUsd: 42_000,
  },
  {
    templateId: 'prod_audio_library',
    trackIds: ['creative', 'creator'],
    name: { en: 'Commercial Soundtrack Catalog', vi: 'Kho Nhạc nền Bản quyền Thương mại' },
    marketBasePriceUsd: 145,
    baseUnitCostUsd: 52,
    baseDemand: 67,
    baseCompetition: 50,
    perishableDecayPct: 54,
    marketCapUnits: 18500,
    launchCostUsd: 48_000,
  },
];

export function getProductCatalogForTrack(trackId: string): PortfolioProductTemplate[] {
  const matched = PORTFOLIO_PRODUCT_CATALOG.filter((p) => p.trackIds.includes(trackId));
  return matched.length >= 4 ? matched : PORTFOLIO_PRODUCT_CATALOG.slice(0, 6);
}

export function buildSuppliersForTemplate(template: PortfolioProductTemplate): SupplierOption[] {
  const base = Math.max(4, template.baseUnitCostUsd);
  return [
    {
      id: `${template.templateId}_sup_bargain`,
      tier: 'bargain',
      name: { en: 'Low-Cost Spot Brokers', vi: 'Nguồn hàng Giá rẻ Tự do' },
      unitCostUsd: Math.max(2, Math.round(base * 0.68)),
      quality: 38,
      minCredibility: 0,
      reliability: 58,
      defectRiskPct: 24,
    },
    {
      id: `${template.templateId}_sup_standard`,
      tier: 'standard',
      name: { en: 'Regional Trade Partners', vi: 'Nhà cung ứng Khu vực Tiêu chuẩn' },
      unitCostUsd: Math.round(base * 0.96),
      quality: 64,
      minCredibility: 25,
      reliability: 78,
      defectRiskPct: 9,
    },
    {
      id: `${template.templateId}_sup_reliable`,
      tier: 'reliable',
      name: { en: 'Certified Precision Logistics', vi: 'Đối tác Cung ứng Đạt chuẩn Quốc tế' },
      unitCostUsd: Math.round(base * 1.18),
      quality: 83,
      minCredibility: 50,
      reliability: 92,
      defectRiskPct: 3,
    },
    {
      id: `${template.templateId}_sup_elite`,
      tier: 'elite',
      name: { en: 'Tier-1 Global Aerospace & OEM', vi: 'Nhà cung cấp Hạng nhất Toàn cầu' },
      unitCostUsd: Math.round(base * 1.38),
      quality: 96,
      minCredibility: 75,
      reliability: 98,
      defectRiskPct: 1,
    },
  ];
}

export function buildCompanyProductFromTemplate(
  template: PortfolioProductTemplate,
  scaleUnits: number,
  initialCredibility = 55
): CompanyProduct {
  const suppliers = buildSuppliersForTemplate(template);
  const chosenSupplier =
    initialCredibility >= 50
      ? suppliers[2]
      : initialCredibility >= 25
      ? suppliers[1]
      : suppliers[0];
  const initialUnits = Math.max(150, Math.min(template.marketCapUnits, Math.round(scaleUnits)));
  const initialMarketing = Math.max(8_000, Math.round(initialUnits * template.marketBasePriceUsd * 0.06));
  return {
    id: `${template.templateId}_${Math.random().toString(36).slice(2, 7)}`,
    templateId: template.templateId,
    name: template.name,
    lifecycleStage: 'growth',
    yearsActive: 0,
    demand: template.baseDemand,
    competition: template.baseCompetition,
    quality: chosenSupplier.quality,
    unitPriceUsd: template.marketBasePriceUsd,
    marketBasePriceUsd: template.marketBasePriceUsd,
    productionUnits: initialUnits,
    marketingBudgetUsd: initialMarketing,
    supplierId: chosenSupplier.id,
    suppliers,
    perishableDecayPct: template.perishableDecayPct,
    retired: false,
    lastUnitsProduced: initialUnits,
    lastUnitsSold: Math.round(initialUnits * 0.86),
    lastRevenueUsd: Math.round(initialUnits * 0.86 * template.marketBasePriceUsd),
    lastCogsUsd: Math.round(initialUnits * chosenSupplier.unitCostUsd),
    lastWriteOffUsd: Math.round(
      initialUnits * 0.14 * chosenSupplier.unitCostUsd * (template.perishableDecayPct / 100)
    ),
  };
}

export interface FacilityTemplate {
  kind: FacilityKind;
  name: LocalizedText;
  description: LocalizedText;
  purchasePriceUsd: number;
  annualRentUsd: number;
  ownedAnnualMaintenanceUsd: number;
  capacityUnits: number;
  staffCap: number;
}

export const FACILITY_TEMPLATES: Record<FacilityKind, FacilityTemplate> = {
  office: {
    kind: 'office',
    name: { en: 'Corporate Operations Office', vi: 'Văn phòng Điều hành Doanh nghiệp' },
    description: {
      en: 'Expands headcount limit and supports R&D, sales, and corporate administration.',
      vi: 'Mở rộng hạn mức nhân sự, hỗ trợ R&D, kinh doanh và vận hành quản trị.',
    },
    purchasePriceUsd: 380_000,
    annualRentUsd: 48_000,
    ownedAnnualMaintenanceUsd: 16_000,
    capacityUnits: 6_000,
    staffCap: 45,
  },
  warehouse: {
    kind: 'warehouse',
    name: { en: 'Distribution Warehouse', vi: 'Kho vận & Trung tâm Phân phối' },
    description: {
      en: 'Balances moderate production fulfillment capacity with manageable overhead.',
      vi: 'Cân bằng công suất lưu kho, phân phối sản phẩm với chi phí cố định vừa phải.',
    },
    purchasePriceUsd: 620_000,
    annualRentUsd: 78_000,
    ownedAnnualMaintenanceUsd: 26_000,
    capacityUnits: 18_000,
    staffCap: 60,
  },
  factory: {
    kind: 'factory',
    name: { en: 'Automated Production Plant', vi: 'Nhà máy Sản xuất Tự động' },
    description: {
      en: 'High annual production capacity and large workforce ceiling, with steep fixed upkeep.',
      vi: 'Công suất sản xuất lớn và giới hạn nhân công cao, đi kèm định phí duy trì nặng.',
    },
    purchasePriceUsd: 1_450_000,
    annualRentUsd: 175_000,
    ownedAnnualMaintenanceUsd: 62_000,
    capacityUnits: 52_000,
    staffCap: 160,
  },
};

export function createInitialFacilities(
  employees: number,
  countryCode: string,
  targetCapacityUnits: number
): CompanyFacility[] {
  const econ = getCountryBusinessEconomics(countryCode);
  const mult = econ.facilityCostMultiplier;
  const facilities: CompanyFacility[] = [];
  const officeLevel = employees > 120 ? 3 : employees > 45 ? 2 : 1;
  facilities.push({
    id: `fac_office_hq`,
    kind: 'office',
    name: { en: 'Headquarters Office', vi: 'Trụ sở Văn phòng Chính' },
    level: officeLevel,
    capacityUnits: Math.round(FACILITY_TEMPLATES.office.capacityUnits * officeLevel),
    staffCap: Math.max(employees + 20, FACILITY_TEMPLATES.office.staffCap * officeLevel),
    annualRentUsd: Math.round(FACILITY_TEMPLATES.office.annualRentUsd * officeLevel * mult),
    bookValueUsd: Math.round(FACILITY_TEMPLATES.office.purchasePriceUsd * 0.4 * officeLevel * mult),
    owned: false,
  });
  if (targetCapacityUnits > facilities[0].capacityUnits || employees >= 30) {
    const plantKind: FacilityKind = targetCapacityUnits > 30_000 ? 'factory' : 'warehouse';
    const tpl = FACILITY_TEMPLATES[plantKind];
    const level = Math.max(
      1,
      Math.min(5, Math.ceil(targetCapacityUnits / Math.max(1, tpl.capacityUnits)))
    );
    facilities.push({
      id: `fac_${plantKind}_1`,
      kind: plantKind,
      name: tpl.name,
      level,
      capacityUnits: Math.max(targetCapacityUnits, tpl.capacityUnits * level),
      staffCap: tpl.staffCap * level,
      annualRentUsd: Math.round(tpl.ownedAnnualMaintenanceUsd * level * mult),
      bookValueUsd: Math.round(tpl.purchasePriceUsd * level * mult),
      owned: true,
    });
  }
  return facilities;
}

export interface MoraleActivitySpec {
  id: MoraleActivityId;
  name: LocalizedText;
  description: LocalizedText;
  costPerEmployeeUsd: number;
  minCostUsd: number;
  moraleGain: number;
  competenceGain: number;
  credibilityGain: number;
}

export const MORALE_ACTIVITIES: MoraleActivitySpec[] = [
  {
    id: 'team_building',
    name: { en: 'Department Team Building', vi: 'Hoạt động Gắn kết Nội bộ' },
    description: {
      en: 'Cross-team workshops that steady morale and day-to-day coordination.',
      vi: 'Chương trình gắn kết phòng ban giúp cải thiện tinh thần và hiệu suất phối hợp.',
    },
    costPerEmployeeUsd: 350,
    minCostUsd: 6_000,
    moraleGain: 7,
    competenceGain: 3,
    credibilityGain: 1,
  },
  {
    id: 'staff_bonus',
    name: { en: 'Performance Bonus Pool', vi: 'Quỹ Thưởng Hiệu suất Nhân sự' },
    description: {
      en: 'Direct cash bonus pool that lifts morale sharply and reduces attrition.',
      vi: 'Thưởng tiền mặt theo kết quả công việc giúp tăng mạnh tinh thần và giữ chân người giỏi.',
    },
    costPerEmployeeUsd: 1_150,
    minCostUsd: 20_000,
    moraleGain: 14,
    competenceGain: 5,
    credibilityGain: 2,
  },
  {
    id: 'executive_retreat',
    name: { en: 'Leadership & Skill Summit', vi: 'Hội thảo Nâng cao Năng lực Điều hành' },
    description: {
      en: 'Intensive technical & management upskilling that strengthens workforce competence.',
      vi: 'Khóa đào tạo chuyên sâu cho đội ngũ quản lý và kỹ sư, nâng rõ rệt năng lực sản xuất.',
    },
    costPerEmployeeUsd: 780,
    minCostUsd: 15_000,
    moraleGain: 9,
    competenceGain: 10,
    credibilityGain: 3,
  },
];


