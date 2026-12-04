import { getCountrySalary } from '../data/careers';
import {
  PRO_INJURIES,
  PRO_SPORTS,
  SOCIAL_CATEGORIES,
  SOCIAL_PLATFORMS,
  SPONSORSHIP_POOL,
} from '../data/sportsInfluencer';
import type {
  ActionIconName,
  AthleteDisciplineId,
  EventOutcomeFeedbackKind,
  FloatingStatPill,
  HallOfFameInduction,
  LifeState,
  LocalizedText,
  LogEntry,
  ProAthleteState,
  ProSportId,
  ScoutOfferData,
  SocialContentCategory,
  SocialMediaState,
  SocialPlatformAccount,
  SocialPlatformId,
  SportMinigameRequest,
  SponsorshipOffer,
  DisappointmentPopupKind,
} from '../types';
import { clampStat, makeId } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface SportsInfluencerResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
  outcomeFeedback?: EventOutcomeFeedbackKind;
  missedGoodChance?: boolean;
  disappointmentKind?: DisappointmentPopupKind;
  icon: ActionIconName;
  title: LocalizedText;
  scoutOffer?: ScoutOfferData | null;
  hallOfFame?: HallOfFameInduction | null;
}

export interface AnnualSportsSocialTickResult {
  life: LifeState;
  logs: LogEntry[];
  pendingScoutOffer: ScoutOfferData | null;
  pendingSportMinigame: SportMinigameRequest | null;
  pendingHallOfFame: HallOfFameInduction | null;
  adAndMerchUsd: number;
  athleticSalaryUsd: number;
}

function appendLog(
  life: LifeState,
  text: LocalizedText,
  tone: LogEntry['tone'],
  icon: ActionIconName,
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
        icon,
        ...(typeof amountUsd === 'number' ? { amountUsd } : {}),
      },
    ],
  };
}

function scaleUsdForCountry(usUsd: number, countryCode: string): number {
  return getCountrySalary(
    { usSalary: usUsd, vnSalary: Math.round(usUsd * 0.16) },
    countryCode
  );
}

export function getAthleticism(life: LifeState): number {
  return clampStat(life.athleticism ?? Math.round(life.stats.health * 0.45 + 10));
}

export function bumpAthleticism(life: LifeState, delta: number): LifeState {
  return {
    ...life,
    athleticism: clampStat(getAthleticism(life) + delta),
  };
}

export function createInitialSocialMediaState(): SocialMediaState {
  return {
    accounts: {},
    totalFollowers: 0,
    annualAdRevenueUsd: 0,
    totalEarnedUsd: 0,
    viralPostsCount: 0,
    pendingSponsorOffers: [],
    merchLaunched: false,
    annualMerchIncomeUsd: 0,
  };
}

export function getSocialMediaState(life: LifeState): SocialMediaState {
  return life.socialMedia ?? createInitialSocialMediaState();
}

export function recomputeSocialTotals(sm: SocialMediaState): SocialMediaState {
  const accounts = Object.values(sm.accounts).filter(Boolean) as SocialPlatformAccount[];
  const totalFollowers = accounts.reduce(
    (sum, acc) => sum + (acc.suspended ? 0 : acc.followers),
    0
  );
  return {
    ...sm,
    totalFollowers,
  };
}

export function isInfluencerUnlockEligible(life: LifeState): boolean {
  const sm = getSocialMediaState(life);
  const accounts = Object.values(sm.accounts).filter(Boolean) as SocialPlatformAccount[];
  const hasVerified = accounts.some((a) => a.verified && !a.suspended);
  return life.age >= 16 && sm.totalFollowers >= 250_000 && hasVerified;
}

export function resolveProSportId(disciplineId: AthleteDisciplineId): ProSportId {
  if (
    disciplineId === 'badminton' ||
    disciplineId === 'volleyball' ||
    disciplineId === 'football' ||
    disciplineId === 'basketball'
  ) {
    return disciplineId;
  }
  return 'football';
}

export const BASKETBALL_TARGET_POINTS = 15;

export function getLeagueForSportRank(
  sportId: ProSportId,
  countryCode: string,
  rankIndex: number
): LocalizedText {
  const sport = PRO_SPORTS[sportId];
  const tiers = sport.leagueTiersByCountry[countryCode] ?? sport.leagueTiersByCountry.US;
  const idx = Math.max(0, Math.min(3, Math.floor(rankIndex)));
  return tiers[idx] ?? sport.leaguesByCountry[countryCode] ?? sport.leaguesByCountry.US;
}

export function getSportLeagueDifficulty(
  ath: Pick<ProAthleteState, 'rankIndex' | 'leagueName' | 'sportId' | 'disciplineId'> | null | undefined
): 1 | 2 | 3 | 4 {
  const rank = Math.max(0, Math.min(3, Math.floor(ath?.rankIndex ?? 0)));
  return (rank + 1) as 1 | 2 | 3 | 4;
}

export function computeBasketballGreenZoneHalfWidth(
  difficulty: number,
  successfulShots: number
): number {
  const clampedDiff = Math.max(1, Math.min(4, Math.round(difficulty)));
  const baseHalfByDiff: Record<number, number> = {
    1: 0.18,
    2: 0.15,
    3: 0.125,
    4: 0.105,
  };
  const baseHalf = baseHalfByDiff[clampedDiff] ?? 0.15;
  const shots = Math.max(0, Math.floor(successfulShots));
  const shrunk = baseHalf * Math.pow(0.83, shots);
  return Math.max(0.038, Number(shrunk.toFixed(4)));
}

export interface SportDifficultyProfile {
  difficulty: 1 | 2 | 3 | 4;
  matchSeconds: number;
  targetPoints: number | null;
  aiSpeed: number;
  rivalReturnSpeed: number;
  gravity: number;
  rivalSpikeVy: number;
  rivalHasGoalkeeper: boolean;
  goalkeeperSpeed: number;
  rivalAimPrecision: number;
  meterSpeed: number;
  baseGreenHalfWidth: number;
  rivalShotMinCd: number;
  rivalShotMaxCd: number;
  rivalShotAccuracy: number;
}

export function getSportDifficultyProfile(
  sportId: ProSportId,
  difficulty: number
): SportDifficultyProfile {
  const diff = Math.max(1, Math.min(4, Math.round(difficulty))) as 1 | 2 | 3 | 4;
  if (sportId === 'badminton') {
    return {
      difficulty: diff,
      matchSeconds: diff >= 3 ? 32 : 28,
      targetPoints: diff === 4 ? 7 : diff === 3 ? 6 : 5,
      aiSpeed: 118 + (diff - 1) * 42,
      rivalReturnSpeed: 168 + (diff - 1) * 32,
      gravity: 300 + (diff - 1) * 34,
      rivalSpikeVy: -220,
      rivalHasGoalkeeper: false,
      goalkeeperSpeed: 0,
      rivalAimPrecision: 0,
      meterSpeed: 0,
      baseGreenHalfWidth: 0,
      rivalShotMinCd: 0,
      rivalShotMaxCd: 0,
      rivalShotAccuracy: 0,
    };
  }
  if (sportId === 'volleyball') {
    return {
      difficulty: diff,
      matchSeconds: diff >= 3 ? 32 : 28,
      targetPoints: diff === 4 ? 7 : diff === 3 ? 6 : 5,
      aiSpeed: 115 + (diff - 1) * 40,
      rivalReturnSpeed: 158 + (diff - 1) * 34,
      gravity: 380 + (diff - 1) * 40,
      rivalSpikeVy: -275 + (diff - 1) * 28,
      rivalHasGoalkeeper: false,
      goalkeeperSpeed: 0,
      rivalAimPrecision: 0,
      meterSpeed: 0,
      baseGreenHalfWidth: 0,
      rivalShotMinCd: 0,
      rivalShotMaxCd: 0,
      rivalShotAccuracy: 0,
    };
  }
  if (sportId === 'football') {
    return {
      difficulty: diff,
      matchSeconds: 28,
      targetPoints: null,
      aiSpeed: 108 + (diff - 1) * 38,
      rivalReturnSpeed: 185 + (diff - 1) * 52,
      gravity: 0,
      rivalSpikeVy: 0,
      rivalHasGoalkeeper: diff >= 2,
      goalkeeperSpeed: diff >= 2 ? 85 + (diff - 2) * 38 : 0,
      rivalAimPrecision: (diff - 1) * 0.28,
      meterSpeed: 0,
      baseGreenHalfWidth: 0,
      rivalShotMinCd: 0,
      rivalShotMaxCd: 0,
      rivalShotAccuracy: 0,
    };
  }
  return {
    difficulty: diff,
    matchSeconds: 30,
    targetPoints: BASKETBALL_TARGET_POINTS,
    aiSpeed: 0,
    rivalReturnSpeed: 0,
    gravity: 0,
    rivalSpikeVy: 0,
    rivalHasGoalkeeper: false,
    goalkeeperSpeed: 0,
    rivalAimPrecision: 0,
    meterSpeed: 1.05 + diff * 0.28,
    baseGreenHalfWidth: computeBasketballGreenZoneHalfWidth(diff, 0),
    rivalShotMinCd: diff === 1 ? 3.4 : diff === 2 ? 2.8 : diff === 3 ? 2.3 : 1.85,
    rivalShotMaxCd: diff === 1 ? 4.3 : diff === 2 ? 3.6 : diff === 3 ? 3.0 : 2.5,
    rivalShotAccuracy: diff === 1 ? 0.4 : diff === 2 ? 0.52 : diff === 3 ? 0.64 : 0.75,
  };
}

export function createLeagueMatchMinigameRequest(
  life: LifeState,
  isChampionship = false,
  rng = Math.random
): SportMinigameRequest | null {
  const ath = life.proAthlete;
  if (!ath || ath.retiredToCoach || (ath.pedSuspendedYears ?? 0) > 0) return null;
  const sportId = resolveProSportId(ath.sportId ?? ath.disciplineId);
  const sport = PRO_SPORTS[sportId];
  const difficulty = getSportLeagueDifficulty(ath);
  const leagueName =
    ath.leagueName ?? getLeagueForSportRank(sportId, life.countryCode, ath.rankIndex ?? 0);
  const teams = sport.teamsByCountry[life.countryCode] ?? sport.teamsByCountry.US;
  const rivals = teams.filter((t) => t.en !== ath.teamName?.en);
  const opponent = rivals[Math.floor(rng() * Math.max(1, rivals.length))] ?? teams[0];
  return {
    sportId,
    matchLabel: isChampionship
      ? {
          en: `${sport.name.en} Championship Showdown`,
          vi: `Chung kết Giải Vô địch ${sport.name.vi}`,
        }
      : {
          en: `${sport.name.en} League Fixture`,
          vi: `Trận Đấu Giải ${sport.name.vi}`,
        },
    opponentTeamName: opponent,
    difficulty,
    leagueName,
    isChampionship,
  };
}

export function hasProAthleteQualification(
  life: LifeState,
  disciplineId?: AthleteDisciplineId
): boolean {
  if (life.storyFlags?.proQualified) return true;
  if (life.athleticScholarshipActive) return true;
  if (life.schoolSportClub) {
    if (!disciplineId || life.schoolSportClub.sportId === disciplineId) {
      if (life.schoolSportClub.yearsPlayed >= 2 || life.schoolSportClub.performance >= 75) {
        return true;
      }
    }
  }
  return false;
}

// ===================== 1. SCHOOL CLUBS, SCHOLARSHIPS & GOING PRO PATH =====================

