import {
  CONTRADICTION_CASES,
  getAgencyNameForCountry,
  HEALTHCARE_TIERS,
  INTELLIGENCE_OPS,
  INTELLIGENCE_RANKS,
  LOBBYING_OPTIONS,
  MEGAPROJECTS,
  PHILANTHROPY_CAUSES,
  WORLD_CRISES,
} from '../data/expansionData';
import { getCountrySalary } from '../data/careers';
import { getCountryRetirementSpec } from '../data/romanceRetirement';
import { getMartialArtsSpecForCountry } from './systemsEngine';
import type {
  ActionIconName,
  FloatingStatPill,
  HealthcareTier,
  LifeState,
  LocalizedText,
  LogEntry,
  MegaprojectId,
  PendingTrialState,
  WillConfig,
  WorldCrisisId,
} from '../types';
import { clampStat, makeId } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface ExpansionActionResult {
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

// ==================== SECTION 7: COURTROOM TRIALS & PRISON HUB ====================

export function createPendingTrial(
  chargeTitle: LocalizedText,
  chargeSummary: LocalizedText,
  opts: {
    severity: 'minor' | 'moderate' | 'severe';
    violent: boolean;
    basePrisonYears: number;
    fineUsd: number;
    source: PendingTrialState['source'];
  },
  rng = Math.random
): PendingTrialState {
  const pickedCase =
    CONTRADICTION_CASES[Math.floor(rng() * CONTRADICTION_CASES.length)] ??
    CONTRADICTION_CASES[0];
  return {
    id: makeId('trial'),
    chargeTitle,
    chargeSummary,
    severity: opts.severity,
    violent: opts.violent,
    basePrisonYears: Math.max(1, opts.basePrisonYears),
    fineUsd: Math.max(0, Math.round(opts.fineUsd)),
    source: opts.source,
    contradictionCaseId: pickedCase.id,
    contradictionWon: false,
    contradictionAttempted: false,
  };
}

export function applyContradictionResultToTrial(
  life: LifeState,
  won: boolean
): ExpansionActionResult {
  if (!life.pendingTrial) {
    return {
      life,
      deltas: [],
      message: { en: 'No active trial.', vi: 'Không có phiên tòa nào đang diễn ra.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'courtroom',
      title: { en: 'Courtroom Trial', vi: 'Phiên tòa' },
    };
  }
  const updatedTrial: PendingTrialState = {
    ...life.pendingTrial,
    contradictionAttempted: true,
    contradictionWon: won,
  };
  if (won) {
    // Collapsing the prosecution's key witness acquits immediately!
    const acquitHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 12);
    const next: LifeState = {
      ...life,
      pendingTrial: null,
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness + acquitHapGain) },
      stress: clampStat((life.stress ?? 15) - 18),
    };
    const msg: LocalizedText = {
      en: 'OBJECTION SUSTAINED! You exposed a glaring contradiction in the witness testimony—all charges were dismissed!',
      vi: 'PHẢN BÁC THÀNH CÔNG! Bạn vạch trần mâu thuẫn chí mạng của nhân chứng—toàn bộ cáo trạng bị hủy bỏ!',
    };
    return {
      life: appendLog(next, msg, 'milestone', 'courtroom'),
      deltas: [
        { id: makeId('d'), stat: 'happiness', delta: acquitHapGain },
        { id: makeId('d'), stat: 'stress', delta: -18 },
      ],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'courtroom',
      title: { en: 'Acquitted by Contradiction', vi: 'Trắng án Tại Tòa' },
    };
  }
  const next: LifeState = { ...life, pendingTrial: updatedTrial };
  const msg: LocalizedText = {
    en: 'The judge overruled your objection! Choose a defense strategy to fight the verdict.',
    vi: 'Thẩm phán bác bỏ lập luận của bạn! Hãy chọn luật sư hoặc chiến lược bào chữa khác.',
  };
  return {
    life: next,
    deltas: [],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: 'courtroom',
    title: { en: 'Objection Overruled', vi: 'Bác bỏ Phản đối' },
  };
}

export type TrialDefenseOption =
  | 'public_defender'
  | 'private_lawyer'
  | 'elite_firm'
  | 'bribe_judge'
  | 'pull_strings';

export function resolveCourtroomTrial(
  life: LifeState,
  defense: TrialDefenseOption,
  rng = Math.random
): ExpansionActionResult {
  const trial = life.pendingTrial;
  const title: LocalizedText = { en: 'Courtroom Verdict', vi: 'Phán quyết Tòa án' };
  if (!trial) {
    return {
      life,
      deltas: [],
      message: { en: 'No active courtroom trial.', vi: 'Không có phiên tòa nào.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'courtroom',
      title,
    };
  }

  let feeUsd = 0;
  let winChance = 0.22;
  let extraYearsIfFailed = 0;

  if (defense === 'public_defender') {
    feeUsd = 0;
    winChance = trial.severity === 'minor' ? 0.3 : trial.severity === 'moderate' ? 0.18 : 0.1;
  } else if (defense === 'private_lawyer') {
    feeUsd = 15_000;
    if (life.cash < feeUsd) {
      return {
        life,
        deltas: [],
        message: { en: 'Need $15,000 for a Private Defense Attorney.', vi: 'Cần $15.000 để thuê Luật sư Tư nhân.' },
        tone: 'negative',
        sound: 'negative',
        icon: 'courtroom',
        title,
      };
    }
    winChance = trial.severity === 'minor' ? 0.62 : trial.severity === 'moderate' ? 0.48 : 0.34;
  } else if (defense === 'elite_firm') {
    feeUsd = 120_000;
    if (life.cash < feeUsd) {
      return {
        life,
        deltas: [],
        message: { en: 'Need $120,000 for an Elite Corporate Law Firm.', vi: 'Cần $120.000 để thuê Hãng Luật Hạng sang.' },
        tone: 'negative',
        sound: 'negative',
        icon: 'courtroom',
        title,
      };
    }
    winChance = trial.severity === 'minor' ? 0.88 : trial.severity === 'moderate' ? 0.78 : 0.62;
  } else if (defense === 'bribe_judge') {
    feeUsd = Math.max(25_000, Math.round(life.cash * 0.12));
    if (life.cash < 25_000) {
      return {
        life,
        deltas: [],
        message: { en: 'Need at least $25,000 to attempt bribing the judge.', vi: 'Cần tối thiểu $25.000 để hối lộ thẩm phán.' },
        tone: 'negative',
        sound: 'negative',
        icon: 'courtroom',
        title,
      };
    }
    winChance = trial.severity === 'severe' ? 0.45 : 0.68;
    extraYearsIfFailed = 3;
  } else if (defense === 'pull_strings') {
    const hasClout =
      Boolean(life.nepo?.protectionActive) ||
      Boolean(life.presidency) ||
      Boolean(life.uniformed && life.uniformed.rankIndex >= 5) ||
      Boolean(life.intelligence && life.intelligence.rankIndex >= 2);
    if (!hasClout) {
      return {
        life,
        deltas: [],
        message: {
          en: 'Requires active Nepo Baby protection, Presidency, Senior Officer (Trung tá+), or Intelligence Chief rank.',
          vi: 'Cần bảo hộ COCC, Tổng thống, Sĩ quan Trung tá+ hoặc Trưởng phòng Tình báo.',
        },
        tone: 'negative',
        sound: 'negative',
        icon: 'courtroom',
        title,
      };
    }
    if (trial.severity === 'severe') {
      winChance = 0.52;
    } else {
      winChance = 0.96;
    }
  }

  let next: LifeState = {
    ...life,
    cash: Math.max(0, life.cash - feeUsd),
    pendingTrial: null,
  };

  if (rng() < winChance) {
    const winHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 10);
    next = {
      ...next,
      stats: { ...next.stats, happiness: clampStat(next.stats.happiness + winHapGain) },
      stress: clampStat((next.stress ?? 15) - 16),
      karma: clampStat(next.karma + (defense === 'bribe_judge' ? -12 : 0)),
    };
    const msg: LocalizedText =
      defense === 'pull_strings'
        ? {
            en: `Charges (${trial.chargeTitle.en}) quietly dismissed after high-level political intervention.`,
            vi: `Cáo trạng (${trial.chargeTitle.vi}) được âm thầm đình chỉ nhờ can thiệp từ cấp trên.`,
          }
        : defense === 'bribe_judge'
        ? {
            en: 'Your offshore transfer reached the bench—the judge threw out the prosecution’s case!',
            vi: 'Khoản hối lộ ngầm đã phát huy tác dụng—thẩm phán tuyên hủy bỏ toàn bộ cáo trạng!',
          }
        : {
            en: `NOT GUILTY! Your defense counsel dismantled the indictment (${trial.chargeTitle.en}).`,
            vi: `VÔ TỘI! Đội ngũ luật sư đã bảo vệ thành công giúp bạn trắng án (${trial.chargeTitle.vi}).`,
          };
    const deltas: FloatingStatPill[] = [{ id: makeId('d'), stat: 'happiness', delta: winHapGain }];
    if (feeUsd > 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: -feeUsd });
    return {
      life: appendLog(next, msg, 'positive', 'courtroom', feeUsd > 0 ? -feeUsd : undefined),
      deltas,
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'courtroom',
      title,
    };
  }

  // Convicted -> Prison + Criminal Record + Career Stripped
  const sentenceYrs = trial.basePrisonYears + extraYearsIfFailed;
  const finePaid = Math.min(next.cash, trial.fineUsd);
  const nextRecord: LifeState['criminalRecord'] =
    next.criminalRecord === 'violent' || trial.violent ? 'violent' : 'non_violent';

  next = {
    ...next,
    cash: Math.max(0, next.cash - finePaid),
    prisonYearsLeft: next.prisonYearsLeft + sentenceYrs,
    crimesCommitted: next.crimesCommitted + 1,
    criminalRecord: nextRecord,
    career: null,
    uniformed: null,
    presidency: null,
    intelligence: null,
    stats: { ...next.stats, happiness: clampStat(next.stats.happiness - 22) },
    stress: clampStat((next.stress ?? 15) + 20),
    karma: clampStat(next.karma - (defense === 'bribe_judge' ? 18 : 8)),
  };

  const msg: LocalizedText =
    extraYearsIfFailed > 0
      ? {
          en: `GUILTY + BRIBERY CHARGE! The judge reported your bribe attempt—sentenced to ${sentenceYrs} years in prison!`,
          vi: `CÓ TỘI + TỘI HỐI LỘ! Thẩm phán tố cáo hành vi hối lộ—bạn lĩnh án ${sentenceYrs} năm tù giam!`,
        }
      : {
          en: `GUILTY! Convicted of ${trial.chargeTitle.en} and sentenced to ${sentenceYrs} years in prison.`,
          vi: `CÓ TỘI! Bạn bị kết án về tội ${trial.chargeTitle.vi} với mức án ${sentenceYrs} năm tù giam.`,
        };

  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'happiness', delta: -22 },
    { id: makeId('d'), stat: 'stress', delta: 20 },
  ];
  const totalOut = feeUsd + finePaid;
  if (totalOut > 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: -totalOut });

  return {
    life: appendLog(next, msg, 'crime', 'prison', totalOut > 0 ? -totalOut : undefined),
    deltas,
    message: msg,
    tone: 'crime',
    sound: 'negative',
    icon: 'prison',
    title,
  };
}

