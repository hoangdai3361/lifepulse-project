import { pickWeightedOutcome } from '../data/actionOutcomes';
import { INVESTMENT_CATALOG } from '../data/assets';
import { COUNTRY_MARTIAL_ARTS, enforceModelAppearanceRequirement, SYNDICATE_LADDERS } from '../data/careers';
import { COUNTRIES, generateRandomName } from '../data/i18n';
import { getNepoRankSpec } from '../data/nepo';
import { computeNetWorth } from '../data/ribbons';
import { calculateEstateTaxPreview } from './romanceRetirementEngine';
import { createInitialMutantState } from './mutantEngine';
import { bumpAthleticism } from './sportsInfluencerEngine';
import type {
  ActionIconName,
  FloatingStatPill,
  Gender,
  LifeClass,
  LifeState,
  LocalizedText,
  LogEntry,
  MarketCycle,
  NepoRankId,
  Person,
  RivalPerson,
  RivalStage,
} from '../types';
import { clampStat, getYearlyActionCount, makeId, withIncrementedYearlyAction } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface SystemActionResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
}

function appendSystemLog(
  life: LifeState,
  text: LocalizedText,
  tone: LogEntry['tone'],
  icon?: ActionIconName,
  amountUsd?: number
): LifeState {
  return {
    ...life,
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text,
        tone,
        ...(icon ? { icon } : {}),
        ...(typeof amountUsd === 'number' ? { amountUsd } : {}),
      },
    ],
  };
}

function pick<T>(arr: T[], rng = Math.random): T {
  return arr[Math.floor(rng() * arr.length)];
}

// ===================== 1. PARENT OCCUPATIONS & EXACT ASK MONEY FORMULA =====================

const PARENT_JOB_POOLS: Record<LifeClass, LocalizedText[]> = {
  poor: [
    { en: 'Factory Assembly Worker', vi: 'Công nhân Nhà máy' },
    { en: 'Street Food Vendor', vi: 'Tiểu thương Bán hàng rong' },
    { en: 'Night Shift Security Guard', vi: 'Bảo vệ Ca đêm' },
    { en: 'Agricultural Day Laborer', vi: 'Lao động Thời vụ' },
  ],
  average: [
    { en: 'Administrative Clerk', vi: 'Nhân viên Hành chính' },
    { en: 'Primary School Teacher', vi: 'Giáo viên Tiểu học' },
    { en: 'Retail Shop Owner', vi: 'Chủ Cửa hàng Bán lẻ' },
    { en: 'Commercial Delivery Driver', vi: 'Tài xế Vận tải' },
  ],
  middle: [
    { en: 'Senior Accountant', vi: 'Kế toán Trưởng' },
    { en: 'Civil Project Engineer', vi: 'Kỹ sư Xây dựng' },
    { en: 'Hospital Pharmacist', vi: 'Dược sĩ Bệnh viện' },
    { en: 'Regional Bank Manager', vi: 'Trưởng phòng Ngân hàng' },
  ],
  wealthy: [
    { en: 'Tech Company Vice President', vi: 'Phó Tổng Giám đốc Công nghệ' },
    { en: 'Chief Cardiologist', vi: 'Trưởng khoa Tim mạch' },
    { en: 'Managing Law Partner', vi: 'Luật sư Điều hành Hãng luật' },
    { en: 'Real Estate Developer', vi: 'Nhà phát triển Bất động sản' },
  ],
  elite: [
    { en: 'Conglomerate Chairman', vi: 'Chủ tịch Tập đoàn Đa ngành' },
    { en: 'Sovereign Fund Managing Partner', vi: 'Giám đốc Quỹ Đầu tư Tỷ đô' },
    { en: 'Industrial Dynasty Patriarch', vi: 'Người đứng đầu Gia tộc Công nghiệp' },
  ],
};

export function generateParentJobTitle(
  bg: LifeClass,
  officialTitle?: LocalizedText,
  rng = Math.random
): LocalizedText {
  if (officialTitle) return officialTitle;
  return pick(PARENT_JOB_POOLS[bg], rng);
}

/**
 * Exact Ask-for-Money Exponential Acceptance Curve:
 * - requestedPercent = clamp(1..20, (amountUsd / nw) * 100)
 * - baseChancePct = 0.036 * Math.pow(1.436, 20 - requestedPercent)
 *   (35.1% at 1%, 8.3% at 5%, 1.35% at 10%, 0.036% at 20%)
 * - finalChancePct = Math.min(95, baseChancePct * (1 + 0.05 * parent.relationship))
 *   (0.036% at rel=0, 0.216% at rel=100 for 20% request)
 * - Returns probability in [0, 0.95].
 */
export function getAskMoneyAcceptanceChance(
  parent: Person,
  amountUsd: number,
  familyDynamic?: import('../types').FamilyDynamicType
): number {
  if (familyDynamic === 'orphan' || familyDynamic === 'parentless') return 0;
  const nw = Math.max(1, parent.netWorth ?? 0);
  const requestedPercent = Math.min(20, Math.max(1, (amountUsd / nw) * 100));
  const baseChancePct = 0.036 * Math.pow(1.436, 20 - requestedPercent);
  const rel = Math.max(0, Math.min(100, parent.relationship));
  let finalChancePct = Math.min(95, baseChancePct * (1 + 0.05 * rel));
  if (familyDynamic === 'loving') {
    finalChancePct = Math.min(95, finalChancePct * 1.15);
  } else if (familyDynamic === 'divorced') {
    finalChancePct *= 0.85;
  } else if (familyDynamic === 'abusive') {
    finalChancePct *= 0.35;
  }
  return Math.max(0, Math.min(0.95, finalChancePct / 100));
}

// ===================== 2. MULTI-GENERATION LEGACY =====================

