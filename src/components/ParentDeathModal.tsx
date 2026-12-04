import React from 'react';
import { COUNTRIES, l, t } from '../data/i18n';
import type { Currency, Language, ParentDeathEvent } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface ParentDeathModalProps {
  event: ParentDeathEvent;
  lang: Language;
  currency: Currency;
  onClose: (event: ParentDeathEvent) => void;
}

export const ParentDeathModal: React.FC<ParentDeathModalProps> = ({
  event,
  lang,
  currency,
  onClose,
}) => {
  const isMother = event.role === 'mother';
  const titleText = isMother
    ? { en: 'Your Mother Passed Away', vi: 'Mẹ Của Bạn Đã Qua Đời' }
    : { en: 'Your Father Passed Away', vi: 'Bố Của Bạn Đã Qua Đời' };
  const countryPreset = COUNTRIES.find((c) => c.code === event.countryCode);
  const countryLabel = countryPreset ? l(countryPreset.name, lang) : event.countryCode;
  const taxPct = Math.round(event.taxRate * 100);
  const griefLoss =
    typeof event.happinessLoss === 'number' && event.happinessLoss > 0
      ? event.happinessLoss
      : null;
  const annualGriefLoss =
    typeof event.annualHappinessLoss === 'number' && event.annualHappinessLoss > 0
      ? event.annualHappinessLoss
      : 0;
  const griefYears =
    typeof event.griefYears === 'number' && event.griefYears > 0 ? event.griefYears : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={l(titleText, lang)}
      data-testid="parent-death-modal"
    >
      <div className="w-full max-w-[410px] max-h-[90dvh] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl border border-slate-200 life-scroll">
        <div className="flex flex-col items-center text-center mb-4">
          <ActionLogo name="parentMemorial" size={56} />
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mt-2.5">
            {l({ en: 'In Loving Memory', vi: 'Tưởng Niệm Người Thân' }, lang)}
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
            {l(titleText, lang)}
          </h2>
          <p className="text-sm font-bold text-slate-700 mt-1">{event.name}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            {t('ageLabel', lang)} {event.ageAtDeath} · {l(event.causeOfDeath, lang)}
          </p>
          {griefLoss !== null && (
            <div
              data-testid="parent-death-grief-impact"
              className="mt-2 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600"
            >
              <span>
                {l(
                  {
                    en: `Bond: ${Math.round(event.relationshipAtDeath)}%`,
                    vi: `Gắn kết: ${Math.round(event.relationshipAtDeath)}%`,
                  },
                  lang
                )}
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-rose-600 font-mono-nums">
                {l(
                  {
                    en: `-${griefLoss} Happiness`,
                    vi: `-${griefLoss} Hạnh phúc`,
                  },
                  lang
                )}
              </span>
              {annualGriefLoss > 0 && griefYears > 0 && (
                <>
                  <span className="text-slate-300">·</span>
                  <span className="text-rose-700 font-mono-nums">
                    {l(
                      {
                        en: `-${annualGriefLoss}/yr for ${griefYears} ${griefYears === 1 ? 'yr' : 'yrs'}`,
                        vi: `-${annualGriefLoss}/năm trong ${griefYears} năm`,
                      },
                      lang
                    )}
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Inheritance Summary Card */}
        {event.disinherited ? (
          <div
            data-testid="inheritance-disinherited-box"
            className="rounded-2xl border border-rose-200 bg-rose-50/75 p-4 mb-4 space-y-2 text-xs"
          >
            <div className="text-sm font-extrabold text-rose-900 text-center">
              {event.disinheritedReason === 'zero_estate'
                ? l(
                    { en: 'No Remaining Estate', vi: 'Không Còn Tài Sản Thừa Kế' },
                    lang
                  )
                : l(
                    { en: 'Written Out of the Will', vi: 'Không Có Tên Trong Di Chúc' },
                    lang
                  )}
            </div>
            <p className="text-rose-800 text-center leading-relaxed">
              {event.disinheritedReason === 'zero_estate'
                ? l(
                    {
                      en: 'Your parent left behind no net estate to distribute after settling lifetime obligations.',
                      vi: 'Người thân của bạn không để lại tài sản ròng nào để phân chia thừa kế.',
                    },
                    lang
                  )
                : l(
                    {
                      en: 'Due to your strained bond at the time of passing, you were excluded from the inheritance.',
                      vi: 'Do mối quan hệ rạn nứt lúc cuối đời, bạn đã bị gạch tên khỏi di chúc thừa kế.',
                    },
                    lang
                  )}
            </p>
            <div className="flex justify-between items-center border-t border-rose-200/80 pt-2 font-bold">
              <span className="text-rose-800">
                {l({ en: 'Net Inheritance', vi: 'Thực nhận thừa kế' }, lang)}
              </span>
              <span className="font-mono-nums text-rose-900">
                {formatCurrency(0, currency, lang)}
              </span>
            </div>
          </div>
        ) : (
          <div
            data-testid="inheritance-payout-box"
            className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 mb-4 space-y-2.5 text-xs"
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 text-center">
              {l({ en: 'Estate & Inheritance Summary', vi: 'Chi Tiết Di Sản Thừa Kế' }, lang)}
            </div>

            <div className="flex justify-between items-center gap-2 pt-1">
              <span className="text-slate-600">
                {l({ en: 'Gross Estate Share', vi: 'Phần di sản gộp' }, lang)}
              </span>
              <span className="font-mono-nums font-bold text-slate-900">
                {formatCurrency(event.grossEstateUsd, currency, lang)}
              </span>
            </div>

            <div className="flex justify-between items-center gap-2 border-t border-emerald-200/70 pt-2">
              <span className="text-slate-600">
                {l(
                  {
                    en: `Inheritance Tax (${countryLabel} · ${taxPct}%)`,
                    vi: `Thuế thừa kế (${countryLabel} · ${taxPct}%)`,
                  },
                  lang
                )}
              </span>
              <span className="font-mono-nums font-bold text-rose-700">
                {event.taxAmountUsd > 0
                  ? `-${formatCurrency(event.taxAmountUsd, currency, lang)}`
                  : formatCurrency(0, currency, lang)}
              </span>
            </div>

            <div className="flex justify-between items-center gap-2 border-t border-emerald-300/80 pt-2.5 text-sm">
              <span className="font-extrabold text-emerald-950">
                {l({ en: 'Net Inheritance', vi: 'Thực nhận sau thuế' }, lang)}
              </span>
              <span
                data-testid="inheritance-net-amount"
                className="font-mono-nums font-black text-emerald-700"
              >
                +{formatCurrency(event.netInheritanceUsd, currency, lang)}
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          data-testid="parent-death-close-btn"
          onClick={() => onClose(event)}
          className="w-full h-11 rounded-2xl bg-slate-900 hover:bg-slate-800 active:scale-[0.99] text-white text-sm font-extrabold transition-all"
        >
          {event.disinherited || event.netInheritanceUsd <= 0
            ? l({ en: 'Pay Respects & Close', vi: 'Tưởng Niệm & Đóng' }, lang)
            : l({ en: 'Accept Inheritance & Close', vi: 'Nhận Di Sản & Đóng' }, lang)}
        </button>
      </div>
    </div>
  );
};
