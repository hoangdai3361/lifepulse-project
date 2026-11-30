import React from 'react';
import { INVESTMENT_CATALOG } from '../data/assets';
import { l, t } from '../data/i18n';
import { canExecuteInsiderTrade } from '../game/engine';
import { WORLD_CRISES } from '../data/expansionData';
import type { Currency, InvestmentId, Language, LifeState, LocalizedText, MarketCycle } from '../types';
import { formatCurrency, getYearlyActionCount } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface InvestmentsPanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onInvest: (id: InvestmentId, amountUsd: number) => void;
  onWithdrawInv: (id: InvestmentId) => void;
  onInsiderTrade: () => void;
  onLaunchTickerRush?: () => void;
  onLaunchInsiderHack?: () => void;
}

const CYCLE_LABELS: Record<MarketCycle, LocalizedText> = {
  bull: { en: 'Bull Market (+Growth)', vi: 'Thị trường Tăng trưởng (Bull)' },
  sideways: { en: 'Sideways Consolidation', vi: 'Thị trường Đi ngang' },
  recession: { en: 'Recession (Gold Surges)', vi: 'Suy thoái (Vàng Trú ẩn)' },
};

export const InvestmentsPanel: React.FC<InvestmentsPanelProps> = ({
  life,
  lang,
  currency,
  onInvest,
  onWithdrawInv,
  onInsiderTrade,
  onLaunchTickerRush,
  onLaunchInsiderHack,
}) => {
  const cycle = life.marketCycle ?? 'sideways';
  const insiderEligible = canExecuteInsiderTrade(life);
  const frozenYears = life.insiderFreezeYears ?? 0;
  const activeCrisis = life.worldCrisis ? WORLD_CRISES[life.worldCrisis.id] : null;
  const yearlyTxUsed = getYearlyActionCount(life, 'investment_tx');
  const investCapReached = yearlyTxUsed >= 2;
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;

  return (
    <div className="space-y-3">
      {/* Macro Market Cycle Banner */}
      <div
        className={`rounded-2xl border px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-bold ${
          cycle === 'bull'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
            : cycle === 'recession'
              ? 'bg-amber-50 border-amber-300 text-amber-950'
              : 'bg-slate-100 border-slate-200 text-slate-800'
        }`}
      >
        <span>{t('marketCycleBanner', lang)}</span>
        <span className="font-extrabold">{l(CYCLE_LABELS[cycle], lang)}</span>
      </div>

      {/* Annual Cap & Deferred Settlement Hint */}
      <div
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 flex items-center justify-between gap-2 text-[11px]"
        data-testid="investment-yearly-cap-banner"
      >
        <span className="text-slate-600 leading-snug">{t('investmentsDeferredHint', lang)}</span>
        <span
          className={`shrink-0 font-mono-nums font-black px-2 py-0.5 rounded-md ${
            investCapReached ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'
          }`}
        >
          {yearlyTxUsed} / 2
        </span>
      </div>

      {/* Active Decade-Scale World Crisis */}
      {activeCrisis && life.worldCrisis && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 flex items-center gap-2.5 text-rose-950">
          <ActionLogo name="worldCrisis" size={34} />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-black">
              {t('worldCrisisBanner', lang)}: {activeCrisis.title[lang]} ({life.worldCrisis.yearsLeft}{' '}
              {t('yearsShort', lang)})
            </div>
            <div className="text-[11px] font-medium text-rose-800">{activeCrisis.summary[lang]}</div>
          </div>
        </div>
      )}

      {/* Interactive Trading Minigames */}
      {(onLaunchTickerRush || onLaunchInsiderHack) && life.age >= 18 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {onLaunchTickerRush && (
            <button
              type="button"
              disabled={life.cash < 1_000 || frozenYears > 0}
              onClick={onLaunchTickerRush}
              className="flex items-center gap-2.5 rounded-2xl border border-indigo-300 bg-gradient-to-r from-indigo-600 to-violet-600 p-3 text-left text-white shadow hover:brightness-110 disabled:opacity-45 transition"
            >
              <ActionLogo name="tickerRush" size={34} />
              <div className="min-w-0">
                <div className="text-xs font-black truncate">{t('launchTickerRushBtn', lang)}</div>
                <div className="text-[10px] text-indigo-100 truncate">{t('mgTickerDesc', lang)}</div>
              </div>
            </button>
          )}
          {onLaunchInsiderHack && (
            <button
              type="button"
              disabled={frozenYears > 0}
              onClick={onLaunchInsiderHack}
              className="flex items-center gap-2.5 rounded-2xl border border-emerald-400 bg-gradient-to-r from-emerald-700 to-teal-700 p-3 text-left text-white shadow hover:brightness-110 disabled:opacity-45 transition"
            >
              <ActionLogo name="vaultHack" size={34} />
              <div className="min-w-0">
                <div className="text-xs font-black truncate">{t('launchInsiderHackBtn', lang)}</div>
                <div className="text-[10px] text-emerald-100 truncate">{t('mgVaultDesc', lang)}</div>
              </div>
            </button>
          )}
        </div>
      )}

      {frozenYears > 0 && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] font-bold text-rose-800">
          {t('insiderFrozenBadge', lang)} ({frozenYears} {t('yearsLeft', lang)})
        </div>
      )}

      {/* Executive / Politician / Nepo Insider Desk */}
      {insiderEligible && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/75 p-3.5 space-y-2.5">
          <div className="flex items-center gap-3">
            <ActionLogo name="insiderTrade" size={38} />
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-indigo-950">
                {t('insiderTradingTitle', lang)}
              </div>
              <div className="text-[11px] text-indigo-800 leading-snug">
                {t('insiderTradingDesc', lang)}
              </div>
            </div>
          </div>
          <button
            type="button"
            disabled={
              frozenYears > 0 ||
              life.cash < 50_000 ||
              Boolean(life.actedThisYear.insiderTrade)
            }
            onClick={onInsiderTrade}
            className="w-full h-9 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-extrabold disabled:opacity-45 transition-colors"
          >
            {t('executeInsiderBtn', lang)}
          </button>
        </div>
      )}

      {/* 5 Investment Holdings */}
      {INVESTMENT_CATALOG.map((tmpl) => {
        const holding = life.investments.find((i) => i.id === tmpl.id) ?? {
          id: tmpl.id,
          balance: 0,
          totalDeposited: 0,
          lastReturnPct: 0,
        };
        const isBrokerageFrozen =
          frozenYears > 0 &&
          (tmpl.id === 'index' || tmpl.id === 'bluechip' || tmpl.id === 'crypto');

        return (
          <div
            key={tmpl.id}
            className="rounded-2xl border border-slate-200 p-3.5 bg-white space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <ActionLogo
                  name={
                    tmpl.id === 'gold'
                      ? 'gold'
                      : tmpl.id === 'bluechip'
                        ? 'bluechip'
                        : 'investments'
                  }
                  size={38}
                />
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {l(tmpl.name, lang)}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {l(tmpl.riskLabel, lang)} · {l(tmpl.description, lang)}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs">
              <span className="font-mono-nums font-bold text-slate-900">
                {formatCurrency(holding.balance, displayCurrency, lang)}
              </span>
              {holding.lastReturnPct !== 0 && (
                <span
                  className={`font-mono-nums font-bold ${
                    holding.lastReturnPct > 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {holding.lastReturnPct > 0 ? '+' : ''}
                  {holding.lastReturnPct}%
                </span>
              )}
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[500, 2500, 10000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  disabled={investCapReached || isBrokerageFrozen || life.cash < amt}
                  onClick={() => onInvest(tmpl.id, amt)}
                  className="h-8 rounded-lg bg-emerald-600 text-white text-[11px] font-bold font-mono-nums disabled:opacity-35"
                >
                  +{formatCurrency(amt, displayCurrency, lang)}
                </button>
              ))}
              <button
                type="button"
                disabled={isBrokerageFrozen || holding.balance <= 0}
                onClick={() => onWithdrawInv(tmpl.id)}
                className="h-8 rounded-lg border border-slate-200 bg-white text-slate-700 text-[11px] font-bold disabled:opacity-35"
              >
                {t('withdrawBtn', lang)}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
