import React from 'react';
import { t } from '../data/i18n';
import type { TrialDefenseOption } from '../game/expansionEngine';
import type { Currency, Language, LifeState } from '../types';
import {
  formatCurrency,
  formatEventCurrency,
  formatLocalizedEventText,
} from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface CourtroomTrialModalProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onSelectDefense: (option: TrialDefenseOption) => void;
  onLaunchContradiction: (caseId: string) => void;
  onUseBlackmailDossier?: () => void;
}

export const CourtroomTrialModal: React.FC<CourtroomTrialModalProps> = ({
  life,
  lang,
  currency,
  onSelectDefense,
  onLaunchContradiction,
  onUseBlackmailDossier,
}) => {
  const trial = life.pendingTrial;
  if (!trial) return null;

  const isMutant = life.isMutant;
  const hasNepoStrings = Boolean(life.nepo?.isNepoBaby && life.nepo.protectionActive);
  const canBribe = life.cash >= 25_000;
  const canPrivate = life.cash >= 15_000;
  const canElite = life.cash >= 120_000;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-4"
      data-testid="courtroom-trial-modal"
    >
      <div
        className={`w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border shadow-2xl ${
          isMutant
            ? 'bg-slate-900 border-purple-700/70 text-slate-100'
            : 'bg-white border-amber-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center gap-3.5 px-5 py-4 border-b ${
            isMutant
              ? 'bg-gradient-to-r from-amber-950/90 to-slate-900 border-slate-800'
              : 'bg-gradient-to-r from-amber-600 to-orange-600 border-amber-500 text-white'
          }`}
        >
          <ActionLogo name="courtroom" size={44} />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-black uppercase tracking-wider opacity-90">
              {t('courtroomTitle', lang)}
            </div>
            <h2 className="text-lg font-black leading-tight truncate">
              {trial.chargeTitle[lang]}
            </h2>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Charge Summary Box */}
          <div
            className={`rounded-2xl border p-3.5 text-sm leading-relaxed ${
              isMutant
                ? 'bg-slate-800/80 border-slate-700 text-slate-200'
                : 'bg-amber-50/70 border-amber-200 text-slate-800'
            }`}
          >
            <p className="font-semibold">
              {formatLocalizedEventText(trial.chargeSummary, lang, currency)}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2 text-xs font-extrabold">
              <span
                className={`rounded-lg px-2.5 py-1 ${
                  isMutant
                    ? 'bg-red-950 text-red-300 border border-red-800/60'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {t('possibleSentence', lang)}: {trial.basePrisonYears} {t('yearsShort', lang)}
              </span>
              {trial.fineUsd > 0 && (
                <span
                  className={`rounded-lg px-2.5 py-1 ${
                    isMutant
                      ? 'bg-amber-950 text-amber-300 border border-amber-800/60'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {t('possibleFine', lang)}: {formatEventCurrency(trial.fineUsd, lang, currency)}
                </span>
              )}
              <span
                className={`rounded-lg px-2.5 py-1 ${
                  isMutant
                    ? 'bg-slate-700 text-slate-200'
                    : 'bg-slate-200 text-slate-800'
                }`}
              >
                {t('cashBalance', lang)}: {formatCurrency(life.cash, currency, lang)}
              </span>
            </div>
          </div>

          {/* Interactive Contradiction Spotter Minigame */}
          {!trial.contradictionAttempted && (
            <button
              type="button"
              onClick={() => onLaunchContradiction(trial.contradictionCaseId)}
              className="w-full flex items-center gap-3 rounded-2xl border-2 border-amber-500 bg-gradient-to-r from-amber-500 to-orange-500 p-3.5 text-left text-white shadow-md hover:brightness-105 active:scale-[0.99] transition"
            >
              <ActionLogo name="courtroom" size={40} />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-black">{t('btnCrossExamine', lang)}</div>
                <div className="text-xs font-semibold text-amber-50">
                  {t('btnCrossExamineDesc', lang)}
                </div>
              </div>
              <span className="shrink-0 rounded-xl bg-white/20 px-2.5 py-1 text-xs font-black">
                {t('playMinigame', lang)}
              </span>
            </button>
          )}

          {/* Legal Defense Options */}
          <div className="space-y-2">
            <div className="text-xs font-black uppercase tracking-wider opacity-70">
              {t('chooseDefenseStrategy', lang)}
            </div>

            <button
              type="button"
              onClick={() => onSelectDefense('public_defender')}
              className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] ${
                isMutant
                  ? 'bg-slate-800 border-slate-700 hover:border-slate-500'
                  : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="courtroom" size={34} />
                <div className="min-w-0">
                  <div className="text-sm font-extrabold">{t('defensePublic', lang)}</div>
                  <div className="text-xs opacity-70">{t('defensePublicDesc', lang)}</div>
                </div>
              </div>
              <span className="shrink-0 text-xs font-black text-emerald-600 dark:text-emerald-400">
                {t('freeLabel', lang)}
              </span>
            </button>

            <button
              type="button"
              disabled={!canPrivate}
              onClick={() => onSelectDefense('private_lawyer')}
              className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] disabled:opacity-45 ${
                isMutant
                  ? 'bg-slate-800 border-slate-700 hover:border-sky-500'
                  : 'bg-white border-slate-200 hover:bg-sky-50'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="willDoc" size={34} />
                <div className="min-w-0">
                  <div className="text-sm font-extrabold">{t('defensePrivate', lang)}</div>
                  <div className="text-xs opacity-70">{t('defensePrivateDesc', lang)}</div>
                </div>
              </div>
              <span className="shrink-0 text-xs font-black text-sky-600">
                {formatCurrency(15_000, currency, lang)}
              </span>
            </button>

            <button
              type="button"
              disabled={!canElite}
              onClick={() => onSelectDefense('elite_firm')}
              className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] disabled:opacity-45 ${
                isMutant
                  ? 'bg-slate-800 border-slate-700 hover:border-indigo-500'
                  : 'bg-white border-slate-200 hover:bg-indigo-50'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="expunge" size={34} />
                <div className="min-w-0">
                  <div className="text-sm font-extrabold">{t('defenseElite', lang)}</div>
                  <div className="text-xs opacity-70">{t('defenseEliteDesc', lang)}</div>
                </div>
              </div>
              <span className="shrink-0 text-xs font-black text-indigo-600">
                {formatCurrency(120_000, currency, lang)}
              </span>
            </button>

            <button
              type="button"
              disabled={!canBribe}
              onClick={() => onSelectDefense('bribe_judge')}
              className={`w-full flex items-center justify-between gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] disabled:opacity-45 ${
                isMutant
                  ? 'bg-slate-800 border-red-900/60 hover:border-red-500'
                  : 'bg-rose-50/70 border-rose-200 hover:bg-rose-100/70'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="blackBudget" size={34} />
                <div className="min-w-0">
                  <div className="text-sm font-extrabold">{t('defenseBribe', lang)}</div>
                  <div className="text-xs opacity-70">{t('defenseBribeDesc', lang)}</div>
                </div>
              </div>
              <span className="shrink-0 text-xs font-black text-rose-600">
                {formatCurrency(25_000, currency, lang)}
              </span>
            </button>

            {hasNepoStrings && (
              <button
                type="button"
                onClick={() => onSelectDefense('pull_strings')}
                className="w-full flex items-center justify-between gap-3 rounded-2xl border-2 border-purple-500 bg-purple-600/15 p-3 text-left transition hover:bg-purple-600/25 active:scale-[0.99]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ActionLogo name="nepoCrown" size={34} />
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold">{t('defensePullStrings', lang)}</div>
                    <div className="text-xs opacity-80">{t('defensePullStringsDesc', lang)}</div>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-black text-purple-600">
                  {t('nepoLabel', lang)}
                </span>
              </button>
            )}

            {(life.blackMarket?.blackmailDossiers ?? 0) > 0 && onUseBlackmailDossier && (
              <button
                type="button"
                onClick={onUseBlackmailDossier}
                data-testid="courtroom-blackmail-btn"
                className="w-full flex items-center justify-between gap-3 rounded-2xl border-2 border-amber-500 bg-amber-500/15 p-3 text-left transition hover:bg-amber-500/25 active:scale-[0.99]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ActionLogo name="blackmailDossier" size={34} />
                  <div className="min-w-0">
                    <div className="text-sm font-extrabold">{t('blackmailCourtroomBtn', lang)}</div>
                    <div className="text-xs opacity-80">{t('blackmailCourtroomDesc', lang)}</div>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-black font-mono-nums text-amber-600">
                  ×{life.blackMarket?.blackmailDossiers}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
