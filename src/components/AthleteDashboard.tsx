import React from 'react';
import { l, t } from '../data/i18n';
import { PRO_SPORTS } from '../data/sportsInfluencer';
import { ATHLETE_RANKS, resolveProSportId, type AthleteActionId } from '../game/engine';
import type { Currency, Language, LifeState, ProAthleteInjuryType } from '../types';
import { formatEventCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface AthleteDashboardProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onTrainSkill: (skillId: string, intensity: 'normal' | 'intense') => void;
  onTreatInjury: (mode: 'physical_therapy' | 'surgery' | 'rest' | 'play_through') => void;
  onRequestTrade: () => void;
  onNegotiateContract: () => void;
  onTakePed: (pedType: 'stamina_booster' | 'anabolic_cycle') => void;
  onAthleteAction: (action: AthleteActionId) => void;
  onPlayLeagueMatch: () => void;
  onRetireAthlete: (nextPath: 'clean' | 'coach' | 'analyst' | 'owner') => void;
}

const INJURY_LABELS: Record<ProAthleteInjuryType, { en: string; vi: string }> = {
  ankle_sprain: { en: 'High Ankle Sprain', vi: 'Bong gân cổ chân nặng' },
  hamstring_pull: { en: 'Hamstring Pull', vi: 'Căng cơ đùi sau' },
  rotator_cuff: { en: 'Rotator Cuff Strain', vi: 'Chấn thương chóp xoay vai' },
  stress_fracture: { en: 'Tibial Stress Fracture', vi: 'Nứt xương do quá tải' },
  acl_tear: { en: 'ACL Ligament Tear', vi: 'Đứt dây chằng chéo trước (ACL)' },
};

