import React, { useMemo, useState } from 'react';
import {
  JP_KYOTSU_SUBJECTS,
  KR_SUNEUNG_SUBJECTS,
  selectUsSatVerbalQuestions,
  UK_ALEVEL_SUBJECTS,
  US_SAT_SUBJECTS,
  VN_COMBINATIONS,
  VN_ELECTIVE_SUBJECTS,
  VN_MANDATORY_SUBJECTS,
  type ExamSubject,
} from '../data/entranceExams';
import { COUNTRIES, l, t } from '../data/i18n';
import {
  getGeniusEliminatedOptionIndex,
  type ExamSubmissionInput,
} from '../game/educationEngine';
import type { Language, LocalizedText } from '../types';
import { ActionLogo } from './ActionIcons';

interface EntranceExamModalProps {
  countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  lang: Language;
  smarts?: number;
  onSubmit: (input: ExamSubmissionInput) => void;
  onClose: () => void;
}

const ELIMINATED_OPTION_BADGE: LocalizedText = {
  en: 'Ruled Out',
  vi: 'Đã loại trừ',
};

const EXAM_SYSTEM_SUBTITLE: Record<'VN' | 'US' | 'KR' | 'JP' | 'UK', LocalizedText> = {
  VN: {
    en: 'Thi Tốt Nghiệp THPTQG (Max 30.0 pts) · Math, Literature + 2 Electives',
    vi: 'Thi Tốt Nghiệp THPTQG (Tối đa 30.0 điểm) · Toán, Văn + 2 Môn Tự chọn',
  },
  US: {
    en: 'SAT Digital Assessment (400–1600) · Reading & Writing + Math',
    vi: 'Kỳ thi SAT Hoa Kỳ (400–1600) · Đọc Viết & Toán học',
  },
  KR: {
    en: 'CSAT Suneung (수능 · Max 400 pts / Grade 1.0–9.0)',
    vi: 'Kỳ thi Đại học Quốc gia Hàn Quốc Suneung (수능 · /400)',
  },
  JP: {
    en: 'Kyotsu Common Test (共通テスト · Max 900 pts / Hensachi)',
    vi: 'Kỳ thi Chung Nhật Bản Kyotsu (共通テスト · /900)',
  },
  UK: {
    en: 'GCE A-Levels & UCAS Tariff (48–168 pts) · Choose 3 Subjects',
    vi: 'Kỳ thi A-Level & Điểm UCAS Anh Quốc (48–168) · Chọn 3 môn',
  },
};

const POINTS_LABEL: LocalizedText = { en: 'pts', vi: 'đ' };
const PROGRESS_LABEL: LocalizedText = { en: 'Answered', vi: 'Đã chọn' };
const COUNTED_FOR_SCORE_LABEL: LocalizedText = { en: 'Counted (/30)', vi: 'Tính điểm (/30)' };
const VN_SCORE_RULE_NOTE: LocalizedText = {
  en: 'Only the 3 subjects in your chosen block sum to /30.0.',
  vi: 'Chỉ 3 môn thuộc tổ hợp đã chọn được cộng vào tổng điểm /30.0.',
};
const PASSAGE_HEADER_LABEL: LocalizedText = {
  en: 'Reading Excerpt',
  vi: 'Đoạn trích Đọc hiểu',
};
const SKILL_TAG_LABELS: Record<
  'vocab' | 'inference' | 'purpose' | 'evidence' | 'transition',
  LocalizedText
> = {
  vocab: { en: 'Vocabulary in Context', vi: 'Từ vựng Ngữ cảnh' },
  inference: { en: 'Logical Inference', vi: 'Suy luận Logic' },
  purpose: { en: 'Main Purpose', vi: 'Mục đích Chính' },
  evidence: { en: 'Evidence Synthesis', vi: 'Tổng hợp Bằng chứng' },
  transition: { en: 'Rhetorical Transition', vi: 'Từ nối Học thuật' },
};

