import type {
  ActionIconName,
  AnnualExpenseBreakdown,
  HousingSituation,
  HousingState,
  LifeState,
  LocalizedText,
  Person,
  RentalHousingTierId,
} from '../types';

export type SupportedCountryCode = 'VN' | 'US' | 'KR' | 'JP' | 'UK';

export function normalizeCountryCode(code: string): SupportedCountryCode {
  if (code === 'VN' || code === 'US' || code === 'KR' || code === 'JP' || code === 'UK') {
    return code;
  }
  return 'US';
}

// ============================================================================
// 1. REALISTIC PROGRESSIVE INCOME TAX & SOCIAL INSURANCE (5 COUNTRIES)
// ============================================================================

interface TaxBracket {
  upToUsd: number; // Infinity for top bracket
  rate: number; // 0.0 - 0.45
}

interface CountryTaxProfile {
  standardDeductionUsd: number;
  brackets: TaxBracket[];
  socialInsuranceRate: number;
  socialInsuranceCapUsd: number; // gross income cap for payroll insurance
  residentTaxRate?: number; // e.g., Japan resident tax / US state tax average
}

const COUNTRY_TAX_PROFILES: Record<SupportedCountryCode, CountryTaxProfile> = {
  // Vietnam: Progressive PIT (5% - 35%) + 10.5% mandatory BHXH/BHYT/BHTN
  VN: {
    standardDeductionUsd: 5_280, // ~11M VND/month personal deduction
    brackets: [
      { upToUsd: 2_400, rate: 0.05 },
      { upToUsd: 4_800, rate: 0.1 },
      { upToUsd: 8_640, rate: 0.15 },
      { upToUsd: 15_360, rate: 0.2 },
      { upToUsd: 24_960, rate: 0.25 },
      { upToUsd: 38_400, rate: 0.3 },
      { upToUsd: Infinity, rate: 0.35 },
    ],
    socialInsuranceRate: 0.105,
    socialInsuranceCapUsd: 24_000,
  },
  // United States: Progressive Federal + ~5% State + 7.65% FICA (~15%-37% effective)
  US: {
    standardDeductionUsd: 14_600,
    brackets: [
      { upToUsd: 11_600, rate: 0.1 },
      { upToUsd: 47_150, rate: 0.12 },
      { upToUsd: 100_525, rate: 0.22 },
      { upToUsd: 191_950, rate: 0.24 },
      { upToUsd: 243_725, rate: 0.32 },
      { upToUsd: 609_350, rate: 0.35 },
      { upToUsd: Infinity, rate: 0.37 },
    ],
    socialInsuranceRate: 0.0765,
    socialInsuranceCapUsd: 168_600,
    residentTaxRate: 0.045,
  },
  // South Korea: Progressive PIT (6% - 42%) + ~9.4% National Pension/Health Insurance (~12%-38% effective)
  KR: {
    standardDeductionUsd: 10_000,
    brackets: [
      { upToUsd: 10_500, rate: 0.06 },
      { upToUsd: 36_000, rate: 0.15 },
      { upToUsd: 66_000, rate: 0.24 },
      { upToUsd: 112_000, rate: 0.35 },
      { upToUsd: 225_000, rate: 0.38 },
      { upToUsd: Infinity, rate: 0.4 },
    ],
    socialInsuranceRate: 0.094,
    socialInsuranceCapUsd: 65_000,
  },
  // Japan: Progressive Income Tax + 10% Resident Tax + Shakai Hoken (~15%-40% effective)
  JP: {
    standardDeductionUsd: 9_500,
    brackets: [
      { upToUsd: 13_000, rate: 0.05 },
      { upToUsd: 22_000, rate: 0.1 },
      { upToUsd: 46_000, rate: 0.2 },
      { upToUsd: 60_000, rate: 0.23 },
      { upToUsd: 120_000, rate: 0.33 },
      { upToUsd: Infinity, rate: 0.38 },
    ],
    socialInsuranceRate: 0.125,
    socialInsuranceCapUsd: 78_000,
    residentTaxRate: 0.08,
  },
  // England (UK): Personal Allowance (~$16,000), 20% / 40% / 45% Income Tax + 8% National Insurance
  UK: {
    standardDeductionUsd: 16_000,
    brackets: [
      { upToUsd: 48_000, rate: 0.2 },
      { upToUsd: 145_000, rate: 0.4 },
      { upToUsd: Infinity, rate: 0.45 },
    ],
    socialInsuranceRate: 0.08,
    socialInsuranceCapUsd: 64_000,
  },
};

