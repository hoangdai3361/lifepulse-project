import { getCountrySalary } from '../data/careers';
import {
  getUniformedRankTitle,
  POWER_ABUSE_OPERATIONS,
  UNIFORMED_RANKS,
} from '../data/uniformed';
import type {
  ActionIconName,
  FloatingStatPill,
  LifeState,
  LocalizedText,
  LogEntry,
  UniformedBranch,
} from '../types';
import { clampStat, makeId } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface UniformedActionResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
  icon: ActionIconName;
  title: LocalizedText;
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

export function canJoinMilitary(life: LifeState): boolean {
  return (
    life.age >= 18 &&
    life.prisonYearsLeft === 0 &&
    life.militaryService?.status === 'completed' &&
    (life.militaryService?.performance ?? 0) >= 75
  );
}

export function canJoinPolice(life: LifeState): boolean {
  return (
    life.age >= 18 &&
    life.prisonYearsLeft === 0 &&
    Boolean(life.education?.graduatedPoliceAcademy)
  );
}

export function hasHighLevelOfficerConnections(life: LifeState): boolean {
  if (life.nepo?.isNepoBaby && life.nepo.protectionActive) return true;
  if ((life.uniformed?.commendationMedals ?? 0) >= 1) return true;
  const strongOfficial = life.relationships.some(
    (p) => p.alive && Boolean(p.officialTitle) && p.relationship >= 85
  );
  return strongOfficial;
}

