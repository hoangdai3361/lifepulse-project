import React, { useState } from 'react';
import { MAJORS } from '../../data/careers';
import {
  K12_SCHOOL_TIERS,
  OLYMPIAD_DISCIPLINES,
  POSTGRAD_PROGRAMS,
} from '../../data/educationOverhaul';
import { EXTRACURRICULAR_ACTIVITIES } from '../../data/entranceExams';
import { COUNTRIES, l, t } from '../../data/i18n';
import {
  getUniversitiesByCountry,
  TIER_LABELS,
} from '../../data/universities';
import { PRO_SPORT_IDS, PRO_SPORTS } from '../../data/sportsInfluencer';
import {
  calculateMeritScholarshipPct,
  checkUniversityAdmission,
  computeUniversityEnrollmentCost,
  getAthleticism,
  getNextOlympiadChallenge,
  getTuitionCoverageFraction,
  MAX_YEARLY_EXTRACURRICULARS,
  MAX_YEARLY_SCHOOL_ACTIONS,
} from '../../game/engine';
import type { MajorId } from '../../types';
import { formatCurrency } from '../../utils/format';
import { ActionLogo } from '../ActionIcons';
import { EducationPostgradCertsSection } from './EducationPostgradCertsSection';
import type { ActionDrawerProps } from './shared';