export interface NetIncomeCalculation {
  grossUsd: number;
  incomeTaxUsd: number;
  socialInsuranceUsd: number;
  totalTaxUsd: number;
  netUsd: number;
  effectiveTaxRatePct: number;
}

export function calculateNetIncome(
  grossUsd: number,
  countryCode: string,
  options?: { taxCutActive?: boolean }
): NetIncomeCalculation {
  const safeGross = Math.max(0, Math.round(Number.isFinite(grossUsd) ? grossUsd : 0));
  if (safeGross === 0) {
    return {
      grossUsd: 0,
      incomeTaxUsd: 0,
      socialInsuranceUsd: 0,
      totalTaxUsd: 0,
      netUsd: 0,
      effectiveTaxRatePct: 0,
    };
  }

  const cc = normalizeCountryCode(countryCode);
  const profile = COUNTRY_TAX_PROFILES[cc];

  // Social / National Insurance payroll deduction
  const insurableBase = Math.min(safeGross, profile.socialInsuranceCapUsd);
  let socialInsuranceUsd = Math.round(insurableBase * profile.socialInsuranceRate);
  // UK National Insurance starts above personal allowance
  if (cc === 'UK') {
    const ukNiBase = Math.max(0, insurableBase - profile.standardDeductionUsd);
    socialInsuranceUsd = Math.round(ukNiBase * profile.socialInsuranceRate);
    if (safeGross > profile.socialInsuranceCapUsd) {
      socialInsuranceUsd += Math.round((safeGross - profile.socialInsuranceCapUsd) * 0.02);
    }
  } else if (cc === 'US' && safeGross > profile.socialInsuranceCapUsd) {
    // Medicare 1.45% continues above Social Security wage cap
    socialInsuranceUsd += Math.round((safeGross - profile.socialInsuranceCapUsd) * 0.0145);
  }

  // Taxable income after personal allowance & payroll insurance
  const taxable = Math.max(0, safeGross - profile.standardDeductionUsd - socialInsuranceUsd);
  let progressiveTax = 0;
  let prevCap = 0;
  for (const b of profile.brackets) {
    if (taxable <= prevCap) break;
    const slice = Math.min(taxable, b.upToUsd) - prevCap;
    if (slice > 0) {
      progressiveTax += slice * b.rate;
    }
    prevCap = b.upToUsd;
  }

  const residentTax = profile.residentTaxRate ? taxable * profile.residentTaxRate : 0;
  let incomeTaxUsd = Math.round(progressiveTax + residentTax);

  // Lobbying tax-cut relief reduces income tax burden by 25%
  if (options?.taxCutActive) {
    incomeTaxUsd = Math.round(incomeTaxUsd * 0.75);
  }

  // Cap effective total tax to country realistic maximums so super-high incomes stay grounded
  const maxEffRate = cc === 'UK' ? 0.45 : cc === 'JP' ? 0.42 : cc === 'KR' ? 0.39 : cc === 'US' ? 0.39 : 0.36;
  const rawTotal = incomeTaxUsd + socialInsuranceUsd;
  const cappedTotal = Math.min(rawTotal, Math.round(safeGross * maxEffRate));
  const netUsd = Math.max(0, safeGross - cappedTotal);
  const effectiveTaxRatePct = Math.round((cappedTotal / safeGross) * 100);

  return {
    grossUsd: safeGross,
    incomeTaxUsd: Math.max(0, cappedTotal - socialInsuranceUsd),
    socialInsuranceUsd,
    totalTaxUsd: cappedTotal,
    netUsd,
    effectiveTaxRatePct,
  };
}