export function enlistMilitaryService(life: LifeState): UniformedActionResult {
  const title: LocalizedText = {
    en: 'Mandatory Military Service',
    vi: 'Nghĩa vụ Quân sự',
  };
  if (life.age < 18 || life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You must be age 18+ and out of prison to enlist in Mandatory Military Service.',
        vi: 'Bạn phải đủ 18 tuổi và không có án tù để đăng ký Nghĩa vụ Quân sự.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'enlist',
      title,
    };
  }
  if (life.militaryService?.status === 'enlisted') {
    return {
      life,
      deltas: [],
      message: {
        en: 'You are already serving your 2-year Mandatory Military Service.',
        vi: 'Bạn đang tại ngũ trong kỳ Nghĩa vụ Quân sự 2 năm.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'enlist',
      title,
    };
  }
  if (life.militaryService?.status === 'completed') {
    return {
      life,
      deltas: [],
      message: {
        en: 'You have already completed your 2-year Mandatory Military Service.',
        vi: 'Bạn đã hoàn thành nghĩa vụ quân sự 2 năm.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'enlist',
      title,
    };
  }

  const basePerf = clampStat(72 + Math.round((life.stats.health - 50) * 0.25));
  const next: LifeState = {
    ...life,
    militaryService: {
      status: 'enlisted',
      yearsServed: 0,
      performance: basePerf,
      completedAtAge: null,
    },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + 5),
    },
  };
  const msg: LocalizedText = {
    en: 'Enlisted for a 2-year Mandatory Military Service term! Maintain ≥75% performance to unlock Military Officer commissions.',
    vi: 'Bạn đã chính thức nhập ngũ Nghĩa vụ Quân sự 2 năm! Duy trì hiệu suất ≥75% để mở khóa ngạch Sĩ quan Quân đội.',
  };
  return {
    life: appendLog(next, msg, 'milestone', 'enlist'),
    deltas: [{ id: makeId('d'), stat: 'health', delta: 5 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'enlist',
    title,
  };
}

export function joinUniformedCareer(
  life: LifeState,
  branch: UniformedBranch
): UniformedActionResult {
  const icon: ActionIconName = branch === 'military' ? 'military' : 'police';
  const title: LocalizedText =
    branch === 'military'
      ? { en: 'Military Officer Commission', vi: 'Bổ nhiệm Sĩ quan Quân đội' }
      : { en: 'Police Officer Commission', vi: 'Bổ nhiệm Sĩ quan Công an' };

  if (life.criminalRecord && life.criminalRecord !== 'none') {
    return {
      life,
      deltas: [],
      message: {
        en:
          life.criminalRecord === 'non_violent'
            ? 'Background check failed due to a criminal record. Expunge your non-violent record ($35K) before enlisting as an officer.'
            : 'Permanently disqualified from Military & Police commissions due to a violent felony record.',
        vi:
          life.criminalRecord === 'non_violent'
            ? 'Trượt thẩm tra lý lịch vì có tiền án. Hãy xóa án tích ($35K) trước khi ứng tuyển sĩ quan.'
            : 'Bị loại vĩnh viễn khỏi ngạch Sĩ quan Quân đội & Công an do tiền án tội phạm bạo lực.',
      },
      tone: 'negative',
      sound: 'negative',
      icon,
      title,
    };
  }

  if (branch === 'military' && !canJoinMilitary(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Blocked: Complete 2-year Mandatory Military Service with ≥75% performance before applying for Military Officer.',
        vi: 'Chưa đủ điều kiện: Cần hoàn thành 2 năm Nghĩa vụ Quân sự với hiệu suất ≥75% để vào ngạch Sĩ quan Quân đội.',
      },
      tone: 'negative',
      sound: 'negative',
      icon,
      title,
    };
  }

  if (branch === 'police' && !canJoinPolice(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Blocked: Graduate from a Police / Security Academy (Age 18 University option) before entering the Police Officer track.',
        vi: 'Chưa đủ điều kiện: Cần tốt nghiệp Học viện Công an / Học viện An ninh để ứng tuyển Sĩ quan Công an.',
      },
      tone: 'negative',
      sound: 'negative',
      icon,
      title,
    };
  }

  const rankSpec = UNIFORMED_RANKS[0]; // Thiếu úy
  const rankTitle = getUniformedRankTitle(0, branch);
  const salary = getCountrySalary(
    { usSalary: rankSpec.usSalary, vnSalary: rankSpec.vnSalary },
    life.countryCode
  );
  const prevCareers =
    life.career && !life.career.retired
      ? [...life.formerCareers, life.career.title]
      : life.formerCareers;

  const enlistHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 8);
  const next: LifeState = {
    ...life,
    formerCareers: prevCareers,
    company: null,
    presidency: null,
    peakSalary: Math.max(life.peakSalary, salary),
    career: {
      trackId: branch === 'military' ? 'uniformed_military' : 'uniformed_police',
      title: rankTitle,
      levelIndex: 0,
      salary,
      performance: 80,
      supervisorApproval: 80,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
      isCeo: false,
      isPresident: false,
    },
    uniformed: {
      branch,
      rankIndex: 0,
      yearsInRank: 0,
      approval: 80,
      inspectionHeat: 0,
      commendationMedals: 0,
      commandPuzzlePassed: false,
      totalAbuseUsd: 0,
      yearlyAbuseUsed: 0,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + enlistHapGain),
    },
  };

  const msg: LocalizedText = {
    en: `Sworn in as ${rankTitle.en}! Climb 12 officer ranks from Second Lieutenant to Four-Star General.`,
    vi: `Chính thức nhận quân hàm ${rankTitle.vi}! Chinh phục lộ trình 12 cấp bậc từ Thiếu úy lên Đại tướng.`,
  };
  return {
    life: appendLog(next, msg, 'milestone', icon, salary),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: enlistHapGain }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon,
    title,
  };
}

