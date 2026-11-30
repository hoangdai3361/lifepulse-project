import React from 'react';
import {
  LANGUAGE_CERTS,
  POSTGRAD_PROGRAMS,
  PROFESSIONAL_LICENSES,
} from '../../data/educationOverhaul';
import { l, t } from '../../data/i18n';
import type {
  Currency,
  Language,
  LanguageCertId,
  LifeState,
  PostgradProgramId,
  ProfessionalLicenseId,
} from '../../types';
import { formatCurrency } from '../../utils/format';
import { ActionLogo } from '../ActionIcons';

interface EducationPostgradCertsSectionProps {
  eduTab: 'study' | 'pathway' | 'postgrad' | 'creds';
  life: LifeState;
  lang: Language;
  currency: Currency;
  meritPct: number;
  estWorkYears: number;
  researchUsedCount: number;
  onEnrollPostgrad: (
    programId: PostgradProgramId,
    paymentMode: 'cash' | 'gov_loan' | 'private_loan'
  ) => void;
  onOpenPhdDefense: () => void;
  onOpenLanguageCert: (certId: LanguageCertId) => void;
  onOpenLicenseExam: (licenseId: ProfessionalLicenseId) => void;
  onAcademicResearch: (mode: 'paper' | 'patent') => void;
  onRequestAlumniHelp: (
    contactId: string,
    favor: 'referral' | 'mentorship' | 'seed_funding'
  ) => void;
}