// ============================================================================
// 2. 6-TIER HOUSE & APARTMENT RENTAL MARKET (CALIBRATED BY COUNTRY)
// ============================================================================

export interface RentalHousingTierSpec {
  id: RentalHousingTierId;
  icon: ActionIconName;
  tierBadge: LocalizedText;
  name: LocalizedText;
  description: LocalizedText;
  annualRentByCountry: Record<SupportedCountryCode, number>;
  happinessBonus: number;
  looksBonus: number;
  stressRelief: number;
}

export const RENTAL_HOUSING_TIERS: RentalHousingTierSpec[] = [
  {
    id: 'shared_room',
    icon: 'rentRoom',
    tierBadge: { en: 'Low-End', vi: 'Bình dân' },
    name: { en: 'Shared Boarding Room', vi: 'Phòng trọ bình dân / Ở ghép' },
    description: {
      en: 'Basic furnished room with shared corridor facilities—strictly economical shelter.',
      vi: 'Phòng trọ nhỏ gọn cơ bản, tiết kiệm chi phí sinh hoạt tối đa.',
    },
    annualRentByCountry: { VN: 1_440, JP: 3_960, KR: 4_320, UK: 6_120, US: 7_200 },
    happinessBonus: 0,
    looksBonus: 0,
    stressRelief: 0,
  },
  {
    id: 'studio_budget',
    icon: 'rentStudio',
    tierBadge: { en: 'Budget', vi: 'Tiết kiệm' },
    name: { en: 'Studio / Budget Apartment', vi: 'Căn hộ Studio / Chung cư mini' },
    description: {
      en: 'Private compact apartment with kitchenette and quiet study corner.',
      vi: 'Căn hộ khép kín riêng tư với bếp nhỏ và góc làm việc yên tĩnh.',
    },
    annualRentByCountry: { VN: 2_880, JP: 7_920, KR: 8_640, UK: 12_240, US: 14_400 },
    happinessBonus: 2,
    looksBonus: 0.05,
    stressRelief: 2,
  },
  {
    id: 'two_bed_standard',
    icon: 'rentApartment',
    tierBadge: { en: 'Mid-Tier', vi: 'Tiêu chuẩn' },
    name: { en: 'Standard 2-Bedroom Apartment', vi: 'Căn hộ 2 Phòng ngủ' },
    description: {
      en: 'Comfortable modern apartment with balcony, security lobby, and good natural light.',
      vi: 'Căn hộ hiện đại thoáng đãng, có ban công và bảo vệ an ninh 24/7.',
    },
    annualRentByCountry: { VN: 5_760, JP: 13_200, KR: 14_400, UK: 20_400, US: 24_000 },
    happinessBonus: 5,
    looksBonus: 0.1,
    stressRelief: 4,
  },
  {
    id: 'luxury_condo',
    icon: 'rentTownhouse',
    tierBadge: { en: 'Upper-Mid', vi: 'Cao cấp' },
    name: { en: 'Luxury Condo / Modern Townhouse', vi: 'Căn hộ Cao cấp / Nhà phố' },
    description: {
      en: 'Designer residence in a prime district with pool, concierge, and refined interiors.',
      vi: 'Không gian sống đẳng cấp tại quận trung tâm với hồ bơi và nội thất sang trọng.',
    },
    annualRentByCountry: { VN: 12_000, JP: 26_400, KR: 28_800, UK: 40_800, US: 48_000 },
    happinessBonus: 9,
    looksBonus: 0.25,
    stressRelief: 7,
  },
  {
    id: 'skyline_penthouse',
    icon: 'rentPenthouse',
    tierBadge: { en: 'High-End', vi: 'Hạng sang' },
    name: { en: 'Skyline Penthouse', vi: 'Penthouse Hạng sang' },
    description: {
      en: 'Floor-to-ceiling panoramic metropolitan views with private lift access and terrace.',
      vi: 'Tầm nhìn toàn cảnh chân trời với thang máy riêng và sân thượng rộng lớn.',
    },
    annualRentByCountry: { VN: 36_000, JP: 66_000, KR: 72_000, UK: 102_000, US: 120_000 },
    happinessBonus: 14,
    looksBonus: 0.45,
    stressRelief: 10,
  },
  {
    id: 'ultra_mansion',
    icon: 'rentMansion',
    tierBadge: { en: 'Elite', vi: 'Siêu sang' },
    name: { en: 'Ultra-Elite Private Mansion / Villa', vi: 'Biệt thự Siêu sang / Dinh thự' },
    description: {
      en: 'Gated estate with private gardens, full household staff, and diplomatic-grade privacy.',
      vi: 'Dinh thự biệt lập có khuôn viên sân vườn, đội ngũ quản gia và an ninh tuyệt đối.',
    },
    annualRentByCountry: { VN: 108_000, JP: 198_000, KR: 216_000, UK: 306_000, US: 360_000 },
    happinessBonus: 20,
    looksBonus: 0.7,
    stressRelief: 14,
  },
];