export function continueAsChild(
  deadLife: LifeState,
  childId: string,
  rng = Math.random
): LifeState | null {
  const child = deadLife.relationships.find(
    (p) => p.id === childId && p.alive && p.role === 'child'
  );
  if (!child) return null;

  const country = COUNTRIES.find((c) => c.code === deadLife.countryCode) ?? COUNTRIES[0];
  const livingChildren = deadLife.relationships.filter((p) => p.role === 'child' && p.alive);
  const livingChildrenCount = Math.max(1, livingChildren.length);

  // Honor Will & Testament (equal, single_heir, charity) + Sibling Inheritance Lawsuit
  const willMode = deadLife.will?.mode ?? 'equal';
  const rawNetWorth = Math.max(0, computeNetWorth(deadLife));
  let heirShareRatio = livingChildrenCount === 1 ? 1.0 : 1 / livingChildrenCount;
  let lawsuitOccurred = false;

  if (willMode === 'single_heir') {
    const isChosen =
      !deadLife.will?.chosenHeirId || deadLife.will.chosenHeirId === child.id;
    if (isChosen) {
      heirShareRatio = 1.0;
      if (livingChildrenCount > 1 && rawNetWorth >= 500_000) {
        // Excluded siblings launch an Inheritance Lawsuit (-20% legal settlement)
        lawsuitOccurred = true;
        heirShareRatio = 0.8;
      }
    } else {
      heirShareRatio = 0.1;
    }
  } else if (willMode === 'charity') {
    heirShareRatio = 0.08;
  }

  const estatePreview = calculateEstateTaxPreview(deadLife);
  const estateTaxRate =
    willMode === 'charity'
      ? 0
      : Math.max(0, Math.min(0.6, estatePreview.effectiveTaxRatePct / 100));
  const afterTaxMultiplier = 1 - estateTaxRate;
  const inheritedCash = Math.max(
    willMode === 'charity' ? 2500 : 500,
    Math.round(deadLife.cash * afterTaxMultiplier * heirShareRatio)
  );
  const inheritedInvestments =
    willMode === 'charity'
      ? []
      : deadLife.investments.map((inv) => ({
          ...inv,
          balance: Math.round(inv.balance * afterTaxMultiplier * heirShareRatio),
          totalDeposited: Math.round(inv.totalDeposited * afterTaxMultiplier * heirShareRatio),
        }));
  const inheritedAssets =
    willMode === 'charity' ? [] : deadLife.assets.map((a) => ({ ...a }));

  // Inherit controlling public company or family firm if CEO (unless donated to charity)
  const inheritedCompany =
    willMode !== 'charity' &&
    deadLife.company &&
    (deadLife.company.ceoOwnershipPct >= 0.35 || !deadLife.company.isPublic)
      ? {
          ...deadLife.company,
          ceoOwnershipPct: Number((deadLife.company.ceoOwnershipPct * 0.9).toFixed(4)),
          boardApproval: 68,
        }
      : null;

  // Inherit Elite status & Nepo Baby rank if parent was high-ranking politician / senior officer / Nepo / billionaire CEO
  const wasHighPolitician =
    Boolean(deadLife.presidency) ||
    (deadLife.career?.trackId === 'politics' && deadLife.career.levelIndex >= 2);
  const wasHighOfficer = Boolean(deadLife.uniformed && deadLife.uniformed.rankIndex >= 7);
  const wasBillionaireCeo =
    Boolean(deadLife.company) && rawNetWorth >= 1_000_000_000;
  const inheritedElite =
    deadLife.familyBackground === 'elite' ||
    wasHighPolitician ||
    wasHighOfficer ||
    wasBillionaireCeo ||
    rawNetWorth >= 10_000_000;
  const heirBackground: LifeClass = inheritedElite
    ? 'elite'
    : rawNetWorth >= 1_000_000
    ? 'wealthy'
    : rawNetWorth >= 150_000
    ? 'middle'
    : 'average';

  let nepoRankId: NepoRankId | null = null;
  if (deadLife.presidency || (deadLife.career?.trackId === 'politics' && deadLife.career.levelIndex >= 5)) {
    nepoRankId = 'pm';
  } else if (
    (deadLife.career?.trackId === 'politics' && deadLife.career.levelIndex >= 3) ||
    (deadLife.uniformed && deadLife.uniformed.rankIndex >= 9)
  ) {
    nepoRankId = 'national';
  } else if (
    (deadLife.career?.trackId === 'politics' && deadLife.career.levelIndex >= 1) ||
    wasHighOfficer
  ) {
    nepoRankId = 'province';
  } else if (deadLife.nepo?.isNepoBaby && deadLife.nepo.protectionActive) {
    nepoRankId = deadLife.nepo.rankId;
  } else if (wasBillionaireCeo) {
    nepoRankId = 'multiprovince';
  }
  const nepoSpec = nepoRankId ? getNepoRankSpec(nepoRankId) : null;

  // Build parent relationship record for the deceased parent
  const deceasedParentRole = deadLife.gender === 'female' ? 'mother' : 'father';
  const deceasedParentId = makeId('p');
  const heirRelationships: Person[] = [
    {
      id: deceasedParentId,
      name: deadLife.name,
      role: deceasedParentRole,
      gender: deadLife.gender,
      age: deadLife.age,
      relationship: child.relationship,
      alive: false,
      annualIncome: deadLife.peakSalary,
      netWorth: rawNetWorth,
      jobTitle: deadLife.career?.title ?? { en: 'Dynasty Founder', vi: 'Người sáng lập Gia tộc' },
      ...(nepoSpec ? { officialTitle: nepoSpec.officialTitle, officialRetired: true } : {}),
    },
  ];

  // Add surviving siblings from deadLife's other children
  for (const other of deadLife.relationships) {
    if (other.role === 'child' && other.id !== child.id && other.alive) {
      heirRelationships.push({
        id: makeId('p'),
        name: other.name,
        role: 'sibling',
        gender: other.gender,
        age: other.age,
        relationship: 65,
        alive: true,
      });
    }
  }

  const childAge = Math.max(0, child.age);
  const nextStage =
    childAge >= 22
      ? 'graduated'
      : childAge >= 18
      ? 'graduated'
      : childAge >= 11
      ? 'high_school'
      : childAge >= 6
      ? 'elementary'
      : 'none';

  const groomed = child.childStats;
  const smarts = groomed
    ? clampStat(Math.max(55, groomed.smarts) + (groomed.academicPush ? 6 : 0))
    : clampStat(55 + Math.floor(rng() * 32) + (inheritedElite ? 10 : 0));
  const genNum = (deadLife.generationNumber ?? 1) + 1;

  const inheritLogs: LogEntry[] = [
    {
      id: makeId('log'),
      age: childAge,
      tone: 'milestone',
      icon: 'legacy',
      amountUsd: inheritedCash,
      text: {
        en: `Generation ${genNum}: You inherited the family legacy from ${deadLife.name}${
          inheritedCompany ? ` including ${inheritedCompany.name.en}` : ''
        }${willMode === 'charity' ? ' (92% of the estate went to Global Charity per the Will)' : ''}!`,
        vi: `Thế hệ thứ ${genNum}: Bạn chính thức kế thừa di sản gia tộc từ ${deadLife.name}${
          inheritedCompany ? ` cùng quyền kiểm soát ${inheritedCompany.name.vi}` : ''
        }${willMode === 'charity' ? ' (92% tài sản đã hiến tặng Quỹ Từ thiện theo Di chúc)' : ''}!`,
      },
    },
  ];
  if (lawsuitOccurred) {
    inheritLogs.push({
      id: makeId('log'),
      age: childAge,
      tone: 'negative',
      icon: 'courtroom',
      text: {
        en: 'Sibling Inheritance Lawsuit! Excluded siblings contested the Single-Heir Will and won a 20% court settlement.',
        vi: 'Vụ kiện Tranh chấp Thừa kế! Các anh chị em bị loại khỏi Di chúc đã khởi kiện và giành 20% tài sản hòa giải.',
      },
    });
  }
  const martialSpec = getMartialArtsSpecForCountry(country.code);
  const inheritedMartialArts =
    groomed && groomed.martialArtsLevel > 0
      ? {
          styleId: martialSpec.styleId,
          styleName: martialSpec.styleName,
          beltIndex: Math.min(5, groomed.martialArtsLevel),
          tournamentsWon: 0,
        }
      : null;

  const inheritedCareer =
    inheritedCompany && childAge >= 18
      ? {
          trackId: inheritedCompany.trackId,
          title: { en: 'Heir & Chief Executive Officer (CEO)', vi: 'Người thừa kế & Tổng Giám đốc (CEO)' },
          levelIndex: 6,
          salary: inheritedCompany.ceoSalary,
          performance: 75,
          supervisorApproval: 85,
          yearsInJob: 0,
          isPartTime: false,
          retired: false,
          pension: 0,
          isCeo: true,
          isPresident: false,
        }
      : null;

  const heirIsMutant = deadLife.isMutant && rng() < 0.35;

  return {
    id: makeId('life'),
    name: child.name,
    gender: child.gender,
    countryCode: country.code,
    cityName: deadLife.cityName,
    familyBackground: heirBackground,
    age: childAge,
    alive: true,
    causeOfDeath: null,
    stats: {
      happiness: 62,
      health: clampStat(74 + Math.floor(rng() * 20)),
      smarts,
      looks: clampStat(52 + Math.floor(rng() * 34)),
    },
    karma: 60,
    isMutant: heirIsMutant,
    sanity: 100,
    isInsane: false,
    worldDestroyed: false,
    cash: inheritedCash,
    lastAnnualIncome: 0,
    lastAnnualExpenses: 0,
    peakSalary: inheritedCareer?.salary ?? 0,
    education: {
      stage: nextStage,
      schoolName:
        nextStage === 'high_school'
          ? country.highSchools[0]
          : nextStage === 'elementary'
          ? country.elementarySchools[0]
          : null,
      major: null,
      uniYearsDone: 0,
      hasDegree: childAge >= 22,
      degreeMajor: childAge >= 22 ? 'business' : null,
      gpa: childAge >= 6 ? 80 : 0,
      primaryGpa: childAge >= 6 ? Number((2.4 + (smarts / 100) * 1.1).toFixed(2)) : null,
      middleSchoolGpa: childAge >= 11 ? 3.4 : null,
      highSchoolGpa: childAge >= 15 ? 3.4 : null,
      uniGpa: childAge >= 22 ? 3.5 : null,
      uniGraduationGpa: childAge >= 22 ? 3.5 : null,
      primaryHonorRoll: false,
      extracurricularScore: childAge >= 18 ? 45 : 0,
      extracurricularIds: [],
      universityId: null,
      universityTier: childAge >= 22 ? 'high' : null,
      universityCountryCode: childAge >= 22 ? country.code : null,
      homeCountryCode: country.code,
      isStudyAbroad: false,
      meritScholarshipPct: childAge >= 15 ? 0 : null,
      postGradVisaPending: false,
      entranceExamsByCountry: {},
      graduatedPoliceAcademy: false,
      popularity: 65,
      studentLoan: 0,
    },
    housing: {
      activeRentalTierId: null,
      livingWithParents: childAge < 23,
      kickedOutByParents: false,
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
    },
    career: inheritedCareer,
    company: inheritedCompany,
    presidency: null,
    nepo: nepoSpec
      ? {
          isNepoBaby: true,
          rankId: nepoSpec.id,
          patronParentId: deceasedParentId,
          patronRetired: false,
          protectionActive: true,
          auditHeat: 0,
          totalSiphonedUsd: 0,
          yearlySiphonsUsed: 0,
        }
      : null,
    formerCareers: [],
    relationships: heirRelationships,
    assets: inheritedAssets,
    investments: inheritedInvestments,
    logs: inheritLogs,
    seenEventIds: [],
    storyFlags: {},
    prisonYearsLeft: 0,
    totalPrisonYears: 0,
    crimesCommitted: 0,
    viralMoments: 0,
    dirtyCashUsd: 0,
    generationNumber: genNum,
    ancestorName: deadLife.ancestorName ?? deadLife.name,
    longevityBonusYears: 0,
    insiderFreezeYears: 0,
    marketCycle: deadLife.marketCycle ?? 'sideways',
    syndicate: null,
    fame: {
      level: inheritedElite || willMode === 'charity' ? 15 : 0,
      fans: inheritedElite || willMode === 'charity' ? 20000 : 0,
      category: 'none',
      hasBrand: false,
      brandValuationUsd: 0,
      toursCompleted: 0,
    },
    martialArts: inheritedMartialArts,
    rivals: [],
    militaryService: { status: 'none', yearsServed: 0, performance: 70, completedAtAge: null },
    uniformed: null,
    mutant: heirIsMutant
      ? createInitialMutantState(deadLife.mutant?.archetype ?? 'soul_reaper', rng)
      : null,
    stress: 15,
    isFugitive: false,
    criminalRecord: 'none',
    pendingTrial: null,
    prisonState: {
      inGang: false,
      gangName: null,
      yardWorkouts: 0,
      contrabandEarnedUsd: 0,
      escapeAttempts: 0,
    },
    intelligence: null,
    will: { mode: 'equal', chosenHeirId: null },
    softPower: {
      totalDonatedUsd: 0,
      philanthropyGrants: 0,
      lobbyingTaxCutYears: 0,
      lobbyingHeatShieldYears: 0,
      lobbyingGovContractYears: 0,
      megaprojects: [],
    },
    macroYearsLeft: 4,
    worldCrisis: deadLife.worldCrisis ?? null,
    godhood: null,
    royalty: null,
    proAthlete: null,
    celebrityCareer: null,
    seniorLife: null,
    popularity: undefined,
    popularityActedThisYear: false,
    medicalInjuries: [],
    scheduledStoryArcs: [],
    poltergeistCurseYears: 0,
    lastSpecialEncounterAge: -99,
    lastMultiStageEventAge: -99,
    schoolBullyTargetAge: 7 + Math.floor(rng() * 11),
    hasSeenSchoolBullyEvent: false,
    biographyEntries: [],
    yearlyActionCounts: {},
    totalPersonalDebt: 0,
    maxCreditLimit: 0,
    delinquentDebtYears: 0,
    mutantTrainingThisYear: false,
    serumAttempted: false,
    actedThisYear: {},
    yearlySchoolActions: 0,
    yearlyJobActions: 0,
    createdAtIso: new Date().toISOString(),
  };
}