export const EducationPanel: React.FC<ActionDrawerProps> = ({
  life,
  lang,
  currency,
  onSchoolAction,
  onOpenStudyQuiz,
  onSwitchK12Tier,
  onOpenHighSchoolExam,
  onOpenOlympiad,
  onDeclareSecondaryMajor,
  onCampusActivity,
  onEnrollExchange,
  onEnrollPostgrad,
  onOpenPhdDefense,
  onOpenLanguageCert,
  onOpenLicenseExam,
  onAcademicResearch,
  onRequestAlumniHelp,
  onExtracurricular,
  onOpenEntranceExam,
  onDropOut,
  onEnrollUni,
  onPostGradVisa,
  onPayLoan,
  onJoinSchoolSportClub,
  onPracticeSchoolSportClub,
}) => {
  const ed = life.education;
  const inSchool =
    ed.stage === 'elementary' ||
    ed.stage === 'high_school' ||
    ed.stage === 'university';
  const currentMajor = MAJORS.find((m) => m.id === (ed.degreeMajor ?? ed.major));
  const secondaryMajorSpec = MAJORS.find((m) => m.id === ed.secondaryMajor);
  const schoolActionsLeft = Math.max(
    0,
    MAX_YEARLY_SCHOOL_ACTIONS - (life.yearlySchoolActions ?? 0)
  );
  const coverage = getTuitionCoverageFraction(life.familyBackground);
  const meritPct = calculateMeritScholarshipPct(ed);
  const extraDoneCount = Object.keys(life.actedThisYear).filter((k) =>
    k.startsWith('extra_')
  ).length;
  const extraLeft = Math.max(0, MAX_YEARLY_EXTRACURRICULARS - extraDoneCount);

  const abroadCountries = COUNTRIES.filter((c) => c.code !== life.countryCode);
  const [eduTab, setEduTab] = useState<'study' | 'pathway' | 'postgrad' | 'creds'>('study');
  const [studyMode, setStudyMode] = useState<'domestic' | 'abroad'>('domestic');
  const [abroadCode, setAbroadCode] = useState<string>(abroadCountries[0]?.code ?? 'US');
  const [selectedMajor, setSelectedMajor] = useState<MajorId>('cs');
  const [secMajorId, setSecMajorId] = useState<MajorId>(
    MAJORS.find((m) => m.id !== ed.major)?.id ?? 'business'
  );
  const [secMajorKind, setSecMajorKind] = useState<'minor' | 'double'>('double');
  const [exchangeCode, setExchangeCode] = useState<'VN' | 'US' | 'KR' | 'JP' | 'UK'>(
    (abroadCountries[0]?.code as 'VN' | 'US' | 'KR' | 'JP' | 'UK') ?? 'US'
  );
  const [loanType, setLoanType] = useState<'gov' | 'private'>('gov');
  const [useMeritToggle, setUseMeritToggle] = useState<boolean>(meritPct > 0);
  const [tierFilter, setTierFilter] = useState<'all' | 'high' | 'mid' | 'low'>('all');

  const targetCountryCode = (
    studyMode === 'domestic' ? life.countryCode : abroadCode
  ) as 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  const targetCountry =
    COUNTRIES.find((c) => c.code === targetCountryCode) ?? COUNTRIES[0];
  const examForTarget = ed.entranceExamsByCountry?.[targetCountryCode];
  const targetUniversities = getUniversitiesByCountry(targetCountryCode).filter(
    (u) => tierFilter === 'all' || u.tier === tierFilter
  );

  const stageLabel =
    ed.stage === 'elementary'
      ? { en: 'Elementary School', vi: 'Tiểu học' }
      : ed.stage === 'high_school'
      ? { en: 'Middle & High School', vi: 'Trung học (THCS / THPT)' }
      : ed.stage === 'university'
      ? { en: `University (Year ${ed.uniYearsDone + 1}/4)`, vi: `Đại học (Năm ${ed.uniYearsDone + 1}/4)` }
      : ed.hasDegree
      ? { en: 'University Graduate', vi: 'Đã tốt nghiệp Đại học' }
      : ed.stage === 'graduated'
      ? { en: 'High School Graduate', vi: 'Đã tốt nghiệp THPT' }
      : { en: 'Early Childhood', vi: 'Chưa đến tuổi đi học' };

  const formatCutoffText = (u: ReturnType<typeof getUniversitiesByCountry>[number]) => {
    if (u.id === 'us_community') {
      return { en: `Open-Access · GPA ${u.minGpa?.toFixed(1)}+`, vi: `Mở · GPA ${u.minGpa?.toFixed(1)}+` };
    }
    if (u.countryCode === 'VN') {
      return { en: `THPTQG ${u.minScore.toFixed(1)}+`, vi: `THPTQG ${u.minScore.toFixed(1)}+` };
    }
    if (u.countryCode === 'US') {
      return {
        en: `SAT ${u.minScore}+ · GPA ${(u.minGpa ?? 2.0).toFixed(1)}+`,
        vi: `SAT ${u.minScore}+ · GPA ${(u.minGpa ?? 2.0).toFixed(1)}+`,
      };
    }
    if (u.countryCode === 'KR') {
      return {
        en: `Suneung ${u.minScore}+ (Gr ≤${u.maxGrade?.toFixed(1)})`,
        vi: `Suneung ${u.minScore}+ (Hạng ≤${u.maxGrade?.toFixed(1)})`,
      };
    }
    if (u.countryCode === 'JP') {
      return {
        en: `Kyotsu ${u.minScore}+ (Hen ${u.minHensachi})`,
        vi: `Kyotsu ${u.minScore}+ (Hen ${u.minHensachi})`,
      };
    }
    return {
      en: `${u.aLevelRange ?? ''} (${u.minScore} UCAS)`,
      vi: `${u.aLevelRange ?? ''} (${u.minScore} UCAS)`,
    };
  };

  const completedPostgrads = ed.completedPostgrads ?? [];
  const estWorkYears =
    (life.career?.yearsInJob ?? 0) + (life.formerCareers?.length ?? 0) * 2;
  const researchUsedCount = Object.keys(life.actedThisYear).filter((k) =>
    k.startsWith('research_act_')
  ).length;
  const familySponsoredK12 =
    life.familyBackground === 'elite' || life.familyBackground === 'wealthy';

  return (
    <div className="space-y-4">
      {/* Education Status & 4.0 GPAs */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-blue-700">
              {t('educationStatus', lang)}
            </div>
            <div className="text-base font-extrabold text-slate-900">
              {l(stageLabel, lang)}
            </div>
            {ed.schoolName && (
              <div className="text-xs font-medium text-slate-600">
                {l(ed.schoolName, lang)}
                {currentMajor ? ` · ${l(currentMajor.name, lang)}` : ''}
                {secondaryMajorSpec
                  ? ` + ${l(secondaryMajorSpec.name, lang)} (${
                      ed.secondaryMajorKind === 'double'
                        ? t('doubleMajorOptionLabel', lang)
                        : t('minorOptionLabel', lang)
                    })`
                  : ''}
              </div>
            )}
          </div>
          {ed.universityTier && (
            <span
              className={`px-2 py-0.5 rounded-lg text-[10px] font-extrabold shrink-0 ${
                ed.universityTier === 'high'
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : ed.universityTier === 'mid'
                  ? 'bg-blue-100 text-blue-900 border border-blue-300'
                  : 'bg-slate-200 text-slate-800 border border-slate-300'
              }`}
            >
              {l(TIER_LABELS[ed.universityTier], lang)}
            </span>
          )}
        </div>

        {/* Status Alerts */}
        {(ed.academicProbation ||
          ed.expelledFromUni ||
          ed.primaryHonorRoll ||
          ed.directAdmissionUnlocked ||
          ed.sciencePrizeWon ||
          completedPostgrads.length > 0) && (
          <div className="flex flex-wrap gap-1.5">
            {ed.primaryHonorRoll && (
              <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                {t('elementaryHonorRollBadge', lang)}
              </span>
            )}
            {ed.academicProbation && (
              <span className="px-2 py-0.5 rounded-md bg-rose-100 border border-rose-300 text-[10px] font-extrabold text-rose-800">
                {t('academicProbationBadge', lang)}
              </span>
            )}
            {ed.expelledFromUni && (
              <span className="px-2 py-0.5 rounded-md bg-rose-700 text-[10px] font-extrabold text-white">
                {t('expelledBadge', lang)}
              </span>
            )}
            {ed.directAdmissionUnlocked && (
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 border border-emerald-300 text-[10px] font-extrabold text-emerald-900">
                {t('olympiadDirectAdmBadge', lang)}
              </span>
            )}
            {ed.sciencePrizeWon && (
              <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                {t('sciencePrizeBadge', lang)}
              </span>
            )}
            {completedPostgrads.map((pgId) => {
              const pg = POSTGRAD_PROGRAMS.find((p) => p.id === pgId);
              return (
                <span
                  key={pgId}
                  className="px-2 py-0.5 rounded-md bg-indigo-100 border border-indigo-300 text-[10px] font-extrabold text-indigo-900"
                >
                  {pg ? l(pg.name, lang) : pgId.toUpperCase()}
                </span>
              );
            })}
          </div>
        )}

        {/* Age-Appropriate Academic Record (Học bạ 4 Cấp học) & Merit Scholarship */}
        {life.age < 6 && ed.stage === 'none' ? (
          <div
            className="rounded-xl bg-white/90 border border-blue-100 px-3 py-2.5 space-y-1"
            data-testid="preschool-not-enrolled-card"
          >
            <div className="text-xs font-extrabold text-slate-900">
              {t('notYetEnrolledLabel', lang)}
            </div>
            <div className="text-[11px] text-slate-600 leading-relaxed">
              {t('notYetEnrolledDesc', lang)}
            </div>
          </div>
        ) : (
          <>
            <div
              className="rounded-xl bg-white/90 border border-blue-100 p-2.5 space-y-2"
              data-testid="academic-record-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wide text-blue-900">
                  {t('academicRecordTitle', lang)}
                </span>
                {life.age >= 11 && (
                  <span className="text-[10px] font-bold font-mono-nums text-emerald-700">
                    {t('extracurricularScoreLabel', lang)}: {ed.extracurricularScore ?? 0}/100
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-1.5">
                  <div className="text-[10px] font-semibold text-slate-500">
                    {t('stagePrimaryLabel', lang)}
                  </div>
                  <div
                    className="text-xs font-extrabold font-mono-nums text-slate-900"
                    data-testid="gpa-primary"
                  >
                    {typeof ed.primaryGpa === 'number'
                      ? `${ed.primaryGpa.toFixed(2)} / 4.0`
                      : t('gpaUnenrolledDash', lang)}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-1.5">
                  <div className="text-[10px] font-semibold text-slate-500">
                    {t('stageSecondaryLabel', lang)}
                  </div>
                  <div
                    className="text-xs font-extrabold font-mono-nums text-slate-900"
                    data-testid="gpa-secondary"
                  >
                    {typeof ed.middleSchoolGpa === 'number'
                      ? `${ed.middleSchoolGpa.toFixed(2)} / 4.0`
                      : t('gpaUnenrolledDash', lang)}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-1.5">
                  <div className="text-[10px] font-semibold text-slate-500">
                    {t('stageHighSchoolLabel', lang)}
                  </div>
                  <div
                    className="text-xs font-extrabold font-mono-nums text-slate-900"
                    data-testid="gpa-highschool"
                  >
                    {typeof ed.highSchoolGpa === 'number'
                      ? `${ed.highSchoolGpa.toFixed(2)} / 4.0`
                      : t('gpaUnenrolledDash', lang)}
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-1.5">
                  <div className="text-[10px] font-semibold text-slate-500">
                    {t('stageUniversityLabel', lang)}
                  </div>
                  <div
                    className="text-xs font-extrabold font-mono-nums text-blue-800"
                    data-testid="gpa-university"
                  >
                    {ed.stage === 'university' && typeof ed.uniGpa === 'number'
                      ? `${ed.uniGpa.toFixed(2)} / 4.0`
                      : typeof ed.uniGraduationGpa === 'number'
                      ? `${ed.uniGraduationGpa.toFixed(2)} / 4.0`
                      : t('gpaUnenrolledDash', lang)}
                  </div>
                </div>
              </div>
            </div>

            {/* Merit Scholarship Readiness Pill (Unlocked at High School Age 15+) */}
            {life.age >= 15 || typeof ed.highSchoolGpa === 'number' ? (
              <div
                className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 flex items-center justify-between gap-2"
                data-testid="merit-scholarship-card"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <ActionLogo name="scholarship" size={26} />
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-amber-950 truncate">
                      {t('meritScholarshipLabel', lang)}: {meritPct}%
                    </div>
                    <div className="text-[10px] text-amber-800 truncate">
                      {t('meritScholarshipFormulaHint', lang)}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center gap-2">
                <ActionLogo name="scholarship" size={24} />
                <div className="text-[11px] font-semibold text-slate-600">
                  {t('scholarshipAvailableInHs', lang)}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Education Sub-Tabs */}
      <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100">
        {(
          [
            { id: 'study', key: 'eduTabOverview' },
            { id: 'pathway', key: 'eduTabPathway' },
            { id: 'postgrad', key: 'eduTabPostgrad' },
            { id: 'creds', key: 'eduTabCredentials' },
          ] as const
        ).map((tabItem) => (
          <button
            key={tabItem.id}
            type="button"
            onClick={() => setEduTab(tabItem.id)}
            className={`h-8 rounded-lg text-[10px] sm:text-[11px] font-extrabold transition-colors px-1 truncate ${
              eduTab === tabItem.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t(tabItem.key, lang)}
          </button>
        ))}
      </div>

      {/* Study Abroad Post-Grad Work Visa Choice */}
      {ed.postGradVisaPending && (
        <div className="rounded-2xl border-2 border-teal-400 bg-teal-50 p-4 space-y-3">
          <div className="flex items-center gap-3">
            <ActionLogo name="studyAbroad" size={38} />
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-teal-950">
                {t('postGradVisaTitle', lang)}
              </div>
              <div className="text-xs text-teal-800">{t('postGradVisaDesc', lang)}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onPostGradVisa('stay')}
              className="h-10 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold"
            >
              {t('stayWorkVisaBtn', lang)}
            </button>
            <button
              type="button"
              onClick={() => onPostGradVisa('return')}
              className="h-10 rounded-xl bg-white border border-teal-300 text-teal-900 hover:bg-teal-100 text-xs font-extrabold"
            >
              {t('returnHomeBtn', lang)}
            </button>
          </div>
        </div>
      )}

      {/* Dual Student Loan Banner */}
      {ed.studentLoan > 0 && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-rose-800">
                {t('studentLoanLabel', lang)}
              </div>
              <div className="text-sm font-extrabold font-mono-nums text-rose-700">
                {formatCurrency(ed.studentLoan, currency, lang)}
              </div>
            </div>
            <button
              type="button"
              disabled={life.cash <= 0}
              onClick={onPayLoan}
              className="h-9 px-3.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-40"
            >
              {t('payLoanBtn', lang)}
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-rose-900">
            <div className="rounded-lg bg-white/80 px-2 py-1 border border-rose-100">
              <div>{t('govLoanLabel', lang)}</div>
              <div className="font-mono-nums font-extrabold">
                {formatCurrency(ed.govStudentLoan ?? 0, currency, lang)}
              </div>
            </div>
            <div className="rounded-lg bg-white/80 px-2 py-1 border border-rose-100">
              <div>{t('privateLoanLabel', lang)}</div>
              <div className="font-mono-nums font-extrabold">
                {formatCurrency(ed.privateStudentLoan ?? 0, currency, lang)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 1: STUDY & CAMPUS LIFE */}
      {eduTab === 'study' && (
        <div className="space-y-4">
          {inSchool && (
            <div className="rounded-2xl border border-blue-200 bg-white p-3.5 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span>{t('gpaLabel', lang)}</span>
                    <span className="font-mono-nums">{ed.gpa}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-blue-200/70 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all"
                      style={{ width: `${ed.gpa}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span>{t('popularityLabel', lang)}</span>
                    <span className="font-mono-nums">{ed.popularity ?? 55}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-purple-200/70 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-purple-600 transition-all"
                      style={{ width: `${ed.popularity ?? 55}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-bold text-blue-900">
                <span>{t('actionsRemainingYear', lang)}</span>
                <span className="font-mono-nums px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200">
                  {schoolActionsLeft} / {MAX_YEARLY_SCHOOL_ACTIONS}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={schoolActionsLeft <= 0}
                  onClick={() => onOpenStudyQuiz('standard')}
                  className="flex items-center gap-2 p-2 rounded-xl bg-blue-50/70 border border-blue-200 text-xs font-bold text-slate-900 hover:bg-blue-100 disabled:opacity-45"
                >
                  <ActionLogo name="studyQuiz" size={28} />
                  <span className="truncate">{t('studyHarder', lang)}</span>
                </button>
                <button
                  type="button"
                  disabled={schoolActionsLeft <= 0}
                  onClick={() => onOpenStudyQuiz('hard')}
                  className="flex items-center gap-2 p-2 rounded-xl bg-purple-50/70 border border-purple-200 text-xs font-bold text-slate-900 hover:bg-purple-100 disabled:opacity-45"
                >
                  <ActionLogo name="library" size={28} />
                  <span className="truncate">{t('libraryCram', lang)}</span>
                </button>
                <button
                  type="button"
                  disabled={schoolActionsLeft <= 0}
                  onClick={() => onSchoolAction('joinClub')}
                  className="flex items-center gap-2 p-2 rounded-xl bg-white border border-blue-200 text-xs font-bold text-slate-800 hover:bg-blue-50 disabled:opacity-45"
                >
                  <ActionLogo name="schoolClub" size={28} />
                  <span className="truncate">{t('joinClub', lang)}</span>
                </button>
                <button
                  type="button"
                  disabled={schoolActionsLeft <= 0}
                  onClick={() => onSchoolAction('skipClass')}
                  className="flex items-center gap-2 p-2 rounded-xl bg-white border border-blue-200 text-xs font-bold text-slate-800 hover:bg-blue-50 disabled:opacity-45"
                >
                  <ActionLogo name="skipClass" size={28} />
                  <span className="truncate">{t('skipClass', lang)}</span>
                </button>
                <button
                  type="button"
                  disabled={
                    schoolActionsLeft <= 0 || Boolean(life.actedThisYear.askTuitionHelp)
                  }
                  onClick={() => onSchoolAction('askTuitionHelp')}
                  className="flex items-center gap-2 p-2 rounded-xl bg-white border border-teal-200 text-xs font-bold text-teal-800 hover:bg-teal-50 disabled:opacity-45"
                >
                  <ActionLogo name="tuitionHelp" size={28} />
                  <span className="truncate">{t('askTuitionHelp', lang)}</span>
                </button>
                {(ed.stage === 'university' || (ed.stage === 'high_school' && life.age >= 15)) && (
                  <button
                    type="button"
                    onClick={onDropOut}
                    className="flex items-center gap-2 p-2 rounded-xl bg-white border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-50"
                  >
                    <ActionLogo name="dropOut" size={28} />
                    <span className="truncate">{t('dropOut', lang)}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* University Campus Life, Double Major & Exchange */}
          {ed.stage === 'university' && (
            <>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-2.5">
                <h3 className="text-xs font-extrabold text-emerald-950">
                  {t('campusLifeTitle', lang)}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={schoolActionsLeft <= 0}
                    onClick={() => onCampusActivity('campus_research')}
                    className="flex items-center gap-2 p-2 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-slate-800 hover:bg-emerald-50 disabled:opacity-45"
                  >
                    <ActionLogo name="campusResearch" size={28} />
                    <span className="truncate">{t('campusResearchBtn', lang)}</span>
                  </button>
                  <button
                    type="button"
                    disabled={schoolActionsLeft <= 0}
                    onClick={() => onCampusActivity('work_study')}
                    className="flex items-center gap-2 p-2 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-800 hover:bg-amber-50 disabled:opacity-45"
                  >
                    <ActionLogo name="workStudy" size={28} />
                    <span className="truncate">{t('workStudyBtn', lang)}</span>
                  </button>
                  <button
                    type="button"
                    disabled={schoolActionsLeft <= 0}
                    onClick={() => onCampusActivity('student_govt')}
                    className="flex items-center gap-2 p-2 rounded-xl bg-white border border-indigo-200 text-xs font-bold text-slate-800 hover:bg-indigo-50 disabled:opacity-45"
                  >
                    <ActionLogo name="studentCouncil" size={28} />
                    <span className="truncate">{t('studentGovtBtn', lang)}</span>
                  </button>
                  <button
                    type="button"
                    disabled={schoolActionsLeft <= 0}
                    onClick={() => onCampusActivity('cheat_exam')}
                    className="flex items-center gap-2 p-2 rounded-xl bg-white border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-50 disabled:opacity-45"
                  >
                    <ActionLogo name="cheatExam" size={28} />
                    <span className="truncate">{t('cheatExamBtn', lang)}</span>
                  </button>
                </div>
              </div>

              {/* Minor / Double Major */}
              <div className="rounded-2xl border border-violet-200 bg-white p-3.5 space-y-2.5">
                <div className="flex items-center gap-2">
                  <ActionLogo name="doubleMajor" size={30} />
                  <span className="text-xs font-extrabold text-slate-900">
                    {t('secondaryMajorTitle', lang)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['minor', 'double'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setSecMajorKind(k)}
                      className={`h-8 rounded-lg text-xs font-bold border ${
                        secMajorKind === k
                          ? 'bg-violet-600 text-white border-violet-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {t(k === 'double' ? 'doubleMajorOptionLabel' : 'minorOptionLabel', lang)}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MAJORS.filter((m) => m.id !== ed.major).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSecMajorId(m.id)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold border ${
                        secMajorId === m.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {l(m.name, lang)}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onDeclareSecondaryMajor(secMajorId, secMajorKind)}
                  className="w-full h-9 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-extrabold"
                >
                  {t('declareMajorBtn', lang)}
                </button>
              </div>

              {/* International Semester Exchange */}
              <div className="rounded-2xl border border-teal-200 bg-teal-50/40 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ActionLogo name="studyExchange" size={30} />
                    <span className="text-xs font-extrabold text-teal-950">
                      {t('semesterExchangeTitle', lang)}
                    </span>
                  </div>
                  {ed.exchangeCompleted && (
                    <span className="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-extrabold">
                      {t('exchangeDoneBadge', lang)}
                    </span>
                  )}
                </div>
                {!ed.exchangeCompleted && (
                  <>
                    <div className="grid grid-cols-2 gap-1.5">
                      {abroadCountries.map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() =>
                            setExchangeCode(c.code as 'VN' | 'US' | 'KR' | 'JP' | 'UK')
                          }
                          className={`py-1.5 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${
                            exchangeCode === c.code
                              ? 'bg-teal-600 text-white border-teal-600'
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          <span>{c.flag}</span>
                          <span>{l(c.name, lang)}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onEnrollExchange(exchangeCode)}
                      className="w-full h-9 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold"
                    >
                      {t('exchangeCompleteBtn', lang)} (
                      {familySponsoredK12 || meritPct >= 75
                        ? t('k12FamilySponsored', lang)
                        : formatCurrency(3500, currency, lang)}
                      )
                    </button>
                  </>
                )}
              </div>
            </>
          )}

          {/* Off-School Activities (Ages 11 - 18) */}
          {life.age >= 11 && life.age <= 18 && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-indigo-950">
                  {t('offSchoolActivitiesTitle', lang)}
                </h3>
                <span className="font-mono-nums text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-indigo-900">
                  {extraLeft} / {MAX_YEARLY_EXTRACURRICULARS}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EXTRACURRICULAR_ACTIVITIES.map((act) => {
                  const done = Boolean(life.actedThisYear[`extra_${act.id}`]);
                  return (
                    <button
                      key={act.id}
                      type="button"
                      disabled={done || extraLeft <= 0}
                      onClick={() => onExtracurricular(act.id)}
                      className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-indigo-200 text-left hover:bg-indigo-50 disabled:opacity-45"
                    >
                      <ActionLogo name={act.icon} size={32} />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 leading-tight">
                          {l(act.name, lang)}
                        </div>
                        <div className="text-[10px] text-slate-500 leading-tight mt-0.5">
                          {l(act.description, lang)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {/* School Sport Clubs & Varsity Path (Middle School / High School / University) */}
          {inSchool && ((ed.stage === 'elementary' && life.age >= 11) || ed.stage === 'high_school' || ed.stage === 'university') && (
            <div
              className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-2.5"
              data-testid="school-sport-clubs-card"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <ActionLogo
                    name={life.schoolSportClub ? PRO_SPORTS[life.schoolSportClub.sportId].icon : 'sportsTeam'}
                    size={34}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-emerald-950">
                      {t('schoolSportClubsTitle', lang)}
                    </div>
                    <div className="text-[11px] text-emerald-800 leading-snug">
                      {t('schoolSportClubsDesc', lang)}
                    </div>
                  </div>
                </div>
                <span className="font-mono-nums text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-emerald-900 shrink-0">
                  {t('athleticismLabel', lang)}: {getAthleticism(life)}%
                </span>
              </div>

              {life.athleticScholarshipActive && (
                <div className="rounded-lg bg-amber-100 border border-amber-300 px-2.5 py-1 text-[11px] font-extrabold text-amber-900">
                  ★ {t('athleticScholarshipBadge', lang)}
                </div>
              )}

              {life.schoolSportClub ? (
                <div className="rounded-xl border border-emerald-200 bg-white p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-900">
                        {l(PRO_SPORTS[life.schoolSportClub.sportId].name, lang)} ·{' '}
                        <span className="font-mono-nums text-emerald-700">
                          {t('clubPerformanceLabel', lang)}: {life.schoolSportClub.performance}%
                        </span>
                      </div>
                      <div className="text-[10px] font-semibold text-slate-500 font-mono-nums">
                        {life.schoolSportClub.yearsPlayed} {t('proYearsUnit', lang)}
                        {life.schoolSportClub.isCaptain ? ` · ★ ${t('teamCaptainBadge', lang)}` : ''}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={Boolean(life.actedThisYear.school_sport_practice)}
                      onClick={onPracticeSchoolSportClub}
                      data-testid="practice-school-sport-btn"
                      className="h-9 px-3 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 disabled:opacity-45 shrink-0"
                    >
                      {t('practiceClubBtn', lang)}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {PRO_SPORT_IDS.map((sid) => {
                    const spec = PRO_SPORTS[sid];
                    return (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => onJoinSchoolSportClub(sid)}
                        data-testid={`join-school-sport-${sid}`}
                        className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-white p-2 text-left hover:bg-emerald-50"
                      >
                        <ActionLogo name={spec.icon} size={28} />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900 truncate">
                            {l(spec.name, lang)}
                          </div>
                          <div className="text-[10px] font-semibold text-emerald-700 truncate">
                            {t('joinClubBtn', lang)}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: K-12 TIERS, OLYMPIADS & UNIVERSITY ADMISSIONS */}
      {eduTab === 'pathway' && (
        <div className="space-y-4">
          {/* Age-15 Selective High School Exam */}
          {life.age >= 14 && life.age <= 17 && ed.stage === 'high_school' && (
            <div className="rounded-2xl border border-cyan-200 bg-cyan-50/60 p-3.5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <ActionLogo name="highSchoolExam" size={34} />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-cyan-950">
                      {t('hsPlacementExamTitle', lang)}
                    </div>
                    <div className="text-[11px] text-cyan-800 leading-snug">
                      {t('hsPlacementExamDesc', lang)}
                    </div>
                  </div>
                </div>
                {ed.highSchoolExamPassed ? (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold shrink-0">
                    {t('hsPlacementExamPassed', lang)}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenHighSchoolExam}
                    className="h-9 px-3 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-extrabold shrink-0"
                  >
                    {t('hsPlacementExamBtn', lang)}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* K-12 School Tiers */}
          {(ed.stage === 'elementary' || ed.stage === 'high_school') && (
            <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5">
              <h3 className="text-xs font-extrabold text-slate-900">
                {t('k12SchoolTierTitle', lang)}
              </h3>
              <div className="space-y-2">
                {(['public', 'gifted', 'boarding'] as const).map((tierId) => {
                  const spec = K12_SCHOOL_TIERS[tierId];
                  const cc =
                    (life.countryCode as 'VN' | 'US' | 'KR' | 'JP' | 'UK') || 'US';
                  const rawFee = spec.annualTuitionByCountry[cc] ?? 0;
                  const actualFee = familySponsoredK12 ? 0 : rawFee;
                  const isCurrent = (ed.schoolTier ?? 'public') === tierId;
                  const lockedGifted = tierId === 'gifted' && !ed.highSchoolExamPassed;

                  return (
                    <div
                      key={tierId}
                      className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-blue-50/70 border-blue-300'
                          : 'bg-slate-50/60 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ActionLogo name={spec.icon} size={32} />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900 leading-tight">
                            {l(spec.name, lang)}
                          </div>
                          <div className="text-[10px] text-slate-600 leading-snug mt-0.5">
                            {l(spec.description, lang)}
                          </div>
                          <div className="text-[10px] font-bold text-blue-700 font-mono-nums mt-0.5">
                            {actualFee === 0
                              ? familySponsoredK12 && rawFee > 0
                                ? t('k12FamilySponsored', lang)
                                : formatCurrency(0, currency, lang)
                              : `${formatCurrency(actualFee, currency, lang)}${t('perYearShort', lang)}`}
                          </div>
                        </div>
                      </div>
                      {isCurrent ? (
                        <span className="px-2 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-extrabold shrink-0">
                          {t('k12CurrentTierBadge', lang)}
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={lockedGifted}
                          onClick={() => onSwitchK12Tier(tierId)}
                          className="h-8 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-[11px] font-extrabold shrink-0"
                        >
                          {t('k12TransferBtn', lang)}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Academic Olympiads (Ages 12 - 18) */}
          {life.age >= 12 && life.age <= 18 && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-2.5">
              <div>
                <h3 className="text-xs font-extrabold text-amber-950">
                  {t('olympiadsTitle', lang)}
                </h3>
                <p className="text-[10px] text-amber-800 mt-0.5 leading-snug">
                  {t('olympiadsDesc', lang)}
                </p>
              </div>
              {(ed.olympiadMedals?.length ?? 0) > 0 && (
                <div className="text-[10px] font-bold text-amber-900">
                  {t('olympiadMedalsLabel', lang)}: {ed.olympiadMedals?.length ?? 0} (+
                  {ed.olympiadScholarshipBonusPct ?? 0}%)
                </div>
              )}
              <div className="space-y-2">
                {OLYMPIAD_DISCIPLINES.map((disc) => {
                  const nextChallenge = getNextOlympiadChallenge(life, disc.id);
                  const alreadyThisYear = Boolean(
                    life.actedThisYear[`olympiad_${disc.id}`]
                  );
                  const roundKey =
                    nextChallenge?.roundLevel === 'international'
                      ? 'olympiadRoundIntl'
                      : nextChallenge?.roundLevel === 'national'
                      ? 'olympiadRoundNational'
                      : 'olympiadRoundCity';

                  return (
                    <div
                      key={disc.id}
                      className="rounded-xl bg-white border border-amber-200 p-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ActionLogo name={disc.icon} size={30} />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900 truncate">
                            {l(disc.name, lang)}
                          </div>
                          <div className="text-[10px] font-semibold text-amber-700">
                            {nextChallenge
                              ? t(roundKey, lang)
                              : t('olympiadConqueredBadge', lang)}
                          </div>
                        </div>
                      </div>
                      {nextChallenge ? (
                        <button
                          type="button"
                          disabled={alreadyThisYear}
                          onClick={() => onOpenOlympiad(disc.id)}
                          className="h-8 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white text-[11px] font-extrabold shrink-0"
                        >
                          {t('olympiadCompeteBtn', lang)}
                        </button>
                      ) : (
                        <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-extrabold shrink-0">
                          {t('olympiadConqueredBadge', lang)}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Age 18+: Entrance Exams + Study Abroad + 121 Real Universities */}
          {life.age >= 18 && ed.stage === 'graduated' && !ed.hasDegree && (
            <div className="space-y-3">
              {/* Domestic vs Study Abroad Toggle */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100">
                <button
                  type="button"
                  onClick={() => setStudyMode('domestic')}
                  className={`h-9 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                    studyMode === 'domestic'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  <span>{COUNTRIES.find((c) => c.code === life.countryCode)?.flag}</span>
                  <span>{t('studyModeDomestic', lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudyMode('abroad')}
                  className={`h-9 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                    studyMode === 'abroad'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  <span>✈️</span>
                  <span>{t('studyModeAbroad', lang)}</span>
                </button>
              </div>

              {studyMode === 'abroad' && (
                <div className="grid grid-cols-2 gap-1.5">
                  {abroadCountries.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setAbroadCode(c.code)}
                      className={`py-2 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                        abroadCode === c.code
                          ? 'bg-teal-50 border-teal-500 text-teal-950'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-base leading-none shrink-0">{c.flag}</span>
                      <span>{l(c.name, lang)}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Country Entrance Exam Card */}
              <div className="rounded-2xl border border-blue-200 bg-white p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ActionLogo name="entranceExam" size={36} />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-900 leading-snug">
                        {targetCountry.flag} {l(targetCountry.name, lang)} ·{' '}
                        {t('entranceExamsTitle', lang)}
                      </div>
                      <div className="text-[11px] font-semibold text-blue-700 leading-snug">
                        {examForTarget
                          ? l(examForTarget.displayLabel, lang)
                          : t('examNotTakenBadge', lang)}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenEntranceExam(targetCountryCode)}
                    className="h-9 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shrink-0"
                  >
                    {examForTarget
                      ? t('retakeEntranceExamBtn', lang)
                      : t('takeEntranceExamBtn', lang)}
                  </button>
                </div>

                {examForTarget && examForTarget.subjectBreakdown.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-100">
                    {examForTarget.subjectBreakdown.map((sb, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-bold text-slate-700 font-mono-nums"
                      >
                        {l(sb.subjectName, lang)}: {sb.scoreLabel}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Major, Merit Scholarship & Loan Type Selector */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-800">
                    {t('chooseMajorLabel', lang)}
                  </span>
                  {coverage > 0 && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                      {coverage === 1 ? t('enrollParents', lang) : t('enrollHalfOff', lang)}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MAJORS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMajor(m.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                        selectedMajor === m.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {l(m.name, lang)}
                    </button>
                  ))}
                </div>
                <label className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-100 cursor-pointer">
                  <span className="text-xs font-bold text-amber-900">
                    {t('applyScholarshipToggle', lang)} ({meritPct}%)
                  </span>
                  <input
                    type="checkbox"
                    checked={useMeritToggle}
                    disabled={meritPct <= 0}
                    onChange={(e) => setUseMeritToggle(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600"
                  />
                </label>
                <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setLoanType('gov')}
                    className={`h-8 rounded-lg text-[10px] font-bold border ${
                      loanType === 'gov'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {t('loanGovBtn', lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoanType('private')}
                    className={`h-8 rounded-lg text-[10px] font-bold border ${
                      loanType === 'private'
                        ? 'bg-rose-600 text-white border-rose-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {t('loanPrivateBtn', lang)}
                  </button>
                </div>
              </div>

              {/* Tier Filter Pills */}
              <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100">
                {(
                  [
                    { id: 'all', label: { en: 'All', vi: 'Tất cả' } },
                    { id: 'high', label: { en: 'High', vi: 'Top' } },
                    { id: 'mid', label: { en: 'Mid', vi: 'Trung' } },
                    { id: 'low', label: { en: 'Low', vi: 'Cơ bản' } },
                  ] as const
                ).map((tf) => (
                  <button
                    key={tf.id}
                    type="button"
                    onClick={() => setTierFilter(tf.id)}
                    className={`h-8 rounded-lg text-[11px] font-bold transition-colors ${
                      tierFilter === tf.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    {l(tf.label, lang)}
                  </button>
                ))}
              </div>

              {/* Real University Catalog */}
              <div className="space-y-2.5">
                {targetUniversities.map((uni) => {
                  const adm = checkUniversityAdmission(
                    uni,
                    examForTarget,
                    ed.highSchoolGpa ?? 2.8,
                    {
                      directAdmissionUnlocked: ed.directAdmissionUnlocked,
                      homeCountryCode: ed.homeCountryCode ?? life.countryCode,
                    }
                  );
                  const cost = computeUniversityEnrollmentCost(
                    life,
                    uni,
                    useMeritToggle && meritPct > 0
                  );
                  const canCash = adm.eligible && life.cash >= cost.net4YrUsd;
                  const canLoan = adm.eligible;
                  const canFullScholar =
                    adm.eligible && meritPct > 0 && life.cash >= cost.net4YrUsd;
                  const cutoffText = formatCutoffText(uni);

                  return (
                    <div
                      key={uni.id}
                      className="rounded-2xl border border-slate-200 p-3.5 bg-white space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                            <span
                              className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                                uni.tier === 'high'
                                  ? 'bg-amber-100 text-amber-900'
                                  : uni.tier === 'mid'
                                  ? 'bg-blue-100 text-blue-900'
                                  : 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {l(uni.tierBadge, lang)}
                            </span>
                            {uni.isPoliceAcademy && (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-900 text-amber-300">
                                <ActionLogo name="policeAcademy" size={14} />
                                {t('policeAcademyBadge', lang)}
                              </span>
                            )}
                            {cost.isStudyAbroad && (
                              <span className="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-teal-100 text-teal-800">
                                {t('intlTuitionTag', lang)} ({uni.intlMultiplier}x)
                              </span>
                            )}
                            <span
                              className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                                adm.eligible
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-700'
                              }`}
                            >
                              {adm.eligible ? t('eligibleBadge', lang) : t('lockedBadge', lang)}
                            </span>
                          </div>
                          <div className="text-sm font-bold text-slate-900 leading-snug">
                            {l(uni.name, lang)}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {t('cutoffLabel', lang)}: {l(cutoffText, lang)}
                          </div>
                          {!adm.eligible && adm.reason && (
                            <div className="text-[11px] font-semibold text-rose-600 mt-0.5">
                              {l(adm.reason, lang)}
                            </div>
                          )}
                        </div>

                        <div className="text-right shrink-0">
                          {cost.netAnnualUsd < cost.grossAnnualUsd && (
                            <div className="text-[10px] font-mono-nums text-slate-400 line-through">
                              {formatCurrency(cost.grossAnnualUsd, currency, lang)}
                              {t('perYearShort', lang)}
                            </div>
                          )}
                          <div className="text-xs font-extrabold font-mono-nums text-blue-700">
                            {formatCurrency(cost.netAnnualUsd, currency, lang)}
                            {t('perYearShort', lang)}
                          </div>
                          <div className="text-[10px] font-mono-nums text-slate-500">
                            4y: {formatCurrency(cost.net4YrUsd, currency, lang)}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          disabled={!canCash}
                          onClick={() =>
                            onEnrollUni(selectedMajor, 'cash', {
                              universityId: uni.id,
                              useMeritScholarship: useMeritToggle,
                            })
                          }
                          className="h-9 rounded-xl bg-slate-900 text-white text-[11px] font-bold disabled:opacity-35 px-1 truncate"
                        >
                          {cost.net4YrUsd === 0 ? t('enrollParents', lang) : t('enrollCash', lang)}
                        </button>
                        <button
                          type="button"
                          disabled={!canLoan}
                          onClick={() =>
                            onEnrollUni(selectedMajor, 'loan', {
                              universityId: uni.id,
                              useMeritScholarship: useMeritToggle,
                              loanType,
                            })
                          }
                          className="h-9 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-[11px] font-bold hover:bg-slate-100 disabled:opacity-35 px-1 truncate"
                        >
                          {t(loanType === 'private' ? 'loanPrivateBtn' : 'loanGovBtn', lang)}
                        </button>
                        <button
                          type="button"
                          disabled={!canFullScholar}
                          onClick={() =>
                            onEnrollUni(selectedMajor, 'scholarship', {
                              universityId: uni.id,
                              useMeritScholarship: true,
                            })
                          }
                          className="h-9 rounded-xl bg-emerald-600 text-white text-[11px] font-bold disabled:opacity-35 px-1 truncate"
                        >
                          {meritPct >= 100
                            ? t('enrollScholarship', lang)
                            : lang === 'vi'
                            ? `Học bổng (-${meritPct}%)`
                            : `Merit (-${meritPct}%)`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}


      <EducationPostgradCertsSection
        eduTab={eduTab}
        life={life}
        lang={lang}
        currency={currency}
        meritPct={meritPct}
        estWorkYears={estWorkYears}
        researchUsedCount={researchUsedCount}
        onEnrollPostgrad={onEnrollPostgrad}
        onOpenPhdDefense={onOpenPhdDefense}
        onOpenLanguageCert={onOpenLanguageCert}
        onOpenLicenseExam={onOpenLicenseExam}
        onAcademicResearch={onAcademicResearch}
        onRequestAlumniHelp={onRequestAlumniHelp}
      />
    </div>
  );
};