export function getRentalHousingTier(
  id: RentalHousingTierId | null | undefined
): RentalHousingTierSpec | null {
  if (!id) return null;
  return RENTAL_HOUSING_TIERS.find((r) => r.id === id) ?? null;
}

export function getAnnualRentUsd(tierId: RentalHousingTierId, countryCode: string): number {
  const tier = getRentalHousingTier(tierId);
  if (!tier) return 0;
  const cc = normalizeCountryCode(countryCode);
  return tier.annualRentByCountry[cc];
}

// ============================================================================
// 3. COUNTRY-CALIBRATED ANNUAL LIVING EXPENSES (AGE 18+)
// ============================================================================

export interface CountryLivingCostSpec {
  groceriesUsd: number;
  gymMembershipUsd: number;
  internet4gUsd: number;
  publicTransitUsd: number;
  carGasBaseUsd: number;
}

export const COUNTRY_LIVING_COSTS: Record<SupportedCountryCode, CountryLivingCostSpec> = {
  VN: {
    groceriesUsd: 1_200,
    gymMembershipUsd: 240,
    internet4gUsd: 120,
    publicTransitUsd: 300,
    carGasBaseUsd: 950,
  },
  US: {
    groceriesUsd: 4_800,
    gymMembershipUsd: 600,
    internet4gUsd: 960,
    publicTransitUsd: 1_400,
    carGasBaseUsd: 2_200,
  },
  KR: {
    groceriesUsd: 4_200,
    gymMembershipUsd: 540,
    internet4gUsd: 720,
    publicTransitUsd: 1_100,
    carGasBaseUsd: 2_100,
  },
  JP: {
    groceriesUsd: 4_000,
    gymMembershipUsd: 720,
    internet4gUsd: 660,
    publicTransitUsd: 1_200,
    carGasBaseUsd: 2_000,
  },
  UK: {
    groceriesUsd: 4_400,
    gymMembershipUsd: 550,
    internet4gUsd: 600,
    publicTransitUsd: 1_500,
    carGasBaseUsd: 2_400,
  },
};

const CAR_TEMPLATE_IDS = new Set(['compact_sedan', 'supercar', 'track_hypercar']);
const LUXURY_CAR_TEMPLATE_IDS = new Set(['supercar', 'track_hypercar']);

export function getPlayerCarGasMultiplier(life: LifeState): {
  ownsCar: boolean;
  multiplier: number;
} {
  const cars = life.assets.filter(
    (a) => a.category === 'vehicle' && CAR_TEMPLATE_IDS.has(a.templateId)
  );
  if (cars.length === 0) {
    return { ownsCar: false, multiplier: 0 };
  }
  const hasLuxury = cars.some((c) => LUXURY_CAR_TEMPLATE_IDS.has(c.templateId));
  return { ownsCar: true, multiplier: hasLuxury ? 1.8 : 1.0 };
}

export const MIN_PARENT_RENT_YEARS = 1;
export const MAX_PARENT_RENT_YEARS = 10;