// ===================== 3. MARKET CYCLES & INSIDER TRADING =====================

export function advanceMarketCycle(
  current: MarketCycle,
  rng = Math.random
): MarketCycle {
  const r = rng();
  if (current === 'bull') return r < 0.52 ? 'bull' : r < 0.84 ? 'sideways' : 'recession';
  if (current === 'recession') return r < 0.42 ? 'recession' : r < 0.78 ? 'sideways' : 'bull';
  return r < 0.34 ? 'bull' : r < 0.78 ? 'sideways' : 'recession';
}

export function simulateAnnualInvestmentsWithCycle(
  investments: LifeState['investments'],
  cycle: MarketCycle,
  rng = Math.random
): LifeState['investments'] {
  return investments.map((holding) => {
    if (holding.balance <= 0) return { ...holding, lastReturnPct: 0 };
    const tmpl = INVESTMENT_CATALOG.find((t) => t.id === holding.id);
    if (!tmpl) return holding;

    let bias = 0;
    if (holding.id === 'gold') {
      // Gold rises during recession
      bias = cycle === 'recession' ? 0.06 : cycle === 'bull' ? -0.02 : 0.01;
    } else if (holding.id !== 'savings') {
      bias = cycle === 'bull' ? 0.09 : cycle === 'recession' ? -0.14 : 0;
    }

    const rawPct = tmpl.minReturnPct + rng() * (tmpl.maxReturnPct - tmpl.minReturnPct) + bias;
    const pct = Math.max(-0.65, Math.min(1.25, rawPct));
    const updatedBal = Math.max(0, Math.round(holding.balance * (1 + pct)));
    return {
      ...holding,
      balance: updatedBal,
      lastReturnPct: Math.round(pct * 1000) / 10,
    };
  });
}

export function canExecuteInsiderTrade(life: LifeState): boolean {
  const isExec = Boolean(life.career && !life.career.retired && (life.career.levelIndex >= 4 || life.career.isCeo));
  const isPol = Boolean(life.career?.trackId === 'politics' && !life.career.retired);
  const isHighOfficer = Boolean(life.uniformed && life.uniformed.rankIndex >= 5);
  const isNepo = Boolean(life.nepo?.isNepoBaby && life.nepo.protectionActive);
  return isExec || isPol || isHighOfficer || isNepo;
}

