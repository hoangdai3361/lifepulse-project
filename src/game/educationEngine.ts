import {
  EXTRACURRICULAR_ACTIVITIES,
  JP_KYOTSU_SUBJECTS,
  KR_SUNEUNG_SUBJECTS,
  UK_ALEVEL_SUBJECTS,
  US_SAT_SUBJECTS,
  US_SAT_VERBAL_POOL,
  VN_COMBINATIONS,
  VN_ELECTIVE_SUBJECTS,
  VN_MANDATORY_SUBJECTS,
  type ExamSubject,
} from '../data/entranceExams';
import { pickWeightedOutcome } from '../data/actionOutcomes';
import { MAJORS } from '../data/careers';
import {
  HIGH_SCHOOL_ENTRANCE_QUESTIONS,
  K12_SCHOOL_TIERS,
  LANGUAGE_CERTS,
  OLYMPIAD_DISCIPLINES,
  PHD_DEFENSE_ROUNDS,
  POSTGRAD_PROGRAMS,
  PROFESSIONAL_LICENSES,
  STUDY_QUIZ_ELEMENTARY,
  STUDY_QUIZ_HIGH,
  STUDY_QUIZ_MIDDLE,
  STUDY_QUIZ_UNIVERSITY,
  type OlympiadQuestion,
  type StudyQuizQuestion,
  type StudyQuizTier,
} from '../data/educationOverhaul';
import {
  getUniversityAnnualTuitionUsd,
  getUniversityById,
  TIER_LABELS,
  type UniversitySpec,
} from '../data/universities';
import { COUNTRIES, generateRandomName } from '../data/i18n';
import type {
  ActionIconName,
  AlumniContact,
  EducationState,
  EntranceExamRecord,
  ExtracurricularId,
  FloatingStatPill,
  K12SchoolTier,
  LanguageCertId,
  LifeState,
  LocalizedText,
  MajorId,
  OlympiadDisciplineId,
  OlympiadMedalRecord,
  PostgradProgramId,
  ProfessionalLicenseId,
  UniversityTier,
} from '../types';
import { clampStat, makeId } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';
import { bumpAthleticism } from './sportsInfluencerEngine';

export const MAX_YEARLY_EXTRACURRICULARS = 2;
export const MAX_YEARLY_SCHOOL_ACTIONS_ED = 3;

export function gpa100To4Scale(gpa100: number): number {
  const g = Math.max(0, Math.min(100, gpa100));
  if (g >= 95) return 4.0;
  if (g >= 85) return Number((3.5 + ((g - 85) / 10) * 0.5).toFixed(2));
  if (g >= 65) return Number((2.5 + ((g - 65) / 20) * 0.99).toFixed(2));
  return Number(Math.max(0.5, (g / 65) * 2.49).toFixed(2));
}

export function clampGpa4(val: number): number {
  if (!Number.isFinite(val)) return 2.5;
  return Number(Math.max(0.0, Math.min(4.0, val)).toFixed(2));
}

/**
 * Pure helper for Passive Annual GPA Gain when Smarts > 70 (4.0 GPA scale).
 * - smarts <= 70: 0
 * - smarts = 71: +0.20 GPA/yr
 * - smarts = 100: +0.60 GPA/yr
 */
export function getPassiveSmartGpaGain(smarts: number): number {
  if (!Number.isFinite(smarts) || smarts <= 70) return 0;
  const clamped = Math.min(100, smarts);
  return Number((0.20 + ((clamped - 71) / 29) * 0.40).toFixed(2));
}

/**
 * Study efficiency multiplier based on Smarts tier:
 * - < 10: 0.35x
 * - 10..29: 0.60x
 * - 30..70: 1.00x
 * - 71..89: 1.30x
 * - >= 90: 1.60x
 */
export function getStudySmartsMultiplier(smarts: number): number {
  if (!Number.isFinite(smarts)) return 1.0;
  if (smarts < 10) return 0.35;
  if (smarts < 30) return 0.6;
  if (smarts >= 90) return 1.6;
  if (smarts > 70) return 1.3;
  return 1.0;
}

/**
 * Genius Edge (Smarts >= 90): deterministically eliminates 1 wrong answer option per question
 * inside StudyQuizModal and EntranceExamModal.
 */
export function getGeniusEliminatedOptionIndex(
  questionId: string,
  optionsCount: number,
  correctIndex: number,
  smarts: number
): number | null {
  if (!Number.isFinite(smarts) || smarts < 90 || optionsCount <= 2) return null;
  const wrongIndices: number[] = [];
  for (let i = 0; i < optionsCount; i++) {
    if (i !== correctIndex) wrongIndices.push(i);
  }
  if (wrongIndices.length === 0) return null;
  let hash = 0;
  for (let i = 0; i < questionId.length; i++) {
    hash = (hash * 31 + questionId.charCodeAt(i)) >>> 0;
  }
  return wrongIndices[hash % wrongIndices.length];
}

export const ELITE_ANALYTICAL_MAJORS: ReadonlySet<MajorId> = new Set<MajorId>([
  'medicine',
  'law',
  'engineering',
  'cs',
  'science',
]);

/**
 * Computes Merit Scholarship % (0 - 100%) from:
 * - Middle & High School GPA (60% weight)
 * - Off-School / Extracurricular Activity Score (40% weight)
 * - Olympiad Scholarship Bonus (+10% to +35%)
 * - Top-Tier Language Certificate Bonus (+10%)
 * - High-Smarts Full-Ride Merit Scholarship (Smarts >= 85 & GPA >= 3.5 -> 100%)
 * - Low-Smarts Bottleneck (Smarts < 30 -> 0%)
 */
export function calculateMeritScholarshipPct(
  ed: Pick<
    EducationState,
    | 'middleSchoolGpa'
    | 'highSchoolGpa'
    | 'extracurricularScore'
    | 'olympiadScholarshipBonusPct'
    | 'languageCerts'
    | 'hasFullRideScholarship'
  >,
  smarts?: number
): number {
  if (ed.hasFullRideScholarship) {
    return 100;
  }
  if (typeof smarts === 'number' && smarts < 30) {
    return 0;
  }
  if (typeof ed.highSchoolGpa !== 'number') {
    return 0;
  }
  if (typeof smarts === 'number' && smarts >= 85 && ed.highSchoolGpa >= 3.5) {
    return 100;
  }
  const mid = typeof ed.middleSchoolGpa === 'number' ? ed.middleSchoolGpa : ed.highSchoolGpa;
  const avgSchoolGpa = (mid + ed.highSchoolGpa) / 2;
  const gpaWeightPts = (Math.max(0, Math.min(4, avgSchoolGpa)) / 4.0) * 60;
  const extraWeightPts =
    (Math.max(0, Math.min(100, ed.extracurricularScore)) / 100) * 40;
  const composite = gpaWeightPts + extraWeightPts;

  let basePct = 0;
  if (composite >= 90) basePct = 100;
  else if (composite >= 40) {
    basePct = Math.max(5, Math.min(100, Math.round(((composite - 40) / 50) * 100)));
  }

  const olympiadBonus = Math.max(0, ed.olympiadScholarshipBonusPct ?? 0);
  const hasTopLanguageCert = (ed.languageCerts ?? []).some((c) => c.topTier);
  const langBonus = hasTopLanguageCert ? 10 : 0;

  return Math.max(0, Math.min(100, basePct + olympiadBonus + langBonus));
}

export function getDiscountedAnnualTuitionUsd(
  uni: UniversitySpec,
  applicantHomeCountryCode: string,
  scholarshipPct: number
): { grossAnnualUsd: number; netAnnualUsd: number; scholarshipPct: number } {
  const grossAnnualUsd = getUniversityAnnualTuitionUsd(uni, applicantHomeCountryCode);
  const clampedPct = Math.max(0, Math.min(100, scholarshipPct));
  const netAnnualUsd = Math.max(0, Math.round(grossAnnualUsd * (1 - clampedPct / 100)));
  return { grossAnnualUsd, netAnnualUsd, scholarshipPct: clampedPct };
}

export type UniGradeBand = 'bad' | 'average' | 'good';

export function getUniGradeBand(uniGraduationGpa: number | null | undefined): UniGradeBand {
  const gpa = typeof uniGraduationGpa === 'number' ? uniGraduationGpa : 2.8;
  if (gpa >= 3.5) return 'good';
  if (gpa >= 2.5) return 'average';
  return 'bad';
}

export function getDiplomaHireProfile(
  tier: UniversityTier,
  uniGraduationGpa: number | null | undefined
): {
  hireChance: number;
  gradeBand: UniGradeBand;
  salaryBoostPct: number;
  signingBonusMultiplier: number;
  fasterPromotionTenureReduction: number;
} {
  const gradeBand = getUniGradeBand(uniGraduationGpa);
  if (tier === 'low') {
    return {
      hireChance: gradeBand === 'good' ? 0.5 : gradeBand === 'average' ? 0.25 : 0.05,
      gradeBand,
      salaryBoostPct: 0,
      signingBonusMultiplier: 0,
      fasterPromotionTenureReduction: 0,
    };
  }
  if (tier === 'mid') {
    return {
      hireChance: gradeBand === 'good' ? 0.75 : gradeBand === 'average' ? 0.5 : 0.25,
      gradeBand,
      salaryBoostPct: 0,
      signingBonusMultiplier: 0,
      fasterPromotionTenureReduction: 0,
    };
  }
  if (gradeBand === 'good') {
    return {
      hireChance: 1.0,
      gradeBand,
      salaryBoostPct: 0.2,
      signingBonusMultiplier: 0.15,
      fasterPromotionTenureReduction: 1,
    };
  }
  return {
    hireChance: gradeBand === 'average' ? 0.85 : 0.6,
    gradeBand,
    salaryBoostPct: 0,
    signingBonusMultiplier: 0,
    fasterPromotionTenureReduction: 0,
  };
}

export interface ExamSubmissionInput {
  countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  answers: Record<string, number>;
  vnElectives?: [string, string];
  vnCombinationId?: 'A00' | 'A01' | 'D01' | 'B00' | 'C00';
  ukSubjects?: [string, string, string];
}

function scoreSubject(subject: ExamSubject, answers: Record<string, number>): number {
  let pts = 0;
  for (const q of subject.questions) {
    if (answers[q.id] === q.correctIndex) {
      pts += q.points;
    }
  }
  return pts;
}

