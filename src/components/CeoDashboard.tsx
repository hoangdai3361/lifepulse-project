import React, { useMemo, useState } from 'react';
import {
  ACQUISITION_TARGETS,
  BANKRUPTCY_LOSS_STREAK_LIMIT,
  FACILITY_TEMPLATES,
  FLAGSHIP_PRODUCT_TEMPLATES,
  getCountryBusinessEconomics,
  getCredibilityTier,
  getProductCatalogForTrack,
  IPO_CREDIBILITY_REQUIREMENT,
  IPO_PROFIT_YEARS_REQUIREMENT,
  IPO_VALUATION_REQUIREMENT_USD,
  MACRO_CYCLE_SPECS,
  MAX_CEO_YEARLY_ACTIONS,
  MAX_COMPANY_PRODUCTS,
  MORALE_ACTIVITIES,
  PAY_TIER_LIST,
  PRODUCT_PRICING_TIERS,
} from '../data/company';
import { l, t } from '../data/i18n';
import {
  ensureCompanyHydrated,
  estimateCompanySaleValuationUsd,
  getMaxCorporateLoanUsd,
  getTotalFacilityCapacity,
  getTotalFacilityStaffCap,
  type CeoStrategyActionId,
  type LaunchProductInput,
} from '../game/companyEngine';
import type {
  Currency,
  EmployeePayTier,
  FacilityKind,
  Language,
  LifeState,
  MoraleActivityId,
  ProductCategoryId,
  ProductLifecycleStage,
  ProductPricingTier,
} from '../types';
import { formatCurrency, formatCurrencyExact, getYearlyActionCount } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface CeoDashboardProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onCeoUpdateComp: (
    patch: Partial<{
      ceoSalary: number;
      ceoBonusPct: number;
      dividendPayoutPct: number;
      payTier: EmployeePayTier;
    }>
  ) => void;
  onCeoHeadcount: (direction: 'hire' | 'downsize') => void;
  onCeoStrategy: (action: CeoStrategyActionId) => void;
  onCeoAcquire: (targetId: string, mode: 'cash' | 'debt') => void;
  onCeoTakePublic: () => void;
  onCeoStockAction: (action: 'issueDividend' | 'sellShares' | 'buyback') => void;
  onCeoInjectCapital: (amountUsd: number) => void;
  onCeoLaunchProduct: (input: LaunchProductInput) => void;
  onCeoLaunchPortfolioProduct: (templateId: string) => void;
  onCeoUpdateProductControls: (
    productId: string,
    patch: Partial<{ unitPriceUsd: number; productionUnits: number; marketingBudgetUsd: number }>
  ) => void;
  onCeoRetirePortfolioProduct: (productId: string) => void;
  onCeoSelectProductSupplier: (productId: string, supplierId: string) => void;
  onCeoAcquireFacility: (kind: FacilityKind, mode: 'buy' | 'lease') => void;
  onCeoUpgradeFacility: (facilityId: string) => void;
  onCeoSellOrCloseFacility: (facilityId: string) => void;
  onCeoRunMoraleActivity: (activityId: MoraleActivityId) => void;
  onCeoHireConsultant: () => void;
  onCeoRunFinancialAudit: () => void;
  onCeoBorrowLoan: (amountUsd: number) => void;
  onCeoRepayLoan: (amountUsd: number) => void;
  onCeoSellCompanyOutright: () => void;
  onLaunchMnaMinigame: () => void;
  onLaunchIpoTicker: () => void;
  onRetire: () => void;
  onQuitCareer: () => void;
}

type CorpTabId = 'products' | 'suppliers' | 'facilities' | 'finance';

function lifecycleLabelKey(stage: ProductLifecycleStage) {
  if (stage === 'launch') return 'corpLifecycleLaunch' as const;
  if (stage === 'growth') return 'corpLifecycleGrowth' as const;
  if (stage === 'mature') return 'corpLifecycleMature' as const;
  return 'corpLifecycleDeclining' as const;
}

