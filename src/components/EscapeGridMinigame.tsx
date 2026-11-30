import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { t } from '../data/i18n';
import {
  createEscapeGrid,
  getGuardVisionTiles,
  getValidEscapeMoves,
  isWall,
  stepEscapeGrid,
  type EscapeDirection,
  type EscapeGridState,
  type EscapeGuard,
} from '../game/minigames';
import type { EscapeSecurityTier, Language } from '../types';
import { soundEngine } from '../utils/sound';

interface EscapeGridMinigameProps {
  mode: 'prison' | 'containment';
  securityTier?: EscapeSecurityTier;
  lang: Language;
  onDone: (won: boolean) => void;
  onCancel: () => void;
}

function getTierLabelKey(tier: EscapeSecurityTier):
  | 'escapeTierMinimum'
  | 'escapeTierMedium'
  | 'escapeTierMaximum'
  | 'escapeTierContainment' {
  switch (tier) {
    case 'minimum':
      return 'escapeTierMinimum';
    case 'medium':
      return 'escapeTierMedium';
    case 'maximum':
      return 'escapeTierMaximum';
    case 'containment':
      return 'escapeTierContainment';
  }
}

function directionArrowOffset(dir: EscapeDirection): { x: number; y: number; deg: number } {
  switch (dir) {
    case 'up':
      return { x: 0, y: -11, deg: 0 };
    case 'right':
      return { x: 11, y: 0, deg: 90 };
    case 'down':
      return { x: 0, y: 11, deg: 180 };
    case 'left':
      return { x: -11, y: 0, deg: 270 };
  }
}

const PlayerSpriteSvg: React.FC<{ isContainment: boolean }> = ({ isContainment }) => (
  <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-sm" aria-hidden="true">
    <circle
      cx="16"
      cy="16"
      r="13.5"
      fill="none"
      stroke={isContainment ? '#c084fc' : '#38bdf8'}
      strokeWidth="1.4"
      strokeDasharray="3 2"
      className="opacity-85"
    />
    <circle
      cx="16"
      cy="16"
      r="11"
      fill={isContainment ? '#4c1d95' : '#9a3412'}
      stroke={isContainment ? '#e879f9' : '#fb923c'}
      strokeWidth="1.5"
    />
    {/* Head & Shoulders Silhouette */}
    <circle cx="16" cy="11.2" r="3.6" fill={isContainment ? '#f5d0fe' : '#fed7aa'} />
    <path
      d="M9.5 23.5c.4-3.8 2.9-5.8 6.5-5.8s6.1 2 6.5 5.8"
      fill={isContainment ? '#a855f7' : '#f97316'}
      stroke={isContainment ? '#fdf4ff' : '#ffedd5'}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {isContainment && (
      <circle cx="16" cy="11.2" r="1.4" fill="#e879f9" />
    )}
  </svg>
);

const GuardSpriteSvg: React.FC<{ guard: EscapeGuard; isContainment: boolean }> = ({
  guard,
  isContainment,
}) => {
  const arrow = directionArrowOffset(guard.nextMoveDir);
  const facingDeg =
    guard.facing === 'up'
      ? 0
      : guard.facing === 'right'
      ? 90
      : guard.facing === 'down'
      ? 180
      : 270;

  return (
    <svg viewBox="0 0 32 32" className="w-full h-full drop-shadow-sm" aria-hidden="true">
      {/* Facing Beam Origin */}
      <g transform={`rotate(${facingDeg} 16 16)`}>
        <path
          d="M16 15 L10 2 L22 2 Z"
          fill={guard.alerted ? 'rgba(239,68,68,0.42)' : 'rgba(248,113,113,0.28)'}
        />
      </g>

      {guard.kind === 'drone' ? (
        <>
          <circle
            cx="16"
            cy="16"
            r="9.5"
            fill={isContainment ? '#2d0a16' : '#1e293b'}
            stroke={guard.alerted ? '#f87171' : '#ef4444'}
            strokeWidth="1.6"
          />
          <path
            d="M8.5 8.5 L12 12 M23.5 8.5 L20 12 M8.5 23.5 L12 20 M23.5 23.5 L20 20"
            stroke="#fca5a5"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="4.2" fill="#dc2626" stroke="#fecaca" strokeWidth="1" />
          <circle cx="16" cy="16" r="1.6" fill="#fff" />
        </>
      ) : guard.kind === 'camera' ? (
        <>
          <rect
            x="9"
            y="9"
            width="14"
            height="14"
            rx="4"
            fill="#1e293b"
            stroke="#f87171"
            strokeWidth="1.5"
          />
          <circle cx="16" cy="16" r="4.5" fill="#0f172a" stroke="#ef4444" strokeWidth="1.4" />
          <circle cx="16" cy="16" r="2" fill="#f87171" />
        </>
      ) : (
        <>
          <circle
            cx="16"
            cy="16"
            r="10"
            fill={guard.alerted ? '#7f1d1d' : '#1e293b'}
            stroke={guard.kind === 'fast_guard' ? '#f59e0b' : '#ef4444'}
            strokeWidth="1.6"
          />
          {/* Officer Cap & Shoulders */}
          <path
            d="M10 22.5c.6-3.1 2.7-4.7 6-4.7s5.4 1.6 6 4.7"
            fill="#334155"
            stroke="#cbd5e1"
            strokeWidth="1"
          />
          <circle cx="16" cy="13" r="3.4" fill="#e2e8f0" />
          <path d="M12.2 10.7 h7.6 l-1-2.2 h-5.6 z" fill="#0f172a" stroke="#94a3b8" strokeWidth="0.8" />
          {guard.kind === 'fast_guard' && (
            <circle cx="16" cy="20" r="1.4" fill="#fbbf24" />
          )}
        </>
      )}

      {/* Next Turn Movement / Rotation Indicator Arrow */}
      <g transform={`translate(${16 + arrow.x}, ${16 + arrow.y}) rotate(${arrow.deg})`}>
        <circle cx="0" cy="0" r="4.2" fill="#0f172a" stroke="#fca5a5" strokeWidth="1" />
        <path
          d="M0 -2.4 L2.2 1.6 L-2.2 1.6 Z"
          fill="#fbbf24"
        />
      </g>
    </svg>
  );
};

