import React, { useState } from 'react';
import { l, ROLE_LABELS, t } from '../data/i18n';
import {
  canBegParentsToStay,
  getAnnualRentUsd,
  getBegParentsToStayChance,
  getParentRentApprovalChance,
  MAX_PARENT_RENT_YEARS,
  MIN_PARENT_RENT_YEARS,
  RENTAL_HOUSING_TIERS,
} from '../data/livingEconomy';
import type {
  Age18ModalStage,
  Currency,
  Language,
  LifeState,
  LocalizedText,
  RentalHousingTierId,
} from '../types';
import { formatEventCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface Age18MilestoneModalProps {
  stage: Age18ModalStage;
  life: LifeState;
  lang: Language;
  currency: Currency;
  canReturnFromRentPicker: boolean;
  onTakeExam: () => void;
  onTakeExamLater: () => void;
  onOpenRentPicker: () => void;
  onBackFromRentPicker: () => void;
  onRentApartment: (tierId: RentalHousingTierId) => void;
  onAskParentRent?: (parentId: string, tierId: RentalHousingTierId, years: number) => void;
  onOpenFullHousingMarket: () => void;
  onChooseHomeless: () => void;
  onBegParents: () => void;
  onStayOwnedHome: () => void;
  onAcceptKickedOutHomeless: () => void;
}

const COUNTRY_EXAM_NAMES: Record<string, LocalizedText> = {
  VN: {
    en: 'National High School Graduation Exam (THPT Quốc Gia · /30)',
    vi: 'Kỳ thi Tốt nghiệp THPT Quốc Gia (Thang điểm /30)',
  },
  US: {
    en: 'SAT Digital Entrance Assessment (400–1600)',
    vi: 'Kỳ thi Tuyển sinh Đại học Hoa Kỳ SAT (400–1600)',
  },
  KR: {
    en: 'College Scholastic Ability Test — Suneung (수능 · /400)',
    vi: 'Kỳ thi Đại học Quốc gia Hàn Quốc Suneung (수능 · /400)',
  },
  JP: {
    en: 'Common Test for University Admissions — Kyotsu (共通テスト · /900)',
    vi: 'Kỳ thi Tuyển sinh Chung Nhật Bản Kyotsu (共通テスト · /900)',
  },
  UK: {
    en: 'GCE A-Levels & UCAS Tariff Assessment (48–168 pts)',
    vi: 'Kỳ thi A-Level & Thang điểm UCAS Anh Quốc (48–168)',
  },
};

export const Age18MilestoneModal: React.FC<Age18MilestoneModalProps> = ({
  stage,
  life,
  lang,
  currency,
  canReturnFromRentPicker,
  onTakeExam,
  onTakeExamLater,
  onOpenRentPicker,
  onBackFromRentPicker,
  onRentApartment,
  onAskParentRent,
  onOpenFullHousingMarket,
  onChooseHomeless,
  onBegParents,
  onStayOwnedHome,
  onAcceptKickedOutHomeless,
}) => {
  const [parentSupportTier, setParentSupportTier] = useState<RentalHousingTierId | null>(null);
  const [parentSupportYears, setParentSupportYears] = useState<number>(1);
  const aliveParents = life.relationships.filter(
    (p) => (p.role === 'mother' || p.role === 'father') && p.alive
  );
  const hasPriorMultiYearRentSupport =
    (life.housing?.parentRentCompletedMultiYearTerms ?? 0) > 0;
  const begEligibility = canBegParentsToStay(life);
  const begChancePct = Math.round(getBegParentsToStayChance(life) * 100);
  const examName = COUNTRY_EXAM_NAMES[life.countryCode] ?? COUNTRY_EXAM_NAMES.US;
  const ownsLiveInHome =
    life.assets.some((a) => a.category === 'realestate' && a.housingStatus !== 'rent_out') ||
    Boolean(life.royalty?.isRoyal && !life.royalty.abdicated);

  if (stage === 'exam_prompt') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label={t('age18ExamTitle', lang)}
        data-testid="age18-exam-modal"
      >
        <div className="w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white border border-slate-200 p-5 shadow-2xl text-slate-900">
          <div className="flex items-start gap-3.5 mb-3.5">
            <ActionLogo name="entranceExam" size={50} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700">
                  {t('age18Badge', lang)}
                </span>
                <span
                  data-testid="age18-step-badge"
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide bg-indigo-100 text-indigo-800 border border-indigo-200"
                >
                  {t('age18StepLabel', lang)} 1 / 2
                </span>
              </div>
              <h3 className="text-base font-extrabold leading-snug text-slate-900 mt-1">
                {t('age18ExamTitle', lang)}
              </h3>
            </div>
          </div>

          <div className="rounded-2xl bg-indigo-50/80 border border-indigo-200 px-3.5 py-2.5 mb-3">
            <div className="text-xs font-extrabold text-indigo-950">
              {l(examName, lang)}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3.5 mb-4 space-y-2">
            <p className="text-sm leading-relaxed text-slate-700">
              {t('age18ExamPrompt', lang)}
            </p>
            <p className="text-xs leading-relaxed text-slate-500">
              {t('age18ExamDescSub', lang)}
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              data-testid="age18-take-exam-btn"
              onClick={onTakeExam}
              className="w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 border-indigo-600 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-left transition-all flex items-center justify-between gap-3 shadow-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="entranceExam" size={34} />
                <span className="text-sm font-extrabold leading-snug">
                  {t('age18TakeExamBtn', lang)}
                </span>
              </div>
              <span className="text-indigo-100 font-bold text-sm shrink-0">→</span>
            </button>

            <button
              type="button"
              data-testid="age18-take-exam-later-btn"
              onClick={onTakeExamLater}
              className="w-full min-h-[50px] px-4 py-2.5 rounded-2xl border border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] text-slate-800 text-left transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="activities" size={34} />
                <span className="text-sm font-semibold leading-snug">
                  {t('age18TakeExamLaterBtn', lang)}
                </span>
              </div>
              <span className="text-slate-400 font-bold text-sm shrink-0">→</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'rent_picker') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label={t('age18RentPickerTitle', lang)}
        data-testid="age18-rent-picker-modal"
      >
        <div className="w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white border border-slate-200 p-5 shadow-2xl text-slate-900">
          <div className="flex items-start gap-3.5 mb-3">
            <ActionLogo name="rentApartment" size={48} />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                {t('age18Badge', lang)}
              </div>
              <h3 className="text-base font-extrabold leading-snug text-slate-900 mt-0.5">
                {t('age18RentPickerTitle', lang)}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                {t('age18RentPickerPrompt', lang)}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-900 text-white px-3.5 py-2 mb-3 flex items-center justify-between text-xs">
            <span className="text-slate-300 font-semibold">{t('cashBalance', lang)}</span>
            <span className="font-mono-nums font-extrabold text-emerald-300">
              {formatEventCurrency(life.cash, lang, currency)}
            </span>
          </div>

          <div className="space-y-2 mb-4">
            {RENTAL_HOUSING_TIERS.map((tier) => {
              const annualRentUsd = getAnnualRentUsd(tier.id, life.countryCode);
              const affordable = life.cash >= annualRentUsd;
              const isParentPanelOpen = parentSupportTier === tier.id;
              return (
                <div
                  key={tier.id}
                  className={`rounded-2xl border p-3 space-y-2 ${
                    affordable || aliveParents.length > 0
                      ? 'border-slate-200 bg-white'
                      : 'border-slate-100 bg-slate-50 opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ActionLogo name={tier.icon} size={36} />
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 truncate">
                          {l(tier.name, lang)}
                        </div>
                        <div className="text-[11px] font-mono-nums font-bold text-emerald-700">
                          {formatEventCurrency(annualRentUsd, lang, currency)}
                          {t('perYearShort', lang)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={!affordable}
                        data-testid={`age18-rent-tier-${tier.id}`}
                        onClick={() => onRentApartment(tier.id)}
                        className="px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
                      >
                        {affordable
                          ? t('age18SignLeaseNowBtn', lang)
                          : t('age18NotEnoughCashShort', lang)}
                      </button>
                      {onAskParentRent && aliveParents.length > 0 && (
                        <button
                          type="button"
                          data-testid={`age18-ask-parent-rent-${tier.id}`}
                          onClick={() => {
                            if (isParentPanelOpen) {
                              setParentSupportTier(null);
                            } else {
                              setParentSupportYears(1);
                              setParentSupportTier(tier.id);
                            }
                          }}
                          className="px-2 py-1.5 rounded-xl text-[11px] font-extrabold bg-amber-100 border border-amber-300 text-amber-950 hover:bg-amber-200 transition-colors"
                        >
                          {t('askParentRentBtn', lang)}
                        </button>
                      )}
                    </div>
                  </div>

                  {isParentPanelOpen && onAskParentRent && aliveParents.length > 0 && (
                    <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 space-y-2">
                      {hasPriorMultiYearRentSupport && (
                        <span className="inline-block px-2 py-0.5 rounded bg-rose-100 border border-rose-300 text-[10px] font-extrabold text-rose-800">
                          {t('parentRentRepeatPenaltyBadge', lang)}
                        </span>
                      )}
                      <div className="rounded-lg bg-white border border-amber-200 p-2 space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-slate-700">
                            {t('parentRentYearsLabel', lang)}
                          </span>
                          <span className="font-mono-nums font-extrabold text-amber-900">
                            {parentSupportYears}{' '}
                            {parentSupportYears === 1
                              ? t('parentRentYearsUnit', lang)
                              : t('parentRentYearsPluralUnit', lang)}
                          </span>
                        </div>
                        <input
                          type="range"
                          min={MIN_PARENT_RENT_YEARS}
                          max={MAX_PARENT_RENT_YEARS}
                          step={1}
                          value={parentSupportYears}
                          data-testid="age18-parent-rent-years-slider"
                          onChange={(e) => setParentSupportYears(Number(e.target.value))}
                          className="w-full accent-amber-600 cursor-pointer"
                        />
                        <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono-nums">
                          <span>
                            {MIN_PARENT_RENT_YEARS} {t('parentRentYearsUnit', lang)}
                          </span>
                          <span className="font-bold text-emerald-700">
                            {t('parentRentTotalCostLabel', lang)}:{' '}
                            {formatEventCurrency(annualRentUsd * parentSupportYears, lang, currency)}
                          </span>
                          <span>
                            {MAX_PARENT_RENT_YEARS} {t('parentRentYearsPluralUnit', lang)}
                          </span>
                        </div>
                      </div>
                      {aliveParents.map((parent) => {
                        const oddsPct = Math.round(
                          getParentRentApprovalChance(
                            parent,
                            annualRentUsd,
                            life,
                            parentSupportYears
                          ) * 100
                        );
                        const asked = Boolean(life.actedThisYear[`askRent_${parent.id}`]);
                        return (
                          <div
                            key={parent.id}
                            className="flex items-center justify-between gap-2 bg-white rounded-lg border border-amber-200 px-2.5 py-1.5"
                          >
                            <div className="min-w-0 text-[11px]">
                              <div>
                                <span className="font-bold text-slate-900">{parent.name}</span>{' '}
                                <span className="text-slate-500">
                                  ({l(ROLE_LABELS[parent.role], lang)})
                                </span>{' '}
                                <span className="font-mono-nums font-bold text-emerald-700">
                                  · {oddsPct}%
                                </span>
                              </div>
                              <div className="text-[10px] text-slate-500 font-mono-nums">
                                {t('parentNetWorthShortLabel', lang)}:{' '}
                                {formatEventCurrency(parent.netWorth ?? 0, lang, currency)}
                              </div>
                            </div>
                            <button
                              type="button"
                              disabled={asked}
                              onClick={() => {
                                onAskParentRent(parent.id, tier.id, parentSupportYears);
                                setParentSupportTier(null);
                              }}
                              className="px-2.5 py-1 rounded-md bg-amber-600 text-white text-[10px] font-bold hover:bg-amber-700 disabled:opacity-40 shrink-0"
                            >
                              {t('sendRentRequestBtn', lang)}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-2">
            <button
              type="button"
              data-testid="age18-open-rental-market-btn"
              onClick={onOpenFullHousingMarket}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-extrabold transition-colors"
            >
              {t('age18OpenFullRentalMarketBtn', lang)}
            </button>
            {canReturnFromRentPicker && (
              <button
                type="button"
                data-testid="age18-rent-back-btn"
                onClick={onBackFromRentPicker}
                className="w-full min-h-[42px] px-4 py-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
              >
                ← {t('age18BackToOptionsBtn', lang)}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'kicked_out') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label={t('kickedOutModalTitle', lang)}
        data-testid="kicked-out-modal"
      >
        <div className="w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white border border-rose-200 p-5 shadow-2xl text-slate-900">
          <div className="flex items-start gap-3.5 mb-3.5">
            <ActionLogo name="homeless" size={50} />
            <div className="min-w-0 flex-1">
              <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider bg-rose-100 text-rose-800 border border-rose-200 uppercase">
                {t('kickedOutBadge', lang)}
              </span>
              <h3 className="text-base font-extrabold leading-snug text-slate-900 mt-1">
                {t('kickedOutModalTitle', lang)}
              </h3>
            </div>
          </div>

          <p className="text-sm leading-relaxed mb-4 rounded-2xl p-3.5 bg-rose-50/70 border border-rose-200 text-rose-950">
            {t('kickedOutModalPrompt', lang)}
          </p>

          <div className="space-y-2.5">
            <button
              type="button"
              data-testid="kicked-out-rent-btn"
              onClick={onOpenRentPicker}
              className="w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 border-emerald-600 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-left transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="rentApartment" size={34} />
                <span className="text-sm font-extrabold leading-snug">
                  {t('kickedOutRentNowBtn', lang)}
                </span>
              </div>
              <span className="text-emerald-100 font-bold text-sm shrink-0">→</span>
            </button>

            <button
              type="button"
              data-testid="kicked-out-homeless-btn"
              onClick={onAcceptKickedOutHomeless}
              className="w-full min-h-[50px] px-4 py-2.5 rounded-2xl border border-slate-200 bg-white hover:border-rose-400 hover:bg-rose-50/50 active:scale-[0.98] text-slate-800 text-left transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="homeless" size={34} />
                <div className="min-w-0">
                  <div className="text-sm font-semibold leading-snug">
                    {t('kickedOutContinueHomelessBtn', lang)}
                  </div>
                  <div className="text-[11px] text-rose-600 font-medium">
                    {t('age18BeHomelessHint', lang)}
                  </div>
                </div>
              </div>
              <span className="text-slate-400 font-bold text-sm shrink-0">→</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 'move_out_prompt' or 'beg_rejected'
  const isRejected = stage === 'beg_rejected';
  const showBegOption = !isRejected && begEligibility.allowed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={isRejected ? t('age18BegRejectedTitle', lang) : t('age18MoveOutTitle', lang)}
      data-testid={isRejected ? 'age18-beg-rejected-modal' : 'age18-moveout-modal'}
    >
      <div className="w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-3xl bg-white border border-slate-200 p-5 shadow-2xl text-slate-900">
        <div className="flex items-start gap-3.5 mb-3.5">
          <ActionLogo name="movingOut" size={50} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                {t('age18Badge', lang)}
              </span>
              <span
                data-testid="age18-step-badge"
                className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide bg-emerald-100 text-emerald-800 border border-emerald-200"
              >
                {t('age18StepLabel', lang)} 2 / 2
              </span>
            </div>
            <h3 className="text-base font-extrabold leading-snug text-slate-900 mt-1">
              {isRejected ? t('age18BegRejectedTitle', lang) : t('age18MoveOutTitle', lang)}
            </h3>
          </div>
        </div>

        <p
          className={`text-sm leading-relaxed mb-4 rounded-2xl p-3.5 border ${
            isRejected
              ? 'bg-amber-50 border-amber-200 text-amber-950'
              : 'bg-slate-50 border-slate-100 text-slate-700'
          }`}
        >
          {isRejected ? t('age18BegRejectedPrompt', lang) : t('age18MoveOutPrompt', lang)}
        </p>

        {!isRejected && begEligibility.reason === 'in_university' && (
          <div
            data-testid="age18-uni-no-parents-note"
            className="mb-3.5 rounded-2xl bg-indigo-50 border border-indigo-200 px-3.5 py-2.5 text-xs font-medium text-indigo-900 leading-relaxed"
          >
            {t('age18UniNoParentsNote', lang)}
          </div>
        )}

        {!isRejected && begEligibility.reason === 'no_living_parents' && (
          <div className="mb-3.5 rounded-2xl bg-slate-100 border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-700 leading-relaxed">
            {t('age18NoLivingParentsNote', lang)}
          </div>
        )}

        <div className="space-y-2.5">
          {ownsLiveInHome && (
            <button
              type="button"
              data-testid="age18-opt-owned"
              onClick={onStayOwnedHome}
              className="w-full min-h-[52px] px-4 py-3 rounded-2xl border-2 border-emerald-500 bg-emerald-50 hover:bg-emerald-100 active:scale-[0.98] text-emerald-950 text-left transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name="realestate" size={34} />
                <span className="text-sm font-extrabold leading-snug">
                  {t('age18StayOwnedHomeBtn', lang)}
                </span>
              </div>
              <span className="text-emerald-700 font-bold text-sm shrink-0">→</span>
            </button>
          )}

          {/* Option 1: Find an Apartment for Rent */}
          <button
            type="button"
            data-testid="age18-opt-rent"
            onClick={onOpenRentPicker}
            className="w-full min-h-[54px] px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:border-emerald-500 hover:bg-emerald-50/60 active:scale-[0.98] text-slate-900 text-left transition-all flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <ActionLogo name="rentApartment" size={36} />
              <div className="min-w-0">
                <div className="text-sm font-extrabold leading-snug">
                  {t('age18RentAptBtn', lang)}
                </div>
                <div className="text-[11px] text-slate-500 font-medium leading-snug mt-0.5">
                  {t('age18RentAptHint', lang)}
                </div>
              </div>
            </div>
            <span className="text-slate-400 font-bold text-sm shrink-0">→</span>
          </button>

          {/* Option 2: Be Homeless */}
          <button
            type="button"
            data-testid="age18-opt-homeless"
            onClick={onChooseHomeless}
            className="w-full min-h-[54px] px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:border-rose-400 hover:bg-rose-50/60 active:scale-[0.98] text-slate-900 text-left transition-all flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <ActionLogo name="homeless" size={36} />
              <div className="min-w-0">
                <div className="text-sm font-extrabold leading-snug">
                  {t('age18BeHomelessBtn', lang)}
                </div>
                <div className="text-[11px] text-rose-600 font-semibold leading-snug mt-0.5">
                  {t('age18BeHomelessHint', lang)}
                </div>
              </div>
            </div>
            <span className="text-slate-400 font-bold text-sm shrink-0">→</span>
          </button>

          {/* Option 3: Beg Your Parents to Let You Stay (removed if attending University) */}
          {showBegOption && (
            <button
              type="button"
              data-testid="age18-opt-beg"
              onClick={onBegParents}
              className="w-full min-h-[60px] px-4 py-3 rounded-2xl border border-amber-200 bg-amber-50/50 hover:border-amber-500 hover:bg-amber-50 active:scale-[0.98] text-slate-900 text-left transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <ActionLogo name="relationships" size={36} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-extrabold leading-snug text-slate-900">
                    {t('age18BegParentsBtn', lang)}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap mt-1">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-amber-300 text-[10px] font-extrabold text-amber-900">
                      {t('age18ParentRelLabel', lang)}: {begEligibility.avgParentRelationship}%
                    </span>
                    <span
                      data-testid="age18-beg-odds"
                      className="inline-flex items-center px-2 py-0.5 rounded-md bg-amber-200/80 text-[10px] font-extrabold text-amber-950"
                    >
                      {t('age18BegParentsOdds', lang)}: {begChancePct}%
                    </span>
                  </div>
                  <div className="text-[11px] text-amber-900/85 font-medium leading-snug mt-1">
                    {t('age18BegParentsWarning', lang)}
                  </div>
                </div>
              </div>
              <span className="text-amber-600 font-bold text-sm shrink-0">→</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
