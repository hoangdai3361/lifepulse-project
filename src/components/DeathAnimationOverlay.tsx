import React from 'react';
import { l } from '../data/i18n';
import type { Language, LocalizedText } from '../types';

export const ENABLE_EXPERIMENTAL_DEATH_ANIMATION = true;

interface DeathAnimationOverlayProps {
  name: string;
  age: number;
  causeOfDeath?: LocalizedText | null;
  lang: Language;
  onComplete: () => void;
}

const COPY = {
  youDied: { en: 'YOU DIED', vi: 'BẠN ĐÃ QUA ĐỜI' },
  rip: { en: 'R.I.P.', vi: 'R.I.P.' },
  causeOfDeathLabel: { en: 'Cause of Death', vi: 'Nguyên nhân qua đời' },
  defaultCause: { en: 'Natural causes', vi: 'Qua đời tự nhiên' },
  viewObituary: { en: 'View Obituary', vi: 'Xem Cáo Phó' },
  dialogAria: { en: 'Death Memorial Sequence', vi: 'Hoạt ảnh tưởng niệm' },
} as const;

function buildAgeLabel(age: number): LocalizedText {
  const safeAge = Math.max(0, Math.floor(Number.isFinite(age) ? age : 0));
  if (safeAge >= 50) {
    return {
      en: `Age ${safeAge}`,
      vi: `Hưởng thọ ${safeAge} tuổi`,
    };
  }
  return {
    en: `Lived ${safeAge} ${safeAge === 1 ? 'year' : 'years'}`,
    vi: `Qua đời năm ${safeAge} tuổi`,
  };
}

