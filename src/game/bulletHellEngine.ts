import {
  CLASS_POWER_UP_CARDS,
  DESTRUCTIBLE_CITIES,
  getClassPowerUpCards,
  getMutantArchetypeSpec,
  HUMANITY_POWER_THRESHOLD,
  MILITARY_WAVES,
  type ClassPowerUpCardId,
  type ClassPowerUpCardSpec,
  type DestructibleCitySpec,
} from '../data/mutant';
import { OUTER_VOID_LEVIATHANS } from '../data/godhood';
import type {
  ActionIconName,
  BulletHellRequest,
  BulletHellTierNumber,
  CityDefenseDifficultyTier,
  FloatingStatPill,
  LifeState,
  LocalizedText,
  LogEntry,
  MutantArchetype,
  PantheonDemigod,
} from '../types';
import {
  clampStat,
  formatPowerNumber,
  getYearlyActionCount,
  makeId,
  withIncrementedYearlyAction,
} from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';
import { ensureMutantState } from './mutantEngine';

export const BULLET_HELL_WAVE_REWARD_ACTION_KEY = 'bullet_hell_wave_reward';

export function hasClaimedBulletHellWaveRewardThisYear(life: LifeState): boolean {
  return getYearlyActionCount(life, BULLET_HELL_WAVE_REWARD_ACTION_KEY) >= 1;
}

export type BulletHellThreatGrade =
  | 'MODERATE'
  | 'HIGH'
  | 'SEVERE'
  | 'EXTREME'
  | 'CATACLYSM'
  | 'COSMIC';

export interface BulletHellEncounterConfig {
  targetPower: number;
  threatGrade: BulletHellThreatGrade;
  underdogRatio: number; // < 1 means player is underpowered vs target
  totalWaves: number;
  extraEnemiesPerWave: number;
  enemyHpMult: number;
  bossHpMult: number;
  bulletSpeedMult: number;
  fireRateScale: number; // higher = faster enemy fire
  enemyDamageMult: number;
  radialCountBonus: number;
  artilleryIntervalSec: number;
  hasArtillery: boolean;
  hasBossFinale: boolean;
  bossTwoPhase: boolean;
  enragePatternsUnlocked: boolean;
  difficultyTier: CityDefenseDifficultyTier | null;
}

/**
 * Swept segment-to-circle intersection test in logical 360x480 space.
 * Guarantees fast bullets can NEVER tunnel through enemies between frames.
 */
export function segmentCircleIntersects(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  cx: number,
  cy: number,
  radius: number
): boolean {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq <= 0.0001) {
    return Math.hypot(cx - x1, cy - y1) <= radius;
  }
  const t = Math.max(0, Math.min(1, ((cx - x1) * dx + (cy - y1) * dy) / lenSq));
  const nearX = x1 + t * dx;
  const nearY = y1 + t * dy;
  return Math.hypot(cx - nearX, cy - nearY) <= radius;
}

/**
 * Guaranteed non-zero integer damage application for Bullet-Hell enemies.
 * Prevents NaN, undefined, or 0 damage even when player Power is below recommended.
 */
export function applyBulletDamageToEnemy(
  currentHp: number,
  rawDamage: number
): { nextHp: number; appliedDamage: number; defeated: boolean } {
  const safeHp = Number.isFinite(currentHp) ? currentHp : 0;
  const safeRaw = Number.isFinite(rawDamage) ? rawDamage : 1;
  const appliedDamage = Math.max(1, Math.round(safeRaw));
  const nextHp = Math.max(0, safeHp - appliedDamage);
  return {
    nextHp,
    appliedDamage,
    defeated: nextHp <= 0,
  };
}

export const BULLET_HELL_XP_PER_KILL = 20;
export const BULLET_HELL_XP_PER_LEVEL = 60;

export type BulletHellPowerUpId =
  | 'lifesteal'
  | 'attack_speed'
  | 'more_bullets'
  | 'auto_aim'
  | 'aegis_shield'
  | 'power_beam';

export interface BulletHellPowerUpSpec {
  id: BulletHellPowerUpId;
  name: LocalizedText;
  description: LocalizedText;
  accentColor: string;
  badgeText: LocalizedText;
}

export const BULLET_HELL_POWER_UPS: BulletHellPowerUpSpec[] = [
  {
    id: 'lifesteal',
    name: { en: 'Siphon Lifesteal', vi: 'Hút Máu Sinh Lực' },
    description: {
      en: 'Restore +6 HP per enemy killed (+12 HP on bosses). Stacks for heavier healing.',
      vi: 'Hồi +6 HP mỗi khi tiêu diệt địch (+12 HP khi hạ trùm). Cộng dồn hồi phục mạnh hơn.',
    },
    accentColor: '#10B981',
    badgeText: { en: 'HEAL', vi: 'HỒI MÁU' },
  },
  {
    id: 'attack_speed',
    name: { en: 'Overclocked Fire Rate', vi: 'Tăng Tốc Độ Bắn' },
    description: {
      en: '+25% faster firing tempo. Stacks to unleash a relentless stream of bio-bolts.',
      vi: 'Tăng +25% tốc độ xả đạn. Cộng dồn tạo mưa đạn năng lượng dồn dập.',
    },
    accentColor: '#F59E0B',
    badgeText: { en: 'SPD+', vi: 'TỐC ĐỘ' },
  },
  {
    id: 'more_bullets',
    name: { en: 'Multi-Volley Split', vi: 'Đạn Đa Tia' },
    description: {
      en: 'Add +1 extra projectile per shot in a wider fan volley. Stacks cleanly.',
      vi: 'Bắn thêm +1 viên đạn mỗi loạt theo hình quạt rộng. Có thể cộng dồn nhiều lần.',
    },
    accentColor: '#38BDF8',
    badgeText: { en: '+SHOT', vi: '+ĐẠN' },
  },
  {
    id: 'auto_aim',
    name: { en: 'Neural Auto-Aim', vi: 'Tự Động Khóa Mục Tiêu' },
    description: {
      en: 'All shots curve and home directly toward the nearest hostile unit.',
      vi: 'Mọi viên đạn tự động bẻ lái và truy đuổi mục tiêu quân địch gần nhất.',
    },
    accentColor: '#A855F7',
    badgeText: { en: 'HOMING', vi: 'TỰ NGẮM' },
  },
  {
    id: 'aegis_shield',
    name: { en: 'Aegis Bio-Shield', vi: 'Khiên Năng Lượng' },
    description: {
      en: 'Projects a recharging energy barrier that blocks enemy hits (+1 shield charge).',
      vi: 'Kích hoạt vòng khiên năng lượng tự hồi chặn sát thương đạn địch (+1 lớp khiên).',
    },
    accentColor: '#06B6D4',
    badgeText: { en: 'SHIELD', vi: 'KHIÊN' },
  },
  {
    id: 'power_beam',
    name: { en: 'Omega Power Beam', vi: 'Tia Năng Lượng Hủy Diệt' },
    description: {
      en: 'Unlocks/upgrades a massive vertical piercing beam (Space/E or button) that melts enemies & erases bullets.',
      vi: 'Mở khóa/nâng cấp chùm tia hủy diệt dọc (Space/E hoặc nút bấm) xuyên địch và xóa đạn địch.',
    },
    accentColor: '#F43F5E',
    badgeText: { en: 'BEAM', vi: 'CHÙM TIA' },
  },
];

