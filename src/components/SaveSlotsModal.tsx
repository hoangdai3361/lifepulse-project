import React from 'react';
import { COUNTRIES, l, t } from '../data/i18n';
import { computeNetWorth } from '../data/ribbons';
import type { Currency, Language, LifeState, SaveSlotIndex } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface SaveSlotsModalProps {
  slots: [LifeState | null, LifeState | null, LifeState | null];
  activeSlotIndex: SaveSlotIndex;
  lang: Language;
  currency: Currency;
  onSelectSlot: (slotIndex: SaveSlotIndex) => void;
  onStartNewInSlot: (slotIndex: SaveSlotIndex) => void;
  onDeleteSlot: (slotIndex: SaveSlotIndex) => void;
  onClose: () => void;
}

export const SaveSlotsModal: React.FC<SaveSlotsModalProps> = ({
  slots,
  activeSlotIndex,
  lang,
  currency,
  onSelectSlot,
  onStartNewInSlot,
  onDeleteSlot,
  onClose,
}) => {
  const slotIndices: SaveSlotIndex[] = [0, 1, 2];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t('saveSlotsTitle', lang)}
      data-testid="save-slots-modal"
    >
      <div className="w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl border border-slate-200 life-scroll space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ActionLogo name="saveSlots" size={42} />
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-slate-900 truncate">
                {t('saveSlotsTitle', lang)}
              </h2>
              <p className="text-xs text-slate-500 leading-snug">
                {t('saveSlotsSubtitle', lang)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-3 rounded-xl bg-slate-100 text-xs font-bold text-slate-700 hover:bg-slate-200 shrink-0"
          >
            {t('closeBtn', lang)}
          </button>
        </div>

        <div className="space-y-3">
          {slotIndices.map((idx) => {
            const slotLife = slots[idx];
            const isActive = activeSlotIndex === idx;
            const country = slotLife
              ? COUNTRIES.find((c) => c.code === slotLife.countryCode) ?? COUNTRIES[0]
              : null;
            const nw = slotLife ? computeNetWorth(slotLife) : 0;

            return (
              <div
                key={idx}
                data-testid={`save-slot-card-${idx}`}
                className={`rounded-2xl border p-3.5 transition-all space-y-3 ${
                  isActive
                    ? 'border-sky-400 bg-sky-50/70 ring-1 ring-sky-200'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-900 text-white">
                        {t('saveSlotLabel', lang)} {idx + 1}
                      </span>
                      {isActive && (
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-sky-600 text-white">
                          {t('activeSlotBadge', lang)}
                        </span>
                      )}
                      {slotLife?.isMutant && (
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-700 text-white">
                          {t('mutantBadge', lang)}
                        </span>
                      )}
                      {slotLife?.nepo?.isNepoBaby && (
                        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500 text-white">
                          {t('nepoBadge', lang)}
                        </span>
                      )}
                    </div>

                    {slotLife ? (
                      <div className="mt-1.5 space-y-0.5">
                        <div className="text-sm font-extrabold text-slate-900 truncate flex items-center gap-1.5">
                          <span>{country?.flag}</span>
                          <span className="truncate">{slotLife.name}</span>
                        </div>
                        <div className="text-[11px] text-slate-600 truncate">
                          {t('ageLabel', lang)} {slotLife.age} · {l(slotLife.cityName, lang)}
                          {slotLife.career && !slotLife.career.retired
                            ? ` · ${l(slotLife.career.title, lang)}`
                            : ''}
                        </div>
                        <div className="text-xs font-extrabold font-mono-nums text-emerald-700">
                          {t('netWorth', lang)}: {formatCurrency(nw, currency, lang)}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-1.5">
                        <div className="text-sm font-bold text-slate-400">
                          {t('emptySlotLabel', lang)}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {t('emptySlotHint', lang)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {slotLife ? (
                    <>
                      {!isActive && (
                        <button
                          type="button"
                          onClick={() => onSelectSlot(idx)}
                          data-testid={`switch-slot-${idx}`}
                          className="flex-1 h-9 px-3 rounded-xl bg-sky-600 text-white text-xs font-extrabold hover:bg-sky-700 transition-colors"
                        >
                          {t('switchSlotBtn', lang)}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onStartNewInSlot(idx)}
                        data-testid={`overwrite-slot-${idx}`}
                        className="flex-1 h-9 px-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold hover:bg-slate-50 transition-colors"
                      >
                        {t('overwriteSlotBtn', lang)}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSlot(idx)}
                        data-testid={`delete-slot-${idx}`}
                        className="h-9 px-3 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 transition-colors"
                      >
                        {t('deleteSlotBtn', lang)}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onStartNewInSlot(idx)}
                      data-testid={`new-slot-${idx}`}
                      className="w-full h-9 px-3 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 transition-colors"
                    >
                      + {t('newInSlotBtn', lang)}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
