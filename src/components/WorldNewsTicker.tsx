import React, { useEffect, useMemo, useState } from 'react';
import { l, t } from '../data/i18n';
import type { Language, LifeState, UiThemeId } from '../types';
import { buildWorldNewsHeadlines, type WorldNewsHeadline } from '../utils/worldNews';
import { ActionLogo } from './ActionIcons';

interface WorldNewsTickerProps {
  life: LifeState | null;
  lang: Language;
  isMutantMode?: boolean;
  uiTheme?: UiThemeId;
}

function getBadgeToneClass(
  tone: WorldNewsHeadline['tone'],
  isMutantMode: boolean
): string {
  if (tone === 'breaking') return 'bg-rose-600 text-white';
  if (tone === 'positive') return 'bg-emerald-600 text-white';
  if (tone === 'negative') return 'bg-amber-600 text-white';
  return isMutantMode ? 'bg-purple-700 text-white' : 'bg-slate-700 text-white';
}

export const WorldNewsTicker: React.FC<WorldNewsTickerProps> = ({
  life,
  lang,
  isMutantMode = false,
  uiTheme = 'bento',
}) => {
  const headlines = useMemo(() => buildWorldNewsHeadlines(life), [life]);
  const [idx, setIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setIdx(0);
  }, [headlines.length, life?.age, life?.id]);

  useEffect(() => {
    if (headlines.length <= 1 || expanded) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % headlines.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [headlines.length, expanded]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const current = headlines[idx % Math.max(1, headlines.length)];
  if (!current) return null;

  const badgeTone = getBadgeToneClass(current.tone, isMutantMode);

  const barSurfaceClass = isMutantMode
    ? 'w-full border-b px-3 py-1.5 bg-zinc-950/95 border-purple-900/70 hover:bg-zinc-900'
    : uiTheme === 'editorial'
    ? 'mx-2.5 mt-2 rounded-xl border border-slate-700/80 px-3 py-1.5 bg-slate-800 text-slate-100 hover:bg-slate-700/95 shadow-2xs'
    : uiTheme === 'midnight'
    ? 'w-full border-b border-slate-800/90 px-3 py-1.5 bg-[#090E1A] text-slate-100 hover:bg-[#101828]'
    : uiTheme === 'pink'
    ? 'mx-2.5 mt-2 rounded-2xl border border-[#9D174D] px-3 py-2 bg-[#6D1B4B] text-pink-50 hover:bg-[#831843] shadow-xs'
    : uiTheme === 'bitlife'
    ? 'w-full border-b border-[#0E182B] px-3 py-1.5 bg-[#1B2B44] text-slate-100 hover:bg-[#223656]'
    : 'mx-2.5 mt-2 rounded-2xl border border-[#1E3A7A] px-3 py-2 bg-[#102A5C] text-white hover:bg-[#163675] shadow-xs';

  return (
    <>
      <button
        type="button"
        onClick={() => setExpanded(true)}
        data-testid="world-news-ticker"
        aria-label={l(current.text, lang)}
        aria-expanded={expanded}
        className={`shrink-0 flex items-center gap-2 text-left transition-colors ${barSurfaceClass}`}
      >
        <ActionLogo name="worldNews" size={20} />
        <span
          className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${badgeTone}`}
        >
          {l(current.tag, lang)}
        </span>
        <span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-slate-100">
          {l(current.text, lang)}
        </span>
        {headlines.length > 1 && (
          <span className="shrink-0 text-[10px] font-mono-nums font-bold text-slate-400">
            {(idx % headlines.length) + 1}/{headlines.length}
          </span>
        )}
      </button>

      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t('worldNewsLabel', lang)}
          data-testid="world-news-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) setExpanded(false);
          }}
        >
          <div
            className={`w-full max-w-[430px] rounded-3xl border shadow-2xl overflow-hidden ${
              isMutantMode
                ? 'bg-zinc-950 border-purple-700/70 text-zinc-100'
                : 'bg-slate-900 border-slate-700/80 text-slate-100'
            }`}
          >
            <div
              className={`flex items-center justify-between gap-3 px-4 py-3.5 border-b ${
                isMutantMode ? 'border-purple-900/70' : 'border-slate-800'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ActionLogo name="worldNews" size={28} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-black tracking-wide uppercase">
                      {t('worldNewsLabel', lang)}
                    </h2>
                    {life && (
                      <span className="rounded-md bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-slate-300 font-mono-nums">
                        {t('ageLabel', lang)} {life.age}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 truncate">
                    {t('worldNewsModalSubtitle', lang)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label={t('closeBtn', lang)}
                data-testid="world-news-close-btn"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center text-base font-bold shrink-0 transition-colors"
              >
                ×
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2.5">
              {headlines.map((item) => {
                const isFeatured = headlines.length > 1 && item.id === current.id;
                const itemBadge = getBadgeToneClass(item.tone, isMutantMode);
                return (
                  <div
                    key={item.id}
                    data-testid="world-news-item"
                    className={`rounded-2xl border p-3.5 transition-colors ${
                      isFeatured
                        ? isMutantMode
                          ? 'bg-purple-950/35 border-purple-500/70'
                          : 'bg-slate-800/90 border-sky-500/60'
                        : isMutantMode
                        ? 'bg-zinc-900/80 border-purple-900/40'
                        : 'bg-slate-800/50 border-slate-700/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider ${itemBadge}`}
                      >
                        {l(item.tag, lang)}
                      </span>
                      {isFeatured && (
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-400">
                          {t('worldNewsLiveTag', lang)}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] leading-relaxed font-medium text-slate-100 break-words whitespace-normal">
                      {l(item.text, lang)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div
              className={`px-4 py-3 border-t flex justify-end ${
                isMutantMode ? 'border-purple-900/70' : 'border-slate-800'
              }`}
            >
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  isMutantMode
                    ? 'bg-purple-700 hover:bg-purple-600 text-white'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-100'
                }`}
              >
                {t('closeBtn', lang)}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
