import {
  ARCHON_TITLES,
  CHAMPION_NAMES_BY_REALM,
  CIVILIZATION_ERAS,
  COSMIC_MEGASTRUCTURES,
  DIVINE_ACTION_OUTCOMES,
  getCivilizationEraSpec,
  getWorldLawSpec,
  NEO_REALMS,
  OUTER_VOID_LEVIATHANS,
} from '../data/godhood';
import { computeNetWorth } from '../data/ribbons';
import type {
  ActionIconName,
  BulletHellRequest,
  CivilizationEraId,
  FloatingStatPill,
  GodhoodState,
  GodLawId,
  LifeState,
  LocalizedText,
  LogEntry,
  MegastructureId,
  PantheonDemigod,
} from '../types';
import { clampStat, formatPowerNumber, makeId } from '../utils/format';

export interface GodActionResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
  icon: ActionIconName;
  title: LocalizedText;
}

function appendGodLog(
  life: LifeState,
  text: LocalizedText,
  tone: LogEntry['tone'],
  icon: ActionIconName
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
      },
    ],
  };
}

export function evaluateCivilizationEra(g: GodhoodState): CivilizationEraId {
  let highest: CivilizationEraId = 'age_of_ash';
  for (const era of CIVILIZATION_ERAS) {
    if (
      g.worldPopulation >= era.minPopulation &&
      g.yearsAsGod >= era.minYearsAsGod &&
      g.megastructures.length >= era.minMegastructures
    ) {
      highest = era.id;
    }
  }
  return highest;
}

/**
 * Apotheosis Choice 1: Leave Earth in Ashes (End Run immediately with Apex World Ender ribbon).
 */
export function concludeAsWorldEnder(life: LifeState): GodActionResult {
  const cause: LocalizedText = {
    en: 'Defeated Earth’s Unified Defense Coalition, left the world in ash, and claimed eternal infamy as the Apex World Ender.',
    vi: 'Đánh bại Liên Quân Phòng Thủ Trái Đất, bỏ lại địa cầu trong tro tàn và khắc tên vĩnh viễn với danh hiệu Kẻ Diệt Thế.',
  };
  const next: LifeState = {
    ...life,
    alive: false,
    worldDestroyed: true,
    causeOfDeath: cause,
    karma: 0,
    mutant: life.mutant
      ? { ...life.mutant, pendingApotheosis: false }
      : life.mutant,
  };
  return {
    life: appendGodLog(next, cause, 'crime', 'worldDestroyer'),
    deltas: [],
    message: cause,
    tone: 'crime',
    sound: 'death',
    icon: 'worldDestroyer',
    title: { en: 'Apex World Ender', vi: 'Kẻ Diệt Thế' },
  };
}

/**
 * Apotheosis Choice 2: Ascend as the World's New God (playable immortal Godhood Sandbox).
 */
