import React from 'react';
import { t } from '../data/i18n';
import type { Currency, Language, LifeState } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface PrisonPanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onPrisonAction: (action: 'join_gang' | 'yard_workout' | 'contraband' | 'bribe_guards') => void;
  onAttemptEscape: () => void;
  onLegacyPrisonBehavior: () => void;
  onLegacyPrisonAppeal: () => void;
}

export const PrisonPanel: React.FC<PrisonPanelProps> = ({
  life,
  lang,
  currency,
  onPrisonAction,
  onAttemptEscape,
  onLegacyPrisonBehavior,
  onLegacyPrisonAppeal,
}) => {
  const isMutant = life.isMutant;
  const pState = life.prisonState ?? {
    inGang: false,
    gangName: null,
    yardWorkouts: 0,
    contrabandEarnedUsd: 0,
    escapeAttempts: 0,
  };

  const cardClass = isMutant
    ? 'bg-slate-800/90 border-slate-700 text-slate-100 hover:border-purple-500'
    : 'bg-white border-slate-200 text-slate-900 hover:bg-slate-50';

  return (
    <div className="space-y-3" data-testid="prison-hub-panel">
      {/* Header Banner */}
      <div className="rounded-2xl border border-red-500/40 bg-gradient-to-r from-slate-900 to-red-950 p-4 text-white shadow-md">
        <div className="flex items-center gap-3">
          <ActionLogo name="prison" size={44} />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-black uppercase tracking-wider text-red-300">
              {t('prisonHubTitle', lang)}
            </div>
            <div className="text-base font-black">
              {t('prisonSentenceRemaining', lang)}: {life.prisonYearsLeft} {t('yearsShort', lang)}
            </div>
            <div className="mt-1 flex flex-wrap gap-2 text-xs font-semibold text-slate-300">
              <span>
                {t('prisonGangStatus', lang)}:{' '}
                <strong className="text-amber-300">
                  {pState.inGang && pState.gangName ? pState.gangName[lang] : t('noneLabel', lang)}
                </strong>
              </span>
              <span>•</span>
              <span>
                {t('contrabandEarned', lang)}:{' '}
                <strong className="text-emerald-300">
                  {formatCurrency(pState.contrabandEarnedUsd, currency, lang)}
                </strong>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Escape Grid Minigame CTA */}
      <button
        type="button"
        onClick={onAttemptEscape}
        className="w-full flex items-center gap-3 rounded-2xl border-2 border-emerald-500 bg-gradient-to-r from-emerald-700 to-teal-700 p-3.5 text-left text-white shadow hover:brightness-110 active:scale-[0.99] transition"
      >
        <ActionLogo name="prisonEscape" size={40} />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-black">{t('btnPrisonEscape', lang)}</div>
          <div className="text-xs font-semibold text-emerald-100">
            {t('btnPrisonEscapeDesc', lang)}
          </div>
        </div>
        <span className="shrink-0 rounded-xl bg-white/20 px-2.5 py-1 text-xs font-black">
          {t('playMinigame', lang)}
        </span>
      </button>

      {/* Core Prison Hub Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {!pState.inGang && (
          <button
            type="button"
            onClick={() => onPrisonAction('join_gang')}
            className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] ${cardClass}`}
          >
            <ActionLogo name="prisonGang" size={36} />
            <div className="min-w-0">
              <div className="text-sm font-extrabold">{t('btnJoinPrisonGang', lang)}</div>
              <div className="text-xs opacity-70">{t('btnJoinPrisonGangDesc', lang)}</div>
            </div>
          </button>
        )}

        <button
          type="button"
          onClick={() => onPrisonAction('yard_workout')}
          className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] ${cardClass}`}
        >
          <ActionLogo name="gym" size={36} />
          <div className="min-w-0">
            <div className="text-sm font-extrabold">{t('btnYardWorkout', lang)}</div>
            <div className="text-xs opacity-70">{t('btnYardWorkoutDesc', lang)}</div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onPrisonAction('contraband')}
          className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] ${cardClass}`}
        >
          <ActionLogo name="contraband" size={36} />
          <div className="min-w-0">
            <div className="text-sm font-extrabold">{t('btnSmuggleContraband', lang)}</div>
            <div className="text-xs opacity-70">{t('btnSmuggleContrabandDesc', lang)}</div>
          </div>
        </button>

        <button
          type="button"
          disabled={life.cash < 5_000}
          onClick={() => onPrisonAction('bribe_guards')}
          className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] disabled:opacity-45 ${cardClass}`}
        >
          <ActionLogo name="blackBudget" size={36} />
          <div className="min-w-0">
            <div className="text-sm font-extrabold">
              {t('btnBribeGuards', lang)} ({formatCurrency(5_000, currency, lang)})
            </div>
            <div className="text-xs opacity-70">{t('btnBribeGuardsDesc', lang)}</div>
          </div>
        </button>

        <button
          type="button"
          onClick={onLegacyPrisonBehavior}
          className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] ${cardClass}`}
        >
          <ActionLogo name="library" size={36} />
          <div className="min-w-0">
            <div className="text-sm font-extrabold">{t('actPrisonBehavior', lang)}</div>
            <div className="text-xs opacity-70">{t('actPrisonBehaviorDesc', lang)}</div>
          </div>
        </button>

        <button
          type="button"
          disabled={life.cash < 1_500}
          onClick={onLegacyPrisonAppeal}
          className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] disabled:opacity-45 ${cardClass}`}
        >
          <ActionLogo name="courtroom" size={36} />
          <div className="min-w-0">
            <div className="text-sm font-extrabold">
              {t('actPrisonAppeal', lang)} ({formatCurrency(1_500, currency, lang)})
            </div>
            <div className="text-xs opacity-70">{t('actPrisonAppealDesc', lang)}</div>
          </div>
        </button>
      </div>
    </div>
  );
};