export function performPrisonAction(
  life: LifeState,
  action: 'join_gang' | 'yard_workout' | 'contraband' | 'bribe_guards' | 'smuggle_bribe',
  rng = Math.random
): ExpansionActionResult {
  if (life.prisonYearsLeft <= 0) {
    return {
      life,
      deltas: [],
      message: { en: 'You are not in prison.', vi: 'Bạn hiện không ở trong tù.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'prison',
      title: { en: 'Prison Hub', vi: 'Nhà tù' },
    };
  }

  const key = `prison_${action}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You already did this prison activity this year.',
        vi: 'Bạn đã thực hiện hoạt động nhà tù này trong năm nay.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'prison',
      title: { en: 'Prison Hub', vi: 'Nhà tù' },
    };
  }

  const ps = life.prisonState ?? {
    inGang: false,
    gangName: null,
    yardWorkouts: 0,
    contrabandEarnedUsd: 0,
    escapeAttempts: 0,
  };
  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [key]: true },
  };

  if (action === 'join_gang') {
    if (ps.inGang) {
      return {
        life,
        deltas: [],
        message: { en: 'Already a member of a prison faction.', vi: 'Bạn đã ở trong băng đảng nhà tù.' },
        tone: 'neutral',
        sound: 'click',
        icon: 'prisonGang',
        title: { en: 'Prison Faction', vi: 'Băng đảng Nhà tù' },
      };
    }
    const gangHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 6);
    const gangName: LocalizedText = { en: 'Iron Yard Brotherhood', vi: 'Hội Huynh Đệ Sân Sắt' };
    next = {
      ...next,
      prisonState: { ...ps, inGang: true, gangName },
      karma: clampStat(next.karma - 8),
      stats: { ...next.stats, happiness: clampStat(next.stats.happiness + gangHapGain) },
    };
    const msg: LocalizedText = {
      en: 'Joined the Iron Yard Brotherhood. Inmates won’t dare jump you, though riots carry extra sentence risk.',
      vi: 'Gia nhập Hội Huynh Đệ Sân Sắt. Không phạm nhân nào dám gây sự với bạn, nhưng dễ dính án phụ nếu bạo loạn.',
    };
    return {
      life: appendLog(next, msg, 'crime', 'prisonGang'),
      deltas: [
        { id: makeId('d'), stat: 'happiness', delta: gangHapGain },
        { id: makeId('d'), stat: 'karma', delta: -8 },
      ],
      message: msg,
      tone: 'crime',
      sound: 'positive',
      icon: 'prisonGang',
      title: { en: 'Joined Prison Faction', vi: 'Gia nhập Băng đảng' },
    };
  }

  if (action === 'yard_workout') {
    const spec = getMartialArtsSpecForCountry(life.countryCode);
    const curMa = next.martialArts ?? {
      styleId: spec.styleId,
      styleName: spec.styleName,
      beltIndex: 0,
      tournamentsWon: 0,
    };
    const nextBelt = Math.min(5, curMa.beltIndex + (ps.yardWorkouts % 2 === 1 ? 1 : 0));
    next = {
      ...next,
      prisonState: { ...ps, yardWorkouts: ps.yardWorkouts + 1 },
      martialArts: { ...curMa, beltIndex: nextBelt },
      stats: {
        ...next.stats,
        health: clampStat(next.stats.health + 8),
        looks: clampStat(next.stats.looks + 2),
      },
      stress: clampStat((next.stress ?? 15) - 10),
    };
    const msg: LocalizedText = {
      en: `Trained relentlessly in the prison yard (+8 Health, -10% Stress, ${spec.styleName.en} combat strength honed).`,
      vi: `Tập luyện khắc nghiệt ngoài sân tù (+8 Sức khỏe, -10% Căng thẳng, tăng bản lĩnh võ thuật ${spec.styleName.vi}).`,
    };
    return {
      life: appendLog(next, msg, 'positive', 'gym'),
      deltas: [
        { id: makeId('d'), stat: 'health', delta: 8 },
        { id: makeId('d'), stat: 'stress', delta: -10 },
      ],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'gym',
      title: { en: 'Prison Yard Workout', vi: 'Tập luyện Sân tù' },
    };
  }

  if (action === 'bribe_guards') {
    const bribeCost = 5_000;
    if (next.cash < bribeCost) {
      return {
        life,
        deltas: [],
        message: {
          en: 'Need at least $5,000 to bribe prison guards.',
          vi: 'Cần tối thiểu $5.000 để hối lộ cai ngục.',
        },
        tone: 'negative',
        sound: 'negative',
        icon: 'blackBudget',
        title: { en: 'Bribe Guards', vi: 'Hối lộ Cai ngục' },
      };
    }
    const success = rng() < 0.72;
    if (success) {
      next = {
        ...next,
        cash: next.cash - bribeCost,
        prisonYearsLeft: Math.max(0, next.prisonYearsLeft - 1),
        stress: clampStat((next.stress ?? 20) - 12),
        karma: clampStat(next.karma - 5),
      };
      const msg: LocalizedText = {
        en: 'Bribed corrupt prison guards for $5,000—your ledger was altered (-1 year off sentence, -12% Stress)!',
        vi: 'Hối lộ cai ngục $5.000—hồ sơ cải tạo được sửa giúp bạn giảm 1 năm tù và -12% Căng thẳng!',
      };
      return {
        life: appendLog(next, msg, 'positive', 'blackBudget', -bribeCost),
        deltas: [
          { id: makeId('d'), stat: 'cash', delta: -bribeCost },
          { id: makeId('d'), stat: 'stress', delta: -12 },
        ],
        message: msg,
        tone: 'positive',
        sound: 'positive',
        icon: 'blackBudget',
        title: { en: 'Bribed Prison Guards', vi: 'Hối lộ Cai ngục' },
      };
    }
    next = {
      ...next,
      cash: next.cash - bribeCost,
      prisonYearsLeft: next.prisonYearsLeft + 1,
    };
    const failMsg: LocalizedText = {
      en: 'An honest warden intercepted your $5,000 bribe! Added +1 year to your sentence.',
      vi: 'Một quản giáo liêm chính phát hiện vụ hối lộ $5.000! Bạn bị phạt thêm +1 năm tù.',
    };
    return {
      life: appendLog(next, failMsg, 'negative', 'blackBudget', -bribeCost),
      deltas: [{ id: makeId('d'), stat: 'cash', delta: -bribeCost }],
      message: failMsg,
      tone: 'negative',
      sound: 'negative',
      icon: 'blackBudget',
      title: { en: 'Bribe Backfired', vi: 'Hối lộ Bại lộ' },
    };
  }

  // contraband / smuggle_bribe
  const roll = rng();
  if (action === 'smuggle_bribe' && roll < 0.35 && next.prisonYearsLeft > 1 && next.cash >= 10_000) {
    // Bribe guard to shave 1 year off sentence
    next = {
      ...next,
      cash: next.cash - 10_000,
      prisonYearsLeft: Math.max(1, next.prisonYearsLeft - 1),
      karma: clampStat(next.karma - 5),
    };
    const msg: LocalizedText = {
      en: 'Bribed a corrupt warden for $10,000—your good-behavior ledger was forged (-1 year off sentence)!',
      vi: 'Hối lộ cai ngục $10.000—hồ sơ cải tạo tốt được làm giả giúp bạn giảm 1 năm tù!',
    };
    return {
      life: appendLog(next, msg, 'positive', 'contraband', -10_000),
      deltas: [{ id: makeId('d'), stat: 'cash', delta: -10_000 }],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'contraband',
      title: { en: 'Bribed Prison Guards', vi: 'Hối lộ Cai ngục' },
    };
  }
  if (roll < 0.78) {
    const earn = Math.round(1500 + rng() * 4500);
    next = {
      ...next,
      cash: next.cash + earn,
      prisonState: { ...ps, contrabandEarnedUsd: ps.contrabandEarnedUsd + earn },
      karma: clampStat(next.karma - 6),
    };
    const msg: LocalizedText = {
      en: 'Ran an underground contraband ring inside the cellblock and pocketed clean profits.',
      vi: 'Vận hành đường dây tuồn hàng cấm trong trại giam và thu về khoản lời béo bở.',
    };
    return {
      life: appendLog(next, msg, 'positive', 'contraband', earn),
      deltas: [{ id: makeId('d'), stat: 'cash', delta: earn }],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'contraband',
      title: { en: 'Contraband Profits', vi: 'Lợi nhuận Hàng cấm' },
    };
  }
  // Caught smuggling -> +1 year
  next = {
    ...next,
    prisonYearsLeft: next.prisonYearsLeft + 1,
    stats: { ...next.stats, happiness: clampStat(next.stats.happiness - 10) },
  };
  const msg: LocalizedText = {
    en: 'Guards raided your bunk and found contraband! Added +1 year to your prison sentence.',
    vi: 'Cai ngục lục soát buồng giam và phát hiện hàng cấm! Bạn bị tăng thêm +1 năm tù.',
  };
  return {
    life: appendLog(next, msg, 'negative', 'contraband'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: -10 }],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: 'contraband',
    title: { en: 'Contraband Raid', vi: 'Bị Bắt Hàng cấm' },
  };
}

export function resolvePrisonEscape(
  life: LifeState,
  escaped: boolean,
  rng: () => number = Math.random
): ExpansionActionResult {
  const ps = life.prisonState ?? {
    inGang: false,
    gangName: null,
    yardWorkouts: 0,
    contrabandEarnedUsd: 0,
    escapeAttempts: 0,
  };
  if (escaped) {
    const escapeHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 18);
    const currentFame = life.fame ?? { level: 0, sector: null };
    const next: LifeState = {
      ...life,
      prisonYearsLeft: 0,
      isFugitive: true,
      actedThisYear: { ...life.actedThisYear, mutantBreakout: false },
      prisonState: { ...ps, escapeAttempts: ps.escapeAttempts + 1 },
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness + escapeHapGain) },
      fame: { ...currentFame, level: clampStat(currentFame.level + 6) },
      stress: clampStat((life.stress ?? 15) + 12),
      ...(life.mutant
        ? {
            mutant: {
              ...life.mutant,
              containmentCaptured: false,
              containmentYears: 0,
            },
          }
        : {}),
    };
    const msg: LocalizedText = {
      en: 'PRISON BREAK SUCCESS! You slipped past every patrol and escaped into the night—you are now a Wanted Fugitive (+6 Street Cred). Emigrate abroad or lay low!',
      vi: 'VƯỢT NGỤC THÀNH CÔNG! Bạn thoát khỏi mọi chốt canh gác và trở thành Đối tượng Truy nã (+6 Danh tiếng ngầm)—hãy xuất ngoại chui hoặc ẩn náu!',
    };
    return {
      life: appendLog(next, msg, 'milestone', 'prisonEscape'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: escapeHapGain }],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'prisonEscape',
      title: { en: 'Prison Break!', vi: 'Vượt ngục Thành công!' },
    };
  }
  const extraYears = rng() < 0.5 ? 1 : 2;
  const next: LifeState = {
    ...life,
    prisonYearsLeft: life.prisonYearsLeft + extraYears,
    prisonState: { ...ps, escapeAttempts: ps.escapeAttempts + 1 },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health - 12),
      happiness: clampStat(life.stats.happiness - 14),
    },
  };
  const msg: LocalizedText = {
    en: `CAUGHT BY SEARCHLIGHTS! Guards tackled you in the corridor and added +${extraYears} ${extraYears === 1 ? 'year' : 'years'} in solitary confinement.`,
    vi: `BỊ PHÁT HIỆN! Lính gác khống chế bạn ngay hành lang và phạt thêm +${extraYears} năm biệt giam.`,
  };
  return {
    life: appendLog(next, msg, 'crime', 'prisonEscape'),
    deltas: [
      { id: makeId('d'), stat: 'health', delta: -12 },
      { id: makeId('d'), stat: 'happiness', delta: -14 },
    ],
    message: msg,
    tone: 'crime',
    sound: 'negative',
    icon: 'prisonEscape',
    title: { en: 'Escape Failed', vi: 'Vượt ngục Thất bại' },
  };
}

export function expungeCriminalRecord(life: LifeState): ExpansionActionResult {
  const title: LocalizedText = { en: 'Expunge Criminal Record', vi: 'Xóa Án tích' };
  const cost = 35_000;
  if (life.criminalRecord === 'none') {
    return {
      life,
      deltas: [],
      message: { en: 'Your legal record is already clean.', vi: 'Hồ sơ lý lịch tư pháp của bạn đang trong sạch.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'expunge',
      title,
    };
  }
  if (life.criminalRecord === 'violent') {
    return {
      life,
      deltas: [],
      message: {
        en: 'Violent felony convictions are permanently barred from expungement.',
        vi: 'Án tích tội phạm bạo lực không đủ điều kiện pháp lý để xóa án.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'expunge',
      title,
    };
  }
  if (life.cash < cost) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires $35,000 in legal fees to petition expungement.', vi: 'Cần $35.000 án phí và phí luật sư để xóa án tích.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'expunge',
      title,
    };
  }
  const expungeHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 10);
  const next: LifeState = {
    ...life,
    cash: life.cash - cost,
    criminalRecord: 'none',
    isFugitive: false,
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + expungeHapGain) },
  };
  const msg: LocalizedText = {
    en: 'Court petition granted! Your non-violent criminal record has been formally expunged—corporate and state careers are open again.',
    vi: 'Tòa án chấp thuận xóa án tích! Lý lịch tư pháp của bạn đã sạch—cánh cửa công sở và nhà nước đã mở lại.',
  };
  return {
    life: appendLog(next, msg, 'milestone', 'expunge', -cost),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: -cost },
      { id: makeId('d'), stat: 'happiness', delta: expungeHapGain },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'expunge',
    title,
  };
}

// ==================== SECTION 8: SECRET INTELLIGENCE & ANOMALY AGENCY ====================

export function isEligibleForIntelligence(life: LifeState): boolean {
  if (life.isMutant || life.prisonYearsLeft > 0 || life.criminalRecord !== 'none') return false;
  if (life.intelligence) return false;
  if (life.age < 21) return false;

  const highOfficer = Boolean(
    life.uniformed && life.uniformed.rankIndex >= 3 && life.uniformed.approval >= 100
  );
  const eliteStem = Boolean(
    life.education.hasDegree &&
      (life.education.degreeMajor === 'cs' || life.education.degreeMajor === 'engineering') &&
      (life.education.uniGraduationGpa ?? life.education.uniGpa ?? 0) >= 3.7 &&
      life.stats.smarts >= 85
  );
  return highOfficer || eliteStem;
}

export function joinIntelligenceAgency(life: LifeState): ExpansionActionResult {
  const title: LocalizedText = { en: 'Covert Commission', vi: 'Gia nhập Cục Tình báo' };
  if (!isEligibleForIntelligence(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires Military/Police Captain (Đại úy+) with 100% Approval, OR CS/Engineering degree with GPA ≥ 3.7 & Smarts ≥ 85%.',
        vi: 'Cần Sĩ quan Đại úy+ (100% tín nhiệm) HOẶC bằng CNTT/Kỹ thuật GPA ≥ 3.7 & Trí tuệ ≥ 85%.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'intelligence',
      title,
    };
  }
  const agencyName = getAgencyNameForCountry(life.countryCode);
  const rank0 = INTELLIGENCE_RANKS[0];
  const salary = getCountrySalary(
    { usSalary: rank0.usSalary, vnSalary: rank0.vnSalary },
    life.countryCode
  );
  const next: LifeState = {
    ...life,
    uniformed: null,
    intelligence: {
      agencyName,
      rankIndex: 0,
      yearsInAgency: 0,
      clearanceScore: 68,
      blackBudgetUsd: 5_000_000,
      divertedUsd: 0,
      auditHeat: 0,
      missionsCompleted: 0,
      anomaliesNeutralized: 0,
    },
    career: {
      trackId: 'intelligence_agency',
      title: rank0.title,
      levelIndex: 0,
      salary,
      performance: 80,
      supervisorApproval: 80,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
    peakSalary: Math.max(life.peakSalary, salary),
  };
  const msg: LocalizedText = {
    en: `Sworn into the ${agencyName.en} as a Field Operative. Welcome to the shadows.`,
    vi: `Chính thức tuyên thệ gia nhập ${agencyName.vi} với vị trí Đặc vụ Hiện trường.`,
  };
  return {
    life: appendLog(next, msg, 'milestone', 'intelligence'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: applyLooksScaledHappinessDelta(life.stats.looks, 10) }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'intelligence',
    title,
  };
}

export function performIntelligenceOp(
  life: LifeState,
  opId: 'espionage' | 'intercept_traitor' | 'deploy_mech' | 'divert_budget',
  minigameBonusWin?: boolean,
  rng = Math.random
): ExpansionActionResult {
  const ag = life.intelligence;
  const spec = INTELLIGENCE_OPS.find((o) => o.id === opId) ?? INTELLIGENCE_OPS[0];
  if (!ag) {
    return {
      life,
      deltas: [],
      message: { en: 'Not an active Intelligence operative.', vi: 'Bạn chưa thuộc Cục Tình báo.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'intelligence',
      title: spec.title,
    };
  }
  if (ag.rankIndex < spec.minRank) {
    return {
      life,
      deltas: [],
      message: { en: 'Higher Agency clearance rank required.', vi: 'Cần cấp bậc Cục Tình báo cao hơn.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'intelligence',
      title: spec.title,
    };
  }
  const key = `intel_${opId}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: { en: 'Operation already executed this year.', vi: 'Chiến dịch này đã thực hiện trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
      icon: spec.icon,
      title: spec.title,
    };
  }

  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    stress: clampStat((life.stress ?? 15) + spec.stressCost),
  };

  if (opId === 'divert_budget') {
    const siphon = Math.min(
      ag.blackBudgetUsd,
      Math.round((500_000 + ag.rankIndex * 2_000_000) * (0.7 + rng() * 0.6))
    );
    const nextHeat = clampStat(ag.auditHeat + 26);
    next = {
      ...next,
      cash: next.cash + siphon,
      karma: clampStat(next.karma - 12),
      intelligence: {
        ...ag,
        blackBudgetUsd: Math.max(0, ag.blackBudgetUsd - siphon),
        divertedUsd: ag.divertedUsd + siphon,
        auditHeat: nextHeat,
      },
    };
    const msg: LocalizedText = {
      en: `Quietly routed Black-Budget funds through shell accounts (Audit Heat now ${nextHeat}%).`,
      vi: `Chuyển lậu ngân sách mật qua tài khoản vỏ bọc thành công (Rủi ro Thanh tra: ${nextHeat}%).`,
    };
    return {
      life: appendLog(next, msg, 'crime', 'blackBudget', siphon),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: siphon },
        { id: makeId('d'), stat: 'stress', delta: spec.stressCost },
      ],
      message: msg,
      tone: 'crime',
      sound: 'positive',
      icon: 'blackBudget',
      title: spec.title,
    };
  }

  const success =
    typeof minigameBonusWin === 'boolean'
      ? minigameBonusWin
      : rng() < 0.72 + ag.rankIndex * 0.06;

  if (success) {
    const budgetBonus = opId === 'espionage' ? 4_000_000 : opId === 'deploy_mech' ? 6_000_000 : 2_000_000;
    const clearGain = opId === 'espionage' ? 14 : opId === 'deploy_mech' ? 16 : 11;
    next = {
      ...next,
      stats: { ...next.stats, smarts: clampStat(next.stats.smarts + 2) },
      intelligence: {
        ...ag,
        clearanceScore: clampStat(ag.clearanceScore + clearGain),
        blackBudgetUsd: ag.blackBudgetUsd + budgetBonus,
        missionsCompleted: ag.missionsCompleted + 1,
        anomaliesNeutralized:
          ag.anomaliesNeutralized + (opId === 'deploy_mech' ? 1 : 0),
      },
    };
    const msg: LocalizedText =
      opId === 'deploy_mech'
        ? {
            en: 'AI Hunter Mech squad neutralized a Class-Omega rogue anomaly! Clearance & Black Budget surged.',
            vi: 'Đội hình Robot Săn Dị nhân AI khống chế thành công mục tiêu dị biệt! Tín nhiệm & Ngân sách mật tăng vọt.',
          }
        : opId === 'espionage'
        ? {
            en: 'Classified cipher breached! Extracted rival strategic intelligence cleanly.',
            vi: 'Phá khóa mã hóa thành công! Thu thập trọn vẹn hồ sơ tình báo chiến lược đối phương.',
          }
        : {
            en: 'Intercepted a corporate-political mole before state secrets leaked (+Clearance).',
            vi: 'Tóm gọn nội gián rò rỉ bí mật quốc gia ngay trước giờ G (+Tín nhiệm Mật).',
          };
    return {
      life: appendLog(next, msg, 'positive', spec.icon),
      deltas: [
        { id: makeId('d'), stat: 'smarts', delta: 2 },
        { id: makeId('d'), stat: 'stress', delta: spec.stressCost },
      ],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: spec.icon,
      title: spec.title,
    };
  }

  next = {
    ...next,
    intelligence: {
      ...ag,
      clearanceScore: clampStat(ag.clearanceScore - 8),
    },
    stats: { ...next.stats, happiness: clampStat(next.stats.happiness - 6) },
  };
  const msg: LocalizedText = {
    en: 'Operation compromised! Counter-intelligence forced an emergency abort (-8% Clearance).',
    vi: 'Chiến dịch bị lộ! Phản gián đối phương buộc đội phải rút khẩn cấp (-8% Tín nhiệm).',
  };
  return {
    life: appendLog(next, msg, 'negative', spec.icon),
    deltas: [
      { id: makeId('d'), stat: 'happiness', delta: -6 },
      { id: makeId('d'), stat: 'stress', delta: spec.stressCost },
    ],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: spec.icon,
    title: spec.title,
  };
}

