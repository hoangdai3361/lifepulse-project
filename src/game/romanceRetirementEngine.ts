import { calculateNetIncome } from '../data/livingEconomy';
import { getCountrySalary } from '../data/careers';
import { computeNetWorth } from '../data/ribbons';
import {
  DATING_ACTIONS,
  DATING_CHANNELS,
  getCountryRetirementSpec,
  getWeddingTierCostUsd,
  MENTOR_HEIR_OUTCOMES,
  RING_TIERS,
  WEDDING_TIERS,
  type DatingActionId,
  type DatingCandidate,
  type DatingChannelId,
  type PersonalityTraitId,
  type RingTierId,
  type WeddingTierId,
} from '../data/romanceRetirement';
import { getUniformedRankSpec } from '../data/uniformed';
import type {
  ActionIconName,
  FloatingStatPill,
  LifeState,
  LocalizedText,
  LogEntry,
  Person,
} from '../types';
import { clampStat, makeId } from '../utils/format';
import { pickDefaultAppearanceForCountry } from '../utils/avatarProfile';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface RomanceRetirementResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
  icon?: ActionIconName;
  title?: LocalizedText;
  proposalAccepted?: boolean;
  proposedPartnerId?: string;
}

const COUNTRY_CANDIDATE_NAMES: Record<string, { male: string[]; female: string[] }> = {
  VN: {
    male: ['Nguyễn Minh Quân', 'Trần Hoàng Nam', 'Lê Gia Bảo', 'Phạm Đức Anh', 'Vũ Tuấn Kiệt', 'Đặng Quốc Khánh'],
    female: ['Nguyễn Thảo Vy', 'Trần Ngọc Hân', 'Lê Khánh Linh', 'Phạm Minh Châu', 'Vũ Thanh Hà', 'Bùi Phương Anh'],
  },
  US: {
    male: ['Ethan Carter', 'Lucas Bennett', 'Noah Mitchell', 'Daniel Brooks', 'Liam Hayes', 'Owen Sterling'],
    female: ['Claire Bennett', 'Hannah Brooks', 'Sophia Parker', 'Maya Lin', 'Olivia Grant', 'Nora Vance'],
  },
  KR: {
    male: ['Kim Min-jun', 'Lee Seo-jun', 'Park Ji-hoon', 'Choi Hyun-woo', 'Jung Do-yun', 'Kang Tae-oh'],
    female: ['Kim Seo-yeon', 'Lee Ji-min', 'Park Ha-eun', 'Choi Soo-bin', 'Jung Ye-jin', 'Han Chae-won'],
  },
  JP: {
    male: ['Sato Haruto', 'Takahashi Ren', 'Tanaka Yuto', 'Watanabe Sora', 'Ito Kaito', 'Kobayashi Daiki'],
    female: ['Sato Yui', 'Takahashi Hina', 'Tanaka Aoi', 'Watanabe Sakura', 'Ito Mei', 'Kobayashi Rin'],
  },
  UK: {
    male: ['Oliver Bennett', 'Arthur Clarke', 'Henry Lawson', 'Edward Whitmore', 'George Hughes', 'James Thornton'],
    female: ['Charlotte Davies', 'Eleanor Wright', 'Amelia Clarke', 'Beatrice Turner', 'Clara Hughes', 'Grace Bennett'],
  },
};

const CANDIDATE_JOBS: Array<{ title: LocalizedText; baseUsSalary: number; tier: 'entry' | 'mid' | 'elite' }> = [
  { title: { en: 'University Teaching Assistant', vi: 'Trợ giảng Đại học' }, baseUsSalary: 36_000, tier: 'entry' },
  { title: { en: 'Junior Graphic Designer', vi: 'Chuyên viên Thiết kế' }, baseUsSalary: 48_000, tier: 'entry' },
  { title: { en: 'Registered Nurse', vi: 'Điều dưỡng viên' }, baseUsSalary: 68_000, tier: 'mid' },
  { title: { en: 'Software Engineer', vi: 'Kỹ sư Phần mềm' }, baseUsSalary: 118_000, tier: 'mid' },
  { title: { en: 'Corporate Accountant', vi: 'Kế toán Doanh nghiệp' }, baseUsSalary: 82_000, tier: 'mid' },
  { title: { en: 'Architect', vi: 'Kiến trúc sư' }, baseUsSalary: 92_000, tier: 'mid' },
  { title: { en: 'Investment Banking Director', vi: 'Giám đốc Ngân hàng Đầu tư' }, baseUsSalary: 320_000, tier: 'elite' },
  { title: { en: 'Senior Surgeon', vi: 'Bác sĩ Phẫu thuật Cấp cao' }, baseUsSalary: 380_000, tier: 'elite' },
  { title: { en: 'Managing Law Partner', vi: 'Luật sư Điều hành' }, baseUsSalary: 290_000, tier: 'elite' },
  { title: { en: 'Conglomerate Heir & Executive', vi: 'Lãnh đạo Tập đoàn Gia đình' }, baseUsSalary: 460_000, tier: 'elite' },
];

const TRAITS: PersonalityTraitId[] = ['loyal', 'ambitious', 'frugal', 'materialistic'];

function appendLog(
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
        icon,
        ...(typeof amountUsd === 'number' ? { amountUsd } : {}),
      },
    ],
  };
}