export function createDefaultHousingState(age = 0): HousingState {
  return {
    activeRentalTierId: null,
    livingWithParents: age <= 18,
    kickedOutByParents: false,
    rentCoveredThisYearByParent: false,
    parentRentYearsRemaining: 0,
    parentRentTotalTermYears: 0,
    parentRentCompletedMultiYearTerms: 0,
    parentRentSponsorId: null,
    homelessYears: 0,
  };
}

export function getEffectiveHousingSituation(life: LifeState): {
  situation: HousingSituation;
  label: LocalizedText;
  annualRentUsd: number;
} {
  if (life.prisonYearsLeft > 0 || life.mutant?.containmentCaptured) {
    return {
      situation: 'prison',
      label: { en: 'Incarcerated / Containment', vi: 'Đang bị giam giữ' },
      annualRentUsd: 0,
    };
  }

  const housing = life.housing ?? createDefaultHousingState(life.age);
  const ownsLiveInHome = life.assets.some(
    (a) => a.category === 'realestate' && a.housingStatus !== 'rent_out'
  );
  if (ownsLiveInHome) {
    return {
      situation: 'owned',
      label: { en: 'Owned Residence', vi: 'Sở hữu nhà riêng' },
      annualRentUsd: 0,
    };
  }

  if (life.royalty?.isRoyal && !life.royalty.abdicated) {
    return {
      situation: 'owned',
      label: { en: 'Royal Palace Residence', vi: 'Cung điện Hoàng gia' },
      annualRentUsd: 0,
    };
  }

  if (housing.activeRentalTierId) {
    const tier = getRentalHousingTier(housing.activeRentalTierId);
    const rent = getAnnualRentUsd(housing.activeRentalTierId, life.countryCode);
    return {
      situation: 'rented',
      label: tier ? tier.name : { en: 'Rented Residence', vi: 'Nhà thuê' },
      annualRentUsd: rent,
    };
  }

  // Military/Police barracks or University/Postgrad dormitories prevent homelessness while studying or serving
  if (life.militaryService?.status === 'enlisted' || Boolean(life.uniformed)) {
    return {
      situation: 'barracks',
      label: { en: 'Service Barracks / Quarters', vi: 'Doanh trại / Nhà công vụ' },
      annualRentUsd: 0,
    };
  }

  if (life.education.stage === 'university' || Boolean(life.education.activePostgrad)) {
    return {
      situation: 'dorm',
      label: { en: 'University Dormitory', vi: 'Ký túc xá Đại học' },
      annualRentUsd: 0,
    };
  }

  // Under age 18, character is covered under parents/guardians
  if (life.age < 18) {
    return {
      situation: 'parents',
      label: { en: 'Living with Parents', vi: 'Sống cùng Gia đình' },
      annualRentUsd: 0,
    };
  }

  // Age 18+: staying with parents is allowed only if livingWithParents is true, not kicked out, and at least 1 living parent exists
  const hasLivingParent = life.relationships.some(
    (p) => (p.role === 'mother' || p.role === 'father') && p.alive
  );
  if (housing.livingWithParents && !housing.kickedOutByParents && hasLivingParent) {
    return {
      situation: 'parents',
      label: { en: 'Staying with Parents', vi: 'Ở nhờ nhà Cha mẹ' },
      annualRentUsd: 0,
    };
  }

  // After age 18: if not owning, renting, in dorm/barracks, or approved to stay with parents, character is homeless
  return {
    situation: 'homeless',
    label: { en: 'Homeless', vi: 'Vô gia cư' },
    annualRentUsd: 0,
  };
}

/**
 * Checks whether the character is eligible to beg their parents to stay at home at Age 18.
 * Attending university removes the stay-with-parents option completely.
 */