export function performUniformedAction(
  life: LifeState,
  action: 'duty' | 'drill',
  rng = Math.random
): UniformedActionResult {
  const icon: ActionIconName = life.uniformed?.branch === 'police' ? 'police' : 'military';
  const title: LocalizedText =
    action === 'duty'
      ? { en: 'Execute Field Duty', vi: 'Thực thi Nhiệm vụ Thực địa' }
      : { en: 'Tactical Staff Drill', vi: 'Diễn tập Tham mưu Tác chiến' };

  if (!life.uniformed || !life.career || life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: { en: 'No active officer commission.', vi: 'Bạn hiện không tại ngũ sĩ quan.' },
      tone: 'neutral',
      sound: 'click',
      icon,
      title,
    };
  }

  const flagKey = `uni_${action}`;
  if (life.actedThisYear[flagKey]) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already completed this command assignment this year.',
        vi: 'Bạn đã hoàn thành nhiệm vụ này trong năm nay rồi.',
      },
      tone: 'neutral',
      sound: 'click',
      icon,
      title,
    };
  }

  const hasCommandStaff = (life.education.licenses ?? []).includes('command_staff');
  const gainApproval = (action === 'duty' ? 14 : 10) + (hasCommandStaff ? 5 : 0);
  const nextApproval = clampStat(life.uniformed.approval + gainApproval);
  const earnedMedal = action === 'duty' && life.uniformed.rankIndex >= 3 && rng() < 0.28;
  const smartsDelta = action === 'drill' ? 3 : 1;
  const healthDelta = action === 'duty' ? -2 : 2;
  const happinessDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    earnedMedal ? 8 : 3
  );

  const next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [flagKey]: true },
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsDelta),
      health: clampStat(life.stats.health + healthDelta),
      happiness: clampStat(life.stats.happiness + happinessDelta),
    },
    uniformed: {
      ...life.uniformed,
      approval: nextApproval,
      commendationMedals: life.uniformed.commendationMedals + (earnedMedal ? 1 : 0),
    },
    career: {
      ...life.career,
      performance: nextApproval,
      supervisorApproval: nextApproval,
    },
  };

  const msg: LocalizedText = earnedMedal
    ? {
        en: `Distinguished service under pressure! Awarded a Commendation Medal (Command Approval: ${nextApproval}%).`,
        vi: `Lập chiến công xuất sắc khi làm nhiệm vụ! Bạn được trao tặng Huân chương Chiến công (Tín nhiệm: ${nextApproval}%).`,
      }
    : action === 'duty'
    ? {
        en: `Completed field assignment cleanly—Command Approval rose to ${nextApproval}%.`,
        vi: `Hoàn thành xuất sắc nhiệm vụ thực địa—Tín nhiệm cấp trên đạt ${nextApproval}%.`,
      }
    : {
        en: `Sharp strategic drill performance—Command Approval reached ${nextApproval}%.`,
        vi: `Diễn tập tham mưu tác chiến xuất sắc—Tín nhiệm cấp trên đạt ${nextApproval}%.`,
      };

  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: smartsDelta },
    { id: makeId('d'), stat: 'happiness', delta: happinessDelta },
    { id: makeId('d'), stat: 'health', delta: healthDelta },
  ];

  return {
    life: appendLog(next, msg, earnedMedal ? 'milestone' : 'positive', icon),
    deltas,
    message: msg,
    tone: earnedMedal ? 'milestone' : 'positive',
    sound: 'positive',
    icon,
    title,
  };
}

export function completeCommandPuzzle(
  life: LifeState,
  passed: boolean
): UniformedActionResult {
  const title: LocalizedText = {
    en: 'Command & Strategy Exam',
    vi: 'Đánh giá Chỉ huy Chiến lược',
  };
  if (!life.uniformed) {
    return {
      life,
      deltas: [],
      message: { en: 'Not an active officer.', vi: 'Bạn không phải sĩ quan tại ngũ.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'commandPuzzle',
      title,
    };
  }
  if (!passed) {
    const next: LifeState = {
      ...life,
      actedThisYear: { ...life.actedThisYear, commandPuzzleAttempt: true },
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 6) },
    };
    const msg: LocalizedText = {
      en: 'A single tactical or legal mistake failed the Senior Colonel Command Exam. Regroup and retry next year.',
      vi: 'Chỉ một sai sót chiến thuật đã khiến bạn trượt bài thi Chỉ huy Thượng tá. Hãy chuẩn bị lại vào năm sau.',
    };
    return {
      life: appendLog(next, msg, 'negative', 'commandPuzzle'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: -6 }],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'commandPuzzle',
      title,
    };
  }

  const puzzleHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 10);
  const next: LifeState = {
    ...life,
    uniformed: {
      ...life.uniformed,
      commandPuzzlePassed: true,
    },
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + 4),
      happiness: clampStat(life.stats.happiness + puzzleHapGain),
    },
  };
  const msg: LocalizedText = {
    en: 'ZERO-MISTAKE PASS! The High Command Board cleared you for Senior Colonel (Thượng tá) promotion!',
    vi: 'XUẤT SẮC 0 SAI SÓT! Hội đồng Tướng lĩnh đã phê duyệt tư cách thăng quân hàm Thượng tá cho bạn!',
  };
  return {
    life: appendLog(next, msg, 'milestone', 'commandPuzzle'),
    deltas: [
      { id: makeId('d'), stat: 'smarts', delta: 4 },
      { id: makeId('d'), stat: 'happiness', delta: puzzleHapGain },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'commandPuzzle',
    title,
  };
}