export function evaluateEntranceExam(
  life: LifeState,
  input: ExamSubmissionInput
): EntranceExamRecord {
  const highSchoolGpa = life.education.highSchoolGpa ?? 2.8;
  const smarts = life.stats.smarts;
  const tierSpec = K12_SCHOOL_TIERS[life.education.schoolTier ?? 'public'];
  const tierBonus = tierSpec?.examReadinessBonus ?? 0;

  if (input.countryCode === 'VN') {
    const comboId = input.vnCombinationId ?? 'A00';
    const combo = VN_COMBINATIONS.find((c) => c.id === comboId) ?? VN_COMBINATIONS[0];
    const [el1Id, el2Id] = input.vnElectives ?? combo.recommendedElectives;
    const allVnPool = [...VN_MANDATORY_SUBJECTS, ...VN_ELECTIVE_SUBJECTS];
    const takenIds = Array.from(new Set(['math', 'literature', el1Id, el2Id]));

    const scoresBySubject: Record<string, number> = {};
    const breakdown: Array<{ subjectName: LocalizedText; scoreLabel: string }> = [];

    for (const sid of takenIds) {
      const subj = allVnPool.find((s) => s.id === sid);
      if (subj) {
        const s = scoreSubject(subj, input.answers);
        scoresBySubject[sid] = s;
        breakdown.push({
          subjectName: subj.name,
          scoreLabel: `${s.toFixed(1)} / 10`,
        });
      }
    }

    const raw30 = combo.subjects.reduce(
      (acc, sid) => acc + (scoresBySubject[sid] ?? 0),
      0
    );
    const total30 = Number(
      Math.max(0, Math.min(30, raw30 + tierBonus * 0.12)).toFixed(2)
    );

    return {
      countryCode: 'VN',
      examSystem: 'vn_thpt',
      primaryScore: total30,
      combinationId: combo.id,
      displayLabel: {
        en: `THPTQG (${combo.id}): ${total30.toFixed(1)} / 30 pts`,
        vi: `THPTQG (${combo.id}): ${total30.toFixed(1)} / 30 điểm`,
      },
      subjectBreakdown: breakdown,
    };
  }

  if (input.countryCode === 'US') {
    const rawRwPts = US_SAT_VERBAL_POOL.reduce((acc, q) => {
      const picked = input.answers[q.id];
      return picked === q.correctIndex ? acc + q.points : acc;
    }, 0);
    const rwAccuracyPts = Math.min(400, rawRwPts);
    const mathAccuracyPts = Math.min(400, scoreSubject(US_SAT_SUBJECTS[1], input.answers));
    const clampedSmarts = Math.max(0, Math.min(100, smarts));
    const clampedGpa = Math.max(0, Math.min(4, highSchoolGpa));
    const readinessBonus = Math.min(
      200,
      Math.round(((clampedSmarts / 100) * 0.5 + (clampedGpa / 4.0) * 0.5) * 200) +
        Math.round(tierBonus * 1.5)
    );

    const verbalScore = Math.max(
      200,
      Math.min(800, Math.round((200 + rwAccuracyPts + readinessBonus) / 10) * 10)
    );
    const mathScore = Math.max(
      200,
      Math.min(800, Math.round((200 + mathAccuracyPts + readinessBonus) / 10) * 10)
    );
    const sat = verbalScore + mathScore;

    return {
      countryCode: 'US',
      examSystem: 'us_sat',
      primaryScore: sat,
      secondaryMetric: highSchoolGpa,
      displayLabel: {
        en: `SAT: ${sat} / 1600 (RW ${verbalScore} · Math ${mathScore})`,
        vi: `SAT: ${sat} / 1600 (Đọc Viết ${verbalScore} · Toán ${mathScore})`,
      },
      subjectBreakdown: [
        { subjectName: US_SAT_SUBJECTS[0].name, scoreLabel: `${verbalScore} / 800` },
        { subjectName: US_SAT_SUBJECTS[1].name, scoreLabel: `${mathScore} / 800` },
      ],
    };
  }

  if (input.countryCode === 'KR') {
    let score400 = 0;
    const breakdown: Array<{ subjectName: LocalizedText; scoreLabel: string }> = [];
    for (const subj of KR_SUNEUNG_SUBJECTS) {
      const s = scoreSubject(subj, input.answers);
      const section100 = s * 10;
      score400 += section100;
      breakdown.push({ subjectName: subj.name, scoreLabel: `${section100} / 100` });
    }
    score400 = Math.max(0, Math.min(400, score400 + Math.round(tierBonus * 1.2)));
    const grade = Number(
      (score400 >= 375
        ? 1.0
        : score400 < 180
        ? 9.0
        : 9.0 - ((score400 - 180) / (375 - 180)) * 8.0
      ).toFixed(1)
    );

    return {
      countryCode: 'KR',
      examSystem: 'kr_suneung',
      primaryScore: score400,
      secondaryMetric: grade,
      displayLabel: {
        en: `Suneung: ${score400} / 400 (Grade ${grade.toFixed(1)})`,
        vi: `Suneung (수능): ${score400} / 400 (Hạng ${grade.toFixed(1)})`,
      },
      subjectBreakdown: breakdown,
    };
  }

  if (input.countryCode === 'JP') {
    let score900 = 0;
    const breakdown: Array<{ subjectName: LocalizedText; scoreLabel: string }> = [];
    for (const subj of JP_KYOTSU_SUBJECTS) {
      const s = scoreSubject(subj, input.answers);
      const weight = subj.id === 'jp_science_soc' ? 30 : 20;
      const maxSection = 10 * weight;
      const sectionScore = s * weight;
      score900 += sectionScore;
      breakdown.push({
        subjectName: subj.name,
        scoreLabel: `${sectionScore} / ${maxSection}`,
      });
    }
    score900 = Math.max(0, Math.min(900, score900 + Math.round(tierBonus * 2.5)));
    const hensachi = Math.round(
      Math.max(35, Math.min(75, 35 + (score900 / 900) * 40))
    );

    return {
      countryCode: 'JP',
      examSystem: 'jp_kyotsu',
      primaryScore: score900,
      secondaryMetric: hensachi,
      displayLabel: {
        en: `Kyotsu: ${score900} / 900 (Hensachi ${hensachi})`,
        vi: `Kyotsu: ${score900} / 900 (Hensachi ${hensachi})`,
      },
      subjectBreakdown: breakdown,
    };
  }

  const chosenIds = input.ukSubjects ?? ['alevel_math', 'alevel_physics', 'alevel_cs'];
  const breakdown: Array<{ subjectName: LocalizedText; scoreLabel: string }> = [];
  const grades: Array<{ grade: string; ucas: number; order: number }> = [];

  for (const sid of chosenIds.slice(0, 3)) {
    const subj = UK_ALEVEL_SUBJECTS.find((s) => s.id === sid) ?? UK_ALEVEL_SUBJECTS[0];
    const s = scoreSubject(subj, input.answers);
    let grade = 'E';
    let ucas = 16;
    let order = 1;
    if (s >= 10) {
      grade = 'A*';
      ucas = 56;
      order = 6;
    } else if (s >= 8) {
      grade = 'A';
      ucas = 48;
      order = 5;
    } else if (s >= 6) {
      grade = 'B';
      ucas = 40;
      order = 4;
    } else if (s >= 4) {
      grade = 'C';
      ucas = 32;
      order = 3;
    } else if (s >= 2) {
      grade = 'D';
      ucas = 24;
      order = 2;
    }
    grades.push({ grade, ucas, order });
    breakdown.push({ subjectName: subj.name, scoreLabel: `${grade} (${ucas} UCAS)` });
  }

  const totalUcas = Math.min(
    168,
    grades.reduce((acc, g) => acc + g.ucas, 0) + Math.round(tierBonus * 0.8)
  );
  const gradeStr = [...grades]
    .sort((a, b) => b.order - a.order)
    .map((g) => g.grade)
    .join('');

  return {
    countryCode: 'UK',
    examSystem: 'uk_alevel',
    primaryScore: totalUcas,
    aLevelGrades: gradeStr,
    displayLabel: {
      en: `A-Levels: ${gradeStr} (${totalUcas} UCAS pts)`,
      vi: `A-Level: ${gradeStr} (${totalUcas} điểm UCAS)`,
    },
    subjectBreakdown: breakdown,
  };
}

export function checkUniversityAdmission(
  uni: UniversitySpec,
  exam: EntranceExamRecord | undefined,
  rawHighSchoolGpa: number | null | undefined,
  options?: {
    directAdmissionUnlocked?: boolean;
    homeCountryCode?: string;
    smarts?: number;
    majorId?: MajorId;
  }
): { eligible: boolean; reason: LocalizedText | null } {
  const highSchoolGpa = typeof rawHighSchoolGpa === 'number' ? rawHighSchoolGpa : 0;

  // Low-Smarts bottleneck on Elite Analytical Majors (Medicine, Law, Engineering, CS, Science)
  if (
    typeof options?.smarts === 'number' &&
    options.smarts < 30 &&
    options.majorId &&
    ELITE_ANALYTICAL_MAJORS.has(options.majorId)
  ) {
    return {
      eligible: false,
      reason: {
        en: 'Requires Smarts 30+ for rigorous analytical majors (Medicine, Law, Engineering, CS, Science).',
        vi: 'Yêu cầu Trí tuệ 30+ đối với các khối ngành phân tích chuyên sâu (Y khoa, Luật, Kỹ thuật, CNTT, Khoa học).',
      },
    };
  }

  // National / International Olympiad Medalists qualify for Direct Domestic Admission
  if (
    options?.directAdmissionUnlocked &&
    (!options.homeCountryCode || uni.countryCode === options.homeCountryCode)
  ) {
    return { eligible: true, reason: null };
  }

  if (uni.id === 'us_community') {
    if (highSchoolGpa < (uni.minGpa ?? 1.5)) {
      return {
        eligible: false,
        reason: {
          en: `Requires High School GPA ${uni.minGpa?.toFixed(2)}+`,
          vi: `Yêu cầu GPA THPT từ ${uni.minGpa?.toFixed(2)}+`,
        },
      };
    }
    return { eligible: true, reason: null };
  }

  if (!exam || exam.countryCode !== uni.countryCode) {
    return {
      eligible: false,
      reason: {
        en: 'Sit for this country’s entrance exam first.',
        vi: 'Cần dự thi kỳ thi đầu vào của quốc gia này trước.',
      },
    };
  }

  if (uni.countryCode === 'US') {
    const reqGpa = uni.minGpa ?? 2.0;
    if (highSchoolGpa < reqGpa) {
      return {
        eligible: false,
        reason: {
          en: `Requires High School GPA ${reqGpa.toFixed(2)}+ (yours: ${highSchoolGpa.toFixed(2)})`,
          vi: `Cần GPA THPT ${reqGpa.toFixed(2)}+ (hiện tại: ${highSchoolGpa.toFixed(2)})`,
        },
      };
    }
    if (exam.primaryScore < uni.minScore) {
      return {
        eligible: false,
        reason: {
          en: `Requires SAT ${uni.minScore}+ (yours: ${exam.primaryScore})`,
          vi: `Cần điểm SAT ${uni.minScore}+ (của bạn: ${exam.primaryScore})`,
        },
      };
    }
    return { eligible: true, reason: null };
  }

  if (uni.countryCode === 'KR') {
    if (exam.primaryScore < uni.minScore) {
      return {
        eligible: false,
        reason: {
          en: `Requires Suneung ${uni.minScore}+ (yours: ${exam.primaryScore})`,
          vi: `Cần điểm Suneung ${uni.minScore}+ (của bạn: ${exam.primaryScore})`,
        },
      };
    }
    return { eligible: true, reason: null };
  }

  if (uni.countryCode === 'JP') {
    if (exam.primaryScore < uni.minScore) {
      return {
        eligible: false,
        reason: {
          en: `Requires Kyotsu ${uni.minScore}+ (yours: ${exam.primaryScore})`,
          vi: `Cần điểm Kyotsu ${uni.minScore}+ (của bạn: ${exam.primaryScore})`,
        },
      };
    }
    return { eligible: true, reason: null };
  }

  if (uni.countryCode === 'UK') {
    if (exam.primaryScore < uni.minScore) {
      return {
        eligible: false,
        reason: {
          en: `Requires ${uni.minScore}+ UCAS pts (yours: ${exam.primaryScore})`,
          vi: `Cần ${uni.minScore}+ điểm UCAS (của bạn: ${exam.primaryScore})`,
        },
      };
    }
    return { eligible: true, reason: null };
  }

  if (exam.primaryScore < uni.minScore) {
    return {
      eligible: false,
      reason: {
        en: `Cutoff ${uni.minScore.toFixed(1)} pts (yours: ${exam.primaryScore.toFixed(1)})`,
        vi: `Điểm chuẩn ${uni.minScore.toFixed(1)} (của bạn: ${exam.primaryScore.toFixed(1)})`,
      },
    };
  }
  return { eligible: true, reason: null };
}

// ============================================================================
// 1. INTERACTIVE STUDY QUIZ SYSTEM
// ============================================================================