export function awardBulletHellKillXp(
  currentXp: number,
  currentLevel: number,
  xpGain = BULLET_HELL_XP_PER_KILL
): { xp: number; level: number; leveledUp: boolean } {
  const totalXp = Math.max(0, currentXp) + Math.max(0, xpGain);
  if (totalXp >= BULLET_HELL_XP_PER_LEVEL) {
    return {
      xp: totalXp - BULLET_HELL_XP_PER_LEVEL,
      level: currentLevel + 1,
      leveledUp: true,
    };
  }
  return {
    xp: totalXp,
    level: currentLevel,
    leveledUp: false,
  };
}

export function rollBulletHellPowerUpChoices(
  rng = Math.random,
  count = 3
): BulletHellPowerUpSpec[] {
  const pool = [...BULLET_HELL_POWER_UPS];
  const picked: BulletHellPowerUpSpec[] = [];
  const target = Math.min(count, pool.length);
  while (picked.length < target && pool.length > 0) {
    const idx = Math.floor(rng() * pool.length);
    const [item] = pool.splice(idx, 1);
    if (item) picked.push(item);
  }
  return picked;
}

export type ClassCardRanks = Partial<Record<ClassPowerUpCardId, number>>;

/**
 * Rolls 3 random power-up cards drawn EXCLUSIVELY from the active Mutant Class's pool.
 */
export function rollClassPowerUpChoices(
  archetype: MutantArchetype,
  ranks: ClassCardRanks = {},
  rng = Math.random,
  count = 3
): ClassPowerUpCardSpec[] {
  const classPool = getClassPowerUpCards(archetype);
  const notMaxed = classPool.filter((c) => (ranks[c.id] ?? 0) < c.maxRank);
  const pool = [...(notMaxed.length >= count ? notMaxed : classPool)];
  const picked: ClassPowerUpCardSpec[] = [];
  const target = Math.min(count, pool.length);
  while (picked.length < target && pool.length > 0) {
    const idx = Math.floor(rng() * pool.length);
    const [item] = pool.splice(idx, 1);
    if (item) picked.push(item);
  }
  return picked;
}

/**
 * Computes effective combat XP gained per enemy kill (incorporating Soul Reaper passive +20% / Insatiable Harvest / Celestial +35%).
 */
export function computeClassKillXp(
  archetype: MutantArchetype,
  ranks: ClassCardRanks = {},
  godMode = false,
  baseXp = BULLET_HELL_XP_PER_KILL
): number {
  if (archetype !== 'soul_reaper') return baseXp;
  const harvestRank = ranks.reaper_insatiable_harvest ?? 0;
  const bonusPct = (godMode ? 0.35 : 0.20) + harvestRank * 0.15;
  return Math.round(baseXp * (1 + bonusPct));
}

export function awardClassBulletHellKillXp(
  currentXp: number,
  currentLevel: number,
  archetype: MutantArchetype,
  ranks: ClassCardRanks = {},
  godMode = false,
  baseXp = BULLET_HELL_XP_PER_KILL
): { xp: number; level: number; leveledUp: boolean; xpGained: number } {
  const xpGained = computeClassKillXp(archetype, ranks, godMode, baseXp);
  const res = awardBulletHellKillXp(currentXp, currentLevel, xpGained);
  return { ...res, xpGained };
}

export const BULLET_HELL_PASSIVE_REGEN_PER_SEC = 2;
export const BULLET_HELL_WAVE_CLEAR_HEAL_PCT = 0.20;
export const SOUL_REAPER_LIFESTEAL_RATIO = 0.20;

/**
 * Passive Bullet-Hell HP regeneration (+2 HP per second for every class, clamped at maxHp).
 */
export function applyBulletHellPassiveRegen(
  currentHp: number,
  maxHp: number,
  dtSec: number
): number {
  if (currentHp <= 0 || currentHp >= maxHp || dtSec <= 0) {
    return Math.min(maxHp, Math.max(0, currentHp));
  }
  return Math.min(maxHp, currentHp + BULLET_HELL_PASSIVE_REGEN_PER_SEC * dtSec);
}

/**
 * Restores 20% of maxHp upon clearing a Bullet-Hell wave (applies to every class).
 */
export function computeBulletHellWaveClearHeal(
  currentHp: number,
  maxHp: number
): { nextHp: number; healedAmount: number } {
  if (currentHp <= 0 || maxHp <= 0) {
    return { nextHp: Math.max(0, currentHp), healedAmount: 0 };
  }
  const rawHeal = maxHp * BULLET_HELL_WAVE_CLEAR_HEAL_PCT;
  const nextHp = Math.min(maxHp, currentHp + rawHeal);
  return {
    nextHp,
    healedAmount: Math.max(0, Math.round(nextHp - currentHp)),
  };
}

/**
 * Soul Reaper passive lifesteal on damage dealt (20% of damage dealt, amplified by Crimson Feast / God Mode).
 */