export function executeInsiderTrade(
  life: LifeState,
  rng = Math.random
): SystemActionResult {
  if (!canExecuteInsiderTrade(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insider intelligence requires Executive (VP/C-Suite/CEO), Politics, or active Nepo status.',
        vi: 'Giao dịch nội gián yêu cầu cấp Quản lý Cấp cao (VP/CEO), Chính trị gia hoặc COCC đang bảo kê.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.insiderFreezeYears > 0) {
    return {
      life,
      deltas: [],
      message: {
        en: `Brokerage frozen by financial regulators (${life.insiderFreezeYears} yrs left).`,
        vi: `Tài khoản đang bị Ủy ban Chứng khoán phong tỏa (còn ${life.insiderFreezeYears} năm).`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.actedThisYear.insiderTrade) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already placed an insider trade this year.',
        vi: 'Bạn đã thực hiện giao dịch nội gián trong năm nay rồi.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const stakeUsd = Math.min(5_000_000, Math.max(50_000, Math.floor(life.cash * 0.25)));
  if (life.cash < 50_000) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insider desk requires at least $50,000 liquid capital.',
        vi: 'Cần tối thiểu $50,000 tiền mặt để đặt lệnh nội gián.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, insiderTrade: true },
    karma: clampStat(life.karma - 8),
  };

  // Catch risk mitigated slightly by active Nepo umbrella
  const catchChance = life.nepo?.protectionActive ? 0.14 : 0.26;
  if (rng() < catchChance) {
    const fineUsd = Math.min(next.cash, Math.round(stakeUsd * 1.4));
    next.cash = Math.max(0, next.cash - fineUsd);
    next.insiderFreezeYears = 3;
    next.crimesCommitted += 1;
    if (rng() < 0.45 && !life.nepo?.protectionActive) {
      next.prisonYearsLeft += 2;
      if (next.career && !next.career.retired) {
        next.formerCareers = [...next.formerCareers, next.career.title];
        next.career = null;
        next.company = null;
      }
    }
    next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness - 18) };
    const msg: LocalizedText = {
      en: `SEC / Market Regulators raided your insider trade! Fined heavily & froze accounts for 3 years.`,
      vi: `Ủy ban Chứng khoán phát hiện giao dịch nội gián! Bạn bị phạt nặng & phong tỏa tài khoản 3 năm.`,
    };
    return {
      life: appendSystemLog(next, msg, 'crime', 'insiderTrade', -fineUsd),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: -fineUsd },
        { id: makeId('d'), stat: 'happiness', delta: -18 },
      ],
      message: msg,
      tone: 'crime',
      sound: 'negative',
    };
  }

  const multiplier = 0.85 + rng() * 1.65; // +85% to +250% gain on stake
  const profitUsd = Math.round(stakeUsd * multiplier);
  const insiderHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 10);
  next.cash += profitUsd;
  next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness + insiderHapGain) };

  const msg: LocalizedText = {
    en: `Insider trade ahead of confidential announcement netted massive gains!`,
    vi: `Lướt sóng thông tin mật trước giờ công bố M&A thắng đậm!`,
  };
  return {
    life: appendSystemLog(next, msg, 'milestone', 'insiderTrade', profitUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: profitUsd },
      { id: makeId('d'), stat: 'happiness', delta: insiderHapGain },
    ],
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

// ===================== 4. ORGANIZED CRIME SYNDICATE & MONEY LAUNDERING =====================

export type SyndicateActionId = 'smuggle' | 'extort' | 'heist' | 'turf';

