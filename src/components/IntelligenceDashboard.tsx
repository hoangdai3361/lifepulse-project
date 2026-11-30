import React from 'react';
import { INTELLIGENCE_OPS, INTELLIGENCE_RANKS } from '../data/expansionData';
import { t } from '../data/i18n';
import type { Currency, Language, LifeState } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface IntelligenceDashboardProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onRunOp: (opId: 'espionage' | 'intercept_traitor' | 'deploy_mech' | 'divert_budget') => void;
  onLaunchEspionageMinigame: () => void;
  onPromote: () => void;
  onResign: () => void;
}

export const IntelligenceDashboard: React.FC<IntelligenceDashboardProps> = ({
  life,
  lang,
  currency,
  onRunOp,
  onLaunchEspionageMinigame,
  onPromote,
  onResign,
}) => {
  const intel = life.intelligence;
  if (!intel) return null;

  const currentRank = INTELLIGENCE_RANKS[intel.rankIndex] ?? INTELLIGENCE_RANKS[0];
  const nextRank = INTELLIGENCE_RANKS[intel.rankIndex + 1] ?? null;
  const canPromote =
    nextRank !== null &&
    intel.yearsInAgency >= currentRank.minYears &&
    intel.clearanceScore >= currentRank.minClearance;

  return (
    <div className="space-y-3" data-testid="intelligence-dashboard">
      {/* Classified Agency Header */}
      <div className="rounded-2xl border border-sky-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-4 text-white shadow-lg">
        <div className="flex items-start gap-3">
          <ActionLogo name="intelligence" size={44} />
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-black uppercase tracking-widest text-sky-400">
              {t('intelClassifiedBadge', lang)}
            </div>
            <h3 className="text-base font-black leading-tight">{intel.agencyName[lang]}</h3>
            <div className="mt-1 text-xs font-bold text-sky-200">
              {currentRank.title[lang]} • {t('yearsInRank', lang)}: {intel.yearsInAgency}
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-3.5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-white/5 border border-white/10 p-2">
            <div className="text-[10px] font-bold uppercase text-slate-400">
              {t('intelClearance', lang)}
            </div>
            <div className="text-sm font-black text-sky-300">{intel.clearanceScore}%</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-2">
            <div className="text-[10px] font-bold uppercase text-slate-400">
              {t('intelBlackBudget', lang)}
            </div>
            <div className="text-sm font-black text-amber-300">
              {formatCurrency(intel.blackBudgetUsd, currency, lang)}
            </div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-2">
            <div className="text-[10px] font-bold uppercase text-slate-400">
              {t('auditHeatLabel', lang)}
            </div>
            <div
              className={`text-sm font-black ${
                intel.auditHeat >= 50 ? 'text-rose-400' : 'text-emerald-300'
              }`}
            >
              {intel.auditHeat}%
            </div>
          </div>
        </div>
      </div>

      {/* Classified Operations */}
      <div className="space-y-2">
        <div className="text-xs font-black uppercase tracking-wider opacity-70">
          {t('intelOperationsTitle', lang)}
        </div>
        {INTELLIGENCE_OPS.map((op) => {
          const locked = intel.rankIndex < op.minRank;
          const onClick = op.usesVaultHack
            ? onLaunchEspionageMinigame
            : () => onRunOp(op.id);
          return (
            <button
              key={op.id}
              type="button"
              disabled={locked}
              onClick={onClick}
              className={`w-full flex items-center gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] disabled:opacity-45 ${
                life.isMutant
                  ? 'bg-slate-800 border-slate-700 hover:border-sky-500 text-slate-100'
                  : 'bg-white border-slate-200 hover:bg-sky-50/70 text-slate-900'
              }`}
            >
              <ActionLogo name={op.icon} size={38} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold truncate">{op.title[lang]}</span>
                  {op.usesVaultHack && (
                    <span className="shrink-0 rounded-md bg-emerald-600 px-1.5 py-0.5 text-[10px] font-black text-white">
                      {t('minigameTag', lang)}
                    </span>
                  )}
                </div>
                <div className="text-xs opacity-70">{op.description[lang]}</div>
              </div>
              {locked && (
                <span className="shrink-0 text-[11px] font-black text-amber-600">
                  {INTELLIGENCE_RANKS[op.minRank]?.title[lang]}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Promotion & Resign */}
      <div className="flex flex-wrap gap-2">
        {nextRank && (
          <button
            type="button"
            disabled={!canPromote}
            onClick={onPromote}
            className="flex-1 min-w-[160px] rounded-2xl bg-sky-600 px-4 py-2.5 text-xs font-black text-white shadow hover:bg-sky-500 disabled:opacity-45 transition"
          >
            {t('btnPromoteRank', lang)} → {nextRank.title[lang]}
          </button>
        )}
        <button
          type="button"
          onClick={onResign}
          className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-black text-rose-700 hover:bg-rose-100 transition"
        >
          {t('btnResignAgency', lang)}
        </button>
      </div>
    </div>
  );
};