export function computeSoulReaperLifestealHeal(
  archetype: MutantArchetype,
  damageDealt: number,
  ranks: ClassCardRanks = {},
  godMode = false
): number {
  if (archetype !== 'soul_reaper' || damageDealt <= 0) return 0;
  const feastRank = ranks.reaper_crimson_feast ?? 0;
  const ratio = SOUL_REAPER_LIFESTEAL_RATIO * (godMode ? 1.5 : 1) + feastRank * 0.05;
  return Number((damageDealt * ratio).toFixed(2));
}

/**
 * Void / Shadow passive Dodge Chance (base 20%, +5% per Phantom Reflexes rank, 30% base in God Mode).
 */
export function getShadowDodgeChance(ranks: ClassCardRanks = {}, godMode = false): number {
  const base = godMode ? 0.30 : 0.20;
  const bonus = (ranks.void_phantom_reflexes ?? 0) * 0.05;
  return Math.min(0.65, Number((base + bonus).toFixed(2)));
}

/**
 * Void / Shadow AoE Pulse interval in seconds: 0.50s -> 0.38s -> 0.30s -> 0.24s.
 */
export function getShadowPulseInterval(ranks: ClassCardRanks = {}): number {
  const r = ranks.void_rapid_pulse ?? 0;
  if (r >= 3) return 0.24;
  if (r === 2) return 0.30;
  if (r === 1) return 0.38;
  return 0.50;
}

/**
 * Omega Plasma continuous beam duration & recharge cycle in seconds.
 * Normal: 3.0s fire / 1.0s recharge (Rapid Capacitor reduces recharge to 0.5s / 0.35s).
 * Celestial God Mode: 3.5s fire / 0.8s base recharge.
 */
export function getPlasmaBeamCycle(
  ranks: ClassCardRanks = {},
  godMode = false
): { fireDurationSec: number; rechargeDurationSec: number; twinBeams: boolean; beamWidthMult: number } {
  const fireDurationSec = godMode ? 3.5 : 3.0;
  const capRank = ranks.plasma_rapid_capacitor ?? 0;
  const baseRecharge = godMode ? 0.8 : 1.0;
  const rechargeDurationSec =
    capRank >= 3
      ? 0.35
      : capRank === 2
      ? 0.42
      : capRank === 1
      ? Math.min(0.5, baseRecharge * 0.62)
      : baseRecharge;
  const twinBeams = godMode || (ranks.plasma_twin_arrays ?? 0) >= 1;
  const beamWidthMult = (godMode ? 1.45 : 1.0) + (ranks.plasma_overcharged_emitter ?? 0) * 0.35;
  return { fireDurationSec, rechargeDurationSec, twinBeams, beamWidthMult };
}

/**
 * Direct Power > 8.4B scaling for the "Destroy Humanity" 4-Phase Final Boss Rush.
 * Scales player stats modestly while bosses also scale up with player Power so the war stays intense.
 */
export function computeDestroyHumanityScaling(power: number): {
  hpMultiplier: number;
  damageMultiplier: number;
  maxHp: number;
  powerRatio: number;
} {
  const ratio = Math.max(1.0, power / HUMANITY_POWER_THRESHOLD);
  // Bounded player growth: 1.0x at 8.4B, ~1.42x at 20B, ~2.15x at 100B, capped at 3.2x
  const damageMultiplier = Number(Math.min(3.2, 1.0 + Math.pow(ratio - 1, 0.45) * 0.34).toFixed(2));
  const hpMultiplier = Number(Math.min(1.65, 1.0 + Math.pow(ratio - 1, 0.32) * 0.16).toFixed(2));
  const maxHp = Math.round(130 * hpMultiplier);
  return { hpMultiplier, damageMultiplier, maxHp, powerRatio: Number(ratio.toFixed(2)) };
}

export function createDestroyHumanityBulletHellRequest(power: number): BulletHellRequest {
  return {
    tier: 4,
    reason: 'destroy_humanity',
    sourceCityName: {
      en: 'Earth Unified Defense Coalition',
      vi: 'Liên Quân Phòng Thủ Trái Đất',
    },
    cityRecommendedPower: Math.max(HUMANITY_POWER_THRESHOLD, power),
  };
}

export function createOuterVoidLeviathanRequest(tier: number): BulletHellRequest {
  const idx = Math.max(0, Math.min(OUTER_VOID_LEVIATHANS.length - 1, tier - 1));
  const spec = OUTER_VOID_LEVIATHANS[idx];
  return {
    tier: 4,
    reason: 'outer_void_leviathan',
    godMode: true,
    leviathanTier: spec.tier,
    sourceCityName: spec.name,
  };
}

export function createRebelliousArchonRequest(demigod: PantheonDemigod): BulletHellRequest {
  return {
    tier: 4,
    reason: 'rebellious_archon',
    godMode: true,
    archonId: demigod.id,
    archonName: {
      en: `${demigod.name} · ${demigod.title.en}`,
      vi: `${demigod.name} · ${demigod.title.vi}`,
    },
    sourceCityName: { en: demigod.name, vi: demigod.name },
  };
}

export { CLASS_POWER_UP_CARDS };

export interface BulletHellTierSpec {
  tier: BulletHellTierNumber;
  name: LocalizedText;
  shortName: LocalizedText;
  description: LocalizedText;
  recommendedPower: number;
  powerReward: number;
  cashSalvageUsd: number;
  healthRestoreOnWin: number;
  waveCount: number;
  bossName?: LocalizedText;
  accentColor: string;
}

