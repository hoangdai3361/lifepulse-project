import {
  ANNUAL_TRAIN_ATK_MAX,
  ANNUAL_TRAIN_ATK_MIN,
  ANNUAL_TRAIN_HP_MAX,
  ANNUAL_TRAIN_HP_MIN,
  BASE_COMBAT_ATK,
  BASE_COMBAT_MAX_HP,
  BELT_PROMOTION_ATK_BONUS,
  BELT_PROMOTION_HP_BONUS,
  getMartialDisciplineSpec,
  getNextTournamentTier,
  getTournamentTierSpec,
  MARTIAL_DISCIPLINES,
  MAX_ANNUAL_MA_TRAININGS,
  MAX_BELT_INDEX,
  SESSIONS_PER_BELT_PROMOTION,
} from '../data/martialArts';
import type {
  EnrolledDisciplineState,
  EventOutcomeFeedbackKind,
  LifeState,
  LocalizedText,
  MartialArtsProfile,
  MartialDisciplineId,
  TournamentTierId,
  DisappointmentPopupKind,
} from '../types';
import { clampStat, getYearlyActionCount, makeId, withIncrementedYearlyAction } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface MartialActionResult {
  life: LifeState;
  message: LocalizedText;
  tone: 'positive' | 'negative' | 'neutral' | 'milestone';
  sound: 'positive' | 'negative' | 'click';
  outcomeFeedback?: EventOutcomeFeedbackKind;
  missedGoodChance?: boolean;
  disappointmentKind?: DisappointmentPopupKind;
  title?: LocalizedText;
  cashDeltaUsd?: number;
  promotedBeltLabel?: LocalizedText;
  hpGain?: number;
  atkGain?: number;
  nextQualifiedTier?: TournamentTierId | null;
  wonGlobalChampionship?: boolean;
}

export interface MartialTournamentGate {
  eligible: boolean;
  alreadyEnteredThisYear: boolean;
  tier: TournamentTierId;
  enrolledCount: number;
  reason?: LocalizedText;
}

export function createDefaultMartialArtsProfile(): MartialArtsProfile {
  return {
    enrolledDisciplines: {},
    combatMaxHp: BASE_COMBAT_MAX_HP,
    combatAttack: BASE_COMBAT_ATK,
    pendingTournamentTier: null,
    pendingInviteTier: null,
    tournamentYearlyTrainedCount: 0,
    competedThisYear: false,
    worldTitlesWon: 0,
    tournamentsWon: 0,
  };
}

function mapLegacyStyleId(styleId: string | undefined): MartialDisciplineId {
  switch (styleId) {
    case 'vovinam':
    case 'karate':
    case 'taekwondo':
    case 'judo':
    case 'boxing':
    case 'muay_thai':
    case 'bjj':
    case 'kung_fu':
      return styleId;
    case 'mma':
      return 'bjj';
    default:
      return 'vovinam';
  }
}

