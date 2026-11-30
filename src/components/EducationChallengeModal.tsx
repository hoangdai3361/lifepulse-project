import React, { useMemo, useState } from 'react';
import {
  HIGH_SCHOOL_ENTRANCE_QUESTIONS,
  LANGUAGE_CERTS,
  OLYMPIAD_DISCIPLINES,
  PHD_DEFENSE_ROUNDS,
  PROFESSIONAL_LICENSES,
  type OlympiadQuestion,
} from '../data/educationOverhaul';
import { l, t } from '../data/i18n';
import type {
  ActionIconName,
  Currency,
  Language,
  LanguageCertId,
  OlympiadDisciplineId,
  ProfessionalLicenseId,
} from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

export type EducationChallengeRequest =
  | { kind: 'hs_exam' }
  | {
      kind: 'olympiad';
      disciplineId: OlympiadDisciplineId;
      roundLevel: 'city' | 'national' | 'international';
      question: OlympiadQuestion;
    }
  | { kind: 'phd_defense' }
  | { kind: 'language_cert'; certId: LanguageCertId }
  | { kind: 'license_exam'; licenseId: ProfessionalLicenseId };

interface EducationChallengeModalProps {
  challenge: EducationChallengeRequest;
  lang: Language;
  currency: Currency;
  onSubmitHsExam: (answers: Record<string, number>) => void;
  onSubmitOlympiad: (disciplineId: OlympiadDisciplineId, selectedIndex: number) => void;
  onSubmitPhdDefense: (answers: Record<string, number>) => void;
  onSubmitLanguageCert: (certId: LanguageCertId, answers: Record<string, number>) => void;
  onSubmitLicense: (licenseId: ProfessionalLicenseId, answers: Record<string, number>) => void;
  onClose: () => void;
}

export const EducationChallengeModal: React.FC<EducationChallengeModalProps> = ({
  challenge,
  lang,
  currency,
  onSubmitHsExam,
  onSubmitOlympiad,
  onSubmitPhdDefense,
  onSubmitLanguageCert,
  onSubmitLicense,
  onClose,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const meta = useMemo(() => {
    if (challenge.kind === 'hs_exam') {
      return {
        icon: 'highSchoolExam' as ActionIconName,
        title: t('hsPlacementExamTitle', lang),
        subtitle: t('hsPlacementExamDesc', lang),
        feeUsd: 0,
        items: HIGH_SCHOOL_ENTRANCE_QUESTIONS.map((q) => ({
          id: q.id,
          tag: l(q.subject, lang),
          prompt: l(q.question, lang),
          options: q.options,
        })),
      };
    }
    if (challenge.kind === 'olympiad') {
      const disc =
        OLYMPIAD_DISCIPLINES.find((d) => d.id === challenge.disciplineId) ??
        OLYMPIAD_DISCIPLINES[0];
      const roundKey =
        challenge.roundLevel === 'international'
          ? 'olympiadRoundIntl'
          : challenge.roundLevel === 'national'
          ? 'olympiadRoundNational'
          : 'olympiadRoundCity';
      return {
        icon: disc.icon,
        title: l(disc.name, lang),
        subtitle: t(roundKey, lang),
        feeUsd: 0,
        items: [
          {
            id: challenge.question.id,
            tag: `${disc.abbreviation} · ${t(roundKey, lang)}`,
            prompt: l(challenge.question.question, lang),
            options: challenge.question.options,
          },
        ],
      };
    }
    if (challenge.kind === 'phd_defense') {
      return {
        icon: 'phdDefense' as ActionIconName,
        title: t('phdDefenseTitle', lang),
        subtitle: t('phdDefenseDesc', lang),
        feeUsd: 0,
        items: PHD_DEFENSE_ROUNDS.map((r) => ({
          id: r.id,
          tag: `${r.professorName} · ${l(r.professorRole, lang)}`,
          prompt: l(r.question, lang),
          options: r.options,
        })),
      };
    }
    if (challenge.kind === 'language_cert') {
      const spec =
        LANGUAGE_CERTS.find((c) => c.id === challenge.certId) ?? LANGUAGE_CERTS[0];
      return {
        icon: spec.icon,
        title: l(spec.name, lang),
        subtitle: l(spec.countryHint, lang),
        feeUsd: spec.feeUsd,
        items: spec.questions.map((q, idx) => ({
          id: q.id,
          tag: `#${idx + 1}`,
          prompt: l(q.question, lang),
          options: q.options,
        })),
      };
    }
    const spec =
      PROFESSIONAL_LICENSES.find((p) => p.id === challenge.licenseId) ??
      PROFESSIONAL_LICENSES[0];
    return {
      icon: spec.icon,
      title: l(spec.name, lang),
      subtitle: l(spec.summary, lang),
      feeUsd: spec.feeUsd,
      items: spec.questions.map((q, idx) => ({
        id: q.id,
        tag: `#${idx + 1}`,
        prompt: l(q.question, lang),
        options: q.options,
      })),
    };
  }, [challenge, lang]);

  const answeredCount = meta.items.filter((it) => typeof answers[it.id] === 'number').length;
  const allAnswered = answeredCount === meta.items.length;

  const handleSubmit = () => {
    if (!allAnswered) return;
    if (challenge.kind === 'hs_exam') {
      onSubmitHsExam(answers);
    } else if (challenge.kind === 'olympiad') {
      onSubmitOlympiad(
        challenge.disciplineId,
        answers[challenge.question.id] ?? 0
      );
    } else if (challenge.kind === 'phd_defense') {
      onSubmitPhdDefense(answers);
    } else if (challenge.kind === 'language_cert') {
      onSubmitLanguageCert(challenge.certId, answers);
    } else {
      onSubmitLicense(challenge.licenseId, answers);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-3"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
    >
      <div className="w-full max-w-[460px] max-h-[90dvh] flex flex-col rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-start justify-between gap-3 bg-slate-50/70">
          <div className="flex items-center gap-3 min-w-0">
            <ActionLogo name={meta.icon} size={44} />
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-slate-900 leading-tight">
                {meta.title}
              </h2>
              <p className="text-[11px] font-medium text-slate-600 mt-0.5 leading-snug">
                {meta.subtitle}
              </p>
              {meta.feeUsd > 0 && (
                <div className="text-[11px] font-extrabold font-mono-nums text-blue-700 mt-1">
                  {formatCurrency(meta.feeUsd, currency, lang)}
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold shrink-0"
          >
            {t('closeModalBtn', lang)}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {meta.items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5 space-y-2.5"
            >
              <div className="text-[10px] font-extrabold uppercase tracking-wide text-indigo-700">
                {item.tag}
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed">
                {item.prompt}
              </p>
              <div className="space-y-1.5">
                {item.options.map((opt, idx) => {
                  const selected = answers[item.id] === idx;
                  const letter = String.fromCharCode(65 + idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [item.id]: idx }))
                      }
                      className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-bold transition-colors flex items-start gap-2 ${
                        selected
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                          : 'bg-white border-slate-200 text-slate-800 hover:bg-indigo-50/60'
                      }`}
                    >
                      <span className="font-mono-nums font-extrabold shrink-0">
                        {letter}.
                      </span>
                      <span className="leading-snug">{l(opt, lang)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100 bg-white flex items-center justify-between gap-3">
          <div className="text-xs font-bold text-slate-600 font-mono-nums">
            {t('examProgressLabel', lang)}: {answeredCount}/{meta.items.length}
          </div>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="h-10 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-extrabold transition-colors"
          >
            {t('submitAnswersBtn', lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