export function getStudyQuizTierForLife(life: LifeState): StudyQuizTier {
  if (life.education.stage === 'elementary' || life.age <= 10) return 'elementary';
  if (life.age <= 14) return 'middle';
  if (life.education.stage === 'high_school' || life.age <= 18) return 'high';
  return 'university';
}

export function pickStudyQuizQuestion(
  life: LifeState,
  intensity: 'standard' | 'hard',
  rng = Math.random
): StudyQuizQuestion {
  const tier = getStudyQuizTierForLife(life);
  const bank =
    tier === 'elementary'
      ? STUDY_QUIZ_ELEMENTARY
      : tier === 'middle'
      ? STUDY_QUIZ_MIDDLE
      : tier === 'high'
      ? STUDY_QUIZ_HIGH
      : STUDY_QUIZ_UNIVERSITY;

  let candidates = bank.filter((q) => q.difficulty === intensity);
  if (candidates.length === 0) candidates = bank;

  if (tier === 'university' && life.education.major && rng() < 0.7) {
    const majorMatches = candidates.filter((q) => q.majorId === life.education.major);
    if (majorMatches.length > 0) {
      candidates = majorMatches;
    }
  }

  const idx = Math.floor(rng() * candidates.length);
  return candidates[idx] ?? bank[0];
}

export function pickStudyQuizQuestions(
  life: LifeState,
  intensity: 'standard' | 'hard',
  rng = Math.random
): StudyQuizQuestion[] {
  const count = intensity === 'hard' ? 2 : 1;
  const tier = getStudyQuizTierForLife(life);
  const bank =
    tier === 'elementary'
      ? STUDY_QUIZ_ELEMENTARY
      : tier === 'middle'
      ? STUDY_QUIZ_MIDDLE
      : tier === 'high'
      ? STUDY_QUIZ_HIGH
      : STUDY_QUIZ_UNIVERSITY;

  let candidates = bank.filter((q) => q.difficulty === intensity);
  if (candidates.length < count) candidates = bank;

  if (tier === 'university' && life.education.major && rng() < 0.7) {
    const majorMatches = candidates.filter((q) => q.majorId === life.education.major);
    if (majorMatches.length >= count) {
      candidates = majorMatches;
    }
  }

  const pool = [...candidates];
  const picked: StudyQuizQuestion[] = [];
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(rng() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked.length > 0 ? picked : [bank[0]];
}

export function resolveStudyQuizOutcome(
  life: LifeState,
  intensity: 'standard' | 'hard',
  question: StudyQuizQuestion,
  selectedIndex: number,
  batchScore?: { correctCount: number; totalCount: number }
): {
  life: LifeState;
  correct: boolean;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative' | 'neutral';
  icon: ActionIconName;
} {
  const ed = life.education;
  const inSchool =
    ed.stage === 'elementary' ||
    ed.stage === 'high_school' ||
    ed.stage === 'university';
  if (!inSchool) {
    return {
      life,
      correct: false,
      deltas: [],
      message: {
        en: 'You are not currently enrolled in school.',
        vi: 'Bạn hiện không theo học tại trường.',
      },
      tone: 'neutral',
      icon: 'studyQuiz',
    };
  }
  if ((life.yearlySchoolActions ?? 0) >= MAX_YEARLY_SCHOOL_ACTIONS_ED) {
    return {
      life,
      correct: false,
      deltas: [],
      message: {
        en: 'You used all 3 school actions for this year. Age up to continue!',
        vi: 'Bạn đã dùng hết 3 lượt hành động học đường năm nay. Hãy sang tuổi mới!',
      },
      tone: 'neutral',
      icon: 'studyQuiz',
    };
  }

  const totalCount = batchScore?.totalCount ?? 1;
  const correctCount = batchScore
    ? Math.max(0, Math.min(totalCount, batchScore.correctCount))
    : selectedIndex === question.correctIndex
    ? 1
    : 0;
  const fullPass = correctCount >= totalCount;
  const partialPass = totalCount > 1 && correctCount > 0 && correctCount < totalCount;
  const correct = fullPass || partialPass;

  const studyMult = getStudySmartsMultiplier(life.stats.smarts);
  const smartsGain = fullPass
    ? intensity === 'hard'
      ? 6
      : 4
    : partialPass
    ? 3
    : 1;
  const happyDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    fullPass ? (intensity === 'hard' ? 1 : 2) : partialPass ? 0 : -2
  );
  const healthDelta = intensity === 'hard' ? -2 : 0;
  const stressDelta = intensity === 'hard' ? 8 : 4;
  const rawGpa100Delta = fullPass
    ? intensity === 'hard'
      ? 9
      : 6
    : partialPass
    ? 4
    : -2;
  const rawGpa4Delta = fullPass
    ? intensity === 'hard'
      ? 0.28
      : 0.18
    : partialPass
    ? 0.12
    : -0.06;
  const gpa100Delta =
    rawGpa100Delta > 0
      ? Math.max(1, Math.round(rawGpa100Delta * studyMult))
      : rawGpa100Delta;
  const gpa4Delta =
    rawGpa4Delta > 0
      ? Number((rawGpa4Delta * studyMult).toFixed(2))
      : rawGpa4Delta;

  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: smartsGain },
    { id: makeId('d'), stat: 'happiness', delta: happyDelta },
  ];
  if (healthDelta !== 0) deltas.push({ id: makeId('d'), stat: 'health', delta: healthDelta });
  deltas.push({ id: makeId('d'), stat: 'stress', delta: stressDelta });

  let nextEd: EducationState = {
    ...ed,
    gpa: clampStat(ed.gpa + gpa100Delta),
  };
  if (ed.stage === 'university') {
    nextEd = { ...nextEd, uniGpa: clampGpa4((ed.uniGpa ?? 2.85) + gpa4Delta) };
  } else if (life.age <= 10 || ed.stage === 'elementary') {
    nextEd = {
      ...nextEd,
      primaryGpa: clampGpa4((ed.primaryGpa ?? 2.75) + gpa4Delta),
    };
  } else if (life.age <= 14) {
    nextEd = {
      ...nextEd,
      middleSchoolGpa: clampGpa4((ed.middleSchoolGpa ?? 2.8) + gpa4Delta),
    };
  } else {
    nextEd = {
      ...nextEd,
      highSchoolGpa: clampGpa4((ed.highSchoolGpa ?? 2.8) + gpa4Delta),
    };
  }
  nextEd.meritScholarshipPct = calculateMeritScholarshipPct(
    nextEd,
    clampStat(life.stats.smarts + smartsGain)
  );

  const msg: LocalizedText = fullPass
    ? {
        en:
          totalCount > 1
            ? `Library Cram complete (${correctCount}/${totalCount} correct)! Intense study boosted GPA & Smarts.`
            : `Correct answer (${question.subject.en})! ${
                intensity === 'hard' ? 'Intense library cram' : 'Focused study'
              } boosted GPA & Smarts.`,
        vi:
          totalCount > 1
            ? `Hoàn thành ôn luyện thư viện (${correctCount}/${totalCount} câu đúng)! GPA & Trí tuệ tăng mạnh.`
            : `Chính xác (${question.subject.vi})! ${
                intensity === 'hard' ? 'Buổi ôn luyện thư viện' : 'Buổi tự học tập trung'
              } giúp tăng mạnh GPA & Trí tuệ.`,
      }
    : partialPass
    ? {
        en: `Library Cram partial mastery (${correctCount}/${totalCount} correct). Solid revision boosted GPA & Smarts.`,
        vi: `Ôn luyện thư viện đạt ${correctCount}/${totalCount} câu đúng. Kiến thức được củng cố giúp cải thiện GPA & Trí tuệ.`,
      }
    : {
        en: `Missed (${question.subject.en}): ${question.explanation.en}`,
        vi: `Chưa chính xác (${question.subject.vi}): ${question.explanation.vi}`,
      };

  const nextLife: LifeState = {
    ...life,
    yearlySchoolActions: (life.yearlySchoolActions ?? 0) + 1,
    stress: clampStat((life.stress ?? 15) + stressDelta),
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsGain),
      happiness: clampStat(life.stats.happiness + happyDelta),
      health: clampStat(life.stats.health + healthDelta),
    },
    education: nextEd,
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: correct ? 'positive' : 'negative',
        icon: 'studyQuiz',
      },
    ],
  };

  return {
    life: nextLife,
    correct,
    deltas,
    message: msg,
    tone: correct ? 'positive' : 'negative',
    icon: 'studyQuiz',
  };
}

/**
 * 1-Time Grade Skip opportunity for Genius students (Smarts >= 90) during K-12 schooling.
 */
export function skipSchoolGrade(life: LifeState): {
  life: LifeState;
  skipped: boolean;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const ed = life.education;
  const inK12 = ed.stage === 'elementary' || ed.stage === 'high_school';
  const alreadySkipped = (life.skippedGradesCount ?? ed.skippedGradesCount ?? 0) >= 1;

  if (!inK12) {
    return {
      life,
      skipped: false,
      deltas: [],
      message: {
        en: 'Grade skipping is only available during Primary, Middle, or High School.',
        vi: 'Nhảy lớp chỉ áp dụng khi đang theo học bậc Tiểu học, THCS hoặc THPT.',
      },
      tone: 'negative',
      icon: 'academicProdigy',
    };
  }
  if (alreadySkipped) {
    return {
      life,
      skipped: false,
      deltas: [],
      message: {
        en: 'You have already skipped a grade once during your K-12 years.',
        vi: 'Bạn đã từng nhảy vượt 1 lớp trong quá trình học phổ thông rồi.',
      },
      tone: 'negative',
      icon: 'academicProdigy',
    };
  }
  if (life.stats.smarts < 90) {
    return {
      life,
      skipped: false,
      deltas: [],
      message: {
        en: 'Principal approval to skip a grade requires Genius-level Smarts (90+).',
        vi: 'Ban giám hiệu yêu cầu Trí tuệ thiên tài (90+) để phê duyệt học vượt lớp.',
      },
      tone: 'negative',
      icon: 'academicProdigy',
    };
  }

  let nextEd: EducationState = {
    ...ed,
    skippedGradesCount: 1,
    gpa: clampStat(ed.gpa + 10),
    academicPrestige: clampStat((ed.academicPrestige ?? 0) + 15),
    extracurricularScore: clampStat((ed.extracurricularScore ?? 0) + 12),
  };

  if (ed.stage === 'elementary') {
    nextEd.primaryGpa = clampGpa4((ed.primaryGpa ?? 3.4) + 0.25);
    nextEd.primaryHonorRoll = true;
    if (life.age >= 9) {
      nextEd.stage = 'high_school';
      nextEd.middleSchoolGpa = Math.max(3.5, nextEd.primaryGpa);
    }
  } else if (life.age <= 14) {
    nextEd.middleSchoolGpa = clampGpa4((ed.middleSchoolGpa ?? 3.4) + 0.25);
  } else {
    nextEd.highSchoolGpa = clampGpa4((ed.highSchoolGpa ?? 3.4) + 0.25);
  }
  nextEd.meritScholarshipPct = calculateMeritScholarshipPct(nextEd, life.stats.smarts);

  const skipHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 8);
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: 4 },
    { id: makeId('d'), stat: 'happiness', delta: skipHapGain },
  ];

  const msg: LocalizedText = {
    en: 'Accelerated Grade Skip approved! You advanced ahead of your cohort (+0.25 GPA, +15 Academic Prestige).',
    vi: 'Phê duyệt Học vượt lớp! Bạn nhảy thẳng lên lớp trên trước bạn đồng trang lứa (+0.25 GPA, +15 Uy tín học thuật).',
  };

  const nextLife: LifeState = {
    ...life,
    skippedGradesCount: 1,
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + 4),
      happiness: clampStat(life.stats.happiness + skipHapGain),
    },
    education: nextEd,
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: 'milestone',
        icon: 'academicProdigy',
      },
    ],
  };

  return {
    life: nextLife,
    skipped: true,
    deltas,
    message: msg,
    tone: 'positive',
    icon: 'academicProdigy',
  };
}