export const BULLET_HELL_TIERS: BulletHellTierSpec[] = [
  {
    tier: 1,
    name: {
      en: 'Tier 1 · SWAT & Armored Convoy',
      vi: 'Cấp 1 · Lực lượng Đặc nhiệm & Thiết giáp',
    },
    shortName: { en: 'SWAT & Convoy', vi: 'Đặc nhiệm & Thiết giáp' },
    description: {
      en: 'Riot squads, armored humvees, and scout choppers firing aimed 3-way bursts, sweeping machine-gun fans, and slow mortar shells.',
      vi: 'Đội đặc nhiệm, xe thiết giáp và trực thăng trinh sát bắn loạt 3 tia định hướng, quạt súng máy và đạn cối chậm.',
    },
    recommendedPower: MILITARY_WAVES[0].requiredPower,
    powerReward: MILITARY_WAVES[0].powerReward,
    cashSalvageUsd: MILITARY_WAVES[0].cashSalvageUsd,
    healthRestoreOnWin: 20,
    waveCount: 3,
    accentColor: '#38BDF8',
  },
  {
    tier: 2,
    name: {
      en: 'Tier 2 · Heavy Tank & Artillery Division',
      vi: 'Cấp 2 · Sư đoàn Xe tăng & Pháo binh',
    },
    shortName: { en: 'Tanks & Artillery', vi: 'Xe tăng & Pháo binh' },
    description: {
      en: 'Heavy battle tanks firing dense radial shrapnel rings with 1.2s telegraphed artillery strike zones.',
      vi: 'Xe tăng chủ lực bắn vòng mảnh đạn dày đặc kết hợp pháo kích báo trước 1,2 giây bằng vòng tròn đỏ.',
    },
    recommendedPower: MILITARY_WAVES[1].requiredPower,
    powerReward: MILITARY_WAVES[1].powerReward,
    cashSalvageUsd: MILITARY_WAVES[1].cashSalvageUsd,
    healthRestoreOnWin: 20,
    waveCount: 3,
    accentColor: '#F59E0B',
  },
  {
    tier: 3,
    name: {
      en: 'Tier 3 · Stealth Fighter Squadron & Gunships',
      vi: 'Cấp 3 · Phi đội Tiêm kích & Trực thăng Vũ trang',
    },
    shortName: { en: 'Stealth Squadron', vi: 'Phi đội Tiêm kích' },
    description: {
      en: 'Supersonic stealth jets swooping with missile trails, crisscrossing laser grids, and spiraling gunship bullet curtains.',
      vi: 'Tiêm kích tàng hình lao qua phóng loạt tên lửa, lưới tia laser đan chéo và màn đạn xoắn ốc từ trực thăng vũ trang.',
    },
    recommendedPower: MILITARY_WAVES[2].requiredPower,
    powerReward: MILITARY_WAVES[2].powerReward,
    cashSalvageUsd: MILITARY_WAVES[2].cashSalvageUsd,
    healthRestoreOnWin: 20,
    waveCount: 4,
    accentColor: '#A855F7',
  },
  {
    tier: 4,
    name: {
      en: 'Tier 4 · Global Coalition Dreadnought / Aegis Mech',
      vi: 'Cấp 4 · Chiến hạm Liên quân & Siêu Robot Aegis',
    },
    shortName: { en: 'Aegis Dreadnought', vi: 'Siêu Robot Aegis' },
    description: {
      en: 'Two-phase Coalition Dreadnought boss: spiral bullet blossoms, twin rotating plasma beams, concentric Overdrive waves, and shootable homing warheads.',
      vi: 'Trận đấu Trùm 2 giai đoạn với Siêu Robot Aegis: hoa đạn xoắn ốc, chùm plasma xoay kép, sóng đạn đồng tâm Quá tải và đầu đạn dẫn đường.',
    },
    recommendedPower: MILITARY_WAVES[3].requiredPower,
    powerReward: MILITARY_WAVES[3].powerReward,
    cashSalvageUsd: MILITARY_WAVES[3].cashSalvageUsd,
    healthRestoreOnWin: 20,
    waveCount: 1,
    bossName: {
      en: 'PROTOTYPE AEGIS DREADNOUGHT',
      vi: 'SIÊU CHIẾN HẠM AEGIS',
    },
    accentColor: '#F43F5E',
  },
];

export function getBulletHellTierSpec(tier: BulletHellTierNumber): BulletHellTierSpec {
  return BULLET_HELL_TIERS.find((t) => t.tier === tier) ?? BULLET_HELL_TIERS[0];
}

export function isCalamityOverdriveActive(power: number): boolean {
  return power > HUMANITY_POWER_THRESHOLD;
}

/**
 * Resolves the canonical Target Power for any Bullet-Hell encounter
 * (Military Waves, Destructible Cities, Destroy Humanity, Cosmic Leviathans, Rebellious Archons).
 */
export function getBulletHellTargetPower(
  request: BulletHellRequest,
  playerPower?: number
): number {
  if (request.reason === 'outer_void_leviathan') {
    const idx = Math.max(
      0,
      Math.min(OUTER_VOID_LEVIATHANS.length - 1, (request.leviathanTier ?? 1) - 1)
    );
    const base = Math.round(OUTER_VOID_LEVIATHANS[idx].powerReward * 0.65);
    return playerPower ? Math.max(base, Math.round(playerPower * 0.72)) : base;
  }
  if (request.reason === 'rebellious_archon') {
    const base = request.cityRecommendedPower ?? 30_000_000_000_000;
    return playerPower ? Math.max(base, Math.round(playerPower * 0.78)) : base;
  }
  if (request.reason === 'destroy_humanity') {
    const reqBase = Math.max(HUMANITY_POWER_THRESHOLD, request.cityRecommendedPower ?? HUMANITY_POWER_THRESHOLD);
    return playerPower ? Math.max(reqBase, Math.round(playerPower * 0.85)) : reqBase;
  }
  if (request.cityRecommendedPower && request.cityRecommendedPower > 0) {
    return request.cityRecommendedPower;
  }
  if (request.cityId) {
    const city = DESTRUCTIBLE_CITIES.find((c) => c.id === request.cityId);
    if (city) return city.requiredPower;
  }
  const spec = getBulletHellTierSpec(request.tier);
  return spec.recommendedPower;
}

/**
 * Classifies an encounter's Target Power into a visible Threat Grade.
 */
export function getBulletHellThreatGrade(targetPower: number, isCosmic = false): BulletHellThreatGrade {
  if (isCosmic || targetPower >= 1_000_000_000_000) return 'COSMIC';
  if (targetPower >= HUMANITY_POWER_THRESHOLD) return 'CATACLYSM';
  if (targetPower >= 1_000_000_000) return 'EXTREME';
  if (targetPower >= 100_000_000) return 'SEVERE';
  if (targetPower >= 15_000_000) return 'HIGH';
  return 'MODERATE';
}

/**
 * Scales player combat stats inside the Bullet-Hell arena based on Mutant Power
 * relative to the active target's Power (targetPower override supported).
 * Tightly bounded so no target can ever be face-tanked or melted instantaneously.
 */