export function generateDatingCandidates(
  life: LifeState,
  channel: DatingChannelId,
  rng = Math.random
): { life: LifeState; candidates: DatingCandidate[]; error?: LocalizedText } {
  const spec = DATING_CHANNELS.find((c) => c.id === channel) ?? DATING_CHANNELS[0];
  if (life.age < spec.minAge) {
    return {
      life,
      candidates: [],
      error: {
        en: `Requires age ${spec.minAge}+ to use ${spec.name.en}.`,
        vi: `Cần từ ${spec.minAge} tuổi để sử dụng kênh ${spec.name.vi}.`,
      },
    };
  }
  if (life.cash < spec.baseFeeUsd) {
    return {
      life,
      candidates: [],
      error: {
        en: 'Insufficient cash for this matchmaking channel.',
        vi: 'Không đủ tiền mặt cho kênh tìm kiếm này.',
      },
    };
  }

  const namesPool = COUNTRY_CANDIDATE_NAMES[life.countryCode] ?? COUNTRY_CANDIDATE_NAMES.US;
  const preferredGender: 'male' | 'female' = life.gender === 'male' ? 'female' : 'male';
  const candidates: DatingCandidate[] = [];

  for (let i = 0; i < 3; i++) {
    const ownBinaryGender: 'male' | 'female' = life.gender === 'female' ? 'female' : 'male';
    const g: 'male' | 'female' = i === 2 && rng() < 0.25 ? ownBinaryGender : preferredGender;
    const pool = namesPool[g];
    const name = pool[Math.floor(rng() * pool.length)] ?? pool[0];
    const ageOffset = Math.floor(rng() * 7) - 3;
    const candAge = Math.max(spec.minAge, Math.min(82, life.age + ageOffset));

    let jobPool = CANDIDATE_JOBS.filter((j) => j.tier !== 'elite');
    if (channel === 'elite_agency') {
      jobPool = CANDIDATE_JOBS.filter((j) => j.tier === 'elite');
    } else if (channel === 'social_circle' && life.age < 22) {
      jobPool = CANDIDATE_JOBS.filter((j) => j.tier === 'entry');
    }
    const job = jobPool[Math.floor(rng() * jobPool.length)] ?? CANDIDATE_JOBS[0];
    const isStudent = candAge < 21 && channel === 'social_circle';
    const grossAnnualIncomeUsd = isStudent
      ? 0
      : Math.round(
          getCountrySalary(
            { usSalary: job.baseUsSalary, vnSalary: Math.round(job.baseUsSalary * 0.16) },
            life.countryCode
          ) *
            (0.88 + rng() * 0.28)
        );
    const netCalc = calculateNetIncome(grossAnnualIncomeUsd, life.countryCode);
    const netWorthBase =
      channel === 'elite_agency'
        ? Math.round(grossAnnualIncomeUsd * (2.8 + rng() * 4.5) + 250_000)
        : Math.round(grossAnnualIncomeUsd * (0.5 + rng() * 1.8));
    const looks = clampStat(
      Math.round((channel === 'elite_agency' ? 68 : 48) + rng() * 32)
    );
    const smarts = clampStat(
      Math.round((channel === 'elite_agency' ? 72 : 45) + rng() * 30)
    );
    const trait = TRAITS[Math.floor(rng() * TRAITS.length)];
    const appearance = pickDefaultAppearanceForCountry(life.countryCode, {}, rng);

    candidates.push({
      id: makeId('cand'),
      name,
      gender: g,
      age: candAge,
      occupation: isStudent ? { en: 'University Student', vi: 'Sinh viên Đại học' } : job.title,
      grossAnnualIncomeUsd,
      netAnnualIncomeUsd: netCalc.netUsd,
      netWorthUsd: netWorthBase,
      looks,
      smarts,
      personalityTrait: trait,
      race: appearance.race,
      skinTone: appearance.skinTone,
      hairColor: appearance.hairColor,
      eyeColor: appearance.eyeColor,
    });
  }

  const nextLife: LifeState =
    spec.baseFeeUsd > 0
      ? { ...life, cash: life.cash - spec.baseFeeUsd }
      : life;

  return { life: nextLife, candidates };
}

