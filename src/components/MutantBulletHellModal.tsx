import React, { useEffect, useRef, useState } from 'react';
import {
  getMutantArchetypeSpec,
  MUTANT_CLASS_KITS,
  type ClassPowerUpCardId,
  type ClassPowerUpCardSpec,
} from '../data/mutant';
import { l, t } from '../data/i18n';
import {
  applyBulletDamageToEnemy,
  applyBulletHellPassiveRegen,
  awardClassBulletHellKillXp,
  BULLET_HELL_XP_PER_LEVEL,
  computeBulletHellAutoResolveChance,
  computeBulletHellPlayerScaling,
  computeBulletHellWaveClearHeal,
  computeDestroyHumanityScaling,
  computeSoulReaperLifestealHeal,
  getBulletHellEncounterConfig,
  getBulletHellTierSpec,
  getPlasmaBeamCycle,
  getShadowDodgeChance,
  getShadowPulseInterval,
  hasClaimedBulletHellWaveRewardThisYear,
  rollClassPowerUpChoices,
  segmentCircleIntersects,
  type ClassCardRanks,
} from '../game/bulletHellEngine';
import type {
  BulletHellRequest,
  Currency,
  Language,
  LifeState,
  LocalizedText,
  MutantArchetype,
} from '../types';
import { formatPowerNumber } from '../utils/format';
import {
  playEnemyBoom,
  playGraze,
  playLaser,
  playPlayerHit,
  playShockwave,
} from '../utils/sound';
import { ActionLogo } from './ActionIcons';

interface MutantBulletHellModalProps {
  life: LifeState;
  request: BulletHellRequest;
  lang: Language;
  currency: Currency;
  onFinish: (
    outcome: 'victory' | 'retreat' | 'defeat',
    meta: { manualClear: boolean; sanitySpent: number; grazes: number }
  ) => void;
}

const LOGICAL_W = 360;
const LOGICAL_H = 480;
const PLAYER_CORE_R = 3;
const PLAYER_GRAZE_R = 19;
const PLAYER_BASE_SPEED = 232;

type EnemyKind =
  | 'swat_apc'
  | 'humvee'
  | 'chopper'
  | 'heavy_tank'
  | 'stealth_jet'
  | 'gunship'
  | 'aegis_boss'
  | 'homing_warhead'
  | 'orbital_satellite'
  | 'aegis_titan_mech'
  | 'nuclear_interceptor'
  | 'planetary_citadel'
  | 'void_leviathan'
  | 'rebellious_archon';

interface PlayerBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  dmg: number;
  color: string;
  kind: 'psionic_lance' | 'soul_scythe' | 'soul_wisp' | 'thrall_bolt' | 'reflected';
  pierce: number;
  angle?: number;
  hitIds?: Set<number>;
}

interface EnemyBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  dmg: number;
  color: string;
  grazed: boolean;
  isLaserSegment?: boolean;
  frozenTimer?: number;
}

interface ArtilleryZone {
  x: number;
  y: number;
  r: number;
  timer: number;
  maxTimer: number;
}

interface EnemyUnit {
  id: number;
  kind: EnemyKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hitRadius: number;
  hp: number;
  maxHp: number;
  hitFlash: number;
  fireCd: number;
  phaseTimer: number;
  targetY: number;
  shootableMissile?: boolean;
  isBoss?: boolean;
  burnTimer: number;
  burnDps: number;
  mindControlled: boolean;
  thrallFireCd: number;
}

interface XpOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  value: number;
  age: number;
}

interface ShadowPulseRing {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: string;
}

interface Afterimage {
  x: number;
  y: number;
  alpha: number;
  color: string;
}

interface FloatingCallout {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

interface HudSnapshot {
  hp: number;
  maxHp: number;
  wave: number;
  totalWaves: number;
  enemiesRemaining: number;
  kills: number;
  bossHpPct: number | null;
  bossName: LocalizedText | null;
  destroyPhase: 1 | 2 | 3 | 4;
  activeChargePct: number;
  grazes: number;
  sanityRemaining: number;
  sanitySpent: number;
  xp: number;
  level: number;
  beamState: 'firing' | 'recharging';
  beamProgressPct: number;
  thrallCount: number;
  shieldCharges: number;
  shieldMax: number;
  dodgeCount: number;
  ranks: ClassCardRanks;
  status: 'playing' | 'levelup' | 'victory' | 'defeat' | 'retreat';
}

const DESTROY_PHASE_NAMES: Record<1 | 2 | 3 | 4, LocalizedText> = {
  1: { en: 'PHASE 1 · ORBITAL ION SATELLITES', vi: 'GIAI ĐOẠN 1 · VỆ TINH ION QUỸ ĐẠO' },
  2: { en: 'PHASE 2 · AEGIS TITAN MECHS', vi: 'GIAI ĐOẠN 2 · SIÊU ROBOT AEGIS TITAN' },
  3: { en: 'PHASE 3 · NUCLEAR INTERCEPTOR FLEET', vi: 'GIAI ĐOẠN 3 · HẠM ĐỘI ĐÁNH CHẶN HẠT NHÂN' },
  4: { en: 'PHASE 4 · PLANETARY CORE CITADEL', vi: 'GIAI ĐOẠN 4 · PHÁO ĐÀI LÕI HÀNH TINH' },
};

export const MutantBulletHellModal: React.FC<MutantBulletHellModalProps> = ({
  life,
  request,
  lang,
  onFinish,
}) => {
  const tier = request.tier;
  const spec = getBulletHellTierSpec(tier);
  const mutant = life.mutant;
  const archetype: MutantArchetype = mutant?.archetype ?? 'soul_reaper';
  const archSpec = getMutantArchetypeSpec(archetype);
  const classKit = MUTANT_CLASS_KITS[archetype];
  const isGodBattle = Boolean(
    request.godMode ||
      life.godhood?.active ||
      request.reason === 'outer_void_leviathan' ||
      request.reason === 'rebellious_archon'
  );
  const isDestroyHumanity = request.reason === 'destroy_humanity';
  const isCosmicBoss =
    request.reason === 'outer_void_leviathan' || request.reason === 'rebellious_archon';

  const power = isGodBattle
    ? Math.max(mutant?.power ?? 1000, life.godhood?.divinePower ?? 10_000_000_000)
    : mutant?.power ?? 1000;

  const encounterConfig = getBulletHellEncounterConfig(request, power);
  const baseScaling = computeBulletHellPlayerScaling(
    power,
    tier,
    archSpec.combatAttackBonus,
    encounterConfig.targetPower
  );
  const destroyScaling = isDestroyHumanity ? computeDestroyHumanityScaling(power) : null;

  const effectiveScaling = {
    damageMultiplier: destroyScaling
      ? destroyScaling.damageMultiplier * archSpec.combatAttackBonus
      : isGodBattle
      ? Math.max(1.85, Math.min(2.9, baseScaling.damageMultiplier * 1.15))
      : baseScaling.damageMultiplier,
    fireRateMultiplier: isGodBattle
      ? 1.28
      : destroyScaling
      ? Math.min(1.32, 1.0 + (destroyScaling.powerRatio - 1) * 0.05)
      : baseScaling.fireRateMultiplier,
    maxHp: destroyScaling
      ? destroyScaling.maxHp
      : isGodBattle
      ? 170
      : baseScaling.maxHp,
    calamityOverdrive: baseScaling.calamityOverdrive && !isDestroyHumanity && !isGodBattle,
  };

  const waveRewardUsedThisYear =
    !isDestroyHumanity &&
    !isCosmicBoss &&
    request.reason !== 'city_assault' &&
    hasClaimedBulletHellWaveRewardThisYear(life);

  const canAutoResolve =
    !isDestroyHumanity &&
    !isCosmicBoss &&
    request.reason !== 'city_assault' &&
    Boolean(mutant?.clearedBulletHellTiers?.includes(tier));
  const autoResolveOdds = computeBulletHellAutoResolveChance(power, tier);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeAbilityTriggerRef = useRef<(() => void) | null>(null);
  const retreatTriggerRef = useRef<(() => void) | null>(null);
  const selectCardRef = useRef<((id: ClassPowerUpCardId) => void) | null>(null);
  const [powerUpChoices, setPowerUpChoices] = useState<ClassPowerUpCardSpec[]>([]);

  // Keep reactive render/copy props in a ref so language switches never reset the active fight canvas
  const dynamicRenderRef = useRef({
    lang,
    bossName: spec.bossName,
    accentHex: archSpec.accentHex,
  });
  useEffect(() => {
    dynamicRenderRef.current = {
      lang,
      bossName: spec.bossName,
      accentHex: archSpec.accentHex,
    };
  }, [lang, spec.bossName, archSpec.accentHex]);

  const configRef = useRef({
    tier,
    archetype,
    isGodBattle,
    isDestroyHumanity,
    isCosmicBoss,
    requestReason: request.reason,
    leviathanTier: request.leviathanTier ?? 1,
    archonName: request.archonName ?? request.sourceCityName ?? null,
    initialSanity: life.sanity,
    scaling: effectiveScaling,
    encounterConfig,
  });

  const totalWavesInit = isDestroyHumanity
    ? 4
    : isCosmicBoss
    ? 1
    : encounterConfig.totalWaves;

  const [hud, setHud] = useState<HudSnapshot>({
    hp: effectiveScaling.maxHp,
    maxHp: effectiveScaling.maxHp,
    wave: 1,
    totalWaves: totalWavesInit,
    enemiesRemaining: 0,
    kills: 0,
    bossHpPct: isDestroyHumanity || isCosmicBoss || encounterConfig.hasBossFinale ? 100 : null,
    bossName: isDestroyHumanity
      ? DESTROY_PHASE_NAMES[1]
      : isCosmicBoss
      ? request.archonName ?? request.sourceCityName ?? null
      : null,
    destroyPhase: 1,
    activeChargePct: 35,
    grazes: 0,
    sanityRemaining: life.sanity,
    sanitySpent: 0,
    xp: 0,
    level: 1,
    beamState: 'firing',
    beamProgressPct: 100,
    thrallCount: 0,
    shieldCharges: 0,
    shieldMax: 0,
    dodgeCount: 0,
    ranks: {},
    status: 'playing',
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cfg = configRef.current;
    const enc = cfg.encounterConfig;
    const sc = cfg.scaling;
    const curTier = cfg.tier;
    const curArch = cfg.archetype;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;

    let rafId = 0;
    let lastTime = performance.now();
    let unitSeq = 1;
    let hudTimer = 0;
    let bgScroll = 0;
    let animTime = 0;

    // Generate deterministic cosmic starfield for God-mode & Destroy Humanity
    const stars = Array.from({ length: 48 }, (_, i) => ({
      x: ((i * 73 + 19) % LOGICAL_W),
      y: ((i * 131 + 43) % LOGICAL_H),
      r: (i % 3 === 0 ? 1.8 : 1.0),
      spd: 14 + (i % 5) * 9,
      alpha: 0.35 + (i % 4) * 0.15,
    }));

    const initBeam = getPlasmaBeamCycle({}, cfg.isGodBattle);

    const state = {
      status: 'playing' as 'playing' | 'levelup' | 'victory' | 'defeat' | 'retreat',
      px: LOGICAL_W / 2,
      py: LOGICAL_H - 76,
      hp: sc.maxHp,
      maxHp: sc.maxHp,
      invuln: 0.45,
      fireCd: 0,
      laserSfxCd: 0,
      activeCharge: 35,
      sanityRemaining: cfg.initialSanity,
      sanitySpent: 0,
      grazes: 0,
      kills: 0,
      xp: 0,
      level: 1,
      ranks: {} as ClassCardRanks,
      // Void/Shadow state
      shadowPulseCd: 0.25,
      dodgeCount: 0,
      afterimages: [] as Afterimage[],
      // Omega Plasma continuous beam cycle state
      beamState: 'firing' as 'firing' | 'recharging',
      beamTimer: initBeam.fireDurationSec,
      beamTickCd: 0,
      // Psionic Kinetic Barrier state
      shieldCharges: 0,
      shieldRechargeTimer: 0,
      // Soul Reaper orbiting wisps angle
      wispAngle: 0,
      wispFireCd: 0.8,
      healFlash: 0,
      wave: 1,
      totalWaves: cfg.isDestroyHumanity ? 4 : cfg.isCosmicBoss ? 1 : enc.totalWaves,
      waveClearDelay: 0,
      artilleryCd: enc.artilleryIntervalSec,
      bossAngle: 0,
      bossPhase: 1 as 1 | 2,
      bossFlash: 0,
      focusMode: false,
      keys: { up: false, down: false, left: false, right: false },
      pointerActive: false,
      pointerId: -1,
      pointerStartX: 0,
      pointerStartY: 0,
      playerStartX: LOGICAL_W / 2,
      playerStartY: LOGICAL_H - 76,
      pBullets: [] as PlayerBullet[],
      eBullets: [] as EnemyBullet[],
      enemies: [] as EnemyUnit[],
      xpOrbs: [] as XpOrb[],
      artillery: [] as ArtilleryZone[],
      particles: [] as Particle[],
      pulses: [] as ShadowPulseRing[],
      callouts: [] as FloatingCallout[],
    };

    const spawnSparks = (x: number, y: number, color: string, count: number, speed = 130) => {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = speed * (0.35 + Math.random() * 0.75);
        state.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 1.8 + Math.random() * 2.2,
          life: 0.24 + Math.random() * 0.28,
          maxLife: 0.5,
          color,
        });
      }
    };

