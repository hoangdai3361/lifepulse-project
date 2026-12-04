import { COUNTRIES } from '../data/i18n';
import type {
  ActionIconName,
  DiplomaticRelation,
  DiplomaticStatus,
  LifeState,
  LocalizedText,
  LogEntry,
  PresidencyState,
} from '../types';
import { clampStat } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface PoliticsActionOutcome {
  life: LifeState;
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'death';
  cashDeltaPersonal?: number;
  icon?: ActionIconName;
}

export interface PresidencyYearResult {
  presidency: PresidencyState | null;
  ousted: boolean;
  imprisonedYears: number;
  healthDelta: number;
  diedCause?: LocalizedText;
  logs: Array<{
    text: LocalizedText;
    tone: LogEntry['tone'];
    icon?: ActionIconName;
    amountUsd?: number;
  }>;
}

function getInitialGdpUsd(countryCode: string): number {
  switch (countryCode) {
    case 'US':
      return 27_000_000_000_000; // $27 trillion
    case 'JP':
      return 4_200_000_000_000; // $4.2 trillion
    case 'UK':
      return 3_400_000_000_000; // $3.4 trillion
    case 'KR':
      return 1_750_000_000_000; // $1.75 trillion
    case 'VN':
    default:
      return 450_000_000_000; // $450 billion
  }
}

export function buildInitialDiplomacy(ownCode: string): Record<string, DiplomaticRelation> {
  const map: Record<string, DiplomaticRelation> = {};
  for (const c of COUNTRIES) {
    if (c.code === ownCode) continue;
    const baseScore =
      (ownCode === 'US' && (c.code === 'UK' || c.code === 'JP' || c.code === 'KR')) ||
      (c.code === 'US' && (ownCode === 'UK' || ownCode === 'JP' || ownCode === 'KR'))
        ? 72
        : 55;
    map[c.code] = {
      countryCode: c.code,
      status: baseScore >= 70 ? 'friendly' : 'neutral',
      score: baseScore,
    };
  }
  return map;
}

export function getEffectiveDiplomacy(p: PresidencyState): Record<string, DiplomaticRelation> {
  const fallback = buildInitialDiplomacy(p.countryCode);
  if (!p.diplomacy) return fallback;
  const merged: Record<string, DiplomaticRelation> = { ...fallback };
  for (const code of Object.keys(fallback)) {
    if (p.diplomacy[code]) {
      merged[code] = p.diplomacy[code];
    }
  }
  return merged;
}

function statusFromScore(score: number, currentStatus: DiplomaticStatus): DiplomaticStatus {
  if (currentStatus === 'at_war') return 'at_war';
  if (score >= 82) return 'allied';
  if (score >= 65) return 'friendly';
  if (score >= 38) return 'neutral';
  return 'sanctioned';
}

export function createInitialPresidency(life: LifeState): PresidencyState {
  return {
    countryCode: life.countryCode,
    termStartAge: life.age,
    taxRatePct: 24,
    budgets: {
      healthcare: 25,
      education: 25,
      military: 25,
      infrastructure: 25,
    },
    publicApproval: 64,
    gdpUsd: getInitialGdpUsd(life.countryCode),
    gdpGrowthPct: 3.4,
    activeWar: null,
    warsWon: 0,
    warsLost: 0,
    embezzledTotalUsd: 0,
    yearlyActionsUsed: 0,
    diplomacy: buildInitialDiplomacy(life.countryCode),
    defconLevel: 5,
  };
}

export function updatePresidentialPolicy(
  life: LifeState,
  patch: Partial<{
    taxRatePct: number;
    budgets: Partial<PresidencyState['budgets']>;
  }>
): LifeState {
  if (!life.presidency) return life;
  const p = life.presidency;
  const nextTax =
    typeof patch.taxRatePct === 'number'
      ? Math.max(10, Math.min(55, Math.round(patch.taxRatePct)))
      : p.taxRatePct;
  const nextBudgets = patch.budgets
    ? {
        healthcare: Math.max(5, Math.min(55, Math.round(patch.budgets.healthcare ?? p.budgets.healthcare))),
        education: Math.max(5, Math.min(55, Math.round(patch.budgets.education ?? p.budgets.education))),
        military: Math.max(5, Math.min(55, Math.round(patch.budgets.military ?? p.budgets.military))),
        infrastructure: Math.max(5, Math.min(55, Math.round(patch.budgets.infrastructure ?? p.budgets.infrastructure))),
      }
    : p.budgets;

  return {
    ...life,
    presidency: {
      ...p,
      taxRatePct: nextTax,
      budgets: nextBudgets,
    },
  };
}