export function joinSchoolSportClub(
  life: LifeState,
  sportId: ProSportId,
  rng = Math.random
): SportsInfluencerResult {
  const sport = PRO_SPORTS[sportId];
  const title: LocalizedText = {
    en: `${sport.name.en} School Club Tryout`,
    vi: `Tuyển chọn CLB ${sport.name.vi} Học đường`,
  };
  const validSchoolAge =
    (life.age >= 11 && life.age <= 17 && life.education.stage !== 'none' && life.education.stage !== 'graduated') ||
    (life.age >= 18 && life.age <= 24 && life.education.stage === 'university');

  if (!validSchoolAge) {
    return {
      life,
      deltas: [],
      message: {
        en: 'School and university sport clubs are open to enrolled students (ages 11–24).',
        vi: 'CLB thể thao học đường chỉ mở cho học sinh, sinh viên đang theo học (11–24 tuổi).',
      },
      tone: 'negative',
      sound: 'negative',
      icon: sport.icon,
      title,
    };
  }

  const level: 'middle_school' | 'high_school' | 'university' =
    life.education.stage === 'university'
      ? 'university'
      : life.age >= 15
      ? 'high_school'
      : 'middle_school';

  const minHealth = level === 'university' ? 60 : level === 'high_school' ? 52 : 45;
  if (life.stats.health < minHealth) {
    return {
      life,
      deltas: [],
      message: {
        en: `You need at least ${minHealth}% Health to clear the ${sport.name.en} physical screening.`,
        vi: `Bạn cần tối thiểu ${minHealth}% Sức khỏe để vượt qua vòng kiểm tra thể lực môn ${sport.name.vi}.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: sport.icon,
      title,
    };
  }

  const ath = getAthleticism(life);
  const passChance = Math.min(0.96, 0.42 + (ath / 100) * 0.45 + (life.stats.health / 100) * 0.15);
  if (rng() > passChance) {
    const updated = {
      ...bumpAthleticism(life, 2),
      actedThisYear: { ...life.actedThisYear, school_club_tryout: true },
    };
    const msg: LocalizedText = {
      en: `You narrowly missed the ${sport.name.en} club roster cut this year, but conditioning drills improved your Athleticism (+2%).`,
      vi: `Bạn suýt trúng tuyển đội ${sport.name.vi} năm nay, nhưng buổi tuyển chọn giúp Nền tảng Thể chất tăng thêm (+2%).`,
    };
    return {
      life: appendLog(updated, msg, 'neutral', sport.icon),
      deltas: [],
      message: msg,
      tone: 'neutral',
      sound: 'click',
      icon: sport.icon,
      title,
    };
  }

  const joinHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 6);
  const next: LifeState = {
    ...bumpAthleticism(life, 6),
    actedThisYear: { ...life.actedThisYear, school_club_tryout: true },
    schoolSportClub: {
      sportId,
      level,
      yearsPlayed: 1,
      performance: clampStat(48 + Math.round(ath * 0.25)),
      isCaptain: false,
    },
    education: {
      ...life.education,
      extracurricularScore: clampStat((life.education.extracurricularScore ?? 0) + 12),
    },
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + joinHapGain),
      health: clampStat(life.stats.health + 3),
    },
  };

  const msg: LocalizedText = {
    en: `Selected for the school ${sport.name.en} varsity roster! Practice each year to reach Team Captain.`,
    vi: `Chúc mừng! Bạn đã trúng tuyển đội tuyển ${sport.name.vi} của trường. Hãy tập luyện hàng năm để tranh suất Đội trưởng.`,
  };

  return {
    life: appendLog(next, msg, 'positive', sport.icon),
    deltas: [
      { id: makeId('d'), stat: 'happiness', delta: joinHapGain },
      { id: makeId('d'), stat: 'health', delta: 3 },
    ],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: sport.icon,
    title,
  };
}

export function practiceSchoolSportClub(
  life: LifeState,
  rng = Math.random
): SportsInfluencerResult {
  const club = life.schoolSportClub;
  const title: LocalizedText = { en: 'School Team Training', vi: 'Tập luyện Đội tuyển Trường' };
  if (!club) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Join a school sport club first inside Education.',
        vi: 'Hãy gia nhập một CLB thể thao trường học trong mục Học vấn trước.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'varsitySports',
      title,
    };
  }
  const sport = PRO_SPORTS[club.sportId];
  if (life.actedThisYear.school_club_practice) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already completed intense team training this year.',
        vi: 'Bạn đã hoàn thành đợt tập huấn đội tuyển trong năm nay.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: sport.icon,
      title,
    };
  }

  const athGain = 5 + Math.floor(rng() * 5); // 5..9
  const perfGain = 9 + Math.floor(rng() * 8); // 9..16
  const nextPerf = clampStat(club.performance + perfGain);
  const promotedCaptain = !club.isCaptain && nextPerf >= 76 && club.yearsPlayed >= 1;
  const athNext = clampStat(getAthleticism(life) + athGain + (promotedCaptain ? 4 : 0));

  const practiceHapGain = applyLooksScaledHappinessDelta(
    life.stats.looks,
    promotedCaptain ? 8 : 4
  );
  const next: LifeState = {
    ...life,
    athleticism: athNext,
    actedThisYear: { ...life.actedThisYear, school_club_practice: true },
    schoolSportClub: {
      ...club,
      performance: nextPerf,
      isCaptain: club.isCaptain || promotedCaptain,
    },
    education: {
      ...life.education,
      extracurricularScore: clampStat((life.education.extracurricularScore ?? 0) + 10),
    },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + 4),
      happiness: clampStat(life.stats.happiness + practiceHapGain),
    },
  };

  const msg: LocalizedText = promotedCaptain
    ? {
        en: `Elevated to Team Captain of the ${sport.name.en} squad! (Performance ${nextPerf}%, Athleticism ${athNext}%).`,
        vi: `Bạn được tín nhiệm bầu làm Đội trưởng đội ${sport.name.vi}! (Phong độ ${nextPerf}%, Thể chất ${athNext}%).`,
      }
    : {
        en: `Completed rigorous ${sport.name.en} team drills (Performance ${nextPerf}%, Athleticism ${athNext}%).`,
        vi: `Hoàn tất giáo án tập luyện chuyên sâu môn ${sport.name.vi} (Phong độ ${nextPerf}%, Thể chất ${athNext}%).`,
      };

  return {
    life: appendLog(next, msg, promotedCaptain ? 'milestone' : 'positive', sport.icon),
    deltas: [
      { id: makeId('d'), stat: 'health', delta: 4 },
      { id: makeId('d'), stat: 'happiness', delta: practiceHapGain },
    ],
    message: msg,
    tone: promotedCaptain ? 'milestone' : 'positive',
    sound: 'positive',
    icon: sport.icon,
    title,
  };
}

export function createScoutOfferForSport(
  life: LifeState,
  sportId: ProSportId,
  source: ScoutOfferData['source'],
  rng = Math.random
): ScoutOfferData {
  const sport = PRO_SPORTS[sportId];
  const leagueTier = source === 'university_draft' ? 2 : 1;
  const leagueName = getLeagueForSportRank(sportId, life.countryCode, leagueTier - 1);
  const teams = sport.teamsByCountry[life.countryCode] ?? sport.teamsByCountry.US;
  const teamName = teams[Math.floor(rng() * teams.length)];
  const baseSalary = scaleUsdForCountry(
    sport.baseUsSalary * (source === 'university_draft' ? 1.35 : 1.05),
    life.countryCode
  );
  const signingBonusUsd = Math.round(baseSalary * (0.28 + rng() * 0.22));
  return {
    id: makeId('scout'),
    sportId,
    source,
    teamName,
    leagueName,
    leagueTier,
    annualSalaryUsd: baseSalary,
    signingBonusUsd,
    contractYears: 3,
  };
}

export function buildProAthleteFromOffer(
  life: LifeState,
  sportId: ProSportId,
  teamName: LocalizedText,
  leagueName: LocalizedText,
  salaryUsd: number,
  contractYears = 3,
  signingBonusUsd = 0,
  rng = Math.random,
  initialRankIndex = 0
): LifeState {
  const sport = PRO_SPORTS[sportId];
  const ath = getAthleticism(life);
  const clubPerf = life.schoolSportClub?.sportId === sportId ? life.schoolSportClub.performance : 55;
  const clampedRank = Math.max(0, Math.min(3, Math.floor(initialRankIndex)));
  const baseSkill = clampStat(Math.round(35 + ath * 0.35 + clubPerf * 0.15 + clampedRank * 6 + rng() * 8));
  const skills: Record<string, number> = {};
  for (const sk of sport.skills) {
    skills[sk.id] = clampStat(baseSkill + Math.round(rng() * 10 - 3));
  }

  const rankTitle: LocalizedText =
    life.schoolSportClub?.isCaptain || life.athleticScholarshipActive
      ? { en: `First-Round Rookie · ${sport.name.en}`, vi: `Tân binh Triển vọng · ${sport.name.vi}` }
      : { en: `Pro Rookie · ${sport.name.en}`, vi: `Tân binh Chuyên nghiệp · ${sport.name.vi}` };

  const athleteState: ProAthleteState = {
    disciplineId: sportId,
    sportId,
    leagueName,
    teamName,
    contractSalaryUsd: salaryUsd,
    contractYearsLeft: contractYears,
    fitness: clampStat(Math.max(76, Math.round((life.stats.health + ath) * 0.5))),
    greatness: 18 + clampedRank * 8,
    respect: 65,
    seasonPerformance: 68,
    skills,
    activeInjury: null,
    seasonsPlayed: 0,
    mvpsWon: 0,
    allStarSelections: 0,
    pedUsed: false,
    pedSuspendedYears: 0,
    pedBannedHallOfFame: false,
    careerEarningsUsd: signingBonusUsd + salaryUsd,
    rankIndex: clampedRank,
    championshipsWon: 0,
    injuriesSustained: 0,
    endorsementIncomeUsd: 0,
    retiredToCoach: false,
  };

  return {
    ...life,
    cash: life.cash + signingBonusUsd,
    popularity: Math.max(22, life.popularity ?? 0),
    popularityActedThisYear: true,
    storyFlags: { ...life.storyFlags, proQualified: true },
    proAthlete: athleteState,
    career: {
      trackId: 'pro_athlete',
      title: {
        en: `${rankTitle.en} (${teamName.en})`,
        vi: `Tuyển thủ ${sport.name.vi} (${teamName.vi})`,
      },
      levelIndex: clampedRank,
      salary: salaryUsd,
      performance: 72,
      supervisorApproval: 76,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
  };
}

export function acceptScoutOffer(
  life: LifeState,
  offer: ScoutOfferData,
  accept: boolean,
  rng = Math.random
): SportsInfluencerResult {
  const sport = PRO_SPORTS[offer.sportId];
  const title: LocalizedText = {
    en: 'Pro Scout Draft Offer',
    vi: 'Đề nghị Chiêu mộ Chuyên nghiệp',
  };
  if (!accept) {
    const msg: LocalizedText = {
      en: `You respectfully declined ${offer.teamName.en}'s ${sport.name.en} contract offer.`,
      vi: `Bạn đã từ chối lời đề nghị ký hợp đồng từ ${offer.teamName.vi} (${sport.name.vi}).`,
    };
    return {
      life: appendLog(life, msg, 'neutral', 'scoutDraft'),
      deltas: [],
      message: msg,
      tone: 'neutral',
      sound: 'click',
      outcomeFeedback: 'disappointed',
      missedGoodChance: true,
      disappointmentKind: 'missed_chance',
      icon: 'scoutDraft',
      title,
    };
  }

  const initialRank = offer.leagueTier ? Math.max(0, Math.min(3, offer.leagueTier - 1)) : 0;
  const next = buildProAthleteFromOffer(
    life,
    offer.sportId,
    offer.teamName,
    offer.leagueName,
    offer.annualSalaryUsd,
    offer.contractYears,
    offer.signingBonusUsd,
    rng,
    initialRank
  );

  const msg: LocalizedText = {
    en: `Drafted! Signed a ${offer.contractYears}-year ${sport.name.en} contract with ${offer.teamName.en} ({usd:${offer.annualSalaryUsd}}/yr + {usd:${offer.signingBonusUsd}} bonus).`,
    vi: `Chính thức bước vào giải chuyên nghiệp! Bạn ký hợp đồng ${offer.contractYears} năm với ${offer.teamName.vi} ở bộ môn ${sport.name.vi} (lương {usd:${offer.annualSalaryUsd}}/năm + thưởng lót tay {usd:${offer.signingBonusUsd}}).`,
  };

  return {
    life: appendLog(next, msg, 'milestone', sport.icon, offer.signingBonusUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: offer.signingBonusUsd },
      { id: makeId('d'), stat: 'happiness', delta: 14 },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: sport.icon,
    title,
  };
}

export function attemptOpenProTryout(
  life: LifeState,
  sportId: ProSportId,
  rng = Math.random
): SportsInfluencerResult {
  const sport = PRO_SPORTS[sportId];
  const title: LocalizedText = {
    en: `${sport.name.en} Open Pro Tryout`,
    vi: `Thử việc Tuyển chọn ${sport.name.vi} Chuyên nghiệp`,
  };
  if (life.proAthlete && !life.proAthlete.retiredToCoach) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You are already under an active professional athlete contract.',
        vi: 'Bạn hiện đã có hợp đồng vận động viên chuyên nghiệp.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: sport.icon,
      title,
    };
  }
  if (life.age < 18 || life.age > 26) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Open professional league tryouts accept candidates aged 18–26.',
        vi: 'Vòng thử việc giải chuyên nghiệp chỉ mở cho ứng viên từ 18 đến 26 tuổi.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: sport.icon,
      title,
    };
  }
  if (life.actedThisYear[`tryout_${sportId}`]) {
    return {
      life,
      deltas: [],
      message: {
        en: `You already attended a ${sport.name.en} open tryout this year.`,
        vi: `Bạn đã tham gia buổi thử việc ${sport.name.vi} trong năm nay rồi.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: sport.icon,
      title,
    };
  }

  const ath = getAthleticism(life);
  const clubBonus =
    life.schoolSportClub?.sportId === sportId
      ? (life.schoolSportClub.isCaptain ? 0.2 : 0.1)
      : 0;
  const passChance = Math.max(
    0.08,
    Math.min(0.68, (life.stats.health >= 70 && ath >= 60 ? 0.14 : 0.05) + Math.max(0, ath - 60) * 0.008 + Math.max(0, life.stats.health - 70) * 0.006 + clubBonus)
  );

  if (rng() > passChance) {
    const next = {
      ...bumpAthleticism(life, 2),
      actedThisYear: { ...life.actedThisYear, [`tryout_${sportId}`]: true },
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 3) },
    };
    const msg: LocalizedText = {
      en: `The ${sport.name.en} club scouts felt your conditioning fell slightly short of pro standards (${Math.round(passChance * 100)}% odds). Keep training Athleticism and Health.`,
      vi: `Các tuyển trạch viên ${sport.name.vi} đánh giá thể lực hiện tại chưa đạt chuẩn chuyên nghiệp (tỉ lệ đỗ ${Math.round(passChance * 100)}%). Hãy rèn thêm Thể chất và Sức khỏe.`,
    };
    return {
      life: appendLog(next, msg, 'negative', 'scoutDraft'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: -3 }],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'scoutDraft',
      title,
    };
  }

  const offer = createScoutOfferForSport(life, sportId, 'club_scout', rng);
  const signed = buildProAthleteFromOffer(
    {
      ...life,
      actedThisYear: { ...life.actedThisYear, [`tryout_${sportId}`]: true },
    },
    sportId,
    offer.teamName,
    offer.leagueName,
    offer.annualSalaryUsd,
    offer.contractYears,
    Math.round(offer.signingBonusUsd * 0.5),
    rng
  );
  const bonus = Math.round(offer.signingBonusUsd * 0.5);
  const msg: LocalizedText = {
    en: `Breakthrough! You outshined hundreds at ${sport.name.en} Open Tryouts and signed with ${offer.teamName.en} ({usd:${offer.annualSalaryUsd}}/yr)!`,
    vi: `Đột phá xuất sắc! Bạn vượt qua hàng trăm ứng viên tại vòng thử việc ${sport.name.vi} và ký hợp đồng với ${offer.teamName.vi} ({usd:${offer.annualSalaryUsd}}/năm)!`,
  };
  return {
    life: appendLog(signed, msg, 'milestone', sport.icon, bonus),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: bonus },
      { id: makeId('d'), stat: 'happiness', delta: 15 },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: sport.icon,
    title,
  };
}

// ===================== 2. PRO ATHLETE TRAINING, REHAB, TRADE, PED & HALL OF FAME =====================

export function trainProSkill(
  life: LifeState,
  skillId: string,
  intensity: 'normal' | 'intense',
  rng = Math.random
): SportsInfluencerResult {
  const ath = life.proAthlete;
  const title: LocalizedText = { en: 'Pro Training Session', vi: 'Tập luyện Chuyên môn' };
  if (!ath || ath.retiredToCoach) {
    return {
      life,
      deltas: [],
      message: { en: 'You are not currently an active Pro Athlete.', vi: 'Bạn hiện không thi đấu chuyên nghiệp.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proAthlete',
      title,
    };
  }
  const sportId = resolveProSportId(ath.sportId ?? ath.disciplineId);
  const sport = PRO_SPORTS[sportId];
  const skillSpec = sport.skills.find((s) => s.id === skillId) ?? sport.skills[0];

  const actKey = `pro_train_${skillSpec.id}`;
  if (life.actedThisYear[actKey]) {
    return {
      life,
      deltas: [],
      message: {
        en: `Already trained ${skillSpec.name.en} this season.`,
        vi: `Bạn đã tập kỹ năng ${skillSpec.name.vi} trong mùa giải này.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: sport.icon,
      title,
    };
  }

  const currSkills = { ...(ath.skills ?? {}) };
  const currVal = currSkills[skillSpec.id] ?? 50;
  const currFitness = ath.fitness ?? life.stats.health;
  const penaltyInjury = ath.activeInjury ? 0.5 : 1;
  const rawGain =
    intensity === 'intense'
      ? Math.round((5 + rng() * 5) * penaltyInjury)
      : Math.round((3 + rng() * 3) * penaltyInjury);
  const nextVal = clampStat(currVal + Math.max(1, rawGain));
  currSkills[skillSpec.id] = nextVal;

  // Overtraining injury risk on intense training or training while injured / tired
  const injuryRisk =
    (intensity === 'intense' ? 0.14 : 0.03) +
    (currFitness < 55 ? 0.14 : 0) +
    (life.age >= 31 ? 0.08 : 0) +
    (ath.activeInjury ? 0.18 : 0);

  let nextInjury = ath.activeInjury ?? null;
  let injuryLog: LocalizedText | null = null;
  let fitnessDelta = intensity === 'intense' ? 4 : 2;
  let injuriesCount = ath.injuriesSustained;

  if (!nextInjury && rng() < injuryRisk) {
    const catalog = PRO_INJURIES[Math.floor(rng() * PRO_INJURIES.length)];
    nextInjury = {
      id: makeId('inj'),
      type: catalog.type,
      name: catalog.name,
      severity: catalog.severity,
      acquiredAge: life.age,
      treated: false,
    };
    injuriesCount += 1;
    fitnessDelta = -catalog.fitnessDrop;
    injuryLog = {
      en: `Overtraining setback! Sustained a ${catalog.name.en} during intense drills—seek treatment in Rehab.`,
      vi: `Tập quá tải dẫn đến chấn thương ${catalog.name.vi}! Hãy vào mục Phục hồi chức năng để điều trị ngay.`,
    };
  }

  const nextPerf = clampStat((ath.seasonPerformance ?? 65) + (nextInjury ? -2 : intensity === 'intense' ? 6 : 4));
  const nextFitness = clampStat(currFitness + fitnessDelta);
  const nextAth: ProAthleteState = {
    ...ath,
    skills: currSkills,
    fitness: nextFitness,
    seasonPerformance: nextPerf,
    activeInjury: nextInjury,
    injuriesSustained: injuriesCount,
  };

  let nextLife: LifeState = {
    ...bumpAthleticism(life, intensity === 'intense' ? 3 : 1),
    actedThisYear: { ...life.actedThisYear, [actKey]: true },
    proAthlete: nextAth,
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + (nextInjury ? -5 : 2)),
    },
  };

  const msg: LocalizedText =
    injuryLog ?? {
      en: `Sharpened ${skillSpec.name.en} to ${nextVal}% (${sport.name.en} Season Performance ${nextPerf}%).`,
      vi: `Rèn luyện ${skillSpec.name.vi} đạt ${nextVal}% (Phong độ mùa giải ${sport.name.vi}: ${nextPerf}%).`,
    };
  nextLife = appendLog(nextLife, msg, injuryLog ? 'negative' : 'positive', injuryLog ? 'proRehab' : sport.icon);

  return {
    life: nextLife,
    deltas: [{ id: makeId('d'), stat: 'health', delta: nextInjury ? -5 : 2 }],
    message: msg,
    tone: injuryLog ? 'negative' : 'positive',
    sound: injuryLog ? 'negative' : 'positive',
    icon: injuryLog ? 'proRehab' : sport.icon,
    title,
  };
}