// ============================================================================
// 2. K-12 SCHOOL TIERS & AGE-15 PLACEMENT EXAM
// ============================================================================

export function switchK12SchoolTier(
  life: LifeState,
  tier: K12SchoolTier
): {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative' | 'neutral';
  icon: ActionIconName;
} {
  const ed = life.education;
  if (ed.stage !== 'elementary' && ed.stage !== 'high_school') {
    return {
      life,
      deltas: [],
      message: {
        en: 'K-12 school transfers are only available before university.',
        vi: 'Chỉ có thể chuyển hệ trường phổ thông khi đang học Tiểu học / Trung học.',
      },
      tone: 'negative',
      icon: 'education',
    };
  }
  if ((ed.schoolTier ?? 'public') === tier) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You are already enrolled in this school tier.',
        vi: 'Bạn đang theo học hệ trường này rồi.',
      },
      tone: 'neutral',
      icon: K12_SCHOOL_TIERS[tier].icon,
    };
  }
  if (tier === 'gifted' && !ed.highSchoolExamPassed) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Pass the Age-15 Selective High School Placement Exam first to qualify for the Gifted track.',
        vi: 'Hãy thi đỗ Kỳ thi Tuyển sinh Lớp 10 Trường Chuyên trước để vào hệ Chuyên.',
      },
      tone: 'negative',
      icon: 'highSchoolExam',
    };
  }

  const cc = (life.countryCode as 'VN' | 'US' | 'KR' | 'JP' | 'UK') || 'US';
  const spec = K12_SCHOOL_TIERS[tier];
  const rawTuition = spec.annualTuitionByCountry[cc] ?? 0;
  const familySponsored =
    life.familyBackground === 'elite' || life.familyBackground === 'wealthy';
  const actualCost = familySponsored ? 0 : rawTuition;

  if (actualCost > 0 && life.cash < actualCost) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient cash for annual boarding school tuition.',
        vi: 'Không đủ tiền mặt để đóng học phí năm học tại Trường Nội trú Quốc tế.',
      },
      tone: 'negative',
      icon: spec.icon,
    };
  }

  const bracket = life.age <= 14 ? 'middle' : 'high';
  const newSchoolName = spec.countryNames[cc]?.[bracket] ?? spec.name;
  const switchHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 5);
  const deltas: FloatingStatPill[] = [];
  if (actualCost > 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: -actualCost });
  deltas.push({ id: makeId('d'), stat: 'happiness', delta: switchHapGain });

  const msg: LocalizedText = {
    en: `Transferred to ${newSchoolName.en} (${spec.name.en})${
      familySponsored && rawTuition > 0 ? ' — tuition fully sponsored by family!' : '!'
    }`,
    vi: `Đã chuyển sang học tại ${newSchoolName.vi} (${spec.name.vi})${
      familySponsored && rawTuition > 0 ? ' — gia đình tài trợ toàn bộ học phí!' : '!'
    }`,
  };

  const nextLife: LifeState = {
    ...life,
    cash: life.cash - actualCost,
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + switchHapGain) },
    education: {
      ...ed,
      schoolTier: tier,
      schoolName: newSchoolName,
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: 'milestone',
        icon: spec.icon,
        amountUsd: actualCost > 0 ? -actualCost : undefined,
      },
    ],
  };

  return { life: nextLife, deltas, message: msg, tone: 'positive', icon: spec.icon };
}

export function evaluateHighSchoolPlacementExam(
  life: LifeState,
  answers: Record<string, number>
): {
  life: LifeState;
  passed: boolean;
  score: number;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  if (life.age < 14 || life.age > 17 || life.education.stage !== 'high_school') {
    return {
      life,
      passed: false,
      score: 0,
      deltas: [],
      message: {
        en: 'The Selective High School Placement Exam is open for ages 14–17.',
        vi: 'Kỳ thi Tuyển sinh Trường Chuyên Lớp 10 dành cho học sinh từ 14–17 tuổi.',
      },
      tone: 'negative',
      icon: 'highSchoolExam',
    };
  }

  let score = 0;
  for (const q of HIGH_SCHOOL_ENTRANCE_QUESTIONS) {
    if (answers[q.id] === q.correctIndex) score += 1;
  }
  const passThreshold = life.education.primaryHonorRoll ? 2 : 3;
  const passed = score >= passThreshold;
  const cc = (life.countryCode as 'VN' | 'US' | 'KR' | 'JP' | 'UK') || 'US';
  const giftedSpec = K12_SCHOOL_TIERS.gifted;
  const giftedSchoolName = giftedSpec.countryNames[cc]?.high ?? giftedSpec.name;

  const smartsDelta = passed ? 6 : 2;
  const happyDelta = applyLooksScaledHappinessDelta(life.stats.looks, passed ? 8 : -5);
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: smartsDelta },
    { id: makeId('d'), stat: 'happiness', delta: happyDelta },
  ];

  const msg: LocalizedText = passed
    ? {
        en: `PASSED (${score}/5)! Admitted to ${giftedSchoolName.en} (+0.08 annual GPA & +10 Exam Readiness).`,
        vi: `TRÚNG TUYỂN (${score}/5)! Bạn đã đỗ vào ${giftedSchoolName.vi} (+0.08 GPA/năm & +10 điểm chuẩn bị thi Đại học).`,
      }
    : {
        en: `Scored ${score}/5 (needed ${passThreshold}/5). Continuing on the standard high school track.`,
        vi: `Đạt ${score}/5 câu (cần ${passThreshold}/5). Bạn tiếp tục theo học tại trường THPT hiện tại.`,
      };

  const nextLife: LifeState = {
    ...life,
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsDelta),
      happiness: clampStat(life.stats.happiness + happyDelta),
    },
    education: {
      ...life.education,
      highSchoolExamTaken: true,
      highSchoolExamPassed: passed || Boolean(life.education.highSchoolExamPassed),
      schoolTier: passed ? 'gifted' : life.education.schoolTier ?? 'public',
      schoolName: passed ? giftedSchoolName : life.education.schoolName,
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: passed ? 'milestone' : 'negative',
        icon: passed ? 'giftedSchool' : 'highSchoolExam',
      },
    ],
  };

  return {
    life: nextLife,
    passed,
    score,
    deltas,
    message: msg,
    tone: passed ? 'positive' : 'negative',
    icon: passed ? 'giftedSchool' : 'highSchoolExam',
  };
}

// ============================================================================
// 3. ACADEMIC OLYMPIADS (AGES 12 - 18)
// ============================================================================

export function getNextOlympiadChallenge(
  life: LifeState,
  disciplineId: OlympiadDisciplineId
): {
  discipline: (typeof OLYMPIAD_DISCIPLINES)[number];
  question: OlympiadQuestion;
  roundLevel: 'city' | 'national' | 'international';
} | null {
  if (life.age < 12 || life.age > 18) return null;
  const discipline = OLYMPIAD_DISCIPLINES.find((d) => d.id === disciplineId);
  if (!discipline) return null;

  const wonMedals = (life.education.olympiadMedals ?? []).filter(
    (m) => m.discipline === disciplineId
  );
  const wonIntl = wonMedals.some((m) => m.level === 'international');
  if (wonIntl) return null;

  const wonNat = wonMedals.some((m) => m.level === 'national');
  const wonCity = wonMedals.some((m) => m.level === 'city');
  const roundLevel: 'city' | 'national' | 'international' = wonNat
    ? 'international'
    : wonCity
    ? 'national'
    : 'city';
  const question =
    discipline.questions.find((q) => q.level === roundLevel) ?? discipline.questions[0];

  return { discipline, question, roundLevel };
}

export function submitOlympiadAnswer(
  life: LifeState,
  disciplineId: OlympiadDisciplineId,
  selectedIndex: number
): {
  life: LifeState;
  won: boolean;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const challenge = getNextOlympiadChallenge(life, disciplineId);
  if (!challenge) {
    return {
      life,
      won: false,
      deltas: [],
      message: {
        en: 'Olympiads are open ages 12–18 (or you already conquered International Gold in this discipline).',
        vi: 'Kỳ thi Olympic mở cho học sinh 12–18 tuổi (hoặc bạn đã chinh phục Huy chương Vàng Quốc tế môn này).',
      },
      tone: 'negative',
      icon: 'olympiad',
    };
  }
  const flagKey = `olympiad_${disciplineId}`;
  if (life.actedThisYear[flagKey]) {
    return {
      life,
      won: false,
      deltas: [],
      message: {
        en: `Already competed in ${challenge.discipline.name.en} this year.`,
        vi: `Bạn đã dự thi ${challenge.discipline.name.vi} trong năm nay rồi.`,
      },
      tone: 'negative',
      icon: challenge.discipline.icon,
    };
  }

  const won = selectedIndex === challenge.question.correctIndex;
  const round = challenge.roundLevel;
  const medalType: OlympiadMedalRecord['medal'] =
    round === 'international' ? 'gold' : round === 'national' ? 'silver' : 'bronze';
  const bonusAdd = round === 'international' ? 15 : round === 'national' ? 12 : 10;
  const smartsDelta = won ? (round === 'international' ? 8 : round === 'national' ? 6 : 4) : 2;
  const happyDelta = applyLooksScaledHappinessDelta(life.stats.looks, won ? 7 : -3);

  const nextMedals = [...(life.education.olympiadMedals ?? [])];
  if (won) {
    nextMedals.push({
      discipline: disciplineId,
      level: round,
      medal: medalType,
      yearAge: life.age,
    });
  }

  const nextScholarshipBonus = won
    ? Math.min(35, (life.education.olympiadScholarshipBonusPct ?? 0) + bonusAdd)
    : life.education.olympiadScholarshipBonusPct ?? 0;

  const unlockedDirect =
    Boolean(life.education.directAdmissionUnlocked) ||
    (won && (round === 'national' || round === 'international'));

  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: smartsDelta },
    { id: makeId('d'), stat: 'happiness', delta: happyDelta },
  ];

  const roundLabelEn =
    round === 'international' ? 'International' : round === 'national' ? 'National' : 'City';
  const roundLabelVi =
    round === 'international' ? 'Quốc tế' : round === 'national' ? 'Quốc gia' : 'Thành phố';
  const medalLabelEn =
    medalType === 'gold' ? 'Gold' : medalType === 'silver' ? 'Silver' : 'Bronze';
  const medalLabelVi =
    medalType === 'gold' ? 'Vàng' : medalType === 'silver' ? 'Bạc' : 'Đồng';

  const msg: LocalizedText = won
    ? {
        en: `${roundLabelEn} ${medalLabelEn} Medal in ${challenge.discipline.abbreviation}! +${bonusAdd}% Scholarship Bonus${
          unlockedDirect ? ' & Direct Domestic University Admission UNLOCKED!' : '!'
        }`,
        vi: `Huy chương ${medalLabelVi} ${roundLabelVi} ${challenge.discipline.abbreviation}! +${bonusAdd}% Học bổng${
          unlockedDirect ? ' & ĐÃ MỞ KHÓA Tuyển thẳng Đại học trong nước!' : '!'
        }`,
      }
    : {
        en: `Fell short in the ${roundLabelEn} ${challenge.discipline.abbreviation} round (+2 Smarts from prep). Try again next year!`,
        vi: `Chưa vượt qua vòng ${roundLabelVi} ${challenge.discipline.abbreviation} (+2 Trí tuệ rèn luyện). Hẹn thi lại năm sau!`,
      };

  const nextLife: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [flagKey]: true },
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsDelta),
      happiness: clampStat(life.stats.happiness + happyDelta),
    },
    education: {
      ...life.education,
      olympiadMedals: nextMedals,
      olympiadScholarshipBonusPct: nextScholarshipBonus,
      directAdmissionUnlocked: unlockedDirect,
      extracurricularScore: clampStat(
        (life.education.extracurricularScore ?? 0) + (won ? 12 : 4)
      ),
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: won ? 'milestone' : 'neutral',
        icon: challenge.discipline.icon,
      },
    ],
  };

  return {
    life: nextLife,
    won,
    deltas,
    message: msg,
    tone: won ? 'positive' : 'negative',
    icon: challenge.discipline.icon,
  };
}

