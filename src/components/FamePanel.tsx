import React from 'react';
import { l, t } from '../data/i18n';
import { isFameCareerTrack, type FameActionId } from '../game/engine';
import type { Currency, Language, LifeState, LocalizedText } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface FamePanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onFameAction: (action: FameActionId) => void;
}

const FANS_SHORT_SUFFIX: LocalizedText = { en: 'fans', vi: 'người hâm mộ' };
const BRAND_VALUE_LABEL: LocalizedText = { en: 'Brand Equity', vi: 'Giá trị Thương hiệu' };

export const FamePanel: React.FC<FamePanelProps> = ({
  life,
  lang,
  currency,
  onFameAction,
}) => {
  const fame = life.fame ?? {
    level: 0,
    fans: 0,
    category: 'none',
    hasBrand: false,
    brandValuationUsd: 0,
    toursCompleted: 0,
  };
  const inFameCareer = isFameCareerTrack(life.career?.trackId) && !life.career?.retired;
  if (!inFameCareer && fame.level < 10) return null;

  return (
    <section className="rounded-2xl border border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 to-purple-50 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <ActionLogo name="fameStar" size={38} />
          <div className="min-w-0">
            <h3 className="text-xs font-extrabold text-fuchsia-950 truncate">
              {t('fameSuiteTitle', lang)}
            </h3>
            <div className="text-[11px] font-bold text-fuchsia-700 font-mono-nums">
              {fame.fans.toLocaleString()} {l(FANS_SHORT_SUFFIX, lang)}
            </div>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full bg-fuchsia-600 text-white text-[11px] font-extrabold font-mono-nums shrink-0">
          {t('fameMeterLabel', lang)}: {fame.level}%
        </span>
      </div>

      <div className="h-2 rounded-full bg-fuchsia-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-fuchsia-600 transition-all"
          style={{ width: `${fame.level}%` }}
        />
      </div>

      {fame.hasBrand && (
        <div className="flex items-center justify-between rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px]">
          <span className="font-extrabold text-amber-900">
            ★ {t('fameBrandActiveBadge', lang)}
          </span>
          <span className="font-mono-nums font-bold text-amber-800">
            {l(BRAND_VALUE_LABEL, lang)}: {formatCurrency(fame.brandValuationUsd, currency, lang)}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <button
          type="button"
          disabled={Boolean(life.actedThisYear.fame_sponsorship)}
          onClick={() => onFameAction('sponsorship')}
          className="flex items-center gap-2 rounded-xl bg-white border border-fuchsia-200 p-2 text-left hover:bg-fuchsia-100/50 disabled:opacity-45"
        >
          <ActionLogo name="audition" size={28} />
          <span className="text-[11px] font-bold text-slate-900 leading-tight">
            {t('fameSponsorshipBtn', lang)}
          </span>
        </button>

        <button
          type="button"
          disabled={Boolean(life.actedThisYear.fame_worldTour)}
          onClick={() => onFameAction('worldTour')}
          className="flex items-center gap-2 rounded-xl bg-white border border-fuchsia-200 p-2 text-left hover:bg-fuchsia-100/50 disabled:opacity-45"
        >
          <ActionLogo name="worldTour" size={28} />
          <span className="text-[11px] font-bold text-slate-900 leading-tight">
            {t('fameWorldTourBtn', lang)}
          </span>
        </button>

        <button
          type="button"
          disabled={fame.hasBrand || fame.level < 40 || Boolean(life.actedThisYear.fame_launchBrand)}
          onClick={() => onFameAction('launchBrand')}
          className="flex items-center gap-2 rounded-xl bg-white border border-amber-200 p-2 text-left hover:bg-amber-50 disabled:opacity-45"
        >
          <ActionLogo name="celebBrand" size={28} />
          <span className="text-[11px] font-bold text-slate-900 leading-tight">
            {t('fameBrandBtn', lang)}
          </span>
        </button>
      </div>
    </section>
  );
};