export function joinCrimeSyndicate(life: LifeState): SystemActionResult {
  if (life.age < 16 || life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Must be age 16+ and out of prison to join the Syndicate.',
        vi: 'Phải đủ 16 tuổi và không ở trong tù để gia nhập Thế giới ngầm.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.syndicate) {
    return {
      life,
      deltas: [],
      message: { en: 'Already a sworn Syndicate member.', vi: 'Bạn đã là thành viên của tổ chức rồi.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const ladder = SYNDICATE_LADDERS[life.countryCode] ?? SYNDICATE_LADDERS.US;
  const next: LifeState = {
    ...life,
    karma: clampStat(life.karma - 10),
    syndicate: {
      countryCode: life.countryCode,
      clanName: ladder.clanName,
      rankIndex: 0,
      heat: 10,
      yearsInSyndicate: 0,
      totalLaunderedUsd: 0,
    },
  };
  const msg: LocalizedText = {
    en: `Sworn into ${ladder.clanName.en} as ${ladder.ranks[0].title.en}!`,
    vi: `Chính thức gia nhập ${ladder.clanName.vi} với cấp bậc ${ladder.ranks[0].title.vi}!`,
  };
  return {
    life: appendSystemLog(next, msg, 'crime', 'syndicate'),
    deltas: [{ id: makeId('d'), stat: 'karma', delta: -10 }],
    message: msg,
    tone: 'crime',
    sound: 'positive',
  };
}

export function performSyndicateAction(
  life: LifeState,
  action: SyndicateActionId,
  rng = Math.random
): SystemActionResult {
  if (!life.syndicate || life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: { en: 'Join the Syndicate first.', vi: 'Hãy gia nhập Thế giới ngầm trước.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.actedThisYear[`syn_${action}`]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already ran this operation this year.', vi: 'Bạn đã thực hiện phi vụ này trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const ladder = SYNDICATE_LADDERS[life.syndicate.countryCode] ?? SYNDICATE_LADDERS.US;
  const rankSpec = ladder.ranks[life.syndicate.rankIndex] ?? ladder.ranks[0];
  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [`syn_${action}`]: true },
    syndicate: { ...life.syndicate },
  };

  if (action === 'turf') {
    const newHeat = clampStat(next.syndicate!.heat - 25);
    next.syndicate!.heat = newHeat;
    next.stats = { ...next.stats, health: clampStat(next.stats.health - 2) };
    const msg: LocalizedText = {
      en: `Secured syndicate turf & bribed informants (-25% Police Heat).`,
      vi: `Củng cố địa bàn & bịt đầu mối (-25% Truy nã Cảnh sát).`,
    };
    return {
      life: appendSystemLog(next, msg, 'crime', 'syndicate'),
      deltas: [],
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  const cfg =
    action === 'extort'
      ? { baseDirty: 18_000, failRate: 0.14, heatAdd: 12, prisonYrs: 2 }
      : action === 'smuggle'
      ? { baseDirty: 48_000, failRate: 0.22, heatAdd: 18, prisonYrs: 3 }
      : { baseDirty: 135_000, failRate: 0.32, heatAdd: 26, prisonYrs: 5 };

  const combatSave = (life.martialArts?.beltIndex ?? 0) * 0.02;
  const effectiveFail = Math.max(0.05, cfg.failRate + next.syndicate!.heat * 0.0025 - combatSave);
  next.crimesCommitted += 1;
  next.karma = clampStat(next.karma - 8);

  if (rng() < effectiveFail) {
    next.prisonYearsLeft += cfg.prisonYrs;
    next.syndicate!.heat = clampStat(next.syndicate!.heat + 20);
    next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness - 16) };
    if (next.career && !next.career.retired) {
      next.formerCareers = [...next.formerCareers, next.career.title];
      next.career = null;
      next.company = null;
    }
    const msg: LocalizedText = {
      en: `Syndicate operation ambushed! Sentenced to ${cfg.prisonYrs} yrs in prison.`,
      vi: `Phi vụ thế giới ngầm bị cảnh sát phục kích! Lĩnh án ${cfg.prisonYrs} năm tù.`,
    };
    return {
      life: appendSystemLog(next, msg, 'crime', 'syndicate'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: -16 }],
      message: msg,
      tone: 'crime',
      sound: 'negative',
    };
  }

  const countryScale = life.countryCode === 'VN' ? 0.55 : 1.0;
  const dirtyGain = Math.round(cfg.baseDirty * rankSpec.payoutMultiplier * countryScale * (0.85 + rng() * 0.4));
  next.dirtyCashUsd += dirtyGain;
  next.syndicate!.heat = clampStat(next.syndicate!.heat + cfg.heatAdd);
  next.syndicate!.yearsInSyndicate += 1;

  // Promote up Syndicate ranks automatically based on laundered total & successful ops
  let promoMsg = '';
  const curIdx = next.syndicate!.rankIndex;
  if (
    curIdx < ladder.ranks.length - 1 &&
    (next.syndicate!.yearsInSyndicate >= (curIdx + 1) * 2 || rng() < 0.35)
  ) {
    next.syndicate!.rankIndex = curIdx + 1;
    promoMsg = ` Promoted to ${ladder.ranks[curIdx + 1].title.en}!`;
  }

  const msg: LocalizedText = {
    en: `Operation succeeded! Collected dirty cash (${ladder.ranks[next.syndicate!.rankIndex].title.en}).${promoMsg}`,
    vi: `Phi vụ trót lọt! Thu về khoản tiền bẩn lớn (${ladder.ranks[next.syndicate!.rankIndex].title.vi}).`,
  };
  return {
    life: appendSystemLog(next, msg, 'crime', 'syndicate', dirtyGain),
    deltas: [{ id: makeId('d'), stat: 'karma', delta: -8 }],
    message: msg,
    tone: 'crime',
    sound: 'positive',
  };
}

export function launderDirtyCash(
  life: LifeState,
  rng = Math.random
): SystemActionResult {
  if (life.dirtyCashUsd <= 0) {
    return {
      life,
      deltas: [],
      message: { en: 'No dirty cash to launder.', vi: 'Bạn không có tiền bẩn để rửa.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const hasChannel =
    life.assets.some((a) => a.category === 'realestate') || Boolean(life.company);
  if (!hasChannel) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Own Real Estate or a Company first to wash dirty cash.',
        vi: 'Cần sở hữu Bất động sản hoặc Công ty để làm kênh rửa tiền.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.actedThisYear.launderDirty) {
    return {
      life,
      deltas: [],
      message: { en: 'Already laundered funds this year.', vi: 'Bạn đã rửa tiền trong năm nay rồi.' },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const batch = Math.max(Math.min(life.dirtyCashUsd, 1000), Math.round(life.dirtyCashUsd * 0.5));
  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, launderDirty: true },
    dirtyCashUsd: Math.max(0, life.dirtyCashUsd - batch),
    syndicate: life.syndicate ? { ...life.syndicate } : null,
  };

  const raidRisk = 0.08 + ((next.syndicate?.heat ?? 0) / 100) * 0.2;
  if (rng() < raidRisk) {
    next.crimesCommitted += 1;
    next.prisonYearsLeft += 2;
    if (next.syndicate) next.syndicate.heat = clampStat(next.syndicate.heat + 15);
    const msg: LocalizedText = {
      en: 'Tax inspectors traced your shell invoices! Dirty batch seized & 2 yrs prison.',
      vi: 'Thanh tra tài chính phát hiện hóa đơn khống! Lô tiền bị tịch thu & 2 năm tù.',
    };
    return {
      life: appendSystemLog(next, msg, 'crime', 'launder', -batch),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: -12 }],
      message: msg,
      tone: 'crime',
      sound: 'negative',
    };
  }

  const cleanProceeds = Math.round(batch * 0.82); // 18% laundering fee
  next.cash += cleanProceeds;
  if (next.syndicate) {
    next.syndicate.totalLaunderedUsd += cleanProceeds;
    next.syndicate.heat = clampStat(next.syndicate.heat + 6);
  }
  const msg: LocalizedText = {
    en: 'Laundered dirty cash cleanly through shell revenues (18% cut)!',
    vi: 'Đã rửa sạch tiền bẩn thành tiền mặt hợp pháp (phí 18%)!',
  };
  return {
    life: appendSystemLog(next, msg, 'positive', 'launder', cleanProceeds),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: cleanProceeds }],
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

// ===================== 5. FAME, ENTERTAINMENT & PRO SPORTS =====================

export type FameActionId = 'sponsorship' | 'worldTour' | 'launchBrand';

export function isFameCareerTrack(trackId?: string): boolean {
  return (
    trackId === 'idol' ||
    trackId === 'actor' ||
    trackId === 'athlete' ||
    trackId === 'creator' ||
    trackId === 'model'
  );
}

export function performFameAction(
  life: LifeState,
  action: FameActionId,
  rng = Math.random
): SystemActionResult {
  const inFameCareer = isFameCareerTrack(life.career?.trackId) && !life.career?.retired;
  const currentFame = life.fame?.level ?? 0;
  if (!inFameCareer && currentFame < 15) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Enter an Idol, Actor, Pro Athlete, or Creator career first.',
        vi: 'Hãy theo đuổi sự nghiệp Ca sĩ, Diễn viên, Vận động viên hoặc Creator trước.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.actedThisYear[`fame_${action}`]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already completed this fame milestone this year.', vi: 'Bạn đã thực hiện hoạt động danh vọng này trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
    };
  }

  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [`fame_${action}`]: true },
    fame: { ...(life.fame ?? { level: 0, fans: 0, category: 'none', hasBrand: false, brandValuationUsd: 0, toursCompleted: 0 }) },
  };

  if (action === 'sponsorship') {
    const baseDeal = life.countryCode === 'VN' ? 12_000 : 45_000;
    const payout = Math.round(baseDeal * (1 + next.fame.level * 0.14) * (0.9 + rng() * 0.3));
    const sponsorHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 6);
    next.cash += payout;
    next.fame.level = clampStat(next.fame.level + 8);
    next.fame.fans += Math.round(25_000 + next.fame.level * 8_000);
    next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness + sponsorHapGain) };
    const msg: LocalizedText = {
      en: 'Signed a luxury global brand endorsement campaign!',
      vi: 'Ký hợp đồng đại sứ thương hiệu xa xỉ thành công!',
    };
    return {
      life: appendSystemLog(next, msg, 'milestone', 'fameStar', payout),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: payout },
        { id: makeId('d'), stat: 'happiness', delta: sponsorHapGain },
      ],
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  if (action === 'worldTour') {
    const baseTour = life.countryCode === 'VN' ? 35_000 : 120_000;
    const payout = Math.round(baseTour * (1 + next.fame.level * 0.22) * (0.9 + rng() * 0.35));
    const tourHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 10);
    next.cash += payout;
    next.fame.level = clampStat(next.fame.level + 14);
    next.fame.fans += Math.round(80_000 + next.fame.level * 22_000);
    next.fame.toursCompleted += 1;
    next.viralMoments += 1;
    next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness + tourHapGain), health: clampStat(next.stats.health - 4) };
    const msg: LocalizedText = {
      en: `Sold-out World Tour / Championship performance thrilled ${Math.round(next.fame.fans / 1000)}K fans!`,
      vi: `Chuyến lưu diễn / Giải đấu toàn cầu cháy vé, bùng nổ danh vọng!`,
    };
    return {
      life: appendSystemLog(next, msg, 'milestone', 'worldTour', payout),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: payout },
        { id: makeId('d'), stat: 'happiness', delta: tourHapGain },
      ],
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  // Launch Celebrity Consumer Brand
  if (next.fame.hasBrand) {
    return {
      life,
      deltas: [],
      message: { en: 'Your celebrity brand is already thriving!', vi: 'Thương hiệu cá nhân của bạn đang hoạt động rồi!' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  if (next.fame.level < 40) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Reach 40%+ Fame before launching a consumer brand.',
        vi: 'Cần đạt tối thiểu 40% Độ Nổi tiếng để ra mắt thương hiệu riêng.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const launchCost = life.countryCode === 'VN' ? 40_000 : 150_000;
  if (life.cash < launchCost) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough capital to launch your brand line.', vi: 'Chưa đủ vốn để ra mắt thương hiệu cá nhân.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const valuation = Math.round(launchCost * (4 + next.fame.level * 0.15));
  next.cash -= launchCost;
  next.fame.hasBrand = true;
  next.fame.brandValuationUsd = valuation;
  next.fame.level = clampStat(next.fame.level + 12);
  const msg: LocalizedText = {
    en: 'Launched your signature Celebrity Consumer Brand—generating annual royalties & equity!',
    vi: 'Ra mắt thành công Thương hiệu Ngôi sao riêng—tạo dòng tiền bản quyền hàng năm!',
  };
  return {
    life: appendSystemLog(next, msg, 'milestone', 'celebBrand', -launchCost),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: -launchCost }],
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

// ===================== 6. MARTIAL ARTS & BILLIONAIRE LONGEVITY =====================

export function getMartialArtsSpecForCountry(countryCode: string) {
  return COUNTRY_MARTIAL_ARTS[countryCode] ?? COUNTRY_MARTIAL_ARTS.US;
}

export function getMartialArtsDefenseBonus(_life: LifeState): number {
  // Martial arts training grants Max HP and Attack Damage (ATK) only — never Defense.
  return 0;
}

export type MartialDivision = 'too_young' | 'youth' | 'junior' | 'senior';

export interface MartialTournamentEligibility {
  eligible: boolean;
  alreadyEnteredThisYear: boolean;
  division: MartialDivision;
  minBeltIndex: number;
  entryFeeUsd: number;
  winChance: number;
  prizeRangeUsd: [number, number];
  reason?: LocalizedText;
}

export function getMartialArtsTournamentMeta(life: LifeState): MartialTournamentEligibility {
  const alreadyEntered =
    Boolean(life.actedThisYear.martialTourney) ||
    getYearlyActionCount(life, 'martial_tournament') >= 1;
  const age = life.age;
  const belt = life.martialArts?.beltIndex ?? -1;

  if (age < 5) {
    return {
      eligible: false,
      alreadyEnteredThisYear: alreadyEntered,
      division: 'too_young',
      minBeltIndex: 1,
      entryFeeUsd: 0,
      winChance: 0,
      prizeRangeUsd: [0, 0],
      reason: {
        en: 'Martial arts tournaments start at age 5 (Youth Amateur Division).',
        vi: 'Giải đấu võ thuật chỉ mở từ 5 tuổi trở lên (Hạng Thiếu niên).',
      },
    };
  }

  const division: MartialDivision = age <= 11 ? 'youth' : age <= 17 ? 'junior' : 'senior';
  const minBeltIndex = division === 'youth' ? 1 : division === 'junior' ? 2 : 3;
  const entryFeeUsd =
    division === 'youth'
      ? 0
      : division === 'junior'
      ? life.countryCode === 'VN'
        ? 40
        : 120
      : life.countryCode === 'VN'
      ? 250
      : 850;
  const prizeRangeUsd: [number, number] =
    division === 'youth'
      ? [0, 0]
      : division === 'junior'
      ? life.countryCode === 'VN'
        ? [100, 260]
        : life.countryCode === 'JP' || life.countryCode === 'KR'
        ? [200, 380]
        : [260, 500]
      : life.countryCode === 'VN'
      ? [1500, 4000]
      : [4000, 15000];

  const athleticism = life.athleticism ?? 35;
  const baseWin =
    division === 'youth'
      ? 0.42 + Math.max(0, belt) * 0.06
      : division === 'junior'
      ? 0.34 + Math.max(0, belt - 1) * 0.075
      : 0.26 + Math.max(0, belt - 2) * 0.08;
  const winChance = Math.min(
    0.84,
    Math.max(0.22, baseWin + (life.stats.health / 100) * 0.14 + (athleticism / 100) * 0.14)
  );

  if (alreadyEntered) {
    return {
      eligible: false,
      alreadyEnteredThisYear: true,
      division,
      minBeltIndex,
      entryFeeUsd,
      winChance,
      prizeRangeUsd,
      reason: {
        en: 'Completed this year: You can only enter 1 martial arts tournament per calendar year.',
        vi: 'Đã thi đấu trong năm nay: Chỉ được tham dự tối đa 1 giải võ thuật mỗi năm.',
      },
    };
  }

  if (!life.martialArts || belt < minBeltIndex) {
    return {
      eligible: false,
      alreadyEnteredThisYear: false,
      division,
      minBeltIndex,
      entryFeeUsd,
      winChance,
      prizeRangeUsd,
      reason:
        division === 'senior'
          ? {
              en: 'Senior Pro Division (18+) requires Black Belt / Master rank (Tier 4+).',
              vi: 'Hạng Chuyên nghiệp (18+) yêu cầu đẳng cấp Huyền đai / Chuẩn hồng đai trở lên (Bậc 4+).',
            }
          : division === 'junior'
          ? {
              en: 'Junior Division (Ages 12–17) requires Blue/Brown Belt or higher (Tier 3+).',
              vi: 'Giải Trẻ (12–17 tuổi) yêu cầu Đai Xanh/Hoàng Đai trở lên (Bậc 3+).',
            }
          : {
              en: 'Train at the dojo and reach Belt Tier 2 before entering Youth Amateur Meets.',
              vi: 'Hãy tập võ và đạt từ Bậc đai 2 trở lên để thi đấu Giải Thiếu niên.',
            },
    };
  }

  if (life.cash < entryFeeUsd) {
    return {
      eligible: false,
      alreadyEnteredThisYear: false,
      division,
      minBeltIndex,
      entryFeeUsd,
      winChance,
      prizeRangeUsd,
      reason: {
        en: 'Insufficient cash to pay the tournament registration fee.',
        vi: 'Chưa đủ tiền mặt để đóng lệ phí đăng ký giải đấu.',
      },
    };
  }

  return {
    eligible: true,
    alreadyEnteredThisYear: false,
    division,
    minBeltIndex,
    entryFeeUsd,
    winChance,
    prizeRangeUsd,
  };
}

export function trainMartialArts(life: LifeState): SystemActionResult {
  if (life.age < 5) {
    return {
      life,
      deltas: [],
      message: { en: 'Dojo training starts at age 5.', vi: 'Võ đường nhận học viên từ 5 tuổi.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.actedThisYear.martialTrain) {
    return {
      life,
      deltas: [],
      message: { en: 'Already trained at the dojo this year.', vi: 'Bạn đã tập võ trong năm nay rồi.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const fee = life.countryCode === 'VN' ? 120 : 450;
  if (life.cash < fee) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough cash for dojo tuition.', vi: 'Chưa đủ học phí đóng cho võ đường.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const spec = getMartialArtsSpecForCountry(life.countryCode);
  const currentBelt = life.martialArts?.styleId === spec.styleId ? life.martialArts.beltIndex : -1;
  const nextBelt = Math.min(spec.belts.length - 1, currentBelt + 1);
  const outcome = pickWeightedOutcome('martialTrain');
  const healthDelta = outcome.delta.health ?? 8;
  const happinessDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    outcome.delta.happiness ?? 4
  );
  const looksDelta = outcome.delta.looks ?? 0;
  const smartsDelta = outcome.delta.smarts ?? 0;

  const nextBase: LifeState = {
    ...life,
    cash: life.cash - fee,
    actedThisYear: { ...life.actedThisYear, martialTrain: true },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + healthDelta),
      happiness: clampStat(life.stats.happiness + happinessDelta),
      looks: clampStat(life.stats.looks + looksDelta),
      smarts: clampStat(life.stats.smarts + smartsDelta),
    },
    martialArts: {
      styleId: spec.styleId,
      styleName: spec.styleName,
      beltIndex: nextBelt,
      tournamentsWon: life.martialArts?.tournamentsWon ?? 0,
    },
  };
  let next = bumpAthleticism(nextBase, 5);
  const modelCheck = enforceModelAppearanceRequirement(next);
  if (modelCheck.lostModelJob && modelCheck.message) {
    next = appendSystemLog(modelCheck.life, modelCheck.message, 'negative', 'modelScout');
  }
  const beltLabel = spec.belts[nextBelt];
  const msg: LocalizedText = {
    en: `${outcome.text.en} (${spec.styleName.en} — ${beltLabel.en})`,
    vi: `${outcome.text.vi} (${spec.styleName.vi} — ${beltLabel.vi})`,
  };
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'cash', delta: -fee },
    { id: makeId('d'), stat: 'health', delta: healthDelta },
    { id: makeId('d'), stat: 'happiness', delta: happinessDelta },
  ];
  if (looksDelta !== 0) deltas.push({ id: makeId('d'), stat: 'looks', delta: looksDelta });
  return {
    life: appendSystemLog(next, msg, outcome.tone, 'martialArts', -fee),
    deltas,
    message: msg,
    tone: outcome.tone,
    sound: outcome.tone === 'negative' ? 'negative' : 'positive',
  };
}

export function resolveMartialArtsTournamentOutcome(
  life: LifeState,
  won: boolean,
  rng = Math.random
): SystemActionResult {
  const meta = getMartialArtsTournamentMeta(life);
  if (!meta.eligible) {
    return {
      life,
      deltas: [],
      message: meta.reason ?? {
        en: 'Not eligible to compete right now.',
        vi: 'Hiện chưa đủ điều kiện tham dự giải đấu.',
      },
      tone: meta.alreadyEnteredThisYear ? 'neutral' : 'negative',
      sound: meta.alreadyEnteredThisYear ? 'click' : 'negative',
    };
  }

  const feePaid = meta.entryFeeUsd;
  let prizeUsd = 0;
  if (won) {
    if (meta.division === 'youth') {
      prizeUsd = 0; // Youth Amateur Meets award Happiness, Athleticism & Trophy only
    } else if (meta.division === 'junior') {
      const [minP, maxP] = meta.prizeRangeUsd;
      const beltBonus = Math.max(0, (life.martialArts?.beltIndex ?? 2) - 2) * 0.35;
      prizeUsd = Math.min(maxP, Math.max(minP, Math.round(minP + (maxP - minP) * Math.min(1, beltBonus + rng() * 0.4))));
    } else {
      const [minP, maxP] = meta.prizeRangeUsd;
      const beltFactor = Math.min(1, Math.max(0, ((life.martialArts?.beltIndex ?? 3) - 3) / 2) * 0.75 + rng() * 0.25);
      prizeUsd = Math.min(maxP, Math.max(minP, Math.round(minP + (maxP - minP) * beltFactor)));
    }
  }

  const netCashDelta = prizeUsd - feePaid;
  const happyGain = applyLooksScaledHappinessDelta(
    life.stats.looks,
    won ? (meta.division === 'youth' ? 11 : 13) : -4
  );
  const healthDelta = won ? 3 : -6;
  const nextBase: LifeState = {
    ...life,
    cash: life.cash + netCashDelta,
    actedThisYear: { ...life.actedThisYear, martialTourney: true },
    yearlyActionCounts: withIncrementedYearlyAction(life, 'martial_tournament'),
    martialArts: life.martialArts
      ? {
          ...life.martialArts,
          tournamentsWon: life.martialArts.tournamentsWon + (won ? 1 : 0),
        }
      : null,
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + happyGain),
      health: clampStat(life.stats.health + healthDelta),
    },
  };
  const next = bumpAthleticism(nextBase, won ? (meta.division === 'youth' ? 5 : 4) : 2);
  const styleName = life.martialArts?.styleName ?? { en: 'Martial Arts', vi: 'Võ thuật' };

  const msg: LocalizedText = won
    ? meta.division === 'youth'
      ? {
          en: `Won the ${styleName.en} Youth Amateur Trophy! Awarded Honor Ribbon & Athletic Discipline (no cash prize in youth meets).`,
          vi: `Giành Cúp Vàng Giải Thiếu niên ${styleName.vi}! Nhận Huy chương Danh dự & Thể chất (giải thiếu niên không thưởng tiền mặt).`,
        }
      : {
          en: `Won the ${styleName.en} ${meta.division === 'junior' ? 'Junior Division' : 'Senior Championship'} Gold Medal!`,
          vi: `Giành Huy chương Vàng ${meta.division === 'junior' ? 'Giải Trẻ' : 'Giải Vô địch Chuyên nghiệp'} ${styleName.vi}!`,
        }
    : {
        en: `Fought competitively at the ${styleName.en} tournament but lost on judges' scorecards.`,
        vi: `Thi đấu nỗ lực tại giải ${styleName.vi} nhưng để thua sát nút theo bảng điểm trọng tài.`,
      };

  const deltas: FloatingStatPill[] = [];
  if (netCashDelta !== 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: netCashDelta });
  deltas.push({ id: makeId('d'), stat: 'happiness', delta: happyGain });
  deltas.push({ id: makeId('d'), stat: 'health', delta: healthDelta });

  return {
    life: appendSystemLog(
      next,
      msg,
      won ? 'milestone' : 'negative',
      'martialArts',
      netCashDelta !== 0 ? netCashDelta : undefined
    ),
    deltas,
    message: msg,
    tone: won ? 'positive' : 'negative',
    sound: won ? 'positive' : 'negative',
  };
}

