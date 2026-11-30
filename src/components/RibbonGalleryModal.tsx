import React from 'react';
import { l, t } from '../data/i18n';
import { RIBBON_ORDER, RIBBONS } from '../data/ribbons';
import type { Language, LifeRibbonId } from '../types';
import { ActionLogo } from './ActionIcons';

interface RibbonGalleryModalProps {
  unlockedRibbons: LifeRibbonId[];
  lang: Language;
  onClose: () => void;
}

export const RibbonGalleryModal: React.FC<RibbonGalleryModalProps> = ({
  unlockedRibbons,
  lang,
  onClose,
}) => {
  const unlockedSet = new Set(unlockedRibbons);
  const totalCount = RIBBON_ORDER.length;
  const unlockedCount = RIBBON_ORDER.filter((id) => unlockedSet.has(id)).length;
  const pct = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t('ribbonGalleryTitle', lang)}
      data-testid="ribbon-gallery-modal"
    >
      <div className="w-full max-w-[460px] max-h-[88dvh] flex flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <ActionLogo name="ribbonGallery" size={42} />
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-slate-900 truncate">
                {t('ribbonGalleryTitle', lang)}
              </h2>
              <p className="text-xs text-slate-500 leading-snug">
                {t('ribbonGallerySubtitle', lang)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-3 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 shrink-0"
          >
            {t('closeBtn', lang)}
          </button>
        </div>

        {/* Collection Progress Bar */}
        <div className="px-5 py-3 bg-purple-50/70 border-b border-purple-100 shrink-0">
          <div className="flex items-center justify-between text-xs font-extrabold text-purple-950 mb-1.5">
            <span>{t('ribbonCollectedLabel', lang)}</span>
            <span className="font-mono-nums">
              {unlockedCount} / {totalCount} ({pct}%)
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-purple-200/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-600 to-amber-500 transition-all duration-300"
              style={{ width: `${Math.max(4, pct)}%` }}
            />
          </div>
        </div>

        {/* Grid of 15 Ribbons */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5 life-scroll">
          {RIBBON_ORDER.map((id) => {
            const meta = RIBBONS[id];
            const earned = unlockedSet.has(id);
            return (
              <div
                key={id}
                data-testid={`ribbon-card-${id}`}
                data-unlocked={earned ? 'true' : 'false'}
                className={`rounded-2xl border p-3.5 transition-all flex items-start gap-3 ${
                  earned
                    ? `${meta.badgeColor} shadow-2xs`
                    : 'bg-slate-100/90 border-slate-200 text-slate-500'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                    earned
                      ? 'bg-white/20 border-current/30'
                      : 'bg-slate-200 border-slate-300 grayscale opacity-60'
                  }`}
                >
                  <ActionLogo name="ribbonGallery" size={32} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-extrabold leading-snug">
                      {earned ? l(meta.title, lang) : t('ribbonLockedTitle', lang)}
                    </div>
                    <span
                      className={`text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md shrink-0 ${
                        earned
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-300 text-slate-700'
                      }`}
                    >
                      {earned ? '✓' : '🔒'}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] mt-1 leading-relaxed ${
                      earned ? 'opacity-90' : 'text-slate-600'
                    }`}
                  >
                    {earned
                      ? l(meta.description, lang)
                      : `${t('ribbonHintPrefix', lang)}: ${l(meta.unlockHint, lang)}`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