export function startDatingCandidate(
  life: LifeState,
  candidate: DatingCandidate
): RomanceRetirementResult {
  const existing = life.relationships.find(
    (p) => (p.role === 'partner' || p.role === 'spouse') && p.alive
  );
  if (existing) {
    return {
      life,
      deltas: [],
      message: {
        en: `You are already in a relationship with ${existing.name}. End your current relationship first.`,
        vi: `Bạn hiện đã có mối quan hệ tình cảm với ${existing.name}. Hãy kết thúc mối quan hệ hiện tại trước.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'findLove',
      title: { en: 'Already Committed', vi: 'Đã có Mối quan hệ' },
    };
  }

  const newPartner: Person = {
    id: makeId('p'),
    name: candidate.name,
    role: 'partner',
    gender: candidate.gender,
    age: candidate.age,
    relationship: 62,
    alive: true,
    annualIncome: candidate.grossAnnualIncomeUsd,
    netWorth: candidate.netWorthUsd,
    jobTitle: candidate.occupation,
    personalityTrait: candidate.personalityTrait,
    looks: candidate.looks,
    smarts: candidate.smarts,
    yearsDated: 0,
    ...(candidate.race ? { race: candidate.race } : {}),
    ...(candidate.skinTone ? { skinTone: candidate.skinTone } : {}),
    ...(candidate.hairColor ? { hairColor: candidate.hairColor } : {}),
    ...(candidate.eyeColor ? { eyeColor: candidate.eyeColor } : {}),
  };

  const msg: LocalizedText = {
    en: `Started dating ${candidate.name} (${candidate.occupation.en}).`,
    vi: `Bắt đầu hẹn hò cùng ${candidate.name} (${candidate.occupation.vi}).`,
  };
  const startHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 8);
  const next: LifeState = {
    ...life,
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + startHapGain) },
    relationships: [newPartner, ...life.relationships],
  };

  return {
    life: appendLog(next, msg, 'positive', 'findLove'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: startHapGain }],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'findLove',
    title: { en: 'New Relationship', vi: 'Bắt đầu Hẹn hò' },
  };
}

export function performDatingAction(
  life: LifeState,
  partnerId: string,
  actionId: DatingActionId,
  rng = Math.random
): RomanceRetirementResult {
  const person = life.relationships.find(
    (p) => p.id === partnerId && (p.role === 'partner' || p.role === 'spouse') && p.alive
  );
  const spec = DATING_ACTIONS.find((a) => a.id === actionId) ?? DATING_ACTIONS[0];
  if (!person) {
    return {
      life,
      deltas: [],
      message: { en: 'Partner not found.', vi: 'Không tìm thấy đối tượng hẹn hò.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title: spec.label,
    };
  }

  const key = `dating_${partnerId}_${actionId}`;
  if (actionId !== 'break_up' && life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already completed this romantic activity this year.',
        vi: 'Bạn đã thực hiện hoạt động tình cảm này trong năm nay.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: spec.icon,
      title: spec.label,
    };
  }

  const cost = spec.baseCostUsd;
  if (life.cash < cost) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough cash for this activity.', vi: 'Chưa đủ tiền mặt cho hoạt động này.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title: spec.label,
    };
  }

  const outcome = spec.outcomes[Math.floor(rng() * spec.outcomes.length)] ?? spec.outcomes[0];
  let relDelta = outcome.relDelta;
  if (actionId === 'give_gift' && person.personalityTrait === 'materialistic') {
    relDelta += 5;
  } else if (actionId === 'weekend_getaway' && person.personalityTrait === 'frugal') {
    relDelta -= 2;
  }

  if (actionId === 'break_up') {
    const next: LifeState = {
      ...life,
      stats: {
        ...life.stats,
        happiness: clampStat(life.stats.happiness + (outcome.statDelta.happiness ?? -8)),
        smarts: clampStat(life.stats.smarts + (outcome.statDelta.smarts ?? 0)),
      },
      relationships: life.relationships.filter((p) => p.id !== partnerId),
    };
    return {
      life: appendLog(next, outcome.text, 'neutral', spec.icon),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: outcome.statDelta.happiness ?? -8 }],
      message: outcome.text,
      tone: 'neutral',
      sound: 'negative',
      icon: spec.icon,
      title: spec.label,
    };
  }

  const actionHapDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    outcome.statDelta.happiness ?? 0
  );
  const next: LifeState = {
    ...life,
    cash: life.cash - cost,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + actionHapDelta),
      health: clampStat(life.stats.health + (outcome.statDelta.health ?? 0)),
      smarts: clampStat(life.stats.smarts + (outcome.statDelta.smarts ?? 0)),
    },
    relationships: life.relationships.map((p) =>
      p.id === partnerId
        ? { ...p, relationship: clampStat(p.relationship + relDelta) }
        : p
    ),
  };

  const deltas: FloatingStatPill[] = [];
  if (cost > 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: -cost });
  if (actionHapDelta) {
    deltas.push({ id: makeId('d'), stat: 'happiness', delta: actionHapDelta });
  }

  return {
    life: appendLog(next, outcome.text, relDelta >= 0 ? 'positive' : 'negative', spec.icon, cost ? -cost : undefined),
    deltas,
    message: outcome.text,
    tone: relDelta >= 0 ? 'positive' : 'negative',
    sound: relDelta >= 0 ? 'positive' : 'negative',
    icon: spec.icon,
    title: spec.label,
  };
}

export function proposeMarriage(
  life: LifeState,
  partnerId: string,
  ringId: RingTierId,
  rng = Math.random
): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Marriage Proposal', vi: 'Lời Cầu hôn' };
  const partner = life.relationships.find(
    (p) => p.id === partnerId && p.role === 'partner' && p.alive
  );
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
  if (life.age < 18) {
    return {
      life,
      deltas: [],
      message: { en: 'Must be at least 18 years old to propose.', vi: 'Cần đủ 18 tuổi để cầu hôn.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'ring',
      title,
    };
  }
  const yearsDated = partner.yearsDated ?? 0;
  if (partner.relationship < 75 || yearsDated < 1) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires Relationship ≥ 75% and at least 1 year of dating before proposing.',
        vi: 'Cần Mức gắn kết ≥ 75% và hẹn hò ít nhất 1 năm trước khi cầu hôn.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'ring',
      title,
    };
  }

  const ring = RING_TIERS.find((r) => r.id === ringId) ?? RING_TIERS[0];
  if (life.cash < ring.costUsd) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough cash to purchase this engagement ring.', vi: 'Chưa đủ tiền mua nhẫn cầu hôn này.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'ring',
      title,
    };
  }

  let acceptOdds = 0.55 + (partner.relationship - 75) * 0.012 + ring.oddsBonus;
  if (partner.personalityTrait === 'materialistic' && ring.id === 'simple_band') {
    acceptOdds -= 0.28;
  } else if (partner.personalityTrait === 'loyal') {
    acceptOdds += 0.1;
  }
  acceptOdds = Math.max(0.15, Math.min(0.98, acceptOdds));

  const accepted = rng() < acceptOdds;
  const baseLife: LifeState = {
    ...life,
    cash: life.cash - ring.costUsd,
  };

  if (!accepted) {
    const next: LifeState = {
      ...baseLife,
      stats: { ...baseLife.stats, happiness: clampStat(baseLife.stats.happiness - 10) },
      relationships: baseLife.relationships.map((p) =>
        p.id === partnerId ? { ...p, relationship: clampStat(p.relationship - 12) } : p
      ),
    };
    const msg: LocalizedText = {
      en: `${partner.name} politely declined your proposal for now, feeling they need more time.`,
      vi: `${partner.name} lịch sự từ chối lời cầu hôn vào lúc này và muốn có thêm thời gian suy nghĩ.`,
    };
    return {
      life: appendLog(next, msg, 'negative', 'ring', -ring.costUsd),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: -ring.costUsd },
        { id: makeId('d'), stat: 'happiness', delta: -10 },
      ],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'ring',
      title,
      proposalAccepted: false,
    };
  }

  const msg: LocalizedText = {
    en: `${partner.name} accepted your proposal with the ${ring.name.en}! Proceed to Wedding & Prenup planning.`,
    vi: `${partner.name} đã đồng ý lời cầu hôn với chiếc ${ring.name.vi}! Hãy chọn gói Đám cưới & Hợp đồng Tiền hôn nhân.`,
  };
  return {
    life: appendLog(baseLife, msg, 'milestone', 'ring', -ring.costUsd),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: -ring.costUsd }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'ring',
    title,
    proposalAccepted: true,
    proposedPartnerId: partnerId,
  };
}

export function completeWeddingAndPrenup(
  life: LifeState,
  partnerId: string,
  weddingTierId: WeddingTierId,
  requestPrenup: boolean,
  rng = Math.random
): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Wedding & Prenup', vi: 'Đám cưới & Tiền hôn nhân' };
  const partner = life.relationships.find(
    (p) => p.id === partnerId && p.role === 'partner' && p.alive
  );
  if (!partner) {
    return {
      life,
      deltas: [],
      message: { en: 'Fiancé(e) not found.', vi: 'Không tìm thấy vị hôn phu/hôn thê.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'weddingTier',
      title,
    };
  }

  const tier = WEDDING_TIERS.find((w) => w.id === weddingTierId) ?? WEDDING_TIERS[0];
  const weddingCost = getWeddingTierCostUsd(weddingTierId, life.countryCode);
  const prenupLegalFee = requestPrenup ? 2_500 : 0;
  const totalCost = weddingCost + prenupLegalFee;
  if (life.cash < totalCost) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient funds for the selected wedding tier and legal fees.',
        vi: 'Chưa đủ ngân sách cho gói đám cưới và chi phí pháp lý đã chọn.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'weddingTier',
      title,
    };
  }

  let relDelta = 8;
  if (requestPrenup) {
    const trait = partner.personalityTrait ?? 'loyal';
    if (trait === 'materialistic') {
      relDelta = -18;
      if (rng() < 0.42) {
        const refused: LifeState = {
          ...life,
          relationships: life.relationships.map((p) =>
            p.id === partnerId ? { ...p, relationship: clampStat(p.relationship - 25) } : p
          ),
        };
        const refuseMsg: LocalizedText = {
          en: `${partner.name} refused to sign the Prenuptial Agreement and called off the wedding ceremony.`,
          vi: `${partner.name} từ chối ký Hợp đồng Tiền hôn nhân và hủy bỏ lễ cưới.`,
        };
        return {
          life: appendLog(refused, refuseMsg, 'negative', 'prenup'),
          deltas: [],
          message: refuseMsg,
          tone: 'negative',
          sound: 'negative',
          icon: 'prenup',
          title,
        };
      }
    } else if (trait === 'loyal') {
      relDelta = -6;
    } else {
      // Ambitious / frugal partners view prenups pragmatically
      relDelta = -2;
    }
  }

  const preMaritalNetWorth = computeNetWorth(life);
  const nextPop =
    typeof life.popularity === 'number'
      ? clampStat(life.popularity + Math.round(tier.prestigeBonus * 0.4))
      : life.popularity;

  const weddingHapGain = applyLooksScaledHappinessDelta(life.stats.looks, tier.happinessBonus);
  const next: LifeState = {
    ...life,
    cash: life.cash - totalCost,
    popularity: nextPop,
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + weddingHapGain),
    },
    stress: clampStat((life.stress ?? 15) - 10),
    relationships: life.relationships.map((p) =>
      p.id === partnerId
        ? {
            ...p,
            role: 'spouse' as const,
            hasPrenup: requestPrenup,
            marriedAge: life.age,
            preMaritalNetWorthUsd: preMaritalNetWorth,
            stayAtHomeParent: false,
            relationship: clampStat(p.relationship + relDelta),
          }
        : p
    ),
  };

  const msg: LocalizedText = {
    en: `Married ${partner.name} via ${tier.name.en}${
      requestPrenup ? ' with a signed Prenuptial Agreement' : ''
    }. Your dual-income household and 50/50 rent split are now active.`,
    vi: `Chính thức kết hôn với ${partner.name} theo hình thức ${tier.name.vi}${
      requestPrenup ? ' kèm Hợp đồng Tiền hôn nhân' : ''
    }. Chế độ thu nhập kép và chia đôi 50/50 tiền thuê nhà đã được kích hoạt.`,
  };

  return {
    life: appendLog(next, msg, 'milestone', 'weddingTier', -totalCost),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: -totalCost },
      { id: makeId('d'), stat: 'happiness', delta: weddingHapGain },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'weddingTier',
    title,
  };
}

export function toggleSpouseStayAtHome(
  life: LifeState,
  spouseId: string
): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Household Arrangement', vi: 'Phân công Gia đình' };
  const spouse = life.relationships.find(
    (p) => p.id === spouseId && p.role === 'spouse' && p.alive
  );
  const hasLivingChild = life.relationships.some((p) => p.role === 'child' && p.alive && p.age < 18);
  if (!spouse) {
    return {
      life,
      deltas: [],
      message: { en: 'Spouse not found.', vi: 'Không tìm thấy vợ/chồng.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'stayAtHome',
      title,
    };
  }
  if (!hasLivingChild && !spouse.stayAtHomeParent) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Stay-at-Home Parent arrangement is available when raising children under 18.',
        vi: 'Chế độ Ở nhà chăm sóc gia đình áp dụng khi hai bạn đang nuôi con dưới 18 tuổi.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'stayAtHome',
      title,
    };
  }

  const nextFlag = !spouse.stayAtHomeParent;
  const next: LifeState = {
    ...life,
    relationships: life.relationships.map((p) =>
      p.id === spouseId ? { ...p, stayAtHomeParent: nextFlag } : p
    ),
  };
  const msg: LocalizedText = nextFlag
    ? {
        en: `${spouse.name} stepped back to become a Stay-at-Home Parent, boosting your children’s Smarts and Happiness each year.`,
        vi: `${spouse.name} tạm dừng công việc để toàn tâm chăm sóc con cái, giúp tăng Trí tuệ và Hạnh phúc cho các con mỗi năm.`,
      }
    : {
        en: `${spouse.name} returned to their career, restoring your dual-income household.`,
        vi: `${spouse.name} đã quay lại sự nghiệp, khôi phục nguồn thu nhập kép cho gia đình.`,
      };
  return {
    life: appendLog(next, msg, 'positive', 'stayAtHome'),
    deltas: [],
    message: msg,
    tone: 'positive',
    sound: 'click',
    icon: 'stayAtHome',
    title,
  };
}

export function executeDivorceWithSettlement(
  life: LifeState,
  spouseId: string
): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Divorce & Asset Division', vi: 'Ly hôn & Chia tài sản' };
  const spouse = life.relationships.find((p) => p.id === spouseId && p.role === 'spouse');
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
  const marriedAge = spouse.marriedAge ?? life.age;
  let lostCash = 0;
  let nextAssets = life.assets;
  let nextCompany = life.company;
  let alimonyAnnualUsd = 0;
  let alimonyYearsLeft = 0;

  if (protectedByPrenup) {
    // Prenup protects pre-marital net worth, real estate, and company equity; only post-marriage joint cash surplus splits 50/50
    const preNet = spouse.preMaritalNetWorthUsd ?? life.cash;
    const jointSurplus = Math.max(0, life.cash - preNet);
    lostCash = Math.round(jointSurplus * 0.5);
  } else {
    lostCash = Math.round(life.cash * 0.5);
    const postMarriageRE = life.assets.filter(
      (a) => a.category === 'realestate' && a.purchasedAge >= marriedAge
    );
    const giveUpIds = new Set(
      postMarriageRE.slice(Math.ceil(postMarriageRE.length / 2)).map((a) => a.uid)
    );
    nextAssets = life.assets.filter((a) => !giveUpIds.has(a.uid));
    if (life.company) {
      nextCompany = {
        ...life.company,
        ceoOwnershipPct: Number((life.company.ceoOwnershipPct * 0.5).toFixed(4)),
      };
    }
    const playerEarned = life.career?.salary ?? life.lastAnnualIncome ?? 0;
    const spouseEarned = spouse.stayAtHomeParent ? 0 : spouse.annualIncome ?? 0;
    if (playerEarned > spouseEarned * 1.6 && playerEarned >= 35_000) {
      alimonyAnnualUsd = Math.round((playerEarned - spouseEarned) * 0.16);
      alimonyYearsLeft = 5;
    }
  }

  const prevSenior = life.seniorLife ?? {
    retiredAge: null,
    annualPensionUsd: 0,
    isMilitaryOfficerPension: false,
    freeStateMedical: false,
    nationalHonor: false,
    memoirProgress: 0,
    memoirPublished: false,
    annualBookRoyaltyUsd: 0,
    alimonyAnnualUsd: 0,
    alimonyYearsLeft: 0,
  };

  const next: LifeState = {
    ...life,
    cash: Math.max(0, life.cash - lostCash),
    assets: nextAssets,
    company: nextCompany,
    seniorLife: {
      ...prevSenior,
      alimonyAnnualUsd: prevSenior.alimonyAnnualUsd + alimonyAnnualUsd,
      alimonyYearsLeft: Math.max(prevSenior.alimonyYearsLeft, alimonyYearsLeft),
    },
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 14) },
    stress: clampStat((life.stress ?? 15) + 18),
    relationships: life.relationships.filter((p) => p.id !== spouseId),
  };

  const msg: LocalizedText = protectedByPrenup
    ? {
        en: `Divorced ${spouse.name}. Your Prenuptial Agreement preserved your pre-marital net worth, real estate, and company shares; only joint post-marriage cash savings were divided.`,
        vi: `Ly hôn với ${spouse.name}. Hợp đồng Tiền hôn nhân đã bảo toàn tài sản trước hôn nhân, bất động sản và cổ phần; chỉ chia phần tiền tiết kiệm chung phát sinh sau khi cưới.`,
      }
    : {
        en: `Divorced ${spouse.name} without a prenup. Marital cash, post-marriage real estate, and company equity were split 50/50${
          alimonyAnnualUsd > 0 ? ', with 5 years of annual support obligations' : ''
        }.`,
        vi: `Ly hôn với ${spouse.name} không có hợp đồng tiền hôn nhân. Tiền mặt, bất động sản sau hôn nhân và cổ phần đã bị chia đôi 50/50${
          alimonyAnnualUsd > 0 ? ', kèm nghĩa vụ cấp dưỡng hàng năm trong 5 năm' : ''
        }.`,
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

export function promoteToBestFriend(
  life: LifeState,
  friendId: string
): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Best Friend', vi: 'Bạn thân' };
  const friend = life.relationships.find(
    (p) => p.id === friendId && p.role === 'friend' && p.alive
  );
  if (!friend) {
    return {
      life,
      deltas: [],
      message: { en: 'Friend not found.', vi: 'Không tìm thấy bạn bè.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'bestFriend',
      title,
    };
  }
  if (friend.relationship < 75) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires at least 75% Relationship to make someone your Best Friend.',
        vi: 'Cần ít nhất 75% Mức gắn kết để trở thành Bạn thân.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'bestFriend',
      title,
    };
  }

  const bffHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 5);
  const next: LifeState = {
    ...life,
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + bffHapGain) },
    relationships: life.relationships.map((p) =>
      p.id === friendId
        ? { ...p, isBestFriend: true, relationship: Math.max(85, p.relationship) }
        : p
    ),
  };
  const msg: LocalizedText = {
    en: `${friend.name} is now officially your Best Friend!`,
    vi: `${friend.name} đã chính thức trở thành Bạn thân của bạn!`,
  };
  return {
    life: appendLog(next, msg, 'positive', 'bestFriend'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: bffHapGain }],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'bestFriend',
    title,
  };
}

// ===================== 2. RETIREMENT, PENSIONS & SENIOR LIFE (AGES 60+) =====================

export function retireWithPension(life: LifeState): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Retirement & Lifetime Pension', vi: 'Nghỉ hưu & Lương hưu Trọn đời' };
  if (life.isMutant) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Senior retirement protocols apply only to normal human lives.',
        vi: 'Chế độ nghỉ hưu và lương hưu chỉ áp dụng cho nhân vật người bình thường.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'retire',
      title,
    };
  }
  if (life.age < 60) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Retirement unlocks starting at age 60.',
        vi: 'Chế độ nghỉ hưu bắt đầu mở khóa từ tuổi 60.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'retire',
      title,
    };
  }

  const spec = getCountryRetirementSpec(life.countryCode);
  const isOfficer = Boolean(life.uniformed);
  const hasCareer = Boolean(life.career && !life.career.retired);
  if (!isOfficer && !hasCareer) {
    return {
      life,
      deltas: [],
      message: {
        en: 'No active career or officer commission to retire from.',
        vi: 'Bạn hiện không có sự nghiệp hoặc quân hàm đang tại ngũ để nghỉ hưu.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'retire',
      title,
    };
  }

  let annualPensionUsd = 0;
  let isMilitaryOfficerPension = false;
  let freeStateMedical = false;
  let nationalHonor = false;
  let retiredRoleTitle: LocalizedText = { en: 'Retiree', vi: 'Cán bộ Hưu trí' };

  if (isOfficer && life.uniformed) {
    const rankSpec = getUniformedRankSpec(life.uniformed.branch, life.uniformed.rankIndex);
    const rankIdx = life.uniformed.rankIndex;
    const years = Math.max(
      life.uniformed.yearsInRank + life.uniformed.rankIndex * 2,
      Math.max(0, life.age - 22)
    );
    const replacement = Math.min(0.85, 0.45 + Math.min(35, years) * 0.012);
    const baseSal = getCountrySalary(
      { usSalary: rankSpec.baseUsSalary, vnSalary: Math.round(rankSpec.baseUsSalary * 0.16) },
      life.countryCode
    );
    annualPensionUsd = Math.round(baseSal * replacement + spec.socialSecurityBaseUsd * 0.5);
    isMilitaryOfficerPension = true;
    retiredRoleTitle = rankSpec.title;
    if (rankIdx >= 6) {
      // Field-grade / General ranks up to Đại tướng
      freeStateMedical = true;
      nationalHonor = rankIdx >= 8;
      if (rankIdx >= 11) {
        annualPensionUsd = Math.round(annualPensionUsd * 1.35);
      }
    }
  } else if (life.career) {
    retiredRoleTitle = life.career.title;
    const yearsServed = Math.max(life.career.yearsInJob, Math.max(0, life.age - 25));
    const qualified15 = yearsServed >= 15;
    const replacementRate = qualified15
      ? Math.min(0.75, 0.42 + (yearsServed - 15) * 0.016)
      : 0.25;
    annualPensionUsd = Math.round(
      life.career.salary * replacementRate + (qualified15 ? spec.socialSecurityBaseUsd : spec.socialSecurityBaseUsd * 0.5)
    );
  }

  const prevSenior = life.seniorLife ?? {
    retiredAge: null,
    annualPensionUsd: 0,
    isMilitaryOfficerPension: false,
    freeStateMedical: false,
    nationalHonor: false,
    memoirProgress: 0,
    memoirPublished: false,
    annualBookRoyaltyUsd: 0,
    alimonyAnnualUsd: 0,
    alimonyYearsLeft: 0,
  };

  const retireHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 12);
  const next: LifeState = {
    ...life,
    company: null,
    presidency: null,
    uniformed: null,
    formerCareers: [...life.formerCareers, retiredRoleTitle],
    career: {
      trackId: life.career?.trackId ?? 'uniformed',
      title: retiredRoleTitle,
      levelIndex: life.career?.levelIndex ?? 0,
      salary: 0,
      performance: 100,
      supervisorApproval: 100,
      yearsInJob: life.career?.yearsInJob ?? 20,
      isPartTime: false,
      retired: true,
      pension: annualPensionUsd,
      isCeo: false,
      isPresident: false,
    },
    seniorLife: {
      ...prevSenior,
      retiredAge: life.age,
      annualPensionUsd,
      isMilitaryOfficerPension,
      freeStateMedical: prevSenior.freeStateMedical || freeStateMedical,
      nationalHonor: prevSenior.nationalHonor || nationalHonor,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + retireHapGain),
      health: clampStat(life.stats.health + 5),
    },
    stress: clampStat((life.stress ?? 20) - 25),
  };

  const msg: LocalizedText = freeStateMedical
    ? {
        en: `Retired with honors as ${retiredRoleTitle.en}! Awarded an elite lifetime state pension and 100% free Public & VIP Healthcare coverage.`,
        vi: `Chính thức nghỉ hưu với danh dự cấp bậc ${retiredRoleTitle.vi}! Nhận lương hưu nhà nước cao cấp trọn đời cùng 100% miễn phí Y tế Công & VIP.`,
      }
    : {
        en: `Retired gracefully from ${retiredRoleTitle.en} with a guaranteed annual lifetime pension.`,
        vi: `Nghỉ hưu an nhàn từ vị trí ${retiredRoleTitle.vi} với chế độ lương hưu đảm bảo hàng năm trọn đời.`,
      };

  return {
    life: appendLog(next, msg, 'milestone', 'retire'),
    deltas: [
      { id: makeId('d'), stat: 'happiness', delta: retireHapGain },
      { id: makeId('d'), stat: 'health', delta: 5 },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'retire',
    title,
  };
}

export function downsizeResidence(life: LifeState): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Downsize Residence', vi: 'Thu hẹp quy mô nhà ở' };
  const isRetired = Boolean(life.career?.retired || life.seniorLife?.retiredAge !== null);
  if (life.age < 60 && !isRetired) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Senior housing downsizing is available for retirees (Age 60+).',
        vi: 'Tùy chọn thu hẹp quy mô nhà ở dành cho người nghỉ hưu (từ 60 tuổi).',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'downsizeHome',
      title,
    };
  }

  const ownedHomes = life.assets.filter((a) => a.category === 'realestate');
  let liquidatedCash = 0;
  let nextAssets = life.assets;

  if (ownedHomes.length > 1) {
    // Keep the most modest home to live in and liquidate excess high-upkeep properties
    const sorted = [...ownedHomes].sort((a, b) => a.currentValue - b.currentValue);
    const keepUid = sorted[0].uid;
    const toSell = sorted.slice(1);
    liquidatedCash = toSell.reduce((sum, a) => sum + Math.round(a.currentValue * 0.94), 0);
    nextAssets = life.assets
      .filter((a) => a.category !== 'realestate' || a.uid === keepUid)
      .map((a) => (a.uid === keepUid ? { ...a, housingStatus: 'live_in' as const } : a));
  }

  const nextHousing = {
    activeRentalTierId: ownedHomes.length > 0 ? null : ('studio_budget' as const),
    livingWithParents: false,
    kickedOutByParents: false,
    rentCoveredThisYearByParent: false,
    homelessYears: 0,
  };

  const downsizeHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 6);
  const next: LifeState = {
    ...life,
    cash: life.cash + liquidatedCash,
    assets: nextAssets,
    housing: nextHousing,
    stress: clampStat((life.stress ?? 20) - 14),
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + downsizeHapGain) },
  };

  const msg: LocalizedText =
    liquidatedCash > 0
      ? {
          en: 'Downsized your retirement residence, liquidating excess properties to simplify upkeep and lower Stress.',
          vi: 'Đã thu hẹp quy mô nhà ở hưu trí, thanh lý bớt bất động sản dư thừa để giảm chi phí bảo dưỡng và giảm Căng thẳng.',
        }
      : {
          en: 'Moved into a modest, low-maintenance retirement apartment to keep annual living expenses comfortable.',
          vi: 'Đã chuyển sang căn hộ hưu trí gọn gàng, tối ưu chi phí sinh hoạt hàng năm và giảm áp lực.',
        };

  return {
    life: appendLog(next, msg, 'positive', 'downsizeHome', liquidatedCash || undefined),
    deltas: [
      ...(liquidatedCash > 0 ? [{ id: makeId('d'), stat: 'cash' as const, delta: liquidatedCash }] : []),
      { id: makeId('d'), stat: 'happiness', delta: downsizeHapGain },
    ],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'downsizeHome',
    title,
  };
}

export function mentorChosenHeir(
  life: LifeState,
  childId: string,
  rng = Math.random
): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Mentor Chosen Heir', vi: 'Truyền kinh nghiệm cho Thế hệ sau' };
  if (life.age < 60) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Senior heir mentorship unlocks at age 60.',
        vi: 'Hoạt động truyền kinh nghiệm cho thế hệ sau mở khóa từ tuổi 60.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'mentorHeir',
      title,
    };
  }
  const child = life.relationships.find(
    (p) => p.id === childId && p.role === 'child' && p.alive
  );
  if (!child) {
    return {
      life,
      deltas: [],
      message: { en: 'Heir not found.', vi: 'Không tìm thấy người kế thừa.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'mentorHeir',
      title,
    };
  }
  const key = `mentor_heir_${childId}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You already mentored this heir this year.',
        vi: 'Bạn đã truyền kinh nghiệm cho người kế thừa này trong năm nay.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'mentorHeir',
      title,
    };
  }

  const outcome =
    MENTOR_HEIR_OUTCOMES[Math.floor(rng() * MENTOR_HEIR_OUTCOMES.length)] ??
    MENTOR_HEIR_OUTCOMES[0];
  const prevStats = child.childStats ?? {
    smarts: 60,
    discipline: 60,
    martialArtsLevel: 0,
    academicPush: false,
    careerTrackBonus: false,
  };

  const mentorHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 6);
  const next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + mentorHapGain) },
    relationships: life.relationships.map((p) =>
      p.id === childId
        ? {
            ...p,
            relationship: clampStat(p.relationship + outcome.relBoost),
            mentoredCount: (p.mentoredCount ?? 0) + 1,
            childStats: {
              ...prevStats,
              smarts: clampStat(prevStats.smarts + outcome.smartsBoost),
              discipline: clampStat(prevStats.discipline + outcome.disciplineBoost),
              careerTrackBonus: prevStats.careerTrackBonus || outcome.grantCareerBonus,
            },
          }
        : p
    ),
  };

  return {
    life: appendLog(next, outcome.text, 'milestone', 'mentorHeir'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: mentorHapGain }],
    message: outcome.text,
    tone: 'milestone',
    sound: 'positive',
    icon: 'mentorHeir',
    title,
  };
}