export function promoteIntelligenceRank(life: LifeState): ExpansionActionResult {
  const ag = life.intelligence;
  const title: LocalizedText = { en: 'Agency Promotion', vi: 'Thăng cấp Cục Tình báo' };
  if (!ag) {
    return {
      life,
      deltas: [],
      message: { en: 'Not in the Intelligence Agency.', vi: 'Chưa thuộc Cục Tình báo.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'intelligence',
      title,
    };
  }
  if (ag.rankIndex >= INTELLIGENCE_RANKS.length - 1) {
    return {
      life,
      deltas: [],
      message: { en: 'You are already Agency Director!', vi: 'Bạn đã là Tổng Cục trưởng!' },
      tone: 'neutral',
      sound: 'click',
      icon: 'intelligence',
      title,
    };
  }
  const curSpec = INTELLIGENCE_RANKS[ag.rankIndex];
  const nextSpec = INTELLIGENCE_RANKS[ag.rankIndex + 1];
  if (ag.yearsInAgency < curSpec.minYears || ag.clearanceScore < curSpec.minClearance) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${curSpec.minYears} yrs in rank (now ${ag.yearsInAgency}) & ${curSpec.minClearance}% Clearance (now ${ag.clearanceScore}%).`,
        vi: `Cần ${curSpec.minYears} năm công tác (hiện ${ag.yearsInAgency}) và ${curSpec.minClearance}% Tín nhiệm (hiện ${ag.clearanceScore}%).`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'intelligence',
      title,
    };
  }
  const newSalary = getCountrySalary(
    { usSalary: nextSpec.usSalary, vnSalary: nextSpec.vnSalary },
    life.countryCode
  );
  const intelPromoHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 12);
  const next: LifeState = {
    ...life,
    intelligence: {
      ...ag,
      rankIndex: nextSpec.index,
      yearsInAgency: 0,
      blackBudgetUsd: ag.blackBudgetUsd + 10_000_000,
    },
    career: life.career
      ? { ...life.career, levelIndex: nextSpec.index, title: nextSpec.title, salary: newSalary }
      : null,
    peakSalary: Math.max(life.peakSalary, newSalary),
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + intelPromoHapGain) },
  };
  const msg: LocalizedText = {
    en: `Promoted to ${nextSpec.title.en}! Expanded Black Budget & sovereign security clearance unlocked.`,
    vi: `Thăng chức lên ${nextSpec.title.vi}! Mở rộng Ngân sách Mật và quyền hạn tối mật.`,
  };
  return {
    life: appendLog(next, msg, 'milestone', 'intelligence'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: intelPromoHapGain }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'intelligence',
    title,
  };
}

export function resignIntelligenceAgency(life: LifeState): ExpansionActionResult {
  const title: LocalizedText = { en: 'Retire from Agency', vi: 'Rút khỏi Cục Tình báo' };
  if (!life.intelligence) {
    return {
      life,
      deltas: [],
      message: { en: 'Not in the Agency.', vi: 'Không thuộc Cục.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'resign',
      title,
    };
  }
  const next: LifeState = {
    ...life,
    formerCareers: life.career ? [...life.formerCareers, life.career.title] : life.formerCareers,
    intelligence: null,
    career: null,
  };
  const msg: LocalizedText = {
    en: 'Signed non-disclosure orders and retired quietly from the Intelligence Agency.',
    vi: 'Ký cam kết bảo mật tuyệt đối và rút lui an toàn khỏi Cục Tình báo.',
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

// ==================== SECTION 9: PARENTING, PRENUPS & WILLS ====================

export type ParentingActionId = 'tutor' | 'martial_arts' | 'push_track' | 'allowance';

export function performParentingAction(
  life: LifeState,
  childId: string,
  action: ParentingActionId
): ExpansionActionResult {
  const child = life.relationships.find((r) => r.id === childId && r.role === 'child' && r.alive);
  const title: LocalizedText = { en: 'Heir Grooming', vi: 'Nuôi dạy Con cái' };
  if (!child) {
    return {
      life,
      deltas: [],
      message: { en: 'Child not found.', vi: 'Không tìm thấy con.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'tutor',
      title,
    };
  }
  if (action === 'tutor' && child.age < 6) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Private tutoring unlocks once your child reaches Age 6 (Available at Age 6).',
        vi: 'Thuê gia sư riêng mở khóa khi trẻ đủ 6 tuổi (Mở khóa khi trẻ 6 tuổi).',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'tutor',
      title,
    };
  }
  if (child.age > 17 && action === 'tutor') {
    return {
      life,
      deltas: [],
      message: {
        en: 'Private tutoring applies to school-aged children (ages 6–17).',
        vi: 'Thuê gia sư riêng áp dụng cho trẻ trong độ tuổi đi học (6–17 tuổi).',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'tutor',
      title,
    };
  }
  if (child.age > 18) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Child grooming actions apply to ages 0–18.',
        vi: 'Hoạt động bồi dưỡng áp dụng cho con từ 0–18 tuổi.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'tutor',
      title,
    };
  }
  const key = `parent_${childId}_${action}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already completed this grooming action for your child this year.', vi: 'Đã thực hiện hoạt động này cho con trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'tutor',
      title,
    };
  }

  const countryTutorFee = getCountryRetirementSpec(life.countryCode).tutorFeeUsd;
  const costMap: Record<ParentingActionId, number> = {
    tutor: countryTutorFee,
    martial_arts: 1800,
    push_track: 2500,
    allowance: 2000,
  };
  const cost = costMap[action];
  if (life.cash < cost) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough cash for this parenting investment.', vi: 'Chưa đủ tiền mặt cho khoản đầu tư giáo dục này.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'tutor',
      title,
    };
  }

  const curStats = child.childStats ?? {
    smarts: 58,
    discipline: 60,
    martialArtsLevel: 0,
    academicPush: false,
    careerTrackBonus: false,
  };
  const nextStats = { ...curStats };
  let relDelta = 5;
  let icon: ActionIconName = 'tutor';
  let msg: LocalizedText;

  if (action === 'tutor') {
    nextStats.smarts = clampStat(curStats.smarts + 12);
    nextStats.discipline = clampStat(curStats.discipline + 4);
    relDelta = 2;
    msg = {
      en: `Hired elite private tutors for ${child.name} (Child Smarts → ${nextStats.smarts}%).`,
      vi: `Thuê gia sư riêng cao cấp cho ${child.name} (Trí tuệ con → ${nextStats.smarts}%).`,
    };
  } else if (action === 'martial_arts') {
    const spec = getMartialArtsSpecForCountry(life.countryCode);
    nextStats.martialArtsLevel = Math.min(5, curStats.martialArtsLevel + 1);
    nextStats.discipline = clampStat(curStats.discipline + 8);
    relDelta = 4;
    icon = 'martialArts';
    msg = {
      en: `Enrolled ${child.name} in ${spec.styleName.en} training (Belt Tier ${nextStats.martialArtsLevel}/5).`,
      vi: `Cho ${child.name} theo học ${spec.styleName.vi} (Cấp đai ${nextStats.martialArtsLevel}/5).`,
    };
  } else if (action === 'push_track') {
    nextStats.academicPush = true;
    nextStats.careerTrackBonus = true;
    nextStats.smarts = clampStat(curStats.smarts + 6);
    nextStats.discipline = clampStat(curStats.discipline + 10);
    relDelta = -4;
    icon = 'education';
    msg = {
      en: `Set ${child.name} on an Elite Academic & Career Track (boosts future Top University & Corporate odds).`,
      vi: `Định hướng ${child.name} vào lộ trình Học thuật & Sự nghiệp Tinh hoa (tăng cơ hội ĐH Top & Tập đoàn).`,
    };
  } else {
    nextStats.discipline = clampStat(curStats.discipline - 8);
    relDelta = 14;
    icon = 'gift';
    msg = {
      en: `Gave ${child.name} a generous allowance (+14 Bond, though over-spoiling dipped Discipline to ${nextStats.discipline}%).`,
      vi: `Cho ${child.name} khoản tiền tiêu vặt hào phóng (+14 Gắn kết, nhưng nuông chiều làm Kỷ luật giảm còn ${nextStats.discipline}%).`,
    };
  }

  const next: LifeState = {
    ...life,
    cash: life.cash - cost,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    stress: clampStat((life.stress ?? 15) - 3),
    relationships: life.relationships.map((r) =>
      r.id === childId
        ? {
            ...r,
            relationship: clampStat(r.relationship + relDelta),
            childStats: nextStats,
          }
        : r
    ),
  };

  return {
    life: appendLog(next, msg, 'positive', icon, -cost),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: -cost }],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon,
    title,
  };
}