export function computeBulletHellPlayerScaling(
  power: number,
  tier: BulletHellTierNumber,
  archetypeBonus: number,
  targetPowerOverride?: number
): {
  damageMultiplier: number;
  fireRateMultiplier: number;
  maxHp: number;
  calamityOverdrive: boolean;
} {
  const spec = getBulletHellTierSpec(tier);
  const effectiveTargetPower = Math.max(1, targetPowerOverride ?? spec.recommendedPower);
  const ratio = Math.max(0.15, power / effectiveTargetPower);
  const calamityOverdrive = isCalamityOverdriveActive(power);

  if (calamityOverdrive) {
    // Still noticeably stronger than base, but bounded so enemies actually fire dense curtains
    const overdriveBonus = Math.min(2.35, 1.45 + Math.min(0.9, Math.log10(Math.max(1, ratio)) * 0.35));
    return {
      damageMultiplier: Number((overdriveBonus * archetypeBonus).toFixed(2)),
      fireRateMultiplier: 1.32,
      maxHp: 145,
      calamityOverdrive: true,
    };
  }

  // Underpowered (<1.0x target) suffers real damage drop; overpowered caps cleanly at 1.75x
  const rawDmg =
    ratio < 1.0
      ? 0.42 + Math.pow(ratio, 0.72) * 0.58
      : 1.0 + Math.min(0.75, Math.log10(ratio + 0.0001) * 0.42);
  const damageMultiplier = Number(Math.max(0.42, Math.min(1.85, rawDmg * archetypeBonus)).toFixed(2));
  const fireRateMultiplier = Number(
    Math.max(0.82, Math.min(1.24, 0.92 + Math.min(0.32, Math.pow(ratio, 0.35) * 0.14))).toFixed(2)
  );
  // Crisp bullet-hell survivability: 100..138 HP so 4-6 bullets can kill you
  const maxHp = Math.round(100 + Math.min(38, Math.log10(Math.max(1000, power)) * 3.8));
  return {
    damageMultiplier,
    fireRateMultiplier,
    maxHp,
    calamityOverdrive: false,
  };
}

/**
 * Auto-Resolve win probability based directly on Current Power / Tier Recommended Power.
 */
export function computeBulletHellAutoResolveChance(
  power: number,
  tier: BulletHellTierNumber
): number {
  const spec = getBulletHellTierSpec(tier);
  if (power > HUMANITY_POWER_THRESHOLD) return 0.99;
  const ratio = power / Math.max(1, spec.recommendedPower);
  if (ratio >= 2.0) return 0.96;
  if (ratio >= 1.2) return 0.86;
  if (ratio >= 0.85) return 0.72;
  if (ratio >= 0.5) return 0.45;
  return Math.max(0.12, Number((ratio * 0.65).toFixed(2)));
}

export function getBulletHellTierForContext(
  threatLevel: number,
  cityId?: string
): BulletHellTierNumber {
  if (cityId) {
    const city = DESTRUCTIBLE_CITIES.find((c) => c.id === cityId);
    if (city) {
      if (city.difficultyTier === 'megacity') return 4;
      if (city.difficultyTier === 'capital') return city.defenseStrength >= 72 ? 3 : 2;
      return city.defenseStrength >= 40 ? 2 : 1;
    }
  }
  if (threatLevel >= 82) return 4;
  if (threatLevel >= 62) return 3;
  if (threatLevel >= 40) return 2;
  return 1;
}

export function createBulletHellRequest(
  tier: BulletHellTierNumber,
  reason: BulletHellRequest['reason'],
  sourceCityName?: LocalizedText
): BulletHellRequest {
  return { tier, reason, sourceCityName };
}

export function createCityBulletHellRequest(
  city: DestructibleCitySpec
): BulletHellRequest {
  const tier = getBulletHellTierForContext(50, city.id);
  return {
    tier,
    reason: 'city_assault',
    sourceCityName: city.name,
    cityId: city.id,
    cityCountryCode: city.countryCode,
    cityPopulation: city.population,
    cityPopulationLabel: city.populationLabel,
    cityDefenseTier: city.difficultyTier,
    cityDefenseStrength: city.defenseStrength,
    cityRecommendedPower: city.requiredPower,
    cityPowerReward: city.soulPowerYield,
    cityCashPlunderUsd: city.cashPlunderUsd,
    cityThreatJump: city.threatJump,
  };
}

/**
 * Computes full Bullet-Hell encounter difficulty scaling directly from Target Power
 * (500K SWAT -> 1.5M Da Nang -> 220M HCMC -> 3.8B Tokyo -> 8.4B+ Destroy Humanity -> 15T-390T Leviathans)
 * plus underdog amplification if the player challenges a target stronger than their own Power.
 */
