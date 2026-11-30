import React, { useEffect, useRef, useState } from 'react';
import { DIPLOMACY_CARDS } from '../data/expansionData';
import { t } from '../data/i18n';
import {
  computeTickerRushProfit,
  createDiplomacyTug,
  createVaultHack,
  evaluateContradictionPick,
  evaluateVovinamStrike,
  getContradictionCaseById,
  isAutoResolveAllowedForMinigame,
  playDiplomacyCard,
  submitVaultGuess,
  VOVINAM_DUEL_SPEC,
  type DiplomacyTugState,
  type VaultHackState,
  type VovinamStrikeQuality,
} from '../game/minigames';
import type { ActiveMinigameRequest, Currency, Language } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';
import { EscapeGridMinigame } from './EscapeGridMinigame';

export type MinigameCompletionPayload =
  | { kind: 'escape_grid'; mode: 'prison' | 'containment'; won: boolean }
  | {
      kind: 'vault_hack';
      context: 'syndicate_heist' | 'agency_espionage' | 'insider_hack';
      won: boolean;
    }
  | { kind: 'martial_timing'; won: boolean }
  | { kind: 'ticker_rush'; context: 'market' | 'ipo'; profitUsd: number }
  | { kind: 'courtroom_spotter'; won: boolean }
  | {
      kind: 'diplomacy_tug';
      context: 'peace_treaty' | 'hostile_takeover' | 'command_review';
      targetId?: string;
      won: boolean;
    };

interface MinigameModalProps {
  request: ActiveMinigameRequest;
  lang: Language;
  currency: Currency;
  canAutoResolve?: boolean;
  autoResolveWinPct?: number;
  onAutoResolve?: () => void;
  onComplete: (payload: MinigameCompletionPayload) => void;
  onCancel: () => void;
}

// Escape Grid minigame moved to ./EscapeGridMinigame.tsx

// ==================== 2. VAULT HACK DEDUCTION ====================

const VaultHackView: React.FC<{
  smarts: number;
  lang: Language;
  onDone: (won: boolean) => void;
  onCancel: () => void;
}> = ({ smarts, lang, onDone, onCancel }) => {
  const [hack, setHack] = useState<VaultHackState>(() => createVaultHack(smarts));
  const [draft, setDraft] = useState<number[]>([]);

  const addDigit = (d: number) => {
    if (hack.status !== 'playing' || draft.length >= 4) return;
    setDraft((prev) => [...prev, d]);
  };
  const backspace = () => setDraft((prev) => prev.slice(0, -1));
  const submit = () => {
    if (draft.length !== 4 || hack.status !== 'playing') return;
    const tuple: [number, number, number, number] = [draft[0], draft[1], draft[2], draft[3]];
    setHack((prev) => submitVaultGuess(prev, tuple));
    setDraft([]);
  };

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
        <span>{t('vaultHackInstructions', lang)}</span>
        <span>
          {hack.guesses.length} / {hack.maxAttempts}
        </span>
      </div>

      {/* Attempt Rows */}
      <div className="space-y-1.5">
        {hack.guesses.map((row, idx) => (
          <div key={idx} className="grid grid-cols-4 gap-2">
            {row.digits.map((dig, i) => {
              const fb = row.feedback[i];
              const bg =
                fb === 'exact'
                  ? 'bg-emerald-600 border-emerald-400 text-white'
                  : fb === 'present'
                  ? 'bg-amber-500 border-amber-300 text-slate-950'
                  : 'bg-slate-800 border-slate-700 text-slate-400';
              return (
                <div
                  key={i}
                  className={`h-10 rounded-xl border flex items-center justify-center text-base font-black ${bg}`}
                >
                  {dig}
                </div>
              );
            })}
          </div>
        ))}

        {hack.status === 'playing' && (
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-11 rounded-xl border-2 border-dashed border-emerald-500/70 bg-slate-950 flex items-center justify-center text-lg font-black text-emerald-300"
              >
                {draft[slot] ?? '•'}
              </div>
            ))}
          </div>
        )}
      </div>

      {hack.status === 'playing' ? (
        <div className="space-y-2">
          <div className="grid grid-cols-5 gap-1.5">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => addDigit(d)}
                className="h-10 rounded-xl bg-slate-800 border border-slate-600 text-sm font-black text-white hover:bg-emerald-700 active:scale-95"
              >
                {d}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={backspace}
              className="rounded-xl bg-slate-700 px-4 py-2.5 text-xs font-black text-slate-200 hover:bg-slate-600"
            >
              ⌫
            </button>
            <button
              type="button"
              disabled={draft.length !== 4}
              onClick={submit}
              className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-xs font-black text-white hover:bg-emerald-500 disabled:opacity-45"
            >
              {t('btnSubmitCode', lang)}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl bg-slate-800 px-3 py-2.5 text-xs font-bold text-slate-400 hover:text-white"
            >
              {t('cancelLabel', lang)}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 text-center">
          <div
            className={`rounded-xl p-3 text-sm font-black ${
              hack.status === 'won'
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-rose-600/20 text-rose-300 border border-rose-500/40'
            }`}
          >
            {hack.status === 'won'
              ? t('vaultCracked', lang)
              : `${t('vaultLockedOut', lang)} (${hack.secret.join('')})`}
          </div>
          <button
            type="button"
            onClick={() => onDone(hack.status === 'won')}
            className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white hover:bg-emerald-500"
          >
            {t('continueLabel', lang)}
          </button>
        </div>
      )}
    </div>
  );
};