export const CeoDashboard: React.FC<CeoDashboardProps> = ({
  life,
  lang,
  currency,
  onCeoUpdateComp,
  onCeoHeadcount,
  onCeoStrategy,
  onCeoAcquire,
  onCeoTakePublic,
  onCeoStockAction,
  onCeoInjectCapital,
  onCeoLaunchProduct,
  onCeoLaunchPortfolioProduct,
  onCeoUpdateProductControls,
  onCeoRetirePortfolioProduct,
  onCeoSelectProductSupplier,
  onCeoAcquireFacility,
  onCeoUpgradeFacility,
  onCeoSellOrCloseFacility,
  onCeoRunMoraleActivity,
  onCeoHireConsultant,
  onCeoRunFinancialAudit,
  onCeoBorrowLoan,
  onCeoRepayLoan,
  onCeoSellCompanyOutright,
  onLaunchMnaMinigame,
  onLaunchIpoTicker,
  onRetire,
  onQuitCareer,
}) => {
  // Base-currency rule: strictly render VND whenever language === 'vi'
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;

  const [activeTab, setActiveTab] = useState<CorpTabId>('products');
  const [showInjectForm, setShowInjectForm] = useState(false);
  const [injectPct, setInjectPct] = useState(20);
  const [showFlagshipForm, setShowFlagshipForm] = useState(false);
  const [flagshipName, setFlagshipName] = useState('');
  const [flagshipCategory, setFlagshipCategory] = useState<ProductCategoryId>('ai_model');
  const [flagshipPricing, setFlagshipPricing] = useState<ProductPricingTier>('mass_market');
  const [flagshipRdUsd, setFlagshipRdUsd] = useState<number>(350_000);
  const [flagshipMarketing, setFlagshipMarketing] = useState<boolean>(true);
  const [confirmSell, setConfirmSell] = useState(false);

  const co = useMemo(
    () => (life.company ? ensureCompanyHydrated(life.company, life.countryCode) : null),
    [life.company, life.countryCode]
  );

  if (!co) return null;

  const econ = getCountryBusinessEconomics(life.countryCode);
  const cred = Math.round(co.credibility ?? 55);
  const credTier = getCredibilityTier(cred);
  const lossStreak = co.consecutiveLossYears ?? 0;
  const macroSpec = MACRO_CYCLE_SPECS[co.macroCycle ?? 'stable'];
  const activeProducts = (co.products ?? []).filter((p) => !p.retired);
  const catalog = getProductCatalogForTrack(co.trackId);
  const activeTemplateIds = new Set(activeProducts.map((p) => p.templateId));
  const launchableTemplates = catalog.filter((tpl) => !activeTemplateIds.has(tpl.templateId));

  const totalCap = getTotalFacilityCapacity(co);
  const usedUnits = activeProducts.reduce((s, p) => s + p.productionUnits, 0);
  const capPct = Math.min(100, Math.round((usedUnits / Math.max(1, totalCap)) * 100));
  const staffCap = getTotalFacilityStaffCap(co);

  const loanMeta = getMaxCorporateLoanUsd(co);
  const txUsed = getYearlyActionCount(life, 'investment_tx');
  const investCapReached = txUsed >= 2;
  const corpLoanUsed = getYearlyActionCount(life, 'corp_loan') >= 1;
  const corpLaunchUsed = getYearlyActionCount(life, 'corp_launch_product') >= 1;
  const corpSupplierUsed = getYearlyActionCount(life, 'corp_supplier_change') >= 2;
  const corpFacilityUsed = getYearlyActionCount(life, 'corp_facility_action') >= 2;
  const corpRndUsed = getYearlyActionCount(life, 'corp_rnd') >= 1;
  const corpMktUsed = getYearlyActionCount(life, 'corp_marketing') >= 1;
  const corpMnaUsed = getYearlyActionCount(life, 'corp_mna') >= 1;
  const corpDivUsed = getYearlyActionCount(life, 'corp_stock_issueDividend') >= 1;
  const corpSellShUsed = getYearlyActionCount(life, 'corp_stock_sellShares') >= 1;
  const corpBuybackUsed = getYearlyActionCount(life, 'corp_stock_buyback') >= 1;
  const saleValUsd = estimateCompanySaleValuationUsd(co);
  const afterTaxExitUsd = Math.round(saleValUsd * co.ceoOwnershipPct * 0.8);
  const actionsLeft = Math.max(0, MAX_CEO_YEARLY_ACTIONS - co.yearlyActionsUsed);

  const ipoEligible =
    !co.isPublic &&
    co.valuation >= IPO_VALUATION_REQUIREMENT_USD &&
    co.consecutiveProfitYears >= IPO_PROFIT_YEARS_REQUIREMENT &&
    cred >= IPO_CREDIBILITY_REQUIREMENT;

  const rndCost = Math.max(150_000, Math.round(co.annualRevenue * 0.11));
  const mktCost = Math.max(120_000, Math.round(co.annualRevenue * 0.09));
  const maxInjectUsd = Math.max(0, Math.floor(life.cash));
  const injectAmountUsd = Math.max(
    Math.min(10_000, maxInjectUsd),
    Math.round((maxInjectUsd * injectPct) / 100)
  );
  const selectedFlagshipTpl =
    FLAGSHIP_PRODUCT_TEMPLATES.find((f) => f.id === flagshipCategory) ??
    FLAGSHIP_PRODUCT_TEMPLATES[0];

  const stockDeltaPct =
    co.prevStockPrice > 0
      ? Number((((co.stockPrice - co.prevStockPrice) / co.prevStockPrice) * 100).toFixed(1))
      : 0;

  return (
    <div className="space-y-3.5" data-testid="ceo-dashboard">
      {/* Executive Overview Header */}
      <div className="rounded-2xl bg-slate-900 text-white p-3.5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <ActionLogo name="ceoCrown" size={40} />
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 truncate">
                {co.isPublic ? `${co.exchangeName} · ${co.ticker}` : l(co.sector, lang)}
              </div>
              <div className="text-sm font-black truncate">{l(co.name, lang)}</div>
              <span
                className={`mt-1 inline-block rounded-md border px-1.5 py-0.5 text-[10px] font-extrabold ${macroSpec.badgeClass}`}
              >
                {t('corpMacroCycleLabel', lang)}: {l(macroSpec.label, lang)}
              </span>
            </div>
          </div>
          <span className="shrink-0 rounded-lg bg-white/10 px-2 py-1 text-[10px] font-mono-nums font-bold text-slate-200">
            {Math.round(co.ceoOwnershipPct * 100)}%
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div
            className="rounded-xl bg-white/10 p-2"
            title={formatCurrencyExact(co.valuation, displayCurrency)}
          >
            <div className="text-[10px] text-slate-300">{t('companyValuation', lang)}</div>
            <div className="font-mono-nums font-black text-amber-300 truncate">
              {formatCurrency(co.valuation, displayCurrency, lang)}
            </div>
          </div>
          <div
            className="rounded-xl bg-white/10 p-2"
            title={formatCurrencyExact(co.cashReserves, displayCurrency)}
          >
            <div className="text-[10px] text-slate-300">{t('cashReserves', lang)}</div>
            <div
              className={`font-mono-nums font-black truncate ${
                co.cashReserves >= 0 ? 'text-emerald-300' : 'text-rose-400'
              }`}
            >
              {formatCurrency(co.cashReserves, displayCurrency, lang)}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-2">
            <div className="text-[10px] text-slate-300">{t('annualRevenue', lang)}</div>
            <div className="font-mono-nums font-bold text-white truncate">
              {formatCurrency(co.annualRevenue, displayCurrency, lang)}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-2">
            <div className="text-[10px] text-slate-300">{t('netProfit', lang)}</div>
            <div
              className={`font-mono-nums font-bold truncate ${
                co.netProfit >= 0 ? 'text-emerald-300' : 'text-rose-400'
              }`}
            >
              {co.netProfit >= 0 ? '+' : ''}
              {formatCurrency(co.netProfit, displayCurrency, lang)}
            </div>
          </div>
        </div>
      </div>

      {/* Corporate Credibility Bar (Thanh Tín nhiệm) */}
      <div
        className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2"
        data-testid="corp-credibility-bar"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ActionLogo name="corpCredibility" size={32} />
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-slate-900 truncate">
                {t('corpCredibilityTitle', lang)}
              </div>
              <div className="text-[10px] text-slate-500 leading-tight line-clamp-1">
                {l(credTier.description, lang)}
              </div>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-lg border px-2 py-0.5 text-[10px] font-black ${credTier.badgeClass}`}
          >
            {l(credTier.label, lang)} · {cred}%
          </span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${credTier.barColorClass}`}
            style={{ width: `${cred}%` }}
          />
        </div>
      </div>

      {/* Profitability Streak / 5-Year Bankruptcy Warning Banner */}
      <div
        data-testid="bankruptcy-streak-banner"
        className={`rounded-2xl border p-3 flex items-start gap-2.5 ${
          lossStreak >= 3
            ? 'border-rose-500 bg-rose-50 text-rose-950'
            : lossStreak > 0
            ? 'border-amber-400 bg-amber-50 text-amber-950'
            : 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
        }`}
      >
        <ActionLogo
          name={lossStreak > 0 ? 'bankruptcyAlert' : 'corpCredibility'}
          size={34}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black">
              {lossStreak > 0
                ? `${t('corpLossStreakWarning', lang)}: ${lossStreak} / ${BANKRUPTCY_LOSS_STREAK_LIMIT}`
                : `${t('corpProfitStreakHealthy', lang)}: ${co.consecutiveProfitYears}`}
            </span>
            <span className="text-[10px] font-mono-nums font-extrabold opacity-80">
              {t('boardApproval', lang)}: {Math.round(co.boardApproval)}%
            </span>
          </div>
          <p className="text-[11px] leading-snug mt-0.5 opacity-90">
            {lossStreak >= 3
              ? t('corpBankruptcyCriticalAlert', lang)
              : t('corpBankruptcyThresholdHint', lang)}
          </p>
        </div>
      </div>

      {/* 4 Touch-Friendly Corporate Sub-Tabs */}
      <div
        className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-slate-100 border border-slate-200"
        data-testid="ceo-subtabs"
      >
        {(
          [
            { id: 'products', icon: 'productPortfolio', label: 'corpTabProducts' },
            { id: 'suppliers', icon: 'supplierNetwork', label: 'corpTabSuppliers' },
            { id: 'facilities', icon: 'facilitiesPayroll', label: 'corpTabFacilitiesHr' },
            { id: 'finance', icon: 'businessConsultant', label: 'corpTabFinanceExit' },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              data-testid={`ceo-tab-${tab.id}`}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl text-[10px] font-extrabold transition-all ${
                active
                  ? 'bg-white text-slate-900 shadow-xs ring-1 ring-slate-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ActionLogo name={tab.icon} size={22} />
              <span className="truncate w-full text-center leading-tight">
                {t(tab.label, lang)}
              </span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: PRODUCTS & PRODUCTION ==================== */}
      {activeTab === 'products' && (
        <div className="space-y-3" data-testid="ceo-panel-products">
          {/* Production Capacity Bar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-800">
              <span>{t('corpFacilityCapUsage', lang)}</span>
              <span className="font-mono-nums text-indigo-700">
                {usedUnits.toLocaleString('en-US')} / {totalCap.toLocaleString('en-US')} ({capPct}%)
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${capPct >= 95 ? 'bg-amber-500' : 'bg-indigo-600'}`}
                style={{ width: `${capPct}%` }}
              />
            </div>
          </div>

          {/* Active Product Portfolio Cards */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h4 className="text-xs font-black text-slate-800">
                {t('corpActiveProductsTitle', lang)} ({activeProducts.length}/{MAX_COMPANY_PRODUCTS})
              </h4>
            </div>

            {activeProducts.map((prod) => {
              const sup = prod.suppliers.find((s) => s.id === prod.supplierId) ?? prod.suppliers[0];
              const minPrice = Math.max(2, Math.round(prod.marketBasePriceUsd * 0.45));
              const maxPrice = Math.round(prod.marketBasePriceUsd * 2.4);
              const otherUnits = usedUnits - prod.productionUnits;
              const maxProdUnits = Math.max(prod.productionUnits, totalCap - otherUnits);
              const unitStep = maxProdUnits >= 20_000 ? 500 : maxProdUnits >= 4_000 ? 100 : 50;
              const estCogsUsd = Math.round(
                prod.productionUnits * sup.unitCostUsd * macroSpec.supplierCostMultiplier
              );

              return (
                <div
                  key={prod.id}
                  data-testid={`product-card-${prod.templateId}`}
                  className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-black text-slate-900 leading-snug">
                        {l(prod.name, lang)}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[10px] font-bold">
                        <span className="rounded bg-indigo-50 text-indigo-800 px-1.5 py-0.5">
                          {t(lifecycleLabelKey(prod.lifecycleStage), lang)}
                        </span>
                        <span className="text-emerald-700">
                          {t('corpDemandLabel', lang)} {prod.demand}%
                        </span>
                        <span className="text-amber-700">
                          {t('corpCompetitionLabel', lang)} {prod.competition}%
                        </span>
                        <span className="text-sky-700">
                          {t('corpQualityLabel', lang)} {prod.quality}%
                        </span>
                      </div>
                    </div>
                    {activeProducts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onCeoRetirePortfolioProduct(prod.id)}
                        className="shrink-0 rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-[10px] font-extrabold text-rose-700 hover:bg-rose-100"
                      >
                        {t('corpRetireProductBtn', lang)}
                      </button>
                    )}
                  </div>

                  {/* Unit Price Control */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-slate-600">
                        {t('corpRetailPriceLabel', lang)} ({t('corpMarketPriceHint', lang)}:{' '}
                        {formatCurrency(prod.marketBasePriceUsd, displayCurrency, lang)})
                      </span>
                      <span className="font-mono-nums font-extrabold text-indigo-800">
                        {formatCurrency(prod.unitPriceUsd, displayCurrency, lang)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={minPrice}
                      max={maxPrice}
                      step={Math.max(1, Math.round(prod.marketBasePriceUsd * 0.04))}
                      value={prod.unitPriceUsd}
                      onChange={(e) =>
                        onCeoUpdateProductControls(prod.id, {
                          unitPriceUsd: Number(e.target.value),
                        })
                      }
                      className="w-full accent-indigo-600"
                    />
                  </div>

                  {/* Annual Production Volume Control */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-slate-600">{t('corpProductionUnitsLabel', lang)}</span>
                      <span className="font-mono-nums font-extrabold text-slate-900">
                        {prod.productionUnits.toLocaleString('en-US')}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(unitStep, maxProdUnits)}
                      step={unitStep}
                      value={prod.productionUnits}
                      onChange={(e) =>
                        onCeoUpdateProductControls(prod.id, {
                          productionUnits: Number(e.target.value),
                        })
                      }
                      className="w-full accent-emerald-600"
                    />
                    <div className="flex items-center justify-between text-[10px] font-mono-nums text-slate-500">
                      <span>
                        {t('corpUnitCostLabel', lang)}:{' '}
                        {formatCurrency(sup.unitCostUsd, displayCurrency, lang)}
                      </span>
                      <span>
                        {t('corpEstCogsLabel', lang)}:{' '}
                        {formatCurrency(estCogsUsd, displayCurrency, lang)}
                      </span>
                    </div>
                  </div>

                  {/* Marketing Allocation Control */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-slate-600">{t('corpMarketingBudgetLabel', lang)}</span>
                      <span className="font-mono-nums font-extrabold text-amber-800">
                        {formatCurrency(prod.marketingBudgetUsd, displayCurrency, lang)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(150_000, Math.round(co.annualRevenue * 0.25))}
                      step={5_000}
                      value={prod.marketingBudgetUsd}
                      onChange={(e) =>
                        onCeoUpdateProductControls(prod.id, {
                          marketingBudgetUsd: Number(e.target.value),
                        })
                      }
                      className="w-full accent-amber-600"
                    />
                  </div>

                  {/* Prior Year Performance Strip */}
                  <div className="rounded-xl bg-slate-50 border border-slate-100 p-2 grid grid-cols-2 gap-2 text-[10px]">
                    <div>
                      <span className="text-slate-500">{t('corpLastYearSalesLabel', lang)}:</span>{' '}
                      <span className="font-mono-nums font-bold text-slate-900">
                        {prod.lastUnitsSold.toLocaleString('en-US')} /{' '}
                        {prod.lastUnitsProduced.toLocaleString('en-US')}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500">{t('corpUnsoldWriteOffShort', lang)}:</span>{' '}
                      <span
                        className={`font-mono-nums font-bold ${
                          prod.lastWriteOffUsd > 0 ? 'text-rose-700' : 'text-emerald-700'
                        }`}
                      >
                        {formatCurrency(prod.lastWriteOffUsd, displayCurrency, lang)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Launch New Product Line */}
          {activeProducts.length < MAX_COMPANY_PRODUCTS && launchableTemplates.length > 0 && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3 space-y-2">
              <div className="flex items-center gap-2">
                <ActionLogo name="productPortfolio" size={28} />
                <span className="text-xs font-black text-indigo-950">
                  {t('corpLaunchNewProductTitle', lang)}
                </span>
              </div>
              <div className="space-y-1.5">
                {launchableTemplates.slice(0, 4).map((tpl) => {
                  const launchCost = Math.round(tpl.launchCostUsd * econ.facilityCostMultiplier);
                  return (
                    <div
                      key={tpl.templateId}
                      className="rounded-xl bg-white border border-indigo-100 p-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 truncate">
                          {l(tpl.name, lang)}
                        </div>
                        <div className="text-[10px] text-slate-500 font-mono-nums">
                          {t('corpDemandLabel', lang)} {tpl.baseDemand}% ·{' '}
                          {t('corpMarketPriceHint', lang)}:{' '}
                          {formatCurrency(tpl.marketBasePriceUsd, displayCurrency, lang)}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={corpLaunchUsed || co.cashReserves < launchCost}
                        onClick={() => onCeoLaunchPortfolioProduct(tpl.templateId)}
                        className="shrink-0 rounded-xl bg-indigo-600 text-white px-2.5 py-1.5 text-[10px] font-extrabold hover:bg-indigo-700 disabled:opacity-40"
                      >
                        {t('corpLaunchProductBtn', lang)} ·{' '}
                        {formatCurrency(launchCost, displayCurrency, lang)}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Flagship R&D Product Designer (Preserved) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2">
            <button
              type="button"
              onClick={() => setShowFlagshipForm((v) => !v)}
              className="w-full flex items-center justify-between gap-2 text-left"
            >
              <div className="flex items-center gap-2">
                <ActionLogo name="productLaunch" size={28} />
                <span className="text-xs font-extrabold text-slate-900">
                  {t('launchProductTitle', lang)}
                </span>
              </div>
              <span className="text-[10px] font-extrabold text-indigo-700">
                {actionsLeft}/{MAX_CEO_YEARLY_ACTIONS}
              </span>
            </button>
            {showFlagshipForm && (
              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <input
                  type="text"
                  maxLength={40}
                  value={flagshipName}
                  onChange={(e) => setFlagshipName(e.target.value)}
                  placeholder={l(selectedFlagshipTpl.defaultProductName, lang)}
                  className="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-900"
                />
                <div className="grid grid-cols-2 gap-1.5">
                  {FLAGSHIP_PRODUCT_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        setFlagshipCategory(tpl.id);
                        setFlagshipRdUsd(Math.max(tpl.minRdUsd, flagshipRdUsd));
                      }}
                      className={`rounded-lg border p-1.5 text-[10px] font-bold text-left ${
                        flagshipCategory === tpl.id
                          ? 'bg-indigo-700 text-white border-indigo-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {l(tpl.name, lang)}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {PRODUCT_PRICING_TIERS.map((pt) => (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setFlagshipPricing(pt.id)}
                      className={`rounded-lg border py-1.5 text-[10px] font-extrabold ${
                        flagshipPricing === pt.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {l(pt.label, lang)}
                    </button>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold">
                    <span>{t('rdBudgetLabel', lang)}</span>
                    <span className="font-mono-nums text-indigo-700">
                      {formatCurrency(flagshipRdUsd, displayCurrency, lang)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={selectedFlagshipTpl.minRdUsd}
                    max={Math.max(selectedFlagshipTpl.minRdUsd, Math.min(selectedFlagshipTpl.maxRdUsd, Math.max(selectedFlagshipTpl.minRdUsd, co.cashReserves)))}
                    step={25_000}
                    value={flagshipRdUsd}
                    onChange={(e) => setFlagshipRdUsd(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
                <label className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                  <span>{t('marketingBlitzLabel', lang)}</span>
                  <input
                    type="checkbox"
                    checked={flagshipMarketing}
                    onChange={(e) => setFlagshipMarketing(e.target.checked)}
                    className="h-4 w-4 accent-indigo-600"
                  />
                </label>
                <button
                  type="button"
                  disabled={
                    corpLaunchUsed ||
                    actionsLeft <= 0 ||
                    co.cashReserves <
                      flagshipRdUsd + (flagshipMarketing ? selectedFlagshipTpl.marketingCostUsd : 0)
                  }
                  onClick={() => {
                    onCeoLaunchProduct({
                      productName: flagshipName || selectedFlagshipTpl.defaultProductName.en,
                      categoryId: flagshipCategory,
                      pricingTier: flagshipPricing,
                      rdBudgetUsd: flagshipRdUsd,
                      marketingBlitz: flagshipMarketing,
                    });
                    setShowFlagshipForm(false);
                  }}
                  className="w-full h-9 rounded-xl bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-700 disabled:opacity-40"
                >
                  {t('launchProductBtn', lang)} ·{' '}
                  {formatCurrency(
                    flagshipRdUsd + (flagshipMarketing ? selectedFlagshipTpl.marketingCostUsd : 0),
                    displayCurrency,
                    lang
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: SUPPLIERS ==================== */}
      {activeTab === 'suppliers' && (
        <div className="space-y-3" data-testid="ceo-panel-suppliers">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-3 flex items-start gap-2.5">
            <ActionLogo name="supplierNetwork" size={36} />
            <div className="min-w-0">
              <div className="text-xs font-black text-teal-950">
                {t('corpSupplierSectionTitle', lang)}
              </div>
              <p className="text-[11px] text-teal-900/80 leading-snug mt-0.5">
                {t('corpSupplierSectionDesc', lang)}
              </p>
            </div>
          </div>

          {activeProducts.map((prod) => (
            <div
              key={prod.id}
              className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2"
            >
              <div className="text-xs font-black text-slate-900">{l(prod.name, lang)}</div>
              <div className="space-y-1.5">
                {prod.suppliers.map((sup) => {
                  const isSelected = prod.supplierId === sup.id;
                  const locked = cred < sup.minCredibility;
                  return (
                    <div
                      key={sup.id}
                      data-testid={`supplier-row-${sup.id}`}
                      className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 ${
                        isSelected
                          ? 'border-emerald-400 bg-emerald-50/70'
                          : locked
                          ? 'border-slate-200 bg-slate-50 opacity-75'
                          : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-extrabold text-slate-900 truncate">
                          {l(sup.name, lang)}
                        </div>
                        <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[10px] font-bold text-slate-600 mt-0.5 font-mono-nums">
                          <span>
                            {formatCurrency(sup.unitCostUsd, displayCurrency, lang)}/u
                          </span>
                          <span className="text-sky-700">
                            {t('corpQualityLabel', lang)} {sup.quality}%
                          </span>
                          <span className="text-emerald-700">
                            {t('corpReliabilityLabel', lang)} {sup.reliability}%
                          </span>
                          <span
                            className={sup.defectRiskPct >= 15 ? 'text-rose-700' : 'text-slate-500'}
                          >
                            {t('corpDefectRiskLabel', lang)} {sup.defectRiskPct}%
                          </span>
                        </div>
                        {sup.minCredibility > 0 && (
                          <div className="text-[10px] font-bold text-slate-500 mt-0.5">
                            {t('corpMinCredibilityReq', lang)}: {sup.minCredibility}%
                          </div>
                        )}
                      </div>

                      {isSelected ? (
                        <span className="shrink-0 rounded-lg bg-emerald-600 text-white px-2 py-1 text-[10px] font-black">
                          {t('corpActiveSupplierBadge', lang)}
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={locked || corpSupplierUsed}
                          onClick={() => onCeoSelectProductSupplier(prod.id, sup.id)}
                          className="shrink-0 rounded-xl bg-teal-700 text-white px-2.5 py-1.5 text-[10px] font-extrabold hover:bg-teal-800 disabled:bg-slate-300 disabled:text-slate-600"
                        >
                          {locked
                            ? t('corpLockedSupplierBadge', lang)
                            : t('corpSelectSupplierBtn', lang)}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==================== TAB 3: FACILITIES & HR ==================== */}
      {activeTab === 'facilities' && (
        <div className="space-y-3" data-testid="ceo-panel-facilities">
          {/* Active Facilities */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5">
            <div className="flex items-center gap-2">
              <ActionLogo name="facilitiesPayroll" size={30} />
              <div className="text-xs font-black text-slate-900">
                {t('corpFacilitiesSectionTitle', lang)} ({(co.facilities ?? []).length}/8)
              </div>
            </div>
            {(co.facilities ?? []).map((fac) => {
              const tpl = FACILITY_TEMPLATES[fac.kind];
              const upgCost = Math.round(
                tpl.purchasePriceUsd * 0.55 * fac.level * econ.facilityCostMultiplier
              );
              return (
                <div
                  key={fac.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-900">
                        {l(fac.name, lang)} · {t('corpLevelShort', lang)}
                        {fac.level}
                      </div>
                      <div className="text-[10px] font-mono-nums text-slate-600 mt-0.5">
                        {t('corpCapacityShort', lang)}: {fac.capacityUnits.toLocaleString('en-US')} ·{' '}
                        {t('corpStaffCapShort', lang)}: {fac.staffCap} ·{' '}
                        {t('corpAnnualOverheadShort', lang)}:{' '}
                        {formatCurrency(fac.annualRentUsd, displayCurrency, lang)}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-md bg-slate-200 px-1.5 py-0.5 text-[10px] font-extrabold text-slate-700">
                      {fac.owned ? t('corpOwnedTag', lang) : t('corpLeasedTag', lang)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      disabled={corpFacilityUsed || fac.level >= 5 || co.cashReserves < upgCost}
                      onClick={() => onCeoUpgradeFacility(fac.id)}
                      className="h-8 rounded-lg bg-slate-900 text-white text-[10px] font-extrabold hover:bg-slate-800 disabled:opacity-40"
                    >
                      {t('corpUpgradeFacilityBtn', lang)} ·{' '}
                      {formatCurrency(upgCost, displayCurrency, lang)}
                    </button>
                    <button
                      type="button"
                      disabled={(co.facilities ?? []).length <= 1}
                      onClick={() => onCeoSellOrCloseFacility(fac.id)}
                      className="h-8 rounded-lg border border-rose-200 bg-white text-rose-700 text-[10px] font-extrabold hover:bg-rose-50 disabled:opacity-40"
                    >
                      {fac.owned ? t('corpSellFacilityBtn', lang) : t('corpCloseLeaseBtn', lang)}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expand Facilities */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2">
            <div className="text-xs font-black text-slate-900">
              {t('corpExpandFacilityTitle', lang)}
            </div>
            {(['office', 'warehouse', 'factory'] as const).map((kind) => {
              const tpl = FACILITY_TEMPLATES[kind];
              const buyCost = Math.round(tpl.purchasePriceUsd * econ.facilityCostMultiplier);
              const leaseCost = Math.round(tpl.annualRentUsd * 0.4 * econ.facilityCostMultiplier);
              return (
                <div
                  key={kind}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 space-y-1.5"
                >
                  <div className="text-xs font-extrabold text-slate-900">{l(tpl.name, lang)}</div>
                  <div className="text-[10px] text-slate-600 leading-snug">
                    {l(tpl.description, lang)} (+{tpl.capacityUnits.toLocaleString('en-US')} / +
                    {tpl.staffCap} {t('headcountLabel', lang)})
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      disabled={corpFacilityUsed || co.cashReserves < buyCost}
                      onClick={() => onCeoAcquireFacility(kind, 'buy')}
                      className="h-8 rounded-lg bg-indigo-600 text-white text-[10px] font-extrabold hover:bg-indigo-700 disabled:opacity-40"
                    >
                      {t('corpBuyFacilityBtn', lang)} ·{' '}
                      {formatCurrency(buyCost, displayCurrency, lang)}
                    </button>
                    <button
                      type="button"
                      disabled={corpFacilityUsed || co.cashReserves < leaseCost}
                      onClick={() => onCeoAcquireFacility(kind, 'lease')}
                      className="h-8 rounded-lg bg-sky-600 text-white text-[10px] font-extrabold hover:bg-sky-700 disabled:opacity-40"
                    >
                      {t('corpLeaseFacilityBtn', lang)} ·{' '}
                      {formatCurrency(leaseCost, displayCurrency, lang)}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Workforce & Morale */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-900">
                {t('corpWorkforceEngagementTitle', lang)}
              </span>
              <span className="text-[11px] font-mono-nums font-extrabold text-slate-700">
                {co.employees} / {staffCap}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-bold">
              <div className="rounded-xl bg-slate-50 p-2">
                <span className="text-slate-500">{t('employeeMorale', lang)}:</span>{' '}
                <span className="text-emerald-700">{Math.round(co.employeeMorale)}%</span>
              </div>
              <div className="rounded-xl bg-slate-50 p-2">
                <span className="text-slate-500">{t('corpCompetenceLabel', lang)}:</span>{' '}
                <span className="text-indigo-700">{Math.round(co.employeeCompetence ?? 62)}%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onCeoHeadcount('hire')}
                className="h-9 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700"
              >
                {t('hireStaffBtn', lang)}
              </button>
              <button
                type="button"
                onClick={() => onCeoHeadcount('downsize')}
                className="h-9 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-extrabold hover:bg-rose-100"
              >
                {t('downsizeBtn', lang)}
              </button>
            </div>

            {/* Pay Tiers */}
            <div className="grid grid-cols-2 gap-1.5">
              {PAY_TIER_LIST.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => onCeoUpdateComp({ payTier: pt.id })}
                  className={`rounded-xl border p-2 text-left text-[10px] font-extrabold ${
                    co.payTier === pt.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <div>{l(pt.label, lang)}</div>
                  <div className="font-mono-nums opacity-75">
                    {formatCurrency(
                      Math.round(pt.avgSalaryUsd * econ.wageMultiplier),
                      displayCurrency,
                      lang
                    )}
                    /yr
                  </div>
                </button>
              ))}
            </div>

            {/* Morale Programs */}
            <div className="space-y-1.5">
              {MORALE_ACTIVITIES.map((act) => {
                const actCost = Math.max(
                  Math.round(act.minCostUsd * econ.wageMultiplier),
                  Math.round(co.employees * act.costPerEmployeeUsd * econ.wageMultiplier)
                );
                return (
                  <div
                    key={act.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-2 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-extrabold text-slate-900 truncate">
                        {l(act.name, lang)}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        +{act.moraleGain}% {t('employeeMorale', lang)} · +{act.competenceGain}%{' '}
                        {t('corpCompetenceLabel', lang)}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={Boolean(co.moraleActivityUsedThisYear) || co.cashReserves < actCost}
                      onClick={() => onCeoRunMoraleActivity(act.id)}
                      className="shrink-0 rounded-lg bg-emerald-600 text-white px-2.5 py-1.5 text-[10px] font-extrabold hover:bg-emerald-700 disabled:opacity-40"
                    >
                      {t('corpRunProgramBtn', lang)} ·{' '}
                      {formatCurrency(actCost, displayCurrency, lang)}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CEO Compensation Sliders */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5">
            <div className="text-xs font-black text-slate-900">{t('ceoCompTitle', lang)}</div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold">
                <span>{t('ceoSalaryLabel', lang)}</span>
                <span className="font-mono-nums text-emerald-700">
                  {formatCurrency(co.ceoSalary, displayCurrency, lang)}
                </span>
              </div>
              <input
                type="range"
                min={50_000}
                max={2_500_000}
                step={25_000}
                value={Math.min(2_500_000, co.ceoSalary)}
                onChange={(e) => onCeoUpdateComp({ ceoSalary: Number(e.target.value) })}
                className="w-full accent-slate-900"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-bold">
                <span>{t('ceoBonusLabel', lang)}</span>
                <span className="font-mono-nums">{co.ceoBonusPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={5}
                value={Math.min(50, co.ceoBonusPct)}
                onChange={(e) => onCeoUpdateComp({ ceoBonusPct: Number(e.target.value) })}
                className="w-full accent-slate-900"
              />
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: CONSULTANT, FINANCE & EXIT ==================== */}
      {activeTab === 'finance' && (
        <div className="space-y-3" data-testid="ceo-panel-finance">
          {/* Business Consultant */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-3 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <ActionLogo name="businessConsultant" size={38} />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-black text-blue-950">
                  {t('corpConsultantTitle', lang)}
                </div>
                <p className="text-[11px] text-blue-900/80 leading-snug mt-0.5">
                  {t('corpConsultantDesc', lang)}
                </p>
              </div>
            </div>

            <button
              type="button"
              data-testid="hire-consultant-btn"
              disabled={Boolean(co.consultantUsedThisYear) || co.cashReserves < econ.consultantFeeUsd}
              onClick={onCeoHireConsultant}
              className="w-full h-10 rounded-xl bg-blue-700 text-white text-xs font-extrabold hover:bg-blue-800 disabled:opacity-45"
            >
              {co.consultantUsedThisYear
                ? t('corpConsultantUsedBadge', lang)
                : `${t('corpHireConsultantBtn', lang)} · ${formatCurrency(
                    econ.consultantFeeUsd,
                    displayCurrency,
                    lang
                  )}`}
            </button>

            {co.consultantReport && (
              <div
                className="rounded-xl bg-white border border-blue-200 p-2.5 space-y-2"
                data-testid="consultant-report-card"
              >
                <p className="text-[11px] font-bold text-slate-800 leading-snug">
                  {l(co.consultantReport.advisorNote, lang)}
                </p>
                {co.consultantReport.productAdvice.map((adv) => (
                  <div
                    key={adv.productId}
                    className="rounded-lg bg-slate-50 border border-slate-100 p-2 text-[10px] space-y-0.5"
                  >
                    <div className="font-extrabold text-slate-900">{l(adv.productName, lang)}</div>
                    <div className="text-slate-600 font-mono-nums">
                      {t('corpDemandLabel', lang)}: {adv.forecastDemandPct}% ·{' '}
                      {t('corpSuggestedUnitsLabel', lang)}:{' '}
                      {adv.suggestedUnits.toLocaleString('en-US')}
                    </div>
                    <div className="text-indigo-700 font-mono-nums font-bold">
                      {t('corpRecommendedPriceLabel', lang)}:{' '}
                      {formatCurrency(adv.minRecommendedPriceUsd, displayCurrency, lang)} –{' '}
                      {formatCurrency(adv.maxRecommendedPriceUsd, displayCurrency, lang)}
                    </div>
                    {adv.supplierWarning && (
                      <div className="text-rose-700 font-bold leading-snug">
                        {l(adv.supplierWarning, lang)}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Financial Audit & Executive Strategy */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <ActionLogo name="corpCredibility" size={30} />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900 truncate">
                    {t('corpFinancialAuditTitle', lang)}
                  </div>
                  <div className="text-[10px] text-slate-500 leading-snug">
                    {t('corpFinancialAuditDesc', lang)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                disabled={Boolean(co.auditUsedThisYear) || co.cashReserves < econ.auditFeeUsd}
                onClick={onCeoRunFinancialAudit}
                className="shrink-0 rounded-xl bg-emerald-600 text-white px-2.5 py-2 text-[10px] font-extrabold hover:bg-emerald-700 disabled:opacity-40"
              >
                {t('corpRunAuditBtn', lang)} ·{' '}
                {formatCurrency(econ.auditFeeUsd, displayCurrency, lang)}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                disabled={corpRndUsed || actionsLeft <= 0 || co.cashReserves < rndCost}
                onClick={() => onCeoStrategy('rnd')}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 text-left hover:bg-indigo-50 disabled:opacity-40"
              >
                <ActionLogo name="rnd" size={26} />
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold text-slate-900 truncate">
                    {t('rndActionBtn', lang)} (Lv.{co.rndLevel})
                  </div>
                  <div className="text-[10px] font-mono-nums text-slate-600">
                    {formatCurrency(rndCost, displayCurrency, lang)}
                  </div>
                </div>
              </button>
              <button
                type="button"
                disabled={corpMktUsed || actionsLeft <= 0 || co.cashReserves < mktCost}
                onClick={() => onCeoStrategy('marketing')}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 text-left hover:bg-amber-50 disabled:opacity-40"
              >
                <ActionLogo name="marketing" size={26} />
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold text-slate-900 truncate">
                    {t('marketingActionBtn', lang)}
                  </div>
                  <div className="text-[10px] font-mono-nums text-slate-600">
                    {formatCurrency(mktCost, displayCurrency, lang)}
                  </div>
                </div>
              </button>
            </div>

            {/* Inject Personal Capital */}
            <div className="pt-1 border-t border-slate-100">
              <button
                type="button"
                disabled={investCapReached}
                onClick={() => setShowInjectForm((v) => !v)}
                className="w-full h-9 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-900 text-xs font-extrabold hover:bg-indigo-100 disabled:opacity-40"
              >
                {t('injectPersonalCapitalTitle', lang)} ({txUsed}/2)
              </button>
              {showInjectForm && (
                <div className="mt-2 space-y-2 rounded-xl bg-slate-50 p-2.5">
                  <p className="text-[10px] text-slate-600 leading-snug">
                    {t('investmentsDeferredHint', lang)}
                  </p>
                  <div className="flex justify-between text-[11px] font-bold">
                    <span>{t('injectAmountLabel', lang)}</span>
                    <span className="font-mono-nums text-indigo-800">
                      {formatCurrency(injectAmountUsd, displayCurrency, lang)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={100}
                    step={5}
                    value={injectPct}
                    onChange={(e) => setInjectPct(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                  <button
                    type="button"
                    disabled={investCapReached || injectAmountUsd <= 0 || life.cash < injectAmountUsd}
                    onClick={() => {
                      onCeoInjectCapital(injectAmountUsd);
                      setShowInjectForm(false);
                    }}
                    className="w-full h-9 rounded-xl bg-indigo-600 text-white text-xs font-extrabold disabled:opacity-40"
                  >
                    {t('injectCapitalBtn', lang)} ·{' '}
                    {formatCurrency(injectAmountUsd, displayCurrency, lang)}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Corporate Loans & Debt */}
          <div className="rounded-2xl border border-amber-200 bg-white p-3 space-y-2">
            <div className="flex items-center gap-2">
              <ActionLogo name="corporateLoanDebt" size={32} />
              <div className="text-xs font-black text-slate-900">{t('corpLoansTitle', lang)}</div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-50 p-2 text-[10px]">
              <div>
                <div className="text-slate-500">{t('corpCurrentDebtLabel', lang)}</div>
                <div className="font-mono-nums font-black text-rose-700">
                  {formatCurrency(co.debt, displayCurrency, lang)}
                </div>
              </div>
              <div>
                <div className="text-slate-500">{t('corpAvailableCreditLabel', lang)}</div>
                <div className="font-mono-nums font-black text-slate-900">
                  {formatCurrency(loanMeta.maxAdditionalUsd, displayCurrency, lang)}
                </div>
              </div>
              <div>
                <div className="text-slate-500">{t('corpInterestRateLabel', lang)}</div>
                <div className="font-mono-nums font-black text-amber-800">
                  {loanMeta.aprPct !== null ? `${loanMeta.aprPct}%` : '—'}
                </div>
              </div>
            </div>
            {loanMeta.blocked ? (
              <p className="text-[11px] font-bold text-rose-700">
                {t('corpCreditBlockedNotice', lang)}
              </p>
            ) : (
              <div className="space-y-2">
                {corpLoanUsed && (
                  <p className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">
                    {t('corpLoanYearLockedNotice', lang)}
                  </p>
                )}
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { pct: 0.25, labelKey: 'borrowPreset25' as const, testId: 'corp-borrow-25-btn' },
                      { pct: 0.5, labelKey: 'borrowPreset50' as const, testId: 'corp-borrow-50-btn' },
                      { pct: 1.0, labelKey: 'borrowPreset100' as const, testId: 'corp-borrow-100-btn' },
                    ] as const
                  ).map((preset) => {
                    const presetAmt = Math.min(
                      loanMeta.maxAdditionalUsd,
                      Math.round(loanMeta.maxAdditionalUsd * preset.pct)
                    );
                    return (
                      <button
                        key={preset.labelKey}
                        type="button"
                        disabled={corpLoanUsed || presetAmt < 10_000}
                        data-testid={preset.testId}
                        onClick={() => onCeoBorrowLoan(presetAmt)}
                        className="rounded-xl bg-amber-600 text-white px-1.5 py-1.5 text-[10px] font-extrabold hover:bg-amber-700 disabled:opacity-40 flex flex-col items-center leading-tight"
                      >
                        <span>{t(preset.labelKey, lang)}</span>
                        <span className="font-mono-nums text-[9px] opacity-95 truncate max-w-full">
                          {formatCurrency(presetAmt, displayCurrency, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  disabled={co.debt <= 0 || co.cashReserves < 10_000}
                  onClick={() => onCeoRepayLoan(Math.min(co.debt, Math.max(10_000, Math.round(co.cashReserves * 0.5))))}
                  className="w-full h-9 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 disabled:opacity-40"
                >
                  {t('corpRepayBtn', lang)}
                </button>
              </div>
            )}
          </div>

          {/* IPO, Public Stock & M&A */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5">
            {!co.isPublic ? (
              <>
                <div className="flex items-start gap-2.5">
                  <ActionLogo name="ipoBell" size={34} />
                  <div className="min-w-0">
                    <div className="text-xs font-black text-slate-900">
                      {t('ipoLaunchBtn', lang)} ({co.exchangeName})
                    </div>
                    <p className="text-[10px] text-slate-600 leading-snug mt-0.5">
                      {t('corpIpoRequirementBanner', lang)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!ipoEligible}
                  onClick={onCeoTakePublic}
                  data-testid="ceo-ipo-btn"
                  className="w-full h-10 rounded-xl bg-indigo-700 text-white text-xs font-extrabold hover:bg-indigo-800 disabled:opacity-40"
                >
                  {t('ipoLaunchBtn', lang)}
                </button>
              </>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>
                    {co.ticker} · {formatCurrency(co.stockPrice, displayCurrency, lang)}
                  </span>
                  <span className={stockDeltaPct >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                    {stockDeltaPct >= 0 ? '+' : ''}
                    {stockDeltaPct}%
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    disabled={corpDivUsed}
                    onClick={() => onCeoStockAction('issueDividend')}
                    className="h-9 rounded-xl bg-emerald-600 text-white text-[10px] font-extrabold disabled:opacity-40"
                  >
                    {t('issueDividendBtn', lang)}
                  </button>
                  <button
                    type="button"
                    disabled={corpSellShUsed}
                    onClick={() => onCeoStockAction('sellShares')}
                    className="h-9 rounded-xl bg-amber-600 text-white text-[10px] font-extrabold disabled:opacity-40"
                  >
                    {t('sellSharesBtn', lang)}
                  </button>
                  <button
                    type="button"
                    disabled={corpBuybackUsed}
                    onClick={() => onCeoStockAction('buyback')}
                    className="h-9 rounded-xl bg-indigo-600 text-white text-[10px] font-extrabold disabled:opacity-40"
                  >
                    {t('buybackBtn', lang)}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onLaunchIpoTicker}
                  className="w-full h-8 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-800 text-[10px] font-extrabold"
                >
                  {t('stockMarketTitle', lang)}
                </button>
              </div>
            )}

            {/* M&A Targets */}
            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black text-slate-800">{t('mnaTitle', lang)}</span>
                <button
                  type="button"
                  onClick={onLaunchMnaMinigame}
                  className="text-[10px] font-extrabold text-indigo-700 underline"
                >
                  {t('mnaNegotiateBtn', lang)}
                </button>
              </div>
              {ACQUISITION_TARGETS.filter((tgt) => !co.acquiredIds.includes(tgt.id))
                .slice(0, 2)
                .map((tgt) => (
                  <div
                    key={tgt.id}
                    className="rounded-xl bg-slate-50 border border-slate-100 p-2 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-extrabold text-slate-900 truncate">
                        {l(tgt.name, lang)}
                      </div>
                      <div className="text-[10px] font-mono-nums text-slate-500">
                        {formatCurrency(tgt.priceUsd, displayCurrency, lang)}
                      </div>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={corpMnaUsed || co.cashReserves < tgt.priceUsd}
                        onClick={() => onCeoAcquire(tgt.id, 'cash')}
                        className="rounded-lg bg-slate-900 text-white px-2 py-1 text-[10px] font-extrabold disabled:opacity-35"
                      >
                        {t('buyWithCashBtn', lang)}
                      </button>
                      <button
                        type="button"
                        disabled={corpMnaUsed || cred < 35}
                        onClick={() => onCeoAcquire(tgt.id, 'debt')}
                        className="rounded-lg bg-amber-600 text-white px-2 py-1 text-[10px] font-extrabold disabled:opacity-35"
                      >
                        {t('buyWithDebtBtn', lang)}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Sell Company Outright & Career Exit */}
          <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-3 space-y-2">
            <div className="text-xs font-black text-slate-900">
              {t('corpSellCompanyTitle', lang)}
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              {t('corpSellCompanyDesc', lang)}
            </p>
            <div className="flex items-center justify-between text-xs font-bold">
              <span>{t('corpEstExitProceedsLabel', lang)}</span>
              <span className="font-mono-nums font-black text-emerald-700">
                {formatCurrency(afterTaxExitUsd, displayCurrency, lang)}
              </span>
            </div>
            {!confirmSell ? (
              <button
                type="button"
                onClick={() => setConfirmSell(true)}
                data-testid="sell-company-btn"
                className="w-full h-9 rounded-xl bg-slate-900 text-white text-xs font-extrabold hover:bg-slate-800"
              >
                {t('corpSellCompanyBtn', lang)}
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmSell(false)}
                  className="h-9 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-extrabold"
                >
                  {t('cancel', lang)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmSell(false);
                    onCeoSellCompanyOutright();
                  }}
                  data-testid="confirm-sell-company-btn"
                  className="h-9 rounded-xl bg-rose-600 text-white text-xs font-extrabold"
                >
                  {t('confirm', lang)}
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-rose-200/70">
              <button
                type="button"
                onClick={onRetire}
                className="h-9 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-bold"
              >
                {t('retire', lang)}
              </button>
              <button
                type="button"
                onClick={onQuitCareer}
                className="h-9 rounded-xl border border-rose-200 bg-white text-rose-700 text-xs font-bold"
              >
                {t('resign', lang)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
