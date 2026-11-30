import React, { useCallback, useEffect, useRef, useState } from 'react';
import { l, t } from '../data/i18n';
import {
  getMartialDisciplineSpec,
  getNextTournamentTier,
  getTournamentTierSpec,
  INTER_ROUND_HEAL_RATIO,
} from '../data/martialArts';
import {
  ensureMartialArtsProfile,
  getPrimaryDisciplineForVisuals,
  MARTIAL_GUARD_COOLDOWN_MS,
} from '../game/martialArtsEngine';
import { evaluateVovinamStrike, VOVINAM_DUEL_SPEC } from '../game/minigames';
import type { Currency, Language, LifeState, LocalizedText, TournamentTierId } from '../types';
import { formatCurrency } from '../utils/format';
import { soundEngine } from '../utils/sound';
import { ActionLogo } from './ActionIcons';

export interface PreTournamentCampBoost {
  hpGain: number;
  atkGain: number;
  promotedBelts: LocalizedText[];
}

interface MartialArtsTournamentModalProps {
  life: LifeState;
  tier: TournamentTierId;
  lang: Language;
  currency: Currency;
  campBoost?: PreTournamentCampBoost | null;
  onCompleteRun: (tier: TournamentTierId, won: boolean, roundsCleared: number) => void;
  onAcceptQualification: (nextTier: TournamentTierId) => void;
  onClose: () => void;
}

type ModalPhase = 'briefing' | 'combat' | 'round_cleared' | 'victory' | 'defeat';

const MartialFighterSvg: React.FC<{
  facing: 'right' | 'left';
  uniformColor: string;
  trimColor: string;
  lunging: boolean;
  hurt: boolean;
  guarding?: boolean;
}> = ({ facing, uniformColor, trimColor, lunging, hurt, guarding }) => {
  const flip = facing === 'left' ? 'scale(-1, 1)' : 'scale(1, 1)';
  const shift = lunging
    ? facing === 'right'
      ? 'translateX(22px) scale(1.04)'
      : 'translateX(-22px) scale(1.04)'
    : hurt
    ? facing === 'right'
      ? 'translateX(-10px) rotate(-7deg)'
      : 'translateX(10px) rotate(7deg)'
    : 'translateX(0px)';
  return (
    <div
      className={`relative transition-transform duration-150 ${
        hurt ? 'drop-shadow-[0_0_12px_rgba(244,63,94,0.85)]' : ''
      }`}
      style={{ transform: shift }}
    >
      <svg
        viewBox="0 0 88 96"
        className="w-24 h-24 sm:w-28 sm:h-28 mx-auto drop-shadow-md"
        style={{ transform: flip }}
        aria-hidden="true"
      >
        <ellipse cx="44" cy="88" rx="22" ry="5" fill="rgba(15,23,42,0.45)" />
        {guarding && (
          <path
            d="M54 22 C66 32 66 58 54 70"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.85"
          />
        )}
        {/* Back leg */}
        <path
          d="M36 62 L24 83"
          stroke={uniformColor}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Front leg */}
        <path
          d="M50 62 L62 83"
          stroke={uniformColor}
          strokeWidth="10"
          strokeLinecap="round"
        />
        <ellipse cx="23" cy="85" rx="5.5" ry="3" fill="#FDE68A" />
        <ellipse cx="63" cy="85" rx="5.5" ry="3" fill="#FDE68A" />
        {/* Torso Uniform */}
        <path
          d="M28 32 L58 32 L54 64 L32 64 Z"
          fill={uniformColor}
          stroke="#CBD5E1"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M37 32 L44 46 L51 32"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Belt */}
        <rect x="30" y="53" width="26" height="5" rx="1.5" fill={trimColor} />
        <path
          d="M45 58 L41 68 M48 58 L53 67"
          stroke={trimColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Rear guard arm */}
        <path
          d="M32 37 L22 47 L30 51"
          stroke={uniformColor}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Striking arm */}
        <path
          d={lunging ? 'M54 37 L74 37' : guarding ? 'M54 37 L58 29 L62 43' : 'M54 37 L65 45 L58 49'}
          stroke={uniformColor}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle
          cx={lunging ? 76 : guarding ? 62 : 58}
          cy={lunging ? 37 : guarding ? 43 : 49}
          r="4.2"
          fill="#FDE68A"
        />
        {/* Head */}
        <circle cx="44" cy="19" r="10.5" fill="#FDE68A" stroke="#78350F" strokeWidth="1" />
        <path d="M34 17 C35 8 53 8 54 17 C50 13 38 13 34 17 Z" fill="#0F172A" />
        <rect x="34" y="15" width="20" height="2.6" rx="1" fill={trimColor} />
        <circle cx="48" cy="19.5" r="1.4" fill="#0F172A" />
      </svg>
    </div>
  );
};

