import React from 'react';
import { l, t } from '../data/i18n';
import {
  getUniformedRankTitle,
  POWER_ABUSE_OPERATIONS,
  UNIFORMED_RANKS,
} from '../data/uniformed';
import { hasHighLevelOfficerConnections } from '../game/engine';
import type { Currency, Language, LifeState } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface UniformedDashboardProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onOfficerAction: (action: 'duty' | 'drill') => void;
  onRequestPromotion: () => void;
  onLaunchCommandPuzzle: () => void;
  onLaunchCommandReview?: () => void;
  onPowerAbuse: (opId: string) => void;
  onCleanseHeat: () => void;
  onResign: () => void;
}

export const UniformedDashboard: React.FC<UniformedDashboardProps> = ({
  life,
  lang,
  currency,
  onOfficerAction,
  onRequestPromotion,
  onLaunchCommandPuzzle,
  onLaunchCommandReview,
  onPowerAbuse,
  onCleanseHeat,
  onResign,
}) => {
  const u = life.uniformed;
  if (!u || !life.career) return null;

  const isMutant = life.isMutant;
  const rankSpec = UNIFORMED_RANKS[u.rankIndex] ?? UNIFORMED_RANKS[0];
  const nextRankSpec = u.rankIndex < 11 ? UNIFORMED_RANKS[u.rankIndex + 1] : null;
  const rankTitle = getUniformedRankTitle(u.rankIndex, u.branch);
  const nextRankTitle = nextRankSpec
    ? getUniformedRankTitle(nextRankSpec.index, u.branch)
    : null;

  const isBottleneckRank = u.rankIndex === 5; // Trung tá -> Thượng tá
  const hasConnections = hasHighLevelOfficerConnections(life);
  const bottleneckCleared =
    !isBottleneckRank || u.commandPuzzlePassed || hasConnections;
  const tenureMet = u.yearsInRank >= rankSpec.minYearsRequired;
  const approvalMet = u.approval >= 100;
  const canPromoteNow = Boolean(
    nextRankSpec && tenureMet && approvalMet && bottleneckCleared
  );

  const branchIcon = u.branch === 'military' ? 'military' : 'police';
  const headerGrad =
    u.branch === 'military'
      ? 'from-emerald-900 via-green-800 to-emerald-900'
      : 'from-blue-950 via-blue-800 to-indigo-900';

  return (
    <div className="space-y-4">
      {/* Officer Header Card */}
      <div
        className={`rounded-3xl bg-gradient-to-br ${headerGrad} p-4 text-white shadow-lg`}
      >
        <div className="flex items-center gap-3">
          <ActionLogo name={branchIcon} size={50} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-amber-400/20 px-2 py-0.5 text-[10px] font-black tracking-wider text-amber-300">
                {rankSpec.starsLabel}
              </span>
              <span className="text-[11px] font-bold text-white/80">
                {l(rankSpec.tierLabel, lang)}
              </span>
            </div>
            <h3 className="mt-0.5 text-base font-extrabold leading-tight">
              {l(rankTitle, lang)}
            </h3>
            <div className="mt-0.5 text-xs font-semibold text-white/85">
              {t('annualIncome', lang)}:{' '}
              {formatCurrency(life.career.salary, currency, lang)}{t('perYearShort', lang)}
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-black/25 p-2.5 text-center">
            <div className="text-[10px] font-bold uppercase text-white/75">
              {t('uniformedApprovalLabel', lang)}
            </div>
            <div className="text-sm font-black text-amber-300">{u.approval}%</div>
          </div>
          <div className="rounded-2xl bg-black/25 p-2.5 text-center">
            <div className="text-[10px] font-bold uppercase text-white/75">
              {t('uniformedMedalsLabel', lang)}
            </div>
            <div className="text-sm font-black text-emerald-300">
              {u.commendationMedals}
            </div>
          </div>
          <div className="rounded-2xl bg-black/25 p-2.5 text-center">
            <div className="text-[10px] font-bold uppercase text-white/75">
              {t('uniformedHeatLabel', lang)}
            </div>
            <div
              className={`text-sm font-black ${
                u.inspectionHeat >= 50
                  ? 'text-rose-300'
                  : u.inspectionHeat >= 25
                  ? 'text-amber-300'
                  : 'text-sky-200'
              }`}
            >
              {u.inspectionHeat}%
            </div>
          </div>
        </div>

        {/* Tenure Bar */}
        {nextRankSpec && (
          <div className="mt-3 rounded-2xl bg-black/25 p-2.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-white/90">
              <span>
                {l(
                  {
                    en: `Next Rank: ${nextRankTitle?.en}`,
                    vi: `Quân hàm kế tiếp: ${nextRankTitle?.vi}`,
                  },
                  lang
                )}
              </span>
              <span>
                {u.yearsInRank}/{rankSpec.minYearsRequired}{' '}
                {l({ en: 'yrs', vi: 'năm' }, lang)}
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-amber-400 transition-all"
                style={{
                  width: `${Math.min(
                    100,
                    Math.round((u.yearsInRank / rankSpec.minYearsRequired) * 100)
                  )}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottleneck Panel at Trung tá (Rank Index 5) */}
      {isBottleneckRank && (
        <div
          className={`rounded-2xl border p-4 ${
            isMutant
              ? 'border-amber-700/60 bg-amber-950/35 text-amber-100'
              : 'border-amber-300 bg-amber-50 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-3">
            <ActionLogo name="commandPuzzle" size={42} />
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-extrabold">
                {t('uniformedBottleneckTitle', lang)}
              </h4>
              <p className="mt-1 text-xs opacity-90">
                {t('uniformedBottleneckDesc', lang)}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {u.commandPuzzlePassed && (
                  <span className="rounded-xl bg-emerald-600 px-2.5 py-1 text-[11px] font-extrabold text-white">
                    ✓ {t('commandPuzzlePassedBadge', lang)}
                  </span>
                )}
                {hasConnections && (
                  <span className="rounded-xl bg-blue-600 px-2.5 py-1 text-[11px] font-extrabold text-white">
                    ✓ {t('connectionsClearedBadge', lang)}
                  </span>
                )}
              </div>
              {!u.commandPuzzlePassed && (
                <div className="mt-3 space-y-2">
                  <button
                    type="button"
                    onClick={onLaunchCommandPuzzle}
                    className="w-full rounded-xl bg-teal-700 px-3 py-2.5 text-xs font-extrabold text-white shadow hover:bg-teal-800 active:scale-[0.99]"
                  >
                    {t('launchCommandPuzzleBtn', lang)}
                  </button>
                  {onLaunchCommandReview && (
                    <button
                      type="button"
                      onClick={onLaunchCommandReview}
                      className="w-full rounded-xl bg-indigo-700 px-3 py-2.5 text-xs font-extrabold text-white shadow hover:bg-indigo-800 active:scale-[0.99]"
                    >
                      {t('launchDiplomacyReviewBtn', lang)}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Core Officer Actions */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onOfficerAction('duty')}
          className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition active:scale-[0.98] ${
            isMutant
              ? 'border-zinc-800 bg-zinc-900 hover:border-purple-600'
              : 'border-slate-200 bg-white hover:border-emerald-400'
          }`}
        >
          <ActionLogo name={branchIcon} size={38} />
          <span className="text-xs font-extrabold leading-tight">
            {t('uniformedDutyBtn', lang)}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOfficerAction('drill')}
          className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition active:scale-[0.98] ${
            isMutant
              ? 'border-zinc-800 bg-zinc-900 hover:border-purple-600'
              : 'border-slate-200 bg-white hover:border-blue-400'
          }`}
        >
          <ActionLogo name="commandPuzzle" size={38} />
          <span className="text-xs font-extrabold leading-tight">
            {t('uniformedTrainBtn', lang)}
          </span>
        </button>

        {nextRankSpec && (
          <button
            type="button"
            onClick={onRequestPromotion}
            className={`col-span-2 flex items-center justify-between gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.99] ${
              canPromoteNow
                ? 'border-amber-400 bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                : isMutant
                ? 'border-zinc-800 bg-zinc-900/80 text-zinc-400'
                : 'border-slate-200 bg-slate-50 text-slate-500'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ActionLogo name="rankInsignia" size={40} />
              <div>
                <div className="text-xs font-extrabold">
                  {t('uniformedRequestPromoBtn', lang)}
                </div>
                <div className="text-[11px] opacity-90">
                  {l(nextRankTitle, lang)}
                </div>
              </div>
            </div>
            <span className="text-xs font-black">
              {canPromoteNow ? '→' : '🔒'}
            </span>
          </button>
        )}
      </div>

      {/* Scaled Power Abuse Section */}
      <div
        className={`rounded-2xl border p-4 ${
          isMutant
            ? 'border-purple-800/70 bg-zinc-900/90'
            : 'border-purple-200 bg-purple-50/60'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ActionLogo name="powerAbuse" size={38} />
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wide">
                {t('powerAbuseSectionTitle', lang)}
              </h4>
              {u.rankIndex < 5 && (
                <p className="text-[11px] opacity-75">
                  {t('powerAbuseLockedHint', lang)}
                </p>
              )}
            </div>
          </div>
          {u.rankIndex >= 5 && u.inspectionHeat > 0 && (
            <button
              type="button"
              onClick={onCleanseHeat}
              className="rounded-xl bg-slate-900 px-2.5 py-1.5 text-[10px] font-extrabold text-white hover:bg-slate-800"
            >
              {t('powerAbuseCleanseBtn', lang)}
            </button>
          )}
        </div>

        {u.rankIndex >= 5 && (
          <div className="mt-3 space-y-2">
            {POWER_ABUSE_OPERATIONS.map((op) => {
              const unlocked = u.rankIndex >= op.minRankIndex;
              return (
                <button
                  key={op.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onPowerAbuse(op.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition ${
                    unlocked
                      ? isMutant
                        ? 'border-purple-700/60 bg-zinc-950 hover:border-rose-500 active:scale-[0.99]'
                        : 'border-purple-200 bg-white hover:border-purple-500 active:scale-[0.99]'
                      : isMutant
                      ? 'cursor-not-allowed border-zinc-800 bg-zinc-950/40 opacity-50'
                      : 'cursor-not-allowed border-slate-200 bg-slate-100/70 opacity-60'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] font-black uppercase text-purple-600 dark:text-purple-400">
                      {l(op.tierLabel, lang)}
                    </div>
                    <div className="text-xs font-extrabold">
                      {l(op.title, lang)}
                    </div>
                    <div className="mt-0.5 text-[11px] opacity-75">
                      {l(op.description, lang)}
                    </div>
                    <div className="mt-1 flex flex-wrap gap-2 text-[10px] font-bold">
                      <span className="text-emerald-600">
                        {formatCurrency(op.minPayoutUsd, currency, lang)} –{' '}
                        {formatCurrency(op.maxPayoutUsd, currency, lang)}
                      </span>
                      <span className="text-rose-600">
                        +{op.heatAdd}% {t('uniformedHeatLabel', lang)}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-black">
                    {unlocked ? '→' : '🔒'}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Discharge Button */}
      <button
        type="button"
        onClick={onResign}
        className={`flex w-full items-center justify-center gap-2 rounded-2xl border py-2.5 text-xs font-extrabold transition ${
          isMutant
            ? 'border-rose-800/70 bg-rose-950/40 text-rose-300 hover:bg-rose-950/70'
            : 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
        }`}
      >
        <ActionLogo name="resign" size={24} />
        <span>{t('uniformedResignBtn', lang)}</span>
      </button>
    </div>
  );
};