export function competeMartialArtsTournament(
  life: LifeState,
  rng = Math.random
): SystemActionResult {
  const meta = getMartialArtsTournamentMeta(life);
  if (!meta.eligible) {
    return {
      life,
      deltas: [],
      message: meta.reason ?? {
        en: 'Not eligible to enter tournament.',
        vi: 'Chưa đủ điều kiện dự giải.',
      },
      tone: meta.alreadyEnteredThisYear ? 'neutral' : 'negative',
      sound: meta.alreadyEnteredThisYear ? 'click' : 'negative',
    };
  }
  const won = rng() < meta.winChance;
  return resolveMartialArtsTournamentOutcome(life, won, rng);
}

export function applyLongevityBiohacking(life: LifeState): SystemActionResult {
  const netWorth = computeNetWorth(life);
  if (netWorth < 100_000_000) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Longevity Biohacking Clinics require $100M+ Net Worth.',
        vi: 'Phòng khám Trường thọ yêu cầu Tài sản ròng từ $100M trở lên.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const costUsd = 15_000_000;
  if (life.cash < costUsd) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Cellular telomere renewal requires $15M liquid cash.',
        vi: 'Liệu pháp trẻ hóa tế bào cần $15M tiền mặt.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.actedThisYear.longevityClinic) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Completed your annual cellular biohacking cycle.',
        vi: 'Bạn đã hoàn tất chu kỳ trẻ hóa tế bào trong năm nay rồi.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const nextBonus = Math.min(35, (life.longevityBonusYears ?? 0) + 12);
  const next: LifeState = {
    ...life,
    cash: life.cash - costUsd,
    longevityBonusYears: nextBonus,
    actedThisYear: { ...life.actedThisYear, longevityClinic: true },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + 24),
      looks: clampStat(life.stats.looks + 10),
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 10)
      ),
    },
  };
  const maxAgeCap = 112 + nextBonus;
  const msg: LocalizedText = {
    en: `Telomere & cellular reprogramming succeeded! Vitality restored & lifespan ceiling extended to ${maxAgeCap}.`,
    vi: `Tái lập trình tế bào & kéo dài telomere thành công! Giới hạn tuổi thọ nâng lên ${maxAgeCap} tuổi.`,
  };
  return {
    life: appendSystemLog(next, msg, 'milestone', 'longevity', -costUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: -costUsd },
      { id: makeId('d'), stat: 'health', delta: 24 },
      { id: makeId('d'), stat: 'looks', delta: 10 },
    ],
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