export function marryPartnerWithPrenup(
  life: LifeState,
  partnerId: string,
  withPrenup: boolean
): ExpansionActionResult {
  const title: LocalizedText = { en: 'Marriage & Prenup', vi: 'Kết hôn & Tiền hôn nhân' };
  const partner = life.relationships.find((r) => r.id === partnerId && r.role === 'partner' && r.alive);
  if (!partner) {
    return {
      life,
      deltas: [],
      message: { en: 'Partner not found.', vi: 'Không tìm thấy người yêu.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'ring',
      title,
    };
  }
  const prenupFee = withPrenup ? 2500 : 0;
  if (life.cash < prenupFee) {
    return {
      life,
      deltas: [],
      message: { en: 'Need $2,500 in legal fees to draft a Prenuptial Agreement.', vi: 'Cần $2.500 phí luật sư lập Hợp đồng Tiền hôn nhân.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'prenup',
      title,
    };
  }
  const relDelta = withPrenup ? -4 : 12;
  const marryHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 18);
  const next: LifeState = {
    ...life,
    cash: life.cash - prenupFee,
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + marryHapGain) },
    stress: clampStat((life.stress ?? 15) - 10),
    relationships: life.relationships.map((r) =>
      r.id === partnerId
        ? {
            ...r,
            role: 'spouse',
            hasPrenup: withPrenup,
            relationship: clampStat(r.relationship + relDelta),
          }
        : r
    ),
  };
  const msg: LocalizedText = withPrenup
    ? {
        en: `Married ${partner.name} with an ironclad Prenuptial Agreement protecting your cash, real estate, and company equity!`,
        vi: `Kết hôn với ${partner.name} cùng Hợp đồng Tiền hôn nhân bảo vệ trọn vẹn tiền mặt, bất động sản và cổ phần!`,
      }
    : {
        en: `Married ${partner.name} without a prenup! Joyful celebration—remember a divorce would split 50% of assets.`,
        vi: `Kết hôn nồng ấm với ${partner.name} không cần hợp đồng tiền hôn nhân (lưu ý: ly hôn sẽ chia đôi 50% tài sản).`,
      };
  return {
    life: appendLog(next, msg, 'milestone', withPrenup ? 'prenup' : 'ring', prenupFee ? -prenupFee : undefined),
    deltas: [
      { id: makeId('d'), stat: 'happiness', delta: marryHapGain },
      ...(prenupFee ? [{ id: makeId('d'), stat: 'cash' as const, delta: -prenupFee }] : []),
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: withPrenup ? 'prenup' : 'ring',
    title,
  };
}