export const EntranceExamModal: React.FC<EntranceExamModalProps> = ({
  countryCode,
  lang,
  smarts = 50,
  onSubmit,
  onClose,
}) => {
  const country = COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0];

  const [vnComboId, setVnComboId] = useState<'A00' | 'A01' | 'D01' | 'B00' | 'C00'>('A00');
  const [vnElectives, setVnElectives] = useState<[string, string]>(['physics', 'chemistry']);
  const [ukSubjects, setUkSubjects] = useState<[string, string, string]>([
    'alevel_math',
    'alevel_physics',
    'alevel_cs',
  ]);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const selectedVnCombo = useMemo(
    () => VN_COMBINATIONS.find((c) => c.id === vnComboId) ?? VN_COMBINATIONS[0],
    [vnComboId]
  );

  const handleSelectVnCombo = (comboId: 'A00' | 'A01' | 'D01' | 'B00' | 'C00') => {
    setVnComboId(comboId);
    const spec = VN_COMBINATIONS.find((c) => c.id === comboId);
    if (spec) {
      setVnElectives(spec.recommendedElectives);
    }
  };

  const toggleVnElective = (subjectId: string) => {
    setVnElectives((prev) => {
      if (prev.includes(subjectId)) return prev;
      return [prev[1], subjectId];
    });
  };

  const toggleUkSubject = (subjectId: string) => {
    setUkSubjects((prev) => {
      if (prev.includes(subjectId)) return prev;
      return [prev[1], prev[2], subjectId];
    });
  };

  // Pick 5 progressive-difficulty SAT Verbal questions from the 18-question pool once per exam sitting
  const [usVerbalQuestions] = useState(() => selectUsSatVerbalQuestions());

  const activeSubjects: ExamSubject[] = useMemo(() => {
    if (countryCode === 'VN') {
      const electives = vnElectives
        .map((id) => VN_ELECTIVE_SUBJECTS.find((s) => s.id === id))
        .filter((s): s is ExamSubject => Boolean(s));
      return [...VN_MANDATORY_SUBJECTS, ...electives];
    }
    if (countryCode === 'US') {
      return [
        {
          ...US_SAT_SUBJECTS[0],
          questions: usVerbalQuestions,
        },
        US_SAT_SUBJECTS[1],
      ];
    }
    if (countryCode === 'KR') return KR_SUNEUNG_SUBJECTS;
    if (countryCode === 'JP') return JP_KYOTSU_SUBJECTS;
    return ukSubjects
      .map((id) => UK_ALEVEL_SUBJECTS.find((s) => s.id === id))
      .filter((s): s is ExamSubject => Boolean(s));
  }, [countryCode, vnElectives, ukSubjects, usVerbalQuestions]);

  const totalQuestions = activeSubjects.reduce((acc, s) => acc + s.questions.length, 0);
  const answeredCount = activeSubjects.reduce(
    (acc, s) =>
      acc + s.questions.filter((q) => typeof answers[q.id] === 'number').length,
    0
  );

  const handleSubmit = () => {
    const payload: ExamSubmissionInput = {
      countryCode,
      answers,
      ...(countryCode === 'VN'
        ? { vnCombinationId: vnComboId, vnElectives }
        : countryCode === 'UK'
          ? { ukSubjects }
          : {}),
    };
    onSubmit(payload);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('examModalTitle', lang)}
    >
      <div className="w-full max-w-[480px] h-[90dvh] sm:h-[700px] sm:rounded-3xl rounded-t-3xl bg-white shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-blue-950 text-white shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <ActionLogo name="entranceExam" size={38} />
            <div className="min-w-0">
              <div className="text-sm font-extrabold truncate">
                {country.flag} {l(country.name, lang)} · {t('examModalTitle', lang)}
              </div>
              <div className="text-[11px] text-blue-200 truncate">
                {l(EXAM_SYSTEM_SUBTITLE[countryCode], lang)}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold text-white shrink-0"
          >
            {t('closeBtn', lang)}
          </button>
        </div>

        {/* Scrollable Paper */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 life-scroll">
          {/* VN Combination & Electives Selector */}
          {countryCode === 'VN' && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-3 space-y-3">
              <div>
                <div className="text-[11px] font-extrabold text-blue-950 mb-1.5">
                  {t('vnCombinationLabel', lang)}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {VN_COMBINATIONS.map((combo) => (
                    <button
                      key={combo.id}
                      type="button"
                      onClick={() => handleSelectVnCombo(combo.id)}
                      className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
                        vnComboId === combo.id
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-100/60'
                      }`}
                    >
                      {l(combo.label, lang)}
                    </button>
                  ))}
                </div>
                <div className="mt-1.5 text-[11px] font-semibold text-blue-800">
                  {l(VN_SCORE_RULE_NOTE, lang)}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-extrabold text-blue-950 mb-1.5">
                  {t('vnElectivesLabel', lang)} ({vnElectives.length}/2)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {VN_ELECTIVE_SUBJECTS.map((subj) => {
                    const active = vnElectives.includes(subj.id);
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => toggleVnElective(subj.id)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors ${
                          active
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {l(subj.name, lang)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* UK 3 A-Level Subject Picker */}
          {countryCode === 'UK' && (
            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-3">
              <div className="text-[11px] font-extrabold text-blue-950 mb-1.5">
                {t('ukElectivesLabel', lang)} ({ukSubjects.length}/3)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {UK_ALEVEL_SUBJECTS.map((subj) => {
                  const active = ukSubjects.includes(subj.id);
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => toggleUkSubject(subj.id)}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-colors ${
                        active
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {l(subj.name, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Subject Sections & Questions */}
          {activeSubjects.map((subject, sIdx) => {
            const isCountedVn =
              countryCode === 'VN' && selectedVnCombo.subjects.includes(subject.id);
            return (
            <section
              key={subject.id}
              className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <h3 className="text-xs font-extrabold text-blue-900 uppercase tracking-wide truncate">
                    {sIdx + 1}. {l(subject.name, lang)}
                  </h3>
                  {isCountedVn && (
                    <span className="shrink-0 px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                      {l(COUNTED_FOR_SCORE_LABEL, lang)}
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-bold font-mono-nums text-slate-500 shrink-0">
                  {subject.questions.filter((q) => typeof answers[q.id] === 'number').length}/
                  {subject.questions.length}
                </span>
              </div>

              <div className="space-y-3">
                {subject.questions.map((q, qIdx) => {
                  const picked = answers[q.id];
                  const eliminatedIdx = getGeniusEliminatedOptionIndex(
                    q.id,
                    q.options.length,
                    q.correctIndex,
                    smarts
                  );
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-3 space-y-2.5"
                      data-testid={`exam-question-${q.id}`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-black text-blue-900">
                            Q{qIdx + 1}
                          </span>
                          {q.skillTag && (
                            <span className="px-1.5 py-0.5 rounded-md bg-indigo-100 text-indigo-800 text-[10px] font-bold">
                              {l(SKILL_TAG_LABELS[q.skillTag], lang)}
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 px-1.5 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-extrabold font-mono-nums">
                          {q.points} {l(POINTS_LABEL, lang)}
                        </span>
                      </div>

                      {q.passage && (
                        <div
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 space-y-1"
                          data-testid={`exam-passage-${q.id}`}
                        >
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            {countryCode === 'US'
                              ? PASSAGE_HEADER_LABEL.en
                              : l(PASSAGE_HEADER_LABEL, lang)}
                          </div>
                          <p className="text-[11.5px] leading-relaxed text-slate-700">
                            {countryCode === 'US' ? q.passage.en : l(q.passage, lang)}
                          </p>
                        </div>
                      )}

                      <p className="text-xs font-bold text-slate-900 leading-snug">
                        {l(q.prompt, lang)}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {q.options.map((opt, oIdx) => {
                          const selected = picked === oIdx;
                          const isEliminated = eliminatedIdx === oIdx;
                          const letter = ['A', 'B', 'C', 'D'][oIdx] ?? `${oIdx + 1}`;
                          return (
                            <button
                              key={`${q.id}_${oIdx}`}
                              type="button"
                              disabled={isEliminated}
                              onClick={() => {
                                if (!isEliminated) {
                                  setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                                }
                              }}
                              className={`text-left px-2.5 py-2 rounded-xl border text-[11px] font-semibold leading-snug transition-all flex items-start justify-between gap-1.5 ${
                                isEliminated
                                  ? 'bg-slate-100/80 text-slate-400 border-slate-200/70 line-through opacity-60 cursor-not-allowed'
                                  : selected
                                  ? 'bg-blue-700 text-white border-blue-700 shadow-xs'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                              }`}
                            >
                              <div className="flex items-start gap-1.5 min-w-0">
                                <span
                                  className={`shrink-0 font-black font-mono-nums ${
                                    isEliminated
                                      ? 'text-slate-400'
                                      : selected
                                      ? 'text-blue-100'
                                      : 'text-blue-700'
                                  }`}
                                >
                                  {letter}.
                                </span>
                                <span className="min-w-0 break-words">{l(opt, lang)}</span>
                              </div>
                              {isEliminated && (
                                <span className="shrink-0 px-1 py-0.5 rounded bg-slate-200 text-slate-600 text-[9px] font-extrabold no-underline">
                                  {l(ELIMINATED_OPTION_BADGE, lang)}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
          })}
        </div>

        {/* Sticky Footer Submit */}
        <div className="border-t border-slate-200 bg-white px-4 py-3 flex items-center justify-between gap-3 shrink-0">
          <div className="text-xs font-bold text-slate-600 font-mono-nums">
            {l(PROGRESS_LABEL, lang)}: {answeredCount}/{totalQuestions}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition-colors"
          >
            {t('submitExamBtn', lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
