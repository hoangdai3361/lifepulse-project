import React, { useState } from 'react';
import type { StudyQuizQuestion } from '../data/educationOverhaul';
import { l, t } from '../data/i18n';
import { getGeniusEliminatedOptionIndex } from '../game/educationEngine';
import type { Language, LocalizedText } from '../types';
import { ActionLogo } from './ActionIcons';

interface StudyQuizModalProps {
  questions: StudyQuizQuestion[];
  intensity: 'standard' | 'hard';
  lang: Language;
  smarts?: number;
  onResolve: (
    lastSelectedIndex: number,
    batchScore: { correctCount: number; totalCount: number }
  ) => void;
  onCancel: () => void;
}

const ELIMINATED_OPTION_BADGE: LocalizedText = {
  en: 'Ruled Out',
  vi: 'Đã loại trừ',
};

export const StudyQuizModal: React.FC<StudyQuizModalProps> = ({
  questions,
  intensity,
  lang,
  smarts = 50,
  onResolve,
  onCancel,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctSoFar, setCorrectSoFar] = useState(0);

  const totalCount = Math.max(1, questions.length);
  const question = questions[Math.min(stepIndex, totalCount - 1)];
  const eliminatedIdx = getGeniusEliminatedOptionIndex(
    question.id,
    question.options.length,
    question.correctIndex,
    smarts
  );

  const tierKey =
    question.tier === 'elementary'
      ? 'studyQuizTierElementary'
      : question.tier === 'middle'
      ? 'studyQuizTierMiddle'
      : question.tier === 'high'
      ? 'studyQuizTierHigh'
      : 'studyQuizTierUniversity';

  const isCorrect = submitted && selectedIndex === question.correctIndex;
  const hasMoreQuestions = stepIndex + 1 < totalCount;

  const handleNextOrFinish = () => {
    const nextCorrect = correctSoFar + (selectedIndex === question.correctIndex ? 1 : 0);
    if (hasMoreQuestions) {
      setCorrectSoFar(nextCorrect);
      setStepIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setSubmitted(false);
    } else {
      onResolve(selectedIndex ?? 0, {
        correctCount: nextCorrect,
        totalCount,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-3"
      role="dialog"
      aria-modal="true"
      aria-label={t('studyQuizTitle', lang)}
    >
      <div className="w-full max-w-[440px] max-h-[90dvh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ActionLogo name="studyQuiz" size={44} />
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-slate-900 leading-tight">
                {t('studyQuizTitle', lang)}
              </h2>
              <p className="text-[11px] font-medium text-slate-500 mt-0.5 leading-snug">
                {t('studyQuizSubtitle', lang)}
              </p>
            </div>
          </div>
          {!submitted && stepIndex === 0 && (
            <button
              type="button"
              onClick={onCancel}
              className="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold shrink-0"
            >
              {t('closeModalBtn', lang)}
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-[11px] font-extrabold text-blue-800">
            {t(tierKey, lang)}
          </span>
          <span
            className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border ${
              intensity === 'hard'
                ? 'bg-purple-50 border-purple-200 text-purple-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            {t(intensity === 'hard' ? 'studyQuizHard' : 'studyQuizStandard', lang)}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[11px] font-extrabold text-amber-900">
            {l(question.subject, lang)}
          </span>
          {totalCount > 1 && (
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-mono-nums font-extrabold">
              {t('studyQuizQuestionLabel', lang)} {stepIndex + 1}/{totalCount}
            </span>
          )}
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
          <p className="text-sm font-bold text-slate-900 leading-relaxed">
            {l(question.question, lang)}
          </p>
        </div>

        <div className="space-y-2">
          {question.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const picked = selectedIndex === idx;
            const rightOption = idx === question.correctIndex;
            const isEliminated = eliminatedIdx === idx;

            let btnStyle =
              'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
            if (isEliminated && !submitted) {
              btnStyle =
                'bg-slate-100/80 border-slate-200/70 text-slate-400 line-through opacity-60 cursor-not-allowed';
            } else if (!submitted && picked) {
              btnStyle = 'bg-blue-600 border-blue-600 text-white shadow-sm';
            } else if (submitted && rightOption) {
              btnStyle = 'bg-emerald-600 border-emerald-600 text-white';
            } else if (submitted && picked && !rightOption) {
              btnStyle = 'bg-rose-600 border-rose-600 text-white';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={submitted || isEliminated}
                onClick={() => {
                  if (!isEliminated) setSelectedIndex(idx);
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-2xl border text-xs font-bold transition-all flex items-start justify-between gap-2.5 ${btnStyle}`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="font-mono-nums font-extrabold shrink-0">
                    {letter}.
                  </span>
                  <span className="leading-snug">{l(opt, lang)}</span>
                </div>
                {isEliminated && !submitted && (
                  <span className="shrink-0 px-1.5 py-0.5 rounded-md bg-slate-200 text-slate-600 text-[10px] font-extrabold no-underline">
                    {l(ELIMINATED_OPTION_BADGE, lang)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {submitted && (
          <div
            className={`rounded-2xl border p-3.5 space-y-1 ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="text-xs font-extrabold">
              {t(isCorrect ? 'studyQuizCorrect' : 'studyQuizIncorrect', lang)}
            </div>
            <div className="text-xs leading-relaxed opacity-90">
              {l(question.explanation, lang)}
            </div>
          </div>
        )}

        {!submitted ? (
          <button
            type="button"
            disabled={selectedIndex === null}
            onClick={() => setSubmitted(true)}
            className="w-full h-11 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-sm font-extrabold transition-colors"
          >
            {t('studyQuizSubmit', lang)}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNextOrFinish}
            className="w-full h-11 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold transition-colors"
          >
            {t(hasMoreQuestions ? 'studyQuizNextQuestion' : 'studyQuizContinue', lang)}
          </button>
        )}
      </div>
    </div>
  );
};