export function isEligibleForMemoirs(life: LifeState): boolean {
  if (life.isMutant || life.age < 60) return false;
  const hasNotable =
    Boolean(life.seniorLife?.isMilitaryOfficerPension) ||
    Boolean(life.company) ||
    Boolean(life.presidency) ||
    Boolean(life.intelligence && life.intelligence.rankIndex >= 3) ||
    Boolean(life.syndicate && life.syndicate.rankIndex >= 4) ||
    Boolean(life.education.completedPostgrads?.includes('phd')) ||
    Boolean(life.celebrityCareer && life.celebrityCareer.rankIndex >= 2) ||
    Boolean(life.proAthlete && life.proAthlete.rankIndex >= 3) ||
    (life.fame?.level ?? 0) >= 50 ||
    life.formerCareers.length >= 2;
  return hasNotable;
}

export function writeAndPublishMemoir(
  life: LifeState,
  rng = Math.random
): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Write & Publish Memoirs', vi: 'Viết Hồi ký' };
  if (!isEligibleForMemoirs(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires age 60+ and notable career milestones (CEO, Politician, Senior Officer, Director, Celebrity, PhD, or Crime Boss).',
        vi: 'Cần từ 60 tuổi và có thành tựu sự nghiệp nổi bật (CEO, Chính trị gia, Tướng lĩnh, Giám đốc, Ngôi sao, Tiến sĩ hoặc Trùm thế giới ngầm).',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'publishMemoir',
      title,
    };
  }
  const prevSenior = life.seniorLife ?? {
    retiredAge: life.age,
    annualPensionUsd: life.career?.pension ?? 0,
    isMilitaryOfficerPension: false,
    freeStateMedical: false,
    nationalHonor: false,
    memoirProgress: 0,
    memoirPublished: false,
    annualBookRoyaltyUsd: 0,
    alimonyAnnualUsd: 0,
    alimonyYearsLeft: 0,
  };
  if (prevSenior.memoirPublished) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Your memoirs are already published and generating annual royalties.',
        vi: 'Hồi ký của bạn đã được xuất bản và đang mang lại tiền bản quyền mỗi năm.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'publishMemoir',
      title,
    };
  }
  if (life.actedThisYear.write_memoir) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You already worked on your manuscript this year.',
        vi: 'Bạn đã dành thời gian viết bản thảo hồi ký trong năm nay.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'publishMemoir',
      title,
    };
  }

  const nextProgress = prevSenior.memoirProgress + 1;
  const draftHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 4);
  if (nextProgress < 2) {
    const next: LifeState = {
      ...life,
      actedThisYear: { ...life.actedThisYear, write_memoir: true },
      seniorLife: { ...prevSenior, memoirProgress: nextProgress },
      stats: { ...life.stats, smarts: clampStat(life.stats.smarts + 3), happiness: clampStat(life.stats.happiness + draftHapGain) },
    };
    const msg: LocalizedText = {
      en: 'Completed the first half of your memoir manuscript (Year 1/2). Finish editing next year to publish!',
      vi: 'Hoàn thành nửa đầu bản thảo hồi ký (Năm 1/2). Hãy tiếp tục biên tập năm sau để xuất bản!',
    };
    return {
      life: appendLog(next, msg, 'positive', 'publishMemoir'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: draftHapGain }],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'publishMemoir',
      title,
    };
  }

  const fameFactor = 1 + (Math.max(life.popularity ?? 0, life.fame?.level ?? 0) / 100) * 1.8;
  const advanceUsd = Math.round((45_000 + rng() * 95_000) * fameFactor);
  const annualRoyaltyUsd = Math.round((12_000 + rng() * 28_000) * fameFactor);
  const publishHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 12);

  const next: LifeState = {
    ...life,
    cash: life.cash + advanceUsd,
    actedThisYear: { ...life.actedThisYear, write_memoir: true },
    popularity: typeof life.popularity === 'number' ? clampStat(life.popularity + 10) : life.popularity,
    seniorLife: {
      ...prevSenior,
      memoirProgress: 2,
      memoirPublished: true,
      annualBookRoyaltyUsd: prevSenior.annualBookRoyaltyUsd + annualRoyaltyUsd,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + publishHapGain),
      smarts: clampStat(life.stats.smarts + 4),
    },
  };
  const msg: LocalizedText = {
    en: 'Published your bestselling memoirs! Received a major publishing advance, lasting prestige, and ongoing annual book royalties.',
    vi: 'Xuất bản thành công cuốn Hồi ký bán chạy! Nhận khoản ứng trước bản quyền lớn, uy tín bền vững và thu nhập bản quyền sách hàng năm.',
  };
  return {
    life: appendLog(next, msg, 'milestone', 'publishMemoir', advanceUsd),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: advanceUsd },
      { id: makeId('d'), stat: 'happiness', delta: publishHapGain },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'publishMemoir',
    title,
  };
}

