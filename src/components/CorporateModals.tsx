import React from 'react';
import {
  BANKRUPTCY_LOSS_STREAK_LIMIT,
  getCredibilityTier,
  MACRO_CYCLE_SPECS,
} from '../data/company';
import { l, t } from '../data/i18n';
import type {
  CorporateBankruptcySummary,
  CorporateDilemmaEvent,
  CorporateFiscalReport,
  Currency,
  Language,
} from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface FiscalYearReportModalProps {
  report: CorporateFiscalReport;
  lang: Language;
  currency: Currency;
  onClose: () => void;
}

export const FiscalYearReportModal: React.FC<FiscalYearReportModalProps> = ({
  report,
  lang,
  currency,
  onClose,
}) => {
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;
  const isProfit = report.netProfitUsd > 0;
  const macroSpec = MACRO_CYCLE_SPECS[report.macroCycle];
  const credTier = getCredibilityTier(report.credibilityAfter);
  const credDelta = report.credibilityAfter - report.credibilityBefore;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs"
      data-testid="fiscal-report-modal"
    >
      <div className="w-full max-w-[420px] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200 p-4 space-y-3.5">
        <div className="flex items-start gap-3">
          <ActionLogo
            name={isProfit ? 'corpCredibility' : 'bankruptcyAlert'}
            size={44}
          />
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-black uppercase tracking-wider text-slate-500">
              {t('corpFiscalModalTitle', lang)} · {t('ageLabel', lang)} {report.yearAge}
            </div>
            <h3 className="text-base font-black text-slate-900 leading-tight truncate">
              {l(report.companyName, lang)}
            </h3>
            <span
              className={`mt-1 inline-block rounded-md border px-2 py-0.5 text-[10px] font-extrabold ${macroSpec.badgeClass}`}
            >
              {l(macroSpec.label, lang)}
            </span>
          </div>
        </div>

        {/* Loss Streak Alert Banner */}
        {report.consecutiveLossYears > 0 && (
          <div
            className={`rounded-2xl border p-2.5 text-xs font-extrabold ${
              report.consecutiveLossYears >= 3
                ? 'border-rose-400 bg-rose-50 text-rose-900'
                : 'border-amber-300 bg-amber-50 text-amber-900'
            }`}
          >
            <div>
              {t('corpLossStreakWarning', lang)}: {report.consecutiveLossYears} /{' '}
              {BANKRUPTCY_LOSS_STREAK_LIMIT}
            </div>
            <div className="text-[11px] font-medium mt-0.5 opacity-90">
              {report.consecutiveLossYears >= 3
                ? t('corpBankruptcyCriticalAlert', lang)
                : t('corpBankruptcyThresholdHint', lang)}
            </div>
          </div>
        )}

        {/* Itemized P&L Ledger */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">{t('corpFiscalUnitsRow', lang)}</span>
            <span className="font-mono-nums font-bold text-slate-900">
              {report.unitsSold.toLocaleString('en-US')} /{' '}
              {report.unitsProduced.toLocaleString('en-US')}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">{t('corpFiscalGrossRevRow', lang)}</span>
            <span className="font-mono-nums font-extrabold text-emerald-700">
              +{formatCurrency(report.grossRevenueUsd, displayCurrency, lang)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">{t('corpFiscalCogsRow', lang)}</span>
            <span className="font-mono-nums font-bold text-rose-700">
              -{formatCurrency(report.cogsUsd, displayCurrency, lang)}
            </span>
          </div>
          {report.unsoldWriteOffUsd > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-amber-800 font-semibold">
                {t('corpFiscalWriteOffRow', lang)}
              </span>
              <span className="font-mono-nums font-bold text-amber-800">
                -{formatCurrency(report.unsoldWriteOffUsd, displayCurrency, lang)}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-slate-600">{t('corpFiscalPayrollRow', lang)}</span>
            <span className="font-mono-nums font-bold text-slate-800">
              -{formatCurrency(report.payrollUsd, displayCurrency, lang)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">{t('corpFiscalFacilityRow', lang)}</span>
            <span className="font-mono-nums font-bold text-slate-800">
              -{formatCurrency(report.facilityOverheadUsd, displayCurrency, lang)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">{t('corpFiscalMarketingRow', lang)}</span>
            <span className="font-mono-nums font-bold text-slate-800">
              -{formatCurrency(report.marketingUsd + report.rndMaintenanceUsd, displayCurrency, lang)}
            </span>
          </div>
          {report.debtInterestUsd > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-slate-600">{t('corpFiscalInterestRow', lang)}</span>
              <span className="font-mono-nums font-bold text-rose-700">
                -{formatCurrency(report.debtInterestUsd, displayCurrency, lang)}
              </span>
            </div>
          )}
          {report.corporateTaxUsd > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-slate-600">{t('corpFiscalTaxRow', lang)}</span>
              <span className="font-mono-nums font-bold text-slate-800">
                -{formatCurrency(report.corporateTaxUsd, displayCurrency, lang)}
              </span>
            </div>
          )}
          <div className="border-t border-slate-300 pt-2 mt-1 flex items-center justify-between text-sm">
            <span className="font-black text-slate-900">{t('corpFiscalNetProfitRow', lang)}</span>
            <span
              className={`font-mono-nums font-black ${
                isProfit ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {isProfit ? '+' : ''}
              {formatCurrency(report.netProfitUsd, displayCurrency, lang)}
            </span>
          </div>
        </div>

        {/* Ending Reserves & Credibility Shift */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-slate-200 bg-white p-2.5">
            <div className="text-[10px] font-bold text-slate-500">
              {t('corpFiscalCashAfterRow', lang)}
            </div>
            <div
              className={`text-xs font-black font-mono-nums mt-0.5 ${
                report.cashReservesAfterUsd >= 0 ? 'text-slate-900' : 'text-rose-700'
              }`}
            >
              {formatCurrency(report.cashReservesAfterUsd, displayCurrency, lang)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-2.5">
            <div className="text-[10px] font-bold text-slate-500">
              {t('corpFiscalCredibilityRow', lang)}
            </div>
            <div className="text-xs font-black font-mono-nums mt-0.5 text-slate-900">
              {report.credibilityAfter}%{' '}
              <span className={credDelta >= 0 ? 'text-emerald-600' : 'text-rose-600'}>
                ({credDelta >= 0 ? '+' : ''}
                {credDelta}%)
              </span>
            </div>
            <div className="text-[10px] text-slate-500 truncate">{l(credTier.label, lang)}</div>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">{l(report.headlineNote, lang)}</p>

        <button
          type="button"
          onClick={onClose}
          data-testid="fiscal-report-close-btn"
          className="w-full h-11 rounded-2xl bg-slate-900 text-white text-xs font-extrabold hover:bg-slate-800 transition-colors"
        >
          {t('corpFiscalAckBtn', lang)}
        </button>
      </div>
    </div>
  );
};

interface CorporateBankruptcyModalProps {
  summary: CorporateBankruptcySummary;
  lang: Language;
  currency: Currency;
  onClose: () => void;
}

export const CorporateBankruptcyModal: React.FC<CorporateBankruptcyModalProps> = ({
  summary,
  lang,
  currency,
  onClose,
}) => {
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-rose-950/75 p-3 backdrop-blur-xs"
      data-testid="bankruptcy-modal"
    >
      <div className="w-full max-w-[420px] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white shadow-2xl border-2 border-rose-500 p-4 space-y-3.5">
        <div className="flex items-start gap-3">
          <ActionLogo name="bankruptcyAlert" size={48} />
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-black tracking-wider text-white">
              {t('corpBankruptcyModalBadge', lang)}
            </span>
            <h3 className="text-base font-black text-rose-950 leading-tight mt-1">
              {t('corpBankruptcyModalTitle', lang)}
            </h3>
            <div className="text-xs font-bold text-slate-600 truncate">
              {l(summary.companyName, lang)}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed">
          {summary.reason === 'five_loss_years'
            ? t('corpBankruptcyReasonStreak', lang)
            : t('corpBankruptcyReasonInsolvency', lang)}
        </p>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3 space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-700">{t('corpBankruptcyTotalLiabilities', lang)}</span>
            <span className="font-mono-nums font-bold text-rose-800">
              {formatCurrency(summary.totalLiabilitiesUsd, displayCurrency, lang)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-700">{t('corpBankruptcyLiquidation', lang)}</span>
            <span className="font-mono-nums font-bold text-emerald-700">
              +{formatCurrency(summary.liquidationProceedsUsd, displayCurrency, lang)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-700">{t('corpBankruptcyCashSeized', lang)}</span>
            <span className="font-mono-nums font-bold text-rose-800">
              -{formatCurrency(summary.personalCashSeizedUsd, displayCurrency, lang)}
            </span>
          </div>
          <div className="border-t border-rose-300 pt-2 mt-1 flex items-center justify-between text-sm">
            <span className="font-black text-rose-950">
              {t('corpBankruptcyDebtCarried', lang)}
            </span>
            <span className="font-mono-nums font-black text-rose-700">
              -{formatCurrency(summary.unpaidDebtCarriedUsd, displayCurrency, lang)}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 text-slate-100 p-3 space-y-1.5 text-[11px] leading-snug">
          <div className="font-extrabold text-amber-300">
            {t('corpBankruptcyBanNote', lang)} {summary.banUntilAge}.
          </div>
          <div className="text-slate-300">{t('corpBankruptcyGarnishNote', lang)}</div>
        </div>

        <button
          type="button"
          onClick={onClose}
          data-testid="bankruptcy-modal-close-btn"
          className="w-full h-11 rounded-2xl bg-rose-700 text-white text-xs font-extrabold hover:bg-rose-800 transition-colors"
        >
          {t('corpBankruptcyAckBtn', lang)}
        </button>
      </div>
    </div>
  );
};

interface CorporateDilemmaModalProps {
  dilemma: CorporateDilemmaEvent;
  lang: Language;
  currency: Currency;
  onSelectChoice: (choiceId: string) => void;
}

export const CorporateDilemmaModal: React.FC<CorporateDilemmaModalProps> = ({
  dilemma,
  lang,
  currency,
  onSelectChoice,
}) => {
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs"
      data-testid="corporate-dilemma-modal"
    >
      <div className="w-full max-w-[420px] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200 p-4 space-y-3.5">
        <div className="flex items-start gap-3">
          <ActionLogo name={dilemma.icon} size={46} />
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-md bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-900">
              {t('corpDilemmaBadge', lang)}
            </span>
            <h3 className="text-base font-black text-slate-900 leading-tight mt-1">
              {l(dilemma.title, lang)}
            </h3>
          </div>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed">{l(dilemma.prompt, lang)}</p>

        <div className="space-y-2">
          {dilemma.choices.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChoice(ch.id)}
              data-testid={`corp-dilemma-choice-${ch.id}`}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 p-3 text-left transition-colors space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-900 leading-snug">
                  {l(ch.label, lang)}
                </span>
                {typeof ch.costUsd === 'number' && ch.costUsd > 0 && (
                  <span
                    className={`shrink-0 rounded-lg px-2 py-0.5 text-[10px] font-black font-mono-nums ${
                      dilemma.scenarioId === 'rival_acquisition_offer' && ch.id === 'accept_buyout'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {dilemma.scenarioId === 'rival_acquisition_offer' && ch.id === 'accept_buyout'
                      ? '+'
                      : '-'}
                    {formatCurrency(ch.costUsd, displayCurrency, lang)}
                  </span>
                )}
              </div>
              {ch.hint && (
                <div className="text-[11px] text-slate-500 leading-snug">
                  {l(ch.hint, lang)}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
