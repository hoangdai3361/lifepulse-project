import React from 'react';
import { t } from '../data/i18n';
import type {
  ActionResultPopup,
  Currency,
  FloatingStatPill,
  Language,
} from '../types';
import {
  formatEventCurrency,
  formatLocalizedEventText,
  formatPowerNumber,
} from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface ActionResultModalProps {
  popup: ActionResultPopup;
  lang: Language;
  currency: Currency;
  isMutant: boolean;
  onClose: () => void;
}

function getStatLabel(stat: FloatingStatPill['stat'], lang: Language): string {
  switch (stat) {
    case 'happiness':
      return t('statHappiness', lang);
    case 'health':
      return t('statHealth', lang);
    case 'smarts':
      return t('statSmarts', lang);
    case 'looks':
      return t('statLooks', lang);
    case 'sanity':
      return t('statSanity', lang);
    case 'stress':
      return t('statStress', lang);
    case 'power':
      return t('powerBarLabel', lang);
    case 'threat':
      return t('globalThreatLabel', lang);
    case 'cash':
      return t('cashBalance', lang);
    case 'karma':
      return t('statKarma', lang);
  }
}

function formatDeltaChip(
  pill: FloatingStatPill,
  currency: Currency,
  lang: Language
): string {
  const sign = pill.delta > 0 ? '+' : '';
  if (pill.stat === 'cash') {
    return `${sign}${formatEventCurrency(pill.delta, lang, currency)}`;
  }
  if (pill.stat === 'power') {
    return `${sign}${formatPowerNumber(Math.abs(pill.delta), lang)}`;
  }
  if (pill.stat === 'threat' || pill.stat === 'stress') {
    return `${sign}${pill.delta}%`;
  }
  return `${sign}${pill.delta}`;
}

export const ActionResultModal: React.FC<ActionResultModalProps> = ({
  popup,
  lang,
  currency,
  isMutant,
  onClose,
}) => {
  const isMissedChance = Boolean(popup.missedGoodChance);
  const hideActionOutcomeLabel =
    !isMissedChance &&
    (Boolean(popup.hideActionOutcomeLabel) ||
      popup.icon === 'appearanceBullying' ||
      popup.icon === 'appearanceCyberbully' ||
      popup.icon === 'appearanceAdmiration' ||
      popup.icon === 'appearanceLoveLetter' ||
      popup.icon === 'appearanceWorkplaceRomance' ||
      popup.icon === 'modelScout');
  const headerTone = isMissedChance
    ? isMutant
      ? 'from-amber-700 via-purple-900 to-zinc-900'
      : 'from-amber-600 via-orange-600 to-slate-800'
    : popup.tone === 'crime'
    ? 'from-rose-700 to-purple-900'
    : popup.tone === 'negative'
    ? 'from-rose-600 to-red-700'
    : popup.tone === 'milestone'
    ? 'from-amber-500 to-orange-600'
    : popup.tone === 'positive'
    ? isMutant
      ? 'from-purple-700 to-rose-700'
      : 'from-emerald-600 to-teal-600'
    : isMutant
    ? 'from-zinc-800 to-purple-950'
    : 'from-slate-700 to-slate-800';

  return (
    <div
      key={popup.id}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px] animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      data-testid="action-result-modal"
      data-missed-good-chance={isMissedChance ? 'true' : 'false'}
    >
      <div
        className={`w-full max-w-sm overflow-hidden rounded-3xl border shadow-2xl animate-modal-pop ${
          isMutant
            ? isMissedChance
              ? 'border-amber-500/60 bg-zinc-950 text-zinc-100'
              : 'border-purple-700/70 bg-zinc-950 text-zinc-100'
            : isMissedChance
            ? 'border-amber-300 bg-white text-slate-800'
            : 'border-slate-200 bg-white text-slate-800'
        }`}
      >
        <div className={`bg-gradient-to-r ${headerTone} px-5 py-4 text-white`}>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/15 p-1 shadow-inner shrink-0">
              <ActionLogo name={popup.icon} size={44} />
            </div>
            <div className="min-w-0 flex-1">
              {!hideActionOutcomeLabel && (
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/85">
                  {isMissedChance
                    ? t('missedChanceBadgeLabel', lang)
                    : t('actionOutcomeLabel', lang)}
                </div>
              )}
              <h3
                className={`text-base font-extrabold leading-snug ${
                  isMissedChance ? '' : 'truncate'
                }`}
              >
                {formatLocalizedEventText(popup.title, lang, currency)}
              </h3>
            </div>
          </div>
        </div>

        <div className="space-y-3.5 p-5">
          {popup.subtitle && (
            <div
              className={`inline-flex items-center rounded-xl border px-2.5 py-1 text-[11px] font-extrabold ${
                isMutant
                  ? 'border-amber-500/40 bg-amber-950/40 text-amber-200'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {formatLocalizedEventText(popup.subtitle, lang, currency)}
            </div>
          )}

          <p
            className={`text-sm font-medium leading-relaxed ${
              isMutant ? 'text-zinc-200' : 'text-slate-700'
            }`}
          >
            {formatLocalizedEventText(popup.narrative, lang, currency)}
          </p>

          {isMissedChance && (
            <div
              data-testid="missed-chance-hint"
              className={`rounded-2xl border px-3 py-2 text-xs font-semibold leading-snug ${
                isMutant
                  ? 'border-amber-500/35 bg-amber-950/30 text-amber-200/95'
                  : 'border-amber-200/90 bg-amber-50/85 text-amber-950'
              }`}
            >
              {t('missedChancePopupHint', lang)}
            </div>
          )}

          {popup.deltas.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {popup.deltas.map((pill) => {
                const isPositive =
                  pill.stat === 'threat' || pill.stat === 'stress'
                    ? pill.delta < 0
                    : pill.delta > 0;
                const chipClass = isPositive
                  ? isMutant
                    ? 'border-emerald-700/60 bg-emerald-950/70 text-emerald-300'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : isMutant
                  ? 'border-rose-700/60 bg-rose-950/70 text-rose-300'
                  : 'border-rose-200 bg-rose-50 text-rose-700';

                return (
                  <span
                    key={pill.id}
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-extrabold ${chipClass}`}
                  >
                    <span>{getStatLabel(pill.stat, lang)}</span>
                    <span>{formatDeltaChip(pill, currency, lang)}</span>
                  </span>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            data-testid="action-result-continue-btn"
            className={`w-full rounded-2xl py-3 text-sm font-extrabold text-white shadow-md transition active:scale-[0.98] ${
              isMutant
                ? 'bg-gradient-to-r from-purple-700 to-rose-600 hover:from-purple-600 hover:to-rose-500'
                : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {t('actionResultOkBtn', lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