// ============================================================================
// 4. DEEP UNIVERSITY EXPERIENCE (DOUBLE MAJOR, CAMPUS ACTIVITIES, EXCHANGE)
// ============================================================================

export function declareSecondaryMajor(
  life: LifeState,
  majorId: MajorId,
  kind: 'minor' | 'double'
): {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const ed = life.education;
  if (ed.stage !== 'university') {
    return {
      life,
      deltas: [],
      message: {
        en: 'You must be currently enrolled in university to add a minor or double major.',
        vi: 'Bạn cần đang theo học Đại học để đăng ký Ngành phụ hoặc Song bằng.',
      },
      tone: 'negative',
      icon: 'doubleMajor',
    };
  }
  if (majorId === ed.major) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Choose a secondary discipline different from your primary major.',
        vi: 'Hãy chọn một ngành học khác với chuyên ngành chính hiện tại.',
      },
      tone: 'negative',
      icon: 'doubleMajor',
    };
  }
  const majorSpec = MAJORS.find((m) => m.id === majorId);
  if (!majorSpec) {
    return {
      life,
      deltas: [],
      message: { en: 'Invalid major.', vi: 'Ngành học không hợp lệ.' },
      tone: 'negative',
      icon: 'doubleMajor',
    };
  }

  const fee =
    life.familyBackground === 'elite' ||
    life.familyBackground === 'wealthy' ||
    (ed.meritScholarshipPct ?? 0) >= 80
      ? 0
      : kind === 'double'
      ? 4500
      : 1500;

  if (fee > 0 && life.cash < fee) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient cash for additional credit registration fees.',
        vi: 'Không đủ tiền mặt để đóng học phí đăng ký tín chỉ bổ sung.',
      },
      tone: 'negative',
      icon: 'doubleMajor',
    };
  }

  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: 4 },
  ];
  if (fee > 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: -fee });

  const msg: LocalizedText = {
    en:
      kind === 'double'
        ? `Declared a Double Major in ${majorSpec.name.en}! You will graduate qualified for both career tracks.`
        : `Declared a Minor in ${majorSpec.name.en} (+4 Smarts & broader corporate profile).`,
    vi:
      kind === 'double'
        ? `Đã đăng ký Song bằng ngành ${majorSpec.name.vi}! Bạn sẽ đủ điều kiện ứng tuyển cả hai nhóm ngành sau khi tốt nghiệp.`
        : `Đã đăng ký Chuyên ngành phụ ${majorSpec.name.vi} (+4 Trí tuệ & mở rộng hồ sơ).`,
  };

  const nextLife: LifeState = {
    ...life,
    cash: life.cash - fee,
    stats: { ...life.stats, smarts: clampStat(life.stats.smarts + 4) },
    education: {
      ...ed,
      secondaryMajor: majorId,
      secondaryMajorKind: kind,
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: 'milestone',
        icon: 'doubleMajor',
        amountUsd: fee > 0 ? -fee : undefined,
      },
    ],
  };

  return { life: nextLife, deltas, message: msg, tone: 'positive', icon: 'doubleMajor' };
}

export type CampusActivityId =
  | 'campus_research'
  | 'work_study'
  | 'student_govt'
  | 'cheat_exam';

export function performCampusActivity(
  life: LifeState,
  activity: CampusActivityId,
  rng = Math.random
): {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative' | 'neutral';
  icon: ActionIconName;
} {
  const ed = life.education;
  if (ed.stage !== 'university') {
    return {
      life,
      deltas: [],
      message: {
        en: 'Campus activities are only available while attending university.',
        vi: 'Hoạt động giảng đường chỉ khả dụng khi đang học Đại học.',
      },
      tone: 'negative',
      icon: 'campusResearch',
    };
  }
  if ((life.yearlySchoolActions ?? 0) >= MAX_YEARLY_SCHOOL_ACTIONS_ED) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You used all 3 school actions for this year. Age up to continue!',
        vi: 'Bạn đã dùng hết 3 lượt hành động học đường năm nay. Hãy sang tuổi mới!',
      },
      tone: 'neutral',
      icon: 'education',
    };
  }

  let nextEd: EducationState = { ...ed };
  let nextCash = life.cash;
  let nextKarma = life.karma;
  let nextStress = life.stress ?? 15;
  let smartsDelta = 0;
  let happyDelta = 0;
  let msg: LocalizedText;
  let tone: 'positive' | 'negative' | 'neutral' = 'positive';
  let icon: ActionIconName = 'campusResearch';
  let amountUsd: number | undefined;

  if (activity === 'campus_research') {
    icon = 'campusResearch';
    smartsDelta = 4;
    nextStress = clampStat(nextStress + 5);
    const breakthrough = rng() < 0.35;
    nextEd.uniGpa = clampGpa4((nextEd.uniGpa ?? 2.85) + 0.12);
    nextEd.academicPrestige = (nextEd.academicPrestige ?? 0) + (breakthrough ? 15 : 8);
    if (breakthrough) {
      nextEd.publicationsCount = (nextEd.publicationsCount ?? 0) + 1;
      happyDelta = 6;
      msg = {
        en: 'Lab breakthrough! Co-authored a peer-reviewed campus paper (+0.12 GPA, +1 Publication, +15 Prestige).',
        vi: 'Đột phá phòng thí nghiệm! Bạn đồng tác giả một bài báo khoa học (+0.12 GPA, +1 Công bố, +15 Uy tín học thuật).',
      };
    } else {
      happyDelta = 2;
      msg = {
        en: 'Assisted faculty with empirical lab experiments (+0.12 Uni GPA, +4 Smarts, +8 Prestige).',
        vi: 'Tham gia trợ lý nghiên cứu cùng giảng viên (+0.12 GPA, +4 Trí tuệ, +8 Uy tín học thuật).',
      };
    }
  } else if (activity === 'work_study') {
    icon = 'workStudy';
    const stipend = life.countryCode === 'VN' ? 1800 : 4500;
    nextCash += stipend;
    amountUsd = stipend;
    smartsDelta = 2;
    happyDelta = -2;
    nextStress = clampStat(nextStress + 6);
    msg = {
      en: 'Completed campus work-study shifts, easing tuition pressure (+$stipend).',
      vi: 'Hoàn thành ca trợ giảng / thư viện bán thời gian tại trường, có thêm thu nhập trang trải học phí.',
    };
  } else if (activity === 'student_govt') {
    icon = 'studentCouncil';
    happyDelta = 5;
    nextKarma = clampStat(nextKarma + 4);
    nextEd.popularity = clampStat((nextEd.popularity ?? 55) + 12);
    nextEd.uniGpa = clampGpa4((nextEd.uniGpa ?? 2.85) + 0.06);
    nextEd.extracurricularScore = clampStat((nextEd.extracurricularScore ?? 0) + 6);
    msg = {
      en: 'Led the University Student Senate budget committee (+12 Popularity, +0.06 GPA, +4 Karma).',
      vi: 'Điều hành công tác Hội Sinh viên trường (+12 Danh tiếng, +0.06 GPA, +4 Nghiệp lành).',
    };
  } else {
    // cheat_exam
    icon = 'cheatExam';
    const caught = rng() < 0.35;
    if (caught) {
      tone = 'negative';
      const warnings = (nextEd.cheatWarnings ?? 0) + 1;
      nextEd.cheatWarnings = warnings;
      nextKarma = clampStat(nextKarma - 12);
      nextStress = clampStat(nextStress + 15);
      happyDelta = -12;
      nextEd.uniGpa = clampGpa4((nextEd.uniGpa ?? 2.85) - 0.5);
      nextEd.academicProbation = true;
      if (warnings >= 2) {
        nextEd.expelledFromUni = true;
        nextEd.stage = 'graduated';
        nextEd.hasDegree = false;
        nextEd.major = null;
        nextEd.secondaryMajor = null;
        nextEd.secondaryMajorKind = null;
        msg = {
          en: 'EXPELLED! Caught cheating on university finals a second time—Academic Integrity Board revoked your enrollment!',
          vi: 'BỊ ĐUỔI HỌC! Tái phạm gian lận thi cử lần thứ hai—Hội đồng Kỷ luật đã hủy tư cách sinh viên của bạn!',
        };
      } else {
        msg = {
          en: 'CAUGHT CHEATING! Placed on Academic Probation (-0.50 GPA). One more infraction means expulsion!',
          vi: 'BỊ BẮT GIAN LẬN! Bạn bị đưa vào diện Cảnh cáo Học vụ (-0.50 GPA). Tái phạm sẽ bị đuổi học!',
        };
      }
    } else {
      nextKarma = clampStat(nextKarma - 6);
      nextEd.uniGpa = clampGpa4((nextEd.uniGpa ?? 2.85) + 0.25);
      happyDelta = 2;
      msg = {
        en: 'Slipped concealed notes past the proctor (+0.25 Uni GPA, -6 Karma).',
        vi: 'Trót lọt mang tài liệu vào phòng thi (+0.25 GPA, -6 Nghiệp lành).',
      };
    }
  }

  happyDelta = applyLooksScaledHappinessDelta(life.stats.looks, happyDelta);
  const deltas: FloatingStatPill[] = [];
  if (amountUsd) deltas.push({ id: makeId('d'), stat: 'cash', delta: amountUsd });
  if (smartsDelta) deltas.push({ id: makeId('d'), stat: 'smarts', delta: smartsDelta });
  if (happyDelta) deltas.push({ id: makeId('d'), stat: 'happiness', delta: happyDelta });

  const nextLife: LifeState = {
    ...life,
    cash: nextCash,
    karma: nextKarma,
    stress: nextStress,
    yearlySchoolActions: (life.yearlySchoolActions ?? 0) + 1,
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsDelta),
      happiness: clampStat(life.stats.happiness + happyDelta),
    },
    education: nextEd,
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: tone === 'negative' ? 'negative' : 'positive',
        icon,
        amountUsd,
      },
    ],
  };

  return { life: nextLife, deltas, message: msg, tone, icon };
}