// ==================== 3. VOVINAM BLUE-UNIFORM DUEL MINIGAME ====================

const VovinamFighterSvg: React.FC<{
  side: 'player' | 'opponent';
  lunging: boolean;
  hitFlash: boolean;
}> = ({ side, lunging, hitFlash }) => {
  const isOpponent = side === 'opponent';
  const translateX = lunging ? (isOpponent ? '-translate-x-5' : 'translate-x-5') : 'translate-x-0';
  return (
    <div
      className={`relative flex flex-col items-center transition-transform duration-150 ${translateX} ${
        hitFlash ? 'brightness-150 scale-95' : ''
      }`}
    >
      <svg
        viewBox="0 0 96 108"
        className={`w-20 h-24 sm:w-24 sm:h-28 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)] ${
          isOpponent ? '-scale-x-100' : ''
        }`}
        aria-hidden="true"
      >
        {/* Floor Shadow */}
        <ellipse cx="48" cy="100" rx="28" ry="5" fill="#020617" opacity="0.55" />
        {/* Back & Front Legs in Vovinam Cobalt Blue Trousers */}
        <path
          d="M36 66 L26 96 L36 98 L45 72 Z"
          fill="#1e3a8a"
          stroke="#172554"
          strokeWidth="1.5"
        />
        <path
          d="M52 66 L66 95 L55 98 L46 72 Z"
          fill="#1d4ed8"
          stroke="#172554"
          strokeWidth="1.5"
        />
        {/* Bare martial feet */}
        <ellipse cx="29" cy="98" rx="6" ry="3" fill="#f1c27d" />
        <ellipse cx="62" cy="98" rx="6" ry="3" fill="#f1c27d" />
        {/* Blue Vovinam Uniform Jacket (Võ phục xanh dương) */}
        <path
          d="M32 34 L62 34 L64 68 L30 68 Z"
          fill="#2563eb"
          stroke="#1e40af"
          strokeWidth="1.8"
        />
        {/* Traditional Vovinam Collar Trim */}
        <path
          d="M40 34 L48 50 L56 34"
          fill="none"
          stroke="#facc15"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Vovinam Belt */}
        <rect x="29" y="56" width="36" height="5.5" rx="1.5" fill={isOpponent ? '#facc15' : '#38bdf8'} />
        <path d="M45 61 L39 74 M50 61 L55 75" stroke={isOpponent ? '#eab308' : '#0284c7'} strokeWidth="3.5" strokeLinecap="round" />
        {/* Guarding Arms & Sleeves in Blue Uniform */}
        <path
          d="M58 37 L77 45 L72 52 L55 46 Z"
          fill="#1d4ed8"
          stroke="#1e3a8a"
          strokeWidth="1.5"
        />
        <circle cx="77" cy="48" r="5" fill="#f1c27d" stroke="#78350f" strokeWidth="1" />
        <path
          d="M33 38 L22 50 L29 55 L38 45 Z"
          fill="#1e40af"
          stroke="#172554"
          strokeWidth="1.4"
        />
        <circle cx="24" cy="53" r="4.5" fill="#f1c27d" stroke="#78350f" strokeWidth="1" />
        {/* Head & Hair */}
        <circle cx="48" cy="21" r="11" fill="#f1c27d" stroke="#92400e" strokeWidth="1.2" />
        <path d="M37 19 C37 10, 59 10, 59 18 C54 14, 42 14, 37 19 Z" fill="#0f172a" />
        {/* Subtle headband marker so opponent vs player read instantly */}
        <rect
          x="37"
          y="15"
          width="22"
          height="3.2"
          rx="1.2"
          fill={isOpponent ? '#f43f5e' : '#38bdf8'}
        />
        {/* Eyes */}
        <circle cx="52" cy="22" r="1.4" fill="#0f172a" />
      </svg>
    </div>
  );
};