export function divorceSpouseWithPrenup(
  life: LifeState,
  spouseId: string
): ExpansionActionResult {
  const title: LocalizedText = { en: 'Divorce Settlement', vi: 'Phân chia Tài sản Ly hôn' };
  const spouse = life.relationships.find((r) => r.id === spouseId && r.role === 'spouse');
  if (!spouse) {
    return {
      life,
      deltas: [],
      message: { en: 'Spouse not found.', vi: 'Không tìm thấy vợ/chồng.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'prenup',
      title,
    };
  }
  const protectedByPrenup = Boolean(spouse.hasPrenup);
  let lostCash = 0;
  let nextAssets = life.assets;
  let nextCompany = life.company;

  if (!protectedByPrenup) {
    lostCash = Math.round(life.cash * 0.5);
    // Split half of real estate properties
    const realEstate = life.assets.filter((a) => a.category === 'realestate');
    const keepIds = new Set(
      realEstate.slice(0, Math.ceil(realEstate.length / 2)).map((a) => a.uid)
    );
    nextAssets = life.assets.filter(
      (a) => a.category !== 'realestate' || keepIds.has(a.uid)
    );
    if (life.company && life.company.isPublic) {
      nextCompany = {
        ...life.company,
        ceoOwnershipPct: Number((life.company.ceoOwnershipPct * 0.5).toFixed(3)),
      };
    }
  }

  const next: LifeState = {
    ...life,
    cash: Math.max(0, life.cash - lostCash),
    assets: nextAssets,
    company: nextCompany,
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 14) },
    stress: clampStat((life.stress ?? 15) + 18),
    relationships: life.relationships.filter((r) => r.id !== spouseId),
  };

  const msg: LocalizedText = protectedByPrenup
    ? {
        en: `Divorced ${spouse.name}. Your Prenuptial Agreement held firm—you kept 100% of your fortune and company shares.`,
        vi: `Ly hôn với ${spouse.name}. Hợp đồng Tiền hôn nhân phát huy tác dụng—bạn giữ trọn 100% tài sản và cổ phần.`,
      }
    : {
        en: `Divorced ${spouse.name} without a prenup! Lost 50% of personal cash, half of real estate, and half of public company shares.`,
        vi: `Ly hôn với ${spouse.name} không có tiền hôn nhân! Bạn mất 50% tiền mặt, một nửa bất động sản và nửa cổ phần công ty.`,
      };

  return {
    life: appendLog(next, msg, protectedByPrenup ? 'neutral' : 'negative', 'prenup', lostCash ? -lostCash : undefined),
    deltas: [
      { id: makeId('d'), stat: 'happiness', delta: -14 },
      ...(lostCash > 0 ? [{ id: makeId('d'), stat: 'cash' as const, delta: -lostCash }] : []),
    ],
    message: msg,
    tone: protectedByPrenup ? 'neutral' : 'negative',
    sound: 'negative',
    icon: 'prenup',
    title,
  };
}