export function ascendToGodhood(life: LifeState): GodActionResult {
  const startingDivinePower = Math.max(
    1_500_000_000_000, // 1.5 Trillion base
    Math.round((life.mutant?.power ?? 8_400_000_000) * 180)
  );
  const initialGodhood: GodhoodState = {
    active: true,
    slumberConcluded: false,
    ascendedAtAge: life.age,
    yearsAsGod: 0,
    divinePower: startingDivinePower,
    worldPopulation: 0,
    realms: NEO_REALMS.map((r) => ({ countryCode: r.countryCode, population: 0 })),
    faith: 50,
    dread: 50,
    worldLaw: 'harmony',
    era: 'age_of_ash',
    megastructures: [],
    pantheon: [],
    leviathansDefeated: 0,
    archonDuelsWon: 0,
    miraclesBestowed: 0,
    cataclysmsUnleashed: 0,
    prophetsGuided: 0,
    yearsSinceLastLeviathan: 0,
    pendingLeviathanAttack: false,
    pendingArchonRebellionId: null,
  };

  const msg: LocalizedText = {
    en: `APOTHEOSIS COMPLETE: You have ascended beyond mortality as the New God of the World (${formatPowerNumber(startingDivinePower, 'en')} Divine Power). Time, aging, and death no longer bind you.`,
    vi: `THĂNG HOA HOÀN TẤT: Bạn đã vượt thoát kiếp phàm trần trở thành Tân Thần Thế Giới (${formatPowerNumber(startingDivinePower, 'vi')} Thần Lực). Thời gian, lão hóa và cái chết không còn ràng buộc bạn.`,
  };

  const next: LifeState = {
    ...life,
    alive: true,
    worldDestroyed: true,
    sanity: 100,
    isInsane: false,
    prisonYearsLeft: 0,
    stats: {
      happiness: 100,
      health: 100,
      smarts: 100,
      looks: 100,
    },
    mutant: life.mutant
      ? { ...life.mutant, pendingApotheosis: false, containmentCaptured: false }
      : life.mutant,
    godhood: initialGodhood,
  };

  return {
    life: appendGodLog(next, msg, 'milestone', 'apotheosis'),
    deltas: [{ id: makeId('d'), stat: 'power', delta: startingDivinePower }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'apotheosis',
    title: { en: 'New God of the World', vi: 'Tân Thần Thế Giới' },
  };
}

/**
 * Advances time in Immortal Godhood Sandbox by +1, +10, or +100 years.
 * Never triggers natural mortality; scales population, eras, megastructure power,
 * Pantheon devotion / rebellions, and Outer Void Leviathan incursions.
 */
export function advanceGodYears(
  life: LifeState,
  years: 1 | 10 | 100,
  rng = Math.random
): {
  life: LifeState;
  logs: LogEntry[];
  leviathanIncursion: boolean;
  rebelliousArchonId: string | null;
} {
  if (!life.godhood?.active || !life.alive) {
    return { life, logs: [], leviathanIncursion: false, rebelliousArchonId: null };
  }

  const g = life.godhood;
  const nextAge = life.age + years;
  const nextYearsAsGod = g.yearsAsGod + years;
  const logs: LogEntry[] = [];

  // 1. Population cap & growth across 5 Neo-Realms
  const megaCapBonus = g.megastructures.reduce((sum, id) => {
    const spec = COSMIC_MEGASTRUCTURES.find((m) => m.id === id);
    return sum + (spec?.populationCapBonus ?? 0);
  }, 0);
  const totalWorldCap = 12_000_000_000 + megaCapBonus;
  const perRealmCap = Math.round(totalWorldCap / 5);

  const annualGrowthRate =
    g.worldLaw === 'harmony'
      ? 0.042
      : g.worldLaw === 'mutant_supremacy'
      ? 0.028
      : 0.016;

  const activeArchons = g.pantheon.filter((p) => !p.banished);
  const nextRealms = g.realms.map((realm) => {
    if (realm.population <= 0) return realm;
    const realmArchonBonus = activeArchons.some((p) => p.realmCode === realm.countryCode)
      ? 1.18
      : 1.0;
    const grown = Math.round(
      realm.population * Math.pow(1 + annualGrowthRate * realmArchonBonus, years)
    );
    return {
      ...realm,
      population: Math.min(perRealmCap, Math.max(realm.population, grown)),
    };
  });
  const nextWorldPop = nextRealms.reduce((s, r) => s + r.population, 0);

  // 2. Divine Power income (Population Worship + World Law + Era + Megastructures)
  const eraSpec = getCivilizationEraSpec(g.era);
  const lawPowerMult =
    g.worldLaw === 'absolute_dread'
      ? 2.1
      : g.worldLaw === 'mutant_supremacy'
      ? 1.75
      : 1.25;

  const baseCenturyWorshipPower =
    (1_200_000_000_000 + nextWorldPop * 650) * eraSpec.powerMultiplier * lawPowerMult;
  const megaCenturyBonus = g.megastructures.reduce((sum, id) => {
    const spec = COSMIC_MEGASTRUCTURES.find((m) => m.id === id);
    return sum + (spec?.centuryPowerBonus ?? 0);
  }, 0);
  const archonBonus = activeArchons.length * 450_000_000_000;
  const powerEarned = Math.round(
    ((baseCenturyWorshipPower + megaCenturyBonus + archonBonus) * years) / 100
  );

  // 3. Faith vs Dread drift based on World Law
  const faithDrift =
    g.worldLaw === 'harmony'
      ? Math.round(years * 0.14)
      : g.worldLaw === 'absolute_dread'
      ? -Math.round(years * 0.1)
      : Math.round(years * 0.03);
  const dreadDrift =
    g.worldLaw === 'absolute_dread'
      ? Math.round(years * 0.15)
      : g.worldLaw === 'harmony'
      ? -Math.round(years * 0.08)
      : Math.round(years * 0.04);

  const nextFaith = clampStat(g.faith + faithDrift);
  const nextDread = clampStat(g.dread + dreadDrift);

  // 4. Pantheon Demigod devotion & potential Divine Coup
  let rebelliousArchonId: string | null = g.pendingArchonRebellionId ?? null;
  const nextPantheon = g.pantheon.map((p) => {
    if (p.banished) return p;
    const baseDecay =
      g.worldLaw === 'absolute_dread'
        ? Math.ceil(years * 0.16)
        : g.worldLaw === 'mutant_supremacy'
        ? Math.ceil(years * 0.09)
        : Math.ceil(years * 0.04);
    const nextDev = clampStat(p.devotion - (years >= 10 ? baseDecay : rng() < 0.25 ? 2 : 0));
    const turnsRebel = nextDev < 30;
    if (turnsRebel && !rebelliousArchonId) {
      rebelliousArchonId = p.id;
      logs.push({
        id: makeId('log'),
        age: nextAge,
        tone: 'crime',
        icon: 'pantheon',
        text: {
          en: `DIVINE COUP WARNING: ${p.name} (${p.title.en}) dropped to ${nextDev}% Devotion and began rallying mortal temples in open defiance!`,
          vi: `CẢNH BÁO PHẢN LOẠN ĐIỆN THẦN: ${p.name} (${p.title.vi}) giảm Độ trung thành xuống ${nextDev}% và đang kích động phàm nhân mưu phản!`,
        },
      });
    }
    return {
      ...p,
      devotion: nextDev,
      rebellious: turnsRebel,
    };
  });

  // 5. Evaluate Era progression
  const interimGodhood: GodhoodState = {
    ...g,
    yearsAsGod: nextYearsAsGod,
    divinePower: g.divinePower + powerEarned,
    worldPopulation: nextWorldPop,
    realms: nextRealms,
    faith: nextFaith,
    dread: nextDread,
    pantheon: nextPantheon,
    yearsSinceLastLeviathan: g.yearsSinceLastLeviathan + years,
    pendingArchonRebellionId: rebelliousArchonId,
  };
  const nextEra = evaluateCivilizationEra(interimGodhood);
  if (nextEra !== g.era) {
    const newEraSpec = getCivilizationEraSpec(nextEra);
    logs.push({
      id: makeId('log'),
      age: nextAge,
      tone: 'milestone',
      icon: 'divineCreation',
      text: {
        en: `NEW CIVILIZATION ERA: Reborn Earth entered ${newEraSpec.name.en}!`,
        vi: `KỶ NGUYÊN VĂN MINH MỚI: Địa cầu tái sinh chính thức bước vào ${newEraSpec.name.vi}!`,
      },
    });
  }

  // 6. Periodic Outer Void Leviathan threat every ~250 years (when pop > 0 or megastructures exist)
  let leviathanIncursion = Boolean(g.pendingLeviathanAttack);
  let nextYearsSinceLev = interimGodhood.yearsSinceLastLeviathan;
  if (!leviathanIncursion && nextYearsSinceLev >= 250 && (nextWorldPop > 0 || g.megastructures.length > 0)) {
    leviathanIncursion = true;
    nextYearsSinceLev = 0;
    logs.push({
      id: makeId('log'),
      age: nextAge,
      tone: 'crime',
      icon: 'cosmicLeviathan',
      text: {
        en: 'OUTER VOID INCURSION: An intergalactic Outer Void Leviathan has breached the heliosphere! Intercept it from the Divine Hub to defend your world.',
        vi: 'XÂM LƯỢC TỪ HƯ KHÔNG NGOÀI RÌA: Một Quái Thú Hư Không liên thiên hà vừa xuyên thủng hệ Mặt Trời! Hãy nghênh chiến từ Quyền Năng Sáng Thế để bảo vệ địa cầu.',
      },
    });
  }

  // Chronicle summary for +10 / +100 time skips
  const skipLabel: LocalizedText =
    years === 100
      ? {
          en: `A century passed (Age ${nextAge} · ${nextYearsAsGod} yrs as God). Harvested +${formatPowerNumber(powerEarned, 'en')} Divine Power; World Population stands at ${formatPowerNumber(nextWorldPop, 'en')}.`,
          vi: `Một thế kỷ trôi qua (${nextAge} tuổi · ${nextYearsAsGod} năm trị vì). Thu tụ +${formatPowerNumber(powerEarned, 'vi')} Thần Lực; Dân số địa cầu đạt ${formatPowerNumber(nextWorldPop, 'vi')}.`,
        }
      : years === 10
      ? {
          en: `A decade unfolded (Age ${nextAge}). Harvested +${formatPowerNumber(powerEarned, 'en')} Divine Power under ${getWorldLawSpec(g.worldLaw).name.en}.`,
          vi: `Một thập kỷ trôi qua (${nextAge} tuổi). Thu tụ +${formatPowerNumber(powerEarned, 'vi')} Thần Lực dưới sắc lệnh ${getWorldLawSpec(g.worldLaw).name.vi}.`,
        }
      : {
          en: `Year ${nextYearsAsGod} of your Divine Reign (Age ${nextAge}): +${formatPowerNumber(powerEarned, 'en')} Divine Power gathered.`,
          vi: `Năm thứ ${nextYearsAsGod} kỷ nguyên Thần Thánh (${nextAge} tuổi): thu tụ +${formatPowerNumber(powerEarned, 'vi')} Thần Lực.`,
        };
  logs.unshift({
    id: makeId('log'),
    age: nextAge,
    tone: years >= 10 ? 'milestone' : 'neutral',
    icon: 'apotheosis',
    text: skipLabel,
  });

  const finalGodhood: GodhoodState = {
    ...interimGodhood,
    era: nextEra,
    yearsSinceLastLeviathan: nextYearsSinceLev,
    pendingLeviathanAttack: leviathanIncursion,
  };

  const nextHistory = [
    ...(life.history ?? []),
    {
      age: nextAge,
      netWorth: computeNetWorth(life),
      happiness: 100,
      powerOrFame: 100,
    },
  ].slice(-120);

  const nextLife: LifeState = {
    ...life,
    age: nextAge,
    alive: true,
    actedThisYear: {},
    sanity: 100,
    stats: { happiness: 100, health: 100, smarts: 100, looks: 100 },
    godhood: finalGodhood,
    history: nextHistory,
    logs: [...life.logs, ...logs],
  };

  return { life: nextLife, logs, leviathanIncursion, rebelliousArchonId };
}

export function seedNewHumanity(
  life: LifeState,
  targetRealm: 'VN' | 'US' | 'KR' | 'JP' | 'UK' | 'ALL' = 'ALL'
): GodActionResult {
  const title: LocalizedText = { en: 'Seed New Humanity', vi: 'Gieo Mầm Nhân Loại Mới' };
  const g = life.godhood;
  if (!g?.active) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires Godhood Ascension.', vi: 'Yêu cầu trạng thái Tân Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'seedHumanity',
      title,
    };
  }

  const cost = targetRealm === 'ALL' ? 800_000_000_000 : 220_000_000_000; // 800B or 220B Divine Power
  if (g.divinePower < cost) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${formatPowerNumber(cost, 'en')} Divine Power to ignite genesis.`,
        vi: `Cần ${formatPowerNumber(cost, 'vi')} Thần Lực để khơi nguồn sinh mệnh.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'seedHumanity',
      title,
    };
  }

  const nextRealms = g.realms.map((r) => {
    if (targetRealm !== 'ALL' && r.countryCode !== targetRealm) return r;
    const boost = r.population === 0 ? 25_000_000 : Math.max(45_000_000, Math.round(r.population * 0.55));
    return { ...r, population: r.population + boost };
  });
  const nextWorldPop = nextRealms.reduce((s, r) => s + r.population, 0);
  const nextGodhoodBase: GodhoodState = {
    ...g,
    divinePower: g.divinePower - cost,
    realms: nextRealms,
    worldPopulation: nextWorldPop,
    faith: clampStat(g.faith + 5),
  };
  const nextEra = evaluateCivilizationEra(nextGodhoodBase);
  const nextGodhood: GodhoodState = { ...nextGodhoodBase, era: nextEra };

  const targetName =
    targetRealm === 'ALL'
      ? { en: 'all five Neo-Realms', vi: 'cả năm Tân Quốc Gia' }
      : NEO_REALMS.find((r) => r.countryCode === targetRealm)?.name ?? {
          en: targetRealm,
          vi: targetRealm,
        };

  const msg: LocalizedText = {
    en: `Breathing life into ash, you seeded new mortal lineages across ${targetName.en}. Global population reached ${formatPowerNumber(nextWorldPop, 'en')}.`,
    vi: `Thổi sinh khí vào tro tàn, bạn đã gieo mầm nhân loại mới tại ${targetName.vi}. Tổng dân số địa cầu đạt ${formatPowerNumber(nextWorldPop, 'vi')}.`,
  };

  const nextLife: LifeState = {
    ...life,
    godhood: nextGodhood,
  };

  return {
    life: appendGodLog(nextLife, msg, 'milestone', 'seedHumanity'),
    deltas: [{ id: makeId('d'), stat: 'power', delta: -cost }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'seedHumanity',
    title,
  };
}

