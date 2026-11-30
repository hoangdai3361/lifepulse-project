import React, { useState } from 'react';
import { LOBBYING_OPTIONS, MEGAPROJECTS, PHILANTHROPY_CAUSES } from '../data/expansionData';
import { t } from '../data/i18n';
import type { Currency, Language, LifeState, MegaprojectId } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface InfluencePanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onDonate: (causeId: 'medical' | 'scholarships' | 'disaster', amountUsd: number) => void;
  onLobby: (optionId: 'tax_cut' | 'heat_shield' | 'defense_contract') => void;
  onBuildMegaproject: (projectId: MegaprojectId) => void;
}

const DONATION_TIERS = [1_000_000, 25_000_000, 250_000_000];

export const InfluencePanel: React.FC<InfluencePanelProps> = ({
  life,
  lang,
  currency,
  onDonate,
  onLobby,
  onBuildMegaproject,
}) => {
  const [selectedTier, setSelectedTier] = useState<number>(DONATION_TIERS[0]);
  const isMutant = life.isMutant;
  const sp = life.softPower ?? {
    totalDonatedUsd: 0,
    philanthropyGrants: 0,
    lobbyingTaxCutYears: 0,
    lobbyingHeatShieldYears: 0,
    lobbyingGovContractYears: 0,
    megaprojects: [],
  };

  const cardClass = isMutant
    ? 'bg-slate-800/90 border-slate-700 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900';

  return (
    <div className="space-y-4" data-testid="influence-panel">
      {/* 1. Private Philanthropy Foundation */}
      <div className={`rounded-2xl border p-3.5 space-y-3 ${cardClass}`}>
        <div className="flex items-center gap-3">
          <ActionLogo name="philanthropy" size={40} />
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-black">{t('philanthropyTitle', lang)}</h4>
            <div className="text-xs opacity-75">
              {t('totalDonatedLabel', lang)}:{' '}
              <strong className="text-emerald-600">
                {formatCurrency(sp.totalDonatedUsd, currency, lang)}
              </strong>
            </div>
          </div>
        </div>

        <div className="flex gap-1.5">
          {DONATION_TIERS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setSelectedTier(amt)}
              className={`flex-1 rounded-xl py-1.5 text-xs font-black transition ${
                selectedTier === amt
                  ? 'bg-emerald-600 text-white shadow'
                  : isMutant
                  ? 'bg-slate-900 text-slate-300 border border-slate-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {formatCurrency(amt, currency, lang)}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {PHILANTHROPY_CAUSES.map((cause) => (
            <button
              key={cause.id}
              type="button"
              disabled={life.cash < selectedTier}
              onClick={() => onDonate(cause.id, selectedTier)}
              className={`w-full flex items-center justify-between gap-2 rounded-xl border p-2.5 text-left transition active:scale-[0.99] disabled:opacity-45 ${
                isMutant
                  ? 'bg-slate-900/70 border-slate-700 hover:border-emerald-500'
                  : 'bg-emerald-50/50 border-emerald-200 hover:bg-emerald-50'
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-extrabold">{cause.title[lang]}</div>
                <div className="text-[11px] opacity-75">{cause.description[lang]}</div>
              </div>
              <span className="shrink-0 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-black text-white">
                {t('btnDonate', lang)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Political Lobbying */}
      <div className={`rounded-2xl border p-3.5 space-y-2.5 ${cardClass}`}>
        <div className="flex items-center gap-3">
          <ActionLogo name="lobbying" size={40} />
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-black">{t('lobbyingTitle', lang)}</h4>
            <div className="text-xs opacity-75">{t('lobbyingSubtitle', lang)}</div>
          </div>
        </div>

        {(sp.lobbyingTaxCutYears > 0 ||
          sp.lobbyingHeatShieldYears > 0 ||
          sp.lobbyingGovContractYears > 0) && (
          <div className="flex flex-wrap gap-1.5 text-[11px] font-black">
            {sp.lobbyingTaxCutYears > 0 && (
              <span className="rounded-lg bg-blue-100 text-blue-800 px-2 py-0.5">
                {t('activeTaxCut', lang)}: {sp.lobbyingTaxCutYears}y
              </span>
            )}
            {sp.lobbyingHeatShieldYears > 0 && (
              <span className="rounded-lg bg-indigo-100 text-indigo-800 px-2 py-0.5">
                {t('activeHeatShield', lang)}: {sp.lobbyingHeatShieldYears}y
              </span>
            )}
            {sp.lobbyingGovContractYears > 0 && (
              <span className="rounded-lg bg-amber-100 text-amber-800 px-2 py-0.5">
                {t('activeGovContract', lang)}: {sp.lobbyingGovContractYears}y
              </span>
            )}
          </div>
        )}

        <div className="space-y-2">
          {LOBBYING_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={life.cash < opt.costUsd}
              onClick={() => onLobby(opt.id)}
              className={`w-full flex items-center justify-between gap-2 rounded-xl border p-2.5 text-left transition active:scale-[0.99] disabled:opacity-45 ${
                isMutant
                  ? 'bg-slate-900/70 border-slate-700 hover:border-blue-500'
                  : 'bg-blue-50/50 border-blue-200 hover:bg-blue-50'
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-extrabold">{opt.title[lang]}</div>
                <div className="text-[11px] opacity-75">{opt.description[lang]}</div>
              </div>
              <span className="shrink-0 text-xs font-black text-blue-600">
                {formatCurrency(opt.costUsd, currency, lang)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Billionaire Megaprojects */}
      <div className={`rounded-2xl border p-3.5 space-y-2.5 ${cardClass}`}>
        <div className="flex items-center gap-3">
          <ActionLogo name="megaproject" size={40} />
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-black">{t('megaprojectsTitle', lang)}</h4>
            <div className="text-xs opacity-75">{t('megaprojectsSubtitle', lang)}</div>
          </div>
        </div>

        <div className="space-y-2">
          {MEGAPROJECTS.map((proj) => {
            const owned = sp.megaprojects.includes(proj.id);
            return (
              <div
                key={proj.id}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${
                  owned
                    ? 'border-sky-500 bg-sky-500/10'
                    : isMutant
                    ? 'bg-slate-900/70 border-slate-700'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-black">{proj.title[lang]}</div>
                  <div className="text-[11px] opacity-75">{proj.description[lang]}</div>
                  <div className="mt-1 text-[11px] font-extrabold text-emerald-600">
                    +{formatCurrency(proj.annualDividendUsd, currency, lang)} / {t('perYearShort', lang)}
                  </div>
                </div>
                {owned ? (
                  <span className="shrink-0 rounded-xl bg-sky-600 px-3 py-1.5 text-[11px] font-black text-white">
                    {t('operationalLabel', lang)}
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={life.cash < proj.costUsd}
                    onClick={() => onBuildMegaproject(proj.id)}
                    className="shrink-0 rounded-xl bg-indigo-600 px-3 py-1.5 text-[11px] font-black text-white hover:bg-indigo-500 disabled:opacity-45 transition"
                  >
                    {formatCurrency(proj.costUsd, currency, lang)}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