// ===================== 7. DYNAMIC RIVAL / NEMESIS SYSTEM =====================

export type RivalActionId = 'sabotage' | 'poach' | 'outbid' | 'challenge' | 'peace';

function buildRivalForStage(life: LifeState, stage: RivalStage, rng = Math.random): RivalPerson {
  const country = COUNTRIES.find((c) => c.code === life.countryCode) ?? COUNTRIES[0];
  const gender: Gender = rng() < 0.5 ? 'male' : 'female';
  const name = generateRandomName(country, gender);
  const title: LocalizedText =
    stage === 'school'
      ? { en: 'Top Academic Rival', vi: 'Đối thủ Học bá cùng khóa' }
      : stage === 'ceo'
      ? { en: 'Rival Tech Conglomerate CEO', vi: 'CEO Tập đoàn Đối thủ' }
      : stage === 'politics'
      ? { en: 'Opposition Party Leader', vi: 'Thủ lĩnh Phe Đối lập' }
      : { en: 'Ambitious Coworker Rival', vi: 'Đồng nghiệp Cạnh tranh Gay gắt' };

  return {
    id: makeId('rival'),
    name,
    gender,
    age: Math.max(10, life.age + Math.floor(rng() * 5) - 2),
    stage,
    title,
    hostility: 48 + Math.floor(rng() * 25),
    powerScore: 45 + Math.floor(rng() * 35),
    defeated: false,
  };
}