export function enrollSemesterExchange(
  life: LifeState,
  targetCountryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK'
): {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const ed = life.education;
  if (ed.stage !== 'university') {
    return {
      life,
      deltas: [],
      message: {
        en: 'Semester exchange is only open to enrolled university students.',
        vi: 'Chương trình trao đổi sinh viên chỉ dành cho người đang học Đại học.',
      },
      tone: 'negative',
      icon: 'studyExchange',
    };
  }
  if (ed.exchangeCompleted) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You already completed an international semester exchange during this degree.',
        vi: 'Bạn đã hoàn thành chương trình trao đổi quốc tế trong bậc Đại học này rồi.',
      },
      tone: 'negative',
      icon: 'studyExchange',
    };
  }
  if (targetCountryCode === life.countryCode) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Select a foreign partner country for your exchange semester.',
        vi: 'Hãy chọn một quốc gia đối tác nước ngoài để đi trao đổi học kỳ.',
      },
      tone: 'negative',
      icon: 'studyExchange',
    };
  }

  const fee =
    life.familyBackground === 'elite' ||
    life.familyBackground === 'wealthy' ||
    (ed.meritScholarshipPct ?? 0) >= 75
      ? 0
      : 3500;
  if (fee > 0 && life.cash < fee) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Need $3,500 USD for international exchange travel and housing.',
        vi: 'Cần $3,500 USD chi phí đi lại và sinh hoạt cho học kỳ trao đổi quốc tế.',
      },
      tone: 'negative',
      icon: 'studyExchange',
    };
  }

  const exchangeHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 8);
  const targetCountry = COUNTRIES.find((c) => c.code === targetCountryCode) ?? COUNTRIES[0];
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: 6 },
    { id: makeId('d'), stat: 'happiness', delta: exchangeHapGain },
  ];
  if (fee > 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: -fee });

  const msg: LocalizedText = {
    en: `Completed a prestigious Semester Exchange in ${targetCountry.name.en}! (+6 Smarts, +${exchangeHapGain} Happiness, +10 Academic Prestige)`,
    vi: `Hoàn tất xuất sắc Học kỳ Trao đổi Quốc tế tại ${targetCountry.name.vi}! (+6 Trí tuệ, +${exchangeHapGain} Hạnh phúc, +10 Uy tín học thuật)`,
  };

  const nextLife: LifeState = {
    ...life,
    cash: life.cash - fee,
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + 6),
      happiness: clampStat(life.stats.happiness + exchangeHapGain),
    },
    education: {
      ...ed,
      exchangeCountryCode: targetCountryCode,
      exchangeCompleted: true,
      popularity: clampStat((ed.popularity ?? 55) + 10),
      academicPrestige: (ed.academicPrestige ?? 0) + 10,
      uniGpa: clampGpa4((ed.uniGpa ?? 2.85) + 0.08),
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: 'milestone',
        icon: 'studyExchange',
        amountUsd: fee > 0 ? -fee : undefined,
      },
    ],
  };

  return { life: nextLife, deltas, message: msg, tone: 'positive', icon: 'studyExchange' };
}

// ============================================================================
// 5. POSTGRADUATE PROGRAMS & PHD 3-PROFESSOR DEFENSE
// ============================================================================

export function enrollInPostgrad(
  life: LifeState,
  programId: PostgradProgramId,
  paymentMode: 'cash' | 'gov_loan' | 'private_loan'
): {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const ed = life.education;
  if (!ed.hasDegree) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Earn an undergraduate bachelor’s degree before applying to postgraduate programs.',
        vi: 'Cần có bằng tốt nghiệp Đại học trước khi đăng ký bậc Sau đại học.',
      },
      tone: 'negative',
      icon: 'postgrad',
    };
  }
  if (ed.activePostgrad) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You are already enrolled in an active postgraduate program.',
        vi: 'Bạn đang theo học một chương trình Sau đại học rồi.',
      },
      tone: 'negative',
      icon: 'postgrad',
    };
  }
  if ((ed.completedPostgrads ?? []).includes(programId)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You have already earned this postgraduate degree.',
        vi: 'Bạn đã sở hữu văn bằng Sau đại học này rồi.',
      },
      tone: 'negative',
      icon: 'postgrad',
    };
  }

  const spec = POSTGRAD_PROGRAMS.find((p) => p.id === programId);
  if (!spec) {
    return {
      life,
      deltas: [],
      message: { en: 'Program not found.', vi: 'Không tìm thấy chương trình đào tạo.' },
      tone: 'negative',
      icon: 'postgrad',
    };
  }

  const ugGpa = ed.uniGraduationGpa ?? ed.uniGpa ?? 2.8;
  if (ugGpa < spec.minUndergradGpa) {
    return {
      life,
      deltas: [],
      message: {
        en: `Requires Undergraduate GPA ${spec.minUndergradGpa.toFixed(1)}+ (yours: ${ugGpa.toFixed(2)}).`,
        vi: `Yêu cầu GPA Đại học tối thiểu ${spec.minUndergradGpa.toFixed(1)}+ (của bạn: ${ugGpa.toFixed(2)}).`,
      },
      tone: 'negative',
      icon: spec.icon,
    };
  }

  const estWorkYears =
    (life.career?.yearsInJob ?? 0) + (life.formerCareers?.length ?? 0) * 2;
  if (spec.minWorkYears && estWorkYears < spec.minWorkYears) {
    return {
      life,
      deltas: [],
      message: {
        en: `Executive MBA requires at least ${spec.minWorkYears} years of work experience.`,
        vi: `Chương trình MBA yêu cầu tối thiểu ${spec.minWorkYears} năm kinh nghiệm làm việc.`,
      },
      tone: 'negative',
      icon: spec.icon,
    };
  }

  const meritDiscount = Math.min(0.6, (calculateMeritScholarshipPct(ed) / 100) * 0.5);
  const familyDiscount =
    life.familyBackground === 'elite'
      ? 1.0
      : life.familyBackground === 'wealthy'
      ? 0.5
      : 0;
  const grossTotal = spec.baseAnnualTuitionUsd * spec.durationYears;
  const totalTuition = Math.max(
    0,
    Math.round(grossTotal * (1 - meritDiscount) * (1 - familyDiscount))
  );

  if (paymentMode === 'cash' && totalTuition > 0 && life.cash < totalTuition) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient cash for program tuition—consider a Government or Private Student Loan.',
        vi: 'Không đủ tiền mặt đóng học phí Sau đại học—hãy chọn Vay ưu đãi Chính phủ hoặc Vay Thương mại.',
      },
      tone: 'negative',
      icon: spec.icon,
    };
  }

  let nextCash = life.cash;
  let nextGov = ed.govStudentLoan ?? 0;
  let nextPriv = ed.privateStudentLoan ?? 0;
  const postgradHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 6);
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: 4 },
    { id: makeId('d'), stat: 'happiness', delta: postgradHapGain },
  ];

  if (paymentMode === 'cash') {
    nextCash -= totalTuition;
    if (totalTuition > 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: -totalTuition });
  } else if (paymentMode === 'gov_loan') {
    nextGov += totalTuition;
  } else {
    nextPriv += totalTuition;
  }

  const totalLoan = nextGov + nextPriv;
  const msg: LocalizedText = {
    en: `Enrolled in ${spec.name.en} (${spec.durationYears}-year program)!`,
    vi: `Chính thức nhập học ${spec.name.vi} (chương trình ${spec.durationYears} năm)!`,
  };

  const nextLife: LifeState = {
    ...life,
    cash: nextCash,
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + 4),
      happiness: clampStat(life.stats.happiness + postgradHapGain),
    },
    education: {
      ...ed,
      govStudentLoan: nextGov,
      privateStudentLoan: nextPriv,
      studentLoan: totalLoan,
      activePostgrad: {
        programId,
        yearsDone: 0,
        durationYears: spec.durationYears,
        readyForDefense: false,
      },
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: 'milestone',
        icon: spec.icon,
        amountUsd: paymentMode === 'cash' && totalTuition > 0 ? -totalTuition : undefined,
      },
    ],
  };

  return { life: nextLife, deltas, message: msg, tone: 'positive', icon: spec.icon };
}

export function submitPhdDefense(
  life: LifeState,
  answers: Record<string, number>
): {
  life: LifeState;
  passed: boolean;
  score: number;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const ed = life.education;
  if (
    !ed.activePostgrad ||
    ed.activePostgrad.programId !== 'phd' ||
    !ed.activePostgrad.readyForDefense
  ) {
    return {
      life,
      passed: false,
      score: 0,
      deltas: [],
      message: {
        en: 'Ph.D. Dissertation Defense opens after completing 4 years of doctoral research.',
        vi: 'Buổi Bảo vệ Luận án Tiến sĩ mở sau khi hoàn thành 4 năm nghiên cứu sinh.',
      },
      tone: 'negative',
      icon: 'phdDefense',
    };
  }

  let score = 0;
  for (const round of PHD_DEFENSE_ROUNDS) {
    if (answers[round.id] === round.correctIndex) score += 1;
  }
  const passed = score >= 2;

  if (!passed) {
    const deltas: FloatingStatPill[] = [{ id: makeId('d'), stat: 'happiness', delta: -6 }];
    const msg: LocalizedText = {
      en: `Dissertation Defense Deferred (${score}/3 committee votes). Revise your methodology and re-defend next year!`,
      vi: `Chưa đạt Bảo vệ Luận án (${score}/3 phiếu đồng thuận). Hãy chỉnh sửa phương pháp luận và bảo vệ lại năm sau!`,
    };
    const nextLife: LifeState = {
      ...life,
      actedThisYear: { ...life.actedThisYear, phdDefenseAttempt: true },
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness - 6) },
      logs: [
        ...life.logs,
        { id: makeId('log'), age: life.age, text: msg, tone: 'negative', icon: 'phdDefense' },
      ],
    };
    return {
      life: nextLife,
      passed: false,
      score,
      deltas,
      message: msg,
      tone: 'negative',
      icon: 'phdDefense',
    };
  }

  const phdHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 15);
  const completed = Array.from(new Set([...(ed.completedPostgrads ?? []), 'phd' as const]));
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: 10 },
    { id: makeId('d'), stat: 'happiness', delta: phdHapGain },
  ];
  const msg: LocalizedText = {
    en: `CONGRATULATIONS, DOCTOR! Passed the 3-Professor Ph.D. Defense (${score}/3)! Tenured & Principal Scientist tracks are now enhanced!`,
    vi: `CHÚC MỪNG TÂN TIẾN SĨ! Bảo vệ thành công trước Hội đồng 3 Giáo sư (${score}/3)! Mở khóa ưu thế Giáo sư & Nhà khoa học Trưởng!`,
  };

  const nextLife: LifeState = {
    ...life,
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + 10),
      happiness: clampStat(life.stats.happiness + phdHapGain),
    },
    education: {
      ...ed,
      activePostgrad: null,
      completedPostgrads: completed,
      academicPrestige: (ed.academicPrestige ?? 0) + 25,
      publicationsCount: (ed.publicationsCount ?? 0) + 1,
    },
    logs: [
      ...life.logs,
      { id: makeId('log'), age: life.age, text: msg, tone: 'milestone', icon: 'phdDefense' },
    ],
  };

  return {
    life: nextLife,
    passed: true,
    score,
    deltas,
    message: msg,
    tone: 'positive',
    icon: 'phdDefense',
  };
}

// ============================================================================
// 6. INTERNATIONAL LANGUAGE CERTS & PROFESSIONAL LICENSES
// ============================================================================