export function calculateEstateTaxPreview(life: LifeState): {
  grossEstateUsd: number;
  exemptionUsd: number;
  statutoryRatePct: number;
  effectiveTaxRatePct: number;
  estimatedTaxUsd: number;
  trustShieldPct: number;
  trustSetupFeeUsd: number;
  label: LocalizedText;
} {
  const spec = getCountryRetirementSpec(life.countryCode);
  const grossEstateUsd = Math.max(0, computeNetWorth(life));
  const trustEstablished = Boolean(life.will?.familyTrustEstablished);
  const trustShieldPct = trustEstablished ? life.will?.trustShieldPct ?? 0.7 : 0;
  const taxableRaw = Math.max(0, grossEstateUsd - spec.estateTaxExemptionUsd);
  const shieldedTaxable = Math.round(taxableRaw * (1 - trustShieldPct));
  const estimatedTaxUsd = Math.round(shieldedTaxable * spec.estateTaxRate);
  const effectiveTaxRatePct =
    grossEstateUsd > 0 ? Number(((estimatedTaxUsd / grossEstateUsd) * 100).toFixed(1)) : 0;
  const trustSetupFeeUsd = Math.max(
    12_000,
    Math.min(1_500_000, Math.round(grossEstateUsd * 0.025))
  );

  return {
    grossEstateUsd,
    exemptionUsd: spec.estateTaxExemptionUsd,
    statutoryRatePct: Math.round(spec.estateTaxRate * 100),
    effectiveTaxRatePct,
    estimatedTaxUsd,
    trustShieldPct: Math.round(trustShieldPct * 100),
    trustSetupFeeUsd,
    label: spec.estateTaxLabel,
  };
}