    const addCallout = (x: number, y: number, text: string, color: string) => {
      state.callouts.push({
        x,
        y,
        vy: -38,
        text,
        color,
        life: 0.75,
        maxLife: 0.75,
      });
    };

    const makeEnemy = (partial: Omit<EnemyUnit, 'burnTimer' | 'burnDps' | 'mindControlled' | 'thrallFireCd'>): EnemyUnit => ({
      ...partial,
      burnTimer: 0,
      burnDps: 0,
      mindControlled: false,
      thrallFireCd: 0.6,
    });

    const spawnWave = (waveNum: number) => {
      // Clear lingering thralls when a new boss phase starts
      state.enemies = state.enemies.filter((u) => !u.mindControlled);

      if (cfg.isDestroyHumanity) {
        state.bossFlash = 0.7;
        playShockwave();
        const dhUnitMult = Math.max(1.35, enc.enemyHpMult * 0.42);
        const dhBossMult = Math.max(1.5, enc.bossHpMult * 0.45);
        if (waveNum === 1) {
          // Phase 1: 4 Orbital Ion Satellites + central command relay
          const satXs = [54, 132, 228, 306];
          satXs.forEach((sx, idx) => {
            const hp = Math.round(520 * dhUnitMult);
            state.enemies.push(
              makeEnemy({
                id: unitSeq++,
                kind: 'orbital_satellite',
                x: sx,
                y: -34 - idx * 14,
                vx: (idx % 2 === 0 ? 1 : -1) * 56,
                vy: 100,
                r: 20,
                hitRadius: 27,
                hp,
                maxHp: hp,
                hitFlash: 0,
                fireCd: 0.35 + idx * 0.14,
                phaseTimer: idx * 0.8,
                targetY: idx % 2 === 0 ? 116 : 92,
              })
            );
          });
          const cmdHp = Math.round(980 * dhBossMult);
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: 'orbital_satellite',
              x: LOGICAL_W / 2,
              y: -48,
              vx: 50,
              vy: 92,
              r: 28,
              hitRadius: 35,
              hp: cmdHp,
              maxHp: cmdHp,
              hitFlash: 0,
              fireCd: 0.35,
              phaseTimer: 0,
              targetY: 72,
              isBoss: true,
            })
          );
        } else if (waveNum === 2) {
          // Phase 2: Twin Aegis Titan Mechs + escort gunship
          [104, 256].forEach((mx, idx) => {
            const hp = Math.round(1180 * dhBossMult);
            state.enemies.push(
              makeEnemy({
                id: unitSeq++,
                kind: 'aegis_titan_mech',
                x: mx,
                y: -44,
                vx: idx === 0 ? 48 : -48,
                vy: 88,
                r: 28,
                hitRadius: 36,
                hp,
                maxHp: hp,
                hitFlash: 0,
                fireCd: 0.4 + idx * 0.22,
                phaseTimer: idx * 1.4,
                targetY: 94,
                isBoss: true,
              })
            );
          });
          const escortHp = Math.round(460 * dhUnitMult);
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: 'gunship',
              x: LOGICAL_W / 2,
              y: -26,
              vx: 62,
              vy: 96,
              r: 20,
              hitRadius: 27,
              hp: escortHp,
              maxHp: escortHp,
              hitFlash: 0,
              fireCd: 0.45,
              phaseTimer: 0.5,
              targetY: 138,
            })
          );
        } else if (waveNum === 3) {
          // Phase 3: Global Nuclear Interceptor Fleet (6 interceptors + flagship)
          const xs = [46, 108, 180, 252, 314];
          xs.forEach((ix, idx) => {
            const isFlagship = idx === 2;
            const hp = isFlagship
              ? Math.round(1350 * dhBossMult)
              : Math.round(440 * dhUnitMult);
            state.enemies.push(
              makeEnemy({
                id: unitSeq++,
                kind: 'nuclear_interceptor',
                x: ix,
                y: -28 - idx * 12,
                vx: (idx % 2 === 0 ? 1 : -1) * (isFlagship ? 64 : 88),
                vy: 112,
                r: isFlagship ? 28 : 17,
                hitRadius: isFlagship ? 36 : 24,
                hp,
                maxHp: hp,
                hitFlash: 0,
                fireCd: 0.35 + idx * 0.12,
                phaseTimer: idx * 0.6,
                targetY: isFlagship ? 80 : 122 + (idx % 2) * 26,
                isBoss: isFlagship,
              })
            );
          });
        } else {
          // Phase 4: Planetary Core Citadel (Final Core Boss + 2 Armored Orbital Satellites)
          const coreHp = Math.round(2400 * dhBossMult);
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: 'planetary_citadel',
              x: LOGICAL_W / 2,
              y: -58,
              vx: 58,
              vy: 82,
              r: 42,
              hitRadius: 50,
              hp: coreHp,
              maxHp: coreHp,
              hitFlash: 0,
              fireCd: 0.38,
              phaseTimer: 0,
              targetY: 94,
              isBoss: true,
            })
          );
          [60, 300].forEach((sx, idx) => {
            const satHp = Math.round(540 * dhUnitMult);
            state.enemies.push(
              makeEnemy({
                id: unitSeq++,
                kind: 'orbital_satellite',
                x: sx,
                y: -30,
                vx: idx === 0 ? 38 : -38,
                vy: 96,
                r: 18,
                hitRadius: 24,
                hp: satHp,
                maxHp: satHp,
                hitFlash: 0,
                fireCd: 0.5,
                phaseTimer: idx * 1.2,
                targetY: 136,
              })
            );
          });
        }
        return;
      }

      if (cfg.requestReason === 'outer_void_leviathan') {
        const levTier = Math.max(1, cfg.leviathanTier);
        const bossHp = Math.round((1550 + levTier * 550) * Math.max(1.4, enc.bossHpMult * 0.36));
        state.enemies.push(
          makeEnemy({
            id: unitSeq++,
            kind: 'void_leviathan',
            x: LOGICAL_W / 2,
            y: -60,
            vx: 62 + levTier * 12,
            vy: 88,
            r: 44,
            hitRadius: 52,
            hp: bossHp,
            maxHp: bossHp,
            hitFlash: 0,
            fireCd: 0.38,
            phaseTimer: 0,
            targetY: 96,
            isBoss: true,
          })
        );
        const escortXs = levTier >= 2 ? [54, 180, 306] : [68, 292];
        escortXs.forEach((sx, idx) => {
          const addHp = Math.round((340 + levTier * 110) * Math.max(1.25, enc.enemyHpMult * 0.32));
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: idx === 1 && escortXs.length === 3 ? 'gunship' : 'stealth_jet',
              x: sx,
              y: -24 - idx * 12,
              vx: idx % 2 === 0 ? 74 : -74,
              vy: 102,
              r: 17,
              hitRadius: 24,
              hp: addHp,
              maxHp: addHp,
              hitFlash: 0,
              fireCd: 0.45 + idx * 0.16,
              phaseTimer: idx * 1.1,
              targetY: 144 + (idx % 2) * 18,
            })
          );
        });
        return;
      }

      if (cfg.requestReason === 'rebellious_archon') {
        const bossHp = Math.round(1650 * Math.max(1.4, enc.bossHpMult * 0.38));
        state.enemies.push(
          makeEnemy({
            id: unitSeq++,
            kind: 'rebellious_archon',
            x: LOGICAL_W / 2,
            y: -52,
            vx: 84,
            vy: 96,
            r: 34,
            hitRadius: 42,
            hp: bossHp,
            maxHp: bossHp,
            hitFlash: 0,
            fireCd: 0.38,
            phaseTimer: 0,
            targetY: 100,
            isBoss: true,
          })
        );
        [72, 288].forEach((sx, idx) => {
          const escortHp = Math.round(360 * Math.max(1.25, enc.enemyHpMult * 0.34));
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: 'gunship',
              x: sx,
              y: -28,
              vx: idx === 0 ? 52 : -52,
              vy: 90,
              r: 18,
              hitRadius: 25,
              hp: escortHp,
              maxHp: escortHp,
              hitFlash: 0,
              fireCd: 0.55,
              phaseTimer: idx * 1.4,
              targetY: 148,
            })
          );
        });
        return;
      }

      // Standard Military Waves & City Assaults — scaled directly with Target Power!
      const hpScale = (1 + (waveNum - 1) * 0.24) * enc.enemyHpMult;
      const isBossWave =
        (enc.hasBossFinale && waveNum === state.totalWaves) ||
        (curTier === 4 && waveNum === state.totalWaves);

      if (isBossWave) {
        const bossBase = 520;
        const bossMaxHp = Math.max(480, Math.round(bossBase * enc.bossHpMult));
        state.enemies.push(
          makeEnemy({
            id: unitSeq++,
            kind: 'aegis_boss',
            x: LOGICAL_W / 2,
            y: -52,
            vx: 58 * Math.min(1.5, enc.bulletSpeedMult),
            vy: 92,
            r: 38,
            hitRadius: 46,
            hp: bossMaxHp,
            maxHp: bossMaxHp,
            hitFlash: 0,
            fireCd: 0.45,
            phaseTimer: 0,
            targetY: 94,
            isBoss: true,
          })
        );
        // High-power boss waves deploy flanking escort units so you can't camp safely in corners
        if (enc.enragePatternsUnlocked) {
          [56, 304].forEach((ex, idx) => {
            const escortHp = Math.max(120, Math.round(88 * hpScale));
            state.enemies.push(
              makeEnemy({
                id: unitSeq++,
                kind: curTier >= 3 ? 'stealth_jet' : 'chopper',
                x: ex,
                y: -26,
                vx: idx === 0 ? 64 : -64,
                vy: 100,
                r: 16,
                hitRadius: 23,
                hp: escortHp,
                maxHp: escortHp,
                hitFlash: 0,
                fireCd: 0.65 + idx * 0.2,
                phaseTimer: idx * 0.9,
                targetY: 144,
              })
            );
          });
        }
      } else if (curTier === 1 || enc.difficultyTier === 'regional') {
        const count = Math.min(7, 2 + Math.min(2, waveNum) + enc.extraEnemiesPerWave);
        for (let i = 0; i < count; i++) {
          const isChopper = i % 2 === 1;
          const kind: EnemyKind = isChopper ? 'chopper' : i === 0 ? 'swat_apc' : 'humvee';
          const x = 44 + ((LOGICAL_W - 88) / Math.max(1, count - 1)) * i;
          const maxHp = Math.max(
            55,
            Math.round((kind === 'swat_apc' ? 76 : kind === 'chopper' ? 58 : 64) * hpScale)
          );
          const radius = kind === 'swat_apc' ? 18 : 15;
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind,
              x,
              y: -20 - i * 14,
              vx: (i % 2 === 0 ? 1 : -1) * (isChopper ? 52 : 30),
              vy: 92,
              r: radius,
              hitRadius: radius + 7,
              hp: maxHp,
              maxHp,
              hitFlash: 0,
              fireCd: 1.05 + i * 0.35,
              phaseTimer: i * 0.8,
              targetY: 66 + (i % 2) * 48,
            })
          );
        }
      } else if (curTier === 2) {
        const count = Math.min(6, 3 + Math.min(1, waveNum - 1) + Math.min(2, enc.extraEnemiesPerWave));
        for (let i = 0; i < count; i++) {
          const x = 46 + ((LOGICAL_W - 92) / Math.max(1, count - 1)) * i;
          const maxHp = Math.max(90, Math.round(98 * hpScale));
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: i % 3 === 2 ? 'gunship' : 'heavy_tank',
              x,
              y: -24 - i * 16,
              vx: (i % 2 === 0 ? 1 : -1) * (i % 3 === 2 ? 44 : 28),
              vy: 80,
              r: 20,
              hitRadius: 27,
              hp: maxHp,
              maxHp,
              hitFlash: 0,
              fireCd: 1.1 + i * 0.35,
              phaseTimer: i * 1.1,
              targetY: 76 + (i % 2) * 50,
            })
          );
        }
      } else {
        const jetCount = Math.min(5, 3 + (waveNum % 2) + Math.min(2, enc.extraEnemiesPerWave));
        const shipCount = Math.min(3, 2 + (enc.extraEnemiesPerWave >= 2 ? 1 : 0));
        for (let i = 0; i < jetCount; i++) {
          const x = 40 + ((LOGICAL_W - 80) / Math.max(1, jetCount - 1)) * i;
          const maxHp = Math.max(120, Math.round(102 * hpScale));
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: 'stealth_jet',
              x: Math.min(LOGICAL_W - 36, x),
              y: -24 - i * 18,
              vx: (i % 2 === 0 ? 1 : -1) * 96,
              vy: 118,
              r: 16,
              hitRadius: 23,
              hp: maxHp,
              maxHp,
              hitFlash: 0,
              fireCd: 0.38 + (i % 3) * 0.16,
              phaseTimer: i * 0.7,
              targetY: 64 + (i % 2) * 32,
            })
          );
        }
        for (let j = 0; j < shipCount; j++) {
          const x =
            shipCount === 3
              ? [76, 180, 284][j]
              : j === 0
              ? 100
              : LOGICAL_W - 100;
          const maxHp = Math.max(165, Math.round(152 * hpScale));
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: 'gunship',
              x,
              y: -44,
              vx: j % 2 === 0 ? 44 : -44,
              vy: 82,
              r: 22,
              hitRadius: 29,
              hp: maxHp,
              maxHp,
              hitFlash: 0,
              fireCd: 0.55 + j * 0.22,
              phaseTimer: j * 1.5,
              targetY: 126,
            })
          );
        }
      }
    };

    const syncHud = () => {
      const hostiles = state.enemies.filter((e) => !e.shootableMissile && !e.mindControlled);
      const thralls = state.enemies.filter((e) => e.mindControlled);
      const bosses = hostiles.filter((e) => e.isBoss);
      const bossHpSum = bosses.reduce((acc, b) => acc + Math.max(0, b.hp), 0);
      const bossMaxSum = bosses.reduce((acc, b) => acc + Math.max(1, b.maxHp), 0);
      const beamCycle = getPlasmaBeamCycle(state.ranks, cfg.isGodBattle);
      const beamDenom =
        state.beamState === 'firing' ? beamCycle.fireDurationSec : beamCycle.rechargeDurationSec;
      const beamProgressPct = Math.round(
        Math.max(0, Math.min(100, (state.beamTimer / Math.max(0.1, beamDenom)) * 100))
      );

      let bossName: LocalizedText | null = null;
      if (cfg.isDestroyHumanity) {
        const phaseKey = Math.max(1, Math.min(4, state.wave)) as 1 | 2 | 3 | 4;
        bossName = DESTROY_PHASE_NAMES[phaseKey];
      } else if (cfg.isCosmicBoss) {
        bossName = cfg.archonName;
      } else if (bosses.length > 0) {
        bossName = dynamicRenderRef.current.bossName ?? { en: 'PROTOTYPE AEGIS DREADNOUGHT', vi: 'SIÊU CHIẾN HẠM AEGIS' };
      }

      setHud({
        hp: Math.max(0, Math.ceil(state.hp)),
        maxHp: state.maxHp,
        wave: state.wave,
        totalWaves: state.totalWaves,
        enemiesRemaining: hostiles.length,
        kills: state.kills,
        bossHpPct:
          bosses.length > 0
            ? Math.max(0, Math.round((bossHpSum / Math.max(1, bossMaxSum)) * 100))
            : null,
        bossName,
        destroyPhase: Math.max(1, Math.min(4, state.wave)) as 1 | 2 | 3 | 4,
        activeChargePct: Math.min(100, Math.floor(state.activeCharge)),
        grazes: state.grazes,
        sanityRemaining: state.sanityRemaining,
        sanitySpent: state.sanitySpent,
        xp: state.xp,
        level: state.level,
        beamState: state.beamState,
        beamProgressPct,
        thrallCount: thralls.length,
        shieldCharges: state.shieldCharges,
        shieldMax: state.ranks.psionic_kinetic_barrier ?? 0,
        dodgeCount: state.dodgeCount,
        ranks: { ...state.ranks },
        status: state.status,
      });
    };

    const damageEnemy = (e: EnemyUnit, rawDmg: number, applyBurn = false) => {
      if (e.hp <= 0 || e.mindControlled) return;
      const prevHp = e.hp;
      const res = applyBulletDamageToEnemy(e.hp, rawDmg);
      e.hp = res.nextHp;
      e.hitFlash = 0.11;
      const actualDamageDealt = Math.max(0, prevHp - e.hp);
      if (curArch === 'soul_reaper' && actualDamageDealt > 0 && state.hp > 0) {
        const lifestealHeal = computeSoulReaperLifestealHeal(
          curArch,
          actualDamageDealt,
          state.ranks,
          cfg.isGodBattle
        );
        if (lifestealHeal > 0) {
          state.hp = Math.min(state.maxHp, state.hp + lifestealHeal);
          state.healFlash = Math.max(state.healFlash, 0.22);
        }
      }
      if (applyBurn) {
        const burnRank = state.ranks.plasma_scorching_corona ?? 0;
        e.burnTimer = Math.max(e.burnTimer, 2.8 + burnRank * 0.8);
        e.burnDps = Math.max(e.burnDps, Math.round((16 + burnRank * 10) * sc.damageMultiplier));
      }
    };

    const selectCard = (id: ClassPowerUpCardId) => {
      if (state.status !== 'levelup') return;
      state.ranks[id] = (state.ranks[id] ?? 0) + 1;
      if (id === 'psionic_kinetic_barrier') {
        state.shieldCharges = Math.min(state.ranks[id] ?? 1, state.shieldCharges + 1);
        state.shieldRechargeTimer = 0;
      }
      if (id === 'reaper_crimson_feast') {
        state.hp = Math.min(state.maxHp, state.hp + 14);
        state.healFlash = 0.45;
      }
      if (id === 'plasma_rapid_capacitor' && state.beamState === 'recharging') {
        state.beamTimer = Math.min(state.beamTimer, 0.2);
      }
      state.status = 'playing';
      state.invuln = Math.max(state.invuln, 0.75);
      setPowerUpChoices([]);
      syncHud();
      startLoop();
    };

    const triggerClassActiveAbility = () => {
      if (state.status !== 'playing') return;
      const isCharged = state.activeCharge >= 100;
      if (!isCharged) {
        if (state.sanityRemaining < 5) return;
        state.sanityRemaining = Math.max(0, state.sanityRemaining - 5);
        state.sanitySpent += 5;
      } else {
        state.activeCharge = 0;
      }

      playShockwave();
      state.invuln = Math.max(state.invuln, 0.95);

      if (curArch === 'void_shadow') {
        // Abyssal Rift Collapse: phase invuln, clear bullets, pull enemies inward & detonate
        state.pulses.push({
          x: state.px,
          y: state.py,
          r: 18,
          maxR: 340,
          alpha: 0.95,
          color: cfg.isGodBattle ? '#FBBF24' : '#8B5CF6',
        });
        for (const b of state.eBullets) spawnSparks(b.x, b.y, '#A78BFA', 2, 70);
        state.eBullets = [];
        state.artillery = [];
        const dmg = Math.max(55, Math.round(88 * sc.damageMultiplier));
        for (const e of state.enemies) {
          if (e.mindControlled) continue;
          // Pull non-boss enemies toward horizontal center
          if (!e.isBoss) {
            e.x += (state.px - e.x) * 0.35;
          }
          damageEnemy(e, e.shootableMissile ? e.hp + 20 : dmg);
          spawnSparks(e.x, e.y, '#A855F7', 8, 140);
        }
        addCallout(state.px, state.py - 24, dynamicRenderRef.current.lang === 'vi' ? 'VỰC THẲM SỤP ĐỔ!' : 'ABYSSAL RIFT!', '#C084FC');
      } else if (curArch === 'omega_plasma') {
        // Solar Core Eruption: vaporize enemy bullets + max thermal meltdown + instant beam refill
        state.pulses.push({
          x: state.px,
          y: state.py,
          r: 16,
          maxR: 350,
          alpha: 0.98,
          color: '#FB923C',
        });
        for (const b of state.eBullets) spawnSparks(b.x, b.y, '#FDE047', 2, 90);
        state.eBullets = [];
        state.artillery = [];
        const beamCycle = getPlasmaBeamCycle(state.ranks, cfg.isGodBattle);
        state.beamState = 'firing';
        state.beamTimer = beamCycle.fireDurationSec;
        const dmg = Math.max(58, Math.round(92 * sc.damageMultiplier));
        for (const e of state.enemies) {
          if (e.mindControlled) continue;
          damageEnemy(e, e.shootableMissile ? e.hp + 20 : dmg, true);
          spawnSparks(e.x, e.y, '#F59E0B', 9, 150);
        }
        addCallout(state.px, state.py - 24, dynamicRenderRef.current.lang === 'vi' ? 'BÙNG NỔ LÕI MẶT TRỜI!' : 'SOLAR ERUPTION!', '#FDBA74');
      } else if (curArch === 'psionic') {
        // Telekinetic Reversal: reflect nearby enemy bullets right back into hostiles!
        state.pulses.push({
          x: state.px,
          y: state.py,
          r: 18,
          maxR: 260,
          alpha: 0.92,
          color: '#C084FC',
        });
        const hostiles = state.enemies.filter((e) => !e.mindControlled && e.hp > 0);
        const refDmg = Math.max(26, Math.round(42 * sc.damageMultiplier));
        for (const b of state.eBullets) {
          const target = hostiles[0];
          const ang = target
            ? Math.atan2(target.y - b.y, target.x - b.x)
            : -Math.PI / 2;
          state.pBullets.push({
            x: b.x,
            y: b.y,
            vx: Math.cos(ang) * 440,
            vy: Math.sin(ang) * 440,
            r: 5.5,
            dmg: refDmg,
            color: '#E879F9',
            kind: 'reflected',
            pierce: 1,
          });
          spawnSparks(b.x, b.y, '#E879F9', 2, 70);
        }
        state.eBullets = [];
        state.artillery = [];
        addCallout(state.px, state.py - 24, dynamicRenderRef.current.lang === 'vi' ? 'ĐẢO NGƯỢC ĐẠN!' : 'BULLET REVERSAL!', '#E879F9');
      } else {
        // Soul Reaper: Reaper's Execution Domain — arena-wide spectral scythe sweep + HP siphon
        state.pulses.push({
          x: state.px,
          y: state.py,
          r: 20,
          maxR: 360,
          alpha: 0.96,
          color: '#F43F5E',
        });
        for (const b of state.eBullets) spawnSparks(b.x, b.y, '#FB7185', 2, 75);
        state.eBullets = [];
        state.artillery = [];
        let healTotal = 8;
        const dmg = Math.max(60, Math.round(95 * sc.damageMultiplier));
        for (const e of state.enemies) {
          if (e.mindControlled) continue;
          const execBonus = e.hp <= e.maxHp * 0.35 && !e.isBoss ? e.hp + 10 : dmg;
          damageEnemy(e, e.shootableMissile ? e.hp + 20 : execBonus);
          healTotal += 3;
          spawnSparks(e.x, e.y, '#F43F5E', 8, 145);
        }
        state.hp = Math.min(state.maxHp, state.hp + Math.min(28, healTotal));
        state.healFlash = 0.45;
        addCallout(state.px, state.py - 24, dynamicRenderRef.current.lang === 'vi' ? 'LÃNH ĐỊA TRẢM HỒN!' : 'EXECUTION DOMAIN!', '#FB7185');
      }
      syncHud();
    };

    const triggerRetreat = () => {
      if (state.status !== 'playing' && state.status !== 'levelup') return;
      state.status = 'retreat';
      stopLoop();
      setPowerUpChoices([]);
      syncHud();
    };

    activeAbilityTriggerRef.current = triggerClassActiveAbility;
    retreatTriggerRef.current = triggerRetreat;
    selectCardRef.current = selectCard;

    spawnWave(1);
    syncHud();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') state.keys.up = true;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') state.keys.down = true;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') state.keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') state.keys.right = true;
      if (e.key === 'Shift') state.focusMode = true;
      if ((e.key === ' ' || e.key === 'e' || e.key === 'E') && state.status === 'playing') {
        e.preventDefault();
        triggerClassActiveAbility();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') state.keys.up = false;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') state.keys.down = false;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') state.keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') state.keys.right = false;
      if (e.key === 'Shift') state.focusMode = false;
    };

    const getCanvasCoords = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((ev.clientX - rect.left) / Math.max(1, rect.width)) * LOGICAL_W,
        y: ((ev.clientY - rect.top) / Math.max(1, rect.height)) * LOGICAL_H,
      };
    };
    const onPointerDown = (ev: PointerEvent) => {
      if (state.status !== 'playing') return;
      canvas.setPointerCapture(ev.pointerId);
      const pt = getCanvasCoords(ev);
      state.pointerActive = true;
      state.pointerId = ev.pointerId;
      state.pointerStartX = pt.x;
      state.pointerStartY = pt.y;
      state.playerStartX = state.px;
      state.playerStartY = state.py;
    };
    const onPointerMove = (ev: PointerEvent) => {
      if (!state.pointerActive || ev.pointerId !== state.pointerId || state.status !== 'playing') {
        return;
      }
      const pt = getCanvasCoords(ev);
      state.px = Math.max(14, Math.min(LOGICAL_W - 14, state.playerStartX + (pt.x - state.pointerStartX)));
      state.py = Math.max(24, Math.min(LOGICAL_H - 18, state.playerStartY + (pt.y - state.pointerStartY)));
    };
    const onPointerUp = (ev: PointerEvent) => {
      if (ev.pointerId === state.pointerId) {
        state.pointerActive = false;
        state.pointerId = -1;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const applyDamageToPlayer = (dmg: number) => {
      if (state.invuln > 0) return;

      // Void/Shadow Passive: 20% (30% God) + Phantom Reflexes Shadow Dodge
      if (curArch === 'void_shadow') {
        const dodgeChance = getShadowDodgeChance(state.ranks, cfg.isGodBattle);
        if (Math.random() < dodgeChance) {
          state.dodgeCount += 1;
          state.invuln = 0.35;
          state.afterimages.push({
            x: state.px,
            y: state.py,
            alpha: 0.9,
            color: cfg.isGodBattle ? '#FBBF24' : '#A855F7',
          });
          addCallout(state.px, state.py - 18, dynamicRenderRef.current.lang === 'vi' ? 'NÉ ĐÒN!' : 'DODGED', '#C084FC');
          playGraze();
          // Shadow Decoy explosion on dodge
          const decoyRank = state.ranks.void_shadow_decoy ?? 0;
          if (decoyRank > 0) {
            const decoyR = 78 + decoyRank * 18;
            const decoyDmg = Math.round((24 + decoyRank * 14) * sc.damageMultiplier);
            state.pulses.push({
              x: state.px,
              y: state.py,
              r: 12,
              maxR: decoyR,
              alpha: 0.8,
              color: '#C084FC',
            });
            for (const e of state.enemies) {
              if (!e.mindControlled && Math.hypot(e.x - state.px, e.y - state.py) <= decoyR + e.hitRadius) {
                damageEnemy(e, decoyDmg);
              }
            }
          }
          return;
        }
      }

      // Psionic Kinetic Barrier check
      if (state.shieldCharges > 0) {
        state.shieldCharges -= 1;
        state.invuln = 0.65;
        playShockwave();
        spawnSparks(state.px, state.py, '#C084FC', 16, 150);
        addCallout(state.px, state.py - 16, dynamicRenderRef.current.lang === 'vi' ? 'KHIÊN CHẶN!' : 'BLOCKED', '#E879F9');
        return;
      }

      state.hp -= dmg;
      state.invuln = 0.38;
      playPlayerHit();
      spawnSparks(state.px, state.py, '#F43F5E', 10, 140);
    };

    const fireClassPrimaryWeapons = (dt: number) => {
      const baseDmg = Math.max(10, Math.round(20 * sc.damageMultiplier));

      if (curArch === 'void_shadow') {
        // VOID / SHADOW: Expanding dark-violet Shadow AoE Pulse (no free bullet deletion — dodge or use Active Ability)
        state.shadowPulseCd -= dt;
        if (state.shadowPulseCd <= 0) {
          state.shadowPulseCd = getShadowPulseInterval(state.ranks);
          const abyssRank = state.ranks.void_expanding_abyss ?? 0;
          const pulseRadius = (cfg.isGodBattle ? 175 : 132) + abyssRank * 26;
          const pulseDmg = Math.round(baseDmg * (1.28 + abyssRank * 0.2));
          state.pulses.push({
            x: state.px,
            y: state.py,
            r: 16,
            maxR: pulseRadius,
            alpha: 0.9,
            color: cfg.isGodBattle ? '#FBBF24' : '#8B5CF6',
          });
          for (const e of state.enemies) {
            if (e.mindControlled || e.hp <= 0) continue;
            const dist = Math.hypot(e.x - state.px, e.y - state.py);
            if (dist <= pulseRadius + e.hitRadius) {
              damageEnemy(e, pulseDmg);
              spawnSparks(e.x, e.y, '#A78BFA', 4, 95);
            } else if (Math.abs(e.x - state.px) <= pulseRadius * 0.42) {
              // Void Rift tendrils reach vertically upward at 55% strength (requires staying aligned!)
              damageEnemy(e, Math.round(pulseDmg * 0.55));
              spawnSparks(e.x, e.y, '#7C3AED', 3, 80);
            }
          }
          if (state.laserSfxCd <= 0) {
            playLaser();
            state.laserSfxCd = 0.34;
          }
        }
        return;
      }

      if (curArch === 'omega_plasma') {
        // OMEGA PLASMA: Continuous vertical screen-piercing Omega Beam for 3.0s -> 1.0s recharge cycle
        const cycle = getPlasmaBeamCycle(state.ranks, cfg.isGodBattle);
        state.beamTimer -= dt;
        if (state.beamTimer <= 0) {
          if (state.beamState === 'firing') {
            state.beamState = 'recharging';
            state.beamTimer = cycle.rechargeDurationSec;
          } else {
            state.beamState = 'firing';
            state.beamTimer = cycle.fireDurationSec;
            playLaser();
          }
        }
        if (state.beamState === 'firing') {
          state.beamTickCd -= dt;
          if (state.beamTickCd <= 0) {
            state.beamTickCd = 0.14;
            const halfW = 13 * cycle.beamWidthMult;
            const beamOffsets = cycle.twinBeams ? [-22, 22] : [0];
            const tickDmg = Math.round(
              baseDmg * (0.48 + (state.ranks.plasma_overcharged_emitter ?? 0) * 0.14)
            );
            for (const offset of beamOffsets) {
              const bx = state.px + offset;
              for (const e of state.enemies) {
                if (e.mindControlled || e.hp <= 0) continue;
                if (e.y < state.py + 12 && Math.abs(e.x - bx) <= halfW + e.hitRadius) {
                  damageEnemy(e, tickDmg, true);
                  spawnSparks(e.x, e.y, '#FBBF24', 3, 110);
                }
              }
            }
          }
        }
        return;
      }

      // PSIONIC & SOUL REAPER primary firing cadence
      state.fireCd -= dt;
      if (state.fireCd <= 0) {
        if (curArch === 'psionic') {
          const lanceCount = cfg.isGodBattle ? 3 : 2;
          const offsets = lanceCount === 3 ? [-14, 0, 14] : [-9, 9];
          for (const ox of offsets) {
            state.pBullets.push({
              x: state.px + ox,
              y: state.py - 18,
              vx: ox * 1.4,
              vy: -540,
              r: 5.2,
              dmg: Math.round(baseDmg * 0.72),
              color: cfg.isGodBattle ? '#FBBF24' : '#C084FC',
              kind: 'psionic_lance',
              pierce: 2,
              hitIds: new Set(),
            });
          }
          state.fireCd = Math.max(0.11, 0.17 / sc.fireRateMultiplier);
        } else {
          // SOUL REAPER: Sweeping Crimson Soul Scythe crescent waves
          const twinRank = state.ranks.reaper_twin_crescents ?? 0;
          const arcCount = (cfg.isGodBattle ? 2 : 1) + twinRank;
          for (let k = 0; k < arcCount; k++) {
            const spread = arcCount === 1 ? 0 : (k - (arcCount - 1) / 2) * 0.22;
            const ang = -Math.PI / 2 + spread;
            state.pBullets.push({
              x: state.px + Math.sin(spread) * 16,
              y: state.py - 16,
              vx: Math.cos(ang) * 430,
              vy: Math.sin(ang) * 430,
              r: 12.5,
              dmg: Math.round(baseDmg * 0.96),
              color: cfg.isGodBattle ? '#FBBF24' : '#F43F5E',
              kind: 'soul_scythe',
              pierce: 2,
              angle: ang,
              hitIds: new Set(),
            });
          }
          state.fireCd = Math.max(0.14, 0.22 / sc.fireRateMultiplier);
        }
        if (state.laserSfxCd <= 0) {
          playLaser();
          state.laserSfxCd = 0.26;
        }
      }

      // Soul Reaper Vengeful Soul Wisps card (orbiting homing skulls)
      if (curArch === 'soul_reaper') {
        const wispRank = state.ranks.reaper_soul_wisps ?? 0;
        if (wispRank > 0) {
          state.wispAngle += dt * 3.4;
          state.wispFireCd -= dt;
          if (state.wispFireCd <= 0) {
            state.wispFireCd = Math.max(0.45, 0.95 - wispRank * 0.14);
            for (let w = 0; w < wispRank; w++) {
              const wa = state.wispAngle + (w / wispRank) * Math.PI * 2;
              state.pBullets.push({
                x: state.px + Math.cos(wa) * 28,
                y: state.py + Math.sin(wa) * 28,
                vx: Math.cos(wa) * 90,
                vy: -310,
                r: 5,
                dmg: Math.round(baseDmg * 0.75),
                color: '#FDA4AF',
                kind: 'soul_wisp',
                pierce: 1,
              });
            }
          }
        }
      }
    };

    const fireEnemyPattern = (e: EnemyUnit) => {
      const angToPlayer = Math.atan2(state.py - e.y, state.px - e.x);
      const lowHpEnrage = Boolean(e.isBoss && e.hp <= e.maxHp * 0.45);
      const spdMult = enc.bulletSpeedMult * (lowHpEnrage ? 1.12 : 1.0);
      const cdDiv = enc.fireRateScale * (lowHpEnrage ? 1.24 : 1.0);
      const dmg = (base: number) => Math.max(12, Math.round(base * enc.enemyDamageMult));

      const spawnHomingWarhead = (originX: number, originY: number, maxActive: number) => {
        const activeMissiles = state.enemies.filter((u) => u.shootableMissile).length;
        if (activeMissiles < maxActive) {
          const mHp = Math.max(36, Math.round(42 * Math.max(1, enc.enemyHpMult * 0.35)));
          state.enemies.push(
            makeEnemy({
              id: unitSeq++,
              kind: 'homing_warhead',
              x: originX,
              y: originY,
              vx: 0,
              vy: 105 * spdMult,
              r: 10,
              hitRadius: 15,
              hp: mHp,
              maxHp: mHp,
              hitFlash: 0,
              fireCd: 99,
              phaseTimer: 0,
              targetY: LOGICAL_H,
              shootableMissile: true,
            })
          );
        }
      };

      if (e.kind === 'orbital_satellite') {
        // Dense sweeping 7-way ion laser fan + radial ion ring on bosses
        const fan = e.isBoss
          ? [-0.48, -0.32, -0.16, 0, 0.16, 0.32, 0.48]
          : [-0.34, -0.17, 0, 0.17, 0.34];
        for (const offset of fan) {
          const a = angToPlayer + offset;
          state.eBullets.push({
            x: e.x,
            y: e.y + 12,
            vx: Math.cos(a) * 178 * spdMult,
            vy: Math.sin(a) * 178 * spdMult,
            r: 4.6,
            dmg: dmg(15),
            color: '#38BDF8',
            grazed: false,
            isLaserSegment: Math.abs(offset) < 0.01,
          });
        }
        if (e.isBoss) {
          const ringN = 10 + Math.min(8, enc.radialCountBonus);
          for (let i = 0; i < ringN; i++) {
            const a = e.phaseTimer * 1.1 + (i / ringN) * Math.PI * 2;
            state.eBullets.push({
              x: e.x,
              y: e.y + 10,
              vx: Math.cos(a) * 138 * spdMult,
              vy: Math.sin(a) * 138 * spdMult,
              r: 4.4,
              dmg: dmg(14),
              color: '#818CF8',
              grazed: false,
            });
          }
        }
        e.fireCd = (e.isBoss ? 0.78 : 0.96) / cdDiv;
      } else if (e.kind === 'aegis_titan_mech') {
        state.bossAngle += 0.46;
        const count = 12 + Math.min(10, enc.radialCountBonus);
        for (let i = 0; i < count; i++) {
          const a = state.bossAngle + (i / count) * Math.PI * 2;
          state.eBullets.push({
            x: e.x,
            y: e.y + 12,
            vx: Math.cos(a) * 155 * spdMult,
            vy: Math.sin(a) * 155 * spdMult,
            r: 4.8,
            dmg: dmg(16),
            color: '#F59E0B',
            grazed: false,
          });
        }
        // Layered 3-way aimed sniper railgun burst
        for (const offset of [-0.16, 0, 0.16]) {
          const a = angToPlayer + offset;
          state.eBullets.push({
            x: e.x,
            y: e.y + 16,
            vx: Math.cos(a) * 212 * spdMult,
            vy: Math.sin(a) * 212 * spdMult,
            r: 5.0,
            dmg: dmg(18),
            color: '#F43F5E',
            grazed: false,
            isLaserSegment: true,
          });
        }
        e.fireCd = 0.78 / cdDiv;
      } else if (e.kind === 'nuclear_interceptor') {
        const offsets = e.isBoss ? [-0.30, -0.15, 0, 0.15, 0.30] : [-0.20, 0, 0.20];
        for (const offset of offsets) {
          const a = angToPlayer + offset;
          state.eBullets.push({
            x: e.x,
            y: e.y + 10,
            vx: Math.cos(a) * 195 * spdMult,
            vy: Math.sin(a) * 195 * spdMult,
            r: 4.6,
            dmg: dmg(16),
            color: '#F43F5E',
            grazed: false,
          });
        }
        if (e.isBoss) {
          spawnHomingWarhead(e.x + (Math.random() < 0.5 ? -24 : 24), e.y + 14, 3);
        }
        e.fireCd = (e.isBoss ? 0.68 : 1.08) / cdDiv;
      } else if (e.kind === 'planetary_citadel' || e.kind === 'void_leviathan' || e.kind === 'rebellious_archon') {
        state.bossAngle += 0.38;
        const count =
          (e.kind === 'planetary_citadel' ? 16 : 14) + Math.min(10, enc.radialCountBonus);
        const ringColor =
          e.kind === 'void_leviathan'
            ? '#A855F7'
            : e.kind === 'rebellious_archon'
            ? '#FBBF24'
            : '#F43F5E';
        // Counter-rotating double spiral curtain
        for (let i = 0; i < count; i++) {
          const a1 = state.bossAngle + (i / count) * Math.PI * 2;
          state.eBullets.push({
            x: e.x,
            y: e.y + 14,
            vx: Math.cos(a1) * 155 * spdMult,
            vy: Math.sin(a1) * 155 * spdMult,
            r: 4.8,
            dmg: dmg(17),
            color: ringColor,
            grazed: false,
          });
          if (lowHpEnrage || enc.radialCountBonus >= 5) {
            const a2 = -state.bossAngle * 1.15 + ((i + 0.5) / count) * Math.PI * 2;
            if (i % 2 === 0) {
              state.eBullets.push({
                x: e.x,
                y: e.y + 14,
                vx: Math.cos(a2) * 124 * spdMult,
                vy: Math.sin(a2) * 124 * spdMult,
                r: 4.3,
                dmg: dmg(16),
                color: '#EC4899',
                grazed: false,
              });
            }
          }
        }
        // High-velocity 5-way aimed star-lance volley
        const lanceOffsets = lowHpEnrage ? [-0.30, -0.15, 0, 0.15, 0.30] : [-0.20, 0, 0.20];
        for (const offset of lanceOffsets) {
          const a = angToPlayer + offset;
          state.eBullets.push({
            x: e.x,
            y: e.y + 18,
            vx: Math.cos(a) * 215 * spdMult,
            vy: Math.sin(a) * 215 * spdMult,
            r: 5.2,
            dmg: dmg(19),
            color: '#38BDF8',
            grazed: false,
            isLaserSegment: true,
          });
        }
        if (lowHpEnrage && Math.random() < 0.38) {
          spawnHomingWarhead(e.x + (Math.random() < 0.5 ? -32 : 32), e.y + 16, 3);
        }
        e.fireCd = 0.62 / cdDiv;
      } else if (e.kind === 'swat_apc' || e.kind === 'humvee') {
        const fan =
          enc.targetPower < 15_000_000 && !enc.enragePatternsUnlocked
            ? [0]
            : !enc.enragePatternsUnlocked
            ? [-0.15, 0.15]
            : enc.targetPower < 500_000_000
            ? [-0.24, 0, 0.24]
            : [-0.32, -0.16, 0, 0.16, 0.32];
        for (const offset of fan) {
          const a = angToPlayer + offset;
          state.eBullets.push({
            x: e.x,
            y: e.y + 10,
            vx: Math.cos(a) * 142 * spdMult,
            vy: Math.sin(a) * 142 * spdMult,
            r: 4.5,
            dmg: dmg(12),
            color: '#38BDF8',
            grazed: false,
          });
        }
        e.fireCd = 1.95 / cdDiv;
      } else if (e.kind === 'chopper') {
        const offsets =
          enc.targetPower < 15_000_000 && !enc.enragePatternsUnlocked
            ? [-0.15, 0.15]
            : !enc.enragePatternsUnlocked
            ? [-0.20, 0, 0.20]
            : enc.radialCountBonus >= 3
            ? [-0.42, -0.28, -0.14, 0, 0.14, 0.28, 0.42]
            : [-0.32, -0.16, 0, 0.16, 0.32];
        for (const offset of offsets) {
          const a = Math.PI / 2 + offset + Math.sin(e.phaseTimer * 2.1) * 0.18;
          state.eBullets.push({
            x: e.x,
            y: e.y + 8,
            vx: Math.cos(a) * 136 * spdMult,
            vy: Math.sin(a) * 136 * spdMult,
            r: 4.2,
            dmg: dmg(11),
            color: '#FACC15',
            grazed: false,
          });
        }
        e.fireCd = 2.05 / cdDiv;
      } else if (e.kind === 'heavy_tank') {
        const count =
          enc.targetPower < 50_000_000 && !enc.enragePatternsUnlocked
            ? 5
            : Math.max(6, 7 + enc.radialCountBonus);
        const spin = e.phaseTimer * 0.85;
        for (let i = 0; i < count; i++) {
          const a = spin + (i / count) * Math.PI * 2;
          state.eBullets.push({
            x: e.x,
            y: e.y + 6,
            vx: Math.cos(a) * 130 * spdMult,
            vy: Math.sin(a) * 130 * spdMult,
            r: 4.6,
            dmg: dmg(14),
            color: '#F59E0B',
            grazed: false,
          });
        }
        // High-power tanks also fire a fast aimed main-cannon shell
        if (enc.enragePatternsUnlocked && enc.targetPower >= 250_000_000) {
          state.eBullets.push({
            x: e.x,
            y: e.y + 10,
            vx: Math.cos(angToPlayer) * 195 * spdMult,
            vy: Math.sin(angToPlayer) * 195 * spdMult,
            r: 5.4,
            dmg: dmg(17),
            color: '#FB7185',
            grazed: false,
            isLaserSegment: true,
          });
        }
        e.fireCd = 2.1 / cdDiv;
      } else if (e.kind === 'stealth_jet') {
        const fan = !enc.enragePatternsUnlocked
          ? [-0.11, 0.11]
          : enc.targetPower < 800_000_000
          ? [-0.18, 0, 0.18]
          : [-0.24, -0.12, 0, 0.12, 0.24];
        for (const offset of fan) {
          const a = angToPlayer + offset;
          state.eBullets.push({
            x: e.x,
            y: e.y + 10,
            vx: Math.cos(a) * 182 * spdMult,
            vy: Math.sin(a) * 182 * spdMult,
            r: 4.3,
            dmg: dmg(15),
            color: '#C084FC',
            grazed: false,
          });
        }
        e.fireCd = 1.45 / cdDiv;
      } else if (e.kind === 'gunship') {
        const petals = !enc.enragePatternsUnlocked
          ? 5
          : Math.max(6, 7 + enc.radialCountBonus);
        const rot = e.phaseTimer * 2.1;
        for (let i = 0; i < petals; i++) {
          const a = rot + (i / petals) * Math.PI * 2;
          state.eBullets.push({
            x: e.x,
            y: e.y + 8,
            vx: Math.cos(a) * 140 * spdMult,
            vy: Math.sin(a) * 140 * spdMult,
            r: 4.6,
            dmg: dmg(15),
            color: '#E879F9',
            grazed: false,
          });
        }
        if (enc.enragePatternsUnlocked && enc.targetPower >= 400_000_000) {
          for (const offset of [-0.14, 0.14]) {
            const a = angToPlayer + offset;
            state.eBullets.push({
              x: e.x,
              y: e.y + 10,
              vx: Math.cos(a) * 190 * spdMult,
              vy: Math.sin(a) * 190 * spdMult,
              r: 4.4,
              dmg: dmg(15),
              color: '#38BDF8',
              grazed: false,
            });
          }
        }
        e.fireCd = 1.5 / cdDiv;
      } else if (e.kind === 'aegis_boss') {
        state.bossAngle += 0.40;
        const count = Math.max(12, (state.bossPhase === 2 ? 16 : 13) + enc.radialCountBonus);
        for (let i = 0; i < count; i++) {
          const a = (state.bossPhase === 2 ? -state.bossAngle : state.bossAngle) + (i / count) * Math.PI * 2;
          state.eBullets.push({
            x: e.x,
            y: e.y + 14,
            vx: Math.cos(a) * 154 * spdMult,
            vy: Math.sin(a) * 154 * spdMult,
            r: 4.8,
            dmg: dmg(17),
            color: state.bossPhase === 2 ? '#EC4899' : '#F43F5E',
            grazed: false,
          });
        }
        // Layered aimed sniper burst so boss can't be trivially circle-camped
        const bossAim = state.bossPhase === 2 ? [-0.26, -0.13, 0, 0.13, 0.26] : [-0.18, 0, 0.18];
        for (const offset of bossAim) {
          const a = angToPlayer + offset;
          state.eBullets.push({
            x: e.x,
            y: e.y + 18,
            vx: Math.cos(a) * 206 * spdMult,
            vy: Math.sin(a) * 206 * spdMult,
            r: 5.0,
            dmg: dmg(18),
            color: '#38BDF8',
            grazed: false,
            isLaserSegment: true,
          });
        }
        if (state.bossPhase === 2 && Math.random() < 0.35) {
          spawnHomingWarhead(e.x + (Math.random() < 0.5 ? -30 : 30), e.y + 16, 2);
        }
        e.fireCd = (state.bossPhase === 2 ? 0.56 : 0.68) / cdDiv;
      }
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      animTime += dt;
      bgScroll = (bgScroll + dt * 42) % 40;

      for (const s of stars) {
        s.y = (s.y + s.spd * dt) % LOGICAL_H;
      }

      if (state.status === 'playing') {
        let mx = 0;
        let my = 0;
        if (state.keys.left) mx -= 1;
        if (state.keys.right) mx += 1;
        if (state.keys.up) my -= 1;
        if (state.keys.down) my += 1;
        if (mx !== 0 || my !== 0) {
          const len = Math.hypot(mx, my);
          const spd = PLAYER_BASE_SPEED * (state.focusMode ? 0.5 : 1);
          state.px = Math.max(14, Math.min(LOGICAL_W - 14, state.px + (mx / len) * spd * dt));
          state.py = Math.max(24, Math.min(LOGICAL_H - 18, state.py + (my / len) * spd * dt));
        }

        state.activeCharge = Math.min(100, state.activeCharge + dt * 3.2);
        state.invuln = Math.max(0, state.invuln - dt);
        state.bossFlash = Math.max(0, state.bossFlash - dt);
        state.healFlash = Math.max(0, state.healFlash - dt);
        state.laserSfxCd = Math.max(0, state.laserSfxCd - dt);

        // Passive +2 HP/sec regeneration for every class
        if (state.hp > 0 && state.hp < state.maxHp) {
          state.hp = applyBulletHellPassiveRegen(state.hp, state.maxHp, dt);
        }

        // Psionic Kinetic Barrier recharge
        const maxShield = state.ranks.psionic_kinetic_barrier ?? 0;
        if (maxShield > 0 && state.shieldCharges < maxShield) {
          state.shieldRechargeTimer += dt;
          if (state.shieldRechargeTimer >= 8.5) {
            state.shieldRechargeTimer = 0;
            state.shieldCharges += 1;
            spawnSparks(state.px, state.py, '#C084FC', 8, 90);
          }
        }

        // Psionic Passive: Auto-Mind-Control up to N non-boss hostiles
        if (curArch === 'psionic') {
          const maxThralls = (cfg.isGodBattle ? 2 : 1) + (state.ranks.psionic_dual_mind ?? 0);
          const curThralls = state.enemies.filter((e) => e.mindControlled && e.hp > 0);
          if (curThralls.length < maxThralls) {
            const candidate = state.enemies.find(
              (e) => !e.mindControlled && !e.isBoss && !e.shootableMissile && e.hp > 0 && e.y >= 24
            );
            if (candidate) {
              candidate.mindControlled = true;
              candidate.thrallFireCd = 0.25;
              spawnSparks(candidate.x, candidate.y, '#C084FC', 10, 120);
              addCallout(candidate.x, candidate.y - 14, dynamicRenderRef.current.lang === 'vi' ? 'KHỐNG CHẾ!' : 'SUBJUGATED!', '#E879F9');
            }
          }
        }

        // Fire Class Primary Weapons
        fireClassPrimaryWeapons(dt);

        // Artillery Telegraph Zones (scales frequency & shrapnel density with Target Power)
        const artilleryEnabled =
          enc.hasArtillery || (cfg.isDestroyHumanity && (state.wave === 2 || state.wave === 4));
        if (artilleryEnabled && state.enemies.some((e) => !e.mindControlled)) {
          state.artilleryCd -= dt;
          if (state.artilleryCd <= 0) {
            state.artillery.push({
              x: Math.max(36, Math.min(LOGICAL_W - 36, state.px + (Math.random() - 0.5) * 38)),
              y: Math.max(130, Math.min(LOGICAL_H - 42, state.py + (Math.random() - 0.5) * 32)),
              r: 38,
              timer: Math.max(0.85, 1.15 - (enc.bulletSpeedMult - 1) * 0.28),
              maxTimer: Math.max(0.85, 1.15 - (enc.bulletSpeedMult - 1) * 0.28),
            });
            state.artilleryCd = enc.artilleryIntervalSec;
          }
        }

        for (let i = state.artillery.length - 1; i >= 0; i--) {
          const az = state.artillery[i];
          az.timer -= dt;
          if (az.timer <= 0) {
            spawnSparks(az.x, az.y, '#EF4444', 14, 150);
            playEnemyBoom();
            const shrapnelCount = Math.min(14, 8 + Math.floor(enc.radialCountBonus / 2));
            for (let k = 0; k < shrapnelCount; k++) {
              const a = (k / shrapnelCount) * Math.PI * 2;
              state.eBullets.push({
                x: az.x,
                y: az.y,
                vx: Math.cos(a) * 145 * enc.bulletSpeedMult,
                vy: Math.sin(a) * 145 * enc.bulletSpeedMult,
                r: 4.5,
                dmg: Math.max(14, Math.round(15 * enc.enemyDamageMult)),
                color: '#F87171',
                grazed: false,
              });
            }
            if (Math.hypot(state.px - az.x, state.py - az.y) < az.r) {
              applyDamageToPlayer(Math.max(20, Math.round(24 * enc.enemyDamageMult)));
            }
            state.artillery.splice(i, 1);
          }
        }

        // Update Player Bullets (Psionic Lances, Soul Scythes, Soul Wisps, Thrall Bolts, Reflected)
        for (let i = state.pBullets.length - 1; i >= 0; i--) {
          const pb = state.pBullets[i];
          const prevX = pb.x;
          const prevY = pb.y;

          if (pb.kind === 'soul_wisp' || pb.kind === 'reflected') {
            const hostiles = state.enemies.filter((e) => !e.mindControlled && e.hp > 0);
            if (hostiles.length > 0) {
              let best = hostiles[0];
              let bestD = Infinity;
              for (const h of hostiles) {
                const d = Math.hypot(h.x - pb.x, h.y - pb.y);
                if (d < bestD) {
                  bestD = d;
                  best = h;
                }
              }
              const des = Math.atan2(best.y - pb.y, best.x - pb.x);
              const spd = Math.hypot(pb.vx, pb.vy);
              pb.vx += (Math.cos(des) * spd - pb.vx) * Math.min(1, dt * 11);
              pb.vy += (Math.sin(des) * spd - pb.vy) * Math.min(1, dt * 11);
            }
          }

          pb.x += pb.vx * dt;
          pb.y += pb.vy * dt;

          if (pb.x < -28 || pb.x > LOGICAL_W + 28 || pb.y < -36 || pb.y > LOGICAL_H + 28) {
            state.pBullets.splice(i, 1);
            continue;
          }

          let removed = false;
          for (const e of state.enemies) {
            if (e.hp <= 0 || e.mindControlled) continue;
            if (pb.hitIds?.has(e.id)) continue;
            if (segmentCircleIntersects(prevX, prevY, pb.x, pb.y, e.x, e.y, e.hitRadius + pb.r)) {
              damageEnemy(e, pb.dmg);
              spawnSparks(pb.x, pb.y, pb.color, 4, 105);
              if (pb.hitIds) pb.hitIds.add(e.id);
              pb.pierce -= 1;
              if (pb.pierce <= 0) {
                state.pBullets.splice(i, 1);
                removed = true;
                break;
              }
            }
          }
          if (removed) continue;
        }

        // Update Enemies & Mind-Controlled Thralls
        for (let i = state.enemies.length - 1; i >= 0; i--) {
          const e = state.enemies[i];
          e.phaseTimer += dt;
          e.hitFlash = Math.max(0, e.hitFlash - dt);

          // Thermal Meltdown DoT burn
          if (!e.mindControlled && e.burnTimer > 0 && e.hp > 0) {
            e.burnTimer = Math.max(0, e.burnTimer - dt);
            e.hp = Math.max(0, e.hp - e.burnDps * dt);
            if (Math.random() < 0.22) {
              spawnSparks(e.x, e.y, '#FB923C', 1, 55);
            }
          }

          // Mind-controlled thrall behavior (shoots hostiles & takes slow drain over time)
          if (e.mindControlled) {
            e.hp -= 12 * dt;
            e.thrallFireCd -= dt;
            const ocRank = state.ranks.psionic_overclocked_thralls ?? 0;
            const thrallInterval = Math.max(0.24, 0.52 / (1 + ocRank * 0.4));
            if (e.thrallFireCd <= 0) {
              e.thrallFireCd = thrallInterval;
              const hostiles = state.enemies.filter((u) => !u.mindControlled && u.hp > 0);
              if (hostiles.length > 0) {
                const target = hostiles[0];
                const ang = Math.atan2(target.y - e.y, target.x - e.x);
                state.pBullets.push({
                  x: e.x,
                  y: e.y,
                  vx: Math.cos(ang) * 380,
                  vy: Math.sin(ang) * 380,
                  r: 5,
                  dmg: Math.round((22 + ocRank * 10) * sc.damageMultiplier),
                  color: '#E879F9',
                  kind: 'thrall_bolt',
                  pierce: 1,
                });
              }
            }
            // If no hostiles remain, release thrall gracefully
            const anyHostile = state.enemies.some((u) => !u.mindControlled && !u.shootableMissile && u.hp > 0);
            if (!anyHostile || e.hp <= 0) {
              const shatterRank = state.ranks.psionic_shatter ?? 0;
              if (shatterRank > 0) {
                const shatterR = 75 + shatterRank * 20;
                const shatterDmg = Math.round((40 + shatterRank * 22) * sc.damageMultiplier);
                state.pulses.push({ x: e.x, y: e.y, r: 10, maxR: shatterR, alpha: 0.85, color: '#E879F9' });
                for (const other of state.enemies) {
                  if (!other.mindControlled && Math.hypot(other.x - e.x, other.y - e.y) <= shatterR + other.hitRadius) {
                    damageEnemy(other, shatterDmg);
                  }
                }
              }
              spawnSparks(e.x, e.y, '#C084FC', 12, 130);
              state.xpOrbs.push({ x: e.x, y: e.y, vx: 0, vy: -30, value: 20, age: 0 });
              state.kills += 1;
              state.enemies.splice(i, 1);
            }
            continue;
          }

          if (e.hp <= 0) {
            playEnemyBoom();
            spawnSparks(
              e.x,
              e.y,
              e.isBoss ? '#F43F5E' : '#FACC15',
              e.isBoss ? 34 : 14,
              165
            );
            // Omega Plasma Thermal Meltdown death splash
            if (curArch === 'omega_plasma' && e.burnTimer > 0) {
              const splashR = 56 + (state.ranks.plasma_scorching_corona ?? 0) * 16;
              const splashDmg = Math.round(32 * sc.damageMultiplier);
              state.pulses.push({ x: e.x, y: e.y, r: 8, maxR: splashR, alpha: 0.75, color: '#FB923C' });
              for (const other of state.enemies) {
                if (other.id !== e.id && !other.mindControlled && other.hp > 0 && Math.hypot(other.x - e.x, other.y - e.y) <= splashR + other.hitRadius) {
                  damageEnemy(other, splashDmg, true);
                }
              }
            }
            if (!e.shootableMissile) {
              state.kills += 1;
              // Soul Reaper Passive: Soul Siphon HP heal on kill
              if (curArch === 'soul_reaper') {
                const feastRank = state.ranks.reaper_crimson_feast ?? 0;
                const heal = (e.isBoss ? 14 : 4) + feastRank * 4;
                state.hp = Math.min(state.maxHp, state.hp + heal);
                state.healFlash = 0.3;
                spawnSparks(state.px, state.py, '#FB7185', 5, 80);
              }
              // Drop glowing magnetized XP Orbs (bosses drop 3 orbs)
              const orbCount = e.isBoss ? 3 : 1;
              for (let o = 0; o < orbCount; o++) {
                state.xpOrbs.push({
                  x: e.x + (Math.random() - 0.5) * 18,
                  y: e.y + (Math.random() - 0.5) * 14,
                  vx: (Math.random() - 0.5) * 70,
                  vy: -35 + Math.random() * 45,
                  value: 20,
                  age: 0,
                });
              }
            } else {
              state.activeCharge = Math.min(100, state.activeCharge + 6);
            }
            state.enemies.splice(i, 1);
            continue;
          }

          if (e.shootableMissile) {
            const ang = Math.atan2(state.py - e.y, state.px - e.x);
            const mSpd = 158 * enc.bulletSpeedMult;
            e.vx += (Math.cos(ang) * mSpd - e.vx) * dt * 3.8;
            e.vy += (Math.sin(ang) * mSpd - e.vy) * dt * 3.8;
            e.x += e.vx * dt;
            e.y += e.vy * dt;
            if (Math.hypot(e.x - state.px, e.y - state.py) < e.r + PLAYER_CORE_R) {
              applyDamageToPlayer(Math.max(22, Math.round(24 * enc.enemyDamageMult)));
              state.enemies.splice(i, 1);
              continue;
            }
          } else {
            if (e.y < e.targetY) {
              e.y = Math.min(e.targetY, e.y + e.vy * dt);
            } else {
              e.x += e.vx * dt;
              const pad = e.r + 12;
              if (e.x < pad) {
                e.x = pad;
                e.vx = Math.abs(e.vx);
              } else if (e.x > LOGICAL_W - pad) {
                e.x = LOGICAL_W - pad;
                e.vx = -Math.abs(e.vx);
              }
            }

            if (enc.bossTwoPhase && e.kind === 'aegis_boss' && state.bossPhase === 1 && e.hp <= e.maxHp * 0.5) {
              state.bossPhase = 2;
              state.bossFlash = 0.85;
              playShockwave();
              spawnSparks(e.x, e.y, '#F43F5E', 24, 180);
            }

            e.fireCd -= dt;
            if (e.fireCd <= 0 && e.y >= e.targetY - 12) {
              fireEnemyPattern(e);
            }
          }
        }

        // Update Glowing Magnetized XP Orbs
        for (let i = state.xpOrbs.length - 1; i >= 0; i--) {
          const orb = state.xpOrbs[i];
          orb.age += dt;
          const dx = state.px - orb.x;
          const dy = state.py - orb.y;
          const dist = Math.hypot(dx, dy);
          // Smooth magnetism accelerates over time so orbs are reliably collected
          const magSpeed = 240 + orb.age * 260;
          if (dist > 1) {
            orb.vx += ((dx / dist) * magSpeed - orb.vx) * Math.min(1, dt * 8);
            orb.vy += ((dy / dist) * magSpeed - orb.vy) * Math.min(1, dt * 8);
          }
          orb.x += orb.vx * dt;
          orb.y += orb.vy * dt;

          if (dist <= 22) {
            state.xpOrbs.splice(i, 1);
            const xpRes = awardClassBulletHellKillXp(
              state.xp,
              state.level,
              curArch,
              state.ranks,
              cfg.isGodBattle,
              orb.value
            );
            state.xp = xpRes.xp;
            state.level = xpRes.level;
            addCallout(state.px, state.py - 18, `+${xpRes.xpGained} XP`, '#34D399');
            if (xpRes.leveledUp && state.status === 'playing') {
              const hostilesAlive = state.enemies.some((u) => !u.mindControlled && !u.shootableMissile && u.hp > 0);
              if (hostilesAlive || state.wave < state.totalWaves) {
                state.status = 'levelup';
                setPowerUpChoices(rollClassPowerUpChoices(curArch, state.ranks, Math.random, 3));
                syncHud();
                break;
              }
            }
          }
        }

        // Update Enemy Bullets + Hitbox + Graze
        for (let i = state.eBullets.length - 1; i >= 0; i--) {
          const b = state.eBullets[i];
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          if (b.x < -20 || b.x > LOGICAL_W + 20 || b.y < -20 || b.y > LOGICAL_H + 20) {
            state.eBullets.splice(i, 1);
            continue;
          }
          const dist = Math.hypot(b.x - state.px, b.y - state.py);
          if (dist < PLAYER_CORE_R + b.r * 0.78) {
            applyDamageToPlayer(b.dmg);
            state.eBullets.splice(i, 1);
            continue;
          }
          if (!b.grazed && dist < PLAYER_GRAZE_R + b.r) {
            b.grazed = true;
            state.grazes += 1;
            state.activeCharge = Math.min(100, state.activeCharge + 5.5);
            playGraze();
          }
        }

        if (state.hp <= 0) {
          state.hp = 0;
          state.status = 'defeat';
          syncHud();
        }

        // Check Wave Clear -> Next Wave / Phase or Victory (Heals 20% Max HP on wave clear for every class)
        const hostilesLeft = state.enemies.filter((e) => !e.shootableMissile && !e.mindControlled);
        if (state.status === 'playing' && hostilesLeft.length === 0) {
          if (state.wave < state.totalWaves) {
            if (state.waveClearDelay === 0) {
              const waveHeal = computeBulletHellWaveClearHeal(state.hp, state.maxHp);
              state.hp = waveHeal.nextHp;
              if (waveHeal.healedAmount > 0) {
                state.healFlash = 0.45;
                spawnSparks(state.px, state.py, '#34D399', 8, 95);
                addCallout(
                  state.px,
                  state.py - 22,
                  `+${waveHeal.healedAmount} HP (20%)`,
                  '#34D399'
                );
              }
              syncHud();
            }
            state.waveClearDelay += dt;
            if (state.waveClearDelay >= 0.75) {
              state.waveClearDelay = 0;
              state.wave += 1;
              state.eBullets = [];
              state.artillery = [];
              spawnWave(state.wave);
              syncHud();
            }
          } else {
            const waveHeal = computeBulletHellWaveClearHeal(state.hp, state.maxHp);
            state.hp = waveHeal.nextHp;
            state.status = 'victory';
            state.eBullets = [];
            state.artillery = [];
            syncHud();
          }
        }
      }

      // Visual FX updates
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) state.particles.splice(i, 1);
      }
      for (let i = state.pulses.length - 1; i >= 0; i--) {
        const sw = state.pulses[i];
        sw.r += 540 * dt;
        sw.alpha = Math.max(0, 1 - sw.r / sw.maxR);
        if (sw.r >= sw.maxR) state.pulses.splice(i, 1);
      }
      for (let i = state.afterimages.length - 1; i >= 0; i--) {
        state.afterimages[i].alpha -= dt * 2.2;
        if (state.afterimages[i].alpha <= 0) state.afterimages.splice(i, 1);
      }
      for (let i = state.callouts.length - 1; i >= 0; i--) {
        const c = state.callouts[i];
        c.y += c.vy * dt;
        c.life -= dt;
        if (c.life <= 0) state.callouts.splice(i, 1);
      }

      // ---------------- RENDER ----------------
      ctx.save();
      ctx.scale(dpr, dpr);

      // Background
      if (cfg.isGodBattle) {
        ctx.fillStyle = '#09090f';
        ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
        for (const s of stars) {
          ctx.fillStyle = `rgba(251, 191, 36, ${s.alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.08)';
        ctx.lineWidth = 1;
        for (let y = bgScroll; y < LOGICAL_H; y += 40) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(LOGICAL_W, y);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = cfg.isDestroyHumanity ? '#0B0914' : '#09090F';
        ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
        ctx.strokeStyle = cfg.isDestroyHumanity
          ? 'rgba(244, 63, 94, 0.14)'
          : 'rgba(139, 92, 246, 0.12)';
        ctx.lineWidth = 1;
        for (let x = 0; x <= LOGICAL_W; x += 40) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, LOGICAL_H);
          ctx.stroke();
        }
        for (let y = bgScroll; y < LOGICAL_H; y += 40) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(LOGICAL_W, y);
          ctx.stroke();
        }
      }

      if (state.bossFlash > 0) {
        ctx.fillStyle = `rgba(244, 63, 94, ${state.bossFlash * 0.25})`;
        ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      }

      // Artillery zones
      for (const az of state.artillery) {
        const progress = 1 - az.timer / az.maxTimer;
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(az.x, az.y, az.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(239, 68, 68, ${0.14 + progress * 0.25})`;
        ctx.beginPath();
        ctx.arc(az.x, az.y, az.r * progress, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pulse / Shockwave Rings
      for (const sw of state.pulses) {
        ctx.save();
        ctx.globalAlpha = sw.alpha;
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Omega Plasma Continuous Thick Beam
      if (curArch === 'omega_plasma' && state.beamState === 'firing' && state.status !== 'defeat') {
        const cycle = getPlasmaBeamCycle(state.ranks, cfg.isGodBattle);
        const halfW = 14 * cycle.beamWidthMult;
        const offsets = cycle.twinBeams ? [-22, 22] : [0];
        for (const offset of offsets) {
          const bx = state.px + offset;
          const grad = ctx.createLinearGradient(bx - halfW, 0, bx + halfW, 0);
          grad.addColorStop(0, 'rgba(249, 115, 22, 0.12)');
          grad.addColorStop(0.28, cfg.isGodBattle ? 'rgba(251, 191, 36, 0.82)' : 'rgba(251, 146, 60, 0.78)');
          grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.98)');
          grad.addColorStop(0.72, cfg.isGodBattle ? 'rgba(251, 191, 36, 0.82)' : 'rgba(251, 146, 60, 0.78)');
          grad.addColorStop(1, 'rgba(249, 115, 22, 0.12)');
          ctx.fillStyle = grad;
          ctx.fillRect(bx - halfW, 0, halfW * 2, state.py - 8);
        }
      }

      // XP Orbs
      for (const orb of state.xpOrbs) {
        ctx.save();
        ctx.fillStyle = '#34D399';
        ctx.shadowColor = '#10B981';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ECFDF5';
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Player Bullets
      for (const pb of state.pBullets) {
        ctx.save();
        if (pb.kind === 'soul_scythe') {
          ctx.translate(pb.x, pb.y);
          ctx.rotate((pb.angle ?? -Math.PI / 2) + Math.PI / 2);
          ctx.strokeStyle = pb.color;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(0, 4, pb.r, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
        } else {
          ctx.fillStyle = pb.color;
          ctx.beginPath();
          ctx.arc(pb.x, pb.y, pb.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Enemies & Always-Visible Health Bars
      for (const e of state.enemies) {
        ctx.save();
        ctx.translate(e.x, e.y);

        if (e.mindControlled) {
          ctx.strokeStyle = '#E879F9';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, e.r + 6 + Math.sin(animTime * 8) * 1.5, 0, Math.PI * 2);
          ctx.stroke();
        }

        const fill =
          e.hitFlash > 0
            ? '#FFFFFF'
            : e.mindControlled
            ? '#A855F7'
            : e.kind === 'void_leviathan'
            ? '#581C87'
            : e.kind === 'rebellious_archon'
            ? '#B45309'
            : e.kind === 'planetary_citadel'
            ? '#9F1239'
            : e.kind === 'orbital_satellite'
            ? '#0284C7'
            : e.kind === 'aegis_titan_mech'
            ? '#D97706'
            : e.kind === 'nuclear_interceptor'
            ? '#E11D48'
            : e.kind === 'aegis_boss'
            ? '#BE123C'
            : e.kind === 'homing_warhead'
            ? '#EF4444'
            : '#475569';

        ctx.fillStyle = fill;
        ctx.strokeStyle = e.burnTimer > 0 ? '#FB923C' : e.isBoss ? '#FDE047' : '#CBD5E1';
        ctx.lineWidth = e.isBoss ? 2.5 : 1.5;

        if (e.isBoss) {
          ctx.beginPath();
          ctx.moveTo(0, -e.r * 0.9);
          ctx.lineTo(e.r, 0);
          ctx.lineTo(e.r * 0.65, e.r * 0.85);
          ctx.lineTo(-e.r * 0.65, e.r * 0.85);
          ctx.lineTo(-e.r, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Glowing boss core
          ctx.fillStyle = e.kind === 'void_leviathan' ? '#E879F9' : '#FDE047';
          ctx.beginPath();
          ctx.arc(0, 0, 10, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, e.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Always-visible crisp HP bar above every enemy
        const barW = Math.max(28, e.r * 2);
        const barH = 4;
        const pct = Math.max(0, Math.min(1, e.hp / Math.max(1, e.maxHp)));
        ctx.fillStyle = 'rgba(0, 0, 0, 0.78)';
        ctx.fillRect(-barW / 2, -e.r - 11, barW, barH);
        ctx.fillStyle = e.mindControlled
          ? '#E879F9'
          : pct > 0.5
          ? '#22C55E'
          : pct > 0.25
          ? '#F59E0B'
          : '#EF4444';
        ctx.fillRect(-barW / 2, -e.r - 11, barW * pct, barH);
        ctx.restore();
      }

      // Enemy Bullets
      for (const b of state.eBullets) {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      // Void/Shadow Dodge Afterimages
      for (const ai of state.afterimages) {
        ctx.save();
        ctx.globalAlpha = ai.alpha * 0.65;
        ctx.fillStyle = ai.color;
        ctx.beginPath();
        ctx.arc(ai.x, ai.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Soul Reaper orbiting wisps visual
      if (curArch === 'soul_reaper' && (state.ranks.reaper_soul_wisps ?? 0) > 0) {
        const wCount = state.ranks.reaper_soul_wisps ?? 0;
        for (let w = 0; w < wCount; w++) {
          const wa = state.wispAngle + (w / wCount) * Math.PI * 2;
          ctx.fillStyle = '#FDA4AF';
          ctx.beginPath();
          ctx.arc(state.px + Math.cos(wa) * 28, state.py + Math.sin(wa) * 28, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Player Avatar + Pinpoint Core
      const blink = state.invuln > 0 && Math.floor(animTime * 20) % 2 === 0;
      if (!blink) {
        ctx.save();
        ctx.translate(state.px, state.py);

        // Celestial Gold Halo in God Mode
        if (cfg.isGodBattle) {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, 20 + Math.sin(animTime * 5) * 2, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Psionic Kinetic Barrier Ring
        if (state.shieldCharges > 0) {
          ctx.strokeStyle = '#E879F9';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, 0, 17, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Outer Class Aura
        ctx.fillStyle = cfg.isGodBattle ? '#FBBF24' : dynamicRenderRef.current.accentHex;
        ctx.globalAlpha = 0.28;
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.fillStyle = cfg.isGodBattle ? '#FEF3C7' : dynamicRenderRef.current.accentHex;
        ctx.beginPath();
        ctx.moveTo(0, -13);
        ctx.lineTo(10, 9);
        ctx.lineTo(0, 5);
        ctx.lineTo(-10, 9);
        ctx.closePath();
        ctx.fill();

        // Pinpoint Hitbox Core
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, 0, PLAYER_CORE_R, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Particles
      for (const p of state.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Floating Callouts (DODGED, +XP, etc.)
      for (const c of state.callouts) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, c.life / c.maxLife);
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = c.color;
        ctx.fillText(c.text, c.x, c.y);
        ctx.restore();
      }

      ctx.restore();

      hudTimer += dt;
      if (hudTimer >= 0.11) {
        hudTimer = 0;
        syncHud();
      }

      if (state.status === 'playing') {
        rafId = requestAnimationFrame(step);
      } else {
        rafId = 0;
      }
    };

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function startLoop() {
      if (!rafId && state.status === 'playing') {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    }

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  const headerTitle = isDestroyHumanity
    ? t('destroyHumanityBossTitle', lang)
    : request.reason === 'outer_void_leviathan'
    ? request.sourceCityName
      ? l(request.sourceCityName, lang)
      : t('cosmicLeviathanTitle', lang)
    : request.reason === 'rebellious_archon'
    ? request.archonName
      ? l(request.archonName, lang)
      : t('cosmicArchonDuelTitle', lang)
    : request.sourceCityName
    ? l(request.sourceCityName, lang)
    : l(spec.shortName, lang);

  const xpPct = Math.min(100, Math.round((hud.xp / BULLET_HELL_XP_PER_LEVEL) * 100));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      data-testid="mutant-bullet-hell-modal"
      data-status={hud.status}
      data-archetype={archetype}
      data-god-mode={isGodBattle ? 'true' : 'false'}
    >
      <div
        className={`flex max-h-[96dvh] w-full max-w-[440px] flex-col overflow-hidden rounded-3xl border shadow-2xl ${
          isGodBattle
            ? 'border-amber-400/75 bg-[#09090f] text-indigo-50 shadow-[0_0_40px_rgba(251,191,36,0.2)]'
            : isDestroyHumanity
            ? 'border-rose-500/80 bg-zinc-950 text-zinc-100 shadow-rose-950/70'
            : 'border-purple-600/70 bg-zinc-950 text-zinc-100'
        }`}
      >
        {/* Top Encounter Header */}
        <div
          className={`flex items-center justify-between gap-2 border-b px-3.5 py-2.5 ${
            isGodBattle
              ? 'border-amber-400/35 bg-gradient-to-r from-[#09090f] via-[#1c1630] to-[#09090f]'
              : 'border-purple-800/60 bg-zinc-950'
          }`}
        >
          <div className="flex min-w-0 items-center gap-2">
            <ActionLogo
              name={
                isGodBattle
                  ? 'cosmicLeviathan'
                  : isDestroyHumanity
                  ? 'destroyHumanityBoss'
                  : 'bulletHell'
              }
              size={32}
            />
            <div className="min-w-0">
              <div className="truncate text-xs font-extrabold text-white">
                {headerTitle}
              </div>
              <div className="truncate text-[10px] font-semibold text-amber-300">
                {l(archSpec.name, lang)} ·{' '}
                {isDestroyHumanity
                  ? `${lang === 'vi' ? 'Giai đoạn' : 'Phase'} ${hud.destroyPhase}/4`
                  : `${t('bulletHellWaveLabel', lang)} ${hud.wave}/${hud.totalWaves}`}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {canAutoResolve && hud.status === 'playing' && (
              <button
                type="button"
                disabled={waveRewardUsedThisYear}
                onClick={() => {
                  if (waveRewardUsedThisYear) return;
                  const won = Math.random() < autoResolveOdds;
                  onFinish(won ? 'victory' : 'defeat', {
                    manualClear: false,
                    sanitySpent: hud.sanitySpent,
                    grazes: hud.grazes,
                  });
                }}
                className={`rounded-lg border px-2 py-1 text-[10px] font-bold ${
                  waveRewardUsedThisYear
                    ? 'border-zinc-700 bg-zinc-900 text-zinc-400 cursor-not-allowed'
                    : 'border-emerald-500/60 bg-emerald-900/60 text-emerald-200 hover:bg-emerald-800'
                }`}
              >
                {waveRewardUsedThisYear
                  ? t('completedThisYearBadge', lang)
                  : `${t('autoResolveBtn', lang)} (${Math.round(autoResolveOdds * 100)}%)`}
              </button>
            )}
            <button
              type="button"
              onClick={() => retreatTriggerRef.current?.()}
              data-testid="bullet-hell-retreat-btn"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[10px] font-bold text-zinc-300 hover:bg-zinc-800"
            >
              {t('bulletHellRetreatBtn', lang)}
            </button>
          </div>
        </div>

        {/* Compact Live HUD Strip */}
        <div className="space-y-1.5 border-b border-zinc-800 bg-zinc-950/90 px-3.5 py-2 text-[10px]">
          <div className="grid grid-cols-3 gap-2">
            <div>
              <div className="flex justify-between font-bold">
                <span className="text-rose-300">HP</span>
                <span className="font-mono-nums text-white">
                  {hud.hp}/{hud.maxHp}
                </span>
              </div>
              <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-emerald-400 transition-all"
                  style={{ width: `${Math.max(0, Math.min(100, (hud.hp / Math.max(1, hud.maxHp)) * 100))}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-bold">
                <span className="text-emerald-300">LV {hud.level}</span>
                <span className="font-mono-nums text-emerald-200">
                  {hud.xp}/{BULLET_HELL_XP_PER_LEVEL}
                </span>
              </div>
              <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full bg-emerald-400 transition-all"
                  style={{ width: `${xpPct}%` }}
                />
              </div>
            </div>

            <div className="text-right">
              <div className="font-bold text-amber-300">
                {archetype === 'omega_plasma'
                  ? hud.beamState === 'firing'
                    ? lang === 'vi'
                      ? 'CHÙM TIA BẮN'
                      : 'BEAM FIRING'
                    : lang === 'vi'
                    ? 'NẠP LẠI...'
                    : 'RECHARGING...'
                  : archetype === 'void_shadow'
                  ? `${lang === 'vi' ? 'Né' : 'Dodges'}: ${hud.dodgeCount}`
                  : archetype === 'psionic'
                  ? `${lang === 'vi' ? 'Khống chế' : 'Thralls'}: ${hud.thrallCount}`
                  : `${lang === 'vi' ? 'Diệt' : 'Kills'}: ${hud.kills}`}
              </div>
              <div className="font-mono-nums text-zinc-400">
                {t('bulletHellTargetPowerLabel', lang)}: {formatPowerNumber(encounterConfig.targetPower, lang)}
              </div>
            </div>
          </div>

          {/* Target-Power Threat Grade & Scaling Readout */}
          <div className="flex items-center justify-between gap-2 text-[9px] font-bold">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                data-testid="bullet-hell-threat-grade"
                className={`rounded px-1.5 py-0.5 font-black uppercase tracking-wider ${
                  encounterConfig.threatGrade === 'COSMIC'
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/50'
                    : encounterConfig.threatGrade === 'CATACLYSM'
                    ? 'bg-rose-600/30 text-rose-200 border border-rose-500/60'
                    : encounterConfig.threatGrade === 'EXTREME'
                    ? 'bg-fuchsia-600/25 text-fuchsia-200 border border-fuchsia-500/50'
                    : encounterConfig.threatGrade === 'SEVERE'
                    ? 'bg-orange-500/25 text-orange-200 border border-orange-500/50'
                    : encounterConfig.threatGrade === 'HIGH'
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
                    : 'bg-sky-500/20 text-sky-200 border border-sky-500/40'
                }`}
              >
                {t(
                  encounterConfig.threatGrade === 'COSMIC'
                    ? 'bulletHellGradeCosmic'
                    : encounterConfig.threatGrade === 'CATACLYSM'
                    ? 'bulletHellGradeCataclysm'
                    : encounterConfig.threatGrade === 'EXTREME'
                    ? 'bulletHellGradeExtreme'
                    : encounterConfig.threatGrade === 'SEVERE'
                    ? 'bulletHellGradeSevere'
                    : encounterConfig.threatGrade === 'HIGH'
                    ? 'bulletHellGradeHigh'
                    : 'bulletHellGradeModerate',
                  lang
                )}
              </span>
              {encounterConfig.underdogRatio < 0.92 && (
                <span className="rounded bg-rose-600 px-1.5 py-0.5 font-black text-white animate-pulse">
                  {t('bulletHellOutmatchedBadge', lang)}
                </span>
              )}
            </div>
            <div className="font-mono-nums text-zinc-400 truncate">
              HP ×{encounterConfig.enemyHpMult.toFixed(1)} · SPD ×{encounterConfig.bulletSpeedMult.toFixed(2)} · DMG ×{encounterConfig.enemyDamageMult.toFixed(2)}
            </div>
          </div>

          {/* Boss HP Bar if present */}
          {hud.bossHpPct !== null && hud.bossName && (
            <div className="pt-0.5">
              <div className="flex justify-between text-[10px] font-black text-amber-300">
                <span className="truncate">{l(hud.bossName, lang)}</span>
                <span className="font-mono-nums">{hud.bossHpPct}%</span>
              </div>
              <div className="mt-0.5 h-2 overflow-hidden rounded-full bg-zinc-900 ring-1 ring-rose-500/40">
                <div
                  className="h-full bg-gradient-to-r from-rose-600 via-amber-500 to-yellow-300 transition-all"
                  style={{ width: `${hud.bossHpPct}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Playable 60FPS Canvas Stage */}
        <div className="relative flex flex-1 items-center justify-center bg-black p-1.5">
          <canvas
            ref={canvasRef}
            data-testid="bullet-hell-canvas"
            className="aspect-[3/4] max-h-[54vh] w-auto max-w-full touch-none rounded-2xl border border-purple-800/60 shadow-inner"
          />

          {/* LEVEL-UP CLASS-EXCLUSIVE 3-CARD DRAFT OVERLAY */}
          {hud.status === 'levelup' && powerUpChoices.length > 0 && (
            <div
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/88 p-3 backdrop-blur-xs"
              data-testid="bullet-hell-levelup-overlay"
            >
              <div className="mb-2 text-center">
                <div className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                  {t('bulletHellLevelUpTitle', lang)} · LV {hud.level}
                </div>
                <div className="text-xs font-semibold text-purple-200">
                  {t('bulletHellChooseCardHint', lang)} ({l(archSpec.name, lang)})
                </div>
              </div>
              <div className="w-full max-w-[340px] space-y-2">
                {powerUpChoices.map((card) => {
                  const curRank = hud.ranks[card.id] ?? 0;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      data-testid={`class-card-${card.id}`}
                      onClick={() => selectCardRef.current?.(card.id)}
                      className="flex w-full items-start gap-2.5 rounded-2xl border border-purple-500/70 bg-gradient-to-r from-zinc-900 via-purple-950/60 to-zinc-900 p-2.5 text-left transition hover:border-amber-400 active:scale-[0.98]"
                    >
                      <span
                        className="mt-0.5 shrink-0 rounded-lg px-1.5 py-0.5 text-[9px] font-black text-slate-950"
                        style={{ backgroundColor: card.accentColor }}
                      >
                        {l(card.badgeText, lang)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-extrabold text-white">
                            {l(card.name, lang)}
                          </span>
                          <span className="font-mono-nums text-[10px] font-bold text-amber-300">
                            Lv {curRank + 1}/{card.maxRank}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[10px] leading-snug text-zinc-300">
                          {l(card.description, lang)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* VICTORY / DEFEAT / RETREAT RESOLUTION OVERLAY */}
          {(hud.status === 'victory' || hud.status === 'defeat' || hud.status === 'retreat') && (
            <div
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/85 p-5 text-center backdrop-blur-xs"
              data-testid="bullet-hell-outcome-overlay"
            >
              <ActionLogo
                name={
                  hud.status === 'victory'
                    ? isDestroyHumanity
                      ? 'apotheosis'
                      : 'bulletHell'
                    : 'containmentBreakout'
                }
                size={52}
              />
              <h3
                className={`mt-2.5 text-lg font-black ${
                  hud.status === 'victory'
                    ? 'text-amber-300'
                    : hud.status === 'retreat'
                    ? 'text-sky-300'
                    : 'text-rose-400'
                }`}
              >
                {hud.status === 'victory'
                  ? t('bulletHellVictoryTitle', lang)
                  : hud.status === 'retreat'
                  ? t('bulletHellRetreatTitle', lang)
                  : t('bulletHellDefeatTitle', lang)}
              </h3>
              <p className="mt-1 text-xs text-zinc-300">
                {lang === 'vi'
                  ? `Đã hạ: ${hud.kills} · Né sát đạn: ${hud.grazes} · Cấp tiến hóa: ${hud.level}`
                  : `Eliminated: ${hud.kills} · Grazes: ${hud.grazes} · Combat Lv: ${hud.level}`}
              </p>
              <button
                type="button"
                data-testid="bullet-hell-finish-btn"
                onClick={() =>
                  onFinish(hud.status === 'victory' ? 'victory' : hud.status === 'retreat' ? 'retreat' : 'defeat', {
                    manualClear: true,
                    sanitySpent: hud.sanitySpent,
                    grazes: hud.grazes,
                  })
                }
                className="mt-4 w-full max-w-[240px] rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 px-4 py-2.5 text-xs font-black uppercase tracking-wider text-slate-950 shadow-lg hover:brightness-110"
              >
                {t('continueBtn', lang)}
              </button>
            </div>
          )}
        </div>

        {/* Bottom Class Active Ability Bar */}
        <div className="flex items-center gap-2 border-t border-zinc-800 bg-zinc-950 px-3.5 py-2.5">
          <div className="min-w-0 flex-1 text-[10px] text-zinc-400">
            <div className="truncate font-bold text-purple-200">
              {l(classKit.activeTitle, lang)}
            </div>
            <div className="truncate">
              {lang === 'vi'
                ? 'Kéo chạm / WASD để né · Space kích hoạt kỹ năng'
                : 'Drag / WASD to dodge · Space for Active'}
            </div>
          </div>
          <button
            type="button"
            disabled={hud.status !== 'playing' || (hud.activeChargePct < 100 && hud.sanityRemaining < 5)}
            onClick={() => activeAbilityTriggerRef.current?.()}
            data-testid="bullet-hell-active-btn"
            className={`shrink-0 rounded-xl px-3 py-2 text-[11px] font-black transition active:scale-95 disabled:opacity-40 ${
              hud.activeChargePct >= 100
                ? 'bg-gradient-to-r from-amber-400 to-rose-500 text-slate-950 shadow-md'
                : 'border border-purple-600/60 bg-purple-950/70 text-purple-200'
            }`}
          >
            {hud.activeChargePct >= 100
              ? l(classKit.activeTitle, lang)
              : `${hud.activeChargePct}% (-5 ${t('statSanity', lang)})`}
          </button>
        </div>
      </div>
    </div>
  );
};