const MartialTimingView: React.FC<{
  lang: Language;
  onDone: (won: boolean) => void;
}> = ({ lang, onDone }) => {
  const [playerHp, setPlayerHp] = useState<number>(VOVINAM_DUEL_SPEC.maxHp);
  const [enemyHp, setEnemyHp] = useState<number>(VOVINAM_DUEL_SPEC.maxHp);
  const [cursor, setCursor] = useState(8);
  const [enemyChargePct, setEnemyChargePct] = useState(0);
  const [playerLunge, setPlayerLunge] = useState(false);
  const [enemyLunge, setEnemyLunge] = useState(false);
  const [playerHitFlash, setPlayerHitFlash] = useState(false);
  const [enemyHitFlash, setEnemyHitFlash] = useState(false);
  const [feedback, setFeedback] = useState<VovinamStrikeQuality | 'enemy_hit' | null>(null);

  const cursorRef = useRef(8);
  const dirRef = useRef(1);
  const enemyChargeMsRef = useRef(0);
  const finishedRef = useRef(false);
  const enemyAnimTimerRef = useRef<number | null>(null);
  const playerAnimTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (enemyAnimTimerRef.current !== null) window.clearTimeout(enemyAnimTimerRef.current);
      if (playerAnimTimerRef.current !== null) window.clearTimeout(playerAnimTimerRef.current);
    };
  }, []);

  const won = enemyHp <= 0;
  const lost = !won && playerHp <= 0;
  const finished = won || lost;
  finishedRef.current = finished;

  useEffect(() => {
    if (finished) return;
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const dtMs = Math.min(50, Math.max(0, now - lastTs));
      const dtSec = dtMs / 1000;
      lastTs = now;

      // Fast oscillating cursor (constant 175%/s speed)
      let nextCursor = cursorRef.current + dirRef.current * VOVINAM_DUEL_SPEC.speedPctPerSec * dtSec;
      if (nextCursor >= 100) {
        nextCursor = 100;
        dirRef.current = -1;
      } else if (nextCursor <= 0) {
        nextCursor = 0;
        dirRef.current = 1;
      }
      cursorRef.current = nextCursor;
      setCursor(nextCursor);

      // Opponent attack timer (~every 3 seconds dealing 20 DMG)
      enemyChargeMsRef.current += dtMs;
      if (enemyChargeMsRef.current >= VOVINAM_DUEL_SPEC.enemyIntervalMs) {
        enemyChargeMsRef.current -= VOVINAM_DUEL_SPEC.enemyIntervalMs;
        setEnemyLunge(true);
        setPlayerHitFlash(true);
        setFeedback('enemy_hit');
        if (enemyAnimTimerRef.current !== null) window.clearTimeout(enemyAnimTimerRef.current);
        enemyAnimTimerRef.current = window.setTimeout(() => {
          setEnemyLunge(false);
          setPlayerHitFlash(false);
          enemyAnimTimerRef.current = null;
        }, 220);
        setPlayerHp((hp) => Math.max(0, hp - VOVINAM_DUEL_SPEC.enemyDmg));
      }
      setEnemyChargePct(
        Math.min(100, Math.round((enemyChargeMsRef.current / VOVINAM_DUEL_SPEC.enemyIntervalMs) * 100))
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finished]);

  const strike = () => {
    if (finishedRef.current) return;
    const result = evaluateVovinamStrike(cursorRef.current);
    setFeedback(result);
    if (result === 'miss') return;

    const dmg =
      result === 'crit' ? VOVINAM_DUEL_SPEC.critPlayerDmg : VOVINAM_DUEL_SPEC.basePlayerDmg;
    setPlayerLunge(true);
    setEnemyHitFlash(true);
    if (playerAnimTimerRef.current !== null) window.clearTimeout(playerAnimTimerRef.current);
    playerAnimTimerRef.current = window.setTimeout(() => {
      setPlayerLunge(false);
      setEnemyHitFlash(false);
      playerAnimTimerRef.current = null;
    }, 200);
    setEnemyHp((hp) => Math.max(0, hp - dmg));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        strike();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const feedbackText =
    feedback === 'crit'
      ? t('vovinamCritHitLabel', lang)
      : feedback === 'hit'
      ? t('vovinamNormalHitLabel', lang)
      : feedback === 'miss'
      ? t('vovinamMissHitLabel', lang)
      : feedback === 'enemy_hit'
      ? t('vovinamEnemyCounterHitLabel', lang)
      : null;

  return (
    <div className="space-y-3" data-testid="vovinam-duel-minigame">
      {/* Dual 100 HP HUD */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-sky-500/40 bg-slate-950/90 p-2 min-w-0">
          <div className="flex items-center justify-between gap-1.5 text-[10px] font-black text-sky-300">
            <span className="min-w-0 truncate">{t('vovinamYouFighterLabel', lang)}</span>
            <span className="font-mono-nums shrink-0 whitespace-nowrap" data-testid="vovinam-player-hp">
              {playerHp} / 100 HP
            </span>
          </div>
          <div className="mt-1 h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all duration-150"
              style={{ width: `${playerHp}%` }}
            />
          </div>
        </div>
        <div className="rounded-xl border border-rose-500/40 bg-slate-950/90 p-2 min-w-0">
          <div className="flex items-center justify-between gap-1.5 text-[10px] font-black text-rose-300">
            <span className="min-w-0 truncate">{t('vovinamOpponentFighterLabel', lang)}</span>
            <span className="font-mono-nums shrink-0 whitespace-nowrap" data-testid="vovinam-enemy-hp">
              {enemyHp} / 100 HP
            </span>
          </div>
          <div className="mt-1 h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-600 to-amber-500 transition-all duration-150"
              style={{ width: `${enemyHp}%` }}
            />
          </div>
        </div>
      </div>

      {/* Arena Stage: Both Fighters in Blue Vovinam Uniforms */}
      <div className="relative rounded-2xl border border-blue-700/60 bg-gradient-to-b from-slate-950 via-blue-950/45 to-slate-950 px-4 py-3 overflow-hidden">
        <div className="text-center text-[10px] font-extrabold uppercase tracking-wider text-blue-300 mb-1">
          {t('vovinamDuelTitle', lang)}
        </div>
        <div className="flex items-end justify-between px-3">
          <VovinamFighterSvg side="player" lunging={playerLunge} hitFlash={playerHitFlash} />
          <div className="mb-8 px-2 py-1 rounded-lg bg-slate-900/90 border border-slate-700 text-[10px] font-black text-amber-300">
            VS
          </div>
          <VovinamFighterSvg side="opponent" lunging={enemyLunge} hitFlash={enemyHitFlash} />
        </div>

        {/* Opponent 3s Attack Timer */}
        <div className="mt-1 space-y-1">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
            <span>{t('vovinamEnemyAttackLabel', lang)} (3.0s)</span>
            <span className="font-mono-nums text-rose-400">-20 HP</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-rose-500 transition-[width] duration-75"
              style={{ width: `${enemyChargePct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Constant-Size Oscillating Hit Bar (Green + 30% Middle Red Crit Zone) */}
      <div className="space-y-1.5">
        <div
          className="relative h-12 rounded-2xl bg-slate-950 border-2 border-slate-700 overflow-hidden"
          data-testid="vovinam-timing-bar"
        >
          {/* Constant Green Zone (28% width) */}
          <div
            data-testid="vovinam-green-zone"
            className="absolute top-0 bottom-0 bg-emerald-500/45 border-x-2 border-emerald-400"
            style={{
              left: `${VOVINAM_DUEL_SPEC.zoneStart}%`,
              width: `${VOVINAM_DUEL_SPEC.zoneWidth}%`,
            }}
          />
          {/* Constant Red Crit Zone in Exact Middle (30% of Green Width = 8.4%) */}
          <div
            data-testid="vovinam-red-crit-zone"
            className="absolute top-0 bottom-0 bg-rose-600/80 border-x border-rose-300 shadow-[0_0_10px_rgba(244,63,94,0.65)]"
            style={{
              left: `${VOVINAM_DUEL_SPEC.critStart}%`,
              width: `${VOVINAM_DUEL_SPEC.critWidth}%`,
            }}
          />
          {/* Fast Oscillating Cursor */}
          <div
            data-testid="vovinam-cursor"
            className="absolute top-0 bottom-0 w-2 bg-yellow-300 shadow-[0_0_12px_#fde047]"
            style={{ left: `calc(${cursor}% - 4px)` }}
          />
        </div>
        <p className="text-center text-[10px] font-semibold text-slate-400 leading-snug">
          {t('vovinamRuleHint', lang)}
        </p>
      </div>

      {feedbackText && (
        <div
          className={`text-center text-xs font-black ${
            feedback === 'crit'
              ? 'text-amber-300'
              : feedback === 'hit'
              ? 'text-emerald-400'
              : 'text-rose-400'
          }`}
        >
          {feedbackText}
        </div>
      )}

      {!finished ? (
        <button
          type="button"
          onClick={strike}
          data-testid="vovinam-strike-btn"
          className="w-full rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-rose-600 py-3.5 text-base font-black text-white shadow-lg hover:brightness-110 active:scale-95 transition"
        >
          {t('btnStrikeNow', lang)}
        </button>
      ) : (
        <div className="space-y-2.5 text-center">
          <div
            className={`rounded-xl p-3 text-sm font-black ${
              won
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-rose-600/20 text-rose-300 border border-rose-500/40'
            }`}
          >
            {won ? t('vovinamVictoryKo', lang) : t('vovinamDefeatKo', lang)}
          </div>
          <button
            type="button"
            onClick={() => onDone(won)}
            data-testid="vovinam-finish-btn"
            className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-black text-white hover:bg-emerald-500"
          >
            {t('continueLabel', lang)}
          </button>
        </div>
      )}
    </div>
  );
};

// ==================== 4. LIVE TICKER RUSH (15 SECONDS) ====================

const TickerRushView: React.FC<{
  stakeUsd: number;
  lang: Language;
  currency: Currency;
  onDone: (profitUsd: number) => void;
}> = ({ stakeUsd, lang, currency, onDone }) => {
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [prices, setPrices] = useState<number[]>([100]);
  const [entryPrice, setEntryPrice] = useState<number | null>(null);
  const [realizedProfit, setRealizedProfit] = useState(0);
  const [done, setDone] = useState(false);

  const currentPrice = prices[prices.length - 1];

  useEffect(() => {
    if (done) return;
    const priceTimer = setInterval(() => {
      setPrices((prev) => {
        const last = prev[prev.length - 1];
        const swing = (Math.random() - 0.48) * 14;
        const next = Math.max(40, Math.min(220, Number((last + swing).toFixed(1))));
        return [...prev.slice(-24), next];
      });
    }, 350);

    const clockTimer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(priceTimer);
          clearInterval(clockTimer);
          setDone(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => {
      clearInterval(priceTimer);
      clearInterval(clockTimer);
    };
  }, [done]);

  const unrealized =
    entryPrice !== null
      ? computeTickerRushProfit(stakeUsd, 0, stakeUsd / entryPrice, currentPrice)
      : 0;
  const totalProfit = realizedProfit + (done ? unrealized : 0);

  const handleBuy = () => {
    if (done || entryPrice !== null) return;
    setEntryPrice(currentPrice);
  };
  const handleSell = () => {
    if (done || entryPrice === null) return;
    const pnl = computeTickerRushProfit(stakeUsd, 0, stakeUsd / entryPrice, currentPrice);
    setRealizedProfit((p) => p + pnl);
    setEntryPrice(null);
  };

  // Build simple SVG polyline
  const minP = Math.min(...prices, 70);
  const maxP = Math.max(...prices, 130);
  const points = prices
    .map((p, i) => {
      const x = (i / Math.max(1, prices.length - 1)) * 280;
      const y = 90 - ((p - minP) / Math.max(1, maxP - minP)) * 80;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between text-xs font-black">
        <span className="text-amber-400">
          ⏱ {secondsLeft}s
        </span>
        <span>
          {t('stakeLabel', lang)}: {formatCurrency(stakeUsd, currency, lang)}
        </span>
        <span className={realizedProfit + unrealized >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
          P/L: {formatCurrency(realizedProfit + unrealized, currency, lang)}
        </span>
      </div>

      {/* Live Sparkline */}
      <div className="rounded-2xl bg-slate-950 border border-slate-700 p-3">
        <div className="flex items-baseline justify-between mb-1">
          <span className="text-xs font-bold text-slate-400">APEX-X</span>
          <span className="text-xl font-black text-emerald-400">${currentPrice.toFixed(1)}</span>
        </div>
        <svg viewBox="0 0 280 96" className="w-full h-24">
          <polyline
            fill="none"
            stroke="#34D399"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>
      </div>

      {!done ? (
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={entryPrice !== null}
            onClick={handleBuy}
            className="rounded-2xl bg-emerald-600 py-3.5 text-sm font-black text-white hover:bg-emerald-500 disabled:opacity-40 active:scale-95"
          >
            {t('btnTickerBuy', lang)}
          </button>
          <button
            type="button"
            disabled={entryPrice === null}
            onClick={handleSell}
            className="rounded-2xl bg-rose-600 py-3.5 text-sm font-black text-white hover:bg-rose-500 disabled:opacity-40 active:scale-95"
          >
            {t('btnTickerSell', lang)}
          </button>
        </div>
      ) : (
        <div className="space-y-2.5 text-center">
          <div
            className={`rounded-xl p-3 text-sm font-black ${
              totalProfit >= 0
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-rose-600/20 text-rose-300 border border-rose-500/40'
            }`}
          >
            {t('sessionFinalPnl', lang)}: {formatCurrency(totalProfit, currency, lang)}
          </div>
          <button
            type="button"
            onClick={() => onDone(totalProfit)}
            className="w-full rounded-2xl bg-indigo-600 py-3 text-sm font-black text-white hover:bg-indigo-500"
          >
            {t('continueLabel', lang)}
          </button>
        </div>
      )}
    </div>
  );
};

// ==================== 5. COURTROOM CONTRADICTION SPOTTER ====================

const ContradictionSpotterView: React.FC<{
  caseId: string;
  lang: Language;
  onDone: (won: boolean) => void;
}> = ({ caseId, lang, onDone }) => {
  const c = getContradictionCaseById(caseId);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const isCorrect = pickedId ? evaluateContradictionPick(c.id, pickedId) : null;

  return (
    <div className="space-y-3.5">
      <div className="rounded-2xl bg-slate-950 border border-amber-500/40 p-3.5 space-y-2">
        <div className="text-[11px] font-black uppercase tracking-wider text-amber-400">
          {t('witnessTestimony', lang)}: {c.witnessName[lang]}
        </div>
        {c.statementLines.map((line, i) => (
          <p key={i} className="text-xs font-semibold text-slate-200 leading-relaxed">
            {line[lang]}
          </p>
        ))}
      </div>

      <div className="text-xs font-black uppercase tracking-wider text-slate-400">
        {t('presentContradictionPrompt', lang)}
      </div>

      <div className="space-y-2">
        {c.evidence.map((ev) => {
          const selected = pickedId === ev.id;
          return (
            <button
              key={ev.id}
              type="button"
              disabled={pickedId !== null}
              onClick={() => setPickedId(ev.id)}
              className={`w-full rounded-2xl border p-3 text-left transition ${
                selected
                  ? ev.isContradiction
                    ? 'border-emerald-400 bg-emerald-600/25 text-white'
                    : 'border-rose-400 bg-rose-600/25 text-white'
                  : 'border-slate-700 bg-slate-800 hover:border-amber-400 text-slate-100'
              }`}
            >
              <div className="text-xs font-black">{ev.label[lang]}</div>
              <div className="text-[11px] text-slate-300 mt-0.5">{ev.detail[lang]}</div>
            </button>
          );
        })}
      </div>

      {pickedId && (
        <div className="space-y-2.5">
          <div
            className={`rounded-xl p-3 text-xs font-bold ${
              isCorrect
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-rose-600/20 text-rose-300 border border-rose-500/40'
            }`}
          >
            {isCorrect ? c.explanation[lang] : t('contradictionMissed', lang)}
          </div>
          <button
            type="button"
            onClick={() => onDone(Boolean(isCorrect))}
            className="w-full rounded-2xl bg-amber-500 py-3 text-sm font-black text-slate-950 hover:bg-amber-400"
          >
            {t('continueLabel', lang)}
          </button>
        </div>
      )}
    </div>
  );
};

// ==================== 6. DIPLOMACY & LEVERAGE TUG-OF-WAR ====================

const DiplomacyTugView: React.FC<{
  context: 'peace_treaty' | 'hostile_takeover' | 'command_review';
  lang: Language;
  onDone: (won: boolean) => void;
}> = ({ context, lang, onDone }) => {
  const [tug, setTug] = useState<DiplomacyTugState>(() => createDiplomacyTug(context));

  const handlePlay = (cardId: string) => {
    if (tug.status !== 'playing') return;
    setTug((prev) => playDiplomacyCard(prev, cardId));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-black">
        <span>
          {t('roundLabel', lang)} {Math.min(tug.turnsPlayed + 1, tug.maxTurns)} / {tug.maxTurns}
        </span>
        <span className="text-emerald-400">
          {t('sweetSpotLabel', lang)}: {tug.targetMin}–{tug.targetMax}
        </span>
      </div>

      {/* Leverage Tug Meter */}
      <div className="space-y-1">
        <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
          <span>{t('concessionSide', lang)} (0)</span>
          <span className="text-amber-300">{tug.meter}</span>
          <span>{t('pressureSide', lang)} (100)</span>
        </div>
        <div className="relative h-10 rounded-2xl bg-slate-950 border border-slate-700 overflow-hidden">
          <div
            className="absolute top-0 bottom-0 bg-emerald-500/35 border-x-2 border-emerald-400"
            style={{
              left: `${tug.targetMin}%`,
              width: `${tug.targetMax - tug.targetMin}%`,
            }}
          />
          <div
            className="absolute top-1 bottom-1 w-3 rounded-full bg-amber-400 shadow-[0_0_10px_#facc15] transition-all duration-300"
            style={{ left: `calc(${tug.meter}% - 6px)` }}
          />
        </div>
      </div>

      {tug.status === 'playing' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {DIPLOMACY_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handlePlay(card.id)}
              className="rounded-xl border border-slate-700 bg-slate-800 p-2.5 text-left hover:border-indigo-400 active:scale-95 transition"
            >
              <div className="text-xs font-black text-white">{card.title[lang]}</div>
              <div className="text-[11px] text-indigo-300">{card.description[lang]}</div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-2.5 text-center">
          <div
            className={`rounded-xl p-3 text-sm font-black ${
              tug.status === 'won'
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-rose-600/20 text-rose-300 border border-rose-500/40'
            }`}
          >
            {tug.status === 'won' ? t('diplomacyWon', lang) : t('diplomacyLost', lang)}
          </div>
          <button
            type="button"
            onClick={() => onDone(tug.status === 'won')}
            className="w-full rounded-2xl bg-indigo-600 py-3 text-sm font-black text-white hover:bg-indigo-500"
          >
            {t('continueLabel', lang)}
          </button>
        </div>
      )}
    </div>
  );
};

// ==================== UNIFIED MINIGAME MODAL CONTAINER ====================

export const MinigameModal: React.FC<MinigameModalProps> = ({
  request,
  lang,
  currency,
  canAutoResolve = false,
  autoResolveWinPct,
  onAutoResolve,
  onComplete,
  onCancel,
}) => {
  const isEscapeContainment =
    request.kind === 'escape_grid' &&
    (request.mode === 'containment' || request.securityTier === 'containment');

  const meta =
    request.kind === 'escape_grid'
      ? isEscapeContainment
        ? { icon: 'containmentBreakout' as const, title: t('escapeModalTitleContainment', lang) }
        : { icon: 'prisonEscape' as const, title: t('mgEscapeTitle', lang) }
      : request.kind === 'vault_hack'
      ? { icon: 'vaultHack' as const, title: t('mgVaultTitle', lang) }
      : request.kind === 'martial_timing'
      ? { icon: 'timingStrike' as const, title: request.styleName[lang] }
      : request.kind === 'ticker_rush'
      ? { icon: 'tickerRush' as const, title: t('mgTickerTitle', lang) }
      : request.kind === 'courtroom_spotter'
      ? { icon: 'courtroom' as const, title: t('mgCourtTitle', lang) }
      : { icon: 'diplomacyTug' as const, title: t('mgDiplomacyTitle', lang) };

  const modalShellClass =
    request.kind === 'escape_grid'
      ? isEscapeContainment
        ? 'w-full max-w-[420px] max-h-[92vh] overflow-y-auto rounded-2xl border border-red-800/80 bg-[#0d0508] text-slate-100 shadow-2xl'
        : 'w-full max-w-[420px] max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-700 bg-[#0f172a] text-slate-100 shadow-2xl'
      : 'w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-3 sm:p-4"
      data-testid={`minigame-modal-${request.kind}`}
    >
      <div className={modalShellClass}>
        <div
          className={`flex items-center gap-3 border-b px-4 py-3 ${
            isEscapeContainment ? 'border-red-900/60' : 'border-slate-800'
          }`}
        >
          <ActionLogo name={meta.icon} size={36} />
          <div className="min-w-0 flex-1">
            <div
              className={`text-[10px] font-bold tracking-wider uppercase ${
                isEscapeContainment ? 'text-red-400' : 'text-indigo-400'
              }`}
            >
              {t('interactiveMinigameLabel', lang)}
            </div>
            <h3 className="text-base font-black truncate">{meta.title}</h3>
          </div>
        </div>

        {canAutoResolve &&
          onAutoResolve &&
          isAutoResolveAllowedForMinigame(request.kind) && (
          <div className="px-4 py-2 bg-indigo-950/70 border-b border-indigo-800/70 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <ActionLogo name="autoResolve" size={24} />
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-indigo-100 leading-tight">
                  {t('autoResolveBtn', lang)}
                  {typeof autoResolveWinPct === 'number'
                    ? ` · ${autoResolveWinPct}%`
                    : ''}
                </div>
                <div className="text-[10px] text-indigo-300 leading-snug truncate">
                  {t('autoResolveUnlockedHint', lang)}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onAutoResolve}
              data-testid="minigame-auto-resolve-btn"
              className="shrink-0 rounded-xl bg-amber-500 px-3 py-1.5 text-[11px] font-black text-slate-950 hover:bg-amber-400 active:scale-95 transition"
            >
              {t('autoResolveBtn', lang)}
            </button>
          </div>
        )}

        <div className="p-3.5 sm:p-4">
          {request.kind === 'escape_grid' && (
            <EscapeGridMinigame
              mode={request.mode}
              securityTier={request.securityTier}
              lang={lang}
              onDone={(won) => onComplete({ kind: 'escape_grid', mode: request.mode, won })}
              onCancel={onCancel}
            />
          )}
          {request.kind === 'vault_hack' && (
            <VaultHackView
              smarts={request.smarts}
              lang={lang}
              onDone={(won) => onComplete({ kind: 'vault_hack', context: request.context, won })}
              onCancel={onCancel}
            />
          )}
          {request.kind === 'martial_timing' && (
            <MartialTimingView
              lang={lang}
              onDone={(won) => onComplete({ kind: 'martial_timing', won })}
            />
          )}
          {request.kind === 'ticker_rush' && (
            <TickerRushView
              stakeUsd={request.stakeUsd}
              lang={lang}
              currency={currency}
              onDone={(profitUsd) =>
                onComplete({ kind: 'ticker_rush', context: request.context, profitUsd })
              }
            />
          )}
          {request.kind === 'courtroom_spotter' && (
            <ContradictionSpotterView
              caseId={request.caseId}
              lang={lang}
              onDone={(won) => onComplete({ kind: 'courtroom_spotter', won })}
            />
          )}
          {request.kind === 'diplomacy_tug' && (
            <DiplomacyTugView
              context={request.context}
              lang={lang}
              onDone={(won) =>
                onComplete({
                  kind: 'diplomacy_tug',
                  context: request.context,
                  targetId: request.targetId,
                  won,
                })
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};