export const MartialArtsTournamentModal: React.FC<MartialArtsTournamentModalProps> = ({
  life,
  tier,
  lang,
  currency,
  campBoost = null,
  onCompleteRun,
  onAcceptQualification,
  onClose,
}) => {
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;
  const profile = ensureMartialArtsProfile(life);
  const tierSpec = getTournamentTierSpec(tier);
  const nextTier = getNextTournamentTier(tier);
  const nextTierSpec = nextTier ? getTournamentTierSpec(nextTier) : null;
  const primaryDiscipline = getMartialDisciplineSpec(getPrimaryDisciplineForVisuals(life));

  const playerMaxHp = profile.combatMaxHp;
  const playerAtk = profile.combatAttack;

  const [phase, setPhase] = useState<ModalPhase>('briefing');
  const [roundIdx, setRoundIdx] = useState<0 | 1 | 2>(0);
  const currentEnemy = tierSpec.opponents[roundIdx];
  const enemyDiscipline = getMartialDisciplineSpec(currentEnemy.disciplineId);

  const [playerHp, setPlayerHp] = useState<number>(playerMaxHp);
  const [enemyHp, setEnemyHp] = useState<number>(currentEnemy.hp);
  const [stamina, setStamina] = useState<number>(60);
  const [guardActive, setGuardActive] = useState<boolean>(false);
  const [guardCooldownMs, setGuardCooldownMs] = useState<number>(0);
  const [marker, setMarker] = useState<number>(12);
  const [enemyAttackProgress, setEnemyAttackProgress] = useState<number>(0);
  const [lastFeedback, setLastFeedback] = useState<{
    text: LocalizedText;
    tone: 'crit' | 'hit' | 'miss' | 'enemy' | 'guard';
  } | null>(null);
  const [impactPop, setImpactPop] = useState<{
    label: string;
    tone: 'crit' | 'hit' | 'enemy' | 'guard';
    key: number;
  } | null>(null);
  const [playerLunging, setPlayerLunging] = useState(false);
  const [enemyLunging, setEnemyLunging] = useState(false);
  const [playerHurt, setPlayerHurt] = useState(false);
  const [enemyHurt, setEnemyHurt] = useState(false);
  const [lastHealAmount, setLastHealAmount] = useState<number>(0);

  const markerRef = useRef<number>(12);
  const dirRef = useRef<1 | -1>(1);
  const combatEndedRef = useRef<boolean>(false);
  const enemyAtkTimerRef = useRef<number>(0);
  const guardActiveRef = useRef<boolean>(false);
  const guardCooldownRef = useRef<number>(0);
  const playerHpRef = useRef<number>(playerMaxHp);
  const enemyHpRef = useRef<number>(currentEnemy.hp);
  const resolvedCallbackFiredRef = useRef<boolean>(false);
  const impactTimerRef = useRef<number | null>(null);

  const triggerImpactPop = useCallback(
    (label: string, tone: 'crit' | 'hit' | 'enemy' | 'guard') => {
      setImpactPop({ label, tone, key: Date.now() + Math.random() });
      if (impactTimerRef.current !== null) {
        window.clearTimeout(impactTimerRef.current);
      }
      impactTimerRef.current = window.setTimeout(() => {
        setImpactPop(null);
      }, 420);
    },
    []
  );

  const enemyLungeTimerRef = useRef<number | null>(null);
  const enemyHurtTimerRef = useRef<number | null>(null);
  const playerHurtTimerRef = useRef<number | null>(null);
  const playerLungeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (impactTimerRef.current !== null) {
        window.clearTimeout(impactTimerRef.current);
      }
      if (enemyLungeTimerRef.current !== null) {
        window.clearTimeout(enemyLungeTimerRef.current);
      }
      if (enemyHurtTimerRef.current !== null) {
        window.clearTimeout(enemyHurtTimerRef.current);
      }
      if (playerHurtTimerRef.current !== null) {
        window.clearTimeout(playerHurtTimerRef.current);
      }
      if (playerLungeTimerRef.current !== null) {
        window.clearTimeout(playerLungeTimerRef.current);
      }
    };
  }, []);

  const enemyIntervalMs = Math.max(2100, 2950 - tierSpec.tierNumber * 140 - roundIdx * 110);
  const markerSpeedPerSec =
    VOVINAM_DUEL_SPEC.speedPctPerSec + (tierSpec.tierNumber - 1) * 14 + roundIdx * 8;

  useEffect(() => {
    guardActiveRef.current = guardActive;
  }, [guardActive]);

  const finishTournamentOnce = useCallback(
    (won: boolean, roundsCleared: number) => {
      if (resolvedCallbackFiredRef.current) return;
      resolvedCallbackFiredRef.current = true;
      onCompleteRun(tier, won, roundsCleared);
    },
    [onCompleteRun, tier]
  );

  const startRound = useCallback(
    (nextRoundIndex: 0 | 1 | 2, carryHp: number) => {
      const opp = tierSpec.opponents[nextRoundIndex];
      combatEndedRef.current = false;
      enemyAtkTimerRef.current = 0;
      markerRef.current = 12;
      dirRef.current = 1;
      playerHpRef.current = carryHp;
      enemyHpRef.current = opp.hp;
      guardActiveRef.current = false;
      guardCooldownRef.current = 0;

      setRoundIdx(nextRoundIndex);
      setPlayerHp(carryHp);
      setEnemyHp(opp.hp);
      setStamina((prev) => Math.min(100, Math.max(55, prev + 25)));
      setGuardActive(false);
      setGuardCooldownMs(0);
      setImpactPop(null);
      setMarker(12);
      setEnemyAttackProgress(0);
      setLastFeedback(null);
      setPhase('combat');
    },
    [tierSpec.opponents]
  );

  const handleStartTournament = () => {
    soundEngine.playClick();
    startRound(0, playerMaxHp);
  };

  // Real-time combat animation loop (timing bar + enemy strike cadence)
  useEffect(() => {
    if (phase !== 'combat') return;
    let raf = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      if (combatEndedRef.current) return;
      const dtMs = Math.min(60, now - lastTs);
      lastTs = now;
      const dtSec = dtMs / 1000;

      // Sweep timing cursor
      let nextPos = markerRef.current + dirRef.current * markerSpeedPerSec * dtSec;
      if (nextPos >= 100) {
        nextPos = 100 - (nextPos - 100);
        dirRef.current = -1;
      } else if (nextPos <= 0) {
        nextPos = -nextPos;
        dirRef.current = 1;
      }
      markerRef.current = Math.max(0, Math.min(100, nextPos));
      setMarker(markerRef.current);

      // Tick 3-second Guard & Counter cooldown
      if (guardCooldownRef.current > 0) {
        guardCooldownRef.current = Math.max(0, guardCooldownRef.current - dtMs);
        setGuardCooldownMs(guardCooldownRef.current);
      }

      // Advance opponent strike cooldown
      enemyAtkTimerRef.current += dtMs;
      const pct = Math.min(100, (enemyAtkTimerRef.current / enemyIntervalMs) * 100);
      setEnemyAttackProgress(pct);

      if (enemyAtkTimerRef.current >= enemyIntervalMs) {
        enemyAtkTimerRef.current = 0;
        setEnemyAttackProgress(0);
        setEnemyLunging(true);
        if (enemyLungeTimerRef.current !== null) window.clearTimeout(enemyLungeTimerRef.current);
        enemyLungeTimerRef.current = window.setTimeout(() => {
          setEnemyLunging(false);
          enemyLungeTimerRef.current = null;
        }, 180);

        const rawEnemyDmg = currentEnemy.atk;
        const wasGuarding = guardActiveRef.current;

        if (wasGuarding) {
          guardActiveRef.current = false;
          setGuardActive(false);
          const reducedDmg = Math.max(1, Math.round(rawEnemyDmg * 0.35));
          const counterDmg = Math.max(4, Math.round(playerAtk * 0.65));
          const nextPHp = Math.max(0, playerHpRef.current - reducedDmg);
          const nextEHp = Math.max(0, enemyHpRef.current - counterDmg);
          playerHpRef.current = nextPHp;
          enemyHpRef.current = nextEHp;
          setPlayerHp(nextPHp);
          setEnemyHp(nextEHp);
          setStamina((s) => Math.min(100, s + 25));
          setEnemyHurt(true);
          if (enemyHurtTimerRef.current !== null) window.clearTimeout(enemyHurtTimerRef.current);
          enemyHurtTimerRef.current = window.setTimeout(() => {
            setEnemyHurt(false);
            enemyHurtTimerRef.current = null;
          }, 180);
          triggerImpactPop(`COUNTER -${counterDmg}`, 'guard');
          soundEngine.playPositive();
          setLastFeedback({
            text: {
              en: `GUARD & COUNTER! Blocked 65% (-${reducedDmg} HP) & countered for ${counterDmg} DMG!`,
              vi: `THỦ THẾ & PHẢN ĐÒN! Giảm 65% (-${reducedDmg} HP) & phản công ${counterDmg} ST!`,
            },
            tone: 'guard',
          });

          if (nextPHp <= 0) {
            combatEndedRef.current = true;
            soundEngine.playNegative();
            finishTournamentOnce(false, roundIdx);
            setPhase('defeat');
            return;
          }
          if (nextEHp <= 0) {
            combatEndedRef.current = true;
            soundEngine.playEscapeVictory();
            if (roundIdx < 2) {
              const healAmt = Math.round(playerMaxHp * INTER_ROUND_HEAL_RATIO);
              const restoredHp = Math.min(playerMaxHp, nextPHp + healAmt);
              playerHpRef.current = restoredHp;
              setPlayerHp(restoredHp);
              setLastHealAmount(restoredHp - nextPHp);
              setPhase('round_cleared');
            } else {
              finishTournamentOnce(true, 3);
              setPhase('victory');
            }
            return;
          }
        } else {
          const nextPHp = Math.max(0, playerHpRef.current - rawEnemyDmg);
          playerHpRef.current = nextPHp;
          setPlayerHp(nextPHp);
          setPlayerHurt(true);
          if (playerHurtTimerRef.current !== null) window.clearTimeout(playerHurtTimerRef.current);
          playerHurtTimerRef.current = window.setTimeout(() => {
            setPlayerHurt(false);
            playerHurtTimerRef.current = null;
          }, 200);
          triggerImpactPop(`-${rawEnemyDmg} HP`, 'enemy');
          soundEngine.playNegative();
          setLastFeedback({
            text: {
              en: `${currentEnemy.name.en} landed a clean hit (-${rawEnemyDmg} HP)!`,
              vi: `${currentEnemy.name.vi} ra đòn trúng bạn (-${rawEnemyDmg} HP)!`,
            },
            tone: 'enemy',
          });
          if (nextPHp <= 0) {
            combatEndedRef.current = true;
            finishTournamentOnce(false, roundIdx);
            setPhase('defeat');
            return;
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [
    phase,
    currentEnemy.atk,
    currentEnemy.name.en,
    currentEnemy.name.vi,
    enemyIntervalMs,
    finishTournamentOnce,
    markerSpeedPerSec,
    playerAtk,
    playerMaxHp,
    roundIdx,
    triggerImpactPop,
  ]);

  const executePlayerStrike = (heavy: boolean) => {
    if (phase !== 'combat' || combatEndedRef.current) return;
    if (heavy && stamina < 40) return;

    const quality = evaluateVovinamStrike(markerRef.current);
    setPlayerLunging(true);
    if (playerLungeTimerRef.current !== null) window.clearTimeout(playerLungeTimerRef.current);
    playerLungeTimerRef.current = window.setTimeout(() => {
      setPlayerLunging(false);
      playerLungeTimerRef.current = null;
    }, 180);

    if (heavy) {
      setStamina((s) => Math.max(0, s - 40));
    }

    if (quality === 'miss') {
      soundEngine.playNegative();
      setLastFeedback({
        text: {
          en: heavy ? 'Heavy Technique whiffed — 0 DMG!' : 'Quick Strike whiffed — 0 DMG!',
          vi: heavy ? 'Tuyệt kỹ đánh hụt — 0 ST!' : 'Đòn nhanh đánh hụt — 0 ST!',
        },
        tone: 'miss',
      });
      return;
    }

    const heavyMult = heavy ? 1.65 : 1.0;
    const critMult = quality === 'crit' ? 1.5 : 1.0;
    const dmg = Math.max(1, Math.round(playerAtk * heavyMult * critMult));
    const nextEHp = Math.max(0, enemyHpRef.current - dmg);
    enemyHpRef.current = nextEHp;
    setEnemyHp(nextEHp);
    if (!heavy) {
      setStamina((s) => Math.min(100, s + 15));
    }
    setEnemyHurt(true);
    if (enemyHurtTimerRef.current !== null) window.clearTimeout(enemyHurtTimerRef.current);
    enemyHurtTimerRef.current = window.setTimeout(() => {
      setEnemyHurt(false);
      enemyHurtTimerRef.current = null;
    }, 180);

    if (quality === 'crit') {
      soundEngine.playEscapeVictory();
      triggerImpactPop(`CRIT -${dmg}!`, 'crit');
      setLastFeedback({
        text: {
          en: heavy
            ? `CRITICAL ${primaryDiscipline.techniqueName.en.toUpperCase()}! ${dmg} DMG!`
            : `CRITICAL STRIKE +50%! ${dmg} DMG!`,
          vi: heavy
            ? `CHÍ MẠNG ${primaryDiscipline.techniqueName.vi.toUpperCase()}! ${dmg} ST!`
            : `ĐÒN CHÍ MẠNG +50%! ${dmg} ST!`,
        },
        tone: 'crit',
      });
    } else {
      soundEngine.playPositive();
      triggerImpactPop(`-${dmg}`, 'hit');
      setLastFeedback({
        text: {
          en: heavy
            ? `${primaryDiscipline.techniqueName.en} landed! ${dmg} DMG!`
            : `Clean Strike landed! ${dmg} DMG!`,
          vi: heavy
            ? `Trúng ${primaryDiscipline.techniqueName.vi}! ${dmg} ST!`
            : `Đòn đánh chính xác! ${dmg} ST!`,
        },
        tone: 'hit',
      });
    }

    if (nextEHp <= 0) {
      combatEndedRef.current = true;
      soundEngine.playEscapeVictory();
      if (roundIdx < 2) {
        const currentPHp = playerHpRef.current;
        const healAmt = Math.round(playerMaxHp * INTER_ROUND_HEAL_RATIO);
        const restoredHp = Math.min(playerMaxHp, currentPHp + healAmt);
        playerHpRef.current = restoredHp;
        setPlayerHp(restoredHp);
        setLastHealAmount(restoredHp - currentPHp);
        setPhase('round_cleared');
      } else {
        finishTournamentOnce(true, 3);
        setPhase('victory');
      }
    }
  };

  const activateGuard = () => {
    if (
      phase !== 'combat' ||
      combatEndedRef.current ||
      guardActive ||
      guardCooldownRef.current > 0
    ) {
      return;
    }
    soundEngine.playClick();
    guardActiveRef.current = true;
    guardCooldownRef.current = MARTIAL_GUARD_COOLDOWN_MS;
    setGuardActive(true);
    setGuardCooldownMs(MARTIAL_GUARD_COOLDOWN_MS);
    setLastFeedback({
      text: {
        en: 'Guard stance set — bracing to counter the next incoming strike! (3s cooldown)',
        vi: 'Đã vào thế thủ — sẵn sàng đỡ đòn và phản công! (Hồi chiêu 3 giây)',
      },
      tone: 'guard',
    });
  };

  const greenLeft = VOVINAM_DUEL_SPEC.zoneStart;
  const greenWidth = VOVINAM_DUEL_SPEC.zoneWidth;
  const redLeft = VOVINAM_DUEL_SPEC.critStart;
  const redWidth = VOVINAM_DUEL_SPEC.critWidth;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      data-testid="martial-tournament-modal"
    >
      <div className="w-full max-w-[460px] rounded-3xl border border-slate-700 bg-slate-900 text-white shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="px-4 py-3 bg-gradient-to-r from-slate-950 via-blue-950/80 to-slate-950 border-b border-slate-800 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <ActionLogo name={tierSpec.icon} size={40} />
            <div className="min-w-0">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300 truncate">
                {l(tierSpec.arenaLabel, lang)} · {t('maManualOnlyBadge', lang)}
              </div>
              <h3 className="text-sm font-black text-white truncate">{l(tierSpec.name, lang)}</h3>
            </div>
          </div>
          {phase === 'briefing' && (
            <button
              type="button"
              onClick={onClose}
              data-testid="martial-briefing-close-btn"
              className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-bold text-slate-300 hover:bg-slate-800 shrink-0"
            >
              ✕
            </button>
          )}
        </div>

        {/* PHASE 1: MANDATORY HOW-TO-PLAY BRIEFING SCREEN */}
        {phase === 'briefing' && (
          <div className="p-4 space-y-3.5" data-testid="martial-howtoplay-screen">
            {campBoost && (
              <div
                data-testid="martial-camp-boost-banner"
                className="rounded-2xl border border-emerald-400/60 bg-gradient-to-r from-emerald-950/90 via-teal-950/80 to-emerald-950/90 px-3.5 py-2.5 shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wide text-emerald-300">
                    {t('maCampBoostAppliedTitle', lang)}
                  </span>
                  <span className="text-xs font-black font-mono-nums text-white bg-emerald-600/80 px-2 py-0.5 rounded-lg">
                    +{campBoost.hpGain} HP · +{campBoost.atkGain.toFixed(1)} ATK
                  </span>
                </div>
                {campBoost.promotedBelts.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {campBoost.promotedBelts.map((belt, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-extrabold text-amber-200 bg-amber-950/70 border border-amber-400/50 rounded-md px-2 py-0.5"
                      >
                        ★ {l(belt, lang)}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center justify-between gap-2 rounded-2xl border border-amber-500/35 bg-amber-950/25 px-3 py-2">
              <span className="text-xs font-black text-amber-200">
                {t('maHowToPlayTitle', lang)}
              </span>
              <span className="text-xs font-black font-mono-nums text-emerald-300">
                {t('maPrizePoolLabel', lang)}: {formatCurrency(tierSpec.prizeUsd, displayCurrency, lang)}
              </span>
            </div>

            {/* 3-Opponent Gauntlet Preview */}
            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-3 space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                {t('maBriefingGauntletTitle', lang)}
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {t('maBriefingGauntletDesc', lang)}
              </p>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {tierSpec.opponents.map((opp) => (
                  <div
                    key={opp.round}
                    className={`rounded-xl border p-2 text-center ${
                      opp.round === 3
                        ? 'border-amber-500/50 bg-amber-950/30'
                        : 'border-slate-700/80 bg-slate-900/80'
                    }`}
                  >
                    <div className="text-[9px] font-extrabold uppercase text-slate-400">
                      {t('maRoundLabel', lang)} {opp.round}
                    </div>
                    <div className="text-[11px] font-black text-white truncate mt-0.5">
                      {l(opp.name, lang)}
                    </div>
                    <div className="text-[10px] font-bold font-mono-nums text-rose-300 mt-0.5">
                      {opp.hp} HP · {opp.atk} ATK
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Combat Controls Guide */}
            <div className="rounded-2xl border border-slate-700/80 bg-slate-950/75 p-3 space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                {t('maBriefingControlsTitle', lang)}
              </div>
              <ul className="space-y-1.5 text-[11px] text-slate-200 leading-snug">
                <li>• {t('maBriefingQuickStrike', lang)}</li>
                <li>• {t('maBriefingHeavyTech', lang)}</li>
                <li>• {t('maBriefingGuardCounter', lang)}</li>
                <li>• {t('maBriefingCarryover', lang)}</li>
              </ul>
            </div>

            {/* Fighter Readiness Comparison */}
            <div className="rounded-2xl border border-blue-500/35 bg-blue-950/30 p-3">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-blue-200 mb-2">
                {t('maBriefingStatCompareTitle', lang)}
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-slate-950/70 border border-blue-500/40 p-2">
                  <div className="text-[10px] font-bold text-blue-300">
                    {t('maYourCombatStatsLabel', lang)}
                  </div>
                  <div className="text-xs font-black font-mono-nums text-white mt-0.5">
                    {playerMaxHp} HP
                  </div>
                  <div className="text-[11px] font-extrabold font-mono-nums text-emerald-300">
                    {playerAtk} ATK
                  </div>
                </div>
                <div className="rounded-xl bg-slate-950/70 border border-slate-700 p-2">
                  <div className="text-[10px] font-bold text-slate-300">
                    {t('maRound1BaselineLabel', lang)}
                  </div>
                  <div className="text-xs font-black font-mono-nums text-white mt-0.5">
                    {tierSpec.opponents[0].hp} HP
                  </div>
                  <div className="text-[11px] font-extrabold font-mono-nums text-amber-300">
                    {tierSpec.opponents[0].atk} ATK
                  </div>
                </div>
                <div className="rounded-xl bg-slate-950/70 border border-rose-500/40 p-2">
                  <div className="text-[10px] font-bold text-rose-300">
                    {t('maTierBossLabel', lang)}
                  </div>
                  <div className="text-xs font-black font-mono-nums text-white mt-0.5">
                    {tierSpec.opponents[2].hp} HP
                  </div>
                  <div className="text-[11px] font-extrabold font-mono-nums text-rose-400">
                    {tierSpec.opponents[2].atk} ATK
                  </div>
                </div>
              </div>
            </div>

            {/* Single Prominent Start Button Below Instructions (Zero Auto-Resolve) */}
            <button
              type="button"
              onClick={handleStartTournament}
              data-testid="martial-start-tournament-btn"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500 hover:from-blue-500 hover:to-amber-400 text-white text-sm font-black tracking-wide shadow-lg active:scale-[0.98] transition"
            >
              {t('maStartTournamentBtn', lang)}
            </button>
          </div>
        )}

        {/* PHASE 2: INTERACTIVE 3-OPPONENT GAUNTLET COMBAT */}
        {phase === 'combat' && (
          <div className="p-4 space-y-3" data-testid="martial-combat-arena">
            {/* Round Progress Bar */}
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                {[0, 1, 2].map((idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-black border ${
                      idx < roundIdx
                        ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300'
                        : idx === roundIdx
                        ? 'bg-amber-500 border-amber-300 text-slate-950'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    R{idx + 1}
                  </span>
                ))}
              </div>
              <span className="text-[11px] font-bold text-slate-300 truncate">
                {t('maRoundLabel', lang)} {roundIdx + 1}/3 · {l(currentEnemy.title, lang)}
              </span>
            </div>

            {/* HP & Stamina HUD */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-blue-500/40 bg-blue-950/40 p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-extrabold text-blue-200">
                  <span className="truncate">{life.name}</span>
                  <span className="font-mono-nums" data-testid="martial-player-hp">
                    {playerHp}/{playerMaxHp} HP
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-150"
                    style={{ width: `${Math.max(0, Math.min(100, (playerHp / playerMaxHp) * 100))}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[9px] font-bold text-sky-300">
                  <span>{t('maStaminaLabel', lang)}</span>
                  <span className="font-mono-nums">{stamina}/100</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-sky-400 transition-all duration-150"
                    style={{ width: `${stamina}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-rose-500/40 bg-rose-950/35 p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-extrabold text-rose-200">
                  <span className="truncate">{l(currentEnemy.name, lang)}</span>
                  <span className="font-mono-nums" data-testid="martial-enemy-hp">
                    {enemyHp}/{currentEnemy.hp} HP
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-rose-500 transition-all duration-150"
                    style={{
                      width: `${Math.max(0, Math.min(100, (enemyHp / currentEnemy.hp) * 100))}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[9px] font-bold text-amber-300">
                  <span>{t('vovinamEnemyAttackLabel', lang)}</span>
                  <span className="font-mono-nums">{currentEnemy.atk} ATK</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-amber-400"
                    style={{ width: `${enemyAttackProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Close-Quarters Arena Stage */}
            <div
              data-testid="martial-arena-stage"
              className="relative rounded-2xl border border-blue-500/30 bg-gradient-to-b from-slate-950 via-blue-950/40 to-slate-950 px-3 py-3 overflow-hidden"
            >
              {/* Ring Mat Ellipse */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[68px] -translate-x-1/2 w-56 h-12 rounded-full border border-blue-400/25 bg-blue-900/20"
              />

              {/* Tightly Paired Face-to-Face Fighters */}
              <div className="relative flex items-end justify-center -space-x-7 pt-1 pb-0.5 min-h-[112px]">
                <div className="relative z-10" data-testid="martial-player-fighter">
                  <MartialFighterSvg
                    facing="right"
                    uniformColor={primaryDiscipline.uniformPrimaryHex}
                    trimColor={primaryDiscipline.uniformTrimHex}
                    lunging={playerLunging}
                    hurt={playerHurt}
                    guarding={guardActive}
                  />
                </div>
                <div className="relative z-10" data-testid="martial-enemy-fighter">
                  <MartialFighterSvg
                    facing="left"
                    uniformColor={enemyDiscipline.uniformPrimaryHex}
                    trimColor={enemyDiscipline.uniformTrimHex}
                    lunging={enemyLunging}
                    hurt={enemyHurt}
                  />
                </div>

                {/* Center Impact Clash Spark & Damage Popup */}
                {impactPop && (
                  <div
                    key={impactPop.key}
                    data-testid="martial-impact-pop"
                    className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 z-20 flex flex-col items-center"
                  >
                    <span
                      className={`px-2 py-0.5 rounded-lg text-[11px] font-black font-mono-nums shadow-lg border ${
                        impactPop.tone === 'crit'
                          ? 'bg-red-600 text-amber-200 border-amber-300'
                          : impactPop.tone === 'guard'
                          ? 'bg-sky-600 text-white border-sky-200'
                          : impactPop.tone === 'enemy'
                          ? 'bg-rose-700 text-white border-rose-300'
                          : 'bg-emerald-600 text-white border-emerald-200'
                      }`}
                    >
                      {impactPop.label}
                    </span>
                    <svg viewBox="0 0 36 36" className="w-8 h-8 -mt-0.5 drop-shadow" aria-hidden="true">
                      <polygon
                        points="18,2 22,13 34,13 24,20 28,32 18,25 8,32 12,20 2,13 14,13"
                        fill={
                          impactPop.tone === 'crit'
                            ? '#FACC15'
                            : impactPop.tone === 'guard'
                            ? '#38BDF8'
                            : impactPop.tone === 'enemy'
                            ? '#FB7185'
                            : '#34D399'
                        }
                        opacity="0.9"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Discipline Labels */}
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/70 text-center">
                <div className="text-[10px] font-extrabold text-blue-200 truncate">
                  {l(primaryDiscipline.name, lang)} ({playerAtk} ATK)
                </div>
                <div className="text-[10px] font-extrabold text-rose-200 truncate">
                  {l(enemyDiscipline.name, lang)} ({currentEnemy.atk} ATK)
                </div>
              </div>

              {guardActive && (
                <div className="mt-2 rounded-lg border border-sky-400/60 bg-sky-950/80 px-2.5 py-1 text-center text-[10px] font-black text-sky-200">
                  {t('maGuardActiveLabel', lang)}
                </div>
              )}

              {lastFeedback && (
                <div
                  className={`mt-2 rounded-lg px-2.5 py-1 text-center text-[11px] font-black ${
                    lastFeedback.tone === 'crit'
                      ? 'bg-red-950/85 text-amber-300 border border-red-500/70'
                      : lastFeedback.tone === 'hit'
                      ? 'bg-emerald-950/85 text-emerald-300 border border-emerald-500/60'
                      : lastFeedback.tone === 'guard'
                      ? 'bg-sky-950/85 text-sky-200 border border-sky-400/60'
                      : lastFeedback.tone === 'enemy'
                      ? 'bg-rose-950/85 text-rose-200 border border-rose-500/60'
                      : 'bg-slate-800/90 text-slate-300 border border-slate-600/60'
                  }`}
                >
                  {l(lastFeedback.text, lang)}
                </div>
              )}
            </div>

            {/* Timing Bar (Fixed Green Zone + Fixed 30% Center Red Crit Zone) */}
            <div className="space-y-1">
              <div
                className="relative h-8 w-full rounded-xl bg-slate-950 border border-slate-700 overflow-hidden"
                data-testid="martial-timing-bar"
              >
                <div
                  className="absolute top-0 bottom-0 bg-emerald-500/80 border-x border-emerald-300"
                  style={{ left: `${greenLeft}%`, width: `${greenWidth}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 bg-red-600 border-x border-red-200"
                  style={{ left: `${redLeft}%`, width: `${redWidth}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 w-2 bg-white shadow-[0_0_12px_rgba(255,255,255,0.95)]"
                  style={{ left: `calc(${marker}% - 4px)` }}
                />
              </div>
            </div>

            {/* 3 Combat Controls */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => executePlayerStrike(false)}
                data-testid="martial-quick-strike-btn"
                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black active:scale-95 transition"
              >
                {t('maQuickStrikeBtn', lang)}
              </button>
              <button
                type="button"
                disabled={stamina < 40}
                onClick={() => executePlayerStrike(true)}
                data-testid="martial-heavy-strike-btn"
                className="py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-black disabled:opacity-40 active:scale-95 transition"
              >
                {t('maHeavyStrikeBtn', lang)}
              </button>
            </div>
            <button
              type="button"
              disabled={guardActive || guardCooldownMs > 0}
              onClick={activateGuard}
              data-testid="martial-guard-btn"
              className="relative w-full py-2.5 px-3 rounded-xl border border-sky-400/60 bg-sky-950/70 hover:bg-sky-900/80 text-sky-100 text-xs font-black disabled:opacity-60 active:scale-95 transition overflow-hidden"
            >
              {guardCooldownMs > 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 bg-sky-400/20"
                  style={{
                    width: `${Math.max(
                      0,
                      Math.min(100, ((MARTIAL_GUARD_COOLDOWN_MS - guardCooldownMs) / MARTIAL_GUARD_COOLDOWN_MS) * 100)
                    )}%`,
                  }}
                />
              )}
              <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                <span>{t('maGuardCounterBtn', lang)}</span>
                {guardCooldownMs > 0 && (
                  <span
                    data-testid="martial-guard-cooldown"
                    className="font-mono-nums text-sky-300"
                  >
                    ({(guardCooldownMs / 1000).toFixed(1)}s)
                  </span>
                )}
              </span>
            </button>
          </div>
        )}

        {/* INTER-ROUND TRANSITION (+35% MAX HP RECOVERY) */}
        {phase === 'round_cleared' && (
          <div className="p-5 text-center space-y-4" data-testid="martial-round-cleared-banner">
            <div className="inline-flex items-center justify-center rounded-full bg-emerald-950/70 border border-emerald-500/60 p-3">
              <ActionLogo name={tierSpec.icon} size={52} />
            </div>
            <div>
              <h4 className="text-lg font-black text-emerald-300">
                {t('maRoundClearedTitle', lang)} ({t('maRoundLabel', lang)} {roundIdx + 1}/3)
              </h4>
              <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                {t('maRoundClearedRecovery', lang)}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/30 p-3 text-xs font-bold text-emerald-200 font-mono-nums">
              +{lastHealAmount} HP → {playerHp} / {playerMaxHp} HP
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-950/70 p-3 text-xs">
              <div className="text-[10px] font-bold uppercase text-amber-300">
                {t('maRoundLabel', lang)} {roundIdx + 2} / 3
              </div>
              <div className="font-black text-white mt-0.5">
                {l(tierSpec.opponents[roundIdx + 1].name, lang)} —{' '}
                {l(tierSpec.opponents[roundIdx + 1].title, lang)}
              </div>
              <div className="font-mono-nums text-rose-300 font-bold mt-0.5">
                {tierSpec.opponents[roundIdx + 1].hp} HP · {tierSpec.opponents[roundIdx + 1].atk} ATK
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                startRound((roundIdx + 1) as 1 | 2, playerHpRef.current);
              }}
              data-testid="martial-next-round-btn"
              className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-black transition"
            >
              {t('maNextOpponentBtn', lang)}
            </button>
          </div>
        )}

        {/* PHASE 3A: VICTORY MODAL (TIER 1-3 ACCEPT-ONLY OR TIER 4 GLOBAL CHAMPION) */}
        {phase === 'victory' && (
          <div className="p-5 text-center space-y-4" data-testid="martial-victory-modal">
            <div className="flex justify-center">
              <ActionLogo name={tierSpec.icon} size={64} />
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                {l(tierSpec.name, lang)}
              </div>
              <h4 className="text-xl font-black text-white mt-1">
                {tier === 'global'
                  ? t('maGlobalChampionTitle', lang)
                  : t('maVictoryTitle', lang)}
              </h4>
            </div>

            <div className="rounded-2xl border border-emerald-500/50 bg-emerald-950/40 p-3.5">
              <div className="text-[11px] font-bold text-emerald-200">
                {t('maPrizeAwardedLabel', lang)}
              </div>
              <div className="text-xl font-black font-mono-nums text-emerald-300 mt-0.5">
                +{formatCurrency(tierSpec.prizeUsd, displayCurrency, lang)}
              </div>
            </div>

            {tier !== 'global' && nextTier && nextTierSpec ? (
              <>
                <div className="rounded-2xl border border-amber-400/40 bg-amber-950/30 p-3.5 text-xs text-amber-100 leading-relaxed">
                  {t('maAdvancementNoticePrefix', lang)}{' '}
                  <span className="font-black text-amber-300">
                    {l(nextTierSpec.shortName, lang)}
                  </span>
                  ! {t('maAdvancementNoticeSuffix', lang)}
                </div>
                {/* STRICTLY ONLY ONE BUTTON: Accept / Chấp nhận */}
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playEscapeVictory();
                    onAcceptQualification(nextTier);
                    onClose();
                  }}
                  data-testid="martial-victory-accept-btn"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 text-sm font-black shadow-lg active:scale-[0.98] transition"
                >
                  {t('maAcceptBtn', lang)}
                </button>
              </>
            ) : (
              <>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  {t('maGlobalGloryDesc', lang)}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400 text-amber-200">
                    {l(
                      { en: '+25% Fame & Popularity', vi: '+25% Danh tiếng & Độ phổ biến' },
                      lang
                    )}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-indigo-500/25 border border-indigo-400 text-indigo-200">
                    {t('maGlobalChampionTitle', lang)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  data-testid="martial-global-victory-close-btn"
                  className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-black transition"
                >
                  {t('continueLabel', lang)}
                </button>
              </>
            )}
          </div>
        )}

        {/* PHASE 3B: DEFEAT MODAL (STRICT RESET BACK TO TIER 1 TOWN) */}
        {phase === 'defeat' && (
          <div className="p-5 text-center space-y-4" data-testid="martial-defeat-modal">
            <div className="flex justify-center">
              <ActionLogo name="martialArts" size={56} />
            </div>
            <h4 className="text-lg font-black text-rose-300">{t('maDefeatTitle', lang)}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t('maDefeatResetDesc', lang)}
            </p>
            <button
              type="button"
              onClick={onClose}
              data-testid="martial-defeat-close-btn"
              className="w-full py-3 rounded-2xl bg-slate-700 hover:bg-slate-600 text-white text-sm font-black transition"
            >
              {t('continueLabel', lang)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- NEXT-YEAR AGE-UP TOURNAMENT INVITATION MODAL ---------------- */

interface MartialTournamentInviteModalProps {
  life: LifeState;
  tier: TournamentTierId;
  lang: Language;
  currency: Currency;
  onParticipate: () => void;
  onDecline: () => void;
}

export const MartialTournamentInviteModal: React.FC<MartialTournamentInviteModalProps> = ({
  life,
  tier,
  lang,
  currency,
  onParticipate,
  onDecline,
}) => {
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;
  const tierSpec = getTournamentTierSpec(tier);
  const profile = ensureMartialArtsProfile(life);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3"
      role="dialog"
      aria-modal="true"
      data-testid="martial-invite-modal"
    >
      <div className="w-full max-w-[430px] rounded-3xl border border-amber-400/60 bg-slate-900 text-white shadow-2xl overflow-hidden">
        <div className="px-4 py-3.5 bg-gradient-to-r from-slate-950 via-amber-950/60 to-slate-950 border-b border-amber-500/30 flex items-center gap-3">
          <ActionLogo name={tierSpec.icon} size={46} />
          <div className="min-w-0">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
              {t('maInviteTitle', lang)}
            </div>
            <h3 className="text-base font-black text-white truncate">{l(tierSpec.name, lang)}</h3>
          </div>
        </div>

        <div className="p-4 space-y-3.5">
          <p className="text-xs text-slate-200 leading-relaxed">{t('maInviteDesc', lang)}</p>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-2.5">
              <div className="text-[10px] font-bold text-emerald-300">
                {t('maPrizePoolLabel', lang)}
              </div>
              <div className="text-sm font-black font-mono-nums text-emerald-200 mt-0.5">
                {formatCurrency(tierSpec.prizeUsd, displayCurrency, lang)}
              </div>
            </div>
            <div className="rounded-xl border border-blue-500/40 bg-blue-950/30 p-2.5">
              <div className="text-[10px] font-bold text-blue-300">
                {t('maYourCombatStatsLabel', lang)}
              </div>
              <div className="text-sm font-black font-mono-nums text-white mt-0.5">
                {profile.combatMaxHp} HP · {profile.combatAttack} ATK
              </div>
            </div>
          </div>

          <div
            data-testid="martial-invite-camp-preview"
            className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-3 py-2 text-[11px] text-emerald-200 leading-snug font-medium"
          >
            {t('maTrainAndAcceptCampPreview', lang)}
          </div>

          <div className="rounded-xl border border-rose-500/35 bg-rose-950/25 px-3 py-2 text-[11px] text-rose-200 leading-snug">
            {t('maInviteDeclineWarning', lang)}
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={onDecline}
              data-testid="martial-invite-decline-btn"
              className="py-3 rounded-2xl border border-slate-600 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-black transition"
            >
              {t('maDeclineBtn', lang)}
            </button>
            <button
              type="button"
              onClick={onParticipate}
              data-testid="martial-invite-participate-btn"
              className="py-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 hover:from-emerald-400 hover:to-amber-300 text-slate-950 text-xs font-black shadow-md transition"
            >
              {t('maParticipateBtn', lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