export type PresidentialActionId = 'pressConference' | 'decree' | 'embezzle';

export function runPresidentialAction(
  life: LifeState,
  action: PresidentialActionId,
  rng = Math.random
): PoliticsActionOutcome {
  const p = life.presidency;
  if (!p || !life.career?.isPresident || life.career.retired) {
    return {
      life,
      message: { en: 'Requires active Head of State office.', vi: 'Cần đang giữ chức Nguyên thủ Quốc gia.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (p.yearlyActionsUsed >= 3) {
    return {
      life,
      message: {
        en: 'Cabinet schedule is full this year (3/3 actions used). Age up to continue.',
        vi: 'Lịch trình Phủ Tổng thống đã kín năm nay (3/3 lượt). Hãy sang tuổi mới!',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const nextP: PresidencyState = {
    ...p,
    yearlyActionsUsed: p.yearlyActionsUsed + 1,
  };

  if (action === 'pressConference') {
    const boost = 5 + Math.floor(rng() * 7);
    nextP.publicApproval = clampStat(p.publicApproval + boost);
    return {
      life: {
        ...life,
        presidency: nextP,
        stats: {
          ...life.stats,
          happiness: clampStat(
            life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 3)
          ),
        },
      },
      message: {
        en: `Addressed the nation cleanly! Public Approval rose +${boost}%.`,
        vi: `Họp báo toàn quốc thành công rực rỡ! Tín nhiệm dân chúng tăng +${boost}%.`,
      },
      tone: 'positive',
      sound: 'positive',
      icon: 'campaign',
    };
  }

  if (action === 'decree') {
    const boom = rng() < 0.65;
    if (boom) {
      nextP.gdpUsd = Math.round(p.gdpUsd * 1.028);
      nextP.publicApproval = clampStat(p.publicApproval - 4);
      return {
        life: {
          ...life,
          karma: clampStat(life.karma - 4),
          presidency: nextP,
        },
        message: {
          en: 'Passed sweeping economic decree! GDP jumped +2.8%, though critics grumbled (-4% Approval).',
          vi: 'Ban hành sắc lệnh cải cách khẩn cấp! GDP tăng +2.8% nhưng vấp phải một số ý kiến trái chiều.',
        },
        tone: 'milestone',
        sound: 'positive',
        icon: 'decree',
      };
    }
    nextP.publicApproval = clampStat(p.publicApproval - 11);
    return {
      life: {
        ...life,
        karma: clampStat(life.karma - 6),
        presidency: nextP,
        stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 4) },
      },
      message: {
        en: 'Controversial decree sparked nationwide protests (-11% Approval).',
        vi: 'Sắc lệnh gây tranh cãi làm bùng phát làn sóng phản đối (-11% Tín nhiệm).',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'decree',
    };
  }

  // Embezzle State Funds
  const baseHaul = Math.round(Math.min(12_000_000, Math.max(450_000, p.gdpUsd * 0.0000012)));
  const caught = rng() < 0.28 + Math.min(0.35, p.embezzledTotalUsd / 20_000_000);
  if (caught) {
    return {
      life: {
        ...life,
        karma: clampStat(life.karma - 25),
        crimesCommitted: life.crimesCommitted + 1,
        prisonYearsLeft: life.prisonYearsLeft + 3,
        formerCareers: life.career ? [...life.formerCareers, life.career.title] : life.formerCareers,
        career: null,
        presidency: null,
        stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 24) },
      },
      message: {
        en: 'SCANDAL! Anti-corruption auditors caught your state embezzlement! Impeached & sentenced to 3 years in prison!',
        vi: 'BÊ BỐI CHẤN ĐỘNG! Thanh tra phát hiện bạn biển thủ công quỹ! Bị phế truất và lĩnh án 3 năm tù!',
      },
      tone: 'crime',
      sound: 'negative',
      icon: 'prison',
    };
  }

  nextP.embezzledTotalUsd += baseHaul;
  nextP.publicApproval = clampStat(p.publicApproval - 8);
  return {
    life: {
      ...life,
      cash: life.cash + baseHaul,
      karma: clampStat(life.karma - 16),
      crimesCommitted: life.crimesCommitted + 1,
      presidency: nextP,
    },
    cashDeltaPersonal: baseHaul,
    message: {
      en: 'Quietly siphoned state reserve funds into offshore accounts!',
      vi: 'Bạn đã âm thầm chuyển một khoản công quỹ vào tài khoản bí mật!',
    },
    tone: 'crime',
    sound: 'positive',
    icon: 'crime',
  };
}

export function declareWar(
  life: LifeState,
  enemyCode: string,
  rng = Math.random
): PoliticsActionOutcome {
  const p = life.presidency;
  if (!p || !life.career?.isPresident || life.career.retired) {
    return {
      life,
      message: { en: 'Only an active Head of State can declare war.', vi: 'Chỉ Nguyên thủ đương nhiệm mới có quyền tuyên chiến.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (p.activeWar) {
    return {
      life,
      message: { en: 'You are already engaged in an active war!', vi: 'Quốc gia đang ở trong tình trạng chiến tranh rồi!' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const enemy = COUNTRIES.find((c) => c.code === enemyCode && c.code !== life.countryCode);
  if (!enemy) {
    return {
      life,
      message: { en: 'Select a valid foreign rival nation.', vi: 'Hãy chọn một quốc gia đối thủ hợp lệ.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const protoBonus = Math.min(20, (life.blackMarket?.militaryPrototypeLevel ?? 0) * 6);
  const totalBudget =
    p.budgets.healthcare + p.budgets.education + p.budgets.military + p.budgets.infrastructure;
  const milShare = p.budgets.military / Math.max(1, totalBudget);
  const myStrength = Math.min(98, Math.max(45, Math.round(45 + milShare * 110 + protoBonus + rng() * 12)));
  const enemyStrength = Math.round(52 + rng() * 34);

  const nextDiplo = getEffectiveDiplomacy(p);
  nextDiplo[enemy.code] = {
    countryCode: enemy.code,
    status: 'at_war',
    score: 5,
  };

  const currentDefcon = p.defconLevel ?? 5;
  const nextDefcon = Math.min(currentDefcon, 3) as 5 | 4 | 3 | 2 | 1;

  const nextP: PresidencyState = {
    ...p,
    publicApproval: clampStat(p.publicApproval - 10),
    diplomacy: nextDiplo,
    defconLevel: nextDefcon,
    activeWar: {
      enemyCode: enemy.code,
      enemyName: enemy.name,
      yearsAtWar: 0,
      militaryStrength: myStrength,
      enemyStrength,
      casualties: 0,
    },
  };

  return {
    life: {
      ...life,
      karma: clampStat(life.karma - 20),
      presidency: nextP,
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 5) },
    },
    message: {
      en: `WAR DECLARED against ${enemy.name.en}! Troops mobilized and DEFCON raised to Level ${nextDefcon}!`,
      vi: `CHÍNH THỨC TUYÊN CHIẾN với ${enemy.name.vi}! Quân đội tổng động viên và DEFCON nâng lên Cấp ${nextDefcon}!`,
    },
    tone: 'crime',
    sound: 'negative',
    icon: 'war',
  };
}

export function negotiatePeace(life: LifeState, rng = Math.random): PoliticsActionOutcome {
  const p = life.presidency;
  if (!p || !p.activeWar) {
    return {
      life,
      message: { en: 'No active war to negotiate.', vi: 'Hiện không có cuộc chiến nào.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const enemyCode = p.activeWar.enemyCode;
  const enemyName = p.activeWar.enemyName;
  const favorable = p.activeWar.militaryStrength >= p.activeWar.enemyStrength || rng() < 0.7;
  const nextDiplo = getEffectiveDiplomacy(p);
  nextDiplo[enemyCode] = {
    countryCode: enemyCode,
    status: 'neutral',
    score: favorable ? 48 : 35,
  };

  const nextP: PresidencyState = {
    ...p,
    activeWar: null,
    diplomacy: nextDiplo,
    defconLevel: 5,
    publicApproval: clampStat(p.publicApproval + (favorable ? 8 : -4)),
  };

  return {
    life: {
      ...life,
      karma: clampStat(life.karma + 6),
      presidency: nextP,
      stats: {
        ...life.stats,
        happiness: clampStat(
          life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 6)
        ),
      },
    },
    message: {
      en: `Signed historic peace treaty ending the war with ${enemyName.en}. DEFCON lowered to 5.`,
      vi: `Đã ký hiệp ước hòa bình chấm dứt chiến tranh với ${enemyName.vi}. DEFCON trở về Cấp 5.`,
    },
    tone: 'positive',
    sound: 'positive',
    icon: 'peace',
  };
}

export type DiplomaticActionId = 'trade_deal' | 'sanctions' | 'cyber_warfare';

export function performDiplomaticAction(
  life: LifeState,
  targetCode: string,
  action: DiplomaticActionId,
  rng = Math.random
): PoliticsActionOutcome {
  const p = life.presidency;
  if (!p || !life.career?.isPresident || life.career.retired) {
    return {
      life,
      message: { en: 'Requires active Head of State office.', vi: 'Cần đang giữ chức Nguyên thủ Quốc gia.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (p.yearlyActionsUsed >= 3) {
    return {
      life,
      message: {
        en: 'Cabinet schedule is full this year (3/3 actions used). Age up to continue.',
        vi: 'Lịch trình Phủ Tổng thống đã kín năm nay (3/3 lượt). Hãy sang tuổi mới!',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const target = COUNTRIES.find((c) => c.code === targetCode && c.code !== life.countryCode);
  if (!target) {
    return {
      life,
      message: { en: 'Select a valid foreign nation.', vi: 'Hãy chọn một quốc gia hợp lệ.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const nextDiplo = getEffectiveDiplomacy(p);
  const rel = nextDiplo[target.code] ?? { countryCode: target.code, status: 'neutral', score: 50 };
  const nextP: PresidencyState = {
    ...p,
    yearlyActionsUsed: p.yearlyActionsUsed + 1,
    diplomacy: nextDiplo,
  };

  if (action === 'trade_deal') {
    if (rel.status === 'at_war') {
      return {
        life,
        message: { en: 'Cannot sign trade deals while at war.', vi: 'Không thể ký hiệp định thương mại khi đang có chiến tranh.' },
        tone: 'negative',
        sound: 'negative',
      };
    }
    const nextScore = clampStat(rel.score + 16);
    nextDiplo[target.code] = {
      countryCode: target.code,
      score: nextScore,
      status: statusFromScore(nextScore, rel.status),
    };
    nextP.gdpUsd = Math.round(p.gdpUsd * 1.022);
    nextP.gdpGrowthPct = Math.round((p.gdpGrowthPct + 0.8) * 10) / 10;
    nextP.publicApproval = clampStat(p.publicApproval + 4);
    nextP.defconLevel = Math.min(5, (p.defconLevel ?? 5) + 1) as 5 | 4 | 3 | 2 | 1;
    return {
      life: { ...life, karma: clampStat(life.karma + 3), presidency: nextP },
      message: {
        en: `Bilateral Trade Deal signed with ${target.name.en}! GDP surged +2.2% and bilateral ties rose to ${nextScore}/100.`,
        vi: `Đã ký Hiệp định Thương mại Song phương với ${target.name.vi}! GDP tăng +2.2% và quan hệ đạt ${nextScore}/100.`,
      },
      tone: 'positive',
      sound: 'positive',
      icon: 'diplomacyMatrix',
    };
  }

  if (action === 'sanctions') {
    const nextScore = clampStat(rel.score - 22);
    nextDiplo[target.code] = {
      countryCode: target.code,
      score: nextScore,
      status: rel.status === 'at_war' ? 'at_war' : 'sanctioned',
    };
    nextP.publicApproval = clampStat(p.publicApproval + 2);
    nextP.gdpUsd = Math.round(p.gdpUsd * 0.994);
    if ((nextP.defconLevel ?? 5) > 3) {
      nextP.defconLevel = ((nextP.defconLevel ?? 5) - 1) as 5 | 4 | 3 | 2 | 1;
    }
    return {
      life: { ...life, karma: clampStat(life.karma - 4), presidency: nextP },
      message: {
        en: `Sweeping Economic Sanctions & Tariffs imposed on ${target.name.en} (Ties ${nextScore}/100).`,
        vi: `Ban hành Lệnh Trừng phạt Kinh tế & Thuế quan nhắm vào ${target.name.vi} (Quan hệ ${nextScore}/100).`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'sanctions',
    };
  }

  // Covert Cyber-Warfare
  const success = rng() < 0.7;
  const nextScore = clampStat(rel.score - (success ? 18 : 28));
  nextDiplo[target.code] = {
    countryCode: target.code,
    score: nextScore,
    status: statusFromScore(nextScore, rel.status),
  };
  if (success) {
    nextP.gdpUsd = Math.round(p.gdpUsd * 1.015);
    if (nextP.activeWar && nextP.activeWar.enemyCode === target.code) {
      nextP.activeWar = {
        ...nextP.activeWar,
        enemyStrength: clampStat(nextP.activeWar.enemyStrength - 15),
      };
    }
    return {
      life: { ...life, karma: clampStat(life.karma - 9), presidency: nextP },
      message: {
        en: `Covert Cyber-Warfare disrupted ${target.name.en}'s energy & defense grids cleanly!`,
        vi: `Chiến dịch Tác chiến Mạng bí mật đã đánh sập hạ tầng mạng lưới của ${target.name.vi}!`,
      },
      tone: 'milestone',
      sound: 'positive',
      icon: 'cyberWar',
    };
  }

  nextP.publicApproval = clampStat(p.publicApproval - 7);
  nextP.defconLevel = Math.max(2, (p.defconLevel ?? 5) - 1) as 5 | 4 | 3 | 2 | 1;
  return {
    life: { ...life, karma: clampStat(life.karma - 12), presidency: nextP },
    message: {
      en: `Cyber-operation exposed by ${target.name.en}! International backlash lowered approval (-7%) and raised DEFCON ${nextP.defconLevel}.`,
      vi: `Chiến dịch mạng bị ${target.name.vi} phát hiện! Dư luận phản ứng (-7% Tín nhiệm) và DEFCON tăng lên Cấp ${nextP.defconLevel}.`,
    },
    tone: 'negative',
    sound: 'negative',
    icon: 'cyberWar',
  };
}

export function escalateDefconBrinkmanship(
  life: LifeState,
  rng = Math.random
): PoliticsActionOutcome {
  const p = life.presidency;
  if (!p || !life.career?.isPresident || life.career.retired) {
    return {
      life,
      message: { en: 'Requires active Head of State office.', vi: 'Cần đang giữ chức Nguyên thủ Quốc gia.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const current = p.defconLevel ?? 5;
  if (current > 1) {
    const nextLevel = (current - 1) as 5 | 4 | 3 | 2 | 1;
    const nextP: PresidencyState = {
      ...p,
      defconLevel: nextLevel,
      publicApproval: clampStat(p.publicApproval - (nextLevel === 1 ? 6 : 2)),
    };
    return {
      life: {
        ...life,
        stress: clampStat((life.stress ?? 15) + 6),
        presidency: nextP,
      },
      message: {
        en: `Strategic Readiness escalated to DEFCON ${nextLevel}${
          nextLevel === 1 ? ' — Nuclear Triad Armed & Ready!' : '!'
        }`,
        vi: `Báo động Chiến lược nâng lên DEFCON ${nextLevel}${
          nextLevel === 1 ? ' — Bộ ba Răn đe Hạt nhân đã vào vị trí!' : '!'
        }`,
      },
      tone: nextLevel <= 2 ? 'crime' : 'negative',
      sound: 'negative',
      icon: 'defcon',
    };
  }

  // At DEFCON 1: Launch Nuclear Brinkmanship Standoff!
  if (!p.activeWar) {
    // Deterrence standoff forces global concessions
    const nextP: PresidencyState = {
      ...p,
      defconLevel: 3,
      gdpUsd: Math.round(p.gdpUsd * 1.03),
      publicApproval: clampStat(p.publicApproval + 6),
    };
    return {
      life: { ...life, karma: clampStat(life.karma - 15), presidency: nextP },
      message: {
        en: 'NUCLEAR BRINKMANSHIP STANDOFF! Rival powers backed down at the emergency summit—favorable trade concessions secured (DEFCON eased to 3).',
        vi: 'ĐỐI ĐẦU RĂN ĐE HẠT NHÂN! Các cường quốc nhượng bộ tại hội nghị khẩn cấp—đạt thỏa thuận có lợi (DEFCON hạ xuống 3).',
      },
      tone: 'milestone',
      sound: 'positive',
      icon: 'defcon',
    };
  }

  const enemy = p.activeWar;
  const capitulateChance = 0.62 + (life.blackMarket?.militaryPrototypeLevel ?? 0) * 0.05;
  if (rng() < capitulateChance) {
    // Enemy Capitulates immediately!
    const nextDiplo = getEffectiveDiplomacy(p);
    nextDiplo[enemy.enemyCode] = {
      countryCode: enemy.enemyCode,
      status: 'neutral',
      score: 40,
    };
    const nextP: PresidencyState = {
      ...p,
      activeWar: null,
      warsWon: p.warsWon + 1,
      defconLevel: 4,
      diplomacy: nextDiplo,
      gdpUsd: Math.round(p.gdpUsd * 1.045),
      publicApproval: clampStat(p.publicApproval + 14),
    };
    return {
      life: {
        ...life,
        karma: clampStat(life.karma - 18),
        presidency: nextP,
        stats: {
          ...life.stats,
          happiness: clampStat(
            life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 10)
          ),
        },
      },
      message: {
        en: `ULTIMATUM VICTORY! ${enemy.enemyName.en} blinked first under DEFCON 1 pressure and signed unconditional surrender!`,
        vi: `TỐI HẬU THƯ THẮNG LỢI! ${enemy.enemyName.vi} khuất phục trước sức ép DEFCON 1 và ký văn kiện đầu hàng vô điều kiện!`,
      },
      tone: 'milestone',
      sound: 'positive',
      icon: 'defcon',
    };
  }

  // Catastrophic Mutual Retaliation
  const nextP: PresidencyState = {
    ...p,
    activeWar: null,
    warsLost: p.warsLost + 1,
    defconLevel: 5,
    gdpUsd: Math.max(50_000_000_000, Math.round(p.gdpUsd * 0.68)),
    publicApproval: clampStat(p.publicApproval - 35),
  };
  return {
    life: {
      ...life,
      karma: clampStat(life.karma - 40),
      presidency: nextP,
      stats: {
        ...life.stats,
        health: clampStat(life.stats.health - 28),
        happiness: clampStat(life.stats.happiness - 25),
      },
      stress: clampStat((life.stress ?? 15) + 30),
    },
    message: {
      en: `CATASTROPHIC ESCALATION! Tactical exchanges with ${enemy.enemyName.en} devastated both economies (-32% GDP, -35% Approval)!`,
      vi: `LEO THANG THẢM KHỐC! Đụng độ chiến lược với ${enemy.enemyName.vi} tàn phá nặng nề nền kinh tế hai nước (-32% GDP, -35% Tín nhiệm)!`,
    },
    tone: 'crime',
    sound: 'negative',
    icon: 'defcon',
  };
}


export function simulatePresidencyYear(
  life: LifeState,
  rng = Math.random
): PresidencyYearResult {
  const p = life.presidency;
  if (!p) {
    return { presidency: null, ousted: false, imprisonedYears: 0, healthDelta: 0, logs: [] };
  }

  const logs: PresidencyYearResult['logs'] = [];
  const totalBudget =
    p.budgets.healthcare + p.budgets.education + p.budgets.military + p.budgets.infrastructure;
  const healthShare = p.budgets.healthcare / Math.max(1, totalBudget);
  const eduShare = p.budgets.education / Math.max(1, totalBudget);
  const milShare = p.budgets.military / Math.max(1, totalBudget);
  const infraShare = p.budgets.infrastructure / Math.max(1, totalBudget);

  let growthPct =
    1.2 + infraShare * 7.5 + eduShare * 5.0 - Math.max(0, p.taxRatePct - 30) * 0.16;
  growthPct += (rng() - 0.45) * 2.2;

  let approvalDelta =
    (healthShare >= 0.24 ? 2 : -2) +
    (eduShare >= 0.22 ? 1 : -1) +
    (p.taxRatePct > 38 ? -5 : p.taxRatePct < 20 ? 3 : 0) +
    (growthPct >= 3 ? 2 : growthPct < 0 ? -4 : 0);

  let nextWar = p.activeWar ? { ...p.activeWar } : null;
  let warsWon = p.warsWon;
  let warsLost = p.warsLost;
  let healthDelta = 0;
  let diedCause: LocalizedText | undefined;

  if (nextWar) {
    nextWar.yearsAtWar += 1;
    const yearCasualties = 12_000 + Math.floor(rng() * 58_000);
    nextWar.casualties += yearCasualties;
    approvalDelta -= 6;

    // Wartime economic boom vs crash
    if (rng() < 0.45) {
      growthPct += 2.2;
      logs.push({
        text: {
          en: `Wartime defense production boosted GDP during conflict with ${nextWar.enemyName.en}.`,
          vi: `Sản xuất quốc phòng thời chiến thúc đẩy GDP trong cuộc chiến với ${nextWar.enemyName.vi}.`,
        },
        tone: 'neutral',
        icon: 'war',
      });
    } else {
      growthPct -= 3.8;
      logs.push({
        text: {
          en: `War with ${nextWar.enemyName.en} drained supply lines and added ${yearCasualties.toLocaleString('en-US')} casualties.`,
          vi: `Chiến tranh với ${nextWar.enemyName.vi} làm kinh tế lao dốc và gây thêm ${yearCasualties.toLocaleString('en-US')} thương vong.`,
        },
        tone: 'negative',
        icon: 'war',
      });
    }

    // Assassination attempt risk during war
    if (rng() < 0.14) {
      if (rng() < 0.22) {
        healthDelta = -100;
        diedCause = {
          en: 'Assassinated during wartime unrest',
          vi: 'Bị ám sát trong thời kỳ chiến tranh bất ổn',
        };
      } else {
        healthDelta = -18;
        approvalDelta += 5;
        logs.push({
          text: {
            en: 'You narrowly survived a wartime assassination attempt!',
            vi: 'Bạn thoát chết trong gang tấc sau một vụ ám sát thời chiến!',
          },
          tone: 'negative',
          icon: 'war',
        });
      }
    }

    const milSwing = Math.round((milShare - 0.22) * 35 + (rng() * 18 - 8));
    nextWar.militaryStrength = clampStat(nextWar.militaryStrength + milSwing);
    nextWar.enemyStrength = clampStat(nextWar.enemyStrength - Math.round(4 + milShare * 28 + rng() * 10));

    if (nextWar.enemyStrength <= 12) {
      warsWon += 1;
      approvalDelta += 14;
      growthPct += 3.5;
      logs.push({
        text: {
          en: `VICTORY! Your forces secured decisive victory over ${nextWar.enemyName.en}!`,
          vi: `CHIẾN THẮNG! Quân đội đã giành thắng lợi quyết định trước ${nextWar.enemyName.vi}!`,
        },
        tone: 'milestone',
        icon: 'war',
      });
      nextWar = null;
    } else if (nextWar.militaryStrength <= 12) {
      warsLost += 1;
      approvalDelta -= 24;
      growthPct -= 5;
      logs.push({
        text: {
          en: `DEFEAT! Forces retreated from ${nextWar.enemyName.en} in humiliating collapse!`,
          vi: `THẤT BẠI! Quân đội buộc phải rút lui trước ${nextWar.enemyName.vi} trong khủng hoảng!`,
        },
        tone: 'negative',
        icon: 'war',
      });
      nextWar = null;
    }
  }

  const nextApproval = clampStat(p.publicApproval + approvalDelta);
  const roundedGrowth = Math.round(growthPct * 10) / 10;
  const nextGdp = Math.max(10_000_000_000, Math.round(p.gdpUsd * (1 + growthPct / 100)));

  // Impeachment / Coup check if approval collapses
  if (nextApproval < 15 && !diedCause) {
    const coupPrison = p.embezzledTotalUsd > 0 || warsLost > 0 ? 2 : 0;
    logs.push({
      text: {
        en: 'Public approval collapsed below 15%! Parliament voted for immediate impeachment!',
        vi: 'Tín nhiệm dân chúng tụt dưới 15%! Quốc hội bỏ phiếu phế truất bạn ngay lập tức!',
      },
      tone: 'negative',
      icon: 'politics',
    });
    return {
      presidency: null,
      ousted: true,
      imprisonedYears: coupPrison,
      healthDelta,
      logs,
    };
  }

  return {
    presidency: {
      ...p,
      gdpUsd: nextGdp,
      gdpGrowthPct: roundedGrowth,
      publicApproval: nextApproval,
      activeWar: nextWar,
      warsWon,
      warsLost,
      yearlyActionsUsed: 0,
    },
    ousted: false,
    imprisonedYears: 0,
    healthDelta,
    diedCause,
    logs,
  };
}