export function establishFamilyTrust(life: LifeState): RomanceRetirementResult {
  const title: LocalizedText = { en: 'Family Trust & Estate Shield', vi: 'Quỹ Tín thác Gia đình' };
  if (life.age < 60) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Irrevocable Family Trust planning unlocks at age 60.',
        vi: 'Lập Quỹ Tín thác Gia đình mở khóa từ tuổi 60.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'familyTrust',
      title,
    };
  }
  if (life.will?.familyTrustEstablished) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Your irrevocable Family Trust is already active.',
        vi: 'Quỹ Tín thác Gia đình của bạn hiện đã đi vào hoạt động.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'familyTrust',
      title,
    };
  }

  const preview = calculateEstateTaxPreview(life);
  if (life.cash < preview.trustSetupFeeUsd) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient cash to cover legal and fiduciary setup fees for a Family Trust.',
        vi: 'Chưa đủ tiền mặt để chi trả phí luật sư và thành lập Quỹ Tín thác Gia đình.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'familyTrust',
      title,
    };
  }

  const shieldPct = life.stats.smarts >= 80 ? 0.8 : life.stats.smarts >= 60 ? 0.72 : 0.65;
  const next: LifeState = {
    ...life,
    cash: life.cash - preview.trustSetupFeeUsd,
    will: {
      ...(life.will ?? { mode: 'equal', chosenHeirId: null }),
      familyTrustEstablished: true,
      trustShieldPct: shieldPct,
      trustSetupFeePaidUsd: preview.trustSetupFeeUsd,
    },
  };
  const msg: LocalizedText = {
    en: `Established an irrevocable Family Trust shielding ${Math.round(
      shieldPct * 100
    )}% of your estate, real estate, and company shares from Inheritance Tax.`,
    vi: `Đã thành lập Quỹ Tín thác Gia đình không hủy ngang, bảo vệ hợp pháp ${Math.round(
      shieldPct * 100
    )}% tổng tài sản, bất động sản và cổ phần trước Thuế Thừa kế.`,
  };
  return {
    life: appendLog(next, msg, 'milestone', 'familyTrust', -preview.trustSetupFeeUsd),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: -preview.trustSetupFeeUsd }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'familyTrust',
    title,
  };
}