export function updateWillConfig(life: LifeState, will: WillConfig): ExpansionActionResult {
  const next: LifeState = { ...life, will };
  const label: LocalizedText =
    will.mode === 'charity'
      ? { en: 'Will updated: 100% of estate pledged to Charity.', vi: 'Đã cập nhật Di chúc: Hiến tặng 100% di sản cho Từ thiện.' }
      : will.mode === 'single_heir'
      ? { en: 'Will updated: 100% of estate designated to your chosen sole heir.', vi: 'Đã cập nhật Di chúc: Trao toàn bộ di sản cho 1 người thừa kế duy nhất.' }
      : { en: 'Will updated: Estate will be split equally among all living children.', vi: 'Đã cập nhật Di chúc: Chia đều tài sản cho tất cả các con.' };
  return {
    life: appendLog(next, label, 'neutral', 'willDoc'),
    deltas: [],
    message: label,
    tone: 'positive',
    sound: 'click',
    icon: 'willDoc',
    title: { en: 'Will & Testament', vi: 'Di chúc' },
  };
}

// ==================== SECTION 10: PHILANTHROPY, LOBBYING & MEGAPROJECTS ====================

export function donatePhilanthropy(
  life: LifeState,
  causeId: 'medical' | 'scholarships' | 'disaster',
  amountUsd: number
): ExpansionActionResult {
  const cause = PHILANTHROPY_CAUSES.find((c) => c.id === causeId) ?? PHILANTHROPY_CAUSES[0];
  const title = cause.title;
  if (amountUsd <= 0 || life.cash < amountUsd) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough cash for this philanthropic grant.', vi: 'Chưa đủ tiền mặt cho khoản tài trợ thiện nguyện này.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'philanthropy',
      title,
    };
  }
  const scaleMult = amountUsd >= 100_000_000 ? 2 : amountUsd >= 10_000_000 ? 1.4 : 1;
  const karmaGain = Math.round(cause.karmaGain * scaleMult);
  const approvalGain = Math.round(cause.approvalGain * scaleMult);
  const sp = life.softPower ?? {
    totalDonatedUsd: 0,
    philanthropyGrants: 0,
    lobbyingTaxCutYears: 0,
    lobbyingHeatShieldYears: 0,
    lobbyingGovContractYears: 0,
    megaprojects: [],
  };

  const philanHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 8);
  let next: LifeState = {
    ...life,
    cash: life.cash - amountUsd,
    karma: clampStat(life.karma + karmaGain),
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + philanHapGain) },
    stress: clampStat((life.stress ?? 15) - 6),
    softPower: {
      ...sp,
      totalDonatedUsd: sp.totalDonatedUsd + amountUsd,
      philanthropyGrants: sp.philanthropyGrants + 1,
    },
  };
  if (next.presidency) {
    next = {
      ...next,
      presidency: {
        ...next.presidency,
        publicApproval: clampStat(next.presidency.publicApproval + approvalGain),
      },
    };
  }
  if (next.company) {
    next = {
      ...next,
      company: {
        ...next.company,
        brandReputation: clampStat(next.company.brandReputation + approvalGain),
      },
    };
  }
  const msg: LocalizedText = {
    en: `Your Private Foundation donated to ${cause.title.en} (+${karmaGain} Karma, +${approvalGain}% Public Prestige)!`,
    vi: `Quỹ Thiện nguyện của bạn đã tài trợ cho ${cause.title.vi} (+${karmaGain} Nghiệp lực, +${approvalGain}% Uy tín)!`,
  };
  return {
    life: appendLog(next, msg, 'milestone', 'philanthropy', -amountUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: -amountUsd },
      { id: makeId('d'), stat: 'karma', delta: karmaGain },
      { id: makeId('d'), stat: 'happiness', delta: philanHapGain },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'philanthropy',
    title,
  };
}

