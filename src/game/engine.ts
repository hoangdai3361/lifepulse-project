import { pickWeightedOutcome } from '../data/actionOutcomes';
import {
  getAssetCountryPricing,
  INVESTMENT_CATALOG,
  PET_CATALOG,
  REAL_ESTATE_CATALOG,
  VEHICLE_CATALOG,
} from '../data/assets';
import {
  CAREER_TRACKS,
  enforceModelAppearanceRequirement,
  getCountrySalary,
  MAJORS,
  MODEL_CAREER_MIN_LOOKS,
  PART_TIME_GIGS,
  type CareerTrack,
} from '../data/careers';
import { LIFE_EVENTS, MODEL_SCOUT_EVENT } from '../data/events';
import {
  HIGH_LOOKS_SCHOOL_AMBIENT_LOGS,
  HIGH_LOOKS_WORK_AMBIENT_LOGS,
  LOW_LOOKS_AMBIENT_LOGS,
  SEVERE_LOW_LOOKS_AMBIENT_LOGS,
} from '../data/appearanceEvents';
import {
  GENIUS_SMARTS_AMBIENT_LOGS,
  HIGH_SMARTS_AMBIENT_LOGS,
  INTELLIGENCE_MULTI_STAGE_EVENTS,
  LOW_SMARTS_AMBIENT_LOGS,
  LOW_SMARTS_EVERYDAY_BLUNDER_LOGS,
  SEVERE_LOW_SMARTS_AMBIENT_LOGS,
} from '../data/intelligenceEvents';
import { COUNTRIES, generateRandomName, type CountryPreset } from '../data/i18n';
import { getNepoRankSpec, NEPO_RANKS } from '../data/nepo';
import { getCountryRetirementSpec } from '../data/romanceRetirement';
import { computeNetWorth, determineLifeRibbon } from '../data/ribbons';
import {
  K12_SCHOOL_TIERS,
  POSTGRAD_PROGRAMS,
} from '../data/educationOverhaul';
import {
  getUniversityById,
  TIER_LABELS,
  type UniversitySpec,
} from '../data/universities';
import {
  calculateNetIncome,
  canBegParentsToStay,
  computeAnnualLivingBreakdown,
  createDefaultHousingState,
  getAnnualRentUsd,
  getBegParentsToStayChance,
  getEffectiveHousingSituation,
  getParentRentApprovalChance,
  getRentalHousingTier,
  MAX_PARENT_RENT_YEARS,
  MIN_PARENT_RENT_YEARS,
} from '../data/livingEconomy';
import type {
  ActionIconName,
  ActionResultPopup,
  ActiveMultiStageEventState,
  ActiveMutantCombatState,
  AvatarRaceId,
  BulletHellTierNumber,
  CorporateBankruptcySummary,
  CorporateDilemmaEvent,
  CorporateFiscalReport,
  DisappointmentPopupKind,
  EmployeePayTier,
  EventChoice,
  EventOutcomeFeedbackKind,
  ExtracurricularId,
  EyeColorId,
  FacilityKind,
  FamilyDynamicType,
  FloatingStatPill,
  GameEvent,
  Gender,
  HairColorId,
  HallOfFameInduction,
  InvestmentId,
  K12SchoolTier,
  LanguageCertId,
  LifeClass,
  LifeState,
  LocalizedText,
  LogEntry,
  MajorId,
  MoraleActivityId,
  MutantArchetype,
  NepoRankId,
  NepoState,
  OlympiadDisciplineId,
  OwnedAsset,
  ParentDeathEvent,
  Person,
  PostgradProgramId,
  PresidencyState,
  ProfessionalLicenseId,
  RentalHousingTierId,
  ScoutOfferData,
  SkinToneId,
  SportMinigameRequest,
  StatDelta,
  Stats,
  TombstoneRecord,
  TournamentTierId,
} from '../types';
import {
  pickDefaultAppearanceForCountry,
  pickRelatedEyeColor,
  pickRelatedHairColor,
  pickRelatedSkinTone,
  resolveAvatarEyeColor,
  resolveAvatarHairColor,
  resolveAvatarRace,
  resolveAvatarSkinTone,
} from '../utils/avatarProfile';
import { getCredibilityCreditMultiplier } from '../data/company';
import {
  clampStat,
  getYearlyActionCount,
  makeId,
  withIncrementedYearlyAction,
} from '../utils/format';
import {
  applyLooksScaledHappinessDelta,
  getLooksHappinessGainMultiplier,
} from '../utils/happinessScaling';
import {
  appendLifeHistorySnapshot,
  createLifeHistorySnapshot,
  generateFormalBiography,
} from '../utils/biography';
import {
  ALL_MULTI_STAGE_EVENTS,
  APPEARANCE_EVENTS,
  buildCountryContextVars,
  createActiveMultiStageEvent,
  createSchoolGymBullyEvent,
  detectEventOutcomeFeedback,
  DISAPPOINTMENT_POPUP_META,
  FAMILY_LIFE_EVENTS,
  getActiveSchoolBand,
  getDisappointmentPopupMeta,
  getEventVisualTone,
  getInjuryTreatmentCostUsd,
  getMultiStageEventById,
  hasHighMartialArtsForBullyEvent,
  hasLivingParentForEvents,
  isMissedGoodChanceOutcome,
  getMultiStageEventTriggerProbability,
  getSpecialEncounterTriggerProbability,
  interpolateLocalizedText,
  isMiddleClassOrBelowHousehold,
  isSpecialEncounterCategory,
  OPPORTUNITY_EVENTS,
  pickMultiStageEventForAge,
  pickOrdinaryMultiStageEventForAge,
  pickSpecialEncounterForAge,
  resolveDisappointmentKind,
  resolveMultiStageChoice,
  SCHOOL_GYM_BULLY_EVENT_ID,
  SCHOOL_LIFE_EVENTS,
  shouldTriggerSchoolGymBullyEvent,
  SPECIAL_ENCOUNTER_CATEGORIES,
  tickMedicalInjuriesAndCurses,
  treatMedicalInjury,
} from './multiStageEventEngine';
import {
  acquireCompanyFacility,
  acquireCompetitor,
  adjustCompanyHeadcount,
  borrowCorporateLoan,
  buyoutExistingCompany as buyoutExistingCompanyCore,
  ceoInjectPersonalCapital as ceoInjectPersonalCapitalCore,
  createInitialCompanyForCeo,
  executeStockAction,
  foundStartupCompany as foundStartupCompanyCore,
  hireBusinessConsultant,
  launchFlagshipProduct as launchFlagshipProductCore,
  launchPortfolioProduct,
  repayBankruptcyDebt,
  repayCorporateLoan,
  resolveCorporateDilemma,
  retirePortfolioProduct,
  runCeoStrategyAction,
  runCompanyMoraleActivity,
  runCorporateFinancialAudit,
  selectProductSupplier,
  sellCompanyOutright,
  sellOrCloseFacility,
  simulateCompanyYear,
  takeCompanyPublicIpo,
  updateCeoCompensation,
  updateProductControls,
  upgradeCompanyFacility,
  type CeoStrategyActionId,
  type CompanyActionOutcome,
  type FoundStartupInput,
  type LaunchProductInput,
} from './companyEngine';
import {
  appreciateBlackMarketMasterpieces,
  injectMutagenSerum as injectMutagenSerumCore,
  isBlackMarketUnlocked,
  isEligibleForCabal,
  joinTheDirectorate as joinTheDirectorateCore,
  performCabalAction as performCabalActionCore,
  resolveBlackMarketAuction as resolveBlackMarketAuctionCore,
  useBlackmailDossier as useBlackmailDossierCore,
  type CabalActionId,
} from './cabalBlackMarketEngine';
import {
  calculateMeritScholarshipPct,
  checkUniversityAdmission,
  clampGpa4,
  declareSecondaryMajor as declareSecondaryMajorCore,
  ELITE_ANALYTICAL_MAJORS,
  enrollInPostgrad as enrollInPostgradCore,
  enrollSemesterExchange as enrollSemesterExchangeCore,
  evaluateEntranceExam,
  evaluateHighSchoolPlacementExam as evaluateHighSchoolPlacementExamCore,
  generateAlumniContactsForGrad,
  getDiplomaHireProfile,
  getDiscountedAnnualTuitionUsd,
  getGeniusEliminatedOptionIndex,
  getNextOlympiadChallenge,
  getPassiveSmartGpaGain,
  getStudyQuizTierForLife,
  getStudySmartsMultiplier,
  performAcademicResearch as performAcademicResearchCore,
  performCampusActivity as performCampusActivityCore,
  performExtracurricularAction,
  pickStudyQuizQuestion,
  pickStudyQuizQuestions,
  requestAlumniHelp as requestAlumniHelpCore,
  resolveStudyAbroadVisaDecision,
  resolveStudyQuizOutcome as resolveStudyQuizOutcomeCore,
  skipSchoolGrade,
  submitLanguageCertExam as submitLanguageCertExamCore,
  submitOlympiadAnswer as submitOlympiadAnswerCore,
  submitPhdDefense as submitPhdDefenseCore,
  submitProfessionalLicenseExam as submitProfessionalLicenseExamCore,
  switchK12SchoolTier as switchK12SchoolTierCore,
  type CampusActivityId,
  type ExamSubmissionInput,
} from './educationEngine';
import {
  createInitialMutantState,
  getDestroyHumanityRequirements,
  pickGroundedMutantLifeEvent,
  processAnnualMutantTick,
  triggerDestroyHumanity,
} from './mutantEngine';
import { advanceGodYears } from './godhoodEngine';
import {
  createInitialPresidency,
  declareWar,
  escalateDefconBrinkmanship as escalateDefconBrinkmanshipCore,
  negotiatePeace,
  performDiplomaticAction as performDiplomaticActionCore,
  runPresidentialAction,
  simulatePresidencyYear,
  updatePresidentialPolicy,
  type DiplomaticActionId,
  type PoliticsActionOutcome,
  type PresidentialActionId,
} from './politicsEngine';
import {
  generateParentJobTitle,
  getAskMoneyAcceptanceChance,
  getMartialArtsDefenseBonus,
  getMartialArtsTournamentMeta,
  isFameCareerTrack,
  resolveMartialArtsTournamentOutcome,
  simulateAnnualInvestmentsWithCycle,
  syncAndGenerateRivals,
} from './systemsEngine';
import { processAnnualUniformedTick } from './uniformedEngine';
import {
  createPendingTrial,
  getRealEstatePriceMultiplier,
  tickExpansionYear,
} from './expansionEngine';
export * from '../data/livingEconomy';
export { getAssetCountryPricing } from '../data/assets';
export * from './bulletHellEngine';
export * from './expansionEngine';
export * from './minigames';
export { getMultiStageEventTriggerProbability } from './multiStageEventEngine';
export { isBlackMarketUnlocked, isEligibleForCabal } from './cabalBlackMarketEngine';
export type { CabalActionId } from './cabalBlackMarketEngine';
export type { DiplomaticActionId } from './politicsEngine';
export {
  calculateMeritScholarshipPct,
  checkUniversityAdmission,
  clampGpa4,
  ELITE_ANALYTICAL_MAJORS,
  evaluateEntranceExam,
  getDiplomaHireProfile,
  getDiscountedAnnualTuitionUsd,
  getGeniusEliminatedOptionIndex,
  getPassiveSmartGpaGain,
  getStudySmartsMultiplier,
  getUniGradeBand,
  gpa100To4Scale,
  MAX_YEARLY_EXTRACURRICULARS,
  skipSchoolGrade,
  type ExamSubmissionInput,
  type UniGradeBand,
} from './educationEngine';
export { INTELLIGENCE_MULTI_STAGE_EVENTS } from '../data/intelligenceEvents';
export {
  attemptContainmentBreakout,
  completeMutantAwakening,
  createInitialMutantState,
  destroyMutantCity,
  engageMilitaryWave,
  ensureMutantState,
  executeMutantCombatTurn,
  getDestroyHumanityRequirements,
  isMutantAwakened,
  performMutantSideGig,
  performSoulConsumption,
  pickGroundedMutantLifeEvent,
  processAnnualMutantTick,
  resolveDestroyHumanityBattle,
  resolveGeneticStabilizeMinigame,
  resolveMindInfiltrationMinigame,
  resolveSoulSiphonMinigame,
  startMutantCombat,
  triggerDestroyHumanity,
  type MutantActionResult,
  type MutantCombatMove,
} from './mutantEngine';
export {
  advanceGodYears,
  anointMortalChampion,
  ascendToGodhood,
  concludeAsWorldEnder,
  constructMegastructure,
  enterEternalSlumber,
  evaluateCivilizationEra,
  interactPantheonDemigod,
  performGodAction,
  resolveCosmicBattleOutcome,
  resurrectLovedOne,
  seedNewHumanity,
  setWorldLaw,
  type GodActionResult,
} from './godhoodEngine';
export {
  bailOutCrimes,
  coverAuditTracks,
  getCoverTracksCostUsd,
  getSiphonRangeForMode,
  MAX_YEARLY_NEPO_SIPHONS,
  rigCareerFastTrack,
  siphonTaxFunds,
  type NepoActionOutcome,
} from './nepoEngine';
export {
  applyLongevityBiohacking,
  canExecuteInsiderTrade,
  competeMartialArtsTournament,
  continueAsChild,
  executeInsiderTrade,
  generateParentJobTitle,
  getAskMoneyAcceptanceChance,
  getMartialArtsDefenseBonus,
  getMartialArtsSpecForCountry,
  getMartialArtsTournamentMeta,
  interactWithRival,
  isFameCareerTrack,
  joinCrimeSyndicate,
  launderDirtyCash,
  performFameAction,
  performSyndicateAction,
  resolveMartialArtsTournamentOutcome,
  trainMartialArts,
  type FameActionId,
  type MartialDivision,
  type MartialTournamentEligibility,
  type RivalActionId,
  type SyndicateActionId,
} from './systemsEngine';
export {
  canJoinMilitary,
  canJoinPolice,
  cleanseInspectionHeat,
  completeCommandPuzzle,
  enlistMilitaryService,
  hasHighLevelOfficerConnections,
  joinUniformedCareer,
  performUniformedAction,
  performUniformedPowerAbuse,
  processAnnualUniformedTick,
  requestUniformedPromotion,
  resignUniformedCareer,
  type UniformedActionResult,
} from './uniformedEngine';
import {
  acceptTournamentQualification,
  createDefaultMartialArtsProfile,
  declineTournamentInvitation,
  enrollMartialDiscipline,
  ensureMartialArtsProfile,
  getDisciplineSessionFeeUsd,
  getDisciplineTuitionUsd,
  getMartialTournamentGate,
  getPrimaryDisciplineForVisuals,
  MARTIAL_GUARD_COOLDOWN_MS,
  resolveMartialTournamentRun,
  tickMartialArtsYear,
  trainAndAcceptTournamentInvitation,
  trainMartialDiscipline,
  type MartialActionResult,
  type MartialTournamentGate,
  type TrainAndAcceptResult,
} from './martialArtsEngine';
export {
  acceptTournamentQualification,
  createDefaultMartialArtsProfile,
  declineTournamentInvitation,
  enrollMartialDiscipline,
  ensureMartialArtsProfile,
  getDisciplineSessionFeeUsd,
  getDisciplineTuitionUsd,
  getMartialTournamentGate,
  getPrimaryDisciplineForVisuals,
  MARTIAL_GUARD_COOLDOWN_MS,
  resolveMartialTournamentRun,
  tickMartialArtsYear,
  trainAndAcceptTournamentInvitation,
  trainMartialDiscipline,
  type MartialActionResult,
  type MartialTournamentGate,
  type TrainAndAcceptResult,
};
export {
  BASE_COMBAT_ATK,
  BASE_COMBAT_MAX_HP,
  BELT_PROMOTION_ATK_BONUS,
  BELT_PROMOTION_HP_BONUS,
  buildAllTournamentTiers,
  getMartialDisciplineSpec,
  getNextTournamentTier,
  getTournamentTierSpec,
  INTER_ROUND_HEAL_RATIO,
  MARTIAL_DISCIPLINE_MAP,
  MARTIAL_DISCIPLINES,
  MAX_ANNUAL_MA_TRAININGS,
  TOURNAMENT_TIER_ORDER,
  TOURNAMENT_TIERS,
  type MartialDisciplineSpec,
  type TournamentOpponentSpec,
  type TournamentTierSpec,
} from '../data/martialArts';
import {
  bumpAthleticism,
  createInitialSocialMediaState,
  processAnnualSportsAndSocialTick,
} from './sportsInfluencerEngine';
import {
  createUkRoyaltyState,
  getEffectivePopularity,
  isFamousCeo,
  isPopularityUnlocked,
  ROYAL_TITLE_LABELS,
} from './fameRoyaltyEngine';
import { retireWithPension } from './romanceRetirementEngine';
export {
  DATING_ACTIONS,
  DATING_CHANNELS,
  getCountryRetirementSpec,
  getWeddingTierCostUsd,
  MENTOR_HEIR_OUTCOMES,
  MURDER_METHODS,
  PERSONALITY_TRAIT_LABELS,
  RING_TIERS,
  WEDDING_TIERS,
  type CountryRetirementSpec,
  type DatingActionId,
  type DatingCandidate,
  type DatingChannelId,
  type MurderMethodId,
  type PersonalityTraitId,
  type RingTierId,
  type WeddingTierId,
} from '../data/romanceRetirement';
export {
  calculateEstateTaxPreview,
  completeWeddingAndPrenup,
  downsizeResidence,
  establishFamilyTrust,
  executeDivorceWithSettlement,
  generateDatingCandidates,
  isEligibleForMemoirs,
  mentorChosenHeir,
  performDatingAction,
  promoteToBestFriend,
  proposeMarriage,
  retireWithPension,
  startDatingCandidate,
  toggleSpouseStayAtHome,
  writeAndPublishMemoir,
  type RomanceRetirementResult,
} from './romanceRetirementEngine';
export {
  attemptMurderNpc,
  attemptMurderStranger,
  getHitmanFeeUsd,
  getMurderMethodCostUsd,
  type MurderActionResult,
} from './murderEngine';
export {
  ATHLETE_DISCIPLINES,
  ATHLETE_RANKS,
  CELEBRITY_BRANCHES,
  CELEBRITY_RANKS,
  createUkRoyaltyState,
  getEffectivePopularity,
  getPopularityTierLabel,
  isFamousCeo,
  isPopularityUnlocked,
  joinCelebrityCareer,
  joinProAthlete,
  performAthleteAction,
  performCelebrityAction,
  performFamousCeoAction,
  performRoyalDuty,
  ROYAL_TITLE_LABELS,
  type AthleteActionId,
  type CelebrityActionId,
  type FameRoyaltyActionResult,
  type FamousCeoActionId,
  type RoyalDutyActionId,
} from './fameRoyaltyEngine';
export {
  PRO_INJURIES,
  PRO_SPORT_IDS,
  PRO_SPORTS,
  SOCIAL_CATEGORIES,
  SOCIAL_PLATFORM_IDS,
  SOCIAL_PLATFORMS,
  SPONSORSHIP_POOL,
  VIRAL_TREND_TOPICS,
  type ProInjuryCatalogItem,
  type ProSportSpec,
  type SocialCategorySpec,
  type SocialPlatformSpec,
  type SportSkillSpec,
} from '../data/sportsInfluencer';
export {
  acceptScoutOffer,
  appealSocialBan,
  attemptOpenProTryout,
  becomeOfficialInfluencer,
  buildProAthleteFromOffer,
  bumpAthleticism,
  buySocialFollowers,
  createInitialSocialMediaState,
  BASKETBALL_TARGET_POINTS,
  computeBasketballGreenZoneHalfWidth,
  createLeagueMatchMinigameRequest,
  createScoutOfferForSport,
  createSocialAccount,
  evaluateHallOfFameInduction,
  generateSponsorshipOffers,
  getAthleticism,
  getLeagueForSportRank,
  getSocialMediaState,
  getSportDifficultyProfile,
  getSportLeagueDifficulty,
  handleSponsorshipOffer,
  hasProAthleteQualification,
  isInfluencerUnlockEligible,
  joinSchoolSportClub,
  launchInfluencerMerch,
  postSocialContent,
  practiceSchoolSportClub,
  processAnnualSportsAndSocialTick,
  recomputeSocialTotals,
  renewOrNegotiateContract,
  requestProTrade,
  resolveProSportId,
  resolveSportMinigameResult,
  retireProAthlete,
  takeProPed,
  trainProSkill,
  treatProInjury,
  type AnnualSportsSocialTickResult,
  type SportDifficultyProfile,
  type SportsInfluencerResult,
} from './sportsInfluencerEngine';

export const MAX_YEARLY_SCHOOL_ACTIONS = 3;
export const MAX_YEARLY_JOB_ACTIONS = 3;

export interface NewLifeConfig {
  name: string;
  gender: Gender;
  countryCode: string;
  cityName: LocalizedText;
  familyBackground: LifeClass;
  familyDynamic?: FamilyDynamicType;
  stats: Stats;
  race?: AvatarRaceId;
  skinTone?: SkinToneId;
  hairColor?: HairColorId;
  eyeColor?: EyeColorId;
  isMutant?: boolean;
  mutantArchetype?: MutantArchetype;
  isNepoBaby?: boolean;
  nepoRank?: NepoRankId;
  isUkRoyalty?: boolean;
  startingCashOverrideUsd?: number;
  startingKarmaOverride?: number;
}

export interface ActionResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
  icon?: ActionIconName;
  title?: LocalizedText;
  outcomeFeedback?: EventOutcomeFeedbackKind;
  missedGoodChance?: boolean;
  disappointmentKind?: DisappointmentPopupKind;
}

export interface AgeUpResult {
  life: LifeState;
  event: GameEvent | null;
  multiStageEvent?: ActiveMultiStageEventState | null;
  deltas: FloatingStatPill[];
  died: boolean;
  ambushCombat?: ActiveMutantCombatState | null;
  ambushBulletHellTier?: BulletHellTierNumber | null;
  triggerMutantAwakening?: boolean;
  triggerSanityStabilizeCrisis?: boolean;
  triggerAge18Milestone?: boolean;
  triggerKickedOutByParents?: boolean;
  corporateFiscalReport?: CorporateFiscalReport | null;
  corporateBankruptcySummary?: CorporateBankruptcySummary | null;
  corporateDilemma?: CorporateDilemmaEvent | null;
  pendingScoutOffer?: ScoutOfferData | null;
  pendingSportMinigame?: SportMinigameRequest | null;
  pendingHallOfFame?: HallOfFameInduction | null;
  pendingMartialInviteTier?: TournamentTierId | null;
  appearanceComplimentPopup?: ActionResultPopup | null;
  housingNoticePopup?: ActionResultPopup | null;
  parentDeaths?: ParentDeathEvent[];
  outcomeFeedback?: EventOutcomeFeedbackKind;
}

export {
  ALL_MULTI_STAGE_EVENTS,
  APPEARANCE_EVENTS,
  applyLooksScaledHappinessDelta,
  canBegParentsToStay,
  createActiveMultiStageEvent,
  createSchoolGymBullyEvent,
  detectEventOutcomeFeedback,
  DISAPPOINTMENT_POPUP_META,
  enforceModelAppearanceRequirement,
  FAMILY_LIFE_EVENTS,
  getActiveSchoolBand,
  getBegParentsToStayChance,
  getDisappointmentPopupMeta,
  getEventVisualTone,
  getInjuryTreatmentCostUsd,
  getLooksHappinessGainMultiplier,
  getMultiStageEventById,
  getSpecialEncounterTriggerProbability,
  hasHighMartialArtsForBullyEvent,
  hasLivingParentForEvents,
  isMiddleClassOrBelowHousehold,
  isMissedGoodChanceOutcome,
  isSpecialEncounterCategory,
  MAX_PARENT_RENT_YEARS,
  MIN_PARENT_RENT_YEARS,
  MODEL_CAREER_MIN_LOOKS,
  OPPORTUNITY_EVENTS,
  pickMultiStageEventForAge,
  pickOrdinaryMultiStageEventForAge,
  pickSpecialEncounterForAge,
  resolveDisappointmentKind,
  resolveMultiStageChoice,
  SCHOOL_GYM_BULLY_EVENT_ID,
  SCHOOL_LIFE_EVENTS,
  shouldTriggerSchoolGymBullyEvent,
  SPECIAL_ENCOUNTER_CATEGORIES,
  tickMedicalInjuriesAndCurses,
  treatMedicalInjury,
};

export function isModelScoutEligible(life: LifeState): boolean {
  if (!life.alive) return false;
  if (life.age <= 15) return false;
  if (life.stats.looks <= 70) return false;
  if (life.prisonYearsLeft > 0) return false;
  if (life.godhood?.active) return false;
  if (life.career?.trackId === 'model' && !life.career.retired) return false;
  return true;
}

export function enrollInModelCareer(life: LifeState): LifeState {
  const track = CAREER_TRACKS.find((t) => t.id === 'model');
  if (!track) return life;
  const entryLevel = track.levels[0];
  const localSalary = getCountrySalary(entryLevel, life.countryCode);
  const prev = life.career;
  return {
    ...life,
    formerCareers: prev && !prev.retired ? [...life.formerCareers, prev.title] : life.formerCareers,
    company: null,
    presidency: null,
    peakSalary: Math.max(life.peakSalary, localSalary),
    popularity: Math.max(life.popularity ?? 0, 14),
    popularityActedThisYear: true,
    storyFlags: {
      ...(life.storyFlags ?? {}),
      model_scout_accepted: true,
    },
    fame: {
      ...(life.fame ?? {
        level: 0,
        fans: 0,
        category: 'none',
        hasBrand: false,
        brandValuationUsd: 0,
        toursCompleted: 0,
      }),
      category: 'model',
      level: Math.max(life.fame?.level ?? 0, 12),
      fans: (life.fame?.fans ?? 0) + 12_000,
    },
    career: {
      trackId: 'model',
      title: entryLevel.title,
      levelIndex: 0,
      salary: localSalary,
      performance: 74,
      supervisorApproval: 76,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
      isCeo: false,
      isPresident: false,
    },
  };
}

function getCountry(code: string): CountryPreset {
  return COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
}

function randomPick<T>(arr: T[], rng = Math.random): T {
  return arr[Math.floor(rng() * arr.length)];
}

export function getLixiRangeUsd(lifeClass: LifeClass): { minUsd: number; maxUsd: number } {
  switch (lifeClass) {
    case 'poor':
      return { minUsd: 20, maxUsd: 40 }; // 500,000 - 1,000,000 VND
    case 'average':
      return { minUsd: 40, maxUsd: 80 }; // 1,000,000 - 2,000,000 VND
    case 'middle':
      return { minUsd: 80, maxUsd: 160 }; // 2,000,000 - 4,000,000 VND
    case 'wealthy':
      return { minUsd: 600, maxUsd: 2000 }; // 15,000,000 - 50,000,000 VND
    case 'elite':
      return { minUsd: 2000, maxUsd: 8000 }; // 50,000,000 - 200,000,000 VND
  }
}

export function getTuitionCoverageFraction(lifeClass: LifeClass): number {
  if (lifeClass === 'wealthy' || lifeClass === 'elite') return 1;
  if (lifeClass === 'middle') return 0.5;
  return 0;
}

export function generateParentFinances(
  bg: LifeClass,
  countryCode: string,
  rng = Math.random
): { annualIncome: number; netWorth: number } {
  const isVn = countryCode === 'VN';
  switch (bg) {
    case 'poor':
      return {
        annualIncome: isVn
          ? 2400 + Math.floor(rng() * 1800)
          : 22000 + Math.floor(rng() * 10000),
        netWorth: 2200 + Math.floor(rng() * 4800),
      };
    case 'average':
      return {
        annualIncome: isVn
          ? 7500 + Math.floor(rng() * 6500)
          : 48000 + Math.floor(rng() * 24000),
        netWorth: 26000 + Math.floor(rng() * 48000),
      };
    case 'middle':
      return {
        annualIncome: isVn
          ? 18000 + Math.floor(rng() * 16000)
          : 92000 + Math.floor(rng() * 48000),
        netWorth: 140_000 + Math.floor(rng() * 220_000),
      };
    case 'wealthy':
      return {
        annualIncome: isVn
          ? 85000 + Math.floor(rng() * 95000)
          : 280_000 + Math.floor(rng() * 340_000),
        netWorth: 1_800_000 + Math.floor(rng() * 4_200_000),
      };
    case 'elite':
      return {
        annualIncome: 1_800_000 + Math.floor(rng() * 4_500_000),
        netWorth: 110_000_000 + Math.floor(rng() * 320_000_000),
      };
  }
}

// ===================== ADMIN CREATOR LOCK & EXACT WEIGHTED ROLLERS =====================

export const ADMIN_CREATOR_CODE = 'hoangdainguloz69';

export function isValidAdminCreatorCode(input: string): boolean {
  return input.trim() === ADMIN_CREATOR_CODE;
}

/**
 * Exact 101-value Looks probability table (0..100, exact sum = 100.0%):
 * - 0..9   (5.0% total): strictly decreasing from 9 down to 0
 * - 10..29 (10.0% total): strictly decreasing from 10 to 29, P(10) < P(30)
 * - 30..49 (49.9% total): strictly decreasing from 30 to 49, P(49) > P(50)
 * - 50..69 (25.0% total): strictly decreasing from 50 to 69, P(69) > P(70)
 * - 70..99 (10.0% total): strictly decreasing from 70 to 99, P(99) > P(100)
 * - 100    (0.1% exact): rare pinnacle beauty
 */
export const LOOKS_WEIGHTS: readonly number[] = (() => {
  const weights: number[] = new Array<number>(101).fill(0);
  // 0..9: 10 terms, sum = 5.0%, linear increasing 0->9 (so strictly decreasing 9->0)
  for (let v = 0; v <= 9; v += 1) {
    weights[v] = 0.15 + (v / 9) * 0.7;
  }
  // 10..29: 20 terms, sum = 10.0%, linear decreasing 10->29 (0.80 down to 0.20)
  for (let v = 10; v <= 29; v += 1) {
    weights[v] = 0.8 - ((v - 10) / 19) * 0.6;
  }
  // 30..49: 20 terms, sum = 49.9%, linear decreasing 30->49 (3.00 down to 1.99)
  for (let v = 30; v <= 49; v += 1) {
    weights[v] = 3.0 - ((v - 30) / 19) * 1.01;
  }
  // 50..69: 20 terms, sum = 25.0%, linear decreasing 50->69 (1.90 down to 0.60)
  for (let v = 50; v <= 69; v += 1) {
    weights[v] = 1.9 - ((v - 50) / 19) * 1.3;
  }
  // 70..99: 30 terms, sum = 10.0%, linear decreasing 70->99 (0.54 down to 2/3 - 0.54)
  const w70 = 0.54;
  const w99 = 2 / 3 - w70;
  for (let v = 70; v <= 99; v += 1) {
    weights[v] = w70 - ((v - 70) / 29) * (w70 - w99);
  }
  // 100: exact 0.10%
  weights[100] = 0.1;
  return weights;
})();

export function rollRandomLooks(rng = Math.random): number {
  const total = LOOKS_WEIGHTS.reduce((acc, w) => acc + w, 0);
  let roll = Math.max(0, Math.min(0.999999999, rng())) * total;
  for (let v = 0; v <= 100; v += 1) {
    roll -= LOOKS_WEIGHTS[v];
    if (roll <= 0) return v;
  }
  return 100;
}

/**
 * Exact 101-value Smarts probability table (0..100, exact sum = 100.0%):
 * - 90..100 (3.0% total): strictly rarer as it approaches 100, with P(100) = 0.10%
 * - 71..89  (12.0% total): strictly decreasing 71 -> 89
 * - 30..70  (70.0% total): bell-curved around 45-55
 * - 10..29  (10.0% total): strictly decreasing 29 -> 10
 * - 0..9    (5.0% total): strictly decreasing 9 -> 0
 */
export const SMARTS_WEIGHTS: readonly number[] = (() => {
  const weights: number[] = new Array<number>(101).fill(0);
  // 0..9: 10 terms, sum = 5.0%, strictly decreasing 9 -> 0 (0.15 at 0 up to 0.85 at 9)
  for (let v = 0; v <= 9; v += 1) {
    weights[v] = 0.15 + (v / 9) * 0.7;
  }
  // 10..29: 20 terms, sum = 10.0%, strictly decreasing 29 -> 10 (0.20 at 10 up to 0.80 at 29)
  for (let v = 10; v <= 29; v += 1) {
    weights[v] = 0.2 + ((v - 10) / 19) * 0.6;
  }
  // 30..70: 41 terms, sum = 70.0%, bell-curved around 50
  const rawMid: number[] = [];
  let rawMidSum = 0;
  for (let v = 30; v <= 70; v += 1) {
    const dist = Math.abs(v - 50);
    const val = 2.4 - (dist / 20) * 1.35;
    rawMid.push(val);
    rawMidSum += val;
  }
  for (let v = 30; v <= 70; v += 1) {
    weights[v] = (rawMid[v - 30] / rawMidSum) * 70.0;
  }
  // 71..89: 19 terms, sum = 12.0%, strictly decreasing 71 -> 89
  const mean71_89 = 12.0 / 19;
  const halfSpan71_89 = 0.22;
  for (let v = 71; v <= 89; v += 1) {
    weights[v] =
      mean71_89 + halfSpan71_89 - ((v - 71) / 18) * (2 * halfSpan71_89);
  }
  // 90..100: 11 terms, sum = 3.0%, strictly decreasing 90 -> 100, with P(100) = 0.10%
  // 90..99: 10 terms summing to 2.90%, linear from 0.44 at 90 down to 0.14 at 99
  for (let v = 90; v <= 99; v += 1) {
    weights[v] = 0.44 - ((v - 90) / 9) * 0.3;
  }
  weights[100] = 0.1;
  return weights;
})();

export function rollRandomSmarts(rng = Math.random): number {
  const total = SMARTS_WEIGHTS.reduce((acc, w) => acc + w, 0);
  let roll = Math.max(0, Math.min(0.999999999, rng())) * total;
  for (let v = 0; v <= 100; v += 1) {
    roll -= SMARTS_WEIGHTS[v];
    if (roll <= 0) return v;
  }
  return 100;
}

export interface StartingOriginRoll {
  familyBackground: LifeClass;
  isNepoBaby: boolean;
  nepoRank?: NepoRankId;
  isUkRoyalty: boolean;
}

/**
 * Exact weighted random birthright & economic class roller:
 * 1) Rare Birthrights & Nepo Tiers checked first:
 *    - PM Nepo: 0.001% (0.00001)
 *    - UK Royalty (if UK): 0.01% (0.0001)
 *    - National / Cabinet Nepo: 0.05% (0.0005)
 *    - Provincial Nepo: 0.35% (0.0035)
 *    - Local Official Nepo (village/town): 2.0% (0.02)
 * 2) Standard Economic Classes (exact 100%):
 *    - Poor 20.0%, Average 50.0%, Middle 20.0%, Wealthy 8.5%, Elite 1.5%
 */
export function rollRandomStartingOrigin(
  countryCode: string,
  rng = Math.random
): StartingOriginRoll {
  const rareRoll = rng();
  let cursor = 0.00001; // 0.001% PM Nepo
  if (rareRoll < cursor) {
    return {
      familyBackground: 'elite',
      isNepoBaby: true,
      nepoRank: 'pm',
      isUkRoyalty: false,
    };
  }
  if (countryCode === 'UK') {
    cursor += 0.0001; // 0.01% UK Royalty
    if (rareRoll < cursor) {
      return {
        familyBackground: 'elite',
        isNepoBaby: false,
        isUkRoyalty: true,
      };
    }
  }
  cursor += 0.0005; // 0.05% National / Cabinet Nepo
  if (rareRoll < cursor) {
    return {
      familyBackground: 'elite',
      isNepoBaby: true,
      nepoRank: 'national',
      isUkRoyalty: false,
    };
  }
  cursor += 0.0035; // 0.35% Provincial Nepo
  if (rareRoll < cursor) {
    return {
      familyBackground: 'wealthy',
      isNepoBaby: true,
      nepoRank: 'province',
      isUkRoyalty: false,
    };
  }
  cursor += 0.02; // 2.0% Local Official Nepo (village / town)
  if (rareRoll < cursor) {
    return {
      familyBackground: 'middle',
      isNepoBaby: true,
      nepoRank: rng() < 0.5 ? 'village' : 'town',
      isUkRoyalty: false,
    };
  }

  // Standard Economic Class distribution (exact 100%)
  const classRoll = rng();
  const familyBackground: LifeClass =
    classRoll < 0.2
      ? 'poor'
      : classRoll < 0.7
      ? 'average'
      : classRoll < 0.9
      ? 'middle'
      : classRoll < 0.985
      ? 'wealthy'
      : 'elite';

  return {
    familyBackground,
    isNepoBaby: false,
    isUkRoyalty: false,
  };
}

/**
 * Exact weighted starting family dynamic roller:
 * - Standard: Loving 42%, Divorced 24%, Abusive 14%, Parentless 10%, Orphan 10%
 * - Royal / Nepo origins: Loving 52%, Divorced 30%, Abusive 18% (never Parentless/Orphan)
 */
export function rollRandomFamilyDynamic(
  options?: { isUkRoyalty?: boolean; isNepoBaby?: boolean },
  rng = Math.random
): FamilyDynamicType {
  const r = rng();
  if (options?.isUkRoyalty || options?.isNepoBaby) {
    if (r < 0.52) return 'loving';
    if (r < 0.82) return 'divorced';
    return 'abusive';
  }
  if (r < 0.42) return 'loving';
  if (r < 0.66) return 'divorced';
  if (r < 0.8) return 'abusive';
  if (r < 0.9) return 'parentless';
  return 'orphan';
}

export function buildRandomNewLifeConfig(
  rng = Math.random,
  overrides?: { countryCode?: string; gender?: Gender; name?: string }
): NewLifeConfig {
  const country = overrides?.countryCode
    ? getCountry(overrides.countryCode)
    : randomPick(COUNTRIES, rng);
  const genders: Gender[] = ['male', 'female', 'nonbinary'];
  const gender = overrides?.gender ?? randomPick(genders, rng);
  const origin = rollRandomStartingOrigin(country.code, rng);
  const familyDynamic = rollRandomFamilyDynamic(
    { isUkRoyalty: origin.isUkRoyalty, isNepoBaby: origin.isNepoBaby },
    rng
  );
  const cityName = randomPick(country.cities, rng);
  const name = overrides?.name?.trim() || generateRandomName(country, gender);

  const appearance = pickDefaultAppearanceForCountry(
    country.code,
    { isUkRoyalty: origin.isUkRoyalty },
    rng
  );

  return {
    name,
    gender,
    countryCode: country.code,
    cityName,
    familyBackground: familyDynamic === 'orphan' ? 'poor' : origin.familyBackground,
    familyDynamic,
    race: appearance.race,
    skinTone: appearance.skinTone,
    hairColor: appearance.hairColor,
    eyeColor: appearance.eyeColor,
    isMutant: false,
    isNepoBaby: origin.isNepoBaby,
    nepoRank: origin.nepoRank,
    isUkRoyalty: origin.isUkRoyalty,
    stats: {
      happiness: 52 + Math.floor(rng() * 34),
      health: 64 + Math.floor(rng() * 30),
      smarts: rollRandomSmarts(rng),
      looks: rollRandomLooks(rng),
    },
  };
}

export function createNewLife(config: NewLifeConfig, rng = Math.random): LifeState {
  const country = getCountry(config.countryCode);
  const isUkRoyalty = Boolean(config.isUkRoyalty && country.code === 'UK');
  const isNepoBaby = !isUkRoyalty && Boolean(config.isNepoBaby);
  const nepoRankId: NepoRankId = config.nepoRank ?? 'village';
  const nepoSpec = isNepoBaby ? getNepoRankSpec(nepoRankId) : null;

  // Enforce valid familyDynamic (Royalty / Nepo cannot be orphan or parentless)
  const rawDynamic: FamilyDynamicType = config.familyDynamic ?? 'loving';
  const familyDynamic: FamilyDynamicType =
    (isUkRoyalty || isNepoBaby) && (rawDynamic === 'orphan' || rawDynamic === 'parentless')
      ? 'loving'
      : rawDynamic;
  const isOrphan = familyDynamic === 'orphan';
  const isParentless = familyDynamic === 'parentless';
  const effectiveBackground: LifeClass = isUkRoyalty
    ? 'elite'
    : isOrphan
    ? 'poor'
    : config.familyBackground;

  const motherName = generateRandomName(country, 'female');
  const fatherName = generateRandomName(country, 'male');
  const momFin = generateParentFinances(effectiveBackground, country.code, rng);
  const dadFin = generateParentFinances(effectiveBackground, country.code, rng);
  const patronIsDad = rng() < 0.65;

  const motherId = makeId('p');
  const fatherId = makeId('p');
  const patronParentId = patronIsDad ? fatherId : motherId;

  let cosmeticSeed = 2166136261;
  const cosmeticKey = `${config.name}|${country.code}|${motherId}|${fatherId}`;
  for (let i = 0; i < cosmeticKey.length; i += 1) {
    cosmeticSeed ^= cosmeticKey.charCodeAt(i);
    cosmeticSeed = Math.imul(cosmeticSeed, 16777619) >>> 0;
  }
  const cosmeticRng = () => {
    cosmeticSeed = (Math.imul(cosmeticSeed, 1664525) + 1013904223) >>> 0;
    return cosmeticSeed / 0x100000000;
  };

  const defaultAppearance = pickDefaultAppearanceForCountry(
    country.code,
    { isUkRoyalty },
    cosmeticRng
  );
  const playerRace: AvatarRaceId = config.race ?? defaultAppearance.race;
  const playerSkinTone: SkinToneId = config.skinTone ?? defaultAppearance.skinTone;
  const playerHairColor: HairColorId = config.hairColor ?? defaultAppearance.hairColor;
  const playerEyeColor: EyeColorId = config.eyeColor ?? defaultAppearance.eyeColor;
  const motherSkinTone = pickRelatedSkinTone(playerSkinTone, playerRace, cosmeticRng);
  const fatherSkinTone = pickRelatedSkinTone(playerSkinTone, playerRace, cosmeticRng);
  const motherHairColor = pickRelatedHairColor(playerHairColor, playerRace, cosmeticRng);
  const fatherHairColor = pickRelatedHairColor(playerHairColor, playerRace, cosmeticRng);
  const motherEyeColor = pickRelatedEyeColor(playerEyeColor, playerRace, cosmeticRng);
  const fatherEyeColor = pickRelatedEyeColor(playerEyeColor, playerRace, cosmeticRng);

  const relationships: Person[] = [];

  if (!isOrphan && !isParentless) {
    const momRel =
      familyDynamic === 'loving'
        ? 82 + Math.floor(rng() * 14)
        : familyDynamic === 'divorced'
        ? 66 + Math.floor(rng() * 17)
        : 5 + Math.floor(rng() * 21);
    const dadRel =
      familyDynamic === 'loving'
        ? 80 + Math.floor(rng() * 16)
        : familyDynamic === 'divorced'
        ? 38 + Math.floor(rng() * 20)
        : 5 + Math.floor(rng() * 21);

    relationships.push(
      {
        id: motherId,
        name: motherName,
        role: 'mother',
        gender: 'female',
        age: 24 + Math.floor(rng() * 11),
        relationship: momRel,
        alive: true,
        race: playerRace,
        skinTone: motherSkinTone,
        hairColor: motherHairColor,
        eyeColor: motherEyeColor,
        jobTitle: generateParentJobTitle(
          effectiveBackground,
          nepoSpec && !patronIsDad ? nepoSpec.officialTitle : undefined,
          rng
        ),
        annualIncome:
          nepoSpec && !patronIsDad
            ? Math.max(momFin.annualIncome, nepoSpec.parentIncomeUsd)
            : momFin.annualIncome,
        netWorth:
          nepoSpec && !patronIsDad
            ? Math.max(momFin.netWorth, nepoSpec.parentNetWorthUsd)
            : momFin.netWorth,
        ...(nepoSpec && !patronIsDad
          ? { officialTitle: nepoSpec.officialTitle, officialRetired: false }
          : {}),
      },
      {
        id: fatherId,
        name: fatherName,
        role: 'father',
        gender: 'male',
        age: 25 + Math.floor(rng() * 12),
        relationship: dadRel,
        alive: true,
        race: playerRace,
        skinTone: fatherSkinTone,
        hairColor: fatherHairColor,
        eyeColor: fatherEyeColor,
        jobTitle: generateParentJobTitle(
          effectiveBackground,
          nepoSpec && patronIsDad ? nepoSpec.officialTitle : undefined,
          rng
        ),
        annualIncome:
          nepoSpec && patronIsDad
            ? Math.max(dadFin.annualIncome, nepoSpec.parentIncomeUsd)
            : dadFin.annualIncome,
        netWorth:
          nepoSpec && patronIsDad
            ? Math.max(dadFin.netWorth, nepoSpec.parentNetWorthUsd)
            : dadFin.netWorth,
        ...(nepoSpec && patronIsDad
          ? { officialTitle: nepoSpec.officialTitle, officialRetired: false }
          : {}),
      }
    );
  }

  // Optional sibling (never for orphan; 35% older guardian sibling for parentless; 55% for normal households)
  const siblingChance = isOrphan ? 0 : isParentless ? 0.35 : 0.55;
  if (rng() < siblingChance) {
    const sibGender: Gender = rng() < 0.5 ? 'male' : 'female';
    relationships.push({
      id: makeId('p'),
      name: generateRandomName(country, sibGender),
      role: 'sibling',
      gender: sibGender,
      age: isParentless ? 14 + Math.floor(rng() * 6) : 2 + Math.floor(rng() * 7),
      relationship: isParentless ? 74 + Math.floor(rng() * 18) : 62 + Math.floor(rng() * 25),
      alive: true,
      race: playerRace,
      skinTone: pickRelatedSkinTone(playerSkinTone, playerRace, cosmeticRng),
      hairColor: pickRelatedHairColor(playerHairColor, playerRace, cosmeticRng),
      eyeColor: pickRelatedEyeColor(playerEyeColor, playerRace, cosmeticRng),
    });
  }

  const royalInit = isUkRoyalty ? createUkRoyaltyState(fatherId, rng) : null;
  if (isUkRoyalty && royalInit) {
    const father = relationships.find((p) => p.id === fatherId);
    const mother = relationships.find((p) => p.id === motherId);
    if (father) {
      father.jobTitle = { en: 'His Majesty The King', vi: 'Đức Vua Vương quốc Anh' };
      father.annualIncome = 3_500_000;
      father.netWorth = Math.max(father.netWorth ?? 0, 850_000_000);
    }
    if (mother) {
      mother.jobTitle = { en: 'Her Majesty The Queen Consort', vi: 'Hoàng hậu Vương quốc Anh' };
      mother.annualIncome = 1_200_000;
      mother.netWorth = Math.max(mother.netWorth ?? 0, 220_000_000);
    }
  }

  const baseStartingCash =
    isUkRoyalty && royalInit
      ? royalInit.trustCashUsd
      : isOrphan
      ? 25
      : isParentless
      ? 120
      : effectiveBackground === 'elite'
      ? 15000
      : effectiveBackground === 'wealthy'
      ? 4500
      : effectiveBackground === 'middle'
      ? 1200
      : effectiveBackground === 'average'
      ? 350
      : 50;
  const startingCash =
    typeof config.startingCashOverrideUsd === 'number' &&
    Number.isFinite(config.startingCashOverrideUsd)
      ? Math.max(0, Math.round(config.startingCashOverrideUsd))
      : baseStartingCash;

  const bgLabel: LocalizedText = isUkRoyalty
    ? {
        en: 'the British Royal Family at Buckingham Palace',
        vi: 'Hoàng gia Vương quốc Anh tại Cung điện Buckingham',
      }
    : effectiveBackground === 'elite'
    ? { en: 'an ultra-wealthy elite dynasty', vi: 'một gia tộc thượng lưu trâm anh thế phiệt' }
    : effectiveBackground === 'wealthy'
    ? { en: 'an affluent, wealthy household', vi: 'một gia đình giàu có, sung túc' }
    : effectiveBackground === 'middle'
    ? { en: 'a comfortable middle-class family', vi: 'một gia đình trung lưu êm ấm' }
    : effectiveBackground === 'average'
    ? { en: 'a steady, ordinary family', vi: 'một gia đình bình thường giản dị' }
    : { en: 'a struggling, low-income household', vi: 'một gia đình nghèo khó chật vật mưu sinh' };

  const dynamicBirthSentence: LocalizedText =
    familyDynamic === 'loving'
      ? {
          en: 'Your parents greet your arrival with unconditional warmth and devotion.',
          vi: 'Bố mẹ đón bạn chào đời trong vòng tay yêu thương trọn vẹn và ấm áp.',
        }
      : familyDynamic === 'divorced'
      ? {
          en: 'Your parents split shortly after your birth, leaving you navigating two separate households.',
          vi: 'Bố mẹ ly hôn ngay từ những năm đầu đời, khiến bạn lớn lên giữa hai mái nhà chia rẽ.',
        }
      : familyDynamic === 'abusive'
      ? {
          en: 'Behind closed doors, bitter arguments and harsh tempers cast a heavy shadow over your childhood home.',
          vi: 'Sau cánh cửa nhà, những trận cãi vã gay gắt và sự khắc nghiệt phủ bóng nặng nề lên tuổi thơ của bạn.',
        }
      : familyDynamic === 'parentless'
      ? {
          en: 'Tragically left without parents from infancy, you are raised under the quiet care of distant relatives and community guardians.',
          vi: 'Sớm mất cả cha lẫn mẹ từ thuở lọt lòng, bạn lớn lên trong sự cưu mang âm thầm của họ hàng xa và những người xung quanh.',
        }
      : {
          en: 'Left at the gates of a municipal orphanage as a newborn, you begin life with no family of your own and only yourself to rely on.',
          vi: 'Được đặt trước cổng trại trẻ mồ côi từ khi mới lọt lòng, bạn bắt đầu cuộc đời không cha mẹ và sớm học cách tự đứng vững.',
        };

  const isMutant = Boolean(config.isMutant);
  const nepoBirthNote: LocalizedText | null = nepoSpec
    ? {
        en: ` Born as a Nepo Baby—your parent serves as ${nepoSpec.officialTitle.en}!`,
        vi: ` Bạn sinh ra ở vạch đích COCC—phụ huynh là ${nepoSpec.officialTitle.vi}!`,
      }
    : null;

  const baseBirthLeadEn = isOrphan
    ? `You were born in ${config.cityName.en}, ${country.name.en} and placed into a state orphanage.`
    : isParentless
    ? `You were born in ${config.cityName.en}, ${country.name.en} (${bgLabel.en}) without living parents.`
    : `You were born in ${config.cityName.en}, ${country.name.en} into ${bgLabel.en}.`;
  const baseBirthLeadVi = isOrphan
    ? `Bạn chào đời tại ${config.cityName.vi}, ${country.name.vi} và lớn lên tại trại trẻ mồ côi địa phương.`
    : isParentless
    ? `Bạn chào đời tại ${config.cityName.vi}, ${country.name.vi} (${bgLabel.vi}) nhưng không còn cha mẹ bên cạnh.`
    : `Bạn chào đời tại ${config.cityName.vi}, ${country.name.vi} trong ${bgLabel.vi}.`;

  const birthLog: LogEntry = {
    id: makeId('log'),
    age: 0,
    tone: 'milestone',
    icon: isMutant ? 'mutant' : isUkRoyalty ? 'royalCrown' : nepoSpec ? 'nepoCrown' : undefined,
    text: isMutant
      ? {
          en: `${baseBirthLeadEn} ${dynamicBirthSentence.en} A strange crimson glow flickered in your newborn eyes...${nepoBirthNote?.en ?? ''}`,
          vi: `${baseBirthLeadVi} ${dynamicBirthSentence.vi} Ánh sáng đỏ thẫm kỳ lạ khẽ lóe lên trong đôi mắt sơ sinh của bạn...${nepoBirthNote?.vi ?? ''}`,
        }
      : {
          en: `${baseBirthLeadEn} ${dynamicBirthSentence.en}${nepoBirthNote?.en ?? ''}`,
          vi: `${baseBirthLeadVi} ${dynamicBirthSentence.vi}${nepoBirthNote?.vi ?? ''}`,
        },
  };

  const happinessAdjust =
    familyDynamic === 'loving'
      ? 5
      : familyDynamic === 'abusive'
      ? -10
      : familyDynamic === 'orphan'
      ? -8
      : familyDynamic === 'parentless'
      ? -5
      : 0;
  const initialStress =
    familyDynamic === 'loving'
      ? 10
      : familyDynamic === 'divorced'
      ? 18
      : familyDynamic === 'parentless'
      ? 24
      : familyDynamic === 'orphan'
      ? 28
      : 34;

  const initialHousing = createDefaultHousingState(0);
  if (isOrphan || isParentless) {
    initialHousing.livingWithParents = false;
  }

  return {
    id: makeId('life'),
    name: config.name.trim() || generateRandomName(country, config.gender),
    gender: config.gender,
    countryCode: country.code,
    cityName: config.cityName,
    familyBackground: effectiveBackground,
    familyDynamic,
    isOrphan,
    appearanceRecentIds: {},
    intelligenceRecentIds: {},
    hasFullRideScholarship: false,
    skippedGradesCount: 0,
    race: playerRace,
    skinTone: playerSkinTone,
    hairColor: playerHairColor,
    eyeColor: playerEyeColor,
    age: 0,
    alive: true,
    causeOfDeath: null,
    stats: {
      happiness: clampStat(config.stats.happiness + happinessAdjust),
      health: clampStat(config.stats.health),
      smarts: clampStat(config.stats.smarts),
      looks: clampStat(config.stats.looks),
    },
    karma:
      typeof config.startingKarmaOverride === 'number' &&
      Number.isFinite(config.startingKarmaOverride)
        ? clampStat(config.startingKarmaOverride)
        : 60,
    isMutant,
    sanity: 100,
    isInsane: false,
    worldDestroyed: false,
    cash: startingCash,
    lastAnnualIncome: 0,
    lastAnnualExpenses: 0,
    peakSalary: 0,
    education: {
      stage: 'none',
      schoolName: null,
      major: null,
      uniYearsDone: 0,
      hasDegree: false,
      degreeMajor: null,
      gpa: 0,
      primaryGpa: null,
      middleSchoolGpa: null,
      highSchoolGpa: null,
      uniGpa: null,
      uniGraduationGpa: null,
      primaryHonorRoll: false,
      extracurricularScore: 0,
      extracurricularIds: [],
      universityId: null,
      universityTier: null,
      universityCountryCode: null,
      homeCountryCode: country.code,
      isStudyAbroad: false,
      meritScholarshipPct: null,
      hasFullRideScholarship: false,
      skippedGradesCount: 0,
      postGradVisaPending: false,
      entranceExamsByCountry: {},
      graduatedPoliceAcademy: false,
      popularity: 55,
      studentLoan: 0,
      schoolTier: isUkRoyalty ? 'boarding' : 'public',
      highSchoolExamTaken: false,
      highSchoolExamPassed: false,
      olympiadMedals: [],
      olympiadScholarshipBonusPct: 0,
      directAdmissionUnlocked: false,
      secondaryMajor: null,
      secondaryMajorKind: null,
      exchangeCountryCode: null,
      exchangeCompleted: false,
      academicProbation: false,
      cheatWarnings: 0,
      expelledFromUni: false,
      govStudentLoan: 0,
      privateStudentLoan: 0,
      activePostgrad: null,
      completedPostgrads: [],
      languageCerts: [],
      licenses: [],
      publicationsCount: 0,
      patentsCount: 0,
      annualPatentRoyaltyUsd: 0,
      academicPrestige: 0,
      sciencePrizeWon: false,
      alumniContacts: [],
      alumniReferralActive: false,
    },
    housing: initialHousing,
    career: null,
    company: null,
    presidency: null,
    nepo: nepoSpec
      ? ({
          isNepoBaby: true,
          rankId: nepoSpec.id,
          patronParentId,
          patronRetired: false,
          protectionActive: true,
          auditHeat: 0,
          totalSiphonedUsd: 0,
          yearlySiphonsUsed: 0,
        } satisfies NepoState)
      : null,
    popularity: royalInit ? royalInit.initialPopularity : nepoSpec && (nepoSpec.id === 'national' || nepoSpec.id === 'pm') ? 42 : 0,
    popularityActedThisYear: false,
    royalty: royalInit ? royalInit.royalty : null,
    seniorLife: null,
    proAthlete: null,
    celebrityCareer: null,
    athleticism: clampStat(Math.round(config.stats.health * 0.45 + 10)),
    schoolSportClub: null,
    athleticScholarshipActive: false,
    lastSportMinigameAge: -99,
    hallOfFame: null,
    socialMedia: createInitialSocialMediaState(),
    influencerUnlocked: false,
    formerCareers: [],
    relationships,
    assets: [],
    investments: INVESTMENT_CATALOG.map((inv) => ({
      id: inv.id,
      balance: 0,
      totalDeposited: 0,
      lastReturnPct: 0,
    })),
    logs: [birthLog],
    seenEventIds: [],
    storyFlags: {},
    prisonYearsLeft: 0,
    totalPrisonYears: 0,
    crimesCommitted: 0,
    viralMoments: 0,
    dirtyCashUsd: 0,
    generationNumber: 1,
    longevityBonusYears: 0,
    insiderFreezeYears: 0,
    marketCycle: 'sideways',
    syndicate: null,
    fame: {
      level: 0,
      fans: 0,
      category: 'none',
      hasBrand: false,
      brandValuationUsd: 0,
      toursCompleted: 0,
    },
    martialArts: null,
    martialArtsProfile: createDefaultMartialArtsProfile(),
    rivals: [],
    militaryService: { status: 'none', yearsServed: 0, performance: 70, completedAtAge: null },
    uniformed: null,
    mutant: isMutant
      ? createInitialMutantState(config.mutantArchetype ?? 'soul_reaper', rng)
      : null,
    stress: initialStress,
    isFugitive: false,
    criminalRecord: 'none',
    pendingTrial: null,
    prisonState: {
      inGang: false,
      gangName: null,
      yardWorkouts: 0,
      contrabandEarnedUsd: 0,
      escapeAttempts: 0,
    },
    intelligence: null,
    will: { mode: 'equal', chosenHeirId: null },
    softPower: {
      totalDonatedUsd: 0,
      philanthropyGrants: 0,
      lobbyingTaxCutYears: 0,
      lobbyingHeatShieldYears: 0,
      lobbyingGovContractYears: 0,
      megaprojects: [],
    },
    macroYearsLeft: 4,
    worldCrisis: null,
    cabal: null,
    blackMarket: {
      ownedMasterpieces: [],
      militaryPrototypeLevel: 0,
      blackmailDossiers: 0,
      mutagenSerums: 0,
      auctionsWon: 0,
    },
    medicalInjuries: [],
    scheduledStoryArcs: [],
    poltergeistCurseYears: 0,
    lastSpecialEncounterAge: -99,
    lastMultiStageEventAge: -99,
    schoolBullyTargetAge: 7 + Math.floor(rng() * 11),
    hasSeenSchoolBullyEvent: false,
    biographyEntries: [],
    history: [
      {
        age: 0,
        netWorth: startingCash,
        happiness: clampStat(config.stats.happiness),
        powerOrFame: isMutant ? 12 : 0,
      },
    ],
    actedThisYear: {},
    yearlySchoolActions: 0,
    yearlyJobActions: 0,
    yearlyActionCounts: {},
    personalCredibility: 60,
    totalPersonalDebt: 0,
    maxCreditLimit: 0,
    delinquentDebtYears: 0,
    mutantTrainingThisYear: false,
    serumAttempted: false,
    createdAtIso: new Date().toISOString(),
  };
}

export function applyStatDelta(
  life: LifeState,
  effects: StatDelta | undefined | null
): { next: LifeState; deltas: FloatingStatPill[]; snappedInsane?: boolean } {
  if (!effects) {
    return { next: life, deltas: [], snappedInsane: false };
  }
  const deltas: FloatingStatPill[] = [];
  const nextStats: Stats = { ...life.stats };

  (['happiness', 'health', 'smarts', 'looks'] as const).forEach((key) => {
    const val = effects[key];
    if (typeof val === 'number' && val !== 0) {
      const appliedVal =
        key === 'happiness' && val > 0
          ? applyLooksScaledHappinessDelta(nextStats.looks, val)
          : val;
      const prev = nextStats[key];
      const clamped = clampStat(prev + appliedVal);
      nextStats[key] = clamped;
      deltas.push({ id: makeId('d'), stat: key, delta: appliedVal });
    }
  });

  let nextCash = life.cash;
  if (typeof effects.cash === 'number' && effects.cash !== 0) {
    nextCash = Math.round(life.cash + effects.cash);
    deltas.push({ id: makeId('d'), stat: 'cash', delta: Math.round(effects.cash) });
  }

  let nextKarma = life.karma;
  if (typeof effects.karma === 'number' && effects.karma !== 0) {
    nextKarma = clampStat(life.karma + effects.karma);
  }

  let nextSanity = life.sanity;
  let nextInsane = life.isInsane;
  let snappedInsane = false;
  if (typeof effects.sanity === 'number' && effects.sanity !== 0) {
    nextSanity = clampStat(life.sanity + effects.sanity);
    if (life.isMutant) {
      deltas.push({ id: makeId('d'), stat: 'sanity', delta: effects.sanity });
      if (nextSanity <= 0 && !life.isInsane) {
        nextInsane = true;
        snappedInsane = true;
      }
    }
  }

  let nextStress = life.stress ?? 15;
  if (typeof effects.stress === 'number' && effects.stress !== 0) {
    nextStress = clampStat(nextStress + effects.stress);
    deltas.push({ id: makeId('d'), stat: 'stress', delta: effects.stress });
  }

  let nextMutant = life.mutant;
  if (life.isMutant && nextMutant) {
    let mutChanged = false;
    let nextPower = nextMutant.power;
    let nextThreat = nextMutant.threatLevel;
    if (typeof effects.power === 'number' && effects.power !== 0) {
      nextPower = Math.max(100, Math.round(nextPower + effects.power));
      deltas.push({ id: makeId('d'), stat: 'power', delta: Math.round(effects.power) });
      mutChanged = true;
    }
    if (typeof effects.threat === 'number' && effects.threat !== 0) {
      nextThreat = clampStat(nextThreat + effects.threat);
      deltas.push({ id: makeId('d'), stat: 'threat', delta: effects.threat });
      mutChanged = true;
    }
    if (mutChanged) {
      nextMutant = {
        ...nextMutant,
        power: nextPower,
        threatLevel: nextThreat,
      };
    }
  }

  const builtNext: LifeState = {
    ...life,
    stats: nextStats,
    cash: nextCash,
    karma: nextKarma,
    sanity: nextSanity,
    isInsane: nextInsane,
    stress: nextStress,
    mutant: nextMutant,
  };
  const modelCheck = enforceModelAppearanceRequirement(builtNext);
  const finalNext: LifeState =
    modelCheck.lostModelJob && modelCheck.message
      ? {
          ...modelCheck.life,
          logs: [
            ...modelCheck.life.logs,
            {
              id: makeId('log'),
              age: modelCheck.life.age,
              text: modelCheck.message,
              tone: 'negative',
              icon: 'modelScout',
            },
          ],
        }
      : modelCheck.life;

  return {
    next: finalNext,
    deltas,
    snappedInsane,
  };
}

function appendLog(
  life: LifeState,
  text: LocalizedText,
  tone: LogEntry['tone'] = 'neutral',
  ageOverride?: number,
  extra?: { icon?: LogEntry['icon']; amountUsd?: number }
): LifeState {
  const entry: LogEntry = {
    id: makeId('log'),
    age: ageOverride ?? life.age,
    text,
    tone,
    ...extra,
  };
  return {
    ...life,
    logs: [...life.logs, entry],
  };
}

export function ageUpOneYear(life: LifeState, rng = Math.random): AgeUpResult {
  if (!life.alive) {
    return { life, event: null, deltas: [], died: true };
  }

  // Immortal New God of the World sandbox bypasses mortal aging, taxes, and death
  if (life.godhood?.active) {
    const godStep = advanceGodYears(life, 1, rng);
    return {
      life: godStep.life,
      event: null,
      deltas: [],
      died: false,
    };
  }

  const gymActiveThisYear = Boolean(life.actedThisYear?.act_gym);
  const prevHousing = life.housing
    ? { ...life.housing }
    : createDefaultHousingState(life.age);
  const prevParentRentYears =
    typeof prevHousing.parentRentYearsRemaining === 'number' &&
    prevHousing.parentRentYearsRemaining > 0
      ? Math.round(prevHousing.parentRentYearsRemaining)
      : prevHousing.rentCoveredThisYearByParent
      ? 1
      : 0;
  const rentCoveredThisYear = prevParentRentYears > 0;
  let housingNoticePopup: ActionResultPopup | null = null;

  let next: LifeState = {
    ...life,
    age: life.age + 1,
    actedThisYear: {},
    yearlySchoolActions: 0,
    yearlyJobActions: 0,
    yearlyActionCounts: {},
    mutantTrainingThisYear: false,
    insiderFreezeYears: Math.max(0, (life.insiderFreezeYears ?? 0) - 1),
    stats: { ...life.stats },
    housing: {
      ...prevHousing,
      parentRentYearsRemaining: prevParentRentYears,
      rentCoveredThisYearByParent: rentCoveredThisYear,
    },
    education: {
      ...life.education,
      alumniContacts: (life.education.alumniContacts ?? []).map((c) => ({
        ...c,
        helpUsedThisYear: false,
      })),
    },
    nepo: life.nepo ? { ...life.nepo, yearlySiphonsUsed: 0 } : null,
    syndicate: life.syndicate ? { ...life.syndicate } : null,
    fame: life.fame
      ? { ...life.fame }
      : {
          level: 0,
          fans: 0,
          category: 'none',
          hasBrand: false,
          brandValuationUsd: 0,
          toursCompleted: 0,
        },
    martialArts: life.martialArts ? { ...life.martialArts } : null,
    martialArtsProfile: ensureMartialArtsProfile(life),
    rivals: (life.rivals ?? []).map((r) => ({ ...r })),
    relationships: life.relationships.map((p) => ({ ...p })),
    assets: life.assets.map((a) => ({ ...a })),
    investments: life.investments.map((i) => ({ ...i })),
    storyFlags: { ...(life.storyFlags ?? {}) },
  };

  const age = next.age;
  const country = getCountry(next.countryCode);
  const newLogs: LogEntry[] = [];

  const pushLog = (
    text: LocalizedText,
    tone: LogEntry['tone'] = 'neutral',
    extra?: {
      icon?: LogEntry['icon'];
      amountUsd?: number;
      expenseBreakdown?: LogEntry['expenseBreakdown'];
    }
  ) => {
    newLogs.push({ id: makeId('log'), age, text, tone, ...extra });
  };

  // 1. Prison sentence tick
  let inPrisonThisYear = false;
  if (next.prisonYearsLeft > 0) {
    inPrisonThisYear = true;
    next.prisonYearsLeft -= 1;
    next.totalPrisonYears += 1;
    next.stats.happiness = clampStat(next.stats.happiness - 6);
    next.stats.health = clampStat(next.stats.health - 3);
    if (next.isMutant) {
      next.sanity = clampStat(next.sanity - 10);
      if (next.sanity <= 0 && !next.isInsane) {
        next.isInsane = true;
        pushLog(
          {
            en: 'Locked behind bars, your mutant mind shattered completely—you have Gone Insane!',
            vi: 'Trong cảnh tù ngục, tâm trí dị nhân của bạn hoàn toàn sụp đổ—bạn đã Hóa Điên!',
          },
          'crime',
          { icon: 'sanity' }
        );
      }
    }
    if (next.prisonYearsLeft === 0) {
      pushLog(
        {
          en: 'You completed your prison sentence and stepped back out into society.',
          vi: 'Bạn đã chấp hành xong án phạt và được trả tự do trở lại xã hội.',
        },
        'milestone'
      );
    } else {
      pushLog(
        {
          en: `Served another year in prison (${next.prisonYearsLeft} year(s) remaining).`,
          vi: `Bạn trải qua thêm một năm trong trại giam (còn ${next.prisonYearsLeft} năm).`,
        },
        'crime'
      );
    }
  }

  // 2. Education milestones & Age 18 family gifts
  if (!inPrisonThisYear) {
    if (age === 6 && next.education.stage === 'none') {
      const school = randomPick(country.elementarySchools, rng);
      const initialPrimaryGpa = clampGpa4(2.2 + (next.stats.smarts / 100) * 1.1);
      next.education.stage = 'elementary';
      next.education.schoolName = school;
      next.education.primaryGpa = initialPrimaryGpa;
      next.education.gpa = Math.round(initialPrimaryGpa * 25);
      pushLog(
        {
          en: `Enrolled in Primary School at ${school.en}. Initial Primary GPA: ${initialPrimaryGpa.toFixed(2)}.`,
          vi: `Bạn chính thức nhập học bậc Tiểu học tại ${school.vi}. GPA Tiểu học khởi điểm: ${initialPrimaryGpa.toFixed(2)}.`,
        },
        'milestone',
        { icon: 'education' }
      );
    } else if (age === 11 && next.education.stage === 'elementary') {
      const finalPrimaryGpa = clampGpa4(
        next.education.primaryGpa ?? 2.2 + (next.stats.smarts / 100) * 1.1
      );
      next.education.primaryGpa = finalPrimaryGpa;
      if (finalPrimaryGpa >= 3.6) {
        next.education.primaryHonorRoll = true;
        next.stats.smarts = clampStat(next.stats.smarts + 4);
        next.stats.happiness = clampStat(
          next.stats.happiness + applyLooksScaledHappinessDelta(next.stats.looks, 5)
        );
        pushLog(
          {
            en: `Graduated Primary School with Elementary Honor Roll (GPA ${finalPrimaryGpa.toFixed(2)})! Smarts increased and selective Secondary School admission bonus unlocked.`,
            vi: `Tốt nghiệp Tiểu học với danh hiệu Học sinh Xuất sắc Tiểu học (GPA ${finalPrimaryGpa.toFixed(2)})! Trí tuệ tăng và mở khóa lợi thế tuyển sinh THCS chất lượng cao.`,
          },
          'milestone',
          { icon: 'education' }
        );
      }
      const k12Tier = next.education.schoolTier ?? 'public';
      const cc = (next.countryCode as 'VN' | 'US' | 'KR' | 'JP' | 'UK') || 'US';
      const hs =
        k12Tier !== 'public'
          ? K12_SCHOOL_TIERS[k12Tier].countryNames[cc]?.middle ?? randomPick(country.highSchools, rng)
          : randomPick(country.highSchools, rng);
      next.education.stage = 'high_school';
      next.education.schoolName = hs;
      next.education.middleSchoolGpa = clampGpa4(
        Math.min(
          3.45,
          2.35 + (finalPrimaryGpa - 2.35) * 0.45 + (next.stats.smarts / 100) * 0.55
        )
      );
      pushLog(
        {
          en: `Promoted to Secondary School at ${hs.en}. Extracurriculars and Academic Olympiads are now open.`,
          vi: `Bạn bước vào bậc Trung học Cơ sở tại ${hs.vi}. Hoạt động ngoại khóa và Kỳ thi Olympic Học thuật đã mở khóa.`,
        },
        'milestone',
        { icon: 'education' }
      );
    } else if (age === 15 && next.education.stage === 'high_school') {
      const k12Tier = next.education.schoolTier ?? 'public';
      const cc = (next.countryCode as 'VN' | 'US' | 'KR' | 'JP' | 'UK') || 'US';
      if (k12Tier !== 'public') {
        next.education.schoolName =
          K12_SCHOOL_TIERS[k12Tier].countryNames[cc]?.high ?? next.education.schoolName;
      }
      next.education.highSchoolGpa = clampGpa4(
        next.education.highSchoolGpa ?? next.education.middleSchoolGpa ?? 2.8
      );
      next.education.meritScholarshipPct = calculateMeritScholarshipPct(
        next.education,
        next.stats.smarts
      );
      pushLog(
        {
          en: `Entered High School with starting GPA ${next.education.highSchoolGpa.toFixed(2)}. University Merit Scholarship tracking is now active.`,
          vi: `Bạn bước vào bậc Trung học Phổ thông với GPA khởi điểm ${next.education.highSchoolGpa.toFixed(2)}. Hệ thống xét Học bổng Thành tích Đại học đã mở khóa.`,
        },
        'milestone',
        { icon: 'education' }
      );
    } else if (age === 18 && next.education.stage === 'high_school') {
      // Apply passive Smarts GPA boost for senior year before graduating
      const seniorPassiveGain = getPassiveSmartGpaGain(next.stats.smarts);
      if (seniorPassiveGain > 0) {
        next.education.highSchoolGpa = clampGpa4(
          (next.education.highSchoolGpa ?? 2.8) + seniorPassiveGain
        );
        next.education.gpa = clampStat(next.education.gpa + Math.round(seniorPassiveGain * 25));
      }
      next.education.stage = 'graduated';
      const qualifiesFullRide =
        Boolean(next.hasFullRideScholarship) ||
        Boolean(next.education.hasFullRideScholarship) ||
        (next.stats.smarts >= 85 && (next.education.highSchoolGpa ?? 0) >= 3.5);
      if (qualifiesFullRide) {
        next.hasFullRideScholarship = true;
        next.education.hasFullRideScholarship = true;
      }
      next.education.meritScholarshipPct = calculateMeritScholarshipPct(
        next.education,
        next.stats.smarts
      );
      pushLog(
        {
          en: `Graduated from ${next.education.schoolName?.en ?? 'High School'}! Sit for University Entrance Exams or apply to Study Abroad in Education.`,
          vi: `Bạn đã tốt nghiệp ${next.education.schoolName?.vi ?? 'Trung học Phổ thông'}! Hãy dự thi Kỳ thi Tuyển sinh Đại học hoặc đăng ký Du học tại mục Giáo dục.`,
        },
        'milestone',
        { icon: 'entranceExam' }
      );
      if (qualifiesFullRide) {
        pushLog(
          {
            en: 'Full-Ride Merit Scholarship Awarded! Your exceptional Intelligence (85+) and High School GPA earned 100% tuition coverage at any domestic university.',
            vi: 'Đạt Học bổng Toàn phần Danh dự! Trí tuệ xuất sắc (85+) cùng GPA Trung học ấn tượng giúp bạn được tài trợ 100% học phí đại học.',
          },
          'positive',
          { icon: 'academicProdigy' }
        );
      }
    } else if (next.education.stage === 'university') {
      const majorDef = MAJORS.find((m) => m.id === next.education.major);
      next.education.uniYearsDone += 1;
      next.stats.smarts = clampStat(
        next.stats.smarts + (next.education.secondaryMajorKind === 'double' ? 3 : 2)
      );
      const passiveUniGain = getPassiveSmartGpaGain(next.stats.smarts);
      const uniGpaDrift =
        (passiveUniGain > 0
          ? passiveUniGain
          : next.stats.smarts < 40
          ? -0.06
          : 0) - (next.education.secondaryMajorKind === 'double' ? 0.02 : 0);
      next.education.uniGpa = clampGpa4((next.education.uniGpa ?? 2.85) + uniGpaDrift);
      if (passiveUniGain > 0) {
        next.education.gpa = clampStat(next.education.gpa + Math.round(passiveUniGain * 25));
        pushLog(
          {
            en: `Sharp analytical grasp passively lifted your University GPA by +${passiveUniGain.toFixed(2)} (to ${next.education.uniGpa.toFixed(2)}).`,
            vi: `Tư duy sắc bén giúp GPA Đại học của bạn tự động tăng thêm +${passiveUniGain.toFixed(2)} (lên ${next.education.uniGpa.toFixed(2)}).`,
          },
          'positive',
          { icon: 'academicProdigy' }
        );
      }

      if ((next.education.uniGpa ?? 2.85) < 2.0 && next.education.uniYearsDone < 4) {
        if (next.education.academicProbation && (next.education.uniGpa ?? 2.85) < 1.5) {
          next.education.expelledFromUni = true;
          next.education.stage = 'graduated';
          next.education.hasDegree = false;
          next.education.major = null;
          next.education.secondaryMajor = null;
          next.education.secondaryMajorKind = null;
          pushLog(
            {
              en: 'Dismissed from University due to sustained GPA below 1.50 while on Academic Probation!',
              vi: 'Bị buộc thôi học Đại học do GPA dưới 1.50 kéo dài trong thời gian Cảnh cáo Học vụ!',
            },
            'negative',
            { icon: 'cheatExam' }
          );
        } else {
          next.education.academicProbation = true;
          pushLog(
            {
              en: 'Academic Probation Warning: University GPA fell below 2.00—study harder to avoid dismissal!',
              vi: 'Cảnh cáo Học vụ: GPA Đại học xuống dưới 2.00—hãy học tập chăm chỉ để tránh bị buộc thôi học!',
            },
            'negative',
            { icon: 'education' }
          );
        }
      } else if ((next.education.uniGpa ?? 2.85) >= 2.2) {
        next.education.academicProbation = false;
      }

      if (next.education.stage === 'university' && next.education.uniYearsDone >= 4 && majorDef) {
        const gradGpa = clampGpa4(next.education.uniGpa ?? 2.85);
        const gradUni = next.education.universityId
          ? getUniversityById(next.education.universityId)
          : null;
        const gradSchoolName = next.education.schoolName ?? { en: 'University', vi: 'Đại học' };
        next.education.stage = 'graduated';
        next.education.hasDegree = true;
        next.education.degreeMajor = majorDef.id;
        next.education.uniGraduationGpa = gradGpa;
        next.education.alumniContacts = generateAlumniContactsForGrad(next, gradSchoolName, rng);
        if (gradUni?.isPoliceAcademy) {
          next.education.graduatedPoliceAcademy = true;
        }
        next.stats.happiness = clampStat(
          next.stats.happiness + applyLooksScaledHappinessDelta(next.stats.looks, 10)
        );
        const tierLabel = next.education.universityTier
          ? TIER_LABELS[next.education.universityTier]
          : TIER_LABELS.mid;
        const doubleSpec =
          next.education.secondaryMajorKind === 'double' && next.education.secondaryMajor
            ? MAJORS.find((m) => m.id === next.education.secondaryMajor)
            : null;
        pushLog(
          {
            en: `Graduated from ${gradSchoolName.en} (${tierLabel.en}) in ${majorDef.name.en}${
              doubleSpec ? ` & ${doubleSpec.name.en}` : ''
            } with GPA ${gradGpa.toFixed(2)}!${
              gradUni?.isPoliceAcademy ? ' Police Officer Commission is now UNLOCKED!' : ''
            }`,
            vi: `Tốt nghiệp ${gradSchoolName.vi} (${tierLabel.vi}) ngành ${majorDef.name.vi}${
              doubleSpec ? ` & ${doubleSpec.name.vi}` : ''
            } với GPA ${gradGpa.toFixed(2)}!${
              gradUni?.isPoliceAcademy ? ' Đã MỞ KHÓA sự nghiệp Sĩ quan Công an!' : ''
            }`,
          },
          'milestone',
          { icon: gradUni?.isPoliceAcademy ? 'policeAcademy' : 'education' }
        );
        if (next.education.isStudyAbroad) {
          next.education.postGradVisaPending = true;
          pushLog(
            {
              en: 'Post-Grad Work Visa ready! Open School to choose whether to stay abroad or return home.',
              vi: 'Đã hoàn tất Du học! Vào mục Học vấn để chọn Ở lại làm việc (Visa) hoặc Trở về quê hương.',
            },
            'milestone',
            { icon: 'studyAbroad' }
          );
        }
      }
    }

    // K-12 Annual Passive Intelligence GPA Gain, Tier GPA Bonus & Boarding Tuition Check (ages 6-17)
    if (
      age >= 6 &&
      age <= 17 &&
      (next.education.stage === 'elementary' || next.education.stage === 'high_school')
    ) {
      // Do not apply passive K-12 gain on the initial enrollment / transition milestone years (age 6, 11, 12) where initial stage GPA was just calibrated
      const isTransitionMilestoneYear = age === 6 || age === 11 || age === 12;
      const passiveK12Gain = isTransitionMilestoneYear
        ? 0
        : getPassiveSmartGpaGain(next.stats.smarts);
      if (passiveK12Gain > 0) {
        const scaled100Pts = Math.round(passiveK12Gain * 25);
        next.education.gpa = clampStat(next.education.gpa + scaled100Pts);
        let updatedGpaValue = 3.0;
        if (age <= 10 || next.education.stage === 'elementary') {
          next.education.primaryGpa = clampGpa4(
            (next.education.primaryGpa ?? 2.75) + passiveK12Gain
          );
          updatedGpaValue = next.education.primaryGpa;
        } else if (age <= 14) {
          next.education.middleSchoolGpa = clampGpa4(
            (next.education.middleSchoolGpa ?? 2.8) + passiveK12Gain
          );
          updatedGpaValue = next.education.middleSchoolGpa;
        } else {
          next.education.highSchoolGpa = clampGpa4(
            (next.education.highSchoolGpa ?? 2.8) + passiveK12Gain
          );
          updatedGpaValue = next.education.highSchoolGpa;
          next.education.meritScholarshipPct = calculateMeritScholarshipPct(
            next.education,
            next.stats.smarts
          );
        }
        pushLog(
          {
            en: `High intelligence passively boosted your school GPA by +${passiveK12Gain.toFixed(2)} (+${scaled100Pts} grade pts, now ${updatedGpaValue.toFixed(2)}).`,
            vi: `Trí tuệ vượt trội tự động nâng GPA học tập thêm +${passiveK12Gain.toFixed(2)} (+${scaled100Pts} điểm học lực, hiện đạt ${updatedGpaValue.toFixed(2)}).`,
          },
          'positive',
          { icon: 'academicProdigy' }
        );
      }

      const k12Tier = next.education.schoolTier ?? 'public';
      const tierSpec = K12_SCHOOL_TIERS[k12Tier];
      if (age >= 7 && tierSpec.gpaGainBonus > 0) {
        if (age <= 10 || next.education.stage === 'elementary') {
          next.education.primaryGpa = clampGpa4(
            (next.education.primaryGpa ?? 2.75) + tierSpec.gpaGainBonus
          );
        } else if (age <= 14) {
          next.education.middleSchoolGpa = clampGpa4(
            (next.education.middleSchoolGpa ?? 2.8) + tierSpec.gpaGainBonus
          );
        } else {
          next.education.highSchoolGpa = clampGpa4(
            (next.education.highSchoolGpa ?? 2.8) + tierSpec.gpaGainBonus
          );
          next.education.meritScholarshipPct = calculateMeritScholarshipPct(
            next.education,
            next.stats.smarts
          );
        }
      }
      if (k12Tier === 'boarding') {
        const cc = (next.countryCode as 'VN' | 'US' | 'KR' | 'JP' | 'UK') || 'US';
        const familySponsored =
          next.familyBackground === 'elite' || next.familyBackground === 'wealthy';
        const annualBoardingFee = familySponsored
          ? 0
          : tierSpec.annualTuitionByCountry[cc] ?? 0;
        if (annualBoardingFee > 0) {
          if (next.cash >= annualBoardingFee) {
            next.cash -= annualBoardingFee;
            pushLog(
              {
                en: 'Paid annual International Boarding School tuition.',
                vi: 'Đã thanh toán học phí năm tại Trường Nội trú Quốc tế.',
              },
              'neutral',
              { icon: 'boardingSchool', amountUsd: -annualBoardingFee }
            );
          } else {
            next.education.schoolTier = 'public';
            next.education.schoolName =
              K12_SCHOOL_TIERS.public.countryNames[cc]?.[age <= 14 ? 'middle' : 'high'] ??
              next.education.schoolName;
            pushLog(
              {
                en: 'Transferred back to Public School due to insufficient cash for boarding tuition.',
                vi: 'Chuyển về Trường Công lập do không đủ chi phí học phí Nội trú Quốc tế.',
              },
              'negative',
              { icon: 'education' }
            );
          }
        }
      }
    }

    // Postgraduate Annual Progression & Ph.D. Defense Trigger
    if (next.education.activePostgrad && !next.education.activePostgrad.readyForDefense) {
      const pg = next.education.activePostgrad;
      const spec = POSTGRAD_PROGRAMS.find((p) => p.id === pg.programId);
      const nextDone = pg.yearsDone + 1;
      next.stats.smarts = clampStat(next.stats.smarts + 2);
      next.education.academicPrestige = clampStat(
        (next.education.academicPrestige ?? 0) + 4
      );
      if (nextDone >= pg.durationYears) {
        if (pg.programId === 'phd') {
          next.education.activePostgrad = {
            ...pg,
            yearsDone: nextDone,
            readyForDefense: true,
          };
          pushLog(
            {
              en: 'Ph.D. coursework & dissertation completed! Open Education to face the 3-Professor Dissertation Defense!',
              vi: 'Đã hoàn tất luận án Tiến sĩ! Vào mục Học vấn để bước vào Hội đồng Bảo vệ Luận án 3 Giáo sư!',
            },
            'milestone',
            { icon: 'phdDefense' }
          );
        } else {
          const completed = Array.from(
            new Set([...(next.education.completedPostgrads ?? []), pg.programId])
          );
          next.education.activePostgrad = null;
          next.education.completedPostgrads = completed;
          next.stats.smarts = clampStat(next.stats.smarts + 5);
          next.stats.happiness = clampStat(
            next.stats.happiness + applyLooksScaledHappinessDelta(next.stats.looks, 10)
          );
          next.education.alumniContacts = generateAlumniContactsForGrad(
            next,
            spec?.name ?? { en: 'Graduate School', vi: 'Viện Sau Đại học' },
            rng
          );
          pushLog(
            {
              en: `Graduated with ${spec?.name.en ?? pg.programId}! Career salary & promotion perks unlocked!`,
              vi: `Tốt nghiệp xuất sắc ${spec?.name.vi ?? pg.programId}! Đã kích hoạt ưu thế lương & thăng tiến mới!`,
            },
            'milestone',
            { icon: spec?.icon ?? 'postgrad' }
          );
        }
      } else {
        next.education.activePostgrad = { ...pg, yearsDone: nextDone };
      }
    }

    // Childhood Family Dynamic Annual Effects (Ages 1-17)
    if (age >= 1 && age <= 17) {
      const dyn = next.familyDynamic ?? (next.isOrphan ? 'orphan' : 'loving');
      if (dyn === 'loving') {
        next.stats.happiness = clampStat(
          next.stats.happiness + applyLooksScaledHappinessDelta(next.stats.looks, 2)
        );
        next.stress = clampStat((next.stress ?? 15) - 2);
      } else if (dyn === 'divorced') {
        next.stress = clampStat((next.stress ?? 15) + 2);
      } else if (dyn === 'abusive') {
        next.stats.happiness = clampStat(next.stats.happiness - 4);
        next.stress = clampStat((next.stress ?? 15) + 5);
      } else if (dyn === 'orphan') {
        next.stats.happiness = clampStat(next.stats.happiness - 3);
        next.stress = clampStat((next.stress ?? 15) + 3);
      }
    }

    // Age 18 family milestone gifts (or Emancipation Stipend for Orphan / Parentless)
    if (age === 18) {
      const dyn = next.familyDynamic ?? (next.isOrphan ? 'orphan' : 'loving');
      const hasLivingParentsAt18 = next.relationships.some(
        (p) => (p.role === 'mother' || p.role === 'father') && p.alive
      );
      if (dyn === 'orphan' || dyn === 'parentless' || !hasLivingParentsAt18) {
        const emancipationStipendUsd = 600;
        next.cash += emancipationStipendUsd;
        if (next.housing) {
          next.housing.livingWithParents = false;
        }
        pushLog(
          dyn === 'orphan'
            ? {
                en: 'Aged out of the orphanage at 18 and received a modest state emancipation stipend to start life on your own.',
                vi: 'Tròn 18 tuổi rời khỏi trại trẻ mồ côi và nhận khoản trợ cấp tự lập ban đầu để bước vào đời.',
              }
            : {
                en: 'Turned 18 without parents to lean on—you received a modest community independence stipend to help arrange your own housing.',
                vi: 'Tròn 18 tuổi không có cha mẹ nương tựa—bạn nhận khoản hỗ trợ cộng đồng nhỏ để bắt đầu tự lập chỗ ở.',
              },
          'milestone',
          { icon: 'gift', amountUsd: emancipationStipendUsd }
        );
      } else {
        const age18Gift =
          next.familyBackground === 'elite'
            ? 25000
            : next.familyBackground === 'wealthy'
            ? 8000
            : next.familyBackground === 'middle'
            ? 2000
            : 0;
        const effectiveGift = dyn === 'abusive' ? 0 : age18Gift;
        if (effectiveGift > 0) {
          next.cash += effectiveGift;
          next.stats.happiness = clampStat(
            next.stats.happiness + applyLooksScaledHappinessDelta(next.stats.looks, 6)
          );
          pushLog(
            {
              en: 'Coming-of-age family starter gift received!',
              vi: 'Nhận quà mừng trưởng thành từ gia đình!',
            },
            'positive',
            { icon: 'gift', amountUsd: effectiveGift }
          );
        }
      }
    }

    if ((age === 26 || age === 35) && next.familyBackground === 'elite') {
      const trustUsd = age === 26 ? 15000 : 30000;
      next.cash += trustUsd;
      pushLog(
        {
          en: 'Received an Elite family dynasty dividend!',
          vi: 'Nhận cổ tức quỹ tín thác gia tộc Thượng lưu!',
        },
        'positive',
        { icon: 'gift', amountUsd: trustUsd }
      );
    }
  }

  // 2b. Vietnam Tết Lucky Money (Lì Xì) — Ages 1 through 18
  if (next.countryCode === 'VN' && age >= 1 && age <= 18 && !inPrisonThisYear) {
    const dyn = next.familyDynamic ?? (next.isOrphan ? 'orphan' : 'loving');
    const range =
      dyn === 'orphan' || dyn === 'parentless'
        ? { minUsd: 15, maxUsd: 25 }
        : getLixiRangeUsd(next.familyBackground);
    const lixiUsd =
      range.minUsd + Math.floor(rng() * (range.maxUsd - range.minUsd + 1));
    next.cash += lixiUsd;
    next.stats.happiness = clampStat(
      next.stats.happiness + applyLooksScaledHappinessDelta(next.stats.looks, 2)
    );
    pushLog(
      dyn === 'orphan'
        ? {
            en: 'Received a warm community Tết Lucky Money (Lì Xì) envelope at the orphanage!',
            vi: 'Nhận phong bao Lì Xì Tết từ các nhà hảo tâm ghé thăm trại trẻ!',
          }
        : {
            en: 'Received annual Tết Lucky Money (Lì Xì)!',
            vi: 'Nhận Lì Xì Tết đầu năm may mắn!',
          },
      'positive',
      { icon: 'lixi', amountUsd: lixiUsd }
    );
  }

  // 3. Income, Career, Company & Presidency Simulation
  let grossEarnedIncome = 0;
  let otherIncome = 0;
  let ageUpCorporateFiscalReport: CorporateFiscalReport | null = null;
  let ageUpCorporateBankruptcy: CorporateBankruptcySummary | null = null;
  let ageUpCorporateDilemma: CorporateDilemmaEvent | null = null;
  if (next.career && !inPrisonThisYear) {
    if (next.career.retired) {
      grossEarnedIncome += next.career.pension;
    } else {
      grossEarnedIncome += next.career.salary;
      const isAnalyticalTrack = [
        'software',
        'cybersecurity',
        'gamedev',
        'data_scientist',
        'doctor',
        'lawyer',
        'finance',
        'education',
        'biotech',
        'quantum_physicist',
        'engineer',
        'professor',
      ].includes(next.career.trackId);
      const basePerfGain = rng() < 0.65 ? 3 : -2;
      let adjustedPerfGain = basePerfGain;
      if (basePerfGain > 0 && isAnalyticalTrack) {
        if (next.stats.smarts >= 90) {
          adjustedPerfGain = Math.round(basePerfGain * 1.4);
        } else if (next.stats.smarts > 70) {
          adjustedPerfGain = Math.round(basePerfGain * 1.25);
        } else if (next.stats.smarts < 30) {
          adjustedPerfGain = Math.max(1, Math.round(basePerfGain * 0.7));
        }
      }
      next.career = {
        ...next.career,
        yearsInJob: next.career.yearsInJob + 1,
        performance: clampStat(next.career.performance + adjustedPerfGain),
      };
      if (next.career.salary > next.peakSalary) {
        next.peakSalary = next.career.salary;
      }

      // Balanced Genius Trade-Off: Overthinking / Perfectionism Stress (+2 to +3/yr) in high-pressure white-collar/CEO roles
      if (next.stats.smarts >= 90 && (isAnalyticalTrack || next.career.isCeo)) {
        next.stress = clampStat((next.stress ?? 15) + (next.career.isCeo ? 3 : 2));
      }

      let corporateFiscalReportLocal: CorporateFiscalReport | null = null;
      let corporateBankruptcyLocal: CorporateBankruptcySummary | null = null;
      let corporateDilemmaLocal: CorporateDilemmaEvent | null = null;

      if (next.career.isCeo && next.company) {
        const sim = simulateCompanyYear(next, rng);
        next.company = sim.company;
        corporateFiscalReportLocal = sim.fiscalReport;
        corporateBankruptcyLocal = sim.bankruptcySummary;
        corporateDilemmaLocal = sim.corporateDilemma;
        for (const entry of sim.logs) {
          pushLog(entry.text, entry.tone, {
            icon: entry.icon,
            amountUsd: entry.amountUsd,
          });
        }
        grossEarnedIncome += sim.personalBonusUsd;
        otherIncome += sim.personalDividendUsd;
        if (sim.bankruptcySummary) {
          const bk = sim.bankruptcySummary;
          next.cash -= bk.personalCashSeizedUsd;
          next.bankruptcyDebtUsd = (next.bankruptcyDebtUsd ?? 0) + bk.unpaidDebtCarriedUsd;
          next.personalCredibility = 0;
          next.businessBanUntilAge = Math.max(next.businessBanUntilAge ?? 0, bk.banUntilAge);
          next.lastBankruptcy = bk;
          next.popularity = clampStat((next.popularity ?? 0) - bk.popularityDrop);
          next.stress = clampStat(next.stress + 30);
          next.stats.happiness = clampStat(next.stats.happiness - 24);
          if (bk.divorced) {
            next.relationships = next.relationships.map((r) =>
              r.role === 'spouse' && r.alive ? { ...r, role: 'friend', relationship: Math.max(10, r.relationship - 35) } : r
            );
            pushLog(
              {
                en: 'The financial collapse strained your marriage beyond repair—your spouse filed for divorce.',
                vi: 'Cú sốc phá sản khiến hôn nhân rạn nứt không thể cứu vãn—vợ/chồng bạn đã đệ đơn ly hôn.',
              },
              'negative',
              { icon: 'bankruptcyAlert' }
            );
          }
        }
        if (sim.oustedOrBankrupt) {
          next.formerCareers = [...next.formerCareers, next.career.title];
          next.career = null;
          next.stats.happiness = clampStat(next.stats.happiness - 18);
        }
      }
      if (corporateFiscalReportLocal) {
        ageUpCorporateFiscalReport = corporateFiscalReportLocal;
      }
      if (corporateBankruptcyLocal) {
        ageUpCorporateBankruptcy = corporateBankruptcyLocal;
      }
      if (corporateDilemmaLocal) {
        ageUpCorporateDilemma = corporateDilemmaLocal;
      }

      if (next.career?.isPresident && next.presidency) {
        const pSim = simulatePresidencyYear(next, rng);
        next.presidency = pSim.presidency;
        for (const entry of pSim.logs) {
          pushLog(entry.text, entry.tone, {
            icon: entry.icon,
            amountUsd: entry.amountUsd,
          });
        }
        if (pSim.healthDelta !== 0) {
          next.stats.health = clampStat(next.stats.health + pSim.healthDelta);
        }
        if (pSim.diedCause) {
          next.causeOfDeath = pSim.diedCause;
        }
        if (pSim.ousted) {
          next.formerCareers = [...next.formerCareers, next.career.title];
          next.career = null;
          if (pSim.imprisonedYears > 0) {
            next.prisonYearsLeft += pSim.imprisonedYears;
            next.crimesCommitted += 1;
          }
          next.stats.happiness = clampStat(next.stats.happiness - 20);
        }
      }

      // Chance to meet a new coworker organically
      const coworkerCount = next.relationships.filter(
        (r) => r.role === 'coworker' && r.alive
      ).length;
      if (!next.career?.isPartTime && coworkerCount < 2 && rng() < 0.25) {
        const cGender: Gender = rng() < 0.5 ? 'female' : 'male';
        const cName = generateRandomName(country, cGender);
        next.relationships.push({
          id: makeId('p'),
          name: cName,
          role: 'coworker',
          gender: cGender,
          age: Math.max(20, age + Math.floor(rng() * 7) - 3),
          relationship: 55 + Math.floor(rng() * 20),
          alive: true,
        });
      }
    }
  }

  // 3b. Fame annual royalties & organic fan growth
  if (next.fame?.hasBrand && next.fame.brandValuationUsd > 0 && !inPrisonThisYear) {
    const royalty = Math.round(next.fame.brandValuationUsd * (0.08 + rng() * 0.08));
    otherIncome += royalty;
    pushLog(
      {
        en: 'Celebrity consumer brand generated annual royalties!',
        vi: 'Thương hiệu ngôi sao mang về lợi nhuận bản quyền hàng năm!',
      },
      'positive',
      { icon: 'celebBrand', amountUsd: royalty }
    );
  }
  if (isFameCareerTrack(next.career?.trackId) && !next.career?.retired && !inPrisonThisYear) {
    next.fame.level = clampStat(next.fame.level + 2);
    next.fame.fans += 4_000;
  }

  // 3c. Syndicate Police Heat decay & high-heat raid risk
  if (next.syndicate && !inPrisonThisYear) {
    next.syndicate.heat = clampStat(next.syndicate.heat - 4);
    if (next.syndicate.heat >= 85 && rng() < 0.28) {
      next.prisonYearsLeft += 2;
      next.crimesCommitted += 1;
      next.syndicate.heat = 50;
      if (next.career && !next.career.retired) {
        next.formerCareers = [...next.formerCareers, next.career.title];
        next.career = null;
        next.company = null;
      }
      pushLog(
        {
          en: 'Task force traced your high syndicate heat! Sentenced to 2 yrs in prison.',
          vi: 'Cảnh sát hình sự lần ra dấu vết truy nã! Bạn bị tuyên án 2 năm tù.',
        },
        'crime',
        { icon: 'syndicate' }
      );
    }
  }

  // 3d. Mandatory Military Service Stipend, Uniformed Officer Tick & Mutant Annual Tick
  if (next.militaryService?.status === 'enlisted' && !next.career && !inPrisonThisYear) {
    grossEarnedIncome += next.countryCode === 'VN' ? 2_400 : 18_000;
  }
  const uniformedTick = processAnnualUniformedTick(next, rng);
  next = uniformedTick.life;
  for (const uLog of uniformedTick.logs) {
    newLogs.push(uLog);
  }

  let ambushCombat: ActiveMutantCombatState | null = null;
  let ambushBulletHellTier: BulletHellTierNumber | null = null;
  let triggerMutantAwakening = false;
  if (next.isMutant && next.alive) {
    const mutantTick = processAnnualMutantTick(next, rng);
    next = mutantTick.life;
    for (const mLog of mutantTick.logs) {
      newLogs.push(mLog);
    }
    ambushCombat = mutantTick.ambushCombat;
    ambushBulletHellTier = mutantTick.ambushBulletHellTier ?? null;
    triggerMutantAwakening = mutantTick.triggerAwakening;
  }

  // 4. Expansion Annual Tick (Intelligence, Megaprojects, Lobbying, Stress/Burnout, Macro Cycle & World Crises)
  const expTick = tickExpansionYear(next, rng);
  next = expTick.life;
  for (const eLog of expTick.logs) {
    newLogs.push(eLog);
  }
  otherIncome += expTick.cashDelta;

  // Investments return (honoring Macro Market Cycle + AI Productivity Wave bonus)
  next.investments = simulateAnnualInvestmentsWithCycle(
    next.investments,
    next.marketCycle,
    rng
  );
  if (next.worldCrisis?.id === 'ai_wave') {
    next.investments = next.investments.map((inv) =>
      inv.id === 'bluechip' || inv.id === 'crypto'
        ? { ...inv, balance: Math.round(inv.balance * 1.14) }
        : inv
    );
  }

  // 5. Asset appreciation/depreciation, upkeep & Rental Property Income
  let assetUpkeep = 0;
  let totalRentalGross = 0;
  let rentedPropertyCount = 0;

  next.assets = next.assets.map((asset) => {
    assetUpkeep += asset.annualUpkeep;
    const catalogItem = [...VEHICLE_CATALOG, ...REAL_ESTATE_CATALOG].find(
      (c) => c.id === asset.templateId
    );
    const rate = catalogItem?.annualAppreciationPct ?? -0.05;
    const cycleAdj =
      asset.category === 'realestate'
        ? next.marketCycle === 'recession'
          ? -0.06
          : next.marketCycle === 'bull'
          ? 0.04
          : 0
        : 0;
    const marketDrift = rate + cycleAdj + (rng() * 0.04 - 0.02);
    const nextVal = Math.max(200, Math.round(asset.currentValue * (1 + marketDrift)));
    const nextCond =
      asset.category === 'vehicle'
        ? Math.max(10, asset.condition - (3 + Math.floor(rng() * 4)))
        : Math.max(40, asset.condition - 1);

    if (asset.category === 'realestate' && asset.housingStatus === 'rent_out') {
      rentedPropertyCount += 1;
      const baseYield = asset.rentYieldPct ?? catalogItem?.annualRentYieldPct ?? 0.048;
      const clampedYield = Math.max(0.038, Math.min(0.085, baseYield));
      const grossRent = Math.round(nextVal * clampedYield);
      const netRent = grossRent - asset.annualUpkeep;
      totalRentalGross += grossRent;
      pushLog(
        {
          en: `Net rental income from ${asset.name.en}:`,
          vi: `Thu nhập cho thuê ròng từ ${asset.name.vi}:`,
        },
        netRent >= 0 ? 'positive' : 'negative',
        { icon: 'rentToggle', amountUsd: netRent }
      );
    }

    return {
      ...asset,
      currentValue: nextVal,
      condition: nextCond,
    };
  });

  // 5b. Black Market Stolen Masterpieces annual appreciation (12%-15% YoY)
  if (next.blackMarket && next.blackMarket.ownedMasterpieces.length > 0) {
    next.blackMarket = appreciateBlackMarketMasterpieces(next);
  }

  otherIncome += totalRentalGross;

  // 5c. Annual Patent Royalties
  const patentRoyalty = next.education.annualPatentRoyaltyUsd ?? 0;
  if (patentRoyalty > 0 && !inPrisonThisYear) {
    otherIncome += patentRoyalty;
    pushLog(
      {
        en: 'Commercialized patents paid out annual licensing royalties!',
        vi: 'Các bằng sáng chế khoa học mang về tiền bản quyền hàng năm!',
      },
      'positive',
      { icon: 'publication', amountUsd: patentRoyalty }
    );
  }

  // 5d. Dual-Income Spouse, Lifetime Pensions, Royalties, Alimony, UK Royalty, Famous CEO & Popularity Decay
  let spouseNetIncomeUsd = 0;
  let spouseRentShareUsd = 0;
  let pensionIncomeUsd = 0;
  let royaltyIncomeUsd = 0;
  let alimonyPaidUsd = 0;

  if (!inPrisonThisYear) {
    // Advance dating years & spouse career/raises/auto-divorce
    next.relationships = next.relationships.map((person) => {
      if (!person.alive) return person;
      if (person.role === 'partner') {
        return { ...person, yearsDated: (person.yearsDated ?? 0) + 1 };
      }
      if (person.role === 'spouse') {
        const nextYearsMarried = (person.yearsDated ?? 1) + 1;
        if (!person.stayAtHomeParent && (person.annualIncome ?? 0) > 0) {
          const raisePct = 0.03 + rng() * 0.04;
          const nextInc = Math.round((person.annualIncome ?? 0) * (1 + raisePct));
          const spouseNet = calculateNetIncome(nextInc, next.countryCode).netUsd;
          spouseNetIncomeUsd += spouseNet;
          return {
            ...person,
            yearsDated: nextYearsMarried,
            annualIncome: nextInc,
            netWorth: Math.round((person.netWorth ?? 0) + spouseNet * 0.15),
          };
        }
        return { ...person, yearsDated: nextYearsMarried };
      }
      return person;
    });

    // Stay-at-Home Parent child stat boost
    const stayAtHomeSpouse = next.relationships.find(
      (p) => p.role === 'spouse' && p.alive && p.stayAtHomeParent
    );
    if (stayAtHomeSpouse) {
      next.relationships = next.relationships.map((p) => {
        if (p.role === 'child' && p.alive && p.age <= 18) {
          const cs = p.childStats ?? {
            smarts: 58,
            discipline: 60,
            martialArtsLevel: 0,
            academicPush: false,
            careerTrackBonus: false,
          };
          return {
            ...p,
            relationship: clampStat(p.relationship + 3),
            childStats: {
              ...cs,
              smarts: clampStat(cs.smarts + 3),
              discipline: clampStat(cs.discipline + 2),
            },
          };
        }
        return p;
      });
    }

    // Automatic divorce if spouse relationship plunges below 10%
    const estrangedSpouse = next.relationships.find(
      (p) => p.role === 'spouse' && p.alive && p.relationship < 10
    );
    if (estrangedSpouse) {
      next.relationships = next.relationships.filter((p) => p.id !== estrangedSpouse.id);
      next.stats.happiness = clampStat(next.stats.happiness - 12);
      pushLog(
        {
          en: `${estrangedSpouse.name} filed for divorce after your marriage deteriorated completely.`,
          vi: `${estrangedSpouse.name} đã đệ đơn ly hôn do mối quan hệ hôn nhân đổ vỡ hoàn toàn.`,
        },
        'negative',
        { icon: 'prenup' }
      );
    }

    // Lifetime Pension (from SeniorLife if not already counted via career.pension)
    const seniorPension =
      next.seniorLife?.retiredAge !== null && next.seniorLife?.retiredAge !== undefined
        ? next.seniorLife.annualPensionUsd
        : 0;
    const careerPensionAlreadyCounted = next.career?.retired ? next.career.pension : 0;
    if (seniorPension > careerPensionAlreadyCounted) {
      pensionIncomeUsd = seniorPension - careerPensionAlreadyCounted;
    }

    // Memoir & Celebrity Streaming Royalties
    royaltyIncomeUsd =
      (next.seniorLife?.annualBookRoyaltyUsd ?? 0) +
      (next.celebrityCareer?.annualStreamingRoyaltyUsd ?? 0);

    // Alimony payments
    if (next.seniorLife && next.seniorLife.alimonyYearsLeft > 0 && next.seniorLife.alimonyAnnualUsd > 0) {
      alimonyPaidUsd = next.seniorLife.alimonyAnnualUsd;
      next.seniorLife = {
        ...next.seniorLife,
        alimonyYearsLeft: Math.max(0, next.seniorLife.alimonyYearsLeft - 1),
        ...(next.seniorLife.alimonyYearsLeft <= 1 ? { alimonyAnnualUsd: 0 } : {}),
      };
    }

    // UK Royalty Sovereign Grant & Hereditary Progression
    if (next.royalty?.isRoyal && !next.royalty.abdicated) {
      if (age >= 18) {
        otherIncome += next.royalty.sovereignGrantUsd;
      }
      if (age === 18 && next.royalty.titleRank === 'prince_princess') {
        next.royalty = {
          ...next.royalty,
          titleRank: 'duke_duchess',
          sovereignGrantUsd: 1_250_000,
        };
        const titleLbl = ROYAL_TITLE_LABELS.duke_duchess[next.gender === 'female' ? 'female' : 'male'];
        pushLog(
          {
            en: `At age 18, you were formally invested as ${titleLbl.en} with an expanded Sovereign Grant.`,
            vi: `Ở tuổi 18, bạn chính thức được tấn phong ${titleLbl.vi} cùng khoản Trợ cấp Hoàng gia mở rộng.`,
          },
          'milestone',
          { icon: 'royalCrown' }
        );
      } else if (age === 30 && next.royalty.titleRank === 'duke_duchess') {
        next.royalty = {
          ...next.royalty,
          titleRank: 'crown_heir',
          sovereignGrantUsd: 2_400_000,
        };
        const titleLbl = ROYAL_TITLE_LABELS.crown_heir[next.gender === 'female' ? 'female' : 'male'];
        pushLog(
          {
            en: `Elevated to ${titleLbl.en}, first in line to the British Throne.`,
            vi: `Bạn được tấn phong ${titleLbl.vi}, người kế vị hàng đầu của Ngai vàng Vương quốc Anh.`,
          },
          'milestone',
          { icon: 'royalCrown' }
        );
      }
    }

    // Pro Athlete ongoing endorsement renewal (primary salary is paid via career.salary)
    if (next.proAthlete && !next.proAthlete.retiredToCoach && next.proAthlete.endorsementIncomeUsd > 0) {
      otherIncome += Math.round(next.proAthlete.endorsementIncomeUsd * 0.15);
    }

    // Mandatory retirement check (Normal human mode only; exempting President, Founder/CEO, Tenured Professor)
    const retSpec = getCountryRetirementSpec(next.countryCode);
    const isExemptFromMandatory =
      Boolean(next.career?.isPresident) ||
      Boolean(next.career?.isCeo && next.company) ||
      Boolean(next.career?.trackId === 'education' && next.career.levelIndex >= 4) ||
      next.isMutant;
    if (
      !isExemptFromMandatory &&
      age >= retSpec.mandatoryRetirementAge &&
      ((next.career && !next.career.retired) || (next.uniformed && next.seniorLife?.retiredAge == null))
    ) {
      const forcedRet = retireWithPension(next);
      next = forcedRet.life;
      pushLog(
        {
          en: `Reached mandatory retirement age (${retSpec.mandatoryRetirementAge}) and transitioned into lifetime pension.`,
          vi: `Bạn đã đạt độ tuổi nghỉ hưu bắt buộc (${retSpec.mandatoryRetirementAge}) và chính thức hưởng lương hưu trọn đời.`,
        },
        'milestone',
        { icon: 'retire' }
      );
    }

    // Famous CEO Cult-of-Personality stock/valuation multiplier
    if (isFamousCeo(next) && next.company) {
      const pop = getEffectivePopularity(next);
      if (pop >= 75) {
        const boost = 1 + (pop - 70) * 0.004;
        next.company = {
          ...next.company,
          valuation: Math.round(next.company.valuation * boost),
          stockPrice: Number((next.company.stockPrice * boost).toFixed(2)),
          boardApproval: clampStat(next.company.boardApproval + 3),
        };
      } else if (pop < 25) {
        next.company = {
          ...next.company,
          valuation: Math.max(100_000, Math.round(next.company.valuation * 0.92)),
          stockPrice: Math.max(1, Number((next.company.stockPrice * 0.92).toFixed(2))),
          boardApproval: clampStat(next.company.boardApproval - 5),
        };
      }
    }

    // Popularity annual decay (-3% to -5%) when unlocked and no public action taken this year
    if (isPopularityUnlocked(next)) {
      if (!life.popularityActedThisYear) {
        const decay = 3 + Math.floor(rng() * 3);
        next.popularity = clampStat((next.popularity ?? 0) - decay);
      }
    }
    next.popularityActedThisYear = false;
  }

  // 5e. School Sport Clubs, Pro Athlete Seasons/Minigames/Decline, Social Media & Influencer Tick
  const sportsSocialTick = processAnnualSportsAndSocialTick(next, inPrisonThisYear, rng);
  next = sportsSocialTick.life;
  for (const sLog of sportsSocialTick.logs) {
    newLogs.push(sLog);
  }
  otherIncome += sportsSocialTick.adAndMerchUsd;

  // 6. Realistic Progressive Income Tax, Housing Rental, Homelessness Penalties & Annual Living Breakdown
  const taxCalc = calculateNetIncome(grossEarnedIncome, next.countryCode, {
    taxCutActive: (next.softPower?.lobbyingTaxCutYears ?? 0) > 0,
  });
  const grossIncomeUsd = grossEarnedIncome + otherIncome;
  const netIncomeUsd = taxCalc.netUsd + otherIncome;

  const petUpkeep =
    next.relationships.filter((p) => p.role === 'pet' && p.alive).length * 360;

  // Age 18 Milestone & Adult Staying-With-Parents Rules
  let triggerAge18Milestone = false;
  let triggerKickedOutByParents = false;
  let justKickedOutThisYear = false;

  const ownsLiveInResidence = next.assets.some(
    (a) => a.category === 'realestate' && a.housingStatus !== 'rent_out'
  );
  const isRoyalPalaceResident = Boolean(next.royalty?.isRoyal && !next.royalty.abdicated);
  const inDormOrBarracks =
    next.education.stage === 'university' ||
    Boolean(next.education.activePostgrad) ||
    next.militaryService?.status === 'enlisted' ||
    Boolean(next.uniformed);

  if (age === 18 && !inPrisonThisYear && !next.godhood?.active) {
    triggerAge18Milestone = true;
    if (
      !next.housing?.activeRentalTierId &&
      !ownsLiveInResidence &&
      !isRoyalPalaceResident &&
      !inDormOrBarracks
    ) {
      if (next.housing) {
        next.housing.livingWithParents = false;
      }
    }
    pushLog(
      {
        en: 'You turned 18! Complete your national university entrance exam milestone and decide your adult living arrangement.',
        vi: 'Bạn đã tròn 18 tuổi! Hãy thực hiện cột mốc kỳ thi đại học quốc gia và quyết định chỗ ở khi trưởng thành.',
      },
      'milestone',
      { icon: 'movingOut' }
    );
  }

  // Annual staying-with-parents decay after Age 18:
  // -10 parent relationship/year if employed, -20/year if unemployed;
  // if average parent relationship slides under 50%, 30% chance each year to be kicked out!
  if (
    age > 18 &&
    !inPrisonThisYear &&
    !next.godhood?.active &&
    next.housing?.livingWithParents &&
    !next.housing.kickedOutByParents &&
    !next.housing.activeRentalTierId &&
    !ownsLiveInResidence &&
    !isRoyalPalaceResident &&
    !inDormOrBarracks
  ) {
    const livingParents = next.relationships.filter(
      (p) => (p.role === 'mother' || p.role === 'father') && p.alive
    );
    if (livingParents.length === 0) {
      next.housing.livingWithParents = false;
    } else {
      const isEmployed = Boolean(
        (next.career && !next.career.retired) || next.company || next.presidency
      );
      const relDrop = isEmployed ? 10 : 20;
      next.relationships = next.relationships.map((p) =>
        (p.role === 'mother' || p.role === 'father') && p.alive
          ? { ...p, relationship: clampStat(p.relationship - relDrop) }
          : p
      );
      pushLog(
        isEmployed
          ? {
              en: 'Still living at your parents’ house after 18 strained the household slightly (parent relationship -10).',
              vi: 'Tiếp tục ở nhờ nhà cha mẹ sau 18 tuổi khiến không khí gia đình có phần căng thẳng (quan hệ cha mẹ -10).',
            }
          : {
              en: 'Living with your parents after 18 while unemployed weighed heavily on them (parent relationship -20).',
              vi: 'Ở nhờ nhà cha mẹ sau 18 tuổi khi đang thất nghiệp khiến cha mẹ rất phiền lòng (quan hệ cha mẹ -20).',
            },
        'negative',
        { icon: 'relationships' }
      );

      const updatedParents = next.relationships.filter(
        (p) => (p.role === 'mother' || p.role === 'father') && p.alive
      );
      const avgParentRel =
        updatedParents.reduce((sum, p) => sum + p.relationship, 0) /
        Math.max(1, updatedParents.length);

      if (avgParentRel < 50 && rng() < 0.3) {
        next.housing.livingWithParents = false;
        next.housing.kickedOutByParents = true;
        triggerKickedOutByParents = true;
        justKickedOutThisYear = true;
        next.stats.happiness = clampStat(next.stats.happiness - 10);
        pushLog(
          {
            en: 'Because your relationship with your parents fell below 50% while living at home, they kicked you out! You are now homeless until you rent or buy a residence.',
            vi: 'Do mối quan hệ với cha mẹ giảm xuống dưới 50% khi vẫn ở nhờ, họ đã yêu cầu bạn rời khỏi nhà! Bạn hiện đang vô gia cư cho tới khi thuê hoặc mua nhà.',
          },
          'negative',
          { icon: 'homeless' }
        );
      }
    }
  }

  let housingInfo = getEffectiveHousingSituation(next);

  // 50/50 Spouse Housing Rent Split when married & renting
  const activeSpouse = next.relationships.find((p) => p.role === 'spouse' && p.alive);
  if (
    activeSpouse &&
    housingInfo.situation === 'rented' &&
    !rentCoveredThisYear &&
    housingInfo.annualRentUsd > 0 &&
    !inPrisonThisYear
  ) {
    const halfRent = Math.round(housingInfo.annualRentUsd * 0.5);
    const spouseCapacity = Math.round(
      Math.max(0, spouseNetIncomeUsd) * 0.5 + Math.max(0, activeSpouse.netWorth ?? 0) * 0.1
    );
    spouseRentShareUsd = Math.min(halfRent, spouseCapacity);
  }

  // Rental affordability check, parent multi-year rent countdown, eviction notice & tier perks
  if (housingInfo.situation === 'rented' && next.housing?.activeRentalTierId && !inPrisonThisYear) {
    const activeTier = getRentalHousingTier(next.housing.activeRentalTierId);
    const tierNameEn = activeTier?.name.en ?? housingInfo.label.en;
    const tierNameVi = activeTier?.name.vi ?? housingInfo.label.vi;
    const playerRentDue = Math.max(0, housingInfo.annualRentUsd - spouseRentShareUsd);
    const projectedPreRentCash =
      next.cash +
      (netIncomeUsd + spouseNetIncomeUsd + pensionIncomeUsd + royaltyIncomeUsd - expTick.cashDelta);
    const effectiveAvailableCash = Math.max(next.cash, projectedPreRentCash);

    if (rentCoveredThisYear) {
      const nextRemaining = Math.max(0, prevParentRentYears - 1);
      const originalTermYears =
        prevHousing.parentRentTotalTermYears && prevHousing.parentRentTotalTermYears > 0
          ? prevHousing.parentRentTotalTermYears
          : prevParentRentYears;
      const completedMultiYearTerm = nextRemaining === 0 && originalTermYears >= 2;
      next.housing = {
        ...next.housing,
        parentRentYearsRemaining: nextRemaining,
        rentCoveredThisYearByParent: nextRemaining > 0,
        parentRentTotalTermYears: nextRemaining > 0 ? originalTermYears : 0,
        parentRentSponsorId: nextRemaining > 0 ? (prevHousing.parentRentSponsorId ?? null) : null,
        parentRentCompletedMultiYearTerms:
          (prevHousing.parentRentCompletedMultiYearTerms ?? 0) + (completedMultiYearTerm ? 1 : 0),
      };
      if (nextRemaining === 0) {
        const expiryMsg: LocalizedText = completedMultiYearTerm
          ? {
              en: `Your parents' ${originalTermYears}-year rent support for ${tierNameEn} has finished after covering this year. Starting next year you will pay {usd:${housingInfo.annualRentUsd}}/yr yourself, or you can ask your parents again (acceptance rate is now 50% lower).`,
              vi: `Gói ba mẹ tài trợ ${originalTermYears} năm tiền thuê cho ${tierNameVi} đã kết thúc sau năm nay. Từ năm tới bạn sẽ tự trả {usd:${housingInfo.annualRentUsd}}/năm, hoặc xin ba mẹ hỗ trợ lại (tỷ lệ đồng ý giảm 50%).`,
            }
          : {
              en: `Your parents' rent support for ${tierNameEn} has finished after covering this year. Starting next year you will pay {usd:${housingInfo.annualRentUsd}}/yr yourself, or you can ask them again in Assets → Housing Rental.`,
              vi: `Gói ba mẹ tài trợ tiền thuê cho ${tierNameVi} đã kết thúc sau năm nay. Từ năm tới bạn sẽ tự trả {usd:${housingInfo.annualRentUsd}}/năm, hoặc xin ba mẹ hỗ trợ lại tại mục Tài sản → Thuê nhà.`,
            };
        pushLog(expiryMsg, 'neutral', { icon: 'askRent' });
        housingNoticePopup = {
          id: makeId('pop'),
          title: {
            en: 'Parent Rent Support Ended',
            vi: 'Hết Thời Hạn Ba Mẹ Tài Trợ Tiền Thuê',
          },
          narrative: expiryMsg,
          tone: 'neutral',
          icon: 'askRent',
          deltas: [],
          hideActionOutcomeLabel: true,
        };
      }
    }

    if (!rentCoveredThisYear && effectiveAvailableCash < playerRentDue) {
      next.housing = {
        ...next.housing,
        activeRentalTierId: null,
        rentCoveredThisYearByParent: false,
        parentRentYearsRemaining: 0,
        parentRentTotalTermYears: 0,
        parentRentSponsorId: null,
      };
      spouseRentShareUsd = 0;
      const evictionMsg: LocalizedText = {
        en: `Your lease for ${tierNameEn} ended because your available cash was below the {usd:${playerRentDue}} annual rent due. You are now homeless until you rent or buy a home.`,
        vi: `Hợp đồng thuê ${tierNameVi} đã bị chấm dứt do tiền khả dụng không đủ thanh toán tiền thuê năm {usd:${playerRentDue}}. Bạn hiện đang vô gia cư cho tới khi thuê hoặc mua nhà mới.`,
      };
      pushLog(evictionMsg, 'negative', { icon: 'homeless' });
      housingNoticePopup = {
        id: makeId('pop'),
        title: {
          en: 'Lease Ended — Evicted',
          vi: 'Chấm Dứt Hợp Đồng Thuê Nhà',
        },
        narrative: evictionMsg,
        tone: 'negative',
        icon: 'homeless',
        deltas: [],
        hideActionOutcomeLabel: true,
      };
      housingInfo = getEffectiveHousingSituation(next);
    } else if (activeTier) {
      if (activeTier.happinessBonus > 0) {
        next.stats.happiness = clampStat(
          next.stats.happiness +
            applyLooksScaledHappinessDelta(next.stats.looks, activeTier.happinessBonus)
        );
      }
      if (activeTier.looksBonus > 0) {
        const carrySum = (next.housing.rentalLooksCarry ?? 0) + activeTier.looksBonus;
        const wholeLooksGain = Math.floor(carrySum + 1e-9);
        const remainder = Math.max(0, Number((carrySum - wholeLooksGain).toFixed(4)));
        if (wholeLooksGain > 0) {
          next.stats.looks = clampStat(next.stats.looks + wholeLooksGain);
        }
        next.housing = {
          ...next.housing,
          rentalLooksCarry: remainder,
        };
      }
      if (activeTier.stressRelief > 0) {
        next.stress = clampStat((next.stress ?? 15) - activeTier.stressRelief);
      }
    }
  }

  // Homelessness penalties after age 18 (-5 Health, -3 Looks, -10 Happiness & Smarts per year; hidden 20% mortality roll when all 4 hit 0%)
  let survivedHomelessZeroRoll = false;
  let homelessFatal = false;
  if (
    housingInfo.situation === 'homeless' &&
    age > 18 &&
    !inPrisonThisYear &&
    !justKickedOutThisYear
  ) {
    next.housing = {
      ...(next.housing ?? createDefaultHousingState(age)),
      homelessYears: (next.housing?.homelessYears ?? 0) + 1,
    };
    next.stats.health = clampStat(next.stats.health - 5);
    next.stats.happiness = clampStat(next.stats.happiness - 10);
    next.stats.smarts = clampStat(next.stats.smarts - 10);
    next.stats.looks = clampStat(next.stats.looks - 3);
    pushLog(
      {
        en: 'You are homeless! Rent or buy a house, otherwise every year you lose 5 Health, 3 Looks, 10 Happiness, and 10 Smarts.',
        vi: 'Bạn đang vô gia cư! Hãy thuê nhà hoặc mua nhà nếu không mỗi năm bạn sẽ giảm 5 Sức khỏe, 3 Ngoại hình, 10 Hạnh phúc và 10 Trí tuệ.',
      },
      'negative',
      { icon: 'homeless' }
    );
    const allZero =
      next.stats.health === 0 &&
      next.stats.happiness === 0 &&
      next.stats.smarts === 0 &&
      next.stats.looks === 0;
    if (allZero) {
      if (rng() < 0.2) {
        homelessFatal = true;
        next.causeOfDeath = {
          en: 'Succumbed to prolonged homelessness and severe exposure',
          vi: 'Qua đời do kiệt sức trong cảnh vô gia cư kéo dài',
        };
      } else {
        survivedHomelessZeroRoll = true;
      }
    }
  }

  const breakdown = computeAnnualLivingBreakdown({
    life: next,
    grossIncomeUsd,
    taxDeductedUsd: taxCalc.totalTaxUsd,
    netIncomeUsd,
    effectiveTaxRatePct: taxCalc.effectiveTaxRatePct,
    housingSituation: housingInfo.situation,
    housingLabel: housingInfo.label,
    housingRentUsd: housingInfo.annualRentUsd,
    rentCoveredByParents: rentCoveredThisYear && housingInfo.situation === 'rented',
    gymActive: gymActiveThisYear,
    energyShockActive: next.worldCrisis?.id === 'energy_shock',
    otherUpkeepUsd: assetUpkeep + petUpkeep,
    spouseNetIncomeUsd,
    spouseRentShareUsd,
    pensionIncomeUsd,
    royaltyIncomeUsd,
    alimonyPaidUsd,
  });

  const inActiveStudy =
    next.education.stage === 'university' || Boolean(next.education.activePostgrad);
  let govLoan = next.education.govStudentLoan ?? 0;
  let privLoan = next.education.privateStudentLoan ?? 0;
  const legacyRem = Math.max(0, next.education.studentLoan - (govLoan + privLoan));
  if (govLoan > 0 && !inActiveStudy) {
    govLoan = Math.round(govLoan * 1.03);
  }
  if (privLoan > 0) {
    privLoan = Math.round(privLoan * 1.075);
  }
  const nextLegacyRem = legacyRem > 0 ? Math.round(legacyRem * 1.04) : 0;
  next.education.govStudentLoan = govLoan;
  next.education.privateStudentLoan = privLoan;
  next.education.studentLoan = govLoan + privLoan + nextLegacyRem;

  next.lastAnnualIncome = breakdown.netIncomeUsd;
  next.lastAnnualExpenses = breakdown.totalExpensesUsd;
  // expTick already applied expTick.cashDelta to next.cash, so add only remaining net cash flow
  next.cash = Math.round(
    next.cash + (breakdown.netIncomeUsd - expTick.cashDelta) - breakdown.totalExpensesUsd
  );

  // Ongoing Post-Bankruptcy Debt Interest (10% APR) & Mandatory Wage Garnishment (35% of net income)
  if ((next.bankruptcyDebtUsd ?? 0) > 0 && !ageUpCorporateBankruptcy) {
    const prevDebt = next.bankruptcyDebtUsd ?? 0;
    const accruedInterest = Math.round(prevDebt * 0.1);
    let updatedDebt = prevDebt + accruedInterest;
    let garnished = 0;
    if (breakdown.netIncomeUsd > 0) {
      garnished = Math.min(updatedDebt, Math.round(breakdown.netIncomeUsd * 0.35));
      updatedDebt -= garnished;
      next.cash = Math.round(next.cash - garnished);
    }
    next.bankruptcyDebtUsd = Math.max(0, updatedDebt);
    if (garnished > 0) {
      pushLog(
        {
          en: 'Court bankruptcy garnishment deducted 35% of your annual net income toward unpaid corporate debt.',
          vi: 'Lệnh thi hành án phá sản đã tự động khấu trừ 35% thu nhập ròng năm để trả nợ doanh nghiệp tồn đọng.',
        },
        'negative',
        { icon: 'corporateLoanDebt', amountUsd: -garnished }
      );
    } else {
      pushLog(
        {
          en: 'Unpaid bankruptcy liabilities accrued 10% annual court-mandated interest.',
          vi: 'Khoản nợ phá sản chưa thanh toán tiếp tục phát sinh 10% lãi suất thi hành án hàng năm.',
        },
        'negative',
        { icon: 'corporateLoanDebt', amountUsd: -accruedInterest }
      );
    }
  }

  // Personal Bank Loan Annual Servicing, Credibility Penalties & Delinquency Asset Seizure
  if ((next.totalPersonalDebt ?? 0) > 0) {
    const prevPersonalDebt = next.totalPersonalDebt ?? 0;
    const personalInterest = Math.round(prevPersonalDebt * 0.12);
    let updatedPersonalDebt = prevPersonalDebt + personalInterest;
    const scheduledPayment = Math.min(
      updatedPersonalDebt,
      Math.max(400, Math.round(updatedPersonalDebt * 0.25))
    );

    if (next.cash >= scheduledPayment) {
      next.cash = Math.round(next.cash - scheduledPayment);
      updatedPersonalDebt = Math.max(0, updatedPersonalDebt - scheduledPayment);
      next.delinquentDebtYears = 0;
      next.personalCredibility = clampStat((next.personalCredibility ?? 60) + 2);
      pushLog(
        {
          en: 'Annual personal bank loan installment paid on time (+2% Credibility).',
          vi: 'Đã thanh toán đúng hạn kỳ trả nợ vay ngân hàng cá nhân (+2% Tín nhiệm).',
        },
        'neutral',
        { icon: 'corporateLoanDebt', amountUsd: -scheduledPayment }
      );
    } else {
      const nextDelinquent = (next.delinquentDebtYears ?? 0) + 1;
      next.delinquentDebtYears = nextDelinquent;
      next.personalCredibility = clampStat((next.personalCredibility ?? 60) - 15);
      if (next.company) {
        next.company = {
          ...next.company,
          credibility: clampStat((next.company.credibility ?? 55) - 10),
        };
      }
      let garnished = 0;
      if (breakdown.netIncomeUsd > 0) {
        garnished = Math.min(updatedPersonalDebt, Math.round(breakdown.netIncomeUsd * 0.3));
        updatedPersonalDebt -= garnished;
        next.cash = Math.round(next.cash - garnished);
      }

      if (nextDelinquent >= 2 && next.assets.length > 0 && updatedPersonalDebt > 0) {
        // Foreclose / repossess highest-value asset after 2 consecutive years of delinquency
        const targetAsset = [...next.assets].sort(
          (a, b) => b.currentValue - a.currentValue
        )[0];
        if (targetAsset) {
          const liquidationValue = Math.round(targetAsset.currentValue * 0.85);
          const appliedToDebt = Math.min(updatedPersonalDebt, liquidationValue);
          updatedPersonalDebt = Math.max(0, updatedPersonalDebt - appliedToDebt);
          const surplusCash = Math.max(0, liquidationValue - appliedToDebt);
          if (surplusCash > 0) {
            next.cash = Math.round(next.cash + surplusCash);
          }
          next.assets = next.assets.filter((a) => a.uid !== targetAsset.uid);
          next.stats.happiness = clampStat(next.stats.happiness - 12);
          next.stress = clampStat((next.stress ?? 15) + 15);
          pushLog(
            {
              en: `ASSET SEIZURE: After ${nextDelinquent} consecutive delinquent years, creditors repossessed your ${targetAsset.name.en} to pay down unpaid loans!`,
              vi: `TỊCH BIÊN TÀI SẢN: Sau ${nextDelinquent} năm liên tiếp quá hạn trả nợ, ngân hàng đã cưỡng chế thu hồi ${targetAsset.name.vi} để cấn trừ dư nợ!`,
            },
            'negative',
            { icon: 'corporateLoanDebt', amountUsd: -appliedToDebt }
          );
        }
      } else {
        pushLog(
          {
            en: 'DELINQUENT PERSONAL DEBT: Missed bank installment (-15% Credibility, 30% income garnishment applied).',
            vi: 'NỢ XẤU QUÁ HẠN: Chậm thanh toán kỳ trả nợ cá nhân (-15% Tín nhiệm, áp dụng khấu trừ 30% thu nhập).',
          },
          'negative',
          { icon: 'corporateLoanDebt', amountUsd: -(garnished > 0 ? garnished : personalInterest) }
        );
      }
    }
    next.totalPersonalDebt = Math.max(0, updatedPersonalDebt);
  }
  const postDebtCreditSummary = computePersonalCreditSummary(next);
  next.maxCreditLimit = postDebtCreditSummary.maxCreditLimit;

  if (age >= 18 && !inPrisonThisYear) {
    pushLog(
      {
        en: 'Annual Income & Living Expenses Summary',
        vi: 'Báo cáo Thu nhập & Chi phí Sinh hoạt Năm',
      },
      breakdown.netSavingsUsd >= 0 ? 'neutral' : 'negative',
      {
        icon: housingInfo.situation === 'homeless' ? 'homeless' : 'assets',
        expenseBreakdown: breakdown,
      }
    );
  }

  if (next.cash < -5000) {
    next.stats.happiness = clampStat(next.stats.happiness - 4);
  }

  // 6b. Ongoing annual mourning from previously passed parents (ticks on years AFTER death)
  if (Array.isArray(next.parentGriefPeriods) && next.parentGriefPeriods.length > 0) {
    const remainingGriefPeriods: NonNullable<LifeState['parentGriefPeriods']> = [];
    for (const gp of next.parentGriefPeriods) {
      if (gp.yearsRemaining <= 0 || gp.annualHappinessLoss <= 0) continue;
      next.stats.happiness = clampStat(next.stats.happiness - gp.annualHappinessLoss);
      const roleLbl =
        gp.role === 'mother'
          ? { en: 'your mother', vi: 'mẹ của bạn' }
          : { en: 'your father', vi: 'bố của bạn' };
      pushLog(
        {
          en: `Memories of ${roleLbl.en} (${gp.parentName}) weigh heavily on your heart (-${gp.annualHappinessLoss} Happiness).`,
          vi: `Nỗi nhớ ${roleLbl.vi} (${gp.parentName}) vẫn đè nặng trong lòng bạn (-${gp.annualHappinessLoss} Hạnh phúc).`,
        },
        'negative',
        { icon: 'parentMemorial' }
      );
      const nextYears = gp.yearsRemaining - 1;
      if (nextYears > 0) {
        remainingGriefPeriods.push({ ...gp, yearsRemaining: nextYears });
      }
    }
    next.parentGriefPeriods = remainingGriefPeriods;
  }

  // 7. Relationship aging, parent wealth growth & autonomous NPC life updates
  const passedParents: Array<{
    person: Person;
    ageAtDeath: number;
    happinessLoss: number;
    annualHappinessLoss: number;
    griefYears: number;
  }> = [];
  next.relationships = next.relationships.map((person) => {
    if (!person.alive) return person;
    const nextAge = person.age + 1;
    const isPet = person.role === 'pet';
    const isParent = person.role === 'mother' || person.role === 'father';
    const passChance = isPet
      ? nextAge >= 12
        ? (nextAge - 11) * 0.16
        : 0
      : nextAge >= 78
      ? (nextAge - 76) * 0.045
      : 0;

    if (passChance > 0 && rng() < passChance) {
      const griefLoss = isPet
        ? 10
        : isParent
        ? getParentDeathHappinessLoss(person.relationship)
        : 14;
      next.stats.happiness = clampStat(next.stats.happiness - griefLoss);
      pushLog(
        {
          en: `${person.name} passed away peacefully at age ${nextAge}.`,
          vi: `${person.name} đã qua đời thanh thản ở tuổi ${nextAge}.`,
        },
        'negative'
      );
      if (isParent) {
        const annualGrief = getParentGriefAnnualEffect(person.relationship);
        if (annualGrief.annualHappinessLoss > 0 && annualGrief.years > 0) {
          next.parentGriefPeriods = [
            ...(next.parentGriefPeriods ?? []),
            {
              id: makeId('grief'),
              parentName: person.name,
              role: person.role === 'mother' ? 'mother' : 'father',
              annualHappinessLoss: annualGrief.annualHappinessLoss,
              yearsRemaining: annualGrief.years,
            },
          ];
        }
        passedParents.push({
          person,
          ageAtDeath: nextAge,
          happinessLoss: griefLoss,
          annualHappinessLoss: annualGrief.annualHappinessLoss,
          griefYears: annualGrief.years,
        });
      }
      if (next.nepo?.isNepoBaby && person.id === next.nepo.patronParentId) {
        next.nepo = {
          ...next.nepo,
          protectionActive: false,
        };
        pushLog(
          {
            en: 'With your official patron gone, your political umbrella collapsed—anti-corruption inspectors are circling!',
            vi: 'Chỗ dựa quan chức đã qua đời, chiếc ô bảo kê sụp đổ—thanh tra bắt đầu rà soát hồ sơ của bạn!',
          },
          'crime',
          { icon: 'nepoCrown' }
        );
      }
      if (
        next.royalty?.isRoyal &&
        !next.royalty.abdicated &&
        person.id === next.royalty.reigningMonarchParentId &&
        next.royalty.titleRank !== 'monarch'
      ) {
        next.royalty = {
          ...next.royalty,
          titleRank: 'monarch',
          sovereignGrantUsd: 5_000_000,
        };
        const titleLbl = ROYAL_TITLE_LABELS.monarch[next.gender === 'female' ? 'female' : 'male'];
        pushLog(
          {
            en: `Following the passing of the Sovereign, you ascended the British Throne as ${titleLbl.en}!`,
            vi: `Sau khi Quốc vương băng hà, bạn chính thức kế vị Ngai vàng trở thành ${titleLbl.vi}!`,
          },
          'milestone',
          { icon: 'royalCrown' }
        );
      }
      return { ...person, age: nextAge, alive: false };
    }

    let nextNetWorth = person.netWorth;
    if (
      (person.role === 'mother' || person.role === 'father') &&
      typeof person.netWorth === 'number'
    ) {
      const saved = Math.round((person.annualIncome ?? 0) * 0.22);
      nextNetWorth = Math.round(person.netWorth * 1.035 + saved);
    }

    let officialRetired = person.officialRetired;
    if (
      next.nepo?.isNepoBaby &&
      person.id === next.nepo.patronParentId &&
      nextAge >= 65 &&
      !next.nepo.patronRetired
    ) {
      officialRetired = true;
      next.nepo = {
        ...next.nepo,
        patronRetired: true,
        protectionActive: false,
      };
      pushLog(
        {
          en: `${person.name} retired from public office at age ${nextAge}! Your political umbrella is gone.`,
          vi: `${person.name} chính thức nghỉ hưu khỏi bộ máy nhà nước ở tuổi ${nextAge}! Chiếc ô bảo kê của bạn đã đóng lại.`,
        },
        'crime',
        { icon: 'nepoCrown' }
      );
    }

    return {
      ...person,
      age: nextAge,
      ...(typeof officialRetired === 'boolean' ? { officialRetired } : {}),
      ...(typeof nextNetWorth === 'number' ? { netWorth: nextNetWorth } : {}),
    };
  });

  const parentDeaths: ParentDeathEvent[] = passedParents.map(
    ({ person, ageAtDeath, happinessLoss, annualHappinessLoss, griefYears }) => {
    const role: 'mother' | 'father' = person.role === 'mother' ? 'mother' : 'father';
    const relationshipAtDeath = clampStat(person.relationship);
    const deathEventId = makeId('pdeath');
    const survivingCoparent =
      next.familyDynamic !== 'divorced' &&
      next.relationships.some(
        (r) =>
          (r.role === 'mother' || r.role === 'father') &&
          r.id !== person.id &&
          r.alive
      );
    const livingSiblingsCount = next.relationships.filter(
      (r) => r.role === 'sibling' && r.alive
    ).length;
    const heirCount = 1 + livingSiblingsCount;
    const shareFactor = survivingCoparent ? 0.5 : 1.0;
    const rawEstateUsd = Math.max(0, Math.round(person.netWorth ?? 0));
    const grossShareUsd = Math.round((rawEstateUsd * shareFactor) / heirCount);
    const inheritanceChance = getParentInheritanceChance(person.relationship);
    const getsInheritance =
      inheritanceChance > 0 && (inheritanceChance >= 1 || rng() < inheritanceChance);
    const taxRate = getCountryInheritanceTaxRate(next.countryCode);
    const causeOfDeath: LocalizedText =
      ageAtDeath >= 85
        ? { en: 'Natural causes in old age', vi: 'Qua đời thanh thản ở tuổi xế chiều' }
        : { en: 'Age-related natural causes', vi: 'Qua đời do tuổi cao sức yếu' };

    if (!getsInheritance) {
      return {
        id: deathEventId,
        personId: person.id,
        role,
        name: person.name,
        ageAtDeath,
        causeOfDeath,
        relationshipAtDeath,
        happinessLoss,
        annualHappinessLoss,
        griefYears,
        grossEstateUsd: 0,
        taxRate,
        taxAmountUsd: 0,
        netInheritanceUsd: 0,
        countryCode: next.countryCode,
        disinherited: true,
        disinheritedReason: 'estranged',
      };
    }

    if (grossShareUsd <= 0) {
      return {
        id: deathEventId,
        personId: person.id,
        role,
        name: person.name,
        ageAtDeath,
        causeOfDeath,
        relationshipAtDeath,
        happinessLoss,
        annualHappinessLoss,
        griefYears,
        grossEstateUsd: 0,
        taxRate,
        taxAmountUsd: 0,
        netInheritanceUsd: 0,
        countryCode: next.countryCode,
        disinherited: true,
        disinheritedReason: 'zero_estate',
      };
    }

    const payout = calculateInheritancePayout(grossShareUsd, next.countryCode);
    return {
      id: deathEventId,
      personId: person.id,
      role,
      name: person.name,
      ageAtDeath,
      causeOfDeath,
      relationshipAtDeath,
      happinessLoss,
      annualHappinessLoss,
      griefYears,
      grossEstateUsd: payout.grossEstateUsd,
      taxRate: payout.taxRate,
      taxAmountUsd: payout.taxAmountUsd,
      netInheritanceUsd: payout.netInheritanceUsd,
      countryCode: next.countryCode,
      disinherited: false,
    };
  });

  // Autonomous NPC moments (~14% chance for ages 16+)
  if (age >= 16 && !inPrisonThisYear && rng() < 0.14) {
    const aliveSocial = next.relationships.filter(
      (r) => r.alive && (r.role === 'friend' || r.role === 'sibling' || r.role === 'coworker')
    );
    if (aliveSocial.length > 0) {
      const npc = randomPick(aliveSocial, rng);
      const rollNpc = rng();
      if (rollNpc < 0.35 && npc.relationship >= 60) {
        const giftAmt = 350 + Math.floor(rng() * 900);
        next.cash += giftAmt;
        pushLog(
          {
            en: `${npc.name}'s side project took off and they shared a thank-you windfall with you!`,
            vi: `Dự án riêng của ${npc.name} thắng lớn và họ chia lộc cảm ơn cho bạn!`,
          },
          'positive',
          { icon: 'gift', amountUsd: giftAmt }
        );
      } else if (rollNpc < 0.7) {
        pushLog(
          {
            en: `${npc.name} landed a big promotion and threw a dinner celebration!`,
            vi: `${npc.name} vừa được thăng chức và mời bạn đi ăn mừng linh đình!`,
          },
          'positive',
          { icon: 'relationships' }
        );
      } else {
        pushLog(
          {
            en: `${npc.name} had a messy breakup and vented to you over coffee.`,
            vi: `${npc.name} vừa chia tay người yêu và rủ bạn đi cà phê tâm sự suốt buổi.`,
          },
          'neutral',
          { icon: 'talk' }
        );
      }
    }
  }

  // 8. Natural aging effects on player
  if (age >= 60) {
    const healthDrop = age >= 80 ? 3 + Math.floor(rng() * 4) : 1 + Math.floor(rng() * 2);
    next.stats.health = clampStat(next.stats.health - healthDrop);
  }
  if (age >= 50 && rng() < 0.45) {
    next.stats.looks = clampStat(next.stats.looks - 1);
  }

  // Gentle childhood allowance (adjusted by family dynamic)
  if (age >= 7 && age <= 17 && !inPrisonThisYear) {
    const dyn = next.familyDynamic ?? (next.isOrphan ? 'orphan' : 'loving');
    if (dyn !== 'orphan' && dyn !== 'parentless') {
      const baseAllowance =
        next.familyBackground === 'elite'
          ? 1200
          : next.familyBackground === 'wealthy'
          ? 400
          : next.familyBackground === 'middle'
          ? 120
          : next.familyBackground === 'average'
          ? 60
          : 15;
      const allowance = dyn === 'abusive' ? Math.round(baseAllowance * 0.4) : baseAllowance;
      next.cash += allowance;
    }
  }

  // 8a. Annual Appearance Ambient Feed Reactions (Looks < 30 or Looks > 70)
  let appearanceComplimentPopup: ActionResultPopup | null = null;
  if (age >= 7 && !inPrisonThisYear && !next.godhood?.active) {
    const inSchoolAmbient =
      next.education.stage === 'elementary' ||
      next.education.stage === 'high_school' ||
      next.education.stage === 'university';
    const hasCareerAmbient = Boolean(next.career && !next.career.retired);

    if (next.stats.looks < 30) {
      const ambientChance = next.stats.looks < 10 ? 0.65 : 0.45;
      if (rng() < ambientChance) {
        const isSevere = next.stats.looks < 10;
        const pool =
          isSevere && rng() < 0.65
            ? SEVERE_LOW_LOOKS_AMBIENT_LOGS
            : LOW_LOOKS_AMBIENT_LOGS;
        const deltaH = isSevere ? -5 : -3;
        const deltaS = isSevere ? 3 : 2;
        const chosenRemark = randomPick(pool, rng);
        next.stats.happiness = clampStat(next.stats.happiness + deltaH);
        next.stress = clampStat((next.stress ?? 15) + deltaS);
        next.lastAppearanceAmbientAge = age;
        pushLog(chosenRemark, 'negative', { icon: 'appearanceBullying' });
        appearanceComplimentPopup = {
          id: makeId('pop'),
          icon: 'appearanceBullying',
          title: isSevere
            ? { en: 'Harsh Appearance Remark', vi: 'Lời Chê Bai Ngoại Hình Cay Nghiệt' }
            : { en: 'Hurtful Remark About Your Looks', vi: 'Lời Xì Xào Về Ngoại Hình' },
          narrative: chosenRemark,
          tone: 'negative',
          hideActionOutcomeLabel: true,
          deltas: [
            { id: makeId('d'), stat: 'happiness', delta: deltaH },
            { id: makeId('d'), stat: 'stress', delta: deltaS },
          ],
        };
      }
    } else if (
      next.stats.looks > 70 &&
      ((inSchoolAmbient && age >= 11 && age <= 22) ||
        (hasCareerAmbient && age >= 18 && age <= 60))
    ) {
      const ambientChance = next.stats.looks >= 90 ? 0.7 : 0.5;
      if (rng() < ambientChance) {
        const pool = inSchoolAmbient
          ? HIGH_LOOKS_SCHOOL_AMBIENT_LOGS
          : HIGH_LOOKS_WORK_AMBIENT_LOGS;
        const deltaH = applyLooksScaledHappinessDelta(
          next.stats.looks,
          next.stats.looks >= 90 ? 3 : 2
        );
        const chosenCompliment = randomPick(pool, rng);
        next.stats.happiness = clampStat(next.stats.happiness + deltaH);
        next.stress = clampStat((next.stress ?? 15) - 1);
        next.lastAppearanceAmbientAge = age;
        pushLog(chosenCompliment, 'positive', { icon: 'appearanceAdmiration' });
        appearanceComplimentPopup = {
          id: makeId('pop'),
          icon: 'appearanceAdmiration',
          title: inSchoolAmbient
            ? { en: 'Campus Compliment', vi: 'Lời Khen Tại Trường' }
            : { en: 'Glowing Compliment', vi: 'Lời Khen Ngợi Nổi Bật' },
          narrative: chosenCompliment,
          tone: 'positive',
          hideActionOutcomeLabel: true,
          deltas: [
            { id: makeId('d'), stat: 'happiness', delta: deltaH },
            { id: makeId('d'), stat: 'stress', delta: -1 },
          ],
        };
      }
    }
  }

  // 8a-ii. Balanced Genius Trade-Off in Abusive Childhood Households (smarts >= 90, ages 7-17)
  if (
    !inPrisonThisYear &&
    age >= 7 &&
    age <= 17 &&
    next.stats.smarts >= 90 &&
    next.familyDynamic === 'abusive'
  ) {
    next.stress = clampStat((next.stress ?? 15) + 2);
  }

  // 8a-iii. Low-Smarts Everyday Blunders (smarts < 10, Ages 18+, ~25% annual chance) & Intelligence Ambient Feed Reactions (Ages 7-70)
  let ageUpOutcomeFeedback: EventOutcomeFeedbackKind | undefined;
  if (!inPrisonThisYear && !next.godhood?.active) {
    if (age >= 18 && next.stats.smarts < 10 && rng() < 0.25) {
      const blunder = randomPick(LOW_SMARTS_EVERYDAY_BLUNDER_LOGS, rng);
      const actualLossUsd = Math.max(0, Math.min(next.cash, blunder.costUsd));
      next.cash = Math.max(0, next.cash - actualLossUsd);
      next.stats.happiness = clampStat(next.stats.happiness - 2);
      const blunderVars = buildCountryContextVars(next);
      pushLog(interpolateLocalizedText(blunder.text, blunderVars), 'negative', {
        icon: 'everydayBlunder',
        amountUsd: actualLossUsd > 0 ? -actualLossUsd : undefined,
      });
      ageUpOutcomeFeedback = 'disappointed';
    } else if (age >= 7 && age <= 70) {
      const smarts = next.stats.smarts;
      if (smarts < 30) {
        const lowSmartsChance = smarts < 10 ? 0.6 : 0.4;
        if (rng() < lowSmartsChance) {
          const pool =
            smarts < 10
              ? [...SEVERE_LOW_SMARTS_AMBIENT_LOGS, ...LOW_SMARTS_AMBIENT_LOGS]
              : LOW_SMARTS_AMBIENT_LOGS;
          const chosenLine = randomPick(pool, rng);
          next.lastIntelligenceAmbientAge = age;
          pushLog(chosenLine, 'neutral', { icon: 'everydayBlunder' });
        }
      } else if (smarts > 70) {
        const highSmartsChance = smarts >= 90 ? 0.65 : 0.45;
        if (rng() < highSmartsChance) {
          const pool =
            smarts >= 90
              ? [...GENIUS_SMARTS_AMBIENT_LOGS, ...HIGH_SMARTS_AMBIENT_LOGS]
              : HIGH_SMARTS_AMBIENT_LOGS;
          const chosenLine = randomPick(pool, rng);
          next.lastIntelligenceAmbientAge = age;
          pushLog(chosenLine, 'positive', { icon: 'academicProdigy' });
        }
      }
    }
  }

  // 8b. Dynamic Rivals lifecycle
  if (!inPrisonThisYear) {
    const rivalSync = syncAndGenerateRivals(next, rng);
    next.rivals = rivalSync.rivals;
    if (rivalSync.newRival) {
      pushLog(
        {
          en: `A fierce rival emerged: ${rivalSync.newRival.name} (${rivalSync.newRival.title.en})!`,
          vi: `Một đối thủ đáng gờm vừa xuất hiện: ${rivalSync.newRival.name} (${rivalSync.newRival.title.vi})!`,
        },
        'negative',
        { icon: 'rival' }
      );
    }
  }

  // 8c. Untreated Medical Injuries & Poltergeist Curses
  next = tickMedicalInjuriesAndCurses(next, (text, tone, amountUsd, icon) => {
    pushLog(text, tone ?? 'negative', { icon, amountUsd });
  });

  // 8d. Modeling contract requires Looks >= 70%
  const modelAppearanceCheck = enforceModelAppearanceRequirement(next);
  if (modelAppearanceCheck.lostModelJob && modelAppearanceCheck.message) {
    next = modelAppearanceCheck.life;
    pushLog(modelAppearanceCheck.message, 'negative', { icon: 'modelScout' });
  }

  // 9. Mortality check (honors Billionaire Longevity Biohacking past age 120)
  let died = false;
  const bonusYrs = next.longevityBonusYears ?? 0;
  const maxAgeCap = 112 + bonusYrs;
  const ageRiskStart = 78 + Math.floor(bonusYrs * 0.65);
  const mortalityRate = bonusYrs > 0 ? 0.018 : 0.032;

  if (homelessFatal || (next.stats.health <= 0 && !survivedHomelessZeroRoll)) {
    died = true;
    next.alive = false;
    next.causeOfDeath = next.causeOfDeath ?? {
      en: 'Exhaustion and declining health',
      vi: 'Suy kiệt và sức khỏe giảm sút nghiêm trọng',
    };
  } else if (
    age >= maxAgeCap ||
    (age >= ageRiskStart && rng() < (age - (ageRiskStart - 2)) * mortalityRate)
  ) {
    died = true;
    next.alive = false;
    next.causeOfDeath = {
      en: 'Natural causes in old age',
      vi: 'Tuổi cao sức yếu, ra đi thanh thản',
    };
  }

  if (died) {
    pushLog(
      {
        en: `You passed away at age ${age}. Cause: ${next.causeOfDeath?.en}.`,
        vi: `Bạn đã qua đời ở tuổi ${age}. Nguyên nhân: ${next.causeOfDeath?.vi}.`,
      },
      'negative'
    );
    next.logs = [...next.logs, ...newLogs];
    next.history = appendLifeHistorySnapshot(next);
    return { life: next, event: null, deltas: [], died: true };
  }

  if (newLogs.length === 0) {
    if (age === 1) {
      pushLog({
        en: 'You took your very first wobbly steps across the living room!',
        vi: 'Bạn chập chững bước đi những bước đầu tiên quanh phòng khách!',
      });
    } else if (age === 18 && next.career === null && next.education.stage === 'graduated') {
      pushLog({
        en: 'Officially an adult! Time to explore university or career paths.',
        vi: 'Chính thức trưởng thành! Đã đến lúc chọn con đường Đại học hoặc sự nghiệp.',
      });
    } else if (age === 65 && next.career && !next.career.retired) {
      pushLog({
        en: 'You reached traditional retirement age—you may retire anytime in Occupation.',
        vi: 'Bạn đã đến tuổi nghỉ hưu—có thể chọn nghỉ hưu bất cứ lúc nào ở mục Nghề nghiệp.',
      });
    }
  }

  // 10. Two-Pool Event Pacing System:
  //   Pool A — Rare / Extreme Special Encounters (Ghosts/Hauntings, Robbers/Home Invasions, Serial Killers/Stalkers):
  //            Strict 6-year cooldown + escalating curve (~1 encounter every 10 years), tracked exclusively via `lastSpecialEncounterAge`.
  //   Pool B — Ordinary & Daily Life Events (everyday multi-stage dilemmas + classic life events):
  //            Active BitLife-style annual pacing (~80% chance every year), NEVER blocked by the 10-year rare encounter cooldown.
  //   Exempt — Scheduled multi-year story arcs, Age 18 milestone pop-ups, Mutant Awakening, Mutant grounded events, and Divine sandbox.
  let chosenEvent: GameEvent | null = null;
  let chosenMultiStageEvent: ActiveMultiStageEventState | null = null;
  let triggerSanityStabilizeCrisis = false;

  // Always check due multi-year story arcs first — EXEMPT from all cooldowns!
  if (!inPrisonThisYear && !triggerMutantAwakening && !next.godhood?.active) {
    const dueArc = (next.scheduledStoryArcs ?? []).find((a) => a.triggerAge <= age);
    if (dueArc) {
      const arcSpec = getMultiStageEventById(dueArc.arcEventId);
      if (arcSpec) {
        chosenMultiStageEvent = createActiveMultiStageEvent(arcSpec, next);
        next.scheduledStoryArcs = (next.scheduledStoryArcs ?? []).filter(
          (a) => a.id !== dueArc.id
        );
      }
    }
  }

  const blockedByMandatoryMilestone =
    triggerAge18Milestone || triggerKickedOutByParents || triggerMutantAwakening;

  // Mandatory once-per-life school-years event ("Screams Behind the School Gym", Ages 7–17):
  // Fires with priority ahead of ordinary random events once age >= schoolBullyTargetAge,
  // marks hasSeenSchoolBullyEvent immediately, and NEVER modifies lastSpecialEncounterAge.
  if (
    !chosenMultiStageEvent &&
    !blockedByMandatoryMilestone &&
    !inPrisonThisYear &&
    !next.godhood?.active &&
    shouldTriggerSchoolGymBullyEvent(next)
  ) {
    const bullyEvent = createSchoolGymBullyEvent(next);
    if (bullyEvent) {
      chosenMultiStageEvent = bullyEvent;
      next.hasSeenSchoolBullyEvent = true;
    }
  }

  if (chosenMultiStageEvent || blockedByMandatoryMilestone) {
    // Scheduled follow-up arc, mandatory school bully event, or mandatory milestone popup takes priority
  } else if (next.isMutant && !inPrisonThisYear && !next.godhood?.active) {
    if (
      next.mutant?.awakened &&
      next.sanity < 35 &&
      !next.actedThisYear.mg_sanity_stabilize &&
      rng() < 0.45
    ) {
      triggerSanityStabilizeCrisis = true;
    } else {
      // Check Rare Special Encounter roll first for awakened mutants (16+)
      if (age >= 16 && next.mutant?.awakened) {
        const specialPick = pickSpecialEncounterForAge(next, rng);
        if (specialPick) {
          chosenMultiStageEvent = specialPick.activeEvent;
          next.lastSpecialEncounterAge = age;
        }
      }
      // Otherwise fire grounded Mutant-only life events at lively normal pace (NOT locked behind 10-year cooldown!)
      if (!chosenMultiStageEvent && age >= 1 && rng() < 0.78) {
        const mutEv = pickGroundedMutantLifeEvent(next, rng);
        if (mutEv) {
          chosenEvent = mutEv;
          next.seenEventIds = [...next.seenEventIds, mutEv.id];
        }
      }
    }
  } else if (age >= 2 && !inPrisonThisYear && !next.godhood?.active) {
    // Pool A: Check Rare Special Encounter roll FIRST (~1 every 10 years, 6-year strict cooldown)
    const specialPick = pickSpecialEncounterForAge(next, rng);
    if (specialPick) {
      chosenMultiStageEvent = specialPick.activeEvent;
      next.lastSpecialEncounterAge = age;
    } else if (
      isModelScoutEligible(next) &&
      !next.seenEventIds.includes(MODEL_SCOUT_EVENT.id) &&
      rng() < 0.26
    ) {
      // Dedicated Model Scout discovery roll for striking characters (Age > 15 & Looks > 70%)
      chosenEvent = MODEL_SCOUT_EVENT;
      next.seenEventIds = [...next.seenEventIds, MODEL_SCOUT_EVENT.id];
    } else if (rng() < 0.8) {
      // Pool B: Ordinary & Daily Life Events (~80% annual chance, never throttled by 10-year cooldown)
      // Includes School Life (Ages 6-28), Family Life (Ages 12-85), and Everyday Multi-Stage Dilemmas
      if (age >= 6 && rng() < 0.58) {
        const ordinaryMs = pickOrdinaryMultiStageEventForAge(next, rng);
        if (ordinaryMs) {
          chosenMultiStageEvent = ordinaryMs.activeEvent;
        }
      }

      if (!chosenMultiStageEvent) {
        const hasJob = Boolean(next.career && !next.career.retired);
        const isCeo = Boolean(next.career?.isCeo && !next.career.retired && next.company);
        const hasPartner = next.relationships.some(
          (r) => r.alive && (r.role === 'partner' || r.role === 'spouse')
        );
        const hasLivingParent = hasLivingParentForEvents(next);
        const inSchool =
          next.education.stage === 'elementary' ||
          next.education.stage === 'high_school' ||
          next.education.stage === 'university';
        const hasRentedProperty = rentedPropertyCount > 0;
        const nepoAtRisk = Boolean(
          next.nepo?.isNepoBaby &&
            next.nepo.totalSiphonedUsd > 0 &&
            (next.nepo.auditHeat >= 65 || (!next.nepo.protectionActive && next.nepo.auditHeat >= 25))
        );

        const eligible = LIFE_EVENTS.filter((ev) => {
          if (age < ev.minAge || age > ev.maxAge) return false;
          if (ev.id.startsWith('nepo_') && (!next.nepo?.isNepoBaby || next.nepo.totalSiphonedUsd <= 0)) {
            return false;
          }
          if (typeof ev.minLooks === 'number' && next.stats.looks < ev.minLooks) return false;
          if (
            ev.excludeCareerTrackId &&
            next.career?.trackId === ev.excludeCareerTrackId &&
            !next.career.retired
          ) {
            return false;
          }
          if (
            (ev.requiresMiddleClassOrBelow || ev.hardshipEvent) &&
            !isMiddleClassOrBelowHousehold(next)
          ) {
            return false;
          }
          if (ev.requiresJob && !hasJob) return false;
          if (ev.requiresCeo && !isCeo) return false;
          if (ev.requiresPartner && !hasPartner) return false;
          if (ev.requiresLivingParent && !hasLivingParent) return false;
          if (ev.requiresInSchool && !inSchool) return false;
          if (ev.requiresRentedProperty && !hasRentedProperty) return false;
          if (ev.requiresMutant && !next.isMutant) return false;
          if (ev.requiredStoryFlag && !next.storyFlags[ev.requiredStoryFlag]) return false;
          if (ev.forbiddenStoryFlag && next.storyFlags[ev.forbiddenStoryFlag]) return false;
          return true;
        });

        const nepoRaidEligible = eligible.filter((ev) => ev.id.startsWith('nepo_'));
        const callbackEligible = eligible.filter((ev) => Boolean(ev.requiredStoryFlag));
        const ceoEligible = eligible.filter((ev) => ev.requiresCeo);
        const landlordEligible = eligible.filter((ev) => ev.requiresRentedProperty);

        if (nepoAtRisk && nepoRaidEligible.length > 0 && rng() < 0.7) {
          chosenEvent = randomPick(nepoRaidEligible, rng);
          next.seenEventIds = [...next.seenEventIds, chosenEvent.id];
        } else if (callbackEligible.length > 0 && rng() < 0.45) {
          const unseenCb = callbackEligible.filter((ev) => !next.seenEventIds.includes(ev.id));
          chosenEvent = randomPick(unseenCb.length > 0 ? unseenCb : callbackEligible, rng);
          next.seenEventIds = [...next.seenEventIds, chosenEvent.id];
        } else if (isCeo && ceoEligible.length > 0 && rng() < 0.34) {
          const unseenCeo = ceoEligible.filter((ev) => !next.seenEventIds.includes(ev.id));
          chosenEvent = randomPick(unseenCeo.length > 0 ? unseenCeo : ceoEligible, rng);
          next.seenEventIds = [...next.seenEventIds, chosenEvent.id];
        } else if (hasRentedProperty && landlordEligible.length > 0 && rng() < 0.28) {
          const unseenLandlord = landlordEligible.filter(
            (ev) => !next.seenEventIds.includes(ev.id)
          );
          chosenEvent = randomPick(
            unseenLandlord.length > 0 ? unseenLandlord : landlordEligible,
            rng
          );
          next.seenEventIds = [...next.seenEventIds, chosenEvent.id];
        } else {
          const hardshipEligible = eligible.filter((ev) => ev.hardshipEvent);
          if (
            next.familyBackground === 'poor' &&
            isMiddleClassOrBelowHousehold(next) &&
            hardshipEligible.length > 0 &&
            rng() < 0.34
          ) {
            const unseenHardship = hardshipEligible.filter(
              (ev) => !next.seenEventIds.includes(ev.id)
            );
            chosenEvent = randomPick(
              unseenHardship.length > 0 ? unseenHardship : hardshipEligible,
              rng
            );
            next.seenEventIds = [...next.seenEventIds, chosenEvent.id];
          } else {
            const unseen = eligible.filter((ev) => !next.seenEventIds.includes(ev.id));
            const pool = unseen.length > 0 ? unseen : eligible;
            if (pool.length > 0) {
              const scamIds = new Set([
                'elder_scam_call',
                'extra_adult_freelance_scam',
                'chain_crypto_bro_1',
                'chain_crypto_bro_2',
                'adult_crypto_cousin',
                'var_stock_rumor',
                'cultural_tra_chanh_pitch',
                'var_food_truck_pitch',
              ]);
              if (next.stats.smarts < 30) {
                const scamMult = next.stats.smarts < 10 ? 3.5 : 2.5;
                const weights = pool.map((ev) => (scamIds.has(ev.id) ? scamMult : 1));
                const totalW = weights.reduce((a, b) => a + b, 0);
                let roll = rng() * totalW;
                let picked = pool[pool.length - 1];
                for (let idx = 0; idx < pool.length; idx += 1) {
                  roll -= weights[idx];
                  if (roll <= 0) {
                    picked = pool[idx];
                    break;
                  }
                }
                chosenEvent = picked;
              } else {
                chosenEvent = randomPick(pool, rng);
              }
              next.seenEventIds = [...next.seenEventIds, chosenEvent.id];
            }
          }
        }

        if (!chosenEvent && age >= 14) {
          const fallbackOrdinary = pickOrdinaryMultiStageEventForAge(next, rng);
          if (fallbackOrdinary) {
            chosenMultiStageEvent = fallbackOrdinary.activeEvent;
          }
        }
      }
    }
  }

  if (newLogs.length === 0 && !chosenEvent && !chosenMultiStageEvent) {
    const ambientPool: LocalizedText[] =
      age < 6
        ? [
            {
              en: `Turned ${age}. Spent the year growing up happily at home with family.`,
              vi: `Bước sang tuổi ${age}. Một năm tuổi thơ êm đềm lớn lên trong vòng tay gia đình.`,
            },
            {
              en: `Turned ${age}. Learned new words and explored the neighborhood safely.`,
              vi: `Bước sang tuổi ${age}. Học thêm nhiều điều mới mẻ và khám phá thế giới xung quanh.`,
            },
          ]
        : age < 18
        ? [
            {
              en: `Turned ${age}. Kept up with classes, homework, and quiet afternoons with friends.`,
              vi: `Bước sang tuổi ${age}. Duy trì nề nếp học tập ổn định và những buổi chiều bình yên bên bạn bè.`,
            },
            {
              en: `Turned ${age}. A calm school year passed with steady personal growth.`,
              vi: `Bước sang tuổi ${age}. Một năm học yên ả trôi qua với những bước trưởng thành vững vàng.`,
            },
          ]
        : age < 60
        ? [
            {
              en: `Turned ${age}. Focused on daily routines, steady habits, and personal responsibilities.`,
              vi: `Bước sang tuổi ${age}. Tập trung vào nhịp sống thường nhật, thói quen ổn định và trách nhiệm cá nhân.`,
            },
            {
              en: `Turned ${age}. A steady, uneventful year passed in ${next.cityName.en}.`,
              vi: `Bước sang tuổi ${age}. Một năm bình yên, ổn định trôi qua tại ${next.cityName.vi}.`,
            },
          ]
        : [
            {
              en: `Turned ${age}. Enjoyed quiet mornings, light walks, and reflective conversations.`,
              vi: `Bước sang tuổi ${age}. Tận hưởng những buổi sáng thanh thản, đi dạo nhẹ nhàng và trò chuyện cùng người thân.`,
            },
            {
              en: `Turned ${age}. A peaceful year passed at an unhurried pace.`,
              vi: `Bước sang tuổi ${age}. Một năm an yên trôi qua chậm rãi và nhẹ nhàng.`,
            },
          ];
    pushLog(randomPick(ambientPool, rng));
  }

  const martialYearTick = tickMartialArtsYear(next);
  next.martialArtsProfile = martialYearTick.profile;

  next.logs = [...next.logs, ...newLogs];
  next.history = appendLifeHistorySnapshot(next);
  return {
    life: next,
    event: chosenEvent,
    multiStageEvent: chosenMultiStageEvent,
    deltas: [],
    died: false,
    ambushCombat,
    ambushBulletHellTier,
    triggerMutantAwakening,
    triggerSanityStabilizeCrisis,
    triggerAge18Milestone,
    triggerKickedOutByParents,
    corporateFiscalReport: ageUpCorporateFiscalReport,
    corporateBankruptcySummary: ageUpCorporateBankruptcy,
    corporateDilemma: ageUpCorporateDilemma,
    pendingScoutOffer: sportsSocialTick.pendingScoutOffer,
    pendingSportMinigame: sportsSocialTick.pendingSportMinigame,
    pendingHallOfFame: sportsSocialTick.pendingHallOfFame,
    pendingMartialInviteTier: martialYearTick.inviteTier,
    appearanceComplimentPopup,
    housingNoticePopup,
    ...(parentDeaths.length > 0 ? { parentDeaths } : {}),
    outcomeFeedback: ageUpOutcomeFeedback,
  };
}

export function resolveEventChoice(
  life: LifeState,
  event: GameEvent,
  choiceId: string,
  rng = Math.random
): ActionResult {
  const choice: EventChoice =
    event.choices.find((c) => c.id === choiceId) ?? event.choices[0];

  const totalWeight = choice.outcomes.reduce((acc, o) => acc + o.weight, 0);
  let roll = rng() * totalWeight;
  let picked = choice.outcomes[0];
  for (const outcome of choice.outcomes) {
    roll -= outcome.weight;
    if (roll <= 0) {
      picked = outcome;
      break;
    }
  }

  const applied = applyStatDelta(life, picked.effects);
  let next = applied.next;
  const deltas = applied.deltas;
  const country = getCountry(next.countryCode);

  if (picked.setStoryFlag) {
    next.storyFlags = {
      ...(next.storyFlags ?? {}),
      [picked.setStoryFlag]: true,
    };
  }

  if (event.category === 'viral' && (picked.effects.cash ?? 0) > 0) {
    next.viralMoments += 1;
  }

  if (picked.startCareerTrackId === 'model') {
    next = enrollInModelCareer(next);
  }

  if (picked.addPartner) {
    const alreadyHasPartner = next.relationships.some(
      (r) => r.alive && (r.role === 'partner' || r.role === 'spouse')
    );
    if (!alreadyHasPartner) {
      const pGender: Gender = rng() < 0.5 ? 'female' : 'male';
      const pApp = pickDefaultAppearanceForCountry(country.code, {}, rng);
      next.relationships = [
        ...next.relationships,
        {
          id: makeId('p'),
          name: generateRandomName(country, pGender),
          role: 'partner',
          gender: pGender,
          age: Math.max(13, next.age + Math.floor(rng() * 3) - 1),
          relationship: 70 + Math.floor(rng() * 20),
          alive: true,
          race: pApp.race,
          skinTone: pApp.skinTone,
          hairColor: pApp.hairColor,
          eyeColor: pApp.eyeColor,
        },
      ];
    }
  }

  if (picked.addFriend) {
    const fGender: Gender = rng() < 0.5 ? 'female' : 'male';
    const fApp = pickDefaultAppearanceForCountry(country.code, {}, rng);
    next.relationships = [
      ...next.relationships,
      {
        id: makeId('p'),
        name: generateRandomName(country, fGender),
        role: 'friend',
        gender: fGender,
        age: Math.max(6, next.age + Math.floor(rng() * 3) - 1),
        relationship: 68 + Math.floor(rng() * 20),
        alive: true,
        race: fApp.race,
        skinTone: fApp.skinTone,
        hairColor: fApp.hairColor,
        eyeColor: fApp.eyeColor,
      },
    ];
  }

  if (picked.addPrisonYears && picked.addPrisonYears > 0) {
    next.prisonYearsLeft += picked.addPrisonYears;
    next.crimesCommitted += 1;
    if (next.career && !next.career.retired) {
      next.formerCareers = [...next.formerCareers, next.career.title];
      next.career = null;
      next.company = null;
      next.presidency = null;
    }
    const prisonSanity = applyStatDelta(next, { sanity: -15 });
    next = prisonSanity.next;
  }

  if (next.stats.health <= 0 || picked.causeDeath) {
    next.alive = false;
    next.causeOfDeath = picked.causeDeath ?? {
      en: 'Fatal accident',
      vi: 'Tai nạn nghiêm trọng',
    };
  }

  if (picked.nepoEffects && next.nepo) {
    const ne = picked.nepoEffects;
    if (typeof ne.confiscateCashPct === 'number' && ne.confiscateCashPct > 0 && next.cash > 0) {
      const seized = Math.round(next.cash * Math.min(0.95, ne.confiscateCashPct));
      next.cash = Math.max(0, next.cash - seized);
      deltas.push({ id: makeId('d'), stat: 'cash', delta: -seized });
    }
    let nextHeat = next.nepo.auditHeat;
    if (ne.clearAudit) {
      nextHeat = 15;
    } else if (typeof ne.auditHeatDelta === 'number') {
      nextHeat = clampStat(nextHeat + ne.auditHeatDelta);
    }
    next.nepo = {
      ...next.nepo,
      auditHeat: nextHeat,
    };
    if (ne.fleeCountry) {
      const abroad = COUNTRIES.filter((c) => c.code !== next.countryCode);
      const exile = abroad[Math.floor(rng() * abroad.length)] ?? COUNTRIES[1];
      next.countryCode = exile.code;
      next.cityName = exile.cities[0];
      if (next.career && !next.career.retired) {
        next.formerCareers = [...next.formerCareers, next.career.title];
        next.career = null;
        next.company = null;
        next.presidency = null;
      }
      next.nepo = {
        ...next.nepo,
        protectionActive: false,
      };
    }
  }

  if (picked.companyEffects && next.company) {
    const ce = picked.companyEffects;
    const co = next.company;
    const nextRev = ce.revenueFactor
      ? Math.max(400_000, Math.round(co.annualRevenue * ce.revenueFactor))
      : co.annualRevenue;
    next.company = {
      ...co,
      cashReserves: co.cashReserves + (ce.cashDelta ?? 0),
      annualRevenue: nextRev,
      employeeMorale: clampStat(co.employeeMorale + (ce.moraleDelta ?? 0)),
      brandReputation: clampStat(co.brandReputation + (ce.reputationDelta ?? 0)),
      boardApproval: clampStat(co.boardApproval + (ce.boardDelta ?? 0)),
      marketSharePct: Math.min(
        95,
        Math.max(0.5, Number((co.marketSharePct + (ce.marketShareDelta ?? 0)).toFixed(1)))
      ),
    };
  }

  if (event.id === 'landlord_lease_renewal' && choiceId === 'sign_renewal') {
    let boosted = false;
    next.assets = next.assets.map((a) => {
      if (!boosted && a.category === 'realestate' && a.housingStatus === 'rent_out') {
        boosted = true;
        const currentYield = a.rentYieldPct ?? 0.075;
        return {
          ...a,
          rentYieldPct: Math.min(0.115, Number((currentYield * 1.1).toFixed(4))),
        };
      }
      return a;
    });
  }

  const netPositive =
    (picked.effects.happiness ?? 0) +
      (picked.effects.health ?? 0) +
      (picked.effects.smarts ?? 0) +
      (picked.effects.looks ?? 0) +
      ((picked.effects.cash ?? 0) > 0 ? 5 : (picked.effects.cash ?? 0) < -50 ? -5 : 0) >=
    0;

  const tone: LogEntry['tone'] = picked.addPrisonYears
    ? 'crime'
    : !next.alive
    ? 'negative'
    : netPositive
    ? 'positive'
    : 'negative';

  const resolvedOutcomeText = interpolateLocalizedText(
    picked.text,
    buildCountryContextVars(next)
  );
  next = appendLog(next, resolvedOutcomeText, tone);

  if (applied.snappedInsane) {
    next = appendLog(
      next,
      {
        en: 'Your sanity hit 0%—your mutant mind shattered and you have Gone Insane!',
        vi: 'Độ tỉnh táo chạm mức 0%—tâm trí dị nhân tan vỡ và bạn đã Hóa Điên!',
      },
      'crime',
      undefined,
      { icon: 'sanity' }
    );
  }

  const resolvedEventTone = getEventVisualTone({
    eventTone: event.eventTone,
    dangerCue: event.dangerCue,
    category: event.category,
    id: event.id,
    icon: event.icon,
    title: event.title,
  });

  const outcomeFeedback = detectEventOutcomeFeedback({
    feedbackCue: picked.feedbackCue,
    disappointmentKind: picked.disappointmentKind,
    eventTone: resolvedEventTone,
    choiceId: choice.id,
    choiceLabel: choice.label,
    text: resolvedOutcomeText,
    tone,
    healthDelta: picked.effects.health ?? 0,
    cashDelta: picked.effects.cash,
    happinessDelta: picked.effects.happiness,
    died: !next.alive,
  });

  const disappointmentKind = resolveDisappointmentKind({
    disappointmentKind: picked.disappointmentKind,
    eventTone: resolvedEventTone,
    outcomeFeedback,
    choiceId: choice.id,
    choiceLabel: choice.label,
    text: resolvedOutcomeText,
    tone,
    cashDelta: picked.effects.cash,
    happinessDelta: picked.effects.happiness,
  });
  const missedGoodChance = disappointmentKind === 'missed_chance';

  return {
    life: next,
    deltas,
    message: resolvedOutcomeText,
    tone,
    sound: !next.alive ? 'death' : tone === 'positive' ? 'positive' : 'negative',
    outcomeFeedback,
    ...(disappointmentKind
      ? {
          disappointmentKind,
          ...(missedGoodChance ? { missedGoodChance: true } : {}),
          title: event.title,
          icon: event.icon,
        }
      : {}),
  };
}

// ===================== EDUCATION ACTIONS =====================

export type SchoolActionId =
  | 'studyHarder'
  | 'libraryCram'
  | 'joinClub'
  | 'skipClass'
  | 'askTuitionHelp';

export function performSchoolAction(
  life: LifeState,
  actionId: SchoolActionId,
  rng = Math.random
): ActionResult {
  const ed = life.education;
  const inSchool =
    ed.stage === 'elementary' ||
    ed.stage === 'high_school' ||
    ed.stage === 'university';

  if (!inSchool) {
    return {
      life,
      deltas: [],
      message: { en: 'You are not currently enrolled in school.', vi: 'Bạn hiện không theo học tại trường.' },
      tone: 'neutral',
      sound: 'click',
    };
  }

  if (life.yearlySchoolActions >= MAX_YEARLY_SCHOOL_ACTIONS) {
    const msg: LocalizedText = {
      en: 'You used all 3 school actions for this year. Age up to continue!',
      vi: 'Bạn đã dùng hết 3 lượt hành động học đường năm nay. Hãy sang tuổi mới!',
    };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }

  if (actionId === 'askTuitionHelp' && life.actedThisYear.askTuitionHelp) {
    const msg: LocalizedText = {
      en: 'You already asked your parents for money this year.',
      vi: 'Bạn đã xin tiền gia đình trong năm nay rồi.',
    };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }

  let next = {
    ...life,
    yearlySchoolActions: life.yearlySchoolActions + 1,
    actedThisYear: { ...life.actedThisYear },
  };

  const applyBracketGpaDelta = (
    edState: LifeState['education'],
    delta4: number
  ): LifeState['education'] => {
    if (edState.stage === 'university') {
      return { ...edState, uniGpa: clampGpa4((edState.uniGpa ?? 2.85) + delta4) };
    }
    if (edState.stage === 'elementary' || next.age <= 10) {
      return {
        ...edState,
        primaryGpa: clampGpa4((edState.primaryGpa ?? 2.75) + delta4),
      };
    }
    if (next.age <= 14) {
      return {
        ...edState,
        middleSchoolGpa: clampGpa4((edState.middleSchoolGpa ?? 2.8) + delta4),
      };
    }
    const updatedHs: LifeState['education'] = {
      ...edState,
      highSchoolGpa: clampGpa4((edState.highSchoolGpa ?? 2.8) + delta4),
    };
    return {
      ...updatedHs,
      meritScholarshipPct: calculateMeritScholarshipPct(updatedHs, next.stats.smarts),
    };
  };

  const studyMult = getStudySmartsMultiplier(next.stats.smarts);

  switch (actionId) {
    case 'studyHarder': {
      const outcome = pickWeightedOutcome('studyHarder', rng);
      const applied = applyStatDelta(next, { ...(outcome.delta ?? {}), stress: 5 });
      next = applied.next;
      const rawGpaPts = outcome.gpaDelta ?? 6;
      const gpaPts =
        rawGpaPts > 0 ? Math.max(1, Math.round(rawGpaPts * studyMult)) : rawGpaPts;
      next.education = applyBracketGpaDelta(
        { ...next.education, gpa: clampStat(next.education.gpa + gpaPts) },
        Number((rawGpaPts * 0.04 * (rawGpaPts > 0 ? studyMult : 1)).toFixed(2))
      );
      return {
        life: appendLog(next, outcome.text, outcome.tone, undefined, { icon: 'studyHarder' }),
        deltas: applied.deltas,
        message: outcome.text,
        tone: outcome.tone,
        sound: outcome.tone === 'negative' ? 'negative' : 'positive',
        icon: 'studyHarder',
        title: { en: 'Study Harder', vi: 'Học tập chăm chỉ' },
      };
    }
    case 'libraryCram': {
      const outcome = pickWeightedOutcome('libraryCram', rng);
      const applied = applyStatDelta(next, outcome.delta);
      next = applied.next;
      const rawGpaPts = outcome.gpaDelta ?? 4;
      const gpaPts =
        rawGpaPts > 0 ? Math.max(1, Math.round(rawGpaPts * studyMult)) : rawGpaPts;
      next.education = applyBracketGpaDelta(
        { ...next.education, gpa: clampStat(next.education.gpa + gpaPts) },
        Number((rawGpaPts * 0.04 * (rawGpaPts > 0 ? studyMult : 1)).toFixed(2))
      );
      return {
        life: appendLog(next, outcome.text, outcome.tone, undefined, { icon: 'library' }),
        deltas: applied.deltas,
        message: outcome.text,
        tone: outcome.tone,
        sound: outcome.tone === 'negative' ? 'negative' : 'positive',
        icon: 'library',
        title: { en: 'Library Cram Session', vi: 'Ôn thi tại thư viện' },
      };
    }
    case 'joinClub': {
      const outcome = pickWeightedOutcome('joinClub', rng);
      const applied = applyStatDelta(next, outcome.delta);
      next = applied.next;
      next.education = {
        ...next.education,
        popularity: clampStat(
          next.education.popularity + (outcome.popularityDelta ?? (outcome.tone === 'negative' ? -2 : 10))
        ),
      };
      if (outcome.tone !== 'negative' && rng() < 0.35) {
        const country = getCountry(next.countryCode);
        const fGender: Gender = rng() < 0.5 ? 'female' : 'male';
        next.relationships = [
          ...next.relationships,
          {
            id: makeId('p'),
            name: generateRandomName(country, fGender),
            role: 'friend',
            gender: fGender,
            age: next.age,
            relationship: 72,
            alive: true,
          },
        ];
      }
      return {
        life: appendLog(next, outcome.text, outcome.tone, undefined, { icon: 'schoolClub' }),
        deltas: applied.deltas,
        message: outcome.text,
        tone: outcome.tone,
        sound: outcome.tone === 'negative' ? 'negative' : 'positive',
        icon: 'schoolClub',
        title: { en: 'School Club Activity', vi: 'Hoạt động Câu lạc bộ' },
      };
    }
    case 'skipClass': {
      const outcome = pickWeightedOutcome('skipClass', rng);
      const applied = applyStatDelta(next, outcome.delta);
      next = applied.next;
      const gpaPts = outcome.gpaDelta ?? -5;
      next.education = applyBracketGpaDelta(
        { ...next.education, gpa: clampStat(next.education.gpa + gpaPts) },
        gpaPts * 0.04
      );
      return {
        life: appendLog(next, outcome.text, outcome.tone, undefined, { icon: 'skipClass' }),
        deltas: applied.deltas,
        message: outcome.text,
        tone: outcome.tone,
        sound: outcome.tone === 'negative' ? 'negative' : 'click',
        icon: 'skipClass',
        title: { en: 'Skip Class', vi: 'Trốn tiết học' },
      };
    }
    case 'askTuitionHelp': {
      next.actedThisYear.askTuitionHelp = true;
      const dyn = next.familyDynamic ?? (next.isOrphan ? 'orphan' : 'loving');
      const hasLivingParent = next.relationships.some(
        (p) => (p.role === 'mother' || p.role === 'father') && p.alive
      );
      if (dyn === 'orphan' || dyn === 'parentless' || !hasLivingParent) {
        const msg: LocalizedText = {
          en: 'You have no living parents to ask for tuition assistance.',
          vi: 'Bạn không còn cha mẹ để nhờ hỗ trợ học phí.',
        };
        return {
          life: appendLog(next, msg, 'neutral'),
          deltas: [],
          message: msg,
          tone: 'neutral',
          sound: 'negative',
        };
      }
      const bg = next.familyBackground;
      if (bg === 'poor') {
        const msg: LocalizedText = {
          en: 'Your parents apologized—they cannot spare extra money for tuition.',
          vi: 'Bố mẹ rưng rưng xin lỗi—gia đình hiện không đủ khả năng hỗ trợ học phí.',
        };
        return {
          life: appendLog(next, msg, 'negative'),
          deltas: [],
          message: msg,
          tone: 'negative',
          sound: 'negative',
        };
      }
      const baseChance =
        bg === 'elite' ? 1 : bg === 'wealthy' ? 0.92 : bg === 'middle' ? 0.75 : 0.45;
      const chance =
        dyn === 'loving'
          ? Math.min(1, baseChance * 1.15)
          : dyn === 'divorced'
          ? baseChance * 0.85
          : dyn === 'abusive'
          ? baseChance * 0.35
          : baseChance;
      const amountUsd =
        bg === 'elite'
          ? 15000
          : bg === 'wealthy'
          ? 6000
          : bg === 'middle'
          ? 2000
          : 500;

      if (rng() < chance) {
        const applied = applyStatDelta(next, { cash: amountUsd, happiness: 5 });
        next = applied.next;
        const msg: LocalizedText = {
          en: 'Parents sent generous tuition support!',
          vi: 'Bố mẹ gửi tiền hỗ trợ học phí cho bạn!',
        };
        return {
          life: appendLog(next, msg, 'positive', undefined, {
            icon: 'tuitionHelp',
            amountUsd,
          }),
          deltas: applied.deltas,
          message: msg,
          tone: 'positive',
          sound: 'positive',
        };
      }

      const msg: LocalizedText = {
        en: 'Your parents felt budget was tight this semester and declined.',
        vi: 'Bố mẹ báo kỳ này chi tiêu eo hẹp nên chưa thể chu cấp thêm.',
      };
      return {
        life: appendLog(next, msg, 'neutral'),
        deltas: [],
        message: msg,
        tone: 'neutral',
        sound: 'negative',
      };
    }
  }
}

export function performStudyHarder(life: LifeState): ActionResult {
  return performSchoolAction(life, 'studyHarder');
}

export function dropOutSchool(life: LifeState): ActionResult {
  const ed = life.education;
  if (ed.stage === 'elementary') {
    const msg: LocalizedText = {
      en: 'Elementary school is mandatory—you cannot drop out yet.',
      vi: 'Bậc Tiểu học là bắt buộc—bạn chưa thể bỏ học.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (ed.stage !== 'high_school' && ed.stage !== 'university') {
    return {
      life,
      deltas: [],
      message: { en: 'Not enrolled in school.', vi: 'Hiện không đi học.' },
      tone: 'neutral',
      sound: 'click',
    };
  }
  if (ed.stage === 'high_school' && life.age < 15) {
    const msg: LocalizedText = {
      en: 'Wait until age 15+ before leaving high school.',
      vi: 'Cần đủ 15 tuổi mới có thể quyết định bỏ học.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  const next: LifeState = {
    ...life,
    education: {
      ...ed,
      stage: ed.stage === 'university' ? 'graduated' : 'none',
      major: null,
      uniYearsDone: 0,
    },
  };
  const applied = applyStatDelta(next, { happiness: -2, smarts: -4 });
  const msg: LocalizedText = {
    en: 'You dropped out of school to chart your own path.',
    vi: 'Bạn đã quyết định bỏ học để tự lập con đường riêng.',
  };
  return {
    life: appendLog(applied.next, msg, 'negative'),
    deltas: applied.deltas,
    message: msg,
    tone: 'negative',
    sound: 'negative',
  };
}

export interface EnrollUniOptions {
  universityId?: string;
  useMeritScholarship?: boolean;
  loanType?: 'gov' | 'private';
}

export function computeUniversityEnrollmentCost(
  life: LifeState,
  uni: UniversitySpec,
  useMeritScholarship: boolean
): {
  isStudyAbroad: boolean;
  meritScholarshipPct: number;
  appliedScholarshipPct: number;
  grossAnnualUsd: number;
  afterMeritAnnualUsd: number;
  netAnnualUsd: number;
  net4YrUsd: number;
} {
  const isStudyAbroad = uni.countryCode !== life.countryCode;
  const domesticFullRideEligible =
    !isStudyAbroad &&
    (Boolean(life.hasFullRideScholarship) ||
      Boolean(life.education.hasFullRideScholarship) ||
      (life.stats.smarts >= 85 && (life.education.highSchoolGpa ?? 0) >= 3.5));
  const meritScholarshipPct = domesticFullRideEligible
    ? 100
    : calculateMeritScholarshipPct(
        {
          ...life.education,
          hasFullRideScholarship: false,
        },
        life.stats.smarts
      );
  const appliedScholarshipPct = useMeritScholarship ? meritScholarshipPct : 0;
  const { grossAnnualUsd, netAnnualUsd: afterMeritAnnualUsd } = getDiscountedAnnualTuitionUsd(
    uni,
    life.countryCode,
    appliedScholarshipPct
  );
  // Parents' family tuition coverage applies to domestic tuition (or 50% for Wealthy/Elite abroad)
  const rawCoverage = getTuitionCoverageFraction(life.familyBackground);
  const effectiveCoverage = isStudyAbroad ? rawCoverage * 0.5 : rawCoverage;
  const netAnnualUsd = Math.max(0, Math.round(afterMeritAnnualUsd * (1 - effectiveCoverage)));
  const net4YrUsd = netAnnualUsd * 4;
  return {
    isStudyAbroad,
    meritScholarshipPct,
    appliedScholarshipPct,
    grossAnnualUsd,
    afterMeritAnnualUsd,
    netAnnualUsd,
    net4YrUsd,
  };
}

export function performExtracurricular(
  life: LifeState,
  activityId: ExtracurricularId
): ActionResult {
  const res = performExtracurricularAction(life, activityId);
  const deltas: FloatingStatPill[] = [];
  if (res.smartsDelta !== 0) deltas.push({ id: makeId('d'), stat: 'smarts', delta: res.smartsDelta });
  if (res.happinessDelta !== 0) deltas.push({ id: makeId('d'), stat: 'happiness', delta: res.happinessDelta });
  if (res.healthDelta !== 0) deltas.push({ id: makeId('d'), stat: 'health', delta: res.healthDelta });
  return {
    life: res.life,
    deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'positive' ? 'positive' : 'click',
  };
}

export function submitEntranceExam(
  life: LifeState,
  input: ExamSubmissionInput
): ActionResult {
  if (life.age < 18) {
    const msg: LocalizedText = {
      en: 'University Entrance Exams open at age 18.',
      vi: 'Kỳ thi Tuyển sinh Đại học mở từ năm 18 tuổi.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const record = evaluateEntranceExam(life, input);
  const next: LifeState = {
    ...life,
    education: {
      ...life.education,
      entranceExamsByCountry: {
        ...(life.education.entranceExamsByCountry ?? {}),
        [record.countryCode]: record,
      },
    },
  };
  const breakdownEn = record.subjectBreakdown
    .map((b) => `${b.subjectName.en}: ${b.scoreLabel}`)
    .join(' · ');
  const breakdownVi = record.subjectBreakdown
    .map((b) => `${b.subjectName.vi}: ${b.scoreLabel}`)
    .join(' · ');
  const msg: LocalizedText = {
    en: breakdownEn
      ? `Completed Entrance Exam — ${record.displayLabel.en} (${breakdownEn})`
      : `Completed Entrance Exam — ${record.displayLabel.en}`,
    vi: breakdownVi
      ? `Hoàn tất Kỳ thi Tuyển sinh — ${record.displayLabel.vi} (${breakdownVi})`
      : `Hoàn tất Kỳ thi Tuyển sinh — ${record.displayLabel.vi}`,
  };
  return {
    life: appendLog(next, msg, 'milestone', undefined, { icon: 'entranceExam' }),
    deltas: [],
    title: {
      en: 'National Exam Results',
      vi: 'Kết Quả Kỳ Thi Quốc Gia',
    },
    icon: 'entranceExam',
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function resolvePostGradVisa(
  life: LifeState,
  decision: 'stay' | 'return'
): ActionResult {
  const res = resolveStudyAbroadVisaDecision(life, decision);
  return {
    life: res.life,
    deltas: [],
    message: res.message,
    tone: 'positive',
    sound: 'positive',
  };
}

export function enrollInUniversity(
  life: LifeState,
  majorId: MajorId,
  paymentMode: 'cash' | 'loan' | 'scholarship',
  options?: EnrollUniOptions
): ActionResult {
  const major = MAJORS.find((m) => m.id === majorId);
  if (!major) {
    return { life, deltas: [], message: { en: 'Invalid major.', vi: 'Ngành học không hợp lệ.' }, tone: 'negative', sound: 'negative' };
  }

  // New real-university admission path (121 universities across VN, US, KR, JP, UK)
  if (options?.universityId) {
    const uni = getUniversityById(options.universityId);
    if (!uni) {
      return { life, deltas: [], message: { en: 'University not found.', vi: 'Không tìm thấy trường đại học.' }, tone: 'negative', sound: 'negative' };
    }
    const exam = life.education.entranceExamsByCountry?.[uni.countryCode];
    const adm = checkUniversityAdmission(uni, exam, life.education.highSchoolGpa ?? 2.8, {
      directAdmissionUnlocked: life.education.directAdmissionUnlocked,
      homeCountryCode: life.education.homeCountryCode ?? life.countryCode,
      smarts: life.stats.smarts,
      majorId,
    });
    if (!adm.eligible) {
      return {
        life,
        deltas: [],
        message: adm.reason ?? { en: 'Admission requirements not met.', vi: 'Chưa đủ điều kiện trúng tuyển.' },
        tone: 'negative',
        sound: 'negative',
      };
    }

    const isAbroadUni = uni.countryCode !== life.countryCode;
    const autoFullRide =
      !isAbroadUni &&
      paymentMode !== 'loan' &&
      (Boolean(life.hasFullRideScholarship) ||
        Boolean(life.education.hasFullRideScholarship) ||
        (life.stats.smarts >= 85 && (life.education.highSchoolGpa ?? 0) >= 3.5));
    const useMerit =
      paymentMode === 'scholarship' || Boolean(options.useMeritScholarship) || autoFullRide;
    const cost = computeUniversityEnrollmentCost(
      paymentMode === 'loan' && !options.useMeritScholarship
        ? {
            ...life,
            hasFullRideScholarship: false,
            education: { ...life.education, hasFullRideScholarship: false },
          }
        : life,
      uni,
      useMerit
    );

    if (paymentMode === 'scholarship' && cost.meritScholarshipPct <= 0) {
      const msg: LocalizedText = {
        en: 'Your Merit Scholarship is 0%—build School GPA and Off-School Activities first.',
        vi: 'Mức Học bổng Thành tích hiện là 0%—hãy nâng GPA và Hoạt động ngoại khóa trước.',
      };
      return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
    }

    if ((paymentMode === 'cash' || paymentMode === 'scholarship') && life.cash < cost.net4YrUsd) {
      const msg: LocalizedText = {
        en: 'Not enough cash for the remaining 4-year tuition after scholarship.',
        vi: 'Không đủ tiền mặt để đóng phần học phí 4 năm còn lại sau học bổng.',
      };
      return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
    }

    let next: LifeState = { ...life };
    let deltas: FloatingStatPill[] = [];
    if (paymentMode === 'loan') {
      const applied = applyStatDelta(next, { happiness: 5, smarts: 4 });
      next = applied.next;
      deltas = applied.deltas;
      const loanKind = options.loanType ?? 'gov';
      const nextGov = (next.education.govStudentLoan ?? 0) + (loanKind === 'gov' ? cost.net4YrUsd : 0);
      const nextPriv = (next.education.privateStudentLoan ?? 0) + (loanKind === 'private' ? cost.net4YrUsd : 0);
      next.education = {
        ...next.education,
        govStudentLoan: nextGov,
        privateStudentLoan: nextPriv,
        studentLoan: next.education.studentLoan + cost.net4YrUsd,
      };
    } else {
      const applied = applyStatDelta(next, {
        cash: -cost.net4YrUsd,
        happiness: paymentMode === 'scholarship' ? 10 : 6,
        smarts: 4,
      });
      next = applied.next;
      deltas = applied.deltas;
    }

    const homeCode = next.education.homeCountryCode ?? next.countryCode;
    const isAbroad = uni.countryCode !== next.countryCode;
    const targetCountry = getCountry(uni.countryCode);

    if (isAbroad) {
      if (next.career && !next.career.retired) {
        next.formerCareers = [...next.formerCareers, next.career.title];
        next.career = null;
        next.company = null;
        next.presidency = null;
      }
      next.countryCode = targetCountry.code;
      next.cityName = targetCountry.cities[0];
    }

    next.education = {
      ...next.education,
      stage: 'university',
      schoolName: uni.name,
      major: major.id,
      uniYearsDone: 0,
      uniGpa: clampGpa4(next.education.highSchoolGpa ?? 2.85),
      uniGraduationGpa: null,
      universityId: uni.id,
      universityTier: uni.tier,
      universityCountryCode: uni.countryCode,
      homeCountryCode: homeCode,
      isStudyAbroad: isAbroad,
      meritScholarshipPct: cost.appliedScholarshipPct,
      hasFullRideScholarship: autoFullRide || next.education.hasFullRideScholarship,
      postGradVisaPending: false,
    };
    if (autoFullRide) {
      next.hasFullRideScholarship = true;
    }

    // Attending university removes the staying-with-parents housing option
    next.housing = {
      ...(next.housing ?? createDefaultHousingState(next.age)),
      livingWithParents: false,
    };

    const tierLabel = TIER_LABELS[uni.tier];
    const scholarNoteEn = cost.appliedScholarshipPct > 0 ? ` (${cost.appliedScholarshipPct}% Merit Scholarship)` : '';
    const scholarNoteVi = cost.appliedScholarshipPct > 0 ? ` (Học bổng ${cost.appliedScholarshipPct}%)` : '';
    const msg: LocalizedText = isAbroad
      ? {
          en: `Accepted to Study Abroad at ${uni.name.en} [${tierLabel.en}] for ${major.name.en}${scholarNoteEn}!`,
          vi: `Trúng tuyển Du học tại ${uni.name.vi} [${tierLabel.vi}] ngành ${major.name.vi}${scholarNoteVi}!`,
        }
      : {
          en: `Enrolled at ${uni.name.en} [${tierLabel.en}] studying ${major.name.en}${scholarNoteEn}!`,
          vi: `Nhập học ${uni.name.vi} [${tierLabel.vi}] ngành ${major.name.vi}${scholarNoteVi}!`,
        };
    return {
      life: appendLog(next, msg, 'milestone', undefined, {
        icon: isAbroad ? 'studyAbroad' : 'education',
      }),
      deltas,
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  // Legacy 3-arg direct enrollment fallback (kept compatible with existing unit tests)
  if (ELITE_ANALYTICAL_MAJORS.has(majorId) && life.stats.smarts < 30) {
    const msg: LocalizedText = {
      en: 'Admissions board rejected your application: Elite analytical majors (Medicine, Law, Engineering, Computer Science, Natural Sciences) require Smarts 30+.',
      vi: 'Hội đồng tuyển sinh từ chối hồ sơ: Khối ngành phân tích chuyên sâu (Y khoa, Luật, Kỹ thuật, Khoa học Máy tính, Khoa học Tự nhiên) yêu cầu Trí tuệ từ 30+.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const autoFullRideLegacy =
    paymentMode === 'scholarship' &&
    (Boolean(life.hasFullRideScholarship) ||
      Boolean(life.education.hasFullRideScholarship) ||
      (life.stats.smarts >= 85 && (life.education.highSchoolGpa ?? 0) >= 3.5));
  const base4YrTuition = major.annualTuition * 4;
  const coverage = getTuitionCoverageFraction(life.familyBackground);
  const netTuition = autoFullRideLegacy ? 0 : Math.round(base4YrTuition * (1 - coverage));

  if (paymentMode === 'scholarship' && life.stats.smarts < 30) {
    const msg: LocalizedText = {
      en: 'Merit scholarships are unavailable when Smarts is below 30.',
      vi: 'Không đủ điều kiện xét học bổng thành tích khi Trí tuệ dưới 30.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (
    paymentMode === 'scholarship' &&
    !autoFullRideLegacy &&
    life.stats.smarts < major.minSmarts + 15
  ) {
    const msg: LocalizedText = {
      en: `Merit scholarship requires Smarts ${major.minSmarts + 15}+.`,
      vi: `Học bổng toàn phần yêu cầu Trí tuệ từ ${major.minSmarts + 15}+.`,
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (paymentMode === 'cash' && life.cash < netTuition) {
    const msg: LocalizedText =
      life.familyBackground === 'poor'
        ? {
            en: 'Parents cannot cover tuition—earn cash or choose a Loan / Scholarship.',
            vi: 'Gia đình không đủ điều kiện lo học phí—hãy dùng Học bổng hoặc Vay sinh viên.',
          }
        : {
            en: 'Not enough cash for your share of 4-year tuition.',
            vi: 'Không đủ tiền mặt để đóng phần học phí 4 năm.',
          };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  const country = getCountry(life.countryCode);
  const uniName = country.universities[0];
  let next = { ...life };
  let deltas: FloatingStatPill[] = [];

  if (paymentMode === 'cash') {
    const applied = applyStatDelta(next, { cash: -netTuition, happiness: 6, smarts: 4 });
    next = applied.next;
    deltas = applied.deltas;
  } else if (paymentMode === 'loan') {
    const applied = applyStatDelta(next, { happiness: 4, smarts: 4 });
    next = applied.next;
    deltas = applied.deltas;
    const isPrivate = options?.loanType === 'private';
    next.education = {
      ...next.education,
      govStudentLoan: (next.education.govStudentLoan ?? 0) + (isPrivate ? 0 : netTuition),
      privateStudentLoan: (next.education.privateStudentLoan ?? 0) + (isPrivate ? netTuition : 0),
      studentLoan: next.education.studentLoan + netTuition,
    };
  } else {
    const applied = applyStatDelta(next, { happiness: 10, smarts: 4 });
    next = applied.next;
    deltas = applied.deltas;
  }

  next.education = {
    ...next.education,
    stage: 'university',
    schoolName: uniName,
    major: major.id,
    uniYearsDone: 0,
    universityTier: 'high',
    universityCountryCode: country.code,
    homeCountryCode: next.education.homeCountryCode ?? country.code,
    isStudyAbroad: false,
    uniGpa: Math.max(next.education.uniGpa ?? 3.1, 3.1),
  };

  // Attending university removes the staying-with-parents housing option
  next.housing = {
    ...(next.housing ?? createDefaultHousingState(next.age)),
    livingWithParents: false,
  };

  const msg: LocalizedText = {
    en: `Enrolled at ${uniName.en} studying ${major.name.en}!`,
    vi: `Bạn đã nhập học ${uniName.vi}, chuyên ngành ${major.name.vi}!`,
  };
  return {
    life: appendLog(next, msg, 'milestone'),
    deltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function payStudentLoan(life: LifeState): ActionResult {
  if (life.education.studentLoan <= 0) {
    return { life, deltas: [], message: { en: 'No student debt!', vi: 'Không còn nợ học phí!' }, tone: 'neutral', sound: 'click' };
  }
  const payAmount = Math.min(life.cash, life.education.studentLoan);
  if (payAmount <= 0) {
    const msg: LocalizedText = { en: 'You need positive cash to repay loans.', vi: 'Bạn cần có tiền mặt để trả nợ.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const { next, deltas } = applyStatDelta(life, { cash: -payAmount, happiness: 5 });
  // Repay highest-interest private loan first, then government loan, then legacy balance
  let remaining = payAmount;
  const priv = next.education.privateStudentLoan ?? 0;
  const gov = next.education.govStudentLoan ?? 0;
  const paidPriv = Math.min(priv, remaining);
  remaining -= paidPriv;
  const paidGov = Math.min(gov, remaining);
  next.education = {
    ...next.education,
    privateStudentLoan: Math.max(0, priv - paidPriv),
    govStudentLoan: Math.max(0, gov - paidGov),
    studentLoan: Math.max(0, next.education.studentLoan - payAmount),
  };
  const msg: LocalizedText =
    next.education.studentLoan === 0
      ? { en: 'Paid off your entire student loan! Debt-free!', vi: 'Bạn đã tất toán toàn bộ nợ học phí! Sạch bóng nợ nần!' }
      : { en: 'Made a payment toward your student loan.', vi: 'Bạn đã trả bớt một phần dư nợ học phí.' };
  return { life: appendLog(next, msg, 'positive'), deltas, message: msg, tone: 'positive', sound: 'positive' };
}

// ===================== CAREER ACTIONS & EMIGRATION =====================

export function getJobInterviewChance(life: LifeState, track: CareerTrack): number {
  const isAnalyticalWhiteCollar = [
    'software',
    'cybersecurity',
    'gamedev',
    'data_scientist',
    'doctor',
    'lawyer',
    'finance',
    'education',
    'biotech',
    'quantum_physicist',
    'engineer',
    'professor',
  ].includes(track.id);
  const lowSmartsPenaltyMult =
    isAnalyticalWhiteCollar && life.stats.smarts < 30
      ? life.stats.smarts < 10
        ? 0.35
        : 0.55
      : 1;

  let bonus = 0;
  if (life.education.alumniReferralActive) bonus += 0.25;
  if (
    (life.education.licenses ?? []).includes('ai_cloud') &&
    ['software', 'cybersecurity', 'gamedev', 'data_scientist'].includes(track.id)
  ) {
    bonus += 0.2;
  }
  if ((life.education.completedPostgrads?.length ?? 0) > 0) bonus += 0.1;

  if (life.education.hasDegree) {
    const tier = life.education.universityTier ?? 'mid';
    const base = getDiplomaHireProfile(tier, life.education.uniGraduationGpa).hireChance;
    return Math.min(1, (base + bonus) * lowSmartsPenaltyMult);
  }
  const isElite = life.familyBackground === 'elite';
  if (isElite && lowSmartsPenaltyMult === 1) return 1;
  if (life.stats.smarts >= track.minSmarts + 15) return 1;
  const raw = 0.72 + Math.max(0, life.stats.smarts - track.minSmarts) * 0.015;
  return Math.max(0.2, Math.min(1, (raw + bonus) * lowSmartsPenaltyMult));
}

export function applyForPartTimeGig(life: LifeState, gigId: string): ActionResult {
  const gig = PART_TIME_GIGS.find((g) => g.id === gigId);
  if (!gig || life.age < gig.minAge) {
    const msg: LocalizedText = { en: 'Not eligible for this gig yet.', vi: 'Bạn chưa đủ tuổi nhận việc làm thêm này.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (
    (gig.minSmarts && life.stats.smarts < gig.minSmarts) ||
    (gig.minHealth && life.stats.health < gig.minHealth) ||
    (gig.minLooks && life.stats.looks < gig.minLooks)
  ) {
    const msg: LocalizedText = {
      en: 'You do not meet the skill/attribute requirements for this side gig yet.',
      vi: 'Chỉ số hiện tại của bạn chưa đáp ứng yêu cầu cho công việc làm thêm này.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative', icon: gig.icon };
  }
  const salary = getCountrySalary(gig, life.countryCode);
  const prev = life.career;
  const next: LifeState = {
    ...life,
    formerCareers: prev && !prev.retired ? [...life.formerCareers, prev.title] : life.formerCareers,
    company: null,
    presidency: null,
    uniformed: null,
    career: {
      trackId: gig.id,
      title: gig.title,
      levelIndex: 0,
      salary,
      performance: 65,
      supervisorApproval: 70,
      yearsInJob: 0,
      isPartTime: true,
      retired: false,
      pension: 0,
      isCeo: false,
      isPresident: false,
    },
  };
  const msg: LocalizedText = {
    en: `Started part-time work as a ${gig.title.en}.`,
    vi: `Bạn bắt đầu làm thêm công việc ${gig.title.vi}.`,
  };
  return {
    life: appendLog(next, msg, 'positive', undefined, { icon: gig.icon }),
    deltas: [],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: gig.icon,
    title: gig.title,
  };
}

export const MAX_YEARLY_SIDE_GIG_SHIFTS = 2;

export function workSideGigShift(
  life: LifeState,
  gigId: string,
  rng = Math.random
): ActionResult {
  const gig = PART_TIME_GIGS.find((g) => g.id === gigId);
  if (!gig || life.age < gig.minAge) {
    const msg: LocalizedText = {
      en: 'You are too young for this side hustle.',
      vi: 'Bạn chưa đủ tuổi để làm công việc thêm này.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (life.prisonYearsLeft > 0) {
    const msg: LocalizedText = {
      en: 'You cannot work side gigs while incarcerated.',
      vi: 'Bạn không thể đi làm thêm khi đang chấp hành án tù.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative', icon: gig.icon };
  }
  if (
    (gig.minSmarts && life.stats.smarts < gig.minSmarts) ||
    (gig.minHealth && life.stats.health < gig.minHealth) ||
    (gig.minLooks && life.stats.looks < gig.minLooks)
  ) {
    const msg: LocalizedText = {
      en: 'You do not meet the attribute requirements for this skill-based gig.',
      vi: 'Bạn chưa đủ chỉ số kỹ năng để nhận ca làm việc này.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative', icon: gig.icon };
  }

  const usedCount = Object.keys(life.actedThisYear).filter((k) =>
    k.startsWith('sidegig_shift_')
  ).length;
  if (usedCount >= MAX_YEARLY_SIDE_GIG_SHIFTS) {
    const msg: LocalizedText = {
      en: 'You already completed 2 side gig shifts this year. Age up to work more!',
      vi: 'Bạn đã làm tối đa 2 ca việc làm thêm trong năm nay. Hãy sang tuổi mới!',
    };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click', icon: gig.icon };
  }

  const outcome = pickWeightedOutcome(`gig_${gig.id}`, rng);
  const baseShiftPay = getCountrySalary(
    { usSalary: gig.shiftPayoutUs, vnSalary: gig.shiftPayoutVn },
    life.countryCode
  );
  const multiplier = outcome.payoutMultiplier ?? 1;
  const shiftEarnings = Math.round(baseShiftPay * multiplier);

  const combinedEffects: StatDelta = {
    ...(outcome.delta ?? {}),
    cash: (outcome.delta?.cash ?? 0) + shiftEarnings,
  };

  let next: LifeState = {
    ...life,
    actedThisYear: {
      ...life.actedThisYear,
      [`sidegig_shift_${usedCount + 1}_${gig.id}`]: true,
    },
  };
  const applied = applyStatDelta(next, combinedEffects);
  next = applied.next;

  return {
    life: appendLog(next, outcome.text, outcome.tone, undefined, {
      icon: gig.icon,
      amountUsd: shiftEarnings !== 0 ? shiftEarnings : undefined,
    }),
    deltas: applied.deltas,
    message: outcome.text,
    tone: outcome.tone,
    sound: outcome.tone === 'negative' ? 'negative' : 'positive',
    icon: gig.icon,
    title: gig.title,
  };
}

export function applyForCareerTrack(
  life: LifeState,
  trackId: string,
  rng = Math.random
): ActionResult {
  const track = CAREER_TRACKS.find((t) => t.id === trackId);
  if (!track) {
    return { life, deltas: [], message: { en: 'Career not found.', vi: 'Không tìm thấy nghề.' }, tone: 'negative', sound: 'negative' };
  }
  if (track.scoutOnly && !life.storyFlags?.model_scout_accepted) {
    const msg: LocalizedText = {
      en: 'Modeling agencies are invitation-only! Keep Looks above 70% after age 15 to get discovered by a Model Scout.',
      vi: 'Công ty người mẫu chỉ nhận lời mời tuyển chọn! Hãy giữ Ngoại hình trên 70% sau tuổi 15 để được Chuyên gia Tuyển mẫu phát hiện.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const minCareerAge = track.id === 'model' ? 16 : 18;
  if (life.age < minCareerAge) {
    const msg: LocalizedText = { en: 'Must be 18+ for full-time careers.', vi: 'Phải đủ 18 tuổi mới được ứng tuyển toàn thời gian.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const doubleQualifies =
    Boolean(track.requiredMajor) &&
    life.education.hasDegree &&
    life.education.secondaryMajorKind === 'double' &&
    life.education.secondaryMajor === track.requiredMajor;
  if (track.requiredMajor && life.education.degreeMajor !== track.requiredMajor && !doubleQualifies) {
    const major = MAJORS.find((m) => m.id === track.requiredMajor);
    const msg: LocalizedText = {
      en: `Requires a university degree in ${major?.name.en}.`,
      vi: `Cần bằng Đại học chuyên ngành ${major?.name.vi}.`,
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (track.requiresAnyDegree && !life.education.hasDegree) {
    const msg: LocalizedText = {
      en: 'Requires a university degree in any discipline.',
      vi: 'Cần có bằng tốt nghiệp Đại học để ứng tuyển ngành này.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const eliteGrace = life.familyBackground === 'elite' ? 8 : 0;
  if (
    life.stats.smarts + eliteGrace < track.minSmarts ||
    life.stats.looks + eliteGrace < track.minLooks
  ) {
    const msg: LocalizedText = {
      en: 'You do not meet the attribute requirements yet.',
      vi: 'Chỉ số hiện tại chưa đáp ứng yêu cầu tuyển dụng.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const hasBlockingRecord =
    (life.criminalRecord && life.criminalRecord !== 'none') || life.totalPrisonYears > 0;
  const openToExConvicts = track.id === 'social' || track.id === 'music' || track.id === 'sports' || track.id === 'chef';
  if (hasBlockingRecord && !openToExConvicts) {
    const msg: LocalizedText = {
      en:
        life.criminalRecord === 'non_violent'
          ? 'Background check rejected due to your criminal record! Expunge your non-violent record ({usd:35000}) or pursue Entertainment/Syndicate paths.'
          : 'Background check blocked entry due to past criminal record.',
      vi:
        life.criminalRecord === 'non_violent'
          ? 'Hồ sơ lý lịch tư pháp bị từ chối! Hãy xóa án tích ({usd:35000}) hoặc chuyển sang Giải trí / Thế giới ngầm.'
          : 'Hồ sơ lý lịch tư pháp khiến bạn bị từ chối ở ngành này.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  const interviewChance = getJobInterviewChance(life, track);
  if (rng() > interviewChance) {
    const msg: LocalizedText = {
      en: 'You made it to the final round, but the panel picked another candidate.',
      vi: 'Bạn vào đến vòng phỏng vấn cuối nhưng hội đồng đã chọn ứng viên khác.',
    };
    return { life: appendLog(life, msg, 'negative'), deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  const entryLevel = track.levels[0];
  const baseLocalSalary = getCountrySalary(entryLevel, life.countryCode);
  const diplomaProf = life.education.hasDegree
    ? getDiplomaHireProfile(life.education.universityTier ?? 'mid', life.education.uniGraduationGpa)
    : null;
  let salaryMultiplier = 1 + (diplomaProf?.salaryBoostPct ?? 0);
  const postgrads = life.education.completedPostgrads ?? [];
  if (postgrads.includes('phd') && ['professor', 'quantum_physicist', 'biotech', 'data_scientist'].includes(track.id)) {
    salaryMultiplier += 0.3;
  } else if (postgrads.includes('mba') && ['finance', 'consulting', 'supply_chain', 'politics'].includes(track.id)) {
    salaryMultiplier += 0.3;
  } else if (postgrads.includes('md') && ['doctor', 'pharmacist'].includes(track.id)) {
    salaryMultiplier += 0.3;
  } else if (postgrads.includes('jd') && ['lawyer', 'judge'].includes(track.id)) {
    salaryMultiplier += 0.3;
  } else if (postgrads.length > 0) {
    salaryMultiplier += 0.25;
  }
  const licenses = life.education.licenses ?? [];
  if (licenses.includes('cfa_cpa') && ['finance', 'consulting'].includes(track.id)) salaryMultiplier += 0.15;
  if (licenses.includes('bar_exam') && ['lawyer', 'judge'].includes(track.id)) salaryMultiplier += 0.15;
  if (licenses.includes('medical_board') && ['doctor', 'pharmacist'].includes(track.id)) salaryMultiplier += 0.15;
  if (licenses.includes('ai_cloud') && ['software', 'cybersecurity', 'data_scientist'].includes(track.id)) salaryMultiplier += 0.12;
  if ((life.education.languageCerts ?? []).some((c) => c.topTier) && ['diplomat', 'consulting', 'finance', 'politics', 'software'].includes(track.id)) {
    salaryMultiplier += 0.15;
  }

  const localSalary = Math.round(baseLocalSalary * salaryMultiplier);
  const signingBonusUsd =
    diplomaProf && diplomaProf.signingBonusMultiplier > 0
      ? Math.round(baseLocalSalary * diplomaProf.signingBonusMultiplier)
      : 0;

  const prev = life.career;
  const isElite = life.familyBackground === 'elite';
  const deltas: FloatingStatPill[] = [];
  if (signingBonusUsd > 0) {
    deltas.push({ id: makeId('d'), stat: 'cash', delta: signingBonusUsd });
  }

  const next: LifeState = {
    ...life,
    cash: life.cash + signingBonusUsd,
    education: { ...life.education, alumniReferralActive: false },
    formerCareers: prev && !prev.retired ? [...life.formerCareers, prev.title] : life.formerCareers,
    company: null,
    presidency: null,
    peakSalary: Math.max(life.peakSalary, localSalary),
    fame: isFameCareerTrack(track.id)
      ? {
          ...(life.fame ?? {
            level: 0,
            fans: 0,
            category: 'none',
            hasBrand: false,
            brandValuationUsd: 0,
            toursCompleted: 0,
          }),
          category: track.id as 'idol' | 'actor' | 'athlete' | 'creator' | 'model',
          level: Math.max(life.fame?.level ?? 0, 8),
          fans: (life.fame?.fans ?? 0) + 10_000,
        }
      : life.fame,
    career: {
      trackId: track.id,
      title: entryLevel.title,
      levelIndex: 0,
      salary: localSalary,
      performance: 70,
      supervisorApproval: isElite ? 82 : 70,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
      isCeo: Boolean(entryLevel.isCeoLevel),
      isPresident: Boolean(entryLevel.isPresidentLevel),
    },
  };

  const msg: LocalizedText = signingBonusUsd > 0
    ? {
        en: `Hired as ${entryLevel.title.en} with High-Tier Honors (+20% starting salary & signing bonus)!`,
        vi: `Trúng tuyển ${entryLevel.title.vi} cùng Bằng Giỏi trường Top (+20% lương khởi điểm & thưởng ký hợp đồng)!`,
      }
    : isElite
    ? {
        en: `Hired as ${entryLevel.title.en} (Elite Dynasty referral boosted your interview)!`,
        vi: `Chúc mừng! Bạn trúng tuyển vị trí ${entryLevel.title.vi} (nhờ ưu thế Thượng lưu)!`,
      }
    : {
        en: `Hired as ${entryLevel.title.en}!`,
        vi: `Chúc mừng! Bạn trúng tuyển vị trí ${entryLevel.title.vi}!`,
      };
  return {
    life: appendLog(next, msg, 'milestone', undefined, signingBonusUsd > 0 ? { amountUsd: signingBonusUsd } : undefined),
    deltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export type JobActionId = 'workHarder' | 'askForRaise' | 'networkBoss' | 'slackOff';

export function performJobAction(
  life: LifeState,
  actionId: JobActionId,
  rng = Math.random
): ActionResult {
  const c = life.career;
  if (!c || c.retired) {
    return { life, deltas: [], message: { en: 'No active job.', vi: 'Chưa có công việc.' }, tone: 'negative', sound: 'negative' };
  }
  const modelCheck = enforceModelAppearanceRequirement(life);
  if (modelCheck.lostModelJob && modelCheck.message) {
    return {
      life: appendLog(modelCheck.life, modelCheck.message, 'negative', undefined, { icon: 'modelScout' }),
      deltas: [],
      message: modelCheck.message,
      tone: 'negative',
      sound: 'negative',
      icon: 'modelScout',
    };
  }
  if (life.yearlyJobActions >= MAX_YEARLY_JOB_ACTIONS) {
    const msg: LocalizedText = {
      en: 'You used all 3 work actions this year. Age up to continue!',
      vi: 'Bạn đã dùng hết 3 lượt hành động công việc năm nay. Hãy sang tuổi mới!',
    };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }
  if (actionId === 'askForRaise' && life.actedThisYear.askRaise) {
    const msg: LocalizedText = {
      en: 'You already negotiated a raise this year.',
      vi: 'Bạn đã xin tăng lương trong năm nay rồi.',
    };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }

  let next: LifeState = {
    ...life,
    yearlyJobActions: life.yearlyJobActions + 1,
    actedThisYear: { ...life.actedThisYear },
    career: { ...c },
  };

  switch (actionId) {
    case 'workHarder': {
      const outcome = pickWeightedOutcome('workHarder', rng);
      const applied = applyStatDelta(next, { ...(outcome.delta ?? {}), stress: 8 });
      next = applied.next;
      if (next.career) {
        next.career = {
          ...next.career,
          performance: clampStat(next.career.performance + (outcome.performanceDelta ?? 10)),
          supervisorApproval: clampStat(
            (next.career.supervisorApproval ?? 70) + (outcome.approvalDelta ?? 2)
          ),
        };
      }
      return {
        life: appendLog(next, outcome.text, outcome.tone, undefined, { icon: 'workHarder' }),
        deltas: applied.deltas,
        message: outcome.text,
        tone: outcome.tone,
        sound: outcome.tone === 'negative' ? 'negative' : 'positive',
        icon: 'workHarder',
        title: { en: 'Work Harder', vi: 'Làm việc chăm chỉ' },
      };
    }
    case 'askForRaise': {
      next.actedThisYear.askRaise = true;
      const approval = next.career!.supervisorApproval ?? 70;
      const chance = Math.max(
        0.15,
        Math.min(
          0.95,
          (next.career!.performance * 0.55 +
            next.stats.smarts * 0.25 +
            approval * 0.2) /
            100
        )
      );
      if (rng() < chance) {
        const pct = 0.08 + rng() * 0.12;
        const pctLabel = Math.round(pct * 100);
        const newSalary = Math.round(next.career!.salary * (1 + pct));
        next.career = { ...next.career!, salary: newSalary };
        next.peakSalary = Math.max(next.peakSalary, newSalary);
        const applied = applyStatDelta(next, { happiness: 6 });
        next = applied.next;
        const msg: LocalizedText = {
          en: `Negotiation succeeded! You earned a +${pctLabel}% salary raise!`,
          vi: `Thương lượng thành công! Bạn được tăng lương thêm +${pctLabel}%!`,
        };
        return {
          life: appendLog(next, msg, 'milestone'),
          deltas: applied.deltas,
          message: msg,
          tone: 'positive',
          sound: 'positive',
        };
      }
      next.career = {
        ...next.career!,
        supervisorApproval: clampStat((next.career!.supervisorApproval ?? 70) - 4),
      };
      const applied = applyStatDelta(next, { happiness: -3 });
      const msg: LocalizedText = {
        en: 'Your raise request was turned down—boost Performance and Smarts first.',
        vi: 'Đề xuất tăng lương bị từ chối—hãy nâng thêm Hiệu suất và Trí tuệ.',
      };
      return {
        life: appendLog(applied.next, msg, 'negative'),
        deltas: applied.deltas,
        message: msg,
        tone: 'negative',
        sound: 'negative',
      };
    }
    case 'networkBoss': {
      next.career = {
        ...next.career!,
        supervisorApproval: clampStat((next.career!.supervisorApproval ?? 70) + 12),
        performance: clampStat(next.career!.performance + 2),
      };
      const applied = applyStatDelta(next, { happiness: 3 });
      const msg: LocalizedText = {
        en: 'Had coffee with your manager and built strong rapport!',
        vi: 'Trò chuyện cởi mở với sếp giúp cải thiện đáng kể sự tín nhiệm!',
      };
      return {
        life: appendLog(applied.next, msg, 'positive'),
        deltas: applied.deltas,
        message: msg,
        tone: 'positive',
        sound: 'positive',
      };
    }
    case 'slackOff': {
      const approval = next.career!.supervisorApproval ?? 70;
      const fireRisk = approval < 30 ? 0.35 : 0.14;
      if (rng() < fireRisk) {
        const oldTitle = next.career!.title;
        next.formerCareers = [...next.formerCareers, oldTitle];
        next.career = null;
        next.company = null;
        next.presidency = null;
        const applied = applyStatDelta(next, { happiness: -14 });
        const msg: LocalizedText = {
          en: `Caught slacking off at work and got fired from ${oldTitle.en}!`,
          vi: `Bị bắt gặp làm việc riêng quá đà và bị sa thải khỏi ${oldTitle.vi}!`,
        };
        return {
          life: appendLog(applied.next, msg, 'negative', undefined, { icon: 'slackOff' }),
          deltas: applied.deltas,
          message: msg,
          tone: 'negative',
          sound: 'negative',
          icon: 'slackOff',
          title: { en: 'Terminated on the Spot', vi: 'Bị sa thải tại chỗ' },
        };
      }
      const outcome = pickWeightedOutcome('slackOff', rng);
      next.career = {
        ...next.career!,
        performance: clampStat(next.career!.performance + (outcome.performanceDelta ?? -8)),
        supervisorApproval: clampStat(approval + (outcome.approvalDelta ?? -4)),
      };
      const applied = applyStatDelta(next, outcome.delta);
      return {
        life: appendLog(applied.next, outcome.text, outcome.tone, undefined, { icon: 'slackOff' }),
        deltas: applied.deltas,
        message: outcome.text,
        tone: outcome.tone,
        sound: outcome.tone === 'negative' ? 'negative' : 'click',
        icon: 'slackOff',
        title: { en: 'Slack Off', vi: 'Làm việc riêng' },
      };
    }
  }
}

export function workHarder(life: LifeState): ActionResult {
  return performJobAction(life, 'workHarder');
}

export function getExecutiveTrackBonus(life: LifeState): number {
  let bonus = 0;
  const deg = life.education.degreeMajor;
  if (deg === 'business' || deg === 'cs' || deg === 'law') bonus += 8;
  else if (life.education.hasDegree) bonus += 4;
  if (life.stats.smarts >= 80) bonus += 5;
  if ((life.career?.supervisorApproval ?? 70) >= 82) bonus += 6;
  if (life.familyBackground === 'wealthy') bonus += 5;
  if (life.familyBackground === 'elite') bonus += 10;
  return bonus;
}

export function getPromotionRequirements(life: LifeState): {
  requiredTenure: number;
  requiredPerformance: number;
  requiredApproval: number;
  requiredSmarts: number;
  requiredLooks?: number;
} {
  const c = life.career;
  if (!c) {
    return { requiredTenure: 2, requiredPerformance: 85, requiredApproval: 70, requiredSmarts: 50 };
  }
  const track = CAREER_TRACKS.find((t) => t.id === c.trackId);
  const currentLevel = track?.levels[c.levelIndex];
  let requiredTenure = currentLevel?.minTenureYears ?? 2;
  if (life.education.hasDegree && c.levelIndex < 2) {
    const prof = getDiplomaHireProfile(
      life.education.universityTier ?? 'mid',
      life.education.uniGraduationGpa
    );
    requiredTenure = Math.max(1, requiredTenure - prof.fasterPromotionTenureReduction);
  }
  if ((life.education.completedPostgrads?.length ?? 0) > 0) {
    requiredTenure = Math.max(1, requiredTenure - 1);
  }
  const baseSmarts = track?.minSmarts ?? 40;
  const requiredSmarts =
    track?.id === 'model'
      ? Math.min(30, baseSmarts + (c.levelIndex + 1) * 3)
      : Math.min(90, baseSmarts + (c.levelIndex + 1) * 3);
  const modelLooksLadder = [72, 76, 82, 88];
  const requiredLooks =
    track?.id === 'model'
      ? modelLooksLadder[Math.min(c.levelIndex, modelLooksLadder.length - 1)]
      : undefined;
  return {
    requiredTenure,
    requiredPerformance: 85,
    requiredApproval: 70,
    requiredSmarts,
    ...(typeof requiredLooks === 'number' ? { requiredLooks } : {}),
  };
}

export function requestPromotion(life: LifeState, rng = Math.random): ActionResult {
  const c = life.career;
  if (!c || c.retired || c.isPartTime) {
    const msg: LocalizedText = { en: 'Promotions are only for full-time careers.', vi: 'Chỉ công việc toàn thời gian mới có lộ trình thăng chức.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (life.actedThisYear.promote) {
    const msg: LocalizedText = { en: 'You already asked for a promotion this year.', vi: 'Bạn đã xin thăng chức trong năm nay rồi.' };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }

  const track = CAREER_TRACKS.find((t) => t.id === c.trackId);
  if (!track) {
    return { life, deltas: [], message: { en: 'No career track.', vi: 'Không có lộ trình.' }, tone: 'negative', sound: 'negative' };
  }

  const nextLevel = track.levels[c.levelIndex + 1];
  let next = { ...life, actedThisYear: { ...life.actedThisYear, promote: true } };

  if (!nextLevel) {
    if (c.performance >= 85) {
      const raised = Math.round(c.salary * 1.08);
      next.career = { ...c, salary: raised };
      next.peakSalary = Math.max(next.peakSalary, raised);
      const { next: sNext, deltas } = applyStatDelta(next, { happiness: 6 });
      const msg: LocalizedText = {
        en: 'Leadership granted you an 8% executive merit raise!',
        vi: 'Ban lãnh đạo thưởng cho bạn mức tăng lương 8%!',
      };
      return { life: appendLog(sNext, msg, 'milestone'), deltas, message: msg, tone: 'positive', sound: 'positive' };
    }
    const msg: LocalizedText = {
      en: 'You are already at the top rank. Reach 85%+ Performance for a bonus raise.',
      vi: 'Bạn đã ở cấp bậc cao nhất. Hãy đạt hiệu suất ≥85% để xin tăng lương.',
    };
    return { life: next, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }

  const req = getPromotionRequirements(life);
  const approval = c.supervisorApproval ?? 70;
  const eliteGrace = life.familyBackground === 'elite' ? 5 : 0;

  if (c.yearsInJob < req.requiredTenure) {
    const msg: LocalizedText = {
      en: `Requires ${req.requiredTenure} years of tenure in your current role (${c.yearsInJob}/${req.requiredTenure} yrs).`,
      vi: `Cần đủ ${req.requiredTenure} năm thâm niên ở vị trí hiện tại (${c.yearsInJob}/${req.requiredTenure} năm).`,
    };
    return { life: next, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  if (c.performance < req.requiredPerformance) {
    const msg: LocalizedText = {
      en: `Promotion requires at least ${req.requiredPerformance}% Performance (currently ${c.performance}%).`,
      vi: `Cần Hiệu suất tối thiểu ${req.requiredPerformance}% để thăng chức (hiện tại ${c.performance}%).`,
    };
    return { life: next, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  if (approval < req.requiredApproval) {
    const msg: LocalizedText = {
      en: `Promotion requires at least ${req.requiredApproval}% Boss Approval (currently ${approval}%).`,
      vi: `Cần sự tín nhiệm của sếp tối thiểu ${req.requiredApproval}% (hiện tại ${approval}%).`,
    };
    return { life: next, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  if (life.stats.smarts + eliteGrace < req.requiredSmarts) {
    const msg: LocalizedText = {
      en: `Requires Smarts ${req.requiredSmarts}+ for this leadership tier.`,
      vi: `Vị trí này yêu cầu Trí tuệ tối thiểu ${req.requiredSmarts}+.`,
    };
    return { life: next, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  if (typeof req.requiredLooks === 'number' && life.stats.looks + eliteGrace < req.requiredLooks) {
    const msg: LocalizedText = {
      en: `Requires Looks ${req.requiredLooks}%+ to rank up on the modeling ladder (currently ${life.stats.looks}%).`,
      vi: `Cần Ngoại hình tối thiểu ${req.requiredLooks}%+ để thăng hạng người mẫu (hiện tại ${life.stats.looks}%).`,
    };
    return { life: next, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  if (nextLevel.isPresidentLevel && life.karma < 45) {
    const msg: LocalizedText = {
      en: 'Voters rejected your presidential campaign due to low Karma/reputation (<45%).',
      vi: 'Cử tri bác bỏ chiến dịch tranh cử Tổng thống do uy tín quá thấp (<45%).',
    };
    return { life: next, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  // Non-guaranteed odds: office politics, budget freezes, rival candidates
  const execBonus = getExecutiveTrackBonus(life);
  const odds = Math.min(
    0.92,
    Math.max(
      0.55,
      0.66 +
        (c.performance - 85) * 0.012 +
        (approval - 70) * 0.008 +
        execBonus * 0.004
    )
  );

  if (rng() > odds) {
    const denialReasons: LocalizedText[] = [
      {
        en: 'Budget freeze! Management postponed all promotions until next cycle.',
        vi: 'Đóng băng ngân sách! Công ty tạm hoãn mọi đợt thăng chức kỳ này.',
      },
      {
        en: 'Office politics intervened—a rival coworker lobbied for the slot this year.',
        vi: 'Chính trị công sở cản bước—một đồng nghiệp đối thủ đã tranh mất suất năm nay.',
      },
      {
        en: 'The committee praised your metrics yet asked for one more review cycle.',
        vi: 'Hội đồng đánh giá cao thành tích của bạn nhưng hẹn xét duyệt vào kỳ tới.',
      },
    ];
    const msg = randomPick(denialReasons, rng);
    const { next: sNext, deltas } = applyStatDelta(next, { happiness: -4 });
    return {
      life: appendLog(sNext, msg, 'negative'),
      deltas,
      message: msg,
      tone: 'negative',
      sound: 'negative',
    };
  }

  const targetIdx = c.levelIndex + 1;
  const promotedTo = track.levels[targetIdx];
  const localSalary = getCountrySalary(promotedTo, next.countryCode);
  const unlockedCeo = Boolean(promotedTo.isCeoLevel);
  const unlockedPresident = Boolean(promotedTo.isPresidentLevel);

  next.career = {
    ...c,
    levelIndex: targetIdx,
    title: promotedTo.title,
    salary: localSalary,
    yearsInJob: 0,
    performance: 70,
    isCeo: unlockedCeo,
    isPresident: unlockedPresident,
  };
  if (unlockedCeo && !next.company) {
    next.company = createInitialCompanyForCeo(next, track.id, localSalary);
  }
  if (unlockedPresident && !next.presidency) {
    next.presidency = createInitialPresidency(next);
  }
  next.peakSalary = Math.max(next.peakSalary, localSalary);
  const isSupermodelRank = track.id === 'model' && targetIdx === track.levels.length - 1;
  if (track.id === 'model') {
    const fameGain = isSupermodelRank ? 28 : 14;
    const fanGain = isSupermodelRank ? 450_000 : 45_000 * (targetIdx + 1);
    next.fame = {
      ...(next.fame ?? {
        level: 0,
        fans: 0,
        category: 'model',
        hasBrand: false,
        brandValuationUsd: 0,
        toursCompleted: 0,
      }),
      category: 'model',
      level: clampStat((next.fame?.level ?? 0) + fameGain),
      fans: (next.fame?.fans ?? 0) + fanGain,
    };
    next.popularity = clampStat((next.popularity ?? 0) + (isSupermodelRank ? 26 : 12));
    next.popularityActedThisYear = true;
  }
  const { next: sNext, deltas } = applyStatDelta(next, {
    happiness: unlockedCeo || unlockedPresident || isSupermodelRank ? 20 : 10,
  });
  const msg: LocalizedText = unlockedPresident
    ? {
        en: `ELECTED ${promotedTo.title.en}! Presidential Office & National Governance unlocked!`,
        vi: `ĐẮC CỬ ${promotedTo.title.vi}! Mở khóa Phủ Nguyên Thủ & Quyền Điều hành Quốc gia!`,
      }
    : unlockedCeo
    ? {
        en: `Promoted to ${promotedTo.title.en}! Executive Suite & Company Control unlocked!`,
        vi: `Thăng chức lên ${promotedTo.title.vi}! Mở khóa Trung tâm Điều hành Doanh nghiệp!`,
      }
    : isSupermodelRank
    ? {
        en: `CROWNED INTERNATIONAL ${promotedTo.title.en.toUpperCase()}! Global runways, haute couture houses, and magazine covers await!`,
        vi: `CHÍNH THỨC TRỞ THÀNH ${promotedTo.title.vi.toUpperCase()}! Các sàn diễn thời trang danh giá và bìa tạp chí toàn cầu đều thuộc về bạn!`,
      }
    : {
        en: `Promoted to ${promotedTo.title.en}!`,
        vi: `Thăng chức thành công lên vị trí ${promotedTo.title.vi}!`,
      };
  return {
    life: appendLog(
      sNext,
      msg,
      'milestone',
      undefined,
      unlockedPresident
        ? { icon: 'politics' }
        : unlockedCeo
        ? { icon: 'ceoCrown' }
        : track.id === 'model'
        ? { icon: 'modelScout' }
        : undefined
    ),
    deltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function emigrateToCountry(
  life: LifeState,
  targetCountryCode: string
): ActionResult {
  if (life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: { en: 'Cannot emigrate while serving a prison sentence.', vi: 'Không thể di cư khi đang thụ án.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (life.age < 18) {
    return {
      life,
      deltas: [],
      message: { en: 'Must be 18+ to emigrate independently.', vi: 'Cần đủ 18 tuổi để tự làm thủ tục di cư.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (targetCountryCode === life.countryCode) {
    return {
      life,
      deltas: [],
      message: { en: 'You already live in this country.', vi: 'Bạn đang sinh sống tại quốc gia này rồi.' },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const targetCountry = COUNTRIES.find((c) => c.code === targetCountryCode);
  if (!targetCountry) {
    return {
      life,
      deltas: [],
      message: { en: 'Destination unavailable.', vi: 'Quốc gia không hợp lệ.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const relocationFee = life.familyBackground === 'elite' ? 0 : 2500;
  if (life.cash < relocationFee) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Visa & airfare relocation requires {usd:2500} cash.',
        vi: 'Chi phí visa và vé máy bay di cư cần {usd:2500}.',
      },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const applied = applyStatDelta(life, { cash: -relocationFee, happiness: 8 });
  let next = applied.next;
  const hadActiveJob = Boolean(next.career && !next.career.retired);
  if (hadActiveJob && next.career) {
    next.formerCareers = [...next.formerCareers, next.career.title];
    next.career = null;
    next.company = null;
    next.presidency = null;
  }
  next = {
    ...next,
    countryCode: targetCountry.code,
    cityName: targetCountry.cities[0],
  };

  const msg: LocalizedText = {
    en: `Emigrated to ${targetCountry.cities[0].en}, ${targetCountry.name.en}! Local job markets and salaries updated.`,
    vi: `Đã di cư sang ${targetCountry.cities[0].vi}, ${targetCountry.name.vi}! Thị trường việc làm & mức lương đã cập nhật.`,
  };
  return {
    life: appendLog(next, msg, 'milestone', undefined, { icon: 'emigrate' }),
    deltas: applied.deltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function retireCareer(life: LifeState): ActionResult {
  return retireWithPension(life);
}

export function quitCareer(life: LifeState): ActionResult {
  if (!life.career) {
    return { life, deltas: [], message: { en: 'No job to quit.', vi: 'Không có việc để nghỉ.' }, tone: 'neutral', sound: 'click' };
  }
  const oldTitle = life.career.title;
  const next: LifeState = {
    ...life,
    company: null,
    presidency: null,
    formerCareers: [...life.formerCareers, oldTitle],
    career: null,
  };
  const msg: LocalizedText = {
    en: `Resigned from ${oldTitle.en}.`,
    vi: `Bạn đã nghỉ việc tại vị trí ${oldTitle.vi}.`,
  };
  return { life: appendLog(next, msg, 'neutral'), deltas: [], message: msg, tone: 'neutral', sound: 'click' };
}

// ===================== CEO EXECUTIVE & IPO WRAPPERS =====================

function wrapCompanyOutcome(
  res: CompanyActionOutcome,
  icon?: LogEntry['icon'],
  addLog = true
): ActionResult {
  const deltas: FloatingStatPill[] = [];
  if (res.cashDeltaPersonal) {
    deltas.push({ id: makeId('d'), stat: 'cash', delta: res.cashDeltaPersonal });
  }
  const updatedLife = addLog
    ? appendLog(res.life, res.message, res.tone, undefined, {
        icon,
        amountUsd: res.cashDeltaPersonal,
      })
    : res.life;
  return {
    life: updatedLife,
    deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
  };
}

export function ceoUpdateCompensation(
  life: LifeState,
  patch: Partial<{
    ceoSalary: number;
    ceoBonusPct: number;
    dividendPayoutPct: number;
    payTier: EmployeePayTier;
  }>
): LifeState {
  return updateCeoCompensation(life, patch);
}

export function ceoAdjustHeadcount(
  life: LifeState,
  direction: 'hire' | 'downsize'
): ActionResult {
  return wrapCompanyOutcome(adjustCompanyHeadcount(life, direction), 'hrPayroll', true);
}

export function ceoRunStrategy(
  life: LifeState,
  action: CeoStrategyActionId,
  rng = Math.random
): ActionResult {
  const icon: LogEntry['icon'] =
    action === 'rnd'
      ? 'rnd'
      : action === 'marketing'
      ? 'marketing'
      : 'corporateLoan';
  return wrapCompanyOutcome(runCeoStrategyAction(life, action, rng), icon, true);
}

export function ceoAcquireTarget(
  life: LifeState,
  targetId: string,
  mode: 'cash' | 'debt'
): ActionResult {
  return wrapCompanyOutcome(acquireCompetitor(life, targetId, mode), 'acquisition', true);
}

export function ceoTakePublic(life: LifeState, rng = Math.random): ActionResult {
  return wrapCompanyOutcome(takeCompanyPublicIpo(life, rng), 'ipoBell', true);
}

export function ceoStockAction(
  life: LifeState,
  action: 'issueDividend' | 'sellShares' | 'buyback'
): ActionResult {
  const icon: LogEntry['icon'] =
    action === 'issueDividend'
      ? 'dividend'
      : action === 'sellShares'
      ? 'sellShares'
      : 'buyback';
  return wrapCompanyOutcome(executeStockAction(life, action), icon, true);
}

export function ceoLaunchPortfolioProduct(life: LifeState, templateId: string): ActionResult {
  return wrapCompanyOutcome(launchPortfolioProduct(life, templateId), 'productPortfolio', true);
}

export function ceoUpdateProductControls(
  life: LifeState,
  productId: string,
  patch: Partial<{
    unitPriceUsd: number;
    productionUnits: number;
    marketingBudgetUsd: number;
  }>
): ActionResult {
  return wrapCompanyOutcome(updateProductControls(life, productId, patch), 'productPortfolio', false);
}

export function ceoRetirePortfolioProduct(life: LifeState, productId: string): ActionResult {
  return wrapCompanyOutcome(retirePortfolioProduct(life, productId), 'productPortfolio', true);
}

export function ceoSelectProductSupplier(
  life: LifeState,
  productId: string,
  supplierId: string
): ActionResult {
  return wrapCompanyOutcome(selectProductSupplier(life, productId, supplierId), 'supplierNetwork', true);
}

export function ceoAcquireFacility(
  life: LifeState,
  kind: FacilityKind,
  mode: 'buy' | 'lease'
): ActionResult {
  return wrapCompanyOutcome(acquireCompanyFacility(life, kind, mode), 'facilitiesPayroll', true);
}

export function ceoUpgradeFacility(life: LifeState, facilityId: string): ActionResult {
  return wrapCompanyOutcome(upgradeCompanyFacility(life, facilityId), 'facilitiesPayroll', true);
}

export function ceoSellOrCloseFacility(life: LifeState, facilityId: string): ActionResult {
  return wrapCompanyOutcome(sellOrCloseFacility(life, facilityId), 'facilitiesPayroll', true);
}

export function ceoRunMoraleActivity(life: LifeState, activityId: MoraleActivityId): ActionResult {
  return wrapCompanyOutcome(runCompanyMoraleActivity(life, activityId), 'facilitiesPayroll', true);
}

export function ceoHireConsultant(life: LifeState): ActionResult {
  return wrapCompanyOutcome(hireBusinessConsultant(life), 'businessConsultant', true);
}

export function ceoRunFinancialAudit(life: LifeState): ActionResult {
  return wrapCompanyOutcome(runCorporateFinancialAudit(life), 'corpCredibility', true);
}

export function ceoBorrowCorporateLoan(life: LifeState, amountUsd: number): ActionResult {
  return wrapCompanyOutcome(borrowCorporateLoan(life, amountUsd), 'corporateLoanDebt', true);
}

export function ceoRepayCorporateLoan(life: LifeState, amountUsd: number): ActionResult {
  return wrapCompanyOutcome(repayCorporateLoan(life, amountUsd), 'corporateLoanDebt', true);
}

export function ceoSellCompanyOutright(life: LifeState): ActionResult {
  return wrapCompanyOutcome(sellCompanyOutright(life), 'ceoCrown', true);
}

export function ceoResolveCorporateDilemma(
  life: LifeState,
  dilemma: CorporateDilemmaEvent,
  choiceId: string,
  rng = Math.random
): ActionResult {
  return wrapCompanyOutcome(resolveCorporateDilemma(life, dilemma, choiceId, rng), dilemma.icon, true);
}

export function payOffBankruptcyDebt(life: LifeState, amountUsd: number): ActionResult {
  return wrapCompanyOutcome(repayBankruptcyDebt(life, amountUsd), 'corporateLoanDebt', true);
}

// ===================== POLITICS & PRESIDENCY WRAPPERS =====================

function wrapPoliticsOutcome(res: PoliticsActionOutcome): ActionResult {
  const deltas: FloatingStatPill[] = [];
  if (res.cashDeltaPersonal) {
    deltas.push({ id: makeId('d'), stat: 'cash', delta: res.cashDeltaPersonal });
  }
  const updatedLife = appendLog(res.life, res.message, res.tone, undefined, {
    icon: res.icon ?? 'politics',
    amountUsd: res.cashDeltaPersonal,
  });
  return {
    life: updatedLife,
    deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
  };
}

export function politicsUpdatePolicy(
  life: LifeState,
  patch: Partial<{
    taxRatePct: number;
    budgets: Partial<PresidencyState['budgets']>;
  }>
): LifeState {
  return updatePresidentialPolicy(life, patch);
}

export function politicsRunAction(
  life: LifeState,
  action: PresidentialActionId,
  rng = Math.random
): ActionResult {
  return wrapPoliticsOutcome(runPresidentialAction(life, action, rng));
}

export function politicsDeclareWar(
  life: LifeState,
  enemyCode: string,
  rng = Math.random
): ActionResult {
  return wrapPoliticsOutcome(declareWar(life, enemyCode, rng));
}

export function politicsNegotiatePeace(
  life: LifeState,
  rng = Math.random
): ActionResult {
  return wrapPoliticsOutcome(negotiatePeace(life, rng));
}

// ===================== PARENTS WEALTH, INHERITANCE & DEEPER RELATIONSHIPS =====================

export function getParentInheritanceChance(relationship: number): number {
  const safeRel = Number.isFinite(relationship) ? clampStat(relationship) : 0;
  if (safeRel <= 10) return 0;
  if (safeRel < 30) return 0.25;
  if (safeRel < 50) return 0.6;
  if (safeRel < 70) return 0.85;
  return 1.0;
}

export function getCountryInheritanceTaxRate(countryCodeOrName: string): number {
  const norm = (countryCodeOrName ?? '').trim().toLowerCase();
  switch (norm) {
    case 'vn':
    case 'vietnam':
    case 'việt nam':
      return 0.1;
    case 'us':
    case 'usa':
    case 'united states':
    case 'united states of america':
    case 'hoa kỳ':
      return 0.2;
    case 'uk':
    case 'gb':
    case 'england':
    case 'united kingdom':
    case 'vương quốc anh':
      return 0.25;
    case 'kr':
    case 'korea':
    case 'south korea':
    case 'republic of korea':
    case 'hàn quốc':
      return 0.35;
    case 'jp':
    case 'japan':
    case 'nhật bản':
      return 0.4;
    case 'sg':
    case 'singapore':
    case 'au':
    case 'australia':
    case 'ca':
    case 'canada':
    case 'se':
    case 'sweden':
    case 'no':
    case 'norway':
    case 'nz':
    case 'new zealand':
    case 'ae':
    case 'uae':
    case 'cn':
    case 'china':
    case 'in':
    case 'india':
    case 'mx':
    case 'mexico':
    case 'hk':
    case 'hong kong':
      return 0.0;
    case 'it':
    case 'italy':
      return 0.06;
    case 'ch':
    case 'switzerland':
      return 0.07;
    case 'br':
    case 'brazil':
      return 0.08;
    case 'th':
    case 'thailand':
      return 0.1;
    case 'es':
    case 'spain':
      return 0.18;
    case 'nl':
    case 'netherlands':
      return 0.2;
    case 'de':
    case 'germany':
      return 0.22;
    case 'be':
    case 'belgium':
      return 0.25;
    case 'fr':
    case 'france':
      return 0.3;
    default:
      return 0.1;
  }
}

export function calculateInheritancePayout(
  grossEstateUsd: number,
  countryCode: string
): {
  grossEstateUsd: number;
  taxRate: number;
  taxAmountUsd: number;
  netInheritanceUsd: number;
} {
  const safeGross = Math.max(
    0,
    Math.round(Number.isFinite(grossEstateUsd) ? grossEstateUsd : 0)
  );
  const taxRate = getCountryInheritanceTaxRate(countryCode);
  const taxAmountUsd = Math.round(safeGross * taxRate);
  const netInheritanceUsd = Math.max(0, safeGross - taxAmountUsd);
  return {
    grossEstateUsd: safeGross,
    taxRate,
    taxAmountUsd,
    netInheritanceUsd,
  };
}

export function getParentDeathHappinessLoss(relationship: number): number {
  const safeRel = Number.isFinite(relationship) ? clampStat(relationship) : 0;
  // Scales monotonically from 3 (estranged, 0% bond) up to 50 (deepest bond, 100%)
  return Math.round(3 + (safeRel / 100) * 47);
}

export function getParentGriefAnnualEffect(relationship: number): {
  annualHappinessLoss: number;
  years: number;
} {
  const safeRel = Number.isFinite(relationship) ? clampStat(relationship) : 0;
  // Scales up to -5 Happiness/year for 5 years at 100% bond (0 when estranged below 10%)
  const annualHappinessLoss = Math.round((safeRel / 100) * 5);
  if (annualHappinessLoss <= 0) {
    return { annualHappinessLoss: 0, years: 0 };
  }
  const years = Math.max(1, Math.min(5, Math.round((safeRel / 100) * 5)));
  return { annualHappinessLoss, years };
}

export function claimParentInheritance(
  life: LifeState,
  event: ParentDeathEvent
): ActionResult {
  const claimKey = `claimed_inheritance_${event.personId}`;
  if (life.storyFlags?.[claimKey]) {
    const alreadyMsg: LocalizedText = {
      en: `Memorial services for ${event.name} have been settled.`,
      vi: `Tang lễ và hồ sơ thừa kế của ${event.name} đã được hoàn tất.`,
    };
    return {
      life,
      deltas: [],
      message: alreadyMsg,
      tone: 'neutral',
      sound: 'click',
      icon: 'parentMemorial',
    };
  }

  const nextFlags = { ...(life.storyFlags ?? {}), [claimKey]: true };
  if (event.disinherited || event.netInheritanceUsd <= 0) {
    const parentLabel =
      event.role === 'mother'
        ? { en: 'your mother', vi: 'mẹ của bạn' }
        : { en: 'your father', vi: 'bố của bạn' };
    const msg: LocalizedText =
      event.disinheritedReason === 'zero_estate'
        ? {
            en: `You paid respects to ${parentLabel.en} (${event.name}). There was no remaining estate to inherit.`,
            vi: `Bạn đã tưởng niệm ${parentLabel.vi} (${event.name}). Không có tài sản thừa kế để lại.`,
          }
        : {
            en: `You attended the memorial for ${parentLabel.en} (${event.name}), though you were written out of the will.`,
            vi: `Bạn dự lễ tưởng niệm ${parentLabel.vi} (${event.name}), nhưng bạn không có tên trong di chúc.`,
          };
    const nextLife: LifeState = {
      ...life,
      storyFlags: nextFlags,
    };
    return {
      life: appendLog(nextLife, msg, 'neutral', undefined, { icon: 'parentMemorial' }),
      deltas: [],
      message: msg,
      tone: 'neutral',
      sound: 'click',
      icon: 'parentMemorial',
    };
  }

  const netUsd = Math.round(event.netInheritanceUsd);
  const taxPct = Math.round(event.taxRate * 100);
  const nextLife: LifeState = {
    ...life,
    cash: Math.round(life.cash + netUsd),
    storyFlags: nextFlags,
  };
  const msg: LocalizedText = {
    en: `Received {usd:${netUsd}} net inheritance from ${event.name} after {usd:${event.taxAmountUsd}} (${taxPct}%) estate tax on {usd:${event.grossEstateUsd}}.`,
    vi: `Nhận thừa kế {usd:${netUsd}} từ ${event.name} sau khi khấu trừ {usd:${event.taxAmountUsd}} (${taxPct}%) thuế thừa kế trên tổng {usd:${event.grossEstateUsd}}.`,
  };
  return {
    life: appendLog(nextLife, msg, 'positive', undefined, {
      icon: 'parentMemorial',
      amountUsd: netUsd,
    }),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: netUsd }],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'parentMemorial',
  };
}

export function getParentRelationshipGainMultiplier(currentRel: number): number {
  const safeRel = Number.isFinite(currentRel) ? clampStat(currentRel) : 0;
  if (safeRel >= 70) return 1.0;
  if (safeRel >= 40) return 0.7;
  if (safeRel >= 20) return 0.4;
  return 0.2;
}

export function getParentRejectionChance(
  currentRel: number,
  actionType: 'standard' | 'gift',
  giftCostUsd = 0
): number {
  const safeRel = Number.isFinite(currentRel) ? clampStat(currentRel) : 0;
  let base = 0;
  if (safeRel >= 70) {
    base = 0;
  } else if (safeRel >= 40) {
    base = actionType === 'gift' ? 0.1 : 0.15;
  } else if (safeRel >= 20) {
    base = actionType === 'gift' ? 0.35 : 0.45;
  } else if (safeRel >= 10) {
    base = actionType === 'gift' ? 0.6 : 0.7;
  } else {
    base = actionType === 'gift' ? 0.75 : 0.85;
  }
  if (actionType === 'gift' && giftCostUsd >= 250) {
    base = Math.max(0, Number((base - 0.1).toFixed(2)));
  }
  return base;
}

export function askParentForMoney(
  life: LifeState,
  parentId: string,
  amountUsd: number,
  rng = Math.random
): ActionResult {
  const target = life.relationships.find(
    (p) => p.id === parentId && p.alive && (p.role === 'mother' || p.role === 'father')
  );
  if (!target) {
    return {
      life,
      deltas: [],
      message: { en: 'Parent unavailable.', vi: 'Không thể xin tiền.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const key = `askMoney_${parentId}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You already asked this parent for money this year.',
        vi: 'Bạn đã xin tiền người này trong năm nay rồi.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const nw = target.netWorth ?? 0;
  const maxAllowed = Math.floor(nw * 0.2);
  const clampedAmount = Math.min(maxAllowed, Math.max(1, Math.round(amountUsd)));
  if (maxAllowed < 1 || amountUsd <= 0) {
    return {
      life,
      deltas: [],
      message: { en: 'Parent does not have spare net worth to gift.', vi: 'Tài sản của bố/mẹ không đủ để cho.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    relationships: life.relationships.map((p) => ({ ...p })),
  };
  const parent = next.relationships.find((p) => p.id === parentId)!;
  const pctRequested = clampedAmount / Math.max(1, nw);
  const chance = getAskMoneyAcceptanceChance(parent, clampedAmount, life.familyDynamic);

  const parentLabel =
    parent.role === 'mother' ? { en: 'Mom', vi: 'Mẹ' } : { en: 'Dad', vi: 'Bố' };

  if (rng() < chance) {
    parent.netWorth = Math.max(0, nw - clampedAmount);
    parent.relationship = clampStat(parent.relationship + (pctRequested > 0.12 ? -3 : 2));
    const applied = applyStatDelta(next, { cash: clampedAmount, happiness: 6 });
    const msg: LocalizedText = {
      en: `${parentLabel.en} agreed and transferred cash to support you!`,
      vi: `${parentLabel.vi} đồng ý và chuyển tiền hỗ trợ cho bạn!`,
    };
    return {
      life: appendLog(applied.next, msg, 'positive', undefined, {
        icon: 'askMoney',
        amountUsd: clampedAmount,
      }),
      deltas: applied.deltas,
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  const relDrop = pctRequested > 0.1 ? 12 : 5;
  parent.relationship = clampStat(parent.relationship - relDrop);
  const applied = applyStatDelta(next, { happiness: -5 });
  const msg: LocalizedText = {
    en: `${parentLabel.en} felt your request was too steep and turned you down (-${relDrop}% relationship).`,
    vi: `${parentLabel.vi} thấy số tiền quá lớn nên từ chối (-${relDrop}% tình cảm).`,
  };
  return {
    life: appendLog(applied.next, msg, 'negative', undefined, { icon: 'askMoney' }),
    deltas: applied.deltas,
    message: msg,
    tone: 'negative',
    sound: 'negative',
  };
}

export type SocialInteractionType =
  | 'spendTime'
  | 'compliment'
  | 'gift'
  | 'giftSmall'
  | 'giftLuxury'
  | 'giftExtravagant'
  | 'conversation'
  | 'heartToHeart'
  | 'vacationTogether'
  | 'businessTogether'
  | 'jobReferral'
  | 'spreadRumor'
  | 'cutTies'
  | 'argue'
  | 'propose'
  | 'haveBaby'
  | 'breakUp';

export function interactWithPerson(
  life: LifeState,
  personId: string,
  action: SocialInteractionType,
  rng = Math.random
): ActionResult {
  const target = life.relationships.find((p) => p.id === personId);
  if (!target || !target.alive) {
    return { life, deltas: [], message: { en: 'Cannot interact.', vi: 'Không thể tương tác.' }, tone: 'negative', sound: 'negative' };
  }

  const key = `social_${personId}_${action}`;
  if (
    life.actedThisYear[key] &&
    action !== 'propose' &&
    action !== 'breakUp' &&
    action !== 'cutTies'
  ) {
    const msg: LocalizedText = { en: 'Already did this together this year.', vi: 'Đã làm hoạt động này cùng nhau trong năm nay rồi.' };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }

  let next = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    relationships: life.relationships.map((p) => ({ ...p })),
  };
  const person = next.relationships.find((p) => p.id === personId)!;
  const isParent = person.role === 'mother' || person.role === 'father';
  const parentLabel =
    person.role === 'mother' ? { en: 'Mom', vi: 'Mẹ' } : { en: 'Dad', vi: 'Bố' };

  const resolveParentRejection = (
    actionType: 'standard' | 'gift',
    actionKind: SocialInteractionType,
    giftCostUsd = 0
  ): ActionResult | null => {
    if (!isParent) return null;
    const rejChance = getParentRejectionChance(
      person.relationship,
      actionType,
      giftCostUsd
    );
    if (rejChance <= 0 || rng() >= rejChance) return null;

    const penaltyDelta =
      actionType === 'gift'
        ? { happiness: -4, stress: 4 }
        : { happiness: -3, stress: 3 };
    const { next: sNext, deltas } = applyStatDelta(next, penaltyDelta);
    const msg: LocalizedText =
      actionType === 'gift'
        ? {
            en: `${parentLabel.en} coldly rejected your gift and refused to accept it.`,
            vi: `${parentLabel.vi} lạnh nhạt từ chối món quà của bạn và không muốn nhận.`,
          }
        : actionKind === 'vacationTogether'
        ? {
            en: `${parentLabel.en} turned down your trip invitation because things remain strained between you two.`,
            vi: `${parentLabel.vi} từ chối lời mời đi du lịch cùng bạn vì mối quan hệ giữa hai người vẫn quá căng thẳng.`,
          }
        : {
            en: `${parentLabel.en} brushed off your attempt to connect and walked away.`,
            vi: `${parentLabel.vi} phớt lờ nỗ lực bắt chuyện của bạn và quay bước bỏ đi.`,
          };
    const logIcon: LogEntry['icon'] =
      actionType === 'gift'
        ? 'gift'
        : actionKind === 'vacationTogether'
        ? 'vacation'
        : 'relationships';
    return {
      life: appendLog(sNext, msg, 'negative', undefined, { icon: logIcon }),
      deltas,
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: logIcon,
    };
  };

  if (action === 'spendTime') {
    const rejected = resolveParentRejection('standard', action);
    if (rejected) return rejected;
    const relGain = isParent
      ? Math.max(1, Math.round(10 * getParentRelationshipGainMultiplier(person.relationship)))
      : 10;
    person.relationship = clampStat(person.relationship + relGain);
    const { next: sNext, deltas } = applyStatDelta(next, { happiness: 5 });
    const msg: LocalizedText = {
      en: `Spent warm quality time with ${person.name}.`,
      vi: `Bạn đã dành khoảng thời gian ấm áp bên ${person.name}.`,
    };
    return { life: appendLog(sNext, msg, 'positive'), deltas, message: msg, tone: 'positive', sound: 'positive' };
  }

  if (action === 'compliment') {
    const rejected = resolveParentRejection('standard', action);
    if (rejected) return rejected;
    const relGain = isParent
      ? Math.max(1, Math.round(6 * getParentRelationshipGainMultiplier(person.relationship)))
      : 6;
    person.relationship = clampStat(person.relationship + relGain);
    const { next: sNext, deltas } = applyStatDelta(next, { happiness: 3 });
    const msg: LocalizedText = {
      en: `You gave ${person.name} a sincere compliment.`,
      vi: `Bạn dành tặng ${person.name} một lời khen chân thành.`,
    };
    return { life: appendLog(sNext, msg, 'positive'), deltas, message: msg, tone: 'positive', sound: 'positive' };
  }

  if (action === 'conversation' || action === 'heartToHeart') {
    const rejected = resolveParentRejection('standard', action);
    if (rejected) return rejected;
    const isDeep = action === 'heartToHeart';
    const baseRelGain = isDeep ? 14 : 8;
    const relGain = isParent
      ? Math.max(
          1,
          Math.round(baseRelGain * getParentRelationshipGainMultiplier(person.relationship))
        )
      : baseRelGain;
    person.relationship = clampStat(person.relationship + relGain);
    const { next: sNext, deltas } = applyStatDelta(next, {
      happiness: isDeep ? 7 : 4,
      smarts: 1,
      sanity: life.isMutant && isDeep ? 6 : 0,
    });
    const msg: LocalizedText = isDeep
      ? {
          en: `Shared an emotional heart-to-heart with ${person.name} (+${relGain}% bond)!`,
          vi: `Bạn tâm sự chân thành sâu sắc cùng ${person.name} (+${relGain}% gắn kết)!`,
        }
      : {
          en: `Had a heartfelt conversation with ${person.name}.`,
          vi: `Bạn có cuộc trò chuyện sâu sắc cùng ${person.name}.`,
        };
    return {
      life: appendLog(sNext, msg, 'positive', undefined, {
        icon: isDeep ? 'heartToHeart' : 'talk',
      }),
      deltas,
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  if (
    action === 'gift' ||
    action === 'giftSmall' ||
    action === 'giftLuxury' ||
    action === 'giftExtravagant'
  ) {
    const giftCost =
      action === 'giftExtravagant'
        ? 25_000
        : action === 'giftLuxury'
        ? 1_500
        : action === 'giftSmall'
        ? 50
        : 80;
    const baseRelGain =
      action === 'giftExtravagant'
        ? 36
        : action === 'giftLuxury'
        ? 22
        : action === 'giftSmall'
        ? 9
        : 15;
    if (next.cash < giftCost) {
      const msg: LocalizedText = {
        en: `Not enough cash for this gift ({usd:${giftCost}}).`,
        vi: `Không đủ tiền mua món quà này ({usd:${giftCost}}).`,
      };
      return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
    }
    const rejected = resolveParentRejection('gift', action, giftCost);
    if (rejected) return rejected;
    const relGain = isParent
      ? Math.max(
          1,
          Math.round(baseRelGain * getParentRelationshipGainMultiplier(person.relationship))
        )
      : baseRelGain;
    person.relationship = clampStat(person.relationship + relGain);
    const { next: sNext, deltas } = applyStatDelta(next, {
      cash: -giftCost,
      happiness: action === 'giftExtravagant' ? 14 : action === 'giftLuxury' ? 9 : 6,
      karma: 3,
    });
    const msg: LocalizedText = {
      en: `Gave a thoughtful gift to ${person.name} (+${relGain}% relationship)!`,
      vi: `Bạn tặng quà cho ${person.name} (+${relGain}% tình cảm)!`,
    };
    return {
      life: appendLog(sNext, msg, 'positive', undefined, { icon: 'gift' }),
      deltas,
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  if (action === 'vacationTogether') {
    const cost = 900;
    if (next.cash < cost) {
      return {
        life,
        deltas: [],
        message: { en: 'Vacation together costs {usd:900}.', vi: 'Du lịch cùng nhau cần {usd:900}.' },
        tone: 'negative',
        sound: 'negative',
      };
    }
    const rejected = resolveParentRejection('standard', action);
    if (rejected) return rejected;
    const relGain = isParent
      ? Math.max(1, Math.round(20 * getParentRelationshipGainMultiplier(person.relationship)))
      : 20;
    person.relationship = clampStat(person.relationship + relGain);
    const { next: sNext, deltas } = applyStatDelta(next, {
      cash: -cost,
      happiness: 14,
      health: 3,
    });
    const msg: LocalizedText = {
      en: `Took a memorable getaway with ${person.name}!`,
      vi: `Bạn có chuyến du lịch đáng nhớ bên ${person.name}!`,
    };
    return {
      life: appendLog(sNext, msg, 'positive', undefined, { icon: 'vacation' }),
      deltas,
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  if (action === 'businessTogether') {
    const stake = 3500;
    if (next.age < 18 || next.cash < stake) {
      return {
        life,
        deltas: [],
        message: { en: 'Requires age 18+ and {usd:3500} capital.', vi: 'Cần từ 18 tuổi và vốn {usd:3500}.' },
        tone: 'negative',
        sound: 'negative',
      };
    }
    const successChance = 0.45 + (person.relationship / 100) * 0.25 + (next.stats.smarts / 100) * 0.15;
    if (rng() < successChance) {
      const profit = 2500 + Math.floor(rng() * 5500);
      person.relationship = clampStat(person.relationship + 12);
      const { next: sNext, deltas } = applyStatDelta(next, { cash: profit, happiness: 12 });
      const msg: LocalizedText = {
        en: `Your joint venture with ${person.name} boomed cleanly!`,
        vi: `Dự án hợp tác làm ăn cùng ${person.name} sinh lời rực rỡ!`,
      };
      return {
        life: appendLog(sNext, msg, 'milestone', undefined, {
          icon: 'businessTogether',
          amountUsd: profit,
        }),
        deltas,
        message: msg,
        tone: 'positive',
        sound: 'positive',
      };
    }
    person.relationship = clampStat(person.relationship - 16);
    const { next: sNext, deltas } = applyStatDelta(next, { cash: -stake, happiness: -10 });
    const msg: LocalizedText = {
      en: `Your joint business with ${person.name} lost money and strained your bond.`,
      vi: `Phi vụ làm ăn chung với ${person.name} thua lỗ khiến hai người rạn nứt.`,
    };
    return {
      life: appendLog(sNext, msg, 'negative', undefined, { icon: 'businessTogether' }),
      deltas,
      message: msg,
      tone: 'negative',
      sound: 'negative',
    };
  }

  if (action === 'jobReferral') {
    if (person.relationship < 55) {
      return {
        life: next,
        deltas: [],
        message: {
          en: `${person.name} doesn't feel close enough to vouch for you yet (55%+ bond needed).`,
          vi: `${person.name} chưa đủ thân thiết để giới thiệu việc cho bạn (cần ≥55%).`,
        },
        tone: 'negative',
        sound: 'negative',
      };
    }
    if (next.career && !next.career.retired) {
      next.career = {
        ...next.career,
        supervisorApproval: clampStat((next.career.supervisorApproval ?? 70) + 14),
        performance: clampStat(next.career.performance + 5),
      };
      const { next: sNext, deltas } = applyStatDelta(next, { happiness: 5 });
      const msg: LocalizedText = {
        en: `${person.name} put in a glowing word with leadership (+14% Boss Approval)!`,
        vi: `${person.name} tiến cử bạn với cấp trên (+14% Tín nhiệm của sếp)!`,
      };
      return {
        life: appendLog(sNext, msg, 'positive', undefined, { icon: 'jobReferral' }),
        deltas,
        message: msg,
        tone: 'positive',
        sound: 'positive',
      };
    }
    const { next: sNext, deltas } = applyStatDelta(next, { smarts: 3, happiness: 5 });
    const msg: LocalizedText = {
      en: `${person.name} shared insider contacts and prepped you for interviews!`,
      vi: `${person.name} chia sẻ mối quan hệ nội bộ và luyện phỏng vấn giúp bạn!`,
    };
    return {
      life: appendLog(sNext, msg, 'positive', undefined, { icon: 'jobReferral' }),
      deltas,
      message: msg,
      tone: 'positive',
      sound: 'positive',
    };
  }

  if (action === 'spreadRumor') {
    person.relationship = clampStat(person.relationship - 26);
    const { next: sNext, deltas } = applyStatDelta(next, {
      karma: -10,
      happiness: 3,
      sanity: next.isMutant ? -4 : 0,
    });
    const msg: LocalizedText = {
      en: `You spread a spicy rumor about ${person.name}. Trust plummeted (-26%)!`,
      vi: `Bạn tung tin đồn thất thiệt về ${person.name}. Tình cảm sụt giảm nghiêm trọng (-26%)!`,
    };
    return {
      life: appendLog(sNext, msg, 'crime', undefined, { icon: 'rumor' }),
      deltas,
      message: msg,
      tone: 'negative',
      sound: 'negative',
    };
  }

  if (action === 'argue') {
    person.relationship = clampStat(person.relationship - 18);
    const { next: sNext, deltas } = applyStatDelta(next, { happiness: -7 });
    const msg: LocalizedText = {
      en: `You got into a heated argument with ${person.name}.`,
      vi: `Bạn và ${person.name} xảy ra tranh cãi căng thẳng.`,
    };
    return { life: appendLog(sNext, msg, 'negative'), deltas, message: msg, tone: 'negative', sound: 'negative' };
  }

  if (action === 'propose') {
    const ringCost = 1200;
    if (next.cash < ringCost) {
      const msg: LocalizedText = { en: 'You need {usd:1200} for an engagement ring.', vi: 'Bạn cần {usd:1200} để mua nhẫn cầu hôn.' };
      return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
    }
    if (person.relationship >= 72) {
      person.role = 'spouse';
      person.relationship = clampStat(person.relationship + 18);
      const { next: sNext, deltas } = applyStatDelta(next, { cash: -ringCost, happiness: 18 });
      const msg: LocalizedText = {
        en: `${person.name} said YES! You got married in a joyful ceremony!`,
        vi: `${person.name} đã gật đầu ĐỒNG Ý! Hai bạn chính thức về chung một nhà!`,
      };
      return { life: appendLog(sNext, msg, 'milestone'), deltas, message: msg, tone: 'positive', sound: 'positive' };
    }
    person.relationship = clampStat(person.relationship - 15);
    const { next: sNext, deltas } = applyStatDelta(next, { happiness: -12, sanity: next.isMutant ? -8 : 0 });
    const msg: LocalizedText = {
      en: `${person.name} felt it was too soon and gently declined.`,
      vi: `${person.name} cảm thấy còn quá sớm và khéo léo từ chối lời cầu hôn.`,
    };
    return { life: appendLog(sNext, msg, 'negative'), deltas, message: msg, tone: 'negative', sound: 'negative' };
  }

  if (action === 'haveBaby') {
    if (next.age < 18 || next.age > 55) {
      const msg: LocalizedText = { en: 'Best suited between ages 18 and 55.', vi: 'Phù hợp nhất trong độ tuổi từ 18 đến 55.' };
      return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
    }
    const country = getCountry(next.countryCode);
    const childGender: Gender = rng() < 0.5 ? 'female' : 'male';
    const childName = generateRandomName(country, childGender);
    const parentARace = resolveAvatarRace(next.countryCode, 0, next.race);
    const parentBRace = person.race ?? parentARace;
    const childRace = rng() < 0.5 ? parentARace : parentBRace;
    const parentATone = resolveAvatarSkinTone(parentARace, 0, next.skinTone, next.countryCode);
    const parentBTone = person.skinTone ?? parentATone;
    const baseTone = rng() < 0.5 ? parentATone : parentBTone;
    const childSkinTone = pickRelatedSkinTone(baseTone, childRace, rng);
    const parentAHair = resolveAvatarHairColor(parentARace, 0, next.hairColor, next.countryCode);
    const parentBHair = person.hairColor ?? parentAHair;
    const childHairColor = rng() < 0.5 ? parentAHair : parentBHair;
    const parentAEye = resolveAvatarEyeColor(parentARace, 0, next.eyeColor, next.countryCode);
    const parentBEye = person.eyeColor ?? parentAEye;
    const childEyeColor = rng() < 0.5 ? parentAEye : parentBEye;
    next.relationships.push({
      id: makeId('p'),
      name: childName,
      role: 'child',
      gender: childGender,
      age: 0,
      relationship: 92,
      alive: true,
      race: childRace,
      skinTone: childSkinTone,
      hairColor: childHairColor,
      eyeColor: childEyeColor,
    });
    const { next: sNext, deltas } = applyStatDelta(next, { cash: -600, happiness: 18 });
    const msg: LocalizedText = {
      en: `Welcome to the world! You and ${person.name} welcomed baby ${childName}!`,
      vi: `Chào đón thiên thần nhỏ! Bạn và ${person.name} đón bé ${childName} chào đời!`,
    };
    return { life: appendLog(sNext, msg, 'milestone'), deltas, message: msg, tone: 'positive', sound: 'positive' };
  }

  if (action === 'breakUp' || action === 'cutTies') {
    next.relationships = next.relationships.filter((p) => p.id !== personId);
    const { next: sNext, deltas } = applyStatDelta(next, {
      happiness: -10,
      sanity: next.isMutant ? -6 : 0,
    });
    const msg: LocalizedText = {
      en: `You cut ties and ended your relationship with ${person.name}.`,
      vi: `Bạn đã chấm dứt và cắt đứt quan hệ với ${person.name}.`,
    };
    return { life: appendLog(sNext, msg, 'negative'), deltas, message: msg, tone: 'negative', sound: 'negative' };
  }

  return { life, deltas: [], message: { en: 'Done.', vi: 'Xong.' }, tone: 'neutral', sound: 'click' };
}

export function meetNewPerson(
  life: LifeState,
  kind: 'partner' | 'friend' | 'coworker',
  rng = Math.random
): ActionResult {
  if (kind === 'partner' && life.age < 14) {
    const msg: LocalizedText = { en: 'Wait until age 14+ to start dating.', vi: 'Hãy đợi đến tuổi 14+ mới bắt đầu hẹn hò.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (kind === 'coworker' && (!life.career || life.career.retired)) {
    const msg: LocalizedText = { en: 'Requires an active job to meet coworkers.', vi: 'Cần có việc làm để làm quen đồng nghiệp.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (
    kind === 'partner' &&
    life.relationships.some((p) => p.alive && (p.role === 'partner' || p.role === 'spouse'))
  ) {
    const msg: LocalizedText = { en: 'You are already in a committed relationship.', vi: 'Bạn đang trong một mối quan hệ nghiêm túc rồi.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const country = getCountry(life.countryCode);
  const g: Gender = rng() < 0.5 ? 'female' : 'male';
  const name = generateRandomName(country, g);
  const npcApp = pickDefaultAppearanceForCountry(country.code, {}, rng);
  const newPerson: Person = {
    id: makeId('p'),
    name,
    role: kind,
    gender: g,
    age: Math.max(5, life.age + Math.floor(rng() * 5) - 2),
    relationship: 62 + Math.floor(rng() * 20),
    alive: true,
    race: npcApp.race,
    skinTone: npcApp.skinTone,
    hairColor: npcApp.hairColor,
    eyeColor: npcApp.eyeColor,
  };
  const next = {
    ...life,
    relationships: [...life.relationships, newPerson],
  };
  const { next: sNext, deltas } = applyStatDelta(next, { happiness: 7 });
  const msg: LocalizedText =
    kind === 'partner'
      ? { en: `Met ${name} and sparks flew immediately!`, vi: `Bạn quen ${name} và hai người nhanh chóng nảy sinh tình cảm!` }
      : kind === 'coworker'
      ? { en: `Grabbed lunch and became friendly with coworker ${name}.`, vi: `Bạn đi ăn trưa và làm thân với đồng nghiệp ${name}.` }
      : { en: `Became fast friends with ${name}.`, vi: `Bạn vừa kết thân với người bạn mới tên ${name}.` };
  return {
    life: appendLog(sNext, msg, 'positive', undefined, kind === 'coworker' ? { icon: 'coworker' } : undefined),
    deltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function adoptPet(life: LifeState, templateId: string, rng = Math.random): ActionResult {
  const tmpl = PET_CATALOG.find((p) => p.id === templateId);
  if (!tmpl) {
    return { life, deltas: [], message: { en: 'Pet not found.', vi: 'Không tìm thấy thú cưng.' }, tone: 'negative', sound: 'negative' };
  }
  if (life.cash < tmpl.adoptionFee) {
    const msg: LocalizedText = { en: 'Insufficient cash for adoption fee.', vi: 'Không đủ tiền phí nhận nuôi.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const petName = randomPick(tmpl.defaultNames, rng);
  const pet: Person = {
    id: makeId('pet'),
    name: petName,
    role: 'pet',
    gender: rng() < 0.5 ? 'female' : 'male',
    age: 1,
    relationship: 88,
    alive: true,
    petSpecies: tmpl.species,
  };
  const { next, deltas } = applyStatDelta(life, { cash: -tmpl.adoptionFee, happiness: 12 });
  next.relationships = [...next.relationships, pet];
  const msg: LocalizedText = {
    en: `Adopted ${petName} the ${tmpl.species.en}!`,
    vi: `Bạn đã nhận nuôi bé ${tmpl.species.vi} đặt tên là ${petName}!`,
  };
  return { life: appendLog(next, msg, 'positive'), deltas, message: msg, tone: 'positive', sound: 'positive' };
}

// ===================== ASSETS & INVESTMENTS =====================

export function buyAsset(life: LifeState, templateId: string): ActionResult {
  const tmpl = [...VEHICLE_CATALOG, ...REAL_ESTATE_CATALOG].find((a) => a.id === templateId);
  if (!tmpl) {
    return { life, deltas: [], message: { en: 'Asset unavailable.', vi: 'Tài sản không tồn tại.' }, tone: 'negative', sound: 'negative' };
  }
  if (life.age < 18) {
    const msg: LocalizedText = { en: 'Must be 18+ to register property or vehicles.', vi: 'Cần đủ 18 tuổi để đứng tên tài sản.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const countryPricing =
    tmpl.category === 'realestate'
      ? getAssetCountryPricing(tmpl, life.countryCode)
      : { price: tmpl.price, annualUpkeep: tmpl.annualUpkeep };
  const priceMult = tmpl.category === 'realestate' ? getRealEstatePriceMultiplier(life) : 1;
  const effectivePrice = Math.round(countryPricing.price * priceMult);
  if (life.cash < effectivePrice) {
    const msg: LocalizedText = { en: 'Not enough cash to purchase this.', vi: 'Bạn chưa đủ tiền mặt để mua tài sản này.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  const { next, deltas } = applyStatDelta(life, {
    cash: -effectivePrice,
    happiness: tmpl.happinessBonus,
    looks: tmpl.looksBonus,
  });

  const hasActiveRentalLease = Boolean(life.housing?.activeRentalTierId);

  next.assets = [
    ...next.assets,
    {
      uid: makeId('asset'),
      templateId: tmpl.id,
      category: tmpl.category,
      icon: tmpl.icon,
      name: tmpl.name,
      purchasePrice: effectivePrice,
      currentValue: effectivePrice,
      annualUpkeep: countryPricing.annualUpkeep,
      condition: 100,
      purchasedAge: life.age,
      ...(tmpl.category === 'realestate'
        ? {
            countryCode: life.countryCode,
            housingStatus: (hasActiveRentalLease ? 'rent_out' : 'live_in') as 'live_in' | 'rent_out',
            renovationCount: 0,
            rentYieldPct: tmpl.annualRentYieldPct ?? 0.048,
            haunted:
              (tmpl.id === 'studio_apt' ||
                tmpl.id === 'suburban_house' ||
                tmpl.id === 'historic_castle') &&
              Math.random() < 0.22,
          }
        : {}),
    },
  ];

  // If the player is not currently renting, move into the newly purchased residence;
  // if they already have an active apartment lease, keep it intact so buying investment property never silently cancels their lease!
  if (tmpl.category === 'realestate' && !hasActiveRentalLease) {
    next.housing = {
      ...(next.housing ?? createDefaultHousingState(life.age)),
      activeRentalTierId: null,
      livingWithParents: false,
      rentCoveredThisYearByParent: false,
      parentRentYearsRemaining: 0,
      parentRentTotalTermYears: 0,
      parentRentSponsorId: null,
    };
  }

  const discountNoteEn = priceMult < 1 ? ' (35% Recession Bargain!)' : '';
  const discountNoteVi = priceMult < 1 ? ' (Bắt đáy Suy thoái -35%!)' : '';
  const leasePreservedNoteEn =
    tmpl.category === 'realestate' && hasActiveRentalLease
      ? ' Listed for rent so your current apartment lease stays active (tap "Move In & Live Here" in Housing Rental anytime).'
      : '';
  const leasePreservedNoteVi =
    tmpl.category === 'realestate' && hasActiveRentalLease
      ? ' Đã đặt ở chế độ Cho thuê để giữ nguyên hợp đồng căn hộ hiện tại (bạn có thể chọn "Dọn vào ở ngay" trong mục Thuê nhà bất cứ lúc nào).'
      : '';
  const msg: LocalizedText = {
    en: `Purchased ${tmpl.name.en}${discountNoteEn}!${leasePreservedNoteEn}`,
    vi: `Chúc mừng bạn vừa sở hữu ${tmpl.name.vi}${discountNoteVi}!${leasePreservedNoteVi}`,
  };
  return {
    life: appendLog(next, msg, 'milestone', undefined, { icon: tmpl.icon }),
    deltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function moveIntoOwnedHouse(life: LifeState, uid: string): ActionResult {
  const target = life.assets.find((a) => a.uid === uid && a.category === 'realestate');
  if (!target) {
    return {
      life,
      deltas: [],
      message: { en: 'Owned house not found.', vi: 'Không tìm thấy căn nhà bạn sở hữu.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const prevHousing = life.housing ?? createDefaultHousingState(life.age);
  const hadActiveLease = Boolean(prevHousing.activeRentalTierId);

  const next: LifeState = {
    ...life,
    assets: life.assets.map((a) =>
      a.uid === uid ? { ...a, housingStatus: 'live_in' as const } : a
    ),
    housing: {
      ...prevHousing,
      activeRentalTierId: null,
      livingWithParents: false,
      rentCoveredThisYearByParent: false,
      parentRentYearsRemaining: 0,
      parentRentTotalTermYears: 0,
      parentRentSponsorId: null,
    },
  };

  const msg: LocalizedText = hadActiveLease
    ? {
        en: `Moved into your owned residence (${target.name.en}) and ended your rental lease ({usd:0} annual rent).`,
        vi: `Đã chuyển vào ở tại căn nhà sở hữu (${target.name.vi}) và chấm dứt hợp đồng thuê nhà ({usd:0} tiền thuê mỗi năm).`,
      }
    : {
        en: `Moved into your owned residence (${target.name.en}). You now live rent-free.`,
        vi: `Đã chuyển vào ở tại căn nhà sở hữu (${target.name.vi}). Bạn hiện sống tại nhà riêng không mất tiền thuê.`,
      };

  return {
    life: appendLog(next, msg, 'positive', undefined, { icon: target.icon ?? 'realestate' }),
    deltas: [],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: target.icon ?? 'realestate',
    title: { en: 'Moved Into Owned Home', vi: 'Chuyển vào Nhà Sở Hữu' },
  };
}

export function togglePropertyHousing(life: LifeState, uid: string): ActionResult {
  const target = life.assets.find((a) => a.uid === uid && a.category === 'realestate');
  if (!target) {
    return {
      life,
      deltas: [],
      message: { en: 'Property not found.', vi: 'Không tìm thấy bất động sản.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const nextStatus = target.housingStatus === 'rent_out' ? 'live_in' : 'rent_out';
  if (nextStatus === 'live_in') {
    return moveIntoOwnedHouse(life, uid);
  }
  const next: LifeState = {
    ...life,
    assets: life.assets.map((a) =>
      a.uid === uid ? { ...a, housingStatus: 'rent_out' as const } : a
    ),
  };
  const nowHomeless = getEffectiveHousingSituation(next).situation === 'homeless';
  const msg: LocalizedText = nowHomeless
    ? {
        en: `Listed ${target.name.en} for rent—it will generate annual rental income! Heads up: you now have no active residence, so rent or move into another home before aging up.`,
        vi: `Đã chuyển ${target.name.vi} sang trạng thái Cho thuê—sẽ sinh lời mỗi năm! Lưu ý: bạn hiện chưa có nơi ở cố định, hãy thuê nhà hoặc dọn vào căn nhà khác trước khi sang năm mới.`,
      }
    : {
        en: `Listed ${target.name.en} for rent—it will generate annual rental income!`,
        vi: `Đã chuyển ${target.name.vi} sang trạng thái Cho thuê—sẽ sinh lời mỗi năm!`,
      };
  return {
    life: appendLog(next, msg, 'positive', undefined, { icon: 'rentToggle' }),
    deltas: [],
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function getRenovationCost(asset: OwnedAsset): number {
  return Math.max(3500, Math.round(asset.currentValue * 0.12));
}

export function renovateProperty(life: LifeState, uid: string): ActionResult {
  const target = life.assets.find((a) => a.uid === uid && a.category === 'realestate');
  if (!target) {
    return {
      life,
      deltas: [],
      message: { en: 'Property not found.', vi: 'Không tìm thấy bất động sản.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  if (typeof target.lastRenovatedAge === 'number' && life.age - target.lastRenovatedAge < 3) {
    const yearsLeft = 3 - (life.age - target.lastRenovatedAge);
    const msg: LocalizedText = {
      en: `${target.name.en} was renovated recently. You can renovate it again in ${yearsLeft} ${
        yearsLeft === 1 ? 'year' : 'years'
      }.`,
      vi: `${target.name.vi} vừa mới được cải tạo gần đây. Bạn có thể cải tạo lại sau ${yearsLeft} năm nữa.`,
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const cost = getRenovationCost(target);
  if (life.cash < cost) {
    const msg: LocalizedText = {
      en: 'Not enough cash for full property renovation.',
      vi: 'Không đủ tiền mặt để cải tạo bất động sản.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  const applied = applyStatDelta(life, { cash: -cost, happiness: 5 });
  const next = applied.next;
  const newValue = Math.round(target.currentValue * 1.08);
  const newYield = Math.min(0.115, Number(((target.rentYieldPct ?? 0.075) + 0.012).toFixed(4)));

  next.assets = next.assets.map((a) =>
    a.uid === uid
      ? {
          ...a,
          currentValue: newValue,
          condition: 100,
          renovationCount: (a.renovationCount ?? 0) + 1,
          lastRenovatedAge: life.age,
          rentYieldPct: newYield,
        }
      : a
  );

  const msg: LocalizedText = {
    en: `Renovated ${target.name.en}! Condition restored to 100%, property value +8%, and rent yield increased!`,
    vi: `Đã cải tạo ${target.name.vi}! Khôi phục tình trạng 100%, giá trị tăng +8% và tỷ suất cho thuê tăng lên!`,
  };
  return {
    life: appendLog(next, msg, 'milestone', undefined, { icon: 'renovate' }),
    deltas: applied.deltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
  };
}

export function sellAsset(life: LifeState, uid: string): ActionResult {
  const asset = life.assets.find((a) => a.uid === uid);
  if (!asset) {
    return { life, deltas: [], message: { en: 'Asset not found.', vi: 'Không tìm thấy tài sản.' }, tone: 'negative', sound: 'negative' };
  }
  const isRealEstate = asset.category === 'realestate';
  const proceeds = isRealEstate ? Math.round(asset.currentValue * 0.94) : asset.currentValue;
  const { next, deltas } = applyStatDelta(life, { cash: proceeds });
  next.assets = next.assets.filter((a) => a.uid !== uid);
  const nowHomeless =
    isRealEstate && getEffectiveHousingSituation(next).situation === 'homeless';
  const msg: LocalizedText = isRealEstate
    ? nowHomeless
      ? {
          en: `Sold ${asset.name.en} after a 6% broker & closing fee. Heads up: you now have no active residence—rent or buy a home before aging up.`,
          vi: `Bạn đã bán ${asset.name.vi} (đã trừ 6% phí môi giới & sang tên). Lưu ý: bạn hiện chưa có nơi ở cố định — hãy thuê hoặc mua nhà mới trước khi sang năm mới.`,
        }
      : {
          en: `Sold ${asset.name.en} after a 6% broker & closing fee.`,
          vi: `Bạn đã bán ${asset.name.vi} (đã trừ 6% phí môi giới & sang tên).`,
        }
    : {
        en: `Sold ${asset.name.en} at market value.`,
        vi: `Bạn đã bán ${asset.name.vi} theo giá thị trường.`,
      };
  return { life: appendLog(next, msg, 'positive'), deltas, message: msg, tone: 'positive', sound: 'positive' };
}

export function investMoney(
  life: LifeState,
  holdingId: InvestmentId,
  amountUsd: number
): ActionResult {
  if (
    life.insiderFreezeYears > 0 &&
    (holdingId === 'index' || holdingId === 'bluechip' || holdingId === 'crypto')
  ) {
    const msg: LocalizedText = {
      en: `Brokerage frozen by financial regulators (${life.insiderFreezeYears} yrs left).`,
      vi: `Tài khoản chứng khoán đang bị phong tỏa (${life.insiderFreezeYears} năm nữa).`,
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  if (getYearlyActionCount(life, 'investment_tx') >= 2) {
    const msg: LocalizedText = {
      en: 'Annual investment & capital injection cap reached (max 2 transactions/year). Age up to settle.',
      vi: 'Đã đạt giới hạn 2 giao dịch đầu tư / bơm vốn trong năm nay. Hãy qua năm mới để kết toán.',
    };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }
  if (amountUsd <= 0 || life.cash < 0 || life.cash < amountUsd) {
    const msg: LocalizedText = { en: 'Insufficient cash to invest.', vi: 'Không đủ tiền mặt để đầu tư.' };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const { next: applied, deltas } = applyStatDelta(life, { cash: -amountUsd });
  const next: LifeState = {
    ...applied,
    yearlyActionCounts: withIncrementedYearlyAction(applied, 'investment_tx'),
    investments: applied.investments.map((inv) =>
      inv.id === holdingId
        ? { ...inv, balance: inv.balance + amountUsd, totalDeposited: inv.totalDeposited + amountUsd }
        : inv
    ),
  };
  const tmpl = INVESTMENT_CATALOG.find((c) => c.id === holdingId)!;
  const msg: LocalizedText = {
    en: `Invested into ${tmpl.name.en} (returns settle at next Age Up).`,
    vi: `Bạn đã nạp tiền vào ${tmpl.name.vi} (lợi nhuận kết toán khi qua năm mới).`,
  };
  return { life: appendLog(next, msg, 'positive'), deltas, message: msg, tone: 'positive', sound: 'positive' };
}

export function withdrawInvestment(
  life: LifeState,
  holdingId: InvestmentId
): ActionResult {
  if (
    life.insiderFreezeYears > 0 &&
    (holdingId === 'index' || holdingId === 'bluechip' || holdingId === 'crypto')
  ) {
    const msg: LocalizedText = {
      en: `Brokerage frozen by financial regulators (${life.insiderFreezeYears} yrs left).`,
      vi: `Tài khoản chứng khoán đang bị phong tỏa (${life.insiderFreezeYears} năm nữa).`,
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }
  const holding = life.investments.find((i) => i.id === holdingId);
  if (!holding || holding.balance <= 0) {
    const msg: LocalizedText = { en: 'Zero balance to withdraw.', vi: 'Số dư đầu tư đang bằng 0.' };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }
  const { next, deltas } = applyStatDelta(life, { cash: holding.balance });
  next.investments = next.investments.map((inv) =>
    inv.id === holdingId ? { ...inv, balance: 0, totalDeposited: 0 } : inv
  );
  const tmpl = INVESTMENT_CATALOG.find((c) => c.id === holdingId)!;
  const msg: LocalizedText = {
    en: `Cashed out ${tmpl.name.en} into cash.`,
    vi: `Bạn đã rút toàn bộ vốn và lãi từ ${tmpl.name.vi}.`,
  };
  return { life: appendLog(next, msg, 'positive'), deltas, message: msg, tone: 'positive', sound: 'positive' };
}

// ===================== ACTIVITIES, HEALTH, CRIME & MUTANT POWERS =====================

export type ActivityActionId =
  | 'gym'
  | 'meditate'
  | 'readBook'
  | 'doctor'
  | 'plasticSurgery'
  | 'nightclub'
  | 'vacation'
  | 'lottery'
  | 'pickpocket'
  | 'shoplift'
  | 'corporateFraud'
  | 'prisonBehavior'
  | 'prisonAppeal';

export type MutantActionId = 'telekinesis' | 'mindControl' | 'darkBlast';

export function performMutantAction(
  life: LifeState,
  action: MutantActionId,
  rng = Math.random
): ActionResult {
  if (!life.isMutant || !life.alive) {
    return {
      life,
      deltas: [],
      message: { en: 'Only awakened Mutants possess these powers.', vi: 'Chỉ Dị nhân thức tỉnh mới có năng lực này.' },
      tone: 'negative',
      sound: 'negative',
    };
  }
  const key = `mutant_${action}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: { en: 'Psychic energy recharging until next year.', vi: 'Năng lượng dị nhân đang hồi phục đến năm sau.' },
      tone: 'neutral',
      sound: 'click',
    };
  }

  let next: LifeState = {
    ...life,
    actedThisYear: { ...life.actedThisYear, [key]: true },
  };

  let effects: StatDelta;
  let msg: LocalizedText;
  let tone: LogEntry['tone'] = 'crime';

  if (action === 'telekinesis') {
    const haul = 18_000 + Math.floor(rng() * 28_000);
    effects = { cash: haul, sanity: -24, karma: -10 };
    msg = {
      en: 'Cracked vault locks remotely with telekinesis and vanished unseen!',
      vi: 'Dùng ngoại cảm mở khóa két sắt từ xa và biến mất không dấu vết!',
    };
  } else if (action === 'mindControl') {
    effects = { smarts: 6, happiness: 6, sanity: -26, karma: -12 };
    if (next.career && !next.career.retired) {
      next.career = {
        ...next.career,
        supervisorApproval: clampStat((next.career.supervisorApproval ?? 70) + 18),
      };
    }
    msg = {
      en: 'Bent nearby minds to obey your will—though reality fractured inside your skull!',
      vi: 'Thao túng tâm trí đám đông theo ý muốn—nhưng đầu óc bạn bắt đầu rạn nứt!',
    };
  } else {
    effects = { cash: 32_000, health: -4, sanity: -32, karma: -16 };
    msg = {
      en: 'Unleashed a terrifying crimson plasma surge across the skyline!',
      vi: 'Giải phóng xung năng lượng đỏ thẫm làm rung chuyển cả đường chân trời!',
    };
  }

  const applied = applyStatDelta(next, effects);
  next = appendLog(applied.next, msg, tone, undefined, { icon: 'mutant' });

  if (applied.snappedInsane) {
    next = appendLog(
      next,
      {
        en: 'Sanity hit 0%! You have GONE INSANE — "Destroy the World" is now unlocked!',
        vi: 'Tỉnh táo chạm 0%! Bạn đã HÓA ĐIÊN — Nút "Hủy diệt Thế giới" đã mở khóa!',
      },
      'crime',
      undefined,
      { icon: 'worldDestroyer' }
    );
  }

  return {
    life: next,
    deltas: applied.deltas,
    message: msg,
    tone,
    sound: applied.snappedInsane ? 'negative' : 'positive',
  };
}

export function destroyTheWorld(life: LifeState): ActionResult {
  return triggerDestroyHumanity(life);
}

export function performActivity(
  life: LifeState,
  activityId: ActivityActionId,
  rng = Math.random
): ActionResult {
  if (life.actedThisYear[`act_${activityId}`]) {
    const msg: LocalizedText = {
      en: 'You already did this activity this year.',
      vi: 'Bạn đã thực hiện hoạt động này trong năm nay rồi.',
    };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }

  let next = { ...life, actedThisYear: { ...life.actedThisYear, [`act_${activityId}`]: true } };

  const runDelta = (
    effects: StatDelta,
    msg: LocalizedText,
    tone: LogEntry['tone'],
    sound: ActionResult['sound'],
    icon?: ActionIconName,
    title?: LocalizedText
  ): ActionResult => {
    const applied = applyStatDelta(next, effects);
    let updated = applied.next;
    if (updated.stats.health <= 0) {
      updated.alive = false;
      updated.causeOfDeath = { en: 'Medical complication', vi: 'Biến chứng sức khỏe nghiêm trọng' };
    }
    updated = appendLog(updated, msg, tone, undefined, icon ? { icon } : undefined);
    if (applied.snappedInsane) {
      updated = appendLog(
        updated,
        {
          en: 'Your sanity hit 0%! You have GONE INSANE!',
          vi: 'Độ tỉnh táo chạm 0%! Bạn đã HÓA ĐIÊN!',
        },
        'crime',
        undefined,
        { icon: 'sanity' }
      );
    }
    return {
      life: updated,
      deltas: applied.deltas,
      message: msg,
      tone,
      sound: !updated.alive ? 'death' : sound,
      icon,
      title,
    };
  };

  switch (activityId) {
    case 'gym': {
      if (next.cash < 40) {
        return { life, deltas: [], message: { en: 'Gym pass costs {usd:40}.', vi: 'Phí phòng gym là {usd:40}.' }, tone: 'negative', sound: 'negative', icon: 'gym' };
      }
      const outcome = pickWeightedOutcome('gym', rng);
      next = bumpAthleticism(next, 4);
      return runDelta(
        { ...(outcome.delta ?? {}), cash: (outcome.delta?.cash ?? 0) - 40, stress: -8 },
        outcome.text,
        outcome.tone,
        outcome.tone === 'negative' ? 'negative' : 'positive',
        'gym',
        { en: 'Gym Workout', vi: 'Tập thể hình (Gym)' }
      );
    }
    case 'meditate': {
      const outcome = pickWeightedOutcome('meditate', rng);
      const sanityBoost = next.isMutant ? (outcome.delta?.sanity ?? 6) : 0;
      return runDelta(
        { ...(outcome.delta ?? {}), sanity: sanityBoost, stress: -15 },
        outcome.text,
        outcome.tone,
        outcome.tone === 'negative' ? 'negative' : 'positive',
        'meditate',
        { en: 'Meditation Session', vi: 'Thiền định tĩnh tâm' }
      );
    }
    case 'readBook': {
      const outcome = pickWeightedOutcome('readBook', rng);
      if (
        next.education.stage === 'elementary' ||
        next.education.stage === 'high_school' ||
        next.education.stage === 'university'
      ) {
        const bookDelta = outcome.tone === 'negative' ? -0.02 : 0.06;
        if (next.education.stage === 'university') {
          next.education = {
            ...next.education,
            uniGpa: clampGpa4((next.education.uniGpa ?? 2.85) + bookDelta),
          };
        } else if (next.education.stage === 'elementary' || next.age <= 10) {
          next.education = {
            ...next.education,
            primaryGpa: clampGpa4((next.education.primaryGpa ?? 2.75) + bookDelta),
          };
        } else if (next.age <= 14) {
          next.education = {
            ...next.education,
            middleSchoolGpa: clampGpa4((next.education.middleSchoolGpa ?? 2.8) + bookDelta),
          };
        } else {
          const updatedHs = {
            ...next.education,
            highSchoolGpa: clampGpa4((next.education.highSchoolGpa ?? 2.8) + bookDelta),
          };
          next.education = {
            ...updatedHs,
            meritScholarshipPct: calculateMeritScholarshipPct(updatedHs),
          };
        }
      }
      return runDelta(
        outcome.delta ?? {},
        outcome.text,
        outcome.tone,
        outcome.tone === 'negative' ? 'negative' : 'positive',
        'library',
        { en: 'Reading Session', vi: 'Đọc sách nâng cao trí tuệ' }
      );
    }
    case 'doctor': {
      const fee = 120;
      if (next.cash < fee) {
        return { life, deltas: [], message: { en: 'Clinic visit costs {usd:120}.', vi: 'Chi phí khám bệnh là {usd:120}.' }, tone: 'negative', sound: 'negative' };
      }
      return runDelta(
        { cash: -fee, health: 14, happiness: 2 },
        { en: 'The doctor gave you a thorough checkup and helpful treatment.', vi: 'Bác sĩ khám tổng quát và kê đơn giúp sức khỏe bạn hồi phục rõ rệt.' },
        'positive',
        'positive'
      );
    }
    case 'plasticSurgery': {
      const fee = 3800;
      if (next.age < 18 || next.cash < fee) {
        return { life, deltas: [], message: { en: 'Requires age 18+ and {usd:3800}.', vi: 'Yêu cầu từ 18 tuổi và có {usd:3800}.' }, tone: 'negative', sound: 'negative' };
      }
      if (rng() < 0.82) {
        return runDelta(
          { cash: -fee, looks: 18, happiness: 10 },
          { en: 'Your cosmetic procedure turned out flawless!', vi: 'Ca thẩm mỹ thành công mỹ mãn, ngoại hình thăng hạng vượt bậc!' },
          'positive',
          'positive'
        );
      }
      return runDelta(
        { cash: -fee, looks: -12, health: -10, happiness: -14, sanity: -8 },
        { en: 'Surgical complication left swelling and regret.', vi: 'Ca phẫu thuật gặp biến chứng khiến bạn sưng đau và thất vọng.' },
        'negative',
        'negative'
      );
    }
    case 'nightclub': {
      if (next.age < 18 || next.cash < 90) {
        return { life, deltas: [], message: { en: 'Requires age 18+ and {usd:90}.', vi: 'Cần từ 18 tuổi và {usd:90}.' }, tone: 'negative', sound: 'negative' };
      }
      return runDelta(
        { cash: -90, happiness: 11, health: -2 },
        { en: 'Danced under neon lights until 3 AM!', vi: 'Bạn quẩy hết mình dưới ánh đèn sôi động đến tận 3 giờ sáng!' },
        'positive',
        'positive'
      );
    }
    case 'vacation': {
      const cost = 1400;
      if (next.cash < cost) {
        return { life, deltas: [], message: { en: 'Vacation package costs {usd:1400}.', vi: 'Chuyến du lịch cần {usd:1400}.' }, tone: 'negative', sound: 'negative' };
      }
      return runDelta(
        { cash: -cost, happiness: 18, health: 6, stress: -22, sanity: next.isMutant ? 8 : 0 },
        { en: 'Recharged on a scenic coastal vacation!', vi: 'Bạn tận hưởng kỳ nghỉ dưỡng tuyệt vời bên bờ biển xanh mát!' },
        'positive',
        'positive',
        'vacation',
        { en: 'Coastal Vacation', vi: 'Kỳ nghỉ dưỡng' }
      );
    }
    case 'lottery': {
      const ticket = 20;
      if (next.age < 18 || next.cash < ticket) {
        return { life, deltas: [], message: { en: 'Lottery requires age 18+ and {usd:20}.', vi: 'Mua vé số cần từ 18 tuổi và {usd:20}.' }, tone: 'negative', sound: 'negative' };
      }
      const roll = rng();
      if (roll < 0.04) {
        return runDelta(
          { cash: 85000, happiness: 30 },
          { en: 'JACKPOT!! Your numbers matched for {usd:85000}!', vi: 'TRÚNG ĐỘC ĐẮC!! Bạn ẵm trọn giải thưởng {usd:85000}!' },
          'milestone',
          'positive'
        );
      }
      if (roll < 0.22) {
        return runDelta(
          { cash: 220, happiness: 8 },
          { en: 'Matched four numbers on the lottery ticket!', vi: 'Trúng giải nhỏ với bốn cặp số may mắn!' },
          'positive',
          'positive'
        );
      }
      return runDelta(
        { cash: -ticket, happiness: -1 },
        { en: 'No winning numbers this draw.', vi: 'Tờ vé số hôm nay chưa mỉm cười với bạn.' },
        'neutral',
        'click'
      );
    }
    case 'pickpocket':
    case 'shoplift':
    case 'corporateFraud': {
      if (next.age < 14) {
        return { life, deltas: [], message: { en: 'Too young for this.', vi: 'Bạn còn quá nhỏ.' }, tone: 'negative', sound: 'negative' };
      }
      const cfg =
        activityId === 'pickpocket'
          ? { successRate: 0.58, reward: 260, fine: 400, years: 1 }
          : activityId === 'shoplift'
          ? { successRate: 0.5, reward: 650, fine: 850, years: 1 }
          : { successRate: 0.34, reward: 14500, fine: 6000, years: 3 };

      next.crimesCommitted += 1;
      const martialBoost =
        activityId === 'corporateFraud' ? 0 : getMartialArtsDefenseBonus(next) * 0.35;
      const effectiveRate = Math.min(0.92, cfg.successRate + martialBoost);
      if (rng() < effectiveRate) {
        return runDelta(
          { cash: cfg.reward, happiness: 5, karma: -8 },
          {
            en: `Pulled off the ${activityId === 'corporateFraud' ? 'fraud scheme' : 'heist'} cleanly and pocketed the haul.`,
            vi: 'Bạn thực hiện trót lọt phi vụ và thu về khoản tiền bất chính.',
          },
          'crime',
          'positive'
        );
      }
      const chargeTitle: LocalizedText =
        activityId === 'corporateFraud'
          ? { en: 'Corporate Financial Fraud', vi: 'Gian lận Tài chính Doanh nghiệp' }
          : activityId === 'shoplift'
          ? { en: 'Commercial Theft & Shoplifting', vi: 'Trộm cắp Tài sản Thương mại' }
          : { en: 'Street Pickpocketing', vi: 'Móc túi Nơi công cộng' };
      const chargeSummary: LocalizedText = {
        en: `Police arrested you on suspicion of ${chargeTitle.en}. Mount your legal defense in Courtroom Trial!`,
        vi: `Cảnh sát đã bắt giữ bạn vì cáo buộc ${chargeTitle.vi}. Hãy tự bào chữa tại Phiên tòa!`,
      };
      next.pendingTrial = createPendingTrial(
        chargeTitle,
        chargeSummary,
        {
          severity: activityId === 'corporateFraud' ? 'moderate' : 'minor',
          violent: false,
          basePrisonYears: cfg.years,
          fineUsd: cfg.fine,
          source: 'crime',
        },
        rng
      );
      return runDelta(
        { happiness: -8, karma: -10, stress: 18 },
        {
          en: `Arrested! You have been indicted for ${chargeTitle.en}—appear in Courtroom Trial now.`,
          vi: `Bị bắt quả tang! Bạn bị truy tố về tội ${chargeTitle.vi}—chuẩn bị ra Tòa án xét xử.`,
        },
        'crime',
        'negative',
        'courtroom',
        chargeTitle
      );
    }
    case 'prisonBehavior': {
      if (next.prisonYearsLeft <= 0) {
        return { life, deltas: [], message: { en: 'Not in prison.', vi: 'Không ở trong tù.' }, tone: 'neutral', sound: 'click' };
      }
      if (next.prisonYearsLeft > 1 && rng() < 0.45) {
        next.prisonYearsLeft -= 1;
        return runDelta(
          { happiness: 6 },
          { en: 'Your exemplary conduct shaved 1 year off your sentence!', vi: 'Cải tạo xuất sắc giúp bạn được giảm 1 năm án phạt!' },
          'positive',
          'positive'
        );
      }
      return runDelta(
        { health: 3, happiness: 2 },
        { en: 'Stayed out of trouble and read in the prison library.', vi: 'Bạn giữ kỷ luật tốt và đọc sách trong thư viện trại giam.' },
        'neutral',
        'click'
      );
    }
    case 'prisonAppeal': {
      if (next.prisonYearsLeft <= 0 || next.cash < 1500) {
        return { life, deltas: [], message: { en: 'Legal appeal requires {usd:1500}.', vi: 'Thuê luật sư kháng cáo cần {usd:1500}.' }, tone: 'negative', sound: 'negative' };
      }
      if (rng() < 0.38) {
        next.prisonYearsLeft = 0;
        return runDelta(
          { cash: -1500, happiness: 20 },
          { en: 'Appeal succeeded! Your remaining sentence was overturned!', vi: 'Kháng cáo thành công! Bạn được trả tự do ngay lập tức!' },
          'milestone',
          'positive'
        );
      }
      return runDelta(
        { cash: -1500, happiness: -8, sanity: -6 },
        { en: 'The court rejected your appeal.', vi: 'Tòa án bác đơn kháng cáo của bạn.' },
        'negative',
        'negative'
      );
    }
  }
}

export function createTombstone(life: LifeState): TombstoneRecord {
  const netWorth = computeNetWorth(life);
  const ribbonId = determineLifeRibbon(life);
  const childrenCount = life.relationships.filter((r) => r.role === 'child').length;
  const careerHighlight: LocalizedText =
    life.worldDestroyed
      ? { en: 'World Destroyer', vi: 'Kẻ Hủy Diệt Thế Giới' }
      : life.career?.title ??
        (life.formerCareers.length > 0
          ? life.formerCareers[life.formerCareers.length - 1]
          : { en: 'Free Spirit', vi: 'Cuộc sống Tự do' });

  const finalHistory = appendLifeHistorySnapshot(life);

  return {
    id: life.id,
    name: life.name,
    gender: life.gender,
    countryCode: life.countryCode,
    cityName: life.cityName,
    ageAtDeath: life.age,
    causeOfDeath: life.causeOfDeath ?? { en: 'Natural causes', vi: 'Tuổi già sức yếu' },
    netWorth,
    peakSalary: life.peakSalary,
    careerHighlight,
    ribbonId,
    childrenCount,
    crimesCommitted: life.crimesCommitted,
    diedAtIso: new Date().toISOString(),
    history: finalHistory.length > 0 ? finalHistory : [createLifeHistorySnapshot(life)],
    biographyParagraphs: {
      en: generateFormalBiography(life, 'en'),
      vi: generateFormalBiography(life, 'vi'),
    },
  };
}

// ===================== MINIGAME REWARD RESOLVERS (SECTION 16) =====================

export function resolveVaultHackOutcome(
  life: LifeState,
  context: 'syndicate_heist' | 'agency_espionage' | 'insider_hack',
  won: boolean,
  rng = Math.random
): ActionResult {
  if (context === 'syndicate_heist') {
    if (won) {
      const haul = 450_000 + Math.floor(rng() * 550_000);
      const next: LifeState = {
        ...life,
        dirtyCashUsd: (life.dirtyCashUsd ?? 0) + haul,
        crimesCommitted: life.crimesCommitted + 1,
        stats: {
          ...life.stats,
          happiness: clampStat(
            life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 10)
          ),
        },
      };
      const msg: LocalizedText = {
        en: 'VAULT CRACKED! Your syndicate crew emptied the encrypted vault without tripping a single alarm!',
        vi: 'PHÁ KÉT THÀNH CÔNG! Băng đảng cuỗm trọn kho tiền mã hóa mà không kích hoạt báo động nào!',
      };
      return {
        life: appendLog(next, msg, 'crime', undefined, { icon: 'vaultHack', amountUsd: haul }),
        deltas: [{ id: makeId('d'), stat: 'cash', delta: haul }],
        message: msg,
        tone: 'positive',
        sound: 'positive',
        icon: 'vaultHack',
        title: { en: 'Syndicate Vault Heist', vi: 'Đột nhập Két sắt Ngầm' },
      };
    }
    const trial = createPendingTrial(
      { en: 'Armed Bank Vault Intrusion', vi: 'Đột nhập Kho tiền Ngân hàng' },
      { en: 'Biometric alarms locked the vault and tactical police arrested you.', vi: 'Báo động sinh trắc học khóa chặt kho tiền và cảnh sát đặc nhiệm đã bắt bạn.' },
      { severity: 'severe', violent: true, basePrisonYears: 5, fineUsd: 50_000, source: 'crime' },
      rng
    );
    const next: LifeState = { ...life, pendingTrial: trial, crimesCommitted: life.crimesCommitted + 1 };
    const msg: LocalizedText = {
      en: 'LOCKOUT! Security trapped your crew inside the vault—prepare for Courtroom Trial!',
      vi: 'KHÓA HỆ THỐNG! Báo động bao vây kho tiền—bạn bị bắt và chuẩn bị hầu tòa!',
    };
    return {
      life: appendLog(next, msg, 'crime', undefined, { icon: 'courtroom' }),
      deltas: [{ id: makeId('d'), stat: 'stress', delta: 20 }],
      message: msg,
      tone: 'crime',
      sound: 'negative',
      icon: 'courtroom',
      title: { en: 'Vault Intrusion Arrest', vi: 'Bị bắt tại Kho tiền' },
    };
  }

  if (context === 'agency_espionage') {
    if (won && life.intelligence) {
      const reward = 180_000;
      const next: LifeState = {
        ...life,
        cash: life.cash + reward,
        intelligence: {
          ...life.intelligence,
          clearanceScore: clampStat(life.intelligence.clearanceScore + 18),
          missionsCompleted: life.intelligence.missionsCompleted + 1,
        },
        stats: { ...life.stats, smarts: clampStat(life.stats.smarts + 3) },
      };
      const msg: LocalizedText = {
        en: 'ENCRYPTION BROKEN! Exfiltrated foreign state secrets cleanly (+18% Agency Clearance & classified bonus).',
        vi: 'GIẢI MÃ THÀNH CÔNG! Đánh cắp tài liệu tối mật trót lọt (+18% Độ tín nhiệm & thưởng đặc nhiệm).',
      };
      return {
        life: appendLog(next, msg, 'milestone', undefined, { icon: 'intelligence', amountUsd: reward }),
        deltas: [{ id: makeId('d'), stat: 'cash', delta: reward }, { id: makeId('d'), stat: 'smarts', delta: 3 }],
        message: msg,
        tone: 'positive',
        sound: 'positive',
        icon: 'intelligence',
        title: { en: 'Covert Espionage Hack', vi: 'Điệp vụ Xâm nhập Mã hóa' },
      };
    }
    const next: LifeState = {
      ...life,
      stress: clampStat((life.stress ?? 15) + 14),
      ...(life.intelligence
        ? {
            intelligence: {
              ...life.intelligence,
              clearanceScore: clampStat(life.intelligence.clearanceScore - 8),
            },
          }
        : {}),
    };
    const msg: LocalizedText = {
      en: 'Firewall locked you out before decryption completed. Agency clearance slipped (-8%).',
      vi: 'Tường lửa khóa kết nối trước khi kịp giải mã. Độ tín nhiệm giảm nhẹ (-8%).',
    };
    return {
      life: appendLog(next, msg, 'negative', undefined, { icon: 'vaultHack' }),
      deltas: [{ id: makeId('d'), stat: 'stress', delta: 14 }],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'vaultHack',
      title: { en: 'Covert Espionage Hack', vi: 'Điệp vụ Xâm nhập Mã hóa' },
    };
  }

  // insider_hack
  if (won) {
    const bonus = Math.max(85_000, Math.round(Math.max(100_000, life.cash) * 0.25));
    const next: LifeState = {
      ...life,
      cash: life.cash + bonus,
      stats: {
        ...life.stats,
        happiness: clampStat(
          life.stats.happiness + applyLooksScaledHappinessDelta(life.stats.looks, 8)
        ),
      },
    };
    const msg: LocalizedText = {
      en: 'DARK-POOL BREACH! You decoded an institutional merger filing early and banked massive profits!',
      vi: 'PHÁ MÃ DARK-POOL! Bạn đọc trước hồ sơ thâu tóm doanh nghiệp và chốt lời cực đậm!',
    };
    return {
      life: appendLog(next, msg, 'milestone', undefined, { icon: 'vaultHack', amountUsd: bonus }),
      deltas: [{ id: makeId('d'), stat: 'cash', delta: bonus }],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'vaultHack',
      title: { en: 'Dark-Pool Market Hack', vi: 'Phá mã Thị trường Ngầm' },
    };
  }
  const trial = createPendingTrial(
    { en: 'Securities Wire Fraud & Insider Hacking', vi: 'Xâm nhập Dữ liệu & Giao dịch Nội gián' },
    { en: 'Financial regulators traced your terminal signature.', vi: 'Ủy ban Chứng khoán đã truy vết địa chỉ xâm nhập của bạn.' },
    { severity: 'moderate', violent: false, basePrisonYears: 3, fineUsd: 40_000, source: 'insider' },
    rng
  );
  const next: LifeState = { ...life, pendingTrial: trial };
  const msg: LocalizedText = {
    en: 'SEC TRACE COMPLETE! Financial cyber-crimes agents indicted you—prepare for Courtroom Trial!',
    vi: 'BỊ TRUY VẾT! Cơ quan an ninh tài chính đã khởi tố bạn—chuẩn bị ra Tòa!',
  };
  return {
    life: appendLog(next, msg, 'crime', undefined, { icon: 'courtroom' }),
    deltas: [{ id: makeId('d'), stat: 'stress', delta: 18 }],
    message: msg,
    tone: 'crime',
    sound: 'negative',
    icon: 'courtroom',
    title: { en: 'Securities Indictment', vi: 'Truy tố Gian lận Chứng khoán' },
  };
}

export function resolveTickerRushOutcome(
  life: LifeState,
  context: 'investment_trade' | 'ceo_ipo',
  profitUsd: number
): ActionResult {
  const rounded = Math.round(profitUsd);
  const next: LifeState = {
    ...life,
    cash: life.cash + rounded,
    stress: clampStat((life.stress ?? 15) + 6),
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness +
          (rounded >= 0 ? applyLooksScaledHappinessDelta(life.stats.looks, 7) : -6)
      ),
    },
    ...(context === 'ceo_ipo' && life.company && rounded > 0
      ? {
          company: {
            ...life.company,
            stockPrice: Number((life.company.stockPrice * 1.15).toFixed(2)),
            valuation: Math.round(life.company.valuation * 1.15),
          },
        }
      : {}),
  };
  const msg: LocalizedText =
    rounded >= 0
      ? {
          en: `Ticker Rush bell rang! Your live execution netted a crisp trading profit!`,
          vi: `Khớp lệnh thành công trong phiên Ticker Rush! Bạn chốt lời ấn tượng!`,
        }
      : {
          en: `Volatile whipsaw! You closed the 15-second Ticker Rush session at a loss.`,
          vi: `Thị trường đảo chiều mạnh! Bạn kết thúc phiên Ticker Rush với khoản lỗ.`,
        };
  return {
    life: appendLog(next, msg, rounded >= 0 ? 'positive' : 'negative', undefined, {
      icon: 'tickerRush',
      amountUsd: rounded,
    }),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: rounded },
      { id: makeId('d'), stat: 'stress', delta: 6 },
    ],
    message: msg,
    tone: rounded >= 0 ? 'positive' : 'negative',
    sound: rounded >= 0 ? 'positive' : 'negative',
    icon: 'tickerRush',
    title: { en: 'Live Ticker Rush', vi: 'Sàn Giao dịch Tốc độ' },
  };
}

export function resolveDiplomacyTugOutcome(
  life: LifeState,
  context: 'peace_treaty' | 'ceo_acquisition' | 'military_command',
  won: boolean
): ActionResult {
  if (context === 'military_command') {
    if (won && life.uniformed) {
      const hapGain = applyLooksScaledHappinessDelta(life.stats.looks, 14);
      const next: LifeState = {
        ...life,
        uniformed: {
          ...life.uniformed,
          rankIndex: Math.min(11, life.uniformed.rankIndex + 1),
          yearsInRank: 0,
          commandPuzzlePassed: true,
          approval: clampStat(life.uniformed.approval + 15),
        },
        stats: { ...life.stats, happiness: clampStat(life.stats.happiness + hapGain) },
      };
      const msg: LocalizedText = {
        en: 'STRATEGIC REVIEW DOMINATED! The Joint Command Board unanimously promoted you to Senior Colonel / Thượng tá!',
        vi: 'THẮNG TUYỆT ĐỐI TẠI HỘI ĐỒNG QUÂN ỦY! Bạn chính thức được phong hàm Thượng tá!',
      };
      return {
        life: appendLog(next, msg, 'milestone', undefined, { icon: 'diplomacyTug' }),
        deltas: [{ id: makeId('d'), stat: 'happiness', delta: hapGain }],
        message: msg,
        tone: 'milestone',
        sound: 'positive',
        icon: 'diplomacyTug',
        title: { en: 'Command Board Review', vi: 'Hội đồng Xét thăng hàm' },
      };
    }
    const msg: LocalizedText = {
      en: 'You lost leverage before the Command Board—your promotion was deferred until next year.',
      vi: 'Bạn mất thế chủ động trước Hội đồng—đề xuất thăng hàm bị hoãn sang năm sau.',
    };
    return {
      life: appendLog(life, msg, 'negative', undefined, { icon: 'diplomacyTug' }),
      deltas: [{ id: makeId('d'), stat: 'stress', delta: 10 }],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'diplomacyTug',
      title: { en: 'Command Board Review', vi: 'Hội đồng Xét thăng hàm' },
    };
  }

  if (context === 'peace_treaty') {
    if (won && life.presidency) {
      const hapGain = applyLooksScaledHappinessDelta(life.stats.looks, 12);
      const next: LifeState = {
        ...life,
        presidency: {
          ...life.presidency,
          activeWar: null,
          warsWon: life.presidency.warsWon + 1,
          publicApproval: clampStat(life.presidency.publicApproval + 14),
        },
        stats: { ...life.stats, happiness: clampStat(life.stats.happiness + hapGain) },
      };
      const msg: LocalizedText = {
        en: 'HISTORIC PEACE ACCORD SIGNED! Your negotiation mastery ended the war on favorable terms (+14% Approval)!',
        vi: 'HIỆP ƯỚC HÒA BÌNH LỊCH SỬ! Tài thương thuyết của bạn đã chấm dứt chiến tranh có lợi (+14% Tín nhiệm)!',
      };
      return {
        life: appendLog(next, msg, 'milestone', undefined, { icon: 'diplomacyTug' }),
        deltas: [{ id: makeId('d'), stat: 'happiness', delta: hapGain }],
        message: msg,
        tone: 'milestone',
        sound: 'positive',
        icon: 'diplomacyTug',
        title: { en: 'Summit Peace Negotiation', vi: 'Đàm phán Hòa bình Thượng đỉnh' },
      };
    }
    const msg: LocalizedText = {
      en: 'Summit talks deadlocked—the opposing delegation walked out without signing.',
      vi: 'Đàm phán thượng đỉnh bế tắc—phái đoàn đối phương rút lui không ký hiệp ước.',
    };
    return {
      life: appendLog(life, msg, 'negative', undefined, { icon: 'diplomacyTug' }),
      deltas: [{ id: makeId('d'), stat: 'stress', delta: 12 }],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'diplomacyTug',
      title: { en: 'Summit Peace Negotiation', vi: 'Đàm phán Hòa bình Thượng đỉnh' },
    };
  }

  // ceo_acquisition
  if (won && life.company) {
    const hapGain = applyLooksScaledHappinessDelta(life.stats.looks, 10);
    const next: LifeState = {
      ...life,
      company: {
        ...life.company,
        valuation: Math.round(life.company.valuation * 1.28),
        annualRevenue: Math.round(life.company.annualRevenue * 1.22),
        boardApproval: clampStat(life.company.boardApproval + 10),
      },
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness + hapGain) },
    };
    const msg: LocalizedText = {
      en: 'HOSTILE MERGER CLOSED! You outmaneuvered rival directors and boosted company valuation +28%!',
      vi: 'THÂU TÓM THÀNH CÔNG! Bạn áp đảo hội đồng đối thủ và nâng định giá công ty thêm +28%!',
    };
    return {
      life: appendLog(next, msg, 'milestone', undefined, { icon: 'diplomacyTug' }),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: hapGain }],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'diplomacyTug',
      title: { en: 'Boardroom M&A Summit', vi: 'Đàm phán Thâu tóm M&A' },
    };
  }
  const msg: LocalizedText = {
    en: 'The target board invoked a poison pill and walked away from your merger offer.',
    vi: 'Hội đồng đối thủ kích hoạt điều khoản phòng vệ và hủy bỏ thương vụ sáp nhập.',
  };
  return {
    life: appendLog(life, msg, 'negative', undefined, { icon: 'diplomacyTug' }),
    deltas: [{ id: makeId('d'), stat: 'stress', delta: 8 }],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: 'diplomacyTug',
    title: { en: 'Boardroom M&A Summit', vi: 'Đàm phán Thâu tóm M&A' },
  };
}

export function resolveMartialTimingOutcome(
  life: LifeState,
  won: boolean,
  rng = Math.random
): ActionResult {
  const res = resolveMartialArtsTournamentOutcome(life, won, rng);
  return {
    ...res,
    icon: 'timingStrike',
    title: { en: 'Martial Arts Tournament', vi: 'Giải đấu Võ thuật' },
  };
}

// ===================== DIRECT COMPANY OWNERSHIP WRAPPERS =====================

export type { FoundStartupInput };

export function ceoInjectPersonalCapital(
  life: LifeState,
  amountUsd: number
): ActionResult {
  const res = ceoInjectPersonalCapitalCore(life, amountUsd);
  const deltas: FloatingStatPill[] =
    typeof res.cashDeltaPersonal === 'number' && res.cashDeltaPersonal !== 0
      ? [{ id: makeId('d'), stat: 'cash', delta: res.cashDeltaPersonal }]
      : [];
  return {
    life:
      res.life === life
        ? life
        : appendLog(res.life, res.message, res.tone, undefined, {
            icon: 'injectCapital',
            ...(typeof res.cashDeltaPersonal === 'number'
              ? { amountUsd: res.cashDeltaPersonal }
              : {}),
          }),
    deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: 'injectCapital',
    title: { en: 'Personal Capital Injection', vi: 'Bơm Vốn Cá Nhân' },
  };
}

export function foundStartupCompany(
  life: LifeState,
  input: FoundStartupInput
): ActionResult {
  const res = foundStartupCompanyCore(life, input);
  const deltas: FloatingStatPill[] =
    typeof res.cashDeltaPersonal === 'number' && res.cashDeltaPersonal !== 0
      ? [
          { id: makeId('d'), stat: 'cash', delta: res.cashDeltaPersonal },
          { id: makeId('d'), stat: 'happiness', delta: 12 },
        ]
      : [];
  return {
    life:
      res.life === life
        ? life
        : appendLog(res.life, res.message, res.tone, undefined, {
            icon: 'foundStartup',
            ...(typeof res.cashDeltaPersonal === 'number'
              ? { amountUsd: res.cashDeltaPersonal }
              : {}),
          }),
    deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: 'foundStartup',
    title: { en: 'Startup Founded', vi: 'Thành lập Startup' },
  };
}

export function buyoutExistingCompany(
  life: LifeState,
  listingId: string
): ActionResult {
  const res = buyoutExistingCompanyCore(life, listingId);
  const deltas: FloatingStatPill[] =
    typeof res.cashDeltaPersonal === 'number' && res.cashDeltaPersonal !== 0
      ? [
          { id: makeId('d'), stat: 'cash', delta: res.cashDeltaPersonal },
          { id: makeId('d'), stat: 'happiness', delta: 14 },
        ]
      : [];
  return {
    life:
      res.life === life
        ? life
        : appendLog(res.life, res.message, res.tone, undefined, {
            icon: 'buyoutCompany',
            ...(typeof res.cashDeltaPersonal === 'number'
              ? { amountUsd: res.cashDeltaPersonal }
              : {}),
          }),
    deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: 'buyoutCompany',
    title: { en: 'Corporate Buyout Complete', vi: 'Hoàn tất Mua lại Doanh nghiệp' },
  };
}

// ===================== PART II GAMEPLAY SYSTEM WRAPPERS =====================

export type { LaunchProductInput };

export function ceoLaunchFlagshipProduct(
  life: LifeState,
  input: LaunchProductInput,
  rng = Math.random
): ActionResult {
  const res = launchFlagshipProductCore(life, input, rng);
  return {
    life:
      res.life === life
        ? life
        : appendLog(res.life, res.message, res.tone, undefined, {
            icon: 'productLaunch',
          }),
    deltas:
      res.life === life
        ? []
        : [
            {
              id: makeId('d'),
              stat: 'happiness',
              delta: res.life.stats.happiness - life.stats.happiness,
            },
          ],
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: 'productLaunch',
    title: { en: 'Flagship Product Launch', vi: 'Ra mắt Sản phẩm Chiến lược' },
  };
}

export function politicsPerformDiplomacy(
  life: LifeState,
  targetCode: string,
  action: DiplomaticActionId,
  rng = Math.random
): ActionResult {
  const res = performDiplomaticActionCore(life, targetCode, action, rng);
  return {
    life:
      res.life === life
        ? life
        : appendLog(res.life, res.message, res.tone, undefined, {
            icon: res.icon ?? 'diplomacyMatrix',
          }),
    deltas: [],
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: res.icon ?? 'diplomacyMatrix',
    title: { en: 'Geopolitical Directive', vi: 'Chỉ thị Ngoại giao' },
  };
}

export function politicsEscalateDefcon(
  life: LifeState,
  rng = Math.random
): ActionResult {
  const res = escalateDefconBrinkmanshipCore(life, rng);
  return {
    life:
      res.life === life
        ? life
        : appendLog(res.life, res.message, res.tone, undefined, {
            icon: 'defcon',
          }),
    deltas: [],
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: 'defcon',
    title: { en: 'Strategic Nuclear Readiness', vi: 'Răn đe Chiến lược DEFCON' },
  };
}

export function cabalJoinDirectorate(life: LifeState): ActionResult {
  const res = joinTheDirectorateCore(life);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: res.icon,
    title: res.title,
  };
}

export function cabalExecuteDirective(
  life: LifeState,
  action: CabalActionId,
  rng = Math.random
): ActionResult {
  const res = performCabalActionCore(life, action, rng);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: res.icon,
    title: res.title,
  };
}

export function blackMarketResolveAuction(
  life: LifeState,
  lotId: string,
  playerBidUsd: number,
  npcHighBidUsd: number
): ActionResult {
  const res = resolveBlackMarketAuctionCore(life, lotId, playerBidUsd, npcHighBidUsd);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: res.icon,
    title: res.title,
  };
}

export function blackMarketUseDossier(life: LifeState): ActionResult {
  const res = useBlackmailDossierCore(life);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: res.icon,
    title: res.title,
  };
}

export function blackMarketInjectSerum(
  life: LifeState,
  archetype: MutantArchetype = 'soul_reaper',
  rng = Math.random
): ActionResult {
  const res = injectMutagenSerumCore(life, archetype, rng);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.sound,
    icon: res.icon,
    title: res.title,
  };
}

// ===================== EDUCATION OVERHAUL WRAPPERS & EXPORTS =====================

export {
  getNextOlympiadChallenge,
  getStudyQuizTierForLife,
  pickStudyQuizQuestion,
  pickStudyQuizQuestions,
  type CampusActivityId,
};

export function resolveStudyQuizAction(
  life: LifeState,
  intensity: 'standard' | 'hard',
  question: Parameters<typeof resolveStudyQuizOutcomeCore>[2],
  selectedIndex: number,
  batchScore?: { correctCount: number; totalCount: number }
): ActionResult {
  const res = resolveStudyQuizOutcomeCore(life, intensity, question, selectedIndex, batchScore);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.correct ? 'positive' : 'negative',
    icon: res.icon,
    title: res.correct
      ? { en: 'Study Quiz Mastered!', vi: 'Hoàn thành Trắc nghiệm Học tập!' }
      : { en: 'Study Review Needed', vi: 'Cần Ôn tập Thêm' },
  };
}

export function switchK12SchoolTierAction(
  life: LifeState,
  tier: K12SchoolTier
): ActionResult {
  const res = switchK12SchoolTierCore(life, tier);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'positive' ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'School Tier Transfer', vi: 'Chuyển Hệ Trường Phổ Thông' },
  };
}

export function submitHighSchoolPlacementExamAction(
  life: LifeState,
  answers: Record<string, number>
): ActionResult {
  const res = evaluateHighSchoolPlacementExamCore(life, answers);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.passed ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'Age-15 Selective Placement Exam', vi: 'Kỳ thi Tuyển sinh Lớp 10 Chuyên' },
  };
}

export function submitOlympiadAnswerAction(
  life: LifeState,
  disciplineId: OlympiadDisciplineId,
  selectedIndex: number
): ActionResult {
  const res = submitOlympiadAnswerCore(life, disciplineId, selectedIndex);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.won ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'Academic Olympiad Result', vi: 'Kết quả Kỳ thi Olympic' },
  };
}

export function declareSecondaryMajorAction(
  life: LifeState,
  majorId: MajorId,
  kind: 'minor' | 'double'
): ActionResult {
  const res = declareSecondaryMajorCore(life, majorId, kind);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'positive' ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'Academic Track Updated', vi: 'Cập nhật Ngành học Đại học' },
  };
}

export function performCampusActivityAction(
  life: LifeState,
  activity: CampusActivityId,
  rng = Math.random
): ActionResult {
  const res = performCampusActivityCore(life, activity, rng);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'negative' ? 'negative' : 'positive',
    icon: res.icon,
    title: { en: 'Campus Life', vi: 'Đời sống Giảng đường' },
  };
}

export function enrollSemesterExchangeAction(
  life: LifeState,
  targetCountryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK'
): ActionResult {
  const res = enrollSemesterExchangeCore(life, targetCountryCode);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'positive' ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'International Semester Exchange', vi: 'Trao đổi Sinh viên Quốc tế' },
  };
}

export function enrollInPostgradAction(
  life: LifeState,
  programId: PostgradProgramId,
  paymentMode: 'cash' | 'gov_loan' | 'private_loan'
): ActionResult {
  const res = enrollInPostgradCore(life, programId, paymentMode);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'positive' ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'Postgraduate Admission', vi: 'Nhập học Sau Đại học' },
  };
}

export function submitPhdDefenseAction(
  life: LifeState,
  answers: Record<string, number>
): ActionResult {
  const res = submitPhdDefenseCore(life, answers);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.passed ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'Ph.D. Dissertation Defense', vi: 'Bảo vệ Luận án Tiến sĩ' },
  };
}

export function submitLanguageCertExamAction(
  life: LifeState,
  certId: LanguageCertId,
  answers: Record<string, number>
): ActionResult {
  const res = submitLanguageCertExamCore(life, certId, answers);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'positive' ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'International Language Exam', vi: 'Kết quả Chứng chỉ Ngoại ngữ' },
  };
}

export function submitProfessionalLicenseExamAction(
  life: LifeState,
  licenseId: ProfessionalLicenseId,
  answers: Record<string, number>
): ActionResult {
  const res = submitProfessionalLicenseExamCore(life, licenseId, answers);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.passed ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'Professional Board Licensing', vi: 'Kỳ thi Chứng chỉ Hành nghề' },
  };
}

export function performAcademicResearchAction(
  life: LifeState,
  mode: 'paper' | 'patent',
  rng = Math.random
): ActionResult {
  const res = performAcademicResearchCore(life, mode, rng);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'positive' ? 'positive' : 'negative',
    icon: res.icon,
    title: res.wonSciencePrize
      ? { en: 'International Science Prize!', vi: 'Giải thưởng Khoa học Quốc tế!' }
      : mode === 'patent'
      ? { en: 'Patent Granted', vi: 'Cấp Bằng Sáng chế' }
      : { en: 'Peer-Reviewed Publication', vi: 'Công bố Nghiên cứu Khoa học' },
  };
}

export function requestAlumniHelpAction(
  life: LifeState,
  contactId: string,
  favor: 'referral' | 'mentorship' | 'seed_funding',
  rng = Math.random
): ActionResult {
  const res = requestAlumniHelpCore(life, contactId, favor, rng);
  return {
    life: res.life,
    deltas: res.deltas,
    message: res.message,
    tone: res.tone,
    sound: res.tone === 'positive' ? 'positive' : 'negative',
    icon: res.icon,
    title: { en: 'Alumni Network Favor', vi: 'Kết nối Cựu Sinh viên' },
  };
}

// ============================================================================
// HOUSING RENTAL MARKET & ASK PARENTS FOR RENT MONEY ACTIONS
// ============================================================================

export function rentHousingTier(
  life: LifeState,
  tierId: RentalHousingTierId
): ActionResult {
  if (life.age < 18) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Rental leases require you to be at least 18 years old.',
        vi: 'Bạn cần đủ 18 tuổi để ký hợp đồng thuê nhà độc lập.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'rentApartment',
    };
  }
  if (life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Cannot sign a residential lease while incarcerated.',
        vi: 'Không thể ký hợp đồng thuê nhà khi đang chấp hành án tù.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'rentApartment',
    };
  }

  const tier = getRentalHousingTier(tierId);
  if (!tier) {
    return {
      life,
      deltas: [],
      message: { en: 'Rental tier not found.', vi: 'Không tìm thấy hạng nhà thuê.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const annualRent = getAnnualRentUsd(tierId, life.countryCode);
  if (life.cash < annualRent) {
    return {
      life,
      deltas: [],
      message: {
        en: `You do not have enough cash to rent ${tier.name.en}. You need enough cash on hand to cover the full annual rent, or ask your parents for rent support.`,
        vi: `Bạn chưa đủ tiền mặt để thuê ${tier.name.vi}. Bạn cần có đủ tiền mặt để thanh toán tiền thuê cả năm, hoặc xin gia đình hỗ trợ tiền thuê nhà.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: tier.icon,
      title: { en: 'Insufficient Funds for Lease', vi: 'Không Đủ Tiền Thuê Nhà' },
    };
  }

  const nextHousing = {
    ...(life.housing ?? createDefaultHousingState(life.age)),
    activeRentalTierId: tierId,
    livingWithParents: false,
    rentCoveredThisYearByParent: false,
    parentRentYearsRemaining: 0,
    parentRentTotalTermYears: 0,
    parentRentSponsorId: null,
  };

  const escapingAbusiveHome =
    life.familyDynamic === 'abusive' &&
    life.age >= 18 &&
    !life.storyFlags?.escaped_abusive_home;
  const baseHappinessDelta = Math.min(6, tier.happinessBonus + 2);
  const rawHappinessDelta = baseHappinessDelta + (escapingAbusiveHome ? 6 : 0);
  const totalHappinessDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    rawHappinessDelta
  );
  const stressReliefDelta = escapingAbusiveHome ? -14 : 0;

  const msg: LocalizedText = escapingAbusiveHome
    ? {
        en: `Signed an annual lease for ${tier.name.en} and finally broke free from your abusive childhood home! A huge weight lifted off your shoulders.`,
        vi: `Đã ký hợp đồng thuê năm cho ${tier.name.vi} và chính thức thoát khỏi mái nhà đầy áp lực tuổi thơ! Gánh nặng tinh thần như được trút bỏ hoàn toàn.`,
      }
    : {
        en: `Signed an annual residential lease for ${tier.name.en}. Annual rent will be billed at year-end.`,
        vi: `Đã ký hợp đồng thuê năm cho ${tier.name.vi}. Tiền thuê sẽ được quyết toán vào cuối mỗi năm.`,
      };

  const next: LifeState = {
    ...life,
    housing: nextHousing,
    storyFlags: escapingAbusiveHome
      ? { ...(life.storyFlags ?? {}), escaped_abusive_home: true }
      : life.storyFlags,
    stress: clampStat((life.stress ?? 15) + stressReliefDelta),
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + totalHappinessDelta),
    },
  };

  const rentDeltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'happiness', delta: totalHappinessDelta },
  ];
  if (stressReliefDelta !== 0) {
    rentDeltas.push({ id: makeId('d'), stat: 'stress', delta: stressReliefDelta });
  }

  return {
    life: appendLog(next, msg, 'positive', undefined, { icon: tier.icon }),
    deltas: rentDeltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: tier.icon,
    title: { en: 'Lease Signed', vi: 'Ký Hợp Đồng Thuê Nhà' },
  };
}

export function endHousingLease(life: LifeState): ActionResult {
  const prevHousing = life.housing ?? createDefaultHousingState(life.age);
  if (!prevHousing.activeRentalTierId) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You do not have an active residential rental lease.',
        vi: 'Bạn hiện không có hợp đồng thuê nhà nào đang hiệu lực.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }

  const msg: LocalizedText = {
    en: 'Terminated your residential lease. Arrange another home before aging up to avoid homelessness.',
    vi: 'Đã chấm dứt hợp đồng thuê nhà hiện tại. Hãy sắp xếp nơi ở khác trước khi sang năm mới để tránh vô gia cư.',
  };
  const next: LifeState = {
    ...life,
    housing: {
      ...prevHousing,
      activeRentalTierId: null,
      rentCoveredThisYearByParent: false,
      parentRentYearsRemaining: 0,
      parentRentTotalTermYears: 0,
      parentRentSponsorId: null,
    },
  };
  return {
    life: appendLog(next, msg, 'neutral', undefined, { icon: 'rentApartment' }),
    deltas: [],
    message: msg,
    tone: 'neutral',
    sound: 'click',
    icon: 'rentApartment',
    title: { en: 'Lease Terminated', vi: 'Chấm Dứt Hợp Đồng Thuê' },
  };
}

export function leaveParentsHome(life: LifeState): ActionResult {
  const prevHousing = life.housing ?? createDefaultHousingState(life.age);
  if (life.age < 18 || !prevHousing.livingWithParents) {
    return {
      life,
      deltas: [],
      message: {
        en: 'You are not currently living with your parents as an adult.',
        vi: 'Bạn hiện không ở cùng gia đình với tư cách người trưởng thành.',
      },
      tone: 'neutral',
      sound: 'click',
    };
  }
  const escapingAbusiveHome =
    life.familyDynamic === 'abusive' &&
    life.age >= 18 &&
    !life.storyFlags?.escaped_abusive_home;
  const msg: LocalizedText = escapingAbusiveHome
    ? {
        en: 'You finally walked out of your abusive childhood home to start a peaceful, independent life (-14 Stress, +6 Happiness).',
        vi: 'Bạn đã chính thức rời khỏi ngôi nhà tuổi thơ đầy tổn thương để sống tự lập bình yên (-14 Căng thẳng, +6 Hạnh phúc).',
      }
    : {
        en: 'Moved out of your parents’ home to pursue independent living. Rent or purchase a home in Assets.',
        vi: 'Bạn đã dọn ra khỏi nhà gia đình để sống tự lập. Hãy thuê hoặc mua nhà trong mục Tài sản.',
      };
  const escapeHapGain = escapingAbusiveHome
    ? applyLooksScaledHappinessDelta(life.stats.looks, 6)
    : 0;
  const next: LifeState = {
    ...life,
    housing: {
      ...prevHousing,
      livingWithParents: false,
    },
    storyFlags: escapingAbusiveHome
      ? { ...(life.storyFlags ?? {}), escaped_abusive_home: true }
      : life.storyFlags,
    stress: clampStat((life.stress ?? 15) + (escapingAbusiveHome ? -14 : 0)),
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + escapeHapGain),
    },
  };
  const moveDeltas: FloatingStatPill[] = escapingAbusiveHome
    ? [
        { id: makeId('d'), stat: 'stress', delta: -14 },
        { id: makeId('d'), stat: 'happiness', delta: escapeHapGain },
      ]
    : [];
  return {
    life: appendLog(next, msg, escapingAbusiveHome ? 'positive' : 'neutral', undefined, {
      icon: 'rentApartment',
    }),
    deltas: moveDeltas,
    message: msg,
    tone: escapingAbusiveHome ? 'positive' : 'neutral',
    sound: escapingAbusiveHome ? 'positive' : 'click',
    icon: 'rentApartment',
    title: { en: 'Independent Living', vi: 'Ra Ở Riêng Tự Lập' },
  };
}

export function postponeAge18Exam(life: LifeState): ActionResult {
  const msg: LocalizedText = {
    en: 'You chose to postpone the national university entrance exam for now. You can sit for it later from the School menu.',
    vi: 'Bạn chọn hoãn kỳ thi tuyển sinh đại học quốc gia vào lúc này. Bạn có thể đăng ký dự thi sau trong mục Học vấn.',
  };
  return {
    life: appendLog(life, msg, 'neutral', undefined, { icon: 'entranceExam' }),
    deltas: [],
    message: msg,
    tone: 'neutral',
    sound: 'click',
    icon: 'entranceExam',
  };
}

export function chooseAge18Homeless(life: LifeState): ActionResult {
  const prevHousing = life.housing ?? createDefaultHousingState(life.age);
  const next: LifeState = {
    ...life,
    housing: {
      ...prevHousing,
      livingWithParents: false,
      activeRentalTierId: null,
      rentCoveredThisYearByParent: false,
      parentRentYearsRemaining: 0,
      parentRentTotalTermYears: 0,
      parentRentSponsorId: null,
    },
  };
  const msg: LocalizedText = {
    en: 'You left home without arranging housing and are now homeless. Rent or buy a home soon—otherwise you lose 5 Health, 3 Looks, 10 Happiness, and 10 Smarts every year.',
    vi: 'Bạn rời nhà mà chưa thu xếp chỗ ở và hiện đang vô gia cư. Hãy sớm thuê hoặc mua nhà — nếu không bạn sẽ giảm 5 Sức khỏe, 3 Ngoại hình, 10 Hạnh phúc và 10 Trí tuệ mỗi năm.',
  };
  return {
    life: appendLog(next, msg, 'negative', undefined, { icon: 'homeless' }),
    deltas: [],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: 'homeless',
    title: { en: 'Living Without a Home', vi: 'Bắt đầu Cảnh Vô gia cư' },
  };
}

export function begParentsToStay(
  life: LifeState,
  rng = Math.random
): ActionResult & { approved: boolean } {
  const eligibility = canBegParentsToStay(life);
  if (!eligibility.allowed) {
    const msg: LocalizedText =
      eligibility.reason === 'in_university'
        ? {
            en: 'University students cannot stay at their parents’ home—please choose a Dormitory, Rental, or Owned Home.',
            vi: 'Sinh viên đại học không thể ở lại nhà cha mẹ — vui lòng chọn Ký túc xá, thuê căn hộ hoặc mua nhà.',
          }
        : {
            en: 'Staying with parents is not available right now. Please rent a residence or live independently.',
            vi: 'Không thể xin ở lại nhà cha mẹ vào lúc này. Vui lòng chọn thuê nhà hoặc tự lập.',
          };
    return {
      life,
      deltas: [],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'movingOut',
      approved: false,
    };
  }

  const prevHousing = life.housing ?? createDefaultHousingState(life.age);
  const chance = getBegParentsToStayChance(life);
  const approved = rng() < chance;

  if (approved) {
    const hapGain = applyLooksScaledHappinessDelta(life.stats.looks, 3);
    const next: LifeState = {
      ...life,
      housing: {
        ...prevHousing,
        livingWithParents: true,
        kickedOutByParents: false,
      },
      stats: {
        ...life.stats,
        happiness: clampStat(life.stats.happiness + hapGain),
      },
    };
    const msg: LocalizedText = {
      en: 'Your parents agreed to let you stay at home after 18! Keep your relationship high—it drops by 10/year while employed (-20 if unemployed), and falling under 50% risks eviction.',
      vi: 'Cha mẹ đồng ý cho bạn tiếp tục ở lại nhà sau tuổi 18! Hãy giữ mối quan hệ thật tốt — điểm quan hệ giảm 10/năm khi có việc (-20 nếu thất nghiệp), và dưới 50% có nguy cơ bị đuổi khỏi nhà.',
    };
    return {
      life: appendLog(next, msg, 'positive', undefined, { icon: 'relationships' }),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: hapGain }],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'relationships',
      title: { en: 'Parents Let You Stay', vi: 'Cha Mẹ Đồng Ý Cho Ở Lại' },
      approved: true,
    };
  }

  const next: LifeState = {
    ...life,
    housing: {
      ...prevHousing,
      livingWithParents: false,
      kickedOutByParents: true,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness - 6),
    },
  };
  const msg: LocalizedText = {
    en: 'Your parents refused your request to stay at home and insisted you move out on your own.',
    vi: 'Cha mẹ đã từ chối lời xin ở lại nhà và yêu cầu bạn tự lập chỗ ở riêng.',
  };
  return {
    life: appendLog(next, msg, 'negative', undefined, { icon: 'movingOut' }),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: -6 }],
    message: msg,
    tone: 'negative',
    sound: 'negative',
    icon: 'movingOut',
    title: { en: 'Your Parents Refused', vi: 'Cha Mẹ Đã Từ Chối' },
    approved: false,
  };
}

export function askParentForRentMoney(
  life: LifeState,
  parentId: string,
  tierId: RentalHousingTierId,
  yearsOrRng: number | (() => number) = 1,
  maybeRng?: () => number
): ActionResult {
  const requestedYearsRaw = typeof yearsOrRng === 'number' ? yearsOrRng : 1;
  const rng = typeof yearsOrRng === 'function' ? yearsOrRng : (maybeRng ?? Math.random);
  const years = Math.max(
    MIN_PARENT_RENT_YEARS,
    Math.min(MAX_PARENT_RENT_YEARS, Math.round(Number.isFinite(requestedYearsRaw) ? requestedYearsRaw : 1))
  );

  if (life.age < 18) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Parents already cover your housing while you are under 18.',
        vi: 'Gia đình đang lo toàn bộ chỗ ở cho bạn khi dưới 18 tuổi.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'askRent',
    };
  }

  const parent = life.relationships.find(
    (p) => p.id === parentId && p.alive && (p.role === 'mother' || p.role === 'father')
  );
  if (!parent) {
    return {
      life,
      deltas: [],
      message: { en: 'Parent not available.', vi: 'Không tìm thấy phụ huynh phù hợp.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'askRent',
    };
  }

  const parentLabel =
    parent.role === 'mother' ? { en: 'Mom', vi: 'Mẹ' } : { en: 'Dad', vi: 'Bố' };
  const flagKey = `askRent_${parent.id}`;
  if (life.actedThisYear[flagKey]) {
    return {
      life,
      deltas: [],
      message: {
        en: `You already asked ${parentLabel.en} for rent support this year.`,
        vi: `Bạn đã xin ${parentLabel.vi} hỗ trợ tiền thuê nhà trong năm nay rồi.`,
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'askRent',
    };
  }

  const tier = getRentalHousingTier(tierId);
  if (!tier) {
    return {
      life,
      deltas: [],
      message: { en: 'Rental tier not found.', vi: 'Không tìm thấy hạng nhà thuê.' },
      tone: 'negative',
      sound: 'negative',
    };
  }

  const annualRent = getAnnualRentUsd(tierId, life.countryCode);
  const totalRentCost = annualRent * years;
  const approvalChance = getParentRentApprovalChance(parent, annualRent, life, years);
  const approved = rng() < approvalChance;

  const acted = { ...life.actedThisYear, [flagKey]: true };

  if (approved) {
    const nextRels = life.relationships.map((p) =>
      p.id === parent.id
        ? {
            ...p,
            relationship: clampStat(p.relationship - (years >= 5 ? 3 : 2)),
            netWorth: Math.max(0, (p.netWorth ?? 0) - totalRentCost),
          }
        : p
    );
    const nextHousing = {
      ...(life.housing ?? createDefaultHousingState(life.age)),
      activeRentalTierId: tierId,
      livingWithParents: false,
      rentCoveredThisYearByParent: true,
      parentRentYearsRemaining: years,
      parentRentTotalTermYears: years,
      parentRentSponsorId: parent.id,
    };
    const msg: LocalizedText =
      years === 1
        ? {
            en: `${parentLabel.en} agreed to cover your rent for ${tier.name.en} for 1 year ({usd:${totalRentCost}} total).`,
            vi: `${parentLabel.vi} đồng ý tài trợ tiền thuê cho ${tier.name.vi} trong 1 năm (tổng {usd:${totalRentCost}}).`,
          }
        : {
            en: `${parentLabel.en} agreed to cover your rent for ${tier.name.en} for ${years} years ({usd:${totalRentCost}} total).`,
            vi: `${parentLabel.vi} đồng ý tài trợ tiền thuê cho ${tier.name.vi} trong ${years} năm (tổng {usd:${totalRentCost}}).`,
          };
    const hapGain = applyLooksScaledHappinessDelta(life.stats.looks, 4);
    const next: LifeState = {
      ...life,
      actedThisYear: acted,
      relationships: nextRels,
      housing: nextHousing,
      stats: {
        ...life.stats,
        happiness: clampStat(life.stats.happiness + hapGain),
      },
    };
    return {
      life: appendLog(next, msg, 'positive', undefined, {
        icon: 'askRent',
        amountUsd: totalRentCost,
      }),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: hapGain }],
      message: msg,
      tone: 'positive',
      sound: 'positive',
      icon: 'askRent',
      title: { en: 'Rent Covered by Parents', vi: 'Ba Mẹ Tài Trợ Tiền Thuê Nhà' },
    };
  }

  const nextRels = life.relationships.map((p) =>
    p.id === parent.id ? { ...p, relationship: clampStat(p.relationship - 3) } : p
  );
  const parentIncome = Math.max(0, parent.annualIncome ?? 0);
  const parentNetWorth = Math.max(0, parent.netWorth ?? 0);
  const parentFinancialCapacity = parentIncome * 0.45 + parentNetWorth * 0.12;
  const parentCanEasilyAfford =
    parentNetWorth >= totalRentCost * 3 && parentFinancialCapacity >= annualRent * 1.5;
  const durationLabelEn = years === 1 ? '1 year' : `${years} years`;
  const durationLabelVi = `${years} năm`;

  const declineMsg: LocalizedText =
    parent.relationship < 40
      ? {
          en: `${parentLabel.en} declined to pay ${durationLabelEn} of rent ({usd:${totalRentCost}}) for ${tier.name.en} due to your strained relationship.`,
          vi: `${parentLabel.vi} từ chối tài trợ ${durationLabelVi} tiền thuê ({usd:${totalRentCost}}) cho ${tier.name.vi} do mối quan hệ giữa hai người đang căng thẳng.`,
        }
      : parentCanEasilyAfford
      ? {
          en: `${parentLabel.en} declined to commit to ${durationLabelEn} of rent ({usd:${totalRentCost}}) for ${tier.name.en}, insisting you learn to cover your own living expenses independently.`,
          vi: `${parentLabel.vi} từ chối cam kết tài trợ ${durationLabelVi} tiền thuê ({usd:${totalRentCost}}) cho ${tier.name.vi} vì muốn bạn tự lập và tự quản lý chi phí sinh hoạt của mình.`,
        }
      : {
          en: `${parentLabel.en} declined to pay ${durationLabelEn} of rent ({usd:${totalRentCost}}) for ${tier.name.en}, citing household budget and net worth limits.`,
          vi: `${parentLabel.vi} từ chối tài trợ ${durationLabelVi} tiền thuê ({usd:${totalRentCost}}) cho ${tier.name.vi} do tổng chi phí quá lớn so với tài sản gia đình.`,
        };
  const next: LifeState = {
    ...life,
    actedThisYear: acted,
    relationships: nextRels,
  };
  return {
    life: appendLog(next, declineMsg, 'negative', undefined, { icon: 'askRent' }),
    deltas: [],
    message: declineMsg,
    tone: 'negative',
    sound: 'negative',
    icon: 'askRent',
    title: { en: 'Rent Request Declined', vi: 'Yêu Cầu Tài Trợ Bị Từ Chối' },
  };
}

// ===================== PERSONAL CREDIT LIMIT & BANK LOANS =====================

export interface PersonalCreditSummary {
  credibility: number;
  credMultiplier: number;
  maxCreditLimit: number;
  currentDebt: number;
  remainingCreditUsd: number;
  loanUsedThisYear: boolean;
  aprPct: number;
  blocked: boolean;
  blockReason?: LocalizedText;
}

export function computePersonalCreditSummary(life: LifeState): PersonalCreditSummary {
  const credibility = Math.round(life.personalCredibility ?? 60);
  const credMultiplier = getCredibilityCreditMultiplier(credibility);
  const currentDebt = Math.max(0, Math.round(life.totalPersonalDebt ?? 0));
  const loanUsedThisYear = getYearlyActionCount(life, 'personal_loan') >= 1;
  const blacklisted = Boolean(life.businessBanUntilAge && life.age < life.businessBanUntilAge);

  if (life.age < 18) {
    return {
      credibility,
      credMultiplier: 0,
      maxCreditLimit: 0,
      currentDebt,
      remainingCreditUsd: 0,
      loanUsedThisYear,
      aprPct: 12,
      blocked: true,
      blockReason: {
        en: 'Bank loans require age 18+.',
        vi: 'Ngân hàng chỉ cấp hạn mức vay cho công dân từ 18 tuổi trở lên.',
      },
    };
  }
  if (blacklisted) {
    return {
      credibility,
      credMultiplier: 0,
      maxCreditLimit: 0,
      currentDebt,
      remainingCreditUsd: 0,
      loanUsedThisYear,
      aprPct: 12,
      blocked: true,
      blockReason: {
        en: `Bankruptcy credit freeze active until age ${life.businessBanUntilAge}.`,
        vi: `Hồ sơ tín dụng đang bị khóa sau phá sản đến tuổi ${life.businessBanUntilAge}.`,
      },
    };
  }
  if (credMultiplier <= 0) {
    return {
      credibility,
      credMultiplier: 0,
      maxCreditLimit: 0,
      currentDebt,
      remainingCreditUsd: 0,
      loanUsedThisYear,
      aprPct: 12,
      blocked: true,
      blockReason: {
        en: 'Credit denied: Credibility score is below 30%. Repay overdue liabilities first.',
        vi: 'Từ chối cấp vốn: Điểm Tín nhiệm dưới 30%. Hãy thanh toán các khoản nợ hiện hữu trước.',
      },
    };
  }
  if (life.cash < 0 && (currentDebt > 0 || (life.bankruptcyDebtUsd ?? 0) > 0)) {
    return {
      credibility,
      credMultiplier,
      maxCreditLimit: 0,
      currentDebt,
      remainingCreditUsd: 0,
      loanUsedThisYear,
      aprPct: 12,
      blocked: true,
      blockReason: {
        en: 'Borrowing frozen while holding negative cash alongside unpaid debt.',
        vi: 'Tạm khóa vay mới khi tiền mặt âm kèm dư nợ chưa thanh toán.',
      },
    };
  }

  const annualIncome = Math.max(0, life.lastAnnualIncome || life.career?.salary || 0);
  const assetEquity = life.assets.reduce((sum, a) => sum + a.currentValue, 0);
  const invEquity = life.investments.reduce((sum, i) => sum + i.balance, 0);
  const wealthBase = Math.max(0, life.cash) + assetEquity * 0.6 + invEquity * 0.5;
  const starterFloor = life.countryCode === 'VN' ? 4_000 : 12_000;
  const solvencyBase = Math.max(starterFloor, Math.round(annualIncome * 1.8 + wealthBase * 0.45));
  const maxCreditLimit = Math.min(50_000_000, Math.round(solvencyBase * credMultiplier));
  const remainingCreditUsd = Math.max(0, maxCreditLimit - currentDebt);
  const aprPct = credibility >= 75 ? 9 : credibility >= 60 ? 12 : 15;

  return {
    credibility,
    credMultiplier,
    maxCreditLimit,
    currentDebt,
    remainingCreditUsd,
    loanUsedThisYear,
    aprPct,
    blocked: false,
  };
}

export function borrowPersonalLoan(
  life: LifeState,
  requestedAmountUsd: number
): ActionResult {
  const summary = computePersonalCreditSummary(life);
  if (summary.blocked) {
    const msg = summary.blockReason ?? {
      en: 'Bank loan application declined.',
      vi: 'Hồ sơ vay vốn ngân hàng bị từ chối.',
    };
    return {
      life,
      deltas: [],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'corporateLoanDebt',
    };
  }
  if (summary.loanUsedThisYear) {
    const msg: LocalizedText = {
      en: 'Personal loan allowance already used this calendar year (max 1/yr). Age up to apply again.',
      vi: 'Đã dùng hết lượt vay cá nhân trong năm nay (tối đa 1 lần/năm). Hãy qua năm mới để vay tiếp.',
    };
    return {
      life,
      deltas: [],
      message: msg,
      tone: 'neutral',
      sound: 'click',
      icon: 'corporateLoanDebt',
    };
  }

  const amountUsd = Math.round(requestedAmountUsd);
  if (!Number.isFinite(amountUsd) || amountUsd <= 0 || amountUsd > summary.remainingCreditUsd) {
    const msg: LocalizedText = {
      en: 'Requested loan exceeds your remaining personal credit limit.',
      vi: 'Số tiền yêu cầu vượt quá hạn mức tín dụng cá nhân còn lại của bạn.',
    };
    return {
      life,
      deltas: [],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'corporateLoanDebt',
    };
  }

  const nextBase: LifeState = {
    ...life,
    cash: Math.round(life.cash + amountUsd),
    totalPersonalDebt: summary.currentDebt + amountUsd,
    maxCreditLimit: summary.maxCreditLimit,
    yearlyActionCounts: withIncrementedYearlyAction(life, 'personal_loan'),
  };
  const msg: LocalizedText = {
    en: 'Personal bank loan disbursed into your cash balance (12% APR).',
    vi: 'Đã giải ngân khoản vay ngân hàng cá nhân vào tiền mặt (lãi suất 12%/năm).',
  };
  return {
    life: appendLog(nextBase, msg, 'neutral', undefined, {
      icon: 'corporateLoanDebt',
      amountUsd,
    }),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: amountUsd }],
    message: msg,
    tone: 'neutral',
    sound: 'positive',
    icon: 'corporateLoanDebt',
    title: { en: 'Bank Loan Approved', vi: 'Giải Ngân Khoản Vay' },
  };
}

export function repayPersonalLoan(
  life: LifeState,
  requestedPayUsd: number
): ActionResult {
  const currentDebt = Math.max(0, Math.round(life.totalPersonalDebt ?? 0));
  if (currentDebt <= 0) {
    const msg: LocalizedText = {
      en: 'You have no outstanding personal bank loans.',
      vi: 'Bạn hiện không có dư nợ vay ngân hàng cá nhân.',
    };
    return { life, deltas: [], message: msg, tone: 'neutral', sound: 'click' };
  }
  const payAmount = Math.min(currentDebt, Math.max(0, Math.round(requestedPayUsd)));
  if (payAmount <= 0 || life.cash < payAmount) {
    const msg: LocalizedText = {
      en: 'Insufficient personal cash to make this loan payment.',
      vi: 'Không đủ tiền mặt để thực hiện khoản trả nợ này.',
    };
    return { life, deltas: [], message: msg, tone: 'negative', sound: 'negative' };
  }

  const remainingDebt = Math.max(0, currentDebt - payAmount);
  const cleared = remainingDebt === 0;
  const nextCred = clampStat((life.personalCredibility ?? 60) + (cleared ? 8 : 3));
  const nextBase: LifeState = {
    ...life,
    cash: Math.round(life.cash - payAmount),
    totalPersonalDebt: remainingDebt,
    delinquentDebtYears: cleared ? 0 : life.delinquentDebtYears ?? 0,
    personalCredibility: nextCred,
  };
  const updatedSummary = computePersonalCreditSummary(nextBase);
  const next: LifeState = {
    ...nextBase,
    maxCreditLimit: updatedSummary.maxCreditLimit,
  };
  const msg: LocalizedText = cleared
    ? {
        en: 'Paid off 100% of your personal bank loans (+8% Credibility)!',
        vi: 'Đã tất toán toàn bộ dư nợ vay ngân hàng cá nhân (+8% Tín nhiệm)!',
      }
    : {
        en: 'Made a principal payment toward your personal bank debt (+3% Credibility).',
        vi: 'Đã thanh toán một phần dư nợ vay ngân hàng cá nhân (+3% Tín nhiệm).',
      };
  return {
    life: appendLog(next, msg, 'positive', undefined, {
      icon: 'corporateLoanDebt',
      amountUsd: -payAmount,
    }),
    deltas: [{ id: makeId('d'), stat: 'cash', delta: -payAmount }],
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'corporateLoanDebt',
    title: { en: 'Loan Repayment', vi: 'Thanh Toán Dư Nợ' },
  };
}




