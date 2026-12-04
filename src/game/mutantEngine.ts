import { pickWeightedOutcome } from '../data/actionOutcomes';
import {
  AI_ROBOT_MODELS,
  DESTRUCTIBLE_CITIES,
  getMutantArchetypeSpec,
  getMutantEvolutionStage,
  HUMANITY_POWER_THRESHOLD,
  MILITARY_WAVES,
  MUTANT_ANNUAL_EVENTS,
  MUTANT_ARCHETYPES,
  MUTANT_AWAKENED_EVENTS,
  MUTANT_DORMANT_EVENTS,
  MUTANT_SIDE_GIGS,
  RIVAL_MUTANT_NAMES,
  SOUL_CONSUMPTION_OPS,
} from '../data/mutant';
import type {
  ActionIconName,
  ActiveMutantCombatState,
  FloatingStatPill,
  GameEvent,
  LifeState,
  LocalizedText,
  LogEntry,
  MutantArchetype,
  MutantRivalEntity,
  MutantState,
} from '../types';
import {
  clampStat,
  formatPowerNumber,
  getYearlyActionCount,
  makeId,
  withIncrementedYearlyAction,
} from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface MutantActionResult {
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

function generateRivalMutant(basePower: number, rng = Math.random): MutantRivalEntity {
  const name = RIVAL_MUTANT_NAMES[Math.floor(rng() * RIVAL_MUTANT_NAMES.length)];
  const arch = MUTANT_ARCHETYPES[Math.floor(rng() * MUTANT_ARCHETYPES.length)].id;
  const scaledPower = Math.max(
    4_000,
    Math.round(basePower * (0.75 + rng() * 0.55))
  );
  return {
    id: makeId('mrival'),
    name,
    archetype: arch,
    power: scaledPower,
    defeated: false,
  };
}

export function createInitialMutantState(
  archetype: MutantArchetype = 'soul_reaper',
  rng = Math.random
): MutantState {
  const spec = getMutantArchetypeSpec(archetype);
  const awakeningAge = 10 + Math.floor(rng() * 7); // randomized 10..16 (< 18)
  return {
    archetype,
    power: Math.min(800, Math.round(spec.startingPower * 0.25)),
    threatLevel: 2,
    destroyedCities: [],
    militaryWavesDefeated: 0,
    containmentCaptured: false,
    containmentYears: 0,
    rivalsDefeated: 0,
    robotsDestroyed: 0,
    activeRivals: [
      generateRivalMutant(spec.startingPower * 1.4, rng),
      generateRivalMutant(spec.startingPower * 4.5, rng),
    ],
    clearedBulletHellTiers: [],
    awakened: false,
    awakeningAge,
    pendingAwakening: false,
    pendingApotheosis: false,
  };
}

export function ensureMutantState(life: LifeState): MutantState {
  if (life.mutant) return life.mutant;
  return createInitialMutantState('soul_reaper');
}

export function isMutantAwakened(life: LifeState): boolean {
  if (!life.isMutant) return false;
  const m = ensureMutantState(life);
  return m.awakened !== false;
}

function dormantLockResult(life: LifeState, title: LocalizedText): MutantActionResult {
  return {
    life,
    deltas: [],
    message: {
      en: 'Your mutant powers are still dormant. Wait until your Power Awakening crisis (Ages 10–16) to unlock Mutant combat & soul reaping.',
      vi: 'Năng lực dị nhân của bạn vẫn đang tiềm ẩn. Hãy chờ biến cố Thức tỉnh Sức mạnh (10–16 tuổi) để mở khóa chiến đấu và hấp thụ linh hồn.',
    },
    tone: 'neutral',
    sound: 'click',
    icon: 'mutantAwakening',
    title,
  };
}

export function performSoulConsumption(
  life: LifeState,
  opId: 'stalk_isolated' | 'drain_district' | 'mass_siphon',
  rng = Math.random
): MutantActionResult {
  const op = SOUL_CONSUMPTION_OPS.find((o) => o.id === opId) ?? SOUL_CONSUMPTION_OPS[0];
  if (!life.isMutant) {
    return {
      life,
      deltas: [],
      message: { en: 'Mutant genome required.', vi: 'Chỉ dành cho Dị nhân.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'soulOrb',
      title: op.title,
    };
  }
  const m = ensureMutantState(life);
  if (m.awakened === false) {
    return dormantLockResult(life, op.title);
  }
  if (m.containmentCaptured) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Break out of Containment first before consuming souls!',
        vi: 'Hãy phá vỡ Phòng Giam Cấm trước khi hấp thụ linh hồn!',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'containmentBreakout',
      title: op.title,
    };
  }
  if (m.power < op.minPowerRequired) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${formatPowerNumber(op.minPowerRequired, 'en')} Power to execute this siphon.`,
        vi: `Cần tối thiểu ${formatPowerNumber(op.minPowerRequired, 'vi')} Sức mạnh để thực hiện.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'soulOrb',
      title: op.title,
    };
  }
  const flagKey = `msoul_${opId}`;
  if (
    life.mutantTrainingThisYear ||
    getYearlyActionCount(life, 'mutant_training') >= 1 ||
    life.actedThisYear[flagKey]
  ) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Annual Mutant Power training limit reached (1 session per calendar year). Age up to train again.',
        vi: 'Đã hoàn tất giới hạn rèn luyện Sức mạnh Dị nhân trong năm nay (tối đa 1 lần/năm). Hãy sang tuổi mới.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'soulOrb',
      title: op.title,
    };
  }

  const arch = getMutantArchetypeSpec(m.archetype);
  // Diminishing +3% to +7% scaling with heavier Sanity drain & higher Threat escalation
  const tierFactor = opId === 'mass_siphon' ? 0.07 : opId === 'drain_district' ? 0.05 : 0.03;
  const scalingBase = Math.max(op.basePowerGain, Math.round(m.power * tierFactor));
  const powerGain = Math.round(scalingBase * arch.soulGainMultiplier * (0.9 + rng() * 0.2));
  const threatAdd = Math.max(
    10,
    m.archetype === 'psionic'
      ? Math.round(op.threatDelta * 1.15)
      : Math.round(op.threatDelta * 1.4)
  );
  const sanityCost = opId === 'mass_siphon' ? -24 : opId === 'drain_district' ? -18 : -14;
  const nextPower = m.power + powerGain;
  const nextSanity = clampStat(life.sanity + sanityCost);
  const nextThreat = clampStat(m.threatLevel + threatAdd);

  const next: LifeState = {
    ...life,
    mutantTrainingThisYear: true,
    yearlyActionCounts: withIncrementedYearlyAction(life, 'mutant_training'),
    actedThisYear: { ...life.actedThisYear, [flagKey]: true },
    sanity: nextSanity,
    isInsane: life.isInsane || nextSanity === 0,
    karma: clampStat(life.karma + op.karmaDelta),
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + op.healthRestore),
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 4)
      ),
    },
    mutant: {
      ...m,
      power: nextPower,
      threatLevel: nextThreat,
    },
  };

  const stageAfter = getMutantEvolutionStage(nextPower);
  const msg: LocalizedText = {
    en: `${op.title.en}: Absorbed +${formatPowerNumber(powerGain, 'en')} Power (${stageAfter.label.en}) · Sanity ${sanityCost}% · Threat +${threatAdd}%.`,
    vi: `${op.title.vi}: Hấp thụ +${formatPowerNumber(powerGain, 'vi')} Sức mạnh (${stageAfter.label.vi}) · Tỉnh táo ${sanityCost}% · Đe dọa +${threatAdd}%.`,
  };

  return {
    life: appendLog(next, msg, 'crime', 'soulOrb'),
    deltas: [
      { id: makeId('d'), stat: 'power', delta: powerGain },
      { id: makeId('d'), stat: 'health', delta: op.healthRestore },
      { id: makeId('d'), stat: 'sanity', delta: sanityCost },
      { id: makeId('d'), stat: 'threat', delta: threatAdd },
    ],
    message: msg,
    tone: 'crime',
    sound: 'positive',
    icon: 'soulOrb',
    title: op.title,
  };
}