export function setWorldLaw(life: LifeState, lawId: GodLawId): GodActionResult {
  const law = getWorldLawSpec(lawId);
  const g = life.godhood;
  if (!g?.active) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires Godhood Ascension.', vi: 'Yêu cầu trạng thái Tân Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: law.icon,
      title: law.name,
    };
  }
  const msg: LocalizedText = {
    en: `Proclaimed Heavenly Decree: ${law.name.en}. ${law.effectSummary.en}.`,
    vi: `Ban bố Thiên Luật: ${law.name.vi}. ${law.effectSummary.vi}.`,
  };
  const nextLife: LifeState = {
    ...life,
    godhood: {
      ...g,
      worldLaw: lawId,
      faith: clampStat(g.faith + (lawId === 'harmony' ? 8 : lawId === 'absolute_dread' ? -6 : 0)),
      dread: clampStat(g.dread + (lawId === 'absolute_dread' ? 10 : lawId === 'harmony' ? -6 : 2)),
    },
  };
  return {
    life: appendGodLog(nextLife, msg, 'milestone', law.icon),
    deltas: [],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: law.icon,
    title: law.name,
  };
}

export function performGodAction(
  life: LifeState,
  action: 'miracle' | 'cataclysm' | 'prophet',
  rng = Math.random
): GodActionResult {
  const titleMap: Record<typeof action, LocalizedText> = {
    miracle: { en: 'Bestow Miracle', vi: 'Ban Phép Màu' },
    cataclysm: { en: 'Unleash Divine Cataclysm', vi: 'Giáng Thiên Tai Thần Phạt' },
    prophet: { en: 'Guide Mortal Prophets', vi: 'Dẫn Dắt Nhà Tiên Tri' },
  };
  const iconMap: Record<typeof action, ActionIconName> = {
    miracle: 'divineMiracle',
    cataclysm: 'divineCataclysm',
    prophet: 'divineProphet',
  };
  const g = life.godhood;
  if (!g?.active) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires Godhood Ascension.', vi: 'Yêu cầu trạng thái Tân Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: iconMap[action],
      title: titleMap[action],
    };
  }

  const outcomes = DIVINE_ACTION_OUTCOMES[action];
  const picked = outcomes[Math.floor(rng() * outcomes.length)];
  const basePowerReturn = Math.max(
    450_000_000_000,
    Math.round((g.worldPopulation * 320 + g.divinePower * 0.04) * picked.powerMultiplier)
  );
  const nextRealms = g.realms.map((r) => ({
    ...r,
    population: Math.max(0, Math.round(r.population * (1 + picked.popDeltaRatio))),
  }));
  const nextPop = nextRealms.reduce((s, r) => s + r.population, 0);

  const nextGodhoodBase: GodhoodState = {
    ...g,
    divinePower: g.divinePower + basePowerReturn,
    realms: nextRealms,
    worldPopulation: nextPop,
    faith: clampStat(g.faith + picked.faithDelta),
    dread: clampStat(g.dread + picked.dreadDelta),
    miraclesBestowed: g.miraclesBestowed + (action === 'miracle' ? 1 : 0),
    cataclysmsUnleashed: g.cataclysmsUnleashed + (action === 'cataclysm' ? 1 : 0),
    prophetsGuided: g.prophetsGuided + (action === 'prophet' ? 1 : 0),
  };
  const nextGodhood: GodhoodState = {
    ...nextGodhoodBase,
    era: evaluateCivilizationEra(nextGodhoodBase),
  };

  const nextLife: LifeState = {
    ...life,
    godhood: nextGodhood,
  };

  return {
    life: appendGodLog(
      nextLife,
      picked.text,
      action === 'cataclysm' ? 'crime' : 'milestone',
      iconMap[action]
    ),
    deltas: [{ id: makeId('d'), stat: 'power', delta: basePowerReturn }],
    message: picked.text,
    tone: action === 'cataclysm' ? 'crime' : 'milestone',
    sound: action === 'cataclysm' ? 'death' : 'positive',
    icon: iconMap[action],
    title: titleMap[action],
  };
}