export function syncAndGenerateRivals(
  life: LifeState,
  rng = Math.random
): { rivals: RivalPerson[]; newRival: RivalPerson | null } {
  const currentStage: RivalStage | null =
    life.presidency || life.career?.trackId === 'politics'
      ? 'politics'
      : life.career?.isCeo && life.company
      ? 'ceo'
      : life.career && !life.career.retired
      ? 'coworker'
      : life.age >= 10 &&
        life.age <= 21 &&
        (life.education.stage === 'high_school' || life.education.stage === 'university')
      ? 'school'
      : null;

  const activeRivals = (life.rivals ?? [])
    .filter((r) => !r.defeated)
    .map((r) => ({ ...r, age: r.age + 1 }))
    .slice(0, 2);

  if (!currentStage) {
    return { rivals: activeRivals, newRival: null };
  }

  const hasCurrentStageRival = activeRivals.some((r) => r.stage === currentStage);
  if (!hasCurrentStageRival && activeRivals.length < 2 && rng() < 0.45) {
    const rival = buildRivalForStage(life, currentStage, rng);
    return { rivals: [...activeRivals, rival], newRival: rival };
  }
  return { rivals: activeRivals, newRival: null };
}

export function interactWithRival(
  life: LifeState,
  rivalId: string,
  action: RivalActionId,
  rng = Math.random
): SystemActionResult {
  const target = (life.rivals ?? []).find((r) => r.id === rivalId && !r.defeated);
  if (!target) {
    return {
      life,
      deltas: [],
      message: { en: 'Rival not found.', vi: 'Không tìm thấy đối thủ.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  if (life.actedThisYear[`rival_${rivalId}`]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already clashed with this rival this year.', vi: 'Bạn đã đối đầu với người này trong năm nay rồi.' },
      tone: 'neutral',
      sound: 'click',
    };
  }

  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [`rival_${rivalId}`]: true },
    rivals: (life.rivals ?? []).map((r) => ({ ...r })),
  };
  const rival = next.rivals.find((r) => r.id === rivalId)!;

  if (action === 'peace') {
    const chance = 0.48 + (life.stats.smarts / 100) * 0.25;
    if (rng() < chance) {
      const peaceHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 8);
      rival.defeated = true;
      rival.hostility = 0;
      next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness + peaceHapGain) };
      const msg: LocalizedText = {
        en: `Buried the hatchet with ${rival.name} and turned a bitter rivalry into mutual respect!`,
        vi: `Hòa giải thành công với ${rival.name}, hóa giải hiềm khích!`,
      };
      return {
        life: appendSystemLog(next, msg, 'positive', 'rival'),
        deltas: [{ id: makeId('d'), stat: 'happiness', delta: peaceHapGain }],
        message: msg,
        tone: 'positive',
        sound: 'positive',
      };
    }
    rival.hostility = clampStat(rival.hostility + 8);
    const msg: LocalizedText = {
      en: `${rival.name} scoffed at your truce offer.`,
      vi: `${rival.name} thẳng thừng từ chối lời đề nghị hòa giải của bạn.`,
    };
    return {
      life: appendSystemLog(next, msg, 'negative', 'rival'),
      deltas: [],
      message: msg,
      tone: 'negative',
      sound: 'negative',
    };
  }

  if (action === 'outbid') {
    const cost = 50_000;
    if (next.cash < cost) {
      return {
        life,
        deltas: [],
        message: { en: 'Outbidding a rival requires $50,000.', vi: 'Chặn thâu tóm đối thủ cần $50,000.' },
        tone: 'negative',
        sound: 'negative',
      };
    }
    const outbidHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 7);
    next.cash -= cost;
    rival.powerScore = clampStat(rival.powerScore - 28);
    rival.hostility = clampStat(rival.hostility + 14);
    if (rival.powerScore <= 15) rival.defeated = true;
    if (next.company) {
      next.company = {
        ...next.company,
        marketSharePct: Math.min(95, Number((next.company.marketSharePct + 2.5).toFixed(1))),
      };
    }
    next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness + outbidHapGain) };
    const msg: LocalizedText = {
      en: `Outbid ${rival.name} on a key asset deal—crushing their leverage!`,
      vi: `Bạn ra giá vượt mặt ${rival.name}, thâu tóm thương vụ chiến lược!`,
    };
    return {
      life: appendSystemLog(next, msg, 'milestone', 'rival', -cost),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: -cost },
        { id: makeId('d'), stat: 'happiness', delta: outbidHapGain },
      ],
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  if (action === 'sabotage') {
    const successChance = 0.55 + (life.stats.smarts / 100) * 0.25;
    next.karma = clampStat(next.karma - 7);
    if (rng() < successChance) {
      const saboHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 6);
      rival.powerScore = clampStat(rival.powerScore - 26);
      rival.hostility = clampStat(rival.hostility + 18);
      if (rival.powerScore <= 15) rival.defeated = true;
      next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness + saboHapGain) };
      const msg: LocalizedText = {
        en: `Leaked damaging intel on ${rival.name}—their reputation plummeted!`,
        vi: `Tung đòn hạ bệ khiến uy tín của ${rival.name} tụt dốc không phanh!`,
      };
      return {
        life: appendSystemLog(next, msg, 'crime', 'sabotage'),
        deltas: [{ id: makeId('d'), stat: 'happiness', delta: saboHapGain }],
        message: msg,
        tone: 'positive',
        sound: 'positive',
      };
    }
    rival.hostility = clampStat(rival.hostility + 16);
    next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness - 8) };
    const msg: LocalizedText = {
      en: `Your sabotage backfired—${rival.name} exposed the plot!`,
      vi: `Âm mưu chơi xấu bị phản tác dụng—${rival.name} lật tẩy bạn!`,
    };
    return {
      life: appendSystemLog(next, msg, 'negative', 'sabotage'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: -8 }],
      message: msg,
      tone: 'negative',
      sound: 'negative',
    };
  }

  // 'poach' or 'challenge'
  const successChance = 0.5 + (life.stats.smarts / 100) * 0.2 + (life.stats.looks / 100) * 0.15;
  if (rng() < successChance) {
    const winHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 8);
    rival.powerScore = clampStat(rival.powerScore - 22);
    if (rival.powerScore <= 15) rival.defeated = true;
    if (next.career && !next.career.retired) {
      next.career = {
        ...next.career,
        performance: clampStat(next.career.performance + 10),
        supervisorApproval: clampStat((next.career.supervisorApproval ?? 70) + 6),
      };
    }
    next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness + winHapGain) };
    const msg: LocalizedText =
      action === 'poach'
        ? {
            en: `Poached top allies away from ${rival.name} (+10% Career Performance)!`,
            vi: `Chiêu mộ thành công nhân tài chủ chốt từ phe ${rival.name} (+10% Hiệu suất)!`,
          }
        : {
            en: `Outperformed ${rival.name} in a public showdown!`,
            vi: `Đánh bại ${rival.name} ngoạn mục trong màn đối đầu công khai!`,
          };
    return {
      life: appendSystemLog(next, msg, 'milestone', 'rival'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: winHapGain }],
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  rival.powerScore = clampStat(rival.powerScore + 8);
  next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness - 7) };
  const msg: LocalizedText = {
    en: `${rival.name} gained the upper hand in your clash.`,
    vi: `${rival.name} tạm thời chiếm ưu thế trong cuộc đối đầu lần này.`,
  };
  return {
    life: appendSystemLog(next, msg, 'negative', 'rival'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: -7 }],
    message: msg,
    tone: 'negative',
    sound: 'negative',
  };
}