export function canBegParentsToStay(life: LifeState): {
  allowed: boolean;
  reason?: 'in_university' | 'no_living_parents' | 'already_kicked_out';
  avgParentRelationship: number;
} {
  if (
    life.isOrphan ||
    life.familyDynamic === 'orphan' ||
    life.familyDynamic === 'parentless'
  ) {
    return { allowed: false, reason: 'no_living_parents', avgParentRelationship: 0 };
  }
  const livingParents = life.relationships.filter(
    (p) => (p.role === 'mother' || p.role === 'father') && p.alive
  );
  const avgParentRelationship =
    livingParents.length > 0
      ? Math.round(
          livingParents.reduce((sum, p) => sum + p.relationship, 0) / livingParents.length
        )
      : 0;

  if (life.education.stage === 'university' || Boolean(life.education.activePostgrad)) {
    return { allowed: false, reason: 'in_university', avgParentRelationship };
  }
  if (livingParents.length === 0) {
    return { allowed: false, reason: 'no_living_parents', avgParentRelationship: 0 };
  }
  if (life.housing?.kickedOutByParents) {
    return { allowed: false, reason: 'already_kicked_out', avgParentRelationship };
  }
  return { allowed: true, avgParentRelationship };
}

/**
 * Probability that parents agree to let their 18-year-old child stay at home.
 * Strictly proportional to living parents' average relationship, adjusted by familyDynamic.
 */
export function getBegParentsToStayChance(life: LifeState): number {
  const eligibility = canBegParentsToStay(life);
  if (!eligibility.allowed) return 0;
  const rel = Math.max(0, Math.min(100, eligibility.avgParentRelationship));
  const base = 0.05 + (rel / 100) * 0.9;
  const dynamicAdj =
    life.familyDynamic === 'loving'
      ? 0.08
      : life.familyDynamic === 'divorced'
      ? -0.06
      : life.familyDynamic === 'abusive'
      ? -0.35
      : 0;
  return Math.max(0.05, Math.min(0.97, Math.round((base + dynamicAdj) * 100) / 100));
}

// ============================================================================
// 4. PARENT RENT APPROVAL PROBABILITY FORMULA
// ============================================================================

export function getParentRentApprovalChance(
  parent: Person,
  annualRentUsd: number,
  life: LifeState,
  years = 1
): number {
  if (
    !parent.alive ||
    life.isOrphan ||
    life.familyDynamic === 'orphan' ||
    life.familyDynamic === 'parentless'
  ) {
    return 0;
  }
  const safeYears = Math.max(
    MIN_PARENT_RENT_YEARS,
    Math.min(MAX_PARENT_RENT_YEARS, Math.round(Number.isFinite(years) ? years : 1))
  );
  const income = Math.max(0, parent.annualIncome ?? 0);
  const netWorth = Math.max(0, parent.netWorth ?? 0);
  const totalCostUsd = annualRentUsd * safeYears;
  const financialCapacity = income * 0.45 + netWorth * 0.12;

  if (annualRentUsd <= 0 || totalCostUsd <= 0) return 0;

  // Compare both annual burden and full multi-year commitment against parent's total net worth
  const effectiveWealthPool = Math.max(1, netWorth + income * 0.8);
  const totalToNetWorthRatio =
    netWorth > 0 ? totalCostUsd / netWorth : totalCostUsd / Math.max(1, income);

  if (financialCapacity <= 0 || (safeYears === 1 && annualRentUsd > netWorth * 0.35 + income * 0.8)) {
    return 0.01;
  }
  if (safeYears > 1 && totalCostUsd > effectiveWealthPool * 1.15) {
    return 0.01;
  }

  const burdenRatio = annualRentUsd / Math.max(1, financialCapacity);
  let affordabilityScore: number;
  if (burdenRatio <= 0.01) affordabilityScore = 0.99;
  else if (burdenRatio <= 0.05) affordabilityScore = 0.96;
  else if (burdenRatio <= 0.25) affordabilityScore = 0.88;
  else if (burdenRatio <= 0.5) affordabilityScore = 0.68;
  else if (burdenRatio <= 0.85) affordabilityScore = 0.44;
  else if (burdenRatio <= 1.2) affordabilityScore = 0.18;
  else if (burdenRatio <= 1.8) affordabilityScore = 0.05;
  else affordabilityScore = 0.01;

  // Smooth continuous net-worth ratio factor: the higher totalCostUsd / parent.netWorth, the lower acceptance
  const netWorthFactor =
    totalToNetWorthRatio <= 0.005
      ? 1
      : 1 / (1 + Math.pow(totalToNetWorthRatio / 0.32, 1.45));

  // Duration reluctance: asking parents to commit for more years strictly reduces acceptance odds
  const yearsFactor =
    safeYears === 1 ? 1 : Math.max(0.32, 1 - (safeYears - 1) * 0.068);

  const relNorm = Math.max(0, Math.min(100, parent.relationship)) / 100;
  // Ultra-wealthy/billionaire parents (tiny fraction of wealth) approve readily on 1-yr asks unless relationship is strained
  const relFactor =
    burdenRatio <= 0.05 && totalToNetWorthRatio <= 0.05
      ? 0.6 + relNorm * 0.4
      : 0.35 + relNorm * 0.65;
  const isStudent =
    life.education.stage === 'university' || Boolean(life.education.activePostgrad);
  const studentBonus = isStudent ? 0.14 * yearsFactor * Math.min(1, netWorthFactor + 0.15) : 0;
  const dynamicAdj =
    life.familyDynamic === 'loving'
      ? 0.1 * yearsFactor
      : life.familyDynamic === 'divorced'
      ? -0.08
      : life.familyDynamic === 'abusive'
      ? -0.38
      : 0;

  let rawChance =
    affordabilityScore * relFactor * netWorthFactor * yearsFactor + studentBonus + dynamicAdj;

  const baseChance = Number(Math.max(0.01, Math.min(0.99, rawChance)).toFixed(2));

  // Repeat-ask penalty: after a multi-year parent rent term finishes, parents are 50% less likely to accept again
  const hasPriorMultiYearTerm = (life.housing?.parentRentCompletedMultiYearTerms ?? 0) > 0;
  const finalChance = hasPriorMultiYearTerm ? baseChance * 0.5 : baseChance;

  return Math.max(0.01, Math.min(0.99, Number(finalChance.toFixed(2))));
}

