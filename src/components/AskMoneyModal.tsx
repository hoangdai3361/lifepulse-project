import React, { useState } from 'react';
import { l, t } from '../data/i18n';
import { getAskMoneyAcceptanceChance } from '../game/engine';
import type { Currency, Language, LifeState, Person } from '../types';
import { formatCurrency } from '../utils/format';
import { NpcAvatar } from './PlayerAvatar';

interface AskMoneyModalProps {
  life: LifeState;
  parent: Person;
  lang: Language;
  currency: Currency;
  onRequest: (parentId: string, amountUSD: number) => void;
  onClose: () => void;
}

function formatChancePct(pct: number): string {
  if (pct <= 0) return '0%';
  if (pct < 1) return `${pct.toFixed(3)}%`;
  if (pct < 10) return `${pct.toFixed(1)}%`;
  return `${Math.round(pct)}%`;
}

export const AskMoneyModal: React.FC<AskMoneyModalProps> = ({
  life,
  parent,
  lang,
  currency,
  onRequest,
  onClose,
}) => {
  const maxRequestUSD = Math.max(0, Math.floor((parent.netWorth ?? 0) * 0.2));
  const [pct, setPct] = useState<number>(5);
  const requestedAmount = Math.max(
    maxRequestUSD >= 100 ? 100 : maxRequestUSD,
    Math.round((maxRequestUSD * pct) / 20)
  );
  const acceptanceChance =
    requestedAmount > 0
      ? getAskMoneyAcceptanceChance(parent, requestedAmount) * 100
      : 0;
  const alreadyAsked = Boolean(life.actedThisYear[`askMoney_${parent.id}`]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t('askMoneyTitle', lang)}
    >
      <div className="w-full max-w-[410px] rounded-3xl bg-white p-5 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <NpcAvatar
              person={parent}
              countryCode={life.countryCode}
              lang={lang}
              sizeClassName="w-12 h-12"
            />
            <div className="min-w-0">
              <h3 className="text-base font-extrabold text-slate-900 truncate">
                {t('askMoneyTitle', lang)}
              </h3>
              <p className="text-xs font-semibold text-slate-600 truncate">{parent.name}</p>
              {(parent.officialTitle || parent.jobTitle) && (
                <p className="text-[11px] font-bold text-indigo-700 truncate">
                  {t('parentJobLabel', lang)}:{' '}
                  {l(parent.officialTitle ?? parent.jobTitle, lang)}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-3 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 shrink-0"
          >
            {t('closeBtn', lang)}
          </button>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-2xl p-3 border border-slate-200/80">
          {t('askMoneySubtitle', lang)}
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3">
            <div className="text-[11px] font-semibold text-slate-500">
              {t('parentIncomeLabel', lang)}
            </div>
            <div className="text-sm font-extrabold text-slate-900 font-mono-nums mt-0.5">
              {formatCurrency(parent.annualIncome ?? 0, currency, lang)}
            </div>
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3">
            <div className="text-[11px] font-semibold text-emerald-700">
              {t('parentNetWorthLabel', lang)}
            </div>
            <div className="text-sm font-extrabold text-emerald-900 font-mono-nums mt-0.5">
              {formatCurrency(parent.netWorth ?? 0, currency, lang)}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">
              {t('requestAmountLabel', lang)} ({pct}%)
            </span>
            <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
              {t('maxTwentyCapNote', lang)}: {formatCurrency(maxRequestUSD, currency, lang)}
            </span>
          </div>

          <div className="text-xl font-black text-emerald-700 font-mono-nums">
            {formatCurrency(requestedAmount, currency, lang)}
          </div>

          <input
            type="range"
            min={1}
            max={20}
            step={1}
            value={pct}
            disabled={maxRequestUSD <= 0}
            onChange={(e) => setPct(Number(e.target.value))}
            aria-label={t('requestAmountLabel', lang)}
            className="w-full accent-emerald-600 cursor-pointer"
          />

          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-semibold text-slate-500">
              {t('acceptanceChanceLabel', lang)}
            </span>
            <span
              className={`text-xs font-extrabold font-mono-nums px-2 py-0.5 rounded-full ${
                acceptanceChance >= 35
                  ? 'bg-emerald-100 text-emerald-800'
                  : acceptanceChance >= 8
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-rose-100 text-rose-800'
              }`}
            >
              {formatChancePct(acceptanceChance)}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-11 rounded-2xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            {t('closeBtn', lang)}
          </button>
          <button
            type="button"
            disabled={requestedAmount <= 0 || alreadyAsked}
            onClick={() => onRequest(parent.id, requestedAmount)}
            className="flex-[1.5] h-11 rounded-2xl bg-emerald-600 text-white text-xs font-bold shadow-sm hover:bg-emerald-700 disabled:opacity-50"
          >
            {alreadyAsked ? t('alreadyAskedParentYear', lang) : t('submitRequestBtn', lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
