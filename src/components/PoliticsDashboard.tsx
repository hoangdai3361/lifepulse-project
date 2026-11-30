import React, { useState } from 'react';
import { COUNTRIES, l, t } from '../data/i18n';
import {
  getEffectiveDiplomacy,
  type DiplomaticActionId,
  type PresidentialActionId,
} from '../game/politicsEngine';
import type { Currency, Language, LifeState, PresidencyState } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface PoliticsDashboardProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onUpdatePolicy: (
    patch: Partial<{
      taxRatePct: number;
      budgets: Partial<PresidencyState['budgets']>;
    }>
  ) => void;
  onRunAction: (action: PresidentialActionId) => void;
  onDiplomacyAction: (targetCode: string, action: DiplomaticActionId) => void;
  onEscalateDefcon: () => void;
  onDeclareWar: (enemyCode: string) => void;
  onNegotiatePeace: () => void;
  onLaunchPeaceMinigame?: () => void;
  onRetire: () => void;
  onQuit: () => void;
}

export const PoliticsDashboard: React.FC<PoliticsDashboardProps> = ({
  life,
  lang,
  currency,
  onUpdatePolicy,
  onRunAction,
  onDiplomacyAction,
  onEscalateDefcon,
  onDeclareWar,
  onNegotiatePeace,
  onLaunchPeaceMinigame,
  onRetire,
  onQuit,
}) => {
  const [subTab, setSubTab] = useState<'policy' | 'diplomacy' | 'war'>('policy');
  const rivalCountries = COUNTRIES.filter((c) => c.code !== life.countryCode);
  const [selectedEnemy, setSelectedEnemy] = useState<string>(rivalCountries[0]?.code ?? 'US');

  const p = life.presidency;
  if (!p || !life.career) return null;

  const actionsRemaining = Math.max(0, 3 - p.yearlyActionsUsed);

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white p-4 shadow-md border border-blue-800/60">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <ActionLogo name="politics" size={44} />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400 text-slate-950">
                  {t('presidencySuiteTitle', lang)}
                </span>
                {p.activeWar && (
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-600 text-white animate-pulse">
                    {t('warActiveBadge', lang)}
                  </span>
                )}
              </div>
              <h4 className="text-base font-extrabold truncate mt-1">
                {l(life.career.title, lang)}
              </h4>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[10px] font-semibold text-blue-200">{t('govActionsLeft', lang)}</div>
            <div className="text-sm font-black font-mono-nums text-amber-300">
              {actionsRemaining}/3
            </div>
          </div>
        </div>

        {/* National KPIs */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-white/10 p-2.5 border border-white/10">
            <div className="text-[10px] font-semibold text-blue-200">{t('gdpLabel', lang)}</div>
            <div className="text-xs font-black font-mono-nums mt-0.5 truncate">
              {formatCurrency(p.gdpUsd, currency, lang)}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-2.5 border border-white/10">
            <div className="text-[10px] font-semibold text-blue-200">{t('gdpGrowthLabel', lang)}</div>
            <div
              className={`text-xs font-black font-mono-nums mt-0.5 ${
                p.gdpGrowthPct >= 0 ? 'text-emerald-300' : 'text-rose-300'
              }`}
            >
              {p.gdpGrowthPct >= 0 ? '+' : ''}
              {p.gdpGrowthPct.toFixed(1)}%
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-2.5 border border-white/10">
            <div className="text-[10px] font-semibold text-blue-200">
              {t('publicApprovalLabel', lang)}
            </div>
            <div
              className={`text-xs font-black font-mono-nums mt-0.5 ${
                p.publicApproval >= 50
                  ? 'text-emerald-300'
                  : p.publicApproval >= 25
                    ? 'text-amber-300'
                    : 'text-rose-400'
              }`}
            >
              {p.publicApproval}%
            </div>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-2xl">
        <button
          type="button"
          data-testid="politics-tab-policy"
          onClick={() => setSubTab('policy')}
          className={`h-9 rounded-xl text-[11px] font-bold transition-all truncate px-1 ${
            subTab === 'policy'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t('presidencyTabPolicy', lang)}
        </button>
        <button
          type="button"
          data-testid="politics-tab-diplomacy"
          onClick={() => setSubTab('diplomacy')}
          className={`h-9 rounded-xl text-[11px] font-bold transition-all truncate px-1 ${
            subTab === 'diplomacy'
              ? 'bg-white text-indigo-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t('presidencyTabDiplomacy', lang)}
        </button>
        <button
          type="button"
          data-testid="politics-tab-war"
          onClick={() => setSubTab('war')}
          className={`h-9 rounded-xl text-[11px] font-bold transition-all truncate px-1 ${
            subTab === 'war'
              ? 'bg-white text-red-700 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t('presidencyTabWar', lang)}
        </button>
      </div>

      {subTab === 'policy' ? (
        <div className="space-y-3">
          {/* Tax Slider */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span>{t('taxRateSlider', lang)}</span>
              <span className="font-mono-nums text-blue-700">{p.taxRatePct}%</span>
            </div>
            <input
              type="range"
              min={10}
              max={55}
              step={1}
              value={p.taxRatePct}
              onChange={(e) => onUpdatePolicy({ taxRatePct: Number(e.target.value) })}
              aria-label={t('taxRateSlider', lang)}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {/* 4 Budget Sliders */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5">
            <div className="text-xs font-extrabold text-slate-800">
              {t('budgetAllocationTitle', lang)}
            </div>
            {(
              [
                { key: 'healthcare', label: t('healthcareBudget', lang), accent: 'accent-emerald-600' },
                { key: 'education', label: t('educationBudget', lang), accent: 'accent-blue-600' },
                { key: 'military', label: t('militaryBudget', lang), accent: 'accent-red-600' },
                { key: 'infrastructure', label: t('infrastructureBudget', lang), accent: 'accent-amber-600' },
              ] as const
            ).map((b) => (
              <div key={b.key} className="space-y-1">
                <div className="flex justify-between text-[11px] font-semibold text-slate-700">
                  <span>{b.label}</span>
                  <span className="font-mono-nums">{p.budgets[b.key]}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={55}
                  step={1}
                  value={p.budgets[b.key]}
                  onChange={(e) =>
                    onUpdatePolicy({ budgets: { [b.key]: Number(e.target.value) } })
                  }
                  aria-label={b.label}
                  className={`w-full cursor-pointer ${b.accent}`}
                />
              </div>
            ))}
          </div>

          {/* Governance Actions */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onRunAction('pressConference')}
              className="w-full flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left hover:bg-slate-50 active:scale-[0.99] transition-all"
            >
              <ActionLogo name="campaign" size={38} />
              <span className="text-xs font-bold text-slate-900">
                {t('pressConferenceBtn', lang)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onRunAction('decree')}
              className="w-full flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left hover:bg-slate-50 active:scale-[0.99] transition-all"
            >
              <ActionLogo name="decree" size={38} />
              <span className="text-xs font-bold text-slate-900">
                {t('controversialDecreeBtn', lang)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onRunAction('embezzle')}
              className="w-full flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50/70 p-3 text-left hover:bg-rose-100/70 active:scale-[0.99] transition-all"
            >
              <ActionLogo name="crime" size={38} />
              <span className="text-xs font-bold text-rose-900">
                {t('embezzleFundsBtn', lang)}
              </span>
            </button>
          </div>
        </div>
      ) : subTab === 'diplomacy' ? (
        <div className="space-y-3" data-testid="politics-diplomacy-panel">
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-3">
            <div className="flex items-center gap-2.5">
              <ActionLogo name="diplomacyMatrix" size={34} />
              <div className="text-xs font-extrabold text-slate-900">
                {t('diplomacyMatrixTitle', lang)}
              </div>
            </div>
            <div className="space-y-2.5">
              {(() => {
                const diploMap = getEffectiveDiplomacy(p);
                return rivalCountries.map((rc) => {
                  const rel = diploMap[rc.code] ?? {
                    countryCode: rc.code,
                    status: 'neutral' as const,
                    score: 50,
                  };
                  const statusLabel =
                    rel.status === 'allied'
                      ? t('diploAllied', lang)
                      : rel.status === 'friendly'
                      ? t('diploFriendly', lang)
                      : rel.status === 'sanctioned'
                      ? t('diploSanctioned', lang)
                      : rel.status === 'at_war'
                      ? t('diploAtWar', lang)
                      : t('diploNeutral', lang);
                  const statusTone =
                    rel.status === 'allied' || rel.status === 'friendly'
                      ? 'text-emerald-700'
                      : rel.status === 'sanctioned' || rel.status === 'at_war'
                      ? 'text-rose-700'
                      : 'text-slate-600';

                  return (
                    <div
                      key={rc.code}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-base">{rc.flag}</span>
                          <span className="text-xs font-extrabold text-slate-900 truncate">
                            {l(rc.name, lang)}
                          </span>
                        </div>
                        <div className="text-[11px] font-bold font-mono-nums shrink-0">
                          <span className={statusTone}>{statusLabel}</span> · {rel.score}/100
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          disabled={actionsRemaining <= 0 || rel.status === 'at_war'}
                          onClick={() => onDiplomacyAction(rc.code, 'trade_deal')}
                          data-testid={`diplo-trade-${rc.code}`}
                          className="min-h-[38px] flex items-center justify-center gap-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold hover:bg-emerald-700 disabled:opacity-40 px-1.5"
                        >
                          <ActionLogo name="diplomacyMatrix" size={16} />
                          <span className="truncate">{t('tradeDealBtn', lang)}</span>
                        </button>
                        <button
                          type="button"
                          disabled={actionsRemaining <= 0}
                          onClick={() => onDiplomacyAction(rc.code, 'sanctions')}
                          data-testid={`diplo-sanctions-${rc.code}`}
                          className="min-h-[38px] flex items-center justify-center gap-1 rounded-lg bg-amber-600 text-white text-[11px] font-bold hover:bg-amber-700 disabled:opacity-40 px-1.5"
                        >
                          <ActionLogo name="sanctions" size={16} />
                          <span className="truncate">{t('sanctionsBtn', lang)}</span>
                        </button>
                        <button
                          type="button"
                          disabled={actionsRemaining <= 0}
                          onClick={() => onDiplomacyAction(rc.code, 'cyber_warfare')}
                          data-testid={`diplo-cyber-${rc.code}`}
                          className="min-h-[38px] flex items-center justify-center gap-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold hover:bg-slate-800 disabled:opacity-40 px-1.5"
                        >
                          <ActionLogo name="cyberWar" size={16} />
                          <span className="truncate">{t('cyberWarBtn', lang)}</span>
                        </button>
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* DEFCON Readiness & Nuclear Brinkmanship */}
          {(() => {
            const defcon = p.defconLevel ?? 5;
            return (
              <div
                className="rounded-2xl border border-slate-800 bg-zinc-950 text-white p-3.5 space-y-2.5"
                data-testid="defcon-panel"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <ActionLogo name="defcon" size={34} />
                    <div>
                      <div className="text-xs font-extrabold text-amber-300">
                        {t('defconLevelLabel', lang)}
                      </div>
                      <div className="text-[11px] font-mono-nums text-slate-300">
                        DEFCON {defcon} / 5
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 font-mono-nums text-[11px] font-extrabold">
                    {[5, 4, 3, 2, 1].map((lvl) => (
                      <span
                        key={lvl}
                        className={`w-6 h-6 rounded-md flex items-center justify-center ${
                          lvl === defcon
                            ? lvl <= 2
                              ? 'bg-red-600 text-white'
                              : 'bg-amber-400 text-slate-950'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {lvl}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-zinc-400 leading-snug">
                  {t('defconDesc', lang)}
                </p>
                <button
                  type="button"
                  onClick={onEscalateDefcon}
                  data-testid="escalate-defcon-btn"
                  className={`w-full min-h-[42px] rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 transition ${
                    defcon === 1
                      ? 'bg-red-600 hover:bg-red-500 text-white'
                      : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                  }`}
                >
                  <ActionLogo name="defcon" size={22} />
                  <span>
                    {defcon === 1
                      ? t('nuclearBrinkmanshipBtn', lang)
                      : t('escalateDefconBtn', lang)}
                  </span>
                </button>
              </div>
            );
          })()}

          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">{t('warsWonLabel', lang)}</span>
            <span className="text-sm font-black font-mono-nums text-emerald-700">
              {p.warsWon} / {p.warsWon + p.warsLost}
            </span>
          </div>

          {p.activeWar ? (
            <div className="rounded-2xl border-2 border-red-300 bg-red-50 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ActionLogo name="war" size={38} />
                  <div>
                    <div className="text-[10px] font-black uppercase text-red-700">
                      {t('warActiveBadge', lang)}
                    </div>
                    <div className="text-sm font-extrabold text-slate-900">
                      vs {l(p.activeWar.enemyName, lang)}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-red-700 font-mono-nums">
                  {p.activeWar.yearsAtWar} {t('yearsShort', lang)}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white p-2 border border-red-200">
                  <div className="text-[10px] font-semibold text-slate-500">
                    {t('yourForcesLabel', lang)}
                  </div>
                  <div className="text-xs font-black text-blue-700 font-mono-nums">
                    {p.activeWar.militaryStrength}%
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2 border border-red-200">
                  <div className="text-[10px] font-semibold text-slate-500">
                    {t('enemyForcesLabel', lang)}
                  </div>
                  <div className="text-xs font-black text-red-700 font-mono-nums">
                    {p.activeWar.enemyStrength}%
                  </div>
                </div>
                <div className="rounded-xl bg-white p-2 border border-red-200">
                  <div className="text-[10px] font-semibold text-slate-500">
                    {t('casualtiesLabel', lang)}
                  </div>
                  <div className="text-xs font-black text-slate-900 font-mono-nums">
                    {p.activeWar.casualties.toLocaleString('en-US')}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onNegotiatePeace}
                className="w-full flex items-center justify-center gap-2.5 h-11 rounded-2xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 active:scale-[0.99] transition-all"
              >
                <ActionLogo name="peace" size={28} />
                <span>{t('negotiatePeaceBtn', lang)}</span>
              </button>
              {onLaunchPeaceMinigame && (
                <button
                  type="button"
                  onClick={onLaunchPeaceMinigame}
                  className="w-full flex items-center justify-center gap-2.5 h-11 rounded-2xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 active:scale-[0.99] transition-all"
                >
                  <ActionLogo name="diplomacyTug" size={28} />
                  <span>{t('peaceTreatyMinigameBtn', lang)}</span>
                </button>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center gap-3">
                <ActionLogo name="war" size={40} />
                <div className="text-xs font-extrabold text-slate-900">
                  {t('declareWarTitle', lang)}
                </div>
              </div>
              <select
                value={selectedEnemy}
                onChange={(e) => setSelectedEnemy(e.target.value)}
                aria-label={t('declareWarTitle', lang)}
                className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-900"
              >
                {rivalCountries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {l(c.name, lang)}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => onDeclareWar(selectedEnemy)}
                className="w-full h-11 rounded-2xl bg-red-600 text-white text-xs font-extrabold hover:bg-red-700 active:scale-[0.98] transition-all"
              >
                {t('declareWarBtn', lang)}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Retire / Quit */}
      <div className="flex gap-2 pt-1">
        {life.age >= 60 && (
          <button
            type="button"
            onClick={onRetire}
            className="flex-1 h-10 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
          >
            {t('retireBtn', lang)}
          </button>
        )}
        <button
          type="button"
          onClick={onQuit}
          className="flex-1 h-10 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 hover:bg-slate-100"
        >
          {t('quitBtn', lang)}
        </button>
      </div>
    </div>
  );
};
