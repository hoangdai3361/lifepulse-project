import type {
  AppSaveData,
  Currency,
  EnrolledDisciplineState,
  Language,
  LifeRibbonId,
  LifeState,
  LocalizedText,
  MartialArtsProfile,
  MartialDisciplineId,
  MinigameKind,
  SaveSlotIndex,
  TombstoneRecord,
  TournamentTierId,
} from '../types';
import { normalizeUiTheme } from './uiThemes';

export const VND_RATE = 25000;
export const SAVE_STORAGE_KEY = 'lifepulse_save_v1';
export const ADMIN_CREATOR_UNLOCKED_STORAGE_KEY = 'lifepulse_admin_creator_unlocked_v1';

export function loadAdminCreatorUnlocked(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    return window.localStorage.getItem(ADMIN_CREATOR_UNLOCKED_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function persistAdminCreatorUnlocked(unlocked = true): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    if (unlocked) {
      window.localStorage.setItem(ADMIN_CREATOR_UNLOCKED_STORAGE_KEY, 'true');
    } else {
      window.localStorage.removeItem(ADMIN_CREATOR_UNLOCKED_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota errors gracefully
  }
}

const SHORT_UNITS: Array<{
  threshold: number;
  en: string;
  vi: string;
}> = [
  { threshold: 1_000_000_000_000_000, en: 'quadrillion', vi: 'triệu tỷ' },
  { threshold: 1_000_000_000_000, en: 'trillion', vi: 'nghìn tỷ' },
  { threshold: 1_000_000_000, en: 'billion', vi: 'tỷ' },
];

function formatCompactMagnitude(absValue: number, lang: Language): string | null {
  for (const unit of SHORT_UNITS) {
    if (absValue >= unit.threshold) {
      const scaled = absValue / unit.threshold;
      const rounded = Number(scaled.toFixed(2));
      let numStr = rounded.toString();
      if (lang === 'vi') {
        numStr = numStr.replace('.', ',');
      }
      const label = lang === 'vi' ? unit.vi : unit.en;
      return `${numStr} ${label}`;
    }
  }
  return null;
}

/**
 * Formats a raw USD amount into USD ($) or VND (₫) purely at render time.
 * Never mutates stored canonical USD values.
 * Any formatted numeric magnitude >= 1,000,000,000 shortens cleanly using
 * billion/trillion/quadrillion (EN) or tỷ/nghìn tỷ/triệu tỷ (VI).
 */
export function formatCurrency(
  usdAmount: number,
  currency: Currency,
  lang: Language = 'en',
  options?: { compactVnd?: boolean }
): string {
  const safeUsd = Number.isFinite(usdAmount) ? usdAmount : 0;
  const isNegative = safeUsd < 0;
  const absUsd = Math.abs(safeUsd);

  if (currency === 'USD') {
    const rounded = Math.round(absUsd);
    const shortStr = formatCompactMagnitude(rounded, lang);
    if (shortStr) {
      return isNegative ? `-$${shortStr}` : `$${shortStr}`;
    }
    const formatted = rounded.toLocaleString('en-US');
    return isNegative ? `-$${formatted}` : `$${formatted}`;
  }

  const vnd = Math.round(absUsd * VND_RATE);
  const shortVnd = formatCompactMagnitude(vnd, lang);
  if (shortVnd) {
    return `${isNegative ? '-' : ''}${shortVnd} ₫`;
  }

  const compact = options?.compactVnd !== false;
  if (compact && (vnd >= 100_000_000 || (vnd >= 10_000_000 && vnd % 1_000_000 === 0))) {
    const millions = Math.round(vnd / 1_000_000);
    const unit = lang === 'vi' ? 'triệu ₫' : 'M ₫';
    return `${isNegative ? '-' : ''}${millions.toLocaleString('de-DE')} ${unit}`;
  }

  const formattedVnd = vnd.toLocaleString('de-DE');
  return `${isNegative ? '-' : ''}${formattedVnd} ₫`;
}

/**
 * Always returns the full exact dot-separated amount for tooltips or detail rows.
 */
export function formatCurrencyExact(usdAmount: number, currency: Currency): string {
  const safeUsd = Number.isFinite(usdAmount) ? usdAmount : 0;
  const isNegative = safeUsd < 0;
  const absUsd = Math.abs(safeUsd);

  if (currency === 'USD') {
    return `${isNegative ? '-$' : '$'}${Math.round(absUsd).toLocaleString('en-US')}`;
  }

  const vnd = Math.round(absUsd * VND_RATE);
  return `${isNegative ? '-' : ''}${vnd.toLocaleString('de-DE')} ₫`;
}

/**
 * Unified Event Currency Formatter:
 * Always receives canonical raw USD numbers and converts automatically to VND
 * (1 USD = 25,000 VND) whenever language === 'vi' OR currency === 'VND'.
 */
export function formatEventCurrency(
  usdAmount: number,
  language: Language,
  currency: Currency = 'USD'
): string {
  const effectiveCurrency: Currency =
    language === 'vi' || currency === 'VND' ? 'VND' : 'USD';
  return formatCurrency(usdAmount, effectiveCurrency, language);
}

const USD_TOKEN_REGEX = /\{usd:(-?\d+(?:\.\d+)?)\}/g;

/**
 * Interpolates dynamic `{usd:AMOUNT}` tokens inside event narratives, choices,
 * and Life Event Feed entries using `formatEventCurrency`.
 * Also safeguards legacy saved logs containing literal `$` or `USD` figures when
 * rendering in Vietnamese or VND so zero raw `$` USD values ever appear in VI.
 */
export function formatEventTextCurrency(
  text: string,
  language: Language,
  currency: Currency = 'USD'
): string {
  let out = text.replace(USD_TOKEN_REGEX, (_match, rawNum: string) => {
    const usd = Number(rawNum);
    return formatEventCurrency(Number.isFinite(usd) ? usd : 0, language, currency);
  });

  if (language === 'vi' || currency === 'VND') {
    out = out.replace(
      /(-?)\$([0-9]+(?:,[0-9]{3})*(?:\.[0-9]+)?)\s*(million|billion|trillion|K|k|M|m|B|b)?(?:\s*USD)?\b/g,
      (_match, sign: string, numPart: string, unit?: string) => {
        const base = Number(numPart.replace(/,/g, ''));
        if (!Number.isFinite(base)) return _match;
        const mult =
          unit === 'trillion'
            ? 1_000_000_000_000
            : unit === 'billion' || unit === 'B' || unit === 'b'
            ? 1_000_000_000
            : unit === 'million' || unit === 'M' || unit === 'm'
            ? 1_000_000
            : unit === 'K' || unit === 'k'
            ? 1_000
            : 1;
        const signed = sign === '-' ? -base * mult : base * mult;
        return formatEventCurrency(signed, language, currency);
      }
    );
    out = out.replace(
      /([0-9]+(?:\.[0-9]{3})*(?:,[0-9]+)?)\s*(triệu|tỷ|nghìn)?\s*USD\b/gi,
      (_match, numPart: string, viUnit?: string) => {
        const normalized = numPart.replace(/\./g, '').replace(',', '.');
        const base = Number(normalized);
        if (!Number.isFinite(base)) return _match;
        const unitLower = (viUnit ?? '').toLowerCase();
        const mult =
          unitLower === 'tỷ'
            ? 1_000_000_000
            : unitLower === 'triệu'
            ? 1_000_000
            : unitLower === 'nghìn'
            ? 1_000
            : 1;
        return formatEventCurrency(base * mult, language, currency);
      }
    );
  }

  return out;
}

export function formatLocalizedEventText(
  text: LocalizedText,
  language: Language,
  currency: Currency = 'USD'
): string {
  return formatEventTextCurrency(language === 'vi' ? text.vi : text.en, language, currency);
}

/**
 * Formats Mutant Power ratings cleanly with large-number shortening:
 * e.g. 15,000 -> "15,000", 4,200,000 -> "4.2M" / "4,2 triệu", 8,400,000,000 -> "8.4 billion" / "8,4 tỷ".
 */
export function formatPowerNumber(value: number, lang: Language = 'en'): string {
  const safe = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
  const large = formatCompactMagnitude(safe, lang);
  if (large) return large;
  if (safe >= 1_000_000) {
    const millions = Number((safe / 1_000_000).toFixed(2));
    const numStr = lang === 'vi' ? millions.toString().replace('.', ',') : millions.toString();
    return lang === 'vi' ? `${numStr} triệu` : `${numStr}M`;
  }
  return lang === 'vi' ? safe.toLocaleString('de-DE') : safe.toLocaleString('en-US');
}

export function clampStat(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.max(0, Math.min(100, Math.round(val)));
}

export function makeId(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`;
}

export function getDefaultSaveData(): AppSaveData {
  return {
    version: 2,
    language: 'en',
    currency: 'USD',
    muted: false,
    uiTheme: 'bento',
    adminCreatorUnlocked: loadAdminCreatorUnlocked(),
    activeSlotIndex: 0,
    slots: [null, null, null],
    activeLife: null,
    graveyard: [],
    unlockedRibbons: [],
    completedMinigames: [],
  };
}

export function normalizeLifeState(raw: unknown): LifeState | null {
  if (!raw || typeof raw !== 'object') return null;
  const life = raw as Partial<LifeState> & { familyBackground?: string };
  if (
    typeof life.id !== 'string' ||
    typeof life.name !== 'string' ||
    typeof life.age !== 'number' ||
    typeof life.alive !== 'boolean' ||
    typeof life.cash !== 'number' ||
    !life.stats ||
    typeof life.stats.happiness !== 'number' ||
    typeof life.stats.health !== 'number' ||
    typeof life.stats.smarts !== 'number' ||
    typeof life.stats.looks !== 'number'
  ) {
    return null;
  }

  const rawLogs = Array.isArray(life.logs) ? life.logs : [];
  const normalizedLogs = (() => {
    const seenIds = new Set<string>();
    const indexed = rawLogs
      .filter((entry) => entry && typeof entry === 'object' && typeof entry.age === 'number')
      .map((entry, idx) => {
        let id = typeof entry.id === 'string' && entry.id.length > 0 ? entry.id : `log_${entry.age}_${idx}`;
        if (seenIds.has(id)) {
          id = `${id}_${idx}`;
        }
        seenIds.add(id);
        return { entry: id === entry.id ? entry : { ...entry, id }, idx };
      });
    indexed.sort((a, b) => (a.entry.age !== b.entry.age ? a.entry.age - b.entry.age : a.idx - b.idx));
    return indexed.map((item) => item.entry);
  })();
  const rawRelationships = Array.isArray(life.relationships) ? life.relationships : [];
  const rawAssets = Array.isArray(life.assets) ? life.assets : [];
  const rawInvestments = Array.isArray(life.investments) ? life.investments : [];

  const rawBg = life.familyBackground;
  const normalizedBg: LifeState['familyBackground'] =
    rawBg === 'poor' ||
    rawBg === 'average' ||
    rawBg === 'middle' ||
    rawBg === 'wealthy' ||
    rawBg === 'elite'
      ? rawBg
      : rawBg === 'modest'
      ? 'poor'
      : 'average';

  const rawDynamic = life.familyDynamic;
  const normalizedFamilyDynamic: NonNullable<LifeState['familyDynamic']> =
    rawDynamic === 'loving' ||
    rawDynamic === 'divorced' ||
    rawDynamic === 'abusive' ||
    rawDynamic === 'parentless' ||
    rawDynamic === 'orphan'
      ? rawDynamic
      : life.isOrphan
      ? 'orphan'
      : 'loving';
  const normalizedIsOrphan = Boolean(life.isOrphan || normalizedFamilyDynamic === 'orphan');

  const existingInvMap = new Map(
    rawInvestments
      .filter((inv) => inv && typeof inv.id === 'string')
      .map((inv) => [inv.id, inv])
  );
  const allInvestmentIds: Array<'savings' | 'gold' | 'index' | 'bluechip' | 'crypto'> = [
    'savings',
    'gold',
    'index',
    'bluechip',
    'crypto',
  ];
  const normalizedInvestments = allInvestmentIds.map((id) => {
    const found = existingInvMap.get(id);
    return found && typeof found.balance === 'number'
      ? {
          id,
          balance: Math.max(0, found.balance),
          totalDeposited: typeof found.totalDeposited === 'number' ? found.totalDeposited : 0,
          lastReturnPct: typeof found.lastReturnPct === 'number' ? found.lastReturnPct : 0,
        }
      : { id, balance: 0, totalDeposited: 0, lastReturnPct: 0 };
  });

  const normalizedRelationships = rawRelationships.map((person) => {
    const safeRel =
      typeof person.relationship === 'number' && Number.isFinite(person.relationship)
        ? clampStat(person.relationship)
        : 50;
    const safeNetWorth =
      typeof person.netWorth === 'number' && Number.isFinite(person.netWorth)
        ? Math.max(0, Math.round(person.netWorth))
        : 0;
    if (
      (person.role === 'mother' || person.role === 'father') &&
      !person.jobTitle
    ) {
      return {
        ...person,
        relationship: safeRel,
        netWorth: safeNetWorth,
        jobTitle:
          person.officialTitle ??
          (normalizedBg === 'elite'
            ? { en: 'Holding Group Director', vi: 'Chủ tịch Tập đoàn Gia đình' }
            : normalizedBg === 'wealthy'
            ? { en: 'Senior Corporate Executive', vi: 'Giám đốc Điều hành Doanh nghiệp' }
            : normalizedBg === 'middle'
            ? { en: 'Accountant / Civil Engineer', vi: 'Kế toán trưởng / Kỹ sư' }
            : normalizedBg === 'average'
            ? { en: 'Office Specialist / Merchant', vi: 'Nhân viên Văn phòng / Tiểu thương' }
            : { en: 'Factory Worker / Street Vendor', vi: 'Công nhân / Lao động tự do' }),
      };
    }
    return {
      ...person,
      relationship: safeRel,
      netWorth: typeof person.netWorth === 'number' && Number.isFinite(person.netWorth)
        ? Math.max(0, Math.round(person.netWorth))
        : person.netWorth,
    };
  });

  const normalizeMartialArtsProfile = (rawLife: Partial<LifeState>): MartialArtsProfile => {
    const validIds: MartialDisciplineId[] = [
      'vovinam',
      'karate',
      'taekwondo',
      'judo',
      'boxing',
      'muay_thai',
      'bjj',
      'kung_fu',
    ];
    const validTier = (v: unknown): TournamentTierId | null =>
      v === 'town' || v === 'province' || v === 'national' || v === 'global' ? v : null;
    const rawProfile = rawLife.martialArtsProfile;
    if (rawProfile && typeof rawProfile === 'object') {
      const cleanEnrolled: Partial<Record<MartialDisciplineId, EnrolledDisciplineState>> = {};
      if (rawProfile.enrolledDisciplines && typeof rawProfile.enrolledDisciplines === 'object') {
        for (const id of validIds) {
          const entry = rawProfile.enrolledDisciplines[id];
          if (entry && typeof entry === 'object') {
            cleanEnrolled[id] = {
              id,
              beltIndex:
                typeof entry.beltIndex === 'number' && Number.isFinite(entry.beltIndex)
                  ? Math.max(0, Math.min(5, Math.round(entry.beltIndex)))
                  : 0,
              sessionsTrained:
                typeof entry.sessionsTrained === 'number' && Number.isFinite(entry.sessionsTrained)
                  ? Math.max(0, Math.round(entry.sessionsTrained))
                  : 0,
              trainedThisYear: Boolean(entry.trainedThisYear),
            };
          }
        }
      }
      return {
        enrolledDisciplines: cleanEnrolled,
        combatMaxHp:
          typeof rawProfile.combatMaxHp === 'number' && Number.isFinite(rawProfile.combatMaxHp)
            ? Math.max(85, Math.round(rawProfile.combatMaxHp))
            : 85,
        combatAttack:
          typeof rawProfile.combatAttack === 'number' && Number.isFinite(rawProfile.combatAttack)
            ? Math.max(10, Number(rawProfile.combatAttack.toFixed(1)))
            : 10,
        pendingTournamentTier: validTier(rawProfile.pendingTournamentTier),
        pendingInviteTier: validTier(rawProfile.pendingInviteTier),
        tournamentYearlyTrainedCount:
          typeof rawProfile.tournamentYearlyTrainedCount === 'number' &&
          Number.isFinite(rawProfile.tournamentYearlyTrainedCount)
            ? Math.max(0, Math.round(rawProfile.tournamentYearlyTrainedCount))
            : 0,
        competedThisYear: Boolean(rawProfile.competedThisYear),
        worldTitlesWon:
          typeof rawProfile.worldTitlesWon === 'number' && Number.isFinite(rawProfile.worldTitlesWon)
            ? Math.max(0, Math.round(rawProfile.worldTitlesWon))
            : 0,
        tournamentsWon:
          typeof rawProfile.tournamentsWon === 'number' && Number.isFinite(rawProfile.tournamentsWon)
            ? Math.max(0, Math.round(rawProfile.tournamentsWon))
            : 0,
      };
    }

    const base: MartialArtsProfile = {
      enrolledDisciplines: {},
      combatMaxHp: 85,
      combatAttack: 10,
      pendingTournamentTier: null,
      pendingInviteTier: null,
      tournamentYearlyTrainedCount: 0,
      competedThisYear: false,
      worldTitlesWon: 0,
      tournamentsWon: 0,
    };
    if (
      rawLife.martialArts &&
      typeof rawLife.martialArts === 'object' &&
      typeof rawLife.martialArts.beltIndex === 'number'
    ) {
      const legacyId: MartialDisciplineId = validIds.includes(
        rawLife.martialArts.styleId as MartialDisciplineId
      )
        ? (rawLife.martialArts.styleId as MartialDisciplineId)
        : 'vovinam';
      const beltIdx = Math.max(0, Math.min(5, Math.round(rawLife.martialArts.beltIndex)));
      const sessions = Math.max(1, beltIdx * 2);
      base.enrolledDisciplines[legacyId] = {
        id: legacyId,
        beltIndex: beltIdx,
        sessionsTrained: sessions,
        trainedThisYear: Boolean(rawLife.actedThisYear?.martialTrain),
      };
      base.combatMaxHp = Math.round(85 + sessions * 9.5 + beltIdx * 14);
      base.combatAttack = Number((10 + sessions * 1.5 + beltIdx * 2.0).toFixed(1));
      base.tournamentsWon = Math.max(0, rawLife.martialArts.tournamentsWon ?? 0);
      base.competedThisYear = Boolean(rawLife.actedThisYear?.martialTourney);
    }
    return base;
  };

  return {
    ...(life as LifeState),
    gender:
      life.gender === 'female' || life.gender === 'nonbinary' || life.gender === 'male'
        ? life.gender
        : 'male',
    countryCode: typeof life.countryCode === 'string' && life.countryCode ? life.countryCode : 'US',
    cityName:
      life.cityName && typeof life.cityName === 'object' && typeof life.cityName.en === 'string'
        ? life.cityName
        : { en: 'New York', vi: 'New York' },
    causeOfDeath: life.causeOfDeath ?? null,
    lastAnnualIncome: typeof life.lastAnnualIncome === 'number' ? life.lastAnnualIncome : 0,
    lastAnnualExpenses: typeof life.lastAnnualExpenses === 'number' ? life.lastAnnualExpenses : 0,
    peakSalary: typeof life.peakSalary === 'number' ? life.peakSalary : 0,
    formerCareers: Array.isArray(life.formerCareers) ? life.formerCareers : [],
    logs: normalizedLogs,
    seenEventIds: Array.isArray(life.seenEventIds) ? life.seenEventIds : [],
    prisonYearsLeft: typeof life.prisonYearsLeft === 'number' ? Math.max(0, life.prisonYearsLeft) : 0,
    totalPrisonYears: typeof life.totalPrisonYears === 'number' ? Math.max(0, life.totalPrisonYears) : 0,
    crimesCommitted: typeof life.crimesCommitted === 'number' ? Math.max(0, life.crimesCommitted) : 0,
    viralMoments: typeof life.viralMoments === 'number' ? Math.max(0, life.viralMoments) : 0,
    actedThisYear: life.actedThisYear && typeof life.actedThisYear === 'object' ? life.actedThisYear : {},
    createdAtIso: typeof life.createdAtIso === 'string' ? life.createdAtIso : new Date().toISOString(),
    familyBackground: normalizedBg,
    familyDynamic: normalizedFamilyDynamic,
    isOrphan: normalizedIsOrphan,
    karma: typeof life.karma === 'number' ? clampStat(life.karma) : 60,
    isMutant: Boolean(life.isMutant),
    sanity: typeof life.sanity === 'number' ? clampStat(life.sanity) : 100,
    isInsane: Boolean(life.isInsane),
    worldDestroyed: Boolean(life.worldDestroyed),
    dirtyCashUsd: typeof life.dirtyCashUsd === 'number' ? Math.max(0, life.dirtyCashUsd) : 0,
    generationNumber: typeof life.generationNumber === 'number' ? Math.max(1, life.generationNumber) : 1,
    ancestorName: typeof life.ancestorName === 'string' ? life.ancestorName : undefined,
    longevityBonusYears:
      typeof life.longevityBonusYears === 'number' ? Math.max(0, life.longevityBonusYears) : 0,
    insiderFreezeYears:
      typeof life.insiderFreezeYears === 'number' ? Math.max(0, life.insiderFreezeYears) : 0,
    marketCycle:
      life.marketCycle === 'bull' || life.marketCycle === 'recession' || life.marketCycle === 'sideways'
        ? life.marketCycle
        : 'sideways',
    syndicate:
      life.syndicate && typeof life.syndicate === 'object' && typeof life.syndicate.rankIndex === 'number'
        ? life.syndicate
        : null,
    fame:
      life.fame && typeof life.fame === 'object' && typeof life.fame.level === 'number'
        ? {
            level: clampStat(life.fame.level),
            fans: typeof life.fame.fans === 'number' ? Math.max(0, life.fame.fans) : 0,
            category: life.fame.category ?? 'none',
            hasBrand: Boolean(life.fame.hasBrand),
            brandValuationUsd:
              typeof life.fame.brandValuationUsd === 'number' ? life.fame.brandValuationUsd : 0,
            toursCompleted:
              typeof life.fame.toursCompleted === 'number' ? life.fame.toursCompleted : 0,
          }
        : {
            level: 0,
            fans: 0,
            category: 'none',
            hasBrand: false,
            brandValuationUsd: 0,
            toursCompleted: 0,
          },
    martialArts:
      life.martialArts && typeof life.martialArts === 'object' && typeof life.martialArts.beltIndex === 'number'
        ? life.martialArts
        : null,
    martialArtsProfile: normalizeMartialArtsProfile(life),
    rivals: Array.isArray(life.rivals) ? life.rivals : [],
    militaryService:
      life.militaryService && typeof life.militaryService === 'object'
        ? {
            status:
              life.militaryService.status === 'enlisted' ||
              life.militaryService.status === 'completed'
                ? life.militaryService.status
                : 'none',
            yearsServed:
              typeof life.militaryService.yearsServed === 'number'
                ? Math.max(0, life.militaryService.yearsServed)
                : 0,
            performance:
              typeof life.militaryService.performance === 'number'
                ? clampStat(life.militaryService.performance)
                : 70,
            completedAtAge:
              typeof life.militaryService.completedAtAge === 'number'
                ? life.militaryService.completedAtAge
                : null,
          }
        : { status: 'none', yearsServed: 0, performance: 70, completedAtAge: null },
    uniformed:
      life.uniformed &&
      typeof life.uniformed === 'object' &&
      (life.uniformed.branch === 'military' || life.uniformed.branch === 'police')
        ? {
            branch: life.uniformed.branch,
            rankIndex:
              typeof life.uniformed.rankIndex === 'number'
                ? Math.max(0, Math.min(11, Math.round(life.uniformed.rankIndex)))
                : 0,
            yearsInRank:
              typeof life.uniformed.yearsInRank === 'number'
                ? Math.max(0, life.uniformed.yearsInRank)
                : 0,
            approval:
              typeof life.uniformed.approval === 'number'
                ? clampStat(life.uniformed.approval)
                : 75,
            inspectionHeat:
              typeof life.uniformed.inspectionHeat === 'number'
                ? clampStat(life.uniformed.inspectionHeat)
                : 0,
            commendationMedals:
              typeof life.uniformed.commendationMedals === 'number'
                ? Math.max(0, life.uniformed.commendationMedals)
                : 0,
            commandPuzzlePassed: Boolean(life.uniformed.commandPuzzlePassed),
            totalAbuseUsd:
              typeof life.uniformed.totalAbuseUsd === 'number'
                ? Math.max(0, life.uniformed.totalAbuseUsd)
                : 0,
            yearlyAbuseUsed:
              typeof life.uniformed.yearlyAbuseUsed === 'number'
                ? Math.max(0, life.uniformed.yearlyAbuseUsed)
                : 0,
          }
        : null,
    mutant: Boolean(life.isMutant)
      ? {
          archetype:
            life.mutant?.archetype === 'soul_reaper' ||
            life.mutant?.archetype === 'psionic' ||
            life.mutant?.archetype === 'omega_plasma' ||
            life.mutant?.archetype === 'void_shadow'
              ? life.mutant.archetype
              : 'soul_reaper',
          power:
            typeof life.mutant?.power === 'number' && Number.isFinite(life.mutant.power)
              ? Math.max(100, Math.round(life.mutant.power))
              : 1500,
          threatLevel:
            typeof life.mutant?.threatLevel === 'number'
              ? clampStat(life.mutant.threatLevel)
              : 5,
          destroyedCities: Array.isArray(life.mutant?.destroyedCities)
            ? life.mutant.destroyedCities
            : [],
          militaryWavesDefeated:
            typeof life.mutant?.militaryWavesDefeated === 'number'
              ? Math.max(0, Math.min(4, life.mutant.militaryWavesDefeated))
              : 0,
          containmentCaptured: Boolean(life.mutant?.containmentCaptured),
          containmentYears:
            typeof life.mutant?.containmentYears === 'number'
              ? Math.max(0, life.mutant.containmentYears)
              : 0,
          rivalsDefeated:
            typeof life.mutant?.rivalsDefeated === 'number'
              ? Math.max(0, life.mutant.rivalsDefeated)
              : 0,
          robotsDestroyed:
            typeof life.mutant?.robotsDestroyed === 'number'
              ? Math.max(0, life.mutant.robotsDestroyed)
              : 0,
          activeRivals: Array.isArray(life.mutant?.activeRivals)
            ? life.mutant.activeRivals
            : [],
          clearedBulletHellTiers: Array.isArray(life.mutant?.clearedBulletHellTiers)
            ? life.mutant.clearedBulletHellTiers.filter(
                (t): t is number => typeof t === 'number' && t >= 1 && t <= 4
              )
            : [],
          awakened:
            typeof life.mutant?.awakened === 'boolean'
              ? life.mutant.awakened
              : (life.age ?? 0) >= 18 || (life.mutant?.power ?? 0) > 5000,
          awakeningAge:
            typeof life.mutant?.awakeningAge === 'number' &&
            life.mutant.awakeningAge >= 10 &&
            life.mutant.awakeningAge <= 16
              ? Math.round(life.mutant.awakeningAge)
              : 13,
          awakenedAtAge:
            typeof life.mutant?.awakenedAtAge === 'number' &&
            Number.isFinite(life.mutant.awakenedAtAge)
              ? life.mutant.awakenedAtAge
              : life.mutant?.awakened
              ? Math.min(life.age ?? 18, life.mutant.awakeningAge ?? 13)
              : undefined,
          pendingAwakening: Boolean(life.mutant?.pendingAwakening),
          pendingApotheosis: Boolean(life.mutant?.pendingApotheosis),
        }
      : null,
    godhood:
      life.godhood && typeof life.godhood === 'object'
        ? {
            active: Boolean(life.godhood.active),
            slumberConcluded: Boolean(life.godhood.slumberConcluded),
            ascendedAtAge:
              typeof life.godhood.ascendedAtAge === 'number' ? life.godhood.ascendedAtAge : life.age ?? 30,
            yearsAsGod:
              typeof life.godhood.yearsAsGod === 'number' ? Math.max(0, life.godhood.yearsAsGod) : 0,
            divinePower:
              typeof life.godhood.divinePower === 'number' && Number.isFinite(life.godhood.divinePower)
                ? Math.max(0, life.godhood.divinePower)
                : 1_000_000_000_000,
            worldPopulation:
              typeof life.godhood.worldPopulation === 'number' && Number.isFinite(life.godhood.worldPopulation)
                ? Math.max(0, life.godhood.worldPopulation)
                : 0,
            realms: Array.isArray(life.godhood.realms)
              ? life.godhood.realms
              : [
                  { countryCode: 'VN', population: 0 },
                  { countryCode: 'US', population: 0 },
                  { countryCode: 'KR', population: 0 },
                  { countryCode: 'JP', population: 0 },
                  { countryCode: 'UK', population: 0 },
                ],
            faith: typeof life.godhood.faith === 'number' ? clampStat(life.godhood.faith) : 50,
            dread: typeof life.godhood.dread === 'number' ? clampStat(life.godhood.dread) : 50,
            worldLaw:
              life.godhood.worldLaw === 'harmony' ||
              life.godhood.worldLaw === 'mutant_supremacy' ||
              life.godhood.worldLaw === 'absolute_dread'
                ? life.godhood.worldLaw
                : 'harmony',
            era:
              life.godhood.era === 'age_of_ash' ||
              life.godhood.era === 'age_of_genesis' ||
              life.godhood.era === 'age_of_miracles' ||
              life.godhood.era === 'interstellar_empire'
                ? life.godhood.era
                : 'age_of_ash',
            megastructures: Array.isArray(life.godhood.megastructures)
              ? life.godhood.megastructures
              : [],
            pantheon: Array.isArray(life.godhood.pantheon) ? life.godhood.pantheon : [],
            leviathansDefeated:
              typeof life.godhood.leviathansDefeated === 'number'
                ? Math.max(0, life.godhood.leviathansDefeated)
                : 0,
            archonDuelsWon:
              typeof life.godhood.archonDuelsWon === 'number'
                ? Math.max(0, life.godhood.archonDuelsWon)
                : 0,
            miraclesBestowed:
              typeof life.godhood.miraclesBestowed === 'number'
                ? Math.max(0, life.godhood.miraclesBestowed)
                : 0,
            cataclysmsUnleashed:
              typeof life.godhood.cataclysmsUnleashed === 'number'
                ? Math.max(0, life.godhood.cataclysmsUnleashed)
                : 0,
            prophetsGuided:
              typeof life.godhood.prophetsGuided === 'number'
                ? Math.max(0, life.godhood.prophetsGuided)
                : 0,
            yearsSinceLastLeviathan:
              typeof life.godhood.yearsSinceLastLeviathan === 'number'
                ? Math.max(0, life.godhood.yearsSinceLastLeviathan)
                : 0,
            pendingLeviathanAttack: Boolean(life.godhood.pendingLeviathanAttack),
            pendingArchonRebellionId:
              typeof life.godhood.pendingArchonRebellionId === 'string'
                ? life.godhood.pendingArchonRebellionId
                : null,
          }
        : null,
    stress: typeof life.stress === 'number' ? clampStat(life.stress) : 15,
    isFugitive: Boolean(life.isFugitive),
    criminalRecord:
      life.criminalRecord === 'non_violent' || life.criminalRecord === 'violent'
        ? life.criminalRecord
        : 'none',
    pendingTrial:
      life.pendingTrial && typeof life.pendingTrial === 'object' && typeof life.pendingTrial.id === 'string'
        ? life.pendingTrial
        : null,
    prisonState:
      life.prisonState && typeof life.prisonState === 'object'
        ? {
            inGang: Boolean(life.prisonState.inGang),
            gangName: life.prisonState.gangName ?? null,
            yardWorkouts:
              typeof life.prisonState.yardWorkouts === 'number' ? life.prisonState.yardWorkouts : 0,
            contrabandEarnedUsd:
              typeof life.prisonState.contrabandEarnedUsd === 'number'
                ? life.prisonState.contrabandEarnedUsd
                : 0,
            escapeAttempts:
              typeof life.prisonState.escapeAttempts === 'number'
                ? life.prisonState.escapeAttempts
                : 0,
          }
        : {
            inGang: false,
            gangName: null,
            yardWorkouts: 0,
            contrabandEarnedUsd: 0,
            escapeAttempts: 0,
          },
    intelligence:
      life.intelligence &&
      typeof life.intelligence === 'object' &&
      typeof life.intelligence.rankIndex === 'number'
        ? life.intelligence
        : null,
    will:
      life.will && typeof life.will === 'object'
        ? {
            mode:
              life.will.mode === 'single_heir' || life.will.mode === 'charity'
                ? life.will.mode
                : 'equal',
            chosenHeirId: typeof life.will.chosenHeirId === 'string' ? life.will.chosenHeirId : null,
            familyTrustEstablished: Boolean(life.will.familyTrustEstablished),
            trustShieldPct:
              typeof life.will.trustShieldPct === 'number' && Number.isFinite(life.will.trustShieldPct)
                ? Math.max(0, Math.min(0.85, life.will.trustShieldPct))
                : 0,
          }
        : { mode: 'equal', chosenHeirId: null, familyTrustEstablished: false, trustShieldPct: 0 },
    softPower:
      life.softPower && typeof life.softPower === 'object'
        ? {
            totalDonatedUsd:
              typeof life.softPower.totalDonatedUsd === 'number'
                ? Math.max(0, life.softPower.totalDonatedUsd)
                : 0,
            philanthropyGrants:
              typeof life.softPower.philanthropyGrants === 'number'
                ? Math.max(0, life.softPower.philanthropyGrants)
                : 0,
            lobbyingTaxCutYears:
              typeof life.softPower.lobbyingTaxCutYears === 'number'
                ? Math.max(0, life.softPower.lobbyingTaxCutYears)
                : 0,
            lobbyingHeatShieldYears:
              typeof life.softPower.lobbyingHeatShieldYears === 'number'
                ? Math.max(0, life.softPower.lobbyingHeatShieldYears)
                : 0,
            lobbyingGovContractYears:
              typeof life.softPower.lobbyingGovContractYears === 'number'
                ? Math.max(0, life.softPower.lobbyingGovContractYears)
                : 0,
            megaprojects: Array.isArray(life.softPower.megaprojects)
              ? life.softPower.megaprojects
              : [],
          }
        : {
            totalDonatedUsd: 0,
            philanthropyGrants: 0,
            lobbyingTaxCutYears: 0,
            lobbyingHeatShieldYears: 0,
            lobbyingGovContractYears: 0,
            megaprojects: [],
          },
    macroYearsLeft:
      typeof life.macroYearsLeft === 'number' ? Math.max(1, life.macroYearsLeft) : 4,
    worldCrisis:
      life.worldCrisis &&
      typeof life.worldCrisis === 'object' &&
      (life.worldCrisis.id === 'pandemic' ||
        life.worldCrisis.id === 'ai_wave' ||
        life.worldCrisis.id === 'energy_shock')
        ? {
            id: life.worldCrisis.id,
            yearsLeft: Math.max(1, Number(life.worldCrisis.yearsLeft) || 1),
          }
        : null,
    storyFlags:
      life.storyFlags && typeof life.storyFlags === 'object' ? life.storyFlags : {},
    medicalInjuries: Array.isArray(life.medicalInjuries)
      ? life.medicalInjuries.filter(
          (inj): inj is NonNullable<LifeState['medicalInjuries']>[number] =>
            Boolean(inj && typeof inj === 'object' && typeof inj.id === 'string' && typeof inj.type === 'string')
        )
      : [],
    scheduledStoryArcs: Array.isArray(life.scheduledStoryArcs)
      ? life.scheduledStoryArcs.filter(
          (arc): arc is NonNullable<LifeState['scheduledStoryArcs']>[number] =>
            Boolean(
              arc &&
                typeof arc === 'object' &&
                typeof arc.id === 'string' &&
                typeof arc.arcEventId === 'string' &&
                typeof arc.triggerAge === 'number'
            )
        )
      : [],
    parentGriefPeriods: Array.isArray(life.parentGriefPeriods)
      ? life.parentGriefPeriods
          .filter(
            (gp): gp is NonNullable<LifeState['parentGriefPeriods']>[number] =>
              Boolean(
                gp &&
                  typeof gp === 'object' &&
                  typeof gp.id === 'string' &&
                  typeof gp.parentName === 'string' &&
                  (gp.role === 'mother' || gp.role === 'father') &&
                  typeof gp.annualHappinessLoss === 'number' &&
                  Number.isFinite(gp.annualHappinessLoss) &&
                  gp.annualHappinessLoss > 0 &&
                  typeof gp.yearsRemaining === 'number' &&
                  Number.isFinite(gp.yearsRemaining) &&
                  gp.yearsRemaining > 0
              )
          )
          .map((gp) => ({
            id: gp.id,
            parentName: gp.parentName,
            role: gp.role,
            annualHappinessLoss: Math.max(1, Math.min(10, Math.round(gp.annualHappinessLoss))),
            yearsRemaining: Math.max(1, Math.min(10, Math.floor(gp.yearsRemaining))),
          }))
      : [],
    poltergeistCurseYears:
      typeof life.poltergeistCurseYears === 'number' && Number.isFinite(life.poltergeistCurseYears)
        ? Math.max(0, Math.floor(life.poltergeistCurseYears))
        : 0,
    lastSpecialEncounterAge:
      typeof life.lastSpecialEncounterAge === 'number' &&
      Number.isFinite(life.lastSpecialEncounterAge)
        ? Math.floor(life.lastSpecialEncounterAge)
        : typeof life.lastMultiStageEventAge === 'number' &&
          Number.isFinite(life.lastMultiStageEventAge)
        ? Math.floor(life.lastMultiStageEventAge)
        : -99,
    lastMultiStageEventAge:
      typeof life.lastMultiStageEventAge === 'number' && Number.isFinite(life.lastMultiStageEventAge)
        ? Math.floor(life.lastMultiStageEventAge)
        : -99,
    lastAppearanceEventAge:
      typeof life.lastAppearanceEventAge === 'number' && Number.isFinite(life.lastAppearanceEventAge)
        ? Math.floor(life.lastAppearanceEventAge)
        : -99,
    lastAppearanceAmbientAge:
      typeof life.lastAppearanceAmbientAge === 'number' && Number.isFinite(life.lastAppearanceAmbientAge)
        ? Math.floor(life.lastAppearanceAmbientAge)
        : -99,
    appearanceRecentIds: (() => {
      const clean: Record<string, number> = {};
      if (life.appearanceRecentIds && typeof life.appearanceRecentIds === 'object') {
        for (const [k, v] of Object.entries(life.appearanceRecentIds)) {
          if (typeof v === 'number' && Number.isFinite(v)) {
            clean[k] = Math.floor(v);
          }
        }
      }
      return clean;
    })(),
    lastIntelligenceEventAge:
      typeof life.lastIntelligenceEventAge === 'number' && Number.isFinite(life.lastIntelligenceEventAge)
        ? Math.floor(life.lastIntelligenceEventAge)
        : -99,
    lastIntelligenceAmbientAge:
      typeof life.lastIntelligenceAmbientAge === 'number' && Number.isFinite(life.lastIntelligenceAmbientAge)
        ? Math.floor(life.lastIntelligenceAmbientAge)
        : -99,
    intelligenceRecentIds: (() => {
      const clean: Record<string, number> = {};
      if (life.intelligenceRecentIds && typeof life.intelligenceRecentIds === 'object') {
        for (const [k, v] of Object.entries(life.intelligenceRecentIds)) {
          if (typeof v === 'number' && Number.isFinite(v)) {
            clean[k] = Math.floor(v);
          }
        }
      }
      return clean;
    })(),
    schoolBullyTargetAge:
      typeof life.schoolBullyTargetAge === 'number' &&
      Number.isFinite(life.schoolBullyTargetAge) &&
      life.schoolBullyTargetAge >= 7 &&
      life.schoolBullyTargetAge <= 17
        ? Math.floor(life.schoolBullyTargetAge)
        : Math.max(7, Math.min(17, Math.max(Math.floor(life.age) + 1, 12))),
    hasSeenSchoolBullyEvent: Boolean(life.hasSeenSchoolBullyEvent),
    biographyEntries: Array.isArray(life.biographyEntries)
      ? life.biographyEntries.filter(
          (entry): entry is LocalizedText =>
            Boolean(
              entry &&
                typeof entry === 'object' &&
                typeof entry.en === 'string' &&
                typeof entry.vi === 'string'
            )
        )
      : [],
    hasFullRideScholarship: Boolean(
      life.hasFullRideScholarship || life.education?.hasFullRideScholarship
    ),
    skippedGradesCount:
      typeof life.skippedGradesCount === 'number' && Number.isFinite(life.skippedGradesCount)
        ? Math.max(0, Math.floor(life.skippedGradesCount))
        : typeof life.education?.skippedGradesCount === 'number' &&
          Number.isFinite(life.education.skippedGradesCount)
        ? Math.max(0, Math.floor(life.education.skippedGradesCount))
        : 0,
    personalCredibility:
      typeof life.personalCredibility === 'number' && Number.isFinite(life.personalCredibility)
        ? clampStat(life.personalCredibility)
        : 60,
    bankruptcyDebtUsd:
      typeof life.bankruptcyDebtUsd === 'number' && Number.isFinite(life.bankruptcyDebtUsd)
        ? Math.max(0, Math.round(life.bankruptcyDebtUsd))
        : 0,
    businessBanUntilAge:
      typeof life.businessBanUntilAge === 'number' && Number.isFinite(life.businessBanUntilAge)
        ? Math.floor(life.businessBanUntilAge)
        : null,
    lastBankruptcy:
      life.lastBankruptcy &&
      typeof life.lastBankruptcy === 'object' &&
      typeof life.lastBankruptcy.yearAge === 'number'
        ? life.lastBankruptcy
        : null,
    yearlySchoolActions:
      typeof life.yearlySchoolActions === 'number' ? life.yearlySchoolActions : 0,
    yearlyJobActions:
      typeof life.yearlyJobActions === 'number' ? life.yearlyJobActions : 0,
    investments: normalizedInvestments,
    relationships: normalizedRelationships,
    education: {
      stage: life.education?.stage ?? 'none',
      schoolName: life.education?.schoolName ?? null,
      major: life.education?.major ?? null,
      uniYearsDone: typeof life.education?.uniYearsDone === 'number' ? life.education.uniYearsDone : 0,
      hasDegree: Boolean(life.education?.hasDegree),
      degreeMajor: life.education?.degreeMajor ?? null,
      gpa: typeof life.education?.gpa === 'number' ? life.education.gpa : 0,
      studentLoan: typeof life.education?.studentLoan === 'number' ? life.education.studentLoan : 0,
      ...(life.education as Partial<LifeState['education']>),
      disciplinaryWarnings:
        life.education && typeof life.education.disciplinaryWarnings === 'number'
          ? Math.max(0, Math.floor(life.education.disciplinaryWarnings))
          : 0,
      popularity:
        life.education && typeof life.education.popularity === 'number'
          ? life.education.popularity
          : 55,
      primaryGpa:
        life.age < 6
          ? null
          : life.education && typeof life.education.primaryGpa === 'number'
          ? life.education.primaryGpa
          : life.age >= 6
          ? 2.8
          : null,
      middleSchoolGpa:
        life.age < 11
          ? null
          : life.education && typeof life.education.middleSchoolGpa === 'number'
          ? life.education.middleSchoolGpa
          : 2.8,
      highSchoolGpa:
        life.age < 15
          ? null
          : life.education && typeof life.education.highSchoolGpa === 'number'
          ? life.education.highSchoolGpa
          : 2.8,
      uniGpa:
        life.education &&
        (life.education.stage === 'university' || life.education.hasDegree) &&
        typeof life.education.uniGpa === 'number'
          ? life.education.uniGpa
          : life.education?.stage === 'university'
          ? 2.85
          : null,
      uniGraduationGpa:
        life.education && typeof life.education.uniGraduationGpa === 'number'
          ? life.education.uniGraduationGpa
          : null,
      primaryHonorRoll: Boolean(life.education?.primaryHonorRoll),
      extracurricularScore:
        life.education && typeof life.education.extracurricularScore === 'number'
          ? clampStat(life.education.extracurricularScore)
          : 0,
      extracurricularIds:
        life.education && Array.isArray(life.education.extracurricularIds)
          ? life.education.extracurricularIds
          : [],
      universityId:
        life.education && typeof life.education.universityId === 'string'
          ? life.education.universityId
          : null,
      universityTier:
        life.education &&
        (life.education.universityTier === 'low' ||
          life.education.universityTier === 'mid' ||
          life.education.universityTier === 'high')
          ? life.education.universityTier
          : null,
      universityCountryCode:
        life.education && typeof life.education.universityCountryCode === 'string'
          ? life.education.universityCountryCode
          : null,
      homeCountryCode:
        life.education && typeof life.education.homeCountryCode === 'string'
          ? life.education.homeCountryCode
          : typeof life.countryCode === 'string'
          ? life.countryCode
          : 'VN',
      isStudyAbroad: Boolean(life.education?.isStudyAbroad),
      meritScholarshipPct:
        life.age < 15
          ? null
          : Boolean(life.hasFullRideScholarship || life.education?.hasFullRideScholarship)
          ? 100
          : life.education && typeof life.education.meritScholarshipPct === 'number'
          ? clampStat(life.education.meritScholarshipPct)
          : 0,
      hasFullRideScholarship: Boolean(
        life.hasFullRideScholarship || life.education?.hasFullRideScholarship
      ),
      skippedGradesCount:
        typeof life.skippedGradesCount === 'number' && Number.isFinite(life.skippedGradesCount)
          ? Math.max(0, Math.floor(life.skippedGradesCount))
          : typeof life.education?.skippedGradesCount === 'number' &&
            Number.isFinite(life.education.skippedGradesCount)
          ? Math.max(0, Math.floor(life.education.skippedGradesCount))
          : 0,
      postGradVisaPending: Boolean(life.education?.postGradVisaPending),
      entranceExamsByCountry:
        life.education &&
        life.education.entranceExamsByCountry &&
        typeof life.education.entranceExamsByCountry === 'object'
          ? life.education.entranceExamsByCountry
          : {},
      graduatedPoliceAcademy: Boolean(life.education?.graduatedPoliceAcademy),
      schoolTier:
        life.education?.schoolTier === 'gifted' || life.education?.schoolTier === 'boarding'
          ? life.education.schoolTier
          : 'public',
      highSchoolExamTaken: Boolean(life.education?.highSchoolExamTaken),
      highSchoolExamPassed: Boolean(life.education?.highSchoolExamPassed),
      olympiadMedals: Array.isArray(life.education?.olympiadMedals)
        ? life.education.olympiadMedals
        : [],
      olympiadScholarshipBonusPct:
        typeof life.education?.olympiadScholarshipBonusPct === 'number'
          ? Math.max(0, Math.min(35, life.education.olympiadScholarshipBonusPct))
          : 0,
      directAdmissionUnlocked: Boolean(life.education?.directAdmissionUnlocked),
      secondaryMajor:
        typeof life.education?.secondaryMajor === 'string'
          ? life.education.secondaryMajor
          : null,
      secondaryMajorKind:
        life.education?.secondaryMajorKind === 'minor' ||
        life.education?.secondaryMajorKind === 'double'
          ? life.education.secondaryMajorKind
          : null,
      academicProbation: Boolean(life.education?.academicProbation),
      cheatWarnings:
        typeof life.education?.cheatWarnings === 'number'
          ? Math.max(0, life.education.cheatWarnings)
          : 0,
      expelledFromUni: Boolean(life.education?.expelledFromUni),
      exchangeCountryCode:
        typeof life.education?.exchangeCountryCode === 'string'
          ? life.education.exchangeCountryCode
          : null,
      exchangeCompleted: Boolean(life.education?.exchangeCompleted),
      govStudentLoan:
        typeof life.education?.govStudentLoan === 'number'
          ? Math.max(0, life.education.govStudentLoan)
          : typeof life.education?.studentLoan === 'number' &&
            typeof life.education?.privateStudentLoan !== 'number'
          ? Math.max(0, life.education.studentLoan)
          : 0,
      privateStudentLoan:
        typeof life.education?.privateStudentLoan === 'number'
          ? Math.max(0, life.education.privateStudentLoan)
          : 0,
      activePostgrad:
        life.education?.activePostgrad &&
        typeof life.education.activePostgrad === 'object' &&
        typeof life.education.activePostgrad.programId === 'string'
          ? {
              programId: life.education.activePostgrad.programId,
              yearsDone: Math.max(0, Number(life.education.activePostgrad.yearsDone) || 0),
              durationYears: Math.max(
                1,
                Number(life.education.activePostgrad.durationYears) || 2
              ),
              readyForDefense: Boolean(life.education.activePostgrad.readyForDefense),
            }
          : null,
      completedPostgrads: Array.isArray(life.education?.completedPostgrads)
        ? life.education.completedPostgrads
        : [],
      languageCerts: Array.isArray(life.education?.languageCerts)
        ? life.education.languageCerts
        : [],
      licenses: Array.isArray(life.education?.licenses)
        ? life.education.licenses
        : [],
      publicationsCount:
        typeof life.education?.publicationsCount === 'number'
          ? Math.max(0, life.education.publicationsCount)
          : 0,
      patentsCount:
        typeof life.education?.patentsCount === 'number'
          ? Math.max(0, life.education.patentsCount)
          : 0,
      annualPatentRoyaltyUsd:
        typeof life.education?.annualPatentRoyaltyUsd === 'number'
          ? Math.max(0, life.education.annualPatentRoyaltyUsd)
          : 0,
      academicPrestige:
        typeof life.education?.academicPrestige === 'number'
          ? clampStat(life.education.academicPrestige)
          : 0,
      sciencePrizeWon: Boolean(life.education?.sciencePrizeWon),
      alumniContacts: Array.isArray(life.education?.alumniContacts)
        ? life.education.alumniContacts
        : [],
      alumniReferralActive: Boolean(life.education?.alumniReferralActive),
    },
    career: life.career
      ? {
          ...life.career,
          supervisorApproval:
            typeof life.career.supervisorApproval === 'number'
              ? life.career.supervisorApproval
              : 70,
          isCeo: Boolean(life.career.isCeo),
          isPresident: Boolean(life.career.isPresident),
        }
      : null,
    company:
      life.company &&
      typeof life.company === 'object' &&
      typeof life.company.valuation === 'number' &&
      typeof life.company.annualRevenue === 'number'
        ? {
            ...life.company,
            credibility:
              typeof life.company.credibility === 'number' && Number.isFinite(life.company.credibility)
                ? clampStat(life.company.credibility)
                : clampStat(Math.round(((life.company.brandReputation ?? 60) + (life.company.boardApproval ?? 70)) * 0.45)),
            consecutiveLossYears:
              typeof life.company.consecutiveLossYears === 'number' &&
              Number.isFinite(life.company.consecutiveLossYears)
                ? Math.max(0, Math.min(5, Math.floor(life.company.consecutiveLossYears)))
                : 0,
            macroCycle:
              life.company.macroCycle === 'expansion' ||
              life.company.macroCycle === 'stable' ||
              life.company.macroCycle === 'high_inflation' ||
              life.company.macroCycle === 'recession'
                ? life.company.macroCycle
                : 'stable',
            employeeCompetence:
              typeof life.company.employeeCompetence === 'number' &&
              Number.isFinite(life.company.employeeCompetence)
                ? clampStat(life.company.employeeCompetence)
                : 62,
            launchedProducts: Array.isArray(life.company.launchedProducts)
              ? life.company.launchedProducts
              : [],
            products: Array.isArray(life.company.products) ? life.company.products : undefined,
            facilities: Array.isArray(life.company.facilities) ? life.company.facilities : undefined,
            lastFiscalReport:
              life.company.lastFiscalReport && typeof life.company.lastFiscalReport === 'object'
                ? life.company.lastFiscalReport
                : null,
            consultantReport:
              life.company.consultantReport && typeof life.company.consultantReport === 'object'
                ? life.company.consultantReport
                : null,
            consultantUsedThisYear: Boolean(life.company.consultantUsedThisYear),
            auditUsedThisYear: Boolean(life.company.auditUsedThisYear),
            moraleActivityUsedThisYear: Boolean(life.company.moraleActivityUsedThisYear),
            loanBorrowedThisYear: Boolean(life.company.loanBorrowedThisYear),
          }
        : null,
    presidency:
      life.presidency &&
      typeof life.presidency === 'object' &&
      typeof life.presidency.gdpUsd === 'number'
        ? {
            ...life.presidency,
            diplomacy:
              life.presidency.diplomacy && typeof life.presidency.diplomacy === 'object'
                ? life.presidency.diplomacy
                : undefined,
            defconLevel:
              life.presidency.defconLevel === 1 ||
              life.presidency.defconLevel === 2 ||
              life.presidency.defconLevel === 3 ||
              life.presidency.defconLevel === 4 ||
              life.presidency.defconLevel === 5
                ? life.presidency.defconLevel
                : 5,
          }
        : null,
    cabal:
      life.cabal && typeof life.cabal === 'object' && typeof life.cabal.member === 'boolean'
        ? {
            member: Boolean(life.cabal.member),
            joinedAge: typeof life.cabal.joinedAge === 'number' ? life.cabal.joinedAge : life.age,
            influence: typeof life.cabal.influence === 'number' ? clampStat(life.cabal.influence) : 25,
            marketManipulations:
              typeof life.cabal.marketManipulations === 'number' ? life.cabal.marketManipulations : 0,
            proxyWarsTriggered:
              typeof life.cabal.proxyWarsTriggered === 'number' ? life.cabal.proxyWarsTriggered : 0,
            chimeraActionTaken:
              life.cabal.chimeraActionTaken === 'suppression' ||
              life.cabal.chimeraActionTaken === 'harvest'
                ? life.cabal.chimeraActionTaken
                : 'none',
          }
        : null,
    blackMarket:
      life.blackMarket && typeof life.blackMarket === 'object'
        ? {
            ownedMasterpieces: Array.isArray(life.blackMarket.ownedMasterpieces)
              ? life.blackMarket.ownedMasterpieces
              : [],
            militaryPrototypeLevel:
              typeof life.blackMarket.militaryPrototypeLevel === 'number'
                ? Math.max(0, Math.min(5, life.blackMarket.militaryPrototypeLevel))
                : 0,
            blackmailDossiers:
              typeof life.blackMarket.blackmailDossiers === 'number'
                ? Math.max(0, life.blackMarket.blackmailDossiers)
                : 0,
            mutagenSerums:
              typeof life.blackMarket.mutagenSerums === 'number'
                ? Math.max(0, life.blackMarket.mutagenSerums)
                : 0,
            auctionsWon:
              typeof life.blackMarket.auctionsWon === 'number'
                ? Math.max(0, life.blackMarket.auctionsWon)
                : 0,
          }
        : {
            ownedMasterpieces: [],
            militaryPrototypeLevel: 0,
            blackmailDossiers: 0,
            mutagenSerums: 0,
            auctionsWon: 0,
          },
    history: Array.isArray(life.history) ? life.history : [],
    housing:
      life.housing && typeof life.housing === 'object'
        ? {
            activeRentalTierId:
              life.housing.activeRentalTierId === 'shared_room' ||
              life.housing.activeRentalTierId === 'studio_budget' ||
              life.housing.activeRentalTierId === 'two_bed_standard' ||
              life.housing.activeRentalTierId === 'luxury_condo' ||
              life.housing.activeRentalTierId === 'skyline_penthouse' ||
              life.housing.activeRentalTierId === 'ultra_mansion'
                ? life.housing.activeRentalTierId
                : null,
            livingWithParents:
              typeof life.housing.livingWithParents === 'boolean'
                ? life.housing.livingWithParents
                : life.age < 23,
            kickedOutByParents: Boolean(life.housing.kickedOutByParents),
            rentCoveredThisYearByParent: Boolean(life.housing.rentCoveredThisYearByParent),
            parentRentYearsRemaining:
              typeof life.housing.parentRentYearsRemaining === 'number' &&
              Number.isFinite(life.housing.parentRentYearsRemaining)
                ? Math.max(0, Math.round(life.housing.parentRentYearsRemaining))
                : life.housing.rentCoveredThisYearByParent
                ? 1
                : 0,
            parentRentTotalTermYears:
              typeof life.housing.parentRentTotalTermYears === 'number' &&
              Number.isFinite(life.housing.parentRentTotalTermYears)
                ? Math.max(0, Math.round(life.housing.parentRentTotalTermYears))
                : life.housing.rentCoveredThisYearByParent
                ? 1
                : 0,
            parentRentCompletedMultiYearTerms:
              typeof life.housing.parentRentCompletedMultiYearTerms === 'number' &&
              Number.isFinite(life.housing.parentRentCompletedMultiYearTerms)
                ? Math.max(0, Math.round(life.housing.parentRentCompletedMultiYearTerms))
                : 0,
            parentRentSponsorId:
              typeof life.housing.parentRentSponsorId === 'string'
                ? life.housing.parentRentSponsorId
                : null,
            homelessYears:
              typeof life.housing.homelessYears === 'number'
                ? Math.max(0, life.housing.homelessYears)
                : 0,
            ...(typeof life.housing.rentalLooksCarry === 'number' &&
            Number.isFinite(life.housing.rentalLooksCarry)
              ? { rentalLooksCarry: Math.max(0, life.housing.rentalLooksCarry) }
              : {}),
          }
        : {
            activeRentalTierId: null,
            livingWithParents: life.age < 23,
            kickedOutByParents: false,
            rentCoveredThisYearByParent: false,
            parentRentYearsRemaining: 0,
            parentRentTotalTermYears: 0,
            parentRentCompletedMultiYearTerms: 0,
            parentRentSponsorId: null,
            homelessYears: 0,
          },
    nepo:
      life.nepo &&
      typeof life.nepo === 'object' &&
      typeof life.nepo.isNepoBaby === 'boolean' &&
      typeof life.nepo.rankId === 'string'
        ? {
            isNepoBaby: life.nepo.isNepoBaby,
            rankId: life.nepo.rankId,
            patronParentId:
              typeof life.nepo.patronParentId === 'string' ? life.nepo.patronParentId : '',
            patronRetired: Boolean(life.nepo.patronRetired),
            protectionActive: Boolean(life.nepo.protectionActive),
            auditHeat:
              typeof life.nepo.auditHeat === 'number' ? clampStat(life.nepo.auditHeat) : 0,
            totalSiphonedUsd:
              typeof life.nepo.totalSiphonedUsd === 'number' ? life.nepo.totalSiphonedUsd : 0,
            yearlySiphonsUsed:
              typeof life.nepo.yearlySiphonsUsed === 'number' ? life.nepo.yearlySiphonsUsed : 0,
          }
        : null,
    popularity:
      typeof life.popularity === 'number' && Number.isFinite(life.popularity)
        ? clampStat(life.popularity)
        : 0,
    popularityActedThisYear: Boolean(life.popularityActedThisYear),
    royalty:
      life.royalty && typeof life.royalty === 'object' && typeof life.royalty.isRoyal === 'boolean'
        ? {
            isRoyal: life.royalty.isRoyal,
            titleRank: life.royalty.titleRank ?? 'prince_princess',
            sovereignGrantUsd:
              typeof life.royalty.sovereignGrantUsd === 'number'
                ? Math.max(0, life.royalty.sovereignGrantUsd)
                : 0,
            abdicated: Boolean(life.royalty.abdicated),
            reigningMonarchParentId:
              typeof life.royalty.reigningMonarchParentId === 'string'
                ? life.royalty.reigningMonarchParentId
                : null,
            royalScandals:
              typeof life.royalty.royalScandals === 'number'
                ? Math.max(0, life.royalty.royalScandals)
                : 0,
          }
        : null,
    seniorLife:
      life.seniorLife && typeof life.seniorLife === 'object'
        ? {
            retiredAge:
              typeof life.seniorLife.retiredAge === 'number'
                ? life.seniorLife.retiredAge
                : null,
            annualPensionUsd:
              typeof life.seniorLife.annualPensionUsd === 'number'
                ? Math.max(0, life.seniorLife.annualPensionUsd)
                : 0,
            isMilitaryOfficerPension: Boolean(life.seniorLife.isMilitaryOfficerPension),
            freeStateMedical: Boolean(life.seniorLife.freeStateMedical),
            nationalHonor: Boolean(life.seniorLife.nationalHonor),
            memoirProgress:
              typeof life.seniorLife.memoirProgress === 'number'
                ? Math.max(0, Math.min(2, Math.round(life.seniorLife.memoirProgress)))
                : 0,
            memoirPublished: Boolean(life.seniorLife.memoirPublished),
            annualBookRoyaltyUsd:
              typeof life.seniorLife.annualBookRoyaltyUsd === 'number'
                ? Math.max(0, life.seniorLife.annualBookRoyaltyUsd)
                : 0,
            alimonyAnnualUsd:
              typeof life.seniorLife.alimonyAnnualUsd === 'number'
                ? Math.max(0, life.seniorLife.alimonyAnnualUsd)
                : 0,
            alimonyYearsLeft:
              typeof life.seniorLife.alimonyYearsLeft === 'number'
                ? Math.max(0, life.seniorLife.alimonyYearsLeft)
                : 0,
          }
        : null,
    proAthlete:
      life.proAthlete &&
      typeof life.proAthlete === 'object' &&
      typeof life.proAthlete.disciplineId === 'string'
        ? { ...life.proAthlete }
        : null,
    athleticism:
      typeof life.athleticism === 'number' && Number.isFinite(life.athleticism)
        ? clampStat(life.athleticism)
        : clampStat(Math.round(life.stats.health * 0.45 + 10)),
    schoolSportClub:
      life.schoolSportClub &&
      typeof life.schoolSportClub === 'object' &&
      typeof life.schoolSportClub.sportId === 'string'
        ? { ...life.schoolSportClub }
        : null,
    athleticScholarshipActive: Boolean(life.athleticScholarshipActive),
    lastSportMinigameAge:
      typeof life.lastSportMinigameAge === 'number' && Number.isFinite(life.lastSportMinigameAge)
        ? Math.floor(life.lastSportMinigameAge)
        : -99,
    hallOfFame:
      life.hallOfFame && typeof life.hallOfFame === 'object' && typeof life.hallOfFame.sportId === 'string'
        ? { ...life.hallOfFame }
        : null,
    socialMedia:
      life.socialMedia && typeof life.socialMedia === 'object'
        ? {
            accounts:
              life.socialMedia.accounts && typeof life.socialMedia.accounts === 'object'
                ? life.socialMedia.accounts
                : {},
            totalFollowers:
              typeof life.socialMedia.totalFollowers === 'number'
                ? Math.max(0, Math.round(life.socialMedia.totalFollowers))
                : 0,
            annualAdRevenueUsd:
              typeof life.socialMedia.annualAdRevenueUsd === 'number'
                ? Math.max(0, Math.round(life.socialMedia.annualAdRevenueUsd))
                : 0,
            totalEarnedUsd:
              typeof life.socialMedia.totalEarnedUsd === 'number'
                ? Math.max(0, Math.round(life.socialMedia.totalEarnedUsd))
                : 0,
            viralPostsCount:
              typeof life.socialMedia.viralPostsCount === 'number'
                ? Math.max(0, Math.round(life.socialMedia.viralPostsCount))
                : 0,
            pendingSponsorOffers: Array.isArray(life.socialMedia.pendingSponsorOffers)
              ? life.socialMedia.pendingSponsorOffers
              : [],
            merchLaunched: Boolean(life.socialMedia.merchLaunched),
            annualMerchIncomeUsd:
              typeof life.socialMedia.annualMerchIncomeUsd === 'number'
                ? Math.max(0, Math.round(life.socialMedia.annualMerchIncomeUsd))
                : 0,
          }
        : {
            accounts: {},
            totalFollowers: 0,
            annualAdRevenueUsd: 0,
            totalEarnedUsd: 0,
            viralPostsCount: 0,
            pendingSponsorOffers: [],
            merchLaunched: false,
            annualMerchIncomeUsd: 0,
          },
    influencerUnlocked: Boolean(life.influencerUnlocked),
    celebrityCareer:
      life.celebrityCareer &&
      typeof life.celebrityCareer === 'object' &&
      typeof life.celebrityCareer.branch === 'string'
        ? { ...life.celebrityCareer }
        : null,
    yearlyActionCounts: (() => {
      const clean: Record<string, number> = {};
      if (life.yearlyActionCounts && typeof life.yearlyActionCounts === 'object') {
        for (const [k, v] of Object.entries(life.yearlyActionCounts)) {
          if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
            clean[k] = Math.floor(v);
          }
        }
      }
      return clean;
    })(),
    totalPersonalDebt:
      typeof life.totalPersonalDebt === 'number' && Number.isFinite(life.totalPersonalDebt)
        ? Math.max(0, Math.round(life.totalPersonalDebt))
        : 0,
    maxCreditLimit:
      typeof life.maxCreditLimit === 'number' && Number.isFinite(life.maxCreditLimit)
        ? Math.max(0, Math.round(life.maxCreditLimit))
        : 0,
    delinquentDebtYears:
      typeof life.delinquentDebtYears === 'number' && Number.isFinite(life.delinquentDebtYears)
        ? Math.max(0, Math.floor(life.delinquentDebtYears))
        : 0,
    mutantTrainingThisYear: Boolean(life.mutantTrainingThisYear),
    serumAttempted: Boolean(life.serumAttempted),
    assets: rawAssets.map((a) =>
      a.category === 'realestate'
        ? {
            ...a,
            housingStatus: a.housingStatus === 'rent_out' ? 'rent_out' : 'live_in',
            renovationCount: typeof a.renovationCount === 'number' ? a.renovationCount : 0,
            lastRenovatedAge:
              typeof a.lastRenovatedAge === 'number' && Number.isFinite(a.lastRenovatedAge)
                ? Math.floor(a.lastRenovatedAge)
                : undefined,
            rentYieldPct: typeof a.rentYieldPct === 'number' ? a.rentYieldPct : 0.075,
          }
        : a
    ),
  };
}

const VALID_MINIGAME_KINDS: MinigameKind[] = [
  'escape_grid',
  'vault_hack',
  'martial_timing',
  'ticker_rush',
  'courtroom_spotter',
  'diplomacy_tug',
];

const VALID_RIBBON_IDS: LifeRibbonId[] = [
  'cosmicArchitect',
  'benevolentCreator',
  'sovereignOfDread',
  'worldDestroyer',
  'corruptNepo',
  'syndicateBoss',
  'shadowDirector',
  'nationalHero',
  'sciencePrize',
  'hallOfFame',
  'worldMartialChampion',
  'philanthropist',
  'superstar',
  'immortal',
  'rich',
  'successful',
  'academic',
  'scandalous',
  'family',
  'unlucky',
  'mediocre',
];

export function normalizeSlotIndex(raw: unknown): SaveSlotIndex {
  return raw === 1 ? 1 : raw === 2 ? 2 : 0;
}

export function normalizeSaveData(parsed: unknown): AppSaveData {
  if (!parsed || typeof parsed !== 'object') {
    return getDefaultSaveData();
  }
  const obj = parsed as Partial<AppSaveData> & { slots?: unknown };
  const lang: Language = obj.language === 'vi' ? 'vi' : 'en';
  const currency: Currency = obj.currency === 'VND' ? 'VND' : 'USD';
  const muted = Boolean(obj.muted);
  const uiTheme = normalizeUiTheme(obj.uiTheme);
  const adminCreatorUnlocked =
    Boolean(obj.adminCreatorUnlocked) || loadAdminCreatorUnlocked();
  if (adminCreatorUnlocked) {
    persistAdminCreatorUnlocked(true);
  }
  const graveyard: TombstoneRecord[] = Array.isArray(obj.graveyard)
    ? obj.graveyard.filter(
        (g) =>
          g &&
          typeof g.id === 'string' &&
          typeof g.name === 'string' &&
          typeof g.ageAtDeath === 'number'
      )
    : [];

  const activeSlotIndex = normalizeSlotIndex(obj.activeSlotIndex);
  const normalizedActive = normalizeLifeState(obj.activeLife);

  let slots: [LifeState | null, LifeState | null, LifeState | null] = [null, null, null];
  if (Array.isArray(obj.slots)) {
    slots = [
      normalizeLifeState(obj.slots[0]),
      normalizeLifeState(obj.slots[1]),
      normalizeLifeState(obj.slots[2]),
    ];
  } else if (normalizedActive) {
    // Legacy v1 save migration: migrate activeLife into Slot 1 cleanly
    slots[0] = normalizedActive;
  }

  if (slots[activeSlotIndex] === null && normalizedActive !== null) {
    slots[activeSlotIndex] = normalizedActive;
  }
  const activeLife = slots[activeSlotIndex];

  const ribbonSet = new Set<LifeRibbonId>();
  if (Array.isArray(obj.unlockedRibbons)) {
    for (const r of obj.unlockedRibbons) {
      if (VALID_RIBBON_IDS.includes(r as LifeRibbonId)) {
        ribbonSet.add(r as LifeRibbonId);
      }
    }
  }
  for (const g of graveyard) {
    if (VALID_RIBBON_IDS.includes(g.ribbonId)) {
      ribbonSet.add(g.ribbonId);
    }
  }

  const completedSet = new Set<MinigameKind>();
  if (Array.isArray(obj.completedMinigames)) {
    for (const m of obj.completedMinigames) {
      if (VALID_MINIGAME_KINDS.includes(m as MinigameKind)) {
        completedSet.add(m as MinigameKind);
      }
    }
  }

  return {
    version: 2,
    language: lang,
    currency,
    muted,
    uiTheme,
    adminCreatorUnlocked,
    activeSlotIndex,
    slots,
    activeLife,
    graveyard,
    unlockedRibbons: Array.from(ribbonSet),
    completedMinigames: Array.from(completedSet),
  };
}

export function updateSlotInSave(
  save: AppSaveData,
  slotIndex: SaveSlotIndex,
  nextLife: LifeState | null
): AppSaveData {
  const nextSlots: [LifeState | null, LifeState | null, LifeState | null] = [
    save.slots[0],
    save.slots[1],
    save.slots[2],
  ];
  nextSlots[slotIndex] = nextLife;
  return {
    ...save,
    activeSlotIndex: slotIndex,
    slots: nextSlots,
    activeLife: nextLife,
  };
}

export function switchSaveSlot(save: AppSaveData, slotIndex: SaveSlotIndex): AppSaveData {
  return {
    ...save,
    activeSlotIndex: slotIndex,
    activeLife: save.slots[slotIndex],
  };
}

export function deleteSaveSlot(save: AppSaveData, slotIndex: SaveSlotIndex): AppSaveData {
  const nextSlots: [LifeState | null, LifeState | null, LifeState | null] = [
    save.slots[0],
    save.slots[1],
    save.slots[2],
  ];
  nextSlots[slotIndex] = null;
  return {
    ...save,
    slots: nextSlots,
    activeLife: save.activeSlotIndex === slotIndex ? null : save.activeLife,
  };
}

export function loadSaveData(): AppSaveData {
  if (typeof window === 'undefined' || !window.localStorage) {
    return getDefaultSaveData();
  }
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return getDefaultSaveData();
    const parsed = JSON.parse(raw);
    return normalizeSaveData(parsed);
  } catch {
    return getDefaultSaveData();
  }
}

export function persistSaveData(data: AppSaveData): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const syncedSlots: [LifeState | null, LifeState | null, LifeState | null] = [
      data.slots[0],
      data.slots[1],
      data.slots[2],
    ];
    syncedSlots[data.activeSlotIndex] = data.activeLife;
    if (data.adminCreatorUnlocked) {
      persistAdminCreatorUnlocked(true);
    }
    const payload: AppSaveData = {
      ...data,
      version: 2,
      adminCreatorUnlocked: Boolean(data.adminCreatorUnlocked) || loadAdminCreatorUnlocked(),
      slots: syncedSlots,
    };
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resolveFirstJoinLanguageAndCurrency(language: Language): {
  language: Language;
  currency: Currency;
} {
  return {
    language,
    currency: language === 'vi' ? 'VND' : 'USD',
  };
}

export function getYearlyActionCount(
  life: Pick<LifeState, 'yearlyActionCounts'>,
  key: string
): number {
  const val = life.yearlyActionCounts?.[key];
  return typeof val === 'number' && Number.isFinite(val) && val > 0 ? Math.floor(val) : 0;
}

export function withIncrementedYearlyAction(
  life: Pick<LifeState, 'yearlyActionCounts'>,
  key: string,
  amount = 1
): Record<string, number> {
  const prev = getYearlyActionCount(life, key);
  return {
    ...(life.yearlyActionCounts ?? {}),
    [key]: prev + amount,
  };
}