export function submitLanguageCertExam(
  life: LifeState,
  certId: LanguageCertId,
  answers: Record<string, number>
): {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  if (life.age < 15) {
    return {
      life,
      deltas: [],
      message: {
        en: 'International language certification exams open at age 15+.',
        vi: 'Kỳ thi chứng chỉ ngoại ngữ quốc tế mở từ năm 15 tuổi.',
      },
      tone: 'negative',
      icon: 'languageCert',
    };
  }
  const spec = LANGUAGE_CERTS.find((c) => c.id === certId) ?? LANGUAGE_CERTS[0];
  if (life.cash < spec.feeUsd) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient cash for the exam registration fee.',
        vi: 'Không đủ tiền mặt để đóng lệ phí thi chứng chỉ.',
      },
      tone: 'negative',
      icon: 'languageCert',
    };
  }

  let correctCount = 0;
  for (const q of spec.questions) {
    if (answers[q.id] === q.correctIndex) correctCount += 1;
  }

  const tier =
    spec.levels.find((lv) => correctCount >= lv.minCorrect) ??
    spec.levels[spec.levels.length - 1];

  const existing = life.education.languageCerts ?? [];
  const prevIdx = existing.findIndex((r) => r.id === spec.id);
  const nextCerts = [...existing];
  const record = {
    id: spec.id,
    levelLabel: tier.label,
    numericTier: tier.numericTier,
    topTier: tier.topTier,
  };
  if (prevIdx >= 0) {
    const prev = nextCerts[prevIdx];
    // Keep better record (for JLPT lower N number is higher, otherwise higher numericTier)
    const isBetter =
      spec.id === 'jlpt'
        ? record.numericTier <= prev.numericTier
        : record.numericTier >= prev.numericTier;
    if (isBetter) nextCerts[prevIdx] = record;
  } else {
    nextCerts.push(record);
  }

  const smartsGain = tier.topTier ? 4 : 2;
  const happyGain = applyLooksScaledHappinessDelta(life.stats.looks, tier.topTier ? 6 : 3);
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'cash', delta: -spec.feeUsd },
    { id: makeId('d'), stat: 'smarts', delta: smartsGain },
    { id: makeId('d'), stat: 'happiness', delta: happyGain },
  ];

  const msg: LocalizedText = {
    en: `Awarded ${tier.label} (${correctCount}/3 correct)!${
      tier.topTier ? ' Top-Tier Mastery unlocked +10% Merit Scholarship & +15% Global/Diplomat salary!' : ''
    }`,
    vi: `Đạt chứng chỉ ${tier.label} (${correctCount}/3 câu đúng)!${
      tier.topTier ? ' Đỉnh cao C2/N1/Lv6 mở khóa +10% Học bổng & +15% lương Ngoại giao/Đa quốc gia!' : ''
    }`,
  };

  const nextLife: LifeState = {
    ...life,
    cash: life.cash - spec.feeUsd,
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsGain),
      happiness: clampStat(life.stats.happiness + happyGain),
    },
    education: {
      ...life.education,
      languageCerts: nextCerts,
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: tier.topTier ? 'milestone' : 'positive',
        icon: 'languageCert',
        amountUsd: -spec.feeUsd,
      },
    ],
  };

  return { life: nextLife, deltas, message: msg, tone: 'positive', icon: 'languageCert' };
}

export function submitProfessionalLicenseExam(
  life: LifeState,
  licenseId: ProfessionalLicenseId,
  answers: Record<string, number>
): {
  life: LifeState;
  passed: boolean;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const spec = PROFESSIONAL_LICENSES.find((l) => l.id === licenseId);
  if (!spec) {
    return {
      life,
      passed: false,
      deltas: [],
      message: { en: 'License not found.', vi: 'Không tìm thấy chứng chỉ hành nghề.' },
      tone: 'negative',
      icon: 'licenseCert',
    };
  }
  if (life.age < spec.minAge) {
    return {
      life,
      passed: false,
      deltas: [],
      message: {
        en: `Requires age ${spec.minAge}+ to sit for ${spec.name.en}.`,
        vi: `Yêu cầu đủ ${spec.minAge} tuổi để dự thi ${spec.name.vi}.`,
      },
      tone: 'negative',
      icon: spec.icon,
    };
  }
  if ((life.education.licenses ?? []).includes(licenseId)) {
    return {
      life,
      passed: true,
      deltas: [],
      message: {
        en: `You already hold the ${spec.name.en}.`,
        vi: `Bạn đã sở hữu ${spec.name.vi} rồi.`,
      },
      tone: 'positive',
      icon: spec.icon,
    };
  }
  if (life.cash < spec.feeUsd) {
    return {
      life,
      passed: false,
      deltas: [],
      message: {
        en: 'Insufficient cash for board licensing exam fees.',
        vi: 'Không đủ tiền mặt để đóng lệ phí thi cấp chứng chỉ hành nghề.',
      },
      tone: 'negative',
      icon: spec.icon,
    };
  }

  let correctCount = 0;
  for (const q of spec.questions) {
    if (answers[q.id] === q.correctIndex) correctCount += 1;
  }
  const passed = correctCount >= 2;
  const smartsDelta = passed ? 4 : 1;
  const happyDelta = applyLooksScaledHappinessDelta(life.stats.looks, passed ? 8 : -4);
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'cash', delta: -spec.feeUsd },
    { id: makeId('d'), stat: 'smarts', delta: smartsDelta },
    { id: makeId('d'), stat: 'happiness', delta: happyDelta },
  ];

  const nextLicenses = passed
    ? Array.from(new Set([...(life.education.licenses ?? []), licenseId]))
    : life.education.licenses ?? [];

  const msg: LocalizedText = passed
    ? {
        en: `LICENSED! Passed ${spec.name.en} (${correctCount}/3). Career bonuses permanently active!`,
        vi: `ĐẠT CHỨNG CHỈ! Vượt qua kỳ thi ${spec.name.vi} (${correctCount}/3). Quyền lợi nghề nghiệp đã kích hoạt vĩnh viễn!`,
      }
    : {
        en: `Did not pass ${spec.name.en} (${correctCount}/3; need 2/3). Study and re-apply next round.`,
        vi: `Chưa đạt ${spec.name.vi} (${correctCount}/3; cần 2/3). Hãy ôn tập và thi lại sau.`,
      };

  const nextLife: LifeState = {
    ...life,
    cash: life.cash - spec.feeUsd,
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsDelta),
      happiness: clampStat(life.stats.happiness + happyDelta),
    },
    education: {
      ...life.education,
      licenses: nextLicenses,
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: passed ? 'milestone' : 'negative',
        icon: spec.icon,
        amountUsd: -spec.feeUsd,
      },
    ],
  };

  return {
    life: nextLife,
    passed,
    deltas,
    message: msg,
    tone: passed ? 'positive' : 'negative',
    icon: spec.icon,
  };
}

// ============================================================================
// 7. ACADEMIC RESEARCH, PUBLICATIONS, PATENTS & $1M INTERNATIONAL SCIENCE PRIZE
// ============================================================================

export function performAcademicResearch(
  life: LifeState,
  mode: 'paper' | 'patent',
  rng = Math.random
): {
  life: LifeState;
  wonSciencePrize: boolean;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const ed = life.education;
  const eligible =
    ed.stage === 'university' ||
    ed.hasDegree ||
    (ed.completedPostgrads?.length ?? 0) > 0;
  if (!eligible) {
    return {
      life,
      wonSciencePrize: false,
      deltas: [],
      message: {
        en: 'Publishable research and patents open once you enter University.',
        vi: 'Nghiên cứu khoa học và đăng ký bằng sáng chế mở từ bậc Đại học trở lên.',
      },
      tone: 'negative',
      icon: 'publication',
    };
  }

  const usedCount = Object.keys(life.actedThisYear).filter((k) =>
    k.startsWith('research_act_')
  ).length;
  if (usedCount >= 2) {
    return {
      life,
      wonSciencePrize: false,
      deltas: [],
      message: {
        en: 'Maximum 2 research publications/patents per year. Age up to continue!',
        vi: 'Giới hạn tối đa 2 công trình nghiên cứu / sáng chế mỗi năm. Hãy sang tuổi mới!',
      },
      tone: 'negative',
      icon: 'publication',
    };
  }

  const hasPhd = (ed.completedPostgrads ?? []).includes('phd');
  if (mode === 'patent' && life.stats.smarts < 70 && !hasPhd && !ed.hasDegree) {
    return {
      life,
      wonSciencePrize: false,
      deltas: [],
      message: {
        en: 'Patent filings require Smarts 70+ or a completed University/Ph.D. degree.',
        vi: 'Đăng ký Bằng sáng chế yêu cầu Trí tuệ 70+ hoặc đã có bằng Đại học/Tiến sĩ.',
      },
      tone: 'negative',
      icon: 'publication',
    };
  }

  const isAcademicJob =
    life.career?.trackId === 'professor' ||
    life.career?.trackId === 'quantum_physicist' ||
    life.career?.trackId === 'biotech';
  const fee = mode === 'paper' ? (isAcademicJob || hasPhd ? 0 : 400) : 2500;
  if (fee > 0 && life.cash < fee) {
    return {
      life,
      wonSciencePrize: false,
      deltas: [],
      message: {
        en: 'Insufficient cash for research & patent filing fees.',
        vi: 'Không đủ tiền mặt để chi trả lệ phí công bố / đăng ký bằng sáng chế.',
      },
      tone: 'negative',
      icon: 'publication',
    };
  }

  let nextPubs = ed.publicationsCount ?? 0;
  let nextPatents = ed.patentsCount ?? 0;
  let nextRoyalty = ed.annualPatentRoyaltyUsd ?? 0;
  let nextPrestige = ed.academicPrestige ?? 0;
  let smartsGain = 3;
  let happyGain = 4;

  if (mode === 'paper') {
    nextPubs += 1;
    nextPrestige = clampStat(nextPrestige + (hasPhd ? 18 : 12));
  } else {
    nextPatents += 1;
    const annualGain = 6000 + Math.round(rng() * 12000) + (hasPhd ? 5000 : 0);
    nextRoyalty += annualGain;
    nextPrestige = clampStat(nextPrestige + (hasPhd ? 24 : 18));
    smartsGain = 4;
    happyGain = 7;
  }

  let nextCash = life.cash - fee;
  let wonSciencePrize = false;
  if (!ed.sciencePrizeWon && nextPrestige >= 75 && (nextPubs >= 3 || nextPatents >= 1)) {
    wonSciencePrize = true;
    nextCash += 1_000_000;
    nextPrestige = 100;
    happyGain += 20;
  }

  const scaledHappyGain = applyLooksScaledHappinessDelta(life.stats.looks, happyGain);
  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'smarts', delta: smartsGain },
    { id: makeId('d'), stat: 'happiness', delta: scaledHappyGain },
  ];
  if (wonSciencePrize) {
    deltas.push({ id: makeId('d'), stat: 'cash', delta: 1_000_000 - fee });
  } else if (fee > 0) {
    deltas.push({ id: makeId('d'), stat: 'cash', delta: -fee });
  }

  const msg: LocalizedText = wonSciencePrize
    ? {
        en: `INTERNATIONAL SCIENCE PRIZE WINNER! Awarded $1,000,000 USD for breakthrough contributions (${nextPubs} papers, ${nextPatents} patents)!`,
        vi: `ĐOẠT GIẢI THƯỞNG KHOA HỌC QUỐC TẾ! Nhận $1,000,000 USD vinh danh thành tựu đột phá (${nextPubs} bài báo, ${nextPatents} sáng chế)!`,
      }
    : mode === 'paper'
    ? {
        en: `Published peer-reviewed paper #${nextPubs} (Academic Prestige: ${nextPrestige}/100).`,
        vi: `Đã công bố bài báo khoa học quốc tế số #${nextPubs} (Uy tín học thuật: ${nextPrestige}/100).`,
      }
    : {
        en: `Granted Patent #${nextPatents}! Ongoing Patent Royalties now generate annual passive income (Prestige: ${nextPrestige}/100).`,
        vi: `Được cấp Bằng sáng chế số #${nextPatents}! Bản quyền sáng chế mang lại thu nhập thụ động hàng năm (Uy tín: ${nextPrestige}/100).`,
      };

  const nextLife: LifeState = {
    ...life,
    cash: nextCash,
    actedThisYear: {
      ...life.actedThisYear,
      [`research_act_${usedCount + 1}`]: true,
    },
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsGain),
      happiness: clampStat(life.stats.happiness + scaledHappyGain),
    },
    education: {
      ...ed,
      publicationsCount: nextPubs,
      patentsCount: nextPatents,
      annualPatentRoyaltyUsd: nextRoyalty,
      academicPrestige: nextPrestige,
      sciencePrizeWon: Boolean(ed.sciencePrizeWon) || wonSciencePrize,
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: wonSciencePrize ? 'milestone' : 'positive',
        icon: 'publication',
        amountUsd: wonSciencePrize ? 1_000_000 - fee : fee > 0 ? -fee : undefined,
      },
    ],
  };

  return {
    life: nextLife,
    wonSciencePrize,
    deltas,
    message: msg,
    tone: 'positive',
    icon: 'publication',
  };
}

// ============================================================================
// 8. ALUMNI NETWORK
// ============================================================================

