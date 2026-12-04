import { CAREER_TRACKS, getCountrySalary } from '../data/careers';
import { getNepoRankSpec } from '../data/nepo';
import type {
  ActionIconName,
  FloatingStatPill,
  LifeState,
  LocalizedText,
  LogEntry,
  NepoRankId,
} from '../types';
import { clampStat, makeId } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export const MAX_YEARLY_NEPO_SIPHONS = 2;

export interface NepoActionOutcome {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
}

function appendNepoLog(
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

export function getSiphonRangeForMode(
  rankId: NepoRankId,
  mode: 'skim' | 'loot'
): { minUsd: number; maxUsd: number } {
  const spec = getNepoRankSpec(rankId);
  if (mode === 'loot') {
    return {
      minUsd: Math.round(spec.minSiphonUsd * 2.5),
      maxUsd: Math.round(spec.maxSiphonUsd * 2.5),
    };
  }
  return {
    minUsd: spec.minSiphonUsd,
    maxUsd: spec.maxSiphonUsd,
  };
}

export function getCoverTracksCostUsd(life: LifeState): number {
  const total = life.nepo?.totalSiphonedUsd ?? 0;
  return Math.max(1500, Math.min(5_000_000, Math.round(Math.max(50_000, total) * 0.03)));
}

export function siphonTaxFunds(
  life: LifeState,
  mode: 'skim' | 'loot',
  rng = Math.random
): NepoActionOutcome {
  if (!life.nepo?.isNepoBaby || !life.alive) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires political family privilege.',
        vi: 'Yêu cầu thân phận Con ông cháu cha.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Cannot siphon public funds from prison—use Bail Out first.',
        vi: 'Không thể rút ruột tiền thuế khi đang trong tù—hãy Chạy án trước.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.age < 16) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Tax-siphoning channels open at age 16.',
        vi: 'Đường dây rút ruột tiền thuế mở khóa từ tuổi 16.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (!life.nepo.protectionActive) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Your political umbrella has retired or passed away.',
        vi: 'Ô dù bảo kê đã nghỉ hưu hoặc qua đời, không thể tiếp tục rút ruột.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.nepo.yearlySiphonsUsed >= MAX_YEARLY_NEPO_SIPHONS) {
    return {
      life,
      deltas: [],
      message: {
        en: `Reached the ${MAX_YEARLY_NEPO_SIPHONS} tax-siphon limit this year.`,
        vi: `Đã dùng hết ${MAX_YEARLY_NEPO_SIPHONS} lượt rút ruột tiền thuế trong năm nay.`,
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const range = getSiphonRangeForMode(life.nepo.rankId, mode);
  const payout =
    range.minUsd + Math.floor(rng() * (range.maxUsd - range.minUsd + 1));
  const heatDelta = mode === 'loot' ? 28 : 12;
  const karmaDelta = mode === 'loot' ? -18 : -8;

  const nextCash = Math.round(life.cash + payout);
  const nextKarma = clampStat(life.karma + karmaDelta);
  const nextHappiness = clampStat(
    life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 4)
  );
  const nextHeat = clampStat(life.nepo.auditHeat + heatDelta);

  const msg: LocalizedText =
    mode === 'loot'
      ? {
          en: 'Looted a bloated public infrastructure project using family pull!',
          vi: 'Rút ruột thành công dự án công quy mô lớn nhờ ô dù gia đình!',
        }
      : {
          en: 'Quietly skimmed taxpayer funds via a no-bid shell invoice.',
          vi: 'Ăn chia kín đáo khoản tiền thuế dân qua hợp đồng sân sau.',
        };

  let next: LifeState = {
    ...life,
    cash: nextCash,
    karma: nextKarma,
    stats: { ...life.stats, happiness: nextHappiness },
    nepo: {
      ...life.nepo,
      auditHeat: nextHeat,
      totalSiphonedUsd: life.nepo.totalSiphonedUsd + payout,
      yearlySiphonsUsed: life.nepo.yearlySiphonsUsed + 1,
    },
  };
  next = appendNepoLog(next, msg, 'crime', 'siphonTax', payout);

  return {
    life: next,
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: payout },
      { id: makeId('d'), stat: 'karma', delta: karmaDelta },
    ],
    message: msg,
    tone: 'crime',
    sound: 'positive',
  };
}

