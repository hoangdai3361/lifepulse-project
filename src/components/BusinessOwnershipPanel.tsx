import React, { useState } from 'react';
import {
  COMPANIES_FOR_SALE,
  getCredibilityTier,
  MIN_STARTUP_SEED_USD,
  STARTUP_SECTORS,
  type StartupSectorSpec,
} from '../data/company';
import { l, t } from '../data/i18n';
import type { FoundStartupInput } from '../game/engine';
import type { Currency, Language, LifeState } from '../types';
import { formatCurrency, formatCurrencyExact } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface BusinessOwnershipPanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onFoundStartup: (input: FoundStartupInput) => void;
  onBuyoutCompany: (listingId: string) => void;
}

export const BusinessOwnershipPanel: React.FC<BusinessOwnershipPanelProps> = ({
  life,
  lang,
  currency,
  onFoundStartup,
  onBuyoutCompany,
}) => {
  // Base-currency rule: strictly display VND when playing in Vietnamese
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;

  const [mode, setMode] = useState<'startup' | 'buyout'>('startup');
  const [companyName, setCompanyName] = useState('');
  const [sectorId, setSectorId] = useState<StartupSectorSpec['id']>('ai_software');
  const maxSeed = Math.max(
    MIN_STARTUP_SEED_USD,
    Math.min(Math.max(life.cash, MIN_STARTUP_SEED_USD), 50_000_000)
  );
  const [seedUsd, setSeedUsd] = useState<number>(
    Math.min(Math.max(MIN_STARTUP_SEED_USD, Math.round(life.cash * 0.25)), maxSeed)
  );

  const banUntil = life.businessBanUntilAge ?? null;
  const isBanned = banUntil !== null && banUntil > life.age;
  const personalCred = Math.round(life.personalCredibility ?? 60);
  const credTier = getCredibilityTier(personalCred);

  const canFound =
    !isBanned && life.age >= 18 && life.cash >= MIN_STARTUP_SEED_USD && life.prisonYearsLeft === 0;
  const effectiveSeed = Math.max(MIN_STARTUP_SEED_USD, Math.min(seedUsd, maxSeed));
  const sliderStep = maxSeed >= 5_000_000 ? 50_000 : maxSeed >= 500_000 ? 10_000 : 5_000;

  const tiers: Array<{
    id: 'small' | 'midcap' | 'megacap';
    labelKey: 'buyoutTierSmall' | 'buyoutTierMid' | 'buyoutTierMega';
  }> = [
    { id: 'small', labelKey: 'buyoutTierSmall' },
    { id: 'midcap', labelKey: 'buyoutTierMid' },
    { id: 'megacap', labelKey: 'buyoutTierMega' },
  ];

  return (
    <div className="space-y-3" data-testid="business-ownership-panel">
      {/* Personal Business Credibility Bar */}
      <div
        className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2"
        data-testid="personal-credibility-card"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ActionLogo name="corpCredibility" size={30} />
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold text-slate-900 truncate">
                {t('personalCredibilityTitle', lang)}
              </div>
              <div className="text-[10px] text-slate-500 truncate">
                {l(credTier.label, lang)}
              </div>
            </div>
          </div>
          <span
            className={`shrink-0 px-2 py-0.5 rounded-lg border text-[11px] font-black font-mono-nums ${credTier.badgeClass}`}
          >
            {personalCred}%
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${credTier.barColorClass}`}
            style={{ width: `${personalCred}%` }}
          />
        </div>
      </div>

      {/* Bankruptcy Business Ban Banner */}
      {isBanned && (
        <div
          className="rounded-2xl border-2 border-rose-400 bg-rose-50 p-3 flex items-start gap-2.5"
          data-testid="business-ban-banner"
        >
          <ActionLogo name="bankruptcyAlert" size={36} />
          <div className="min-w-0">
            <div className="text-xs font-black text-rose-900">
              {t('corpBusinessBanActiveTitle', lang)}
            </div>
            <p className="text-[11px] text-rose-800 leading-snug mt-0.5">
              {t('corpBusinessBanActiveDesc', lang)} {banUntil}.
            </p>
          </div>
        </div>
      )}

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100">
        <button
          type="button"
          onClick={() => setMode('startup')}
          data-testid="business-tab-startup"
          className={`flex items-center justify-center gap-1.5 h-9 rounded-lg text-xs font-extrabold transition-colors px-2 ${
            mode === 'startup'
              ? 'bg-white text-indigo-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ActionLogo name="foundStartup" size={20} />
          <span className="truncate">{t('foundStartupTitle', lang)}</span>
        </button>
        <button
          type="button"
          onClick={() => setMode('buyout')}
          data-testid="business-tab-buyout"
          className={`flex items-center justify-center gap-1.5 h-9 rounded-lg text-xs font-extrabold transition-colors px-2 ${
            mode === 'buyout'
              ? 'bg-white text-amber-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ActionLogo name="buyoutCompany" size={20} />
          <span className="truncate">{t('buyoutMarketTitle', lang)}</span>
        </button>
      </div>

      {mode === 'startup' ? (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5 space-y-3.5">
          <div className="flex items-start gap-3">
            <ActionLogo name="foundStartup" size={40} />
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-indigo-950">
                {t('foundStartupTitle', lang)}
              </div>
              <p className="text-[11px] text-indigo-900/80 leading-snug mt-0.5">
                {t('foundStartupDesc', lang)}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="startup-name-input"
              className="block text-[11px] font-extrabold text-slate-700"
            >
              {t('companyNameLabel', lang)}
            </label>
            <input
              id="startup-name-input"
              type="text"
              maxLength={40}
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder={t('companyNamePlaceholder', lang)}
              className="w-full h-10 rounded-xl border border-indigo-200 bg-white px-3 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-extrabold text-slate-700">
              {t('sectorSelectLabel', lang)}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {STARTUP_SECTORS.map((sec) => {
                const selected = sectorId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSectorId(sec.id)}
                    className={`rounded-xl border p-2.5 text-left transition-all ${
                      selected
                        ? 'bg-indigo-700 text-white border-indigo-700 shadow-xs'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="text-xs font-extrabold leading-tight">
                      {l(sec.name, lang)}
                    </div>
                    <div
                      className={`text-[10px] mt-0.5 leading-snug line-clamp-2 ${
                        selected ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {l(sec.description, lang)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-indigo-100 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs font-bold">
              <span className="text-slate-700">{t('seedInvestmentLabel', lang)}</span>
              <span
                className="font-mono-nums font-extrabold text-indigo-700"
                title={formatCurrencyExact(effectiveSeed, displayCurrency)}
              >
                {formatCurrency(effectiveSeed, displayCurrency, lang)}
              </span>
            </div>
            <input
              type="range"
              min={MIN_STARTUP_SEED_USD}
              max={maxSeed}
              step={sliderStep}
              value={effectiveSeed}
              disabled={!canFound}
              onChange={(e) => setSeedUsd(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex items-center justify-between text-[10px] font-mono-nums text-slate-500">
              <span>{formatCurrency(MIN_STARTUP_SEED_USD, displayCurrency, lang)}</span>
              <span>
                {t('cashBalance', lang)}: {formatCurrency(life.cash, displayCurrency, lang)}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={!canFound || life.cash < effectiveSeed}
            onClick={() =>
              onFoundStartup({
                companyName,
                sectorId,
                seedInvestmentUsd: effectiveSeed,
              })
            }
            data-testid="launch-startup-submit-btn"
            className="w-full h-11 rounded-2xl bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-700 disabled:opacity-45 shadow-sm transition-colors"
          >
            {t('launchStartupBtn', lang)} · {formatCurrency(effectiveSeed, displayCurrency, lang)}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3 flex items-start gap-3">
            <ActionLogo name="buyoutCompany" size={38} />
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-amber-950">
                {t('buyoutMarketTitle', lang)}
              </div>
              <p className="text-[11px] text-amber-900/80 leading-snug mt-0.5">
                {t('buyoutMarketDesc', lang)}
              </p>
            </div>
          </div>

          {tiers.map((tier) => {
            const listings = COMPANIES_FOR_SALE.filter((c) => c.tier === tier.id);
            return (
              <div key={tier.id} className="space-y-2">
                <h4 className="text-[11px] font-extrabold uppercase tracking-wide text-slate-600 px-1">
                  {t(tier.labelKey, lang)}
                </h4>
                {listings.map((item) => {
                  const affordable =
                    !isBanned &&
                    life.age >= 18 &&
                    life.prisonYearsLeft === 0 &&
                    life.cash >= item.askingPriceUsd;
                  return (
                    <div
                      key={item.id}
                      data-testid={`buyout-card-${item.id}`}
                      className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-extrabold text-slate-900 leading-snug">
                            {l(item.name, lang)}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            {l(item.sector, lang)} · {item.employees.toLocaleString('en-US')}{' '}
                            {t('headcountLabel', lang)}
                          </div>
                        </div>
                        <span className="shrink-0 rounded-lg bg-amber-100 text-amber-950 px-2 py-0.5 text-[10px] font-black font-mono-nums">
                          {item.ticker}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-50 border border-slate-100 p-2 text-[10px]">
                        <div className="min-w-0">
                          <div className="text-slate-500 truncate">{t('annualRevenue', lang)}</div>
                          <div className="font-extrabold font-mono-nums text-slate-900 truncate">
                            {formatCurrency(item.annualRevenueUsd, displayCurrency, lang)}
                          </div>
                        </div>
                        <div className="min-w-0">
                          <div className="text-slate-500 truncate">{t('netProfit', lang)}</div>
                          <div className="font-extrabold font-mono-nums text-emerald-700 truncate">
                            +{formatCurrency(item.netProfitUsd, displayCurrency, lang)}
                          </div>
                        </div>
                        <div className="min-w-0">
                          <div className="text-slate-500 truncate">{t('askingPriceLabel', lang)}</div>
                          <div
                            className="font-extrabold font-mono-nums text-amber-700 truncate"
                            title={formatCurrencyExact(item.askingPriceUsd, displayCurrency)}
                          >
                            {formatCurrency(item.askingPriceUsd, displayCurrency, lang)}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={!affordable}
                        onClick={() => onBuyoutCompany(item.id)}
                        data-testid={`buyout-btn-${item.id}`}
                        className="w-full h-9 rounded-xl bg-amber-600 text-white text-xs font-extrabold hover:bg-amber-700 disabled:opacity-40 transition-colors"
                      >
                        {t('buyoutNowBtn', lang)} ·{' '}
                        {formatCurrency(item.askingPriceUsd, displayCurrency, lang)}
                      </button>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