export function requestUniformedPromotion(life: LifeState): UniformedActionResult {
  const title: LocalizedText = {
    en: 'Officer Rank Promotion',
    vi: 'Xét Thăng Quân Hàm',
  };
  if (!life.uniformed || !life.career || life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: { en: 'No active officer career.', vi: 'Không có quân hàm đang tại ngũ.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'rankInsignia',
      title,
    };
  }

  const curIdx = life.uniformed.rankIndex;
  if (curIdx >= UNIFORMED_RANKS.length - 1) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You already hold the supreme rank of Four-Star General (Đại tướng)!',
        vi: 'Bạn đã đạt đến quân hàm tối cao Đại tướng!',
      },
      tone: 'milestone',
      sound: 'positive',
      icon: 'rankInsignia',
      title,
    };
  }

  const curSpec = UNIFORMED_RANKS[curIdx];
  if (life.uniformed.yearsInRank < curSpec.minYearsRequired) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${curSpec.minYearsRequired} years in current rank (served ${life.uniformed.yearsInRank}/${curSpec.minYearsRequired} yrs).`,
        vi: `Cần tối thiểu ${curSpec.minYearsRequired} năm giữ bậc hiện tại (mới đạt ${life.uniformed.yearsInRank}/${curSpec.minYearsRequired} năm).`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'rankInsignia',
      title,
    };
  }

  if (life.uniformed.approval < 100) {
    return {
      life,
      deltas: [],
      message: {
        en: `Rank promotion requires 100% Command Approval (currently ${life.uniformed.approval}%). Execute Field Duty or Drills!`,
        vi: `Thăng quân hàm yêu cầu 100% Tín nhiệm Cấp trên (hiện đạt ${life.uniformed.approval}%). Hãy thực thi nhiệm vụ!`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'rankInsignia',
      title,
    };
  }

  // SPECIAL PROMOTION BOTTLENECK: Trung tá (index 5) -> Thượng tá (index 6)
  if (curIdx === 5) {
    const passedExam = life.uniformed.commandPuzzlePassed;
    const hasConnections = hasHighLevelOfficerConnections(life);
    if (!passedExam && !hasConnections) {
      return {
        life,
        deltas: [],
        message: {
          en: 'Senior Colonel Gate Locked: Pass the Zero-Mistake Command & Strategy Exam OR hold High-Level Connections (Nepo Baby, ≥85% official bond, or Commendation Medal).',
          vi: 'Cửa ải Thượng tá đang khóa: Cần đậu Bài thi Chỉ huy Chiến lược (0 sai sót) HOẶC có Quan hệ Cấp cao (COCC, thân thiết quan chức ≥85% hoặc Huân chương).',
        },
        tone: 'negative',
        sound: 'negative',
        icon: 'commandPuzzle',
        title,
      };
    }
  }

  const nextIdx = curIdx + 1;
  const nextSpec = UNIFORMED_RANKS[nextIdx];
  const nextTitle = getUniformedRankTitle(nextIdx, life.uniformed.branch);
  const nextSalary = getCountrySalary(
    { usSalary: nextSpec.usSalary, vnSalary: nextSpec.vnSalary },
    life.countryCode
  );

  const promoHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 14);
  const next: LifeState = {
    ...life,
    peakSalary: Math.max(life.peakSalary, nextSalary),
    uniformed: {
      ...life.uniformed,
      rankIndex: nextIdx,
      yearsInRank: 0,
      approval: 75,
    },
    career: {
      ...life.career,
      levelIndex: nextIdx,
      title: nextTitle,
      salary: nextSalary,
      yearsInJob: 0,
      performance: 75,
      supervisorApproval: 75,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + promoHapGain),
    },
  };

  const msg: LocalizedText = {
    en: `Promoted to ${nextTitle.en} (${nextSpec.starsLabel})!`,
    vi: `Chính thức được phong quân hàm ${nextTitle.vi} (${nextSpec.starsLabel})!`,
  };
  return {
    life: appendLog(next, msg, 'milestone', 'rankInsignia', nextSalary),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: promoHapGain }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'rankInsignia',
    title,
  };
}

export function performUniformedPowerAbuse(
  life: LifeState,
  opId: string,
  rng = Math.random
): UniformedActionResult {
  const title: LocalizedText = {
    en: 'Scaled Power Abuse',
    vi: 'Lạm quyền Cấp bậc',
  };
  if (!life.uniformed || life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: { en: 'No active officer rank.', vi: 'Không có quân hàm đang tại ngũ.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'powerAbuse',
      title,
    };
  }
  const op = POWER_ABUSE_OPERATIONS.find((o) => o.id === opId);
  if (!op) {
    return {
      life,
      deltas: [],
      message: { en: 'Operation unavailable.', vi: 'Hành động không hợp lệ.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'powerAbuse',
      title,
    };
  }
  if (life.uniformed.rankIndex < op.minRankIndex) {
    const reqSpec = UNIFORMED_RANKS[op.minRankIndex];
    return {
      life,
      deltas: [],
      message: {
        en: `Unlocks at rank ${reqSpec.title.en}.`,
        vi: `Mở khóa từ quân hàm ${reqSpec.title.vi}.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'powerAbuse',
      title,
    };
  }
  if (life.uniformed.yearlyAbuseUsed >= 2) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already used 2 power-abuse operations this year. Lay low until next year.',
        vi: 'Bạn đã thực hiện đủ 2 phi vụ lạm quyền trong năm nay. Hãy án binh bất động.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'powerAbuse',
      title,
    };
  }

  const rawPayout = Math.round(
    op.minPayoutUsd + rng() * (op.maxPayoutUsd - op.minPayoutUsd)
  );
  const rankBonusScale = 1 + Math.max(0, life.uniformed.rankIndex - op.minRankIndex) * 0.25;
  const payoutUsd = Math.round(rawPayout * rankBonusScale);
  const nextHeat = clampStat(life.uniformed.inspectionHeat + op.heatAdd);

  const next: LifeState = {
    ...life,
    cash: life.cash + payoutUsd,
    karma: clampStat(life.karma - op.karmaLoss),
    uniformed: {
      ...life.uniformed,
      inspectionHeat: nextHeat,
      totalAbuseUsd: life.uniformed.totalAbuseUsd + payoutUsd,
      yearlyAbuseUsed: life.uniformed.yearlyAbuseUsed + 1,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 4)
      ),
    },
  };

  const msg: LocalizedText = {
    en: `${op.title.en} netted a massive illicit payoff! (Inspection Heat: ${nextHeat}%)`,
    vi: `${op.title.vi} thu về khoản tiền khổng lồ! (Rủi ro Thanh tra: ${nextHeat}%)`,
  };
  return {
    life: appendLog(next, msg, 'crime', 'powerAbuse', payoutUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: payoutUsd },
      { id: makeId('d'), stat: 'karma', delta: -op.karmaLoss },
    ],
    message: msg,
    tone: 'crime',
    sound: 'positive',
    icon: 'powerAbuse',
    title: op.title,
  };
}