export function constructMegastructure(
  life: LifeState,
  id: MegastructureId
): GodActionResult {
  const spec = COSMIC_MEGASTRUCTURES.find((m) => m.id === id) ?? COSMIC_MEGASTRUCTURES[0];
  const g = life.godhood;
  if (!g?.active) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires Godhood Ascension.', vi: 'Yêu cầu trạng thái Tân Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title: spec.name,
    };
  }
  if (g.megastructures.includes(id)) {
    return {
      life,
      deltas: [],
      message: {
        en: `${spec.name.en} is already complete and radiating cosmic power.`,
        vi: `${spec.name.vi} đã hoàn thiện và đang vận hành rực rỡ.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: spec.icon,
      title: spec.name,
    };
  }
  if (g.divinePower < spec.costDivinePower) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${formatPowerNumber(spec.costDivinePower, 'en')} Divine Power to forge ${spec.name.en}.`,
        vi: `Cần ${formatPowerNumber(spec.costDivinePower, 'vi')} Thần Lực để kiến tạo ${spec.name.vi}.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title: spec.name,
    };
  }

  const nextGodhoodBase: GodhoodState = {
    ...g,
    divinePower: g.divinePower - spec.costDivinePower,
    megastructures: [...g.megastructures, id],
    faith: clampStat(g.faith + 8),
  };
  const nextGodhood: GodhoodState = {
    ...nextGodhoodBase,
    era: evaluateCivilizationEra(nextGodhoodBase),
  };

  const msg: LocalizedText = {
    en: `COSMIC MEGASTRUCTURE FORGED: ${spec.name.en} now anchors the heavens, generating +${formatPowerNumber(spec.centuryPowerBonus, 'en')} Divine Power every century!`,
    vi: `HOÀN THIỆN SIÊU CÔNG TRÌNH VŨ TRỤ: ${spec.name.vi} đã tỏa sáng trên bầu trời, sản sinh +${formatPowerNumber(spec.centuryPowerBonus, 'vi')} Thần Lực mỗi thế kỷ!`,
  };

  return {
    life: appendGodLog({ ...life, godhood: nextGodhood }, msg, 'milestone', spec.icon),
    deltas: [{ id: makeId('d'), stat: 'power', delta: -spec.costDivinePower }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: spec.icon,
    title: spec.name,
  };
}

export function anointMortalChampion(
  life: LifeState,
  realmCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK',
  rng = Math.random
): GodActionResult {
  const title: LocalizedText = { en: 'Anoint Mortal Champion', vi: 'Phong Thánh Anh Hùng Phàm Trần' };
  const g = life.godhood;
  if (!g?.active) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires Godhood Ascension.', vi: 'Yêu cầu trạng thái Tân Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'anointDemigod',
      title,
    };
  }
  const cost = 600_000_000_000;
  if (g.divinePower < cost) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${formatPowerNumber(cost, 'en')} Divine Power to elevate an Immortal Archon.`,
        vi: `Cần ${formatPowerNumber(cost, 'vi')} Thần Lực để phong thánh một Á Thần Bất Tử.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'anointDemigod',
      title,
    };
  }
  if (g.pantheon.filter((p) => !p.banished).length >= 8) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Your Celestial Pantheon is at full capacity (8 active Archons).',
        vi: 'Điện Thần Tinh Không đã đạt số lượng tối đa (8 Á Thần đương nhiệm).',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'pantheon',
      title,
    };
  }

  const names = CHAMPION_NAMES_BY_REALM[realmCode];
  const existingNames = new Set(g.pantheon.map((p) => p.name));
  const pickedName =
    names.find((n) => !existingNames.has(n)) ??
    `${names[Math.floor(rng() * names.length)]} ${g.pantheon.length + 1}`;
  const archonTitle = ARCHON_TITLES[Math.floor(rng() * ARCHON_TITLES.length)];

  const newDemigod: PantheonDemigod = {
    id: makeId('archon'),
    name: pickedName,
    title: archonTitle,
    realmCode,
    origin: 'champion',
    devotion: g.worldLaw === 'absolute_dread' ? 72 : 88,
    divineRank: 1,
    rebellious: false,
  };

  const realmSpec = NEO_REALMS.find((r) => r.countryCode === realmCode);
  const msg: LocalizedText = {
    en: `You bestowed a shard of celestial fire upon ${pickedName}, elevating them as ${archonTitle.en} over ${realmSpec?.name.en ?? realmCode}.`,
    vi: `Bạn ban một mảnh thần hỏa cho ${pickedName}, phong thánh họ thành ${archonTitle.vi} cai quản ${realmSpec?.name.vi ?? realmCode}.`,
  };

  return {
    life: appendGodLog(
      {
        ...life,
        godhood: {
          ...g,
          divinePower: g.divinePower - cost,
          pantheon: [...g.pantheon, newDemigod],
        },
      },
      msg,
      'milestone',
      'anointDemigod'
    ),
    deltas: [{ id: makeId('d'), stat: 'power', delta: -cost }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'anointDemigod',
    title,
  };
}

export function resurrectLovedOne(life: LifeState, personId: string): GodActionResult {
  const title: LocalizedText = { en: 'Resurrect Past Loved One', vi: 'Hồi Sinh Người Thân Quá Khứ' };
  const g = life.godhood;
  if (!g?.active) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires Godhood Ascension.', vi: 'Yêu cầu trạng thái Tân Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'resurrectLovedOne',
      title,
    };
  }
  const person = life.relationships.find((r) => r.id === personId);
  if (!person) {
    return {
      life,
      deltas: [],
      message: { en: 'Mortal soul record not found.', vi: 'Không tìm thấy dấu ấn linh hồn người thân.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'resurrectLovedOne',
      title,
    };
  }
  if (g.pantheon.some((p) => p.name === person.name && !p.banished)) {
    return {
      life,
      deltas: [],
      message: {
        en: `${person.name} already walks beside you in the Celestial Pantheon.`,
        vi: `${person.name} đã hiện diện bất tử bên cạnh bạn trong Điện Thần.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'resurrectLovedOne',
      title,
    };
  }

  const cost = 900_000_000_000;
  if (g.divinePower < cost) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires ${formatPowerNumber(cost, 'en')} Divine Power to weave their soul back into immortal form.`,
        vi: `Cần ${formatPowerNumber(cost, 'vi')} Thần Lực để tái tạo hình hài bất tử cho họ.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'resurrectLovedOne',
      title,
    };
  }

  const roleTitleMap: Record<string, LocalizedText> = {
    spouse: { en: 'Immortal Consort', vi: 'Thần Lữ Bất Tử' },
    partner: { en: 'Immortal Beloved', vi: 'Tri Kỷ Vĩnh Hằng' },
    child: { en: 'Celestial Scion', vi: 'Thần Tử Tinh Không' },
    mother: { en: 'Eternal Matriarch', vi: 'Thánh Mẫu Vĩnh Hằng' },
    father: { en: 'Eternal Patriarch', vi: 'Thánh Phụ Vĩnh Hằng' },
  };
  const titleObj = roleTitleMap[person.role] ?? {
    en: 'Resurrected Companion',
    vi: 'Cố Nhân Tái Sinh',
  };
  const validRealm =
    life.countryCode === 'VN' ||
    life.countryCode === 'US' ||
    life.countryCode === 'KR' ||
    life.countryCode === 'JP' ||
    life.countryCode === 'UK'
      ? life.countryCode
      : 'VN';

  const resurrected: PantheonDemigod = {
    id: makeId('resurrect'),
    name: person.name,
    title: titleObj,
    realmCode: validRealm,
    origin: 'resurrected',
    originalRole: person.role,
    devotion: 96,
    divineRank: 2,
    rebellious: false,
  };

  const msg: LocalizedText = {
    en: `Pulling threads from the astral stream, you resurrected ${person.name} as an immortal ${titleObj.en} beside your throne.`,
    vi: `Kéo lại sợi chỉ linh hồn từ dòng tinh tú, bạn đã hồi sinh ${person.name} trở thành ${titleObj.vi} bất tử bên ngai vàng của mình.`,
  };

  return {
    life: appendGodLog(
      {
        ...life,
        godhood: {
          ...g,
          divinePower: g.divinePower - cost,
          pantheon: [...g.pantheon, resurrected],
          faith: clampStat(g.faith + 6),
        },
      },
      msg,
      'milestone',
      'resurrectLovedOne'
    ),
    deltas: [{ id: makeId('d'), stat: 'power', delta: -cost }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'resurrectLovedOne',
    title,
  };
}