export function ensureMartialArtsProfile(life: LifeState): MartialArtsProfile {
  const existing = life.martialArtsProfile;
  if (existing && typeof existing === 'object') {
    const cleanEnrolled: Partial<Record<MartialDisciplineId, EnrolledDisciplineState>> = {};
    if (existing.enrolledDisciplines && typeof existing.enrolledDisciplines === 'object') {
      for (const spec of MARTIAL_DISCIPLINES) {
        const entry = existing.enrolledDisciplines[spec.id];
        if (entry && typeof entry === 'object') {
          cleanEnrolled[spec.id] = {
            id: spec.id,
            beltIndex:
              typeof entry.beltIndex === 'number' && Number.isFinite(entry.beltIndex)
                ? Math.max(0, Math.min(MAX_BELT_INDEX, Math.round(entry.beltIndex)))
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

    const validTier = (t: unknown): TournamentTierId | null =>
      t === 'town' || t === 'province' || t === 'national' || t === 'global' ? t : null;

    return {
      enrolledDisciplines: cleanEnrolled,
      combatMaxHp:
        typeof existing.combatMaxHp === 'number' && Number.isFinite(existing.combatMaxHp)
          ? Math.max(BASE_COMBAT_MAX_HP, Math.round(existing.combatMaxHp))
          : BASE_COMBAT_MAX_HP,
      combatAttack:
        typeof existing.combatAttack === 'number' && Number.isFinite(existing.combatAttack)
          ? Math.max(BASE_COMBAT_ATK, Number(existing.combatAttack.toFixed(1)))
          : BASE_COMBAT_ATK,
      pendingTournamentTier: validTier(existing.pendingTournamentTier),
      pendingInviteTier: validTier(existing.pendingInviteTier),
      tournamentYearlyTrainedCount:
        typeof existing.tournamentYearlyTrainedCount === 'number' &&
        Number.isFinite(existing.tournamentYearlyTrainedCount)
          ? Math.max(0, Math.round(existing.tournamentYearlyTrainedCount))
          : 0,
      competedThisYear: Boolean(existing.competedThisYear),
      worldTitlesWon:
        typeof existing.worldTitlesWon === 'number' && Number.isFinite(existing.worldTitlesWon)
          ? Math.max(0, Math.round(existing.worldTitlesWon))
          : 0,
      tournamentsWon:
        typeof existing.tournamentsWon === 'number' && Number.isFinite(existing.tournamentsWon)
          ? Math.max(0, Math.round(existing.tournamentsWon))
          : 0,
    };
  }

  // Safe migration from legacy single-style life.martialArts
  const base = createDefaultMartialArtsProfile();
  if (life.martialArts && typeof life.martialArts.beltIndex === 'number') {
    const id = mapLegacyStyleId(life.martialArts.styleId);
    const beltIndex = Math.max(0, Math.min(MAX_BELT_INDEX, Math.round(life.martialArts.beltIndex)));
    const sessions = Math.max(1, beltIndex * SESSIONS_PER_BELT_PROMOTION);
    base.enrolledDisciplines[id] = {
      id,
      beltIndex,
      sessionsTrained: sessions,
      trainedThisYear: Boolean(life.actedThisYear?.martialTrain),
    };
    base.combatMaxHp = Math.round(
      BASE_COMBAT_MAX_HP + sessions * 9.5 + beltIndex * BELT_PROMOTION_HP_BONUS
    );
    base.combatAttack = Number(
      (BASE_COMBAT_ATK + sessions * 1.5 + beltIndex * BELT_PROMOTION_ATK_BONUS).toFixed(1)
    );
    base.tournamentsWon = Math.max(0, life.martialArts.tournamentsWon ?? 0);
    base.competedThisYear = Boolean(life.actedThisYear?.martialTourney);
  }
  return base;
}

export function getPrimaryDisciplineForVisuals(life: LifeState): MartialDisciplineId {
  const profile = ensureMartialArtsProfile(life);
  const enrolled = Object.values(profile.enrolledDisciplines).filter(
    (d): d is EnrolledDisciplineState => Boolean(d)
  );
  if (enrolled.length === 0) return 'vovinam';
  // Prefer Vovinam if enrolled at highest belt, otherwise highest-belt discipline
  enrolled.sort((a, b) => {
    if (b.beltIndex !== a.beltIndex) return b.beltIndex - a.beltIndex;
    if (b.sessionsTrained !== a.sessionsTrained) return b.sessionsTrained - a.sessionsTrained;
    return a.id === 'vovinam' ? -1 : b.id === 'vovinam' ? 1 : 0;
  });
  return enrolled[0].id;
}

/**
 * Silent martial arts mastery check for the "Screams Behind the School Gym" intervention branch.
 * Returns true when the player has achieved strong martial arts training (roughly top 40% of progression):
 * - Belt index >= 3 (e.g. Brown/Black/Red/Pro/Yellow-Vovinam/Master/Grandmaster) in any enrolled discipline
 *   or legacy `life.martialArts`, OR
 * - Combat Attack rating >= 25 (roughly 6+ trained sessions + upper belt promotions), OR
 * - At least 1 martial arts tournament victory.
 */
export function hasHighMartialArtsForBullyEvent(life: LifeState): boolean {
  const profile = ensureMartialArtsProfile(life);
  const enrolled = Object.values(profile.enrolledDisciplines).filter(
    (d): d is EnrolledDisciplineState => Boolean(d)
  );
  const maxProfileBelt = enrolled.reduce((max, d) => Math.max(max, d.beltIndex), -1);
  const legacyBelt =
    life.martialArts && typeof life.martialArts.beltIndex === 'number'
      ? life.martialArts.beltIndex
      : -1;
  const highestBelt = Math.max(maxProfileBelt, legacyBelt);
  if (highestBelt >= 3) return true;
  if (profile.combatAttack >= 25) return true;
  if ((profile.tournamentsWon ?? 0) >= 1 || (life.martialArts?.tournamentsWon ?? 0) >= 1) {
    return true;
  }
  return false;
}

function syncLegacyMartialArtsSummary(
  life: LifeState,
  profile: MartialArtsProfile
): LifeState['martialArts'] {
  const enrolled = Object.values(profile.enrolledDisciplines).filter(
    (d): d is EnrolledDisciplineState => Boolean(d)
  );
  if (enrolled.length === 0) return life.martialArts;
  enrolled.sort((a, b) => b.beltIndex - a.beltIndex || b.sessionsTrained - a.sessionsTrained);
  const top = enrolled[0];
  const spec = getMartialDisciplineSpec(top.id);
  return {
    styleId: top.id,
    styleName: spec.name,
    beltIndex: top.beltIndex,
    tournamentsWon: profile.tournamentsWon,
  };
}

function appendMartialLog(
  life: LifeState,
  text: LocalizedText,
  tone: 'positive' | 'negative' | 'neutral' | 'milestone',
  icon: LifeState['logs'][number]['icon'],
  amountUsd?: number
): LifeState {
  return {
    ...life,
    logs: [
      ...life.logs,
      {
        id: makeId('ma'),
        age: life.age,
        text,
        tone,
        icon,
        amountUsd,
      },
    ],
  };
}

export function getDisciplineTuitionUsd(life: LifeState, disciplineId: MartialDisciplineId): number {
  const spec = getMartialDisciplineSpec(disciplineId);
  return life.countryCode === 'VN' ? Math.round(spec.tuitionUsd * 0.55) : spec.tuitionUsd;
}

export function getDisciplineSessionFeeUsd(
  life: LifeState,
  disciplineId: MartialDisciplineId
): number {
  const spec = getMartialDisciplineSpec(disciplineId);
  return life.countryCode === 'VN' ? Math.round(spec.sessionFeeUsd * 0.55) : spec.sessionFeeUsd;
}

/**
 * Enroll in any of the 8 global martial arts disciplines in ANY country (Age 5+).
 */
export function enrollMartialDiscipline(
  life: LifeState,
  disciplineId: MartialDisciplineId
): MartialActionResult {
  const spec = getMartialDisciplineSpec(disciplineId);
  if (life.age < 5) {
    return {
      life,
      message: {
        en: 'Martial arts enrollment opens at age 5.',
        vi: 'Ghi danh học võ bắt đầu từ 5 tuổi.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const profile = ensureMartialArtsProfile(life);
  if (profile.enrolledDisciplines[disciplineId]) {
    return {
      life,
      message: {
        en: `You are already enrolled in ${spec.name.en}.`,
        vi: `Bạn đã ghi danh môn ${spec.name.vi} rồi.`,
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const tuitionUsd = getDisciplineTuitionUsd(life, disciplineId);
  if (life.cash < tuitionUsd) {
    return {
      life,
      message: {
        en: `Insufficient funds to enroll in ${spec.name.en}.`,
        vi: `Chưa đủ tiền để ghi danh môn ${spec.name.vi}.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const nextProfile: MartialArtsProfile = {
    ...profile,
    enrolledDisciplines: {
      ...profile.enrolledDisciplines,
      [disciplineId]: {
        id: disciplineId,
        beltIndex: 0,
        sessionsTrained: 0,
        trainedThisYear: false,
      },
    },
  };

  const msg: LocalizedText = {
    en: `Enrolled in ${spec.name.en} (${spec.belts[0].en}). You can now train to build Max HP and ATK.`,
    vi: `Đã ghi danh môn ${spec.name.vi} (${spec.belts[0].vi}). Bạn có thể tập luyện để tăng Máu Tối đa và Sức Tấn công.`,
  };

  let nextLife: LifeState = {
    ...life,
    cash: life.cash - tuitionUsd,
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 3)
      ),
    },
    martialArtsProfile: nextProfile,
    martialArts: syncLegacyMartialArtsSummary(life, nextProfile),
  };
  nextLife = appendMartialLog(nextLife, msg, 'positive', spec.icon, -tuitionUsd);

  return {
    life: nextLife,
    message: msg,
    tone: 'positive',
    sound: 'positive',
    cashDeltaUsd: -tuitionUsd,
  };
}

/**
 * Train an enrolled discipline:
 * - Capped at 1 session per discipline/year AND 2 total sessions/year across all disciplines.
 * - Permanently increases combatMaxHp (+8..+11) and combatAttack (+1.2..+1.8).
 * - One-time belt promotion bonus (+14 Max HP, +2.0 ATK) every 2 sessions up to Belt Index 5.
 * - NEVER grants Defense.
 */
export function trainMartialDiscipline(
  life: LifeState,
  disciplineId: MartialDisciplineId,
  rng = Math.random
): MartialActionResult {
  const spec = getMartialDisciplineSpec(disciplineId);
  if (life.age < 5) {
    return {
      life,
      message: {
        en: 'Dojo training starts at age 5.',
        vi: 'Võ đường nhận học viên từ 5 tuổi.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const profile = ensureMartialArtsProfile(life);
  const enrolled = profile.enrolledDisciplines[disciplineId];
  if (!enrolled) {
    return {
      life,
      message: {
        en: `Enroll in ${spec.name.en} first before attending training sessions.`,
        vi: `Hãy ghi danh môn ${spec.name.vi} trước khi tham gia tập luyện.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  if (profile.tournamentYearlyTrainedCount >= MAX_ANNUAL_MA_TRAININGS) {
    return {
      life,
      message: {
        en: `Annual training limit reached (${MAX_ANNUAL_MA_TRAININGS}/${MAX_ANNUAL_MA_TRAININGS} sessions this year). Age up to train again.`,
        vi: `Đã đạt giới hạn tập võ trong năm (${MAX_ANNUAL_MA_TRAININGS}/${MAX_ANNUAL_MA_TRAININGS} buổi). Hãy qua năm mới để tiếp tục rèn luyện.`,
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  if (enrolled.trainedThisYear) {
    return {
      life,
      message: {
        en: `You already completed your annual ${spec.name.en} session. Train another enrolled discipline or age up.`,
        vi: `Bạn đã hoàn thành buổi tập ${spec.name.vi} trong năm nay. Hãy tập môn võ khác hoặc sang năm mới.`,
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const feeUsd = getDisciplineSessionFeeUsd(life, disciplineId);
  if (life.cash < feeUsd) {
    return {
      life,
      message: {
        en: `Insufficient funds for ${spec.name.en} training.`,
        vi: `Chưa đủ tiền đóng học phí buổi tập ${spec.name.vi}.`,
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const baseHpGain = Math.round(
    ANNUAL_TRAIN_HP_MIN + rng() * (ANNUAL_TRAIN_HP_MAX - ANNUAL_TRAIN_HP_MIN)
  );
  const baseAtkGain = Number(
    (ANNUAL_TRAIN_ATK_MIN + rng() * (ANNUAL_TRAIN_ATK_MAX - ANNUAL_TRAIN_ATK_MIN)).toFixed(1)
  );

  const nextSessions = enrolled.sessionsTrained + 1;
  const targetBelt = Math.min(
    MAX_BELT_INDEX,
    Math.floor(nextSessions / SESSIONS_PER_BELT_PROMOTION)
  );
  const promoted = targetBelt > enrolled.beltIndex;
  const promoHp = promoted ? BELT_PROMOTION_HP_BONUS : 0;
  const promoAtk = promoted ? BELT_PROMOTION_ATK_BONUS : 0;

  const totalHpGain = baseHpGain + promoHp;
  const totalAtkGain = Number((baseAtkGain + promoAtk).toFixed(1));

  const updatedDiscipline: EnrolledDisciplineState = {
    ...enrolled,
    beltIndex: promoted ? targetBelt : enrolled.beltIndex,
    sessionsTrained: nextSessions,
    trainedThisYear: true,
  };

  const nextProfile: MartialArtsProfile = {
    ...profile,
    enrolledDisciplines: {
      ...profile.enrolledDisciplines,
      [disciplineId]: updatedDiscipline,
    },
    combatMaxHp: profile.combatMaxHp + totalHpGain,
    combatAttack: Number((profile.combatAttack + totalAtkGain).toFixed(1)),
    tournamentYearlyTrainedCount: profile.tournamentYearlyTrainedCount + 1,
  };

  const beltLabel = spec.belts[updatedDiscipline.beltIndex];
  const msg: LocalizedText = promoted
    ? {
        en: `${spec.name.en} Belt Promotion! Achieved ${beltLabel.en}. Permanently gained +${totalHpGain} Max HP and +${totalAtkGain.toFixed(1)} ATK.`,
        vi: `Thăng đai ${spec.name.vi}! Đạt đẳng cấp ${beltLabel.vi}. Tăng vĩnh viễn +${totalHpGain} Máu Tối đa và +${totalAtkGain.toFixed(1)} Sức Tấn công.`,
      }
    : {
        en: `Completed ${spec.name.en} conditioning (${beltLabel.en}). Permanently gained +${totalHpGain} Max HP and +${totalAtkGain.toFixed(1)} ATK.`,
        vi: `Hoàn thành buổi tập ${spec.name.vi} (${beltLabel.vi}). Tăng vĩnh viễn +${totalHpGain} Máu Tối đa và +${totalAtkGain.toFixed(1)} Sức Tấn công.`,
      };

  let nextLife: LifeState = {
    ...life,
    cash: life.cash - feeUsd,
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + 4),
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 3)
      ),
    },
    athleticism: clampStat((life.athleticism ?? 35) + 4),
    martialArtsProfile: nextProfile,
    martialArts: syncLegacyMartialArtsSummary(life, nextProfile),
    actedThisYear: {
      ...life.actedThisYear,
      martialTrain: nextProfile.tournamentYearlyTrainedCount >= MAX_ANNUAL_MA_TRAININGS,
    },
  };
  nextLife = appendMartialLog(
    nextLife,
    msg,
    promoted ? 'milestone' : 'positive',
    spec.icon,
    -feeUsd
  );

  return {
    life: nextLife,
    message: msg,
    tone: promoted ? 'milestone' : 'positive',
    sound: 'positive',
    cashDeltaUsd: -feeUsd,
    promotedBeltLabel: promoted ? beltLabel : undefined,
    hpGain: totalHpGain,
    atkGain: totalAtkGain,
  };
}

export function getMartialTournamentGate(
  life: LifeState,
  requestedTier: TournamentTierId = 'town'
): MartialTournamentGate {
  const profile = ensureMartialArtsProfile(life);
  const enrolledCount = Object.keys(profile.enrolledDisciplines).length;
  const alreadyEnteredThisYear =
    profile.competedThisYear ||
    Boolean(life.actedThisYear?.martialTourney) ||
    getYearlyActionCount(life, 'martial_tournament') >= 1;

  if (life.age < 5) {
    return {
      eligible: false,
      alreadyEnteredThisYear,
      tier: requestedTier,
      enrolledCount,
      reason: {
        en: 'Martial arts tournaments open at age 5.',
        vi: 'Giải đấu võ thuật mở đăng ký từ 5 tuổi trở lên.',
      },
    };
  }

  if (enrolledCount === 0) {
    return {
      eligible: false,
      alreadyEnteredThisYear,
      tier: requestedTier,
      enrolledCount,
      reason: {
        en: 'Enroll in at least one martial arts discipline before entering a tournament.',
        vi: 'Hãy ghi danh ít nhất một môn võ trước khi tham dự giải đấu.',
      },
    };
  }

  if (alreadyEnteredThisYear) {
    return {
      eligible: false,
      alreadyEnteredThisYear: true,
      tier: requestedTier,
      enrolledCount,
      reason: {
        en: 'Completed this year: You may enter at most 1 martial arts tournament per calendar year.',
        vi: 'Đã thi đấu trong năm nay: Chỉ được tham dự tối đa 1 giải võ thuật mỗi năm.',
      },
    };
  }

  return {
    eligible: true,
    alreadyEnteredThisYear: false,
    tier: requestedTier,
    enrolledCount,
  };
}

/**
 * Resolve the completion of a 3-opponent tournament gauntlet (win or loss).
 * - Winning Town/Province/National credits exact prizeUsd and prepares qualification for nextTier.
 * - Winning Global credits $200,000 USD, +25% Popularity/Fame, increments worldTitlesWon, and clears pending tier.
 * - Losing any round strictly resets ladder qualification back to Tier 1 (Town).
 */
export function resolveMartialTournamentRun(
  life: LifeState,
  tier: TournamentTierId,
  won: boolean,
  roundsCleared: number
): MartialActionResult {
  const profile = ensureMartialArtsProfile(life);
  const tierSpec = getTournamentTierSpec(tier);
  const nextTier = won ? getNextTournamentTier(tier) : null;
  const wonGlobal = won && tier === 'global';

  const prizeUsd = won ? tierSpec.prizeUsd : 0;

  const nextProfile: MartialArtsProfile = {
    ...profile,
    competedThisYear: true,
    // Qualification is finalized when player accepts victory modal (or cleared immediately on loss/global win)
    pendingTournamentTier: won && !wonGlobal ? profile.pendingTournamentTier : null,
    pendingInviteTier: null,
    tournamentsWon: profile.tournamentsWon + (won ? 1 : 0),
    worldTitlesWon: profile.worldTitlesWon + (wonGlobal ? 1 : 0),
  };

  let nextLife: LifeState = {
    ...life,
    cash: life.cash + prizeUsd,
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness +
          (won ? applyLooksScaledHappinessDelta(life.stats.looks, wonGlobal ? 24 : 12) : -6)
      ),
      health: clampStat(life.stats.health + (won ? -3 : -8)),
    },
    athleticism: clampStat((life.athleticism ?? 35) + (won ? 6 : 2)),
    popularity: wonGlobal
      ? clampStat((life.popularity ?? 0) + 25)
      : life.popularity !== undefined
      ? clampStat(life.popularity + (won ? 4 : 0))
      : life.popularity,
    fame: wonGlobal
      ? {
          ...life.fame,
          level: clampStat((life.fame?.level ?? 0) + 25),
          fans: (life.fame?.fans ?? 0) + 500_000,
          category: life.fame?.category === 'none' ? 'athlete' : life.fame?.category ?? 'athlete',
        }
      : life.fame,
    martialArtsProfile: nextProfile,
    martialArts: syncLegacyMartialArtsSummary(life, nextProfile),
    actedThisYear: {
      ...life.actedThisYear,
      martialTourney: true,
    },
    yearlyActionCounts: withIncrementedYearlyAction(life, 'martial_tournament'),
  };

  const msg: LocalizedText = wonGlobal
    ? {
        en: `GLOBAL CHAMPION! You conquered all three opponents in the ${tierSpec.name.en}, claiming the world title and +25% global Fame!`,
        vi: `VÔ ĐỊCH TOÀN CẦU! Bạn đã đánh bại cả 3 đối thủ tại ${tierSpec.name.vi}, giành ngôi vương thế giới và +25% Danh tiếng toàn cầu!`,
      }
    : won
    ? {
        en: `Victory at the ${tierSpec.name.en}! You defeated all 3 opponents and qualified for the ${getTournamentTierSpec(nextTier!).name.en} next year.`,
        vi: `Vô địch ${tierSpec.name.vi}! Bạn đã toàn thắng 3 trận và giành quyền tham dự ${getTournamentTierSpec(nextTier!).name.vi} vào năm sau.`,
      }
    : {
        en: `Eliminated in Round ${Math.min(3, Math.max(1, roundsCleared + 1))} of the ${tierSpec.name.en}. Tournament qualification has reset to the Local / Town tier.`,
        vi: `Bạn dừng bước tại Vòng ${Math.min(3, Math.max(1, roundsCleared + 1))} của ${tierSpec.name.vi}. Tiến trình giải đấu đã quay lại Cấp Thị trấn.`,
      };

  nextLife = appendMartialLog(
    nextLife,
    msg,
    wonGlobal ? 'milestone' : won ? 'positive' : 'negative',
    tierSpec.icon,
    prizeUsd > 0 ? prizeUsd : undefined
  );

  return {
    life: nextLife,
    message: msg,
    tone: wonGlobal ? 'milestone' : won ? 'positive' : 'negative',
    sound: won ? 'positive' : 'negative',
    cashDeltaUsd: prizeUsd,
    nextQualifiedTier: nextTier,
    wonGlobalChampionship: wonGlobal,
  };
}

/**
 * Called when the player clicks the single "Accept" ("Chấp nhận") button on the Tier 1–3 Victory Modal.
 */
export function acceptTournamentQualification(
  life: LifeState,
  nextTier: TournamentTierId
): LifeState {
  const profile = ensureMartialArtsProfile(life);
  return {
    ...life,
    martialArtsProfile: {
      ...profile,
      pendingTournamentTier: nextTier,
    },
  };
}

/**
 * Called when the player declines the Next-Year Tournament Invitation Pop-up.
 * Immediately resets qualification strictly back to Tier 1 (Town).
 */
export function declineTournamentInvitation(life: LifeState): MartialActionResult {
  const profile = ensureMartialArtsProfile(life);
  const declinedTier = profile.pendingInviteTier ?? profile.pendingTournamentTier;
  const declinedName = declinedTier
    ? getTournamentTierSpec(declinedTier).name
    : { en: 'the higher-tier tournament', vi: 'giải đấu cấp cao hơn' };

  const nextProfile: MartialArtsProfile = {
    ...profile,
    pendingTournamentTier: null,
    pendingInviteTier: null,
  };

  const msg: LocalizedText = {
    en: `Declined the invitation to the ${declinedName.en}. Your tournament qualification has reset to the Local / Town tier.`,
    vi: `Bạn đã từ chối lời mời tham dự ${declinedName.vi}. Tiến trình giải đấu đã quay lại Cấp Thị trấn.`,
  };

  let nextLife: LifeState = {
    ...life,
    martialArtsProfile: nextProfile,
  };
  nextLife = appendMartialLog(nextLife, msg, 'neutral', 'martialArts');

  return {
    life: nextLife,
    message: msg,
    tone: 'neutral',
    sound: 'click',
    outcomeFeedback: 'disappointed',
    missedGoodChance: true,
    disappointmentKind: 'missed_chance',
    title: declinedName,
  };
}

/**
 * Called during Age Up to reset annual training/tournament limits and promote
 * pendingTournamentTier into pendingInviteTier so the Next-Year Invitation modal fires.
 */
export function tickMartialArtsYear(life: LifeState): {
  profile: MartialArtsProfile;
  inviteTier: TournamentTierId | null;
} {
  const profile = ensureMartialArtsProfile(life);
  const resetDisciplines: Partial<Record<MartialDisciplineId, EnrolledDisciplineState>> = {};
  for (const [key, val] of Object.entries(profile.enrolledDisciplines)) {
    if (val) {
      resetDisciplines[key as MartialDisciplineId] = {
        ...val,
        trainedThisYear: false,
      };
    }
  }

  // If player accepted next-tier qualification last year, trigger the invitation this year
  // (Only when alive, not in prison, and not captured in mutant containment)
  const canReceiveInvite =
    life.prisonYearsLeft <= 0 && !life.mutant?.containmentCaptured && !life.godhood?.active;
  const inviteTier = canReceiveInvite ? profile.pendingTournamentTier : null;

  const nextProfile: MartialArtsProfile = {
    ...profile,
    enrolledDisciplines: resetDisciplines,
    tournamentYearlyTrainedCount: 0,
    competedThisYear: false,
    pendingTournamentTier: canReceiveInvite ? null : profile.pendingTournamentTier,
    pendingInviteTier: inviteTier,
  };

  return { profile: nextProfile, inviteTier };
}

export const MARTIAL_GUARD_COOLDOWN_MS = 3000;

export interface TrainAndAcceptResult {
  life: LifeState;
  hpGain: number;
  atkGain: number;
  sessionsCompleted: number;
  promotedBelts: LocalizedText[];
  trainedDisciplines: LocalizedText[];
  message: LocalizedText;
}

/**
 * Called when the player clicks "Train & Accept" ("Tập luyện & Chấp nhận") on the
 * Next-Year Tournament Invitation modal after winning last year's tier.
 * Executes a federation-sponsored pre-tournament conditioning camp (up to 2 sessions
 * across enrolled disciplines) to permanently boost Max HP and ATK BEFORE immediately
 * entering the invited tournament tier.
 */
export function trainAndAcceptTournamentInvitation(
  life: LifeState,
  tier: TournamentTierId,
  rng: () => number = Math.random
): TrainAndAcceptResult {
  const profile = ensureMartialArtsProfile(life);
  const tierSpec = getTournamentTierSpec(tier);

  const nextEnrolled: Partial<Record<MartialDisciplineId, EnrolledDisciplineState>> = {
    ...profile.enrolledDisciplines,
  };

  let enrolledIds = Object.keys(nextEnrolled) as MartialDisciplineId[];
  if (enrolledIds.length === 0) {
    nextEnrolled.vovinam = {
      id: 'vovinam',
      beltIndex: 0,
      sessionsTrained: 0,
      trainedThisYear: false,
    };
    enrolledIds = ['vovinam'];
  }

  // Up to 2 pre-tournament camp sessions (guaranteed at least 1 if remaining annual cap was used)
  const sessionsToRun = Math.max(
    1,
    Math.min(MAX_ANNUAL_MA_TRAININGS, MAX_ANNUAL_MA_TRAININGS - profile.tournamentYearlyTrainedCount)
  );

  // Pick untrained enrolled disciplines first; if only 1 discipline is enrolled, run both camp sessions on it
  const untrainedIds = enrolledIds.filter((id) => !nextEnrolled[id]?.trainedThisYear);
  const targetDisciplineIds: MartialDisciplineId[] = [];
  for (let i = 0; i < sessionsToRun; i++) {
    const pick =
      untrainedIds[i] ??
      enrolledIds[i % enrolledIds.length] ??
      'vovinam';
    targetDisciplineIds.push(pick);
  }

  let totalHpGain = 0;
  let totalAtkGain = 0;
  const promotedBelts: LocalizedText[] = [];
  const trainedDisciplines: LocalizedText[] = [];

  for (const disciplineId of targetDisciplineIds) {
    const current = nextEnrolled[disciplineId]!;
    const spec = getMartialDisciplineSpec(disciplineId);
    const baseHp =
      ANNUAL_TRAIN_HP_MIN +
      Math.floor(rng() * (ANNUAL_TRAIN_HP_MAX - ANNUAL_TRAIN_HP_MIN + 1));
    const baseAtk = Number(
      (
        ANNUAL_TRAIN_ATK_MIN +
        rng() * (ANNUAL_TRAIN_ATK_MAX - ANNUAL_TRAIN_ATK_MIN)
      ).toFixed(1)
    );

    const nextSessions = current.sessionsTrained + 1;
    const targetBelt = Math.min(
      MAX_BELT_INDEX,
      Math.floor(nextSessions / SESSIONS_PER_BELT_PROMOTION)
    );
    const promoted = targetBelt > current.beltIndex;
    const promoHp = promoted ? BELT_PROMOTION_HP_BONUS : 0;
    const promoAtk = promoted ? BELT_PROMOTION_ATK_BONUS : 0;

    totalHpGain += baseHp + promoHp;
    totalAtkGain = Number((totalAtkGain + baseAtk + promoAtk).toFixed(1));

    const updatedEntry: EnrolledDisciplineState = {
      ...current,
      beltIndex: promoted ? targetBelt : current.beltIndex,
      sessionsTrained: nextSessions,
      trainedThisYear: true,
    };
    nextEnrolled[disciplineId] = updatedEntry;

    if (!trainedDisciplines.some((d) => d.en === spec.name.en)) {
      trainedDisciplines.push(spec.name);
    }
    if (promoted) {
      promotedBelts.push(spec.belts[updatedEntry.beltIndex]);
    }
  }

  const nextProfile: MartialArtsProfile = {
    ...profile,
    enrolledDisciplines: nextEnrolled,
    combatMaxHp: profile.combatMaxHp + totalHpGain,
    combatAttack: Number((profile.combatAttack + totalAtkGain).toFixed(1)),
    tournamentYearlyTrainedCount: Math.min(
      MAX_ANNUAL_MA_TRAININGS,
      profile.tournamentYearlyTrainedCount + targetDisciplineIds.length
    ),
    pendingTournamentTier: null,
    pendingInviteTier: null,
  };

  const msg: LocalizedText = {
    en: `Completed intensive pre-tournament camp for the ${tierSpec.name.en}! Permanently gained +${totalHpGain} Max HP and +${totalAtkGain.toFixed(1)} ATK before stepping onto the mat.`,
    vi: `Hoàn tất khóa tập huấn trước ${tierSpec.name.vi}! Tăng vĩnh viễn +${totalHpGain} Máu Tối đa và +${totalAtkGain.toFixed(1)} Sức Tấn công trước khi bước lên sàn đấu.`,
  };

  let nextLife: LifeState = {
    ...life,
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + 4),
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 4)
      ),
    },
    athleticism: clampStat((life.athleticism ?? 35) + 5),
    martialArtsProfile: nextProfile,
    martialArts: syncLegacyMartialArtsSummary(life, nextProfile),
    actedThisYear: {
      ...life.actedThisYear,
      martialTrain: nextProfile.tournamentYearlyTrainedCount >= MAX_ANNUAL_MA_TRAININGS,
    },
  };
  nextLife = appendMartialLog(nextLife, msg, 'positive', tierSpec.icon);

  return {
    life: nextLife,
    hpGain: totalHpGain,
    atkGain: totalAtkGain,
    sessionsCompleted: targetDisciplineIds.length,
    promotedBelts,
    trainedDisciplines,
    message: msg,
  };
}