export function cleanseInspectionHeat(life: LifeState): UniformedActionResult {
  const title: LocalizedText = {
    en: 'Bury Audit Trail',
    vi: 'Dọn dẹp Hồ sơ Thanh tra',
  };
  if (!life.uniformed || life.uniformed.inspectionHeat <= 0) {
    return {
      life,
      deltas: [],
      message: { en: 'Your official record is already clean.', vi: 'Hồ sơ của bạn hiện rất sạch sẽ.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'coverTracks',
      title,
    };
  }
  const feeUsd = Math.max(10_000, Math.round(life.uniformed.totalAbuseUsd * 0.08));
  if (life.cash < feeUsd) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient cash to bribe internal inspectors.',
        vi: 'Không đủ tiền mặt để lót tay thanh tra nội bộ.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'coverTracks',
      title,
    };
  }
  const nextHeat = clampStat(life.uniformed.inspectionHeat - 25);
  const next: LifeState = {
    ...life,
    cash: life.cash - feeUsd,
    uniformed: { ...life.uniformed, inspectionHeat: nextHeat },
  };
  const msg: LocalizedText = {
    en: `Shredded procurement ledgers and silenced witnesses (-25% Inspection Heat → ${nextHeat}%).`,
    vi: `Đã tiêu hủy chứng từ và dàn xếp thanh tra nội bộ (-25% Rủi ro → ${nextHeat}%).`,
  };
  return {
    life: appendLog(next, msg, 'crime', 'coverTracks', -feeUsd),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: -feeUsd }],
    message: msg,
    tone: 'neutral',
    sound: 'positive',
    icon: 'coverTracks',
    title,
  };
}