export const DeathAnimationOverlay: React.FC<DeathAnimationOverlayProps> = ({
  name,
  age,
  causeOfDeath,
  lang,
  onComplete,
}) => {
  const handleDismiss = () => {
    onComplete();
  };

  const resolvedCause: LocalizedText = causeOfDeath ?? COPY.defaultCause;
  const ageText = buildAgeLabel(age);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={l(COPY.dialogAria, lang)}
      data-testid="experimental-death-animation-overlay"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-black/90 px-4 py-8 text-slate-100 select-none"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 42%, rgba(92, 12, 20, 0.42) 0%, rgba(12, 10, 14, 0.94) 55%, rgba(0, 0, 0, 0.98) 100%)',
        animation: 'expDeathBackdropIn 0.55s ease-out both',
      }}
    >
      <style>{`
        @keyframes expDeathBackdropIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes expDeathEkgDraw {
          0% { stroke-dashoffset: 620; opacity: 0.25; }
          18% { opacity: 1; }
          68% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0.14; }
        }
        @keyframes expDeathEkgPulseDot {
          0% { opacity: 0; transform: scale(0.6); }
          32% { opacity: 1; transform: scale(1.25); }
          72% { opacity: 0.85; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.7); }
        }
        @keyframes expDeathStoneDrop {
          0% { opacity: 0; transform: translateY(-76px) scale(0.92); }
          70% { opacity: 1; transform: translateY(5px) scale(1.01); }
          86% { opacity: 1; transform: translateY(-2px) scale(0.995); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes expDeathMistLeft {
          0% { opacity: 0; transform: translateX(-28px) scaleX(0.92); }
          35% { opacity: 0.55; }
          100% { opacity: 0.42; transform: translateX(18px) scaleX(1.06); }
        }
        @keyframes expDeathMistRight {
          0% { opacity: 0; transform: translateX(28px) scaleX(0.94); }
          35% { opacity: 0.5; }
          100% { opacity: 0.36; transform: translateX(-16px) scaleX(1.08); }
        }
        @keyframes expDeathBannerReveal {
          0% { opacity: 0; letter-spacing: 0.36em; transform: translateY(10px) scale(0.96); }
          100% { opacity: 1; letter-spacing: 0.2em; transform: translateY(0) scale(1); }
        }
        @keyframes expDeathCtaReveal {
          0% { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Beat 1 (0.0s - 0.9s): EKG Heartbeat Spike & Flatline across viewport */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center px-4"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 120"
          className="w-full max-w-2xl h-28 overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="exp-ekg-glow" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M 0 62 L 150 62 L 170 62 L 184 44 L 196 76 L 212 14 L 228 104 L 242 52 L 254 62 L 600 62"
            fill="none"
            stroke="#ef4444"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="620"
            strokeDashoffset="620"
            filter="url(#exp-ekg-glow)"
            style={{ animation: 'expDeathEkgDraw 1.25s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both' }}
          />
          <circle
            cx="212"
            cy="14"
            r="4.5"
            fill="#fca5a5"
            filter="url(#exp-ekg-glow)"
            style={{ animation: 'expDeathEkgPulseDot 0.95s ease-out 0.18s both' }}
          />
        </svg>
      </div>

      {/* Main Centered Memorial Column */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Beat 3 (2.3s+): Crimson-Silver YOU DIED Banner */}
        <div
          className="mb-5 flex flex-col items-center"
          style={{ animation: 'expDeathBannerReveal 0.85s ease-out 2.3s both' }}
        >
          <div className="h-[1px] w-44 bg-gradient-to-r from-transparent via-rose-500/80 to-transparent mb-2.5" />
          <h1
            className="text-3xl sm:text-4xl font-black uppercase bg-gradient-to-b from-slate-100 via-rose-200 to-rose-600 bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(225,29,72,0.55)]"
            data-testid="death-animation-banner"
          >
            {l(COPY.youDied, lang)}
          </h1>
          <div className="h-[1px] w-44 bg-gradient-to-r from-transparent via-rose-500/80 to-transparent mt-2.5" />
        </div>

        {/* Beat 2 (0.9s - 2.3s): Weathered Stone Tombstone Drop & Drifting Mist */}
        <div
          className="relative flex items-center justify-center w-full max-w-[300px]"
          style={{ animation: 'expDeathStoneDrop 0.95s cubic-bezier(0.22, 1, 0.36, 1) 0.9s both' }}
        >
          {/* Weathered Stone SVG Tombstone */}
          <svg
            viewBox="0 0 280 310"
            className="w-[268px] sm:w-[290px] h-auto drop-shadow-[0_22px_36px_rgba(0,0,0,0.85)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="exp-stone-face" x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="45%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="exp-stone-inner" x1="0.2" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#64748b" />
                <stop offset="55%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id="exp-stone-base" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <radialGradient id="exp-ground-shadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#020617" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ground shadow */}
            <ellipse cx="140" cy="292" rx="122" ry="14" fill="url(#exp-ground-shadow)" />

            {/* Outer bevel stone slab */}
            <path
              d="M 42 266 L 42 114 C 42 46, 86 16, 140 16 C 194 16, 238 46, 238 114 L 238 266 Z"
              fill="url(#exp-stone-face)"
              stroke="#cbd5e1"
              strokeOpacity="0.35"
              strokeWidth="2"
            />

            {/* Recessed carved tablet */}
            <path
              d="M 54 258 L 54 116 C 54 57, 92 29, 140 29 C 188 29, 226 57, 226 116 L 226 258 Z"
              fill="url(#exp-stone-inner)"
              stroke="#0f172a"
              strokeOpacity="0.55"
              strokeWidth="2"
            />

            {/* Subtle weathered cracks & moss accents */}
            <path
              d="M 218 88 L 204 102 L 210 112"
              fill="none"
              stroke="#1e293b"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M 58 178 L 72 184 L 66 196"
              fill="none"
              stroke="#1e293b"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.65"
            />
            <path
              d="M 88 38 C 110 28, 170 28, 192 38"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1.2"
              opacity="0.28"
            />

            {/* Small carved cross ornament at top */}
            <g opacity="0.65" stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round">
              <line x1="140" y1="44" x2="140" y2="62" />
              <line x1="133" y1="50" x2="147" y2="50" />
            </g>

            {/* Pedestal base */}
            <rect
              x="28"
              y="262"
              width="224"
              height="16"
              rx="4"
              fill="url(#exp-stone-base)"
              stroke="#94a3b8"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <rect
              x="18"
              y="276"
              width="244"
              height="16"
              rx="5"
              fill="#0f172a"
              stroke="#475569"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
          </svg>

          {/* Engraved Tombstone Copy Overlay */}
          <div className="pointer-events-none absolute inset-x-10 top-[68px] bottom-[56px] flex flex-col items-center justify-between px-3 py-1 text-center">
            <div className="space-y-1.5 w-full">
              <div className="text-lg sm:text-xl font-black tracking-[0.26em] text-slate-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                {l(COPY.rip, lang)}
              </div>
              <div className="mx-auto h-[1px] w-20 bg-slate-300/35" />
              <div
                className="text-sm sm:text-base font-extrabold text-white leading-snug break-words line-clamp-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                data-testid="death-animation-name"
              >
                {name}
              </div>
              <div
                className="text-xs font-bold text-slate-200/90 tabular-nums"
                data-testid="death-animation-age"
              >
                {l(ageText, lang)}
              </div>
            </div>

            <div className="w-full pt-2 border-t border-slate-300/20 space-y-0.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300/75">
                {l(COPY.causeOfDeathLabel, lang)}
              </div>
              <div
                className="text-[11px] font-semibold text-slate-100/95 leading-snug line-clamp-2"
                data-testid="death-animation-cause"
              >
                {l(resolvedCause, lang)}
              </div>
            </div>
          </div>

          {/* Drifting Mist Layers at Base */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -left-10 h-14 w-52 rounded-full bg-slate-300/20 blur-xl"
            style={{ animation: 'expDeathMistLeft 3.6s ease-in-out 1.05s both' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 -right-10 h-14 w-52 rounded-full bg-slate-200/18 blur-xl"
            style={{ animation: 'expDeathMistRight 3.6s ease-in-out 1.1s both' }}
          />
        </div>

        {/* Beat 3 (2.6s+): View Obituary Continue CTA */}
        <div
          className="mt-7 w-full max-w-[260px]"
          style={{ animation: 'expDeathCtaReveal 0.6s ease-out 2.55s both' }}
        >
          <button
            type="button"
            onClick={handleDismiss}
            data-testid="death-animation-obituary-btn"
            className="w-full h-11 rounded-2xl border border-rose-400/50 bg-gradient-to-r from-rose-800 via-rose-700 to-rose-800 text-sm font-extrabold text-white shadow-[0_8px_28px_rgba(190,18,60,0.45)] transition-all hover:brightness-110 active:scale-[0.98]"
          >
            {l(COPY.viewObituary, lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