export const AthleteDashboard: React.FC<AthleteDashboardProps> = ({
  life,
  lang,
  currency,
  onTrainSkill,
  onTreatInjury,
  onRequestTrade,
  onNegotiateContract,
  onTakePed,
  onAthleteAction,
  onPlayLeagueMatch,
  onRetireAthlete,
}) => {
  const ath = life.proAthlete;
  if (!ath) return null;

  const sportId = ath.sportId ?? resolveProSportId(ath.disciplineId);
  const sport = PRO_SPORTS[sportId];
  const rankSpec = ATHLETE_RANKS[ath.rankIndex] ?? ATHLETE_RANKS[0];
  const fitness = ath.fitness ?? life.stats.health;
  const greatness = ath.greatness ?? 30;
  const respect = ath.respect ?? 60;
  const seasonPerf = ath.seasonPerformance ?? 65;
  const salaryUsd = ath.contractSalaryUsd ?? life.career?.salary ?? 0;
  const yearsLeft = ath.contractYearsLeft ?? 2;
  const isSuspended = (ath.pedSuspendedYears ?? 0) > 0;

  if (ath.retiredToCoach) {
    return (
      <div
        className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-white p-4 space-y-2.5"
        data-testid="pro-athlete-retired-card"
      >
        <div className="flex items-center gap-3">
          <ActionLogo name={life.hallOfFame ? 'hallOfFame' : sport.icon} size={42} />
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-black uppercase tracking-wider text-amber-800">
              {life.hallOfFame ? t('hofBadge', lang) : l(sport.name, lang)}
            </div>
            <div className="text-sm font-extrabold text-slate-900 truncate">
              {l(rankSpec.title, lang)} · {l(ath.teamName ?? sport.name, lang)}
            </div>
            <div className="text-[11px] font-mono-nums text-slate-600 mt-0.5">
              {t('proChampionshipsLabel', lang)}: {ath.championshipsWon} · {t('proMvpsLabel', lang)}:{' '}
              {ath.mvpsWon ?? 0} · {t('proAllStarsLabel', lang)}: {ath.allStarSelections ?? 0} ·{' '}
              {t('proGreatnessLabel', lang)}: {greatness}%
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl border-2 border-emerald-300 bg-gradient-to-b from-emerald-50/85 to-white p-4 space-y-3.5"
      data-testid="pro-athlete-dashboard"
    >
      {/* Header Banner */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <ActionLogo name={sport.icon} size={44} />
          <div className="min-w-0">
            <div className="text-[10px] font-black uppercase tracking-wider text-emerald-800 leading-snug">
              {t('proDashboardTitle', lang)} · {l(sport.name, lang)}
            </div>
            <div className="text-sm font-extrabold text-slate-900 leading-snug">
              {l(ath.teamName ?? sport.teamsByCountry.US[0], lang)}
            </div>
            <div className="text-[11px] font-semibold text-slate-600 leading-snug">
              {l(ath.leagueName ?? sport.leaguesByCountry.US, lang)} · {l(rankSpec.title, lang)}
            </div>
            <div className="mt-1">
              <span
                data-testid="pro-league-tier-pill"
                className="inline-block px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-black"
              >
                {t('proLeagueTierPrefix', lang)} {Math.max(1, Math.min(4, (ath.rankIndex ?? 0) + 1))}/4
              </span>
            </div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xs font-extrabold font-mono-nums text-emerald-700">
            {formatEventCurrency(salaryUsd, lang, currency)}
            {t('perYearShort', lang)}
          </div>
          <div className="text-[10px] font-semibold text-slate-500 font-mono-nums">
            {t('proContractYearsLabel', lang)}: {yearsLeft} {t('proYearsUnit', lang)}
          </div>
        </div>
      </div>

      {/* Status & Accolade Badges */}
      <div className="flex flex-wrap gap-1.5 text-[10px] font-extrabold">
        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 font-mono-nums">
          {t('proChampionshipsLabel', lang)}: {ath.championshipsWon}
        </span>
        <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-mono-nums">
          {t('proMvpsLabel', lang)}: {ath.mvpsWon ?? 0}
        </span>
        <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-900 font-mono-nums">
          {t('proAllStarsLabel', lang)}: {ath.allStarSelections ?? 0}
        </span>
        {isSuspended && (
          <span className="px-2 py-0.5 rounded-md bg-rose-600 text-white">
            {t('proSuspendedBadge', lang)} ({ath.pedSuspendedYears})
          </span>
        )}
        {ath.pedBannedHallOfFame && (
          <span className="px-2 py-0.5 rounded-md bg-slate-900 text-rose-300">
            {t('proHofBannedBadge', lang)}
          </span>
        )}
      </div>

      {/* 4 Core Athlete Meters */}
      <div className="grid grid-cols-2 gap-2.5">
        {(
          [
            { label: t('proFitnessLabel', lang), val: fitness, bar: 'bg-emerald-500', bg: 'bg-emerald-100' },
            { label: t('proGreatnessLabel', lang), val: greatness, bar: 'bg-amber-500', bg: 'bg-amber-100' },
            { label: t('proRespectLabel', lang), val: respect, bar: 'bg-sky-500', bg: 'bg-sky-100' },
            { label: t('proSeasonPerfLabel', lang), val: seasonPerf, bar: 'bg-indigo-500', bg: 'bg-indigo-100' },
          ] as const
        ).map((m) => (
          <div key={m.label} className="rounded-xl border border-slate-200 bg-white p-2">
            <div className="flex justify-between text-[11px] font-bold text-slate-700 mb-1">
              <span className="truncate">{m.label}</span>
              <span className="font-mono-nums">{Math.round(m.val)}%</span>
            </div>
            <div className={`h-2 rounded-full ${m.bg} overflow-hidden`}>
              <div
                className={`h-full rounded-full ${m.bar} transition-all`}
                style={{ width: `${Math.max(0, Math.min(100, m.val))}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Active Injury & Rehab Card */}
      {ath.activeInjury && (
        <div
          className="rounded-xl border-2 border-rose-300 bg-rose-50/90 p-3 space-y-2"
          data-testid="pro-injury-card"
        >
          <div className="flex items-center gap-2.5">
            <ActionLogo name="proRehab" size={32} />
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-black uppercase tracking-wider text-rose-700">
                {t('proInjuryAlertTitle', lang)}
              </div>
              <div className="text-xs font-extrabold text-rose-950">
                {l(ath.activeInjury.name ?? INJURY_LABELS[ath.activeInjury.type], lang)}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onTreatInjury('physical_therapy')}
              data-testid="rehab-physio-btn"
              className="h-9 rounded-lg border border-emerald-300 bg-white px-2 text-[11px] font-bold text-emerald-900 hover:bg-emerald-50 truncate"
            >
              {t('proRehabPhysioBtn', lang)}
            </button>
            <button
              type="button"
              onClick={() => onTreatInjury('surgery')}
              data-testid="rehab-surgery-btn"
              className="h-9 rounded-lg border border-blue-300 bg-white px-2 text-[11px] font-bold text-blue-900 hover:bg-blue-50 truncate"
            >
              {t('proRehabSurgeryBtn', lang)}
            </button>
            <button
              type="button"
              onClick={() => onTreatInjury('rest')}
              data-testid="rehab-rest-btn"
              className="h-9 rounded-lg border border-slate-300 bg-white px-2 text-[11px] font-bold text-slate-800 hover:bg-slate-50 truncate"
            >
              {t('proRehabRestBtn', lang)}
            </button>
            <button
              type="button"
              onClick={() => onTreatInjury('play_through')}
              data-testid="rehab-playthrough-btn"
              className="h-9 rounded-lg border border-rose-300 bg-rose-100 px-2 text-[11px] font-bold text-rose-900 hover:bg-rose-200 truncate"
            >
              {t('proPlayThroughBtn', lang)}
            </button>
          </div>
        </div>
      )}

      {/* 4 Sport-Specific Skills */}
      <div className="space-y-2">
        <div className="text-[11px] font-extrabold uppercase tracking-wide text-emerald-900">
          {t('proSkillsTitle', lang)}
        </div>
        <div className="space-y-1.5">
          {sport.skills.map((sk) => {
            const val = ath.skills?.[sk.id] ?? 45;
            const trainedAlready = Boolean(life.actedThisYear[`pro_skill_${sk.id}`]);
            return (
              <div
                key={sk.id}
                className="rounded-xl border border-slate-200 bg-white p-2.5 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>{l(sk.name, lang)}</span>
                  <span className="font-mono-nums text-emerald-700">{Math.round(val)}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${Math.max(0, Math.min(100, val))}%` }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    disabled={trainedAlready}
                    onClick={() => onTrainSkill(sk.id, 'normal')}
                    data-testid={`train-skill-${sk.id}-normal`}
                    className="h-8 rounded-lg border border-emerald-200 bg-emerald-50 px-2 text-[11px] font-bold text-emerald-950 hover:bg-emerald-100 disabled:opacity-45 truncate"
                  >
                    {t('proTrainNormalBtn', lang)}
                  </button>
                  <button
                    type="button"
                    disabled={trainedAlready}
                    onClick={() => onTrainSkill(sk.id, 'intense')}
                    data-testid={`train-skill-${sk.id}-intense`}
                    className="h-8 rounded-lg border border-amber-300 bg-amber-50 px-2 text-[11px] font-bold text-amber-950 hover:bg-amber-100 disabled:opacity-45 truncate"
                  >
                    {t('proTrainIntenseBtn', lang)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contract, Endorsements & Conduct */}
      <div className="space-y-2">
        <div className="text-[11px] font-extrabold uppercase tracking-wide text-slate-700">
          {t('proContractActionsTitle', lang)}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            disabled={Boolean(life.actedThisYear.pro_play_match) || isSuspended}
            onClick={onPlayLeagueMatch}
            data-testid="pro-play-match-btn"
            className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-emerald-400 bg-emerald-600 p-2 text-xs font-extrabold text-white hover:bg-emerald-700 disabled:opacity-45"
          >
            <ActionLogo name={sport.icon} size={22} />
            <span className="truncate">{t('proPlayMatchBtn', lang)}</span>
          </button>
          <button
            type="button"
            disabled={Boolean(life.actedThisYear.athlete_endorsement) || isSuspended}
            onClick={() => onAthleteAction('endorsement')}
            data-testid="pro-endorsement-btn"
            className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-white p-2 text-left text-[11px] font-bold text-slate-800 hover:bg-emerald-50 disabled:opacity-45"
          >
            <ActionLogo name="brandSponsorship" size={24} />
            <span className="truncate">{t('proEndorsementBtn', lang)}</span>
          </button>
          <button
            type="button"
            disabled={Boolean(life.actedThisYear.pro_trade)}
            onClick={onRequestTrade}
            data-testid="pro-trade-btn"
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 text-left text-[11px] font-bold text-slate-800 hover:bg-slate-50 disabled:opacity-45"
          >
            <ActionLogo name="scoutDraft" size={24} />
            <span className="truncate">{t('proRequestTradeBtn', lang)}</span>
          </button>
          <button
            type="button"
            disabled={Boolean(life.actedThisYear.pro_contract)}
            onClick={onNegotiateContract}
            data-testid="pro-contract-btn"
            className="flex items-center gap-2 rounded-xl border border-blue-200 bg-white p-2 text-left text-[11px] font-bold text-blue-900 hover:bg-blue-50 disabled:opacity-45"
          >
            <ActionLogo name="occupation" size={24} />
            <span className="truncate">{t('proNegotiateContractBtn', lang)}</span>
          </button>
          <button
            type="button"
            disabled={Boolean(life.actedThisYear.pro_ped)}
            onClick={() => onTakePed('stamina_booster')}
            data-testid="pro-ped-stamina-btn"
            className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/70 p-2 text-left text-[11px] font-bold text-rose-900 hover:bg-rose-100 disabled:opacity-45"
          >
            <ActionLogo name="proRehab" size={24} />
            <span className="truncate">{t('proPedStaminaBtn', lang)}</span>
          </button>
          <button
            type="button"
            disabled={Boolean(life.actedThisYear.pro_ped)}
            onClick={() => onTakePed('anabolic_cycle')}
            data-testid="pro-ped-anabolic-btn"
            className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-rose-300 bg-rose-50 p-2 text-[11px] font-bold text-rose-950 hover:bg-rose-100 disabled:opacity-45"
          >
            <ActionLogo name="proRehab" size={22} />
            <span className="truncate">{t('proPedAnabolicBtn', lang)}</span>
          </button>
        </div>
      </div>

      {/* Retirement & Post-Career */}
      <div className="border-t border-emerald-200 pt-2.5 space-y-2">
        <div className="text-[11px] font-extrabold uppercase tracking-wide text-teal-900">
          {t('proRetirementTitle', lang)}
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onRetireAthlete('clean')}
            data-testid="pro-retire-clean-btn"
            className="h-9 rounded-xl border border-slate-300 bg-white px-2 text-[11px] font-bold text-slate-800 hover:bg-slate-50 truncate"
          >
            {t('proRetireCleanBtn', lang)}
          </button>
          <button
            type="button"
            onClick={() => onRetireAthlete('coach')}
            data-testid="pro-retire-coach-btn"
            className="h-9 rounded-xl bg-teal-600 px-2 text-[11px] font-extrabold text-white hover:bg-teal-700 truncate"
          >
            {t('proRetireCoachBtn', lang)}
          </button>
          <button
            type="button"
            onClick={() => onRetireAthlete('analyst')}
            data-testid="pro-retire-analyst-btn"
            className="h-9 rounded-xl bg-indigo-600 px-2 text-[11px] font-extrabold text-white hover:bg-indigo-700 truncate"
          >
            {t('proRetireAnalystBtn', lang)}
          </button>
          <button
            type="button"
            onClick={() => onRetireAthlete('owner')}
            data-testid="pro-retire-owner-btn"
            className="h-9 rounded-xl bg-amber-600 px-2 text-[11px] font-extrabold text-white hover:bg-amber-700 truncate"
          >
            {t('proRetireOwnerBtn', lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