export function interactPantheonDemigod(
  life: LifeState,
  demigodId: string,
  action: 'bless' | 'strip' | 'banish'
): GodActionResult {
  const g = life.godhood;
  const target = g?.pantheon.find((p) => p.id === demigodId);
  const title: LocalizedText = { en: 'Pantheon Decree', vi: 'Sắc Lệnh Điện Thần' };
  if (!g?.active || !target) {
    return {
      life,
      deltas: [],
      message: { en: 'Demigod not found.', vi: 'Không tìm thấy Á Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'pantheon',
      title,
    };
  }

  if (action === 'bless') {
    const cost = 250_000_000_000;
    if (g.divinePower < cost) {
      return {
        life,
        deltas: [],
        message: {
          en: `Requires ${formatPowerNumber(cost, 'en')} Divine Power to bestow celestial grace.`,
          vi: `Cần ${formatPowerNumber(cost, 'vi')} Thần Lực để ban ân huệ tinh tú.`,
        },
        tone: 'negative',
        sound: 'negative',
        icon: 'pantheon',
        title,
      };
    }
    const nextPantheon = g.pantheon.map((p) =>
      p.id === demigodId
        ? {
            ...p,
            devotion: clampStat(p.devotion + 28),
            divineRank: Math.min(5, p.divineRank + 1),
            rebellious: false,
          }
        : p
    );
    const msg: LocalizedText = {
      en: `You blessed ${target.name} with radiant starlight, restoring their devotion and elevating their divine rank.`,
      vi: `Bạn ban ánh sáng tinh tú cho ${target.name}, khôi phục lòng trung thành và thăng cấp thần vị cho họ.`,
    };
    return {
      life: appendGodLog(
        {
          ...life,
          godhood: {
            ...g,
            divinePower: g.divinePower - cost,
            pantheon: nextPantheon,
            pendingArchonRebellionId:
              g.pendingArchonRebellionId === demigodId ? null : g.pendingArchonRebellionId,
          },
        },
        msg,
        'positive',
        'anointDemigod'
      ),
      deltas: [{ id: makeId('d'), stat: 'power', delta: -cost }],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'anointDemigod',
      title,
    };
  }

  // Strip divinity or Banish
  const reclaimedPower = 400_000_000_000 * target.divineRank;
  const nextPantheon = g.pantheon.map((p) =>
    p.id === demigodId ? { ...p, banished: true, rebellious: false } : p
  );
  const msg: LocalizedText =
    action === 'strip'
      ? {
          en: `You stripped ${target.name} of their celestial fire and reclaimed +${formatPowerNumber(reclaimedPower, 'en')} Divine Power, returning them to silent mortality.`,
          vi: `Bạn tước đoạt thần hỏa của ${target.name}, thu hồi +${formatPowerNumber(reclaimedPower, 'vi')} Thần Lực và đày họ trở lại kiếp phàm trần.`,
        }
      : {
          en: `You banished ${target.name} beyond the planetary rim, silencing their coup and instilling dread across the Pantheon.`,
          vi: `Bạn trục xuất ${target.name} ra ngoài rìa hành tinh, dập tắt âm mưu phản loạn và khiến toàn Điện Thần kính sợ.`,
        };

  return {
    life: appendGodLog(
      {
        ...life,
        godhood: {
          ...g,
          divinePower: g.divinePower + (action === 'strip' ? reclaimedPower : 0),
          dread: clampStat(g.dread + 8),
          pantheon: nextPantheon,
          pendingArchonRebellionId:
            g.pendingArchonRebellionId === demigodId ? null : g.pendingArchonRebellionId,
        },
      },
      msg,
      'crime',
      'pantheon'
    ),
    deltas: action === 'strip' ? [{ id: makeId('d'), stat: 'power', delta: reclaimedPower }] : [],
    message: msg,
    tone: 'crime',
    sound: 'negative',
    icon: 'pantheon',
    title,
  };
}

export function resolveCosmicBattleOutcome(
  life: LifeState,
  request: BulletHellRequest,
  outcome: 'victory' | 'retreat' | 'defeat'
): GodActionResult {
  const g = life.godhood;
  const isArchon = request.reason === 'rebellious_archon';
  const title: LocalizedText = isArchon
    ? { en: 'Divine Coup · Cosmic Duel', vi: 'Phản Loạn Điện Thần · Quyết Đấu Vũ Trụ' }
    : { en: 'Outer Void Leviathan Battle', vi: 'Đại Chiến Quái Thú Hư Không' };

  if (!g?.active) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires Godhood Ascension.', vi: 'Yêu cầu trạng thái Tân Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'cosmicLeviathan',
      title,
    };
  }

  if (outcome === 'victory') {
    const tierIdx = Math.max(
      0,
      Math.min(OUTER_VOID_LEVIATHANS.length - 1, (request.leviathanTier ?? 1) - 1)
    );
    const levSpec = OUTER_VOID_LEVIATHANS[tierIdx];
    const reward = isArchon ? 8_000_000_000_000 : levSpec.powerReward;

    const nextPantheon =
      isArchon && request.archonId
        ? g.pantheon.map((p) =>
            p.id === request.archonId
              ? { ...p, rebellious: false, devotion: 95 }
              : p
          )
        : g.pantheon;

    const msg: LocalizedText = isArchon
      ? {
          en: `COSMIC DUEL WON: You overwhelmed rebellious Archon ${request.sourceCityName?.en ?? ''} in orbit, restoring absolute order and claiming +${formatPowerNumber(reward, 'en')} Divine Power.`,
          vi: `TOÀN THẮNG QUYẾT ĐẤU VŨ TRỤ: Bạn khuất phục Á Thần phản loạn ${request.sourceCityName?.vi ?? ''} trên quỹ đạo, lập lại trật tự tuyệt đối và thu hồi +${formatPowerNumber(reward, 'vi')} Thần Lực.`,
        }
      : {
          en: `OUTER VOID LEVIATHAN SLAIN: ${levSpec.name.en} dissolved into astral stardust! Absorbed +${formatPowerNumber(reward, 'en')} Divine Power and protected Earth’s realms.`,
          vi: `TIÊU DIỆT QUÁI THÚ HƯ KHÔNG: ${levSpec.name.vi} tan biến thành bụi tinh tú! Hấp thụ +${formatPowerNumber(reward, 'vi')} Thần Lực và bảo vệ toàn vẹn địa cầu.`,
        };

    const nextGodhood: GodhoodState = {
      ...g,
      divinePower: g.divinePower + reward,
      faith: clampStat(g.faith + 10),
      leviathansDefeated: g.leviathansDefeated + (isArchon ? 0 : 1),
      archonDuelsWon: g.archonDuelsWon + (isArchon ? 1 : 0),
      pendingLeviathanAttack: isArchon ? g.pendingLeviathanAttack : false,
      pendingArchonRebellionId:
        isArchon && g.pendingArchonRebellionId === request.archonId
          ? null
          : g.pendingArchonRebellionId,
      pantheon: nextPantheon,
    };

    return {
      life: appendGodLog({ ...life, godhood: nextGodhood }, msg, 'milestone', 'cosmicLeviathan'),
      deltas: [{ id: makeId('d'), stat: 'power', delta: reward }],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'cosmicLeviathan',
      title,
    };
  }

  // Retreat or Defeat in Immortal Godhood: You cannot die, but lose Divine Power & mortal population suffers
  const powerLoss = Math.round(g.divinePower * 0.12);
  const nextRealms = g.realms.map((r) => ({
    ...r,
    population: Math.round(r.population * 0.88),
  }));
  const nextPop = nextRealms.reduce((s, r) => s + r.population, 0);
  const msg: LocalizedText = {
    en: `Cosmic clash forced a temporary withdrawal. Your immortal essence reformed cleanly, though Earth lost 12% population and ${formatPowerNumber(powerLoss, 'en')} Divine Power was expended shielding the crust.`,
    vi: `Trận chiến vũ trụ buộc bạn tạm lùi bước. Thần thể bất tử nhanh chóng tái tạo, nhưng địa cầu tổn thất 12% dân số và tiêu hao ${formatPowerNumber(powerLoss, 'vi')} Thần Lực để che chắn hành tinh.`,
  };

  const nextGodhood: GodhoodState = {
    ...g,
    divinePower: Math.max(0, g.divinePower - powerLoss),
    realms: nextRealms,
    worldPopulation: nextPop,
    faith: clampStat(g.faith - 8),
    pendingLeviathanAttack: false,
  };

  return {
    life: appendGodLog({ ...life, godhood: nextGodhood }, msg, 'negative', 'cosmicLeviathan'),
    deltas: [{ id: makeId('d'), stat: 'power', delta: -powerLoss }],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: 'cosmicLeviathan',
    title,
  };
}