export function performPoliticalLobbying(
  life: LifeState,
  optionId: 'tax_cut' | 'heat_shield' | 'defense_contract'
): ExpansionActionResult {
  const opt = LOBBYING_OPTIONS.find((o) => o.id === optionId) ?? LOBBYING_OPTIONS[0];
  if (life.cash < opt.costUsd) {
    return {
      life,
      deltas: [],
      message: { en: 'Insufficient funds for this lobbying campaign.', vi: 'Chưa đủ ngân sách để vận động hành lang.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'lobbying',
      title: opt.title,
    };
  }
  const sp = life.softPower ?? {
    totalDonatedUsd: 0,
    philanthropyGrants: 0,
    lobbyingTaxCutYears: 0,
    lobbyingHeatShieldYears: 0,
    lobbyingGovContractYears: 0,
    megaprojects: [],
  };
  let next: LifeState = {
    ...life,
    cash: life.cash - opt.costUsd,
    karma: clampStat(life.karma - 6),
    softPower: {
      ...sp,
      lobbyingTaxCutYears:
        optionId === 'tax_cut' ? opt.durationYears : sp.lobbyingTaxCutYears,
      lobbyingHeatShieldYears:
        optionId === 'heat_shield' ? opt.durationYears : sp.lobbyingHeatShieldYears,
      lobbyingGovContractYears:
        optionId === 'defense_contract' ? opt.durationYears : sp.lobbyingGovContractYears,
    },
  };
  if (optionId === 'heat_shield') {
    if (next.nepo) {
      next = {
        ...next,
        nepo: { ...next.nepo, auditHeat: clampStat(next.nepo.auditHeat - 35) },
      };
    }
    if (next.uniformed) {
      next = {
        ...next,
        uniformed: {
          ...next.uniformed,
          inspectionHeat: clampStat(next.uniformed.inspectionHeat - 35),
        },
      };
    }
    if (next.intelligence) {
      next = {
        ...next,
        intelligence: {
          ...next.intelligence,
          auditHeat: clampStat(next.intelligence.auditHeat - 35),
        },
      };
    }
  }
  const msg: LocalizedText = {
    en: `Lobbying campaign succeeded: ${opt.title.en} is now active for ${opt.durationYears} years.`,
    vi: `Vận động hành lang thành công: ${opt.title.vi} chính thức có hiệu lực trong ${opt.durationYears} năm.`,
  };
  return {
    life: appendLog(next, msg, 'positive', 'lobbying', -opt.costUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: -opt.costUsd },
      { id: makeId('d'), stat: 'karma', delta: -6 },
    ],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'lobbying',
    title: opt.title,
  };
}

export function investMegaproject(
  life: LifeState,
  projectId: MegaprojectId
): ExpansionActionResult {
  const spec = MEGAPROJECTS.find((m) => m.id === projectId) ?? MEGAPROJECTS[0];
  const sp = life.softPower ?? {
    totalDonatedUsd: 0,
    philanthropyGrants: 0,
    lobbyingTaxCutYears: 0,
    lobbyingHeatShieldYears: 0,
    lobbyingGovContractYears: 0,
    megaprojects: [],
  };
  if (sp.megaprojects.includes(projectId)) {
    return {
      life,
      deltas: [],
      message: { en: 'You already own this operational Megaproject!', vi: 'Bạn đã sở hữu Siêu dự án này!' },
      tone: 'neutral',
      sound: 'click',
      icon: 'megaproject',
      title: spec.title,
    };
  }
  if (life.cash < spec.costUsd) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough liquid cash to fund this Billionaire Megaproject.', vi: 'Chưa đủ tiền mặt để tài trợ Siêu dự án Tỷ phú này.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'megaproject',
      title: spec.title,
    };
  }
  const megaHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 18);
  const next: LifeState = {
    ...life,
    cash: life.cash - spec.costUsd,
    karma: clampStat(life.karma + spec.karmaBonus),
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + megaHapGain) },
    softPower: {
      ...sp,
      megaprojects: [...sp.megaprojects, projectId],
    },
  };
  const msg: LocalizedText = {
    en: `MEGAPROJECT COMMISSIONED! ${spec.title.en} is now operational and generating massive annual tech dividends!`,
    vi: `KHÁNH THÀNH SIÊU DỰ ÁN! ${spec.title.vi} đã vận hành và mang lại cổ tức công nghệ khổng lồ hàng năm!`,
  };
  return {
    life: appendLog(next, msg, 'milestone', 'megaproject', -spec.costUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: -spec.costUsd },
      { id: makeId('d'), stat: 'happiness', delta: megaHapGain },
      { id: makeId('d'), stat: 'karma', delta: spec.karmaBonus },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'megaproject',
    title: spec.title,
  };
}

// ==================== SECTION 11: STRESS & THREE HEALTHCARE TIERS ====================