export function getBulletHellEncounterConfig(
  request: BulletHellRequest,
  playerPower?: number
): BulletHellEncounterConfig {
  const tier = request.tier;
  const spec = getBulletHellTierSpec(tier);
  const diff = request.cityDefenseTier ?? null;
  const isCosmic =
    request.reason === 'outer_void_leviathan' || request.reason === 'rebellious_archon';
  const isDestroy = request.reason === 'destroy_humanity';

  const targetPower = getBulletHellTargetPower(request, playerPower);
  const threatGrade = getBulletHellThreatGrade(targetPower, isCosmic);

  // Continuous logarithmic scale anchored at 500K (Wave 1 SWAT = 0.00):
  // 1.5M=0.48, 35M=1.85, 220M=2.64, 500M=3.00, 1.8B=3.56, 3.8B=3.88, 8.4B=4.23, 15T=7.48, 390T=8.89
  const logPower = Math.max(0, Math.log10(Math.max(500_000, targetPower) / 500_000));
  const defNorm = Math.max(0.2, Math.min(1.0, (request.cityDefenseStrength ?? tier * 25) / 100));

  // If player enters underpowered (< targetPower), the target hits harder and takes more punishment
  const underdogRatio =
    playerPower && playerPower > 0 ? Math.min(2.0, playerPower / Math.max(1, targetPower)) : 1.0;
  const underdogGap = underdogRatio < 1.0 ? 1.0 - underdogRatio : 0; // 0 .. ~0.99
  const underdogHpBoost = 1.0 + underdogGap * 0.95; // up to 1.95x HP when severely underpowered
  const underdogDmgBoost = 1.0 + underdogGap * 0.75; // up to 1.75x enemy bullet damage
  const underdogSpeedBoost = 1.0 + underdogGap * 0.16;

  // Base continuous difficulty curves driven by Target Power
  // Low-level targets (500K SWAT -> 25M Regional Cities) start much gentler and shoot less often
  const baseEnemyHpMult = (1.05 + logPower * 0.72 + defNorm * 0.25) * underdogHpBoost;
  const baseBossHpMult = (1.28 + logPower * 0.90 + defNorm * 0.35) * underdogHpBoost;
  const baseBulletSpeedMult = (0.84 + Math.min(0.76, logPower * 0.115)) * underdogSpeedBoost;
  const baseFireRateScale = (0.68 + Math.min(1.18, logPower * 0.155)) * (1 + underdogGap * 0.20);
  const baseEnemyDmgMult = (0.85 + Math.min(1.38, logPower * 0.16)) * underdogDmgBoost;
  const radialCountBonus = Math.min(10, Math.floor(Math.max(0, logPower - 1.35) * 1.4));
  const extraEnemiesPerWave = Math.min(3, Math.floor(Math.max(0, logPower - 1.6) / 1.35));
  const artilleryIntervalSec = Number(Math.max(1.05, 2.55 - logPower * 0.16).toFixed(2));
  const enragePatternsUnlocked = targetPower >= 100_000_000 || isDestroy || isCosmic;

  if (isDestroy) {
    return {
      targetPower,
      threatGrade,
      underdogRatio,
      totalWaves: 4,
      extraEnemiesPerWave: Math.max(1, extraEnemiesPerWave),
      enemyHpMult: Number((baseEnemyHpMult * 1.15).toFixed(2)),
      bossHpMult: Number((baseBossHpMult * 1.25).toFixed(2)),
      bulletSpeedMult: Number((baseBulletSpeedMult * 1.06).toFixed(2)),
      fireRateScale: Number((baseFireRateScale * 1.12).toFixed(2)),
      enemyDamageMult: Number((baseEnemyDmgMult * 1.1).toFixed(2)),
      radialCountBonus: radialCountBonus + 2,
      artilleryIntervalSec: Math.max(1.0, artilleryIntervalSec - 0.15),
      hasArtillery: true,
      hasBossFinale: true,
      bossTwoPhase: true,
      enragePatternsUnlocked: true,
      difficultyTier: null,
    };
  }

  if (isCosmic) {
    const levBoost = 1 + ((request.leviathanTier ?? 1) - 1) * 0.28;
    return {
      targetPower,
      threatGrade,
      underdogRatio,
      totalWaves: 1,
      extraEnemiesPerWave: Math.max(1, extraEnemiesPerWave),
      enemyHpMult: Number((baseEnemyHpMult * levBoost).toFixed(2)),
      bossHpMult: Number((baseBossHpMult * 1.35 * levBoost).toFixed(2)),
      bulletSpeedMult: Number(Math.min(1.95, baseBulletSpeedMult * (1 + ((request.leviathanTier ?? 1) - 1) * 0.08)).toFixed(2)),
      fireRateScale: Number(Math.min(2.45, baseFireRateScale * 1.15 * (1 + ((request.leviathanTier ?? 1) - 1) * 0.09)).toFixed(2)),
      enemyDamageMult: Number((baseEnemyDmgMult * 1.15 * levBoost).toFixed(2)),
      radialCountBonus: radialCountBonus + 3,
      artilleryIntervalSec: Math.max(0.95, artilleryIntervalSec - 0.18),
      hasArtillery: true,
      hasBossFinale: true,
      bossTwoPhase: true,
      enragePatternsUnlocked: true,
      difficultyTier: null,
    };
  }

  if (diff === 'regional') {
    return {
      targetPower,
      threatGrade,
      underdogRatio,
      totalWaves: targetPower >= 20_000_000 ? 3 : 2,
      extraEnemiesPerWave,
      enemyHpMult: Number((baseEnemyHpMult * 0.92).toFixed(2)),
      bossHpMult: Number((baseBossHpMult * 0.88).toFixed(2)),
      bulletSpeedMult: Number((baseBulletSpeedMult * 0.96).toFixed(2)),
      fireRateScale: Number((baseFireRateScale * 0.96).toFixed(2)),
      enemyDamageMult: Number((baseEnemyDmgMult * 0.95).toFixed(2)),
      radialCountBonus,
      artilleryIntervalSec,
      hasArtillery: targetPower >= 20_000_000,
      hasBossFinale: targetPower >= 25_000_000,
      bossTwoPhase: false,
      enragePatternsUnlocked,
      difficultyTier: 'regional',
    };
  }

  if (diff === 'capital') {
    return {
      targetPower,
      threatGrade,
      underdogRatio,
      totalWaves: 3,
      extraEnemiesPerWave,
      enemyHpMult: Number(baseEnemyHpMult.toFixed(2)),
      bossHpMult: Number(baseBossHpMult.toFixed(2)),
      bulletSpeedMult: Number(baseBulletSpeedMult.toFixed(2)),
      fireRateScale: Number((baseFireRateScale * 1.06).toFixed(2)),
      enemyDamageMult: Number((baseEnemyDmgMult * 1.04).toFixed(2)),
      radialCountBonus: radialCountBonus + 1,
      artilleryIntervalSec,
      hasArtillery: true,
      hasBossFinale: true,
      bossTwoPhase: targetPower >= 400_000_000,
      enragePatternsUnlocked: true,
      difficultyTier: 'capital',
    };
  }

  if (diff === 'megacity') {
    return {
      targetPower,
      threatGrade,
      underdogRatio,
      totalWaves: 3,
      extraEnemiesPerWave: Math.max(1, extraEnemiesPerWave),
      enemyHpMult: Number((baseEnemyHpMult * 1.15).toFixed(2)),
      bossHpMult: Number((baseBossHpMult * 1.22).toFixed(2)),
      bulletSpeedMult: Number((baseBulletSpeedMult * 1.08).toFixed(2)),
      fireRateScale: Number((baseFireRateScale * 1.14).toFixed(2)),
      enemyDamageMult: Number((baseEnemyDmgMult * 1.12).toFixed(2)),
      radialCountBonus: radialCountBonus + 2,
      artilleryIntervalSec: Math.max(1.05, artilleryIntervalSec - 0.15),
      hasArtillery: true,
      hasBossFinale: true,
      bossTwoPhase: true,
      enragePatternsUnlocked: true,
      difficultyTier: 'megacity',
    };
  }

  // Standard Military Waves (Tier 1..4) & Ambushes
  return {
    targetPower,
    threatGrade,
    underdogRatio,
    totalWaves: Math.max(tier === 4 ? 2 : spec.waveCount, 2),
    extraEnemiesPerWave,
    enemyHpMult: Number(baseEnemyHpMult.toFixed(2)),
    bossHpMult: Number(baseBossHpMult.toFixed(2)),
    bulletSpeedMult: Number(baseBulletSpeedMult.toFixed(2)),
    fireRateScale: Number(baseFireRateScale.toFixed(2)),
    enemyDamageMult: Number(baseEnemyDmgMult.toFixed(2)),
    radialCountBonus,
    artilleryIntervalSec,
    hasArtillery: tier >= 2,
    hasBossFinale: tier >= 3,
    bossTwoPhase: tier >= 4,
    enragePatternsUnlocked,
    difficultyTier: null,
  };
}