/**
 * Cleanly concludes the immortal Godhood sandbox and preserves the multi-millennium biography & Godhood Ribbon.
 */
export function enterEternalSlumber(life: LifeState): GodActionResult {
  const g = life.godhood;
  const title: LocalizedText = { en: 'Eternal Slumber', vi: 'Giấc Ngủ Vĩnh Hằng' };
  if (!g?.active) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires Godhood Ascension.', vi: 'Yêu cầu trạng thái Tân Thần.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'eternalSlumber',
      title,
    };
  }

  const eraSpec = getCivilizationEraSpec(g.era);
  const cause: LocalizedText = {
    en: `Entered Eternal Slumber after reigning ${g.yearsAsGod.toLocaleString('en-US')} years as the New God of the World (${eraSpec.name.en} · ${formatPowerNumber(g.divinePower, 'en')} Divine Power · ${g.megastructures.length}/3 Megastructures).`,
    vi: `Bước vào Giấc Ngủ Vĩnh Hằng sau ${g.yearsAsGod.toLocaleString('de-DE')} năm trị vì với tư cách Tân Thần Thế Giới (${eraSpec.name.vi} · ${formatPowerNumber(g.divinePower, 'vi')} Thần Lực · ${g.megastructures.length}/3 Siêu Công Trình).`,
  };

  const nextLife: LifeState = {
    ...life,
    alive: false,
    causeOfDeath: cause,
    godhood: {
      ...g,
      active: false,
      slumberConcluded: true,
    },
  };

  return {
    life: appendGodLog(nextLife, cause, 'milestone', 'eternalSlumber'),
    deltas: [],
    message: cause,
    tone: 'milestone',
    sound: 'age',
    icon: 'eternalSlumber',
    title,
  };
}
