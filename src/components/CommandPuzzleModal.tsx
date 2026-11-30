import React, { useState } from 'react';
import { l, t } from '../data/i18n';
import { COMMAND_PUZZLE_CASES } from '../data/uniformed';
import type { Language } from '../types';
import { ActionLogo } from './ActionIcons';

interface CommandPuzzleModalProps {
  lang: Language;
  isMutant: boolean;
  onComplete: (passed: boolean) => void;
  onClose: () => void;
}

export const CommandPuzzleModal: React.FC<CommandPuzzleModalProps> = ({
  lang,
  isMutant,
  onComplete,
  onClose,
}) => {
  const puzzle = COMMAND_PUZZLE_CASES[0];
  const [stepIdx, setStepIdx] = useState(0);
  const [failedStepIdx, setFailedStepIdx] = useState<number | null>(null);
  const [passedAll, setPassedAll] = useState(false);

  const currentStep = puzzle.steps[stepIdx];

  const handleSelectOption = (optionIdx: number) => {
    if (failedStepIdx !== null || passedAll) return;
    if (optionIdx !== currentStep.correctIndex) {
      setFailedStepIdx(stepIdx);
      return;
    }
    if (stepIdx + 1 >= puzzle.steps.length) {
      setPassedAll(true);
    } else {
      setStepIdx((prev) => prev + 1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      data-testid="command-puzzle-modal"
    >
      <div
        className={`flex max-h-[88vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border shadow-2xl ${
          isMutant
            ? 'border-purple-700/70 bg-zinc-950 text-zinc-100'
            : 'border-slate-200 bg-white text-slate-800'
        }`}
      >
        <div className="bg-gradient-to-r from-teal-700 to-emerald-700 px-5 py-4 text-white">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <ActionLogo name="commandPuzzle" size={44} />
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-teal-100">
                  {t('uniformedBottleneckTitle', lang)}
                </div>
                <h3 className="text-sm font-extrabold leading-tight">
                  {l(puzzle.title, lang)}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-white/15 px-2.5 py-1 text-xs font-bold hover:bg-white/25"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="space-y-4 overflow-y-auto p-5">
          <div
            className={`rounded-2xl border p-3 text-xs leading-relaxed ${
              isMutant
                ? 'border-zinc-800 bg-zinc-900 text-zinc-300'
                : 'border-teal-200 bg-teal-50 text-teal-900'
            }`}
          >
            {l(puzzle.briefing, lang)}
          </div>

          <div className="flex items-center gap-2">
            {puzzle.steps.map((s, idx) => {
              const done = idx < stepIdx || passedAll;
              const failed = failedStepIdx === idx;
              const active = idx === stepIdx && !passedAll && failedStepIdx === null;
              return (
                <div
                  key={s.id}
                  className={`h-2 flex-1 rounded-full ${
                    failed
                      ? 'bg-rose-500'
                      : done
                      ? 'bg-emerald-500'
                      : active
                      ? 'bg-teal-500'
                      : isMutant
                      ? 'bg-zinc-800'
                      : 'bg-slate-200'
                  }`}
                />
              );
            })}
          </div>

          {failedStepIdx !== null ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-rose-300 bg-rose-50 p-4 text-sm font-bold text-rose-800">
                <div>
                  {l(
                    {
                      en: 'Command Review Failed — A single tactical error disqualifies this promotion cycle.',
                      vi: 'Đánh giá Chỉ huy Thất bại — Một sai sót chiến thuật khiến bạn trượt kỳ xét duyệt năm nay.',
                    },
                    lang
                  )}
                </div>
                <p className="mt-2 text-xs font-medium text-rose-700">
                  {l(puzzle.steps[failedStepIdx].explanation, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onComplete(false)}
                className="w-full rounded-2xl bg-rose-600 py-3 text-sm font-extrabold text-white shadow hover:bg-rose-700"
              >
                {t('actionResultOkBtn', lang)}
              </button>
            </div>
          ) : passedAll ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
                <div>
                  {l(
                    {
                      en: 'ZERO-MISTAKE COMMAND PASS! The Senior Promotion Board approved your eligibility for Senior Colonel (Thượng tá).',
                      vi: 'VƯỢT QUA TUYỆT ĐỐI 0 SAI SÓT! Hội đồng đã phê duyệt điều kiện thăng hàm Thượng tá cho bạn.',
                    },
                    lang
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onComplete(true)}
                className="w-full rounded-2xl bg-emerald-600 py-3 text-sm font-extrabold text-white shadow hover:bg-emerald-700"
              >
                {t('actionResultOkBtn', lang)}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div
                className={`rounded-2xl border p-3.5 text-sm font-bold leading-relaxed ${
                  isMutant
                    ? 'border-zinc-700 bg-zinc-900 text-zinc-100'
                    : 'border-slate-200 bg-slate-50 text-slate-800'
                }`}
              >
                {l(currentStep.situation, lang)}
              </div>

              <div className="space-y-2">
                {currentStep.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full rounded-2xl border p-3 text-left text-xs font-semibold leading-relaxed transition active:scale-[0.99] ${
                      isMutant
                        ? 'border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-teal-500 hover:bg-zinc-800'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-teal-500 hover:bg-teal-50'
                    }`}
                  >
                    {l(opt, lang)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