export interface BulletHellResolutionResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
  icon: ActionIconName;
  title: LocalizedText;
  launchContainmentEscape: boolean;
}

export function resolveBulletHellOutcome(
  life: LifeState,
  tier: BulletHellTierNumber,
  outcome: 'victory' | 'retreat' | 'defeat',
  options?: {
    manualClear?: boolean;
    sanitySpent?: number;
    grazes?: number;
    rng?: () => number;
    request?: BulletHellRequest;
  }
): BulletHellResolutionResult {
  const rng = options?.rng ?? Math.random;
  const spec = getBulletHellTierSpec(tier);
  const req = options?.request;
  const citySpec = req?.cityId
    ? DESTRUCTIBLE_CITIES.find((c) => c.id === req.cityId) ?? null
    : null;
  const m = ensureMutantState(life);
  const arch = getMutantArchetypeSpec(m.archetype);
  const sanitySpent = Math.max(0, options?.sanitySpent ?? 0);
  const nextSanityBase = clampStat(life.sanity - sanitySpent);

  if (outcome === 'retreat') {
    const threatInc = 6;
    const retreatSanity = clampStat(nextSanityBase - 4);
    const targetNameEn = citySpec ? citySpec.name.en : spec.name.en;
    const targetNameVi = citySpec ? citySpec.name.vi : spec.name.vi;
    const nextLife: LifeState = {
      ...life,
      sanity: retreatSanity,
      isInsane: life.isInsane || retreatSanity === 0,
      mutant: {
        ...m,
        threatLevel: clampStat(m.threatLevel + threatInc),
      },
      logs: [
        ...life.logs,
        {
          id: makeId('log'),
          age: life.age,
          tone: 'neutral',
          icon: 'bulletHell',
          text: {
            en: `Executed a tactical retreat from ${targetNameEn}. Global Threat increased slightly (+${threatInc}%).`,
            vi: `Bạn đã rút lui chiến thuật khỏi ${targetNameVi}. Mức Đe dọa Toàn cầu tăng nhẹ (+${threatInc}%).`,
          },
        },
      ],
    };
    return {
      life: nextLife,
      deltas: [{ id: makeId('d'), stat: 'threat', delta: threatInc }],
      message: {
        en: `Disengaged safely from ${citySpec ? citySpec.name.en : spec.shortName.en}. No rewards gained and Global Threat rose by +${threatInc}%.`,
        vi: `Rút lui an toàn khỏi ${citySpec ? citySpec.name.vi : spec.shortName.vi}. Không nhận phần thưởng và Mức Đe dọa Toàn cầu tăng +${threatInc}%.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'bulletHell',
      title: { en: 'Tactical Retreat', vi: 'Rút lui Chiến thuật' },
      launchContainmentEscape: false,
    };
  }

  const isCityAssault = Boolean(citySpec && req?.reason === 'city_assault');
  const alreadyRewardedWaveThisYear =
    !isCityAssault && hasClaimedBulletHellWaveRewardThisYear(life);

  if (options?.manualClear === false && alreadyRewardedWaveThisYear) {
    const blockedMsg: LocalizedText = {
      en: 'You already claimed a bullet-hell wave reward this year. Age up to auto-resolve again.',
      vi: 'Bạn đã hoàn thành và nhận thưởng đợt càn quét trong năm nay. Hãy sang tuổi mới để tự động xử lý tiếp.',
    };
    return {
      life,
      deltas: [],
      message: blockedMsg,
      tone: 'negative',
      sound: 'negative',
      icon: 'bulletHell',
      title: { en: 'Completed This Year', vi: 'Đã hoàn thành trong năm nay' },
      launchContainmentEscape: false,
    };
  }

  if (outcome === 'victory') {
    const grazeBonus = 1 + Math.min(0.25, (options?.grazes ?? 0) * 0.01);
    const rewardEligible = isCityAssault || !alreadyRewardedWaveThisYear;
    const basePowerReward = isCityAssault && citySpec ? citySpec.soulPowerYield : spec.powerReward;
    const powerGain = rewardEligible
      ? Math.round(
          basePowerReward * arch.soulGainMultiplier * grazeBonus * (0.95 + rng() * 0.15)
        )
      : 0;
    const salvageUsd = rewardEligible
      ? isCityAssault && citySpec
        ? citySpec.cashPlunderUsd
        : spec.cashSalvageUsd
      : 0;
    const healthRestore = rewardEligible ? spec.healthRestoreOnWin : 0;
    const threatInc = isCityAssault && citySpec ? citySpec.threatJump : 12 + tier * 3;
    const clearedSet = new Set(m.clearedBulletHellTiers ?? []);
    if (options?.manualClear !== false) {
      clearedSet.add(tier);
    }
    const nextDestroyedCities =
      isCityAssault && citySpec && !m.destroyedCities.includes(citySpec.id)
        ? [...m.destroyedCities, citySpec.id]
        : m.destroyedCities;

    const msg: LocalizedText =
      isCityAssault && citySpec
        ? {
            en: `Breached ${citySpec.name.en}'s defenses and obliterated the metropolis (${citySpec.populationLabel.en})! Absorbed +${formatPowerNumber(
              powerGain,
              'en'
            )} Power and plundered city reserves.`,
            vi: `Đột phá hệ thống phòng thủ và san phẳng ${citySpec.name.vi} (${citySpec.populationLabel.vi})! Hấp thụ +${formatPowerNumber(
              powerGain,
              'vi'
            )} Sức mạnh và chiếm đoạt kho dự trữ thành phố.`,
          }
        : rewardEligible
        ? {
            en: `Victory over ${spec.name.en}! Absorbed +${formatPowerNumber(
              powerGain,
              'en'
            )} Power, restored +${healthRestore}% Health, and salvaged military tech reserves.`,
            vi: `Chiến thắng trước ${spec.name.vi}! Hấp thụ +${formatPowerNumber(
              powerGain,
              'vi'
            )} Sức mạnh, hồi +${healthRestore}% Sức khỏe và thu giữ tài nguyên công nghệ quân sự.`,
          }
        : {
            en: `Victory over ${spec.name.en}! Yearly wave reward already claimed this year—age up for next year's salvage payout.`,
            vi: `Chiến thắng trước ${spec.name.vi}! Phần thưởng đợt càn quét năm nay đã nhận—hãy sang tuổi mới để tiếp tục nhận thưởng.`,
          };

    const nextYearlyCounts =
      !isCityAssault && rewardEligible
        ? withIncrementedYearlyAction(life, BULLET_HELL_WAVE_REWARD_ACTION_KEY)
        : life.yearlyActionCounts;

    const nextLife: LifeState = {
      ...life,
      yearlyActionCounts: nextYearlyCounts,
      cash: life.cash + salvageUsd,
      sanity: clampStat(nextSanityBase - (isCityAssault ? 10 : 4)),
      isInsane: life.isInsane || clampStat(nextSanityBase - (isCityAssault ? 10 : 4)) === 0,
      stats: {
        ...life.stats,
        health: clampStat(life.stats.health + healthRestore),
        happiness: clampStat(
          life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 10)
        ),
      },
      mutant: {
        ...m,
        power: m.power + powerGain,
        destroyedCities: nextDestroyedCities,
        militaryWavesDefeated: Math.max(m.militaryWavesDefeated, tier),
        threatLevel: clampStat(m.threatLevel + threatInc),
        clearedBulletHellTiers: Array.from(clearedSet).sort((a, b) => a - b),
      },
      logs: [
        ...life.logs,
        {
          id: makeId('log'),
          age: life.age,
          tone: 'milestone',
          icon: isCityAssault ? 'cityDestroy' : 'bulletHell',
          amountUsd: salvageUsd > 0 ? salvageUsd : undefined,
          text: msg,
        },
      ],
    };

    const victoryDeltas: FloatingStatPill[] = [];
    if (powerGain > 0) victoryDeltas.push({ id: makeId('d'), stat: 'power', delta: powerGain });
    if (healthRestore > 0) victoryDeltas.push({ id: makeId('d'), stat: 'health', delta: healthRestore });
    if (salvageUsd > 0) victoryDeltas.push({ id: makeId('d'), stat: 'cash', delta: salvageUsd });

    return {
      life: nextLife,
      deltas: victoryDeltas,
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: isCityAssault ? 'cityDestroy' : 'bulletHell',
      title: isCityAssault
        ? { en: 'Metropolis Obliterated', vi: 'San phẳng Đô thị' }
        : { en: 'Military Breakthrough Victory', vi: 'Chiến thắng Đột phá Quân đội' },
      launchContainmentEscape: false,
    };
  }

  // DEFEAT (HP = 0):
  // Tier 3/4 with low Health -> combat death & obituary
  // Tier 1/2 (or higher health) -> captured & thrown into Mutant Containment Lab Escape Grid
  const isFatal = tier >= 3 && life.stats.health <= 40;
  if (isFatal) {
    const cause: LocalizedText = {
      en: `Neutralized in heavy combat by ${spec.name.en}.`,
      vi: `Tử trận dưới hỏa lực hạng nặng của ${spec.name.vi}.`,
    };
    const deadLife: LifeState = {
      ...life,
      alive: false,
      causeOfDeath: cause,
      sanity: nextSanityBase,
      stats: { ...life.stats, health: 0 },
      logs: [
        ...life.logs,
        {
          id: makeId('log'),
          age: life.age,
          tone: 'negative',
          icon: 'bulletHell',
          text: cause,
        },
      ],
    };
    return {
      life: deadLife,
      deltas: [{ id: makeId('d'), stat: 'health', delta: -life.stats.health }],
      message: cause,
      tone: 'negative',
      sound: 'death',
      icon: 'bulletHell',
      title: { en: 'Killed in Combat', vi: 'Tử trận trên Chiến trường' },
      launchContainmentEscape: false,
    };
  }

  const nextHp = Math.max(12, life.stats.health - 22);
  const captureMsg: LocalizedText = {
    en: `Overwhelmed by ${spec.name.en}! Sedated and transferred to a High-Security Mutant Containment Lab—prepare to breach out!`,
    vi: `Bị áp đảo bởi ${spec.name.vi}! Bạn bị khống chế và áp giải vào Phòng Thí nghiệm Phong tỏa Dị nhân—hãy tìm đường vượt ngục!`,
  };
  const capturedLife: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, mutantBreakout: false },
    sanity: nextSanityBase,
    isInsane: life.isInsane || nextSanityBase === 0,
    stats: {
      ...life.stats,
      health: nextHp,
      happiness: clampStat(life.stats.happiness - 14),
    },
    mutant: {
      ...m,
      containmentCaptured: true,
      threatLevel: clampStat(m.threatLevel + 8),
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        tone: 'crime',
        icon: 'containmentBreakout',
        text: captureMsg,
      },
    ],
  };

  return {
    life: capturedLife,
    deltas: [{ id: makeId('d'), stat: 'health', delta: -(life.stats.health - nextHp) }],
    message: captureMsg,
    tone: 'negative',
    sound: 'negative',
    icon: 'containmentBreakout',
    title: { en: 'Captured by Containment Forces', vi: 'Bị Bắt giữ vào Phòng Phong tỏa' },
    launchContainmentEscape: true,
  };
}