export function destroyMutantCity(
  life: LifeState,
  cityId: string,
  rng = Math.random
): MutantActionResult {
  const city = DESTRUCTIBLE_CITIES.find((c) => c.id === cityId);
  const title: LocalizedText = city
    ? { en: `Obliterate ${city.name.en}`, vi: `San phẳng ${city.name.vi}` }
    : { en: 'City Destruction', vi: 'Phá hủy Thành phố' };

  if (!life.isMutant || !city) {
    return {
      life,
      deltas: [],
      message: { en: 'Target unavailable.', vi: 'Mục tiêu không hợp lệ.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'cityDestroy',
      title,
    };
  }
  const m = ensureMutantState(life);
  if (m.awakened === false) {
    return dormantLockResult(life, title);
  }
  if (m.containmentCaptured) {
    return {
      life,
      deltas: [],
      message: { en: 'Escape Containment first!', vi: 'Cần phá vỡ Phòng Giam Cấm trước!' },
      tone: 'negative',
      sound: 'negative',
      icon: 'containmentBreakout',
      title,
    };
  }
  if (m.destroyedCities.includes(city.id)) {
    return {
      life,
      deltas: [],
      message: {
        en: `${city.name.en} already lies in glowing ruins.`,
        vi: `${city.name.vi} đã bị san phẳng thành tro bụi.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'cityDestroy',
      title,
    };
  }
  if (m.power < city.requiredPower) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${formatPowerNumber(city.requiredPower, 'en')} Power to obliterate ${city.name.en}.`,
        vi: `Cần tối thiểu ${formatPowerNumber(city.requiredPower, 'vi')} Sức mạnh để san phẳng ${city.name.vi}.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'cityDestroy',
      title,
    };
  }

  const arch = getMutantArchetypeSpec(m.archetype);
  const powerGain = Math.round(city.soulPowerYield * arch.soulGainMultiplier * (0.95 + rng() * 0.15));
  const nextPower = m.power + powerGain;
  const nextThreat = clampStat(m.threatLevel + city.threatJump);
  const nextSanity = clampStat(life.sanity - 18);

  // Market crash shockwave if destroying a city in the player's country
  const crashedInvestments =
    city.countryCode === life.countryCode
      ? life.investments.map((inv) =>
          inv.id === 'index' || inv.id === 'bluechip'
            ? { ...inv, balance: Math.round(inv.balance * 0.72), lastReturnPct: -28 }
            : inv
        )
      : life.investments;

  const next: LifeState = {
    ...life,
    cash: life.cash + city.cashPlunderUsd,
    sanity: nextSanity,
    isInsane: life.isInsane || nextSanity === 0,
    karma: 0,
    investments: crashedInvestments,
    marketCycle: 'recession',
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + 15),
    },
    mutant: {
      ...m,
      power: nextPower,
      threatLevel: nextThreat,
      destroyedCities: [...m.destroyedCities, city.id],
    },
  };

  const msg: LocalizedText = {
    en: `${city.name.en} was reduced to ash! Absorbed +${formatPowerNumber(powerGain, 'en')} souls & plundered vaults. Global militaries are mobilizing!`,
    vi: `${city.name.vi} đã bị san phẳng hoàn toàn! Hấp thụ +${formatPowerNumber(powerGain, 'vi')} linh lực & cướp kho bạc. Quân đội toàn cầu báo động đỏ!`,
  };

  return {
    life: appendLog(next, msg, 'crime', 'cityDestroy', city.cashPlunderUsd),
    deltas: [
      { id: makeId('d'), stat: 'power', delta: powerGain },
      { id: makeId('d'), stat: 'cash', delta: city.cashPlunderUsd },
      { id: makeId('d'), stat: 'threat', delta: city.threatJump },
      { id: makeId('d'), stat: 'sanity', delta: -18 },
    ],
    message: msg,
    tone: 'crime',
    sound: 'death',
    icon: 'cityDestroy',
    title,
  };
}

export function engageMilitaryWave(
  life: LifeState,
  waveNumber: number,
  rng = Math.random
): MutantActionResult {
  const wave = MILITARY_WAVES.find((w) => w.waveNumber === waveNumber);
  const title: LocalizedText = wave ? wave.name : { en: 'Military Wave', vi: 'Đợt Quân đội' };
  if (!life.isMutant || !wave) {
    return {
      life,
      deltas: [],
      message: { en: 'Wave unavailable.', vi: 'Đợt tấn công không hợp lệ.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'militaryWave',
      title,
    };
  }
  const m = ensureMutantState(life);
  if (m.awakened === false) {
    return dormantLockResult(life, title);
  }
  if (m.containmentCaptured) {
    return {
      life,
      deltas: [],
      message: { en: 'Break out of Containment first!', vi: 'Cần phá vỡ Phòng Giam Cấm trước!' },
      tone: 'negative',
      sound: 'negative',
      icon: 'containmentBreakout',
      title,
    };
  }
  if (waveNumber <= m.militaryWavesDefeated) {
    return {
      life,
      deltas: [],
      message: { en: 'This military wave has already been crushed.', vi: 'Đợt quân đội này đã bị nghiền nát.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'militaryWave',
      title,
    };
  }
  if (waveNumber > m.militaryWavesDefeated + 1) {
    return {
      life,
      deltas: [],
      message: {
        en: `Defeat Wave ${m.militaryWavesDefeated + 1} first!`,
        vi: `Hãy đánh bại Đợt ${m.militaryWavesDefeated + 1} trước!`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'militaryWave',
      title,
    };
  }

  const arch = getMutantArchetypeSpec(m.archetype);
  const effectivePower = m.power * arch.combatAttackBonus;

  if (effectivePower < wave.requiredPower * 0.85) {
    const dmg = 28;
    const nextHp = clampStat(life.stats.health - dmg);
    const captured = nextHp <= 20;
    const next: LifeState = {
      ...life,
      stats: { ...life.stats, health: Math.max(10, nextHp), happiness: clampStat(life.stats.happiness - 14) },
      mutant: {
        ...m,
        threatLevel: clampStat(m.threatLevel + 10),
        containmentCaptured: captured ? true : m.containmentCaptured,
      },
    };
    const msg: LocalizedText = captured
      ? {
          en: `${wave.name.en} overwhelmed your defenses and locked you inside a Black-Site Containment Cell!`,
          vi: `${wave.name.vi} áp đảo hỏa lực và bắt giữ bạn vào Phòng Thí nghiệm Phong tỏa!`,
        }
      : {
          en: `${wave.name.en} repelled your assault! Grow stronger before challenging them again.`,
          vi: `${wave.name.vi} đẩy lùi đợt tấn công của bạn! Hãy tích lũy thêm Sức mạnh trước khi tái đấu.`,
        };
    return {
      life: appendLog(next, msg, 'negative', 'militaryWave'),
      deltas: [{ id: makeId('d'), stat: 'health', delta: -dmg }],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'militaryWave',
      title,
    };
  }

  const bonusPower = Math.round(wave.powerReward * (0.95 + rng() * 0.2));
  const next: LifeState = {
    ...life,
    cash: life.cash + wave.cashSalvageUsd,
    sanity: clampStat(life.sanity - 10),
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health - 6),
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 12)
      ),
    },
    mutant: {
      ...m,
      power: m.power + bonusPower,
      militaryWavesDefeated: waveNumber,
      threatLevel: clampStat(m.threatLevel + 18),
    },
  };

  const msg: LocalizedText = {
    en: `CRUSHED ${wave.name.en}! Absorbed battlefield energy (+${formatPowerNumber(bonusPower, 'en')} Power) & salvaged military warchests!`,
    vi: `NGHIỀN NÁT ${wave.name.vi}! Hấp thụ năng lượng chiến trường (+${formatPowerNumber(bonusPower, 'vi')} Sức mạnh) & thu giữ ngân sách quân sự!`,
  };
  return {
    life: appendLog(next, msg, 'milestone', 'militaryWave', wave.cashSalvageUsd),
    deltas: [
      { id: makeId('d'), stat: 'power', delta: bonusPower },
      { id: makeId('d'), stat: 'cash', delta: wave.cashSalvageUsd },
      { id: makeId('d'), stat: 'health', delta: -6 },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'militaryWave',
    title,
  };
}

export function performMutantSideGig(
  life: LifeState,
  gigId: string,
  rng = Math.random
): MutantActionResult {
  const gig = MUTANT_SIDE_GIGS.find((g) => g.id === gigId);
  const title: LocalizedText = gig ? gig.title : { en: 'Mutant Side Gig', vi: 'Phi vụ Ngầm Dị nhân' };
  if (!life.isMutant || !gig) {
    return {
      life,
      deltas: [],
      message: { en: 'Mutant gig unavailable.', vi: 'Phi vụ không khả dụng.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'mutantHub',
      title,
    };
  }
  const m = ensureMutantState(life);
  if (m.awakened === false) {
    return dormantLockResult(life, title);
  }
  if (m.containmentCaptured) {
    return {
      life,
      deltas: [],
      message: { en: 'Escape Containment first!', vi: 'Hãy thoát khỏi Phòng Giam Cấm trước!' },
      tone: 'negative',
      sound: 'negative',
      icon: 'containmentBreakout',
      title,
    };
  }
  if (m.power < gig.minPower) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${formatPowerNumber(gig.minPower, 'en')} Power.`,
        vi: `Yêu cầu tối thiểu ${formatPowerNumber(gig.minPower, 'vi')} Sức mạnh.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: gig.icon,
      title,
    };
  }
  const flagKey = `mgig_${gigId}`;
  if (life.actedThisYear[flagKey]) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already ran this underground mutant contract this year.',
        vi: 'Bạn đã thực hiện phi vụ dị nhân này trong năm nay rồi.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: gig.icon,
      title,
    };
  }

  const outcome = pickWeightedOutcome(gig.outcomePoolKey, rng);
  const arch = getMutantArchetypeSpec(m.archetype);
  const psionicBonus = gig.id === 'psychic_espionage' && m.archetype === 'psionic' ? 1.4 : 1.0;
  const cashGain = Math.round(gig.baseCashUsd * (outcome.payoutMultiplier ?? 1) * psionicBonus);
  const rawPowerDelta = outcome.delta.power ?? 0;
  const scaledPowerDelta = Math.round(
    Math.max(rawPowerDelta, m.power * 0.04) * arch.soulGainMultiplier
  );
  const sanityDelta = Math.min(-6, outcome.delta.sanity ?? -6);
  const healthDelta = outcome.delta.health ?? 0;
  const threatDelta = Math.max(4, outcome.delta.threat ?? 4);
  const karmaDelta = outcome.delta.karma ?? 0;
  const smartsDelta = outcome.delta.smarts ?? 0;
  const happinessDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    outcome.delta.happiness ?? 0
  );

  const nextSanity = clampStat(life.sanity + sanityDelta);
  const next: LifeState = {
    ...life,
    cash: life.cash + cashGain,
    sanity: nextSanity,
    isInsane: life.isInsane || nextSanity === 0,
    karma: clampStat(life.karma + karmaDelta),
    actedThisYear: { ...life.actedThisYear, [flagKey]: true },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + healthDelta),
      smarts: clampStat(life.stats.smarts + smartsDelta),
      happiness: clampStat(life.stats.happiness + happinessDelta),
    },
    mutant: {
      ...m,
      power: m.power + scaledPowerDelta,
      threatLevel: clampStat(m.threatLevel + threatDelta),
    },
  };

  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'cash', delta: cashGain },
    { id: makeId('d'), stat: 'power', delta: scaledPowerDelta },
  ];
  if (healthDelta !== 0) deltas.push({ id: makeId('d'), stat: 'health', delta: healthDelta });
  if (sanityDelta !== 0) deltas.push({ id: makeId('d'), stat: 'sanity', delta: sanityDelta });
  if (threatDelta !== 0) deltas.push({ id: makeId('d'), stat: 'threat', delta: threatDelta });

  return {
    life: appendLog(next, outcome.text, outcome.tone, gig.icon, cashGain),
    deltas,
    message: outcome.text,
    tone: outcome.tone,
    sound: outcome.tone === 'negative' ? 'negative' : 'positive',
    icon: gig.icon,
    title: gig.title,
  };
}

// ===================== TURN-BASED COMBAT MINIGAME (RIVAL MUTANTS & AI HUNTER ROBOTS) =====================

export type MutantCombatMove = 'blast' | 'barrier' | 'overdrive' | 'emp';

export function startMutantCombat(
  life: LifeState,
  enemyType: 'rival_mutant' | 'ai_robot',
  rivalId?: string,
  rng = Math.random
): ActiveMutantCombatState {
  const m = ensureMutantState(life);
  const playerMaxHp = Math.max(100, 100 + Math.round(life.stats.health * 0.6));

  if (enemyType === 'rival_mutant') {
    const rival =
      m.activeRivals.find((r) => r.id === rivalId && !r.defeated) ??
      m.activeRivals.find((r) => !r.defeated) ??
      generateRivalMutant(m.power, rng);
    const rArch = getMutantArchetypeSpec(rival.archetype);
    const enemyMaxHp = Math.max(110, Math.round(playerMaxHp * (0.95 + Math.min(0.45, rival.power / Math.max(1, m.power) * 0.15))));
    return {
      id: makeId('combat'),
      enemyType: 'rival_mutant',
      enemyId: rival.id,
      enemyName: { en: rival.name, vi: rival.name },
      enemySubtitle: rArch.name,
      enemyPower: rival.power,
      playerHp: playerMaxHp,
      playerMaxHp,
      playerEnergy: 60,
      enemyHp: enemyMaxHp,
      enemyMaxHp,
      enemyEnergy: 50,
      enemyStunned: false,
      playerBarrierActive: false,
      turn: 1,
      logs: [
        {
          en: `Rogue Mutant ${rival.name} (${formatPowerNumber(rival.power, 'en')} Power) stepped out of the shadows to claim your core!`,
          vi: `Dị nhân đối thủ ${rival.name} (${formatPowerNumber(rival.power, 'vi')} Sức mạnh) xuất hiện khiêu chiến hòng thôn phệ lõi năng lượng của bạn!`,
        },
      ],
      resolved: false,
      victory: null,
    };
  }

  // AI Hunter Robot / Mech
  const modelIdx = m.threatLevel >= 70 ? 2 : m.threatLevel >= 35 ? 1 : 0;
  const model = AI_ROBOT_MODELS[modelIdx];
  const robotPower = Math.max(8_000, Math.round(m.power * model.powerFactor * (0.9 + rng() * 0.25)));
  const enemyMaxHp = Math.max(120, Math.round(playerMaxHp * (1.0 + modelIdx * 0.18)));

  return {
    id: makeId('combat'),
    enemyType: 'ai_robot',
    enemyName: model.name,
    enemySubtitle: model.subtitle,
    enemyPower: robotPower,
    playerHp: playerMaxHp,
    playerMaxHp,
    playerEnergy: 60,
    enemyHp: enemyMaxHp,
    enemyMaxHp,
    enemyEnergy: 60,
    enemyStunned: false,
    playerBarrierActive: false,
    turn: 1,
    logs: [
      {
        en: `WARNING: ${model.name.en} locked onto your bio-signature! Neutralize it or face Black-Site Containment!`,
        vi: `CẢNH BÁO: ${model.name.vi} đã khóa tọa độ sinh học của bạn! Tiêu diệt nó hoặc bị áp giải vào Phòng Giam Cấm!`,
      },
    ],
    resolved: false,
    victory: null,
  };
}

export function executeMutantCombatTurn(
  life: LifeState,
  combat: ActiveMutantCombatState,
  move: MutantCombatMove,
  rng = Math.random
): {
  combat: ActiveMutantCombatState;
  life: LifeState;
  deltas: FloatingStatPill[];
} {
  if (combat.resolved) {
    return { combat, life, deltas: [] };
  }

  const m = ensureMutantState(life);
  const arch = getMutantArchetypeSpec(m.archetype);
  const powerRatio = Math.max(0.6, Math.min(2.2, Math.pow(m.power / Math.max(1, combat.enemyPower), 0.35)));
  const nextLogs: LocalizedText[] = [...combat.logs];

  let pHp = combat.playerHp;
  let pEn = combat.playerEnergy;
  let eHp = combat.enemyHp;
  let eEn = combat.enemyEnergy;
  let eStunned = false;
  let barrierUp = false;
  let nextSanity = life.sanity;

  // 1. Player Move
  if (move === 'blast') {
    const dmg = Math.round((24 + rng() * 14) * arch.combatAttackBonus * powerRatio);
    eHp = Math.max(0, eHp - dmg);
    pEn = Math.min(100, pEn + 15);
    const heal = m.archetype === 'soul_reaper' ? Math.max(1, Math.round(dmg * 0.20)) : 0;
    pHp = Math.min(combat.playerMaxHp, pHp + heal);
    nextLogs.push({
      en: `You fired a Soul / Energy Blast for ${dmg} DMG${heal > 0 ? ` (+${heal} HP lifesteal)` : ''}!`,
      vi: `Bạn tung Xung Năng lượng gây ${dmg} sát thương${heal > 0 ? ` (hút +${heal} HP)` : ''}!`,
    });
  } else if (move === 'barrier') {
    barrierUp = true;
    pEn = Math.min(100, pEn + 20);
    const heal = m.archetype === 'psionic' ? 14 : 8;
    pHp = Math.min(combat.playerMaxHp, pHp + heal);
    nextLogs.push({
      en: `Raised a Psychic / Kinetic Barrier (+${heal} HP, blocks & reflects incoming fire)!`,
      vi: `Dựng Khiên Tâm linh / Động năng (+${heal} HP, chặn và phản sát thương đòn kế tiếp)!`,
    });
  } else if (move === 'overdrive') {
    const sanityCost = 10;
    nextSanity = clampStat(nextSanity - sanityCost);
    const dmg = Math.round((44 + rng() * 20) * arch.combatAttackBonus * powerRatio);
    eHp = Math.max(0, eHp - dmg);
    pEn = Math.max(0, pEn - 20);
    const heal = m.archetype === 'soul_reaper' ? Math.max(1, Math.round(dmg * 0.20)) : 0;
    pHp = Math.min(combat.playerMaxHp, pHp + heal);
    nextLogs.push({
      en: `OVERDRIVE SURGE! Spent ${sanityCost}% Sanity for a devastating ${dmg} CRIT strike${heal > 0 ? ` (+${heal} HP lifesteal)` : ''}!`,
      vi: `BÙNG NỔ QUÁ TẢI! Đốt ${sanityCost}% Tỉnh táo tung đòn chí mạng ${dmg} sát thương${heal > 0 ? ` (hút +${heal} HP)` : ''}!`,
    });
  } else {
    // Siphon / EMP Drain
    const stolen = Math.min(eEn, m.archetype === 'void_shadow' ? 35 : 25);
    eEn = Math.max(0, eEn - stolen);
    pEn = Math.min(100, pEn + stolen + 10);
    const dmg = Math.round((16 + rng() * 10) * powerRatio);
    eHp = Math.max(0, eHp - dmg);
    const heal = m.archetype === 'soul_reaper' ? Math.max(1, Math.round(dmg * 0.20)) : 0;
    pHp = Math.min(combat.playerMaxHp, pHp + heal);
    const stunChance = combat.enemyType === 'ai_robot' ? 0.78 : 0.45;
    eStunned = rng() < stunChance;
    nextLogs.push({
      en: `Siphon / EMP Drain hit for ${dmg} DMG, stole ${stolen} Energy${
        heal > 0 ? `, drained +${heal} HP` : ''
      }${eStunned ? ' and STUNNED the enemy!' : '!'}`,
      vi: `Hút Năng lượng / Xung EMP gây ${dmg} sát thương, cướp ${stolen} Năng lượng${
        heal > 0 ? `, hút +${heal} HP` : ''
      }${eStunned ? ' và LÀM CHOÁNG đối thủ!' : '!'}`,
    });
  }

  // 2. Check Immediate Victory
  if (eHp <= 0) {
    let nextLife: LifeState = {
      ...life,
      sanity: nextSanity,
      isInsane: life.isInsane || nextSanity === 0,
      mutant: { ...m },
    };
    const deltas: FloatingStatPill[] = [];
    let rewardSummary: LocalizedText;

    if (combat.enemyType === 'rival_mutant') {
      const absorbedPower = Math.max(
        25_000,
        Math.round(combat.enemyPower * 0.45 * arch.soulGainMultiplier)
      );
      const updatedRivals = m.activeRivals.map((r) =>
        r.id === combat.enemyId ? { ...r, defeated: true } : r
      );
      // Spawn a tougher challenger to keep the endgame alive
      const newPower = m.power + absorbedPower;
      updatedRivals.push(generateRivalMutant(newPower * 1.35, rng));
      nextLife.mutant = {
        ...m,
        power: newPower,
        rivalsDefeated: m.rivalsDefeated + 1,
        threatLevel: clampStat(m.threatLevel + 5),
        activeRivals: updatedRivals.filter((r) => !r.defeated).slice(-3),
      };
      nextLife.stats = {
        ...nextLife.stats,
        happiness: clampStat(
          nextLife.stats.happiness + applyLooksScaledHappinessDelta(nextLife.stats.looks, 10)
        ),
      };
      deltas.push({ id: makeId('d'), stat: 'power', delta: absorbedPower });
      rewardSummary = {
        en: `Absorbed ${combat.enemyName.en}’s core: +${formatPowerNumber(absorbedPower, 'en')} permanent Power!`,
        vi: `Thôn phệ lõi năng lượng của ${combat.enemyName.vi}: +${formatPowerNumber(absorbedPower, 'vi')} Sức mạnh vĩnh viễn!`,
      };
      nextLife = appendLog(nextLife, rewardSummary, 'milestone', 'mutantRival');
    } else {
      const salvageUsd = Math.round(
        Math.max(1_500_000, Math.min(80_000_000, combat.enemyPower * 0.12))
      );
      const powerBoost = Math.max(35_000, Math.round(combat.enemyPower * 0.25));
      nextLife.cash += salvageUsd;
      nextLife.mutant = {
        ...m,
        power: m.power + powerBoost,
        robotsDestroyed: m.robotsDestroyed + 1,
        threatLevel: clampStat(m.threatLevel - 6),
      };
      deltas.push(
        { id: makeId('d'), stat: 'cash', delta: salvageUsd },
        { id: makeId('d'), stat: 'power', delta: powerBoost }
      );
      rewardSummary = {
        en: `Dismantled ${combat.enemyName.en}! Salvaged high-tech alloys & gained +${formatPowerNumber(powerBoost, 'en')} Power!`,
        vi: `Phá hủy ${combat.enemyName.vi}! Thu hồi lõi công nghệ triệu đô & tăng +${formatPowerNumber(powerBoost, 'vi')} Sức mạnh!`,
      };
      nextLife = appendLog(nextLife, rewardSummary, 'milestone', 'aiRobot', salvageUsd);
    }

    nextLogs.push(rewardSummary);
    return {
      combat: {
        ...combat,
        playerHp: pHp,
        playerEnergy: pEn,
        enemyHp: 0,
        enemyEnergy: eEn,
        logs: nextLogs,
        resolved: true,
        victory: true,
        rewardSummary,
      },
      life: nextLife,
      deltas,
    };
  }

  // 3. Enemy Counter-Turn
  if (eStunned) {
    nextLogs.push({
      en: `${combat.enemyName.en} is short-circuited and skips its turn!`,
      vi: `${combat.enemyName.vi} bị choáng hoàn toàn và mất lượt phản công!`,
    });
  } else {
    const enemyAttackBase = 20 + rng() * 14;
    const invRatio = Math.max(0.65, Math.min(1.85, 1 / powerRatio));
    let incoming = Math.round(enemyAttackBase * invRatio);

    if (m.archetype === 'void_shadow' && rng() < 0.22) {
      incoming = 0;
      nextLogs.push({
        en: `Shadow Phase! You phased through ${combat.enemyName.en}’s strike for 0 DMG!`,
        vi: `Ẩn thân Hư không! Bạn né hoàn toàn đòn đánh của ${combat.enemyName.vi} (0 sát thương)!`,
      });
    } else if (barrierUp) {
      const reduced = Math.round(incoming * 0.25);
      const reflected = Math.round(incoming * (m.archetype === 'psionic' ? 0.65 : 0.45));
      pHp = Math.max(0, pHp - reduced);
      eHp = Math.max(0, eHp - reflected);
      nextLogs.push({
        en: `Barrier absorbed the blow (took ${reduced} DMG) and reflected ${reflected} DMG back!`,
        vi: `Khiên chặn thành công (chỉ mất ${reduced} HP) và phản lại ${reflected} sát thương!`,
      });
    } else {
      pHp = Math.max(0, pHp - incoming);
      nextLogs.push({
        en: `${combat.enemyName.en} counter-struck for ${incoming} DMG!`,
        vi: `${combat.enemyName.vi} phản công gây ${incoming} sát thương!`,
      });
    }
  }

  // Check if reflection killed enemy
  if (eHp <= 0 && pHp > 0) {
    return executeMutantCombatTurn(
      { ...life, sanity: nextSanity },
      { ...combat, playerHp: pHp, playerEnergy: pEn, enemyHp: 0, enemyEnergy: eEn, logs: nextLogs },
      'blast',
      rng
    );
  }

  // 4. Check Defeat
  if (pHp <= 0) {
    const fatal = life.stats.health <= 15 && rng() < 0.35;
    let nextLife: LifeState = {
      ...life,
      sanity: nextSanity,
      isInsane: life.isInsane || nextSanity === 0,
      stats: { ...life.stats, health: fatal ? 0 : Math.max(15, life.stats.health - 22) },
      mutant: {
        ...m,
        containmentCaptured: !fatal,
      },
    };
    let rewardSummary: LocalizedText;
    if (fatal) {
      nextLife.alive = false;
      nextLife.causeOfDeath = {
        en: `Terminated in battle by ${combat.enemyName.en}.`,
        vi: `Tử trận trong cuộc đối đầu với ${combat.enemyName.vi}.`,
      };
      rewardSummary = nextLife.causeOfDeath;
      nextLife = appendLog(nextLife, rewardSummary, 'negative', 'aiRobot');
    } else {
      rewardSummary = {
        en: `Defeated by ${combat.enemyName.en}! You were sedated and locked inside a High-Security Containment Facility.`,
        vi: `Thất bại trước ${combat.enemyName.vi}! Bạn bị khống chế và áp giải vào Phòng Giam Phong tỏa Tối mật.`,
      };
      nextLife = appendLog(nextLife, rewardSummary, 'crime', 'containmentBreakout');
    }
    nextLogs.push(rewardSummary);
    return {
      combat: {
        ...combat,
        playerHp: 0,
        playerEnergy: pEn,
        enemyHp: eHp,
        enemyEnergy: eEn,
        logs: nextLogs,
        resolved: true,
        victory: false,
        rewardSummary,
      },
      life: nextLife,
      deltas: [{ id: makeId('d'), stat: 'health', delta: -22 }],
    };
  }

  return {
    combat: {
      ...combat,
      playerHp: pHp,
      playerEnergy: pEn,
      enemyHp: eHp,
      enemyEnergy: Math.min(100, eEn + 10),
      enemyStunned: false,
      playerBarrierActive: false,
      turn: combat.turn + 1,
      logs: nextLogs.slice(-8),
    },
    life: {
      ...life,
      sanity: nextSanity,
      isInsane: life.isInsane || nextSanity === 0,
    },
    deltas: [],
  };
}

export function attemptContainmentBreakout(
  life: LifeState,
  rng = Math.random
): MutantActionResult {
  const title: LocalizedText = {
    en: 'Containment Facility Breakout',
    vi: 'Vượt ngục Phòng Giam Cấm',
  };
  const m = ensureMutantState(life);
  if (!m.containmentCaptured && life.prisonYearsLeft <= 0) {
    return {
      life,
      deltas: [],
      message: { en: 'You are not in containment.', vi: 'Bạn hiện không bị giam giữ.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'containmentBreakout',
      title,
    };
  }

  const voidBonus = m.archetype === 'void_shadow' ? 0.22 : 0;
  const powerBonus = Math.min(0.35, Math.log10(Math.max(100, m.power)) * 0.04);
  const chance = Math.min(0.92, 0.42 + voidBonus + powerBonus);

  if (rng() < chance) {
    const powerSurge = Math.max(50_000, Math.round(m.power * 0.12));
    const next: LifeState = {
      ...life,
      prisonYearsLeft: 0,
      isFugitive: true,
      actedThisYear: { ...life.actedThisYear, mutantBreakout: false },
      stats: {
        ...life.stats,
        happiness: clampStat(
          life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 12)
        ),
      },
      mutant: {
        ...m,
        containmentCaptured: false,
        containmentYears: 0,
        power: m.power + powerSurge,
        threatLevel: clampStat(m.threatLevel + 12),
      },
    };
    const msg: LocalizedText = {
      en: `You shattered the reinforced titanium vault and escaped into the night (+${formatPowerNumber(powerSurge, 'en')} Power)!`,
      vi: `Bạn phá tan cửa hầm titan phong tỏa và trốn thoát vào màn đêm (+${formatPowerNumber(powerSurge, 'vi')} Sức mạnh)!`,
    };
    return {
      life: appendLog(next, msg, 'milestone', 'containmentBreakout'),
      deltas: [{ id: makeId('d'), stat: 'power', delta: powerSurge }],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'containmentBreakout',
      title,
    };
  }

  const next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, mutantBreakout: false },
    stats: { ...life.stats, health: clampStat(life.stats.health - 10) },
    sanity: clampStat(life.sanity - 6),
  };
  const msg: LocalizedText = {
    en: 'EMP tranquilizer cannons forced you back into the cell. Gather strength and strike again.',
    vi: 'Pháo gây mê EMP ép bạn lùi lại phòng giam. Hãy tích tụ nội lực và đột phá lại.',
  };
  return {
    life: appendLog(next, msg, 'negative', 'containmentBreakout'),
    deltas: [
      { id: makeId('d'), stat: 'health', delta: -10 },
      { id: makeId('d'), stat: 'sanity', delta: -6 },
    ],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: 'containmentBreakout',
    title,
  };
}

export function completeMutantAwakening(
  life: LifeState,
  archetype?: MutantArchetype
): MutantActionResult {
  const m = ensureMutantState(life);
  const chosen = archetype ?? m.archetype;
  const spec = getMutantArchetypeSpec(chosen);
  const powerSurge = Math.max(spec.startingPower, 3_500);
  const nextPower = m.power + powerSurge;

  const msg: LocalizedText = {
    en: `POWER AWAKENING (Age ${life.age}): Your dormant genome ruptured into full ${spec.name.en} manifestation (+${formatPowerNumber(powerSurge, 'en')} Power). Soul Reaping, Mutant Minigames, and Tactical Combat are now unlocked.`,
    vi: `THỨC TỈNH SỨC MẠNH (${life.age} tuổi): Hệ gen tiềm ẩn của bạn đã bùng phát thành hệ ${spec.name.vi} (+${formatPowerNumber(powerSurge, 'vi')} Sức mạnh). Hấp thụ Linh hồn, Minigame Dị nhân và Chiến đấu đã được mở khóa.`,
  };

  const next: LifeState = {
    ...life,
    sanity: clampStat(life.sanity - 4),
    mutant: {
      ...m,
      archetype: chosen,
      awakened: true,
      awakenedAtAge: m.awakenedAtAge ?? life.age,
      pendingAwakening: false,
      power: nextPower,
      threatLevel: clampStat(m.threatLevel + 6),
    },
  };

  return {
    life: appendLog(next, msg, 'milestone', 'mutantAwakening'),
    deltas: [
      { id: makeId('d'), stat: 'power', delta: powerSurge },
      { id: makeId('d'), stat: 'threat', delta: 6 },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'mutantAwakening',
    title: { en: 'Mutant Power Awakened', vi: 'Thức Tỉnh Sức Mạnh Dị Nhân' },
  };
}

/**
 * Selects a 100% grounded, serious Mutant-specific annual life event
 * matching the player's current awakening stage (Dormant childhood vs Awakened youth/adult).
 */
export function pickGroundedMutantLifeEvent(
  life: LifeState,
  rng = Math.random
): GameEvent | null {
  if (!life.isMutant) return null;
  const awakened = isMutantAwakened(life);
  const sourcePool = awakened ? MUTANT_AWAKENED_EVENTS : MUTANT_DORMANT_EVENTS;
  const activeDyn = life.familyDynamic ?? (life.isOrphan ? 'orphan' : 'loving');
  const hasLivingParent =
    activeDyn !== 'orphan' &&
    activeDyn !== 'parentless' &&
    life.relationships.some((r) => r.alive && (r.role === 'mother' || r.role === 'father'));
  const eligiblePool = sourcePool.filter((ev) => !ev.requiresLivingParent || hasLivingParent);
  const ageMatched = eligiblePool.filter(
    (ev) => life.age >= ev.minAge && life.age <= ev.maxAge
  );
  const candidates = ageMatched.length > 0 ? ageMatched : eligiblePool;
  const unseen = candidates.filter((ev) => !life.seenEventIds.includes(ev.id));
  const finalPool = unseen.length > 0 ? unseen : candidates;
  if (finalPool.length === 0) return null;
  return finalPool[Math.floor(rng() * finalPool.length)];
}

export function resolveSoulSiphonMinigame(
  life: LifeState,
  accuracyPct: number,
  perfectHits: number
): MutantActionResult {
  const title: LocalizedText = {
    en: 'Soul Siphon Reflex Harvest',
    vi: 'Thu Hoạch Linh Hồn Phản Xạ',
  };
  const m = ensureMutantState(life);
  if (m.awakened === false) return dormantLockResult(life, title);
  if (life.mutantTrainingThisYear || getYearlyActionCount(life, 'mutant_training') >= 1) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Annual Mutant Power training limit reached (1 session per calendar year).',
        vi: 'Đã hoàn tất rèn luyện Sức mạnh Dị nhân trong năm nay (tối đa 1 lần/năm).',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'soulHarvestGame',
      title,
    };
  }

  const clampedAcc = Math.max(0, Math.min(100, Math.round(accuracyPct)));
  const arch = getMutantArchetypeSpec(m.archetype);
  // Diminishing +3% to +7% scaling
  const pctGain = 0.03 + (clampedAcc / 100) * 0.04;
  const baseScale = Math.max(60_000, Math.round(m.power * pctGain));
  const powerGain = Math.round(baseScale * arch.soulGainMultiplier);
  const sanityLoss = clampedAcc >= 75 ? -10 : clampedAcc >= 45 ? -15 : -20;
  const threatAdd = clampedAcc >= 70 ? 10 : 14;
  const healthGain = clampedAcc >= 60 ? 4 : 1;
  const nextSanity = clampStat(life.sanity + sanityLoss);

  const msg: LocalizedText = {
    en: `Completed Soul Siphon Reflex Harvest (${clampedAcc}% precision · ${perfectHits} perfect pulses). Absorbed +${formatPowerNumber(powerGain, 'en')} Power.`,
    vi: `Hoàn thành Thu Hoạch Linh Hồn Phản Xạ (${clampedAcc}% chính xác · ${perfectHits} nhịp chuẩn). Hấp thụ +${formatPowerNumber(powerGain, 'vi')} Sức mạnh.`,
  };

  const next: LifeState = {
    ...life,
    mutantTrainingThisYear: true,
    yearlyActionCounts: withIncrementedYearlyAction(life, 'mutant_training'),
    actedThisYear: { ...life.actedThisYear, mg_soul_harvest: true },
    sanity: nextSanity,
    isInsane: life.isInsane || nextSanity === 0,
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + healthGain),
    },
    mutant: {
      ...m,
      power: m.power + powerGain,
      threatLevel: clampStat(m.threatLevel + threatAdd),
    },
  };

  return {
    life: appendLog(next, msg, clampedAcc >= 60 ? 'milestone' : 'neutral', 'soulHarvestGame'),
    deltas: [
      { id: makeId('d'), stat: 'power', delta: powerGain },
      { id: makeId('d'), stat: 'sanity', delta: sanityLoss },
      { id: makeId('d'), stat: 'threat', delta: threatAdd },
    ],
    message: msg,
    tone: clampedAcc >= 60 ? 'milestone' : 'neutral',
    sound: clampedAcc >= 60 ? 'positive' : 'click',
    icon: 'soulHarvestGame',
    title,
  };
}

export function resolveGeneticStabilizeMinigame(
  life: LifeState,
  syncScorePct: number
): MutantActionResult {
  const title: LocalizedText = {
    en: 'Genetic Suppression & Sanity Sync',
    vi: 'Ức Chế Gen & Ổn Định Tỉnh Táo',
  };
  const m = ensureMutantState(life);
  const clamped = Math.max(0, Math.min(100, Math.round(syncScorePct)));
  const sanityGain = clamped >= 75 ? 26 : clamped >= 45 ? 16 : 6;
  const threatDrop = clamped >= 70 ? -8 : clamped >= 45 ? -4 : 0;
  const healthGain = clamped >= 60 ? 6 : 2;
  const nextSanity = clampStat(life.sanity + sanityGain);

  const msg: LocalizedText = {
    en: `Neural frequency stabilized at ${clamped}% alignment. Restored +${sanityGain}% Sanity and damped bio-signature leakage.`,
    vi: `Ổn định tần số thần kinh đạt ${clamped}% đồng pha. Phục hồi +${sanityGain}% Tỉnh táo và giảm rò rỉ tín hiệu sinh học.`,
  };

  const next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, mg_sanity_stabilize: true },
    sanity: nextSanity,
    isInsane: nextSanity >= 25 ? false : life.isInsane,
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + healthGain),
      happiness: clampStat(
        life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 4)
      ),
    },
    mutant: {
      ...m,
      threatLevel: clampStat(m.threatLevel + threatDrop),
    },
  };

  return {
    life: appendLog(next, msg, 'positive', 'sanityStabilize'),
    deltas: [
      { id: makeId('d'), stat: 'sanity', delta: sanityGain },
      ...(threatDrop !== 0 ? [{ id: makeId('d'), stat: 'threat' as const, delta: threatDrop }] : []),
    ],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'sanityStabilize',
    title,
  };
}

export function resolveMindInfiltrationMinigame(
  life: LifeState,
  won: boolean,
  tracePct: number
): MutantActionResult {
  const title: LocalizedText = {
    en: 'Psychic Mind-Infiltration Grid',
    vi: 'Đột Nhập Lưới Thần Kinh Mật',
  };
  const m = ensureMutantState(life);
  if (m.awakened === false) return dormantLockResult(life, title);

  if (won) {
    const psionicBonus = m.archetype === 'psionic' ? 1.45 : 1.0;
    const cashGain = Math.round((240_000 + Math.min(2_500_000, m.power * 0.015)) * psionicBonus);
    const powerGain = Math.max(120_000, Math.round(m.power * 0.08));
    const threatDrop = tracePct < 50 ? -14 : -8;

    const msg: LocalizedText = {
      en: `Breached the containment agency neural relay (Security Trace ${Math.round(tracePct)}%). Purged surveillance dossiers (${threatDrop}% Threat) and siphoned black-site reserves.`,
      vi: `Đột nhập thành công mạng lưới thần kinh cục phong tỏa (Truy vết ${Math.round(tracePct)}%). Đã xóa hồ sơ theo dõi (${threatDrop}% Đe dọa) và chiếm đoạt quỹ mật.`,
    };

    const next: LifeState = {
      ...life,
      cash: life.cash + cashGain,
      actedThisYear: { ...life.actedThisYear, mg_mind_infiltration: true },
      stats: {
        ...life.stats,
        smarts: clampStat(life.stats.smarts + 4),
      },
      mutant: {
        ...m,
        power: m.power + powerGain,
        threatLevel: clampStat(m.threatLevel + threatDrop),
      },
    };

    return {
      life: appendLog(next, msg, 'milestone', 'mindInfiltration', cashGain),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: cashGain },
        { id: makeId('d'), stat: 'power', delta: powerGain },
        { id: makeId('d'), stat: 'threat', delta: threatDrop },
      ],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'mindInfiltration',
      title,
    };
  }

  const threatSpike = 10;
  const sanityLoss = -8;
  const nextSanity = clampStat(life.sanity + sanityLoss);
  const msg: LocalizedText = {
    en: 'Security Trace reached 100% before you reached the Core. Counter-intrusion feedback bruised your psyche and alerted containment monitors.',
    vi: 'Truy vết An ninh chạm 100% trước khi bạn tới được Lõi. Xung phản kích gây chấn động tinh thần và kích hoạt báo động phong tỏa.',
  };

  const next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, mg_mind_infiltration: true },
    sanity: nextSanity,
    isInsane: life.isInsane || nextSanity === 0,
    mutant: {
      ...m,
      threatLevel: clampStat(m.threatLevel + threatSpike),
    },
  };

  return {
    life: appendLog(next, msg, 'negative', 'mindInfiltration'),
    deltas: [
      { id: makeId('d'), stat: 'sanity', delta: sanityLoss },
      { id: makeId('d'), stat: 'threat', delta: threatSpike },
    ],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: 'mindInfiltration',
    title,
  };
}

/**
 * Resolves the 4-Phase "Destroy Humanity" Final Boss Bullet-Hell outcome.
 * - Victory: sets `pendingApotheosis = true` so the player chooses between
 *   Leave Earth in Ashes (End Run) or Ascend as the World's New God.
 * - Defeat (HP = 0): Logs a dramatic Last Stand obituary and concludes the run.
 */
export function resolveDestroyHumanityBattle(
  life: LifeState,
  outcome: 'victory' | 'retreat' | 'defeat'
): MutantActionResult {
  const title: LocalizedText = {
    en: 'Final War · Earth Unified Coalition',
    vi: 'Đại Chiến Cuối · Liên Quân Trái Đất',
  };
  const m = ensureMutantState(life);

  if (outcome === 'victory') {
    const msg: LocalizedText = {
      en: 'VICTORY OVER EARTH’S UNIFIED COALITION: The Orbital Ion Satellites, Aegis Titan Mechs, Nuclear Interceptor Fleet, and Planetary Core Citadel have all fallen. Humanity stands defeated—your Apotheosis awaits.',
      vi: 'CHIẾN THẮNG LIÊN QUÂN TRÁI ĐẤT: Vệ Tinh Ion, Siêu Giáp Aegis, Hạm Đội Hạt Nhân và Pháo Đài Lõi Hành Tinh đều đã sụp đổ. Nhân loại thất thủ—giờ khắc Thăng Hoa đã điểm.',
    };
    const next: LifeState = {
      ...life,
      karma: 0,
      mutant: {
        ...m,
        militaryWavesDefeated: 4,
        threatLevel: 100,
        pendingApotheosis: true,
      },
    };
    return {
      life: appendLog(next, msg, 'milestone', 'apotheosis'),
      deltas: [],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'apotheosis',
      title: { en: 'Apotheosis Ready', vi: 'Sẵn Sàng Thăng Hoa' },
    };
  }

  if (outcome === 'retreat') {
    const msg: LocalizedText = {
      en: 'You disengaged from the Planetary Core assault to regroup. Earth’s Unified Coalition remains on maximum planetary alert.',
      vi: 'Bạn tạm rút lui khỏi trận tổng công kích Pháo Đài Lõi để hồi phục. Liên Quân Trái Đất vẫn duy trì báo động toàn cầu mức cao nhất.',
    };
    const next: LifeState = {
      ...life,
      sanity: clampStat(life.sanity - 6),
      mutant: {
        ...m,
        threatLevel: 100,
      },
    };
    return {
      life: appendLog(next, msg, 'neutral', 'destroyHumanityBoss'),
      deltas: [{ id: makeId('d'), stat: 'sanity', delta: -6 }],
      message: msg,
      tone: 'neutral',
      sound: 'click',
      icon: 'destroyHumanityBoss',
      title,
    };
  }

  // Defeat (HP = 0): Dramatic Last Stand obituary
  const cause: LocalizedText = {
    en: 'Fell in a cataclysmic Last Stand against Earth’s Unified Defense Coalition beneath orbital ion fire and planetary interceptors.',
    vi: 'Ngã xuống trong trận chiến sinh tử cuối cùng chống lại Liên Quân Phòng Thủ Trái Đất dưới hỏa lực vệ tinh ion và lưới đánh chặn toàn cầu.',
  };
  const deadLife: LifeState = {
    ...life,
    alive: false,
    causeOfDeath: cause,
    stats: { ...life.stats, health: 0 },
  };
  return {
    life: appendLog(deadLife, cause, 'negative', 'destroyHumanityBoss'),
    deltas: [{ id: makeId('d'), stat: 'health', delta: -life.stats.health }],
    message: cause,
    tone: 'negative',
    sound: 'death',
    icon: 'destroyHumanityBoss',
    title: { en: 'Fallen in the Final War', vi: 'Tử Trận Trong Đại Chiến Cuối' },
  };
}

export interface DestroyHumanityGateStatus {
  unlocked: boolean;
  awakened: boolean;
  powerMet: boolean;
  yearsMet: boolean;
  raidsMet: boolean;
  powerRequired: number;
  yearsSinceAwakening: number;
  raidsDefeated: number;
}

export function getDestroyHumanityRequirements(life: LifeState): DestroyHumanityGateStatus {
  const m = ensureMutantState(life);
  const awakened = Boolean(life.isMutant && m.awakened !== false);
  const powerRequired = Math.round(HUMANITY_POWER_THRESHOLD * 0.85);
  const awakenedAge = m.awakenedAtAge ?? m.awakeningAge ?? 13;
  const yearsSinceAwakening = awakened ? Math.max(0, life.age - awakenedAge) : 0;
  const powerMet = m.power >= powerRequired;
  const yearsMet = yearsSinceAwakening >= 5;
  const raidsMet = m.militaryWavesDefeated >= 2;
  return {
    unlocked: awakened && powerMet && yearsMet && raidsMet,
    awakened,
    powerMet,
    yearsMet,
    raidsMet,
    powerRequired,
    yearsSinceAwakening,
    raidsDefeated: m.militaryWavesDefeated,
  };
}

export function triggerDestroyHumanity(life: LifeState): MutantActionResult {
  const title: LocalizedText = { en: 'DESTROY HUMANITY', vi: 'HỦY DIỆT NHÂN LOẠI' };
  const gate = getDestroyHumanityRequirements(life);
  if (!gate.unlocked) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires Awakening, 85%+ Power Threshold (7.14B+), 5+ years since awakening, and 2+ Containment Military Raids defeated.',
        vi: 'Cần Thức tỉnh, đạt ≥ 85% Ngưỡng Sức mạnh (7,14 tỷ+), ít nhất 5 năm sau thức tỉnh và đánh bại ≥ 2 đợt truy quét Quân đội.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'worldDestroyer',
      title,
    };
  }

  return resolveDestroyHumanityBattle(life, 'victory');
}

export function processAnnualMutantTick(
  life: LifeState,
  rng = Math.random
): {
  life: LifeState;
  logs: LogEntry[];
  ambushCombat: ActiveMutantCombatState | null;
  ambushBulletHellTier: 1 | 2 | 3 | 4 | null;
  triggerAwakening: boolean;
} {
  if (!life.isMutant || !life.alive || life.godhood?.active) {
    return {
      life,
      logs: [],
      ambushCombat: null,
      ambushBulletHellTier: null,
      triggerAwakening: false,
    };
  }
  const m = ensureMutantState(life);
  const logs: LogEntry[] = [];
  const awakeningAge = m.awakeningAge ?? 13;

  // Under-18 Power Awakening Gate (Ages 10..16)
  if (m.awakened === false) {
    const shouldAwaken = life.age >= awakeningAge;
    const dormantGrowth = Math.max(40, Math.round(m.power * 0.08));
    const next: LifeState = {
      ...life,
      mutant: {
        ...m,
        power: m.power + dormantGrowth,
        pendingAwakening: shouldAwaken ? true : Boolean(m.pendingAwakening),
      },
    };
    if (shouldAwaken) {
      logs.push({
        id: makeId('log'),
        age: life.age,
        tone: 'milestone',
        icon: 'mutantAwakening',
        text: {
          en: `Age ${life.age}: Acute cellular surge detected—your dormant Mutant genome is awakening!`,
          vi: `Năm ${life.age} tuổi: Ghi nhận đột biến tế bào cấp tính—hệ gen Dị nhân tiềm ẩn của bạn đang thức tỉnh!`,
        },
      });
    }
    return {
      life: next,
      logs,
      ambushCombat: null,
      ambushBulletHellTier: null,
      triggerAwakening: shouldAwaken,
    };
  }

  let next: LifeState = {
    ...life,
    mutant: {
      ...m,
      power: m.power + Math.max(500, Math.round(m.power * 0.03)),
      containmentYears: m.containmentCaptured ? m.containmentYears + 1 : m.containmentYears,
      activeRivals:
        m.activeRivals.filter((r) => !r.defeated).length > 0
          ? m.activeRivals
          : [generateRivalMutant(m.power * 1.2, rng)],
    },
  };

  // Pick a grounded Mutant-specific annual ambient log (prioritize low-sanity anomalies if Sanity < 30)
  const lowSanity = next.sanity < 30;
  const eligible = MUTANT_ANNUAL_EVENTS.filter((ev) => {
    if (ev.requiresLowSanity && !lowSanity) return false;
    if (ev.minThreat && (next.mutant?.threatLevel ?? 0) < ev.minThreat) return false;
    return true;
  });
  const pool =
    lowSanity && rng() < 0.55
      ? eligible.filter((ev) => ev.requiresLowSanity)
      : eligible;

  if (pool.length > 0 && next.age >= 12 && rng() < 0.55) {
    const ev = pool[Math.floor(rng() * pool.length)];
    const curM = next.mutant!;
    const nextSan = clampStat(next.sanity + ev.sanityDelta);
    next = {
      ...next,
      cash: Math.max(0, next.cash + ev.cashDelta),
      sanity: nextSan,
      isInsane: next.isInsane || nextSan === 0,
      karma: clampStat(next.karma + ev.karmaDelta),
      stats: {
        ...next.stats,
        health: clampStat(next.stats.health + ev.healthDelta),
      },
      mutant: {
        ...curM,
        power: Math.max(100, curM.power + ev.powerDelta),
        threatLevel: clampStat(curM.threatLevel + ev.threatDelta),
      },
    };
    logs.push({
      id: makeId('log'),
      age: next.age,
      tone: ev.tone,
      icon: ev.icon,
      text: ev.text,
      ...(ev.cashDelta !== 0 ? { amountUsd: ev.cashDelta } : {}),
    });
  }

  // Route all high-threat military & hunter-mech ambushes (>= 40% Threat) exclusively through the Bullet-Hell engine
  const ambushCombat: ActiveMutantCombatState | null = null;
  let ambushBulletHellTier: 1 | 2 | 3 | 4 | null = null;
  if (
    !next.mutant!.containmentCaptured &&
    next.age >= 16 &&
    next.mutant!.threatLevel >= 40 &&
    rng() < Math.min(0.45, (next.mutant!.threatLevel - 30) / 140)
  ) {
    const th = next.mutant!.threatLevel;
    ambushBulletHellTier = th >= 82 ? 4 : th >= 68 ? 3 : th >= 54 ? 2 : 1;
  }

  return { life: next, logs, ambushCombat, ambushBulletHellTier, triggerAwakening: false };
}
