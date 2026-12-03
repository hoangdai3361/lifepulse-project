import React, { useEffect, useState } from 'react';
import { getAssetCountryPricing, REAL_ESTATE_CATALOG, VEHICLE_CATALOG } from '../../data/assets';
import { l, ROLE_LABELS, t } from '../../data/i18n';
import { computeNetWorth } from '../../data/ribbons';
import {
  computePersonalCreditSummary,
  getAnnualRentUsd,
  getEffectiveHousingSituation,
  getParentRentApprovalChance,
  getRealEstatePriceMultiplier,
  getRenovationCost,
  MAX_PARENT_RENT_YEARS,
  MIN_PARENT_RENT_YEARS,
  RENTAL_HOUSING_TIERS,
} from '../../game/engine';
import type { Currency, RentalHousingTierId } from '../../types';
import { formatCurrency, formatCurrencyExact } from '../../utils/format';
import { ActionLogo } from '../ActionIcons';
import { InfluencePanel } from '../InfluencePanel';
import { InvestmentsPanel } from '../InvestmentsPanel';
import type { ActionDrawerProps } from './shared';

export const AssetsPanel: React.FC<ActionDrawerProps> = ({
  life,
  lang,
  currency,
  initialAssetsSubTab,
  onBuyAsset,
  onSellAsset,
  onToggleHousing,
  onRenovateAsset,
  onRentHousing,
  onEndHousingLease,
  onLeaveParentsHome,
  onAskParentRent,
  onInvest,
  onWithdrawInv,
  onInsiderTrade,
  onDonatePhilanthropy,
  onLobbying,
  onBuildMegaproject,
  onLaunchTickerRush,
  onLaunchInsiderHack,
  onMoveIntoOwnedHouse,
  onDownsizeResidence,
  onPayBankruptcyDebt,
  onBorrowPersonalLoan,
  onRepayPersonalLoan,
}) => {
  const [subTab, setSubTab] = useState<
    'owned' | 'rental' | 'vehicles' | 'realestate' | 'invest' | 'influence'
  >(initialAssetsSubTab ?? 'owned');
  useEffect(() => {
    if (initialAssetsSubTab) {
      setSubTab(initialAssetsSubTab);
    }
  }, [initialAssetsSubTab]);
  const [rentSupportTier, setRentSupportTier] = useState<RentalHousingTierId | null>(null);
  const [rentSupportYears, setRentSupportYears] = useState<number>(1);
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;
  const hasPriorMultiYearRentSupport =
    (life.housing?.parentRentCompletedMultiYearTerms ?? 0) > 0;
  const parentRentYearsLeft = Math.max(
    0,
    life.housing?.parentRentYearsRemaining ??
      (life.housing?.rentCoveredThisYearByParent ? 1 : 0)
  );
  const bankruptcyDebtUsd = Math.max(0, Math.round(life.bankruptcyDebtUsd ?? 0));
  const creditSummary = computePersonalCreditSummary(life);
  const netWorth = computeNetWorth(life);
  const rePriceMult = getRealEstatePriceMultiplier(life);
  const housingInfo = getEffectiveHousingSituation(life);
  const aliveParents = life.relationships.filter(
    (p) => (p.role === 'mother' || p.role === 'father') && p.alive
  );

  return (
    <div className="space-y-4">
      {/* Financial Overview */}
      <div className="rounded-2xl bg-emerald-950 text-white p-4 grid grid-cols-2 gap-3">
        <div title={formatCurrencyExact(life.cash, currency)}>
          <div className="text-[11px] text-emerald-300 font-medium">
            {t('cashBalance', lang)}
          </div>
          <div className="text-base font-extrabold font-mono-nums">
            {formatCurrency(life.cash, currency, lang)}
          </div>
        </div>
        <div title={formatCurrencyExact(netWorth, currency)}>
          <div className="text-[11px] text-emerald-300 font-medium">
            {t('netWorth', lang)}
          </div>
          <div className="text-base font-extrabold font-mono-nums">
            {formatCurrency(netWorth, currency, lang)}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-emerald-300/80">
            {t('annualIncome', lang)}
          </div>
          <div className="text-xs font-bold font-mono-nums text-emerald-200">
            +{formatCurrency(life.lastAnnualIncome, currency, lang)}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-emerald-300/80">
            {t('annualExpenses', lang)}
          </div>
          <div className="text-xs font-bold font-mono-nums text-rose-300">
            -{formatCurrency(life.lastAnnualExpenses, currency, lang)}
          </div>
        </div>
      </div>

      {/* Court-Mandated Bankruptcy Debt Repayment Card */}
      {bankruptcyDebtUsd > 0 && (
        <div
          className="rounded-2xl border-2 border-rose-400 bg-rose-50/90 p-3.5 space-y-2.5"
          data-testid="bankruptcy-debt-card"
        >
          <div className="flex items-start gap-2.5">
            <ActionLogo name="corporateLoanDebt" size={38} />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-black text-rose-950">
                {t('corpBankruptcyDebtCardTitle', lang)}
              </div>
              <div
                className="text-base font-black font-mono-nums text-rose-700 mt-0.5"
                title={formatCurrencyExact(bankruptcyDebtUsd, displayCurrency)}
              >
                -{formatCurrency(bankruptcyDebtUsd, displayCurrency, lang)}
              </div>
              <p className="text-[11px] text-rose-900/85 leading-snug mt-0.5">
                {t('corpBankruptcyDebtCardDesc', lang)}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={life.cash <= 0}
              data-testid="pay-bankruptcy-debt-25-btn"
              onClick={() =>
                onPayBankruptcyDebt(
                  Math.min(life.cash, Math.max(100, Math.round(bankruptcyDebtUsd * 0.25)))
                )
              }
              className="h-9 rounded-xl border border-rose-300 bg-white text-rose-800 text-[11px] font-extrabold hover:bg-rose-100 disabled:opacity-40 transition-colors"
            >
              {t('corpPayDebt25Btn', lang)} (
              {formatCurrency(
                Math.min(life.cash, Math.max(100, Math.round(bankruptcyDebtUsd * 0.25))),
                displayCurrency,
                lang
              )}
              )
            </button>
            <button
              type="button"
              disabled={life.cash <= 0}
              data-testid="pay-bankruptcy-debt-all-btn"
              onClick={() => onPayBankruptcyDebt(Math.min(life.cash, bankruptcyDebtUsd))}
              className="h-9 rounded-xl bg-rose-700 text-white text-[11px] font-extrabold hover:bg-rose-800 disabled:opacity-40 transition-colors"
            >
              {t('corpPayDebtAllBtn', lang)}
            </button>
          </div>
        </div>
      )}

      {/* Housing Status Banner */}
      <div
        className={`rounded-2xl border p-3 flex items-start justify-between gap-2.5 ${
          housingInfo.situation === 'homeless'
            ? 'border-rose-400 bg-rose-50'
            : 'border-slate-200 bg-slate-50'
        }`}
        data-testid="housing-status-banner"
      >
        <div className="flex items-start gap-2.5 min-w-0">
          <ActionLogo
            name={
              housingInfo.situation === 'homeless'
                ? 'homeless'
                : housingInfo.situation === 'rented'
                ? 'rentApartment'
                : 'realestate'
            }
            size={36}
          />
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
              {t('housingStatusLabel', lang)}
            </div>
            <div className="text-xs font-extrabold text-slate-900 leading-snug">
              {l(housingInfo.label, lang)}
              {housingInfo.situation === 'rented' && (
                <span className="ml-1.5 font-mono-nums text-emerald-700 whitespace-nowrap">
                  ({formatCurrency(housingInfo.annualRentUsd, currency, lang)}
                  {t('perYearShort', lang)})
                </span>
              )}
            </div>
            {housingInfo.situation === 'homeless' && (
              <div className="mt-1 space-y-0.5">
                <span className="inline-block px-2 py-0.5 rounded bg-rose-600 text-[10px] font-black text-white">
                  {t('homelessWarningBadge', lang)}
                </span>
                <p className="text-[11px] text-rose-800 leading-snug">
                  {t('homelessMortalityNote', lang)}
                </p>
              </div>
            )}
            {life.housing?.rentCoveredThisYearByParent &&
              housingInfo.situation === 'rented' && (
                <span className="mt-1 inline-block px-2 py-0.5 rounded bg-emerald-100 border border-emerald-300 text-[10px] font-extrabold text-emerald-800">
                  {t('rentCoveredByParentsBadge', lang)}
                  {parentRentYearsLeft > 0
                    ? ` · ${parentRentYearsLeft} ${
                        parentRentYearsLeft === 1
                          ? t('parentRentYearsUnit', lang)
                          : t('parentRentYearsPluralUnit', lang)
                      } ${t('parentRentYearsLeftSuffix', lang)}`
                    : ''}
                </span>
              )}
            {housingInfo.situation === 'parents' && life.age >= 18 && (
              <p className="mt-1 text-[11px] text-amber-800 leading-snug">
                {t('age18StayWithParentsDecayNote', lang)}
              </p>
            )}
          </div>
        </div>
        <div className="shrink-0 flex flex-col gap-1">
          {housingInfo.situation === 'rented' && (
            <button
              type="button"
              onClick={onEndHousingLease}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
            >
              {t('endLeaseBtn', lang)}
            </button>
          )}
          {housingInfo.situation === 'parents' && life.age >= 18 && (
            <button
              type="button"
              onClick={onLeaveParentsHome}
              className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
            >
              {t('moveOutParentsBtn', lang)}
            </button>
          )}
        </div>
      </div>

      {/* Sub Tabs (3x2 clean grid for mobile readability) */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100">
        {(
          [
            { id: 'owned', label: t('ownedAssetsTab', lang) },
            { id: 'rental', label: t('housingRentalTab', lang) },
            { id: 'vehicles', label: t('vehiclesTrophyTab', lang) },
            { id: 'realestate', label: t('realestateTab', lang) },
            { id: 'invest', label: t('investmentsTab', lang) },
            { id: 'influence', label: t('softPowerTabLabel', lang) },
          ] as const
        ).map((st) => (
          <button
            key={st.id}
            type="button"
            data-testid={`assets-subtab-${st.id}`}
            onClick={() => setSubTab(st.id)}
            className={`h-8 rounded-lg text-[11px] font-bold transition-colors truncate px-1.5 ${
              subTab === st.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>

      {subTab === 'rental' && (
        <div className="space-y-3" data-testid="rental-market-panel">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-3.5">
            <div className="text-xs font-extrabold text-indigo-950">
              {t('rentalMarketTitle', lang)}
            </div>
            <div className="text-[11px] text-indigo-800 mt-0.5 leading-relaxed">
              {life.age < 18
                ? t('livingUnder18Note', lang)
                : t('rentalMarketSubtitle', lang)}
            </div>
          </div>

          {/* Your Owned Residences — Move In & Live Here */}
          {life.assets.some((a) => a.category === 'realestate') && (
            <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-3.5 space-y-2">
              <div className="flex items-center gap-2">
                <ActionLogo name="realestate" size={28} />
                <div>
                  <div className="text-xs font-extrabold text-teal-950">
                    {t('ownedHomesMoveInTitle', lang)}
                  </div>
                  <div className="text-[10px] text-teal-800">
                    {t('ownedHomesMoveInHint', lang)}
                  </div>
                </div>
              </div>
              {life.assets
                .filter((a) => a.category === 'realestate')
                .map((home) => {
                  const isCurrentlyLivingHere =
                    home.housingStatus !== 'rent_out' && !life.housing?.activeRentalTierId;
                  return (
                    <div
                      key={home.uid}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white border border-teal-200 px-2.5 py-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {l(home.name, lang)}
                          </span>
                          {home.haunted && (
                            <span className="px-1.5 py-0.5 rounded bg-indigo-900 text-indigo-100 text-[9px] font-black shrink-0">
                              {t('hauntedPropertyBadge', lang)}
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] font-mono-nums text-emerald-700">
                          {formatCurrency(home.currentValue, currency, lang)}
                        </div>
                      </div>
                      {isCurrentlyLivingHere ? (
                        <span className="px-2 py-1 rounded-lg bg-teal-100 text-teal-900 text-[10px] font-extrabold shrink-0">
                          {t('currentlyLivingHereBadge', lang)}
                        </span>
                      ) : (
                        <button
                          type="button"
                          data-testid={`rental-move-in-${home.uid}`}
                          onClick={() => onMoveIntoOwnedHouse(home.uid)}
                          className="h-8 px-2.5 rounded-lg bg-teal-600 text-white text-[11px] font-extrabold hover:bg-teal-700 shrink-0"
                        >
                          {t('moveInLiveHereBtn', lang)}
                        </button>
                      )}
                    </div>
                  );
                })}
            </div>
          )}

          {/* Senior Downsize Residence Option (Age 60+ or Retired) */}
          {(life.age >= 60 || life.seniorLife?.retiredAge != null) &&
            life.assets.some((a) => a.category === 'realestate' && a.currentValue >= 180_000) && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <ActionLogo name="downsizeHome" size={32} />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-amber-950">
                      {t('downsizeHomeBtn', lang)}
                    </div>
                    <div className="text-[10px] text-amber-800 leading-snug">
                      {t('downsizeHomeHint', lang)}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onDownsizeResidence}
                  data-testid="downsize-residence-btn"
                  className="h-8 px-2.5 rounded-lg bg-amber-600 text-white text-[11px] font-extrabold hover:bg-amber-700 shrink-0"
                >
                  {l({ en: 'Downsize', vi: 'Thu hẹp' }, lang)}
                </button>
              </div>
            )}

          {RENTAL_HOUSING_TIERS.map((tier) => {
            const rentUsd = getAnnualRentUsd(tier.id, life.countryCode);
            const isCurrent = life.housing?.activeRentalTierId === tier.id;
            const insufficientCash = life.age >= 18 && life.cash < rentUsd;
            return (
              <div
                key={tier.id}
                className={`rounded-2xl border p-3.5 bg-white space-y-2.5 ${
                  isCurrent ? 'border-emerald-400 ring-1 ring-emerald-300' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3 min-w-0">
                    <ActionLogo name={tier.icon} size={42} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-extrabold text-slate-700">
                          {l(tier.tierBadge, lang)}
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          {l(tier.name, lang)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                        {l(tier.description, lang)}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-2 text-[10px] font-bold">
                        <span className="font-mono-nums text-emerald-700">
                          {t('annualRentLabel', lang)}:{' '}
                          {formatCurrency(rentUsd, lang === 'vi' || currency === 'VND' ? 'VND' : currency, lang)}
                          {t('perYearShort', lang)}
                        </span>
                        {tier.happinessBonus > 0 && (
                          <span className="text-amber-700">
                            +{tier.happinessBonus} {t('statHappiness', lang)}
                          </span>
                        )}
                        {tier.looksBonus > 0 && (
                          <span className="text-pink-700">
                            +{tier.looksBonus} {t('statLooks', lang)}
                          </span>
                        )}
                        {tier.stressRelief > 0 && (
                          <span className="text-teal-700">
                            -{tier.stressRelief} {t('statStress', lang)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {isCurrent ? (
                    <button
                      type="button"
                      onClick={onEndHousingLease}
                      className="flex-1 h-9 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-extrabold hover:bg-emerald-200"
                    >
                      {t('activeLeaseBadge', lang)} · {t('endLeaseBtn', lang)}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={life.age < 18 || life.cash < rentUsd}
                      data-testid={`rent-tier-${tier.id}`}
                      onClick={() => onRentHousing(tier.id)}
                      className="flex-1 h-9 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 disabled:opacity-40"
                    >
                      {insufficientCash
                        ? t('insufficientFundsRentBtn', lang)
                        : t('rentNowBtn', lang)}
                    </button>
                  )}
                  {life.age >= 18 &&
                    aliveParents.length > 0 &&
                    !(isCurrent && Boolean(life.housing?.rentCoveredThisYearByParent)) && (
                      <button
                        type="button"
                        data-testid={`ask-parent-rent-toggle-${tier.id}`}
                        onClick={() => {
                          if (rentSupportTier === tier.id) {
                            setRentSupportTier(null);
                          } else {
                            setRentSupportYears(1);
                            setRentSupportTier(tier.id);
                          }
                        }}
                        className="h-9 px-2.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 text-[11px] font-extrabold hover:bg-amber-200 shrink-0"
                      >
                        {t('askParentRentBtn', lang)}
                      </button>
                    )}
                </div>

                {rentSupportTier === tier.id && aliveParents.length > 0 && (
                  <div
                    className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-2.5"
                    data-testid={`ask-parent-rent-panel-${tier.id}`}
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="text-[11px] font-extrabold text-amber-950">
                        {t('askParentRentTitle', lang)}
                      </div>
                      {hasPriorMultiYearRentSupport && (
                        <span
                          data-testid="parent-rent-repeat-penalty-badge"
                          className="px-2 py-0.5 rounded bg-rose-100 border border-rose-300 text-[10px] font-extrabold text-rose-800"
                        >
                          {t('parentRentRepeatPenaltyBadge', lang)}
                        </span>
                      )}
                    </div>

                    <div className="rounded-lg bg-white border border-amber-200 p-2.5 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-slate-700">
                          {t('parentRentYearsLabel', lang)}
                        </span>
                        <span
                          data-testid="parent-rent-years-value"
                          className="font-mono-nums font-extrabold text-amber-900"
                        >
                          {rentSupportYears}{' '}
                          {rentSupportYears === 1
                            ? t('parentRentYearsUnit', lang)
                            : t('parentRentYearsPluralUnit', lang)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={MIN_PARENT_RENT_YEARS}
                        max={MAX_PARENT_RENT_YEARS}
                        step={1}
                        value={rentSupportYears}
                        data-testid="parent-rent-years-slider"
                        onChange={(e) => setRentSupportYears(Number(e.target.value))}
                        className="w-full accent-amber-600 cursor-pointer"
                      />
                      <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono-nums">
                        <span>
                          {MIN_PARENT_RENT_YEARS} {t('parentRentYearsUnit', lang)}
                        </span>
                        <span className="font-bold text-emerald-700" data-testid="parent-rent-total-cost">
                          {t('parentRentTotalCostLabel', lang)}:{' '}
                          {formatCurrency(rentUsd * rentSupportYears, displayCurrency, lang)}
                        </span>
                        <span>
                          {MAX_PARENT_RENT_YEARS} {t('parentRentYearsPluralUnit', lang)}
                        </span>
                      </div>
                    </div>

                    {aliveParents.map((parent) => {
                      const oddsPct = Math.round(
                        getParentRentApprovalChance(parent, rentUsd, life, rentSupportYears) * 100
                      );
                      const asked = Boolean(life.actedThisYear[`askRent_${parent.id}`]);
                      return (
                        <div
                          key={parent.id}
                          className="flex items-center justify-between gap-2 bg-white rounded-lg border border-amber-200 px-2.5 py-2"
                        >
                          <div className="min-w-0 text-[11px]">
                            <div>
                              <span className="font-bold text-slate-900">{parent.name}</span>{' '}
                              <span className="text-slate-500">
                                ({l(ROLE_LABELS[parent.role], lang)})
                              </span>{' '}
                              <span
                                data-testid={`parent-rent-odds-${parent.id}`}
                                className={`font-mono-nums font-extrabold ${
                                  oddsPct >= 55
                                    ? 'text-emerald-700'
                                    : oddsPct >= 25
                                    ? 'text-amber-700'
                                    : 'text-rose-700'
                                }`}
                              >
                                · {oddsPct}%
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono-nums">
                              {t('parentNetWorthShortLabel', lang)}:{' '}
                              {formatCurrency(parent.netWorth ?? 0, displayCurrency, lang)}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={asked}
                            data-testid={`send-parent-rent-btn-${parent.id}`}
                            onClick={() => {
                              onAskParentRent(parent.id, tier.id, rentSupportYears);
                              setRentSupportTier(null);
                            }}
                            className="px-2.5 py-1.5 rounded-md bg-amber-600 text-white text-[10px] font-bold hover:bg-amber-700 disabled:opacity-40 shrink-0"
                          >
                            {t('sendRentRequestBtn', lang)}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'owned' && (
        <div className="space-y-3">
          {/* Personal Credit & Bank Loans */}
          <div
            className="rounded-2xl border border-amber-200 bg-white p-3.5 space-y-2.5"
            data-testid="personal-loans-card"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <ActionLogo name="corporateLoanDebt" size={32} />
                <div className="text-xs font-black text-slate-900 truncate">
                  {t('personalLoansTitle', lang)}
                </div>
              </div>
              <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-extrabold text-slate-700 font-mono-nums">
                {t('personalCredibilityScoreLabel', lang)}: {creditSummary.credibility}%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-50 p-2 text-[10px]">
              <div>
                <div className="text-slate-500">{t('personalDebtLabel', lang)}</div>
                <div
                  className={`font-mono-nums font-black ${
                    creditSummary.currentDebt > 0 ? 'text-rose-700' : 'text-slate-900'
                  }`}
                  data-testid="personal-debt-value"
                >
                  {formatCurrency(creditSummary.currentDebt, displayCurrency, lang)}
                </div>
              </div>
              <div>
                <div className="text-slate-500">{t('personalCreditLimitLabel', lang)}</div>
                <div
                  className="font-mono-nums font-black text-slate-900"
                  data-testid="personal-credit-limit-value"
                >
                  {formatCurrency(creditSummary.maxCreditLimit, displayCurrency, lang)}
                </div>
              </div>
              <div>
                <div className="text-slate-500">{t('personalRemainingCreditLabel', lang)}</div>
                <div className="font-mono-nums font-black text-emerald-700">
                  {formatCurrency(creditSummary.remainingCreditUsd, displayCurrency, lang)}
                </div>
              </div>
            </div>

            {creditSummary.blocked ? (
              <p className="text-[11px] font-bold text-rose-700 leading-snug">
                {creditSummary.blockReason
                  ? l(creditSummary.blockReason, lang)
                  : t('personalLoanBlockedAgeOrBan', lang)}
              </p>
            ) : (
              <>
                {creditSummary.loanUsedThisYear && (
                  <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1">
                    {t('personalLoanAnnualCapNotice', lang)}
                  </p>
                )}
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { pct: 0.25, labelKey: 'borrowPreset25' as const, testId: 'personal-borrow-25-btn' },
                      { pct: 0.5, labelKey: 'borrowPreset50' as const, testId: 'personal-borrow-50-btn' },
                      { pct: 1.0, labelKey: 'borrowPreset100' as const, testId: 'personal-borrow-100-btn' },
                    ] as const
                  ).map((preset) => {
                    const presetAmt = Math.min(
                      creditSummary.remainingCreditUsd,
                      Math.round(creditSummary.remainingCreditUsd * preset.pct)
                    );
                    const disabled =
                      creditSummary.loanUsedThisYear || presetAmt < 100;
                    return (
                      <button
                        key={preset.labelKey}
                        type="button"
                        disabled={disabled}
                        data-testid={preset.testId}
                        onClick={() => onBorrowPersonalLoan(presetAmt)}
                        className="rounded-xl bg-amber-600 hover:bg-amber-700 text-white px-1.5 py-2 text-[10px] font-extrabold disabled:opacity-40 transition-colors flex flex-col items-center leading-tight"
                      >
                        <span>{t(preset.labelKey, lang)}</span>
                        <span className="font-mono-nums text-[9px] opacity-95 mt-0.5 truncate max-w-full">
                          {formatCurrency(presetAmt, displayCurrency, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {creditSummary.currentDebt > 0 && (
              <div className="space-y-1.5 pt-1 border-t border-slate-100">
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    disabled={life.cash < Math.min(creditSummary.currentDebt, Math.max(100, Math.round(creditSummary.currentDebt * 0.5)))}
                    data-testid="personal-repay-50-btn"
                    onClick={() =>
                      onRepayPersonalLoan(
                        Math.min(
                          creditSummary.currentDebt,
                          Math.max(100, Math.round(creditSummary.currentDebt * 0.5))
                        )
                      )
                    }
                    className="h-8 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 text-[10px] font-extrabold hover:bg-emerald-100 disabled:opacity-40"
                  >
                    {t('personalRepay50Btn', lang)}
                  </button>
                  <button
                    type="button"
                    disabled={life.cash < creditSummary.currentDebt}
                    data-testid="personal-repay-all-btn"
                    onClick={() => onRepayPersonalLoan(creditSummary.currentDebt)}
                    className="h-8 rounded-xl bg-emerald-600 text-white text-[10px] font-extrabold hover:bg-emerald-700 disabled:opacity-40"
                  >
                    {t('personalRepayAllBtn', lang)}
                  </button>
                </div>
                <p className="text-[10px] font-semibold text-rose-700 leading-snug">
                  {t('personalDefaultRiskWarn', lang)}
                </p>
              </div>
            )}
          </div>

          {life.assets.length === 0 ? (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-center text-xs text-slate-500">
              {t('noOwnedAssets', lang)}
            </div>
          ) : (
            life.assets.map((asset) => {
              if (asset.category === 'realestate') {
                const isRented = asset.housingStatus === 'rent_out';
                const hasActiveRentalLease = Boolean(life.housing?.activeRentalTierId);
                const canMoveIn = isRented || hasActiveRentalLease;
                const yieldPct = asset.rentYieldPct ?? 0.075;
                const estGrossRent = Math.round(asset.currentValue * yieldPct);
                const renovateCost = getRenovationCost(asset);
                const renovateCooldownActive =
                  typeof asset.lastRenovatedAge === 'number' &&
                  life.age - asset.lastRenovatedAge < 3;
                const canRenovate = life.cash >= renovateCost && !renovateCooldownActive;

                return (
                  <div
                    key={asset.uid}
                    className="rounded-2xl border border-slate-200 p-3.5 bg-white space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <ActionLogo name={asset.icon ?? 'realestate'} size={40} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900 truncate">
                              {l(asset.name, lang)}
                            </span>
                          </div>
                          <div
                            className="text-xs font-mono-nums text-emerald-700 font-semibold"
                            title={formatCurrencyExact(asset.currentValue, currency)}
                          >
                            {formatCurrency(asset.currentValue, currency, lang)} ·{' '}
                            {t('conditionLabel', lang)} {asset.condition}%
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono-nums">
                            {t('estRentYield', lang)}: {formatCurrency(estGrossRent, currency, lang)} (
                            {(yieldPct * 100).toFixed(1)}%)
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleHousing(asset.uid)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold shrink-0 border transition-colors ${
                          isRented
                            ? 'bg-amber-100 text-amber-900 border-amber-300'
                            : 'bg-teal-50 text-teal-800 border-teal-200'
                        }`}
                      >
                        {isRented ? t('rentOutLabel', lang) : t('liveInLabel', lang)}
                      </button>
                    </div>

                    {canMoveIn && (
                      <button
                        type="button"
                        data-testid={`move-in-${asset.uid}`}
                        onClick={() => onMoveIntoOwnedHouse(asset.uid)}
                        className="w-full h-9 rounded-xl bg-teal-600 text-white text-xs font-extrabold hover:bg-teal-700 flex items-center justify-center gap-2"
                      >
                        <ActionLogo name="realestate" size={20} />
                        <span>{t('moveInLiveHereBtn', lang)}</span>
                      </button>
                    )}

                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleHousing(asset.uid)}
                        className="flex items-center gap-1.5 p-2 rounded-xl border border-amber-200 bg-amber-50/60 hover:bg-amber-100/60 text-[11px] font-bold text-slate-800"
                      >
                        <ActionLogo name="rentToggle" size={24} />
                        <span className="truncate">
                          {isRented ? t('endLeaseAction', lang) : t('rentOutAction', lang)}
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={!canRenovate}
                        onClick={() => onRenovateAsset(asset.uid)}
                        title={formatCurrencyExact(renovateCost, currency)}
                        className="flex items-center gap-1.5 p-2 rounded-xl border border-sky-200 bg-sky-50/60 hover:bg-sky-100/60 text-[11px] font-bold text-slate-800 disabled:opacity-45"
                      >
                        <ActionLogo name="renovate" size={24} />
                        <span className="truncate">
                          {t('renovateBtn', lang)} ({formatCurrency(renovateCost, currency, lang)})
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onSellAsset(asset.uid)}
                        className="flex items-center gap-1.5 p-2 rounded-xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100/60 text-[11px] font-bold text-slate-800"
                      >
                        <ActionLogo name="sellProperty" size={24} />
                        <span className="truncate">{t('sellPropertyBtn', lang)}</span>
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={asset.uid}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3 bg-white"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ActionLogo name={asset.icon ?? 'vehicles'} size={38} />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        {l(asset.name, lang)}
                      </div>
                      <div
                        className="text-xs font-mono-nums text-emerald-700 font-semibold"
                        title={formatCurrencyExact(asset.currentValue, currency)}
                      >
                        {formatCurrency(asset.currentValue, currency, lang)} ·{' '}
                        {t('conditionLabel', lang)} {asset.condition}%
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSellAsset(asset.uid)}
                    className="h-9 px-3 rounded-xl bg-slate-900 text-white text-xs font-bold shrink-0"
                  >
                    {t('sellBtn', lang)}
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}

      {(subTab === 'vehicles' || subTab === 'realestate') && (
        <div className="space-y-2.5">
          {subTab === 'realestate' && rePriceMult < 1 && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-black text-amber-900 flex items-center gap-2">
              <ActionLogo name="worldCrisis" size={24} />
              <span>{t('recessionDiscountBadge', lang)}</span>
            </div>
          )}
          {(subTab === 'vehicles' ? VEHICLE_CATALOG : REAL_ESTATE_CATALOG).map(
            (item) => {
              const countryPricing =
                subTab === 'realestate'
                  ? getAssetCountryPricing(item, life.countryCode)
                  : { price: item.price, annualUpkeep: item.annualUpkeep };
              const displayPrice =
                subTab === 'realestate'
                  ? Math.round(countryPricing.price * rePriceMult)
                  : countryPricing.price;
              const displayCurrency: Currency =
                lang === 'vi' || currency === 'VND' ? 'VND' : currency;
              const affordable = life.age >= 18 && life.cash >= displayPrice;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 p-3 bg-white flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ActionLogo
                      name={item.icon}
                      size={38}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        {l(item.name, lang)}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {l(item.description, lang)}
                      </div>
                      <div
                        className="text-xs font-mono-nums font-bold text-slate-800 mt-0.5"
                        title={formatCurrencyExact(displayPrice, displayCurrency)}
                      >
                        <span className={rePriceMult < 1 && subTab === 'realestate' ? 'text-emerald-700' : ''}>
                          {formatCurrency(displayPrice, displayCurrency, lang)}
                        </span>{' '}
                        ·{' '}
                        <span className="text-slate-500 font-normal">
                          {t('upkeepLabel', lang)}:{' '}
                          {formatCurrency(countryPricing.annualUpkeep, displayCurrency, lang)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!affordable}
                    onClick={() => onBuyAsset(item.id)}
                    className="h-9 px-3.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 disabled:opacity-40 shrink-0"
                  >
                    {t('buyBtn', lang)}
                  </button>
                </div>
              );
            }
          )}
        </div>
      )}

      {subTab === 'invest' && (
        <InvestmentsPanel
          life={life}
          lang={lang}
          currency={currency}
          onInvest={onInvest}
          onWithdrawInv={onWithdrawInv}
          onInsiderTrade={onInsiderTrade}
          onLaunchTickerRush={() => onLaunchTickerRush('market')}
          onLaunchInsiderHack={onLaunchInsiderHack}
        />
      )}

      {subTab === 'influence' && (
        <InfluencePanel
          life={life}
          lang={lang}
          currency={currency}
          onDonate={onDonatePhilanthropy}
          onLobby={onLobbying}
          onBuildMegaproject={onBuildMegaproject}
        />
      )}
    </div>
  );
};

/* ---------------- ACTIVITIES ---------------- */
