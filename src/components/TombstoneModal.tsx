import React, { useState } from 'react';
import { l, t } from '../data/i18n';
import { RIBBONS } from '../data/ribbons';
import type { Currency, Language, Person, TombstoneRecord } from '../types';
import { generateTombstoneFallbackBiography } from '../utils/biography';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';
import { LifeBiographyChart } from './LifeBiographyChart';

interface TombstoneModalProps {
  record: TombstoneRecord;
  lang: Language;
  currency: Currency;
  livingChildren?: Person[];
  onContinueAsChild?: (childId: string) => void;
  onStartNewLife: () => void;
  onOpenGraveyard: () => void;
  onOpenRibbonGallery?: () => void;
}

export const TombstoneModal: React.FC<TombstoneModalProps> = ({
  record,
  lang,
  currency,
  livingChildren = [],
  onContinueAsChild,
  onStartNewLife,
  onOpenGraveyard,
  onOpenRibbonGallery,
}) => {
  const [modalTab, setModalTab] = useState<'overview' | 'biography'>('overview');
  const ribbon = RIBBONS[record.ribbonId];
  const canContinueLegacy =
    record.ribbonId !== 'worldDestroyer' &&
    livingChildren.length > 0 &&
    Boolean(onContinueAsChild);
  const bioParagraphs = generateTombstoneFallbackBiography(record, lang, currency);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t('restInPeace', lang)}
    >
      <div className="w-full max-w-[420px] max-h-[90dvh] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl border border-slate-200 life-scroll">
        <div className="flex flex-col items-center text-center mb-4">
          <ActionLogo name="graveyard" size={56} />
          <div className="text-xs font-semibold text-slate-500 mt-2.5">
            {t('restInPeace', lang)}
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
            {record.name}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {l(record.cityName, lang)} · {t('ageLabel', lang)} {record.ageAtDeath}
          </p>
        </div>

        {/* Overview vs Biography Toggle */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 mb-4">
          <button
            type="button"
            onClick={() => setModalTab('overview')}
            className={`h-9 rounded-lg text-xs font-bold transition-colors ${
              modalTab === 'overview'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('statsTab', lang)}
          </button>
          <button
            type="button"
            data-testid="tombstone-biography-tab"
            onClick={() => setModalTab('biography')}
            className={`h-9 rounded-lg text-xs font-bold transition-colors ${
              modalTab === 'biography'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('biographyTab', lang)}
          </button>
        </div>

        {modalTab === 'biography' ? (
          <div className="mb-4">
            <LifeBiographyChart
              history={record.history ?? []}
              paragraphs={bioParagraphs}
              lang={lang}
              currency={currency}
            />
          </div>
        ) : (
          <>
            {/* Ribbon Award */}
            <div className={`rounded-2xl border p-3.5 mb-4 text-center ${ribbon.badgeColor}`}>
              <div className="text-[11px] font-semibold opacity-80">
                {t('lifeRibbonLabel', lang)}
              </div>
              <div className="text-base font-extrabold mt-0.5">
                {l(ribbon.title, lang)}
              </div>
              <div className="text-xs opacity-90 mt-1">
                {l(ribbon.description, lang)}
              </div>
            </div>

            {/* Lifetime Stats */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2 text-xs mb-4">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">{t('causeOfDeathLabel', lang)}</span>
                <span className="font-semibold text-slate-900 text-right">
                  {l(record.causeOfDeath, lang)}
                </span>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-200/70 pt-2">
                <span className="text-slate-500">{t('netWorth', lang)}</span>
                <span className="font-bold font-mono-nums text-slate-900">
                  {formatCurrency(record.netWorth, currency, lang)}
                </span>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-200/70 pt-2">
                <span className="text-slate-500">{t('peakSalaryLabel', lang)}</span>
                <span className="font-bold font-mono-nums text-slate-900">
                  {formatCurrency(record.peakSalary, currency, lang)}
                </span>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-200/70 pt-2">
                <span className="text-slate-500">{t('careerLabel', lang)}</span>
                <span className="font-semibold text-slate-900 text-right">
                  {l(record.careerHighlight, lang)}
                </span>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-200/70 pt-2">
                <span className="text-slate-500">{t('childrenLabel', lang)}</span>
                <span className="font-bold font-mono-nums text-slate-900">
                  {record.childrenCount}
                </span>
              </div>
            </div>
          </>
        )}

        {/* Multi-Generation Legacy Succession */}
        {canContinueLegacy && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-3.5 mb-4 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <ActionLogo name="legacy" size={34} />
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-amber-950">
                  {t('legacyContinueTitle', lang)}
                </div>
                <p className="text-[11px] text-amber-800 leading-snug">
                  {t('legacyContinueDesc', lang)}
                </p>
              </div>
            </div>
            <div className="space-y-1.5">
              {livingChildren.map((child) => (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => onContinueAsChild?.(child.id)}
                  className="w-full flex items-center justify-between gap-2 rounded-xl bg-white border border-amber-200 px-3 py-2 text-left hover:bg-amber-100/60 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-slate-900 truncate">
                      {child.name}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {t('ageLabel', lang)} {child.age}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-bold shrink-0">
                    {t('continueAsChildBtn', lang)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2.5">
          {onOpenRibbonGallery && (
            <button
              type="button"
              onClick={onOpenRibbonGallery}
              className="w-full h-10 rounded-2xl border border-purple-200 bg-purple-50/70 text-xs font-extrabold text-purple-900 hover:bg-purple-100/70 flex items-center justify-center gap-2 transition-colors"
            >
              <ActionLogo name="ribbonGallery" size={22} />
              <span>{t('ribbonGalleryTitle', lang)}</span>
            </button>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOpenGraveyard}
              className="h-11 rounded-2xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {t('graveyardTitle', lang)}
            </button>
            <button
              type="button"
              onClick={onStartNewLife}
              className="h-11 rounded-2xl bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700 shadow-sm transition-colors"
            >
              {t('startNewLifeBtn', lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