export function resignUniformedCareer(life: LifeState): UniformedActionResult {
  const title: LocalizedText = { en: 'Honorable Discharge', vi: 'Xuất ngũ / Chuyển ngành' };
  if (!life.uniformed || !life.career) {
    return {
      life,
      deltas: [],
      message: { en: 'No uniformed post to leave.', vi: 'Bạn không giữ quân hàm nào.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'resign',
      title,
    };
  }
  const oldTitle = life.career.title;
  const next: LifeState = {
    ...life,
    formerCareers: [...life.formerCareers, oldTitle],
    career: null,
    uniformed: null,
  };
  const msg: LocalizedText = {
    en: `Completed honorable discharge from ${oldTitle.en}.`,
    vi: `Đã hoàn tất thủ tục xuất ngũ khỏi chức vụ ${oldTitle.vi}.`,
  };
  return {
    life: appendLog(next, msg, 'neutral', 'resign'),
    deltas: [],
    message: msg,
    tone: 'neutral',
    sound: 'click',
    icon: 'resign',
    title,
  };
}

export function processAnnualUniformedTick(
  life: LifeState,
  rng = Math.random
): { life: LifeState; logs: LogEntry[] } {
  const logs: LogEntry[] = [];
  let next = life;

  // 1. Progress Mandatory Military Service (2-year term)
  if (next.militaryService?.status === 'enlisted') {
    const nextYears = next.militaryService.yearsServed + 1;
    const perfGain = next.stats.health >= 60 ? 6 : 2;
    const nextPerf = clampStat(next.militaryService.performance + perfGain);
    if (nextYears >= 2) {
      next = {
        ...next,
        militaryService: {
          status: 'completed',
          yearsServed: 2,
          performance: nextPerf,
          completedAtAge: next.age,
        },
        stats: {
          ...next.stats,
          health: clampStat(next.stats.health + 6),
          happiness: clampStat(
            next.stats.happiness + applyLooksScaledHappinessDelta(next.stats.looks, 6)
          ),
        },
      };
      logs.push({
        id: makeId('log'),
        age: next.age,
        tone: 'milestone',
        icon: 'enlist',
        text: {
          en: `Completed 2-year Mandatory Military Service with ${nextPerf}% performance!${
            nextPerf >= 75 ? ' Military Officer track is now UNLOCKED!' : ''
          }`,
          vi: `Hoàn thành xuất sắc 2 năm Nghĩa vụ Quân sự (Hiệu suất ${nextPerf}%)!${
            nextPerf >= 75 ? ' Đã MỞ KHÓA sự nghiệp Sĩ quan Quân đội!' : ''
          }`,
        },
      });
    } else {
      next = {
        ...next,
        militaryService: {
          ...next.militaryService,
          yearsServed: nextYears,
          performance: nextPerf,
        },
        stats: { ...next.stats, health: clampStat(next.stats.health + 3) },
      };
      logs.push({
        id: makeId('log'),
        age: next.age,
        tone: 'positive',
        icon: 'enlist',
        text: {
          en: `Mandatory Military Service Year 1/2 completed (Performance: ${nextPerf}%).`,
          vi: `Hoàn thành năm 1/2 Nghĩa vụ Quân sự (Hiệu suất: ${nextPerf}%).`,
        },
      });
    }
  }

  // 2. Progress Active Military / Police Officer Tenure & Annual Anti-Corruption Audit
  if (next.uniformed && next.career && next.prisonYearsLeft === 0) {
    const u = {
      ...next.uniformed,
      yearsInRank: next.uniformed.yearsInRank + 1,
      yearlyAbuseUsed: 0,
      inspectionHeat: Math.max(0, next.uniformed.inspectionHeat - 4),
    };
    next = { ...next, uniformed: u };

    if (u.inspectionHeat >= 25) {
      const nepoShield = next.nepo?.protectionActive ? 0.45 : 1.0;
      const commandShield = (next.education.licenses ?? []).includes('command_staff') ? 0.7 : 1.0;
      const auditTriggerChance = ((u.inspectionHeat - 15) / 100) * 0.55 * nepoShield * commandShield;
      if (rng() < auditTriggerChance && next.career) {
        const currentCareer = next.career;
        if (u.inspectionHeat >= 65) {
          // Severe: Dishonorable Discharge + Asset Seizure + Prison
          const seizureUsd = Math.round(next.cash * 0.55);
          const prisonYrs = 4 + Math.min(8, Math.floor(u.rankIndex / 2));
          next = {
            ...next,
            cash: Math.max(0, next.cash - seizureUsd),
            prisonYearsLeft: next.prisonYearsLeft + prisonYrs,
            crimesCommitted: next.crimesCommitted + 1,
            formerCareers: [...next.formerCareers, currentCareer.title],
            career: null,
            uniformed: null,
            stats: { ...next.stats, happiness: clampStat(next.stats.happiness - 28) },
          };
          logs.push({
            id: makeId('log'),
            age: next.age,
            tone: 'crime',
            icon: 'powerAbuse',
            amountUsd: -seizureUsd,
            text: {
              en: `Central Inspectorate Anti-Corruption Crackdown! Stripped of rank, 55% cash seized, and sentenced to ${prisonYrs} years in prison!`,
              vi: `Thanh tra Trung ương khởi tố án tham nhũng! Bạn bị tước quân hàm, tịch thu 55% tài sản và lĩnh án ${prisonYrs} năm tù!`,
            },
          });
        } else {
          // Moderate: Demotion + Heavy Fine
          const demotedIdx = Math.max(0, u.rankIndex - 1);
          const demotedSpec = UNIFORMED_RANKS[demotedIdx];
          const demotedTitle = getUniformedRankTitle(demotedIdx, u.branch);
          const demotedSalary = getCountrySalary(
            { usSalary: demotedSpec.usSalary, vnSalary: demotedSpec.vnSalary },
            next.countryCode
          );
          const fineUsd = Math.min(next.cash, Math.round(Math.max(15_000, u.totalAbuseUsd * 0.25)));
          next = {
            ...next,
            cash: Math.max(0, next.cash - fineUsd),
            uniformed: {
              ...u,
              rankIndex: demotedIdx,
              yearsInRank: 0,
              approval: 45,
              inspectionHeat: Math.max(0, u.inspectionHeat - 30),
            },
            career: {
              ...currentCareer,
              levelIndex: demotedIdx,
              title: demotedTitle,
              salary: demotedSalary,
              performance: 45,
              supervisorApproval: 45,
            },
            stats: { ...next.stats, happiness: clampStat(next.stats.happiness - 15) },
          };
          logs.push({
            id: makeId('log'),
            age: next.age,
            tone: 'crime',
            icon: 'powerAbuse',
            amountUsd: -fineUsd,
            text: {
              en: `Internal audit uncovered irregular kickbacks! Demoted to ${demotedTitle.en} and fined heavily.`,
              vi: `Thanh tra phát hiện sai phạm thu chi! Bạn bị giáng quân hàm xuống ${demotedTitle.vi} và phạt tiền nặng.`,
            },
          });
        }
      }
    }
  }

  return { life: next, logs };
}