// ============================================================================
// 5. ANNUAL LIVING EXPENSES & EVENT BAR BREAKDOWN COMPUTER
// ============================================================================

export function computeAnnualLivingBreakdown(params: {
  life: LifeState;
  grossIncomeUsd: number;
  taxDeductedUsd: number;
  netIncomeUsd: number;
  effectiveTaxRatePct: number;
  housingSituation: HousingSituation;
  housingLabel: LocalizedText;
  housingRentUsd: number;
  rentCoveredByParents: boolean;
  gymActive: boolean;
  energyShockActive: boolean;
  otherUpkeepUsd: number;
  spouseNetIncomeUsd?: number;
  spouseRentShareUsd?: number;
  pensionIncomeUsd?: number;
  royaltyIncomeUsd?: number;
  alimonyPaidUsd?: number;
}): AnnualExpenseBreakdown {
  const {
    life,
    grossIncomeUsd,
    taxDeductedUsd,
    netIncomeUsd,
    effectiveTaxRatePct,
    housingSituation,
    housingLabel,
    housingRentUsd,
    rentCoveredByParents,
    gymActive,
    energyShockActive,
    otherUpkeepUsd,
    spouseNetIncomeUsd = 0,
    spouseRentShareUsd = 0,
    pensionIncomeUsd = 0,
    royaltyIncomeUsd = 0,
    alimonyPaidUsd = 0,
  } = params;

  const cc = normalizeCountryCode(life.countryCode);
  const spec = COUNTRY_LIVING_COSTS[cc];
  const crisisMult = energyShockActive ? 1.2 : 1.0;

  // Childhood (<18), living with parents, prison, or graduating orphanage/state care at exact Age 18 before housing choice: basic living expenses are covered
  const graduatingStateCareAt18 =
    life.age === 18 &&
    housingSituation === 'homeless' &&
    (life.isOrphan || life.familyDynamic === 'orphan' || life.familyDynamic === 'parentless');
  const independentLiving =
    life.age >= 18 &&
    housingSituation !== 'parents' &&
    housingSituation !== 'prison' &&
    !graduatingStateCareAt18;

  let groceriesUsd = 0;
  let gymMembershipUsd = 0;
  let internet4gUsd = 0;
  let transportUsd = 0;
  let transportMode: 'transit' | 'car_gas' = 'transit';

  if (independentLiving) {
    const baseGroceries =
      housingSituation === 'homeless'
        ? Math.round(spec.groceriesUsd * 0.55)
        : spec.groceriesUsd;
    groceriesUsd = Math.round(
      baseGroceries * (gymActive ? 1.45 : 1.0) * crisisMult
    );
    gymMembershipUsd = gymActive ? spec.gymMembershipUsd : 0;
    internet4gUsd =
      housingSituation === 'homeless'
        ? Math.round(spec.internet4gUsd * 0.5)
        : spec.internet4gUsd;

    const carInfo = getPlayerCarGasMultiplier(life);
    if (carInfo.ownsCar) {
      transportMode = 'car_gas';
      transportUsd = Math.round(spec.carGasBaseUsd * carInfo.multiplier * crisisMult);
    } else {
      transportMode = 'transit';
      transportUsd = Math.round(spec.publicTransitUsd * crisisMult);
    }
  } else if (life.age >= 18 && housingSituation === 'parents') {
    // Still living with parents at 18-22: parents cover housing & core meals, but gym membership/protein or car gas is player's own cost
    if (gymActive) {
      groceriesUsd = Math.round(spec.groceriesUsd * 0.45);
      gymMembershipUsd = spec.gymMembershipUsd;
    }
    const carInfo = getPlayerCarGasMultiplier(life);
    if (carInfo.ownsCar) {
      transportMode = 'car_gas';
      transportUsd = Math.round(spec.carGasBaseUsd * carInfo.multiplier * crisisMult);
    }
  }

  const effectiveSpouseRentShare = rentCoveredByParents
    ? 0
    : Math.min(housingRentUsd, Math.max(0, Math.round(spouseRentShareUsd)));
  const effectiveRentUsd = rentCoveredByParents
    ? 0
    : Math.max(0, housingRentUsd - effectiveSpouseRentShare);
  const totalExpensesUsd =
    effectiveRentUsd +
    groceriesUsd +
    gymMembershipUsd +
    internet4gUsd +
    transportUsd +
    otherUpkeepUsd +
    Math.max(0, Math.round(alimonyPaidUsd));
  const combinedNetIncomeUsd =
    netIncomeUsd +
    Math.max(0, Math.round(spouseNetIncomeUsd)) +
    Math.max(0, Math.round(pensionIncomeUsd)) +
    Math.max(0, Math.round(royaltyIncomeUsd));
  const netSavingsUsd = combinedNetIncomeUsd - totalExpensesUsd;

  return {
    countryCode: cc,
    grossIncomeUsd,
    taxDeductedUsd,
    netIncomeUsd: combinedNetIncomeUsd,
    effectiveTaxRatePct,
    housingSituation,
    housingLabel,
    housingRentUsd: effectiveRentUsd,
    rentCoveredByParents,
    groceriesUsd,
    gymActive,
    gymMembershipUsd,
    internet4gUsd,
    transportMode,
    transportUsd,
    otherUpkeepUsd,
    totalExpensesUsd,
    netSavingsUsd,
    ...(spouseNetIncomeUsd > 0 ? { spouseNetIncomeUsd: Math.round(spouseNetIncomeUsd) } : {}),
    ...(effectiveSpouseRentShare > 0 ? { spouseRentShareUsd: effectiveSpouseRentShare } : {}),
    ...(pensionIncomeUsd > 0 ? { pensionIncomeUsd: Math.round(pensionIncomeUsd) } : {}),
    ...(royaltyIncomeUsd > 0 ? { royaltyIncomeUsd: Math.round(royaltyIncomeUsd) } : {}),
    ...(alimonyPaidUsd > 0 ? { alimonyPaidUsd: Math.round(alimonyPaidUsd) } : {}),
  };
}