export function rigCareerFastTrack(life: LifeState, trackId: string): NepoActionOutcome {
  if (!life.nepo?.isNepoBaby || !life.alive) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires political family privilege.',
        vi: 'Yêu cầu thân phận Con ông cháu cha.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Cannot rig a promotion while imprisoned.',
        vi: 'Không thể chạy chức khi đang ngồi tù.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.age < 18) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Career fast-track unlocks at age 18.',
        vi: 'Đặc quyền chạy chức mở khóa từ tuổi 18.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (!life.nepo.protectionActive) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Your political umbrella is no longer active.',
        vi: 'Chỗ dựa chính trị đã mất, không thể chạy chức.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.actedThisYear.nepo_rig) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already used Career Fast-Track this year.',
        vi: 'Đã chạy chức trong năm nay rồi.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const track = CAREER_TRACKS.find((t) => t.id === trackId);
  if (!track) {
    return {
      life,
      deltas: [],
      message: { en: 'Invalid career track.', vi: 'Ngành nghề không hợp lệ.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const spec = getNepoRankSpec(life.nepo.rankId);
  const targetIdx = Math.min(track.levels.length - 1, spec.rigCareerLevelIndex);
  const targetLevel = track.levels[targetIdx];
  const localSalary = getCountrySalary(targetLevel, life.countryCode);

  const formerCareers =
    life.career && !life.career.retired
      ? [...life.formerCareers, life.career.title]
      : life.formerCareers;

  const nextKarma = clampStat(life.karma - 8);
  const rigHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 12);
  const nextHappiness = clampStat(life.stats.happiness + rigHapGain);
  const nextHeat = clampStat(life.nepo.auditHeat + 12);

  let next: LifeState = {
    ...life,
    karma: nextKarma,
    stats: { ...life.stats, happiness: nextHappiness },
    actedThisYear: { ...life.actedThisYear, nepo_rig: true },
    formerCareers,
    company: null,
    presidency: null,
    career: {
      trackId: track.id,
      title: targetLevel.title,
      levelIndex: targetIdx,
      salary: localSalary,
      performance: 75,
      supervisorApproval: 88,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
      isCeo: false,
      isPresident: false,
    },
    peakSalary: Math.max(life.peakSalary, localSalary),
    nepo: {
      ...life.nepo,
      auditHeat: nextHeat,
    },
  };

  const msg: LocalizedText = {
    en: `Family pull bypassed every requirement—parachuted straight into ${targetLevel.title.en}!`,
    vi: `Nhờ cửa sau gia đình, bạn bỏ qua mọi bằng cấp để nhảy thẳng vào ghế ${targetLevel.title.vi}!`,
  };
  next = appendNepoLog(next, msg, 'milestone', 'rubberStamp');

  return {
    life: next,
    deltas: [
      { id: makeId('d'), stat: 'happiness', delta: rigHapGain },
      { id: makeId('d'), stat: 'karma', delta: -8 },
    ],
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function bailOutCrimes(life: LifeState): NepoActionOutcome {
  if (!life.nepo?.isNepoBaby || !life.alive) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires political family privilege.',
        vi: 'Yêu cầu thân phận Con ông cháu cha.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (!life.nepo.protectionActive) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Your political umbrella is gone—nobody can pull strings for you.',
        vi: 'Ô dù đã mất—không ai có thể chạy án cho bạn nữa.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.prisonYearsLeft <= 0 && life.crimesCommitted <= 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Your criminal record is already clean.',
        vi: 'Hồ sơ của bạn hiện đang sạch, chưa cần chạy án.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const nextKarma = clampStat(life.karma - 6);
  const bailHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 18);
  const nextHappiness = clampStat(life.stats.happiness + bailHapGain);
  const nextHeat = clampStat(life.nepo.auditHeat + 14);

  const msg: LocalizedText = {
    en: 'A single phone call from your patron erased your charges and opened the prison gates!',
    vi: 'Chỉ một cuộc điện thoại từ chỗ dựa, toàn bộ hồ sơ án đã được xóa trắng và bạn được tự do!',
  };

  let next: LifeState = {
    ...life,
    prisonYearsLeft: 0,
    crimesCommitted: 0,
    karma: nextKarma,
    stats: { ...life.stats, happiness: nextHappiness },
    nepo: {
      ...life.nepo,
      auditHeat: nextHeat,
    },
  };
  next = appendNepoLog(next, msg, 'milestone', 'rubberStamp');

  return {
    life: next,
    deltas: [
      { id: makeId('d'), stat: 'happiness', delta: bailHapGain },
      { id: makeId('d'), stat: 'karma', delta: -6 },
    ],
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function coverAuditTracks(life: LifeState): NepoActionOutcome {
  if (!life.nepo?.isNepoBaby || !life.alive) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires political family privilege.',
        vi: 'Yêu cầu thân phận Con ông cháu cha.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Cannot cover tracks from prison.',
        vi: 'Không thể tiêu hủy chứng cứ khi đang bị giam.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.actedThisYear.nepo_cover) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already covered tracks once this year.',
        vi: 'Đã tiêu hủy chứng cứ một lần trong năm nay rồi.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  if (life.nepo.auditHeat <= 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Audit Heat is already at 0%.',
        vi: 'Nguy cơ Thanh tra hiện đang ở mức 0%.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const cost = getCoverTracksCostUsd(life);
  if (life.cash < cost) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Not enough cash to bribe auditors and shred ledgers.',
        vi: 'Không đủ tiền mặt để lót tay thanh tra và tiêu hủy sổ sách.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const nextHeat = Math.max(0, life.nepo.auditHeat - 25);
  const nextCash = Math.round(life.cash - cost);

  const msg: LocalizedText = {
    en: 'Shredded offshore ledgers and bribed key auditors (-25% Audit Heat).',
    vi: 'Đã tiêu hủy sổ sách mật và lót tay thanh tra (-25% Nguy cơ Thanh tra).',
  };

  let next: LifeState = {
    ...life,
    cash: nextCash,
    actedThisYear: { ...life.actedThisYear, nepo_cover: true },
    nepo: {
      ...life.nepo,
      auditHeat: nextHeat,
    },
  };
  next = appendNepoLog(next, msg, 'neutral', 'coverTracks', -cost);

  return {
    life: next,
    deltas: [{ id: makeId('d'), stat: 'cash', delta: -cost }],
    message: msg,
    tone: 'positive',
    sound: 'click',
  };
}