export function generateAlumniContactsForGrad(
  life: LifeState,
  uniName: LocalizedText,
  rng = Math.random
): AlumniContact[] {
  const existing = life.education.alumniContacts ?? [];
  if (existing.length >= 4) return existing;

  const country =
    COUNTRIES.find((c) => c.code === (life.education.universityCountryCode ?? life.countryCode)) ??
    COUNTRIES[0];
  const rolePool: Array<{ kind: AlumniContact['roleKind']; label: LocalizedText }> = [
    { kind: 'recruiter', label: { en: 'Executive Talent Partner', vi: 'Giám đốc Tuyển dụng Cấp cao' } },
    { kind: 'mentor', label: { en: 'Principal Industry Mentor', vi: 'Cố vấn Chuyên môn Đầu ngành' } },
    { kind: 'investor', label: { en: 'Alumni Angel Investor', vi: 'Nhà Đầu tư Thiên thần Cựu SV' } },
  ];

  const created: AlumniContact[] = [];
  const count = existing.length === 0 ? 3 : 1;
  for (let i = 0; i < count; i++) {
    const rSpec = rolePool[i % rolePool.length];
    const gender = rng() < 0.5 ? 'female' : 'male';
    created.push({
      id: makeId('alum'),
      name: generateRandomName(country, gender),
      universityName: uniName,
      roleTitle: rSpec.label,
      roleKind: rSpec.kind,
      bond: 68 + Math.floor(rng() * 18),
      helpUsedThisYear: false,
    });
  }
  return [...existing, ...created];
}

export function requestAlumniHelp(
  life: LifeState,
  contactId: string,
  favor: 'referral' | 'mentorship' | 'seed_funding',
  rng = Math.random
): {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative';
  icon: ActionIconName;
} {
  const contacts = life.education.alumniContacts ?? [];
  const contact = contacts.find((c) => c.id === contactId);
  if (!contact) {
    return {
      life,
      deltas: [],
      message: { en: 'Alumni contact not found.', vi: 'Không tìm thấy liên hệ cựu sinh viên.' },
      tone: 'negative',
      icon: 'alumniNetwork',
    };
  }
  if (contact.helpUsedThisYear) {
    return {
      life,
      deltas: [],
      message: {
        en: `${contact.name} already helped you this year. Reconnect next year!`,
        vi: `${contact.name} đã hỗ trợ bạn trong năm nay rồi. Hãy liên hệ lại vào năm sau!`,
      },
      tone: 'negative',
      icon: 'alumniNetwork',
    };
  }

  let next = { ...life };
  let nextEd = {
    ...life.education,
    alumniContacts: contacts.map((c) =>
      c.id === contactId ? { ...c, helpUsedThisYear: true, bond: clampStat(c.bond + 4) } : c
    ),
  };
  const deltas: FloatingStatPill[] = [];
  let msg: LocalizedText;
  let amountUsd: number | undefined;

  if (favor === 'referral') {
    nextEd.alumniReferralActive = true;
    if (next.career && !next.career.retired) {
      next.career = {
        ...next.career,
        supervisorApproval: clampStat((next.career.supervisorApproval ?? 70) + 6),
      };
    }
    const refHapGain = applyLooksScaledHappinessDelta(next.stats.looks, 4);
    deltas.push({ id: makeId('d'), stat: 'happiness', delta: refHapGain });
    next.stats = { ...next.stats, happiness: clampStat(next.stats.happiness + refHapGain) };
    msg = {
      en: `${contact.name} sent an internal executive referral (+25% next job interview odds & +6% Supervisor Approval)!`,
      vi: `${contact.name} đã gửi thư giới thiệu nội bộ (+25% tỷ lệ trúng tuyển công việc tiếp theo & +6% Tín nhiệm sếp)!`,
    };
  } else if (favor === 'mentorship') {
    deltas.push({ id: makeId('d'), stat: 'smarts', delta: 5 });
    next.stats = { ...next.stats, smarts: clampStat(next.stats.smarts + 5) };
    if (next.career && !next.career.retired) {
      next.career = {
        ...next.career,
        performance: clampStat(next.career.performance + 6),
      };
    } else if (nextEd.stage === 'university') {
      nextEd.uniGpa = clampGpa4((nextEd.uniGpa ?? 2.85) + 0.14);
    }
    msg = {
      en: `${contact.name} mentored your career strategy (+5 Smarts, +6% Performance / +0.14 Uni GPA)!`,
      vi: `${contact.name} đã cố vấn chiến lược cho bạn (+5 Trí tuệ, +6% Hiệu suất / +0.14 GPA)!`,
    };
  } else {
    // seed_funding
    const grantUsd = 15000 + Math.round(rng() * 35000);
    if (next.career?.isCeo && next.company) {
      const corpBoost = Math.max(50000, grantUsd * 2);
      next.company = {
        ...next.company,
        cashReserves: next.company.cashReserves + corpBoost,
        boardApproval: clampStat(next.company.boardApproval + 5),
      };
      msg = {
        en: `${contact.name} invested angel capital directly into ${next.company.name.en} reserves!`,
        vi: `${contact.name} đã rót vốn thiên thần trực tiếp vào quỹ tiền mặt của ${next.company.name.vi}!`,
      };
    } else {
      next.cash += grantUsd;
      amountUsd = grantUsd;
      deltas.push({ id: makeId('d'), stat: 'cash', delta: grantUsd });
      msg = {
        en: `${contact.name} backed your venture with an alumni seed grant!`,
        vi: `${contact.name} đã tài trợ một khoản vốn khởi sự từ mạng lưới cựu sinh viên!`,
      };
    }
  }

  const nextLife: LifeState = {
    ...next,
    education: nextEd,
    logs: [
      ...next.logs,
      {
        id: makeId('log'),
        age: next.age,
        text: msg,
        tone: 'positive',
        icon: 'alumniNetwork',
        amountUsd,
      },
    ],
  };

  return { life: nextLife, deltas, message: msg, tone: 'positive', icon: 'alumniNetwork' };
}

export function performExtracurricularAction(
  life: LifeState,
  activityId: ExtracurricularId
): {
  life: LifeState;
  message: LocalizedText;
  tone: 'positive' | 'negative' | 'neutral';
  smartsDelta: number;
  happinessDelta: number;
  healthDelta: number;
} {
  const spec = EXTRACURRICULAR_ACTIVITIES.find((a) => a.id === activityId);
  if (!spec) {
    return {
      life,
      message: { en: 'Activity not found.', vi: 'Không tìm thấy hoạt động.' },
      tone: 'neutral',
      smartsDelta: 0,
      happinessDelta: 0,
      healthDelta: 0,
    };
  }
  if (life.age < 11 || life.age > 18) {
    return {
      life,
      message: {
        en: 'Off-school activities are open from age 11 to 18.',
        vi: 'Hoạt động ngoại khóa mở cho học sinh từ 11 đến 18 tuổi.',
      },
      tone: 'neutral',
      smartsDelta: 0,
      happinessDelta: 0,
      healthDelta: 0,
    };
  }

  const flagKey = `extra_${activityId}`;
  if (life.actedThisYear[flagKey]) {
    return {
      life,
      message: {
        en: `Already participated in ${spec.name.en} this year.`,
        vi: `Bạn đã tham gia ${spec.name.vi} trong năm nay rồi.`,
      },
      tone: 'neutral',
      smartsDelta: 0,
      happinessDelta: 0,
      healthDelta: 0,
    };
  }

  const doneCount = Object.keys(life.actedThisYear).filter((k) => k.startsWith('extra_')).length;
  if (doneCount >= MAX_YEARLY_EXTRACURRICULARS) {
    return {
      life,
      message: {
        en: 'You completed 2 off-school activities this year. Age up to continue!',
        vi: 'Bạn đã tham gia đủ 2 hoạt động ngoại khóa năm nay. Hãy sang tuổi mới!',
      },
      tone: 'neutral',
      smartsDelta: 0,
      happinessDelta: 0,
      healthDelta: 0,
    };
  }

  const outcome = pickWeightedOutcome(`extra_${activityId}`);
  const smartsDelta = outcome.delta.smarts ?? spec.smartsDelta ?? 0;
  const happinessDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    outcome.delta.happiness ?? spec.happinessDelta ?? 0
  );
  const healthDelta = outcome.delta.health ?? spec.healthDelta ?? 0;
  const karmaDelta = outcome.delta.karma ?? 0;
  const scoreGain = outcome.extraScoreDelta ?? spec.scoreGain;
  const popDelta = outcome.popularityDelta ?? 5;

  const nextScore = clampStat((life.education.extracurricularScore ?? 0) + scoreGain);
  const prevIds = life.education.extracurricularIds ?? [];
  const nextIds = prevIds.includes(activityId) ? prevIds : [...prevIds, activityId];

  const msg: LocalizedText = {
    en: `${outcome.text.en} (Extracurricular Score: ${nextScore}/100)`,
    vi: `${outcome.text.vi} (Điểm ngoại khóa: ${nextScore}/100)`,
  };

  const baseNextLife: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [flagKey]: true },
    karma: clampStat(life.karma + karmaDelta),
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + smartsDelta),
      happiness: clampStat(life.stats.happiness + happinessDelta),
      health: clampStat(life.stats.health + healthDelta),
    },
    education: {
      ...life.education,
      extracurricularScore: nextScore,
      extracurricularIds: nextIds,
      popularity: clampStat((life.education.popularity ?? 55) + popDelta),
    },
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text: msg,
        tone: outcome.tone,
        icon: spec.icon,
      },
    ],
  };
  const nextLife = activityId === 'sports' ? bumpAthleticism(baseNextLife, 5) : baseNextLife;

  return {
    life: nextLife,
    message: msg,
    tone: outcome.tone === 'negative' ? 'negative' : outcome.tone === 'neutral' ? 'neutral' : 'positive',
    smartsDelta,
    happinessDelta,
    healthDelta,
  };
}

export function resolveStudyAbroadVisaDecision(
  life: LifeState,
  decision: 'stay' | 'return'
): { life: LifeState; message: LocalizedText } {
  const hostCountry =
    COUNTRIES.find((c) => c.code === life.countryCode) ?? COUNTRIES[0];
  const homeCode = life.education.homeCountryCode ?? life.countryCode;
  const homeCountry = COUNTRIES.find((c) => c.code === homeCode) ?? COUNTRIES[0];
  const uni = getUniversityById(life.education.universityId);
  const tierLabel = uni ? TIER_LABELS[uni.tier] : { en: 'University', vi: 'Đại học' };

  if (decision === 'stay') {
    const msg: LocalizedText = {
      en: `Work Visa approved! You stayed in ${hostCountry.name.en} as a ${tierLabel.en} graduate.`,
      vi: `Được cấp Visa Lao động! Bạn ở lại ${hostCountry.name.vi} lập nghiệp với bằng ${tierLabel.vi}.`,
    };
    return {
      life: {
        ...life,
        education: { ...life.education, postGradVisaPending: false },
        logs: [
          ...life.logs,
          { id: makeId('log'), age: life.age, text: msg, tone: 'milestone', icon: 'studyAbroad' },
        ],
      },
      message: msg,
    };
  }

  const msg: LocalizedText = {
    en: `Returned home to ${homeCountry.cities[0].en}, ${homeCountry.name.en} with your international diploma!`,
    vi: `Bạn trở về ${homeCountry.cities[0].vi}, ${homeCountry.name.vi} cùng tấm bằng du học danh giá!`,
  };
  return {
    life: {
      ...life,
      countryCode: homeCountry.code,
      cityName: homeCountry.cities[0],
      education: { ...life.education, postGradVisaPending: false },
      logs: [
        ...life.logs,
        { id: makeId('log'), age: life.age, text: msg, tone: 'milestone', icon: 'studyAbroad' },
      ],
    },
    message: msg,
  };
}