export const EducationPostgradCertsSection: React.FC<EducationPostgradCertsSectionProps> = ({
  eduTab,
  life,
  lang,
  currency,
  meritPct,
  estWorkYears,
  researchUsedCount,
  onEnrollPostgrad,
  onOpenPhdDefense,
  onOpenLanguageCert,
  onOpenLicenseExam,
  onAcademicResearch,
  onRequestAlumniHelp,
}) => {
  const ed = life.education;
  const completedPostgrads = ed.completedPostgrads ?? [];
  const activePgSpec = ed.activePostgrad
    ? POSTGRAD_PROGRAMS.find((p) => p.id === ed.activePostgrad?.programId)
    : null;

  return (
    <>
      {/* SUB-TAB 3: POSTGRADUATE & ACADEMIC RESEARCH */}
      {eduTab === 'postgrad' && (
        <div className="space-y-4">
          {/* Active Postgraduate Program */}
          {ed.activePostgrad && activePgSpec && (
            <div className="rounded-2xl border-2 border-indigo-400 bg-indigo-50 p-3.5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <ActionLogo name={activePgSpec.icon} size={34} />
                <div className="min-w-0 flex-1">
                  <div className="text-[10px] font-extrabold uppercase text-indigo-700">
                    {t('postgradActiveLabel', lang)}
                  </div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {l(activePgSpec.name, lang)} ({ed.activePostgrad.yearsDone}/
                    {ed.activePostgrad.durationYears})
                  </div>
                </div>
              </div>
              {ed.activePostgrad.readyForDefense && (
                <button
                  type="button"
                  disabled={Boolean(life.actedThisYear.phdDefenseAttempt)}
                  onClick={onOpenPhdDefense}
                  className="w-full h-10 rounded-xl bg-purple-700 hover:bg-purple-800 disabled:opacity-45 text-white text-xs font-extrabold"
                >
                  {t('postgradDefenseBtn', lang)}
                </button>
              )}
            </div>
          )}

          {/* Postgraduate Programs Catalog */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5">
            <h3 className="text-xs font-extrabold text-slate-900">
              {t('postgradTitle', lang)}
            </h3>
            <div className="space-y-2.5">
              {POSTGRAD_PROGRAMS.map((prog) => {
                const earned = completedPostgrads.includes(prog.id);
                const active = ed.activePostgrad?.programId === prog.id;
                const meritDiscount = Math.min(0.6, (meritPct / 100) * 0.5);
                const familyDiscount =
                  life.familyBackground === 'elite'
                    ? 1
                    : life.familyBackground === 'wealthy'
                    ? 0.5
                    : 0;
                const netCost = Math.max(
                  0,
                  Math.round(
                    prog.baseAnnualTuitionUsd *
                      prog.durationYears *
                      (1 - meritDiscount) *
                      (1 - familyDiscount)
                  )
                );
                const ugGpa = ed.uniGraduationGpa ?? ed.uniGpa ?? 2.8;
                const meetsPrereqs =
                  ed.hasDegree &&
                  !ed.activePostgrad &&
                  !earned &&
                  ugGpa >= prog.minUndergradGpa &&
                  (!prog.minWorkYears || estWorkYears >= prog.minWorkYears);

                return (
                  <div
                    key={prog.id}
                    className="rounded-xl border border-slate-200 p-3 space-y-2 bg-slate-50/50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <ActionLogo name={prog.icon} size={32} />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900">
                            {l(prog.name, lang)}
                          </div>
                          <div className="text-[10px] text-slate-600 leading-snug mt-0.5">
                            {l(prog.summary, lang)}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        {earned ? (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                            {t('postgradCompletedBadge', lang)}
                          </span>
                        ) : active ? (
                          <span className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 text-[10px] font-extrabold">
                            {t('postgradActiveLabel', lang)}
                          </span>
                        ) : (
                          <div className="text-[11px] font-extrabold font-mono-nums text-blue-700">
                            {formatCurrency(netCost, currency, lang)}
                          </div>
                        )}
                      </div>
                    </div>

                    {!earned && !active && (
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          disabled={!meetsPrereqs || life.cash < netCost}
                          onClick={() => onEnrollPostgrad(prog.id, 'cash')}
                          className="h-8 rounded-lg bg-slate-900 text-white text-[10px] font-bold disabled:opacity-35"
                        >
                          {t('postgradEnrollCash', lang)}
                        </button>
                        <button
                          type="button"
                          disabled={!meetsPrereqs}
                          onClick={() => onEnrollPostgrad(prog.id, 'gov_loan')}
                          className="h-8 rounded-lg border border-blue-200 bg-blue-50 text-blue-900 text-[10px] font-bold disabled:opacity-35"
                        >
                          {t('postgradEnrollGovLoan', lang)}
                        </button>
                        <button
                          type="button"
                          disabled={!meetsPrereqs}
                          onClick={() => onEnrollPostgrad(prog.id, 'private_loan')}
                          className="h-8 rounded-lg border border-rose-200 bg-rose-50 text-rose-900 text-[10px] font-bold disabled:opacity-35"
                        >
                          {t('postgradEnrollPrivLoan', lang)}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Academic Research, Patents & International Science Prize */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-3">
            <div className="flex items-center gap-2.5">
              <ActionLogo name="publication" size={34} />
              <div className="min-w-0">
                <h3 className="text-xs font-extrabold text-emerald-950">
                  {t('researchTitle', lang)}
                </h3>
                <p className="text-[10px] text-emerald-800 leading-snug mt-0.5">
                  {ed.sciencePrizeWon
                    ? t('sciencePrizeBadge', lang)
                    : t('sciencePrizeProgressHint', lang)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-1.5 text-center">
              <div className="rounded-xl bg-white border border-emerald-100 p-1.5">
                <div className="text-[9px] font-semibold text-slate-500">
                  {t('publicationsLabel', lang)}
                </div>
                <div className="text-xs font-extrabold font-mono-nums text-slate-900">
                  {ed.publicationsCount ?? 0}
                </div>
              </div>
              <div className="rounded-xl bg-white border border-emerald-100 p-1.5">
                <div className="text-[9px] font-semibold text-slate-500">
                  {t('patentsLabel', lang)}
                </div>
                <div className="text-xs font-extrabold font-mono-nums text-slate-900">
                  {ed.patentsCount ?? 0}
                </div>
              </div>
              <div className="rounded-xl bg-white border border-emerald-100 p-1.5">
                <div className="text-[9px] font-semibold text-slate-500">
                  {t('prestigeLabel', lang)}
                </div>
                <div className="text-xs font-extrabold font-mono-nums text-emerald-700">
                  {ed.academicPrestige ?? 0}/100
                </div>
              </div>
              <div className="rounded-xl bg-white border border-emerald-100 p-1.5">
                <div className="text-[9px] font-semibold text-slate-500">
                  {t('royaltyLabel', lang)}
                </div>
                <div className="text-[10px] font-extrabold font-mono-nums text-blue-700 truncate">
                  {formatCurrency(ed.annualPatentRoyaltyUsd ?? 0, currency, lang)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={researchUsedCount >= 2}
                onClick={() => onAcademicResearch('paper')}
                className="h-9 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-extrabold"
              >
                {t('publishPaperBtn', lang)}
              </button>
              <button
                type="button"
                disabled={researchUsedCount >= 2}
                onClick={() => onAcademicResearch('patent')}
                className="h-9 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-extrabold"
              >
                {t('filePatentBtn', lang)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: LANGUAGE CERTS, LICENSES & ALUMNI NETWORK */}
      {eduTab === 'creds' && (
        <div className="space-y-4">
          {/* International Language Certifications */}
          <div className="rounded-2xl border border-sky-200 bg-white p-3.5 space-y-2.5">
            <h3 className="text-xs font-extrabold text-slate-900">
              {t('languageCertsTitle', lang)}
            </h3>
            <div className="space-y-2">
              {LANGUAGE_CERTS.map((cert) => {
                const earned = (ed.languageCerts ?? []).find((c) => c.id === cert.id);
                return (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between gap-2 bg-slate-50/60"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ActionLogo name={cert.icon} size={30} />
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 truncate">
                          {l(cert.name, lang)}
                        </div>
                        <div className="text-[10px] text-slate-600 leading-snug">
                          {l(cert.countryHint, lang)}
                        </div>
                        {earned && (
                          <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded-md bg-sky-100 text-sky-900 text-[10px] font-extrabold">
                            {t('certEarnedBadge', lang)}: {earned.levelLabel}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={life.age < 15 || life.cash < cert.feeUsd}
                      onClick={() => onOpenLanguageCert(cert.id)}
                      className="h-8 px-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white text-[10px] font-extrabold shrink-0"
                    >
                      {t('takeExamBtn', lang)} ({formatCurrency(cert.feeUsd, currency, lang)})
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Professional Board Licenses */}
          <div className="rounded-2xl border border-blue-200 bg-white p-3.5 space-y-2.5">
            <h3 className="text-xs font-extrabold text-slate-900">
              {t('licensesTitle', lang)}
            </h3>
            <div className="space-y-2">
              {PROFESSIONAL_LICENSES.map((lic) => {
                const hasLicense = (ed.licenses ?? []).includes(lic.id);
                return (
                  <div
                    key={lic.id}
                    className="rounded-xl border border-slate-200 p-2.5 flex items-center justify-between gap-2 bg-slate-50/60"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ActionLogo name={lic.icon} size={30} />
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 truncate">
                          {l(lic.name, lang)}
                        </div>
                        <div className="text-[10px] text-slate-600 leading-snug">
                          {l(lic.summary, lang)}
                        </div>
                      </div>
                    </div>
                    {hasLicense ? (
                      <span className="px-2 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-[10px] font-extrabold shrink-0">
                        {t('licenseEarnedBadge', lang)}
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={life.age < lic.minAge || life.cash < lic.feeUsd}
                        onClick={() => onOpenLicenseExam(lic.id)}
                        className="h-8 px-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:opacity-40 text-white text-[10px] font-extrabold shrink-0"
                      >
                        {t('takeExamBtn', lang)} ({formatCurrency(lic.feeUsd, currency, lang)})
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* University Alumni Network */}
          <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-3.5 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <ActionLogo name="alumniNetwork" size={32} />
              <div className="min-w-0">
                <h3 className="text-xs font-extrabold text-orange-950">
                  {t('alumniTitle', lang)}
                </h3>
                <p className="text-[10px] text-orange-800 leading-snug">
                  {t('alumniDesc', lang)}
                </p>
              </div>
            </div>

            {ed.alumniReferralActive && (
              <div className="px-2.5 py-1.5 rounded-xl bg-emerald-100 border border-emerald-300 text-[10px] font-extrabold text-emerald-900">
                {t('alumniReferralActiveBadge', lang)}
              </div>
            )}

            {(ed.alumniContacts?.length ?? 0) === 0 ? (
              <div className="rounded-xl bg-white border border-orange-100 p-3 text-xs font-semibold text-slate-500">
                {t('alumniEmpty', lang)}
              </div>
            ) : (
              <div className="space-y-2">
                {(ed.alumniContacts ?? []).map((contact) => (
                  <div
                    key={contact.id}
                    className="rounded-xl bg-white border border-orange-200 p-2.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 truncate">
                          {contact.name}
                        </div>
                        <div className="text-[10px] text-slate-600 truncate">
                          {l(contact.roleTitle, lang)} · {l(contact.universityName, lang)}
                        </div>
                      </div>
                      <span className="text-[10px] font-mono-nums font-bold text-orange-700 shrink-0">
                        {contact.bond}%
                      </span>
                    </div>
                    {contact.helpUsedThisYear ? (
                      <div className="text-[10px] font-bold text-slate-400">
                        {t('alumniUsedYear', lang)}
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => onRequestAlumniHelp(contact.id, 'referral')}
                          className="h-7 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-[10px] font-bold"
                        >
                          {t('alumniReferralBtn', lang)}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestAlumniHelp(contact.id, 'mentorship')}
                          className="h-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold"
                        >
                          {t('alumniMentorshipBtn', lang)}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestAlumniHelp(contact.id, 'seed_funding')}
                          className="h-7 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold"
                        >
                          {t('alumniSeedBtn', lang)}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