const KeycardSvg: React.FC = () => (
  <svg viewBox="0 0 32 32" className="w-7 h-7 drop-shadow-sm" aria-hidden="true">
    <rect
      x="5"
      y="9"
      width="22"
      height="14"
      rx="3"
      fill="#f59e0b"
      stroke="#fef3c7"
      strokeWidth="1.6"
    />
    <rect x="7" y="13" width="18" height="3" fill="#78350f" />
    <rect x="8.5" y="18" width="5" height="2.6" rx="0.8" fill="#fef3c7" />
    <circle cx="22.5" cy="19.3" r="1.5" fill="#fef3c7" />
  </svg>
);

const ExitGateSvg: React.FC<{ unlocked: boolean }> = ({ unlocked }) => (
  <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
    <rect
      x="5"
      y="5"
      width="22"
      height="22"
      rx="4"
      fill={unlocked ? 'rgba(16, 185, 129, 0.25)' : 'rgba(245, 158, 11, 0.16)'}
      stroke={unlocked ? '#34d399' : '#f59e0b'}
      strokeWidth="1.8"
    />
    {unlocked ? (
      <>
        <path
          d="M11 23 V11 H21 V23"
          fill="none"
          stroke="#6ee7b7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M16 14 V22 M13 17 L16 14 L19 17"
          fill="none"
          stroke="#ecfdf5"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ) : (
      <>
        <rect x="11" y="15" width="10" height="8" rx="1.8" fill="#d97706" stroke="#fef3c7" strokeWidth="1.2" />
        <path
          d="M13 15 V12.5 a3 3 0 0 1 6 0 V15"
          fill="none"
          stroke="#fde68a"
          strokeWidth="1.8"
        />
      </>
    )}
  </svg>
);

const WallTileSvg: React.FC<{ isContainment: boolean }> = ({ isContainment }) =>
  isContainment ? (
    <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#2a0a14" stroke="#991b1b" strokeWidth="1.4" />
      <line x1="6" y1="11" x2="26" y2="11" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="6" y1="21" x2="26" y2="21" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="6.5" cy="11" r="1.8" fill="#fca5a5" />
      <circle cx="25.5" cy="11" r="1.8" fill="#fca5a5" />
      <circle cx="6.5" cy="21" r="1.8" fill="#fca5a5" />
      <circle cx="25.5" cy="21" r="1.8" fill="#fca5a5" />
    </svg>
  ) : (
    <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="4" fill="#334155" stroke="#64748b" strokeWidth="1.4" />
      <path d="M5 12 H27 M5 20 H27 M16 2 V12 M10 12 V20 M22 12 V20 M16 20 V30" stroke="#475569" strokeWidth="1.3" />
      <circle cx="6.5" cy="6.5" r="1" fill="#94a3b8" />
      <circle cx="25.5" cy="6.5" r="1" fill="#94a3b8" />
      <circle cx="6.5" cy="25.5" r="1" fill="#94a3b8" />
      <circle cx="25.5" cy="25.5" r="1" fill="#94a3b8" />
    </svg>
  );