export function visitHealthcareTier(
  life: LifeState,
  tier: HealthcareTier,
  rng = Math.random
): ExpansionActionResult {
  const spec = HEALTHCARE_TIERS.find((h) => h.id === tier) ?? HEALTHCARE_TIERS[0];
  const key = `health_tier_${tier}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already visited this medical facility this year.', vi: 'Bạn đã khám tại cơ sở y tế này trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
      icon: spec.icon,
      title: spec.name,
    };
  }
  const baseCost = getCountrySalary(
    { usSalary: spec.usCostUsd, vnSalary: spec.vnCostUsd },
    life.countryCode
  );
  const freeStateMedical = Boolean(life.seniorLife?.freeStateMedical);
  const cost = freeStateMedical ? 0 : baseCost;
  if (life.cash < cost) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough cash for this healthcare tier.', vi: 'Chưa đủ tiền mặt cho gói y tế này.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title: spec.name,
    };
  }

  let next: LifeState = {
    ...life,
    cash: life.cash - cost,
    actedThisYear: { ...life.actedThisYear, [key]: true },
  };

  // Public clinic / Private misdiagnosis risk
  if (rng() < spec.misdiagnosisChance) {
    next = {
      ...next,
      stats: {
        ...next.stats,
        health: clampStat(next.stats.health - 4),
        happiness: clampStat(next.stats.happiness - 5),
      },
      stress: clampStat((next.stress ?? 15) + 5),
    };
    const msg: LocalizedText = {
      en: `${spec.name.en} was overcrowded and misdiagnosed your symptoms (-4 Health, +5% Stress).`,
      vi: `${spec.name.vi} quá tải nên bác sĩ chẩn đoán sai triệu chứng (-4 Sức khỏe, +5% Căng thẳng).`,
    };
    return {
      life: appendLog(next, msg, 'negative', spec.icon, -cost),
      deltas: [
        { id: makeId('d'), stat: 'health', delta: -4 },
        { id: makeId('d'), stat: 'stress', delta: 5 },
        ...(cost > 0 ? [{ id: makeId('d'), stat: 'cash' as const, delta: -cost }] : []),
      ],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title: spec.name,
    };
  }

  const healthGain = Math.round(
    spec.healthGainMin + rng() * (spec.healthGainMax - spec.healthGainMin)
  );
  const longevityBonus = rng() < spec.longevityChance ? 2 : 0;

  next = {
    ...next,
    stats: {
      ...next.stats,
      health: clampStat(next.stats.health + healthGain),
      happiness: clampStat(
        next.stats.happiness + applyLooksScaledHappinessDelta(next.stats.looks, 4)
      ),
    },
    stress: clampStat((next.stress ?? 15) - spec.stressRelief),
    longevityBonusYears: Math.min(40, (next.longevityBonusYears ?? 0) + longevityBonus),
  };

  const msg: LocalizedText =
    longevityBonus > 0
      ? {
          en: `${spec.name.en} regenerative therapy restored +${healthGain} Health, cut -${spec.stressRelief}% Stress, and added +${longevityBonus} yrs biological longevity!`,
          vi: `Liệu trình phục hồi tại ${spec.name.vi} tăng +${healthGain} Sức khỏe, giảm -${spec.stressRelief}% Căng thẳng và cộng +${longevityBonus} năm tuổi thọ!`,
        }
      : {
          en: `Treatment at ${spec.name.en} restored +${healthGain} Health and eased -${spec.stressRelief}% Stress.`,
          vi: `Điều trị tại ${spec.name.vi} giúp hồi phục +${healthGain} Sức khỏe và giảm -${spec.stressRelief}% Căng thẳng.`,
        };

  return {
    life: appendLog(next, msg, longevityBonus > 0 ? 'milestone' : 'positive', spec.icon, -cost),
    deltas: [
      { id: makeId('d'), stat: 'health', delta: healthGain },
      { id: makeId('d'), stat: 'stress', delta: -spec.stressRelief },
      ...(cost > 0 ? [{ id: makeId('d'), stat: 'cash' as const, delta: -cost }] : []),
    ],
    message: msg,
    tone: longevityBonus > 0 ? 'milestone' : 'positive',
    sound: 'positive',
    icon: spec.icon,
    title: spec.name,
  };
}

// ==================== SECTION 12: GLOBAL MACRO CYCLES, CRISES & ANNUAL EXPANSION TICK ====================

export function getRealEstatePriceMultiplier(life: LifeState): number {
  return life.marketCycle === 'recession' ? 0.65 : life.marketCycle === 'bull' ? 1.1 : 1.0;
}

export function tickExpansionYear(
  life: LifeState,
  rng = Math.random
): { life: LifeState; logs: LogEntry[]; cashDelta: number } {
  const logs: LogEntry[] = [];
  let cashDelta = 0;
  let next = life;

  // 1. Intelligence Agency annual progression & audit check
  if (next.intelligence) {
    const ag = {
      ...next.intelligence,
      yearsInAgency: next.intelligence.yearsInAgency + 1,
      auditHeat: clampStat(next.intelligence.auditHeat - (next.softPower?.lobbyingHeatShieldYears ? 12 : 4)),
    };
    next = { ...next, intelligence: ag };

    if (ag.auditHeat >= 50 && rng() < (ag.auditHeat - 35) / 100) {
      const fine = Math.round(ag.divertedUsd * 0.6);
      next = {
        ...next,
        pendingTrial: createPendingTrial(
          { en: 'Black-Budget Embezzlement', vi: 'Tham ô Ngân sách Mật' },
          {
            en: 'Internal Security audited your offshore transfers from the Agency Black Budget.',
            vi: 'Cơ quan An ninh Nội bộ phát hiện bạn rút ruột Ngân sách Mật ra nước ngoài.',
          },
          {
            severity: 'severe',
            violent: false,
            basePrisonYears: 6,
            fineUsd: fine,
            source: 'agency',
          },
          rng
        ),
      };
      logs.push({
        id: makeId('log'),
        age: next.age,
        tone: 'crime',
        icon: 'courtroom',
        text: {
          en: 'INTERNAL SECURITY WARRANT! You were indicted for diverting Intelligence Black-Budget funds—prepare for Courtroom Trial!',
          vi: 'LỆNH KHỞI TỐ TỐI MẬT! Bạn bị truy tố vì rút ruột Ngân sách Mật Cục Tình báo—chuẩn bị hầu tòa!',
        },
      });
    }
  }

  // 2. Soft Power: Megaproject Dividends & Lobbying Duration Tick
  const sp = next.softPower ?? {
    totalDonatedUsd: 0,
    philanthropyGrants: 0,
    lobbyingTaxCutYears: 0,
    lobbyingHeatShieldYears: 0,
    lobbyingGovContractYears: 0,
    megaprojects: [],
  };
  let megaDiv = 0;
  for (const id of sp.megaprojects) {
    const spec = MEGAPROJECTS.find((m) => m.id === id);
    if (spec) megaDiv += spec.annualDividendUsd;
  }
  if (megaDiv > 0) {
    cashDelta += megaDiv;
    logs.push({
      id: makeId('log'),
      age: next.age,
      tone: 'positive',
      icon: 'megaproject',
      amountUsd: megaDiv,
      text: {
        en: 'Annual royalties & tech dividends arrived from your operational Billionaire Megaprojects.',
        vi: 'Cổ tức công nghệ hàng năm từ các Siêu dự án Tỷ phú đã chuyển vào tài khoản.',
      },
    });
  }
  if (sp.lobbyingGovContractYears > 0) {
    const contractGain = next.company ? 22_000_000 : 8_000_000;
    cashDelta += contractGain;
    logs.push({
      id: makeId('log'),
      age: next.age,
      tone: 'positive',
      icon: 'lobbying',
      amountUsd: contractGain,
      text: {
        en: 'Lobbied State Defense / Infrastructure Contract paid out annual revenue.',
        vi: 'Hợp đồng Quốc phòng / Hạ tầng nhờ vận động hành lang mang về doanh thu năm.',
      },
    });
  }
  next = {
    ...next,
    softPower: {
      ...sp,
      lobbyingTaxCutYears: Math.max(0, sp.lobbyingTaxCutYears - 1),
      lobbyingHeatShieldYears: Math.max(0, sp.lobbyingHeatShieldYears - 1),
      lobbyingGovContractYears: Math.max(0, sp.lobbyingGovContractYears - 1),
    },
  };

  // 3. Stress & Burnout Annual Tick
  let annualStressDelta = -4; // natural baseline rest
  if (next.company) annualStressDelta += 10;
  if (next.presidency) annualStressDelta += 14;
  if (next.uniformed) annualStressDelta += 7;
  if (next.intelligence) annualStressDelta += 9;
  const nextStress = clampStat((next.stress ?? 15) + annualStressDelta);
  next = { ...next, stress: nextStress };

  if (nextStress >= 100 && next.age >= 16) {
    next = {
      ...next,
      stress: 72,
      stats: {
        ...next.stats,
        health: clampStat(next.stats.health - 18),
        happiness: clampStat(next.stats.happiness - 10),
      },
    };
    logs.push({
      id: makeId('log'),
      age: next.age,
      tone: 'negative',
      icon: 'stress',
      text: {
        en: 'SEVERE BURNOUT & CARDIAC WARNING! Reaching 100% Stress landed you in emergency care (-18 Health). Rest, meditate, or visit a hospital!',
        vi: 'KIỆT SỨC & CẢNH BÁO TIM MẠCH! Căng thẳng chạm 100% khiến bạn phải nhập viện cấp cứu (-18 Sức khỏe). Hãy nghỉ ngơi hoặc điều trị ngay!',
      },
    });
  }

  // 4. Macroeconomic Cycles (shifting every 3-6 years) & Decade-Scale World Crises
  let macroLeft = (next.macroYearsLeft ?? 4) - 1;
  let nextCycle = next.marketCycle;
  if (macroLeft <= 0) {
    macroLeft = 3 + Math.floor(rng() * 4); // 3 to 6 years
    const roll = rng();
    nextCycle = roll < 0.36 ? 'bull' : roll < 0.72 ? 'sideways' : 'recession';
    if (nextCycle !== next.marketCycle) {
      logs.push({
        id: makeId('log'),
        age: next.age,
        tone: nextCycle === 'recession' ? 'negative' : nextCycle === 'bull' ? 'positive' : 'neutral',
        icon: 'worldCrisis',
        text:
          nextCycle === 'recession'
            ? {
                en: 'GLOBAL RECESSION BEGINS! Stock and Real Estate prices plunged 35%—prime buying opportunity for cash holders.',
                vi: 'SUY THOÁI KINH TẾ TOÀN CẦU! Giá chứng khoán & bất động sản giảm sốc 35%—cơ hội bắt đáy cho người giữ tiền mặt.',
              }
            : nextCycle === 'bull'
            ? {
                en: 'GLOBAL ECONOMIC BOOM! Equities, crypto, and rental yields are surging.',
                vi: 'KINH TẾ TOÀN CẦU BÙNG NỔ! Chứng khoán, tiền số và lợi suất cho thuê tăng trưởng mạnh.',
              }
            : {
                en: 'Global markets entered a calm stagnation phase with steady prices.',
                vi: 'Kinh tế toàn cầu bước vào chu kỳ đi ngang ổn định.',
              },
      });
    }
  }

  let nextCrisis = next.worldCrisis;
  if (nextCrisis) {
    const rem = nextCrisis.yearsLeft - 1;
    if (rem <= 0) {
      const ended = WORLD_CRISES[nextCrisis.id];
      nextCrisis = null;
      logs.push({
        id: makeId('log'),
        age: next.age,
        tone: 'positive',
        icon: 'worldCrisis',
        text: {
          en: `The ${ended.title.en} has finally subsided and global life is normalizing.`,
          vi: `Biến cố ${ended.title.vi} đã kết thúc, kinh tế và đời sống toàn cầu phục hồi.`,
        },
      });
    } else {
      nextCrisis = { ...nextCrisis, yearsLeft: rem };
      if (nextCrisis.id === 'pandemic') {
        next = {
          ...next,
          stats: { ...next.stats, health: clampStat(next.stats.health - 4) },
        };
      } else if (nextCrisis.id === 'energy_shock' && next.presidency) {
        next = {
          ...next,
          presidency: {
            ...next.presidency,
            publicApproval: clampStat(next.presidency.publicApproval - 6),
          },
        };
      }
    }
  } else if (next.age >= 14 && next.age % 10 === 0 && rng() < 0.65) {
    const crisisIds: WorldCrisisId[] = ['pandemic', 'ai_wave', 'energy_shock'];
    const pickedId = crisisIds[Math.floor(rng() * crisisIds.length)];
    const spec = WORLD_CRISES[pickedId];
    nextCrisis = { id: pickedId, yearsLeft: spec.durationYears };
    logs.push({
      id: makeId('log'),
      age: next.age,
      tone: 'negative',
      icon: 'worldCrisis',
      text: {
        en: `WORLD CRISIS: ${spec.title.en}! ${spec.summary.en}`,
        vi: `BIẾN CỐ TOÀN CẦU: ${spec.title.vi}! ${spec.summary.vi}`,
      },
    });
  }

  next = {
    ...next,
    cash: next.cash + cashDelta,
    marketCycle: nextCycle,
    macroYearsLeft: macroLeft,
    worldCrisis: nextCrisis,
  };

  return { life: next, logs, cashDelta };
}
