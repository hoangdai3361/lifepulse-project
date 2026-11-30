import React, { useState } from 'react';
import { l, t } from '../data/i18n';
import {
  getWeddingTierCostUsd,
  PERSONALITY_TRAIT_LABELS,
  WEDDING_TIERS,
  type WeddingTierId,
} from '../data/romanceRetirement';
import type { Currency, Language, Person } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface WeddingPrenupModalProps {
  partner: Person;
  countryCode: string;
  cashUsd: number;
  lang: Language;
  currency: Currency;
  onConfirm: (weddingTierId: WeddingTierId, withPrenup: boolean) => void;
  onCancel: () => void;
}

export const WeddingPrenupModal: React.FC<WeddingPrenupModalProps> = ({
  partner,
  countryCode,
  cashUsd,
  lang,
  currency,
  onConfirm,
  onCancel,
}) => {
  const [selectedTier, setSelectedTier] = useState<WeddingTierId>('intimate_banquet');
  const [withPrenup, setWithPrenup] = useState(false);

  const selectedCost = getWeddingTierCostUsd(selectedTier, countryCode);
  const canAfford = cashUsd >= selectedCost;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t('weddingModalTitle', lang)}
      data-testid="wedding-prenup-modal"
    >
      <div className="w-full max-w-[430px] max-h-[90dvh] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <ActionLogo name="weddingTier" size={40} />
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-slate-900 truncate">
                {t('weddingModalTitle', lang)}
              </h2>
              <p className="text-xs text-slate-500 truncate">
                {partner.name}
                {partner.personalityTrait
                  ? ` · ${l(PERSONALITY_TRAIT_LABELS[partner.personalityTrait], lang)}`
                  : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[36px] px-3 rounded-xl bg-slate-100 text-xs font-bold text-slate-600 hover:bg-slate-200"
          >
            {t('closeBtn', lang)}
          </button>
        </div>

        {/* Prenup Toggle */}
        <button
          type="button"
          onClick={() => setWithPrenup((v) => !v)}
          aria-pressed={withPrenup}
          data-testid="wedding-prenup-toggle"
          className={`w-full rounded-2xl border p-3 text-left transition flex items-start gap-3 ${
            withPrenup
              ? 'border-indigo-500 bg-indigo-50/80'
              : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
          }`}
        >
          <ActionLogo name="prenup" size={34} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-900">
                {t('prenupToggleLabel', lang)}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                  withPrenup ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                }`}
              >
                {withPrenup ? 'ON' : 'OFF'}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
              {t('prenupToggleHint', lang)}
            </p>
          </div>
        </button>

        {/* Wedding Tiers */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-700">
            {t('selectWeddingTierLabel', lang)}
          </div>
          {WEDDING_TIERS.map((tier) => {
            const cost = getWeddingTierCostUsd(tier.id, countryCode);
            const active = selectedTier === tier.id;
            const affordable = cashUsd >= cost;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(tier.id)}
                data-testid={`wedding-tier-${tier.id}`}
                className={`w-full rounded-2xl border p-3 text-left transition flex items-center justify-between gap-2 ${
                  active
                    ? 'border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-400'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900">
                    {l(tier.name, lang)}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    {l(tier.description, lang)}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div
                    className={`text-xs font-extrabold font-mono-nums ${
                      affordable ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {formatCurrency(cost, currency, lang)}
                  </div>
                  <div className="text-[10px] font-bold text-amber-600">
                    +{tier.happinessBonus} {t('statHappiness', lang)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!canAfford}
          onClick={() => onConfirm(selectedTier, withPrenup)}
          data-testid="confirm-wedding-btn"
          className="w-full h-11 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md disabled:opacity-45 transition"
        >
          {t('confirmWeddingBtn', lang)} · {formatCurrency(selectedCost, currency, lang)}
        </button>
      </div>
    </div>
  );
};