export function treatProInjury(
  life: LifeState,
  mode: 'physical_therapy' | 'surgery' | 'rest' | 'play_through',
  rng = Math.random
): SportsInfluencerResult {
  const ath = life.proAthlete;
  const title: LocalizedText = { en: 'Sports Rehab & Medical Care', vi: 'Điều trị Chấn thương Thể thao' };
  if (!ath || !ath.activeInjury) {
    return {
      life,
      deltas: [],
      message: { en: 'You have no active sports injury.', vi: 'Bạn hiện không gặp chấn thương nào.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proRehab',
      title,
    };
  }

  const injury = ath.activeInjury;
  const cat = PRO_INJURIES.find((p) => p.type === injury.type) ?? PRO_INJURIES[0];

  if (mode === 'play_through') {
    const worsened = rng() < 0.45;
    const fitnessDrop = worsened ? 14 : 6;
    const respectGain = worsened ? 4 : 6;
    const nextAth: ProAthleteState = {
      ...ath,
      fitness: clampStat((ath.fitness ?? life.stats.health) - fitnessDrop),
      respect: clampStat((ath.respect ?? 65) + respectGain),
      seasonPerformance: clampStat((ath.seasonPerformance ?? 65) + (worsened ? -10 : 4)),
      activeInjury: worsened ? { ...injury, severity: 'severe' } : injury,
    };
    const next: LifeState = {
      ...life,
      popularity: clampStat((life.popularity ?? 20) + 4),
      popularityActedThisYear: true,
      proAthlete: nextAth,
      stats: { ...life.stats, health: clampStat(life.stats.health - fitnessDrop) },
    };
    const msg: LocalizedText = worsened
      ? {
          en: `Playing through your ${injury.name.en} worsened the tear! Fitness fell by ${fitnessDrop}%.`,
          vi: `Nén đau thi đấu khiến chấn thương ${injury.name.vi} trở nặng! Thể lực giảm ${fitnessDrop}%.`,
        }
      : {
          en: `Fought bravely through pain for the squad (+${respectGain}% Team Respect, +4% Popularity).`,
          vi: `Nén đau thi đấu cống hiến cho đội bóng (+${respectGain}% Uy tín đồng đội, +4% Độ nổi tiếng).`,
        };
    return {
      life: appendLog(next, msg, worsened ? 'negative' : 'positive', 'proRehab'),
      deltas: [{ id: makeId('d'), stat: 'health', delta: -fitnessDrop }],
      message: msg,
      tone: worsened ? 'negative' : 'positive',
      sound: worsened ? 'negative' : 'positive',
      icon: 'proRehab',
      title,
    };
  }

  const fee =
    mode === 'surgery'
      ? scaleUsdForCountry(cat.surgeryCostUsd, life.countryCode)
      : mode === 'physical_therapy'
      ? scaleUsdForCountry(cat.ptCostUsd, life.countryCode)
      : 0;

  if (life.cash < fee) {
    return {
      life,
      deltas: [],
      message: {
        en: `Specialist care costs {usd:${fee}}. Insufficient cash.`,
        vi: `Chi phí điều trị chuyên khoa là {usd:${fee}}. Bạn chưa đủ tiền mặt.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'proRehab',
      title,
    };
  }

  const healChance = mode === 'surgery' ? 0.95 : mode === 'physical_therapy' ? 0.72 : 0.48;
  const healed = rng() < healChance;
  const fitRestore = healed ? (mode === 'surgery' ? 12 : 9) : 3;

  const next: LifeState = {
    ...life,
    cash: life.cash - fee,
    proAthlete: {
      ...ath,
      activeInjury: healed ? null : { ...injury, treated: true },
      fitness: clampStat((ath.fitness ?? life.stats.health) + fitRestore),
      seasonPerformance: clampStat((ath.seasonPerformance ?? 65) + (mode === 'rest' ? -4 : 0)),
    },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + (healed ? 8 : 3)),
    },
  };

  const msg: LocalizedText = healed
    ? {
        en: `Treatment succeeded! Your ${injury.name.en} is completely healed (+${fitRestore}% Fitness).`,
        vi: `Điều trị thành công! Chấn thương ${injury.name.vi} đã bình phục hoàn toàn (+${fitRestore}% Thể lực).`,
      }
    : {
        en: `Rehab stabilized your ${injury.name.en}, though residual soreness requires continued care.`,
        vi: `Phác đồ phục hồi giúp ${injury.name.vi} ổn định hơn nhưng cần tiếp tục theo dõi.`,
      };

  return {
    life: appendLog(next, msg, healed ? 'positive' : 'neutral', 'proRehab', fee > 0 ? -fee : undefined),
    deltas: [
      ...(fee > 0 ? [{ id: makeId('d'), stat: 'cash' as const, delta: -fee }] : []),
      { id: makeId('d'), stat: 'health', delta: healed ? 8 : 3 },
    ],
    message: msg,
    tone: healed ? 'positive' : 'neutral',
    sound: healed ? 'positive' : 'click',
    icon: 'proRehab',
    title,
  };
}

export function requestProTrade(
  life: LifeState,
  rng = Math.random
): SportsInfluencerResult {
  const ath = life.proAthlete;
  const title: LocalizedText = { en: 'Transfer / Trade Request', vi: 'Đề nghị Chuyển nhượng CLB' };
  if (!ath || ath.retiredToCoach) {
    return {
      life,
      deltas: [],
      message: { en: 'Only active pros can request a trade.', vi: 'Chỉ VĐV đang thi đấu mới có thể xin chuyển nhượng.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proAthlete',
      title,
    };
  }
  if (life.actedThisYear.pro_trade) {
    return {
      life,
      deltas: [],
      message: { en: 'Transfer window closes until next season.', vi: 'Thị trường chuyển nhượng chỉ thực hiện 1 lần mỗi mùa giải.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proAthlete',
      title,
    };
  }

  const sportId = resolveProSportId(ath.sportId ?? ath.disciplineId);
  const sport = PRO_SPORTS[sportId];
  const teams = (sport.teamsByCountry[life.countryCode] ?? sport.teamsByCountry.US).filter(
    (t) => t.en !== ath.teamName?.en
  );
  const newTeam = teams[Math.floor(rng() * Math.max(1, teams.length))] ?? sport.teamsByCountry.US[0];
  const perfFactor = ((ath.seasonPerformance ?? 65) + (ath.greatness ?? 20)) / 200;
  const currentSal = ath.contractSalaryUsd ?? life.career?.salary ?? scaleUsdForCountry(sport.baseUsSalary, life.countryCode);
  const newSal = Math.round(currentSal * (1.08 + perfFactor * 0.35));

  const next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, pro_trade: true },
    proAthlete: {
      ...ath,
      teamName: newTeam,
      contractSalaryUsd: newSal,
      contractYearsLeft: 3,
      respect: clampStat((ath.respect ?? 65) - 6),
    },
    career: life.career
      ? {
          ...life.career,
          salary: newSal,
          title: {
            en: `${sport.name.en} Pro (${newTeam.en})`,
            vi: `Tuyển thủ ${sport.name.vi} (${newTeam.vi})`,
          },
        }
      : life.career,
  };

  const msg: LocalizedText = {
    en: `Traded to ${newTeam.en}! Signed an upgraded 3-year deal worth {usd:${newSal}}/yr.`,
    vi: `Chuyển nhượng thành công sang ${newTeam.vi}! Ký hợp đồng mới 3 năm trị giá {usd:${newSal}}/năm.`,
  };

  return {
    life: appendLog(next, msg, 'milestone', sport.icon),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: 6 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: sport.icon,
    title,
  };
}

export function renewOrNegotiateContract(
  life: LifeState,
  mode: 're_sign' | 'free_agency',
  rng = Math.random
): SportsInfluencerResult {
  const ath = life.proAthlete;
  const title: LocalizedText = { en: 'Contract Negotiation', vi: 'Đàm phán Hợp đồng Mới' };
  if (!ath || ath.retiredToCoach) {
    return {
      life,
      deltas: [],
      message: { en: 'No active pro athlete career.', vi: 'Bạn hiện không có hợp đồng thi đấu.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proAthlete',
      title,
    };
  }
  if (life.actedThisYear.pro_contract) {
    return {
      life,
      deltas: [],
      message: { en: 'Already negotiated your contract this year.', vi: 'Bạn đã đàm phán hợp đồng trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proAthlete',
      title,
    };
  }
  const sportId = resolveProSportId(ath.sportId ?? ath.disciplineId);
  const sport = PRO_SPORTS[sportId];
  const greatness = ath.greatness ?? 20;
  const perf = ath.seasonPerformance ?? 65;
  const pop = life.popularity ?? 20;
  const superstarRatio = Math.min(1, (greatness * 0.5 + perf * 0.3 + pop * 0.2) / 92);
  const maxCountrySal = scaleUsdForCountry(sport.maxUsSuperstarSalary, life.countryCode);
  const minCountrySal = scaleUsdForCountry(sport.baseUsSalary, life.countryCode);
  const targetSal = Math.round(
    minCountrySal + (maxCountrySal - minCountrySal) * Math.pow(superstarRatio, 1.55) * (mode === 'free_agency' ? 1.16 : 1.0)
  );
  const teams = sport.teamsByCountry[life.countryCode] ?? sport.teamsByCountry.US;
  const team =
    mode === 'free_agency'
      ? teams[Math.floor(rng() * teams.length)]
      : ath.teamName ?? teams[0];

  const next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, pro_contract: true },
    proAthlete: {
      ...ath,
      teamName: team,
      contractSalaryUsd: targetSal,
      contractYearsLeft: 3,
      respect: clampStat((ath.respect ?? 65) + (mode === 're_sign' ? 8 : 2)),
    },
    career: life.career
      ? {
          ...life.career,
          salary: targetSal,
          title: {
            en: `${sport.name.en} Pro (${team.en})`,
            vi: `Tuyển thủ ${sport.name.vi} (${team.vi})`,
          },
        }
      : life.career,
  };

  const msg: LocalizedText = {
    en: `Agreed to a 3-year contract with ${team.en} for {usd:${targetSal}}/yr!`,
    vi: `Đạt thỏa thuận hợp đồng 3 năm cùng ${team.vi} với mức lương {usd:${targetSal}}/năm!`,
  };
  return {
    life: appendLog(next, msg, 'milestone', sport.icon),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: 8 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: sport.icon,
    title,
  };
}

export function takeProPed(
  life: LifeState,
  pedType: 'stamina_booster' | 'anabolic_cycle',
  rng = Math.random
): SportsInfluencerResult {
  const ath = life.proAthlete;
  const title: LocalizedText = { en: 'Banned Substance Temptation (PED)', vi: 'Sử dụng Chất Cấm (Doping)' };
  if (!ath || ath.retiredToCoach) {
    return {
      life,
      deltas: [],
      message: { en: 'Only active pro athletes face league anti-doping rules.', vi: 'Chỉ VĐV đang thi đấu mới chịu quy định kiểm tra doping.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'crime',
      title,
    };
  }
  const caughtChance = pedType === 'anabolic_cycle' ? 0.42 : 0.25;
  const caughtNow = rng() < caughtChance;

  if (caughtNow) {
    const next: LifeState = {
      ...life,
      karma: clampStat(life.karma - 16),
      popularity: clampStat((life.popularity ?? 20) - 25),
      popularityActedThisYear: true,
      proAthlete: {
        ...ath,
        pedUsed: true,
        pedSuspendedYears: 2,
        pedBannedHallOfFame: true,
        respect: clampStat((ath.respect ?? 60) - 35),
        contractSalaryUsd: Math.round((ath.contractSalaryUsd ?? 50_000) * 0.25),
      },
      career: life.career
        ? { ...life.career, salary: Math.round(life.career.salary * 0.25) }
        : life.career,
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 18) },
    };
    const msg: LocalizedText = {
      en: 'Failed random anti-doping test! Suspended for 2 seasons and permanently disqualified from the Hall of Fame.',
      vi: 'Mẫu thử dương tính với chất cấm! Bạn bị đình chỉ thi đấu 2 mùa và vĩnh viễn mất quyền vào Đại sảnh Danh vọng.',
    };
    return {
      life: appendLog(next, msg, 'crime', 'crime'),
      deltas: [
        { id: makeId('d'), stat: 'karma', delta: -16 },
        { id: makeId('d'), stat: 'happiness', delta: -18 },
      ],
      message: msg,
      tone: 'crime',
      sound: 'negative',
      icon: 'crime',
      title,
    };
  }

  const boost = pedType === 'anabolic_cycle' ? 20 : 14;
  const next: LifeState = {
    ...life,
    karma: clampStat(life.karma - 10),
    proAthlete: {
      ...ath,
      pedUsed: true,
      pedBannedHallOfFame: true,
      fitness: clampStat((ath.fitness ?? 70) + boost),
      seasonPerformance: clampStat((ath.seasonPerformance ?? 65) + boost),
    },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health - 4),
    },
  };
  const msg: LocalizedText = {
    en: `Secretly took prohibited performance enhancers (+${boost}% Fitness & Performance). Warning: Permanent Hall of Fame disqualification and future random test risk.`,
    vi: `Bạn đã lén sử dụng chất kích thích (+${boost}% Thể lực & Phong độ). Lưu ý: Hồ sơ bị loại vĩnh viễn khỏi Đại sảnh Danh vọng và có nguy cơ bị phát hiện ở các đợt kiểm tra sau.`,
  };
  return {
    life: appendLog(next, msg, 'crime', 'crime'),
    deltas: [
      { id: makeId('d'), stat: 'karma', delta: -10 },
      { id: makeId('d'), stat: 'health', delta: -4 },
    ],
    message: msg,
    tone: 'crime',
    sound: 'click',
    icon: 'crime',
    title,
  };
}

export function resolveSportMinigameResult(
  life: LifeState,
  payload: {
    sportId: ProSportId;
    won: boolean;
    playerScore: number;
    opponentScore: number;
    isChampionship?: boolean;
  },
  rng = Math.random
): SportsInfluencerResult {
  const sport = PRO_SPORTS[payload.sportId];
  const ath = life.proAthlete;
  const isChampionship = payload.isChampionship !== false;
  const title: LocalizedText = isChampionship
    ? {
        en: `${sport.name.en} Championship Match`,
        vi: `Trận Đấu ${sport.name.vi} Đỉnh Cao`,
      }
    : {
        en: `${sport.name.en} League Match`,
        vi: `Trận Đấu Giải ${sport.name.vi}`,
      };
  if (!ath) {
    return {
      life,
      deltas: [],
      message: { en: 'Match concluded.', vi: 'Trận đấu đã kết thúc.' },
      tone: 'neutral',
      sound: 'click',
      icon: sport.icon,
      title,
    };
  }

  const currentRank = Math.max(0, Math.min(3, ath.rankIndex ?? 0));
  const tierScale = 1 + currentRank * 0.4;

  if (payload.won) {
    const perfGain = isChampionship ? 15 + Math.floor(rng() * 11) : 10 + Math.floor(rng() * 7);
    const greatGain = isChampionship ? 6 + Math.floor(rng() * 7) : 4 + Math.floor(rng() * 4);
    const popGain = isChampionship ? 8 + Math.floor(rng() * 8) : 4 + Math.floor(rng() * 5);
    const basePrize = isChampionship
      ? 85_000 + Math.round((ath.greatness ?? 20) * 1_500)
      : Math.round((28_000 + (ath.greatness ?? 20) * 450) * tierScale);
    const prizeUsd = scaleUsdForCountry(basePrize, life.countryCode);

    const promotedToNextLeague =
      currentRank < 3 &&
      (isChampionship || (ath.seasonPerformance ?? 65) + perfGain >= 84);
    const nextRank = Math.min(
      3,
      Math.max(
        promotedToNextLeague ? currentRank + 1 : currentRank,
        Math.floor(((ath.greatness ?? 20) + greatGain) / 28)
      )
    );
    const nextLeague = getLeagueForSportRank(payload.sportId, life.countryCode, nextRank);
    const rankChanged = nextRank > currentRank;
    const upgradedSal = rankChanged
      ? Math.round((ath.contractSalaryUsd ?? life.career?.salary ?? 60_000) * 1.32)
      : ath.contractSalaryUsd;

    const nextChamp = ath.championshipsWon + (isChampionship ? 1 : 0);
    const nextMvp = (ath.mvpsWon ?? 0) + (isChampionship && rng() < 0.6 ? 1 : 0);

    const next: LifeState = {
      ...life,
      cash: life.cash + prizeUsd,
      lastSportMinigameAge: isChampionship ? life.age : life.lastSportMinigameAge,
      actedThisYear: { ...life.actedThisYear, pro_play_match: true },
      popularity: clampStat((life.popularity ?? 20) + popGain),
      popularityActedThisYear: true,
      proAthlete: {
        ...ath,
        rankIndex: nextRank,
        leagueName: nextLeague,
        contractSalaryUsd: upgradedSal,
        championshipsWon: nextChamp,
        mvpsWon: nextMvp,
        allStarSelections: (ath.allStarSelections ?? 0) + (isChampionship ? 1 : 0),
        seasonPerformance: clampStat((ath.seasonPerformance ?? 65) + perfGain),
        greatness: clampStat((ath.greatness ?? 20) + greatGain),
        respect: clampStat((ath.respect ?? 65) + 6),
        careerEarningsUsd: (ath.careerEarningsUsd ?? 0) + prizeUsd,
      },
      career:
        life.career && upgradedSal
          ? {
              ...life.career,
              levelIndex: nextRank,
              salary: upgradedSal,
            }
          : life.career,
      stats: {
        ...life.stats,
        happiness: clampStat(
          life.stats.happiness +
            applyLooksScaledHappinessDelta(life.stats.looks, isChampionship ? 12 : 8)
        ),
      },
    };

    const promotionNoteEn = rankChanged ? ` Promoted to ${nextLeague.en}!` : '';
    const promotionNoteVi = rankChanged ? ` Thăng hạng lên ${nextLeague.vi}!` : '';

    const msg: LocalizedText = isChampionship
      ? {
          en: `Victory (${payload.playerScore}–${payload.opponentScore})! Captured the ${sport.name.en} Championship (+${perfGain}% Performance, +${greatGain}% Greatness, +${popGain}% Popularity, +{usd:${prizeUsd}}).${promotionNoteEn}`,
          vi: `Chiến thắng (${payload.playerScore}–${payload.opponentScore})! Giành chức Vô địch ${sport.name.vi} (+${perfGain}% Phong độ, +${greatGain}% Vĩ đại, +${popGain}% Độ nổi tiếng, +{usd:${prizeUsd}}).${promotionNoteVi}`,
        }
      : {
          en: `League Win (${payload.playerScore}–${payload.opponentScore})! Strong display in ${nextLeague.en} (+${perfGain}% Performance, +${greatGain}% Greatness, +{usd:${prizeUsd}}).${promotionNoteEn}`,
          vi: `Thắng trận (${payload.playerScore}–${payload.opponentScore}) tại ${nextLeague.vi} (+${perfGain}% Phong độ, +${greatGain}% Vĩ đại, +{usd:${prizeUsd}}).${promotionNoteVi}`,
        };
    return {
      life: appendLog(next, msg, 'milestone', sport.icon, prizeUsd),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: prizeUsd },
        {
          id: makeId('d'),
          stat: 'happiness',
          delta: applyLooksScaledHappinessDelta(life.stats.looks, isChampionship ? 12 : 8),
        },
      ],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: sport.icon,
      title,
    };
  }

  const perfDrop = isChampionship ? 12 + Math.floor(rng() * 9) : 8 + Math.floor(rng() * 6);
  const popDrop = isChampionship ? 5 + Math.floor(rng() * 6) : 3 + Math.floor(rng() * 4);
  const next: LifeState = {
    ...life,
    lastSportMinigameAge: isChampionship ? life.age : life.lastSportMinigameAge,
    actedThisYear: { ...life.actedThisYear, pro_play_match: true },
    popularity: clampStat((life.popularity ?? 20) - popDrop),
    popularityActedThisYear: true,
    proAthlete: {
      ...ath,
      seasonPerformance: clampStat((ath.seasonPerformance ?? 65) - perfDrop),
      respect: clampStat((ath.respect ?? 65) - 5),
    },
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 7) },
  };
  const msg: LocalizedText = {
    en: `Tough defeat (${payload.playerScore}–${payload.opponentScore}) in the ${sport.name.en} showdown (-${perfDrop}% Performance, -${popDrop}% Popularity).`,
    vi: `Thất bại đáng tiếc (${payload.playerScore}–${payload.opponentScore}) trong trận cầu ${sport.name.vi} (-${perfDrop}% Phong độ, -${popDrop}% Độ nổi tiếng).`,
  };
  return {
    life: appendLog(next, msg, 'negative', sport.icon),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: -7 }],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: sport.icon,
    title,
  };
}

export function evaluateHallOfFameInduction(life: LifeState): HallOfFameInduction | null {
  const ath = life.proAthlete;
  if (!ath || life.hallOfFame) return null;
  if (ath.pedBannedHallOfFame) return null;
  const greatness = ath.greatness ?? 0;
  const titles = ath.championshipsWon;
  const mvps = ath.mvpsWon ?? 0;
  const allStars = ath.allStarSelections ?? 0;
  if (greatness >= 80 && (titles >= 1 || mvps >= 1) && allStars >= 1) {
    const sportId = resolveProSportId(ath.sportId ?? ath.disciplineId);
    const sport = PRO_SPORTS[sportId];
    return {
      sportId,
      sportName: sport.name,
      inductedAtAge: life.age,
      greatness,
      championshipsWon: titles,
      mvpsWon: mvps,
      allStarSelections: allStars,
      seasonsPlayed: ath.seasonsPlayed ?? 1,
      careerEarningsUsd: ath.careerEarningsUsd ?? 0,
    };
  }
  return null;
}

export function retireProAthlete(
  life: LifeState,
  transition: 'retire' | 'coach' | 'analyst' | 'buy_franchise',
  rng = Math.random
): SportsInfluencerResult {
  const ath = life.proAthlete;
  const title: LocalizedText = { en: 'Pro Athletic Retirement', vi: 'Giải nghệ Sự nghiệp Đỉnh cao' };
  if (!ath) {
    return {
      life,
      deltas: [],
      message: { en: 'No active athletic career to retire from.', vi: 'Bạn chưa có sự nghiệp VĐV để giải nghệ.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proAthlete',
      title,
    };
  }

  const sportId = resolveProSportId(ath.sportId ?? ath.disciplineId);
  const sport = PRO_SPORTS[sportId];
  const hof = evaluateHallOfFameInduction(life);

  if (transition === 'buy_franchise') {
    const franchiseCostUsd = scaleUsdForCountry(18_000_000, life.countryCode);
    if (life.cash < franchiseCostUsd) {
      return {
        life,
        deltas: [],
        message: {
          en: `Purchasing a controlling stake in a pro ${sport.name.en} franchise requires {usd:${franchiseCostUsd}}.`,
          vi: `Mua lại cổ phần kiểm soát một CLB ${sport.name.vi} chuyên nghiệp cần {usd:${franchiseCostUsd}}.`,
        },
        tone: 'negative',
        sound: 'negative',
        icon: 'sportsTeam',
        title,
      };
    }
    const postSal = scaleUsdForCountry(2_200_000, life.countryCode);
    const next: LifeState = {
      ...life,
      cash: life.cash - franchiseCostUsd,
      hallOfFame: life.hallOfFame ?? hof,
      proAthlete: { ...ath, retiredToCoach: true, rankIndex: 4 },
      career: {
        trackId: 'pro_athlete',
        title: {
          en: `${sport.name.en} Franchise Owner`,
          vi: `Chủ sở hữu CLB ${sport.name.vi}`,
        },
        levelIndex: 4,
        salary: postSal,
        performance: 86,
        supervisorApproval: 90,
        yearsInJob: 0,
        isPartTime: false,
        retired: false,
        pension: 0,
      },
    };
    const msg: LocalizedText = {
      en: `Retired from playing and acquired a majority stake in a pro ${sport.name.en} franchise!`,
      vi: `Giải nghệ thi đấu và chính thức trở thành Chủ sở hữu CLB ${sport.name.vi} chuyên nghiệp!`,
    };
    return {
      life: appendLog(next, msg, 'milestone', hof ? 'hallOfFame' : 'sportsTeam', -franchiseCostUsd),
      deltas: [{ id: makeId('d'), stat: 'cash', delta: -franchiseCostUsd }],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: hof ? 'hallOfFame' : 'sportsTeam',
      title,
      hallOfFame: hof,
    };
  }

  if (transition === 'coach' || transition === 'analyst') {
    const baseRoleSalary = scaleUsdForCountry(
      transition === 'coach' ? 460_000 : 340_000,
      life.countryCode
    );
    const bonusMult = 0.75 + (ath.greatness ?? 30) / 140;
    const salary = Math.round(baseRoleSalary * bonusMult);
    const roleTitle: LocalizedText =
      transition === 'coach'
        ? { en: `Head Coach · ${sport.name.en}`, vi: `Huấn luyện viên Trưởng · ${sport.name.vi}` }
        : { en: `TV Sports Analyst · ${sport.name.en}`, vi: `Bình luận viên Thể thao · ${sport.name.vi}` };

    const next: LifeState = {
      ...life,
      hallOfFame: life.hallOfFame ?? hof,
      proAthlete: { ...ath, retiredToCoach: true, rankIndex: 4 },
      career: {
        trackId: 'pro_athlete',
        title: roleTitle,
        levelIndex: 4,
        salary,
        performance: 84,
        supervisorApproval: 86,
        yearsInJob: 0,
        isPartTime: false,
        retired: false,
        pension: 0,
      },
    };
    const msg: LocalizedText = {
      en: `Hung up the jersey and stepped into a lucrative post-playing role as ${roleTitle.en}!`,
      vi: `Giã từ sự nghiệp thi đấu và chuyển sang vai trò mới: ${roleTitle.vi}!`,
    };
    return {
      life: appendLog(next, msg, 'milestone', hof ? 'hallOfFame' : 'proAthlete'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: 8 }],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: hof ? 'hallOfFame' : 'proAthlete',
      title,
      hallOfFame: hof,
    };
  }

  // Standard retirement with athletic pension
  const pensionUsd = Math.round(
    (ath.contractSalaryUsd ?? 60_000) * Math.min(0.45, 0.1 + (ath.seasonsPlayed ?? 1) * 0.025)
  );
  const next: LifeState = {
    ...life,
    hallOfFame: life.hallOfFame ?? hof,
    proAthlete: { ...ath, retiredToCoach: true },
    formerCareers: life.career ? [...life.formerCareers, life.career.title] : life.formerCareers,
    career: life.career
      ? { ...life.career, retired: true, pension: pensionUsd }
      : null,
    seniorLife: {
      ...(life.seniorLife ?? {
        retiredAge: life.age,
        annualPensionUsd: pensionUsd,
        isMilitaryOfficerPension: false,
        freeStateMedical: false,
        nationalHonor: Boolean(hof),
        memoirProgress: 0,
        memoirPublished: false,
        annualBookRoyaltyUsd: 0,
        alimonyAnnualUsd: 0,
        alimonyYearsLeft: 0,
      }),
      retiredAge: life.age,
      annualPensionUsd: Math.max(life.seniorLife?.annualPensionUsd ?? 0, pensionUsd),
    },
  };
  const msg: LocalizedText = hof
    ? {
        en: `Retired from ${sport.name.en} as an immortalized Hall of Fame Legend!`,
        vi: `Chính thức giải nghệ môn ${sport.name.vi} với danh vị Huyền thoại Đại sảnh Danh vọng!`,
      }
    : {
        en: `Retired gracefully from professional ${sport.name.en} after ${ath.seasonsPlayed ?? 1} seasons.`,
        vi: `Khép lại sự nghiệp ${sport.name.vi} chuyên nghiệp sau ${ath.seasonsPlayed ?? 1} mùa giải.`,
      };
  void rng;
  return {
    life: appendLog(next, msg, 'milestone', hof ? 'hallOfFame' : 'retire'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: hof ? 16 : 6 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: hof ? 'hallOfFame' : 'retire',
    title,
    hallOfFame: hof,
  };
}

// ===================== 3. BITLIFE SOCIAL MEDIA & INFLUENCER SYSTEM =====================

export function createSocialAccount(
  life: LifeState,
  platformId: SocialPlatformId
): SportsInfluencerResult {
  const plat = SOCIAL_PLATFORMS[platformId];
  const title: LocalizedText = { en: 'Social Media Account', vi: 'Tài khoản Mạng xã hội' };
  if (life.age < 13) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Social media platforms require age 13+ to create an account.',
        vi: 'Các nền tảng mạng xã hội yêu cầu từ 13 tuổi để tạo tài khoản.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'socialMediaHub',
      title,
    };
  }
  const sm = getSocialMediaState(life);
  if (sm.accounts[platformId]) {
    return {
      life,
      deltas: [],
      message: {
        en: `You already run an active ${plat.name.en} channel.`,
        vi: `Bạn đã sở hữu kênh ${plat.name.vi} rồi.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'socialMediaHub',
      title,
    };
  }

  const slug = life.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 12) || 'creator';
  const account: SocialPlatformAccount = {
    platformId,
    handle: `@${slug}_${platformId.slice(0, 2)}`,
    followers: 0,
    verified: false,
    suspended: false,
    shadowbanYears: 0,
    postsThisYear: 0,
    totalPosts: 0,
  };

  const nextSm = recomputeSocialTotals({
    ...sm,
    accounts: { ...sm.accounts, [platformId]: account },
  });
  const next: LifeState = {
    ...life,
    socialMedia: nextSm,
  };
  const msg: LocalizedText = {
    en: `Created your ${plat.name.en} account (${account.handle}) with 0 followers. Post content consistently to build toward 100K Verification!`,
    vi: `Đã tạo tài khoản ${plat.name.vi} (${account.handle}) từ con số 0 người theo dõi. Hãy đăng nội dung đều đặn để chạm mốc 100.000 người theo dõi và nhận Tích xanh!`,
  };
  return {
    life: appendLog(next, msg, 'positive', 'socialMediaHub'),
    deltas: [],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'socialMediaHub',
    title,
  };
}

export function postSocialContent(
  life: LifeState,
  platformId: SocialPlatformId,
  category: SocialContentCategory,
  options: { viralTrend?: boolean; collab?: boolean },
  rng = Math.random
): SportsInfluencerResult {
  const sm = getSocialMediaState(life);
  const acc = sm.accounts[platformId];
  const plat = SOCIAL_PLATFORMS[platformId];
  const cat = SOCIAL_CATEGORIES.find((c) => c.id === category) ?? SOCIAL_CATEGORIES[0];
  const title: LocalizedText = {
    en: `Post on ${plat.name.en}`,
    vi: `Đăng nội dung lên ${plat.name.vi}`,
  };

  if (!acc) {
    return {
      life,
      deltas: [],
      message: { en: `Create a ${plat.name.en} account first.`, vi: `Hãy tạo tài khoản ${plat.name.vi} trước.` },
      tone: 'neutral',
      sound: 'click',
      icon: 'socialMediaHub',
      title,
    };
  }
  if (acc.suspended) {
    return {
      life,
      deltas: [],
      message: {
        en: `Your ${plat.name.en} account is currently suspended. Submit an appeal first.`,
        vi: `Tài khoản ${plat.name.vi} hiện đang bị đình chỉ. Hãy gửi kháng nghị khôi phục trước.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'socialMediaHub',
      title,
    };
  }
  if (acc.postsThisYear >= 4) {
    return {
      life,
      deltas: [],
      message: {
        en: `Maxed out 4 major uploads on ${plat.name.en} this year. Age up to refresh.`,
        vi: `Đã đạt giới hạn 4 bài đăng lớn trên ${plat.name.vi} năm nay. Sang tuổi mới để đăng tiếp.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'socialMediaHub',
      title,
    };
  }

  // Growth formula scaled by Looks, Smarts, Existing Audience, Trend/Collab
  const shadowPenalty = acc.shadowbanYears > 0 ? 0.12 : 1.0;
  const looksBonus = 0.65 + (life.stats.looks / 100) * 0.9;
  const smartsBonus = 0.75 + (life.stats.smarts / 100) * 0.6;
  const baseAudienceBump = Math.min(42_000, Math.round(acc.followers * 0.18));
  const collabCost = options.collab ? scaleUsdForCountry(400, life.countryCode) : 0;
  if (collabCost > life.cash) {
    return {
      life,
      deltas: [],
      message: {
        en: `Collab production costs {usd:${collabCost}}.`,
        vi: `Chi phí sản xuất video hợp tác là {usd:${collabCost}}.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'socialMediaHub',
      title,
    };
  }

  const trendMult = options.viralTrend ? 1.75 : 1.0;
  const collabMult = options.collab ? 1.85 : 1.0;
  const wentViral = rng() < (options.viralTrend ? 0.24 : 0.08) + (life.stats.looks >= 80 ? 0.04 : 0);
  const viralMult = wentViral ? 4.2 + rng() * 3.8 : 0.75 + rng() * 0.7;

  const gained = Math.max(
    45,
    Math.round(
      (plat.baseGrowth + baseAudienceBump) *
        cat.viralMultiplier *
        looksBonus *
        smartsBonus *
        trendMult *
        collabMult *
        viralMult *
        shadowPenalty
    )
  );

  const nextFollowers = acc.followers + gained;
  const newlyVerified = !acc.verified && nextFollowers >= 100_000;
  const nextAccount: SocialPlatformAccount = {
    ...acc,
    followers: nextFollowers,
    verified: acc.verified || newlyVerified,
    postsThisYear: acc.postsThisYear + 1,
    totalPosts: acc.totalPosts + 1,
  };

  let nextSm = recomputeSocialTotals({
    ...sm,
    accounts: { ...sm.accounts, [platformId]: nextAccount },
    viralPostsCount: sm.viralPostsCount + (wentViral ? 1 : 0),
  });

  // Check Milestone 2: Official Influencer Unlock (250K total + >=1 Verified + age >= 16)
  const candidateLife: LifeState = {
    ...life,
    cash: life.cash - collabCost,
    socialMedia: nextSm,
    viralMoments: life.viralMoments + (wentViral ? 1 : 0),
  };
  const nowUnlocked = life.influencerUnlocked || isInfluencerUnlockEligible(candidateLife);
  const newlyUnlockedInfluencer = !life.influencerUnlocked && nowUnlocked;

  if (newlyUnlockedInfluencer && nextSm.pendingSponsorOffers.length === 0) {
    nextSm = {
      ...nextSm,
      pendingSponsorOffers: generateSponsorshipOffers(candidateLife, rng),
    };
  }

  let finalLife: LifeState = {
    ...candidateLife,
    socialMedia: nextSm,
    influencerUnlocked: nowUnlocked,
    popularity: nowUnlocked
      ? clampStat(Math.max(22, life.popularity ?? 0) + (wentViral ? 7 : 2))
      : life.popularity,
    popularityActedThisYear: nowUnlocked ? true : life.popularityActedThisYear,
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness +
          applyLooksScaledHappinessDelta(life.stats.looks, wentViral ? 7 : 2)
      ),
    },
  };

  let msg: LocalizedText = wentViral
    ? {
        en: `Your ${cat.name.en} post on ${plat.name.en} went VIRAL (+${gained.toLocaleString('en-US')} followers)!`,
        vi: `Bài đăng ${cat.name.vi} trên ${plat.name.vi} bùng nổ XU HƯỚNG (+${gained.toLocaleString('en-US')} người theo dõi)!`,
      }
    : {
        en: `Uploaded ${cat.name.en} to ${plat.name.en} (+${gained.toLocaleString('en-US')} followers · Total ${nextFollowers.toLocaleString('en-US')}).`,
        vi: `Đã đăng ${cat.name.vi} lên ${plat.name.vi} (+${gained.toLocaleString('en-US')} người theo dõi · Tổng ${nextFollowers.toLocaleString('en-US')}).`,
      };

  if (newlyVerified) {
    msg = {
      en: `${msg.en} Verified Badge unlocked at 100K+ followers!`,
      vi: `${msg.vi} Chúc mừng bạn đạt mốc 100.000 người theo dõi và mở khóa Tích xanh!`,
    };
    finalLife = appendLog(finalLife, msg, 'milestone', 'verifiedCreator', collabCost > 0 ? -collabCost : undefined);
  } else {
    finalLife = appendLog(finalLife, msg, wentViral ? 'milestone' : 'positive', 'socialMediaHub', collabCost > 0 ? -collabCost : undefined);
  }

  if (newlyUnlockedInfluencer) {
    const unlockNotice: LocalizedText = {
      en: 'Milestone Reached! With 250,000+ total followers and a Verified account, you unlocked Official Influencer Status, Ad Revenue, Sponsorships & the Header Popularity Bar!',
      vi: 'Cột mốc Đột phá! Đạt 250.000+ người theo dõi cùng tài khoản Tích xanh—bạn chính thức mở khóa nghề Influencer, doanh thu quảng cáo, tài trợ nhãn hàng và Thanh Độ nổi tiếng!',
    };
    finalLife = appendLog(finalLife, unlockNotice, 'milestone', 'verifiedCreator');
  }

  return {
    life: finalLife,
    deltas: [
      ...(collabCost > 0 ? [{ id: makeId('d'), stat: 'cash' as const, delta: -collabCost }] : []),
      { id: makeId('d'), stat: 'happiness', delta: wentViral ? 7 : 2 },
    ],
    message: msg,
    tone: wentViral || newlyVerified || newlyUnlockedInfluencer ? 'milestone' : 'positive',
    sound: 'positive',
    icon: newlyVerified || newlyUnlockedInfluencer ? 'verifiedCreator' : 'socialMediaHub',
    title,
  };
}

export function buySocialFollowers(
  life: LifeState,
  platformId: SocialPlatformId,
  packageTier: 'small' | 'large',
  rng = Math.random
): SportsInfluencerResult {
  const sm = getSocialMediaState(life);
  const acc = sm.accounts[platformId];
  const plat = SOCIAL_PLATFORMS[platformId];
  const title: LocalizedText = { en: 'Buy Followers (Risky)', vi: 'Mua Người theo dõi (Rủi ro)' };
  if (!acc || acc.suspended) {
    return {
      life,
      deltas: [],
      message: { en: `Active ${plat.name.en} account required.`, vi: `Cần tài khoản ${plat.name.vi} đang hoạt động.` },
      tone: 'negative',
      sound: 'negative',
      icon: 'socialMediaHub',
      title,
    };
  }
  const costUsd = scaleUsdForCountry(packageTier === 'large' ? 1_200 : 250, life.countryCode);
  const gain = packageTier === 'large' ? 28_000 : 5_500;
  if (life.cash < costUsd) {
    return {
      life,
      deltas: [],
      message: { en: `Costs {usd:${costUsd}}.`, vi: `Chi phí là {usd:${costUsd}}.`, },
      tone: 'negative',
      sound: 'negative',
      icon: 'socialMediaHub',
      title,
    };
  }

  const caughtRoll = rng();
  const suspendedNow = caughtRoll < (packageTier === 'large' ? 0.25 : 0.12);
  const shadowbannedNow = !suspendedNow && caughtRoll < (packageTier === 'large' ? 0.6 : 0.35);

  const nextAcc: SocialPlatformAccount = {
    ...acc,
    followers: suspendedNow ? acc.followers : acc.followers + gain,
    suspended: suspendedNow || acc.suspended,
    shadowbanYears: shadowbannedNow ? 2 : acc.shadowbanYears,
  };
  const nextSm = recomputeSocialTotals({
    ...sm,
    accounts: { ...sm.accounts, [platformId]: nextAcc },
  });

  const nextLife: LifeState = {
    ...life,
    cash: life.cash - costUsd,
    karma: clampStat(life.karma - 8),
    socialMedia: nextSm,
  };
  const msg: LocalizedText = suspendedNow
    ? {
        en: `${plat.name.en} detected bot traffic and SUSPENDED your account!`,
        vi: `${plat.name.vi} phát hiện lưu lượng ảo và ĐÌNH CHỈ tài khoản của bạn!`,
      }
    : shadowbannedNow
    ? {
        en: `Added +${gain.toLocaleString('en-US')} followers, but ${plat.name.en} flagged your channel with a 2-year shadowban!`,
        vi: `Tăng +${gain.toLocaleString('en-US')} người theo dõi nhưng ${plat.name.vi} đã bóp tương tác (Shadowban) 2 năm!`,
      }
    : {
        en: `Discreetly gained +${gain.toLocaleString('en-US')} followers on ${plat.name.en}.`,
        vi: `Tăng thêm +${gain.toLocaleString('en-US')} người theo dõi trên ${plat.name.vi}.`,
      };

  return {
    life: appendLog(nextLife, msg, suspendedNow || shadowbannedNow ? 'negative' : 'neutral', 'socialMediaHub', -costUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: -costUsd },
      { id: makeId('d'), stat: 'karma', delta: -8 },
    ],
    message: msg,
    tone: suspendedNow || shadowbannedNow ? 'negative' : 'neutral',
    sound: suspendedNow || shadowbannedNow ? 'negative' : 'click',
    icon: 'socialMediaHub',
    title,
  };
}

export function appealSocialBan(
  life: LifeState,
  platformId: SocialPlatformId,
  rng = Math.random
): SportsInfluencerResult {
  const sm = getSocialMediaState(life);
  const acc = sm.accounts[platformId];
  const plat = SOCIAL_PLATFORMS[platformId];
  const title: LocalizedText = { en: 'Account Suspension Appeal', vi: 'Kháng nghị Khôi phục Tài khoản' };
  if (!acc || !acc.suspended) {
    return {
      life,
      deltas: [],
      message: { en: 'Account is not suspended.', vi: 'Tài khoản không bị đình chỉ.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'socialMediaHub',
      title,
    };
  }
  if (life.actedThisYear[`appeal_${platformId}`]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already appealed this year.', vi: 'Bạn đã gửi kháng nghị trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'socialMediaHub',
      title,
    };
  }
  const win = rng() < 0.48 + (life.stats.smarts / 100) * 0.25;
  const nextAcc: SocialPlatformAccount = {
    ...acc,
    suspended: !win,
    followers: win ? Math.round(acc.followers * 0.88) : acc.followers,
  };
  const nextSm = recomputeSocialTotals({
    ...sm,
    accounts: { ...sm.accounts, [platformId]: nextAcc },
  });
  const nextLife: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [`appeal_${platformId}`]: true },
    socialMedia: nextSm,
  };
  const msg: LocalizedText = win
    ? {
        en: `${plat.name.en} accepted your formal appeal and reinstated your account!`,
        vi: `${plat.name.vi} đã chấp thuận đơn kháng nghị và khôi phục tài khoản của bạn!`,
      }
    : {
        en: `${plat.name.en} rejected your suspension appeal this year.`,
        vi: `${plat.name.vi} đã từ chối đơn kháng nghị trong năm nay.`,
      };
  return {
    life: appendLog(nextLife, msg, win ? 'positive' : 'negative', 'socialMediaHub'),
    deltas: [],
    message: msg,
    tone: win ? 'positive' : 'negative',
    sound: win ? 'positive' : 'negative',
    icon: 'socialMediaHub',
    title,
  };
}

export function generateSponsorshipOffers(life: LifeState, rng = Math.random): SponsorshipOffer[] {
  const sm = getSocialMediaState(life);
  if (sm.totalFollowers < 100_000 && !life.influencerUnlocked) return [];
  const accounts = Object.values(sm.accounts).filter((a): a is SocialPlatformAccount => Boolean(a && !a.suspended));
  if (accounts.length === 0) return [];
  const scale = Math.max(0.5, sm.totalFollowers / 250_000);

  const shuffled = [...SPONSORSHIP_POOL].sort(() => rng() - 0.5).slice(0, 2);
  return shuffled.map((tmpl) => {
    const plat = accounts[Math.floor(rng() * accounts.length)].platformId;
    return {
      id: makeId('sp'),
      brandName: tmpl.brandName,
      platformId: plat,
      payoutUsd: Math.round(scaleUsdForCountry(tmpl.basePayoutUsd * scale, life.countryCode)),
      isShady: tmpl.isShady,
      karmaRisk: tmpl.karmaRisk,
      popularityImpact: tmpl.popularityImpact,
      followerImpact: tmpl.followerImpact,
    };
  });
}

export function handleSponsorshipOffer(
  life: LifeState,
  offerId: string,
  accept: boolean
): SportsInfluencerResult {
  const sm = getSocialMediaState(life);
  const offer = sm.pendingSponsorOffers.find((o) => o.id === offerId);
  const title: LocalizedText = { en: 'Brand Sponsorship Deal', vi: 'Hợp đồng Tài trợ Nhãn hàng' };
  if (!offer) {
    return {
      life,
      deltas: [],
      message: { en: 'Sponsorship offer expired.', vi: 'Đề nghị tài trợ đã hết hạn.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'brandSponsorship',
      title,
    };
  }

  const remainingOffers = sm.pendingSponsorOffers.filter((o) => o.id !== offerId);
  if (!accept) {
    const nextLife: LifeState = {
      ...life,
      socialMedia: { ...sm, pendingSponsorOffers: remainingOffers },
    };
    return {
      life: nextLife,
      deltas: [],
      message: {
        en: `Passed on ${offer.brandName.en}.`,
        vi: `Đã từ chối hợp đồng của ${offer.brandName.vi}.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'brandSponsorship',
      title,
    };
  }

  const targetAcc = sm.accounts[offer.platformId];
  const updatedAccounts = targetAcc
    ? {
        ...sm.accounts,
        [offer.platformId]: {
          ...targetAcc,
          followers: Math.max(0, targetAcc.followers + offer.followerImpact),
        },
      }
    : sm.accounts;

  const nextSm = recomputeSocialTotals({
    ...sm,
    accounts: updatedAccounts,
    pendingSponsorOffers: remainingOffers,
    totalEarnedUsd: sm.totalEarnedUsd + offer.payoutUsd,
  });

  const nextPop = life.influencerUnlocked
    ? clampStat((life.popularity ?? 25) + offer.popularityImpact)
    : life.popularity;

  const nextLife: LifeState = {
    ...life,
    cash: life.cash + offer.payoutUsd,
    karma: clampStat(life.karma + offer.karmaRisk),
    popularity: nextPop,
    popularityActedThisYear: Boolean(life.influencerUnlocked),
    socialMedia: nextSm,
  };

  const msg: LocalizedText = offer.isShady
    ? {
        en: `Accepted risky sponsorship with ${offer.brandName.en} (+{usd:${offer.payoutUsd}}), triggering viewer backlash (${offer.popularityImpact}% Popularity, ${offer.karmaRisk} Karma).`,
        vi: `Nhận tài trợ rủi ro từ ${offer.brandName.vi} (+{usd:${offer.payoutUsd}}) khiến khán giả phản ứng trái chiều (${offer.popularityImpact}% Độ nổi tiếng, ${offer.karmaRisk} Nghiệp).`,
      }
    : {
        en: `Completed sponsored campaign for ${offer.brandName.en} (+{usd:${offer.payoutUsd}}, +${offer.followerImpact.toLocaleString('en-US')} followers)!`,
        vi: `Hoàn tất chiến dịch quảng bá cho ${offer.brandName.vi} (+{usd:${offer.payoutUsd}}, +${offer.followerImpact.toLocaleString('en-US')} người theo dõi)!`,
      };

  return {
    life: appendLog(nextLife, msg, offer.isShady ? 'negative' : 'positive', 'brandSponsorship', offer.payoutUsd),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: offer.payoutUsd }],
    message: msg,
    tone: offer.isShady ? 'negative' : 'positive',
    sound: offer.isShady ? 'negative' : 'positive',
    icon: 'brandSponsorship',
    title,
  };
}

export function becomeOfficialInfluencer(life: LifeState): SportsInfluencerResult {
  const title: LocalizedText = { en: 'Full-Time Influencer Career', vi: 'Sự nghiệp Influencer Chuyên nghiệp' };
  if (!life.influencerUnlocked && !isInfluencerUnlockEligible(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires Age 16+, 250,000+ total followers across social accounts, and at least 1 Verified account (100K+ followers).',
        vi: 'Cần từ 16 tuổi, đạt tổng 250.000+ người theo dõi và có ít nhất 1 tài khoản Tích xanh (100.000+ người theo dõi).',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'verifiedCreator',
      title,
    };
  }
  const sm = getSocialMediaState(life);
  const salary = Math.max(
    scaleUsdForCountry(42_000, life.countryCode),
    Math.round(sm.totalFollowers * 0.12)
  );
  const next: LifeState = {
    ...life,
    influencerUnlocked: true,
    popularity: Math.max(28, life.popularity ?? 0),
    popularityActedThisYear: true,
    celebrityCareer: {
      branch: 'creator',
      rankIndex: sm.totalFollowers >= 2_500_000 ? 2 : sm.totalFollowers >= 750_000 ? 1 : 0,
      albumsReleased: 0,
      worldTours: 0,
      blockbusters: 0,
      awardsWon: 0,
      brandCompanyLaunched: sm.merchLaunched,
      annualStreamingRoyaltyUsd: sm.annualAdRevenueUsd,
    },
    career: {
      trackId: 'celebrity',
      title: { en: 'Full-Time Official Influencer', vi: 'Nhà Sáng tạo Nội dung Chuyên nghiệp' },
      levelIndex: 1,
      salary,
      performance: 82,
      supervisorApproval: 88,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
  };
  const msg: LocalizedText = {
    en: 'Transitioned into a Full-Time Official Influencer! Your Popularity Bar, ad monetization, and sponsorship pipelines are running at full power.',
    vi: 'Chính thức trở thành Influencer Chuyên nghiệp toàn thời gian! Thanh Độ nổi tiếng, doanh thu quảng cáo và các hợp đồng thương hiệu đã mở khóa toàn diện.',
  };
  return {
    life: appendLog(next, msg, 'milestone', 'verifiedCreator'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: 12 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'verifiedCreator',
    title,
  };
}

export function launchInfluencerMerch(life: LifeState): SportsInfluencerResult {
  const sm = getSocialMediaState(life);
  const title: LocalizedText = { en: 'Signature Creator Merch Line', vi: 'Ra mắt Dòng Sản phẩm Cá nhân' };
  if (!life.influencerUnlocked && !isInfluencerUnlockEligible(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Unlock Official Influencer status (250K+ followers & Verified) first.',
        vi: 'Cần mở khóa danh hiệu Influencer Chính thức (250K+ theo dõi & Tích xanh) trước.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'brandSponsorship',
      title,
    };
  }
  const setupUsd = scaleUsdForCountry(8_000, life.countryCode);
  if (life.cash < setupUsd) {
    return {
      life,
      deltas: [],
      message: { en: `Merch line launch requires {usd:${setupUsd}}.`, vi: `Ra mắt dòng sản phẩm cần {usd:${setupUsd}}.`, },
      tone: 'negative',
      sound: 'negative',
      icon: 'brandSponsorship',
      title,
    };
  }
  const annualMerch = Math.round(scaleUsdForCountry(18_000, life.countryCode) + sm.totalFollowers * 0.045);
  const immediateProfit = Math.round(annualMerch * 0.65);
  const nextLife: LifeState = {
    ...life,
    cash: life.cash - setupUsd + immediateProfit,
    popularity: clampStat((life.popularity ?? 25) + 5),
    popularityActedThisYear: true,
    socialMedia: {
      ...sm,
      merchLaunched: true,
      annualMerchIncomeUsd: annualMerch,
      totalEarnedUsd: sm.totalEarnedUsd + immediateProfit,
    },
  };
  const msg: LocalizedText = {
    en: `Signature merch collection launched to strong demand (+{usd:${immediateProfit}} initial profit, plus ~{usd:${annualMerch}}/yr recurring revenue)!`,
    vi: `Ra mắt thành công dòng sản phẩm mang dấu ấn cá nhân (+{usd:${immediateProfit}} lợi nhuận đầu tiên và ~{usd:${annualMerch}}/năm doanh thu định kỳ)!`,
  };
  return {
    life: appendLog(nextLife, msg, 'milestone', 'brandSponsorship', immediateProfit),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: immediateProfit - setupUsd }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'brandSponsorship',
    title,
  };
}

// ===================== 4. ANNUAL SIMULATION TICK =====================

export function processAnnualSportsAndSocialTick(
  life: LifeState,
  inPrisonThisYear: boolean,
  rng = Math.random
): AnnualSportsSocialTickResult {
  let next = { ...life };
  const logs: LogEntry[] = [];
  let pendingScoutOffer: ScoutOfferData | null = null;
  let pendingSportMinigame: SportMinigameRequest | null = null;
  let pendingHallOfFame: HallOfFameInduction | null = null;
  let adAndMerchUsd = 0;
  let athleticSalaryUsd = 0;

  const pushTickerLog = (
    text: LocalizedText,
    tone: LogEntry['tone'],
    icon: ActionIconName,
    amountUsd?: number
  ) => {
    logs.push({
      id: makeId('log'),
      age: next.age,
      text,
      tone,
      icon,
      ...(typeof amountUsd === 'number' ? { amountUsd } : {}),
    });
  };

  // A. School Sport Club progression & Age 18 Athletic Scholarship / Draft
  if (next.schoolSportClub && !inPrisonThisYear && !next.proAthlete) {
    const club = next.schoolSportClub;
    const stillInSchool =
      (next.age >= 11 && next.age <= 17 && next.education.stage !== 'none' && next.education.stage !== 'graduated') ||
      (next.age >= 18 && next.age <= 23 && next.education.stage === 'university');

    if (stillInSchool) {
      const nextLevel =
        next.education.stage === 'university'
          ? 'university'
          : next.age >= 15
          ? 'high_school'
          : 'middle_school';
      next.schoolSportClub = {
        ...club,
        level: nextLevel,
        yearsPlayed: club.yearsPlayed + 1,
      };
      next = bumpAthleticism(next, 2);

      // Age 18 Athletic Scholarship & High School Scout Draft Opportunity
      if (next.age === 18 && club.performance >= 78 && getAthleticism(next) >= 72) {
        next.athleticScholarshipActive = true;
        next.storyFlags = { ...next.storyFlags, proQualified: true };
        pushTickerLog(
          {
            en: `Your standout ${PRO_SPORTS[club.sportId].name.en} varsity record earned a Full University Athletic Scholarship!`,
            vi: `Thành tích xuất sắc ở đội tuyển ${PRO_SPORTS[club.sportId].name.vi} đã mang về Học bổng Thể thao Toàn phần vào Đại học!`,
          },
          'milestone',
          'scholarship'
        );
        if (rng() < 0.65) {
          pendingScoutOffer = createScoutOfferForSport(next, club.sportId, 'high_school_draft', rng);
        }
      } else if (
        next.age >= 19 &&
        next.age <= 22 &&
        next.education.stage === 'university' &&
        club.performance >= 82 &&
        getAthleticism(next) >= 75 &&
        rng() < 0.5
      ) {
        next.storyFlags = { ...next.storyFlags, proQualified: true };
        pendingScoutOffer = createScoutOfferForSport(next, club.sportId, 'university_draft', rng);
      }
    }
  }

  // B. Active Pro Athlete Annual Tick
  if (next.proAthlete && !next.proAthlete.retiredToCoach && !inPrisonThisYear) {
    let ath = { ...next.proAthlete };
    const sportId = resolveProSportId(ath.sportId ?? ath.disciplineId);
    const sport = PRO_SPORTS[sportId];
    const age = next.age;

    // 1. Suspension countdown
    if ((ath.pedSuspendedYears ?? 0) > 0) {
      ath.pedSuspendedYears = Math.max(0, (ath.pedSuspendedYears ?? 0) - 1);
      pushTickerLog(
        {
          en: `Serving league anti-doping suspension (${ath.pedSuspendedYears} yr(s) remaining).`,
          vi: `Đang chấp hành án treo giò do doping (còn ${ath.pedSuspendedYears} năm).`,
        },
        'crime',
        'crime'
      );
    }

    // 2. Undetected PED late test trap (20%/yr)
    if (ath.pedUsed && (ath.pedSuspendedYears ?? 0) === 0 && rng() < 0.2) {
      ath.pedSuspendedYears = 2;
      ath.pedBannedHallOfFame = true;
      ath.respect = clampStat((ath.respect ?? 60) - 30);
      next.popularity = clampStat((next.popularity ?? 25) - 22);
      pushTickerLog(
        {
          en: 'Retroactive anti-doping audit flagged your past PED use! Suspended 2 years & banned from Hall of Fame.',
          vi: 'Kiểm tra hồi tố phát hiện dấu vết chất cấm! Bạn bị treo giò 2 năm và cấm vào Đại sảnh Danh vọng.',
        },
        'crime',
        'crime'
      );
    }

    // 3. Age-based Athletic Fitness curve
    const currentFit = ath.fitness ?? next.stats.health;
    let fitChange = 0;
    if (age <= 27) {
      fitChange = rng() < 0.5 ? 1 : -1;
    } else if (age <= 30) {
      fitChange = -(2 + Math.floor(rng() * 3));
    } else if (age <= 33) {
      fitChange = -(5 + Math.floor(rng() * 4));
    } else {
      fitChange = -(8 + Math.floor(rng() * 7));
    }
    ath.fitness = clampStat(currentFit + fitChange);

    // 4. Random Match Injury if fatigued
    if (!ath.activeInjury && (ath.fitness < 62 || rng() < 0.1)) {
      if (rng() < 0.35) {
        const cat = PRO_INJURIES[Math.floor(rng() * PRO_INJURIES.length)];
        ath.activeInjury = {
          id: makeId('inj'),
          type: cat.type,
          name: cat.name,
          severity: cat.severity,
          acquiredAge: age,
          treated: false,
        };
        ath.injuriesSustained += 1;
        ath.fitness = clampStat(ath.fitness - cat.fitnessDrop);
        pushTickerLog(
          {
            en: `Suffered a ${cat.name.en} during regular-season competition.`,
            vi: `Bạn gặp chấn thương ${cat.name.vi} trong lúc thi đấu mùa giải chính thức.`,
          },
          'negative',
          'proRehab'
        );
      }
    }

    // 5. Compute Season Outcome (Skill Average + Fitness + Respect)
    const skillVals = Object.values(ath.skills ?? {});
    const avgSkill =
      skillVals.length > 0 ? skillVals.reduce((s, v) => s + v, 0) / skillVals.length : 60;
    const seasonScore = clampStat(
      Math.round(avgSkill * 0.5 + (ath.fitness ?? 70) * 0.35 + (ath.respect ?? 65) * 0.15 + (rng() * 14 - 7))
    );
    ath.seasonPerformance = seasonScore;
    ath.seasonsPlayed = (ath.seasonsPlayed ?? 0) + 1;
    ath.careerEarningsUsd = (ath.careerEarningsUsd ?? 0) + (ath.contractSalaryUsd ?? next.career?.salary ?? 0);

    // Accolades on non-suspended strong seasons
    if ((ath.pedSuspendedYears ?? 0) === 0 && seasonScore >= 80) {
      ath.greatness = clampStat((ath.greatness ?? 20) + 5 + Math.floor(rng() * 4));
      ath.allStarSelections = (ath.allStarSelections ?? 0) + 1;
      if (seasonScore >= 90 && rng() < 0.55) {
        ath.mvpsWon = (ath.mvpsWon ?? 0) + 1;
        ath.championshipsWon += 1;
        next.popularity = clampStat((next.popularity ?? 25) + 6);
        pushTickerLog(
          {
            en: `Historic ${sport.name.en} season! Won the League Championship and Season MVP honors!`,
            vi: `Mùa giải lịch sử môn ${sport.name.vi}! Bạn giành cả Chức Vô địch giải đấu và danh hiệu Cầu thủ Xuất sắc nhất (MVP)!`,
          },
          'milestone',
          sport.icon
        );
      } else {
        pushTickerLog(
          {
            en: `Named an All-Star in ${ath.leagueName?.en ?? sport.name.en} (Season Performance ${seasonScore}%).`,
            vi: `Được vinh danh trong đội hình Tiêu biểu (All-Star) tại ${ath.leagueName?.vi ?? sport.name.vi} (Phong độ ${seasonScore}%).`,
          },
          'positive',
          sport.icon
        );
      }
    } else if (seasonScore < 45) {
      ath.greatness = clampStat((ath.greatness ?? 20) - 2);
    } else {
      ath.greatness = clampStat((ath.greatness ?? 20) + 2);
    }

    // 6. Contract countdown & weak declining player release
    const yrsLeft = Math.max(0, (ath.contractYearsLeft ?? 2) - 1);
    ath.contractYearsLeft = yrsLeft;
    const isDecliningBadly = age >= 32 && ath.fitness < 42 && seasonScore < 42;
    if (isDecliningBadly || (yrsLeft === 0 && age >= 35 && ath.fitness < 48)) {
      const hofCheck = evaluateHallOfFameInduction({ ...next, proAthlete: ath });
      if (hofCheck) {
        next.hallOfFame = hofCheck;
        pendingHallOfFame = hofCheck;
      }
      ath.retiredToCoach = true;
      if (next.career) {
        next.formerCareers = [...next.formerCareers, next.career.title];
        next.career = { ...next.career, retired: true };
      }
      pushTickerLog(
        {
          en: `After age-related physical decline (${ath.fitness}% Fitness), clubs opted not to renew your ${sport.name.en} contract.`,
          vi: `Do thể lực suy giảm theo tuổi tác (${ath.fitness}% Thể lực), các CLB quyết định không gia hạn hợp đồng ${sport.name.vi}.`,
        },
        'negative',
        sport.icon
      );
    } else if (yrsLeft === 0) {
      ath.contractYearsLeft = 2;
      pushTickerLog(
        {
          en: `${ath.teamName?.en ?? 'Your club'} automatically extended your ${sport.name.en} contract for 2 seasons.`,
          vi: `${ath.teamName?.vi ?? 'Câu lạc bộ'} đã gia hạn hợp đồng thi đấu ${sport.name.vi} thêm 2 mùa giải.`,
        },
        'positive',
        sport.icon
      );
    }

    // League Tier Promotion on standout All-Star / MVP season
    if (
      (ath.pedSuspendedYears ?? 0) === 0 &&
      seasonScore >= 82 &&
      (ath.seasonsPlayed ?? 0) >= 2 &&
      (ath.rankIndex ?? 0) < 3
    ) {
      const nextTierRank = Math.min(3, (ath.rankIndex ?? 0) + 1);
      const nextLeague = getLeagueForSportRank(sportId, next.countryCode, nextTierRank);
      ath.rankIndex = nextTierRank;
      ath.leagueName = nextLeague;
      const bumpedSal = Math.round((ath.contractSalaryUsd ?? next.career?.salary ?? 60_000) * 1.25);
      ath.contractSalaryUsd = bumpedSal;
      if (next.career) {
        next.career = { ...next.career, levelIndex: nextTierRank, salary: bumpedSal };
      }
      pushTickerLog(
        {
          en: `Called up to ${nextLeague.en} (Tier ${nextTierRank + 1})! Competition and opponents are now much tougher.`,
          vi: `Chính thức thăng hạng lên ${nextLeague.vi} (Hạng ${nextTierRank + 1})! Đối thủ từ nay sẽ mạnh và tốc độ hơn hẳn.`,
        },
        'milestone',
        sport.icon
      );
    }

    // 7. Strict 3-Year Sports Minigame Pacing Check (League Difficulty 1..4)
    const yearsSinceGame = age - (next.lastSportMinigameAge ?? -99);
    if (
      !ath.retiredToCoach &&
      (ath.pedSuspendedYears ?? 0) === 0 &&
      yearsSinceGame >= 3
    ) {
      pendingSportMinigame = createLeagueMatchMinigameRequest(
        { ...next, proAthlete: ath },
        true,
        rng
      );
    }

    next.proAthlete = ath;
  }

  // C. Social Media & Influencer Annual Tick (Accounts drift, Ad Revenue, Sponsorships)
  if (!inPrisonThisYear && next.socialMedia) {
    const sm = { ...next.socialMedia };
    const updatedAccounts: Partial<Record<SocialPlatformId, SocialPlatformAccount>> = {};
    let hadActivity = false;

    for (const [k, rawAcc] of Object.entries(sm.accounts)) {
      const pid = k as SocialPlatformId;
      if (!rawAcc) continue;
      if (rawAcc.postsThisYear > 0) hadActivity = true;

      let followers = rawAcc.followers;
      if (!rawAcc.suspended) {
        if (rawAcc.postsThisYear === 0 && followers > 500) {
          // Mild inactivity follower bleed
          followers = Math.max(0, Math.round(followers * 0.96));
        } else if (rawAcc.postsThisYear > 0) {
          const tricklePct = 0.03 + rng() * 0.07;
          followers = Math.round(followers * (1 + tricklePct));
        }
      }
      updatedAccounts[pid] = {
        ...rawAcc,
        followers,
        postsThisYear: 0,
        shadowbanYears: Math.max(0, rawAcc.shadowbanYears - 1),
      };
    }

    let nextSm = recomputeSocialTotals({
      ...sm,
      accounts: updatedAccounts,
    });

    const unlockCheckLife = { ...next, socialMedia: nextSm };
    if (!next.influencerUnlocked && isInfluencerUnlockEligible(unlockCheckLife)) {
      next.influencerUnlocked = true;
      next.popularity = Math.max(25, next.popularity ?? 0);
      pushTickerLog(
        {
          en: 'Unlocked Full-Time Official Influencer status at 250K+ verified followers!',
          vi: 'Đạt mốc 250.000+ người theo dõi có Tích xanh—chính thức mở khóa sự nghiệp Influencer!',
        },
        'milestone',
        'verifiedCreator'
      );
    }

    // Annual Ad Revenue only starts meaningfully once Verified / Official Influencer unlocked
    if (next.influencerUnlocked || Object.values(updatedAccounts).some((a) => a?.verified)) {
      const activeCpmAvg = 4_200;
      const calcAdUsd = Math.round(
        scaleUsdForCountry(
          (nextSm.totalFollowers / 100_000) * activeCpmAvg * (hadActivity ? 1.15 : 0.72),
          next.countryCode
        )
      );
      nextSm.annualAdRevenueUsd = calcAdUsd;
      const merchAnnual = nextSm.merchLaunched ? nextSm.annualMerchIncomeUsd : 0;
      const combined = calcAdUsd + merchAnnual;
      if (combined > 0) {
        adAndMerchUsd = combined;
        nextSm.totalEarnedUsd += combined;
        pushTickerLog(
          {
            en: 'Creator ad monetization & merchandise sales generated annual earnings!',
            vi: `Doanh thu quảng cáo mạng xã hội và thương hiệu cá nhân trong năm:`,
          },
          'positive',
          'brandSponsorship',
          combined
        );
      }
      nextSm.pendingSponsorOffers = generateSponsorshipOffers({ ...next, socialMedia: nextSm }, rng);
    } else {
      nextSm.annualAdRevenueUsd = 0;
    }

    next.socialMedia = nextSm;
  }

  return {
    life: next,
    logs,
    pendingScoutOffer,
    pendingSportMinigame,
    pendingHallOfFame,
    adAndMerchUsd,
    athleticSalaryUsd,
  };
}
