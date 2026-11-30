import React, { useState } from 'react';
import { CAREER_TRACKS } from '../data/careers';
import { l, t } from '../data/i18n';
import { getNepoRankSpec } from '../data/nepo';
import {
  getCoverTracksCostUsd,
  getSiphonRangeForMode,
  MAX_YEARLY_NEPO_SIPHONS,
} from '../game/engine';
import type { Currency, Language, LifeState } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface NepoPanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onSiphonTax: (mode: 'skim' | 'loot') => void;
  onRigCareer: (trackId: string) => void;
  onBailOut: () => void;
  onCoverTracks: () => void;
}

export const NepoPanel: React.FC<NepoPanelProps> = ({
  life,
  lang,
  currency,
  onSiphonTax,
  onRigCareer,
  onBailOut,
  onCoverTracks,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<string>('politics');

  if (!life.nepo?.isNepoBaby) return null;

  const nepo = life.nepo;
  const spec = getNepoRankSpec(nepo.rankId);
  const patron = life.relationships.find((p) => p.id === nepo.patronParentId);
  const siphonsLeft = Math.max(0, MAX_YEARLY_NEPO_SIPHONS - nepo.yearlySiphonsUsed);

  const skimRange = getSiphonRangeForMode(nepo.rankId, 'skim');
  const lootRange = getSiphonRangeForMode(nepo.rankId, 'loot');
  const coverCost = getCoverTracksCostUsd(life);

  const chosenTrack = CAREER_TRACKS.find((tr) => tr.id === selectedTrack) ?? CAREER_TRACKS[0];
  const rigLevel =
    chosenTrack.levels[Math.min(chosenTrack.levels.length - 1, spec.rigCareerLevelIndex)];

  const canSiphon = life.age >= 16 && nepo.protectionActive && siphonsLeft > 0 && life.prisonYearsLeft === 0;
  const canRig =
    life.age >= 18 &&
    nepo.protectionActive &&
    !life.actedThisYear.nepo_rig &&
    life.prisonYearsLeft === 0;
  const canBail =
    nepo.protectionActive && (life.prisonYearsLeft > 0 || life.crimesCommitted > 0);
  const canCover =
    nepo.auditHeat > 0 &&
    !life.actedThisYear.nepo_cover &&
    life.cash >= coverCost &&
    life.prisonYearsLeft === 0;

  return (
    <section className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-white to-amber-50/70 p-3.5 space-y-3 shadow-xs">
      {/* Header */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <ActionLogo name="nepoCrown" size={38} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="text-xs font-black uppercase tracking-wide text-amber-900">
                {t('nepoPanelTitle', lang)}
              </h3>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                  nepo.protectionActive
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    : 'bg-rose-100 text-rose-800 border-rose-300'
                }`}
              >
                {nepo.protectionActive
                  ? t('nepoProtectionActive', lang)
                  : t('nepoProtectionLost', lang)}
              </span>
            </div>
            <div className="text-[11px] font-bold text-slate-700 truncate">
              {l(spec.tierLabel, lang)} · {patron?.name ?? ''}
            </div>
            <div className="text-[10px] font-medium text-slate-500 truncate">
              {l(spec.officialTitle, lang)}
            </div>
          </div>
        </div>
      </div>

      {/* Audit Heat & Siphoned Telemetry */}
      <div className="rounded-xl bg-white border border-amber-200/80 p-2.5 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold">
          <span className="text-slate-700">{t('nepoAuditHeatLabel', lang)}</span>
          <span
            className={`font-mono-nums ${
              nepo.auditHeat >= 65
                ? 'text-rose-600'
                : nepo.auditHeat >= 35
                ? 'text-amber-600'
                : 'text-emerald-700'
            }`}
          >
            {nepo.auditHeat}%
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              nepo.auditHeat >= 65
                ? 'bg-rose-600'
                : nepo.auditHeat >= 35
                ? 'bg-amber-500'
                : 'bg-emerald-500'
            }`}
            style={{ width: `${nepo.auditHeat}%` }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] pt-0.5">
          <span className="text-slate-500 whitespace-nowrap">
            {t('nepoTotalSiphonedLabel', lang)}:{' '}
            <strong className="font-mono-nums text-emerald-700">
              {formatCurrency(nepo.totalSiphonedUsd, currency, lang)}
            </strong>
          </span>
          <span className="font-mono-nums font-bold text-amber-900 whitespace-nowrap">
            {t('nepoSiphonsLeftLabel', lang)}: {siphonsLeft}/{MAX_YEARLY_NEPO_SIPHONS}
          </span>
        </div>
      </div>

      {!nepo.protectionActive && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] font-semibold text-rose-800">
          {t('nepoNoProtectionHint', lang)}
        </div>
      )}

      {life.age < 16 && nepo.protectionActive && (
        <div className="rounded-xl bg-amber-100/70 border border-amber-200 px-3 py-2 text-[11px] font-semibold text-amber-900">
          {t('nepoTooYoungHint', lang)}
        </div>
      )}

      {/* Tax Siphoning Actions */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-extrabold text-amber-900">
          {t('nepoTaxSiphonSection', lang)}
        </div>
        <button
          type="button"
          disabled={!canSiphon}
          onClick={() => onSiphonTax('skim')}
          className="w-full flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-white p-2.5 text-left hover:bg-emerald-50/70 active:scale-[0.99] transition-all disabled:opacity-45"
        >
          <ActionLogo name="siphonTax" size={32} />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-900">
              {t('nepoSkimBtn', lang)}
            </div>
            <div className="text-[11px] text-emerald-700 font-mono-nums font-semibold leading-snug">
              {formatCurrency(skimRange.minUsd, currency, lang)} –{' '}
              {formatCurrency(skimRange.maxUsd, currency, lang)} · {t('nepoSkimDesc', lang)}
            </div>
          </div>
        </button>

        <button
          type="button"
          disabled={!canSiphon}
          onClick={() => onSiphonTax('loot')}
          className="w-full flex items-center gap-2.5 rounded-xl border border-rose-200 bg-white p-2.5 text-left hover:bg-rose-50/60 active:scale-[0.99] transition-all disabled:opacity-45"
        >
          <ActionLogo name="siphonTax" size={32} />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-rose-900">
              {t('nepoLootBtn', lang)}
            </div>
            <div className="text-[11px] text-rose-700 font-mono-nums font-semibold leading-snug">
              {formatCurrency(lootRange.minUsd, currency, lang)} –{' '}
              {formatCurrency(lootRange.maxUsd, currency, lang)} · {t('nepoLootDesc', lang)}
            </div>
          </div>
        </button>
      </div>

      {/* Rig Career / Politics Fast-Track */}
      <div className="rounded-xl border border-amber-200 bg-white p-2.5 space-y-2">
        <div className="flex items-center gap-2.5">
          <ActionLogo name="rubberStamp" size={30} />
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900">
              {t('nepoRigCareerTitle', lang)}
            </div>
            <div className="text-[10px] text-slate-500 leading-snug">
              {t('nepoRigCareerDesc', lang)}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 items-center">
          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            aria-label={t('nepoRigCareerTitle', lang)}
            className="w-full min-w-0 h-9 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-slate-900 truncate"
          >
            {CAREER_TRACKS.map((tr) => (
              <option key={tr.id} value={tr.id}>
                {l(tr.category, lang)} —{' '}
                {l(tr.levels[Math.min(tr.levels.length - 1, spec.rigCareerLevelIndex)].title, lang)}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!canRig}
            onClick={() => onRigCareer(selectedTrack)}
            title={l(rigLevel.title, lang)}
            className="h-9 px-3 rounded-lg bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 disabled:opacity-40 shrink-0 whitespace-nowrap"
          >
            {t('nepoRigBtn', lang)}
          </button>
        </div>
      </div>

      {/* Bail Out & Cover Tracks */}
      <div className="grid grid-cols-1 gap-2">
        <button
          type="button"
          disabled={!canBail}
          onClick={onBailOut}
          className="w-full flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 text-left hover:bg-slate-50 disabled:opacity-45"
        >
          <ActionLogo name="rubberStamp" size={30} />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-900">
              {t('nepoBailOutBtn', lang)}
            </div>
            <div className="text-[10px] text-slate-500 leading-snug">
              {t('nepoBailOutDesc', lang)}
            </div>
          </div>
        </button>

        <button
          type="button"
          disabled={!canCover}
          onClick={onCoverTracks}
          className="w-full flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 text-left hover:bg-slate-50 disabled:opacity-45"
        >
          <ActionLogo name="coverTracks" size={30} />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-slate-900">
              {t('nepoCoverTracksBtn', lang)} ({formatCurrency(coverCost, currency, lang)})
            </div>
            <div className="text-[10px] text-slate-500 leading-snug">
              {t('nepoCoverTracksDesc', lang)}
            </div>
          </div>
        </button>
      </div>
    </section>
  );
};
