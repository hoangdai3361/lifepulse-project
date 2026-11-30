import React from 'react';
import { l, t } from '../data/i18n';
import {
  getTournamentTierSpec,
  MARTIAL_DISCIPLINES,
  MAX_ANNUAL_MA_TRAININGS,
} from '../data/martialArts';
import { computeNetWorth } from '../data/ribbons';
import {
  ensureMartialArtsProfile,
  getDisciplineSessionFeeUsd,
  getDisciplineTuitionUsd,
  getMartialTournamentGate,
} from '../game/engine';
import type { Currency, Language, LifeState, LocalizedText, MartialDisciplineId } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface MartialLongevitySectionProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onEnrollMartialDiscipline: (disciplineId: MartialDisciplineId) => void;
  onTrainMartialDiscipline: (disciplineId: MartialDisciplineId) => void;
  onCompeteMartialArts: () => void;
  onLongevityTherapy: () => void;
}

const MAX_AGE_CEILING_LABEL: LocalizedText = { en: 'Lifespan Ceiling', vi: 'Trần Tuổi thọ' };

export const MartialLongevitySection: React.FC<MartialLongevitySectionProps> = ({
  life,
  lang,
  currency,
  onEnrollMartialDiscipline,
  onTrainMartialDiscipline,
  onCompeteMartialArts,
  onLongevityTherapy,
}) => {
  const displayCurrency: Currency = lang === 'vi' ? 'VND' : currency;
  const profile = ensureMartialArtsProfile(life);
  const gate = getMartialTournamentGate(life, 'town');
  const capReached = profile.tournamentYearlyTrainedCount >= MAX_ANNUAL_MA_TRAININGS;
  const pendingSpec = profile.pendingTournamentTier
    ? getTournamentTierSpec(profile.pendingTournamentTier)
    : null;

  const netWorth = computeNetWorth(life);
  const longevityUnlocked = netWorth >= 100_000_000;
  const maxAgeCap = 112 + (life.longevityBonusYears ?? 0);

  return (
    <div className="space-y-3 pt-2" data-testid="martial-longevity-section">
      {/* Global Multi-Discipline Martial Arts Academy */}
      <section className="rounded-2xl border border-blue-200 bg-gradient-to-b from-blue-50/80 to-white p-3.5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <ActionLogo name="maVovinam" size={40} />
            <div className="min-w-0">
              <h3 className="text-xs font-extrabold text-slate-900 truncate">
                {t('maAcademyTitle', lang)}
              </h3>
              <p className="text-[11px] text-slate-600 leading-snug">
                {t('maAcademySubtitle', lang)}
              </p>
            </div>
          </div>
        </div>

        {/* Unified Combat Stats Summary (Max HP & ATK ONLY — Zero Defense) */}
        <div
          className="grid grid-cols-4 gap-1.5 text-center"
          data-testid="martial-combat-stats-bar"
        >
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 py-1.5 px-1">
            <div className="text-[9px] font-bold text-emerald-700 uppercase">
              {t('maMaxHpLabel', lang)}
            </div>
            <div
              className="text-xs font-black font-mono-nums text-emerald-950"
              data-testid="martial-max-hp-value"
            >
              {profile.combatMaxHp}
            </div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/80 py-1.5 px-1">
            <div className="text-[9px] font-bold text-rose-700 uppercase">
              {t('maAtkLabel', lang)}
            </div>
            <div
              className="text-xs font-black font-mono-nums text-rose-950"
              data-testid="martial-atk-value"
            >
              {profile.combatAttack}
            </div>
          </div>
          <div className="rounded-xl border border-blue-200 bg-blue-50/80 py-1.5 px-1">
            <div className="text-[9px] font-bold text-blue-700 uppercase">
              {t('maSessionsYearLabel', lang)}
            </div>
            <div
              className="text-xs font-black font-mono-nums text-blue-950"
              data-testid="martial-sessions-count"
            >
              {profile.tournamentYearlyTrainedCount}/{MAX_ANNUAL_MA_TRAININGS}
            </div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/80 py-1.5 px-1">
            <div className="text-[9px] font-bold text-amber-700 uppercase">
              {t('maWorldTitlesLabel', lang)}
            </div>
            <div className="text-xs font-black font-mono-nums text-amber-950">
              {profile.worldTitlesWon}
            </div>
          </div>
        </div>

        {pendingSpec && (
          <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-2 text-[11px] font-bold text-amber-950">
            <ActionLogo name={pendingSpec.icon} size={24} />
            <span>
              {t('maQualifiedNextYearLabel', lang)}: {l(pendingSpec.name, lang)}
            </span>
          </div>
        )}

        {/* Tournament Entry CTA */}
        <div className="space-y-1.5">
          {!gate.eligible && gate.reason && (
            <div
              className="text-[10px] font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5"
              data-testid="martial-tournament-status-hint"
            >
              {gate.alreadyEnteredThisYear ? t('maCompletedThisYearBadge', lang) : l(gate.reason, lang)}
            </div>
          )}
          <button
            type="button"
            disabled={!gate.eligible}
            onClick={onCompeteMartialArts}
            data-testid="martial-tournament-btn"
            className="w-full h-10 px-3 rounded-xl bg-gradient-to-r from-blue-700 via-indigo-700 to-amber-600 hover:from-blue-600 hover:to-amber-500 text-white text-xs font-black disabled:opacity-45 transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <ActionLogo name="tourneyTown" size={22} />
            <span className="truncate">
              {gate.alreadyEnteredThisYear
                ? t('maCompletedThisYearBadge', lang)
                : t('maEnterVovinamTournamentBtn', lang)}
            </span>
          </button>
        </div>

        {capReached && (
          <div className="text-[10px] font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1">
            {t('maAnnualCapReachedHint', lang)}
          </div>
        )}

        {/* All 8 Global Martial Arts Disciplines (Available in Every Country) */}
        <div className="space-y-2" data-testid="martial-disciplines-list">
          {MARTIAL_DISCIPLINES.map((spec) => {
            const enrolled = profile.enrolledDisciplines[spec.id];
            const tuitionUsd = getDisciplineTuitionUsd(life, spec.id);
            const sessionFeeUsd = getDisciplineSessionFeeUsd(life, spec.id);
            const beltLabel = enrolled ? spec.belts[enrolled.beltIndex] : null;
            const canEnroll = life.age >= 5 && life.cash >= tuitionUsd;
            const canTrain =
              Boolean(enrolled) &&
              life.age >= 5 &&
              !enrolled?.trainedThisYear &&
              !capReached &&
              life.cash >= sessionFeeUsd;

            return (
              <div
                key={spec.id}
                data-testid={`martial-discipline-card-${spec.id}`}
                className={`rounded-xl border p-2.5 flex items-center justify-between gap-2.5 ${
                  enrolled
                    ? 'border-blue-300 bg-white shadow-xs'
                    : 'border-slate-200 bg-slate-50/70'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <ActionLogo name={spec.icon} size={34} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-slate-900 truncate">
                        {l(spec.name, lang)}
                      </span>
                      <span className="text-[9px] font-bold text-slate-500 shrink-0">
                        · {l(spec.origin, lang)}
                      </span>
                    </div>
                    <div className="text-[10px] font-semibold text-slate-600 truncate">
                      {enrolled && beltLabel
                        ? `${l(beltLabel, lang)} (${enrolled.beltIndex + 1}/6)`
                        : l(spec.description, lang)}
                    </div>
                  </div>
                </div>

                {enrolled ? (
                  <button
                    type="button"
                    disabled={!canTrain}
                    onClick={() => onTrainMartialDiscipline(spec.id)}
                    data-testid={`martial-train-btn-${spec.id}`}
                    className="shrink-0 h-8 px-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black disabled:opacity-40 transition-colors whitespace-nowrap"
                  >
                    {enrolled.trainedThisYear
                      ? t('maTrainedThisYearBtn', lang)
                      : `${l({ en: 'Train', vi: 'Tập' }, lang)} · ${formatCurrency(sessionFeeUsd, displayCurrency, lang)}`}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canEnroll}
                    onClick={() => onEnrollMartialDiscipline(spec.id)}
                    data-testid={`martial-enroll-btn-${spec.id}`}
                    className="shrink-0 h-8 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-[10px] font-black disabled:opacity-40 transition-colors whitespace-nowrap"
                  >
                    {t('maEnrollBtn', lang)} ({formatCurrency(tuitionUsd, displayCurrency, lang)})
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Billionaire Longevity Biohacking ($100M+ Net Worth) */}
      <section className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <ActionLogo name="longevity" size={38} />
            <div className="min-w-0">
              <h3 className="text-xs font-extrabold text-cyan-950 truncate">
                {t('longevityTitle', lang)}
              </h3>
              <div className="text-[11px] font-bold text-cyan-800 font-mono-nums">
                {l(MAX_AGE_CEILING_LABEL, lang)}: {maxAgeCap} {t('yearsShort', lang)}
              </div>
            </div>
          </div>
        </div>

        <p className="text-[11px] text-cyan-900 leading-snug">
          {longevityUnlocked
            ? t('longevityDesc', lang)
            : `${t('longevityLockedHint', lang)} ${formatCurrency(100_000_000, displayCurrency, lang)}+`}
        </p>

        <button
          type="button"
          disabled={
            !longevityUnlocked ||
            life.cash < 15_000_000 ||
            Boolean(life.actedThisYear.longevityClinic)
          }
          onClick={onLongevityTherapy}
          className="w-full h-9 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-extrabold disabled:opacity-40 transition-colors"
        >
          {t('longevityTherapyBtn', lang)} ({formatCurrency(15_000_000, displayCurrency, lang)})
        </button>
      </section>
    </div>
  );
};