export const EscapeGridMinigame: React.FC<EscapeGridMinigameProps> = ({
  mode,
  securityTier,
  lang,
  onDone,
  onCancel,
}) => {
  const isContainment = mode === 'containment' || securityTier === 'containment';
  const [grid, setGrid] = useState<EscapeGridState>(() =>
    createEscapeGrid(mode, { tier: securityTier, rng: Math.random })
  );
  const [resetUsed, setResetUsed] = useState(false);

  const visionTileSet = useMemo(() => {
    const set = new Set<string>();
    for (const guard of grid.guards) {
      for (const tile of getGuardVisionTiles(grid, guard)) {
        set.add(`${tile.r},${tile.c}`);
      }
    }
    return set;
  }, [grid]);

  const validMoveSet = useMemo(() => {
    const set = new Set<string>();
    for (const m of getValidEscapeMoves(grid)) {
      set.add(`${m.r},${m.c}`);
    }
    return set;
  }, [grid]);

  const applyStep = useCallback(
    (dr: number, dc: number) => {
      if (grid.status !== 'playing') return;
      const next = stepEscapeGrid(grid, dr, dc);
      if (next === grid) return;

      if (next.status === 'escaped') {
        soundEngine.playEscapeVictory();
      } else if (next.status === 'caught') {
        soundEngine.playSiren();
      } else if (!grid.hasKeycard && next.hasKeycard) {
        soundEngine.playKeycard();
      } else {
        soundEngine.playFootstep();
      }
      setGrid(next);
    },
    [grid]
  );

  const handleResetAttempt = () => {
    if (resetUsed) return;
    soundEngine.playClick();
    setResetUsed(true);
    setGrid(createEscapeGrid(mode, { layoutId: grid.layoutId }));
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (grid.status !== 'playing') return;
      const key = e.key.toLowerCase();
      if (e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        applyStep(-1, 0);
      } else if (e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        applyStep(1, 0);
      } else if (e.key === 'ArrowLeft' || key === 'a') {
        e.preventDefault();
        applyStep(0, -1);
      } else if (e.key === 'ArrowRight' || key === 'd') {
        e.preventDefault();
        applyStep(0, 1);
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        applyStep(0, 0);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [applyStep, grid.status]);

  const cellPct = 100 / grid.size;
  const turnsUrgent = grid.turnsLeft <= 5;

  return (
    <div className="space-y-3" data-testid="escape-grid-board-container">
      {/* Compact Tactical HUD Bar */}
      <div
        className={`grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2.5 rounded-xl border px-3 py-2 text-xs ${
          isContainment
            ? 'border-red-900/70 bg-red-950/35 text-red-100'
            : 'border-slate-700/80 bg-slate-950/80 text-slate-100'
        }`}
      >
        <div className="min-w-0">
          <div className="text-[10px] font-semibold opacity-70 truncate">
            {grid.layoutName[lang]}
          </div>
          <div className="font-bold text-[11px] whitespace-nowrap">
            {t(getTierLabelKey(grid.tier), lang)}
          </div>
        </div>

        <div
          className={`text-center border-x px-2.5 flex flex-col justify-center shrink-0 ${
            isContainment ? 'border-red-900/60' : 'border-slate-700/60'
          }`}
        >
          <div className="text-[10px] font-semibold opacity-70 whitespace-nowrap">
            {t('escapeKeycardLabel', lang)}
          </div>
          <div
            className={`font-extrabold text-[11px] whitespace-nowrap ${
              grid.keycard === null
                ? 'text-emerald-300'
                : grid.hasKeycard
                ? 'text-emerald-400'
                : 'text-amber-400'
            }`}
          >
            {grid.keycard === null
              ? t('escapeKeycardDirect', lang)
              : grid.hasKeycard
              ? t('escapeKeycardUnlocked', lang)
              : t('escapeKeycardLocked', lang)}
          </div>
        </div>

        <div className="text-right flex flex-col justify-center shrink-0">
          <div className="text-[10px] font-semibold opacity-70 whitespace-nowrap">
            {t('turnsRemaining', lang)}
          </div>
          <div
            className={`font-black text-sm tabular-nums whitespace-nowrap ${
              turnsUrgent ? 'text-rose-400' : isContainment ? 'text-amber-300' : 'text-sky-300'
            }`}
            data-testid="escape-turns-left"
          >
            {grid.turnsLeft} / {grid.maxTurns}
          </div>
        </div>
      </div>

      {/* 7x7 Tactical Stealth Grid */}
      <div
        className={`relative aspect-square w-full rounded-xl border p-1.5 select-none ${
          isContainment
            ? 'border-red-800/80 bg-[#12060a] shadow-inner'
            : 'border-slate-700 bg-[#0b1322] shadow-inner'
        }`}
      >
        <div className="relative w-full h-full">
          {/* Interactive Tile Grid */}
          <div
            className="grid grid-cols-7 grid-rows-7 w-full h-full"
            data-testid="escape-grid-cells"
          >
            {Array.from({ length: grid.size * grid.size }).map((_, idx) => {
              const r = Math.floor(idx / grid.size);
              const c = idx % grid.size;
              const wall = isWall(grid, r, c);
              const isExit = grid.exit.r === r && grid.exit.c === c;
              const isKeycard =
                grid.keycard !== null &&
                !grid.hasKeycard &&
                grid.keycard.r === r &&
                grid.keycard.c === c;
              const inVision = visionTileSet.has(`${r},${c}`);
              const isValidMove = validMoveSet.has(`${r},${c}`);
              const dr = r - grid.player.r;
              const dc = c - grid.player.c;

              const baseTileBg = isContainment
                ? 'bg-[#1a0b11] border-red-950/70'
                : 'bg-slate-900/90 border-slate-800/90';

              const moveHighlight = isValidMove
                ? isContainment
                  ? 'ring-1 ring-inset ring-cyan-400/60 bg-cyan-950/35 hover:bg-cyan-900/50 cursor-pointer'
                  : 'ring-1 ring-inset ring-teal-400/60 bg-teal-950/35 hover:bg-teal-900/50 cursor-pointer'
                : 'cursor-default';

              const visionTint =
                !wall && inVision
                  ? 'bg-red-600/25 border-red-500/60'
                  : '';

              const tileAriaLabel = isValidMove
                ? `${dr === -1 ? 'Move Up' : dr === 1 ? 'Move Down' : dc === -1 ? 'Move Left' : 'Move Right'} (${r},${c})`
                : `Tile (${r},${c})`;

              return (
                <div key={`${r}-${c}`} className="p-[2px] w-full h-full">
                  <button
                    type="button"
                    disabled={!isValidMove}
                    onClick={() => isValidMove && applyStep(dr, dc)}
                    aria-label={tileAriaLabel}
                    data-testid={`escape-cell-${r}-${c}`}
                    className={`relative w-full h-full rounded-md border flex items-center justify-center transition-colors duration-150 ${baseTileBg} ${moveHighlight} ${visionTint}`}
                  >
                    {wall && <WallTileSvg isContainment={isContainment} />}
                    {!wall && isKeycard && <KeycardSvg />}
                    {!wall && isExit && <ExitGateSvg unlocked={grid.hasKeycard} />}
                    {!wall && !isKeycard && !isExit && inVision && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-red-400/75"
                        aria-hidden="true"
                      />
                    )}
                    {!wall && !isKeycard && !isExit && !inVision && isValidMove && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isContainment ? 'bg-cyan-300/65' : 'bg-teal-300/65'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Smooth Compositor-Only Animated Sprite Layer */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {grid.guards.map((g) => (
              <div
                key={g.id}
                style={{
                  width: `${cellPct}%`,
                  height: `${cellPct}%`,
                  transform: `translate3d(${g.pos.c * 100}%, ${g.pos.r * 100}%, 0)`,
                }}
                className="absolute top-0 left-0 p-[3px] transition-transform duration-150 ease-out"
                data-testid={`escape-guard-${g.id}`}
              >
                <GuardSpriteSvg guard={g} isContainment={isContainment} />
              </div>
            ))}

            <div
              style={{
                width: `${cellPct}%`,
                height: `${cellPct}%`,
                transform: `translate3d(${grid.player.c * 100}%, ${grid.player.r * 100}%, 0)`,
              }}
              className="absolute top-0 left-0 p-[3px] transition-transform duration-150 ease-out"
              data-testid="escape-player-sprite"
            >
              <PlayerSpriteSvg isContainment={isContainment} />
            </div>
          </div>
        </div>
      </div>

      {/* Compact Legend Strip */}
      <div className="flex items-center justify-between text-[11px] text-slate-300/85 px-1">
        <span>
          {t('escapeLegendGuard', lang)} · {t('escapeLegendSight', lang)}
        </span>
        <span>
          {t('escapeLegendKeycard', lang)} → {t('escapeLegendExit', lang)}
        </span>
      </div>

      {/* Controls or Outcome */}
      {grid.status === 'playing' ? (
        <div className="space-y-2.5">
          <div className="flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={() => applyStep(-1, 0)}
              aria-label="Move Up"
              data-testid="escape-dpad-up"
              className={`w-16 h-10 rounded-lg border text-sm font-black active:scale-95 transition ${
                isContainment
                  ? 'bg-[#220d15] border-red-900/75 text-red-100 hover:bg-[#33121f]'
                  : 'bg-slate-800 border-slate-600/80 text-slate-100 hover:bg-slate-700'
              }`}
            >
              ↑
            </button>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => applyStep(0, -1)}
                aria-label="Move Left"
                data-testid="escape-dpad-left"
                className={`w-16 h-10 rounded-lg border text-sm font-black active:scale-95 transition ${
                  isContainment
                    ? 'bg-[#220d15] border-red-900/75 text-red-100 hover:bg-[#33121f]'
                    : 'bg-slate-800 border-slate-600/80 text-slate-100 hover:bg-slate-700'
                }`}
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => applyStep(1, 0)}
                aria-label="Move Down"
                data-testid="escape-dpad-down"
                className={`w-16 h-10 rounded-lg border text-sm font-black active:scale-95 transition ${
                  isContainment
                    ? 'bg-[#220d15] border-red-900/75 text-red-100 hover:bg-[#33121f]'
                    : 'bg-slate-800 border-slate-600/80 text-slate-100 hover:bg-slate-700'
                }`}
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => applyStep(0, 1)}
                aria-label="Move Right"
                data-testid="escape-dpad-right"
                className={`w-16 h-10 rounded-lg border text-sm font-black active:scale-95 transition ${
                  isContainment
                    ? 'bg-[#220d15] border-red-900/75 text-red-100 hover:bg-[#33121f]'
                    : 'bg-slate-800 border-slate-600/80 text-slate-100 hover:bg-slate-700'
                }`}
              >
                →
              </button>
            </div>
            <button
              type="button"
              onClick={() => applyStep(0, 0)}
              data-testid="escape-wait-btn"
              className={`w-52 h-10 rounded-lg border text-xs font-bold active:scale-95 transition ${
                isContainment
                  ? 'bg-[#220d15]/90 border-red-900/70 text-red-200 hover:bg-[#33121f]'
                  : 'bg-slate-800/80 border-slate-600/70 text-sky-200 hover:bg-slate-700'
              }`}
            >
              {t('escapeWaitTurnBtn', lang)}
            </button>
          </div>

          <div className="flex items-center justify-between pt-1 text-xs">
            <button
              type="button"
              disabled={resetUsed}
              onClick={handleResetAttempt}
              data-testid="escape-reset-btn"
              className={`px-3 py-2 rounded-lg border font-bold transition ${
                resetUsed
                  ? 'border-slate-800 text-slate-500 cursor-not-allowed'
                  : 'border-amber-500/40 text-amber-300 hover:bg-amber-500/10'
              }`}
            >
              {resetUsed ? t('escapeResetUsedLabel', lang) : t('escapeResetBtn', lang)}
            </button>

            <button
              type="button"
              onClick={onCancel}
              data-testid="escape-cancel-btn"
              className="px-3 py-2 rounded-lg font-bold text-slate-400 hover:text-white transition"
            >
              {t('cancelLabel', lang)}
            </button>
          </div>

          <p className="text-center text-[11px] text-slate-400">
            {t('escapeControlsHint', lang)}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5 text-center" data-testid="escape-outcome-panel">
          <div
            className={`rounded-xl p-3 text-sm font-extrabold border ${
              grid.status === 'escaped'
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/50'
                : 'bg-rose-950/60 text-rose-300 border-rose-500/50'
            }`}
          >
            {grid.status === 'escaped'
              ? t('escapeSuccess', lang)
              : grid.caughtReason === 'timeout'
              ? t('escapeOutOfTurns', lang)
              : t('escapeCaught', lang)}
          </div>
          <div className="flex gap-2">
            {grid.status === 'caught' && !resetUsed && (
              <button
                type="button"
                onClick={handleResetAttempt}
                data-testid="escape-retry-outcome-btn"
                className="flex-1 rounded-xl border border-amber-500/50 bg-amber-950/40 py-2.5 text-xs font-extrabold text-amber-200 hover:bg-amber-900/50"
              >
                {t('escapeResetBtn', lang)}
              </button>
            )}
            <button
              type="button"
              onClick={() => onDone(grid.status === 'escaped')}
              data-testid="escape-continue-btn"
              className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-sm font-black text-white hover:bg-emerald-500"
            >
              {t('continueLabel', lang)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
