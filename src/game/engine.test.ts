import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePlayerKickVelocity,
  createInitialFootballState,
  createInitialPenaltyState,
  evaluatePenaltyWinner,
  PENALTY_LANE_X,
  stepFootballSimulation,
  stepPenaltySimulation,
} from './footballPhysics';
import {
  applyBulletHellPassiveRegen,
  BULLET_HELL_PASSIVE_REGEN_PER_SEC,
  BULLET_HELL_TIERS,
  BULLET_HELL_WAVE_CLEAR_HEAL_PCT,
  computeBulletHellWaveClearHeal,
  computeSoulReaperLifestealHeal,
  SOUL_REAPER_LIFESTEAL_RATIO,
} from './bulletHellEngine';
import {
  deleteSaveSlot,
  formatCurrency,
  formatCurrencyExact,
  formatEventCurrency,
  formatEventTextCurrency,
  formatLocalizedEventText,
  normalizeLifeState,
  normalizeSaveData,
  resolveFirstJoinLanguageAndCurrency,
  switchSaveSlot,
  updateSlotInSave,
  VND_RATE,
} from '../utils/format';
import {
  AVATAR_RACE_LIST,
  EYE_COLOR_LIST,
  EYE_COLOR_PALETTES,
  extractAvatarPropsFromLife,
  extractAvatarPropsFromPerson,
  getAvatarVisualProfile,
  getHappinessAvatarTier,
  getHappinessTierLabel,
  getLooksAvatarTier,
  getLooksAvatarTierLabel,
  HAIR_COLOR_LIST,
  HAIR_COLOR_PALETTES,
  pickDefaultAppearanceForCountry,
  resolveNpcLooks,
  SKIN_TONE_LIST,
  SKIN_TONE_PALETTES,
} from '../utils/avatarProfile';
import { REAL_ESTATE_CATALOG, getAssetCountryPricing } from '../data/assets';
import { MODEL_SCOUT_EVENT } from '../data/events';
import { ENCOUNTER_MULTI_STAGE_EVENTS } from '../data/encounterEvents';
import { MULTI_STAGE_DILEMMA_EVENTS } from '../data/multiStageEvents';
import { MUTANT_AWAKENED_EVENTS, MUTANT_DORMANT_EVENTS } from '../data/mutant';
import {
  DISAPPOINTED_SFX_URL,
  getOuchVoiceProfile,
  playDamageOuchSfx,
  playDangerCrimeSfx,
  playDangerGhostSfx,
  playDangerKillerSfx,
  playDisappointedSfx,
  playEncounterAlertSfx,
  soundEngine,
} from '../utils/sound';
import {
  buildCountryContextVars,
  computeEffectiveOutcomeWeight,
  detectEventOutcomeFeedback,
  getEventVisualTone,
  getMultiStageEventTriggerProbability,
  getSpecialEncounterTriggerProbability,
  getVisibleNodeChoices,
  hasLivingParentForEvents,
  interpolateLocalizedText,
  isChoiceQualificationMet,
  isSpecEligibleForLife,
  isSpecialEncounterCategory,
} from './multiStageEventEngine';
import {
  ADMIN_CREATOR_CODE,
  ALL_MULTI_STAGE_EVENTS,
  APPEARANCE_EVENTS,
  ageUpOneYear,
  applyForCareerTrack,
  applyLongevityBiohacking,
  applyLooksScaledHappinessDelta,
  applyStatDelta,
  begParentsToStay,
  buildRandomNewLifeConfig,
  canBegParentsToStay,
  chooseAge18Homeless,
  createActiveMultiStageEvent,
  createSchoolGymBullyEvent,
  DISAPPOINTMENT_POPUP_META,
  FAMILY_LIFE_EVENTS,
  getActiveSchoolBand,
  getBegParentsToStayChance,
  getDisappointmentPopupMeta,
  getMultiStageEventById,
  hasHighMartialArtsForBullyEvent,
  isValidAdminCreatorCode,
  LOOKS_WEIGHTS,
  OPPORTUNITY_EVENTS,
  pickOrdinaryMultiStageEventForAge,
  postponeAge18Exam,
  resolveDisappointmentKind,
  resolveMultiStageChoice,
  rollRandomFamilyDynamic,
  rollRandomLooks,
  rollRandomSmarts,
  rollRandomStartingOrigin,
  SCHOOL_GYM_BULLY_EVENT_ID,
  SCHOOL_LIFE_EVENTS,
  shouldTriggerSchoolGymBullyEvent,
  SMARTS_WEIGHTS,
  getPassiveSmartGpaGain,
  getStudySmartsMultiplier,
  getGeniusEliminatedOptionIndex,
  INTELLIGENCE_MULTI_STAGE_EVENTS,
  skipSchoolGrade,
  treatMedicalInjury,
  askParentForMoney,
  askParentForRentMoney,
  attemptContainmentBreakout,
  bailOutCrimes,
  buyAsset,
  buyoutExistingCompany,
  calculateMeritScholarshipPct,
  calculateNetIncome,
  canExecuteInsiderTrade,
  ceoAcquireFacility,
  ceoAcquireTarget,
  ceoAdjustHeadcount,
  ceoBorrowCorporateLoan,
  ceoHireConsultant,
  ceoInjectPersonalCapital,
  ceoLaunchPortfolioProduct,
  ceoRepayCorporateLoan,
  ceoResolveCorporateDilemma,
  ceoRetirePortfolioProduct,
  ceoRunFinancialAudit,
  ceoRunMoraleActivity,
  ceoRunStrategy,
  ceoSelectProductSupplier,
  ceoSellCompanyOutright,
  ceoSellOrCloseFacility,
  ceoStockAction,
  ceoTakePublic,
  ceoUpdateCompensation,
  ceoUpdateProductControls,
  ceoUpgradeFacility,
  payOffBankruptcyDebt,
  checkUniversityAdmission,
  cleanseInspectionHeat,
  competeMartialArtsTournament,
  completeCommandPuzzle,
  computeAnnualLivingBreakdown,
  computeBulletHellAutoResolveChance,
  computeBulletHellPlayerScaling,
  computeUniversityEnrollmentCost,
  continueAsChild,
  coverAuditTracks,
  createBulletHellRequest,
  createNewLife,
  getParentDeathHappinessLoss,
  getParentGriefAnnualEffect,
  createTombstone,
  declareSecondaryMajorAction,
  destroyMutantCity,
  destroyTheWorld,
  dropOutSchool,
  emigrateToCountry,
  endHousingLease,
  engageMilitaryWave,
  enlistMilitaryService,
  enrollInPostgradAction,
  enrollInUniversity,
  enrollSemesterExchangeAction,
  evaluateEntranceExam,
  executeInsiderTrade,
  executeMutantCombatTurn,
  getAnnualRentUsd,
  getAskMoneyAcceptanceChance,
  getBulletHellTierForContext,
  getDiplomaHireProfile,
  getEffectiveHousingSituation,
  getExecutiveTrackBonus,
  getJobInterviewChance,
  getLixiRangeUsd,
  getMartialArtsDefenseBonus,
  getMartialArtsSpecForCountry,
  getMartialArtsTournamentMeta,
  getNextOlympiadChallenge,
  borrowPersonalLoan,
  computePersonalCreditSummary,
  getDestroyHumanityRequirements,
  repayPersonalLoan,
  resolveMartialArtsTournamentOutcome,
  resolveMartialTimingOutcome,
  triggerDestroyHumanity,
  calculateInheritancePayout,
  claimParentInheritance,
  getCountryInheritanceTaxRate,
  getLooksHappinessGainMultiplier,
  getParentInheritanceChance,
  getParentRejectionChance,
  getParentRelationshipGainMultiplier,
  getParentRentApprovalChance,
  getPromotionRequirements,
  getRenovationCost,
  getSiphonRangeForMode,
  getStudyQuizTierForLife,
  getTuitionCoverageFraction,
  interactWithPerson,
  interactWithRival,
  investMoney,
  isCalamityOverdriveActive,
  isMiddleClassOrBelowHousehold,
  isModelScoutEligible,
  MODEL_CAREER_MIN_LOOKS,
  enforceModelAppearanceRequirement,
  joinCrimeSyndicate,
  joinUniformedCareer,
  launderDirtyCash,
  leaveParentsHome,
  MAX_YEARLY_EXTRACURRICULARS,
  MAX_YEARLY_JOB_ACTIONS,
  MAX_YEARLY_NEPO_SIPHONS,
  MAX_YEARLY_SCHOOL_ACTIONS,
  // Sections 7-12 & 16 Expansion Exports
  applyContradictionResultToTrial,
  computeTickerRushProfit,
  createDiplomacyTug,
  createEscapeGrid,
  createPendingTrial,
  createVaultHack,
  divorceSpouseWithPrenup,
  donatePhilanthropy,
  evaluateContradictionPick,
  evaluateTimingStrike,
  evaluateVaultGuess,
  expungeCriminalRecord,
  foundStartupCompany,
  getRealEstatePriceMultiplier,
  investMegaproject,
  isEligibleForIntelligence,
  joinIntelligenceAgency,
  marryPartnerWithPrenup,
  payStudentLoan,
  performAcademicResearchAction,
  performCampusActivityAction,
  performIntelligenceOp,
  performParentingAction,
  performPoliticalLobbying,
  performPrisonAction,
  pickStudyQuizQuestion,
  pickStudyQuizQuestions,
  playDiplomacyCard,
  promoteIntelligenceRank,
  RENTAL_HOUSING_TIERS,
  rentHousingTier,
  requestAlumniHelpAction,
  resignIntelligenceAgency,
  resolveBulletHellOutcome,
  resolveCourtroomTrial,
  resolvePrisonEscape,
  resolveStudyQuizAction,
  stepEscapeGrid,
  submitHighSchoolPlacementExamAction,
  submitLanguageCertExamAction,
  submitOlympiadAnswerAction,
  submitPhdDefenseAction,
  submitProfessionalLicenseExamAction,
  switchK12SchoolTierAction,
  blackMarketInjectSerum,
  blackMarketResolveAuction,
  blackMarketUseDossier,
  cabalExecuteDirective,
  cabalJoinDirectorate,
  ceoLaunchFlagshipProduct,
  isBlackMarketUnlocked,
  isEligibleForCabal,
  politicsEscalateDefcon,
  politicsPerformDiplomacy,
  submitVaultGuess,
  tickExpansionYear,
  updateWillConfig,
  visitHealthcareTier,
  MAX_YEARLY_SIDE_GIG_SHIFTS,
  meetNewPerson,
  performActivity,
  performExtracurricular,
  performFameAction,
  performJobAction,
  performMutantAction,
  performMutantSideGig,
  performSchoolAction,
  performSoulConsumption,
  performSyndicateAction,
  performUniformedAction,
  performUniformedPowerAbuse,
  politicsDeclareWar,
  politicsNegotiatePeace,
  politicsRunAction,
  politicsUpdatePolicy,
  renovateProperty,
  requestPromotion,
  requestUniformedPromotion,
  resolveEventChoice,
  resolvePostGradVisa,
  rigCareerFastTrack,
  sellAsset,
  siphonTaxFunds,
  // Suite L Sports, Influencer & Country Pricing Exports
  PRO_SPORTS,
  BASKETBALL_TARGET_POINTS,
  acceptScoutOffer,
  appealSocialBan,
  attemptOpenProTryout,
  becomeOfficialInfluencer,
  buySocialFollowers,
  computeBasketballGreenZoneHalfWidth,
  createLeagueMatchMinigameRequest,
  createScoutOfferForSport,
  createSocialAccount,
  getAthleticism,
  getLeagueForSportRank,
  getSportDifficultyProfile,
  getSportLeagueDifficulty,
  handleSponsorshipOffer,
  isInfluencerUnlockEligible,
  joinSchoolSportClub,
  launchInfluencerMerch,
  postSocialContent,
  practiceSchoolSportClub,
  renewOrNegotiateContract,
  requestProTrade,
  resolveSportMinigameResult,
  retireProAthlete,
  takeProPed,
  trainProSkill,
  treatProInjury,
  startMutantCombat,
  submitEntranceExam,
  togglePropertyHousing,
  trainMartialArts,
  withdrawInvestment,
  workSideGigShift,
  moveIntoOwnedHouse,
  attemptMurderNpc,
  generateDatingCandidates,
  startDatingCandidate,
  proposeMarriage,
  completeWeddingAndPrenup,
  executeDivorceWithSettlement,
  retireWithPension,
  isPopularityUnlocked,
  getPopularityTierLabel,
  performRoyalDuty,
  joinProAthlete,
  joinCelebrityCareer,
  performFamousCeoAction,
  completeMutantAwakening,
  resolveSoulSiphonMinigame,
  resolveGeneticStabilizeMinigame,
  resolveMindInfiltrationMinigame,
  resolveDestroyHumanityBattle,
  concludeAsWorldEnder,
  ascendToGodhood,
  advanceGodYears,
  seedNewHumanity,
  setWorldLaw,
  performGodAction,
  constructMegastructure,
  anointMortalChampion,
  resurrectLovedOne,
  interactPantheonDemigod,
  resolveCosmicBattleOutcome,
  enterEternalSlumber,
  createOuterVoidLeviathanRequest,
  pickGroundedMutantLifeEvent,
  acceptTournamentQualification,
  BASE_COMBAT_ATK,
  BASE_COMBAT_MAX_HP,
  declineTournamentInvitation,
  enrollMartialDiscipline,
  ensureMartialArtsProfile,
  getMartialTournamentGate,
  MARTIAL_DISCIPLINES,
  MARTIAL_GUARD_COOLDOWN_MS,
  MAX_ANNUAL_MA_TRAININGS,
  resolveMartialTournamentRun,
  TOURNAMENT_TIERS,
  trainAndAcceptTournamentInvitation,
  trainMartialDiscipline,
  type NewLifeConfig,
} from './engine';
import {
  computeDestroyHumanityScaling,
  createDestroyHumanityBulletHellRequest,
  getBulletHellEncounterConfig,
  rollClassPowerUpChoices,
} from './bulletHellEngine';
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
} from '../data/educationOverhaul';
import {
  BANKRUPTCY_LOSS_STREAK_LIMIT,
  getCountryBusinessEconomics,
  getCredibilityTier,
  IPO_CREDIBILITY_REQUIREMENT,
  IPO_PROFIT_YEARS_REQUIREMENT,
} from '../data/company';
import { ensureCompanyHydrated } from './companyEngine';
import { generateFormalBiography } from '../utils/biography';
import { BLACK_MARKET_LOTS } from '../data/cabalBlackMarket';
import {
  JP_KYOTSU_SUBJECTS,
  KR_SUNEUNG_SUBJECTS,
  selectUsSatVerbalQuestions,
  UK_ALEVEL_SUBJECTS,
  US_SAT_SUBJECTS,
  US_SAT_VERBAL_POOL,
  VN_ELECTIVE_SUBJECTS,
  VN_MANDATORY_SUBJECTS,
  type ExamSubject,
} from '../data/entranceExams';
import { NEPO_RANKS } from '../data/nepo';
import { t as translateText } from '../data/i18n';
import { computeNetWorth, determineLifeRibbon, RIBBON_ORDER, RIBBONS } from '../data/ribbons';
import { COMPANIES_FOR_SALE, STARTUP_SECTORS } from '../data/company';
import { buildWorldNewsHeadlines } from '../utils/worldNews';
import {
  autoResolveMinigame,
  determineEscapeTier,
  ESCAPE_LAYOUTS,
  getGuardSightlines,
  getGuardVisionTiles,
  getMinigameAutoResolveWinChance,
  getValidEscapeMoves,
  isAutoResolveAllowedForMinigame,
  isWall,
  VOVINAM_DUEL_SPEC,
  evaluateVovinamStrike,
} from './minigames';
import {
  getUniversitiesByCountry,
  getUniversityAnnualTuitionUsd,
  getUniversityById,
  UNIVERSITIES,
} from '../data/universities';
import { LIFE_EVENTS } from '../data/events';
import { CAREER_TRACKS, MAJORS, PART_TIME_GIGS } from '../data/careers';
import {
  DESTRUCTIBLE_CITIES,
  HUMANITY_POWER_THRESHOLD,
  MILITARY_WAVES,
  MUTANT_ANNUAL_EVENTS,
  MUTANT_SIDE_GIGS,
  SOUL_CONSUMPTION_OPS,
} from '../data/mutant';
import { POWER_ABUSE_OPERATIONS, UNIFORMED_RANKS } from '../data/uniformed';
import { ACTION_OUTCOME_POOLS } from '../data/actionOutcomes';
import { simulateCompanyYear } from './companyEngine';
import { simulatePresidencyYear } from './politicsEngine';
import type { LifeClass, LifeState } from '../types';

const baseConfig: NewLifeConfig = {
  name: 'Minh Nguyễn',
  gender: 'male',
  countryCode: 'VN',
  cityName: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
  familyBackground: 'middle',
  stats: { happiness: 70, health: 80, smarts: 75, looks: 65 },
};

function climbLadderToTop(startLife: LifeState, stopWhen: (l: LifeState) => boolean): LifeState {
  let life = startLife;
  for (let step = 0; step < 8 && !stopWhen(life); step++) {
    const req = getPromotionRequirements(life);
    for (let y = 0; y < req.requiredTenure; y++) {
      if (life.age >= 22 && getEffectiveHousingSituation(life).situation === 'homeless') {
        life = rentHousingTier(life, 'shared_room').life;
      }
      life = performJobAction(life, 'workHarder', () => 0.5).life;
      life = performJobAction(life, 'workHarder', () => 0.5).life;
      life = performJobAction(life, 'networkBoss', () => 0.5).life;
      life = ageUpOneYear(life, () => 0.95).life;
    }
    life = requestPromotion(life, () => 0.1).life;
  }
  return life;
}

test('currency formatting converts canonical USD to VND cleanly at 1:25,000', () => {
  assert.equal(VND_RATE, 25000);
  assert.equal(formatCurrency(4250, 'USD', 'en'), '$4,250');
  assert.equal(formatCurrency(4250, 'VND', 'vi', { compactVnd: false }), '106.250.000 ₫');
  assert.equal(formatCurrencyExact(1000, 'VND'), '25.000.000 ₫');
  assert.equal(formatCurrency(-320, 'USD', 'en'), '-$320');
});

test('events pool contains 60+ unique bilingual branching events', () => {
  assert.ok(LIFE_EVENTS.length >= 60, `Expected >= 60 events, got ${LIFE_EVENTS.length}`);
  const ids = new Set(LIFE_EVENTS.map((e) => e.id));
  assert.equal(ids.size, LIFE_EVENTS.length, 'Event IDs must be unique');
  for (const ev of LIFE_EVENTS) {
    assert.ok(ev.title.en.length > 0 && ev.title.vi.length > 0);
    assert.ok(ev.prompt.en.length > 0 && ev.prompt.vi.length > 0);
    assert.ok(ev.choices.length >= 1);
  }
});

test('createNewLife initializes newborn at age 0 with parents and logs', () => {
  const life = createNewLife(baseConfig, () => 0.2);
  assert.equal(life.age, 0);
  assert.equal(life.alive, true);
  assert.equal(life.cash, 1200);
  assert.ok(life.relationships.some((r) => r.role === 'mother'));
  assert.ok(life.relationships.some((r) => r.role === 'father'));
  assert.equal(life.logs.length, 1);
});

test('aging up progresses education stages from elementary to high school to graduate', () => {
  let life = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 6; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.age, 6);
  assert.equal(life.education.stage, 'elementary');

  for (let i = 6; i < 12; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.age, 12);
  assert.equal(life.education.stage, 'high_school');

  for (let i = 12; i < 18; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.age, 18);
  assert.equal(life.education.stage, 'graduated');
});

test('university degree unlocks high-tier career and net worth updates with assets', () => {
  let life = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 18; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  // Ensure high smarts for CS + scholarship
  life = applyStatDelta(life, { smarts: 20, cash: 5000 }).next;
  const uniRes = enrollInUniversity(life, 'cs', 'scholarship');
  life = uniRes.life;
  assert.equal(life.education.stage, 'university');

  for (let i = 0; i < 4; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.education.hasDegree, true);
  assert.equal(life.education.degreeMajor, 'cs');

  const jobRes = applyForCareerTrack(life, 'software');
  life = jobRes.life;
  assert.ok(life.career !== null);
  assert.equal(life.career?.trackId, 'software');

  const scooterRes = buyAsset(life, 'scooter_commuter');
  life = scooterRes.life;
  assert.equal(life.assets.length, 1);
  assert.equal(computeNetWorth(life), life.cash + 1600 - life.education.studentLoan);
});

test('resolveEventChoice applies stat changes and logs outcome', () => {
  const life = createNewLife(baseConfig, () => 0.5);
  const sampleEvent = LIFE_EVENTS[0];
  const res = resolveEventChoice(life, sampleEvent, sampleEvent.choices[0].id, () => 0.1);
  assert.ok(res.life.logs.length > life.logs.length);
  assert.ok(res.deltas.length >= 1);
});

test('health hitting 0 triggers death and creates valid tombstone', () => {
  let life = createNewLife(baseConfig, () => 0.5);
  life = applyStatDelta(life, { health: -100 }).next;
  assert.equal(life.stats.health, 0);
  const aged = ageUpOneYear(life, () => 0.5);
  assert.equal(aged.died, true);
  assert.equal(aged.life.alive, false);

  const tomb = createTombstone(aged.life);
  assert.equal(tomb.ageAtDeath, 1);
  assert.equal(tomb.ribbonId, 'unlucky');
});

test('activity crime failure adds prison years and clears active career', () => {
  let life = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 19; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  life = applyForCareerTrack(life, 'culinary', () => 0.01).life;
  assert.ok(life.career !== null);

  // Force failure roll (0.99 > successRate) -> triggers Courtroom Trial, then conviction sends to prison
  const crimeRes = performActivity(life, 'shoplift', () => 0.99);
  assert.ok(crimeRes.life.pendingTrial !== null);
  const verdict = resolveCourtroomTrial(crimeRes.life, 'public_defender', () => 0.99);
  assert.ok(verdict.life.prisonYearsLeft >= 1);
  assert.equal(verdict.life.career, null);
  assert.equal(verdict.life.criminalRecord, 'non_violent');
});

test('five starting life classes control starting cash, tuition coverage, and elite interview odds', () => {
  const expectedCash: Record<LifeClass, number> = {
    poor: 50,
    average: 350,
    middle: 1200,
    wealthy: 4500,
    elite: 15000,
  };
  for (const tier of Object.keys(expectedCash) as LifeClass[]) {
    const life = createNewLife({ ...baseConfig, familyBackground: tier }, () => 0.5);
    assert.equal(life.cash, expectedCash[tier]);
  }

  assert.equal(getTuitionCoverageFraction('poor'), 0);
  assert.equal(getTuitionCoverageFraction('average'), 0);
  assert.equal(getTuitionCoverageFraction('middle'), 0.5);
  assert.equal(getTuitionCoverageFraction('wealthy'), 1);
  assert.equal(getTuitionCoverageFraction('elite'), 1);

  // Middle class covers 50% of CS loan (4 yrs * annualTuition * 0.5 = 17,000)
  const middleLife = createNewLife({ ...baseConfig, familyBackground: 'middle' }, () => 0.5);
  const middleUni = enrollInUniversity(middleLife, 'cs', 'loan');
  assert.equal(middleUni.life.education.studentLoan, 17000);

  // Wealthy/Elite cover 100% of tuition ($0 loan)
  const wealthyLife = createNewLife({ ...baseConfig, familyBackground: 'wealthy' }, () => 0.5);
  const wealthyUni = enrollInUniversity(wealthyLife, 'cs', 'cash');
  assert.equal(wealthyUni.life.cash, 4500);
  assert.equal(wealthyUni.life.education.stage, 'university');

  // Elite gets 100% interview chance & attribute grace
  const eliteAdult = createNewLife(
    {
      ...baseConfig,
      familyBackground: 'elite',
      stats: { happiness: 70, health: 80, smarts: 55, looks: 55 },
    },
    () => 0.5
  );
  const financeTrack = CAREER_TRACKS.find((t) => t.id === 'finance')!;
  assert.equal(getJobInterviewChance(eliteAdult, financeTrack), 1);
});

test('Vietnam Tết Lucky Money (Lì Xì) triggers ages 1..18 in exact Life Class VND/USD bounds', () => {
  const tiers: LifeClass[] = ['poor', 'average', 'middle', 'wealthy', 'elite'];
  for (const tier of tiers) {
    const range = getLixiRangeUsd(tier);
    let minLife = createNewLife({ ...baseConfig, countryCode: 'VN', familyBackground: tier }, () => 0.0);
    let maxLife = createNewLife({ ...baseConfig, countryCode: 'VN', familyBackground: tier }, () => 0.0);

    // rng() = 0 -> minUsd, rng() = 0.9999 -> maxUsd
    minLife = ageUpOneYear(minLife, () => 0.0).life;
    maxLife = ageUpOneYear(maxLife, () => 0.9999).life;

    const minLog = minLife.logs.find((entry) => entry.icon === 'lixi');
    const maxLog = maxLife.logs.find((entry) => entry.icon === 'lixi');
    assert.ok(minLog && typeof minLog.amountUsd === 'number');
    assert.ok(maxLog && typeof maxLog.amountUsd === 'number');
    assert.equal(minLog.amountUsd, range.minUsd);
    assert.equal(maxLog.amountUsd, range.maxUsd);
    assert.ok(minLog.amountUsd * VND_RATE >= 500000);
  }

  // Non-Vietnam characters should not receive Lì Xì
  let usLife = createNewLife({ ...baseConfig, countryCode: 'US', familyBackground: 'wealthy' }, () => 0.5);
  usLife = ageUpOneYear(usLife, () => 0.95).life;
  assert.equal(usLife.logs.some((entry) => entry.icon === 'lixi'), false);

  // Stops after age 18
  let vnLife = createNewLife({ ...baseConfig, countryCode: 'VN', familyBackground: 'poor' }, () => 0.9);
  for (let i = 0; i < 18; i++) {
    vnLife = ageUpOneYear(vnLife, () => 0.95).life;
  }
  const lixiUpTo18 = vnLife.logs.filter((entry) => entry.icon === 'lixi').length;
  assert.equal(lixiUpTo18, 18);
  vnLife = ageUpOneYear(vnLife, () => 0.95).life;
  assert.equal(vnLife.logs.filter((entry) => entry.icon === 'lixi').length, 18);
});

test('rentable real estate supports live_in/rent_out toggle, rental income, renovation, and lease renewal', () => {
  let life = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 18; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  life = applyStatDelta(life, { cash: 500000 }).next;

  const bought = buyAsset(life, 'studio_apt').life;
  assert.equal(bought.assets.length, 1);
  const prop = bought.assets[0];
  assert.equal(prop.housingStatus, 'live_in');

  // Toggle to rent_out and verify annual rental income log
  const rented = togglePropertyHousing(bought, prop.uid).life;
  assert.equal(rented.assets[0].housingStatus, 'rent_out');
  const agedRent = ageUpOneYear(rented, () => 0.95).life;
  const rentLog = agedRent.logs.find((entry) => entry.icon === 'rentToggle' && typeof entry.amountUsd === 'number');
  assert.ok(rentLog && (rentLog.amountUsd ?? 0) > 0, 'Rented property should log positive net rent income');

  // Renovate increases value by +8% and rentYieldPct by +1.2%
  const beforeRenovate = agedRent.assets[0];
  const cost = getRenovationCost(beforeRenovate);
  assert.ok(cost >= 3500);
  const renovated = renovateProperty(agedRent, beforeRenovate.uid).life;
  assert.equal(renovated.assets[0].currentValue, Math.round(beforeRenovate.currentValue * 1.08));
  assert.ok((renovated.assets[0].rentYieldPct ?? 0) > (beforeRenovate.rentYieldPct ?? 0));

  // Lease renewal landlord event (+10% rent yield)
  const renewalEvent = LIFE_EVENTS.find((e) => e.id === 'landlord_lease_renewal')!;
  const prevYield = renovated.assets[0].rentYieldPct ?? 0.075;
  const renewed = resolveEventChoice(renovated, renewalEvent, 'sign_renewal', () => 0.1).life;
  assert.ok((renewed.assets[0].rentYieldPct ?? 0) >= prevYield);
});

test('school and job actions enforce 3/year cap and reset on age up', () => {
  let life = createNewLife({ ...baseConfig, familyBackground: 'wealthy' }, () => 0.9);
  for (let i = 0; i < 6; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.education.stage, 'elementary');

  // Use 3 school actions
  life = performSchoolAction(life, 'studyHarder', () => 0.5).life;
  life = performSchoolAction(life, 'libraryCram', () => 0.5).life;
  const beforeClubPop = life.education.popularity;
  life = performSchoolAction(life, 'joinClub', () => 0.9).life;
  assert.ok(life.education.popularity > beforeClubPop);
  assert.equal(life.yearlySchoolActions, MAX_YEARLY_SCHOOL_ACTIONS);

  // 4th school action in the same year should be blocked
  const blockedSchool = performSchoolAction(life, 'skipClass', () => 0.9);
  assert.equal(blockedSchool.life.yearlySchoolActions, MAX_YEARLY_SCHOOL_ACTIONS);

  // Aging up to 18 unlocks full-time job actions & resets yearlySchoolActions
  for (let i = 6; i < 18; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.yearlySchoolActions, 0);

  // Test dropOutSchool guard & high school drop out
  let hsLife = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 16; i++) {
    hsLife = ageUpOneYear(hsLife, () => 0.95).life;
  }
  const dropped = dropOutSchool(hsLife);
  assert.equal(dropped.life.education.stage, 'none');

  // Job actions: workHarder, networkBoss, askForRaise (+8%..+20%) & 3/yr cap
  life = applyForCareerTrack(life, 'culinary', () => 0.01).life;
  assert.ok(life.career !== null);
  const startSalary = life.career!.salary;
  const startApproval = life.career!.supervisorApproval;

  life = performJobAction(life, 'workHarder', () => 0.5).life;
  life = performJobAction(life, 'networkBoss', () => 0.5).life;
  assert.ok(life.career!.supervisorApproval > startApproval);

  life = performJobAction(life, 'askForRaise', () => 0.1).life;
  assert.ok(life.career!.salary > startSalary);
  assert.equal(life.yearlyJobActions, MAX_YEARLY_JOB_ACTIONS);

  // 4th job action in same year blocked
  const blockedJob = performJobAction(life, 'slackOff', () => 0.5);
  assert.equal(blockedJob.life.yearlyJobActions, MAX_YEARLY_JOB_ACTIONS);

  // Age up resets yearlyJobActions
  life = ageUpOneYear(life, () => 0.95).life;
  assert.equal(life.yearlyJobActions, 0);
});

test('corporate ladder unlocks CEO and initializes company with executive degree/elite acceleration', () => {
  let life = createNewLife(
    {
      ...baseConfig,
      familyBackground: 'elite',
      stats: { happiness: 80, health: 85, smarts: 92, looks: 75 },
    },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  life = enrollInUniversity(life, 'business', 'cash').life;
  for (let i = 0; i < 4; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.education.degreeMajor, 'business');
  assert.ok(getExecutiveTrackBonus(life) >= 20);

  life = applyForCareerTrack(life, 'finance', () => 0.1).life;
  assert.ok(life.career !== null);
  assert.equal(Boolean(life.career?.isCeo), false);

  // Climb 7-tier ladder to CEO obeying 2-4yr tenure & >=85% perf
  life = climbLadderToTop(life, (l) => Boolean(l.career?.isCeo));

  assert.equal(life.career?.isCeo, true);
  assert.ok(life.company !== null);
  assert.equal(life.company?.exchangeName, 'HOSE (VN-Index)');
  assert.equal(life.company?.isPublic, false);
});

test('CEO compensation overpay, underpay walkout, M&A, R&D, marketing, and debt bankruptcy behave realistically', () => {
  let life = createNewLife(
    {
      ...baseConfig,
      countryCode: 'US',
      familyBackground: 'wealthy',
      stats: { happiness: 80, health: 85, smarts: 90, looks: 75 },
    },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  life = enrollInUniversity(life, 'business', 'cash').life;
  for (let i = 0; i < 4; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  life = applyForCareerTrack(life, 'finance', () => 0.1).life;
  life = { ...life, cash: Math.max(life.cash, 250_000) };
  life = rentHousingTier(life, 'shared_room').life;
  life = climbLadderToTop(life, (l) => Boolean(l.career?.isCeo));
  assert.ok(life.company !== null);

  // Overpaying CEO during losses sharply drops Board Approval and Morale
  life = ceoUpdateCompensation(life, {
    ceoSalary: 4_500_000,
    ceoBonusPct: 50,
    payTier: 'below_market',
  });
  const startBoard = life.company!.boardApproval;
  const startMorale = life.company!.employeeMorale;
  const simLoss = simulateCompanyYear(life, () => 0.1); // triggers recession + walkout + overpay penalty
  assert.ok(simLoss.company !== null);
  assert.ok(simLoss.company!.netProfit < 0);
  assert.ok(simLoss.company!.boardApproval <= startBoard - 14);
  assert.ok(simLoss.company!.employeeMorale < startMorale);

  // R&D, Marketing, Headcount, M&A
  life = ceoUpdateCompensation(life, { ceoSalary: 250_000, ceoBonusPct: 10, payTier: 'top_talent' });
  const preRnd = life.company!.rndLevel;
  life = ceoRunStrategy(life, 'rnd', () => 0.5).life;
  assert.equal(life.company!.rndLevel, preRnd + 1);

  const preShare = life.company!.marketSharePct;
  life = ceoRunStrategy(life, 'marketing', () => 0.5).life;
  assert.ok(life.company!.marketSharePct > preShare);

  const preEmp = life.company!.employees;
  life = ceoAdjustHeadcount(life, 'hire').life;
  assert.ok(life.company!.employees > preEmp);

  life = ceoAcquireTarget(life, 'acq_cloudbits', 'debt').life;
  assert.ok(life.company!.acquiredIds.includes('acq_cloudbits'));
  assert.ok(life.company!.debt > 0);

  // Bankruptcy check when deeply underwater on cash and debt
  const bankruptCandidate = {
    ...life,
    company: {
      ...life.company!,
      cashReserves: -5_000_000,
      debt: 12_000_000,
      annualRevenue: 1_000_000,
    },
  };
  const simBankrupt = simulateCompanyYear(bankruptCandidate, () => 0.9);
  assert.equal(simBankrupt.oustedOrBankrupt, true);
  assert.equal(simBankrupt.company, null);
});

test('IPO gating, exchange routing, stock trading, net worth equity, and board ouster work end-to-end', () => {
  let life = createNewLife(
    {
      ...baseConfig,
      countryCode: 'US',
      familyBackground: 'elite',
      stats: { happiness: 85, health: 85, smarts: 92, looks: 75 },
    },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  life = enrollInUniversity(life, 'cs', 'cash').life;
  for (let i = 0; i < 4; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  life = applyForCareerTrack(life, 'software', () => 0.1).life;
  life = climbLadderToTop(life, (l) => Boolean(l.career?.isCeo));
  assert.ok(life.company !== null);

  // Blocked before $10M valuation, 3 consecutive profitable years, and 65% credibility
  const blockedIpo = ceoTakePublic(life, () => 0.5);
  assert.equal(blockedIpo.life.company?.isPublic, false);

  // Blocked with only 2 profitable years even if valuation and credibility are high
  const twoYearBlocked = ceoTakePublic({
    ...life,
    company: {
      ...life.company!,
      valuation: 12_000_000,
      consecutiveProfitYears: 2,
      credibility: 72,
      cashReserves: 4_000_000,
    },
  });
  assert.equal(twoYearBlocked.life.company?.isPublic, false);

  // Blocked if credibility < 65%
  const lowCredBlocked = ceoTakePublic({
    ...life,
    company: {
      ...life.company!,
      valuation: 12_000_000,
      consecutiveProfitYears: IPO_PROFIT_YEARS_REQUIREMENT,
      credibility: IPO_CREDIBILITY_REQUIREMENT - 10,
      cashReserves: 4_000_000,
    },
  });
  assert.equal(lowCredBlocked.life.company?.isPublic, false);

  // Meet $10M+, 3 consecutive profitable years, and 65%+ credibility
  life = {
    ...life,
    company: {
      ...life.company!,
      valuation: 12_000_000,
      consecutiveProfitYears: IPO_PROFIT_YEARS_REQUIREMENT,
      credibility: 72,
      cashReserves: 4_000_000,
    },
  };
  const ipoRes = ceoTakePublic(life, () => 0.5); // 0.60 CEO ownership
  life = ipoRes.life;
  assert.equal(life.company!.isPublic, true);
  assert.equal(life.company!.exchangeName, 'NASDAQ');
  assert.equal(life.company!.ceoOwnershipPct, 0.6);
  assert.equal(life.company!.cashReserves, 4_000_000 + 4_200_000);
  assert.equal(life.company!.credibility, 80);

  // Net worth includes CEO public shares
  const equityVal = Math.round(
    life.company!.stockPrice * life.company!.totalShares * life.company!.ceoOwnershipPct
  );
  assert.ok(computeNetWorth(life) >= life.cash + equityVal - life.education.studentLoan);

  // Issue dividends, sell shares, buyback
  const preDivCash = life.cash;
  life = ceoStockAction(life, 'issueDividend').life;
  assert.ok(life.cash > preDivCash);

  const preSellStake = life.company!.ceoOwnershipPct;
  life = ceoStockAction(life, 'sellShares').life;
  assert.ok(life.company!.ceoOwnershipPct < preSellStake);

  const preBuybackPrice = life.company!.stockPrice;
  life = ceoStockAction(life, 'buyback').life;
  assert.ok(life.company!.stockPrice > preBuybackPrice);

  // Board ouster when ownership < 50% and Board Approval < 30%
  const ousterCandidate = {
    ...life,
    company: {
      ...life.company!,
      ceoOwnershipPct: 0.4,
      boardApproval: 20,
      ceoSalary: 4_500_000,
      ceoBonusPct: 50,
    },
  };
  const simOuster = simulateCompanyYear(ousterCandidate, () => 0.9);
  assert.equal(simOuster.oustedOrBankrupt, true);
  assert.equal(simOuster.company, null);
});

// ==================== 8-PART EXPANSION TESTS ====================

test('large-number currency shortening activates cleanly at >= 1,000,000,000 in EN & VI', () => {
  assert.equal(formatCurrency(999_000_000, 'USD', 'en'), '$999,000,000');
  assert.equal(formatCurrency(2_000_000_000, 'USD', 'en'), '$2 billion');
  assert.equal(formatCurrency(2_500_000_000, 'USD', 'en'), '$2.5 billion');
  assert.equal(formatCurrency(100_000_000_000, 'USD', 'en'), '$100 billion');
  assert.equal(formatCurrency(1_250_000_000_000, 'USD', 'en'), '$1.25 trillion');
  assert.equal(formatCurrency(2_000_000_000_000_000, 'USD', 'en'), '$2 quadrillion');

  // $100B USD -> 2,500,000,000,000,000 VND = 2.5 triệu tỷ ₫
  assert.equal(formatCurrency(100_000_000_000, 'VND', 'vi'), '2,5 triệu tỷ ₫');
  // $100,000 USD -> 2,500,000,000 VND = 2,5 tỷ ₫
  assert.equal(formatCurrency(100_000, 'VND', 'vi'), '2,5 tỷ ₫');
});

test('country-accurate US vs VN salaries & emigration update career scale', () => {
  let vnLife = createNewLife(
    { ...baseConfig, countryCode: 'VN', stats: { happiness: 80, health: 80, smarts: 90, looks: 70 } },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) vnLife = ageUpOneYear(vnLife, () => 0.95).life;
  vnLife = enrollInUniversity(vnLife, 'cs', 'scholarship').life;
  for (let i = 0; i < 4; i++) vnLife = ageUpOneYear(vnLife, () => 0.95).life;
  vnLife = applyForCareerTrack(vnLife, 'software', () => 0.1).life;
  const vnSalary = vnLife.career!.salary;
  assert.ok(vnSalary >= 10_000 && vnSalary <= 20_000, `Expected realistic VN tech salary, got ${vnSalary}`);

  // Emigrate to US
  vnLife = applyStatDelta(vnLife, { cash: 10_000 }).next;
  const emigRes = emigrateToCountry(vnLife, 'US');
  vnLife = emigRes.life;
  assert.equal(vnLife.countryCode, 'US');
  assert.equal(vnLife.career, null);

  vnLife = applyForCareerTrack(vnLife, 'software', () => 0.1).life;
  const usSalary = vnLife.career!.salary;
  assert.ok(usSalary >= 75_000, `Expected realistic US tech salary >= $75k, got ${usSalary}`);
});

test('promotions strictly enforce tenure, performance >= 85%, boss approval >= 70%, and non-guaranteed odds', () => {
  let life = createNewLife(
    { ...baseConfig, countryCode: 'US', stats: { happiness: 80, health: 80, smarts: 90, looks: 75 } },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = enrollInUniversity(life, 'business', 'scholarship').life;
  for (let i = 0; i < 4; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = applyForCareerTrack(life, 'finance', () => 0.1).life;

  // Blocked at 0 years tenure
  const tooEarly = requestPromotion(life, () => 0.1);
  assert.equal(tooEarly.life.career!.levelIndex, 0);

  // Age up 2 years (meeting tenure), keep approval high, ensure performance >= 85%
  life = performJobAction(life, 'workHarder', () => 0.5).life;
  life = performJobAction(life, 'workHarder', () => 0.5).life;
  life = ageUpOneYear(life, () => 0.95).life;
  life = performJobAction(life, 'workHarder', () => 0.5).life;
  life = ageUpOneYear(life, () => 0.95).life;

  // Non-guaranteed office politics failure with rng = 0.99
  const politicsFail = requestPromotion(life, () => 0.99);
  assert.equal(politicsFail.life.career!.levelIndex, 0);

  // Reset actedThisYear for clean test & pass rng = 0.1 -> succeeds
  life = { ...life, actedThisYear: {} };
  const success = requestPromotion(life, () => 0.1);
  assert.equal(success.life.career!.levelIndex, 1);
});

test('ultra-luxury $150B US real estate & $90B orbital station can be purchased and rented', () => {
  let life = createNewLife(
    { ...baseConfig, countryCode: 'US' },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = { ...applyStatDelta(life, { cash: 250_000_000_000 }).next, marketCycle: 'sideways' };

  life = buyAsset(life, 'sovereign_smart_city').life;
  life = buyAsset(life, 'orbital_space_station').life;
  assert.equal(life.assets.length, 2);

  const cityAsset = life.assets.find((a) => a.templateId === 'sovereign_smart_city')!;
  assert.equal(cityAsset.purchasePrice, 150_000_000_000);
  life = togglePropertyHousing(life, cityAsset.uid).life;
  assert.equal(
    life.assets.find((a) => a.uid === cityAsset.uid)!.housingStatus,
    'rent_out'
  );
});

test('politics track reaches President/Head of State and unlocks policy, embezzlement, and war simulation', () => {
  let life = createNewLife(
    {
      ...baseConfig,
      countryCode: 'US',
      familyBackground: 'elite',
      stats: { happiness: 85, health: 90, smarts: 95, looks: 80 },
    },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = enrollInUniversity(life, 'law', 'cash').life;
  for (let i = 0; i < 4; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = applyForCareerTrack(life, 'politics', () => 0.1).life;
  assert.ok(life.career !== null);

  life = climbLadderToTop(life, (l) => Boolean(l.career?.isPresident));
  assert.equal(life.career?.isPresident, true);
  assert.ok(life.presidency !== null);

  // Tax & budget policy updates
  life = politicsUpdatePolicy(life, {
    taxRatePct: 32,
    budgets: { military: 45, healthcare: 20, education: 20, infrastructure: 15 },
  });
  assert.equal(life.presidency!.taxRatePct, 32);
  assert.equal(life.presidency!.budgets.military, 45);

  // Press conference boosts approval
  const preApproval = life.presidency!.publicApproval;
  life = politicsRunAction(life, 'pressConference', () => 0.5).life;
  assert.ok(life.presidency!.publicApproval > preApproval);

  // Declare War -> Simulate 1 year -> Negotiate Peace
  life = politicsDeclareWar(life, 'VN', () => 0.5).life;
  assert.ok(life.presidency!.activeWar !== null);
  const sim = simulatePresidencyYear(life, () => 0.9);
  assert.ok(sim.presidency !== null);
  life = { ...life, presidency: sim.presidency };
  if (life.presidency?.activeWar) {
    life = politicsNegotiatePeace(life, () => 0.2).life;
    assert.equal(life.presidency!.activeWar, null);
  }

  // Caught embezzling leads to impeachment + 3 yrs prison
  const preCrimes = life.crimesCommitted;
  const embezzleFail = politicsRunAction(life, 'embezzle', () => 0.05);
  assert.equal(embezzleFail.life.presidency, null);
  assert.equal(embezzleFail.life.prisonYearsLeft, 3);
  assert.equal(embezzleFail.life.crimesCommitted, preCrimes + 1);
});

test('parents wealth, askParentForMoney 20% cap, inverse acceptance odds, and deeper relationships', () => {
  const poorLife = createNewLife({ ...baseConfig, familyBackground: 'poor' }, () => 0.5);
  const eliteLife = createNewLife(
    { ...baseConfig, familyBackground: 'elite', stats: { happiness: 80, health: 80, smarts: 80, looks: 70 } },
    () => 0.5
  );

  const poorMom = poorLife.relationships.find((p) => p.role === 'mother')!;
  const eliteMom = eliteLife.relationships.find((p) => p.role === 'mother')!;
  assert.ok((eliteMom.netWorth ?? 0) > (poorMom.netWorth ?? 0) * 10);
  assert.ok(poorMom.jobTitle && poorMom.jobTitle.en.length > 0 && poorMom.jobTitle.vi.length > 0);
  assert.ok(eliteMom.jobTitle && eliteMom.jobTitle.en.length > 0 && eliteMom.jobTitle.vi.length > 0);

  // Exact exponential curve checks (0.036 * 1.436^(20 - pct) * (1 + 0.05 * rel))
  const mockZeroRelParent = { ...eliteMom, relationship: 0, netWorth: 100_000 };
  const mockFullRelParent = { ...eliteMom, relationship: 100, netWorth: 100_000 };
  assert.ok(Math.abs(getAskMoneyAcceptanceChance(mockZeroRelParent, 20_000) * 100 - 0.036) < 0.002);
  assert.ok(Math.abs(getAskMoneyAcceptanceChance(mockFullRelParent, 20_000) * 100 - 0.216) < 0.005);
  assert.ok(Math.abs(getAskMoneyAcceptanceChance(mockZeroRelParent, 5_000) * 100 - 8.3) < 0.3);
  assert.ok(Math.abs(getAskMoneyAcceptanceChance(mockZeroRelParent, 1_000) * 100 - 35.1) < 0.5);

  // Inverse acceptance probability: requesting 1% yields higher chance than 20%
  const lowAskOdds = getAskMoneyAcceptanceChance(eliteMom, (eliteMom.netWorth ?? 1000) * 0.01);
  const maxAskOdds = getAskMoneyAcceptanceChance(eliteMom, (eliteMom.netWorth ?? 1000) * 0.2);
  assert.ok(lowAskOdds > maxAskOdds);

  // Hard 20% cap enforced even if caller requests 50% of netWorth
  const startCash = eliteLife.cash;
  const maxAllowed = Math.floor((eliteMom.netWorth ?? 0) * 0.2);
  const askRes = askParentForMoney(
    eliteLife,
    eliteMom.id,
    (eliteMom.netWorth ?? 0) * 0.5,
    () => 0.0005
  );
  assert.equal(askRes.life.cash - startCash, maxAllowed);

  // Deeper relationships: meet coworker & heart-to-heart
  let adultLife = eliteLife;
  for (let i = 0; i < 18; i++) adultLife = ageUpOneYear(adultLife, () => 0.95).life;
  adultLife = applyForCareerTrack(adultLife, 'sales', () => 0.1).life;
  assert.ok(adultLife.career !== null);
  const cwRes = meetNewPerson(adultLife, 'coworker', () => 0.5);
  const coworker = cwRes.life.relationships.find((r) => r.role === 'coworker');
  assert.ok(coworker !== undefined);

  const h2hRes = interactWithPerson(cwRes.life, coworker!.id, 'heartToHeart');
  assert.ok(h2hRes.life.relationships.find((r) => r.id === coworker!.id)!.relationship > coworker!.relationship);
});

test('multi-year callback storyFlags trigger chained sequel event', () => {
  let life = createNewLife(baseConfig, () => 0.5);
  for (let i = 0; i < 20; i++) life = ageUpOneYear(life, () => 0.95).life;
  const opener = LIFE_EVENTS.find((e) => e.id === 'chain_rain_stranger')!;
  const sequel = LIFE_EVENTS.find((e) => e.id === 'chain_stranger_returns')!;

  const helped = resolveEventChoice(life, opener, 'help_stranger');
  assert.equal(helped.life.storyFlags.helped_stranger, true);
  assert.equal(sequel.requiredStoryFlag, 'helped_stranger');
  assert.equal(Boolean(helped.life.storyFlags[sequel.requiredStoryFlag!]), true);
});

test('Mutant at birth awakens Sanity meter, hits 0% Insane, and claims World Destroyer ribbon', () => {
  let life = createNewLife({ ...baseConfig, isMutant: true }, () => 0.5);
  assert.equal(life.isMutant, true);
  assert.equal(life.sanity, 100);
  assert.equal(life.isInsane, false);

  // Age to adulthood & drain sanity via mutant powers across years
  for (let i = 0; i < 18; i++) life = ageUpOneYear(life, () => 0.95).life;

  // Use telekinesis (-24), mindControl (-26), darkBlast (-32) -> -82 sanity
  life = performMutantAction(life, 'telekinesis', () => 0.5).life;
  life = performMutantAction(life, 'mindControl', () => 0.5).life;
  life = performMutantAction(life, 'darkBlast', () => 0.5).life;
  assert.ok(life.sanity <= 30);

  // Age 1 year to recharge powers & trigger darkBlast again to reach 0% Sanity
  life = ageUpOneYear(life, () => 0.95).life;
  life = performMutantAction(life, 'darkBlast', () => 0.5).life;
  assert.equal(life.sanity, 0);
  assert.equal(life.isInsane, true);

  // Destroy Humanity is strictly locked below 8.4B Power
  const blockedBoom = destroyTheWorld(life);
  assert.equal(blockedBoom.life.alive, true);
  assert.equal(blockedBoom.life.worldDestroyed, false);

  // Surpass 8.4B Power -> unlocks Apotheosis choice & Leave in Ashes awards worldDestroyer ribbon
  life = {
    ...life,
    mutant: {
      ...life.mutant!,
      awakened: true,
      awakenedAtAge: life.mutant?.awakenedAtAge ?? 13,
      militaryWavesDefeated: 2,
      power: HUMANITY_POWER_THRESHOLD + 1,
    },
  };
  const boom = destroyTheWorld(life);
  assert.equal(boom.life.alive, true);
  assert.equal(boom.life.mutant?.pendingApotheosis, true);
  const ended = concludeAsWorldEnder(boom.life);
  assert.equal(ended.life.alive, false);
  assert.equal(ended.life.worldDestroyed, true);
  const tomb = createTombstone(ended.life);
  assert.equal(tomb.ribbonId, 'worldDestroyer');
});

test('Nepo Baby 6-tier ranks assign patron officialTitle and exact tax-siphon USD bounds', () => {
  for (const rank of NEPO_RANKS) {
    let life = createNewLife(
      { ...baseConfig, isNepoBaby: true, nepoRank: rank.id },
      () => 0.1
    );
    assert.equal(life.nepo?.isNepoBaby, true);
    assert.equal(life.nepo?.rankId, rank.id);
    assert.equal(life.nepo?.protectionActive, true);

    const patron = life.relationships.find((p) => p.id === life.nepo?.patronParentId);
    assert.ok(patron?.officialTitle);
    assert.equal(patron?.officialTitle?.en, rank.officialTitle.en);
    assert.ok((patron?.netWorth ?? 0) >= rank.parentNetWorthUsd);

    // Blocked under age 16
    const blockedYoung = siphonTaxFunds(life, 'skim', () => 0.5);
    assert.equal(blockedYoung.life.nepo?.totalSiphonedUsd, 0);

    // Age to 16 -> unlocks siphoning
    for (let i = 0; i < 16; i++) life = ageUpOneYear(life, () => 0.95).life;

    const minRange = getSiphonRangeForMode(rank.id, 'skim');
    const lootRange = getSiphonRangeForMode(rank.id, 'loot');

    const skimRes = siphonTaxFunds(life, 'skim', () => 0.0);
    assert.equal(skimRes.life.nepo?.totalSiphonedUsd, minRange.minUsd);
    assert.ok(skimRes.life.karma < life.karma);
    assert.equal(skimRes.life.nepo?.auditHeat, 12);

    const lootRes = siphonTaxFunds(skimRes.life, 'loot', () => 0.999999999999);
    assert.equal(
      lootRes.life.nepo?.totalSiphonedUsd,
      minRange.minUsd + lootRange.maxUsd
    );
    assert.equal(lootRes.life.nepo?.yearlySiphonsUsed, MAX_YEARLY_NEPO_SIPHONS);

    // 3rd siphon in same year blocked
    const thirdBlocked = siphonTaxFunds(lootRes.life, 'skim', () => 0.5);
    assert.equal(thirdBlocked.life.nepo?.yearlySiphonsUsed, MAX_YEARLY_NEPO_SIPHONS);
  }
});

test('Nepo perks (Rig Fast-Track, Bail Out, Cover Tracks), patron retirement, raid nepoEffects, and corruptNepo ribbon', () => {
  // Poor stats & no degree, yet Nepo PM rank parachutes into Politics Vice President
  let life = createNewLife(
    {
      ...baseConfig,
      familyBackground: 'poor',
      isNepoBaby: true,
      nepoRank: 'pm',
      stats: { happiness: 60, health: 80, smarts: 12, looks: 15 },
    },
    () => 0.1
  );
  for (let i = 0; i < 18; i++) life = ageUpOneYear(life, () => 0.95).life;

  const rigged = rigCareerFastTrack(life, 'politics');
  life = rigged.life;
  assert.ok(life.career !== null);
  assert.equal(life.career?.trackId, 'politics');
  assert.equal(life.career?.levelIndex, 4);

  // Siphon massively at PM rank ($100M - $500M) then cover tracks
  life = siphonTaxFunds(life, 'loot', () => 0.5).life;
  assert.ok((life.nepo?.totalSiphonedUsd ?? 0) >= 250_000_000);
  const heatBeforeCover = life.nepo!.auditHeat;
  life = coverAuditTracks(life).life;
  assert.equal(life.nepo!.auditHeat, Math.max(0, heatBeforeCover - 25));

  // Commit crime -> Courtroom Trial -> conviction -> Bail Out frees immediately
  life = performActivity(life, 'corporateFraud', () => 0.99).life;
  assert.ok(life.pendingTrial !== null);
  life = resolveCourtroomTrial(life, 'public_defender', () => 0.99).life;
  assert.ok(life.prisonYearsLeft > 0);
  life = bailOutCrimes(life).life;
  assert.equal(life.prisonYearsLeft, 0);
  assert.equal(life.crimesCommitted, 0);

  // Anti-Corruption Raid fleeCountry choice relocates abroad and revokes protection
  const raidEvent = LIFE_EVENTS.find((e) => e.id === 'nepo_anti_corruption_raid')!;
  const beforeCash = life.cash;
  const fled = resolveEventChoice(life, raidEvent, 'nepo_flee_abroad', () => 0.5);
  life = fled.life;
  assert.notEqual(life.countryCode, 'VN');
  assert.ok(life.cash > 100_000_000 && life.cash < beforeCash);
  assert.equal(life.nepo?.protectionActive, false);

  // Patron retirement test on fresh life
  let retireLife = createNewLife(
    { ...baseConfig, isNepoBaby: true, nepoRank: 'province' },
    () => 0.9 // patron age starts ~35
  );
  let agedCount = 0;
  while (retireLife.nepo?.protectionActive && agedCount < 45) {
    if (retireLife.age === 18 && !retireLife.housing?.activeRentalTierId) {
      retireLife = rentHousingTier({ ...retireLife, cash: Math.max(retireLife.cash, 500_000) }, 'shared_room').life;
    }
    retireLife = ageUpOneYear(retireLife, () => 0.95).life;
    agedCount++;
  }
  assert.equal(retireLife.nepo?.protectionActive, false);

  // Death with massive siphoned wealth awards Secret Corrupt Nepo Tycoon ribbon
  life = applyStatDelta(life, { health: -100 }).next;
  const dead = ageUpOneYear(life, () => 0.5);
  assert.equal(dead.died, true);
  const tomb = createTombstone(dead.life);
  assert.equal(tomb.ribbonId, 'corruptNepo');
});

function buildPerfectAnswers(subjects: ExamSubject[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const subj of subjects) {
    for (const q of subj.questions) {
      map[q.id] = q.correctIndex;
    }
  }
  return map;
}

test('126 real universities (including 5 Police Academies) span all 5 countries with authentic tiers', () => {
  assert.equal(UNIVERSITIES.length, 126);
  assert.equal(getUniversitiesByCountry('VN').length, 33);
  assert.equal(getUniversitiesByCountry('US').length, 26);
  assert.equal(getUniversitiesByCountry('KR').length, 23);
  assert.equal(getUniversitiesByCountry('JP').length, 23);
  assert.equal(getUniversitiesByCountry('UK').length, 21);
  assert.equal(UNIVERSITIES.filter((u) => u.isPoliceAcademy).length, 5);

  const ids = new Set(UNIVERSITIES.map((u) => u.id));
  assert.equal(ids.size, UNIVERSITIES.length);

  for (const u of UNIVERSITIES) {
    assert.ok(u.name.en.length > 0 && u.name.vi.length > 0);
    assert.ok(u.tier === 'low' || u.tier === 'mid' || u.tier === 'high');
    assert.ok(u.annualTuitionUsd >= 0);
    if (u.countryCode === 'US' || u.countryCode === 'UK' || u.countryCode === 'JP') {
      assert.ok(u.intlMultiplier >= 1.5 && u.intlMultiplier <= 2.5);
    }
  }

  // International tuition multiplier applies when applicant home country !== university country
  const oxford = getUniversityById('uk_oxford')!;
  const domesticUk = getUniversityAnnualTuitionUsd(oxford, 'UK');
  const intlFromVn = getUniversityAnnualTuitionUsd(oxford, 'VN');
  assert.equal(intlFromVn, Math.round(domesticUk * oxford.intlMultiplier));
});

test('all 5 entrance exams, extracurriculars, merit scholarship 60/40 formula, and study abroad visa work', () => {
  let life = createNewLife(
    {
      ...baseConfig,
      countryCode: 'VN',
      familyBackground: 'poor',
      stats: { happiness: 80, health: 85, smarts: 95, looks: 70 },
    },
    () => 0.9
  );
  // Age to 12 (Middle School + extracurriculars open)
  for (let i = 0; i < 12; i++) life = ageUpOneYear(life, () => 0.95).life;
  assert.equal(life.education.stage, 'high_school');

  // Study harder boosts middleSchoolGpa, extracurriculars cap at 2/year
  const startMidGpa = life.education.middleSchoolGpa;
  life = performSchoolAction(life, 'studyHarder', () => 0.5).life;
  assert.ok((life.education.middleSchoolGpa ?? 0) > (startMidGpa ?? 0));

  life = performExtracurricular(life, 'olympiad').life;
  life = performExtracurricular(life, 'robotics').life;
  const scoreAfterTwo = life.education.extracurricularScore;
  assert.ok(scoreAfterTwo >= 25, `Expected extracurricular score >= 25, got ${scoreAfterTwo}`);
  // 3rd extracurricular in same year blocked
  const blockedExtra = performExtracurricular(life, 'council');
  assert.equal(blockedExtra.life.education.extracurricularScore, scoreAfterTwo);

  // Age across 13..18 doing extracurriculars + studyHarder to build 4.0 GPA & 100% Merit Scholarship
  for (let age = 12; age < 18; age++) {
    life = ageUpOneYear(life, () => 0.95).life;
    life = performSchoolAction(life, 'studyHarder', () => 0.5).life;
    life = performExtracurricular(life, 'olympiad').life;
    life = performExtracurricular(life, 'robotics').life;
  }
  assert.equal(life.age, 18);
  assert.ok(life.education.extracurricularScore >= 90);
  const meritPct = calculateMeritScholarshipPct(life.education);
  assert.ok(meritPct >= 80, `Expected high merit scholarship >= 80%, got ${meritPct}`);

  // Test all 5 entrance exams via submitEntranceExam / evaluateEntranceExam
  const vnAnswers = buildPerfectAnswers([...VN_MANDATORY_SUBJECTS, ...VN_ELECTIVE_SUBJECTS.slice(0, 2)]);
  life = submitEntranceExam(life, {
    countryCode: 'VN',
    vnCombinationId: 'A00',
    vnElectives: ['physics', 'chemistry'],
    answers: vnAnswers,
  }).life;
  assert.equal(life.education.entranceExamsByCountry.VN?.primaryScore, 30);

  const usExam = evaluateEntranceExam(life, {
    countryCode: 'US',
    answers: buildPerfectAnswers(US_SAT_SUBJECTS),
  });
  assert.ok(usExam.primaryScore >= 1480);

  const krExam = evaluateEntranceExam(life, {
    countryCode: 'KR',
    answers: buildPerfectAnswers(KR_SUNEUNG_SUBJECTS),
  });
  assert.ok(krExam.primaryScore >= 370);

  const jpExam = evaluateEntranceExam(life, {
    countryCode: 'JP',
    answers: buildPerfectAnswers(JP_KYOTSU_SUBJECTS),
  });
  assert.ok(jpExam.primaryScore >= 850);

  const ukChosen: [string, string, string] = ['alevel_math', 'alevel_physics', 'alevel_cs'];
  const ukExam = evaluateEntranceExam(life, {
    countryCode: 'UK',
    ukSubjects: ukChosen,
    answers: buildPerfectAnswers(UK_ALEVEL_SUBJECTS.filter((s) => ukChosen.includes(s.id))),
  });
  assert.equal(ukExam.primaryScore, 168);

  // Open-access US Community College needs no SAT when HS GPA >= 1.5
  const usCommunity = getUniversityById('us_community')!;
  assert.equal(checkUniversityAdmission(usCommunity, undefined, 2.0).eligible, true);

  // Sit US SAT and Study Abroad at MIT with Merit Scholarship discount
  life = submitEntranceExam(life, {
    countryCode: 'US',
    answers: buildPerfectAnswers(US_SAT_SUBJECTS),
  }).life;
  const mit = getUniversityById('us_mit')!;
  const cost = computeUniversityEnrollmentCost(life, mit, true);
  assert.ok(cost.isStudyAbroad);
  assert.ok(cost.net4YrUsd < cost.grossAnnualUsd * 4);

  life = applyStatDelta(life, { cash: cost.net4YrUsd + 5000 }).next;
  life = enrollInUniversity(life, 'cs', 'scholarship', {
    universityId: 'us_mit',
    useMeritScholarship: true,
  }).life;
  assert.equal(life.countryCode, 'US');
  assert.equal(life.education.universityId, 'us_mit');
  assert.equal(life.education.universityTier, 'high');
  assert.equal(life.education.isStudyAbroad, true);

  // Graduate after 4 years -> triggers postGradVisaPending -> return home restores VN
  for (let y = 0; y < 4; y++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.education.hasDegree, true);
  assert.equal(life.education.postGradVisaPending, true);

  life = resolvePostGradVisa(life, 'return').life;
  assert.equal(life.countryCode, 'VN');
  assert.equal(life.education.postGradVisaPending, false);
  assert.equal(life.education.hasDegree, true);
});

test('diploma tier + graduation GPA bands control exact hiring odds and High-Tier career bonuses', () => {
  assert.equal(getDiplomaHireProfile('low', 2.1).hireChance, 0.05);
  assert.equal(getDiplomaHireProfile('low', 3.0).hireChance, 0.25);
  assert.equal(getDiplomaHireProfile('low', 3.7).hireChance, 0.5);

  assert.equal(getDiplomaHireProfile('mid', 2.1).hireChance, 0.25);
  assert.equal(getDiplomaHireProfile('mid', 3.0).hireChance, 0.5);
  assert.equal(getDiplomaHireProfile('mid', 3.7).hireChance, 0.75);

  assert.equal(getDiplomaHireProfile('high', 2.1).hireChance, 0.6);
  assert.equal(getDiplomaHireProfile('high', 3.0).hireChance, 0.85);
  const eliteProfile = getDiplomaHireProfile('high', 3.8);
  assert.equal(eliteProfile.hireChance, 1.0);
  assert.equal(eliteProfile.salaryBoostPct, 0.2);
  assert.equal(eliteProfile.signingBonusMultiplier, 0.15);
  assert.equal(eliteProfile.fasterPromotionTenureReduction, 1);

  const softwareTrack = CAREER_TRACKS.find((t) => t.id === 'software')!;
  let grad = createNewLife(
    { ...baseConfig, countryCode: 'US', familyBackground: 'average', stats: { happiness: 80, health: 80, smarts: 90, looks: 70 } },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) grad = ageUpOneYear(grad, () => 0.95).life;
  grad = rentHousingTier({ ...grad, cash: Math.max(grad.cash, 200_000) }, 'shared_room').life;
  for (let i = 18; i < 22; i++) grad = ageUpOneYear(grad, () => 0.95).life;

  // Low-tier Bad GPA -> strictly 5% hire chance
  const lowBadGrad: LifeState = {
    ...grad,
    education: { ...grad.education, hasDegree: true, degreeMajor: 'cs', universityTier: 'low', uniGraduationGpa: 2.1 },
  };
  assert.equal(getJobInterviewChance(lowBadGrad, softwareTrack), 0.05);

  // Mid-tier Average GPA -> strictly 50% hire chance
  const midAvgGrad: LifeState = {
    ...grad,
    education: { ...grad.education, hasDegree: true, degreeMajor: 'cs', universityTier: 'mid', uniGraduationGpa: 3.1 },
  };
  assert.equal(getJobInterviewChance(midAvgGrad, softwareTrack), 0.5);

  // High-tier Good GPA -> 100% hire chance, +20% starting salary boost, signing bonus, and -1 yr early-career tenure
  const highGoodGrad: LifeState = {
    ...grad,
    education: { ...grad.education, hasDegree: true, degreeMajor: 'cs', universityTier: 'high', uniGraduationGpa: 3.8 },
  };
  assert.equal(getJobInterviewChance(highGoodGrad, softwareTrack), 1.0);

  const midApplied = applyForCareerTrack(midAvgGrad, 'software', () => 0.2).life;
  const highApplied = applyForCareerTrack(highGoodGrad, 'software', () => 0.2).life;
  assert.ok(highApplied.career !== null && midApplied.career !== null);
  assert.equal(highApplied.career!.salary, Math.round(midApplied.career!.salary * 1.2));
  assert.ok(highApplied.cash > highGoodGrad.cash); // signing bonus granted
  assert.ok(
    getPromotionRequirements(highApplied).requiredTenure <
      getPromotionRequirements(midApplied).requiredTenure
  );
});

test('fixed national entrance exam formulas score strictly from answers without GPA/Smarts bias', () => {
  const dummyLowLife = createNewLife(
    { ...baseConfig, countryCode: 'VN', stats: { happiness: 50, health: 50, smarts: 10, looks: 50 } },
    () => 0.5
  );

  // VN A00 (Math + Physics + Chemistry): only Math & Physics answered cleanly (10 + 10 = 20), Literature answered (10) MUST NOT count toward A00!
  const mathOnly = buildPerfectAnswers([VN_MANDATORY_SUBJECTS[0]]);
  const litOnly = buildPerfectAnswers([VN_MANDATORY_SUBJECTS[1]]);
  const physOnly = buildPerfectAnswers([VN_ELECTIVE_SUBJECTS.find((s) => s.id === 'physics')!]);
  const vnResult = evaluateEntranceExam(dummyLowLife, {
    countryCode: 'VN',
    vnCombinationId: 'A00',
    vnElectives: ['physics', 'chemistry'],
    answers: { ...mathOnly, ...litOnly, ...physOnly },
  });
  assert.equal(vnResult.primaryScore, 20);

  // US SAT (10 questions: 5 RW + 5 Math): 200 base + accuracy (max 400) + Smarts/GPA readiness (max 200) per section
  assert.equal(US_SAT_SUBJECTS[0].questions.length, 5);
  assert.equal(US_SAT_SUBJECTS[1].questions.length, 5);
  const usVerbalOnly = buildPerfectAnswers([US_SAT_SUBJECTS[0]]);
  const usResult = evaluateEntranceExam(dummyLowLife, {
    countryCode: 'US',
    answers: usVerbalOnly,
  });
  // dummyLowLife has smarts=10, hsGpa=2.8 -> readiness = round((0.1*0.5 + 0.7*0.5)*200) = 80 -> RW=680? Wait let's check exact range
  assert.ok(usResult.primaryScore >= 900 && usResult.primaryScore <= 1100);
  const maxSatLife: LifeState = {
    ...dummyLowLife,
    stats: { ...dummyLowLife.stats, smarts: 100 },
    education: { ...dummyLowLife.education, highSchoolGpa: 4.0 },
  };
  const perfectSat = evaluateEntranceExam(maxSatLife, {
    countryCode: 'US',
    answers: buildPerfectAnswers(US_SAT_SUBJECTS),
  });
  assert.equal(perfectSat.primaryScore, 1600);

  // KR Suneung: strictly raw * 10 across 4 subjects (zero answers => 0, no GPA boost!)
  const krZero = evaluateEntranceExam(dummyLowLife, { countryCode: 'KR', answers: {} });
  assert.equal(krZero.primaryScore, 0);
  const krHalf = evaluateEntranceExam(dummyLowLife, {
    countryCode: 'KR',
    answers: buildPerfectAnswers([KR_SUNEUNG_SUBJECTS[0], KR_SUNEUNG_SUBJECTS[1]]),
  });
  assert.equal(krHalf.primaryScore, 200);

  // JP Kyotsu: 0 answers => 0; Science & Social (last subject) is /300 while other 3 are /200 each
  const jpZero = evaluateEntranceExam(dummyLowLife, { countryCode: 'JP', answers: {} });
  assert.equal(jpZero.primaryScore, 0);
  const jpSciOnly = evaluateEntranceExam(dummyLowLife, {
    countryCode: 'JP',
    answers: buildPerfectAnswers([JP_KYOTSU_SUBJECTS[3]]),
  });
  assert.equal(jpSciOnly.primaryScore, 300);
});

test('all 8 majors exist and gate specialized career ladders cleanly', () => {
  assert.equal(MAJORS.length, 8);
  const requiredTracks = ['semiconductor_eng', 'biotech', 'professor', 'judge', 'cybersecurity', 'architect'];
  for (const id of requiredTracks) {
    assert.ok(CAREER_TRACKS.some((t) => t.id === id), `Missing career track ${id}`);
  }

  let life = createNewLife(
    { ...baseConfig, countryCode: 'US', stats: { happiness: 80, health: 80, smarts: 95, looks: 70 } },
    () => 0.5
  );
  for (let i = 0; i < 18; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = rentHousingTier({ ...life, cash: Math.max(life.cash, 200_000) }, 'shared_room').life;
  for (let i = 18; i < 22; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = {
    ...life,
    education: { ...life.education, hasDegree: true, degreeMajor: 'engineering', universityTier: 'high', uniGraduationGpa: 3.8 },
  };
  const wrongMajor = applyForCareerTrack(life, 'biotech', () => 0.1);
  assert.equal(wrongMajor.life.career, null);
  const rightMajor = applyForCareerTrack(life, 'semiconductor_eng', () => 0.1);
  assert.equal(rightMajor.life.career?.trackId, 'semiconductor_eng');
});

test('Multi-Generation Legacy transfers wealth, Elite/Nepo influence, and increments generationNumber', () => {
  let parent = createNewLife({ ...baseConfig, familyBackground: 'elite', isNepoBaby: true, nepoRank: 'national' }, () => 0.5);
  for (let i = 0; i < 24; i++) parent = ageUpOneYear(parent, () => 0.95).life;
  parent = {
    ...parent,
    cash: 20_000_000,
    relationships: [
      ...parent.relationships,
      { id: 'child_heir', name: 'Heir Nguyễn', role: 'child', gender: 'female', age: 20, relationship: 90, alive: true },
    ],
  };
  const heir = continueAsChild(parent, 'child_heir', () => 0.5)!;
  assert.ok(heir !== null);
  assert.equal(heir.generationNumber, 2);
  assert.equal(heir.familyBackground, 'elite');
  assert.ok(heir.cash >= 16_000_000);
  assert.equal(heir.nepo?.isNepoBaby, true);
});

test('5 investments, macro cycles, and Executive Insider Trading with SEC freeze', () => {
  let exec = createNewLife({ ...baseConfig, countryCode: 'US', isNepoBaby: true, nepoRank: 'province' }, () => 0.5);
  for (let i = 0; i < 22; i++) exec = ageUpOneYear(exec, () => 0.95).life;
  exec = { ...exec, cash: 500_000 };
  assert.equal(exec.investments.length, 5);
  assert.equal(canExecuteInsiderTrade(exec), true);

  exec = investMoney(exec, 'gold', 10000).life;
  exec = investMoney(exec, 'bluechip', 10000).life;
  assert.equal(exec.investments.find((i) => i.id === 'gold')?.balance, 10000);
  assert.equal(exec.investments.find((i) => i.id === 'bluechip')?.balance, 10000);

  // Successful insider trade
  const winInsider = executeInsiderTrade(exec, () => 0.9);
  assert.ok(winInsider.life.cash > exec.cash);

  // Caught insider trade freezes brokerage
  const bustInsider = executeInsiderTrade(exec, () => 0.01);
  assert.equal(bustInsider.life.insiderFreezeYears, 3);
  const blockedWithdraw = withdrawInvestment(bustInsider.life, 'bluechip');
  assert.equal(blockedWithdraw.tone, 'negative');
});

test('Organized Crime Syndicate and Money Laundering via Real Estate', () => {
  let mob = createNewLife({ ...baseConfig, countryCode: 'JP' }, () => 0.5);
  for (let i = 0; i < 20; i++) mob = ageUpOneYear(mob, () => 0.95).life;
  mob = { ...mob, cash: 200_000 };

  mob = joinCrimeSyndicate(mob).life;
  assert.ok(mob.syndicate !== null);
  assert.ok(mob.syndicate!.clanName.en.includes('Yakuza'));

  mob = performSyndicateAction(mob, 'smuggle', () => 0.9).life;
  assert.ok(mob.dirtyCashUsd > 0);

  // Cannot launder without Real Estate or Company
  const noChannel = launderDirtyCash(mob, () => 0.9);
  assert.equal(noChannel.tone, 'negative');

  // Buy Real Estate then launder cleanly
  mob = buyAsset(mob, 'studio_apt').life;
  const preCash = mob.cash;
  const laundered = launderDirtyCash(mob, () => 0.9);
  assert.ok(laundered.life.cash > preCash);
  assert.ok(laundered.life.dirtyCashUsd < mob.dirtyCashUsd);
});

test('Fame system: Idol career, World Tour, Brand Equity in netWorth, and superstar ribbon', () => {
  let star = createNewLife(
    { ...baseConfig, countryCode: 'KR', stats: { happiness: 80, health: 80, smarts: 70, looks: 90 } },
    () => 0.5
  );
  for (let i = 0; i < 19; i++) star = ageUpOneYear(star, () => 0.95).life;
  star = applyForCareerTrack(star, 'idol', () => 0.05).life;
  assert.equal(star.career?.trackId, 'idol');
  assert.ok(star.fame.level >= 8);

  star = { ...star, fame: { ...star.fame, level: 50 }, cash: 300_000 };
  star = performFameAction(star, 'worldTour', () => 0.5).life;
  assert.equal(star.fame.toursCompleted, 1);

  star = performFameAction(star, 'launchBrand', () => 0.5).life;
  assert.equal(star.fame.hasBrand, true);
  assert.ok(computeNetWorth(star) > star.cash);
  const tomb = createTombstone({ ...star, fame: { ...star.fame, level: 85 } });
  assert.equal(tomb.ribbonId, 'superstar');
});

test('Country Martial Arts defense bonus & Billionaire Longevity extends life past 120', () => {
  assert.equal(getMartialArtsSpecForCountry('VN').styleId, 'vovinam');
  assert.equal(getMartialArtsSpecForCountry('KR').styleId, 'taekwondo');
  assert.equal(getMartialArtsSpecForCountry('JP').styleId, 'karate');
  assert.equal(getMartialArtsSpecForCountry('UK').styleId, 'boxing');
  assert.equal(getMartialArtsSpecForCountry('US').styleId, 'mma');

  let fighter = createNewLife({ ...baseConfig, countryCode: 'VN' }, () => 0.5);
  for (let i = 0; i < 10; i++) fighter = ageUpOneYear(fighter, () => 0.95).life;
  fighter = { ...fighter, cash: 500_000_000 };
  fighter = trainMartialArts(fighter).life;
  // Martial arts training no longer grants Defense (replaced with Max HP & ATK training)
  assert.equal(getMartialArtsDefenseBonus(fighter), 0);
  fighter = { ...fighter, actedThisYear: {} };
  fighter = trainMartialArts(fighter).life;
  const tourney = competeMartialArtsTournament(fighter, () => 0.1);
  assert.equal(tourney.life.martialArts?.tournamentsWon, 1);

  // Billionaire Longevity Biohacking extends lifespan past 120
  let bio = applyLongevityBiohacking(tourney.life).life;
  assert.equal(bio.longevityBonusYears, 12);
  bio = { ...bio, age: 118, stats: { ...bio.stats, health: 95 } };
  const age119 = ageUpOneYear(bio, () => 0.99);
  assert.equal(age119.died, false);
  const age120 = ageUpOneYear(age119.life, () => 0.99);
  assert.equal(age120.died, false);
  assert.equal(age120.life.age, 120);
});

test('Dynamic Rivals emerge across life stages and respond to sabotage/peace', () => {
  let life = createNewLife({ ...baseConfig, countryCode: 'US' }, () => 0.5);
  for (let i = 0; i < 14; i++) life = ageUpOneYear(life, () => 0.3).life;
  assert.ok(life.rivals.length >= 1);
  const rivalId = life.rivals[0].id;
  const sab = interactWithRival(life, rivalId, 'sabotage', () => 0.1);
  assert.ok(sab.life.rivals[0].powerScore < life.rivals[0].powerScore);
});

// ==================== UNIFIED 9-PART EXPANSION TESTS ====================

test('12 Side Gigs (5 low-barrier + 7 skill-based) & 5-outcome pools work cleanly without runtime crashes', () => {
  assert.equal(PART_TIME_GIGS.length, 12);
  assert.equal(PART_TIME_GIGS.filter((g) => g.tier === 'low').length, 5);
  assert.equal(PART_TIME_GIGS.filter((g) => g.tier === 'skill').length, 7);

  for (const [poolId, outcomes] of Object.entries(ACTION_OUTCOME_POOLS)) {
    assert.equal(outcomes.length, 5, `Pool ${poolId} must have 5 weighted outcomes`);
    for (const o of outcomes) {
      assert.ok(o.text.en.length > 0 && o.text.vi.length > 0);
      assert.ok(o.delta && typeof o.delta === 'object');
    }
  }

  let student = createNewLife(
    { ...baseConfig, stats: { happiness: 70, health: 80, smarts: 85, looks: 75 } },
    () => 0.5
  );
  for (let i = 0; i < 6; i++) student = ageUpOneYear(student, () => 0.95).life;
  const s1 = performSchoolAction(student, 'studyHarder', () => 0.3);
  assert.ok(s1.message.en.length > 0 && s1.message.vi.length > 0);
  const s2 = performSchoolAction(s1.life, 'libraryCram', () => 0.6);
  assert.ok(s2.message.en.length > 0);

  let adult = student;
  for (let i = 6; i < 19; i++) adult = ageUpOneYear(adult, () => 0.95).life;
  const startCash = adult.cash;
  const g1 = workSideGigShift(adult, 'delivery', () => 0.2);
  assert.ok(g1.life.cash > startCash);
  const g2 = workSideGigShift(g1.life, 'barista', () => 0.2);
  const cashAfter2 = g2.life.cash;
  assert.ok(cashAfter2 > g1.life.cash);
  const g3Blocked = workSideGigShift(g2.life, 'tutor', () => 0.2);
  assert.equal(g3Blocked.life.cash, cashAfter2);
  assert.equal(MAX_YEARLY_SIDE_GIG_SHIFTS, 2);
});

test('Military Service -> Military Officer 12-rank ladder, Trung tá Command Puzzle bottleneck, Police Academy, & Power Abuse', () => {
  assert.equal(UNIFORMED_RANKS.length, 12);

  let soldier = createNewLife(
    { ...baseConfig, countryCode: 'VN', stats: { happiness: 80, health: 90, smarts: 88, looks: 70 } },
    () => 0.5
  );
  for (let i = 0; i < 18; i++) soldier = ageUpOneYear(soldier, () => 0.95).life;

  const earlyJoin = joinUniformedCareer(soldier, 'military');
  assert.equal(earlyJoin.life.uniformed, null);

  soldier = enlistMilitaryService(soldier).life;
  assert.equal(soldier.militaryService.status, 'enlisted');
  soldier = {
    ...soldier,
    militaryService: { ...soldier.militaryService, performance: 90 },
  };
  soldier = ageUpOneYear(soldier, () => 0.95).life;
  soldier = ageUpOneYear(soldier, () => 0.95).life;
  assert.equal(soldier.militaryService.status, 'completed');

  soldier = joinUniformedCareer(soldier, 'military').life;
  assert.ok(soldier.uniformed !== null);
  assert.equal(soldier.uniformed!.branch, 'military');
  assert.equal(soldier.uniformed!.rankIndex, 0);

  const dutyRes = performUniformedAction(soldier, 'duty', () => 0.5);
  assert.ok(dutyRes.life.uniformed!.approval >= soldier.uniformed!.approval);
  const drillRes = performUniformedAction(dutyRes.life, 'drill', () => 0.5);
  assert.ok(drillRes.life.uniformed!.approval >= dutyRes.life.uniformed!.approval);

  let ltCol: LifeState = {
    ...drillRes.life,
    nepo: null,
    uniformed: {
      ...drillRes.life.uniformed!,
      rankIndex: 5,
      yearsInRank: 5,
      approval: 100,
      commendationMedals: 0,
      commandPuzzlePassed: false,
    },
  };
  const blockedPromo = requestUniformedPromotion(ltCol);
  assert.equal(blockedPromo.life.uniformed!.rankIndex, 5);

  ltCol = completeCommandPuzzle(ltCol, true).life;
  assert.equal(ltCol.uniformed!.commandPuzzlePassed, true);
  const passedPromo = requestUniformedPromotion(ltCol);
  assert.equal(passedPromo.life.uniformed!.rankIndex, 6);

  const preAbuseCash = passedPromo.life.cash;
  const abused = performUniformedPowerAbuse(
    passedPromo.life,
    POWER_ABUSE_OPERATIONS[0].id,
    () => 0.5
  );
  assert.ok(abused.life.cash > preAbuseCash);
  assert.ok(abused.life.uniformed!.inspectionHeat > 0);
  const cleansed = cleanseInspectionHeat(abused.life);
  assert.ok(cleansed.life.uniformed!.inspectionHeat < abused.life.uniformed!.inspectionHeat);

  let cadet = createNewLife(
    { ...baseConfig, countryCode: 'VN', stats: { happiness: 80, health: 90, smarts: 92, looks: 75 } },
    () => 0.5
  );
  for (let i = 0; i < 18; i++) cadet = ageUpOneYear(cadet, () => 0.95).life;
  assert.equal(joinUniformedCareer(cadet, 'police').life.uniformed, null);
  cadet = { ...cadet, education: { ...cadet.education, hasDegree: true, graduatedPoliceAcademy: true } };
  const policeRes = joinUniformedCareer(cadet, 'police');
  assert.equal(policeRes.life.uniformed?.branch, 'police');
});

test('Mutant Overhaul: Soul Consumption, 12+ Real Cities, 4 Military Waves, 6 Mutant Gigs, 22+ Events & Turn-Based Combat', () => {
  assert.ok(DESTRUCTIBLE_CITIES.length >= 12);
  assert.equal(MILITARY_WAVES.length, 4);
  assert.equal(MUTANT_SIDE_GIGS.length, 6);
  assert.ok(MUTANT_ANNUAL_EVENTS.length >= 22);

  let mutant = createNewLife(
    { ...baseConfig, isMutant: true, mutantArchetype: 'soul_reaper' },
    () => 0.5
  );
  assert.equal(mutant.isMutant, true);
  assert.ok(mutant.mutant !== null);
  assert.equal(mutant.mutant!.archetype, 'soul_reaper');
  const startPower = mutant.mutant!.power;

  for (let i = 0; i < 18; i++) mutant = ageUpOneYear(mutant, () => 0.95).life;
  mutant = completeMutantAwakening(mutant, 'soul_reaper').life;

  const soulRes = performSoulConsumption(mutant, SOUL_CONSUMPTION_OPS[0].id, () => 0.5);
  assert.ok(soulRes.life.mutant!.power > startPower);
  assert.ok(soulRes.life.mutant!.threatLevel > mutant.mutant!.threatLevel);
  mutant = soulRes.life;

  const preGigCash = mutant.cash;
  const gigRes = performMutantSideGig(mutant, MUTANT_SIDE_GIGS[0].id, () => 0.2);
  assert.ok(gigRes.life.cash > preGigCash);
  mutant = gigRes.life;

  mutant = {
    ...mutant,
    mutant: { ...mutant.mutant!, power: 2_000_000_000 },
  };
  const cityRes = destroyMutantCity(mutant, 'city_hanoi', () => 0.5);
  assert.ok(cityRes.life.mutant!.destroyedCities.includes('city_hanoi'));
  assert.ok(cityRes.life.mutant!.power > 2_000_000_000);
  mutant = cityRes.life;

  const waveRes = engageMilitaryWave(mutant, 1, () => 0.5);
  assert.equal(waveRes.life.mutant!.militaryWavesDefeated, 1);
  mutant = waveRes.life;

  let combat = startMutantCombat(mutant, 'ai_robot', undefined, () => 0.5);
  assert.equal(combat.resolved, false);
  assert.equal(combat.enemyType, 'ai_robot');

  const moves: Array<'blast' | 'barrier' | 'overdrive' | 'emp'> = ['emp', 'blast', 'overdrive', 'barrier'];
  for (let turn = 0; turn < 15 && !combat.resolved; turn++) {
    const turnOut = executeMutantCombatTurn(mutant, combat, moves[turn % moves.length], () => 0.4);
    mutant = turnOut.life;
    combat = turnOut.combat;
  }
  assert.equal(combat.resolved, true);
  assert.ok(combat.victory === true || combat.victory === false);

  const trapped: LifeState = {
    ...mutant,
    prisonYearsLeft: 2,
    actedThisYear: { ...mutant.actedThisYear, mutantBreakout: true },
    mutant: { ...mutant.mutant!, containmentCaptured: true, containmentYears: 1, power: 500_000_000 },
  };
  const failedAttempt = attemptContainmentBreakout(trapped, () => 0.99);
  assert.equal(failedAttempt.life.mutant!.containmentCaptured, true);
  const breakout = attemptContainmentBreakout(failedAttempt.life, () => 0.01);
  assert.equal(breakout.life.mutant!.containmentCaptured, false);
  assert.equal(breakout.life.prisonYearsLeft, 0);
});

test('Section 7: Courtroom Trial, Contradiction Acquittal, Prison Hub, Escape Fugitive & Record Expungement', () => {
  let life = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 22; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = applyStatDelta(life, { cash: 100_000 }).next;

  // Contradiction Spotter acquittal dismisses trial with clean record
  const trialLife: LifeState = {
    ...life,
    pendingTrial: createPendingTrial(
      { en: 'Tax Evasion', vi: 'Trốn thuế' },
      { en: 'Indicted for offshore wire evasion.', vi: 'Bị truy tố tội trốn thuế.' },
      { severity: 'moderate', violent: false, basePrisonYears: 3, fineUsd: 25_000, source: 'crime' },
      () => 0.1
    ),
  };
  const spotWin = applyContradictionResultToTrial(trialLife, true);
  assert.equal(spotWin.life.pendingTrial, null);
  assert.equal(spotWin.life.prisonYearsLeft, 0);
  assert.equal(spotWin.life.criminalRecord, 'none');

  // Conviction leads to prison + non_violent criminal record
  const convicted = resolveCourtroomTrial(trialLife, 'public_defender', () => 0.99).life;
  assert.ok(convicted.prisonYearsLeft >= 1);
  assert.equal(convicted.criminalRecord, 'non_violent');

  // Interactive Prison Hub actions
  const gangRes = performPrisonAction(convicted, 'join_gang', () => 0.5);
  assert.equal(gangRes.life.prisonState?.inGang, true);
  const gymRes = performPrisonAction(gangRes.life, 'yard_workout', () => 0.5);
  assert.ok(gymRes.life.prisonState!.yardWorkouts >= 1);
  const bribeRes = performPrisonAction(gymRes.life, 'bribe_guards', () => 0.1);
  assert.equal(bribeRes.life.prisonYearsLeft, convicted.prisonYearsLeft - 1);

  // Escape Grid -> Fugitive status
  const escaped = resolvePrisonEscape(bribeRes.life, true).life;
  assert.equal(escaped.prisonYearsLeft, 0);
  assert.equal(escaped.isFugitive, true);

  // Record Expungement ($35K) clears non_violent record
  const released: LifeState = { ...convicted, prisonYearsLeft: 0, cash: 50_000 };
  const expunged = expungeCriminalRecord(released).life;
  assert.equal(expunged.criminalRecord, 'none');
  assert.equal(expunged.cash, 15_000);
});

test('Section 8: Secret Intelligence Agency eligibility, recruitment, ops, promotion & resign', () => {
  let life = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 22; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = {
    ...life,
    stats: { ...life.stats, smarts: 92, health: 90 },
    education: { ...life.education, hasDegree: true, degreeMajor: 'cs', uniGpa: 3.9, uniGraduationGpa: 3.9 },
  };
  assert.equal(isEligibleForIntelligence(life), true);

  let agent = joinIntelligenceAgency(life).life;
  assert.ok(agent.intelligence !== null);
  assert.equal(agent.intelligence!.rankIndex, 0);

  agent = performIntelligenceOp(agent, 'espionage', true, () => 0.1).life;
  assert.ok(agent.intelligence!.missionsCompleted >= 1);

  // Fast-forward years & clearance for promotion
  agent = {
    ...agent,
    intelligence: { ...agent.intelligence!, yearsInAgency: 5, clearanceScore: 95, missionsCompleted: 6 },
  };
  const promoted = promoteIntelligenceRank(agent).life;
  assert.equal(promoted.intelligence!.rankIndex, 1);

  const retired = resignIntelligenceAgency(promoted).life;
  assert.equal(retired.intelligence, null);
});

test('Section 9: Child Grooming, Prenup Marriage/Divorce, and Will & Testament inheritance', () => {
  let life = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 25; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = {
    ...life,
    cash: 1_000_000,
    relationships: [
      ...life.relationships,
      { id: 'partner_1', name: 'Linh Partner', role: 'partner', gender: 'female', age: 25, relationship: 90, alive: true },
      { id: 'child_1', name: 'Minh Heir', role: 'child', gender: 'male', age: 12, relationship: 90, alive: true },
      { id: 'child_2', name: 'An Sibling', role: 'child', gender: 'female', age: 10, relationship: 80, alive: true },
    ],
  };

  // Groom child_1
  let res = performParentingAction(life, 'child_1', 'tutor').life;
  res = performParentingAction(res, 'child_1', 'martial_arts').life;
  res = performParentingAction(res, 'child_1', 'push_track').life;
  const groomedChild = res.relationships.find((r) => r.id === 'child_1')!;
  assert.ok(groomedChild.childStats!.smarts >= 60);
  assert.equal(groomedChild.childStats!.martialArtsLevel, 1);
  assert.equal(groomedChild.childStats!.academicPush, true);

  // Marry WITH prenup -> Divorce protects 50% cash
  const marriedPrenup = marryPartnerWithPrenup(res, 'partner_1', true).life;
  const spouse = marriedPrenup.relationships.find((r) => r.id === 'partner_1')!;
  assert.equal(spouse.role, 'spouse');
  assert.equal(spouse.hasPrenup, true);
  const preDivorceCash = marriedPrenup.cash;
  const divorcedProtected = divorceSpouseWithPrenup(marriedPrenup, 'partner_1').life;
  assert.ok(divorcedProtected.cash >= preDivorceCash - 10_000);

  // Marry WITHOUT prenup -> Divorce splits 50% cash
  const marriedNoPrenup = marryPartnerWithPrenup(res, 'partner_1', false).life;
  const preNoPrenupCash = marriedNoPrenup.cash;
  const divorcedSplit = divorceSpouseWithPrenup(marriedNoPrenup, 'partner_1').life;
  assert.ok(divorcedSplit.cash <= Math.round(preNoPrenupCash * 0.55));

  // Will & Testament single_heir -> continueAsChild inherits childStats & handles sibling lawsuit
  const withWill = updateWillConfig(res, { mode: 'single_heir', chosenHeirId: 'child_1' }).life;
  const deadLife: LifeState = { ...withWill, alive: false };
  const nextGen = continueAsChild(deadLife, 'child_1', () => 0.1)!;
  assert.ok(nextGen !== null);
  assert.ok(nextGen.martialArts !== null && nextGen.martialArts.beltIndex === 1);
  assert.ok(nextGen.logs.some((lg) => lg.text.en.includes('Lawsuit')));
});

test('Section 10, 11, 12: Philanthropy, Lobbying, Megaprojects, Stress/Healthcare & Macro Recession', () => {
  let life = createNewLife(baseConfig, () => 0.9);
  for (let i = 0; i < 30; i++) life = ageUpOneYear(life, () => 0.95).life;
  life = { ...life, cash: 20_000_000_000, stress: 85, stats: { ...life.stats, health: 60 } };

  // Philanthropy
  const donated = donatePhilanthropy(life, 'medical', 5_000_000).life;
  assert.equal(donated.softPower!.totalDonatedUsd, 5_000_000);

  // Lobbying
  const lobbied = performPoliticalLobbying(donated, 'tax_cut').life;
  assert.ok(lobbied.softPower!.lobbyingTaxCutYears > 0);

  // Megaproject ($5B Fusion Reactor) increases Net Worth
  const built = investMegaproject(lobbied, 'fusion_reactor').life;
  assert.ok(built.softPower!.megaprojects.includes('fusion_reactor'));
  assert.ok(computeNetWorth(built) >= 15_000_000_000);

  // Healthcare VIP Center drops stress & restores health
  const healed = visitHealthcareTier(built, 'vip_center', () => 0.5).life;
  assert.ok(healed.stress < built.stress);
  assert.ok(healed.stats.health > built.stats.health);

  // Section 12: Recession gives -35% Real Estate discount
  const recLife: LifeState = { ...healed, marketCycle: 'recession' };
  assert.equal(getRealEstatePriceMultiplier(recLife), 0.65);
  const ticked = tickExpansionYear(recLife, () => 0.01);
  assert.ok(ticked.life.marketCycle !== undefined);
});

test('Section 16: All 6 interactive minigame pure engines behave deterministically', () => {
  // 1. Escape Grid
  let grid = createEscapeGrid('prison');
  assert.equal(grid.status, 'playing');
  grid = stepEscapeGrid(grid, -1, 0);
  assert.equal(grid.player.r, 4);
  assert.equal(grid.turnsLeft, 17);

  // 2. 4-Digit Vault Hack
  const vault = createVaultHack(85, () => 0.5); // secret = [5,5,5,5]
  assert.equal(vault.revealedIndex, 0);
  const fb = evaluateVaultGuess([1, 2, 3, 4], [1, 3, 9, 4]);
  assert.deepEqual(fb, ['exact', 'present', 'absent', 'exact']);
  const solvedVault = submitVaultGuess(vault, vault.secret);
  assert.equal(solvedVault.status, 'won');

  // 3. Martial Arts Timing
  assert.equal(evaluateTimingStrike(50, 1), true);
  assert.equal(evaluateTimingStrike(5, 1), false);

  // 4. Live Ticker Rush Profit
  assert.equal(computeTickerRushProfit(10_000, 0, 100, 125), 2_500);

  // 5. Courtroom Contradiction Spotter
  assert.equal(evaluateContradictionPick('case_wire_time', 'ev_b'), true);
  assert.equal(evaluateContradictionPick('case_wire_time', 'ev_a'), false);

  // 6. Diplomacy Tug-of-War
  let tug = createDiplomacyTug('peace_treaty', () => 0.5);
  tug = playDiplomacyCard(tug, 'card_strategic_leverage', () => 0.5);
  tug = playDiplomacyCard(tug, 'card_calibrated_audit', () => 0.5);
  tug = playDiplomacyCard(tug, 'card_tactical_olive', () => 0.5);
  assert.equal(tug.turnsPlayed, 3);
  assert.ok(tug.status === 'won' || tug.status === 'lost');
});

test('US SAT Verbal 18-question validated pool, varied answers, progressive selection, and 200-800 scoring', () => {
  assert.ok(US_SAT_VERBAL_POOL.length >= 15, 'SAT Verbal pool must contain at least 15 questions');
  const seenCorrect = new Set<number>();
  const seenIds = new Set<string>();

  for (const q of US_SAT_VERBAL_POOL) {
    assert.ok(!seenIds.has(q.id), `Duplicate SAT Verbal id: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(q.passage && q.passage.en.length > 40 && q.passage.vi.length > 40, `Missing passage on ${q.id}`);
    assert.ok(q.prompt.en.length > 10 && q.prompt.vi.length > 10, `Missing prompt on ${q.id}`);
    assert.equal(q.options.length, 4, `Question ${q.id} must have exactly 4 options`);
    const enOpts = new Set(q.options.map((o) => o.en.trim()));
    const viOpts = new Set(q.options.map((o) => o.vi.trim()));
    assert.equal(enOpts.size, 4, `Duplicate EN option in ${q.id}`);
    assert.equal(viOpts.size, 4, `Duplicate VI option in ${q.id}`);
    for (const opt of q.options) {
      assert.ok(opt.en.trim().length > 0 && opt.vi.trim().length > 0);
    }
    assert.ok([0, 1, 2, 3].includes(q.correctIndex), `Invalid correctIndex in ${q.id}`);
    seenCorrect.add(q.correctIndex);
  }
  assert.equal(seenCorrect.size, 4, 'SAT Verbal pool must vary correctIndex across 0, 1, 2, and 3');

  // Progressive selection picks 5 questions covering tiers 1..5 summing to 400 accuracy points
  const picked = selectUsSatVerbalQuestions(() => 0.42);
  assert.equal(picked.length, 5);
  assert.deepEqual(
    picked.map((q) => q.points),
    [100, 90, 80, 70, 60]
  );

  // Scoring evaluates drawn Verbal question IDs accurately up to 1600
  const maxLife: LifeState = {
    ...createNewLife({ ...baseConfig, countryCode: 'US', stats: { happiness: 80, health: 80, smarts: 100, looks: 70 } }, () => 0.5),
    education: { ...createNewLife(baseConfig, () => 0.5).education, highSchoolGpa: 4.0 },
  };
  const perfectAnswers: Record<string, number> = {};
  for (const q of picked) perfectAnswers[q.id] = q.correctIndex;
  for (const q of US_SAT_SUBJECTS[1].questions) perfectAnswers[q.id] = q.correctIndex;
  const fullResult = evaluateEntranceExam(maxLife, { countryCode: 'US', answers: perfectAnswers });
  assert.equal(fullResult.primaryScore, 1600);
  assert.equal(fullResult.subjectBreakdown[0].scoreLabel, '800 / 800');
  assert.equal(fullResult.subjectBreakdown[1].scoreLabel, '800 / 800');

  // Zero answers yields base 200 + readiness (never NaN or > 800)
  const zeroResult = evaluateEntranceExam(maxLife, { countryCode: 'US', answers: {} });
  assert.equal(zeroResult.subjectBreakdown[0].scoreLabel, '400 / 800');
  assert.equal(zeroResult.primaryScore, 800);
});

test('Minigame Auto-Resolve scales win odds for allowed minigames and strictly forbids escape_grid & martial_timing', () => {
  const lowStatLife = createNewLife(
    { ...baseConfig, stats: { happiness: 40, health: 25, smarts: 20, looks: 40 } },
    () => 0.5
  );
  const highStatLife: LifeState = {
    ...createNewLife(
      { ...baseConfig, stats: { happiness: 90, health: 98, smarts: 99, looks: 85 } },
      () => 0.5
    ),
    martialArts: {
      styleId: 'vovinam',
      styleName: { en: 'Vovinam', vi: 'Vovinam' },
      beltIndex: 5,
      tournamentsWon: 4,
    },
  };

  // Strictly forbidden manual-only minigames
  const forbiddenRequests = [
    { kind: 'escape_grid' as const, mode: 'prison' as const },
    { kind: 'escape_grid' as const, mode: 'containment' as const },
    { kind: 'martial_timing' as const, styleName: { en: 'Vovinam', vi: 'Vovinam' } },
  ];
  for (const req of forbiddenRequests) {
    assert.equal(isAutoResolveAllowedForMinigame(req.kind), false);
    assert.equal(getMinigameAutoResolveWinChance(req, highStatLife), 0);
    assert.throws(() => autoResolveMinigame(req, highStatLife, () => 0.01));
  }

  // Remaining 4 repeat minigames still scale by stats
  const allowedRequests = [
    { kind: 'vault_hack' as const, context: 'syndicate_heist' as const, smarts: 90 },
    { kind: 'ticker_rush' as const, context: 'market' as const, stakeUsd: 10_000 },
    { kind: 'courtroom_spotter' as const, caseId: 'case_wire_time' },
    { kind: 'diplomacy_tug' as const, context: 'peace_treaty' as const },
  ];

  for (const req of allowedRequests) {
    assert.equal(isAutoResolveAllowedForMinigame(req.kind), true);
    const lowOdds = getMinigameAutoResolveWinChance(req, lowStatLife);
    const highOdds = getMinigameAutoResolveWinChance(req, highStatLife);
    assert.ok(highOdds > lowOdds, `Expected higher auto-resolve odds for ${req.kind}`);
    const winRes = autoResolveMinigame(req, highStatLife, () => 0.01);
    assert.equal(winRes.kind, req.kind);
    if (winRes.kind === 'ticker_rush') {
      assert.ok(winRes.profitUsd > 0);
    } else {
      assert.equal(winRes.won, true);
    }
    const loseRes = autoResolveMinigame(req, lowStatLife, () => 0.99);
    if (loseRes.kind === 'ticker_rush') {
      assert.ok(loseRes.profitUsd < 0);
    } else {
      assert.equal(loseRes.won, false);
    }
  }
});

test('3 Independent Save Slots, v1->v2 migration, Ribbon Gallery unlock hints, and World News Ticker', () => {
  const life1 = createNewLife({ ...baseConfig, name: 'Slot One Hero' }, () => 0.5);
  const life2 = createNewLife({ ...baseConfig, name: 'Slot Two Tycoon', isMutant: true }, () => 0.5);

  // Legacy v1 save migrates cleanly into Slot 1
  const migrated = normalizeSaveData({
    version: 1,
    language: 'vi',
    currency: 'VND',
    muted: false,
    activeLife: life1,
    graveyard: [createTombstone(life1)],
  });
  assert.equal(migrated.activeSlotIndex, 0);
  assert.equal(migrated.slots[0]?.name, 'Slot One Hero');
  assert.equal(migrated.slots[1], null);
  assert.equal(migrated.slots[2], null);
  assert.ok(migrated.unlockedRibbons.length >= 1);

  // Write Slot 2, switch back to Slot 1 (non-mutant human theme cleanly restored), delete Slot 2
  const withSlot2 = updateSlotInSave(migrated, 1, life2);
  assert.equal(withSlot2.activeSlotIndex, 1);
  assert.equal(withSlot2.activeLife?.isMutant, true);
  assert.equal(withSlot2.slots[0]?.name, 'Slot One Hero');
  assert.equal(withSlot2.slots[1]?.name, 'Slot Two Tycoon');

  const backToSlot1 = switchSaveSlot(withSlot2, 0);
  assert.equal(backToSlot1.activeSlotIndex, 0);
  assert.equal(backToSlot1.activeLife?.name, 'Slot One Hero');
  assert.equal(backToSlot1.activeLife?.isMutant, false);
  assert.equal(backToSlot1.activeLife?.mutant, null);

  const afterDelete = deleteSaveSlot(backToSlot1, 1);
  assert.equal(afterDelete.slots[1], null);
  assert.equal(afterDelete.slots[0]?.name, 'Slot One Hero');

  // All 21 ribbons (including Godhood, Hall of Fame, & World Martial Arts Champion ribbons) have bilingual unlock hints
  assert.equal(RIBBON_ORDER.length, 21);
  for (const id of RIBBON_ORDER) {
    assert.ok(RIBBONS[id].unlockHint.en.length > 10);
    assert.ok(RIBBONS[id].unlockHint.vi.length > 10);
  }

  // World News Ticker reacts to active events & mutant city destruction
  const headlines = buildWorldNewsHeadlines({
    ...life2,
    worldCrisis: { id: 'ai_wave', yearsLeft: 2 },
    mutant: { ...life2.mutant!, destroyedCities: ['city_tokyo'] },
  });
  assert.ok(headlines.length >= 3);
  assert.ok(headlines.some((h) => h.tone === 'breaking'));
  for (const h of headlines) {
    assert.ok(h.tag.en.length > 0 && h.tag.vi.length > 0);
    assert.ok(h.text.en.length > 10 && h.text.vi.length > 10);
  }
});

test('Direct Company Ownership: Found Startup, Buyout Existing Company, and Inject Personal Capital', () => {
  assert.equal(STARTUP_SECTORS.length, 6);
  assert.equal(COMPANIES_FOR_SALE.length, 8);

  let founder = createNewLife(baseConfig, () => 0.5);
  for (let i = 0; i < 20; i++) founder = ageUpOneYear(founder, () => 0.95).life;
  founder = { ...founder, cash: 5_000_000 };

  // 1. Found a Startup ($250K seed) -> 100% Equity Founder & CEO
  const startupRes = foundStartupCompany(founder, {
    companyName: 'Horizon Quantum',
    sectorId: 'ai_software',
    seedInvestmentUsd: 250_000,
  });
  assert.equal(startupRes.tone, 'milestone');
  assert.equal(startupRes.life.cash, 4_750_000);
  assert.equal(startupRes.life.career?.isCeo, true);
  assert.equal(startupRes.life.company?.name.en, 'Horizon Quantum');
  assert.equal(startupRes.life.company?.ceoOwnershipPct, 1.0);
  assert.equal(startupRes.life.company?.cashReserves, 250_000);

  // 2. Inject Personal Cash into a company with < 100% ownership & low Board Approval
  const dilutedCo: LifeState = {
    ...startupRes.life,
    company: {
      ...startupRes.life.company!,
      ceoOwnershipPct: 0.55,
      boardApproval: 50,
      cashReserves: -100_000,
      valuation: 1_000_000,
    },
  };
  const injected = ceoInjectPersonalCapital(dilutedCo, 500_000);
  assert.equal(injected.tone, 'positive');
  assert.equal(injected.life.cash, dilutedCo.cash - 500_000);
  assert.equal(injected.life.company!.cashReserves, 400_000);
  assert.ok(
    injected.life.company!.boardApproval >= 55 && injected.life.company!.boardApproval <= 75,
    'Board Approval boost must be +5% to +25%'
  );
  assert.ok(injected.life.company!.ceoOwnershipPct > 0.55, 'CEO Equity % must increase when < 100%');

  // 3. Buy Out an Existing Company outright -> instant 100% Owner & CEO
  const buyoutListing = COMPANIES_FOR_SALE[COMPANIES_FOR_SALE.length - 1];
  assert.ok(buyoutListing, 'COMPANIES_FOR_SALE must have at least one listing');
  const billionaire: LifeState = { ...founder, cash: buyoutListing.askingPriceUsd + 500_000_000 };
  const bought = buyoutExistingCompany(billionaire, buyoutListing.id);
  assert.equal(bought.tone, 'milestone');
  assert.equal(bought.life.cash, billionaire.cash - buyoutListing.askingPriceUsd);
  assert.equal(bought.life.career?.isCeo, true);
  assert.equal(bought.life.company?.ticker, buyoutListing.ticker);
  assert.equal(bought.life.company?.ceoOwnershipPct, 1.0);
  assert.equal(bought.life.company?.annualRevenue, buyoutListing.annualRevenueUsd);
});

test('Part II Sec 5: Custom Flagship Product Designer launches products and multiplies company valuation', () => {
  let ceo = createNewLife(baseConfig, () => 0.5);
  for (let i = 0; i < 22; i++) ceo = ageUpOneYear(ceo, () => 0.95).life;
  ceo = { ...ceo, cash: 50_000_000 };
  ceo = foundStartupCompany(ceo, {
    companyName: 'Aether AI Corp',
    sectorId: 'ai_software',
    seedInvestmentUsd: 5_000_000,
  }).life;
  assert.ok(ceo.company);
  const preVal = ceo.company!.valuation;

  // Successful Viral Category-Killer launch (rng = 0.05)
  const launched = ceoLaunchFlagshipProduct(
    ceo,
    {
      productName: 'Aether Brain X1',
      categoryId: 'ai_model',
      rdBudgetUsd: 1_500_000,
      pricingTier: 'mass_market',
      marketingBlitz: true,
    },
    () => 0.05
  );
  assert.equal(launched.tone, 'milestone');
  assert.ok(launched.life.company!.launchedProducts && launched.life.company!.launchedProducts.length === 1);
  assert.equal(launched.life.company!.launchedProducts![0].name, 'Aether Brain X1');
  assert.equal(launched.life.company!.launchedProducts![0].reception, 'viral_hit');
  assert.ok(launched.life.company!.valuation > preVal);
});

test('Part II Sec 6: Geopolitics Matrix (Trade, Sanctions, Cyber War) & DEFCON 1 Nuclear Brinkmanship', () => {
  let pres = createNewLife(
    { ...baseConfig, countryCode: 'US', familyBackground: 'elite', stats: { happiness: 85, health: 90, smarts: 95, looks: 80 } },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) pres = ageUpOneYear(pres, () => 0.95).life;
  pres = enrollInUniversity(pres, 'law', 'cash').life;
  for (let i = 0; i < 4; i++) pres = ageUpOneYear(pres, () => 0.95).life;
  pres = applyForCareerTrack(pres, 'politics', () => 0.1).life;
  pres = climbLadderToTop(pres, (l) => Boolean(l.career?.isPresident));
  assert.ok(pres.presidency);

  // Trade deal raises bilateral ties & boosts GDP
  const trade = politicsPerformDiplomacy(pres, 'JP', 'trade_deal', () => 0.5);
  assert.equal(trade.tone, 'positive');
  assert.ok((trade.life.presidency!.diplomacy?.['JP']?.score ?? 0) >= 80);

  // Sanctions decrease relations with target and set status to 'sanctioned'
  const sanct = politicsPerformDiplomacy(trade.life, 'VN', 'sanctions', () => 0.5);
  assert.ok((sanct.life.presidency!.diplomacy?.['VN']?.score ?? 100) < 55);
  assert.equal(sanct.life.presidency!.diplomacy?.['VN']?.status, 'sanctioned');

  // Cyber warfare executes cleanly
  const cyber = politicsPerformDiplomacy(sanct.life, 'KR', 'cyber_warfare', () => 0.2);
  assert.ok((cyber.life.presidency!.defconLevel ?? 5) <= 5);

  // Escalating down to DEFCON 1 nuclear readiness
  const defconLife: LifeState = {
    ...cyber.life,
    presidency: {
      ...cyber.life.presidency!,
      defconLevel: 2,
    },
  };
  const brink = politicsEscalateDefcon(defconLife, () => 0.1);
  assert.equal(brink.life.presidency?.defconLevel, 1);

  // At DEFCON 1 standoff triggers deterrence concessions
  const standoff = politicsEscalateDefcon(brink.life, () => 0.1);
  assert.equal(standoff.tone, 'milestone');
  assert.ok(standoff.life.presidency!.gdpUsd > brink.life.presidency!.gdpUsd);
});

test('Part II Sec 7: Secret Directorate Cabal eligibility, initiation & global directives', () => {
  let tycoon = createNewLife(baseConfig, () => 0.5);
  assert.equal(isEligibleForCabal(tycoon), false);

  for (let i = 0; i < 18; i++) tycoon = ageUpOneYear(tycoon, () => 0.95).life;
  tycoon = rentHousingTier({ ...tycoon, cash: 60_000_000_000 }, 'shared_room').life;
  for (let i = 18; i < 25; i++) tycoon = ageUpOneYear(tycoon, () => 0.95).life;
  tycoon = { ...tycoon, cash: 60_000_000_000 }; // $60B unlocks Directorate Cabal
  assert.equal(isEligibleForCabal(tycoon), true);

  const joined = cabalJoinDirectorate(tycoon);
  assert.equal(joined.tone, 'milestone');
  assert.equal(joined.life.cabal?.member, true);

  // Force Bull Run
  const bull = cabalExecuteDirective(joined.life, 'force_bull', () => 0.5);
  assert.equal(bull.life.marketCycle, 'bull');
  assert.ok(bull.life.cabal!.influence > joined.life.cabal!.influence);

  // Force Crash
  const crash = cabalExecuteDirective({ ...bull.life, actedThisYear: {} }, 'force_crash', () => 0.5);
  assert.equal(crash.life.marketCycle, 'recession');
  assert.equal(crash.life.cabal!.marketManipulations, 2);

  // Chimera Mutant Harvest
  const harvest = cabalExecuteDirective({ ...crash.life, actedThisYear: {} }, 'chimera_harvest', () => 0.5);
  assert.equal(harvest.life.cabal!.chimeraActionTaken, 'harvest');
});

test('Part II Sec 8: Underground Black Market auctions, Blackmail Dossier acquittal & Mutagen Serum transformation', () => {
  let human = createNewLife(baseConfig, () => 0.5);
  for (let i = 0; i < 20; i++) human = ageUpOneYear(human, () => 0.95).life;
  human = { ...human, cash: 50_000_000 };
  assert.equal(isBlackMarketUnlocked(human), true);
  assert.equal(human.isMutant, false);

  // Win Masterpiece auction
  const artLot = BLACK_MARKET_LOTS.find((l) => l.category === 'masterpiece')!;
  const wonArt = blackMarketResolveAuction(human, artLot.id, artLot.startingBidUsd + 500_000, artLot.startingBidUsd);
  assert.equal(wonArt.tone, 'milestone');
  assert.equal(wonArt.life.blackMarket?.ownedMasterpieces.length, 1);

  // Win Blackmail Dossier & dismiss an active Courtroom Trial 100%
  const dossierLot = BLACK_MARKET_LOTS.find((l) => l.category === 'blackmail_dossier')!;
  const wonDossier = blackMarketResolveAuction(
    wonArt.life,
    dossierLot.id,
    dossierLot.startingBidUsd + 200_000,
    dossierLot.startingBidUsd
  );
  assert.ok((wonDossier.life.blackMarket?.blackmailDossiers ?? 0) >= 1);
  const indicted: LifeState = {
    ...wonDossier.life,
    pendingTrial: createPendingTrial(
      { en: 'Arms Brokerage', vi: 'Môi giới Vũ khí' },
      { en: 'Interpol indictment.', vi: 'Cáo trạng Interpol.' },
      { severity: 'severe', violent: false, basePrisonYears: 5, fineUsd: 500_000, source: 'crime' },
      () => 0.5
    ),
  };
  const dismissed = blackMarketUseDossier(indicted);
  assert.equal(dismissed.tone, 'milestone');
  assert.equal(dismissed.life.pendingTrial, null);

  // Win Mutagen Serum & transform mid-life Human -> full Mutant Mode!
  const serumLot = BLACK_MARKET_LOTS.find((l) => l.category === 'mutagen_serum')!;
  const wonSerum = blackMarketResolveAuction(
    dismissed.life,
    serumLot.id,
    serumLot.startingBidUsd + 500_000,
    serumLot.startingBidUsd
  );
  assert.equal(wonSerum.life.blackMarket?.mutagenSerums, 1);

  const mutated = blackMarketInjectSerum(wonSerum.life, 'psionic', () => 0.5);
  assert.equal(mutated.tone, 'milestone');
  assert.equal(mutated.life.isMutant, true);
  assert.equal(mutated.life.mutant?.archetype, 'psionic');
  assert.ok((mutated.life.mutant?.power ?? 0) > 0);
  assert.equal(mutated.life.blackMarket?.mutagenSerums, 0);
});

test('Part II Sec 10: Annual Trajectory Snapshots, Bilingual Biography & Tombstone Preservation', () => {
  let life = createNewLife({ ...baseConfig, name: 'Elena Chronos' }, () => 0.5);
  assert.ok(Array.isArray(life.history));
  assert.equal(life.history!.length, 1);

  for (let i = 0; i < 6; i++) {
    life = ageUpOneYear(life, () => 0.95).life;
  }
  assert.equal(life.history!.length, 7);
  assert.equal(life.history![life.history!.length - 1].age, 6);

  const enBio = generateFormalBiography(life, 'en', 'USD');
  const viBio = generateFormalBiography(life, 'vi', 'VND');
  assert.ok(enBio.length >= 2 && enBio[0].includes('Elena Chronos'));
  assert.ok(viBio.length >= 2 && viBio[0].includes('Elena Chronos'));

  const dead: LifeState = { ...life, alive: false };
  const tomb = createTombstone(dead);
  assert.ok(Array.isArray(tomb.history) && tomb.history.length === 7);
  assert.ok(Array.isArray(tomb.biographyParagraphs?.en) && tomb.biographyParagraphs!.en.length >= 2);
  assert.ok(Array.isArray(tomb.biographyParagraphs?.vi) && tomb.biographyParagraphs!.vi.length >= 2);
});

test('Rebuilt 7x7 Escape Grid: all 8 floorplans across 4 tiers are strictly valid and BFS-solvable within turn limit', () => {
  assert.equal(ESCAPE_LAYOUTS.length, 8);
  const tiers = new Map<string, number>();

  for (const spec of ESCAPE_LAYOUTS) {
    tiers.set(spec.tier, (tiers.get(spec.tier) ?? 0) + 1);
    const initial = createEscapeGrid(spec.mode, { layoutId: spec.id });
    assert.equal(initial.size, 7);
    assert.equal(initial.turnsLeft, spec.maxTurns);
    assert.equal(isWall(initial, initial.player.r, initial.player.c), false, `${spec.id} player spawned on wall`);
    assert.equal(isWall(initial, initial.exit.r, initial.exit.c), false, `${spec.id} exit on wall`);
    if (initial.keycard) {
      assert.equal(isWall(initial, initial.keycard.r, initial.keycard.c), false, `${spec.id} keycard on wall`);
    }
    for (const g of initial.guards) {
      for (const p of g.path) {
        assert.equal(isWall(initial, p.r, p.c), false, `${spec.id} guard ${g.id} path overlaps wall at (${p.r},${p.c})`);
      }
    }

    // Full BFS over reachable EscapeGridStates (player pos + hasKeycard + guard states + alerted)
    const serialize = (st: typeof initial) =>
      `${st.player.r},${st.player.c}|${st.hasKeycard ? 1 : 0}|${st.guards
        .map((g) => `${g.pos.r},${g.pos.c},${g.facing},${g.pathIndex},${g.rotateIndex ?? 0},${g.alerted ? 1 : 0}`)
        .join(';')}`;

    const visited = new Map<string, number>();
    visited.set(serialize(initial), initial.turnsLeft);
    const queue = [initial];
    let solvedTurnsRemaining = -1;

    const actions: Array<[number, number]> = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [0, 0], // wait 1 turn
    ];

    let iterations = 0;
    while (queue.length > 0 && iterations < 50_000) {
      iterations++;
      const cur = queue.shift()!;
      for (const [dr, dc] of actions) {
        const next = stepEscapeGrid(cur, dr, dc);
        if (next === cur) continue;
        if (next.status === 'escaped') {
          solvedTurnsRemaining = next.turnsLeft;
          break;
        }
        if (next.status === 'playing' && next.turnsLeft > 0) {
          const k = serialize(next);
          const prevBest = visited.get(k);
          if (prevBest === undefined || next.turnsLeft > prevBest) {
            visited.set(k, next.turnsLeft);
            queue.push(next);
          }
        }
      }
      if (solvedTurnsRemaining >= 0) break;
    }

    assert.ok(
      solvedTurnsRemaining >= 0,
      `Floorplan ${spec.id} (${spec.tier}) must have at least one guaranteed winning path within ${spec.maxTurns} turns`
    );
  }

  assert.equal(tiers.get('minimum'), 2);
  assert.equal(tiers.get('medium'), 2);
  assert.equal(tiers.get('maximum'), 2);
  assert.equal(tiers.get('containment'), 2);
});

test('Rebuilt 7x7 Escape Grid: tier selection, L-wall LOS blocking, keycard gating, alert chase, and rewards', () => {
  const lowLife = createNewLife(baseConfig, () => 0.5);
  assert.equal(determineEscapeTier({ ...lowLife, criminalRecord: 'non_violent', prisonYearsLeft: 2 }, 'prison'), 'minimum');
  assert.equal(determineEscapeTier({ ...lowLife, criminalRecord: 'non_violent', prisonYearsLeft: 5 }, 'prison'), 'medium');
  assert.equal(determineEscapeTier({ ...lowLife, criminalRecord: 'violent', prisonYearsLeft: 12 }, 'prison'), 'maximum');
  assert.equal(determineEscapeTier(lowLife, 'containment'), 'containment');

  // Keycard gates EXIT on med_1
  const med = createEscapeGrid('prison', { layoutId: 'med_1' });
  assert.equal(med.hasKeycard, false);
  assert.ok(getValidEscapeMoves(med).length >= 2);
  // Stepping onto locked exit does NOT win
  const atLockedExit = stepEscapeGrid({ ...med, player: { r: 0, c: 5 } }, 0, 1);
  assert.notEqual(atLockedExit.status, 'escaped');
  // Picking up keycard unlocks exit
  const atKey = stepEscapeGrid({ ...med, player: { r: 1, c: 0 } }, 0, 1);
  assert.equal(atKey.hasKeycard, true);

  // Wall blocks guard vision cone
  const blockedCone = getGuardVisionTiles(
    { size: 7, walls: [{ r: 2, c: 3 }] },
    { pos: { r: 2, c: 2 }, facing: 'right', visionRange: 3 }
  );
  assert.equal(blockedCone.length, 0);

  // Sightlines never include wall-blocked cells
  const sight = getGuardSightlines(createEscapeGrid('prison', { layoutId: 'max_1' }));
  assert.ok(sight.length >= 3);

  // Prison escape reward & capture penalty
  const jailed: LifeState = { ...lowLife, prisonYearsLeft: 4 };
  const escapedRes = resolvePrisonEscape(jailed, true);
  assert.equal(escapedRes.life.prisonYearsLeft, 0);
  assert.equal(escapedRes.life.isFugitive, true);
  assert.ok((escapedRes.life.fame?.level ?? 0) >= 6);

  const caughtRes1 = resolvePrisonEscape(jailed, false, () => 0.1);
  assert.equal(caughtRes1.life.prisonYearsLeft, 5);
  const caughtRes2 = resolvePrisonEscape(jailed, false, () => 0.9);
  assert.equal(caughtRes2.life.prisonYearsLeft, 6);
});

test('Education Overhaul Sec 1-2: Study Quiz tier scaling, K-12 tiers, and Age-15 Placement Exam', () => {
  // Validate question banks contain >=15 valid bilingual 4-option items per tier
  for (const bank of [
    STUDY_QUIZ_ELEMENTARY,
    STUDY_QUIZ_MIDDLE,
    STUDY_QUIZ_HIGH,
    STUDY_QUIZ_UNIVERSITY,
  ]) {
    assert.ok(bank.length >= 15);
    for (const q of bank) {
      assert.equal(q.options.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
      assert.ok(q.question.en.length > 0 && q.question.vi.length > 0);
      assert.ok(q.explanation.en.length > 0 && q.explanation.vi.length > 0);
    }
  }

  // Tier scaling by age & school enrollment
  let student = createNewLife(baseConfig, () => 0.5);
  for (let i = 0; i < 8; i++) student = ageUpOneYear(student, () => 0.95).life; // Age 8 -> elementary
  assert.equal(getStudyQuizTierForLife(student), 'elementary');

  const qElem = pickStudyQuizQuestion(student, 'standard', () => 0.1);
  assert.equal(qElem.tier, 'elementary');
  const prevGpa = student.education.gpa;
  const quizCorrect = resolveStudyQuizAction(student, 'standard', qElem, qElem.correctIndex);
  assert.equal(quizCorrect.tone, 'positive');
  assert.ok(quizCorrect.life.education.gpa > prevGpa);

  // Wrong answer on hard cram hurts happiness & gives lower GPA gain
  const wrongIdx = (qElem.correctIndex + 1) % 4;
  const quizWrong = resolveStudyQuizAction(quizCorrect.life, 'hard', qElem, wrongIdx);
  assert.equal(quizWrong.tone, 'negative');
  assert.ok(quizWrong.life.stats.happiness < quizCorrect.life.stats.happiness);

  // Middle school (age 12) & High school (age 15) + K-12 boarding/gifted tiers + Age-15 placement exam
  for (let i = 0; i < 4; i++) student = ageUpOneYear(student, () => 0.95).life; // Age 12
  assert.equal(getStudyQuizTierForLife(student), 'middle');

  student = { ...student, cash: 50_000 };
  const boardingSwitch = switchK12SchoolTierAction(student, 'boarding');
  assert.equal(boardingSwitch.tone, 'positive');
  assert.equal(boardingSwitch.life.education.schoolTier, 'boarding');
  assert.ok(K12_SCHOOL_TIERS.boarding.examReadinessBonus > 0);

  student = boardingSwitch.life;
  for (let i = 0; i < 3; i++) student = ageUpOneYear(student, () => 0.95).life; // Age 15
  assert.equal(getStudyQuizTierForLife(student), 'high');

  const hsAnswers: Record<string, number> = {};
  for (const q of HIGH_SCHOOL_ENTRANCE_QUESTIONS) hsAnswers[q.id] = q.correctIndex;
  const hsPassed = submitHighSchoolPlacementExamAction(student, hsAnswers);
  assert.equal(hsPassed.tone, 'positive');
  assert.equal(hsPassed.life.education.highSchoolExamPassed, true);
  assert.equal(hsPassed.life.education.schoolTier, 'gifted');
});

test('Education Overhaul Sec 3: Olympiads city->national->intl progression, scholarship bonus & direct domestic admission', () => {
  assert.ok(OLYMPIAD_DISCIPLINES.length >= 4);
  let scholar = createNewLife(baseConfig, () => 0.5);
  for (let i = 0; i < 15; i++) scholar = ageUpOneYear(scholar, () => 0.95).life; // Age 15 (High School)

  const discId = OLYMPIAD_DISCIPLINES[0].id;
  for (const expectedRound of ['city', 'national', 'international'] as const) {
    const ch = getNextOlympiadChallenge(scholar, discId);
    assert.ok(ch);
    assert.equal(ch!.roundLevel, expectedRound);
    const res = submitOlympiadAnswerAction(scholar, discId, ch!.question.correctIndex);
    assert.equal(res.tone, 'positive');
    scholar = ageUpOneYear(res.life, () => 0.95).life;
  }

  assert.equal(scholar.education.olympiadMedals?.length, 3);
  assert.equal(scholar.education.directAdmissionUnlocked, true);
  assert.ok((scholar.education.olympiadScholarshipBonusPct ?? 0) >= 35);
  assert.ok(getNextOlympiadChallenge(scholar, discId) === null);

  // Direct domestic university admission unlocks domestic High tier without needing entrance exam
  const domesticTop = getUniversitiesByCountry('VN').find((u) => u.tier === 'high')!;
  const eligible = checkUniversityAdmission(
    domesticTop,
    undefined,
    scholar.education.highSchoolGpa,
    {
      homeCountryCode: scholar.countryCode,
      directAdmissionUnlocked: scholar.education.directAdmissionUnlocked,
    }
  );
  assert.equal(eligible.eligible, true);
});

test('Education Overhaul Sec 4: Double Major job eligibility, Campus activities, Exchange & Dual Student Loans', () => {
  let student = createNewLife(
    { ...baseConfig, stats: { happiness: 85, health: 90, smarts: 95, looks: 80 } },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) student = ageUpOneYear(student, () => 0.95).life;
  student = {
    ...student,
    cash: 20_000,
    education: { ...student.education, directAdmissionUnlocked: true },
  };
  // Enroll in Computer Science with a Private Loan
  const uniId = getUniversitiesByCountry('VN').find((u) => u.tier === 'high')!.id;
  const enrolled = enrollInUniversity(student, 'cs', 'loan', {
    universityId: uniId,
    loanType: 'private',
  });
  assert.equal(enrolled.tone, 'positive');
  assert.ok((enrolled.life.education.privateStudentLoan ?? 0) > 0);
  assert.equal(enrolled.life.education.govStudentLoan ?? 0, 0);

  // Declare Double Major in Business
  const doubled = declareSecondaryMajorAction(enrolled.life, 'business', 'double');
  assert.equal(doubled.tone, 'positive');
  assert.equal(doubled.life.education.secondaryMajor, 'business');
  assert.equal(doubled.life.education.secondaryMajorKind, 'double');

  // Campus research & work-study + Semester Exchange
  const researched = performCampusActivityAction(doubled.life, 'campus_research', () => 0.1);
  assert.equal(researched.tone, 'positive');
  assert.ok((researched.life.education.publicationsCount ?? 0) >= 1);

  const exchanged = enrollSemesterExchangeAction({ ...researched.life, cash: 50_000 }, 'JP');
  assert.equal(exchanged.tone, 'positive');
  assert.equal(exchanged.life.education.exchangeCountryCode, 'JP');
  assert.equal(exchanged.life.education.exchangeCompleted, true);

  // Repeat cheating escalates probation -> expulsion (cheat caught when rng < 0.35)
  const cheat1 = performCampusActivityAction(exchanged.life, 'cheat_exam', () => 0.1);
  assert.equal(cheat1.life.education.academicProbation, true);
  const cheat2 = performCampusActivityAction(cheat1.life, 'cheat_exam', () => 0.1);
  assert.equal(cheat2.life.education.expelledFromUni, true);

  // Graduate cleanly from valid double-major path & verify Finance job unlocks via doubleMajor!
  let grad = exchanged.life;
  for (let i = 0; i < 4; i++) grad = ageUpOneYear(grad, () => 0.95).life;
  assert.equal(grad.education.hasDegree, true);
  assert.equal(grad.education.secondaryMajor, 'business');
  const financeTrack = CAREER_TRACKS.find((t) => t.id === 'finance')!;
  const hiredFin = applyForCareerTrack(grad, financeTrack.id, () => 0.05);
  assert.equal(hiredFin.tone, 'positive');

  // Dual loan repayment pays high-interest private loan first
  const dualDebt: LifeState = {
    ...grad,
    cash: 30_000,
    education: {
      ...grad.education,
      govStudentLoan: 8_000,
      privateStudentLoan: 12_000,
      studentLoan: 20_000,
    },
  };
  const paid = payStudentLoan(dualDebt);
  assert.equal(paid.life.education.privateStudentLoan, 0);
  assert.equal(paid.life.education.govStudentLoan, 0);
  assert.equal(paid.life.education.studentLoan, 0);
});

test('Education Overhaul Sec 5-6: Postgraduate degrees, Ph.D. Defense, Language Certs & Licenses', () => {
  assert.ok(POSTGRAD_PROGRAMS.length >= 4);
  assert.ok(LANGUAGE_CERTS.length >= 4);
  assert.equal(PROFESSIONAL_LICENSES.length, 5);

  let grad = createNewLife(
    { ...baseConfig, stats: { happiness: 85, health: 90, smarts: 95, looks: 80 } },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) grad = ageUpOneYear(grad, () => 0.95).life;
  grad = { ...grad, cash: 500_000 };
  grad = enrollInUniversity(grad, 'cs', 'cash').life;
  for (let i = 0; i < 4; i++) grad = ageUpOneYear(grad, () => 0.95).life;
  assert.equal(grad.education.hasDegree, true);

  // Language cert exam (IELTS) -> scholarship/global boost
  const ielts = LANGUAGE_CERTS.find((c) => c.id === 'ielts')!;
  const langAnswers: Record<string, number> = {};
  for (const q of ielts.questions) langAnswers[q.id] = q.correctIndex;
  const passedIelts = submitLanguageCertExamAction(grad, 'ielts', langAnswers);
  assert.equal(passedIelts.tone, 'positive');
  assert.ok((passedIelts.life.education.languageCerts ?? []).some((c) => c.id === 'ielts' && c.topTier));

  // Enroll in Ph.D., age 4 years to unlock defense, then pass 3-Professor Defense
  const phdEnroll = enrollInPostgradAction(passedIelts.life, 'phd', 'cash');
  assert.equal(phdEnroll.tone, 'positive');
  let doctoral = phdEnroll.life;
  for (let i = 0; i < 4; i++) doctoral = ageUpOneYear(doctoral, () => 0.95).life;
  assert.equal(doctoral.education.activePostgrad?.readyForDefense, true);

  const defAnswers: Record<string, number> = {};
  for (const r of PHD_DEFENSE_ROUNDS) defAnswers[r.id] = r.correctIndex;
  const defended = submitPhdDefenseAction(doctoral, defAnswers);
  assert.equal(defended.tone, 'positive');
  assert.ok((defended.life.education.completedPostgrads ?? []).includes('phd'));

  // Professional license (AI & Cloud) boosts ai_software startup valuation + salary
  const aiLic = PROFESSIONAL_LICENSES.find((p) => p.id === 'ai_cloud')!;
  const licAnswers: Record<string, number> = {};
  for (const q of aiLic.questions) licAnswers[q.id] = q.correctIndex;
  const licensed = submitProfessionalLicenseExamAction(defended.life, 'ai_cloud', licAnswers);
  assert.equal(licensed.tone, 'positive');
  assert.ok((licensed.life.education.licenses ?? []).includes('ai_cloud'));

  // Verify PhD + AI license career bonuses & reduced promotion tenure
  const hired = applyForCareerTrack(licensed.life, 'software', () => 0.05).life;
  assert.ok(hired.career);
  assert.ok(getPromotionRequirements(hired).requiredTenure < 3);
});

test('Education Overhaul Sec 7-8: Research Patents, $1M Science Prize Ribbon & Alumni Network Favors', () => {
  let researcher = createNewLife(
    { ...baseConfig, stats: { happiness: 85, health: 90, smarts: 98, looks: 80 } },
    () => 0.9
  );
  for (let i = 0; i < 18; i++) researcher = ageUpOneYear(researcher, () => 0.95).life;
  researcher = { ...researcher, cash: 500_000 };
  researcher = enrollInUniversity(researcher, 'engineering', 'cash').life;
  for (let i = 0; i < 4; i++) researcher = ageUpOneYear(researcher, () => 0.95).life;

  // Graduation generates bilingual Alumni contacts
  assert.ok((researcher.education.alumniContacts ?? []).length >= 2);
  const contact = researcher.education.alumniContacts![0];

  // Alumni referral & mentorship work cleanly
  const referral = requestAlumniHelpAction(researcher, contact.id, 'referral', () => 0.1);
  assert.equal(referral.tone, 'positive');
  assert.equal(referral.life.education.alumniReferralActive, true);

  // Reach >= 75 prestige + 1 patent to trigger $1,000,000 International Science Prize ($2,500 filing fee)
  const prepped: LifeState = {
    ...referral.life,
    education: {
      ...referral.life.education,
      academicPrestige: 74,
      publicationsCount: 3,
      patentsCount: 0,
    },
  };
  const preCash = prepped.cash;
  const patented = performAcademicResearchAction(prepped, 'patent', () => 0.1);
  assert.equal(patented.tone, 'positive');
  assert.equal(patented.life.education.sciencePrizeWon, true);
  assert.equal(patented.life.cash, preCash + 1_000_000 - 2500);
  assert.equal(determineLifeRibbon(patented.life), 'sciencePrize');
});

// ==================== SUITES A, B, C TESTS ====================

test('Suite B: Pre-school (Ages 0-5) initializes null GPAs & null scholarship, unlocks Primary GPA at 6, Honor Roll at 10->11, and 4-stage tracking', () => {
  const newborn = createNewLife(baseConfig, () => 0.5);
  assert.equal(newborn.age, 0);
  assert.equal(newborn.education.primaryGpa, null);
  assert.equal(newborn.education.middleSchoolGpa, null);
  assert.equal(newborn.education.highSchoolGpa, null);
  assert.equal(newborn.education.uniGpa, null);
  assert.equal(newborn.education.meritScholarshipPct, null);
  assert.equal(calculateMeritScholarshipPct(newborn.education), 0);

  // Still null at Age 5
  let child = newborn;
  for (let i = 0; i < 5; i++) child = ageUpOneYear(child, () => 0.95).life;
  assert.equal(child.age, 5);
  assert.equal(child.education.primaryGpa, null);
  assert.equal(child.education.meritScholarshipPct, null);

  // Age 6 unlocks Primary School GPA (2.20 - 3.30) while Secondary/HS/Uni remain null
  child = ageUpOneYear(child, () => 0.95).life;
  assert.equal(child.age, 6);
  assert.ok(
    child.education.primaryGpa !== null &&
      child.education.primaryGpa >= 2.2 &&
      child.education.primaryGpa <= 3.3
  );
  assert.equal(child.education.middleSchoolGpa, null);
  assert.equal(child.education.highSchoolGpa, null);
  assert.equal(child.education.meritScholarshipPct, null);

  // Study Quiz in Elementary routes to primaryGpa; wrong answer lowers GPA
  const q = pickStudyQuizQuestion(child, 'standard', () => 0.2);
  const wrongIdx = (q.correctIndex + 1) % 4;
  const beforeGpa = child.education.primaryGpa!;
  const wrongRes = resolveStudyQuizAction(child, 'standard', q, wrongIdx);
  assert.ok((wrongRes.life.education.primaryGpa ?? 4) < beforeGpa);

  // Boost primaryGpa >= 3.60 before Age 10->11 transition to earn Elementary Honor Roll
  let honorStudent: LifeState = {
    ...child,
    age: 10,
    education: { ...child.education, stage: 'elementary', primaryGpa: 3.85 },
  };
  honorStudent = ageUpOneYear(honorStudent, () => 0.95).life;
  assert.equal(honorStudent.age, 11);
  assert.equal(honorStudent.education.primaryHonorRoll, true);
  assert.ok(honorStudent.education.middleSchoolGpa !== null);
  assert.equal(honorStudent.education.highSchoolGpa, null);
  assert.equal(honorStudent.education.meritScholarshipPct, null);

  // Age 15 unlocks High School GPA & Merit Scholarship
  for (let i = 11; i < 15; i++) honorStudent = ageUpOneYear(honorStudent, () => 0.95).life;
  assert.equal(honorStudent.age, 15);
  assert.ok(honorStudent.education.highSchoolGpa !== null);
  assert.ok(honorStudent.education.meritScholarshipPct !== null);
  assert.ok(calculateMeritScholarshipPct(honorStudent.education) >= 0);

  // Multi-generation legacy continuation resets GPAs to null for preschool heir (Age 3)
  const parentWithToddler: LifeState = {
    ...honorStudent,
    age: 40,
    alive: false,
    relationships: [
      ...honorStudent.relationships,
      {
        id: 'toddler_heir',
        name: 'Bé Nam',
        role: 'child',
        gender: 'male',
        age: 3,
        relationship: 90,
        alive: true,
        smarts: 78,
      },
    ],
  };
  const heir = continueAsChild(parentWithToddler, 'toddler_heir', () => 0.5)!;
  assert.equal(heir.age, 3);
  assert.equal(heir.education.primaryGpa, null);
  assert.equal(heir.education.middleSchoolGpa, null);
  assert.equal(heir.education.highSchoolGpa, null);
  assert.equal(heir.education.uniGpa, null);
  assert.equal(heir.education.meritScholarshipPct, null);
});

test('Suite A: 5-country progressive Net Take-Home Income tax & payroll deductions work accurately', () => {
  const countries = ['VN', 'US', 'KR', 'JP', 'UK'] as const;
  for (const code of countries) {
    const low = calculateNetIncome(22_000, code);
    const high = calculateNetIncome(200_000, code);
    assert.ok(low.netUsd > 0 && low.netUsd < low.grossUsd, `${code} low bracket should deduct tax`);
    assert.ok(high.netUsd > 0 && high.netUsd < high.grossUsd, `${code} high bracket should deduct tax`);
    assert.ok(
      high.effectiveTaxRatePct > low.effectiveTaxRatePct,
      `${code} tax must be progressive (${high.effectiveTaxRatePct}% > ${low.effectiveTaxRatePct}%)`
    );
  }
  const zero = calculateNetIncome(0, 'US');
  assert.equal(zero.netUsd, 0);
  assert.equal(zero.totalTaxUsd, 0);
});

test('Suite A: Rental Housing 6 tiers, country calibration, parent rent support, eviction, homelessness penalties & mortality, and living expense breakdown', () => {
  assert.equal(RENTAL_HOUSING_TIERS.length, 6);
  // US rent is higher than VN rent for the exact same tier
  assert.ok(getAnnualRentUsd('two_bed_standard', 'US') > getAnnualRentUsd('two_bed_standard', 'VN'));

  // Under 18 lives with parents ($0 rent)
  const teen = createNewLife({ ...baseConfig, countryCode: 'US', familyBackground: 'wealthy' }, () => 0.5);
  assert.equal(getEffectiveHousingSituation(teen).situation, 'parents');
  assert.equal(getEffectiveHousingSituation(teen).annualRentUsd, 0);

  // Age to 19 -> can sign rental lease and ask parents for rent support
  let adult = teen;
  for (let i = 0; i < 19; i++) adult = ageUpOneYear(adult, () => 0.95).life;
  adult = { ...adult, cash: 50_000 };
  const leased = rentHousingTier(adult, 'studio_budget');
  assert.equal(leased.tone, 'positive');
  assert.equal(leased.life.housing?.activeRentalTierId, 'studio_budget');

  // Ask wealthy parent for rent money
  const mom = leased.life.relationships.find((r) => r.role === 'mother' && r.alive)!;
  const studioRent = getAnnualRentUsd('studio_budget', leased.life.countryCode);
  const odds = getParentRentApprovalChance(mom, studioRent, leased.life);
  assert.ok(odds > 0.3);
  const rentSupport = askParentForRentMoney(leased.life, mom.id, 'studio_budget', () => 0.01);
  assert.equal(rentSupport.tone, 'positive');
  assert.equal(rentSupport.life.housing?.rentCoveredThisYearByParent, true);

  // Country-calibrated annual living expenses with Gym (+45% groceries + gym fee) & Car Gas
  const withGymAndCar: LifeState = {
    ...leased.life,
    actedThisYear: { act_gym: true },
    assets: [
      {
        uid: 'car_1',
        templateId: 'supercar',
        name: { en: 'Supercar', vi: 'Siêu xe' },
        category: 'vehicle',
        purchasePrice: 95_000,
        currentValue: 90_000,
        annualUpkeep: 4_500,
        condition: 95,
        purchasedAge: 19,
      },
    ],
  };
  const baseBreakdown = computeAnnualLivingBreakdown({
    life: leased.life,
    grossIncomeUsd: 60_000,
    taxDeductedUsd: 12_000,
    netIncomeUsd: 48_000,
    effectiveTaxRatePct: 20,
    housingSituation: 'rented',
    housingLabel: { en: 'Studio', vi: 'Studio' },
    housingRentUsd: studioRent,
    rentCoveredByParents: false,
    gymActive: false,
    energyShockActive: false,
    otherUpkeepUsd: 0,
  });
  const gymCarBreakdown = computeAnnualLivingBreakdown({
    life: withGymAndCar,
    grossIncomeUsd: 60_000,
    taxDeductedUsd: 12_000,
    netIncomeUsd: 48_000,
    effectiveTaxRatePct: 20,
    housingSituation: 'rented',
    housingLabel: { en: 'Studio', vi: 'Studio' },
    housingRentUsd: studioRent,
    rentCoveredByParents: false,
    gymActive: true,
    energyShockActive: false,
    otherUpkeepUsd: 0,
  });
  assert.equal(baseBreakdown.transportMode, 'transit');
  assert.equal(gymCarBreakdown.transportMode, 'car_gas');
  assert.ok(gymCarBreakdown.groceriesUsd > baseBreakdown.groceriesUsd);
  assert.ok(gymCarBreakdown.gymMembershipUsd > 0);
  assert.ok(gymCarBreakdown.transportUsd > baseBreakdown.transportUsd);

  // Aging up at 18+ appends structured expenseBreakdown entry to Life Event Feed
  const agedAdult = ageUpOneYear(leased.life, () => 0.95).life;
  assert.ok(agedAdult.logs.some((entry) => Boolean(entry.expenseBreakdown)));

  // Eviction when lease holder cannot pay rent at Age Up
  const brokeTenant: LifeState = {
    ...leased.life,
    age: 24,
    cash: -500,
    housing: {
      livingWithParents: false,
      kickedOutByParents: true,
      activeRentalTierId: 'skyline_penthouse',
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
    },
  };
  const evicted = ageUpOneYear(brokeTenant, () => 0.95).life;
  assert.equal(evicted.housing?.activeRentalTierId, null);
  assert.equal(getEffectiveHousingSituation(evicted).situation, 'homeless');

  // Homelessness applies -5 Health, -3 Looks, -10 Happiness, -10 Smarts on Age Up; at 0% all 4 stats, 20% annual mortality risk triggers
  const homelessStart: LifeState = {
    ...evicted,
    stats: { health: 40, happiness: 40, smarts: 40, looks: 40 },
    career: null,
    assets: [],
  };
  const afterHomelessYear = ageUpOneYear(homelessStart, () => 0.95).life;
  assert.ok(afterHomelessYear.stats.health <= 35);
  assert.ok(afterHomelessYear.stats.happiness <= 30);
  assert.ok(afterHomelessYear.stats.smarts <= 30);
  assert.ok(afterHomelessYear.stats.looks <= 37);

  const zeroStatHomeless: LifeState = {
    ...homelessStart,
    stats: { health: 0, happiness: 0, smarts: 0, looks: 0 },
  };
  const diedFromHomelessness = ageUpOneYear(zeroStatHomeless, () => 0.05);
  assert.equal(diedFromHomelessness.died, true);
  assert.equal(diedFromHomelessness.life.alive, false);

  // Moving out independently from parents works cleanly
  const moveOutRes = leaveParentsHome(adult);
  assert.equal(moveOutRes.life.housing?.livingWithParents, false);
  const endLeaseRes = endHousingLease(leased.life);
  assert.equal(endLeaseRes.life.housing?.activeRentalTierId, null);
});

test('Suite C: Mutant Bullet-Hell scaling, 8.4B Calamity Overdrive, victory unlock, retreat threat, and defeat containment/mortality', () => {
  let mutant = createNewLife(
    { ...baseConfig, isMutant: true, mutantArchetype: 'psionic' },
    () => 0.5
  );
  for (let i = 0; i < 18; i++) mutant = ageUpOneYear(mutant, () => 0.95).life;

  const baseScaling = computeBulletHellPlayerScaling(mutant.mutant!.power, 1, 1);
  assert.equal(baseScaling.calamityOverdrive, false);
  assert.ok(baseScaling.maxHp >= 100);
  assert.equal(isCalamityOverdriveActive(mutant.mutant!.power), false);

  // Surpassing 8.4B Power activates Calamity Overdrive
  const apexMutant: LifeState = {
    ...mutant,
    mutant: { ...mutant.mutant!, power: HUMANITY_POWER_THRESHOLD + 500_000_000 },
  };
  assert.equal(isCalamityOverdriveActive(apexMutant.mutant!.power), true);
  const apexScaling = computeBulletHellPlayerScaling(apexMutant.mutant!.power, 4, 1);
  assert.equal(apexScaling.calamityOverdrive, true);
  assert.ok(apexScaling.fireRateMultiplier > baseScaling.fireRateMultiplier);

  // Manual victory on Tier 1 unlocks clearedBulletHellTiers & boosts Power + Cash
  const req = createBulletHellRequest(1, 'wave');
  assert.equal(req.tier, 1);
  const winRes = resolveBulletHellOutcome(mutant, 1, 'victory', { manualClear: true, grazes: 12 });
  assert.equal(winRes.tone, 'milestone');
  assert.ok((winRes.life.mutant!.clearedBulletHellTiers ?? []).includes(1));
  assert.ok(winRes.life.mutant!.power > mutant.mutant!.power);
  assert.ok(computeBulletHellAutoResolveChance(winRes.life.mutant!.power, 1) >= 0.12);

  // Retreat increases Threat & drops Sanity
  const retreatRes = resolveBulletHellOutcome(mutant, 2, 'retreat', { manualClear: true });
  assert.ok(retreatRes.life.mutant!.threatLevel > mutant.mutant!.threatLevel);
  assert.ok(retreatRes.life.sanity < mutant.sanity);

  // Defeat on Tier 1 triggers Containment Lab Capture + Escape Grid flag
  const defeatT1 = resolveBulletHellOutcome(mutant, 1, 'defeat', { manualClear: true });
  assert.equal(defeatT1.launchContainmentEscape, true);
  assert.equal(defeatT1.life.mutant!.containmentCaptured, true);

  // Defeat on Tier 4 at low Health causes lethal combat death
  const woundedMutant: LifeState = {
    ...mutant,
    stats: { ...mutant.stats, health: 20 },
  };
  const defeatT4 = resolveBulletHellOutcome(woundedMutant, 4, 'defeat', { manualClear: true });
  assert.equal(defeatT4.life.alive, false);
  assert.equal(getBulletHellTierForContext(90, 'new_york'), 4);
});

test('Suite D: Strict Rent Cash Guard, Billionaire Parent Rent Approval, Move-In, Romance/Marriage/Prenup, Age 6+ Tutor, Murder, UK Royalty & Popularity Bar', () => {
  // 1. Strict cash check prevents renting without enough money
  let brokeAdult = createNewLife({ ...baseConfig, countryCode: 'US', familyBackground: 'poor' }, () => 0.5);
  for (let i = 0; i < 18; i++) brokeAdult = ageUpOneYear(brokeAdult, () => 0.95).life;
  brokeAdult = { ...brokeAdult, cash: 100 };
  const blockedRent = rentHousingTier(brokeAdult, 'studio_budget');
  assert.equal(blockedRent.tone, 'negative');
  assert.equal(blockedRent.life.housing?.activeRentalTierId, null);

  // 2. Billionaire parent readily approves luxury rent (never falsely blocked as out of family budget)
  const mother = brokeAdult.relationships.find((p) => p.role === 'mother')!;
  const richParentLife: LifeState = {
    ...brokeAdult,
    relationships: brokeAdult.relationships.map((p) =>
      p.id === mother.id ? { ...p, netWorth: 5_000_000_000, annualIncome: 50_000_000, relationship: 90 } : p
    ),
  };
  const penthouseRent = getAnnualRentUsd('skyline_penthouse', 'US');
  const odds = getParentRentApprovalChance(
    richParentLife.relationships.find((p) => p.id === mother.id)!,
    penthouseRent,
    richParentLife
  );
  assert.ok(odds >= 0.85, `Expected billionaire parent rent approval >= 85%, got ${odds}`);
  const parentApproved = askParentForRentMoney(richParentLife, mother.id, 'skyline_penthouse', () => 0.1);
  assert.equal(parentApproved.tone, 'positive');
  assert.equal(parentApproved.life.housing?.activeRentalTierId, 'skyline_penthouse');

  // 3. Move into owned property clears rental lease and marks live_in
  let homeowner = buyAsset({ ...brokeAdult, cash: 2_000_000 }, 'suburban_house').life;
  homeowner = togglePropertyHousing(homeowner, homeowner.assets[0].uid).life;
  assert.equal(homeowner.assets[0].housingStatus, 'rent_out');
  const movedIn = moveIntoOwnedHouse(homeowner, homeowner.assets[0].uid);
  assert.equal(movedIn.life.assets[0].housingStatus, 'live_in');
  assert.equal(getEffectiveHousingSituation(movedIn.life).situation, 'owned');

  // 4. Age 6+ Private Tutor Lock
  const withToddler: LifeState = {
    ...homeowner,
    age: 26,
    relationships: [
      ...homeowner.relationships,
      { id: 'kid_4', name: 'Toddler', role: 'child', gender: 'female', age: 4, relationship: 85, alive: true },
      { id: 'kid_8', name: 'Scholar', role: 'child', gender: 'male', age: 8, relationship: 85, alive: true },
    ],
  };
  const blockedTutor = performParentingAction(withToddler, 'kid_4', 'tutor');
  assert.equal(blockedTutor.life.cash, withToddler.cash);
  const allowedTutor = performParentingAction(withToddler, 'kid_8', 'tutor');
  assert.equal(allowedTutor.tone, 'positive');

  // 5. Romance -> Propose -> Wedding with Prenup -> Divorce preserves pre-marital wealth
  const matchRes = generateDatingCandidates(withToddler, 'social_circle', () => 0.4);
  assert.equal(matchRes.candidates.length, 3);
  let dated = startDatingCandidate(matchRes.life, matchRes.candidates[0]).life;
  const partner = dated.relationships.find((p) => p.role === 'partner')!;
  dated = {
    ...dated,
    relationships: dated.relationships.map((p) =>
      p.id === partner.id ? { ...p, relationship: 95, yearsDated: 2 } : p
    ),
  };
  const prop = proposeMarriage(dated, partner.id, 'diamond_solitaire', () => 0.1);
  assert.equal(prop.proposalAccepted, true);
  const wed = completeWeddingAndPrenup(prop.life, partner.id, 'intimate_banquet', true);
  const spouse = wed.life.relationships.find((p) => p.id === partner.id)!;
  assert.equal(spouse.role, 'spouse');
  assert.equal(spouse.hasPrenup, true);
  const divorced = executeDivorceWithSettlement(wed.life, partner.id);
  assert.equal(divorced.life.relationships.some((p) => p.id === partner.id), false);

  // 6. Murder system: failed attempt drops relationship to 0% and triggers violent arrest on <= 0.80
  const targetFriend: LifeState = {
    ...homeowner,
    age: 25,
    relationships: [
      ...homeowner.relationships,
      { id: 'm_target', name: 'Target NPC', role: 'friend', gender: 'male', age: 25, relationship: 75, alive: true },
    ],
  };
  const failedMurder = attemptMurderNpc(targetFriend, 'm_target', 'poison', () => 0.99);
  const survivor = failedMurder.life.relationships.find((p) => p.id === 'm_target')!;
  assert.equal(survivor.alive, true);
  assert.equal(survivor.relationship, 0);

  // 7. UK-Only Royalty Birth Origin & Dynamic Popularity Bar
  const ordinary = createNewLife({ ...baseConfig, countryCode: 'VN', isUkRoyalty: true }, () => 0.5);
  assert.equal(ordinary.royalty, null); // Strictly locked to UK
  assert.equal(isPopularityUnlocked(ordinary), false);

  let ukRoyal = createNewLife({ ...baseConfig, countryCode: 'UK', isUkRoyalty: true }, () => 0.5);
  assert.equal(ukRoyal.royalty?.isRoyal, true);
  assert.equal(isPopularityUnlocked(ukRoyal), true);
  assert.ok(getPopularityTierLabel(90).en.includes('Global'));
  for (let i = 0; i < 18; i++) ukRoyal = ageUpOneYear(ukRoyal, () => 0.95).life;
  const banquet = performRoyalDuty(ukRoyal, 'state_banquet', () => 0.2);
  assert.ok((banquet.life.popularity ?? 0) > 0);

  // 8. Pro Athlete (qualified via varsity club), Celebrity & Famous CEO unlock Popularity Bar
  const athleteLife = {
    ...homeowner,
    age: 20,
    athleticism: 85,
    schoolSportClub: {
      sportId: 'football' as const,
      level: 'university' as const,
      yearsPlayed: 3,
      performance: 86,
      isCaptain: true,
    },
    stats: { ...homeowner.stats, health: 95, looks: 90 },
  };
  const joinedAth = joinProAthlete(athleteLife, 'football');
  assert.equal(joinedAth.life.proAthlete?.disciplineId, 'football');
  assert.equal(isPopularityUnlocked(joinedAth.life), true);

  const joinedCeleb = joinCelebrityCareer(athleteLife, 'musician');
  assert.equal(joinedCeleb.life.celebrityCareer?.branch, 'musician');
  assert.equal(isPopularityUnlocked(joinedCeleb.life), true);

  const ceoStarter = foundStartupCompany({ ...athleteLife, cash: 50_000_000 }, {
    companyName: 'Titan Robotics',
    sectorId: STARTUP_SECTORS[0].id,
    seedInvestmentUsd: 25_000_000,
  }).life;
  const famousCeoLife: LifeState = {
    ...ceoStarter,
    company: { ...ceoStarter.company!, valuation: 250_000_000 },
  };
  assert.equal(isPopularityUnlocked(famousCeoLife), true);
  const keynote = performFamousCeoAction(famousCeoLife, 'global_keynote', () => 0.2);
  assert.ok((keynote.life.popularity ?? 0) > 0);

  // 9. Retirement & Pension
  const seniorWorker: LifeState = {
    ...homeowner,
    age: 65,
    career: {
      trackId: 'software',
      title: { en: 'Principal Engineer', vi: 'Kỹ sư Trưởng' },
      levelIndex: 5,
      salary: 180_000,
      performance: 88,
      supervisorApproval: 85,
      yearsInJob: 25,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
  };
  const retired = retireWithPension(seniorWorker);
  assert.equal(retired.life.career?.retired, true);
  assert.ok((retired.life.seniorLife?.annualPensionUsd ?? 0) > 0);
});

test('Suite E: Mutant Mode Overhaul — Dormant Lock, Under-18 Awakening (10-16), 100% Grounded Mutant Events, Class-Exclusive 3-Card Pool, Destroy Humanity Scaling & 3 Mutant Minigames', () => {
  let mutant = createNewLife(
    { ...baseConfig, isMutant: true, mutantArchetype: 'void_shadow' },
    () => 0.5
  );
  assert.equal(mutant.mutant?.awakened, false);
  const awakeAge = mutant.mutant?.awakeningAge ?? 13;
  assert.ok(awakeAge >= 10 && awakeAge <= 16, `Expected awakeningAge in 10..16, got ${awakeAge}`);

  // Strictly locked while Dormant
  const lockedSoul = performSoulConsumption(mutant, SOUL_CONSUMPTION_OPS[0].id);
  assert.equal(lockedSoul.life.mutant!.power, mutant.mutant!.power);

  const lockedWave = engageMilitaryWave(mutant, 1);
  assert.equal(lockedWave.life.mutant!.militaryWavesDefeated, 0);

  // Every annual event picked in Mutant mode is strictly category === 'mutant'
  for (let age = 1; age < awakeAge; age++) {
    const ev = pickGroundedMutantLifeEvent({ ...mutant, age }, () => 0.3);
    if (ev) {
      assert.equal(ev.category, 'mutant', `Non-mutant event ${ev.id} leaked into Mutant run at age ${age}`);
    }
  }

  // Aging to awakeningAge triggers pendingAwakening strictly below age 18
  for (let i = 0; i < awakeAge; i++) {
    mutant = ageUpOneYear(mutant, () => 0.95).life;
  }
  assert.equal(mutant.age, awakeAge);
  assert.ok(mutant.age < 18);
  assert.equal(mutant.mutant?.pendingAwakening, true);

  // Completing Awakening unlocks abilities & awards awakening Power surge
  const awakeRes = completeMutantAwakening(mutant, 'void_shadow');
  assert.equal(awakeRes.life.mutant?.awakened, true);
  assert.equal(awakeRes.life.mutant?.pendingAwakening, false);
  assert.ok(awakeRes.life.mutant!.power > mutant.mutant!.power);

  // Class-exclusive 3-card drafts strictly return cards of the player's archetype for all 4 classes
  for (const arch of ['void_shadow', 'omega_plasma', 'psionic', 'soul_reaper'] as const) {
    const cards = rollClassPowerUpChoices(arch, {}, () => 0.4);
    assert.equal(cards.length, 3);
    for (const c of cards) {
      assert.equal(c.archetype, arch);
    }
  }

  // Destroy Humanity boss scaling rises cleanly above 8.4B Power
  const baseDestroy = computeDestroyHumanityScaling(HUMANITY_POWER_THRESHOLD);
  const highDestroy = computeDestroyHumanityScaling(HUMANITY_POWER_THRESHOLD * 10);
  assert.ok(highDestroy.maxHp > baseDestroy.maxHp);
  assert.ok(highDestroy.damageMultiplier > baseDestroy.damageMultiplier);

  // All 3 Mutant Minigames resolve rewards cleanly
  const mgSoul = resolveSoulSiphonMinigame(awakeRes.life, 90, 8);
  assert.ok(mgSoul.life.mutant!.power > awakeRes.life.mutant!.power);

  const mgSanity = resolveGeneticStabilizeMinigame({ ...awakeRes.life, sanity: 30 }, 92);
  assert.ok(mgSanity.life.sanity > 30);

  const mgMind = resolveMindInfiltrationMinigame(awakeRes.life, true, 18);
  assert.ok(mgMind.life.cash > awakeRes.life.cash);
});

test('Suite F: Post-Victory New God of the World Sandbox — Apotheosis, Century Time-Skips, World Genesis, Laws, Megastructures, Pantheon, Cosmic Battles & 3 Exclusive Godhood Ribbons', () => {
  let apex = createNewLife(
    { ...baseConfig, isMutant: true, mutantArchetype: 'omega_plasma' },
    () => 0.5
  );
  apex = {
    ...apex,
    age: 30,
    mutant: { ...apex.mutant!, awakened: true, power: HUMANITY_POWER_THRESHOLD * 2 },
  };

  // Victory in Destroy Humanity triggers Apotheosis Modal (does NOT immediately kill player)
  const bossWin = resolveDestroyHumanityBattle(apex, 'victory');
  assert.equal(bossWin.life.alive, true);
  assert.equal(bossWin.life.mutant?.pendingApotheosis, true);

  // Branch 1: Leave Earth in Ashes -> Apex World Ender ribbon
  const ashes = concludeAsWorldEnder(bossWin.life);
  assert.equal(ashes.life.alive, false);
  assert.equal(createTombstone(ashes.life).ribbonId, 'worldDestroyer');

  // Branch 2: Ascend as World's New God -> Immortal Sandbox
  let god = ascendToGodhood(bossWin.life).life;
  assert.equal(god.alive, true);
  assert.equal(god.godhood?.active, true);
  assert.ok((god.godhood?.divinePower ?? 0) >= HUMANITY_POWER_THRESHOLD);

  // Century time-skip (+100 Years) advances age past 1,000 without dying
  for (let i = 0; i < 12; i++) {
    god = advanceGodYears(god, 100, () => 0.9).life;
  }
  assert.equal(god.alive, true);
  assert.ok(god.age >= 1200);
  assert.ok((god.godhood?.yearsAsGod ?? 0) >= 1200);

  // Seed New Humanity across Neo-Realms
  const seeded = seedNewHumanity(god, 'VN');
  assert.ok((seeded.life.godhood?.worldPopulation ?? 0) > (god.godhood?.worldPopulation ?? 0));
  god = seeded.life;

  // World Laws & Divine Actions shift Faith vs Dread
  god = setWorldLaw(god, 'harmony').life;
  assert.equal(god.godhood?.worldLaw, 'harmony');
  const miracled = performGodAction(god, 'miracle', () => 0.3);
  assert.ok((miracled.life.godhood?.faith ?? 0) >= (god.godhood?.faith ?? 0));
  god = miracled.life;

  // Build all 3 Cosmic Megastructures (boost Divine Power pool first)
  god = { ...god, godhood: { ...god.godhood!, divinePower: 500_000_000_000_000 } };
  god = constructMegastructure(god, 'elysium_rings').life;
  god = constructMegastructure(god, 'dyson_sphere').life;
  god = constructMegastructure(god, 'astral_citadel').life;
  assert.equal(god.godhood?.megastructures.length, 3);

  // Pantheon: Anoint Mortal Champion, Resurrect Past Loved One, Manage Devotion & Defeat Outer Void Leviathan
  god = anointMortalChampion(god, 'VN', () => 0.2).life;
  assert.ok((god.godhood?.pantheon.length ?? 0) >= 1);
  const deadParent = god.relationships.find((p) => p.role === 'mother')!;
  const godWithDeadParent: LifeState = {
    ...god,
    relationships: god.relationships.map((p) => (p.id === deadParent.id ? { ...p, alive: false } : p)),
  };
  const resurrected = resurrectLovedOne(godWithDeadParent, deadParent.id);
  assert.ok(resurrected.life.godhood!.pantheon.some((d) => d.origin === 'resurrected'));
  god = resurrected.life;

  const champId = god.godhood!.pantheon[0].id;
  god = interactPantheonDemigod(god, champId, 'bless').life;

  const levReq = createOuterVoidLeviathanRequest(1);
  const levWin = resolveCosmicBattleOutcome(god, levReq, 'victory');
  assert.equal(levWin.life.godhood?.leviathansDefeated, 1);
  god = levWin.life;

  // Eternal Slumber awards Exclusive Godhood Ribbons cleanly
  const cosmicArchSlumber = enterEternalSlumber(god);
  assert.equal(cosmicArchSlumber.life.alive, false);
  assert.equal(createTombstone(cosmicArchSlumber.life).ribbonId, 'cosmicArchitect');

  const benevolentGod: LifeState = {
    ...god,
    godhood: { ...god.godhood!, megastructures: ['elysium_rings'], era: 'interstellar_empire', faith: 92, dread: 10 },
  };
  assert.equal(determineLifeRibbon(enterEternalSlumber(benevolentGod).life), 'benevolentCreator');

  const dreadGod: LifeState = {
    ...god,
    godhood: { ...god.godhood!, megastructures: [], faith: 15, dread: 94, yearsAsGod: 300, cataclysmsUnleashed: 4 },
  };
  assert.equal(determineLifeRibbon(enterEternalSlumber(dreadGod).life), 'sovereignOfDread');
});

test('Suite G: End-to-End Regression — Ages 0-5 Null GPAs & Age-6 Tutor, 2-Question Hard Library Cram, Age 18+ Living Expenses & Homelessness, 3-Slot Partial Save Hydration & Non-Mutant Heir Theme Isolation', () => {
  // 1. Ages 0-5 strictly initialize all stage GPAs & scholarship to null (never 2.97), unlocking at Age 6
  let kid = createNewLife({ ...baseConfig, countryCode: 'VN', familyBackground: 'middle' }, () => 0.5);
  for (let age = 0; age <= 5; age++) {
    assert.equal(kid.age, age);
    assert.equal(kid.education.primaryGpa, null, `primaryGpa must be null at age ${age}`);
    assert.equal(kid.education.middleSchoolGpa, null, `middleSchoolGpa must be null at age ${age}`);
    assert.equal(kid.education.highSchoolGpa, null, `highSchoolGpa must be null at age ${age}`);
    assert.equal(kid.education.uniGpa, null, `uniGpa must be null at age ${age}`);
    assert.equal(kid.education.meritScholarshipPct, null, `meritScholarshipPct must be null at age ${age}`);
    if (age < 5) kid = ageUpOneYear(kid, () => 0.95).life;
  }
  kid = ageUpOneYear(kid, () => 0.95).life;
  assert.equal(kid.age, 6);
  assert.equal(typeof kid.education.primaryGpa, 'number');

  // 2-question hard mode for Library Cram returns 2 distinct questions and applies full/partial mastery
  const cramQuestions = pickStudyQuizQuestions(kid, 'hard', () => 0.25);
  assert.equal(cramQuestions.length, 2);
  assert.notEqual(cramQuestions[0].id, cramQuestions[1].id);
  const cramPartial = resolveStudyQuizAction(kid, 'hard', cramQuestions[1], cramQuestions[1].correctIndex, {
    correctCount: 1,
    totalCount: 2,
  });
  assert.ok(cramPartial.life.stats.smarts > kid.stats.smarts);

  // Private child tutoring strictly gated to child Age >= 6
  const parentWithAge5: LifeState = {
    ...kid,
    age: 34,
    cash: 25_000,
    relationships: [
      ...kid.relationships,
      {
        id: 'child_five',
        name: 'Minh An',
        role: 'child',
        gender: 'female',
        age: 5,
        relationship: 85,
        alive: true,
        childStats: {
          smarts: 55,
          discipline: 60,
          martialArtsLevel: 0,
          academicPush: false,
          careerTrackBonus: false,
        },
      },
    ],
  };
  const blockedTutor = performParentingAction(parentWithAge5, 'child_five', 'tutor');
  assert.equal(blockedTutor.life.cash, 25_000);
  const parentWithAge6: LifeState = {
    ...parentWithAge5,
    relationships: parentWithAge5.relationships.map((r) =>
      r.id === 'child_five' ? { ...r, age: 6 } : r
    ),
  };
  const allowedTutor = performParentingAction(parentWithAge6, 'child_five', 'tutor');
  assert.ok(allowedTutor.life.cash < 25_000);

  // 2. Age 18+ living expenses: after-tax net income, 50/50 married rent, +45% gym groceries, 4G, transit vs car gas, homelessness -10 stats & 20% mortality at 0% stats
  let adult = createNewLife({ ...baseConfig, countryCode: 'US', familyBackground: 'average' }, () => 0.5);
  adult = {
    ...adult,
    age: 24,
    cash: 15_000,
    housing: {
      activeRentalTierId: 'studio_budget',
      livingWithParents: false,
      kickedOutByParents: false,
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
    },
  };
  const studioRent = getAnnualRentUsd('studio_budget', 'US');
  const singleBreakdown = computeAnnualLivingBreakdown({
    life: adult,
    grossIncomeUsd: 60_000,
    taxDeductedUsd: 12_000,
    netIncomeUsd: 48_000,
    effectiveTaxRatePct: 20,
    housingSituation: 'rented',
    housingLabel: { en: 'Budget Studio', vi: 'Studio Tiết kiệm' },
    housingRentUsd: studioRent,
    rentCoveredByParents: false,
    gymActive: false,
    energyShockActive: false,
    otherUpkeepUsd: 0,
  });
  const gymBreakdown = computeAnnualLivingBreakdown({
    life: { ...adult, actedThisYear: { act_gym: true } },
    grossIncomeUsd: 60_000,
    taxDeductedUsd: 12_000,
    netIncomeUsd: 48_000,
    effectiveTaxRatePct: 20,
    housingSituation: 'rented',
    housingLabel: { en: 'Budget Studio', vi: 'Studio Tiết kiệm' },
    housingRentUsd: studioRent,
    rentCoveredByParents: false,
    gymActive: true,
    energyShockActive: false,
    otherUpkeepUsd: 0,
  });
  assert.equal(gymBreakdown.groceriesUsd, Math.round(singleBreakdown.groceriesUsd * 1.45));
  assert.ok(singleBreakdown.internet4gUsd > 0);
  assert.equal(singleBreakdown.transportMode, 'transit');

  const carOwnerBreakdown = computeAnnualLivingBreakdown({
    life: {
      ...adult,
      assets: [
        {
          uid: 'car_1',
          templateId: 'supercar',
          category: 'vehicle',
          name: { en: 'Supercar', vi: 'Siêu xe' },
          purchasePrice: 12000,
          currentValue: 10000,
          annualUpkeep: 600,
          condition: 90,
          purchasedAge: 23,
        },
      ],
    },
    grossIncomeUsd: 60_000,
    taxDeductedUsd: 12_000,
    netIncomeUsd: 48_000,
    effectiveTaxRatePct: 20,
    housingSituation: 'rented',
    housingLabel: { en: 'Budget Studio', vi: 'Studio Tiết kiệm' },
    housingRentUsd: studioRent,
    rentCoveredByParents: false,
    gymActive: false,
    energyShockActive: false,
    otherUpkeepUsd: 600,
  });
  assert.equal(carOwnerBreakdown.transportMode, 'car_gas');
  assert.ok(carOwnerBreakdown.transportUsd > singleBreakdown.transportUsd);

  // Married dual-income splits rent 50/50 cleanly during Age Up
  const marriedAdult: LifeState = {
    ...adult,
    relationships: [
      ...adult.relationships,
      {
        id: 'spouse_1',
        name: 'Elena',
        role: 'spouse',
        gender: 'female',
        age: 24,
        relationship: 90,
        alive: true,
        annualIncome: 65_000,
      },
    ],
  };
  const marriedAged = ageUpOneYear(marriedAdult, () => 0.95).life;
  const marriedExpenseLog = marriedAged.logs.find((entry) => Boolean(entry.expenseBreakdown));
  assert.ok(marriedExpenseLog?.expenseBreakdown);
  assert.equal(marriedExpenseLog!.expenseBreakdown!.spouseRentShareUsd, Math.round(studioRent * 0.5));

  // Homelessness applies -5 Health, -3 Looks, -10 Happiness, -10 Smarts per year and triggers 20% mortality check when stats hit 0%
  const homelessAdult: LifeState = {
    ...adult,
    cash: 0,
    stats: { happiness: 50, health: 50, smarts: 50, looks: 50 },
    housing: {
      activeRentalTierId: null,
      livingWithParents: false,
      kickedOutByParents: true,
      rentCoveredThisYearByParent: false,
      homelessYears: 1,
    },
  };
  const homelessAged = ageUpOneYear(homelessAdult, () => 0.95);
  assert.ok(homelessAged.life.stats.health <= 45);
  assert.ok(homelessAged.life.stats.happiness <= 40);
  assert.ok(homelessAged.life.stats.smarts <= 40);
  assert.ok(homelessAged.life.stats.looks <= 47);

  const zeroStatHomeless: LifeState = {
    ...homelessAdult,
    stats: { happiness: 0, health: 0, smarts: 0, looks: 0 },
  };
  const homelessDeath = ageUpOneYear(zeroStatHomeless, () => 0.05);
  assert.equal(homelessDeath.died, true);

  // 3. All 3 localStorage save slots hydrate older/partial/corrupted objects safely with fallbacks
  const partialLegacySave = {
    version: 1,
    language: 'vi',
    currency: 'VND',
    activeSlotIndex: 2,
    slots: [
      {
        id: 'slot0',
        name: 'Old Save',
        age: 4,
        alive: true,
        cash: 500,
        stats: { happiness: 70, health: 80, smarts: 60, looks: 50 },
        relationships: [],
        assets: [],
        logs: [],
        education: { stage: 'none', gpa: 0, primaryGpa: 2.97 },
      },
      { corrupted: true },
      {
        id: 'slot2',
        name: 'Partial Adult',
        age: 25,
        alive: true,
        cash: 9000,
        stats: { happiness: 65, health: 75, smarts: 70, looks: 60 },
        relationships: [],
        assets: [],
        logs: [],
      },
    ],
    unlockedRibbons: ['cosmicArchitect', 'benevolentCreator', 'sovereignOfDread', 'invalidRibbonId'],
  };
  const hydrated = normalizeSaveData(partialLegacySave);
  assert.equal(hydrated.version, 2);
  assert.equal(hydrated.slots.length, 3);
  assert.equal(hydrated.slots[0]?.education.primaryGpa, null); // Age 4 forced to null
  assert.equal(hydrated.slots[1], null); // Corrupted slot safely dropped
  assert.equal(hydrated.slots[2]?.name, 'Partial Adult');
  assert.equal(hydrated.activeLife?.id, 'slot2');
  assert.ok(hydrated.unlockedRibbons.includes('cosmicArchitect'));
  assert.ok(hydrated.unlockedRibbons.includes('benevolentCreator'));
  assert.ok(hydrated.unlockedRibbons.includes('sovereignOfDread'));

  // Non-mutant heir via continueAsChild completely resets Mutant & Godhood themes/state
  let godParent = createNewLife({ ...baseConfig, isMutant: true, mutantArchetype: 'void_shadow' }, () => 0.5);
  godParent = {
    ...godParent,
    age: 35,
    mutant: { ...godParent.mutant!, awakened: true, power: HUMANITY_POWER_THRESHOLD * 2 },
  };
  const godAscended = ascendToGodhood(resolveDestroyHumanityBattle(godParent, 'victory').life).life;
  const deadGodWithChild: LifeState = {
    ...enterEternalSlumber(godAscended).life,
    relationships: [
      ...godAscended.relationships,
      {
        id: 'mortal_heir',
        name: 'Normal Heir',
        role: 'child',
        gender: 'male',
        age: 18,
        relationship: 90,
        alive: true,
      },
    ],
  };
  const nonMutantHeir = continueAsChild(deadGodWithChild, 'mortal_heir', () => 0.9)!;
  assert.equal(nonMutantHeir.isMutant, false);
  assert.equal(nonMutantHeir.mutant, null);
  assert.equal(nonMutantHeir.godhood, null);
  assert.equal(nonMutantHeir.worldDestroyed, false);
  assert.equal(nonMutantHeir.sanity, 100);

  // 4. Lower-level Bullet-Hell config is gentler than endgame Destroy Humanity
  const lowSwatCfg = getBulletHellEncounterConfig(createBulletHellRequest(1, 'wave'), 500_000);
  const endgameCfg = getBulletHellEncounterConfig(
    createDestroyHumanityBulletHellRequest(HUMANITY_POWER_THRESHOLD),
    HUMANITY_POWER_THRESHOLD
  );
  assert.ok(lowSwatCfg.fireRateScale < 1.0);
  assert.ok(lowSwatCfg.bulletSpeedMult < 1.0);
  assert.ok(lowSwatCfg.fireRateScale < endgameCfg.fireRateScale);
  assert.ok(lowSwatCfg.enemyHpMult < endgameCfg.enemyHpMult);
});

// ==================== SUITE H: MULTI-STAGE BRANCHING EVENT ENGINE ====================

test('Suite H1: All 18+ multi-stage branching event trees have valid graphs and complete EN/VI prose', () => {
  assert.ok(
    ALL_MULTI_STAGE_EVENTS.length >= 18,
    `Expected at least 18 multi-stage events, found ${ALL_MULTI_STAGE_EVENTS.length}`
  );
  const seenIds = new Set<string>();
  const categories = new Set<string>();
  for (const spec of ALL_MULTI_STAGE_EVENTS) {
    assert.ok(!seenIds.has(spec.id), `Duplicate event id: ${spec.id}`);
    seenIds.add(spec.id);
    categories.add(spec.category);
    assert.ok(spec.title.en.trim().length > 0 && spec.title.vi.trim().length > 0);
    assert.ok(spec.nodes[spec.entryNodeId], `Missing entry node for ${spec.id}`);
    for (const [nodeId, node] of Object.entries(spec.nodes)) {
      assert.equal(node.id, nodeId);
      assert.ok(node.prompt.en.trim().length > 0 && node.prompt.vi.trim().length > 0);
      assert.ok(node.choices.length >= 1, `Node ${spec.id}.${nodeId} must have choices`);
      for (const ch of node.choices) {
        assert.ok(ch.label.en.trim().length > 0 && ch.label.vi.trim().length > 0);
        assert.ok(ch.outcomes.length >= 1);
        for (const out of ch.outcomes) {
          assert.ok(out.text.en.trim().length > 0 && out.text.vi.trim().length > 0);
          if (out.nextNodeId) {
            assert.ok(
              spec.nodes[out.nextNodeId],
              `Broken nextNodeId ${out.nextNodeId} in ${spec.id}.${nodeId}`
            );
          }
        }
      }
    }
  }
  assert.ok(categories.has('paranormal'));
  assert.ok(categories.has('robbery'));
  assert.ok(categories.has('stalker'));
  assert.ok(categories.has('dilemma'));
  assert.ok(categories.has('arc_followup'));
});

test('Suite H2: 3-stage paranormal haunting tree clears haunted flag, interpolates country tokens, and appends unified summary log', () => {
  let life = createNewLife(
    { ...baseConfig, countryCode: 'JP', stats: { happiness: 70, health: 80, smarts: 88, looks: 70 } },
    () => 0.5
  );
  life = {
    ...life,
    age: 26,
    cash: 25_000,
    karma: 80,
    assets: [
      {
        uid: 'haunted_home_1',
        templateId: 'suburban_house',
        category: 'realestate',
        icon: 'realestate',
        name: { en: 'Suburban House', vi: 'Nhà phố Ngoại ô' },
        purchasePrice: 320_000,
        currentValue: 320_000,
        annualUpkeep: 6200,
        condition: 85,
        purchasedAge: 24,
        housingStatus: 'live_in',
        haunted: true,
      },
    ],
  };

  const spec = getMultiStageEventById('para_hallway_footsteps')!;
  const active1 = createActiveMultiStageEvent(spec, life);
  assert.equal(active1.stageNumber, 1);
  // Country localization injects Shinto Kannushi priest for Japan
  assert.ok(active1.contextVars.exorcist.en.includes('Shinto'));

  // Stage 1 -> Stage 2 (research_history with high smarts)
  const step1 = resolveMultiStageChoice(life, active1, 'research_history', () => 0.1);
  assert.equal(step1.completed, false);
  assert.equal(step1.nextActiveEvent?.stageNumber, 2);
  assert.ok(step1.nextActiveEvent?.lastStepOutcomeText?.en.includes(life.cityName.en));

  // Stage 2 -> Stage 3 (open_vault)
  const step2 = resolveMultiStageChoice(step1.life, step1.nextActiveEvent!, 'open_vault', () => 0.1);
  assert.equal(step2.completed, false);
  assert.equal(step2.nextActiveEvent?.stageNumber, 3);

  // Stage 3 -> Terminal resolution (deliver_testament_keep_gold)
  const prevLogLen = step2.life.logs.length;
  const step3 = resolveMultiStageChoice(
    step2.life,
    step2.nextActiveEvent!,
    'deliver_testament_keep_gold',
    () => 0.1
  );
  assert.equal(step3.completed, true);
  assert.equal(step3.nextActiveEvent, null);
  assert.equal(step3.life.assets[0].haunted, false);
  assert.ok(step3.life.cash > life.cash);
  assert.equal(step3.life.logs.length, prevLogLen + 1);
  assert.ok(step3.life.logs[step3.life.logs.length - 1].text.en.includes('3:00 AM Hallway Footsteps'));
  assert.ok(step3.life.logs[step3.life.logs.length - 1].text.vi.includes('Tiếng Bước Chân Lúc 3 Giờ Sáng'));
});

test('Suite H3: Live stat-weighted branches, named medical injuries + Hospital/Therapy cure, lethal self-defense trial, and Mutant counter-turn', () => {
  let baseLife = createNewLife(
    { ...baseConfig, countryCode: 'US', stats: { happiness: 70, health: 85, smarts: 80, looks: 70 } },
    () => 0.5
  );
  baseLife = { ...baseLife, age: 25, cash: 15_000 };

  const mugSpec = getMultiStageEventById('rob_alley_mugging')!;
  const martialChoice = mugSpec.nodes.s1.choices.find((c) => c.id === 'martial_counter')!;
  const untrainedWeight = computeEffectiveOutcomeWeight(martialChoice.outcomes[0], baseLife);
  const blackBeltLife: LifeState = {
    ...baseLife,
    martialArts: {
      styleId: 'mma',
      styleName: { en: 'MMA', vi: 'MMA' },
      beltIndex: 4,
      tournamentsWon: 2,
    },
  };
  const trainedWeight = computeEffectiveOutcomeWeight(martialChoice.outcomes[0], blackBeltLife);
  assert.ok(trainedWeight > untrainedWeight, 'Martial Arts belt must increase disarm outcome weight');
  assert.equal(isChoiceQualificationMet(blackBeltLife, 'martial_arts'), true);

  // Lethal self-defense routes into CourtroomTrialModal via pendingTrial
  const activeMug = createActiveMultiStageEvent(mugSpec, baseLife);
  const mugS2 = resolveMultiStageChoice(baseLife, activeMug, 'martial_counter', () => 0.99);
  assert.equal(mugS2.nextActiveEvent?.currentNodeId, 's2_standoff');
  const mugS3 = resolveMultiStageChoice(mugS2.life, mugS2.nextActiveEvent!, 'use_weapon_force', () => 0.05);
  assert.equal(mugS3.nextActiveEvent?.currentNodeId, 's3_legal_aftermath');
  const mugFinal = resolveMultiStageChoice(mugS3.life, mugS3.nextActiveEvent!, 'face_court_defense', () => 0.5);
  assert.equal(mugFinal.completed, true);
  assert.ok(mugFinal.life.pendingTrial !== null, 'Lethal self-defense must populate pendingTrial');

  // Injury infliction -> annual drain -> Hospital treatment heals cleanly
  const mugInjured = resolveMultiStageChoice(mugS2.life, mugS2.nextActiveEvent!, 'use_weapon_force', () => 0.99);
  assert.ok((mugInjured.life.medicalInjuries?.length ?? 0) === 1);
  const injury = mugInjured.life.medicalInjuries![0];
  assert.equal(injury.type, 'stab_wound');
  const healthBeforeCure = mugInjured.life.stats.health;
  const cured = treatMedicalInjury(mugInjured.life, injury.id);
  assert.equal(cured.life.medicalInjuries?.length, 0);
  assert.ok(cured.life.stats.health > healthBeforeCure);
  assert.ok(cured.life.cash < mugInjured.life.cash);

  // Mutant power choice is hidden from normal human, visible to awakened Mutant on Cipher Killer
  const killerSpec = getMultiStageEventById('stalk_cipher_killer')!;
  const humanChoices = getVisibleNodeChoices(killerSpec.nodes.s2_station_shadow, baseLife);
  assert.equal(
    humanChoices.some((c) => c.id === 'mutant_counter_killer'),
    false
  );
  let mutantLife = createNewLife({ ...baseConfig, isMutant: true }, () => 0.5);
  mutantLife = {
    ...mutantLife,
    age: 22,
    mutant: { ...mutantLife.mutant!, awakened: true, power: 50_000_000 },
  };
  const mutantChoices = getVisibleNodeChoices(killerSpec.nodes.s2_station_shadow, mutantLife);
  assert.equal(
    mutantChoices.some((c) => c.id === 'mutant_counter_killer'),
    true
  );
  const killerActive = {
    ...createActiveMultiStageEvent(killerSpec, mutantLife),
    currentNodeId: 's2_station_shadow',
    stageNumber: 2,
  };
  const mutantWin = resolveMultiStageChoice(mutantLife, killerActive, 'mutant_counter_killer', () => 0.5);
  assert.equal(mutantWin.completed, true);
  assert.equal(mutantWin.died, false);
  assert.ok(mutantWin.life.cash >= mutantLife.cash + 15_000);
});

test('Suite H4: Delayed multi-year story arcs trigger 1-5 years later via ageUpOneYear and legacy saves hydrate safely', () => {
  let life = createNewLife(
    { ...baseConfig, countryCode: 'VN', stats: { happiness: 75, health: 85, smarts: 80, looks: 70 } },
    () => 0.5
  );
  life = { ...life, age: 24, cash: 20_000, housing: { activeRentalTierId: 'studio_budget', livingWithParents: false, kickedOutByParents: false, rentCoveredThisYearByParent: false, homelessYears: 0 } };

  // Completing the unattended briefcase kindly schedules arc_stranger_repayment 2-5 years later
  const briefcaseSpec = getMultiStageEventById('dil_station_briefcase')!;
  const active = createActiveMultiStageEvent(briefcaseSpec, life);
  const res = resolveMultiStageChoice(life, active, 'turn_in_station_police', () => 0.0); // delay = minYears (2)
  assert.equal(res.completed, true);
  assert.equal(res.life.scheduledStoryArcs?.length, 1);
  assert.equal(res.life.scheduledStoryArcs![0].arcEventId, 'arc_stranger_repayment');
  assert.equal(res.life.scheduledStoryArcs![0].triggerAge, 26);

  // Age 1 year -> age 25 (arc not yet due)
  const age25 = ageUpOneYear(res.life, () => 0.95);
  assert.equal(age25.life.scheduledStoryArcs?.length, 1);

  // Age 1 more year -> age 26 (delayed arc triggers automatically and is consumed!)
  const age26 = ageUpOneYear(age25.life, () => 0.95);
  assert.equal(age26.multiStageEvent?.specId, 'arc_stranger_repayment');
  assert.equal(age26.life.scheduledStoryArcs?.length, 0);

  // Partial legacy localStorage save safely hydrates new fields without crashing
  const hydrated = normalizeSaveData({
    version: 1,
    activeSlotIndex: 0,
    slots: [
      {
        id: 'legacy_v1',
        name: 'Legacy User',
        age: 30,
        alive: true,
        cash: 5000,
        stats: { happiness: 70, health: 70, smarts: 70, looks: 70 },
        relationships: [],
        assets: [],
        logs: [],
      },
      null,
      null,
    ],
  });
  assert.deepEqual(hydrated.slots[0]?.medicalInjuries, []);
  assert.deepEqual(hydrated.slots[0]?.scheduledStoryArcs, []);
  assert.equal(hydrated.slots[0]?.poltergeistCurseYears, 0);

  // Interpolation helper cleanly replaces tokens in both EN and VI
  const interpolated = interpolateLocalizedText(
    { en: 'Alert {police} in {city}', vi: 'Báo {police} tại {city}' },
    {
      police: { en: 'Metro Police', vi: 'Cảnh sát Đô thị' },
      city: { en: 'Hanoi', vi: 'Hà Nội' },
    }
  );
  assert.equal(interpolated.en, 'Alert Metro Police in Hanoi');
  assert.equal(interpolated.vi, 'Báo Cảnh sát Đô thị tại Hà Nội');
});

// ==================== SUITE I: DECADE PACING & VIETNAMESE AUTO USD->VND EVENTS ====================

test('Suite I1: Two-pool pacing — ordinary/daily events fire actively (~50-70/80 yrs) while rare special encounters average ~1 per 10 years with strict 6-year cooldown and zero collisions', () => {
  // 1. Direct verification of the rare special encounter probability curve
  assert.equal(getSpecialEncounterTriggerProbability(12, -99), 0);
  assert.equal(getSpecialEncounterTriggerProbability(13, -99), 0);
  assert.equal(getSpecialEncounterTriggerProbability(14, -99), 0.15);
  assert.equal(getSpecialEncounterTriggerProbability(20, 14), 0); // 6 years elapsed => strict quiet cooldown
  assert.equal(getSpecialEncounterTriggerProbability(21, 14), 0.15); // 7 years elapsed
  assert.equal(getSpecialEncounterTriggerProbability(23, 14), 0.25); // 9 years elapsed
  assert.equal(getSpecialEncounterTriggerProbability(28, 14), 1.0); // 14 years elapsed => guaranteed
  assert.equal(getMultiStageEventTriggerProbability(20, 14), 0);

  // 2. Legacy save migration defaults missing lastSpecialEncounterAge to -99 without crashing
  const hydrated = normalizeSaveData({
    version: 2,
    activeSlotIndex: 0,
    slots: [
      {
        id: 'old_save_no_tracker',
        name: 'Migrated Citizen',
        age: 28,
        alive: true,
        cash: 12000,
        stats: { happiness: 75, health: 80, smarts: 75, looks: 70 },
        relationships: [],
        assets: [],
        logs: [],
      },
      null,
      null,
    ],
  });
  assert.equal(hydrated.slots[0]?.lastSpecialEncounterAge, -99);

  // 3. Deterministic 25x 80-year simulation verifying BOTH pools independently
  const makeSeededRng = (seed: number) => {
    let state = seed >>> 0;
    return () => {
      state = (state * 1664525 + 1013904223) >>> 0;
      return state / 0x100000000;
    };
  };

  const RUNS = 25;
  let totalOrdinaryEvents = 0;
  let totalSpecialEncounters = 0;

  for (let run = 0; run < RUNS; run++) {
    const rng = makeSeededRng(1337 + run * 7919);
    let life = createNewLife(
      {
        ...baseConfig,
        countryCode: 'VN',
        familyBackground: 'middle',
        stats: { happiness: 85, health: 95, smarts: 80, looks: 75 },
      },
      rng
    );
    assert.equal(life.lastSpecialEncounterAge, -99);

    let lastSpecialAge = -99;
    let runOrdinaryCount = 0;
    let runSpecialCount = 0;

    for (let yr = 0; yr < 80; yr++) {
      // Keep citizen housed, solvent, and healthy with longevity bonus so all 25 runs reach Age 80 cleanly
      life = {
        ...life,
        cash: Math.max(life.cash, 250_000),
        longevityBonusYears: 25,
        stats: { ...life.stats, health: Math.max(life.stats.health, 85), happiness: Math.max(life.stats.happiness, 75) },
        housing:
          life.age >= 17
            ? {
                activeRentalTierId: 'two_bed_standard',
                livingWithParents: false,
                kickedOutByParents: false,
                rentCoveredThisYearByParent: false,
                homelessYears: 0,
              }
            : life.housing,
      };

      const prevLogCount = life.logs.length;
      const res = ageUpOneYear(life, rng);
      life = res.life;

      // Never collide a random special encounter and a random ordinary event on the same age-up!
      assert.ok(
        !(res.multiStageEvent && res.event),
        `Collision detected at age ${life.age}: both multiStageEvent and event fired simultaneously`
      );

      if (res.multiStageEvent && isSpecialEncounterCategory(res.multiStageEvent.category)) {
        if (lastSpecialAge >= 0) {
          const gap = life.age - lastSpecialAge;
          assert.ok(
            gap >= 7,
            `Strict 6-year rare encounter cooldown violated in run ${run}: ages ${lastSpecialAge} and ${life.age} (gap=${gap})`
          );
        }
        lastSpecialAge = life.age;
        runSpecialCount += 1;
        assert.equal(life.lastSpecialEncounterAge, life.age);
      } else if (res.multiStageEvent || res.event) {
        // Ordinary/daily event MUST NOT stamp lastSpecialEncounterAge!
        assert.notEqual(
          life.lastSpecialEncounterAge,
          life.age,
          `Ordinary event at age ${life.age} must not stamp lastSpecialEncounterAge`
        );
        runOrdinaryCount += 1;
      } else {
        // Quiet years still produce clean annual/ambient updates in the Life Event Feed
        assert.ok(
          life.logs.length > prevLogCount,
          `Expected ambient/annual feed update on quiet age ${life.age}`
        );
      }
    }

    totalOrdinaryEvents += runOrdinaryCount;
    totalSpecialEncounters += runSpecialCount;
  }

  const avgOrdinaryPer80 = totalOrdinaryEvents / RUNS;
  const avgSpecialPer80 = totalSpecialEncounters / RUNS;
  assert.ok(
    avgOrdinaryPer80 >= 48 && avgOrdinaryPer80 <= 70,
    `Expected ~50-70 ordinary/daily events per 80-year run, got ${avgOrdinaryPer80.toFixed(2)}`
  );
  assert.ok(
    avgSpecialPer80 >= 5.5 && avgSpecialPer80 <= 10.5,
    `Expected ~6-10 rare special encounters per 80-year run (~1/10 yrs), got ${avgSpecialPer80.toFixed(2)}`
  );

  // 4. Mutant Mode grounded events remain active (NOT locked behind 10-year cooldown!)
  const mutantRng = makeSeededRng(4242);
  let mutantLife = createNewLife(
    { ...baseConfig, isMutant: true, mutantArchetype: 'psionic', stats: { happiness: 85, health: 95, smarts: 80, looks: 75 } },
    mutantRng
  );
  let mutantEventsIn20Yrs = 0;
  for (let yr = 0; yr < 20; yr++) {
    mutantLife = {
      ...mutantLife,
      cash: Math.max(mutantLife.cash, 100_000),
      sanity: 85,
      stats: { ...mutantLife.stats, health: 90, happiness: 85 },
      housing: mutantLife.age >= 17 ? { activeRentalTierId: 'two_bed_standard', livingWithParents: false, kickedOutByParents: false, rentCoveredThisYearByParent: false, homelessYears: 0 } : mutantLife.housing,
    };
    const r = ageUpOneYear(mutantLife, mutantRng);
    mutantLife = r.life;
    if (r.event || r.multiStageEvent) mutantEventsIn20Yrs += 1;
  }
  assert.ok(
    mutantEventsIn20Yrs >= 8,
    `Expected Mutant Mode to remain active (~12-16 events in 20 yrs), got ${mutantEventsIn20Yrs}`
  );

  // 5. Mandatory milestones (Age 18, scheduled story arcs, Mutant Awakening) are EXEMPT from all cooldowns
  let teen = createNewLife(
    { ...baseConfig, countryCode: 'VN', stats: { happiness: 80, health: 90, smarts: 82, looks: 75 } },
    () => 0.5
  );
  for (let i = 0; i < 17; i++) teen = ageUpOneYear(teen, () => 0.95).life;
  assert.equal(teen.age, 17);
  teen = {
    ...teen,
    lastSpecialEncounterAge: 16,
    scheduledStoryArcs: [
      {
        id: 'arc_cooldown_test',
        arcEventId: 'arc_stranger_repayment',
        triggerAge: 18,
        sourceEventId: 'dil_station_briefcase',
      },
    ],
  };
  const age18Res = ageUpOneYear(teen, () => 0.5);
  assert.equal(age18Res.life.age, 18);
  assert.equal(age18Res.triggerAge18Milestone, true);
  assert.equal(age18Res.life.education.stage, 'graduated');
  assert.equal(age18Res.multiStageEvent?.specId, 'arc_stranger_repayment');
  assert.equal(age18Res.life.scheduledStoryArcs?.length, 0);

  // Mutant Awakening is also exempt from cooldown
  let youngMutant = createNewLife({ ...baseConfig, isMutant: true }, () => 0.5);
  const awakenAge = youngMutant.mutant!.awakeningAge ?? 13;
  youngMutant = {
    ...youngMutant,
    age: awakenAge - 1,
    lastSpecialEncounterAge: awakenAge - 1,
  };
  const awakenRes = ageUpOneYear(youngMutant, () => 0.5);
  assert.equal(awakenRes.triggerMutantAwakening, true);
});

test('Suite I2: Vietnamese language automatically converts all event currency from base USD to VND with zero raw $ strings', () => {
  // 1. Unified formatEventCurrency helper converts USD -> VND whenever lang === 'vi' (even if currency === 'USD')
  assert.equal(formatEventCurrency(1000, 'vi', 'USD'), '25 triệu ₫');
  assert.equal(formatEventCurrency(1000, 'vi', 'VND'), '25 triệu ₫');
  assert.equal(formatEventCurrency(14000, 'vi', 'USD'), '350 triệu ₫');
  assert.equal(formatEventCurrency(14_000_000, 'vi', 'USD'), '350 tỷ ₫');
  assert.equal(formatEventCurrency(250, 'vi', 'USD'), '6.250.000 ₫');
  assert.equal(formatEventCurrency(1000, 'en', 'USD'), '$1,000');
  assert.equal(formatEventCurrency(1000, 'en', 'VND'), '25 M ₫');

  // Legacy saved log safety net also converts literal "$1,000" or "22.000 USD" in VI
  assert.equal(formatEventTextCurrency('Nhận thưởng $1,000', 'vi', 'USD'), 'Nhận thưởng 25 triệu ₫');
  assert.equal(formatEventTextCurrency('Khoản thưởng 22.000 USD', 'vi', 'USD'), 'Khoản thưởng 550 triệu ₫');

  // 2. Exhaustive audit across ALL multi-stage events, classic LIFE_EVENTS, and MUTANT_GROUNDED_LIFE_EVENTS
  const checkLocalizedPair = (label: string, text: { en: string; vi: string }) => {
    // No hardcoded $ or numeric USD inside raw source strings
    assert.ok(
      !/\$[0-9]/.test(text.vi) && !/[0-9]\s*(?:triệu\s*|tỷ\s*)?USD\b/i.test(text.vi),
      `Hardcoded USD found in raw VI text at ${label}: ${text.vi}`
    );
    assert.ok(
      !/\$[0-9]/.test(text.en) && !/[0-9]\s*USD\b/i.test(text.en),
      `Hardcoded USD found in raw EN text at ${label}: ${text.en}`
    );

    const renderedVi = formatLocalizedEventText(text, 'vi', 'USD');
    const renderedEn = formatLocalizedEventText(text, 'en', 'USD');

    assert.ok(
      !renderedVi.includes('$') && !/\{usd:/.test(renderedVi) && !/\bUSD\b/i.test(renderedVi),
      `Raw $ / USD / unresolved token leaked in VI at ${label}: ${renderedVi}`
    );
    assert.ok(
      !/\{usd:/.test(renderedEn),
      `Unresolved {usd:...} token leaked in EN at ${label}: ${renderedEn}`
    );
  };

  for (const spec of ALL_MULTI_STAGE_EVENTS) {
    checkLocalizedPair(`${spec.id}.title`, spec.title);
    for (const [nodeId, node] of Object.entries(spec.nodes)) {
      checkLocalizedPair(`${spec.id}.${nodeId}.prompt`, node.prompt);
      for (const ch of node.choices) {
        checkLocalizedPair(`${spec.id}.${nodeId}.${ch.id}.label`, ch.label);
        for (let oi = 0; oi < ch.outcomes.length; oi++) {
          const out = ch.outcomes[oi];
          checkLocalizedPair(`${spec.id}.${nodeId}.${ch.id}.out${oi}`, out.text);
          if (out.triggerTrial) {
            checkLocalizedPair(`${spec.id}.${nodeId}.${ch.id}.trial`, out.triggerTrial.chargeSummary);
          }
        }
      }
    }
  }

  for (const ev of [...LIFE_EVENTS, ...MUTANT_DORMANT_EVENTS, ...MUTANT_AWAKENED_EVENTS]) {
    checkLocalizedPair(`${ev.id}.title`, ev.title);
    checkLocalizedPair(`${ev.id}.prompt`, ev.prompt);
    for (const ch of ev.choices) {
      checkLocalizedPair(`${ev.id}.${ch.id}.label`, ch.label);
      for (let oi = 0; oi < ch.outcomes.length; oi++) {
        checkLocalizedPair(`${ev.id}.${ch.id}.out${oi}`, ch.outcomes[oi].text);
      }
    }
  }

  // 3. Spot-check specific conversions in multi-stage event narratives, choices, and aftermath logs
  const fraudSpec = getMultiStageEventById('dil_corporate_fraud')!;
  const fraudPromptVi = formatLocalizedEventText(fraudSpec.nodes.s1.prompt, 'vi', 'USD');
  assert.ok(fraudPromptVi.includes('350 tỷ ₫'), `Expected $14M -> 350 tỷ ₫, got: ${fraudPromptVi}`);
  assert.ok(fraudPromptVi.includes('550 triệu ₫'), `Expected $22k -> 550 triệu ₫, got: ${fraudPromptVi}`);

  const briefcaseSpec = getMultiStageEventById('dil_station_briefcase')!;
  let life = createNewLife({ ...baseConfig, countryCode: 'VN' }, () => 0.5);
  life = { ...life, age: 25, cash: 5000 };
  const activeBriefcase = createActiveMultiStageEvent(briefcaseSpec, life);
  const s1 = resolveMultiStageChoice(life, activeBriefcase, 'walk_away_with_cash', () => 0.5);
  const s2 = resolveMultiStageChoice(s1.life, s1.nextActiveEvent!, 'slip_out_keep_cash', () => 0.1);
  assert.equal(s2.completed, true);
  const aftermathLog = s2.life.logs[s2.life.logs.length - 1];
  const renderedAftermathVi = formatLocalizedEventText(aftermathLog.text, 'vi', 'USD');
  assert.ok(
    renderedAftermathVi.includes('350 triệu ₫') && !renderedAftermathVi.includes('$'),
    `Expected aftermath log in VI to convert $14,000 -> 350 triệu ₫, got: ${renderedAftermathVi}`
  );
  assert.equal(formatEventCurrency(aftermathLog.amountUsd ?? 0, 'vi', 'USD'), '350 triệu ₫');
});

test('Suite I3: Age 18 two-stage milestone pop-up, beg-parents approval scaling, annual -10/-20 decay, <50% 30% kick-out, and university removal of stay-with-parents', () => {
  // 1. Turning 18 triggers the Age 18 milestone pop-up flag cleanly
  let life = createNewLife(
    { ...baseConfig, countryCode: 'VN', stats: { happiness: 85, health: 90, smarts: 82, looks: 75 } },
    () => 0.5
  );
  for (let i = 0; i < 17; i++) life = ageUpOneYear(life, () => 0.95).life;
  const turn18 = ageUpOneYear(life, () => 0.5);
  assert.equal(turn18.life.age, 18);
  assert.equal(turn18.triggerAge18Milestone, true);

  // 2. Postponing exam and choosing homelessness work cleanly
  const postponed = postponeAge18Exam(turn18.life);
  assert.ok(postponed.life.logs.length > turn18.life.logs.length);
  const homelessChoice = chooseAge18Homeless(postponed.life);
  assert.equal(homelessChoice.life.housing?.livingWithParents, false);
  assert.equal(getEffectiveHousingSituation(homelessChoice.life).situation, 'homeless');

  // 3. Lower parent relationship => strictly lower chance parents let you stay
  const withParentRel = (base: typeof turn18.life, rel: number) => ({
    ...base,
    relationships: base.relationships.map((p) =>
      p.role === 'mother' || p.role === 'father' ? { ...p, alive: true, relationship: rel } : p
    ),
  });
  const highRelLife = withParentRel(turn18.life, 100);
  const midRelLife = withParentRel(turn18.life, 50);
  const lowRelLife = withParentRel(turn18.life, 10);
  assert.equal(getBegParentsToStayChance(highRelLife), 0.97);
  assert.equal(getBegParentsToStayChance(midRelLife), 0.58);
  assert.ok(getBegParentsToStayChance(lowRelLife) < getBegParentsToStayChance(midRelLife));
  assert.ok(getBegParentsToStayChance(midRelLife) < getBegParentsToStayChance(highRelLife));

  // 4. Beg parents approved vs rejected
  const begRejected = begParentsToStay(lowRelLife, () => 0.99);
  assert.equal(begRejected.approved, false);
  assert.equal(begRejected.life.housing?.livingWithParents, false);
  assert.equal(begRejected.life.housing?.kickedOutByParents, true);

  const begApproved = begParentsToStay(highRelLife, () => 0.1);
  assert.equal(begApproved.approved, true);
  assert.equal(begApproved.life.housing?.livingWithParents, true);
  assert.equal(getEffectiveHousingSituation(begApproved.life).situation, 'parents');

  // 5. Staying with parents after 18: -10/yr when employed, -20/yr when unemployed
  const employedAtParents = {
    ...withParentRel(begApproved.life, 90),
    career: {
      trackId: 'retail',
      title: { en: 'Store Clerk', vi: 'Nhân viên Bán hàng' },
      levelIndex: 0,
      salary: 22_000,
      performance: 70,
      supervisorApproval: 70,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
  };
  const employedNext = ageUpOneYear(employedAtParents, () => 0.95);
  const empParentRel = employedNext.life.relationships.find((p) => p.role === 'mother')!.relationship;
  // Parents drop by 10 (plus minor standard +/- drift bounded cleanly; ensure exact -10 decay applied)
  assert.ok(empParentRel <= 80 && empParentRel >= 76, `Expected ~80 after -10 employed decay, got ${empParentRel}`);
  assert.equal(employedNext.triggerKickedOutByParents, false);

  const unemployedAtParents = {
    ...withParentRel(begApproved.life, 90),
    career: null,
  };
  const unemployedNext = ageUpOneYear(unemployedAtParents, () => 0.95);
  const unempParentRel = unemployedNext.life.relationships.find((p) => p.role === 'mother')!.relationship;
  assert.ok(unempParentRel <= 70 && unempParentRel >= 66, `Expected ~70 after -20 unemployed decay, got ${unempParentRel}`);
  assert.equal(unemployedNext.triggerKickedOutByParents, false);

  // 6. When parent relationship slides under 50%, 30% annual chance to be kicked out
  const strainedAtParents = {
    ...withParentRel(begApproved.life, 55), // -20 unemployed => 35 (< 50)
    career: null,
  };
  const safeRoll = ageUpOneYear(strainedAtParents, () => 0.5); // 0.5 >= 0.30 => NOT kicked out
  assert.equal(safeRoll.triggerKickedOutByParents, false);
  assert.equal(safeRoll.life.housing?.livingWithParents, true);

  const kickedRoll = ageUpOneYear(strainedAtParents, () => 0.25); // 0.25 < 0.30 => KICKED OUT!
  assert.equal(kickedRoll.triggerKickedOutByParents, true);
  assert.equal(kickedRoll.life.housing?.livingWithParents, false);
  assert.equal(kickedRoll.life.housing?.kickedOutByParents, true);
  assert.equal(getEffectiveHousingSituation(kickedRoll.life).situation, 'homeless');

  // 7. Going to University removes the stay-with-parents option completely
  const uniEnrolled = enrollInUniversity(
    { ...begApproved.life, cash: 80_000 },
    'cs',
    'cash'
  ).life;
  assert.equal(uniEnrolled.education.stage, 'university');
  assert.equal(uniEnrolled.housing?.livingWithParents, false);
  assert.equal(canBegParentsToStay(uniEnrolled).allowed, false);
  assert.equal(canBegParentsToStay(uniEnrolled).reason, 'in_university');
  assert.equal(getBegParentsToStayChance(uniEnrolled), 0);
});

test('Suite J1: 26 School & Family multi-stage trees + delayed arcs have complete EN/VI prose, valid graphs, zero hardcoded $, and auto VND conversion', () => {
  const coreSchool = SCHOOL_LIFE_EVENTS.filter((e) => !e.isFollowUpArc);
  const coreFamily = FAMILY_LIFE_EVENTS.filter((e) => !e.isFollowUpArc);
  assert.equal(coreSchool.length, 14, 'Expected 14 core School Life multi-stage trees (13 base + 1 mandatory school gym bully event)');
  assert.equal(coreFamily.length, 17, 'Expected 17 core Family Life multi-stage trees (13 base + 4 family-dynamic childhood trees)');
  assert.ok(SCHOOL_LIFE_EVENTS.some((e) => e.id === 'arc_internship_referral' && e.isFollowUpArc));
  assert.ok(FAMILY_LIFE_EVENTS.some((e) => e.id === 'arc_relative_bailout_payback' && e.isFollowUpArc));
  assert.ok(FAMILY_LIFE_EVENTS.some((e) => e.id === 'arc_teen_dream_outcome' && e.isFollowUpArc));

  // Verify distribution across school bands: 3 Primary, 3 Secondary, 4 High School, 3 University
  assert.equal(coreSchool.filter((e) => e.requiredSchoolBand === 'primary').length, 3);
  assert.equal(coreSchool.filter((e) => e.requiredSchoolBand === 'secondary').length, 3);
  assert.equal(coreSchool.filter((e) => e.requiredSchoolBand === 'high_school').length, 4);
  assert.equal(coreSchool.filter((e) => e.requiredSchoolBand === 'university').length, 3);

  const combined = [...SCHOOL_LIFE_EVENTS, ...FAMILY_LIFE_EVENTS];
  const ids = new Set<string>();
  const forbiddenDollar = /\$\s?\d|\bUSD\b/;

  for (const spec of combined) {
    assert.ok(!ids.has(spec.id), `Duplicate event id: ${spec.id}`);
    ids.add(spec.id);
    assert.equal(isSpecialEncounterCategory(spec.category), false, `${spec.id} must NOT be in special encounter pool`);
    assert.ok(spec.title.en.trim().length > 0 && spec.title.vi.trim().length > 0);
    assert.ok(spec.nodes[spec.entryNodeId], `Missing entry node for ${spec.id}`);
    assert.ok(ALL_MULTI_STAGE_EVENTS.some((e) => e.id === spec.id), `${spec.id} missing from ALL_MULTI_STAGE_EVENTS`);

    for (const [nodeId, node] of Object.entries(spec.nodes)) {
      assert.equal(node.id, nodeId);
      assert.ok(node.prompt.en.trim().length > 0 && node.prompt.vi.trim().length > 0);
      assert.ok(!forbiddenDollar.test(node.prompt.en), `Hardcoded $ in ${spec.id}.${nodeId}.en`);
      assert.ok(!forbiddenDollar.test(node.prompt.vi), `Hardcoded $ in ${spec.id}.${nodeId}.vi`);
      assert.ok(node.choices.length >= 1);

      // Verify Vietnamese currency rendering converts {usd:...} cleanly to VND without $
      const viPrompt = formatLocalizedEventText(node.prompt, 'vi', 'USD');
      assert.ok(!viPrompt.includes('{usd:') && !viPrompt.includes('$'), `Unconverted token in ${spec.id}.${nodeId}`);

      for (const ch of node.choices) {
        assert.ok(ch.label.en.trim().length > 0 && ch.label.vi.trim().length > 0);
        assert.ok(!forbiddenDollar.test(ch.label.en), `Hardcoded $ in choice ${spec.id}.${ch.id}.en`);
        assert.ok(!forbiddenDollar.test(ch.label.vi), `Hardcoded $ in choice ${spec.id}.${ch.id}.vi`);
        assert.ok(ch.outcomes.length >= 1);
        for (const out of ch.outcomes) {
          assert.ok(out.text.en.trim().length > 0 && out.text.vi.trim().length > 0);
          assert.ok(!forbiddenDollar.test(out.text.en), `Hardcoded $ in outcome ${spec.id}.${ch.id}.en`);
          assert.ok(!forbiddenDollar.test(out.text.vi), `Hardcoded $ in outcome ${spec.id}.${ch.id}.vi`);
          if (out.nextNodeId) {
            assert.ok(spec.nodes[out.nextNodeId], `Invalid nextNodeId ${out.nextNodeId} in ${spec.id}`);
          }
          if (out.scheduleArc) {
            assert.ok(
              getMultiStageEventById(out.scheduleArc.arcEventId),
              `Missing scheduled arc ${out.scheduleArc.arcEventId} referenced by ${spec.id}`
            );
          }
        }
      }
    }
  }

  // Spot-check {usd:4500} auto-converts to VND in VI mode even when currency state is USD
  const bailout = getMultiStageEventById('family_relative_bailout')!;
  const viBailoutPrompt = formatLocalizedEventText(bailout.nodes.stage1.prompt, 'vi', 'USD');
  assert.ok(
    viBailoutPrompt.includes('₫') && !viBailoutPrompt.includes('$') && !viBailoutPrompt.includes('{usd:'),
    `Expected VND conversion in Vietnamese mode, got: ${viBailoutPrompt}`
  );
});

test('Suite J2: Strict School Band, Aging Parent 60+, Partner/Spouse, Child Age Range filters & 5-country Holiday localization', () => {
  // 5-country {holiday} localization check
  const expectedHolidayVi: Record<string, string> = {
    VN: 'Tết Nguyên Đán',
    US: 'Lễ Tạ Ơn',
    KR: 'Chuseok',
    JP: 'Obon',
    UK: 'Giáng Sinh',
  };
  for (const [code, needle] of Object.entries(expectedHolidayVi)) {
    const sampleLife = createNewLife({ ...baseConfig, countryCode: code }, () => 0.5);
    const vars = buildCountryContextVars(sampleLife);
    assert.ok(
      vars.holiday.vi.includes(needle),
      `Expected ${code} holiday in VI to include "${needle}", got "${vars.holiday.vi}"`
    );
  }

  // School band checks: Primary (8), Secondary (12), High School (16), University (20)
  const baseLife = createNewLife({ ...baseConfig, countryCode: 'VN' }, () => 0.5);
  const primaryLife: LifeState = {
    ...baseLife,
    age: 8,
    education: { ...baseLife.education, stage: 'elementary', primaryGpa: 3.1 },
  };
  const secondaryLife: LifeState = {
    ...baseLife,
    age: 12,
    education: { ...baseLife.education, stage: 'elementary', middleSchoolGpa: 3.2 },
  };
  const highSchoolLife: LifeState = {
    ...baseLife,
    age: 16,
    education: { ...baseLife.education, stage: 'high_school', highSchoolGpa: 3.3 },
  };
  const uniLife: LifeState = {
    ...baseLife,
    age: 20,
    education: { ...baseLife.education, stage: 'university', uniGpa: 3.4 },
  };

  assert.equal(getActiveSchoolBand(primaryLife), 'primary');
  assert.equal(getActiveSchoolBand(secondaryLife), 'secondary');
  assert.equal(getActiveSchoolBand(highSchoolLife), 'high_school');
  assert.equal(getActiveSchoolBand(uniLife), 'university');

  const reportCard = getMultiStageEventById('school_primary_report_card')!;
  const olympiad = getMultiStageEventById('school_secondary_olympiad')!;
  const firstRomance = getMultiStageEventById('school_hs_first_romance')!;
  const dormFriction = getMultiStageEventById('school_uni_dorm_friction')!;

  assert.equal(isSpecEligibleForLife(reportCard, primaryLife), true);
  assert.equal(isSpecEligibleForLife(reportCard, secondaryLife), false);
  assert.equal(isSpecEligibleForLife(olympiad, secondaryLife), true);
  assert.equal(isSpecEligibleForLife(olympiad, highSchoolLife), false);
  assert.equal(isSpecEligibleForLife(firstRomance, highSchoolLife), true);
  assert.equal(isSpecEligibleForLife(firstRomance, uniLife), false);
  assert.equal(isSpecEligibleForLife(dormFriction, uniLife), true);
  assert.equal(isSpecEligibleForLife(dormFriction, highSchoolLife), false);

  // Family context filters: Aging parent 60+, Partner/Spouse, Child Age Ranges
  const agingSpec = getMultiStageEventById('family_aging_parent_health')!;
  const inlawsSpec = getMultiStageEventById('family_inlaws_move_in')!;
  const ptaSpec = getMultiStageEventById('family_parent_teacher_conf')!;
  const teenDreamSpec = getMultiStageEventById('family_teen_career_dream')!;
  const downpaymentSpec = getMultiStageEventById('family_adult_child_downpayment')!;

  const adultNoPartnerOrKids: LifeState = {
    ...baseLife,
    age: 35,
    relationships: [
      { id: 'm1', name: 'Lan', role: 'mother', gender: 'female', age: 58, relationship: 80, alive: true },
    ],
  };
  assert.equal(isSpecEligibleForLife(agingSpec, adultNoPartnerOrKids), false, 'Parent is 58 (< 60)');
  assert.equal(isSpecEligibleForLife(inlawsSpec, adultNoPartnerOrKids), false, 'No partner/spouse');
  assert.equal(isSpecEligibleForLife(ptaSpec, adultNoPartnerOrKids), false, 'No child 6-17');

  const adultWithAgingParentAndPartner: LifeState = {
    ...adultNoPartnerOrKids,
    age: 42,
    relationships: [
      { id: 'm1', name: 'Lan', role: 'mother', gender: 'female', age: 66, relationship: 80, alive: true },
      { id: 'sp1', name: 'Minh', role: 'spouse', gender: 'male', age: 41, relationship: 82, alive: true },
      { id: 'c1', name: 'An', role: 'child', gender: 'female', age: 16, relationship: 78, alive: true },
      { id: 'c2', name: 'Binh', role: 'child', gender: 'male', age: 22, relationship: 80, alive: true },
    ],
  };
  assert.equal(isSpecEligibleForLife(agingSpec, adultWithAgingParentAndPartner), true);
  assert.equal(isSpecEligibleForLife(inlawsSpec, adultWithAgingParentAndPartner), true);
  assert.equal(isSpecEligibleForLife(ptaSpec, adultWithAgingParentAndPartner), true);
  assert.equal(isSpecEligibleForLife(teenDreamSpec, adultWithAgingParentAndPartner), true);
  assert.equal(isSpecEligibleForLife(downpaymentSpec, adultWithAgingParentAndPartner), true);

  // Verify {child}, {partner}, and {family} use relational labels instead of full names
  const downEv = createActiveMultiStageEvent(downpaymentSpec, adultWithAgingParentAndPartner);
  assert.deepEqual(downEv.contextVars.child, { en: 'your kid', vi: 'con bạn' });
  assert.deepEqual(downEv.contextVars.kids, { en: 'your kids', vi: 'các con bạn' });
  assert.deepEqual(downEv.contextVars.partner, { en: 'your husband', vi: 'chồng bạn' });
  assert.deepEqual(downEv.contextVars.family, { en: 'your husband', vi: 'chồng bạn' });

  // Verify {parent} in event pop-ups uses Mom/Mẹ or Dad/Bố instead of full names
  const agingMomEv = createActiveMultiStageEvent(agingSpec, adultWithAgingParentAndPartner);
  assert.deepEqual(agingMomEv.contextVars.parent, { en: 'Mom', vi: 'Mẹ' });
  const dadOnlyLife: LifeState = {
    ...adultWithAgingParentAndPartner,
    relationships: [
      { id: 'f1', name: 'Nguyen Van Hung', role: 'father', gender: 'male', age: 68, relationship: 85, alive: true },
    ],
  };
  const agingDadEv = createActiveMultiStageEvent(agingSpec, dadOnlyLife);
  assert.deepEqual(agingDadEv.contextVars.parent, { en: 'Dad', vi: 'Bố' });
});

test('Suite J3: School & Family outcomes apply GPA, Best Friend, Lover, Alumni Referral, Scheduled Arcs, and NEVER throttle under lastSpecialEncounterAge', () => {
  const baseLife = createNewLife({ ...baseConfig, countryCode: 'VN' }, () => 0.5);

  // 1. Deskmate squabble -> Best Friend + GPA untouched
  const primaryLife: LifeState = {
    ...baseLife,
    age: 8,
    lastSpecialEncounterAge: 7, // Just had a rare encounter last year — must NOT block ordinary school events!
    education: { ...baseLife.education, stage: 'elementary', primaryGpa: 3.1 },
  };
  const pickedPrimary = pickOrdinaryMultiStageEventForAge(primaryLife, () => 0.1);
  assert.ok(pickedPrimary && pickedPrimary.activeEvent.category === 'school_life');

  const deskSpec = getMultiStageEventById('school_primary_deskmate')!;
  const deskEv = createActiveMultiStageEvent(deskSpec, primaryLife);
  const d1 = resolveMultiStageChoice(primaryLife, deskEv, 'share_blotting_paper', () => 0.1);
  assert.equal(d1.completed, false);
  const d2 = resolveMultiStageChoice(d1.life, d1.nextActiveEvent!, 'become_best_friends', () => 0.1);
  assert.equal(d2.completed, true);
  assert.ok(d2.life.relationships.some((r) => r.alive && r.role === 'friend' && r.isBestFriend));
  assert.equal(d2.life.lastSpecialEncounterAge, 7, 'Ordinary school event must NOT overwrite lastSpecialEncounterAge');

  // 2. University Internship Fork -> schedules arc_internship_referral & boosts uniGpa + alumniReferralActive
  const uniLife: LifeState = {
    ...baseLife,
    age: 20,
    cash: 5000,
    lastSpecialEncounterAge: 19,
    education: { ...baseLife.education, stage: 'university', uniGpa: 3.2, gpa: 75 },
  };
  const internSpec = getMultiStageEventById('school_uni_internship_fork')!;
  const internEv = createActiveMultiStageEvent(internSpec, uniLife);
  const u1 = resolveMultiStageChoice(uniLife, internEv, 'take_prestigious_internship', () => 0.1);
  const u2 = resolveMultiStageChoice(u1.life, u1.nextActiveEvent!, 'deliver_sharp_briefing', () => 0.1);
  assert.equal(u2.completed, true);
  assert.ok((u2.life.education.uniGpa ?? 0) > 3.2);
  assert.equal(u2.life.education.alumniReferralActive, true);
  assert.ok(
    (u2.life.scheduledStoryArcs ?? []).some((a) => a.arcEventId === 'arc_internship_referral'),
    'Expected delayed internship referral arc to be scheduled'
  );
  assert.equal(u2.life.lastSpecialEncounterAge, 19);

  // 3. Parenting conference updates child relationship & child smarts cleanly
  const parentLife: LifeState = {
    ...baseLife,
    age: 38,
    cash: 5000,
    lastSpecialEncounterAge: 37,
    relationships: [
      {
        id: 'kid1',
        name: 'Minh Anh',
        role: 'child',
        gender: 'female',
        age: 11,
        relationship: 70,
        alive: true,
        childStats: { smarts: 60, discipline: 60, martialArtsLevel: 0, academicPush: false, careerTrackBonus: false },
      },
    ],
  };
  const ptaSpec = getMultiStageEventById('family_parent_teacher_conf')!;
  const ptaEv = createActiveMultiStageEvent(ptaSpec, parentLife);
  const p1 = resolveMultiStageChoice(parentLife, ptaEv, 'listen_before_judging', () => 0.1);
  const p2 = resolveMultiStageChoice(p1.life, p1.nextActiveEvent!, 'coach_every_evening', () => 0.1);
  assert.equal(p2.completed, true);
  const updatedKid = p2.life.relationships.find((r) => r.id === 'kid1')!;
  assert.ok(updatedKid.relationship > 70);
  assert.ok((updatedKid.childStats?.smarts ?? 0) > 60);
  assert.equal(p2.life.lastSpecialEncounterAge, 37);
});

// ==================== SUITE K: CORPORATE REBALANCE, CREDIBILITY & 5-YEAR BANKRUPTCY ====================

test('Suite K1: Anti-infinite-wealth overproduction write-offs, country wage/tax scaling & price elasticity', () => {
  let founder = createNewLife(
    { ...baseConfig, countryCode: 'US', stats: { happiness: 80, health: 85, smarts: 90, looks: 70 } },
    () => 0.5
  );
  for (let i = 0; i < 24; i++) founder = ageUpOneYear(founder, () => 0.95).life;
  founder = { ...founder, cash: 2_500_000 };

  const started = foundStartupCompany(founder, {
    companyName: 'Precision Devices Inc',
    sectorId: 'ai_software',
    seedInvestmentUsd: 500_000,
  });
  assert.ok(started.life.company !== null);
  let coLife = started.life;

  // Overproduce drastically beyond market demand -> triggers unsold write-off & compresses profit
  const firstProd = coLife.company!.products![0];
  const bloated = ceoUpdateProductControls(coLife, firstProd.id, {
    productionUnits: 95_000,
    unitPriceUsd: Math.round(firstProd.marketBasePriceUsd * 2.4), // overpriced kills demand
  }).life;
  const simBloated = simulateCompanyYear(bloated, () => 0.5);
  assert.ok(simBloated.fiscalReport !== null);
  assert.ok(
    simBloated.fiscalReport!.unsoldWriteOffUsd > 0,
    'Overproduction & price gouging must incur unsold inventory write-off'
  );
  assert.ok(
    simBloated.fiscalReport!.unitsSold < simBloated.fiscalReport!.unitsProduced,
    'Price elasticity must cap demand well below excessive production'
  );

  // Country wage & corporate tax rate differences between VN and US
  const vnEcon = getCountryBusinessEconomics('VN');
  const usEcon = getCountryBusinessEconomics('US');
  assert.ok(vnEcon.wageMultiplier < usEcon.wageMultiplier);
  assert.ok(vnEcon.corporateTaxRate < usEcon.corporateTaxRate);
});

test('Suite K2: 5-year consecutive loss Bankruptcy triggers liquidation, personal debt carryover, wage garnishment, and 5-year ban', () => {
  let founder = createNewLife(
    { ...baseConfig, countryCode: 'VN', stats: { happiness: 80, health: 85, smarts: 88, looks: 70 } },
    () => 0.5
  );
  for (let i = 0; i < 24; i++) founder = ageUpOneYear(founder, () => 0.95).life;
  founder = {
    ...founder,
    alive: true,
    causeOfDeath: null,
    cash: 400_000,
    stats: { happiness: 85, health: 92, smarts: 88, looks: 70 },
    stress: 10,
    housing: {
      livingWithParents: false,
      activeRentalTierId: 'studio_budget',
      kickedOutByParents: false,
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
    },
  };

  let life = foundStartupCompany(founder, {
    companyName: 'Mekong Trading Co',
    sectorId: 'ecommerce',
    seedInvestmentUsd: 150_000,
  }).life;
  assert.ok(life.company !== null);

  // Force severe operating losses via excessive CEO salary + zero production + bloated marketing
  const prodId = life.company!.products![0].id;
  life = ceoUpdateProductControls(life, prodId, {
    productionUnits: 0,
    marketingBudgetUsd: 280_000,
  }).life;
  life = ceoUpdateCompensation(life, { ceoSalary: 450_000 });
  // Ensure personal cash is low enough that deficiency carries over into personal bankruptcyDebtUsd
  life = { ...life, cash: 25_000 };

  // Profit reset verification: simulate 2 loss years, then reset by inspecting loss streak increment
  const y1 = simulateCompanyYear(life, () => 0.5);
  assert.equal(y1.oustedOrBankrupt, false);
  assert.equal(y1.company!.consecutiveLossYears, 1);
  assert.ok(y1.company!.credibility! < life.company!.credibility!);

  // Feed back profitable state check: resetting loss streak to 0 when profit > 0
  const profitableResetLife: LifeState = {
    ...life,
    company: {
      ...y1.company!,
      ceoSalary: 40_000,
      employees: 8,
      products: y1.company!.products!.map((p) => ({
        ...p,
        productionUnits: 2500,
        marketingBudgetUsd: 10_000,
      })),
    },
  };
  const resetSim = simulateCompanyYear(profitableResetLife, () => 0.65);
  if (resetSim.fiscalReport && resetSim.fiscalReport.netProfitUsd > 0) {
    assert.equal(resetSim.company!.consecutiveLossYears, 0);
  }

  // Run Years 2, 3, 4, and 5 of consecutive losses via ageUpOneYear
  let cur = { ...life, company: y1.company };
  for (let yr = 2; yr <= 4; yr++) {
    const step = ageUpOneYear(cur, () => 0.5);
    cur = step.life;
    assert.equal(step.corporateBankruptcySummary ?? null, null);
    assert.ok(cur.company !== null);
    assert.equal(cur.company!.consecutiveLossYears, yr);
  }

  // 5th consecutive loss year -> Mandatory Bankruptcy!
  const y5 = ageUpOneYear(cur, () => 0.5);
  assert.ok(Boolean(y5.corporateBankruptcySummary), '5th consecutive loss year must trigger Bankruptcy');
  assert.equal(y5.corporateBankruptcySummary!.reason, 'five_loss_years');
  assert.equal(y5.life.company, null);
  assert.equal(y5.life.career, null);
  assert.equal(y5.life.personalCredibility, 0);
  assert.ok((y5.life.bankruptcyDebtUsd ?? 0) > 0, 'Unpaid deficiency must carry over as personal bankruptcy debt');
  assert.equal(y5.life.businessBanUntilAge, y5.life.age + BANKRUPTCY_LOSS_STREAK_LIMIT);
  assert.ok(computeNetWorth(y5.life) < 0, 'Negative net worth must reflect personal bankruptcy debt');

  // Startup & Buyout blocked during 5-year court ban
  const richBannedLife: LifeState = { ...y5.life, cash: 2_000_000 };
  const blockedStartup = foundStartupCompany(richBannedLife, {
    companyName: 'Blocked Phoenix',
    sectorId: 'ai_software',
    seedInvestmentUsd: 100_000,
  });
  assert.equal(blockedStartup.life.company, null);
  assert.equal(blockedStartup.tone, 'negative');

  // Garnishment & 10% annual debt interest when earning regular career salary while in bankruptcy debt
  const indebtedWorker: LifeState = {
    ...y5.life,
    cash: 5_000,
    career: {
      trackId: 'software',
      title: { en: 'Software Engineer', vi: 'Kỹ sư Phần mềm' },
      levelIndex: 1,
      salary: 80_000,
      performance: 80,
      supervisorApproval: 80,
      yearsInJob: 1,
      isPartTime: false,
      retired: false,
      pension: 0,
      isCeo: false,
      isPresident: false,
    },
  };
  const debtBefore = indebtedWorker.bankruptcyDebtUsd ?? 0;
  const agedWorker = ageUpOneYear(indebtedWorker, () => 0.95);
  assert.ok(
    agedWorker.life.logs.some((lg) => lg.text.en.includes('garnishment')),
    'Unpaid bankruptcy debt must garnish 35% of net income each year'
  );

  // Paying off full bankruptcy debt restores clean slate & credibility floor
  const debtNow = agedWorker.life.bankruptcyDebtUsd ?? debtBefore;
  const cleared = payOffBankruptcyDebt({ ...agedWorker.life, cash: debtNow + 50_000 }, debtNow);
  assert.equal(cleared.life.bankruptcyDebtUsd, 0);
  assert.ok((cleared.life.personalCredibility ?? 0) >= 25);
});

test('Suite K3: Credibility tiers, supplier locks, loans, facilities, consultant, audit, outright sale & corporate dilemmas', () => {
  let founder = createNewLife(
    { ...baseConfig, countryCode: 'US', stats: { happiness: 80, health: 85, smarts: 92, looks: 75 } },
    () => 0.5
  );
  for (let i = 0; i < 24; i++) founder = ageUpOneYear(founder, () => 0.95).life;
  founder = { ...founder, cash: 7_000_000 };

  let life = foundStartupCompany(founder, {
    companyName: 'Astra Robotics',
    sectorId: 'ai_software',
    seedInvestmentUsd: 4_000_000,
  }).life;
  const co = life.company!;
  const prod = co.products![0];

  // Elite supplier (minCredibility 75) blocked when starting credibility is ~55
  const eliteSupplier = prod.suppliers.find((s) => s.tier === 'elite')!;
  assert.ok(eliteSupplier.minCredibility >= 75);
  const blockedSup = ceoSelectProductSupplier(life, prod.id, eliteSupplier.id);
  assert.equal(blockedSup.tone, 'negative');

  // Run Financial Audit boosts credibility; Hire Consultant generates forecast
  const audited = ceoRunFinancialAudit(life);
  assert.ok(audited.life.company!.credibility! > co.credibility!);
  life = audited.life;

  const consulted = ceoHireConsultant(life);
  assert.ok(consulted.life.company!.consultantReport !== null);
  assert.ok(consulted.life.company!.consultantReport!.productAdvice.length >= 1);
  life = consulted.life;

  // Elevate credibility to 82 -> unlocks Elite supplier and 'trusted' loan APR tier
  life = {
    ...life,
    company: { ...life.company!, credibility: 82 },
  };
  assert.equal(getCredibilityTier(82).id, 'trusted');
  const unlockedSup = ceoSelectProductSupplier(life, prod.id, eliteSupplier.id);
  assert.equal(unlockedSup.tone, 'positive');
  life = unlockedSup.life;

  // Launch additional portfolio product, acquire & upgrade facility, run morale activity
  const initialProdCount = life.company!.products!.length;
  const prodAdded = ceoLaunchPortfolioProduct(life, 'prod_edge_ai_chip');
  assert.equal(prodAdded.tone, 'positive');
  life = prodAdded.life;
  assert.equal(life.company!.products!.length, initialProdCount + 1);

  const facBought = ceoAcquireFacility(life, 'factory', 'buy');
  assert.equal(facBought.tone, 'positive');
  life = facBought.life;
  const newFac = life.company!.facilities![life.company!.facilities!.length - 1];
  const facUpgraded = ceoUpgradeFacility(life, newFac.id);
  assert.equal(facUpgraded.life.company!.facilities!.find((f) => f.id === newFac.id)!.level, 2);
  life = facUpgraded.life;

  const moraleRes = ceoRunMoraleActivity(life, 'team_building');
  assert.ok(moraleRes.life.company!.employeeMorale > life.company!.employeeMorale);
  life = moraleRes.life;

  // Corporate Loan borrow & repay
  const borrowed = ceoBorrowCorporateLoan(life, 200_000);
  assert.equal(borrowed.life.company!.debt, 200_000);
  const repaid = ceoRepayCorporateLoan(borrowed.life, 100_000);
  assert.equal(repaid.life.company!.debt, 100_000);
  life = repaid.life;

  // Credit freeze when credibility drops below 20%
  const frozenBorrow = ceoBorrowCorporateLoan(
    { ...life, company: { ...life.company!, credibility: 15 } },
    50_000
  );
  assert.equal(frozenBorrow.tone, 'negative');

  // Corporate Dilemma resolution
  const simWithDilemma = simulateCompanyYear(
    { ...life, company: { ...life.company!, yearlyActionsUsed: 0 } },
    () => 0.05 // triggers dilemma since r < 0.28
  );
  assert.ok(simWithDilemma.corporateDilemma !== null);
  const dilemmaResolved = ceoResolveCorporateDilemma(
    { ...life, company: simWithDilemma.company },
    simWithDilemma.corporateDilemma!,
    simWithDilemma.corporateDilemma!.choices[0].id
  );
  assert.ok(dilemmaResolved.message.en.length > 0 && dilemmaResolved.message.vi.length > 0);

  // Outright Sale converts company equity into after-tax personal cash
  const cashBeforeSale = dilemmaResolved.life.cash;
  const soldOutright = ceoSellCompanyOutright(dilemmaResolved.life);
  assert.equal(soldOutright.life.company, null);
  assert.equal(soldOutright.life.career, null);
  assert.ok(soldOutright.life.cash > cashBeforeSale);
});

test('Suite K4: Legacy save hydration & strict VND conversion (zero $ symbols in VI mode)', () => {
  const legacyRaw = {
    language: 'vi',
    currency: 'VND',
    slots: [
      {
        id: 'legacy_1',
        name: 'Nguyen Van A',
        age: 35,
        alive: true,
        cash: 500_000,
        stats: { happiness: 80, health: 80, smarts: 80, looks: 75 },
        countryCode: 'VN',
        company: {
          id: 'co_old',
          name: { en: 'Old Corp', vi: 'Cong ty Cu' },
          sector: { en: 'Tech', vi: 'Cong nghe' },
          trackId: 'software',
          valuation: 5_000_000,
          annualRevenue: 2_000_000,
          operatingExpenses: 1_500_000,
          netProfit: 500_000,
          cashReserves: 800_000,
          debt: 100_000,
          marketSharePct: 3,
          employeeMorale: 70,
          brandReputation: 65,
          boardApproval: 75,
          employees: 30,
          payTier: 'competitive',
          ceoSalary: 120_000,
          ceoBonusPct: 10,
          dividendPayoutPct: 15,
          rndLevel: 2,
          consecutiveProfitYears: 1,
          acquiredIds: [],
          marketCycle: 'sideways',
          isPublic: false,
          exchangeName: 'HOSE',
          ticker: 'OLD',
          stockPrice: 5,
          prevStockPrice: 5,
          totalShares: 1_000_000,
          ceoOwnershipPct: 0.7,
          ipoYearAge: null,
          yearlyActionsUsed: 0,
          launchedProducts: [],
        },
      },
      null,
      null,
    ],
  };

  const hydrated = normalizeSaveData(legacyRaw);
  assert.ok(hydrated.activeLife !== null);
  assert.equal(hydrated.activeLife!.bankruptcyDebtUsd, 0);
  assert.equal(hydrated.activeLife!.businessBanUntilAge, null);
  assert.equal(hydrated.activeLife!.personalCredibility, 60);
  const coHydrated = ensureCompanyHydrated(hydrated.activeLife!.company!, 'VN');
  assert.ok((coHydrated.products?.length ?? 0) >= 1);
  assert.ok((coHydrated.facilities?.length ?? 0) >= 2);
  assert.equal(coHydrated.consecutiveLossYears, 0);

  // Strict VND formatting check: never emit '$' when formatted with VND
  const formattedSamples = [
    formatCurrency(500_000, 'VND', 'vi'),
    formatCurrency(12_500_000, 'VND', 'vi'),
    formatCurrency(1_000, 'VND', 'vi'),
  ];
  for (const s of formattedSamples) {
    assert.equal(s.includes('$'), false, `VI/VND formatted value must not contain $: ${s}`);
    assert.ok(s.includes('₫'), `VI/VND formatted value must use ₫: ${s}`);
  }
});

test('Suite L1: 5-country Real Estate (8 tiers) and Rental Housing (6 tiers) exact calibration & VND formatting', () => {
  // 1. All 8 Real Estate purchase tiers & maintenance calibrated across VN, JP, KR, UK, US
  assert.equal(REAL_ESTATE_CATALOG.length, 8);
  const countries = ['VN', 'JP', 'KR', 'UK', 'US'] as const;

  const studio = REAL_ESTATE_CATALOG.find((a) => a.id === 'studio_apt')!;
  assert.deepEqual(getAssetCountryPricing(studio, 'VN'), { price: 45_200, annualUpkeep: 1_400 });
  assert.deepEqual(getAssetCountryPricing(studio, 'JP'), { price: 170_000, annualUpkeep: 4_600 });
  assert.deepEqual(getAssetCountryPricing(studio, 'KR'), { price: 215_000, annualUpkeep: 5_600 });
  assert.deepEqual(getAssetCountryPricing(studio, 'UK'), { price: 270_000, annualUpkeep: 7_000 });
  assert.deepEqual(getAssetCountryPricing(studio, 'US'), { price: 310_000, annualUpkeep: 8_200 });
  assert.equal(formatCurrency(45_200, 'VND', 'vi'), '1,13 tỷ ₫');

  // Verify ordering VN < JP < KR < UK < US for residential & mansion tiers
  for (const propId of ['studio_apt', 'suburban_house', 'luxury_penthouse', 'mega_mansion']) {
    const item = REAL_ESTATE_CATALOG.find((a) => a.id === propId)!;
    for (let i = 0; i < countries.length - 1; i++) {
      const curr = getAssetCountryPricing(item, countries[i]);
      const next = getAssetCountryPricing(item, countries[i + 1]);
      assert.ok(
        curr.price < next.price,
        `${propId} ${countries[i]} ($${curr.price}) should be < ${countries[i + 1]} ($${next.price})`
      );
      assert.ok(
        curr.annualUpkeep < next.annualUpkeep,
        `${propId} upkeep ${countries[i]} should be < ${countries[i + 1]}`
      );
    }
  }

  // Verify super-luxury tiers preserve expected VN baseline and US tier values
  const castle = REAL_ESTATE_CATALOG.find((a) => a.id === 'historic_castle')!;
  assert.equal(getAssetCountryPricing(castle, 'VN').price, 450_000_000);
  assert.equal(getAssetCountryPricing(castle, 'US').price, 540_000_000);
  const city = REAL_ESTATE_CATALOG.find((a) => a.id === 'sovereign_smart_city')!;
  assert.equal(getAssetCountryPricing(city, 'VN').price, 100_000_000_000);
  assert.equal(getAssetCountryPricing(city, 'US').price, 150_000_000_000);

  // Buying a property in VN stamps countryCode='VN'; emigrating to US leaves owned VN value untouched while shop quotes US prices
  let vnBuyer = createNewLife({ ...baseConfig, countryCode: 'VN' }, () => 0.5);
  vnBuyer = { ...vnBuyer, age: 25, cash: 200_000 };
  const boughtVn = buyAsset(vnBuyer, 'studio_apt').life;
  assert.equal(boughtVn.assets[0].purchasePrice, 45_200);
  assert.equal(boughtVn.assets[0].countryCode, 'VN');
  const emigrated = emigrateToCountry(boughtVn, 'US').life;
  assert.equal(emigrated.countryCode, 'US');
  assert.equal(emigrated.assets[0].countryCode, 'VN');
  assert.equal(emigrated.assets[0].purchasePrice, 45_200);

  // 2. All 6 Rental Housing Tiers calibrated cleanly
  assert.equal(RENTAL_HOUSING_TIERS.length, 6);
  assert.equal(getAnnualRentUsd('shared_room', 'VN'), 1_440);
  assert.equal(getAnnualRentUsd('shared_room', 'JP'), 3_960);
  assert.equal(getAnnualRentUsd('shared_room', 'KR'), 4_320);
  assert.equal(getAnnualRentUsd('shared_room', 'UK'), 6_120);
  assert.equal(getAnnualRentUsd('shared_room', 'US'), 7_200);
  assert.equal(formatCurrency(1_440, 'VND', 'vi'), '36 triệu ₫');
  assert.equal(getAnnualRentUsd('ultra_mansion', 'VN'), 108_000);
  assert.equal(getAnnualRentUsd('ultra_mansion', 'US'), 360_000);
});

test('Suite L2: Going Pro Gate, School Sport Clubs, Pro Athlete Dashboard, Minigames, PED Ban & Hall of Fame', () => {
  // 1. Direct instant Pro Athlete signup is strictly blocked when unqualified
  let life = createNewLife({ ...baseConfig, countryCode: 'US', stats: { happiness: 80, health: 92, smarts: 80, looks: 75 } }, () => 0.5);
  for (let i = 0; i < 12; i++) life = ageUpOneYear(life, () => 0.95).life;
  assert.equal(life.age, 12);

  const unqualifiedTry = joinProAthlete({ ...life, age: 18, athleticism: 30, schoolSportClub: null, athleticScholarshipActive: false }, 'football');
  assert.equal(unqualifiedTry.life.proAthlete, null);
  assert.equal(unqualifiedTry.tone, 'negative');

  // 2. Gym & School Sport Clubs build Athleticism & Club Performance
  const athBefore = getAthleticism(life);
  life = performActivity(life, 'gym', () => 0.5).life;
  assert.ok(getAthleticism(life) > athBefore);

  life = joinSchoolSportClub(life, 'basketball', () => 0.1).life;
  assert.equal(life.schoolSportClub?.sportId, 'basketball');
  life = practiceSchoolSportClub(life).life;
  assert.ok((life.schoolSportClub?.performance ?? 0) > 40);

  // 3. Scout Draft Offer acceptance & Open Pro Tryout
  const scoutOffer = createScoutOfferForSport({ ...life, age: 18 }, 'basketball', 'high_school_draft', () => 0.2);
  const drafted = acceptScoutOffer({ ...life, age: 18 }, scoutOffer, true);
  assert.equal(drafted.life.proAthlete?.sportId, 'basketball');
  assert.equal(isPopularityUnlocked(drafted.life), true);

  let proLife = drafted.life;
  // Train sport-specific skill (intense drill can trigger injury at low rng)
  const firstSkillId = PRO_SPORTS.basketball.skills[0].id;
  const skillBefore = proLife.proAthlete!.skills![firstSkillId];
  proLife = trainProSkill(proLife, firstSkillId, 'normal', () => 0.5).life;
  assert.ok(proLife.proAthlete!.skills![firstSkillId] > skillBefore);

  // Inflict and treat active injury via Surgery
  const injuredLife: LifeState = {
    ...proLife,
    cash: 100_000,
    proAthlete: {
      ...proLife.proAthlete!,
      activeInjury: {
        id: 'inj_test',
        type: 'ankle_sprain',
        name: { en: 'High Ankle Sprain', vi: 'Bong gân cổ chân' },
        severity: 'mild',
        acquiredAge: proLife.age,
        treated: false,
      },
    },
  };
  const healed = treatProInjury(injuredLife, 'surgery', () => 0.1).life;
  assert.equal(healed.proAthlete?.activeInjury, null);

  // Trade & Contract negotiation
  const traded = requestProTrade(healed, () => 0.2).life;
  assert.ok(traded.proAthlete?.teamName?.en !== healed.proAthlete?.teamName?.en);
  const renewed = renewOrNegotiateContract(
    { ...traded, actedThisYear: {} },
    'free_agency',
    () => 0.2
  ).life;
  assert.equal(renewed.proAthlete?.contractYearsLeft, 3);

  // Minigame 3-year interval pacing & win reward
  const minigameReq = ageUpOneYear(
    { ...renewed, lastSportMinigameAge: renewed.age - 3 },
    () => 0.95
  ).pendingSportMinigame;
  assert.ok(minigameReq && minigameReq.sportId === 'basketball');
  const wonMatch = resolveSportMinigameResult(
    renewed,
    { sportId: 'basketball', won: true, playerScore: 84, opponentScore: 72 },
    () => 0.2
  ).life;
  assert.equal(wonMatch.proAthlete!.championshipsWon, 1);
  assert.ok((wonMatch.proAthlete!.greatness ?? 0) > (renewed.proAthlete!.greatness ?? 0));

  // PED usage permanently bans Hall of Fame
  const pedUser = takeProPed(wonMatch, 'anabolic_cycle', () => 0.1).life; // 0.1 < 0.42 => caught + banned
  assert.equal(pedUser.proAthlete?.pedBannedHallOfFame, true);
  assert.equal(pedUser.proAthlete?.pedSuspendedYears, 2);
  const bannedRetire = retireProAthlete(
    { ...pedUser, proAthlete: { ...pedUser.proAthlete!, greatness: 95, allStarSelections: 3, mvpsWon: 2 } },
    'retire'
  );
  assert.equal(bannedRetire.hallOfFame, null);

  // Clean Hall of Fame Superstar earns Hall of Fame Induction + 'hallOfFame' ribbon
  const cleanLegend: LifeState = {
    ...wonMatch,
    age: 35,
    proAthlete: {
      ...wonMatch.proAthlete!,
      greatness: 92,
      championshipsWon: 4,
      mvpsWon: 2,
      allStarSelections: 5,
      pedBannedHallOfFame: false,
    },
  };
  const hofRetire = retireProAthlete(cleanLegend, 'coach');
  assert.ok(hofRetire.hallOfFame !== null);
  assert.ok(hofRetire.life.hallOfFame !== null);
  assert.equal(determineLifeRibbon(hofRetire.life), 'hallOfFame');

  // Open Pro Tryout works for 18-26 high Athleticism candidates
  const tryoutCandidate: LifeState = {
    ...life,
    age: 21,
    athleticism: 88,
    proAthlete: null,
    stats: { ...life.stats, health: 92 },
  };
  const tryoutSuccess = attemptOpenProTryout(tryoutCandidate, 'football', () => 0.05);
  assert.equal(tryoutSuccess.life.proAthlete?.sportId, 'football');
});

test('Suite L3: Social Media & Influencer Progression (0 -> 100K Verified -> 250K Popularity Unlock) & Legacy Save Migration', () => {
  // 1. Starts at 0 followers with Popularity bar hidden and $0 ad revenue
  let creator = createNewLife({ ...baseConfig, countryCode: 'US', stats: { happiness: 80, health: 85, smarts: 88, looks: 90 } }, () => 0.5);
  for (let i = 0; i < 16; i++) creator = ageUpOneYear(creator, () => 0.95).life;
  assert.equal(creator.age, 16);
  assert.equal(isPopularityUnlocked(creator), false);

  creator = createSocialAccount(creator, 'youtube').life;
  assert.equal(creator.socialMedia?.accounts.youtube?.followers, 0);
  assert.equal(creator.socialMedia?.accounts.youtube?.verified, false);
  assert.equal(isPopularityUnlocked(creator), false);

  // Post grows followers while still locked below 250K
  creator = postSocialContent(creator, 'youtube', 'vlog', { viralTrend: true }, () => 0.5).life;
  assert.ok((creator.socialMedia?.accounts.youtube?.followers ?? 0) > 0);
  assert.equal(isInfluencerUnlockEligible(creator), false);
  assert.equal(isPopularityUnlocked(creator), false);

  // Pushing past 100K earns Verification Badge; 250K+ + Verified + Age 16+ unlocks Popularity & Official Influencer
  const nearBreakout: LifeState = {
    ...creator,
    socialMedia: {
      ...creator.socialMedia!,
      totalFollowers: 245_000,
      accounts: {
        youtube: {
          ...creator.socialMedia!.accounts.youtube!,
          followers: 245_000,
          verified: true,
          postsThisYear: 0,
        },
      },
    },
  };
  const breakout = postSocialContent(nearBreakout, 'youtube', 'challenge', { viralTrend: true }, () => 0.02).life;
  assert.ok((breakout.socialMedia?.totalFollowers ?? 0) >= 250_000);
  assert.equal(breakout.influencerUnlocked, true);
  assert.equal(isPopularityUnlocked(breakout), true);
  assert.ok(breakout.socialMedia!.pendingSponsorOffers.length > 0);

  // Accept legit sponsor & launch signature merch
  const legitOffer = breakout.socialMedia!.pendingSponsorOffers.find((o) => !o.isShady);
  let richCreator = breakout;
  if (legitOffer) {
    richCreator = handleSponsorshipOffer(richCreator, legitOffer.id, true).life;
  }
  const merchRes = launchInfluencerMerch({ ...richCreator, cash: Math.max(richCreator.cash, 50_000) });
  assert.equal(merchRes.life.socialMedia?.merchLaunched, true);

  // Buying fake followers risks suspension; appeal restores account cleanly
  const suspendedLife: LifeState = {
    ...richCreator,
    cash: 50_000,
    socialMedia: {
      ...richCreator.socialMedia!,
      accounts: {
        ...richCreator.socialMedia!.accounts,
        tiktok: {
          platformId: 'tiktok',
          handle: '@creator_ti',
          followers: 15_000,
          verified: false,
          suspended: false,
          shadowbanYears: 0,
          postsThisYear: 0,
          totalPosts: 2,
        },
      },
    },
  };
  const caughtBot = buySocialFollowers(suspendedLife, 'tiktok', 'large', () => 0.05).life; // low rng triggers suspension/shadowban
  assert.ok(
    caughtBot.socialMedia!.accounts.tiktok!.suspended ||
      caughtBot.socialMedia!.accounts.tiktok!.shadowbanYears > 0
  );
  if (caughtBot.socialMedia!.accounts.tiktok!.suspended) {
    const appealed = appealSocialBan(caughtBot, 'tiktok', () => 0.1).life;
    assert.equal(appealed.socialMedia!.accounts.tiktok!.suspended, false);
  }

  // becomeOfficialInfluencer succeeds when eligible
  const readyForOfficial: LifeState = {
    ...nearBreakout,
    influencerUnlocked: false,
    socialMedia: {
      ...nearBreakout.socialMedia!,
      totalFollowers: 260_000,
      accounts: {
        youtube: { ...nearBreakout.socialMedia!.accounts.youtube!, followers: 260_000, verified: true },
      },
    },
  };
  assert.equal(becomeOfficialInfluencer(readyForOfficial).life.influencerUnlocked, true);

  // 2. Old save migration safety via normalizeSaveData
  const migrated = normalizeSaveData({
    slots: [
      {
        id: 'old_save',
        name: 'Legacy Athlete',
        age: 22,
        alive: true,
        cash: 10_000,
        stats: { happiness: 70, health: 80, smarts: 75, looks: 70 },
      },
      null,
      null,
    ],
  }).activeLife!;
  assert.equal(typeof migrated.athleticism, 'number');
  assert.equal(migrated.influencerUnlocked, false);
  assert.equal(migrated.hallOfFame, null);
  assert.ok(migrated.socialMedia !== undefined);
});

test('Suite M: Sports league 4-tier difficulty scaling, basketball first-to-15 rule, and shrinking green bar', () => {
  // 1. Basketball target score constant & shrinking green zone per made shot
  assert.equal(BASKETBALL_TARGET_POINTS, 15);
  for (let diff = 1; diff <= 4; diff += 1) {
    const w0 = computeBasketballGreenZoneHalfWidth(diff, 0);
    const w1 = computeBasketballGreenZoneHalfWidth(diff, 1);
    const w2 = computeBasketballGreenZoneHalfWidth(diff, 2);
    const w3 = computeBasketballGreenZoneHalfWidth(diff, 3);
    const wMax = computeBasketballGreenZoneHalfWidth(diff, 30);
    assert.ok(w1 < w0, `diff ${diff}: shot 1 (${w1}) should be narrower than shot 0 (${w0})`);
    assert.ok(w2 < w1, `diff ${diff}: shot 2 (${w2}) should be narrower than shot 1 (${w1})`);
    assert.ok(w3 < w2, `diff ${diff}: shot 3 (${w3}) should be narrower than shot 2 (${w2})`);
    assert.ok(wMax >= 0.038, `diff ${diff}: floored at 0.038`);
  }
  assert.ok(
    computeBasketballGreenZoneHalfWidth(1, 0) > computeBasketballGreenZoneHalfWidth(2, 0) &&
      computeBasketballGreenZoneHalfWidth(2, 0) > computeBasketballGreenZoneHalfWidth(3, 0) &&
      computeBasketballGreenZoneHalfWidth(3, 0) > computeBasketballGreenZoneHalfWidth(4, 0)
  );

  // 2. All 4 sports scale strictly across difficulty tiers 1..4
  const b1 = getSportDifficultyProfile('badminton', 1);
  const b4 = getSportDifficultyProfile('badminton', 4);
  assert.ok(b4.aiSpeed > b1.aiSpeed && b4.rivalReturnSpeed > b1.rivalReturnSpeed && (b4.targetPoints ?? 0) > (b1.targetPoints ?? 0));

  const v1 = getSportDifficultyProfile('volleyball', 1);
  const v4 = getSportDifficultyProfile('volleyball', 4);
  assert.ok(v4.aiSpeed > v1.aiSpeed && v4.gravity > v1.gravity && v4.rivalSpikeVy > v1.rivalSpikeVy);

  const f1 = getSportDifficultyProfile('football', 1);
  const f2 = getSportDifficultyProfile('football', 2);
  const f4 = getSportDifficultyProfile('football', 4);
  assert.equal(f1.rivalHasGoalkeeper, false);
  assert.equal(f2.rivalHasGoalkeeper, true);
  assert.equal(f4.rivalHasGoalkeeper, true);
  assert.ok(f4.aiSpeed > f1.aiSpeed && f4.goalkeeperSpeed > f2.goalkeeperSpeed && f4.rivalAimPrecision > f2.rivalAimPrecision);

  const bb1 = getSportDifficultyProfile('basketball', 1);
  const bb4 = getSportDifficultyProfile('basketball', 4);
  assert.equal(bb1.targetPoints, 15);
  assert.equal(bb4.targetPoints, 15);
  assert.ok(
    bb4.meterSpeed > bb1.meterSpeed &&
      bb4.baseGreenHalfWidth < bb1.baseGreenHalfWidth &&
      bb4.rivalShotAccuracy > bb1.rivalShotAccuracy &&
      bb4.rivalShotMinCd < bb1.rivalShotMinCd
  );

  // 3. League tiers 1..4 produce distinct league names and rank promotions escalate minigame difficulty
  const baseLife = {
    ...createNewLife({ ...baseConfig, countryCode: 'US' }, () => 0.5),
    age: 20,
    athleticism: 88,
  };
  const tierNames = [0, 1, 2, 3].map((r) => getLeagueForSportRank('basketball', 'US', r).en);
  assert.equal(new Set(tierNames).size, 4);

  const uniOffer = createScoutOfferForSport(baseLife, 'basketball', 'university_draft', () => 0.1);
  assert.equal(uniOffer.leagueTier, 2);

  const offer = createScoutOfferForSport(baseLife, 'basketball', 'club_scout', () => 0.1);
  assert.equal(offer.leagueTier, 1);
  const pro = acceptScoutOffer(baseLife, offer, true).life;
  assert.equal(getSportLeagueDifficulty(pro.proAthlete), 1);

  const req1 = createLeagueMatchMinigameRequest(pro, false, () => 0.2)!;
  assert.equal(req1.difficulty, 1);
  assert.equal(req1.isChampionship, false);
  assert.equal(req1.leagueName?.en, tierNames[0]);

  // First regular league win boosts seasonPerformance (68 -> 79) without championship trophy
  const afterMatch1 = resolveSportMinigameResult(
    pro,
    { sportId: 'basketball', won: true, playerScore: 15, opponentScore: 9, isChampionship: false },
    () => 0.2
  ).life;
  assert.equal(afterMatch1.proAthlete!.championshipsWon, 0);
  assert.equal(afterMatch1.proAthlete!.rankIndex, 0);

  // Second regular league win crosses 84+ seasonPerformance and promotes rankIndex 0 -> 1 (Tier 2)
  const afterMatch2 = resolveSportMinigameResult(
    afterMatch1,
    { sportId: 'basketball', won: true, playerScore: 15, opponentScore: 10, isChampionship: false },
    () => 0.2
  ).life;
  assert.equal(afterMatch2.proAthlete!.rankIndex, 1);
  assert.equal(afterMatch2.proAthlete!.championshipsWon, 0);
  assert.equal(afterMatch2.proAthlete!.leagueName?.en, tierNames[1]);
  assert.equal(getSportLeagueDifficulty(afterMatch2.proAthlete), 2);

  const req2 = createLeagueMatchMinigameRequest(afterMatch2, true, () => 0.3)!;
  assert.equal(req2.difficulty, 2);
  assert.equal(req2.isChampionship, true);
  assert.equal(req2.leagueName?.en, tierNames[1]);

  // Winning championship increments championshipsWon and promotes rankIndex 1 -> 2 (Tier 3)
  const afterChamp = resolveSportMinigameResult(
    afterMatch2,
    { sportId: 'basketball', won: true, playerScore: 15, opponentScore: 12, isChampionship: true },
    () => 0.3
  ).life;
  assert.equal(afterChamp.proAthlete!.rankIndex, 2);
  assert.equal(afterChamp.proAthlete!.championshipsWon, 1);
  assert.equal(afterChamp.proAthlete!.leagueName?.en, tierNames[2]);
  assert.equal(getSportLeagueDifficulty(afterChamp.proAthlete), 3);
});

// =========================================================================
// SUITE N: Anti-Exploit Balance, Currency Default & Vovinam Duel Spec
// =========================================================================

test('Suite N1: First-join language prompt sets VND for vi and USD for en', () => {
  assert.deepEqual(resolveFirstJoinLanguageAndCurrency('vi'), {
    language: 'vi',
    currency: 'VND',
  });
  assert.deepEqual(resolveFirstJoinLanguageAndCurrency('en'), {
    language: 'en',
    currency: 'USD',
  });
});

test('Suite N2: Vovinam duel spec constants & strike evaluation remain invariant', () => {
  assert.equal(VOVINAM_DUEL_SPEC.maxHp, 100);
  assert.equal(VOVINAM_DUEL_SPEC.enemyDmg, 20);
  assert.equal(VOVINAM_DUEL_SPEC.enemyIntervalMs, 3000);
  assert.equal(VOVINAM_DUEL_SPEC.basePlayerDmg, 20);
  assert.equal(VOVINAM_DUEL_SPEC.critPlayerDmg, 30);
  assert.ok(VOVINAM_DUEL_SPEC.speedPctPerSec >= 160);
  // Red crit bar is exactly 30% of green bar width, centered inside green bar
  assert.ok(Math.abs(VOVINAM_DUEL_SPEC.critWidth - VOVINAM_DUEL_SPEC.zoneWidth * 0.3) < 0.01);
  const greenCenter = VOVINAM_DUEL_SPEC.zoneStart + VOVINAM_DUEL_SPEC.zoneWidth / 2;
  const critCenter = VOVINAM_DUEL_SPEC.critStart + VOVINAM_DUEL_SPEC.critWidth / 2;
  assert.ok(Math.abs(greenCenter - critCenter) < 0.01);

  // Strike evaluator checks
  assert.equal(evaluateVovinamStrike(50), 'crit');
  assert.equal(evaluateVovinamStrike(46), 'crit');
  assert.equal(evaluateVovinamStrike(54), 'crit');
  assert.equal(evaluateVovinamStrike(38), 'hit');
  assert.equal(evaluateVovinamStrike(62), 'hit');
  assert.equal(evaluateVovinamStrike(20), 'miss');
  assert.equal(evaluateVovinamStrike(80), 'miss');
});

test('Suite N3: Vovinam age/belt division gates, annual limit, and no $18,000 bypass', () => {
  // Age 8 Youth Amateur: $0 cash prize, 1 tournament per year, never $18,000
  let youth = createNewLife({
    ...baseConfig,
    name: 'Minh',
    countryCode: 'VN',
  });
  youth = {
    ...youth,
    age: 8,
    cash: 500,
    stats: { ...youth.stats, health: 80 },
    athleticism: 60,
    martialArts: {
      styleId: 'vovinam',
      styleName: { en: 'Vovinam', vi: 'Vovinam' },
      beltIndex: 1,
      tournamentsWon: 0,
    },
  };
  const youthMeta = getMartialArtsTournamentMeta(youth);
  assert.equal(youthMeta.division, 'youth');
  assert.equal(youthMeta.eligible, true);
  assert.equal(youthMeta.prizeRangeUsd[1], 0);

  const youthWin = resolveMartialTimingOutcome(youth, true, () => 0.1);
  assert.equal(youthWin.life.cash, 500);
  assert.ok((youthWin.life.martialArts?.tournamentsWon ?? 0) >= 1);

  // Second tournament same year is blocked
  const youthMetaAfter = getMartialArtsTournamentMeta(youthWin.life);
  assert.equal(youthMetaAfter.eligible, false);
  assert.equal(youthMetaAfter.alreadyEnteredThisYear, true);
  const secondTry = competeMartialArtsTournament(youthWin.life, () => 0.1);
  assert.equal(secondTry.life.cash, 500);
  assert.equal(secondTry.tone, 'neutral');

  // Age 15 Junior requires Blue/Brown belt (beltIndex >= 2)
  let junior: LifeState = {
    ...youth,
    age: 15,
    cash: 1000,
    martialArts: {
      styleId: 'vovinam',
      styleName: { en: 'Vovinam', vi: 'Vovinam' },
      beltIndex: 1,
      tournamentsWon: 0,
    },
  };
  assert.equal(getMartialArtsTournamentMeta(junior).eligible, false);
  junior = {
    ...junior,
    martialArts: {
      styleId: 'vovinam',
      styleName: { en: 'Vovinam', vi: 'Vovinam' },
      beltIndex: 2,
      tournamentsWon: 0,
    },
  };
  const juniorMeta = getMartialArtsTournamentMeta(junior);
  assert.equal(juniorMeta.division, 'junior');
  assert.equal(juniorMeta.eligible, true);
  const juniorWin = resolveMartialArtsTournamentOutcome(junior, true, () => 0.25);
  assert.ok(juniorWin.life.cash > 1000 && juniorWin.life.cash <= 1500);

  // Age 24 Senior/Pro requires Black Belt+ (beltIndex >= 3), pays entry fee & country-scaled realistic prize
  const vnSenior: LifeState = {
    ...youth,
    age: 24,
    cash: 5000,
    stats: { ...youth.stats, health: 90 },
    athleticism: 88,
    martialArts: {
      styleId: 'vovinam',
      styleName: { en: 'Vovinam', vi: 'Vovinam' },
      beltIndex: 4,
      tournamentsWon: 2,
    },
  };
  const seniorMetaVn = getMartialArtsTournamentMeta(vnSenior);
  assert.equal(seniorMetaVn.division, 'senior');
  assert.ok(seniorMetaVn.entryFeeUsd > 0);
  assert.ok(seniorMetaVn.prizeRangeUsd[1] <= 4000);
  const seniorWinVn = resolveMartialTimingOutcome(vnSenior, true, () => 0.2);
  assert.ok(seniorWinVn.life.cash <= 5000 + 4000);
  assert.ok(seniorWinVn.life.cash < 5000 + 18000);

  const usSenior: LifeState = { ...vnSenior, countryCode: 'US' };
  const seniorMetaUs = getMartialArtsTournamentMeta(usSenior);
  assert.ok(seniorMetaUs.prizeRangeUsd[1] <= 15000);
  assert.ok(seniorMetaUs.prizeRangeUsd[0] >= 4000);
});

test('Suite N4: Personal credit limit, credibility scaling, annual cap, and delinquency seizure', () => {
  // Under 18 blocked
  let minor = createNewLife({ ...baseConfig, name: 'An', countryCode: 'VN' });
  minor = { ...minor, age: 16, cash: 5000 };
  const minorTry = borrowPersonalLoan(minor, 1000);
  assert.equal(minorTry.tone, 'negative');
  assert.equal(minorTry.life.totalPersonalDebt, 0);

  // Adult with low credibility (< 30%) gets 0x multiplier => blocked
  const adult: LifeState = {
    ...minor,
    age: 26,
    cash: 25000,
    personalCredibility: 20,
    career: {
      trackId: 'software',
      levelIndex: 2,
      title: { en: 'Senior Engineer', vi: 'Kỹ sư Cao cấp' },
      salary: 60000,
      performance: 75,
      supervisorApproval: 75,
      yearsInJob: 3,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
  };
  assert.equal(computePersonalCreditSummary(adult).maxCreditLimit, 0);
  assert.equal(borrowPersonalLoan(adult, 5000).tone, 'negative');

  // Credibility 45% => 0.6x vs Credibility 85% => 1.35x
  const midCredSummary = computePersonalCreditSummary({ ...adult, personalCredibility: 45 });
  const highCredSummary = computePersonalCreditSummary({ ...adult, personalCredibility: 85 });
  assert.ok(midCredSummary.maxCreditLimit > 0);
  assert.ok(highCredSummary.maxCreditLimit > midCredSummary.maxCreditLimit * 2);

  // Borrow within limit succeeds once per year, 2nd attempt blocked in same year
  const borrow1 = borrowPersonalLoan({ ...adult, personalCredibility: 70 }, 10000);
  assert.equal(borrow1.life.totalPersonalDebt, 10000);
  assert.equal(borrow1.life.cash, 35000);
  const borrow2 = borrowPersonalLoan(borrow1.life, 2000);
  assert.equal(borrow2.tone, 'neutral');
  assert.equal(borrow2.life.totalPersonalDebt, 10000);

  // Repay partial debt reduces balance cleanly
  const repaid = repayPersonalLoan(borrow1.life, 4000);
  assert.equal(repaid.life.totalPersonalDebt, 6000);
  assert.equal(repaid.life.cash, 31000);

  // Negative cash with existing unpaid debt cannot borrow more even next year
  const underwater: LifeState = {
    ...borrow1.life,
    cash: -500,
    yearlyActionCounts: {},
  };
  assert.equal(borrowPersonalLoan(underwater, 1000).tone, 'negative');

  // Delinquent overdue debt triggers -15% Credibility, 30% garnishment, and asset seizure after 2 overdue years
  const houseTmpl = REAL_ESTATE_CATALOG[0];
  const housePrice = getAssetCountryPricing(houseTmpl, 'VN').price;
  const delinquent: LifeState = {
    ...adult,
    career: null,
    personalCredibility: 75,
    cash: -1000,
    totalPersonalDebt: 400000,
    delinquentDebtYears: 0,
    yearlyActionCounts: {},
    assets: [
      {
        uid: 'asset_seize_1',
        templateId: houseTmpl.id,
        category: 'realestate',
        name: houseTmpl.name,
        purchasePrice: housePrice,
        currentValue: housePrice,
        annualUpkeep: Math.round(housePrice * 0.02),
        condition: 90,
        purchasedAge: 23,
        housingStatus: 'rent_out',
        countryCode: 'VN',
      },
    ],
  };
  const yr1 = ageUpOneYear(delinquent, () => 0.95).life;
  assert.equal(yr1.delinquentDebtYears, 1);
  assert.ok((yr1.personalCredibility ?? 100) <= 60);
  const yr2 = ageUpOneYear({ ...yr1, cash: -1000 }, () => 0.95).life;
  assert.equal(yr2.assets.length, 0);
});

test('Suite N5: Shared investment_tx 2/yr cap, CEO equity zero-dilution, and corporate caps', () => {
  let life = createNewLife({ ...baseConfig, name: 'Khang', countryCode: 'US', familyBackground: 'wealthy' });
  life = { ...life, age: 28, cash: 500000 };
  const startupRes = foundStartupCompany(life, {
    companyName: 'Khang Robotics',
    sectorId: 'ai_software',
    seedInvestmentUsd: 200000,
  });
  life = startupRes.life;
  assert.ok(life.company);
  const initialValuation = life.company!.valuation;
  const initialSharePrice = life.company!.stockPrice;

  // 1st investment_tx: personal capital injection into company (does NOT inflate valuation or stockPrice)
  const injRes = ceoInjectPersonalCapital(life, 50000);
  assert.equal(injRes.tone, 'positive');
  assert.equal(injRes.life.company!.valuation, initialValuation);
  assert.equal(injRes.life.company!.stockPrice, initialSharePrice);

  // 2nd investment_tx: index fund investment works
  const invRes = investMoney(injRes.life, 'index', 10000);
  assert.equal(invRes.tone, 'positive');

  // 3rd investment_tx in same year is blocked (both investMoney and ceoInjectPersonalCapital)
  assert.equal(investMoney(invRes.life, 'index', 5000).tone, 'neutral');
  assert.equal(ceoInjectPersonalCapital(invRes.life, 10000).tone, 'neutral');

  // Corporate loan strictly capped to 1/yr
  const coHydrated = ensureCompanyHydrated(
    { ...life.company!, cashReserves: 20000, debt: 0, credibility: 80, loanBorrowedThisYear: false },
    'US'
  );
  const loan1 = ceoBorrowCorporateLoan(
    { ...life, cash: 100000, company: coHydrated },
    10000
  );
  assert.equal(loan1.tone, 'neutral');
  assert.ok(loan1.life.company!.debt >= 10000);
  const loan2 = ceoBorrowCorporateLoan(loan1.life, 5000);
  assert.equal(loan2.tone, 'neutral');
  assert.equal(loan2.life.company!.debt, loan1.life.company!.debt);
});

test('Suite N6: Mutagen serum 1-attempt + 35% rejection, Mutant 1/yr training, and Destroy Humanity gates', () => {
  let life = createNewLife({ ...baseConfig, name: 'Vu', countryCode: 'VN' });
  life = {
    ...life,
    age: 25,
    cash: 250000,
    stats: { ...life.stats, health: 90 },
    sanity: 85,
    cabal: {
      member: true,
      joinedAge: 22,
      influence: 40,
      marketManipulations: 0,
      proxyWarsTriggered: 0,
      chimeraActionTaken: 'none',
    },
    blackMarket: {
      ownedMasterpieces: [],
      militaryPrototypeLevel: 0,
      blackmailDossiers: 0,
      mutagenSerums: 1,
      auctionsWon: 0,
    },
  };

  // Rejection roll (rng = 0.1 < 0.35) deals -32 Health, -22 Sanity, adds Mutation Sickness, and locks serumAttempted
  const rejected = blackMarketInjectSerum(life, 'soul_reaper', () => 0.1);
  assert.equal(rejected.life.isMutant, false);
  assert.equal(rejected.life.serumAttempted, true);
  assert.ok(rejected.life.stats.health <= 58);
  assert.ok(rejected.life.sanity <= 63);
  assert.ok((rejected.life.medicalInjuries ?? []).some((i) => i.type === 'mutation_sickness'));

  // 2nd attempt in same lifetime is blocked
  const retry = blackMarketInjectSerum(rejected.life, 'soul_reaper', () => 0.99);
  assert.equal(retry.tone, 'negative');
  assert.equal(retry.life.isMutant, false);

  // Awakened mutant: 1/yr training cap across performSoulConsumption and resolveSoulSiphonMinigame
  let mutantLife = createNewLife({
    ...baseConfig,
    name: 'Huy',
    countryCode: 'VN',
    isMutant: true,
    mutantArchetype: 'soul_reaper',
  });
  mutantLife = {
    ...mutantLife,
    age: 22,
    sanity: 80,
    mutant: {
      ...mutantLife.mutant!,
      awakened: true,
      awakenedAtAge: 18,
      power: 1_000_000_000,
    },
  };
  const train1 = performSoulConsumption(mutantLife, 'stalk_isolated', () => 0.5);
  assert.equal(train1.tone, 'crime');
  assert.equal(train1.life.mutantTrainingThisYear, true);
  // Diminishing gain: power grows modestly (+3%..+4.5% with archetype bonus, never exponential)
  assert.ok(train1.life.mutant!.power < 1_060_000_000);
  // 2nd training same year blocked (both regular & minigame)
  assert.equal(performSoulConsumption(train1.life, 'stalk_isolated', () => 0.5).tone, 'neutral');
  assert.equal(resolveSoulSiphonMinigame(train1.life, 80, 4).tone, 'neutral');

  // Destroy Humanity multi-gate checks:
  // Fail when < 5 years since awakening even with high power & 2 waves
  const tooSoon: LifeState = {
    ...mutantLife,
    age: 20, // only 2 years since awakenedAtAge=18
    mutant: {
      ...mutantLife.mutant!,
      power: HUMANITY_POWER_THRESHOLD * 0.9,
      militaryWavesDefeated: 2,
    },
  };
  assert.equal(getDestroyHumanityRequirements(tooSoon).unlocked, false);
  assert.equal(triggerDestroyHumanity(tooSoon).tone, 'negative');

  // Fail when < 2 military waves defeated
  const tooFewWaves: LifeState = {
    ...tooSoon,
    age: 25,
    mutant: { ...tooSoon.mutant!, militaryWavesDefeated: 1 },
  };
  assert.equal(getDestroyHumanityRequirements(tooFewWaves).unlocked, false);

  // Unlock when age - awakenedAtAge >= 5, militaryWavesDefeated >= 2, power >= 85% threshold
  const ready: LifeState = {
    ...tooSoon,
    age: 25,
    mutant: { ...tooSoon.mutant!, militaryWavesDefeated: 2 },
  };
  assert.equal(getDestroyHumanityRequirements(ready).unlocked, true);
  assert.equal(triggerDestroyHumanity(ready).tone, 'milestone');
});

test('Suite N7: normalizeSaveData hydrates missing anti-exploit fields safely on legacy saves', () => {
  const fresh = createNewLife({ ...baseConfig, name: 'Legacy', gender: 'female', countryCode: 'VN' });
  const stripped = {
    ...fresh,
    yearlyActionCounts: undefined,
    totalPersonalDebt: undefined,
    maxCreditLimit: undefined,
    delinquentDebtYears: undefined,
    mutantTrainingThisYear: undefined,
    serumAttempted: undefined,
  };
  const normalized = normalizeSaveData({
    version: 1,
    language: 'vi',
    currency: 'VND',
    activeSlotIndex: 0,
    slots: [stripped, null, null],
  });
  const hydrated = normalized.activeLife!;
  assert.deepEqual(hydrated.yearlyActionCounts, {});
  assert.equal(hydrated.totalPersonalDebt, 0);
  assert.equal(hydrated.delinquentDebtYears, 0);
  assert.equal(hydrated.mutantTrainingThisYear, false);
  assert.equal(hydrated.serumAttempted, false);
});

// ===================== SUITE O: GLOBAL MARTIAL ARTS & 4-TIER TOURNAMENTS =====================

test('Suite O1: Exact 4-tier 3-opponent bracket scaling math (1.20x per round, 1.15x across tiers) & prize pools', () => {
  const town = TOURNAMENT_TIERS.town;
  const prov = TOURNAMENT_TIERS.province;
  const nat = TOURNAMENT_TIERS.national;
  const glob = TOURNAMENT_TIERS.global;

  // Town Tier: 100/14 -> 120/17 -> 144/20 · $1,200 USD
  assert.equal(town.prizeUsd, 1_200);
  assert.deepEqual(
    town.opponents.map((o) => [o.hp, o.atk]),
    [
      [100, 14],
      [120, 17],
      [144, 20],
    ]
  );

  // Province Tier: R1 = Town R3 * 1.15 -> 166/23 -> 199/28 -> 238/33 · $6,000 USD
  assert.equal(prov.prizeUsd, 6_000);
  assert.ok(Math.abs(prov.opponents[0].hpRaw - town.opponents[2].hpRaw * 1.15) < 1e-6);
  assert.ok(Math.abs(prov.opponents[0].atkRaw - town.opponents[2].atkRaw * 1.15) < 1e-6);
  assert.equal(prov.opponents[0].hp, 166);
  assert.equal(prov.opponents[0].atk, 23);
  assert.equal(prov.opponents[1].hp, 199);
  assert.equal(prov.opponents[1].atk, 28);
  assert.ok(prov.opponents[2].hp === 238 || prov.opponents[2].hp === 239);
  assert.equal(prov.opponents[2].atk, 33);

  // National Tier: 274/38 -> 329/46 -> 395/55 · $30,000 USD
  assert.equal(nat.prizeUsd, 30_000);
  assert.deepEqual(
    nat.opponents.map((o) => [o.hp, o.atk]),
    [
      [274, 38],
      [329, 46],
      [395, 55],
    ]
  );

  // Global Tier: 454/64 -> 545/76 -> 654/92 · $200,000 USD
  assert.equal(glob.prizeUsd, 200_000);
  assert.deepEqual(
    glob.opponents.map((o) => [o.hp, o.atk]),
    [
      [454, 64],
      [545, 76],
      [654, 92],
    ]
  );

  // Vietnamese VND conversion: $200,000 USD = 5 tỷ ₫, zero '$'
  const viGlobalPrize = formatCurrency(glob.prizeUsd, 'VND', 'vi');
  assert.ok(!viGlobalPrize.includes('$'));
  assert.ok(viGlobalPrize.includes('5') && viGlobalPrize.includes('₫'));
});

test('Suite O2: All 8 global disciplines unlocked in every country, Max HP/ATK gains (zero Defense), and 1/discipline + 2/year caps', () => {
  assert.equal(MARTIAL_DISCIPLINES.length, 8);

  // Enroll in Vovinam, Karate, and BJJ even while living in US (zero country lock)
  let usFighter = createNewLife({ ...baseConfig, countryCode: 'US', name: 'Alex' }, () => 0.5);
  usFighter = { ...usFighter, age: 10, cash: 50_000 };
  const initialProfile = ensureMartialArtsProfile(usFighter);
  assert.equal(initialProfile.combatMaxHp, BASE_COMBAT_MAX_HP);
  assert.equal(initialProfile.combatAttack, BASE_COMBAT_ATK);

  const e1 = enrollMartialDiscipline(usFighter, 'vovinam');
  assert.equal(e1.tone, 'positive');
  const e2 = enrollMartialDiscipline(e1.life, 'karate');
  assert.equal(e2.tone, 'positive');
  const e3 = enrollMartialDiscipline(e2.life, 'bjj');
  assert.equal(e3.tone, 'positive');
  assert.equal(Object.keys(e3.life.martialArtsProfile!.enrolledDisciplines).length, 3);

  // Train Vovinam once: +8..+11 Max HP, +1.2..+1.8 ATK, zero Defense
  const t1 = trainMartialDiscipline(e3.life, 'vovinam', () => 0.5);
  assert.equal(t1.tone, 'positive');
  assert.ok((t1.hpGain ?? 0) >= 8 && (t1.hpGain ?? 0) <= 11);
  assert.ok((t1.atkGain ?? 0) >= 1.2 && (t1.atkGain ?? 0) <= 1.8);
  assert.equal(getMartialArtsDefenseBonus(t1.life), 0);
  assert.equal(t1.life.martialArtsProfile!.tournamentYearlyTrainedCount, 1);

  // 2nd Vovinam session in same year is blocked (1/discipline/yr cap)
  const dupSameDiscipline = trainMartialDiscipline(t1.life, 'vovinam', () => 0.5);
  assert.equal(dupSameDiscipline.tone, 'neutral');
  assert.equal(dupSameDiscipline.life.martialArtsProfile!.tournamentYearlyTrainedCount, 1);

  // Training Karate in same year succeeds (2/2 annual cap reached)
  const t2 = trainMartialDiscipline(t1.life, 'karate', () => 0.5);
  assert.equal(t2.tone, 'positive');
  assert.equal(t2.life.martialArtsProfile!.tournamentYearlyTrainedCount, MAX_ANNUAL_MA_TRAININGS);

  // Training 3rd discipline (BJJ) in same year is strictly blocked (2/year cap)
  const t3 = trainMartialDiscipline(t2.life, 'bjj', () => 0.5);
  assert.equal(t3.tone, 'neutral');
  assert.equal(t3.life.martialArtsProfile!.tournamentYearlyTrainedCount, MAX_ANNUAL_MA_TRAININGS);

  // After Age Up, training resets and 2nd Vovinam session triggers belt promotion (+14 HP / +2.0 ATK bonus)
  const aged = ageUpOneYear(t2.life, () => 0.95).life;
  assert.equal(aged.martialArtsProfile!.tournamentYearlyTrainedCount, 0);
  const tPromo = trainMartialDiscipline(aged, 'vovinam', () => 0.5);
  assert.equal(tPromo.tone, 'milestone');
  assert.ok(tPromo.promotedBeltLabel !== undefined);
  assert.ok((tPromo.hpGain ?? 0) >= 22);
  assert.ok((tPromo.atkGain ?? 0) >= 3.2);
  assert.equal(tPromo.life.martialArtsProfile!.enrolledDisciplines.vovinam!.beltIndex, 1);

  // Realistic pacing check: 2 years of training cannot approach Global Boss (654 HP / 92 ATK)
  assert.ok(tPromo.life.martialArtsProfile!.combatMaxHp < 220);
  assert.ok(tPromo.life.martialArtsProfile!.combatAttack < 35);
});

test('Suite O3: 4-tier progression, Age-Up invitation, decline reset, defeat reset, and Global World Champion rewards', () => {
  let fighter = createNewLife({ ...baseConfig, countryCode: 'VN', name: 'Minh Tri' }, () => 0.5);
  fighter = { ...fighter, age: 18, cash: 25_000 };
  fighter = enrollMartialDiscipline(fighter, 'vovinam').life;

  // Eligible for Town tournament
  assert.equal(getMartialTournamentGate(fighter, 'town').eligible, true);

  // Win Town tier -> credits $1,200 USD, locks annual tournament entry
  const cashBeforeTownWin = fighter.cash;
  const townWin = resolveMartialTournamentRun(fighter, 'town', true, 3);
  assert.equal(townWin.cashDeltaUsd, 1_200);
  assert.equal(townWin.life.cash, cashBeforeTownWin + 1_200);
  assert.equal(townWin.nextQualifiedTier, 'province');
  assert.equal(getMartialTournamentGate(townWin.life, 'town').alreadyEnteredThisYear, true);
  assert.equal(getMartialTournamentGate(townWin.life, 'town').eligible, false);

  // Clicking "Accept" stores pendingTournamentTier = 'province'
  const acceptedProv = acceptTournamentQualification(townWin.life, 'province');
  assert.equal(acceptedProv.martialArtsProfile!.pendingTournamentTier, 'province');

  // Age Up triggers Next-Year Province Tournament Invitation Pop-up!
  const nextYear = ageUpOneYear(acceptedProv, () => 0.95);
  assert.equal(nextYear.pendingMartialInviteTier, 'province');
  assert.equal(nextYear.life.martialArtsProfile!.pendingInviteTier, 'province');
  assert.equal(nextYear.life.martialArtsProfile!.competedThisYear, false);

  // Path A: Declining the invitation strictly resets qualification back to Town (null)
  const declined = declineTournamentInvitation(nextYear.life);
  assert.equal(declined.life.martialArtsProfile!.pendingInviteTier, null);
  assert.equal(declined.life.martialArtsProfile!.pendingTournamentTier, null);

  // Path B: Losing any round in Province resets strictly back to Town
  const provLoss = resolveMartialTournamentRun(nextYear.life, 'province', false, 1);
  assert.equal(provLoss.cashDeltaUsd, 0);
  assert.equal(provLoss.life.martialArtsProfile!.pendingTournamentTier, null);
  assert.equal(provLoss.life.martialArtsProfile!.pendingInviteTier, null);

  // Path C: Winning Global Championship awards $200,000 USD, +25% Fame/Popularity, World Champion ribbon & World News headline
  const preGlobal: LifeState = {
    ...nextYear.life,
    cash: 10_000,
    popularity: 20,
    fame: { ...nextYear.life.fame, level: 10, fans: 1000 },
  };
  const globalWin = resolveMartialTournamentRun(preGlobal, 'global', true, 3);
  assert.equal(globalWin.wonGlobalChampionship, true);
  assert.equal(globalWin.cashDeltaUsd, 200_000);
  assert.equal(globalWin.life.cash, 210_000);
  assert.equal(globalWin.life.martialArtsProfile!.worldTitlesWon, 1);
  assert.equal(globalWin.life.martialArtsProfile!.pendingTournamentTier, null);
  assert.equal(globalWin.life.fame.level, 35);
  assert.equal(globalWin.life.popularity, 45);
  assert.equal(determineLifeRibbon(globalWin.life), 'worldMartialChampion');

  const headlines = buildWorldNewsHeadlines(globalWin.life);
  assert.ok(headlines.some((h) => h.id.startsWith('world_martial_champ_')));

  // Safe localStorage hydration for legacy saves missing martialArtsProfile
  const legacySave = normalizeSaveData({
    version: 2,
    language: 'vi',
    currency: 'VND',
    activeSlotIndex: 0,
    slots: [{ ...globalWin.life, martialArtsProfile: undefined }, null, null],
  });
  assert.ok(legacySave.activeLife!.martialArtsProfile);
  assert.ok(legacySave.activeLife!.martialArtsProfile!.combatMaxHp >= BASE_COMBAT_MAX_HP);
  assert.ok(legacySave.activeLife!.martialArtsProfile!.combatAttack >= BASE_COMBAT_ATK);
});

test('Suite P: Football 360-degree directional kicking, dribbling, and dynamic flanking rival AI (no straight-line lock)', () => {
  const prof = getSportDifficultyProfile('football', 2);

  // 1. Kick UP -> ball travels sharply upward, NOT auto-aimed straight right
  const upState = { px: 180, py: 168, pFaceX: 0, pFaceY: -1, bx: 185, by: 150 };
  const upKick = computePlayerKickVelocity(upState, { moveX: 0, moveY: -1 }, 365);
  assert.ok(upKick.vy < -300, `Expected sharp upward kick, got vy=${upKick.vy}`);
  assert.ok(Math.abs(upKick.vx) < 100, `Expected near-zero horizontal drift, got vx=${upKick.vx}`);

  // 2. Kick DOWN-RIGHT diagonal -> ball launches diagonally toward bottom corner
  const diagKick = computePlayerKickVelocity(
    { px: 200, py: 140, pFaceX: 1, pFaceY: 0, bx: 214, by: 150 },
    { moveX: 1, moveY: 1 },
    365
  );
  assert.ok(diagKick.vx > 200 && diagKick.vy > 200, `Expected diagonal down-right kick, got (${diagKick.vx}, ${diagKick.vy})`);

  // 3. Kick LEFT (back-pass / clearance) -> ball travels leftward
  const backKick = computePlayerKickVelocity(
    { px: 225, py: 150, pFaceX: -1, pFaceY: 0, bx: 205, by: 150 },
    { moveX: -1, moveY: 0 },
    365
  );
  assert.ok(backKick.vx < -300, `Expected leftward back-pass kick, got vx=${backKick.vx}`);

  // 4. Pointer click-aim toward top-left corner -> kicks directly toward aimTarget
  const pointerKick = computePlayerKickVelocity(
    { px: 200, py: 150, pFaceX: 1, pFaceY: 0, bx: 210, by: 150 },
    { moveX: 0, moveY: 0, aimTarget: { x: 110, y: 50 } },
    365
  );
  assert.ok(pointerKick.vx < -200 && pointerKick.vy < -200);

  // 5. Soft dribble UP carries ball upward instead of forcing it straight toward the right goal
  const dribbleSim = createInitialFootballState(true, 0);
  dribbleSim.px = 200;
  dribbleSim.py = 165;
  dribbleSim.bx = 200;
  dribbleSim.by = 148;
  dribbleSim.bvx = 0;
  dribbleSim.bvy = 0;
  stepFootballSimulation(dribbleSim, { moveX: 0, moveY: -1, triggerKick: false }, prof, 0.016);
  assert.ok(dribbleSim.bvy < -150, `Expected upward dribble velocity, got bvy=${dribbleSim.bvy}`);
  assert.ok(Math.abs(dribbleSim.bvx) < 60, `Expected dribble not forced right, got bvx=${dribbleSim.bvx}`);

  // 6. Rival AI actively flanks across 2D pitch (does NOT stay locked on a flat horizontal line)
  const aiSim = createInitialFootballState(false, 0);
  let minRy = aiSim.ry;
  let maxRy = aiSim.ry;
  let maxAbsBallVy = 0;
  for (let i = 0; i < 120; i++) {
    stepFootballSimulation(aiSim, { moveX: 0, moveY: 0, triggerKick: false }, prof, 1 / 60);
    minRy = Math.min(minRy, aiSim.ry);
    maxRy = Math.max(maxRy, aiSim.ry);
    maxAbsBallVy = Math.max(maxAbsBallVy, Math.abs(aiSim.bvy));
  }
  assert.ok(
    maxRy - minRy > 22,
    `Expected rival AI to weave/flank vertically across pitch, but Y range was only ${maxRy - minRy}`
  );
  assert.ok(
    maxAbsBallVy > 60,
    `Expected rival AI dribble/shot to angle ball vertically, max |bvy|=${maxAbsBallVy}`
  );

  // 7. Rival behind ball arcs laterally around ball instead of ramming straight into it
  const behindSim = createInitialFootballState(true, 1);
  behindSim.rx = 180;
  behindSim.ry = 150;
  behindSim.bx = 240;
  behindSim.by = 150;
  behindSim.bvx = 0;
  behindSim.bvy = 0;
  const startRy = behindSim.ry;
  for (let i = 0; i < 20; i++) {
    stepFootballSimulation(behindSim, { moveX: 0, moveY: 0, triggerKick: false }, prof, 1 / 60);
  }
  assert.ok(
    Math.abs(behindSim.ry - startRy) > 14,
    `Expected rival behind ball to arc laterally around ball, deltaY=${behindSim.ry - startRy}`
  );
});

test('Suite Q: Martial Arts 3s Guard & Counter cooldown and Train & Accept pre-tournament camp stat boosts', () => {
  // 1. Guard & Counter cooldown strictly 3000ms (3 seconds)
  assert.equal(MARTIAL_GUARD_COOLDOWN_MS, 3000);

  // 2. Setup fighter who won Town tournament and aged up into Province invitation
  let fighter = createNewLife({ ...baseConfig, countryCode: 'VN' }, () => 0.5);
  for (let i = 0; i < 19; i++) fighter = ageUpOneYear(fighter, () => 0.95).life;
  fighter = { ...fighter, cash: 50_000 };
  fighter = enrollMartialDiscipline(fighter, 'vovinam').life;
  fighter = enrollMartialDiscipline(fighter, 'muay_thai').life;

  const townWin = resolveMartialTournamentRun(fighter, 'town', true, 3);
  const qualified = acceptTournamentQualification(townWin.life, 'province');
  const nextYear = ageUpOneYear(qualified, () => 0.95);
  assert.equal(nextYear.pendingMartialInviteTier, 'province');

  const preHp = nextYear.life.martialArtsProfile!.combatMaxHp;
  const preAtk = nextYear.life.martialArtsProfile!.combatAttack;

  // 3. Click "Train & Accept" -> runs 2 camp sessions, permanently boosts HP & ATK, clears pending invite/tier
  const trainedRes = trainAndAcceptTournamentInvitation(nextYear.life, 'province', () => 0.5);
  assert.equal(trainedRes.sessionsCompleted, 2);
  assert.ok(trainedRes.hpGain >= 16, `Expected >=16 HP camp gain, got ${trainedRes.hpGain}`);
  assert.ok(trainedRes.atkGain >= 2.4, `Expected >=2.4 ATK camp gain, got ${trainedRes.atkGain}`);
  assert.equal(trainedRes.life.martialArtsProfile!.combatMaxHp, preHp + trainedRes.hpGain);
  assert.equal(
    trainedRes.life.martialArtsProfile!.combatAttack,
    Number((preAtk + trainedRes.atkGain).toFixed(1))
  );
  assert.equal(trainedRes.life.martialArtsProfile!.pendingInviteTier, null);
  assert.equal(trainedRes.life.martialArtsProfile!.pendingTournamentTier, null);
  assert.equal(trainedRes.life.martialArtsProfile!.tournamentYearlyTrainedCount, 2);
  assert.equal(trainedRes.trainedDisciplines.length, 2);

  // 4. Single-discipline fighter also receives 2 camp sessions and earns a belt promotion when hitting threshold
  let solo = createNewLife({ ...baseConfig, countryCode: 'VN' }, () => 0.5);
  for (let i = 0; i < 18; i++) solo = ageUpOneYear(solo, () => 0.95).life;
  solo = { ...solo, cash: 20_000 };
  solo = enrollMartialDiscipline(solo, 'vovinam').life;
  const soloPreHp = solo.martialArtsProfile!.combatMaxHp;
  const soloRes = trainAndAcceptTournamentInvitation(solo, 'province', () => 0.5);
  assert.equal(soloRes.sessionsCompleted, 2);
  assert.ok(soloRes.promotedBelts.length >= 1, 'Expected belt promotion after 2 camp sessions');
  assert.ok(
    soloRes.life.martialArtsProfile!.combatMaxHp >= soloPreHp + 30,
    'Expected base camp HP + belt promotion bonus HP'
  );

  // 5. Existing saves with previously prepended out-of-order martial logs (ages 29-33) heal cleanly into ascending chronological order
  const scrambledLogs: LifeState['logs'] = [
    { id: 'ma_33', age: 33, text: { en: 'Age 33 MA', vi: 'MA 33' }, tone: 'positive' },
    { id: 'ma_30', age: 30, text: { en: 'Age 30 MA', vi: 'MA 30' }, tone: 'positive' },
    { id: 'ma_29', age: 29, text: { en: 'Age 29 MA', vi: 'MA 29' }, tone: 'positive' },
    { id: 'birth_0', age: 0, text: { en: 'Birth', vi: 'Sinh' }, tone: 'neutral' },
    { id: 'yr_29', age: 29, text: { en: 'Age 29 yr', vi: 'Năm 29' }, tone: 'neutral' },
    { id: 'yr_30', age: 30, text: { en: 'Age 30 yr', vi: 'Năm 30' }, tone: 'neutral' },
    { id: 'yr_33', age: 33, text: { en: 'Age 33 yr', vi: 'Năm 33' }, tone: 'neutral' },
    { id: 'yr_33', age: 33, text: { en: 'Dup ID', vi: 'Trùng ID' }, tone: 'neutral' },
  ];
  const healed = normalizeSaveData({
    version: 2,
    language: 'en',
    currency: 'USD',
    activeSlotIndex: 0,
    slots: [{ ...soloRes.life, logs: scrambledLogs }, null, null],
  });
  const healedLogs = healed.activeLife!.logs;
  for (let i = 1; i < healedLogs.length; i++) {
    assert.ok(
      healedLogs[i].age >= healedLogs[i - 1].age,
      `Expected monotonically non-decreasing log ages, got ${healedLogs[i - 1].age} before ${healedLogs[i].age}`
    );
  }
  const uniqueIds = new Set(healedLogs.map((entry) => entry.id));
  assert.equal(uniqueIds.size, healedLogs.length, 'Expected every healed log entry to have a unique id');
});

test('Suite R: Football player-side goalkeeper saves & interactive Penalty Shootout (shooter + goalkeeper + sudden death)', () => {
  const prof = getSportDifficultyProfile('football', 1);

  // 1. Player-side friendly goalkeeper initializes on left goal line (x=26, y=150) even in Tier 1
  const fb = createInitialFootballState(true, 0);
  assert.equal(fb.playerGkX, 26);
  assert.equal(fb.playerGkY, 150);

  // 2. Incoming rival shot aimed at player's left goal is tracked and parried forward by player's GK
  fb.bx = 44;
  fb.by = 152;
  fb.bvx = -260;
  fb.bvy = 0;
  fb.px = 200;
  fb.py = 150;
  fb.rx = 300;
  fb.ry = 150;
  let scoredOnPlayer = false;
  let parriedForward = false;
  for (let i = 0; i < 20; i++) {
    const out = stepFootballSimulation(fb, { moveX: 0, moveY: 0, triggerKick: false }, prof, 1 / 60);
    if (out.scoredBy === 'rival') scoredOnPlayer = true;
    if (fb.bvx > 100) {
      parriedForward = true;
      break;
    }
  }
  assert.equal(scoredOnPlayer, false, 'Expected player GK to stop shot straight at goal');
  assert.equal(parriedForward, true, 'Expected player GK to parry shot forward (bvx > 100)');

  // 3. Penalty Shootout: starts on player_shoot, clicking left corner scores when rival GK dives away, then switches to player_keep
  const pen = createInitialPenaltyState(1, () => 0.9);
  assert.equal(pen.turn, 'player_shoot');
  assert.equal(pen.subPhase, 'aiming');

  // Fire at left corner; rng()=0.9 > readChance so rival GK dives away -> GOAL!
  stepPenaltySimulation(
    pen,
    { moveX: 0, moveY: 0, triggerAction: false, clickTarget: { x: PENALTY_LANE_X.left, y: 95 } },
    1,
    1 / 60,
    () => 0.9
  );
  assert.equal(pen.subPhase, 'flight');
  for (let i = 0; i < 60 && pen.subPhase === 'flight'; i++) {
    stepPenaltySimulation(pen, { moveX: 0, moveY: 0, triggerAction: false }, 1, 1 / 60, () => 0.9);
  }
  assert.equal(pen.subPhase, 'result');
  assert.equal(pen.lastOutcome, 'goal');
  assert.equal(pen.youScore, 1);
  assert.equal(pen.youKicks, 1);

  // Advance past result beat -> switches to player_keep (YOU become the goalkeeper!)
  for (let i = 0; i < 90 && pen.turn === 'player_shoot'; i++) {
    stepPenaltySimulation(pen, { moveX: 0, moveY: 0, triggerAction: false }, 1, 1 / 60, () => 0.1);
  }
  assert.equal(pen.turn, 'player_keep');
  assert.equal(pen.subPhase, 'aiming');
  assert.equal(pen.rivalIntendedLane, 'left'); // rng()=0.1 picks left lane

  // Player dives LEFT to match rival's left shot -> WHAT A SAVE!
  for (let i = 0; i < 160 && pen.subPhase !== 'result'; i++) {
    stepPenaltySimulation(pen, { moveX: -1, moveY: 0, triggerAction: false }, 1, 1 / 60, () => 0.1);
  }
  assert.equal(pen.subPhase, 'result');
  assert.equal(pen.lastOutcome, 'saved');
  assert.equal(pen.rivalKicks, 1);
  assert.equal(pen.rivalScore, 0);

  // 4. FIFA best-of-5 early clinch & sudden death math
  assert.equal(evaluatePenaltyWinner(3, 0, 3, 3), 'you'); // 3-0 after 3 each -> clinched!
  assert.equal(evaluatePenaltyWinner(0, 3, 3, 3), 'rival');
  assert.equal(evaluatePenaltyWinner(4, 4, 5, 5), null); // Tied after 5 -> Sudden Death!
  assert.equal(evaluatePenaltyWinner(5, 4, 6, 5), null); // Rival still gets equalizing kick in Sudden Death
  assert.equal(evaluatePenaltyWinner(5, 4, 6, 6), 'you'); // Player wins Sudden Death!
  assert.equal(evaluatePenaltyWinner(5, 6, 6, 6), 'rival'); // Rival wins Sudden Death!
});

// ==================== SUITE S: BITLIFE-STYLE DANGER SFX & ENCOUNTER TAGGING ====================

test('Suite S1: All dangerous encounters (killers, stalkers, ghosts, robbers, home invasions) have valid dangerCue while ordinary daily events do not', () => {
  const validCues = new Set(['killer', 'ghost', 'crime', 'lethal']);

  // 1. Every high-stakes encounter in ENCOUNTER_MULTI_STAGE_EVENTS must have an exact category-matched dangerCue
  assert.equal(ENCOUNTER_MULTI_STAGE_EVENTS.length, 13);
  for (const spec of ENCOUNTER_MULTI_STAGE_EVENTS) {
    assert.ok(
      spec.dangerCue && validCues.has(spec.dangerCue),
      `Expected valid dangerCue on dangerous encounter '${spec.id}', got '${spec.dangerCue}'`
    );
    if (spec.category === 'paranormal') {
      assert.equal(spec.dangerCue, 'ghost', `Paranormal encounter '${spec.id}' must use dangerCue 'ghost'`);
    } else if (spec.category === 'robbery') {
      assert.equal(spec.dangerCue, 'crime', `Robbery/invasion encounter '${spec.id}' must use dangerCue 'crime'`);
    } else if (spec.category === 'stalker') {
      assert.equal(spec.dangerCue, 'killer', `Killer/stalker encounter '${spec.id}' must use dangerCue 'killer'`);
    }
  }

  // 2. Dangerous delayed story arc follow-ups must also be tagged
  const robberRevenge = getMultiStageEventById('arc_robber_revenge');
  const cursedAntique = getMultiStageEventById('arc_cursed_antique');
  assert.equal(robberRevenge?.dangerCue, 'crime');
  assert.equal(cursedAntique?.dangerCue, 'ghost');

  // 3. createActiveMultiStageEvent propagates dangerCue onto ActiveMultiStageEventState
  const life = createNewLife({ ...baseConfig, countryCode: 'VN' }, () => 0.5);
  const activeKiller = createActiveMultiStageEvent(getMultiStageEventById('stalk_cipher_killer')!, life);
  const activeGhost = createActiveMultiStageEvent(getMultiStageEventById('para_hallway_footsteps')!, life);
  const activeCrime = createActiveMultiStageEvent(getMultiStageEventById('rob_midnight_invasion')!, life);
  assert.equal(activeKiller.dangerCue, 'killer');
  assert.equal(activeGhost.dangerCue, 'ghost');
  assert.equal(activeCrime.dangerCue, 'crime');

  // 4. Ordinary daily, school, family, and routine moral dilemma events MUST NOT carry a dangerCue
  for (const spec of SCHOOL_LIFE_EVENTS) {
    assert.equal(spec.dangerCue, undefined, `Ordinary school event '${spec.id}' must not have a dangerCue`);
  }
  for (const spec of FAMILY_LIFE_EVENTS) {
    assert.equal(spec.dangerCue, undefined, `Ordinary family event '${spec.id}' must not have a dangerCue`);
  }
  for (const spec of MULTI_STAGE_DILEMMA_EVENTS) {
    if (spec.id === 'arc_robber_revenge' || spec.id === 'arc_cursed_antique') continue;
    assert.equal(spec.dangerCue, undefined, `Ordinary dilemma/arc '${spec.id}' must not have a dangerCue`);
  }
  for (const ev of LIFE_EVENTS) {
    assert.equal(ev.dangerCue, undefined, `Ordinary daily event '${ev.id}' must not have a dangerCue`);
  }
});

test('Suite S2: playEncounterAlertSfx and procedural danger stingers execute safely in headless Node and strictly respect mute state', () => {
  // 1. Safe no-op in Node where window / AudioContext is undefined
  soundEngine.setMuted(false);
  assert.doesNotThrow(() => {
    playEncounterAlertSfx('killer');
    playEncounterAlertSfx('murder');
    playEncounterAlertSfx('stalker');
    playEncounterAlertSfx('ghost');
    playEncounterAlertSfx('paranormal');
    playEncounterAlertSfx('robber');
    playEncounterAlertSfx('crime');
    playEncounterAlertSfx('lethal');
    playEncounterAlertSfx(undefined);
    playEncounterAlertSfx(null);
    playDangerKillerSfx();
    playDangerGhostSfx();
    playDangerCrimeSfx();
  });

  // 2. Verify with a mock Web AudioContext that unmuted playback synthesizes nodes and muted playback creates ZERO nodes
  let oscCreated = 0;
  let filterCreated = 0;
  let bufferSourceCreated = 0;
  const noopParam = () => ({
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {},
  });
  class MockAudioContext {
    currentTime = 1.0;
    sampleRate = 44100;
    state = 'running';
    destination = {};
    resume() {
      return Promise.resolve();
    }
    createOscillator() {
      oscCreated++;
      return {
        type: 'sine',
        frequency: noopParam(),
        connect() {},
        start() {},
        stop() {},
      };
    }
    createGain() {
      return {
        gain: noopParam(),
        connect() {},
      };
    }
    createBiquadFilter() {
      filterCreated++;
      return {
        type: 'lowpass',
        frequency: noopParam(),
        Q: noopParam(),
        connect() {},
      };
    }
    createBuffer(_ch: number, len: number) {
      return {
        getChannelData() {
          return new Float32Array(len);
        },
      };
    }
    createBufferSource() {
      bufferSourceCreated++;
      return {
        buffer: null,
        connect() {},
        start() {},
        stop() {},
      };
    }
  }

  const prevWindow = (globalThis as { window?: unknown }).window;
  try {
    (globalThis as { window?: unknown }).window = { AudioContext: MockAudioContext };

    // Muted mode MUST NOT synthesize any audio nodes
    soundEngine.setMuted(true);
    assert.equal(soundEngine.isMuted(), true);
    oscCreated = 0;
    filterCreated = 0;
    bufferSourceCreated = 0;
    playEncounterAlertSfx('killer');
    playEncounterAlertSfx('ghost');
    playEncounterAlertSfx('crime');
    assert.equal(oscCreated, 0, 'Muted engine must not create oscillators');
    assert.equal(filterCreated, 0, 'Muted engine must not create filters');
    assert.equal(bufferSourceCreated, 0, 'Muted engine must not create noise sources');

    // Unmuted mode synthesizes all three BitLife-style danger cues cleanly
    soundEngine.setMuted(false);
    oscCreated = 0;
    filterCreated = 0;
    playEncounterAlertSfx('killer');
    assert.ok(oscCreated >= 8, `Expected killer DUN-DUN sting to synthesize rich chord+sub+shimmer oscillators, got ${oscCreated}`);
    assert.ok(filterCreated >= 2, 'Expected killer sting to apply resonant filters');

    oscCreated = 0;
    bufferSourceCreated = 0;
    playEncounterAlertSfx('ghost');
    assert.ok(oscCreated >= 5, `Expected ghost sting to synthesize theremin+LFO+chime oscillators, got ${oscCreated}`);
    assert.ok(bufferSourceCreated >= 1, 'Expected ghost sting to include ghostly breath noise');

    oscCreated = 0;
    bufferSourceCreated = 0;
    playEncounterAlertSfx('crime');
    assert.ok(oscCreated >= 9, `Expected crime sting to synthesize thud + double-pulse minor-second stabs, got ${oscCreated}`);
    assert.ok(bufferSourceCreated >= 1, 'Expected crime sting to include sharp percussive snap');
  } finally {
    soundEngine.setMuted(false);
    if (prevWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = prevWindow;
    }
  }
});

test('Suite T: Event scenarios refer to lovers as boyfriend/girlfriend/husband/wife and children as your kid(s) instead of full names', () => {
  const base = createNewLife({ ...baseConfig, countryCode: 'VN', gender: 'male' }, () => 0.5);

  // 1. All lover roles & genders map accurately in EN/VI and never leak full names
  const cases: Array<{
    role: 'partner' | 'spouse';
    gender: 'male' | 'female' | 'nonbinary';
    name: string;
    expected: { en: string; vi: string };
  }> = [
    { role: 'partner', gender: 'male', name: 'Tran Quoc Bao', expected: { en: 'your boyfriend', vi: 'bạn trai bạn' } },
    { role: 'partner', gender: 'female', name: 'Le Minh Anh', expected: { en: 'your girlfriend', vi: 'bạn gái bạn' } },
    { role: 'partner', gender: 'nonbinary', name: 'Alex Morgan', expected: { en: 'your partner', vi: 'người yêu bạn' } },
    { role: 'spouse', gender: 'male', name: 'Nguyen Hoang Nam', expected: { en: 'your husband', vi: 'chồng bạn' } },
    { role: 'spouse', gender: 'female', name: 'Pham Thu Ha', expected: { en: 'your wife', vi: 'vợ bạn' } },
    { role: 'spouse', gender: 'nonbinary', name: 'Taylor Jordan', expected: { en: 'your spouse', vi: 'bạn đời của bạn' } },
  ];

  for (const c of cases) {
    const lifeWithLover: LifeState = {
      ...base,
      age: 30,
      relationships: [
        { id: 'lov1', name: c.name, role: c.role, gender: c.gender, age: 29, relationship: 85, alive: true },
      ],
    };
    const vars = buildCountryContextVars(lifeWithLover);
    assert.deepEqual(vars.partner, c.expected, `partner label mismatch for ${c.role}/${c.gender}`);
    assert.deepEqual(vars.family, c.expected, `family label mismatch for ${c.role}/${c.gender}`);
    assert.ok(!vars.partner.en.includes(c.name) && !vars.partner.vi.includes(c.name));
  }

  // 2. Child-only household maps {child} and {family} to your kid / con bạn (and {kids} plural when >1 child)
  const parentOfOne: LifeState = {
    ...base,
    age: 36,
    relationships: [
      { id: 'ch1', name: 'Nguyen Gia Huy', role: 'child', gender: 'male', age: 10, relationship: 90, alive: true },
    ],
  };
  const oneChildVars = buildCountryContextVars(parentOfOne);
  assert.deepEqual(oneChildVars.child, { en: 'your kid', vi: 'con bạn' });
  assert.deepEqual(oneChildVars.kids, { en: 'your kid', vi: 'con bạn' });
  assert.deepEqual(oneChildVars.family, { en: 'your kid', vi: 'con bạn' });
  assert.ok(!oneChildVars.child.en.includes('Gia Huy') && !oneChildVars.family.en.includes('Gia Huy'));

  const parentOfTwo: LifeState = {
    ...parentOfOne,
    relationships: [
      ...parentOfOne.relationships,
      { id: 'ch2', name: 'Nguyen Khanh Linh', role: 'child', gender: 'female', age: 7, relationship: 88, alive: true },
    ],
  };
  const twoChildVars = buildCountryContextVars(parentOfTwo);
  assert.deepEqual(twoChildVars.child, { en: 'your kid', vi: 'con bạn' });
  assert.deepEqual(twoChildVars.kids, { en: 'your kids', vi: 'các con bạn' });

  // 3. Sentence-start capitalization vs mid-sentence lowercase in interpolateLocalizedText
  const wifeVars = buildCountryContextVars({
    ...base,
    age: 32,
    relationships: [
      { id: 'w1', name: 'Pham Thu Ha', role: 'spouse', gender: 'female', age: 31, relationship: 88, alive: true },
      { id: 'k1', name: 'Nguyen Gia Huy', role: 'child', gender: 'male', age: 8, relationship: 90, alive: true },
    ],
  });
  const interpolatedPartner = interpolateLocalizedText(
    {
      en: '{partner} shares a plan. Later, you and {partner} celebrate! {child} beams proudly.',
      vi: '{partner} chia sẻ kế hoạch. Sau đó bạn và {partner} ăn mừng! {child} rạng rỡ khoe điểm.',
    },
    wifeVars
  );
  assert.equal(
    interpolatedPartner.en,
    'Your wife shares a plan. Later, you and your wife celebrate! Your kid beams proudly.'
  );
  assert.equal(
    interpolatedPartner.vi,
    'Vợ bạn chia sẻ kế hoạch. Sau đó bạn và vợ bạn ăn mừng! Con bạn rạng rỡ khoe điểm.'
  );

  // 4. Classic romance event outcomes interpolate {partner} cleanly (no raw {partner} or full name)
  const anniversaryEv = LIFE_EVENTS.find((ev) => ev.id === 'adult_anniversary_trip')!;
  const lifeWithBf: LifeState = {
    ...base,
    age: 26,
    cash: 5_000,
    relationships: [
      { id: 'bf1', name: 'Tran Quoc Bao', role: 'partner', gender: 'male', age: 26, relationship: 82, alive: true },
    ],
  };
  const classicRes = resolveEventChoice(lifeWithBf, anniversaryEv, 'candlelight', () => 0.5);
  const lastLog = classicRes.life.logs[classicRes.life.logs.length - 1];
  assert.ok(lastLog.text.en.startsWith('Your boyfriend teared up'), `Unexpected EN log: ${lastLog.text.en}`);
  assert.ok(lastLog.text.vi.startsWith('Bạn trai bạn rưng rưng'), `Unexpected VI log: ${lastLog.text.vi}`);
  assert.ok(!lastLog.text.en.includes('Tran Quoc Bao') && !lastLog.text.en.includes('{partner}'));

  // 5. High school romance Stage 1 addSchoolLover refreshes contextVars.partner for Stage 2 & 3
  const hsRomanceSpec = getMultiStageEventById('school_hs_first_romance')!;
  const teenLife: LifeState = {
    ...base,
    age: 16,
    gender: 'male',
    relationships: [
      { id: 'm1', name: 'Lan', role: 'mother', gender: 'female', age: 44, relationship: 80, alive: true },
    ],
  };
  const activeHs = createActiveMultiStageEvent(hsRomanceSpec, teenLife);
  const stage1Res = resolveMultiStageChoice(teenLife, activeHs, 'accept_study_romance', () => 0.1);
  assert.equal(stage1Res.completed, false);
  assert.ok(stage1Res.nextActiveEvent);
  assert.deepEqual(stage1Res.nextActiveEvent!.contextVars.partner, {
    en: 'your girlfriend',
    vi: 'bạn gái bạn',
  });
});

test('Suite U: PlayerAvatar 6-tier looks boundaries, 7 age brackets, gender/status variants, legacy save safety & non-mutating USD->VND display', () => {
  // 1. Exhaustive boundary check for all looks 0..100 with zero gaps or overlaps
  for (let looks = 0; looks <= 100; looks++) {
    const p = getAvatarVisualProfile('male', 25, looks, { id: 'seed-1', name: 'Nguyen Van A', countryCode: 'VN' });
    if (looks === 100) {
      assert.equal(p.looksTier, 'chad_stacy');
      assert.equal(p.hasLuminousAura, true);
      assert.equal(p.tierLabel.en, 'Peak Chad');
      assert.equal(p.tierLabel.vi, 'Đỉnh cao Cực phẩm');
    } else if (looks >= 70) {
      assert.equal(p.looksTier, 'model');
      assert.equal(p.tierLabel.en, 'Model Level');
    } else if (looks >= 50) {
      assert.equal(p.looksTier, 'attractive');
      assert.equal(p.tierLabel.en, 'Attractive');
    } else if (looks >= 30) {
      assert.equal(p.looksTier, 'average');
      assert.equal(p.tierLabel.en, 'Average');
    } else if (looks >= 10) {
      assert.equal(p.looksTier, 'ugly');
      assert.equal(p.hasAsymmetricFace, true);
      assert.equal(p.tierLabel.en, 'Ugly');
    } else {
      assert.equal(p.looksTier, 'deformed_inhuman');
      assert.equal(p.hasEerieBackdrop, false);
      assert.equal(p.hasSevereScarsAndLumps, false);
      assert.equal(p.tierLabel.en, 'Severely Unattractive');
      assert.equal(p.tierLabel.vi, 'Rất Kém Sắc');
    }
  }

  // Female & Nonbinary 100% peak labels & differentiation
  const stacy = getAvatarVisualProfile('female', 24, 100, { id: 'f1', name: 'Pham Thu Ha', countryCode: 'VN' });
  assert.equal(stacy.looksTier, 'chad_stacy');
  assert.equal(stacy.tierLabel.en, 'Peak Stacy');
  assert.equal(stacy.hairStyle, 'stacy_waves');
  assert.equal(stacy.hasFacialHair, 'none');

  const nbPeak = getAvatarVisualProfile('nonbinary', 26, 100, { id: 'nb1', name: 'Alex Morgan', countryCode: 'US' });
  assert.equal(nbPeak.looksTier, 'chad_stacy');
  assert.equal(nbPeak.tierLabel.en, 'Peak Icon');
  assert.equal(nbPeak.hairStyle, 'androgynous_sculpt');

  // 2. All 7 age stages resolve accurately at exact boundaries
  const ageChecks: Array<[number, string]> = [
    [0, 'baby'],
    [3, 'baby'],
    [4, 'child'],
    [11, 'child'],
    [12, 'teen'],
    [17, 'teen'],
    [18, 'young_adult'],
    [34, 'young_adult'],
    [35, 'middle_aged'],
    [59, 'middle_aged'],
    [60, 'senior'],
    [79, 'senior'],
    [80, 'elderly'],
    [102, 'elderly'],
  ];
  for (const [age, expectedStage] of ageChecks) {
    for (const gender of ['male', 'female', 'nonbinary'] as const) {
      const p = getAvatarVisualProfile(gender, age, 62, { countryCode: 'JP' });
      assert.equal(p.ageStage, expectedStage, `Age ${age} (${gender}) should map to ${expectedStage}`);
      assert.ok(p.stageLabel.en.length > 0 && p.stageLabel.vi.length > 0);
    }
  }

  // Teen acne/braces (<45% looks), baby pacifier, senior graying, elderly white hair
  assert.equal(getAvatarVisualProfile('male', 15, 38).hasAcneOrBraces, true);
  assert.equal(getAvatarVisualProfile('male', 15, 72).hasAcneOrBraces, false);
  assert.equal(getAvatarVisualProfile('female', 2, 80).hasPacifier, true);
  assert.equal(getAvatarVisualProfile('male', 68, 60).hasWrinkles, 'pronounced');
  assert.equal(getAvatarVisualProfile('female', 85, 60).hasWrinkles, 'deep');

  // 3. Status overlays & legacy save hydration without explicit avatar seed
  const legacyLife = createNewLife({ ...baseConfig, countryCode: 'UK', gender: 'female' }, () => 0.4);
  legacyLife.cash = 10_000;
  legacyLife.prisonYearsLeft = 2;
  const legacySave = normalizeSaveData({
    version: 1,
    language: 'en',
    currency: 'USD',
    muted: false,
    activeSlotIndex: 0,
    slots: [legacyLife, null, null],
    activeLife: legacyLife,
    graveyard: [],
    unlockedRibbons: [],
    completedMinigames: [],
  });
  assert.ok(legacySave.activeLife);
  const seedA = extractAvatarPropsFromLife(legacySave.activeLife!);
  const profA = getAvatarVisualProfile(
    legacySave.activeLife!.gender,
    legacySave.activeLife!.age,
    legacySave.activeLife!.stats.looks,
    seedA
  );
  const profB = getAvatarVisualProfile(
    legacySave.activeLife!.gender,
    legacySave.activeLife!.age,
    legacySave.activeLife!.stats.looks,
    seedA
  );
  assert.equal(profA.seedHash, profB.seedHash, 'Deterministic cosmetic traits stay identical across renders');
  assert.equal(profA.palette.skinBase, profB.palette.skinBase);
  assert.equal(profA.status.isPrison, true);

  // 4. Settings Language & Currency transitions preserve raw USD balances and format accurately
  const rawCashBefore = legacySave.activeLife!.cash;
  const switchedToVi = {
    ...legacySave,
    language: 'vi' as const,
    currency: 'VND' as const,
  };
  assert.equal(switchedToVi.activeLife!.cash, rawCashBefore, 'Raw USD balance must never mutate on language/currency toggle');
  const formattedUsd = formatCurrencyExact(rawCashBefore, 'USD');
  const formattedVnd = formatCurrencyExact(rawCashBefore, 'VND');
  assert.equal(formattedUsd, '$10,000');
  assert.equal(formattedVnd, `${(rawCashBefore * VND_RATE).toLocaleString('vi-VN')} ₫`);
  assert.ok(!formattedVnd.includes('$'), 'VND display must never include $ symbol');

  // 5. Regression: high-bit 32-bit hashes (>= 0x80000000) and invalid/prototype country codes never throw
  let sawHighBitHash = false;
  const testCountries = ['VN', 'US', 'KR', 'JP', 'UK', '', 'ZZ', 'constructor', 'toString'];
  for (let i = 0; i < 500; i++) {
    const cc = testCountries[i % testCountries.length];
    const p = getAvatarVisualProfile('male', i % 95, i % 101, {
      id: `life_${i}_hash_check`,
      name: `Citizen ${i}`,
      countryCode: cc,
    });
    if (p.seedHash >= 0x80000000) sawHighBitHash = true;
    assert.ok(typeof p.palette.skinBase === 'string' && p.palette.skinBase.startsWith('#'));
    assert.ok(typeof p.palette.hairBase === 'string' && p.palette.hairBase.startsWith('#'));
    assert.ok(typeof p.palette.eyeColor === 'string' && p.palette.eyeColor.startsWith('#'));
  }
  assert.ok(sawHighBitHash, 'Stress loop must exercise hashes with bit 31 set');
});

test('Suite V: Multi-race (7 heritages) & 10 skin tones, family genetic inheritance, and NPC avatar extraction', () => {
  assert.equal(AVATAR_RACE_LIST.length, 7);
  assert.equal(SKIN_TONE_LIST.length, 10);

  // Every skin tone produces a distinct valid hex skinBase
  const bases = new Set<string>();
  for (const tone of SKIN_TONE_LIST) {
    const p = getAvatarVisualProfile('female', 24, 78, {
      id: `tone_${tone.id}`,
      name: 'Test Subject',
      countryCode: 'US',
      race: 'european',
      skinTone: tone.id,
    });
    assert.equal(p.skinTone, tone.id);
    assert.equal(p.palette.skinBase, SKIN_TONE_PALETTES[tone.id].base);
    assert.ok(p.skinToneLabel.en.length > 0 && p.skinToneLabel.vi.length > 0);
    bases.add(p.palette.skinBase);
  }
  assert.equal(bases.size, 10, 'All 10 skin tones must map to distinct skin base colors');

  // Every race resolves cleanly with localized labels and valid palettes
  for (const race of AVATAR_RACE_LIST) {
    const p = getAvatarVisualProfile('male', 28, 65, {
      id: `race_${race.id}`,
      name: 'Citizen',
      countryCode: 'US',
      race: race.id,
    });
    assert.equal(p.race, race.id);
    assert.ok(p.raceLabel.en.length > 0 && p.raceLabel.vi.length > 0);
    assert.ok(race.skinTones.includes(p.skinTone), `${race.id} default tone should come from its natural pool`);
  }

  // Family creation inherits player's chosen race & coherent skin tones for parents and siblings
  const africanLife = createNewLife(
    {
      ...baseConfig,
      countryCode: 'US',
      race: 'black_african',
      skinTone: 'deep_ebony',
    },
    () => 0.4
  );
  assert.equal(africanLife.race, 'black_african');
  assert.equal(africanLife.skinTone, 'deep_ebony');
  const parents = africanLife.relationships.filter((p) => p.role === 'mother' || p.role === 'father');
  assert.equal(parents.length, 2);
  for (const parent of parents) {
    assert.equal(parent.race, 'black_african');
    assert.ok(parent.skinTone && SKIN_TONE_PALETTES[parent.skinTone]);
    const npcSeed = extractAvatarPropsFromPerson(parent, africanLife);
    const npcProf = getAvatarVisualProfile(parent.gender, parent.age, resolveNpcLooks(parent), npcSeed);
    assert.equal(npcProf.race, 'black_african');
    assert.ok(npcProf.palette.skinBase.startsWith('#'));
  }

  // Friends, acquaintances, lovers, and children all extract valid procedural NPC avatars
  let adultLife = africanLife;
  for (let i = 0; i < 20; i++) adultLife = ageUpOneYear(adultLife, () => 0.99).life;
  adultLife = {
    ...adultLife,
    actedThisYear: {},
    career: {
      trackId: 'sales',
      levelIndex: 0,
      title: { en: 'Sales Associate', vi: 'Nhân viên Kinh doanh' },
      salary: 45_000,
      performance: 75,
      supervisorApproval: 75,
      yearsInJob: 1,
      retired: false,
      pension: 0,
      isPartTime: false,
    },
  };
  adultLife = meetNewPerson(adultLife, 'friend', () => 0.3).life;
  adultLife = meetNewPerson({ ...adultLife, actedThisYear: {} }, 'coworker', () => 0.7).life;
  const friend = adultLife.relationships.find((p) => p.role === 'friend');
  const coworker = adultLife.relationships.find((p) => p.role === 'coworker');
  assert.ok(friend && friend.race && friend.skinTone);
  assert.ok(coworker && coworker.race && coworker.skinTone);

  const friendSeed = extractAvatarPropsFromPerson(friend!, adultLife.countryCode);
  const friendProfile = getAvatarVisualProfile(
    friend!.gender,
    friend!.age,
    resolveNpcLooks(friend!),
    friendSeed
  );
  assert.ok(friendProfile.palette.skinBase.startsWith('#'));
  assert.equal(friendProfile.race, friend!.race);

  // Dating candidates carry race & skinTone and transfer them to lover upon dating
  const solventAdult: LifeState = { ...adultLife, age: 22, cash: 50_000, actedThisYear: {} };
  const cands = generateDatingCandidates(solventAdult, 'social_circle', () => 0.5);
  assert.ok(cands.candidates.length > 0);
  assert.ok(cands.candidates[0].race && cands.candidates[0].skinTone);
  const dated = startDatingCandidate(solventAdult, cands.candidates[0]);
  const lover = dated.life.relationships.find((p) => p.role === 'partner');
  assert.ok(lover);
  assert.equal(lover!.race, cands.candidates[0].race);
  assert.equal(lover!.skinTone, cands.candidates[0].skinTone);

  // Baby inherits race/skinTone from player or partner and produces a baby-stage portrait
  const readyForBaby: LifeState = {
    ...dated.life,
    actedThisYear: {},
    relationships: dated.life.relationships.map((p) =>
      p.id === lover!.id ? { ...p, relationship: 95 } : p
    ),
  };
  const withBaby = interactWithPerson(readyForBaby, lover!.id, 'haveBaby', () => 0.1);
  const child = withBaby.life.relationships.find((p) => p.role === 'child');
  assert.ok(child && child.race && child.skinTone);
  assert.ok(child!.race === adultLife.race || child!.race === lover!.race);
  const childSeed = extractAvatarPropsFromPerson(child!, adultLife);
  const childProf = getAvatarVisualProfile(child!.gender, child!.age, resolveNpcLooks(child!), childSeed);
  assert.equal(childProf.ageStage, 'baby');
});

test('Suite W: Model Scout random event (age > 15 & looks > 70) & 5-rank Modeling Career ladder', () => {
  let life = createNewLife(
    { ...baseConfig, stats: { happiness: 80, health: 85, smarts: 70, looks: 92 } },
    () => 0.5
  );

  // 1. Strictly ineligible at age <= 15 even with 95% looks
  life = { ...life, age: 15, stats: { ...life.stats, looks: 95 } };
  assert.equal(isModelScoutEligible(life), false, 'Age 15 must NOT be eligible for Model Scout');

  // 2. Strictly ineligible at looks <= 70 even at age 20
  life = { ...life, age: 20, stats: { ...life.stats, looks: 70 } };
  assert.equal(isModelScoutEligible(life), false, 'Looks 70% must NOT be eligible for Model Scout (requires > 70%)');

  // 3. Eligible at age 16 and looks 71%
  life = { ...life, age: 16, stats: { ...life.stats, looks: 71 } };
  assert.equal(isModelScoutEligible(life), true, 'Age 16 with Looks 71% must be eligible for Model Scout');

  // 4. Unscouted player cannot directly apply to the scout-only model career track
  const blockedApply = applyForCareerTrack({ ...life, age: 20, stats: { ...life.stats, looks: 90 } }, 'model', () => 0.1);
  assert.equal(blockedApply.tone, 'negative');
  assert.equal(blockedApply.life.career, null);

  // 5. Trigger Model Scout event at age 16 via ageUpOneYear when special encounter is on cooldown & rng hits scout roll
  const age15Hot: LifeState = {
    ...createNewLife({ ...baseConfig, stats: { happiness: 80, health: 85, smarts: 70, looks: 88 } }, () => 0.5),
    age: 15,
    lastSpecialEncounterAge: 15,
    storyFlags: {},
  };
  const agedTo16 = ageUpOneYear(age15Hot, () => 0.05);
  assert.equal(agedTo16.event?.id, MODEL_SCOUT_EVENT.id, 'Eligible 16yo with >70% looks should trigger Model Scout on low roll');

  // 6. Accepting the Model Scout contract launches Ordinary Model (level 0) and unlocks Fame/Popularity
  const accepted = resolveEventChoice(
    { ...agedTo16.life, stats: { ...agedTo16.life.stats, looks: 92 } },
    MODEL_SCOUT_EVENT,
    'accept_model_contract',
    () => 0.2
  );
  assert.equal(accepted.life.career?.trackId, 'model');
  assert.equal(accepted.life.career?.levelIndex, 0);
  assert.equal(accepted.life.career?.title.en, 'Ordinary Model');
  assert.equal(accepted.life.storyFlags?.model_scout_accepted, true);
  assert.equal(isPopularityUnlocked(accepted.life), true);

  // 7. Promote step-by-step across all 5 ranks: Ordinary -> Ad -> Fashion -> Luxury Fashion -> Supermodel
  const expectedRanks = [
    'Ordinary Model',
    'Ad Model',
    'Fashion Model',
    'Luxury Fashion Model',
    'Supermodel',
  ];
  let modelLife: LifeState = accepted.life;
  for (let rank = 0; rank < expectedRanks.length - 1; rank++) {
    assert.equal(modelLife.career?.title.en, expectedRanks[rank]);
    const req = getPromotionRequirements(modelLife);
    assert.ok(req && req.requiredLooks && req.requiredLooks >= 72);

    // Verify low Looks blocks promotion
    const tooLowLooks: LifeState = {
      ...modelLife,
      actedThisYear: {},
      stats: { ...modelLife.stats, looks: req!.requiredLooks! - 5 },
      career: {
        ...modelLife.career!,
        yearsInJob: req!.requiredTenure,
        performance: 95,
        supervisorApproval: 90,
      },
    };
    const denied = requestPromotion(tooLowLooks, () => 0.1);
    assert.equal(denied.life.career?.levelIndex, rank, 'Low looks must block modeling promotion');

    // Meet tenure, performance, approval, and looks -> promote cleanly
    const ready: LifeState = {
      ...modelLife,
      actedThisYear: {},
      stats: { ...modelLife.stats, looks: 96 },
      career: {
        ...modelLife.career!,
        yearsInJob: req!.requiredTenure,
        performance: 95,
        supervisorApproval: 90,
      },
    };
    const promoted = requestPromotion(ready, () => 0.1);
    assert.equal(promoted.life.career?.levelIndex, rank + 1);
    assert.equal(promoted.life.career?.title.en, expectedRanks[rank + 1]);
    modelLife = promoted.life;
  }
  assert.equal(modelLife.career?.title.en, 'Supermodel');
  assert.equal(modelLife.career?.title.vi, 'Siêu mẫu Quốc tế');
});

test('Suite X: Family crisis & hardship events strictly gated to Middle Class and below (never Wealthy, Elite, Nepo, or Royal)', () => {
  const layoffSpec = FAMILY_LIFE_EVENTS.find((e) => e.id === 'family_parent_layoff')!;
  const healthSpec = FAMILY_LIFE_EVENTS.find((e) => e.id === 'family_aging_parent_health')!;
  const bailoutSpec = FAMILY_LIFE_EVENTS.find((e) => e.id === 'family_relative_bailout')!;
  assert.equal(layoffSpec.requiresMiddleClassOrBelow, true);
  assert.equal(healthSpec.requiresMiddleClassOrBelow, true);
  assert.equal(bailoutSpec.requiresMiddleClassOrBelow, true);

  for (const hardshipId of ['hardship_broken_roof', 'hardship_grocery_crunch', 'hardship_commute_breakdown']) {
    const ev = LIFE_EVENTS.find((e) => e.id === hardshipId);
    assert.ok(ev, `${hardshipId} must exist`);
    assert.equal(ev!.requiresMiddleClassOrBelow, true, `${hardshipId} must require middle class or below`);
  }

  const withAgingParents = (life: LifeState): LifeState => ({
    ...life,
    age: 40,
    relationships: life.relationships.map((p) =>
      p.role === 'mother' || p.role === 'father' ? { ...p, age: 66, alive: true } : p
    ),
  });

  // Ordinary Poor, Average, Middle classes ARE eligible
  for (const bg of ['poor', 'average', 'middle'] as const) {
    const ord = createNewLife({ ...baseConfig, familyBackground: bg }, () => 0.5);
    assert.equal(isMiddleClassOrBelowHousehold(ord), true, `${bg} ordinary household should be eligible`);
    assert.equal(
      isSpecEligibleForLife(layoffSpec, { ...ord, age: 16 }),
      true,
      `Parent layoff should be eligible for ${bg} ordinary household`
    );
    assert.equal(
      isSpecEligibleForLife(healthSpec, withAgingParents(ord)),
      true,
      `Parent health crisis should be eligible for ${bg} ordinary household`
    );
  }

  // Wealthy & Elite households are strictly blocked
  for (const bg of ['wealthy', 'elite'] as const) {
    const rich = createNewLife({ ...baseConfig, familyBackground: bg }, () => 0.5);
    assert.equal(isMiddleClassOrBelowHousehold(rich), false, `${bg} household must NOT get family crisis`);
    assert.equal(isSpecEligibleForLife(layoffSpec, { ...rich, age: 16 }), false);
    assert.equal(isSpecEligibleForLife(healthSpec, withAgingParents(rich)), false);
    assert.equal(isSpecEligibleForLife(bailoutSpec, { ...rich, age: 30 }), false);
  }

  // Nepo Baby (even if base familyBackground is 'middle') is strictly blocked
  const nepo = createNewLife(
    { ...baseConfig, familyBackground: 'middle', isNepoBaby: true, nepoRank: 'province' },
    () => 0.5
  );
  assert.equal(isMiddleClassOrBelowHousehold(nepo), false, 'Nepo Baby family must NOT get middle-class crisis');
  assert.equal(isSpecEligibleForLife(layoffSpec, { ...nepo, age: 16 }), false);
  assert.equal(isSpecEligibleForLife(healthSpec, withAgingParents(nepo)), false);
  assert.equal(isSpecEligibleForLife(bailoutSpec, { ...nepo, age: 30 }), false);

  // UK Royal Family is strictly blocked
  const royal = createNewLife(
    { ...baseConfig, countryCode: 'UK', familyBackground: 'elite', isUkRoyalty: true },
    () => 0.5
  );
  assert.equal(isMiddleClassOrBelowHousehold(royal), false, 'Royal family must NOT get family crisis');
  assert.equal(isSpecEligibleForLife(layoffSpec, { ...royal, age: 16 }), false);
  assert.equal(isSpecEligibleForLife(healthSpec, withAgingParents(royal)), false);
  assert.equal(isSpecEligibleForLife(bailoutSpec, { ...royal, age: 30 }), false);
});

test('Suite Y: Country-accurate pre-generated facial appearance & customizable hair/eye colors', () => {
  assert.equal(HAIR_COLOR_LIST.length, 8);
  assert.equal(EYE_COLOR_LIST.length, 7);

  // 1. VN, KR, and JP pre-generated faces always match authentic local skin, dark hair, and brown eyes
  const makeSeqRng = (step: number) => {
    let i = step;
    return () => {
      i = (i + 1) % 100;
      return i / 100;
    };
  };

  for (let i = 0; i < 60; i++) {
    const rng = makeSeqRng(i);
    const vn = pickDefaultAppearanceForCountry('VN', {}, rng);
    assert.equal(vn.race, 'southeast_asian');
    assert.ok(['fair_warm', 'light_golden', 'light_olive', 'warm_tan'].includes(vn.skinTone));
    assert.ok(['jet_black', 'dark_espresso'].includes(vn.hairColor));
    assert.ok(['dark_brown', 'warm_brown'].includes(vn.eyeColor));

    const kr = pickDefaultAppearanceForCountry('KR', {}, rng);
    assert.equal(kr.race, 'east_asian');
    assert.ok(['porcelain', 'fair_warm', 'light_golden', 'light_olive'].includes(kr.skinTone));
    assert.ok(['jet_black', 'dark_espresso'].includes(kr.hairColor));
    assert.ok(['dark_brown', 'warm_brown'].includes(kr.eyeColor));

    const jp = pickDefaultAppearanceForCountry('JP', {}, rng);
    assert.equal(jp.race, 'east_asian');
    assert.ok(['porcelain', 'fair_warm', 'light_golden', 'light_olive'].includes(jp.skinTone));
    assert.ok(['jet_black', 'dark_espresso'].includes(jp.hairColor));
    assert.ok(['dark_brown', 'warm_brown'].includes(jp.eyeColor));
  }

  // 2. UK Royal Family pre-generates cohesive British Royal appearance
  for (let i = 0; i < 30; i++) {
    const ukRoyal = pickDefaultAppearanceForCountry('UK', { isUkRoyalty: true }, makeSeqRng(i * 3));
    assert.equal(ukRoyal.race, 'european');
    assert.ok(['porcelain', 'fair_warm'].includes(ukRoyal.skinTone));
    assert.ok(['chestnut_brown', 'golden_blonde', 'auburn_ginger', 'dark_espresso'].includes(ukRoyal.hairColor));
    assert.ok(['ocean_blue', 'emerald_green', 'hazel'].includes(ukRoyal.eyeColor));
  }

  // 3. UK & US pre-generated characters keep cohesive non-clashing traits within each demographic branch
  for (const country of ['UK', 'US'] as const) {
    const seenRaces = new Set<string>();
    for (let i = 0; i < 100; i++) {
      const app = pickDefaultAppearanceForCountry(country, {}, () => (i * 0.01 + 0.003) % 1);
      seenRaces.add(app.race);
      if (app.race === 'black_african') {
        assert.ok(['rich_bronze', 'deep_chestnut', 'dark_mahogany', 'deep_ebony'].includes(app.skinTone));
        assert.ok(['jet_black', 'dark_espresso'].includes(app.hairColor));
        assert.ok(['dark_brown', 'warm_brown'].includes(app.eyeColor));
      }
      if (app.race === 'east_asian' || app.race === 'southeast_asian') {
        assert.ok(['jet_black', 'dark_espresso'].includes(app.hairColor));
        assert.ok(['dark_brown', 'warm_brown'].includes(app.eyeColor));
      }
    }
    assert.ok(seenRaces.size >= 2, `${country} should reflect realistic multi-ethnic demographics`);
  }

  // 4. All 8 hair colors and 7 eye colors apply directly in getAvatarVisualProfile (even at looks=100)
  for (const hair of HAIR_COLOR_LIST) {
    const prof = getAvatarVisualProfile('female', 24, 90, {
      id: `hair_${hair.id}`,
      name: 'Hair Tester',
      countryCode: 'VN',
      hairColor: hair.id,
    });
    assert.equal(prof.hairColor, hair.id);
    assert.equal(prof.palette.hairBase, HAIR_COLOR_PALETTES[hair.id].base);
    assert.ok(prof.hairColorLabel.en.length > 0 && prof.hairColorLabel.vi.length > 0);
  }
  for (const eye of EYE_COLOR_LIST) {
    const prof = getAvatarVisualProfile('male', 24, 100, {
      id: `eye_${eye.id}`,
      name: 'Eye Tester',
      countryCode: 'UK',
      eyeColor: eye.id,
    });
    assert.equal(prof.eyeColorId, eye.id);
    assert.equal(prof.palette.eyeColor, EYE_COLOR_PALETTES[eye.id].hex);
    assert.ok(prof.eyeColorLabel.en.length > 0 && prof.eyeColorLabel.vi.length > 0);
  }

  // 5. Custom skinTone, hairColor, eyeColor persist into LifeState, extractAvatarPropsFromLife, and inherit to baby
  const customLife = createNewLife(
    {
      ...baseConfig,
      countryCode: 'VN',
      skinTone: 'porcelain',
      hairColor: 'burgundy_rose',
      eyeColor: 'emerald_green',
    },
    () => 0.4
  );
  assert.equal(customLife.skinTone, 'porcelain');
  assert.equal(customLife.hairColor, 'burgundy_rose');
  assert.equal(customLife.eyeColor, 'emerald_green');
  const extracted = extractAvatarPropsFromLife(customLife);
  assert.equal(extracted.hairColor, 'burgundy_rose');
  assert.equal(extracted.eyeColor, 'emerald_green');

  const partnerApp = pickDefaultAppearanceForCountry('VN', {}, () => 0.2);
  const lifeWithPartner: LifeState = {
    ...customLife,
    age: 25,
    cash: 10_000,
    actedThisYear: {},
    relationships: [
      ...customLife.relationships,
      {
        id: 'partner_y',
        name: 'Tran Minh Anh',
        role: 'partner',
        gender: 'female',
        age: 24,
        relationship: 95,
        alive: true,
        race: partnerApp.race,
        skinTone: partnerApp.skinTone,
        hairColor: partnerApp.hairColor,
        eyeColor: partnerApp.eyeColor,
      },
    ],
  };
  const babyRes = interactWithPerson(lifeWithPartner, 'partner_y', 'haveBaby', () => 0.1);
  const baby = babyRes.life.relationships.find((r) => r.role === 'child');
  assert.ok(baby && baby.hairColor && baby.eyeColor);
  assert.ok(baby!.hairColor === 'burgundy_rose' || baby!.hairColor === partnerApp.hairColor);
  assert.ok(baby!.eyeColor === 'emerald_green' || baby!.eyeColor === partnerApp.eyeColor);
});

test('Suite Z: 95% rental looks nerf with carryover, -10 homeless stat penalty, and model career termination below 70% Looks', () => {
  // 1. All 6 rental tiers have looksBonus reduced by 95% (5% of prior values)
  assert.deepEqual(
    RENTAL_HOUSING_TIERS.map((tier) => tier.looksBonus),
    [0, 0.05, 0.1, 0.25, 0.45, 0.7]
  );

  // Simulate 10 years in Ultra Mansion (0.7 looksBonus/yr -> +0 yr1, +1 yr2, +7 total after 10 yrs)
  let renter = createNewLife({ ...baseConfig, countryCode: 'US', familyBackground: 'wealthy' }, () => 0.5);
  renter = {
    ...renter,
    age: 22,
    cash: 5_000_000,
    stats: { health: 80, happiness: 80, smarts: 80, looks: 50 },
    housing: {
      livingWithParents: false,
      kickedOutByParents: false,
      activeRentalTierId: 'ultra_mansion',
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
    },
  };
  const y1 = ageUpOneYear(renter, () => 0.95).life;
  assert.equal(y1.stats.looks, 50);
  assert.equal(y1.housing?.rentalLooksCarry, 0.7);
  const y2 = ageUpOneYear(y1, () => 0.95).life;
  assert.equal(y2.stats.looks, 51);
  assert.equal(y2.housing?.rentalLooksCarry, 0.4);
  let y10 = y2;
  for (let yr = 3; yr <= 10; yr++) {
    y10 = ageUpOneYear(y10, () => 0.95).life;
  }
  assert.equal(y10.stats.looks, 57);
  assert.equal(y10.housing?.rentalLooksCarry, 0);

  // 2. Homelessness subtracts exact 5 Health, 3 Looks, 10 Happiness, 10 Smarts per year and updates chooseAge18Homeless copy
  const age18Homeless = chooseAge18Homeless({
    ...createNewLife(baseConfig, () => 0.5),
    age: 18,
  });
  assert.ok(age18Homeless.message.en.includes('5 Health, 3 Looks'));
  assert.ok(age18Homeless.message.vi.includes('5 Sức khỏe, 3 Ngoại hình'));

  const homelessTest: LifeState = {
    ...renter,
    age: 25,
    cash: 0,
    stats: { health: 55, happiness: 55, smarts: 55, looks: 55 },
    housing: {
      livingWithParents: false,
      kickedOutByParents: true,
      activeRentalTierId: null,
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
    },
  };
  const afterOneHomelessYear = ageUpOneYear(homelessTest, () => 0.95).life;
  assert.equal(afterOneHomelessYear.stats.health, 50);
  assert.equal(afterOneHomelessYear.stats.happiness, 45);
  assert.equal(afterOneHomelessYear.stats.smarts, 45);
  assert.equal(afterOneHomelessYear.stats.looks, 52);

  // 3. Modeling career requires >= 70% Looks: stays employed at 70%, fired immediately if Looks drops < 70%
  assert.equal(MODEL_CAREER_MIN_LOOKS, 70);
  let modelLife = createNewLife({ ...baseConfig, countryCode: 'US' }, () => 0.5);
  modelLife = {
    ...modelLife,
    age: 21,
    cash: 25_000,
    stats: { ...modelLife.stats, looks: 72 },
    storyFlags: { ...(modelLife.storyFlags ?? {}), model_scout_accepted: true },
  };
  const scoutAccept = resolveEventChoice(modelLife, MODEL_SCOUT_EVENT, 'accept_model_scout', () => 0.1);
  modelLife = scoutAccept.life;
  assert.equal(modelLife.career?.trackId, 'model');

  // Dropping to exactly 70% keeps modeling job
  const at70 = applyStatDelta(modelLife, { looks: 70 - modelLife.stats.looks });
  assert.equal(at70.next.stats.looks, 70);
  assert.equal(at70.next.career?.trackId, 'model');

  // Dropping to 69% via applyStatDelta immediately loses model job
  const below70 = applyStatDelta(at70.next, { looks: -1 });
  assert.equal(below70.next.stats.looks, 69);
  assert.equal(below70.next.career, null);
  assert.ok(below70.next.formerCareers.length > 0);
  assert.ok(below70.next.logs.some((lg) => lg.icon === 'modelScout' && lg.tone === 'negative'));

  // Botched plastic surgery that drags Looks below 70% terminates active modeling job
  const botchedSurgery = performActivity(
    { ...at70.next, cash: 10_000, actedThisYear: {} },
    'plasticSurgery',
    () => 0.92
  );
  assert.ok(botchedSurgery.life.stats.looks < 70);
  assert.equal(botchedSurgery.life.career, null);

  // Aging while homeless dropping Looks by 3 from 71% -> 68% terminates modeling job
  const homelessModel: LifeState = {
    ...modelLife,
    age: 25,
    cash: 0,
    stats: { ...modelLife.stats, looks: 71 },
    housing: {
      livingWithParents: false,
      kickedOutByParents: true,
      activeRentalTierId: null,
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
    },
  };
  const agedHomelessModel = ageUpOneYear(homelessModel, () => 0.95).life;
  assert.equal(agedHomelessModel.stats.looks, 68);
  assert.equal(agedHomelessModel.career, null);

  // Legacy/stale model state below 70% is immediately terminated on performJobAction & direct check
  const dummyMsState = createActiveMultiStageEvent(ALL_MULTI_STAGE_EVENTS[0], at70.next);
  assert.ok(dummyMsState.specId.length > 0);
  const directCheck = enforceModelAppearanceRequirement({
    ...at70.next,
    stats: { ...at70.next.stats, looks: 68 },
  });
  assert.equal(directCheck.lostModelJob, true);
  assert.equal(directCheck.life.career, null);

  const staleJobCheck = performJobAction(
    {
      ...at70.next,
      stats: { ...at70.next.stats, looks: 68 },
    },
    'workHarder',
    () => 0.5
  );
  assert.equal(staleJobCheck.life.career, null);
  assert.equal(staleJobCheck.tone, 'negative');

  // Retired models are NOT stripped of their retired career record if Looks dips below 70%
  const retiredModel = enforceModelAppearanceRequirement({
    ...at70.next,
    stats: { ...at70.next.stats, looks: 55 },
    career: { ...at70.next.career!, retired: true, pension: 24_000 },
  });
  assert.equal(retiredModel.lostModelJob, false);
  assert.equal(retiredModel.life.career?.retired, true);
});

test('Regression: Company buyout immediate sell never yields profit across all 8 listings and enforces 1 buyout/year + 3-year holding period', () => {
  let adult = createNewLife({ ...baseConfig, familyBackground: 'wealthy' }, () => 0.5);
  for (let i = 0; i < 25; i++) adult = ageUpOneYear(adult, () => 0.95).life;

  assert.equal(COMPANIES_FOR_SALE.length, 8);

  for (const cred of [50, 64, 95]) {
    for (const listing of COMPANIES_FOR_SALE) {
      const startCash = listing.askingPriceUsd + 500_000_000;
      const buyer: LifeState = { ...adult, cash: startCash, personalCredibility: cred };
      const bought = buyoutExistingCompany(buyer, listing.id);
      assert.equal(bought.tone, 'milestone', `Buyout should succeed for ${listing.id}`);
      assert.ok(bought.life.company, `Bought company must exist for ${listing.id}`);

      // Immediate resale suffers -35% fire-sale penalty + 20% capital gains tax
      const sold = ceoSellCompanyOutright(bought.life);
      const resaleProceeds = sold.life.cash - bought.life.cash;
      assert.ok(
        resaleProceeds < listing.askingPriceUsd,
        `Instant buyout-and-sell for ${listing.id} (cred=${cred}) must not profit: proceeds=${resaleProceeds}, ask=${listing.askingPriceUsd}`
      );
      assert.ok(
        sold.life.cash < startCash,
        `Net cash after buyout+sell for ${listing.id} must be strictly lower than startCash`
      );
    }
  }

  // Second buyout in the same calendar year must be blocked
  const firstListing = COMPANIES_FOR_SALE[0];
  const richBuyer: LifeState = { ...adult, cash: 50_000_000_000 };
  const firstBuy = buyoutExistingCompany(richBuyer, firstListing.id);
  assert.equal(firstBuy.tone, 'milestone');
  const afterSell = ceoSellCompanyOutright(firstBuy.life).life;
  const secondSameYear = buyoutExistingCompany(afterSell, COMPANIES_FOR_SALE[1].id);
  assert.equal(secondSameYear.tone, 'negative', 'Second buyout in the same calendar year must be blocked');
  assert.equal(secondSameYear.life.company, null);

  // Aging 3+ years removes the -35% early fire-sale discount
  const held3Years: LifeState = {
    ...firstBuy.life,
    age: firstBuy.life.age + 3,
  };
  const immediateProceeds = ceoSellCompanyOutright(firstBuy.life).life.cash - firstBuy.life.cash;
  const held3YearsProceeds = ceoSellCompanyOutright(held3Years).life.cash - held3Years.cash;
  assert.ok(
    held3YearsProceeds > immediateProceeds,
    'Holding a company for 3+ years must earn higher exit proceeds than early fire-sale'
  );
});

test('Regression: Property renovation-flip never yields instant profit, enforces 3-year per-property cooldown, and applies 6% closing fee', () => {
  let adult = createNewLife({ ...baseConfig, familyBackground: 'wealthy' }, () => 0.5);
  for (let i = 0; i < 22; i++) adult = ageUpOneYear(adult, () => 0.95).life;
  adult = { ...adult, cash: 2_000_000 };

  const bought = buyAsset(adult, 'studio_apt').life;
  const prop = bought.assets[0];
  assert.ok(prop && prop.category === 'realestate');

  // Selling without renovating vs renovating and immediately selling
  const sellWithoutRenovateCash = sellAsset(bought, prop.uid).life.cash;
  assert.equal(
    sellWithoutRenovateCash,
    bought.cash + Math.round(prop.currentValue * 0.94),
    'Real estate sale must deduct 6% broker & closing fee'
  );

  const reno1 = renovateProperty(bought, prop.uid);
  assert.equal(reno1.tone, 'positive');
  assert.equal(reno1.life.assets[0].lastRenovatedAge, bought.age);
  assert.equal(reno1.life.assets[0].currentValue, Math.round(prop.currentValue * 1.08));

  const sellAfterRenovateCash = sellAsset(reno1.life, prop.uid).life.cash;
  assert.ok(
    sellAfterRenovateCash < sellWithoutRenovateCash,
    'Renovating and immediately flipping a property must not produce instant net profit'
  );
  assert.ok(
    sellAfterRenovateCash < adult.cash,
    'Buying, renovating, and immediately selling a property must not exceed starting cash'
  );

  // Renovating the same property again in the same year (or within 3 years) is blocked
  const renoSameYear = renovateProperty(reno1.life, prop.uid);
  assert.equal(renoSameYear.tone, 'negative', 'Repeat renovation in the same year must be blocked');
  assert.equal(renoSameYear.life.cash, reno1.life.cash);

  const twoYearsLater: LifeState = { ...reno1.life, age: reno1.life.age + 2 };
  const renoYear2 = renovateProperty(twoYearsLater, prop.uid);
  assert.equal(renoYear2.tone, 'negative', 'Repeat renovation after only 2 years must still be blocked');

  const threeYearsLater: LifeState = { ...reno1.life, age: reno1.life.age + 3 };
  const renoYear3 = renovateProperty(threeYearsLater, prop.uid);
  assert.equal(renoYear3.tone, 'positive', 'Renovation must be allowed again after 3 years');
});

test('Regression: Mutant Bullet Hell auto-resolve wave rewards are capped at 1 per calendar year and reset on Age Up', () => {
  let mutant = createNewLife({ ...baseConfig, familyBackground: 'wealthy' }, () => 0.5);
  for (let i = 0; i < 18; i++) mutant = ageUpOneYear(mutant, () => 0.95).life;
  mutant = {
    ...mutant,
    isMutant: true,
    mutant: {
      archetype: 'omega_plasma',
      power: 500_000,
      threatLevel: 20,
      destroyedCities: [],
      militaryWavesDefeated: 1,
      containmentCaptured: false,
      containmentYears: 0,
      rivalsDefeated: 0,
      robotsDestroyed: 0,
      activeRivals: [],
      clearedBulletHellTiers: [1],
      awakened: true,
      awakeningAge: 13,
      awakenedAtAge: 13,
    },
  };

  // First auto-resolve victory in the year grants rewards
  const firstAuto = resolveBulletHellOutcome(mutant, 1, 'victory', {
    manualClear: false,
    rng: () => 0.5,
  });
  assert.equal(firstAuto.tone, 'milestone');
  assert.ok(firstAuto.life.cash > mutant.cash, 'First auto-resolve victory should grant salvage cash');
  assert.ok(firstAuto.life.mutant!.power > mutant.mutant!.power, 'First auto-resolve victory should grant power');

  // Second auto-resolve in the same year is blocked with zero rewards
  const secondAuto = resolveBulletHellOutcome(firstAuto.life, 1, 'victory', {
    manualClear: false,
    rng: () => 0.5,
  });
  assert.equal(secondAuto.tone, 'negative', 'Second same-year auto-resolve must be blocked');
  assert.equal(secondAuto.life.cash, firstAuto.life.cash);
  assert.equal(secondAuto.life.mutant!.power, firstAuto.life.mutant!.power);

  // Aging up resets yearlyActionCounts so auto-resolve works again next year
  const nextYear = ageUpOneYear(firstAuto.life, () => 0.95).life;
  const nextYearAuto = resolveBulletHellOutcome(nextYear, 1, 'victory', {
    manualClear: false,
    rng: () => 0.5,
  });
  assert.equal(nextYearAuto.tone, 'milestone', 'Auto-resolve must unlock again after aging up');
  assert.ok(nextYearAuto.life.cash > nextYear.cash);
});

test('Regression: chain_crypto_bro_2, cultural_tra_chanh_pitch, and var_food_truck_pitch contain valid uncorrupted Vietnamese {usd:...} tokens', () => {
  const crypto2 = LIFE_EVENTS.find((e) => e.id === 'chain_crypto_bro_2');
  assert.ok(crypto2, 'chain_crypto_bro_2 must exist');
  const nftChoice = crypto2.choices.find((c) => c.id === 'double_down_nft');
  assert.ok(nftChoice, 'double_down_nft choice must exist');
  assert.ok(nftChoice.label.en.includes('{usd:5000}'));
  assert.ok(nftChoice.label.vi.includes('{usd:5000}'));
  assert.ok(!nftChoice.label.vi.includes('{usd:5000000000}'));
  assert.ok(!/\{usd:\d+\}[A-Za-zÀ-ỹ]/u.test(nftChoice.label.vi), 'Vietnamese token must have space after closing brace');

  const traChanh = LIFE_EVENTS.find((e) => e.id === 'cultural_tra_chanh_pitch');
  assert.ok(traChanh, 'cultural_tra_chanh_pitch must exist');
  assert.ok(traChanh.prompt.vi.includes('{usd:1500}'));
  assert.ok(!traChanh.prompt.vi.includes('{usd:1500000000}'));
  assert.ok(!/\{usd:\d+\}[A-Za-zÀ-ỹ]/u.test(traChanh.prompt.vi), 'Vietnamese token must have space after closing brace');

  const foodTruck = LIFE_EVENTS.find((e) => e.id === 'var_food_truck_pitch');
  assert.ok(foodTruck, 'var_food_truck_pitch must exist');
  assert.ok(foodTruck.prompt.en.includes('{usd:2000}'));
  assert.ok(foodTruck.prompt.vi.includes('{usd:2000}'));
  assert.ok(!foodTruck.prompt.vi.includes('{usd:2000000000}'));
  assert.ok(!/\{usd:\d+\}[A-Za-zÀ-ỹ]/u.test(foodTruck.prompt.vi), 'Vietnamese token must have space after closing brace');
});

test('Suite AA: Admin-Locked Creator code, exact LOOKS_WEIGHTS[0..100] monotonic inequalities, weighted origin/family rollers, and grounded < 10 human avatar', () => {
  // 1. Admin unlock code validation & permanent save persistence
  assert.equal(ADMIN_CREATOR_CODE, 'hoangdainguloz69');
  assert.equal(isValidAdminCreatorCode('hoangdainguloz69'), true);
  assert.equal(isValidAdminCreatorCode('  hoangdainguloz69  '), true);
  assert.equal(isValidAdminCreatorCode('wrongcode'), false);
  assert.equal(isValidAdminCreatorCode('HOANGDAINGULOZ69'), false);
  assert.equal(normalizeSaveData({ language: 'en' }).adminCreatorUnlocked, false);
  assert.equal(
    normalizeSaveData({ language: 'en', adminCreatorUnlocked: true }).adminCreatorUnlocked,
    true
  );

  // 2. LOOKS_WEIGHTS exact 101-element array, sum === 100.0%, and ALL monotonic constraints
  assert.equal(LOOKS_WEIGHTS.length, 101);
  const sum = LOOKS_WEIGHTS.reduce((acc, w) => acc + w, 0);
  assert.ok(Math.abs(sum - 100) < 1e-6, `Expected LOOKS_WEIGHTS sum 100.0, got ${sum}`);
  assert.ok(Math.abs(LOOKS_WEIGHTS[100] - 0.1) < 1e-6, `Expected P(100) = 0.1%, got ${LOOKS_WEIGHTS[100]}`);

  // 9 > 8 > 7 > ... > 0
  for (let i = 9; i > 0; i--) {
    assert.ok(LOOKS_WEIGHTS[i] > LOOKS_WEIGHTS[i - 1], `Expected P(${i}) > P(${i - 1})`);
  }
  // 10 > 11 > ... > 29
  for (let i = 10; i < 29; i++) {
    assert.ok(LOOKS_WEIGHTS[i] > LOOKS_WEIGHTS[i + 1], `Expected P(${i}) > P(${i + 1})`);
  }
  // P(10) < P(30)
  assert.ok(LOOKS_WEIGHTS[10] < LOOKS_WEIGHTS[30], `Expected P(10) < P(30)`);
  // 30 > 31 > ... > 49
  for (let i = 30; i < 49; i++) {
    assert.ok(LOOKS_WEIGHTS[i] > LOOKS_WEIGHTS[i + 1], `Expected P(${i}) > P(${i + 1})`);
  }
  // P(49) > P(50)
  assert.ok(LOOKS_WEIGHTS[49] > LOOKS_WEIGHTS[50], `Expected P(49) > P(50)`);
  // 50 > 51 > ... > 69
  for (let i = 50; i < 69; i++) {
    assert.ok(LOOKS_WEIGHTS[i] > LOOKS_WEIGHTS[i + 1], `Expected P(${i}) > P(${i + 1})`);
  }
  // P(69) > P(70)
  assert.ok(LOOKS_WEIGHTS[69] > LOOKS_WEIGHTS[70], `Expected P(69) > P(70)`);
  // 70 > 71 > ... > 99
  for (let i = 70; i < 99; i++) {
    assert.ok(LOOKS_WEIGHTS[i] > LOOKS_WEIGHTS[i + 1], `Expected P(${i}) > P(${i + 1})`);
  }
  // P(99) > P(100)
  assert.ok(LOOKS_WEIGHTS[99] > LOOKS_WEIGHTS[100], `Expected P(99) > P(100)`);

  // Boundary rolls
  assert.equal(rollRandomLooks(() => 0), 0);
  assert.equal(rollRandomLooks(() => 0.999999), 100);

  // 3. Weighted origin & family dynamic rollers
  const ukRoyal = rollRandomStartingOrigin('UK', () => 0.0001);
  assert.equal(ukRoyal.isUkRoyalty, true);
  assert.equal(ukRoyal.familyBackground, 'elite');
  const vnNeverRoyal = rollRandomStartingOrigin('VN', () => 0.0001);
  assert.equal(vnNeverRoyal.isUkRoyalty, false);

  const royalDynamic = rollRandomFamilyDynamic({ isUkRoyalty: true, isNepoBaby: false }, () => 0.99);
  assert.notEqual(royalDynamic, 'orphan');
  assert.notEqual(royalDynamic, 'parentless');
  const standardOrphan = rollRandomFamilyDynamic({ isUkRoyalty: false, isNepoBaby: false }, () => 0.99);
  assert.equal(standardOrphan, 'orphan');

  // 4. buildRandomNewLifeConfig respects Locked Mode overrides while rolling hidden fields
  const lockedRoll = buildRandomNewLifeConfig(() => 0.5, {
    countryCode: 'JP',
    gender: 'female',
    name: 'Sakura Sato',
  });
  assert.equal(lockedRoll.countryCode, 'JP');
  assert.equal(lockedRoll.gender, 'female');
  assert.equal(lockedRoll.name, 'Sakura Sato');
  assert.ok(lockedRoll.stats.looks >= 0 && lockedRoll.stats.looks <= 100);

  // 5. Grounded < 10 human avatar preserves natural skin tone and removes monster/eerie cues
  const sampleSkinId = SKIN_TONE_LIST[3].id;
  const uglyProfile = getAvatarVisualProfile('male', 22, 4, {
    id: 'grounded-ugly',
    name: 'Minh',
    countryCode: 'VN',
    skinTone: sampleSkinId,
  });
  assert.equal(uglyProfile.looksTier, 'deformed_inhuman');
  assert.equal(uglyProfile.tierLabel.en, 'Severely Unattractive');
  assert.equal(uglyProfile.tierLabel.vi, 'Rất Kém Sắc');
  assert.equal(uglyProfile.hasEerieBackdrop, false);
  assert.equal(uglyProfile.hasSevereScarsAndLumps, false);
  assert.equal(uglyProfile.palette.skinBase, SKIN_TONE_PALETTES[sampleSkinId].base);
});

test('Suite BB: Five Starting Family Dynamics (birth logs, childhood ticks, Age 18 stipend/relief, and Orphan Rare Adoption)', () => {
  const dynamics = ['loving', 'divorced', 'abusive', 'parentless', 'orphan'] as const;

  for (const dyn of dynamics) {
    const life = createNewLife(
      {
        ...baseConfig,
        countryCode: 'US',
        familyBackground: 'middle',
        familyDynamic: dyn,
        stats: { happiness: 60, health: 80, smarts: 65, looks: 55 },
      },
      () => 0.5
    );
    assert.equal(life.familyDynamic, dyn);
    assert.equal(life.isOrphan, dyn === 'orphan');

    const birthLog = life.logs[0];
    assert.ok(birthLog, `Missing Year 0 birth log for ${dyn}`);
    assert.ok(birthLog.text.en.length > 20 && birthLog.text.vi.length > 20);

    const parents = life.relationships.filter((p) => p.role === 'mother' || p.role === 'father');
    if (dyn === 'orphan' || dyn === 'parentless') {
      assert.equal(parents.length, 0, `${dyn} must start with 0 living parents`);
      assert.equal(canBegParentsToStay(life).allowed, false);
    } else {
      assert.equal(parents.length, 2, `${dyn} must start with 2 parents`);
      if (dyn === 'loving') {
        assert.ok(parents.every((p) => p.relationship >= 80));
      } else if (dyn === 'abusive') {
        assert.ok(parents.every((p) => p.relationship <= 25));
      }
    }
  }

  // Abusive childhood annual tick vs Loving childhood annual tick
  const lovingStart = createNewLife(
    {
      ...baseConfig,
      familyDynamic: 'loving',
      stats: { happiness: 60, health: 80, smarts: 60, looks: 50 },
    },
    () => 0.5
  );
  const abusiveStart = createNewLife(
    {
      ...baseConfig,
      familyDynamic: 'abusive',
      stats: { happiness: 60, health: 80, smarts: 60, looks: 50 },
    },
    () => 0.5
  );
  const lovingAged = ageUpOneYear(lovingStart, () => 0.99).life;
  const abusiveAged = ageUpOneYear(abusiveStart, () => 0.99).life;
  assert.ok(
    abusiveAged.stats.happiness < lovingAged.stats.happiness,
    'Abusive childhood must lower happiness relative to loving childhood'
  );
  assert.ok(
    abusiveAged.stress > lovingAged.stress,
    'Abusive childhood must increase stress relative to loving childhood'
  );

  // Orphan turning 18 receives $600 emancipation stipend
  let orphan17 = createNewLife(
    {
      ...baseConfig,
      familyDynamic: 'orphan',
      stats: { happiness: 50, health: 80, smarts: 60, looks: 50 },
    },
    () => 0.5
  );
  orphan17 = { ...orphan17, age: 17, cash: 0 };
  const orphan18 = ageUpOneYear(orphan17, () => 0.99).life;
  assert.equal(orphan18.age, 18);
  assert.ok(orphan18.cash >= 600, `Expected orphan Age 18 emancipation stipend >= $600, got ${orphan18.cash}`);

  // Abusive Age 18 move-out grants -14 stress / +6 happiness relief
  let abusive18 = createNewLife(
    {
      ...baseConfig,
      familyDynamic: 'abusive',
      stats: { happiness: 40, health: 80, smarts: 60, looks: 50 },
    },
    () => 0.5
  );
  abusive18 = { ...abusive18, age: 18, stress: 50 };
  const prevAbusiveHappy = abusive18.stats.happiness;
  const movedOut = leaveParentsHome(abusive18);
  assert.ok(movedOut.life.stress <= 36, `Expected abusive move-out stress relief (-14), got ${movedOut.life.stress}`);
  assert.ok(
    movedOut.life.stats.happiness >= prevAbusiveHappy + 6,
    `Expected abusive move-out happiness relief (+6 from ${prevAbusiveHappy}), got ${movedOut.life.stats.happiness}`
  );

  // Orphan Rare Adoption multi-stage tree transitions orphan -> loving family
  const orphanChild = {
    ...createNewLife({ ...baseConfig, familyDynamic: 'orphan' }, () => 0.5),
    age: 6,
  };
  const adoptionSpec = getMultiStageEventById('family_orphan_rare_adoption');
  assert.ok(adoptionSpec, 'family_orphan_rare_adoption spec must exist');
  assert.equal(isSpecEligibleForLife(adoptionSpec, orphanChild), true);
  assert.equal(isSpecEligibleForLife(adoptionSpec, lovingStart), false);

  const activeAdoption = createActiveMultiStageEvent(adoptionSpec, orphanChild);
  const stage1 = resolveMultiStageChoice(orphanChild, activeAdoption, 'warm_up', () => 0.1);
  assert.equal(stage1.completed, false);
  assert.ok(stage1.nextActiveEvent);
  const stage2 = resolveMultiStageChoice(stage1.life, stage1.nextActiveEvent, 'accept_adoption', () => 0.1);
  assert.equal(stage2.completed, true);
  assert.equal(stage2.life.isOrphan, false);
  assert.equal(stage2.life.familyDynamic, 'loving');
  assert.equal(stage2.life.housing?.livingWithParents, true);
  assert.equal(
    stage2.life.relationships.filter((p) => p.role === 'mother' || p.role === 'father').length,
    2
  );
});

test('Suite CC: 16 Appearance-Reactive 2-stage trees (<30 lookism & >70 admiration/confession), ordinary pool anti-repeat, accepted lover + infidelity, and ambient feed', () => {
  assert.equal(APPEARANCE_EVENTS.length, 16, 'Expected 16 appearance-reactive multi-stage trees');
  const lowLooksSpecs = APPEARANCE_EVENTS.filter((e) => typeof e.maxLooks === 'number' && e.maxLooks < 30);
  const highLooksSpecs = APPEARANCE_EVENTS.filter((e) => typeof e.minLooks === 'number' && e.minLooks > 70);
  assert.equal(lowLooksSpecs.length, 8, 'Expected 8 harsh lookism trees for looks < 30');
  assert.equal(highLooksSpecs.length, 8, 'Expected 8 admiration/confession trees for looks > 70');

  const forbiddenDollar = /\$\s?\d|\bUSD\b/;
  for (const spec of APPEARANCE_EVENTS) {
    assert.equal(spec.category, 'appearance');
    assert.equal(isSpecialEncounterCategory(spec.category), false);
    assert.ok(ALL_MULTI_STAGE_EVENTS.some((e) => e.id === spec.id));
    assert.ok(Object.keys(spec.nodes).length >= 2, `${spec.id} must be a multi-stage tree`);
    assert.ok(spec.nodes[spec.entryNodeId]);
    for (const node of Object.values(spec.nodes)) {
      assert.ok(node.prompt.en.trim().length > 0 && node.prompt.vi.trim().length > 0);
      assert.ok(!forbiddenDollar.test(node.prompt.vi), `Hardcoded $ in ${spec.id}.${node.id}.vi`);
      for (const ch of node.choices) {
        for (const out of ch.outcomes) {
          if (out.nextNodeId) {
            assert.ok(spec.nodes[out.nextNodeId], `Broken nextNodeId ${out.nextNodeId} in ${spec.id}`);
          }
        }
      }
    }
  }

  // Eligibility & anti-repeat guard in ordinary pool (never touching lastSpecialEncounterAge)
  const uglyBase = createNewLife(
    { ...baseConfig, stats: { happiness: 60, health: 80, smarts: 60, looks: 8 } },
    () => 0.5
  );
  const uglyTeen = {
    ...uglyBase,
    age: 15,
    education: {
      ...uglyBase.education,
      stage: 'high_school' as const,
      yearsInStage: 1,
      gpa: 3.2,
    },
    lastSpecialEncounterAge: 15,
  };
  // Even when lastSpecialEncounterAge === current age, appearance events remain eligible in ordinary pool
  const eligibleLow = lowLooksSpecs.filter((s) => isSpecEligibleForLife(s, uglyTeen));
  assert.ok(eligibleLow.length >= 4, 'Ugly teen should have multiple eligible lookism events');

  // 1-year per-ID anti-repeat guard blocks immediate back-to-back repeat
  const firstSpec = eligibleLow[0];
  const repeatedLife = {
    ...uglyTeen,
    appearanceRecentIds: { [firstSpec.id]: 15 },
  };
  const pickedRepeat = pickOrdinaryMultiStageEventForAge(repeatedLife, () => 0.01);
  if (pickedRepeat) {
    assert.notEqual(
      pickedRepeat.activeEvent.specId,
      firstSpec.id,
      '1-year per-ID anti-repeat guard must prevent back-to-back repeat'
    );
  }

  // Accepted confession when single adds a romantic partner
  const confessionSpec = getMultiStageEventById('app_locker_love_letter');
  assert.ok(confessionSpec);
  const handsomeTeen = {
    ...createNewLife(
      { ...baseConfig, stats: { happiness: 70, health: 85, smarts: 70, looks: 88 } },
      () => 0.5
    ),
    age: 16,
    education: uglyTeen.education,
  };
  const activeConf = createActiveMultiStageEvent(confessionSpec, handsomeTeen);
  const c1 = resolveMultiStageChoice(handsomeTeen, activeConf, 'meet_courtyard', () => 0.1);
  assert.ok(c1.nextActiveEvent);
  const c2 = resolveMultiStageChoice(c1.life, c1.nextActiveEvent, 'accept_romance', () => 0.1);
  assert.equal(c2.completed, true);
  assert.equal(c2.life.lastSpecialEncounterAge, handsomeTeen.lastSpecialEncounterAge);
  assert.equal(c2.life.appearanceRecentIds?.['app_locker_love_letter'], 16);
  const newLover = c2.life.relationships.find((p) => p.role === 'partner');
  assert.ok(newLover, 'Accepting a confession while single must add a new romantic partner');

  // Accepted confession while already partnered triggers infidelity penalty (-35 rel or breakup + -8 karma)
  const partneredBase = {
    ...handsomeTeen,
    karma: 60,
    relationships: [
      ...handsomeTeen.relationships,
      {
        id: 'existing-partner',
        name: 'Taylor Brooks',
        role: 'partner' as const,
        gender: 'female' as const,
        age: 16,
        relationship: 85,
        alive: true,
      },
    ],
  };
  const activeConfCheating = createActiveMultiStageEvent(confessionSpec, partneredBase);
  const ch1 = resolveMultiStageChoice(partneredBase, activeConfCheating, 'meet_courtyard', () => 0.1);
  const ch2 = resolveMultiStageChoice(ch1.life, ch1.nextActiveEvent!, 'accept_romance', () => 0.9);
  assert.ok(ch2.life.karma <= 52, `Expected infidelity karma penalty (-8), got ${ch2.life.karma}`);
  const existingAfter = ch2.life.relationships.find((p) => p.id === 'existing-partner');
  assert.ok(
    !existingAfter || existingAfter.relationship <= 50,
    'Existing partner must suffer -35 relationship hit or break up on infidelity'
  );

  // Annual ambient looks feed reactions fire on Age Up & emit popup payload for both ugly and attractive characters
  const uglyHappinessBefore = uglyTeen.stats.happiness;
  const ambientCheck = ageUpOneYear(uglyTeen, () => 0.05);
  assert.equal(ambientCheck.life.lastAppearanceAmbientAge, ambientCheck.life.age);
  assert.ok(ambientCheck.appearanceComplimentPopup, 'Expected negative appearance popup payload for low-looks character');
  assert.equal(ambientCheck.appearanceComplimentPopup?.icon, 'appearanceBullying');
  assert.equal(ambientCheck.appearanceComplimentPopup?.tone, 'negative');
  assert.equal(ambientCheck.appearanceComplimentPopup?.hideActionOutcomeLabel, true);
  assert.ok(
    /ugly/i.test(ambientCheck.appearanceComplimentPopup?.narrative.en ?? '') &&
      /xấu/i.test(ambientCheck.appearanceComplimentPopup?.narrative.vi ?? ''),
    'Expected low-looks popup narrative to explicitly state ugliness in EN and VI'
  );
  assert.ok(
    ambientCheck.appearanceComplimentPopup?.deltas.some((d) => d.stat === 'happiness' && d.delta < 0),
    'Expected low-looks popup to show negative happiness delta'
  );
  assert.ok(
    ambientCheck.life.stats.happiness < uglyHappinessBefore,
    'Expected low-looks ambient event to decrease happiness'
  );

  // Hallway mockery head_down step must NOT play disappointed SFX
  const hallwaySpec = getMultiStageEventById('app_hallway_mockery')!;
  const hallwayActive = createActiveMultiStageEvent(hallwaySpec, { ...uglyTeen, age: 9 });
  const hallwayStep1 = resolveMultiStageChoice({ ...uglyTeen, age: 9 }, hallwayActive, 'head_down', () => 0.5);
  assert.notEqual(
    hallwayStep1.outcomeFeedback,
    'disappointed',
    'Hallway mockery head_down step should not trigger disappointed SFX'
  );

  const highLooksAmbientCheck = ageUpOneYear(handsomeTeen, () => 0.01);
  assert.equal(highLooksAmbientCheck.life.lastAppearanceAmbientAge, highLooksAmbientCheck.life.age);
  assert.ok(highLooksAmbientCheck.appearanceComplimentPopup, 'Expected compliment popup payload for attractive student');
  assert.equal(highLooksAmbientCheck.appearanceComplimentPopup?.icon, 'appearanceAdmiration');
  assert.equal(highLooksAmbientCheck.appearanceComplimentPopup?.tone, 'positive');
  assert.equal(highLooksAmbientCheck.appearanceComplimentPopup?.hideActionOutcomeLabel, true);
  assert.ok(
    highLooksAmbientCheck.appearanceComplimentPopup?.narrative.en.length &&
      highLooksAmbientCheck.appearanceComplimentPopup?.narrative.vi.length
  );
  assert.ok(
    highLooksAmbientCheck.appearanceComplimentPopup?.deltas.some((d) => d.stat === 'happiness' && d.delta > 0)
  );
});

test('Suite DD: 3-color Event Visual Tones, Hurt/Disappointed feedback detection, headless SFX safety, and legacy save migration', () => {
  // 1. Visual tone classification
  assert.equal(getEventVisualTone({ dangerCue: 'killer' }), 'danger');
  assert.equal(getEventVisualTone({ eventTone: 'good' }), 'good');
  assert.equal(getEventVisualTone({ eventTone: 'ordinary' }), 'ordinary');
  assert.equal(getEventVisualTone({ category: 'stalker' }), 'danger');
  assert.equal(getEventVisualTone({ title: { en: 'Lottery Windfall', vi: 'Trúng thưởng lớn' } }), 'good');
  assert.equal(getEventVisualTone({ title: { en: 'Quiet Afternoon', vi: 'Buổi chiều bình thường' } }), 'ordinary');

  // 2. Hurt vs Disappointed outcome feedback detection
  assert.equal(
    detectEventOutcomeFeedback({
      healthDelta: -12,
      tone: 'negative',
      text: { en: 'You took a hard hit.', vi: 'Bạn bị đánh mạnh.' },
    }),
    'ouch'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      cashDelta: -500,
      tone: 'negative',
      feedbackCue: 'disappointed',
      text: { en: 'It was a scam.', vi: 'Đó là một vụ lừa đảo.' },
    }),
    'disappointed'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      cashDelta: -200,
      tone: 'negative',
      text: { en: 'You fell for a fake crypto rugpull scam.', vi: 'Bạn bị lừa đảo.' },
    }),
    'disappointed'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      happinessDelta: 10,
      tone: 'positive',
      text: { en: 'Great day!', vi: 'Ngày tuyệt vời!' },
    }),
    'none'
  );
  // Deliberately declining a good chance triggers 'disappointed', while avoiding a risky scam/ordinary event does not
  const baseModelLife = createNewLife(baseConfig, () => 0.5);
  const modelLifeDecline = {
    ...baseModelLife,
    stats: { ...baseModelLife.stats, looks: 92 },
  };
  const scoutDeclineRes = resolveEventChoice(
    modelLifeDecline,
    MODEL_SCOUT_EVENT,
    'decline_model_scout',
    () => 0.5
  );
  assert.equal(scoutDeclineRes.outcomeFeedback, 'disappointed');
  assert.equal(scoutDeclineRes.missedGoodChance, true);

  const scoutAcceptRes = resolveEventChoice(
    modelLifeDecline,
    MODEL_SCOUT_EVENT,
    'accept_model_contract',
    () => 0.5
  );
  assert.notEqual(scoutAcceptRes.missedGoodChance, true);
  assert.equal(scoutAcceptRes.outcomeFeedback, 'none');

  // Non-injury substrings ("shot", "đánh giá", "burn out", "stabilize", "unharmed / không bị thương") must NEVER trigger 'ouch'
  assert.equal(
    detectEventOutcomeFeedback({
      healthDelta: 0,
      tone: 'milestone',
      text: {
        en: 'Cheers echo across the courtyard as campus romance blooms overnight!',
        vi: 'Tiếng reo hò vang lên khắp sân trường đánh dấu một chuyện tình học đường!',
      },
    }),
    'none'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      healthDelta: 0,
      tone: 'neutral',
      text: {
        en: 'You stabilize the cyclist before paramedics arrive and receive high evaluations.',
        vi: 'Ban giám khảo đánh giá cao phần thể hiện của bạn.',
      },
    }),
    'none'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      healthDelta: -7,
      tone: 'negative',
      text: {
        en: 'Endless scope creep burned out your weekends, though you still got paid.',
        vi: 'Công việc phát sinh làm bạn kiệt sức dịp cuối tuần.',
      },
    }),
    'none'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      healthDelta: 0,
      tone: 'negative',
      text: {
        en: 'You report the incident to police unharmed.',
        vi: 'Bạn trình báo cảnh sát mà không bị thương tích.',
      },
    }),
    'none'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      healthDelta: 0,
      tone: 'neutral',
      text: {
        en: 'Your face burns with humiliation as the video spreads through class chat.',
        vi: 'Mặt bạn đỏ bừng vì bẽ mặt khi đoạn video lan truyền khắp nhóm lớp.',
      },
    }),
    'disappointed'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      healthDelta: -7,
      tone: 'negative',
      text: {
        en: 'You got shoved into a locker, though a teacher arrived right away.',
        vi: 'Bạn bị xô vào tủ đồ, may mắn có thầy cô kịp tới can ngăn.',
      },
    }),
    'ouch'
  );

  const loveLetterSpec = getMultiStageEventById('app_locker_love_letter')!;
  const loveLetterActive = createActiveMultiStageEvent(loveLetterSpec, {
    ...modelLifeDecline,
    age: 16,
  });
  const loveLetterSkipRes = resolveMultiStageChoice(
    { ...modelLifeDecline, age: 16 },
    loveLetterActive,
    'leave_kind_note',
    () => 0.5
  );
  assert.equal(loveLetterSkipRes.outcomeFeedback, 'none');
  assert.notEqual(loveLetterSkipRes.missedGoodChance, true);
  assert.equal(loveLetterSkipRes.disappointmentKind, undefined);
  assert.equal(loveLetterSkipRes.completed, true);

  const cryptoTrapEvent =
    LIFE_EVENTS.find((e) => e.id === 'adult_cousin_token') ??
    LIFE_EVENTS.find((e) => e.choices.some((c) => c.id === 'pass_etf'));
  if (cryptoTrapEvent) {
    const dodgedTrapRes = resolveEventChoice(
      modelLifeDecline,
      cryptoTrapEvent,
      'pass_etf',
      () => 0.5
    );
    assert.equal(dodgedTrapRes.outcomeFeedback, 'none');
    assert.notEqual(dodgedTrapRes.missedGoodChance, true);
  }

  // Unrelated events (lottery wins, avoided scams, routine expenses, passing snacks, smart gamble skips) must NEVER trigger 'disappointed'
  assert.equal(
    detectEventOutcomeFeedback({
      eventTone: 'good',
      choiceId: 'scratch_it',
      cashDelta: 3200,
      happinessDelta: 13,
      tone: 'positive',
      text: {
        en: 'Three matching crowns! You walked out grinning ear to ear.',
        vi: 'Trúng ba biểu tượng vương miện! Bạn cười tít mắt bước ra khỏi cửa hàng.',
      },
    }),
    'none'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      eventTone: 'danger',
      choiceId: 'hang_up',
      cashDelta: 0,
      happinessDelta: 6,
      tone: 'positive',
      text: {
        en: 'Total scam! The bank confirmed your accounts are completely untouched.',
        vi: 'Đúng là lừa đảo! Ngân hàng xác nhận tài khoản của bạn hoàn toàn nguyên vẹn.',
      },
    }),
    'none'
  );
  assert.equal(
    detectEventOutcomeFeedback({
      eventTone: 'ordinary',
      choiceId: 'pay_repair',
      cashDelta: -350,
      happinessDelta: -6,
      tone: 'negative',
      text: {
        en: 'The roof is safe again, though your wallet feels noticeably lighter.',
        vi: 'Mái nhà đã an toàn trở lại, dù ví tiền của bạn mỏng đi thấy rõ.',
      },
    }),
    'none'
  );
  const tetEvent = LIFE_EVENTS.find((e) => e.id === 'cultural_tet_interrogation');
  if (tetEvent) {
    const tetPassSnacks = resolveEventChoice(modelLifeDecline, tetEvent, 'deflect_humor', () => 0.5);
    assert.equal(tetPassSnacks.outcomeFeedback, 'none');
    assert.notEqual(tetPassSnacks.missedGoodChance, true);
  }
  const scratchEvent = LIFE_EVENTS.find((e) => e.id === 'adult_lottery_scratch');
  if (scratchEvent) {
    const skipScratch = resolveEventChoice(modelLifeDecline, scratchEvent, 'skip_ticket', () => 0.5);
    assert.equal(skipScratch.outcomeFeedback, 'none');
    assert.notEqual(skipScratch.missedGoodChance, true);
  }

  const declinedDraft = acceptScoutOffer(
    { ...modelLifeDecline, age: 18 },
    {
      id: 'scout-offer-test-1',
      sportId: 'football',
      teamName: { en: 'Metro FC', vi: 'Metro FC' },
      leagueName: { en: 'Premier League', vi: 'Giải Ngoại hạng' },
      annualSalaryUsd: 120_000,
      contractYears: 3,
      signingBonusUsd: 30_000,
      source: 'university_draft',
      leagueTier: 2,
    },
    false
  );
  assert.equal(declinedDraft.outcomeFeedback, 'disappointed');
  assert.equal(declinedDraft.missedGoodChance, true);

  const declinedTourney = declineTournamentInvitation({
    ...modelLifeDecline,
    age: 20,
    martialArtsProfile: {
      enrolledDisciplines: {},
      combatMaxHp: 120,
      combatAttack: 25,
      pendingTournamentTier: 'province',
      pendingInviteTier: 'province',
      tournamentYearlyTrainedCount: 0,
      competedThisYear: false,
      worldTitlesWon: 0,
      tournamentsWon: 0,
    },
  });
  assert.equal(declinedTourney.outcomeFeedback, 'disappointed');
  assert.equal(declinedTourney.missedGoodChance, true);

  // 3. Headless SFX safety, mute compliance, and distinct male/female/nonbinary vocal "ouch" profiles
  const maleOuch = getOuchVoiceProfile('male');
  const femaleOuch = getOuchVoiceProfile('female');
  const nbOuch = getOuchVoiceProfile('nonbinary');
  assert.ok(femaleOuch.f0Peak > nbOuch.f0Peak && nbOuch.f0Peak > maleOuch.f0Peak);
  assert.ok(femaleOuch.f1Start > nbOuch.f1Start && nbOuch.f1Start > maleOuch.f1Start);
  assert.ok(femaleOuch.f2Start > nbOuch.f2Start && nbOuch.f2Start > maleOuch.f2Start);
  assert.ok(femaleOuch.chCenter > nbOuch.chCenter && nbOuch.chCenter > maleOuch.chCenter);
  // /aʊ/ diphthong falls across both F1 and F2 for all genders
  [maleOuch, femaleOuch, nbOuch].forEach((vp) => {
    assert.ok(vp.f1Start > vp.f1End);
    assert.ok(vp.f2Start > vp.f2End);
  });

  soundEngine.setMuted(true);
  assert.doesNotThrow(() => playDamageOuchSfx('male'));
  assert.doesNotThrow(() => playDamageOuchSfx('female'));
  assert.doesNotThrow(() => playDamageOuchSfx('nonbinary'));
  assert.doesNotThrow(() => playDisappointedSfx());
  soundEngine.setMuted(false);
  assert.doesNotThrow(() => playDamageOuchSfx('male'));
  assert.doesNotThrow(() => playDamageOuchSfx('female'));
  assert.doesNotThrow(() => playDamageOuchSfx('nonbinary'));
  assert.doesNotThrow(() => playDisappointedSfx());

  // 4. Legacy localStorage save migration safely hydrates missing new fields
  const baseLife = createNewLife(baseConfig, () => 0.5);
  const legacyRaw = JSON.parse(JSON.stringify(baseLife));
  delete legacyRaw.familyDynamic;
  delete legacyRaw.isOrphan;
  delete legacyRaw.lastAppearanceEventAge;
  delete legacyRaw.lastAppearanceAmbientAge;
  delete legacyRaw.appearanceRecentIds;
  legacyRaw.assets = [
    {
      uid: 'legacy-house-1',
      assetId: 're_apartment',
      name: { en: 'Apartment', vi: 'Căn hộ' },
      category: 'real_estate',
      icon: 'house',
      purchasePrice: 120_000,
      currentValue: 120_000,
      condition: 80,
      ageAcquired: 25,
      rentedOut: false,
    },
  ];
  const normalizedSave = normalizeSaveData({
    language: 'en',
    currency: 'USD',
    muted: false,
    activeSlotIndex: 0,
    slots: [legacyRaw, null, null],
    graveyard: [],
    unlockedRibbons: [],
  });
  const hydrated = normalizedSave.activeLife!;
  assert.equal(hydrated.familyDynamic, 'loving');
  assert.equal(hydrated.isOrphan, false);
  assert.deepEqual(hydrated.appearanceRecentIds, {});
  assert.deepEqual(hydrated.intelligenceRecentIds, {});
  assert.equal(hydrated.hasFullRideScholarship, false);
  assert.equal(hydrated.skippedGradesCount, 0);
  assert.equal(hydrated.assets[0].lastRenovatedAge, undefined);
});

test('Suite EE: Intelligence (Smarts) Tiered Buffs, Debuffs, Passive GPA Gain, Weighted Starting Smarts, Intelligence Events & Alternate Win Path Protection', () => {
  // 1. Passive GPA Helper & Age-Up Integration
  assert.equal(getPassiveSmartGpaGain(0), 0);
  assert.equal(getPassiveSmartGpaGain(30), 0);
  assert.equal(getPassiveSmartGpaGain(70), 0);
  assert.equal(getPassiveSmartGpaGain(71), 0.2);
  assert.equal(getPassiveSmartGpaGain(80), 0.32);
  assert.equal(getPassiveSmartGpaGain(90), 0.46);
  assert.equal(getPassiveSmartGpaGain(100), 0.6);
  assert.ok(getPassiveSmartGpaGain(85) > getPassiveSmartGpaGain(75));
  assert.ok(getPassiveSmartGpaGain(95) > getPassiveSmartGpaGain(85));

  // Verify enrolled student at Smarts 65 vs 75 vs 95 on Age Up
  const baseStudent = createNewLife(baseConfig, () => 0.5);
  const enrolledBase: LifeState = {
    ...baseStudent,
    age: 15,
    education: {
      ...baseStudent.education,
      stage: 'high_school',
      schoolName: { en: 'City High', vi: 'THPT Thành phố' },
      highSchoolGpa: 2.8,
      gpa: 70,
    },
  };
  const student65 = ageUpOneYear(
    { ...enrolledBase, stats: { ...enrolledBase.stats, smarts: 65 } },
    () => 0.99
  ).life;
  const student75 = ageUpOneYear(
    { ...enrolledBase, stats: { ...enrolledBase.stats, smarts: 75 } },
    () => 0.99
  ).life;
  const student95 = ageUpOneYear(
    { ...enrolledBase, stats: { ...enrolledBase.stats, smarts: 95 } },
    () => 0.99
  ).life;

  assert.equal(student65.education.highSchoolGpa, 2.8);
  assert.ok((student75.education.highSchoolGpa ?? 0) > (student65.education.highSchoolGpa ?? 0));
  assert.ok((student95.education.highSchoolGpa ?? 0) > (student75.education.highSchoolGpa ?? 0));
  assert.ok(student95.education.gpa > student75.education.gpa);
  assert.ok(student75.education.gpa > student65.education.gpa);
  assert.ok(
    student95.logs.some(
      (l) => l.icon === 'academicProdigy' && l.text.en.includes('passively boosted')
    )
  );

  // Full-Ride Scholarship at Age 18 graduation when Smarts >= 85 and highSchoolGpa >= 3.5
  const senior90: LifeState = {
    ...enrolledBase,
    age: 17,
    stats: { ...enrolledBase.stats, smarts: 90 },
    education: {
      ...enrolledBase.education,
      stage: 'high_school',
      highSchoolGpa: 3.6,
      gpa: 90,
    },
  };
  const grad18 = ageUpOneYear(senior90, () => 0.99).life;
  assert.equal(grad18.hasFullRideScholarship, true);
  assert.equal(grad18.education.hasFullRideScholarship, true);
  assert.equal(grad18.education.meritScholarshipPct, 100);

  // Low-Smarts (< 30) zero merit scholarship & reduced study multiplier
  assert.equal(
    calculateMeritScholarshipPct({ ...grad18.education, hasFullRideScholarship: false }, 22),
    0
  );
  assert.equal(getStudySmartsMultiplier(5), 0.35);
  assert.equal(getStudySmartsMultiplier(20), 0.6);
  assert.equal(getStudySmartsMultiplier(50), 1.0);
  assert.equal(getStudySmartsMultiplier(80), 1.3);
  assert.equal(getStudySmartsMultiplier(95), 1.6);

  // Genius Edge eliminates 1 wrong answer option when Smarts >= 90
  assert.equal(getGeniusEliminatedOptionIndex('q_test_1', 4, 2, 85), null);
  const elimIdx = getGeniusEliminatedOptionIndex('q_test_1', 4, 2, 92);
  assert.ok(elimIdx !== null && elimIdx >= 0 && elimIdx < 4 && elimIdx !== 2);

  // 2. Weighted Starting Smarts (SMARTS_WEIGHTS)
  assert.equal(SMARTS_WEIGHTS.length, 101);
  const totalSmartsW = SMARTS_WEIGHTS.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(totalSmartsW - 100.0) < 0.001, `Expected 100.0, got ${totalSmartsW}`);
  const sum0_9 = SMARTS_WEIGHTS.slice(0, 10).reduce((a, b) => a + b, 0);
  const sum10_29 = SMARTS_WEIGHTS.slice(10, 30).reduce((a, b) => a + b, 0);
  const sum30_70 = SMARTS_WEIGHTS.slice(30, 71).reduce((a, b) => a + b, 0);
  const sum71_89 = SMARTS_WEIGHTS.slice(71, 90).reduce((a, b) => a + b, 0);
  const sum90_100 = SMARTS_WEIGHTS.slice(90, 101).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum0_9 - 5.0) < 0.001);
  assert.ok(Math.abs(sum10_29 - 10.0) < 0.001);
  assert.ok(Math.abs(sum30_70 - 70.0) < 0.001);
  assert.ok(Math.abs(sum71_89 - 12.0) < 0.001);
  assert.ok(Math.abs(sum90_100 - 3.0) < 0.001);
  assert.ok(Math.abs(SMARTS_WEIGHTS[100] - 0.1) < 0.0001);
  // Strictly decreasing in upper tail 71->89 and 90->100
  for (let v = 71; v < 89; v += 1) {
    assert.ok(SMARTS_WEIGHTS[v] > SMARTS_WEIGHTS[v + 1]);
  }
  for (let v = 90; v < 100; v += 1) {
    assert.ok(SMARTS_WEIGHTS[v] > SMARTS_WEIGHTS[v + 1]);
  }
  // Strictly decreasing toward 0 in lower tail 29->10 and 9->0
  for (let v = 29; v > 10; v -= 1) {
    assert.ok(SMARTS_WEIGHTS[v] > SMARTS_WEIGHTS[v - 1]);
  }
  for (let v = 9; v > 0; v -= 1) {
    assert.ok(SMARTS_WEIGHTS[v] > SMARTS_WEIGHTS[v - 1]);
  }
  assert.equal(rollRandomSmarts(() => 0), 0);
  assert.equal(rollRandomSmarts(() => 0.999999), 100);

  // 3. Intelligence Event Gating, Zero Stat Spoilers, Currency Formatting & Disappointed SFX
  assert.equal(INTELLIGENCE_MULTI_STAGE_EVENTS.length, 12);
  const lowSmartsSpecs = INTELLIGENCE_MULTI_STAGE_EVENTS.filter(
    (s) => typeof s.maxSmarts === 'number' && s.maxSmarts < 30
  );
  const highSmartsSpecs = INTELLIGENCE_MULTI_STAGE_EVENTS.filter(
    (s) => typeof s.minSmarts === 'number' && s.minSmarts > 70
  );
  assert.equal(lowSmartsSpecs.length, 6);
  assert.equal(highSmartsSpecs.length, 6);

  const spoilerRegex =
    /\b(High Intelligence|Low Intelligence|High Smarts|Low Smarts|Smarts \d+|Intelligence \d+|Trí tuệ cao|Trí tuệ thấp)\b/i;

  for (const spec of INTELLIGENCE_MULTI_STAGE_EVENTS) {
    assert.equal(spec.category, 'intelligence');
    assert.equal(isSpecialEncounterCategory(spec.category), false);
    const nodeList = Object.values(spec.nodes);
    const nodeIds = new Set(Object.keys(spec.nodes));
    assert.ok(nodeIds.has(spec.entryNodeId), `${spec.id} missing entryNodeId`);

    for (const node of nodeList) {
      assert.ok(!node.prompt.vi.includes('$'), `${spec.id}/${node.id} Vietnamese prompt contains $`);
      const minChoices = node.stageNumber === 1 ? 3 : 1;
      assert.ok(
        node.choices.length >= minChoices,
        `${spec.id}/${node.id} must have >=${minChoices} choices`
      );
      for (const ch of node.choices) {
        assert.equal(
          spoilerRegex.test(ch.label.en),
          false,
          `Spoiler found in ${spec.id}/${ch.id} EN: ${ch.label.en}`
        );
        assert.equal(
          spoilerRegex.test(ch.label.vi),
          false,
          `Spoiler found in ${spec.id}/${ch.id} VI: ${ch.label.vi}`
        );
        for (const out of ch.outcomes) {
          assert.ok(
            !out.text.vi.includes('$'),
            `${spec.id}/${ch.id} Vietnamese outcome contains $`
          );
          if (out.nextNodeId) {
            assert.ok(
              nodeIds.has(out.nextNodeId),
              `${spec.id}/${ch.id} references invalid nextNodeId ${out.nextNodeId}`
            );
          }
          // Every negative cash loss outcome on low-smarts scams/blunders must trigger disappointed feedback
          if (
            typeof spec.maxSmarts === 'number' &&
            spec.maxSmarts < 30 &&
            (out.cashDelta ?? 0) < 0 &&
            out.tone === 'negative'
          ) {
            assert.equal(
              out.feedbackCue,
              'disappointed',
              `${spec.id}/${ch.id} negative loss outcome missing feedbackCue: 'disappointed'`
            );
          }
        }
      }
    }
  }

  // Verify gating for low-smarts vs average vs high-smarts characters
  const adultLowSmarts: LifeState = {
    ...baseStudent,
    age: 24,
    cash: 25_000,
    stats: { ...baseStudent.stats, smarts: 18 },
    career: {
      trackId: 'software',
      title: { en: 'Junior Dev', vi: 'Lập trình viên' },
      levelIndex: 0,
      salary: 45_000,
      performance: 65,
      supervisorApproval: 65,
      yearsInJob: 2,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
  };
  const adultAvgSmarts: LifeState = {
    ...adultLowSmarts,
    stats: { ...adultLowSmarts.stats, smarts: 55 },
  };
  const adultHighSmarts: LifeState = {
    ...adultLowSmarts,
    stats: { ...adultLowSmarts.stats, smarts: 92 },
  };

  for (const spec of lowSmartsSpecs) {
    assert.equal(isSpecEligibleForLife(spec, adultAvgSmarts), false);
    assert.equal(isSpecEligibleForLife(spec, adultHighSmarts), false);
  }
  for (const spec of highSmartsSpecs) {
    assert.equal(isSpecEligibleForLife(spec, adultLowSmarts), false);
    assert.equal(isSpecEligibleForLife(spec, adultAvgSmarts), false);
  }

  // Resolving an intelligence event updates intelligenceRecentIds and never touches lastSpecialEncounterAge
  const cryptoTrapSpec = getMultiStageEventById('int_double_money_dm_scam')!;
  assert.equal(isSpecEligibleForLife(cryptoTrapSpec, adultLowSmarts), true);
  const activeCrypto = createActiveMultiStageEvent(cryptoTrapSpec, adultLowSmarts);
  const step1 = resolveMultiStageChoice(
    adultLowSmarts,
    activeCrypto,
    'wire_initial_deposit',
    () => 0.1
  );
  assert.equal(step1.completed, false);
  const step2 = resolveMultiStageChoice(
    step1.life,
    step1.nextActiveEvent!,
    'wire_more_money',
    () => 0.1
  );
  assert.equal(step2.completed, true);
  assert.equal(step2.outcomeFeedback, 'disappointed');
  assert.equal(step2.life.lastSpecialEncounterAge, adultLowSmarts.lastSpecialEncounterAge);
  assert.equal(step2.life.intelligenceRecentIds?.int_double_money_dm_scam, adultLowSmarts.age);
  // Anti-repeat guard blocks the same event at the same age or +1 year
  assert.equal(isSpecEligibleForLife(cryptoTrapSpec, step2.life), false);

  // Skip a Grade 1-time action advances age +1 and locks further skips
  const geniusChild: LifeState = {
    ...baseStudent,
    age: 9,
    stats: { ...baseStudent.stats, smarts: 94 },
    education: {
      ...baseStudent.education,
      stage: 'elementary',
      primaryGpa: 3.9,
      gpa: 96,
    },
  };
  const skipSpec = getMultiStageEventById('int_accelerated_grade_skip')!;
  assert.equal(isSpecEligibleForLife(skipSpec, geniusChild), true);
  const skipped = skipSchoolGrade(geniusChild);
  assert.equal(skipped.skipped, true);
  assert.equal(skipped.life.education.stage, 'high_school');
  assert.equal(skipped.life.skippedGradesCount, 1);
  assert.equal(isSpecEligibleForLife(skipSpec, skipped.life), false);

  // Everyday blunder at Smarts < 10 (Age 18+) triggers disappointed feedback & never drops cash below $0
  const Smarts5Adult: LifeState = {
    ...adultLowSmarts,
    age: 22,
    cash: 50,
    stats: { ...adultLowSmarts.stats, smarts: 5 },
  };
  const blunderAgeUp = ageUpOneYear(Smarts5Adult, () => 0.1);
  assert.ok(blunderAgeUp.life.cash >= 0);
  assert.equal(blunderAgeUp.outcomeFeedback, 'disappointed');

  // 4. Protected Alternate Win Paths (Smarts = 5 never penalizes Martial Arts or Pro Athlete)
  const lowSmartsAthlete: LifeState = {
    ...Smarts5Adult,
    stats: { happiness: 80, health: 92, smarts: 5, looks: 75 },
    athleticism: 85,
    schoolSportClub: {
      sportId: 'football',
      level: 'university',
      yearsPlayed: 3,
      performance: 88,
      isCaptain: true,
    },
  };
  const highSmartsAthlete: LifeState = {
    ...lowSmartsAthlete,
    stats: { ...lowSmartsAthlete.stats, smarts: 95 },
  };
  const joinedLowAth = joinProAthlete(lowSmartsAthlete, 'football');
  const joinedHighAth = joinProAthlete(highSmartsAthlete, 'football');
  assert.equal(joinedLowAth.tone, 'milestone');
  assert.equal(
    joinedLowAth.life.proAthlete?.greatness,
    joinedHighAth.life.proAthlete?.greatness
  );
  assert.equal(
    joinedLowAth.life.proAthlete?.contractSalaryUsd,
    joinedHighAth.life.proAthlete?.contractSalaryUsd
  );
});

test('Bullet Hell sustain: +2 HP/s passive regen for all classes, 20% Max HP wave clear heal, and Soul Reaper 20% damage lifesteal', () => {
  // 1. Passive +2 HP/sec regen for every class
  assert.equal(BULLET_HELL_PASSIVE_REGEN_PER_SEC, 2);
  assert.equal(applyBulletHellPassiveRegen(50, 100, 1), 52);
  assert.equal(applyBulletHellPassiveRegen(50, 100, 0.5), 51);
  assert.equal(applyBulletHellPassiveRegen(99, 100, 1), 100); // clamped at maxHp
  assert.equal(applyBulletHellPassiveRegen(0, 100, 1), 0); // dead player does not regen

  // 2. Wave clear heals 20% of Max HP (clamped at maxHp)
  assert.equal(BULLET_HELL_WAVE_CLEAR_HEAL_PCT, 0.20);
  const waveHeal = computeBulletHellWaveClearHeal(60, 150);
  assert.equal(waveHeal.nextHp, 90);
  assert.equal(waveHeal.healedAmount, 30);
  const clampedWaveHeal = computeBulletHellWaveClearHeal(140, 150);
  assert.equal(clampedWaveHeal.nextHp, 150);
  assert.equal(clampedWaveHeal.healedAmount, 10);
  for (const tierSpec of BULLET_HELL_TIERS) {
    assert.equal(tierSpec.healthRestoreOnWin, 20);
  }

  // 3. Soul Reaper 20% lifesteal on damage dealt (0 for other classes)
  assert.equal(SOUL_REAPER_LIFESTEAL_RATIO, 0.20);
  assert.equal(computeSoulReaperLifestealHeal('soul_reaper', 50, {}, false), 10);
  assert.equal(computeSoulReaperLifestealHeal('soul_reaper', 25, {}, false), 5);
  assert.equal(computeSoulReaperLifestealHeal('psionic', 50, {}, false), 0);
  assert.equal(computeSoulReaperLifestealHeal('omega_plasma', 50, {}, false), 0);
  assert.equal(computeSoulReaperLifestealHeal('void_shadow', 50, {}, false), 0);
  assert.ok(
    computeSoulReaperLifestealHeal('soul_reaper', 50, { reaper_crimson_feast: 1 }, false) > 10
  );

  // 4. Turn-based Mutant combat also grants Soul Reaper 20% lifesteal on damage moves
  let reaper = createNewLife(
    { ...baseConfig, isMutant: true, mutantArchetype: 'soul_reaper' },
    () => 0.5
  );
  reaper = completeMutantAwakening(reaper, 'soul_reaper').life;
  const combatStart = startMutantCombat(reaper, 'ai_robot', undefined, () => 0.5);
  assert.ok(combatStart);
  const damagedCombat = { ...combatStart, playerHp: 50, playerMaxHp: 120, enemyHp: 200 };
  const afterOverdrive = executeMutantCombatTurn(reaper, damagedCombat, 'overdrive', () => 0.5);
  assert.ok(
    afterOverdrive.combat.logs.some((log) => log.en.includes('HP lifesteal')),
    'Soul Reaper overdrive move should trigger 20% HP lifesteal'
  );
});

test('Parent-associated events are strictly excluded for orphan, parentless, and no-living-parent runs while preserved on other family modes', () => {
  const orphanLife = createNewLife({ ...baseConfig, familyDynamic: 'orphan' }, () => 0.5);
  const parentlessLife = createNewLife({ ...baseConfig, familyDynamic: 'parentless' }, () => 0.5);
  const lovingLife = createNewLife({ ...baseConfig, familyDynamic: 'loving' }, () => 0.5);
  const divorcedLife = createNewLife({ ...baseConfig, familyDynamic: 'divorced' }, () => 0.5);
  const abusiveLife = createNewLife({ ...baseConfig, familyDynamic: 'abusive' }, () => 0.5);
  const deceasedParentsLife: LifeState = {
    ...lovingLife,
    relationships: lovingLife.relationships.map((r) =>
      r.role === 'mother' || r.role === 'father' ? { ...r, alive: false } : r
    ),
  };

  assert.equal(hasLivingParentForEvents(orphanLife), false);
  assert.equal(hasLivingParentForEvents(parentlessLife), false);
  assert.equal(hasLivingParentForEvents(deceasedParentsLife), false);
  assert.equal(hasLivingParentForEvents(lovingLife), true);
  assert.equal(hasLivingParentForEvents(divorcedLife), true);
  assert.equal(hasLivingParentForEvents(abusiveLife), true);

  // 1. Every multi-stage event mentioning {parent} must declare requiresLivingParent: true
  for (const spec of ALL_MULTI_STAGE_EVENTS) {
    if (JSON.stringify(spec).includes('{parent}')) {
      assert.equal(
        spec.requiresLivingParent,
        true,
        `Multi-stage event ${spec.id} references {parent} and must set requiresLivingParent: true`
      );
    }
  }

  // 2. Every parent-associated LIFE_EVENT and MUTANT_DORMANT_EVENT is marked requiresLivingParent: true
  const parentLifeEventIds = [
    'child_veggies',
    'child_marker_wall',
    'child_stray_kitten',
    'child_lucky_red_envelope',
    'school_found_wallet',
    'school_glasses_check',
    'var_child_lost_mall',
    'extra_teen_curfew',
  ];
  for (const id of parentLifeEventIds) {
    const ev = LIFE_EVENTS.find((e) => e.id === id);
    assert.ok(ev, `Expected LIFE_EVENT ${id} to exist`);
    assert.equal(ev!.requiresLivingParent, true, `Expected ${id} to require living parent`);
  }

  const parentMutantIds = [
    'mut_dormant_mri_anomaly',
    'mut_dormant_power_surge',
    'mut_dormant_parents_fear',
  ];
  for (const id of parentMutantIds) {
    const ev = MUTANT_DORMANT_EVENTS.find((e) => e.id === id);
    assert.ok(ev, `Expected MUTANT_DORMANT_EVENT ${id} to exist`);
    assert.equal(ev!.requiresLivingParent, true, `Expected ${id} to require living parent`);
  }

  // 3. Multi-stage eligibility check across ages 6, 12, 16, 35 for orphan/parentless/deceased vs loving/divorced/abusive
  const parentMultiStageIds = [
    'school_primary_report_card',
    'school_primary_talent_day',
    'school_secondary_false_accusation',
    'school_secondary_skip_class',
    'school_hs_first_romance',
    'family_dinner_comparison',
    'family_holiday_reunion',
    'family_parent_layoff',
    'family_aging_parent_health',
    'family_divorced_custody_tension',
    'family_abusive_domestic_storm',
  ];
  const makeSchoolState = (base: LifeState, age: number): LifeState => ({
    ...base,
    age,
    education: {
      ...base.education,
      stage: age <= 14 ? 'elementary' : age <= 17 ? 'high_school' : 'graduated',
    },
    relationships: base.relationships.map((r) =>
      r.role === 'mother' || r.role === 'father' ? { ...r, age: Math.max(r.age, age + 30) } : r
    ),
  });

  for (const noParentBase of [orphanLife, parentlessLife, deceasedParentsLife]) {
    for (const age of [8, 12, 16, 35]) {
      const st = makeSchoolState(noParentBase, age);
      for (const specId of parentMultiStageIds) {
        const spec = ALL_MULTI_STAGE_EVENTS.find((s) => s.id === specId)!;
        assert.equal(
          isSpecEligibleForLife(spec, st),
          false,
          `Expected ${specId} to be blocked at age ${age} for ${noParentBase.familyDynamic ?? 'deceased'}`
        );
      }
    }
  }

  // Preserved on loving, divorced, and abusive family modes
  const lovingPrimary = makeSchoolState(lovingLife, 8);
  const divorcedPrimary = makeSchoolState(divorcedLife, 8);
  const abusivePrimary = makeSchoolState(abusiveLife, 8);
  const reportCardSpec = ALL_MULTI_STAGE_EVENTS.find((s) => s.id === 'school_primary_report_card')!;
  assert.equal(isSpecEligibleForLife(reportCardSpec, lovingPrimary), true);
  assert.equal(isSpecEligibleForLife(reportCardSpec, divorcedPrimary), true);
  assert.equal(isSpecEligibleForLife(reportCardSpec, abusivePrimary), true);

  const lovingHs = makeSchoolState(lovingLife, 16);
  const hsRomanceSpec = ALL_MULTI_STAGE_EVENTS.find((s) => s.id === 'school_hs_first_romance')!;
  assert.equal(isSpecEligibleForLife(hsRomanceSpec, lovingHs), true);

  // 4. Mutant dormant event picker never returns parent events for orphan/parentless mutants
  const orphanMutant: LifeState = {
    ...createNewLife({ ...baseConfig, familyDynamic: 'orphan', isMutant: true }, () => 0.5),
    age: 8,
  };
  const parentlessMutant: LifeState = {
    ...createNewLife({ ...baseConfig, familyDynamic: 'parentless', isMutant: true }, () => 0.5),
    age: 8,
  };
  for (const r of [0, 0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 0.99]) {
    const ev1 = pickGroundedMutantLifeEvent(orphanMutant, () => r);
    const ev2 = pickGroundedMutantLifeEvent(parentlessMutant, () => r);
    assert.ok(ev1 && !ev1.requiresLivingParent, `Orphan mutant got parent event: ${ev1?.id}`);
    assert.ok(ev2 && !ev2.requiresLivingParent, `Parentless mutant got parent event: ${ev2?.id}`);
  }

  // 5. Simulated full childhood & teen Age Up sweep for orphan & parentless never emits any parent-associated event
  const parentEventIdSet = new Set([...parentLifeEventIds, ...parentMultiStageIds, ...parentMutantIds]);
  for (const dyn of ['orphan', 'parentless'] as const) {
    let seed = dyn === 'orphan' ? 1337 : 4242;
    const seededRng = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 0x100000000;
    };
    let cur = createNewLife({ ...baseConfig, familyDynamic: dyn }, seededRng);
    for (let y = 0; y < 22; y += 1) {
      const res = ageUpOneYear(cur, seededRng);
      if (res.event) {
        assert.equal(
          parentEventIdSet.has(res.event.id),
          false,
          `${dyn} character received conflicting parent LIFE_EVENT ${res.event.id} at age ${res.life.age}`
        );
      }
      if (res.multiStageEvent) {
        assert.equal(
          parentEventIdSet.has(res.multiStageEvent.specId),
          false,
          `${dyn} character received conflicting parent multi-stage event ${res.multiStageEvent.specId} at age ${res.life.age}`
        );
      }
      cur = res.life;
      if (!cur.alive) break;
    }
  }
});

test('Office lottery no-match outcome triggers disappointed SFX feedback and National Exam submission returns full result popup payload', () => {
  const worker: LifeState = {
    ...createNewLife(
      {
        ...baseConfig,
        name: 'Exam Lottery Tester',
        countryCode: 'VN',
        familyDynamic: 'loving',
      },
      () => 0.5
    ),
    age: 24,
    cash: 2000,
  };

  const syndicateEv = LIFE_EVENTS.find((e) => e.id === 'dramatic_office_syndicate');
  assert.ok(syndicateEv, 'Expected dramatic_office_syndicate in LIFE_EVENTS');

  // rng = 0.5 picks the 85%-weight "Not a single number matched, though the office banter was priceless." outcome
  const syndicateLoss = resolveEventChoice(worker, syndicateEv!, 'join_pool', () => 0.5);
  assert.match(syndicateLoss.message.en, /Not a single number matched/i);
  assert.equal(syndicateLoss.outcomeFeedback, 'disappointed');
  assert.equal(syndicateLoss.missedGoodChance, undefined);
  assert.equal(
    DISAPPOINTED_SFX_URL,
    '/assets/aistudio/Spongebob_Sad_-_Sound_Effect_HD__6a6f6055.mp4'
  );

  // Also verify regex detection directly without relying solely on feedbackCue
  assert.equal(
    detectEventOutcomeFeedback({
      text: {
        en: 'Not a single number matched, though the office banter was priceless.',
        vi: 'Không trúng số nào cả, nhưng cả phòng có một buổi trưa hò reo cực vui.',
      },
      tone: 'negative',
      cashDelta: -100,
      happinessDelta: 4,
    }),
    'disappointed'
  );

  // National Exam submission returns full result popup title, icon, and subject breakdown
  const teen18: LifeState = { ...worker, age: 18 };
  const vnAnswers = buildPerfectAnswers([...VN_MANDATORY_SUBJECTS, ...VN_ELECTIVE_SUBJECTS.slice(0, 2)]);
  const examRes = submitEntranceExam(teen18, {
    countryCode: 'VN',
    vnCombinationId: 'A00',
    vnElectives: ['physics', 'chemistry'],
    answers: vnAnswers,
  });
  assert.equal(examRes.icon, 'entranceExam');
  assert.equal(examRes.tone, 'positive');
  assert.ok(examRes.title?.en.includes('National Exam Results'));
  assert.ok(examRes.title?.vi.includes('Kết Quả Kỳ Thi'));
  assert.ok(examRes.message.en.includes('THPTQG (A00): 30.0 / 30 pts'));
  assert.ok(examRes.message.en.includes('/ 10'));
  assert.ok(examRes.message.vi.includes('/ 10'));
});

test('Diamond Ring in the Park is classified as an ordinary dilemma and never triggers Missed a Good Chance', () => {
  const adult: LifeState = {
    ...createNewLife({ ...baseConfig, name: 'Park Walker', countryCode: 'US' }, () => 0.5),
    age: 26,
    cash: 1500,
  };

  const lostRingEv = LIFE_EVENTS.find((e) => e.id === 'var_lost_ring');
  assert.ok(lostRingEv, 'Expected var_lost_ring in LIFE_EVENTS');
  assert.equal(getEventVisualTone(lostRingEv), 'ordinary');

  // Outcome 1 (rng = 0.1): pawn ring for +$1,800 and -9 happiness guilt — must NOT trigger missedGoodChance
  const pawnGuilt = resolveEventChoice(adult, lostRingEv!, 'pawn_ring', () => 0.1);
  assert.match(pawnGuilt.message.en, /guilt followed you/i);
  assert.equal(pawnGuilt.missedGoodChance, undefined);

  // Outcome 2 (rng = 0.9): police citation + prison year — must NOT trigger missedGoodChance
  const pawnPolice = resolveEventChoice(adult, lostRingEv!, 'pawn_ring', () => 0.9);
  assert.match(pawnPolice.message.en, /Police cited you/i);
  assert.equal(pawnPolice.missedGoodChance, undefined);

  // Honest return choice — must NOT trigger missedGoodChance
  const honestReturn = resolveEventChoice(adult, lostRingEv!, 'post_lost_found', () => 0.5);
  assert.equal(honestReturn.missedGoodChance, undefined);
});

test('Apartment lease stability, housing notices, -5 Health/-3 Looks homeless penalty, multi-year parent rent slider & 50% repeat penalty, and Vietnamese "ba mẹ tài trợ" phrasing', () => {
  const base = createNewLife({ ...baseConfig, name: 'Lease Tester', countryCode: 'US' }, () => 0.5);
  const mom = base.relationships.find((p) => p.role === 'mother' && p.alive);
  assert.ok(mom, 'Expected living mother');

  // 1. Buying real estate while actively renting preserves the apartment lease & lists purchased home as rent_out
  const rentingRich: LifeState = {
    ...base,
    age: 26,
    cash: 1_500_000,
    housing: {
      livingWithParents: false,
      kickedOutByParents: false,
      activeRentalTierId: 'two_bed_standard',
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
    },
  };
  const buyInvProp = buyAsset(rentingRich, 'studio_apt');
  assert.equal(buyInvProp.tone, 'positive');
  assert.equal(buyInvProp.life.housing?.activeRentalTierId, 'two_bed_standard');
  const boughtHome = buyInvProp.life.assets.find((a) => a.templateId === 'studio_apt');
  assert.equal(boughtHome?.housingStatus, 'rent_out');

  // Aging up with plenty of cash keeps the lease intact and does NOT emit an eviction popup
  const agedWithCash = ageUpOneYear(buyInvProp.life, () => 0.95);
  assert.equal(agedWithCash.life.housing?.activeRentalTierId, 'two_bed_standard');
  assert.equal(agedWithCash.housingNoticePopup, null);

  // 2. Eviction when truly short on cash ALWAYS emits a visible housingNoticePopup
  const shortOnCash: LifeState = {
    ...rentingRich,
    cash: 100,
    career: null,
    assets: [],
  };
  const evictedRes = ageUpOneYear(shortOnCash, () => 0.95);
  assert.equal(evictedRes.life.housing?.activeRentalTierId, null);
  assert.ok(evictedRes.housingNoticePopup, 'Expected eviction notice popup');
  assert.equal(evictedRes.housingNoticePopup?.tone, 'negative');
  assert.equal(evictedRes.housingNoticePopup?.icon, 'homeless');

  // 3. Multi-year parent rent slider: higher years & higher total cost vs parent net worth strictly lower approval odds
  const adultWithParent: LifeState = {
    ...base,
    age: 20,
    cash: 500,
    housing: {
      livingWithParents: false,
      kickedOutByParents: false,
      activeRentalTierId: null,
      rentCoveredThisYearByParent: false,
      homelessYears: 0,
      parentRentYearsRemaining: 0,
      parentRentTotalTermYears: 0,
      parentRentCompletedMultiYearTerms: 0,
      parentRentSponsorId: null,
    },
    relationships: base.relationships.map((p) =>
      p.id === mom!.id
        ? { ...p, alive: true, relationship: 90, annualIncome: 120_000, netWorth: 400_000 }
        : p
    ),
  };
  const wealthyMom = adultWithParent.relationships.find((p) => p.id === mom!.id)!;
  const modestMom = { ...wealthyMom, netWorth: 80_000 };
  const studioAnnual = getAnnualRentUsd('studio_budget', 'US');

  const odds1Yr = getParentRentApprovalChance(wealthyMom, studioAnnual, adultWithParent, 1);
  const odds5Yr = getParentRentApprovalChance(wealthyMom, studioAnnual, adultWithParent, 5);
  const odds10Yr = getParentRentApprovalChance(wealthyMom, studioAnnual, adultWithParent, 10);
  const oddsModest5Yr = getParentRentApprovalChance(modestMom, studioAnnual, adultWithParent, 5);

  assert.ok(odds1Yr > odds5Yr, `Expected 1yr (${odds1Yr}) > 5yr (${odds5Yr})`);
  assert.ok(odds5Yr > odds10Yr, `Expected 5yr (${odds5Yr}) > 10yr (${odds10Yr})`);
  assert.ok(odds5Yr > oddsModest5Yr, `Expected wealthier parent (${odds5Yr}) > modest parent (${oddsModest5Yr}) on 5yr ask`);

  // 4. Multi-year approval covers 5 years, notifies upon expiration, increments completed multi-year terms, and cuts repeat acceptance by 50%
  const ask5Res = askParentForRentMoney(adultWithParent, wealthyMom.id, 'studio_budget', 5, () => 0.01);
  assert.equal(ask5Res.tone, 'positive');
  assert.equal(ask5Res.life.housing?.activeRentalTierId, 'studio_budget');
  assert.equal(ask5Res.life.housing?.rentCoveredThisYearByParent, true);
  assert.equal(ask5Res.life.housing?.parentRentYearsRemaining, 5);
  assert.equal(ask5Res.life.housing?.parentRentTotalTermYears, 5);
  const momAfter5Yr = ask5Res.life.relationships.find((p) => p.id === wealthyMom.id)!;
  assert.equal(momAfter5Yr.netWorth, 400_000 - studioAnnual * 5);

  let cur = ask5Res.life;
  // Years 1..4 of coverage: still covered, no expiry popup yet
  for (let yr = 1; yr <= 4; yr++) {
    const step = ageUpOneYear(cur, () => 0.95);
    assert.equal(step.life.housing?.activeRentalTierId, 'studio_budget');
    assert.equal(step.life.housing?.rentCoveredThisYearByParent, true);
    assert.equal(step.life.housing?.parentRentYearsRemaining, 5 - yr);
    assert.equal(step.housingNoticePopup, null);
    cur = step.life;
  }
  // Year 5 of coverage: final year covered, emits notice popup, increments parentRentCompletedMultiYearTerms to 1
  const year5Step = ageUpOneYear(cur, () => 0.95);
  assert.equal(year5Step.life.housing?.activeRentalTierId, 'studio_budget');
  assert.equal(year5Step.life.housing?.rentCoveredThisYearByParent, false);
  assert.equal(year5Step.life.housing?.parentRentYearsRemaining, 0);
  assert.equal(year5Step.life.housing?.parentRentCompletedMultiYearTerms, 1);
  assert.ok(year5Step.housingNoticePopup, 'Expected parent rent expiration popup after 5-year term');
  assert.equal(year5Step.housingNoticePopup?.icon, 'askRent');

  // Asking parents again after a completed multi-year term has 50% lower acceptance rate
  const sameWealthParent = { ...wealthyMom };
  const freshOdds1Yr = getParentRentApprovalChance(sameWealthParent, studioAnnual, adultWithParent, 1);
  const repeatOdds1Yr = getParentRentApprovalChance(sameWealthParent, studioAnnual, year5Step.life, 1);
  assert.equal(repeatOdds1Yr, Math.max(0.01, Number((freshOdds1Yr * 0.5).toFixed(2))));

  const repeatAskRes = askParentForRentMoney(year5Step.life, wealthyMom.id, 'studio_budget', 2, () => 0.01);
  assert.equal(repeatAskRes.tone, 'positive');
  assert.equal(repeatAskRes.life.housing?.parentRentYearsRemaining, 2);

  // 5. Vietnamese copy uses "tài trợ" / "Ba mẹ tài trợ" and never "đài thọ"
  const k12BadgeVi = translateText('k12FamilySponsored', 'vi');
  assert.ok(k12BadgeVi.includes('Ba mẹ tài trợ'));
  assert.equal(k12BadgeVi.includes('đài thọ'), false);
  for (const tierSpec of Object.values(K12_SCHOOL_TIERS)) {
    assert.equal(tierSpec.description.vi.includes('đài thọ'), false);
    assert.equal(tierSpec.name.vi.includes('đài thọ'), false);
  }
});

test('Disappointment popup variants, 24-event audit reclassification, and 8 new Good Chance opportunity events', () => {
  // 1. Distinct visual metadata, distinct SVG badges, distinct border/surface/animation styles, and exact copy
  const missedMeta = getDisappointmentPopupMeta('missed_chance');
  const fumbledMeta = getDisappointmentPopupMeta('fumbled_chance');
  const scammedMeta = getDisappointmentPopupMeta('scammed');

  assert.equal(missedMeta.icon, 'missed_chance_badge');
  assert.equal(fumbledMeta.icon, 'fumbled_chance_badge');
  assert.equal(scammedMeta.icon, 'scammed_badge');
  assert.equal(new Set([missedMeta.icon, fumbledMeta.icon, scammedMeta.icon]).size, 3);
  assert.equal(new Set([missedMeta.cardClass, fumbledMeta.cardClass, scammedMeta.cardClass]).size, 3);
  assert.equal(
    new Set([missedMeta.animationClass, fumbledMeta.animationClass, scammedMeta.animationClass]).size,
    3
  );
  assert.equal(missedMeta.title.en, 'Missed a Good Chance!');
  assert.equal(missedMeta.title.vi, 'Bỏ Lỡ Cơ Hội Vàng!');
  assert.equal(fumbledMeta.title.en, 'You Fumbled It!');
  assert.equal(fumbledMeta.title.vi, 'Bạn Đã Tự Phá Hỏng Cơ Hội!');
  assert.ok(fumbledMeta.subtitle.en.includes('Your performance is shit'));
  assert.ok(fumbledMeta.subtitle.vi.includes('như cứt'));
  assert.equal(scammedMeta.title.en, 'You Got Scammed!');
  assert.equal(scammedMeta.title.vi, 'Bạn Đã Bị Lừa!');
  assert.equal(Object.keys(DISAPPOINTMENT_POPUP_META).length, 3);

  // Shared audio rule: all 3 disappointment popup kinds return 'disappointed' outcome feedback
  for (const kind of ['missed_chance', 'fumbled_chance', 'scammed'] as const) {
    assert.equal(
      detectEventOutcomeFeedback({
        disappointmentKind: kind,
        tone: 'negative',
        text: { en: 'Tough break.', vi: 'Xui quá.' },
      }),
      'disappointed'
    );
    assert.equal(resolveDisappointmentKind({ disappointmentKind: kind }), kind);
  }

  // 2. All 14 removed events produce ZERO disappointment popup and ZERO disappointed SFX on their audited paths
  const baseLife = createNewLife(
    {
      ...baseConfig,
      name: 'Audit Player',
      gender: 'female',
      countryCode: 'US',
      familyBackground: 'middle',
      familyDynamic: 'loving',
      stats: { happiness: 80, health: 90, smarts: 95, looks: 95 },
    },
    () => 0.5
  );
  const adultLife: LifeState = {
    ...baseLife,
    age: 26,
    cash: 25_000,
    stats: { ...baseLife.stats, health: 90, happiness: 80, smarts: 95, looks: 95 },
    career: {
      trackId: 'software',
      levelIndex: 2,
      title: { en: 'Software Engineer', vi: 'Kỹ sư Phần mềm' },
      salary: 95_000,
      performance: 85,
      supervisorApproval: 75,
      yearsInJob: 3,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
  };

  // Single-stage removed events (teen_first_crush bad outcome, cultural_tet_interrogation bad outcome)
  const umbrellaEvent = LIFE_EVENTS.find((e) => e.id === 'teen_first_crush')!;
  const umbrellaCold = resolveEventChoice(adultLife, umbrellaEvent, 'give_umbrella', () => 0.99);
  assert.equal(umbrellaCold.disappointmentKind, undefined);
  assert.notEqual(umbrellaCold.missedGoodChance, true);
  assert.notEqual(umbrellaCold.outcomeFeedback, 'disappointed');

  const tetEvent = LIFE_EVENTS.find((e) => e.id === 'cultural_tet_interrogation')!;
  const tetCompare = resolveEventChoice(adultLife, tetEvent, 'flex_career', () => 0.99);
  assert.equal(tetCompare.disappointmentKind, undefined);
  assert.notEqual(tetCompare.missedGoodChance, true);
  assert.notEqual(tetCompare.outcomeFeedback, 'disappointed');

  // Multi-stage removed events (all 12 remaining removed events)
  const removedMultiStageChecks: Array<{ specId: string; choiceId: string; rng?: () => number }> = [
    { specId: 'family_vacation_mishap', choiceId: 'cancel_trip_home', rng: () => 0.5 },
    { specId: 'app_locker_love_letter', choiceId: 'leave_kind_note' },
    { specId: 'app_courtyard_confession', choiceId: 'decline_kindly' },
    { specId: 'app_viral_campus_candid', choiceId: 'focus_on_momentum' },
    { specId: 'app_coworker_coffee_confession', choiceId: 'keep_strict_boundary' },
    { specId: 'app_charmed_client_spotlight', choiceId: 'keep_client_professional' },
    { specId: 'school_hs_first_romance', choiceId: 'stay_friends' },
    { specId: 'family_orphan_rare_adoption', choiceId: 'open_heart_to_couple', rng: () => 0.99 },
    { specId: 'family_orphan_rare_adoption', choiceId: 'stay_guarded', rng: () => 0.5 },
    { specId: 'school_hs_student_council', choiceId: 'member_only' },
    { specId: 'int_school_tutoring_hustle', choiceId: 'focus_own_projects' },
    { specId: 'school_secondary_olympiad', choiceId: 'skip_olympiad' },
    { specId: 'int_accelerated_grade_skip', choiceId: 'stay_with_friends' },
  ];

  for (const check of removedMultiStageChecks) {
    const spec = getMultiStageEventById(check.specId);
    assert.ok(spec, `Expected multi-stage event ${check.specId} to exist`);
    const entryNode = spec.nodes[spec.entryNodeId];
    const choiceExists = entryNode.choices.some((c) => c.id === check.choiceId);
    const actualChoiceId = choiceExists ? check.choiceId : entryNode.choices[entryNode.choices.length - 1].id;
    const active = createActiveMultiStageEvent(spec, adultLife);
    const res = resolveMultiStageChoice(adultLife, active, actualChoiceId, check.rng ?? (() => 0.5));
    assert.equal(
      res.disappointmentKind,
      undefined,
      `Removed event ${check.specId} (${actualChoiceId}) must NOT set disappointmentKind`
    );
    assert.notEqual(
      res.missedGoodChance,
      true,
      `Removed event ${check.specId} (${actualChoiceId}) must NOT set missedGoodChance`
    );
    assert.notEqual(
      res.outcomeFeedback,
      'disappointed',
      `Removed event ${check.specId} (${actualChoiceId}) must NOT trigger disappointed SFX`
    );
  }

  // 3. Exact reclassifications: 3 'fumbled_chance', 1 'scammed', and 6 retained 'missed_chance'
  const viralEvent = LIFE_EVENTS.find((e) => e.id === 'teen_viral_video')!;
  const viralBomb = resolveEventChoice(adultLife, viralEvent, 'monetize', () => 0.99);
  assert.equal(viralBomb.disappointmentKind, 'fumbled_chance');
  assert.notEqual(viralBomb.missedGoodChance, true);
  assert.equal(viralBomb.outcomeFeedback, 'disappointed');

  const streetEvent = LIFE_EVENTS.find((e) => e.id === 'adult_street_interview')!;
  const streetBomb = resolveEventChoice(adultLife, streetEvent, 'trivia', () => 0.99);
  assert.equal(streetBomb.disappointmentKind, 'fumbled_chance');
  assert.notEqual(streetBomb.missedGoodChance, true);
  assert.equal(streetBomb.outcomeFeedback, 'disappointed');

  const pianoEvent = LIFE_EVENTS.find((e) => e.id === 'var_piano_busker')!;
  const pianoBomb = resolveEventChoice(adultLife, pianoEvent, 'play_piece', () => 0.99);
  assert.equal(pianoBomb.disappointmentKind, 'fumbled_chance');
  assert.notEqual(pianoBomb.missedGoodChance, true);
  assert.equal(pianoBomb.outcomeFeedback, 'disappointed');

  const blindDateEvent = LIFE_EVENTS.find((e) => e.id === 'adult_blind_date')!;
  const mlmScam = resolveEventChoice(adultLife, blindDateEvent, 'go_date', () => 0.99);
  assert.equal(mlmScam.disappointmentKind, 'scammed');
  assert.notEqual(mlmScam.missedGoodChance, true);
  assert.equal(mlmScam.outcomeFeedback, 'disappointed');

  // 6 retained 'missed_chance' triggers
  const declinedDraft = acceptScoutOffer(
    adultLife,
    {
      id: 'scout-audit-1',
      sportId: 'football',
      teamName: { en: 'Metro FC', vi: 'Metro FC' },
      leagueName: { en: 'Premier League', vi: 'Giải Ngoại hạng' },
      annualSalaryUsd: 120_000,
      contractYears: 3,
      signingBonusUsd: 30_000,
      source: 'university_draft',
      leagueTier: 2,
    },
    false
  );
  assert.equal(declinedDraft.disappointmentKind, 'missed_chance');
  assert.equal(declinedDraft.missedGoodChance, true);
  assert.equal(declinedDraft.outcomeFeedback, 'disappointed');

  const declinedTourney = declineTournamentInvitation({
    ...adultLife,
    martialArtsProfile: {
      enrolledDisciplines: {},
      combatMaxHp: 120,
      combatAttack: 25,
      pendingTournamentTier: 'province',
      pendingInviteTier: 'province',
      tournamentYearlyTrainedCount: 0,
      competedThisYear: false,
      worldTitlesWon: 0,
      tournamentsWon: 0,
    },
  });
  assert.equal(declinedTourney.disappointmentKind, 'missed_chance');
  assert.equal(declinedTourney.missedGoodChance, true);
  assert.equal(declinedTourney.outcomeFeedback, 'disappointed');

  const modelDecline = resolveEventChoice(adultLife, MODEL_SCOUT_EVENT, 'decline_model_scout', () => 0.5);
  assert.equal(modelDecline.disappointmentKind, 'missed_chance');
  assert.equal(modelDecline.missedGoodChance, true);
  assert.equal(modelDecline.outcomeFeedback, 'disappointed');

  const syndicateEvent = LIFE_EVENTS.find((e) => e.id === 'dramatic_office_syndicate')!;
  const syndicateMissed = resolveEventChoice(adultLife, syndicateEvent, 'skip_pool', () => 0.99);
  assert.equal(syndicateMissed.disappointmentKind, 'missed_chance');
  assert.equal(syndicateMissed.missedGoodChance, true);
  assert.equal(syndicateMissed.outcomeFeedback, 'disappointed');

  const headhunterSpec = getMultiStageEventById('int_rival_headhunter_poach')!;
  const headhunterRes = resolveMultiStageChoice(
    adultLife,
    createActiveMultiStageEvent(headhunterSpec, adultLife),
    'decline_stay_loyal',
    () => 0.5
  );
  assert.equal(headhunterRes.disappointmentKind, 'missed_chance');
  assert.equal(headhunterRes.missedGoodChance, true);
  assert.equal(headhunterRes.outcomeFeedback, 'disappointed');

  const natOlympiadSpec = getMultiStageEventById('int_national_olympiad_spotlight')!;
  const natOlympiadRes = resolveMultiStageChoice(
    adultLife,
    createActiveMultiStageEvent(natOlympiadSpec, adultLife),
    'skip_olympiad',
    () => 0.5
  );
  assert.equal(natOlympiadRes.disappointmentKind, 'missed_chance');
  assert.equal(natOlympiadRes.missedGoodChance, true);
  assert.equal(natOlympiadRes.outcomeFeedback, 'disappointed');

  // 4. All 8 new Good Chance Opportunity Events in src/data/opportunityEvents.ts
  assert.equal(OPPORTUNITY_EVENTS.length, 8);
  const SPOILER_REGEX =
    /\b(high intelligence|high smarts|high looks|high health|high karma|martial arts|smarts check|looks check)\b/i;

  for (const spec of OPPORTUNITY_EVENTS) {
    assert.ok(
      ALL_MULTI_STAGE_EVENTS.some((e) => e.id === spec.id),
      `Opportunity event ${spec.id} must be registered in ALL_MULTI_STAGE_EVENTS`
    );
    assert.equal(spec.category, 'opportunity');
    assert.equal(spec.eventTone, 'good');
    assert.equal(getEventVisualTone(spec), 'good');
    assert.equal(isSpecialEncounterCategory(spec.category), false);
    assert.ok(spec.title.en.trim().length > 0 && spec.title.vi.trim().length > 0);
    assert.equal(spec.title.vi.includes('$'), false);

    // Verify all nodes, choices, nextNodeId chains, zero stat-spoiler labels, and zero hardcoded $
    for (const node of Object.values(spec.nodes)) {
      assert.ok(node.prompt.en.trim().length > 0 && node.prompt.vi.trim().length > 0);
      assert.equal(node.prompt.en.includes('$'), false, `${spec.id} prompt.en must use {usd:...}`);
      assert.equal(node.prompt.vi.includes('$'), false, `${spec.id} prompt.vi must use {usd:...}`);
      for (const ch of node.choices) {
        assert.ok(ch.label.en.trim().length > 0 && ch.label.vi.trim().length > 0);
        assert.equal(ch.label.en.includes('$'), false, `${spec.id} choice.en must use {usd:...}`);
        assert.equal(ch.label.vi.includes('$'), false, `${spec.id} choice.vi must use {usd:...}`);
        assert.equal(
          SPOILER_REGEX.test(ch.label.en),
          false,
          `Choice ${ch.id} in ${spec.id} must not expose stat spoiler labels`
        );
        for (const out of ch.outcomes) {
          assert.ok(out.text.en.trim().length > 0 && out.text.vi.trim().length > 0);
          assert.equal(out.text.en.includes('$'), false, `${spec.id} outcome.en must use {usd:...}`);
          assert.equal(out.text.vi.includes('$'), false, `${spec.id} outcome.vi must use {usd:...}`);
          if (out.nextNodeId) {
            assert.ok(spec.nodes[out.nextNodeId], `Broken nextNodeId ${out.nextNodeId} in ${spec.id}`);
          }
        }
      }
    }

    // Stage 1 decline -> completed with 'missed_chance' & 'disappointed', never touches lastSpecialEncounterAge
    const testLife: LifeState = {
      ...adultLife,
      age: Math.max(spec.minAge, Math.min(spec.maxAge, 28)),
      cash: 50_000,
      lastSpecialEncounterAge: 19,
    };
    const stage1 = spec.nodes[spec.entryNodeId];
    const takeChoice = stage1.choices[0];
    const declineChoice = stage1.choices[1];

    const declinedRes = resolveMultiStageChoice(
      testLife,
      createActiveMultiStageEvent(spec, testLife),
      declineChoice.id,
      () => 0.5
    );
    assert.equal(declinedRes.completed, true, `${spec.id} decline should complete immediately`);
    assert.equal(declinedRes.disappointmentKind, 'missed_chance');
    assert.equal(declinedRes.missedGoodChance, true);
    assert.equal(declinedRes.outcomeFeedback, 'disappointed');
    assert.equal(declinedRes.life.lastSpecialEncounterAge, 19);

    // Stage 1 take -> Stage 2 bomb -> completed with 'fumbled_chance' & 'disappointed', never touches lastSpecialEncounterAge
    const stage1Taken = resolveMultiStageChoice(
      testLife,
      createActiveMultiStageEvent(spec, testLife),
      takeChoice.id,
      () => 0.01
    );
    assert.equal(stage1Taken.completed, false);
    assert.ok(stage1Taken.nextActiveEvent);

    const stage2Node = spec.nodes[stage1Taken.nextActiveEvent!.currentNodeId];
    const stage2Choice = stage2Node.choices[0];
    const stage2Bomb = resolveMultiStageChoice(
      stage1Taken.life,
      stage1Taken.nextActiveEvent!,
      stage2Choice.id,
      () => 0.999
    );
    assert.equal(stage2Bomb.completed, true);
    assert.equal(stage2Bomb.disappointmentKind, 'fumbled_chance');
    assert.notEqual(stage2Bomb.missedGoodChance, true);
    assert.equal(stage2Bomb.outcomeFeedback, 'disappointed');
    assert.equal(stage2Bomb.life.lastSpecialEncounterAge, 19);
  }

  // VIP Fast-Track Dream Job Interview requires Employed or Graduated
  const vipSpec = getMultiStageEventById('opp_vip_dream_job_interview')!;
  const unemployedNonGrad: LifeState = {
    ...adultLife,
    age: 24,
    career: null,
    education: { ...adultLife.education, stage: 'none', hasDegree: false },
  };
  const unemployedGrad: LifeState = {
    ...unemployedNonGrad,
    education: { ...unemployedNonGrad.education, stage: 'graduated', hasDegree: true },
  };
  assert.equal(isSpecEligibleForLife(vipSpec, unemployedNonGrad), false);
  assert.equal(isSpecEligibleForLife(vipSpec, unemployedGrad), true);
  assert.equal(isSpecEligibleForLife(vipSpec, adultLife), true);
});

test('Screams Behind the School Gym: mandatory 7-17 window, all 3 branches, silent martial arts split, disappointed Stage 2 SFX, permanent biography entries & bilingual integrity', () => {
  // 1. Mandatory Window (Ages 7-17), persistence fallback, once-per-life guarantee, never touches lastSpecialEncounterAge
  const rolledAges = new Set<number>();
  for (let i = 0; i < 60; i++) {
    const sampleCfg = buildRandomNewLifeConfig(() => (i % 11) / 11);
    const sampleLife = createNewLife(sampleCfg, () => (i % 11) / 11);
    assert.ok(
      typeof sampleLife.schoolBullyTargetAge === 'number' &&
        sampleLife.schoolBullyTargetAge >= 7 &&
        sampleLife.schoolBullyTargetAge <= 17,
      `schoolBullyTargetAge must be in [7, 17], got ${sampleLife.schoolBullyTargetAge}`
    );
    assert.equal(sampleLife.hasSeenSchoolBullyEvent, false);
    rolledAges.add(sampleLife.schoolBullyTargetAge);
  }
  assert.ok(rolledAges.size >= 5, 'schoolBullyTargetAge should vary across [7, 17]');

  // Safe persistence fallback when legacy save lacks schoolBullyTargetAge / hasSeenSchoolBullyEvent
  const legacyRaw = { ...createNewLife(buildRandomNewLifeConfig(() => 0.4), () => 0.4), age: 9 };
  delete (legacyRaw as Partial<LifeState>).schoolBullyTargetAge;
  delete (legacyRaw as Partial<LifeState>).hasSeenSchoolBullyEvent;
  const migratedYoung = normalizeLifeState(legacyRaw)!;
  assert.equal(migratedYoung.schoolBullyTargetAge, 12);
  assert.equal(migratedYoung.hasSeenSchoolBullyEvent, false);

  const legacyRawOlder = { ...legacyRaw, age: 15 };
  const migratedOlder = normalizeLifeState(legacyRawOlder)!;
  assert.equal(migratedOlder.schoolBullyTargetAge, 16);

  // Full school run from age 0 to 17: fires ONCE at/after schoolBullyTargetAge, never repeats, never touches lastSpecialEncounterAge
  let schoolRun = createNewLife(
    { ...buildRandomNewLifeConfig(() => 0.3), familyBackground: 'middle', isMutant: false },
    () => 0.3
  );
  schoolRun = {
    ...schoolRun,
    schoolBullyTargetAge: 11,
    hasSeenSchoolBullyEvent: false,
    lastSpecialEncounterAge: -99,
  };
  let triggerCount = 0;
  let triggerAge = -1;
  for (let y = 0; y < 17; y++) {
    const res = ageUpOneYear(schoolRun, () => 0.5);
    schoolRun = res.life;
    if (res.multiStageEvent?.specId === SCHOOL_GYM_BULLY_EVENT_ID) {
      triggerCount += 1;
      triggerAge = schoolRun.age;
      assert.equal(schoolRun.hasSeenSchoolBullyEvent, true);
      assert.equal(
        schoolRun.lastSpecialEncounterAge,
        -99,
        'Triggering school_gym_bully_event must NOT modify lastSpecialEncounterAge'
      );
      // Resolve Branch 1 cleanly
      const done = resolveMultiStageChoice(schoolRun, res.multiStageEvent, 'walk_away', () => 0.5);
      schoolRun = done.life;
      assert.equal(
        schoolRun.lastSpecialEncounterAge,
        -99,
        'Resolving school_gym_bully_event must NOT modify lastSpecialEncounterAge'
      );
    }
  }
  assert.equal(triggerCount, 1, 'school_gym_bully_event must fire exactly once between ages 7 and 17');
  assert.equal(triggerAge, 11);
  assert.equal(shouldTriggerSchoolGymBullyEvent(schoolRun), false);

  // Spec must be excluded from random ordinary pool so it cannot repeat or fire early
  const spec = getMultiStageEventById(SCHOOL_GYM_BULLY_EVENT_ID)!;
  assert.ok(spec, 'school_gym_bully_event must exist in ALL_MULTI_STAGE_EVENTS');
  assert.equal(spec.eventTone, 'danger');
  assert.equal(spec.icon, 'school_gym_bully_badge');
  assert.equal(getEventVisualTone(spec), 'danger');

  const baseStudent: LifeState = {
    ...createNewLife({ ...buildRandomNewLifeConfig(() => 0.5), familyBackground: 'middle', isMutant: false }, () => 0.5),
    age: 14,
    cash: 2000,
    karma: 50,
    stress: 20,
    popularity: 50,
    stats: { happiness: 70, health: 45, smarts: 60, looks: 55 },
    education: {
      ...createNewLife(buildRandomNewLifeConfig(() => 0.5), () => 0.5).education,
      stage: 'elementary',
      middleSchoolGpa: 3.2,
      gpa: 80,
      popularity: 50,
      disciplinaryWarnings: 0,
    },
    lastSpecialEncounterAge: 10,
  };
  assert.equal(isSpecEligibleForLife(spec, baseStudent), false);

  // 2A. Branch 1: Walk away -> 1 stage, Karma -6, Happiness -5, Stress +5, zero damage, no disappointed SFX
  const ev1 = createSchoolGymBullyEvent(baseStudent)!;
  const b1 = resolveMultiStageChoice(baseStudent, ev1, 'walk_away', () => 0.5);
  assert.equal(b1.completed, true);
  assert.equal(b1.life.karma, 44);
  assert.equal(b1.life.stats.health, 45);
  assert.equal(b1.life.stats.happiness, 65);
  assert.equal(b1.life.stress, 25);
  assert.equal(b1.outcomeFeedback, 'none');
  assert.equal(b1.disappointmentKind, undefined);

  // 2B. Branch 2: Call the teacher -> Stage 2 Cornered After School -> hurt feedback, no disappointed SFX, capped $40 loss, Popularity drop
  const poorKid: LifeState = { ...baseStudent, cash: 25, stats: { ...baseStudent.stats, health: 20 } };
  const ev2 = createSchoolGymBullyEvent(poorKid)!;
  const b2Stage1 = resolveMultiStageChoice(poorKid, ev2, 'call_teacher', () => 0.5);
  assert.equal(b2Stage1.completed, false);
  assert.equal(b2Stage1.nextActiveEvent?.currentNodeId, 'node_cornered_by_bullies');
  assert.equal(b2Stage1.outcomeFeedback, 'none');

  const b2Stage2Sprint = resolveMultiStageChoice(
    b2Stage1.life,
    b2Stage1.nextActiveEvent!,
    'sprint_past_bullies',
    () => 0.5
  );
  assert.equal(b2Stage2Sprint.completed, true);
  assert.equal(b2Stage2Sprint.outcomeFeedback, 'ouch');
  assert.equal(b2Stage2Sprint.disappointmentKind, undefined);
  assert.equal(b2Stage2Sprint.life.stats.health, 5, 'Branch 2 health loss clamped to min 5');
  assert.equal(b2Stage2Sprint.life.cash, 0, 'Ruined backpack $40 loss clamped to available cash');
  assert.equal(b2Stage2Sprint.life.popularity, 35);
  assert.equal(b2Stage2Sprint.life.education.popularity, 35);

  const b2Stage2Curl = resolveMultiStageChoice(
    b2Stage1.life,
    b2Stage1.nextActiveEvent!,
    'protect_head',
    () => 0.5
  );
  assert.equal(b2Stage2Curl.completed, true);
  assert.equal(b2Stage2Curl.outcomeFeedback, 'ouch');
  assert.equal(b2Stage2Curl.disappointmentKind, undefined);
  assert.equal(b2Stage2Curl.life.stats.health, 5);
  assert.equal(b2Stage2Curl.life.popularity, 28);

  // 2C. Branch 3A: Intervene with LOW / NO Martial Arts -> Stage 2 beating/hospital (Health clamped >= 10, ouch SFX, NO disappointed onEnterSfx) -> Stage 3 Evening News twist (no onEnterSfx; disappointed SFX plays on clicking stare_hospital_tv, net Karma -10, hospital bill capped, GPA dip, biography entry)
  assert.equal(hasHighMartialArtsForBullyEvent(baseStudent), false);
  const lowMaStudent: LifeState = {
    ...baseStudent,
    cash: 1500,
    stats: { ...baseStudent.stats, health: 40 },
    karma: 50,
  };
  const ev3a = createSchoolGymBullyEvent(lowMaStudent)!;
  const b3aStage1 = resolveMultiStageChoice(lowMaStudent, ev3a, 'intervene_hero', () => 0.5);
  assert.equal(b3aStage1.completed, false);
  assert.equal(b3aStage1.life.stats.health, 10, 'Branch 3A Stage 1 health must clamp to min 10');
  assert.equal(b3aStage1.life.karma, 60);
  assert.equal(b3aStage1.life.stress, 32);
  assert.equal(b3aStage1.outcomeFeedback, 'ouch');
  assert.equal(b3aStage1.nextActiveEvent?.currentNodeId, 'node_hospital_beating');
  assert.equal(b3aStage1.nextActiveEvent?.stageNumber, 2);
  assert.equal(b3aStage1.stageEnterSfx, undefined, 'Stage 2 hospital stay must NOT play disappointed SFX');
  assert.equal(spec.nodes.node_hospital_beating.onEnterSfx, undefined);
  assert.equal(spec.nodes.node_hospital_beating.choices.length, 1);
  assert.equal(spec.nodes.node_hospital_beating.choices[0].id, 'recover_hospital_bed');

  const b3aStage2 = resolveMultiStageChoice(
    b3aStage1.life,
    b3aStage1.nextActiveEvent!,
    'recover_hospital_bed',
    () => 0.5
  );
  assert.equal(b3aStage2.completed, false);
  assert.equal(b3aStage2.outcomeFeedback, 'none');
  assert.equal(b3aStage2.nextActiveEvent?.currentNodeId, 'node_hospital_predator_twist');
  assert.equal(b3aStage2.nextActiveEvent?.stageNumber, 3);
  assert.equal(b3aStage2.stageEnterSfx, undefined, 'Stage 3 entry must NOT auto-play disappointed SFX before clicking button');
  assert.equal(spec.nodes.node_hospital_predator_twist.onEnterSfx, undefined);

  const b3aStage3 = resolveMultiStageChoice(
    b3aStage2.life,
    b3aStage2.nextActiveEvent!,
    'stare_hospital_tv',
    () => 0.5
  );
  assert.equal(b3aStage3.completed, true);
  assert.equal(b3aStage3.outcomeFeedback, 'disappointed', 'Disappointed SFX must play after clicking stare_hospital_tv');
  assert.equal(b3aStage3.life.karma, 40, 'Branch 3A net karma must be -10 (50 + 10 - 20 = 40)');
  assert.equal(b3aStage3.life.stats.happiness, 45);
  assert.equal(b3aStage3.life.stress, 52);
  assert.equal(b3aStage3.life.cash, 300, 'Branch 3A deducts $1200 hospital bill');
  assert.ok(
    (b3aStage3.life.education.middleSchoolGpa ?? 3.2) < 3.2,
    'Branch 3A applies slight GPA dip from missing 1 month of classes'
  );
  assert.equal(b3aStage3.disappointmentKind, undefined, 'Predator twist does not open Missed/Fumbled banner');
  const bio3aEn = generateFormalBiography(b3aStage3.life, 'en', 'USD').join(' ');
  const bio3aVi = generateFormalBiography(b3aStage3.life, 'vi', 'VND').join(' ');
  assert.ok(
    bio3aEn.includes('Spent a month in the hospital after fighting off bullies like a hero to save a wanted child predator.')
  );
  assert.ok(
    bio3aVi.includes('Nằm viện một tháng sau khi liều mình đánh đám bắt nạt như người hùng để giải cứu một tên tội phạm xâm hại trẻ em.')
  );

  // Verify hospital bill never drives kid into negative cash
  const brokeStudent: LifeState = { ...lowMaStudent, cash: 180 };
  const brokeS1 = resolveMultiStageChoice(brokeStudent, createSchoolGymBullyEvent(brokeStudent)!, 'intervene_hero', () => 0.5);
  const brokeS2 = resolveMultiStageChoice(brokeS1.life, brokeS1.nextActiveEvent!, 'recover_hospital_bed', () => 0.5);
  const brokeS3 = resolveMultiStageChoice(brokeS2.life, brokeS2.nextActiveEvent!, 'stare_hospital_tv', () => 0.5);
  assert.equal(brokeS3.life.cash, 0);

  // 2D. Branch 3B: Intervene with HIGH Martial Arts -> minimal damage (-5, no ouch), routes to node_martial_hero_predator_twist with disappointed onEnterSfx, net Karma -15, net Popularity -20, $0 hospital cost, disciplinary warning, martial arts biography entry
  const highMaStudent: LifeState = {
    ...baseStudent,
    cash: 1500,
    karma: 50,
    popularity: 50,
    stats: { ...baseStudent.stats, health: 80 },
    martialArts: {
      styleId: 'karate',
      styleName: { en: 'Karate', vi: 'Karate' },
      beltIndex: 4,
      tournamentsWon: 1,
    },
    martialArtsProfile: {
      enrolledDisciplines: {
        karate: { id: 'karate', beltIndex: 4, sessionsTrained: 8, trainedThisYear: true },
      },
      combatMaxHp: 185,
      combatAttack: 30,
      pendingTournamentTier: null,
      pendingInviteTier: null,
      tournamentYearlyTrainedCount: 1,
      competedThisYear: false,
      worldTitlesWon: 0,
      tournamentsWon: 1,
    },
  };
  assert.equal(hasHighMartialArtsForBullyEvent(highMaStudent), true);

  const ev3b = createSchoolGymBullyEvent(highMaStudent)!;
  const b3bStage1 = resolveMultiStageChoice(highMaStudent, ev3b, 'intervene_hero', () => 0.5);
  assert.equal(b3bStage1.completed, false);
  assert.equal(b3bStage1.life.stats.health, 75, 'Branch 3B takes only -5 light scrapes');
  assert.equal(b3bStage1.outcomeFeedback, 'none', 'Branch 3B Stage 1 has NO hurt-shake ouch SFX');
  assert.equal(b3bStage1.life.karma, 60);
  assert.equal(b3bStage1.life.popularity, 65);
  assert.equal(b3bStage1.life.education.popularity, 65);
  assert.equal(b3bStage1.nextActiveEvent?.currentNodeId, 'node_martial_hero_predator_twist');
  assert.equal(b3bStage1.stageEnterSfx, 'disappointed');
  assert.equal(spec.nodes.node_martial_hero_predator_twist.onEnterSfx, 'disappointed');

  const b3bStage2 = resolveMultiStageChoice(
    b3bStage1.life,
    b3bStage1.nextActiveEvent!,
    'mute_phone_ceiling',
    () => 0.5
  );
  assert.equal(b3bStage2.completed, true);
  assert.equal(b3bStage2.life.karma, 35, 'Branch 3B net karma must be -15 (50 + 10 - 25 = 35)');
  assert.equal(b3bStage2.life.popularity, 30, 'Branch 3B net popularity must be -20 (50 + 15 - 35 = 30)');
  assert.equal(b3bStage2.life.education.popularity, 30);
  assert.equal(b3bStage2.life.cash, 1500, 'Branch 3B incurs $0 hospital bill');
  assert.equal(b3bStage2.life.education.disciplinaryWarnings, 1);
  assert.equal(b3bStage2.disappointmentKind, undefined);
  const bio3bEn = generateFormalBiography(b3bStage2.life, 'en', 'USD').join(' ');
  const bio3bVi = generateFormalBiography(b3bStage2.life, 'vi', 'VND').join(' ');
  assert.ok(
    bio3bEn.includes('Single-handedly beat up a group of bullies behind the gym to rescue a wanted child predator.')
  );
  assert.ok(
    bio3bVi.includes('Một mình hạ gục cả nhóm bắt nạt sau nhà thể chất để giải cứu một tên tội phạm xâm hại trẻ em.')
  );

  // 3. Bilingual integrity, zero hardcoded $ in Vietnamese copy, zero stat-spoiler labels on choices
  const spoilerRegex = /\b(high|low)\s+(martial|smarts|looks|health|karma|intelligence)\b|\(martial arts\)|võ thuật cao/i;
  for (const node of Object.values(spec.nodes)) {
    assert.ok(node.prompt.en.trim().length > 0 && node.prompt.vi.trim().length > 0);
    assert.ok(!node.prompt.vi.includes('$'), `Node ${node.id} VI prompt must not contain hardcoded $`);
    const formattedPromptVi = formatLocalizedEventText(node.prompt, 'vi', 'VND');
    assert.ok(!formattedPromptVi.includes('$'), `Formatted VI prompt for ${node.id} must not contain $`);

    for (const ch of node.choices) {
      assert.ok(ch.label.en.trim().length > 0 && ch.label.vi.trim().length > 0);
      assert.ok(!ch.label.vi.includes('$'), `Choice ${ch.id} VI label must not contain hardcoded $`);
      assert.equal(ch.qualificationTag, undefined, `Choice ${ch.id} must have zero stat-spoiler qualificationTag`);
      assert.ok(!spoilerRegex.test(ch.label.en), `Choice ${ch.id} EN label must not reveal stat checks`);
      assert.ok(!spoilerRegex.test(ch.label.vi), `Choice ${ch.id} VI label must not reveal stat checks`);
      for (const out of ch.outcomes) {
        assert.ok(out.text.en.trim().length > 0 && out.text.vi.trim().length > 0);
        assert.ok(!out.text.vi.includes('$'), `Outcome in ${ch.id} VI text must not contain hardcoded $`);
        const formattedOutVi = formatLocalizedEventText(out.text, 'vi', 'VND');
        assert.ok(!formattedOutVi.includes('$'));
      }
    }
  }
});

test('Suite AE: Layered 7-Tier Attractiveness & 6-Tier Happiness Avatars (Boundaries, Labels & Orthogonality)', () => {
  // 1. Strict 7-tier Looks thresholds across 0..100
  const looksCases: Array<[number, ReturnType<typeof getLooksAvatarTier>]> = [
    [0, 'severely_unattractive'],
    [9, 'severely_unattractive'],
    [10, 'ugly'],
    [24, 'ugly'],
    [25, 'below_average'],
    [44, 'below_average'],
    [45, 'average'],
    [54, 'average'],
    [55, 'attractive'],
    [69, 'attractive'],
    [70, 'model'],
    [89, 'model'],
    [90, 'stacy_chad'],
    [100, 'stacy_chad'],
  ];
  for (const [looks, expected] of looksCases) {
    assert.equal(getLooksAvatarTier(looks), expected, `looks=${looks} must map to ${expected}`);
  }

  // Verify Below Average bilingual label & Stacy/Chad gender labels
  const belowAvgLbl = getLooksAvatarTierLabel('below_average', 'male');
  assert.equal(belowAvgLbl.en, 'Below Average');
  assert.equal(belowAvgLbl.vi, 'Dưới trung bình');
  assert.equal(getLooksAvatarTierLabel('stacy_chad', 'male').en, 'Chad');
  assert.equal(getLooksAvatarTierLabel('stacy_chad', 'female').en, 'Stacy');

  // 2. Strict 6-tier Happiness thresholds across 0..100
  const happinessCases: Array<[number, ReturnType<typeof getHappinessAvatarTier>]> = [
    [0, 'severely_depressed'],
    [10, 'severely_depressed'],
    [11, 'depressed'],
    [30, 'depressed'],
    [31, 'gloomy'],
    [50, 'gloomy'],
    [51, 'content'],
    [70, 'content'],
    [71, 'happy'],
    [90, 'happy'],
    [91, 'euphoric'],
    [100, 'euphoric'],
  ];
  for (const [hap, expected] of happinessCases) {
    assert.equal(getHappinessAvatarTier(hap), expected, `happiness=${hap} must map to ${expected}`);
    const lbl = getHappinessTierLabel(expected);
    assert.ok(lbl.en.trim().length > 0 && lbl.vi.trim().length > 0);
  }

  // 3. Orthogonality: Stacy/Chad (looks 95) can be Severely Depressed (hap 5), and Ugly (looks 15) can be Euphoric (hap 98)
  const depressedStacy = getAvatarVisualProfile('female', 24, 95, { happiness: 5, countryCode: 'US' });
  assert.equal(depressedStacy.looksAvatarTier, 'stacy_chad');
  assert.equal(depressedStacy.happinessTier, 'severely_depressed');
  assert.equal(depressedStacy.happiness, 5);

  const euphoricUgly = getAvatarVisualProfile('male', 26, 15, { happiness: 98, countryCode: 'VN' });
  assert.equal(euphoricUgly.looksAvatarTier, 'ugly');
  assert.equal(euphoricUgly.happinessTier, 'euphoric');
  assert.equal(euphoricUgly.happiness, 98);

  // 4. extractAvatarPropsFromLife forwards live happiness alongside looks
  const life = createNewLife(
    { ...baseConfig, familyDynamic: 'divorced', stats: { happiness: 18, health: 80, smarts: 70, looks: 34 } },
    () => 0.5
  );
  const extracted = extractAvatarPropsFromLife(life);
  assert.equal(extracted.happiness, 18);
  assert.equal(life.stats.looks, 34);
  const profile = getAvatarVisualProfile(
    life.gender,
    life.age,
    life.stats.looks,
    extracted
  );
  assert.equal(profile.looksAvatarTier, 'below_average');
  assert.equal(profile.happinessTier, 'depressed');
});

test('Suite AF: Low-Attractiveness Happiness Gain Scaling (Positive Gains Scaled Below 50 Looks; Negative & Birth Untouched)', () => {
  // 1. Formula thresholds: looks >= 50 -> 1.00; looks < 50 -> 0.2 + (looks/50)*0.8
  assert.equal(getLooksHappinessGainMultiplier(0), 0.2);
  assert.equal(getLooksHappinessGainMultiplier(25), 0.6);
  assert.equal(getLooksHappinessGainMultiplier(49), 0.98);
  assert.equal(getLooksHappinessGainMultiplier(50), 1.0);
  assert.equal(getLooksHappinessGainMultiplier(80), 1.0);

  // 2. applyLooksScaledHappinessDelta scales positive gains (min +1) and leaves <=0 untouched
  assert.equal(applyLooksScaledHappinessDelta(0, 10), 2);
  assert.equal(applyLooksScaledHappinessDelta(0, 1), 1);
  assert.equal(applyLooksScaledHappinessDelta(25, 10), 6);
  assert.equal(applyLooksScaledHappinessDelta(70, 10), 10);
  assert.equal(applyLooksScaledHappinessDelta(0, -15), -15);
  assert.equal(applyLooksScaledHappinessDelta(0, 0), 0);

  // 3. applyStatDelta scales positive happiness for <50 looks, leaves >=50 full, and leaves negative unscaled
  const uglyLife = createNewLife(
    { ...baseConfig, familyDynamic: 'divorced', stats: { happiness: 40, health: 80, smarts: 60, looks: 0 } },
    () => 0.5
  );
  const uglyGain = applyStatDelta(uglyLife, { happiness: 10 });
  assert.equal(uglyGain.next.stats.happiness, 42);
  assert.equal(uglyGain.deltas.find((d) => d.stat === 'happiness')?.delta, 2);

  const uglyLoss = applyStatDelta(uglyLife, { happiness: -10 });
  assert.equal(uglyLoss.next.stats.happiness, 30);
  assert.equal(uglyLoss.deltas.find((d) => d.stat === 'happiness')?.delta, -10);

  const handsomeLife = { ...uglyLife, stats: { ...uglyLife.stats, looks: 65 } };
  const handsomeGain = applyStatDelta(handsomeLife, { happiness: 10 });
  assert.equal(handsomeGain.next.stats.happiness, 50);

  // 4. resolveMultiStageChoice scales positive event happiness gains at low looks
  const gymBullySpec = createSchoolGymBullyEvent({
    ...uglyLife,
    age: 13,
    education: { ...uglyLife.education, stage: 'elementary', middleSchoolGpa: 3.2 },
  });
  assert.ok(gymBullySpec);
  const uglyBullyNeg = resolveMultiStageChoice(uglyLife, gymBullySpec!, 'walk_away', () => 0.5);
  assert.equal(uglyBullyNeg.life.stats.happiness, 35, 'Negative -5 happiness must NOT be reduced at looks=0');

  // Test a positive multi-stage choice outcome through resolveMultiStageChoice
  const posSpec = ALL_MULTI_STAGE_EVENTS.find((sp) => {
    const node = sp.nodes[sp.entryNodeId];
    if (!node) return false;
    return getVisibleNodeChoices(node, uglyLife).some(
      (c) =>
        c.outcomes.length > 0 &&
        c.outcomes.every(
          (o) =>
            (o.effects?.happiness ?? 0) >= 8 &&
            o.happinessDelta === undefined &&
            !o.nextNodeId
        )
    );
  });
  assert.ok(posSpec, 'Must find a multi-stage event choice with guaranteed >= +8 happiness outcome');
  const startNode = posSpec!.nodes[posSpec!.entryNodeId];
  const posChoice = getVisibleNodeChoices(startNode, uglyLife).find(
    (c) =>
      c.outcomes.length > 0 &&
      c.outcomes.every(
        (o) =>
          (o.effects?.happiness ?? 0) >= 8 &&
          o.happinessDelta === undefined &&
          !o.nextNodeId
      )
  )!;
  const rawHap = posChoice.outcomes[0].effects!.happiness!;
  const activePos = createActiveMultiStageEvent(posSpec!, uglyLife);
  const uglyPosRes = resolveMultiStageChoice(uglyLife, activePos, posChoice.id, () => 0);
  const expectedScaled = applyLooksScaledHappinessDelta(0, rawHap);
  assert.equal(uglyPosRes.life.stats.happiness, uglyLife.stats.happiness + expectedScaled);
  assert.ok(expectedScaled < rawHap);

  // 5. createNewLife preserves exact requested birth happiness even when looks = 0
  const birthLowLooks = createNewLife(
    { ...baseConfig, familyDynamic: 'divorced', stats: { happiness: 85, health: 80, smarts: 60, looks: 0 } },
    () => 0.5
  );
  assert.equal(birthLowLooks.stats.happiness, 85, 'Initial birth happiness must remain untouched');
});

test('Suite AG: Parent Death Memorial & Country-Taxed Inheritance System', () => {
  // 1. Relationship inheritance probability & country estate tax rates
  assert.equal(getParentInheritanceChance(0), 0);
  assert.equal(getParentInheritanceChance(10), 0);
  assert.equal(getParentInheritanceChance(25), 0.25);
  assert.equal(getParentInheritanceChance(40), 0.6);
  assert.equal(getParentInheritanceChance(65), 0.85);
  assert.equal(getParentInheritanceChance(70), 1.0);
  assert.equal(getParentInheritanceChance(100), 1.0);

  assert.equal(getCountryInheritanceTaxRate('VN'), 0.1);
  assert.equal(getCountryInheritanceTaxRate('US'), 0.2);
  assert.equal(getCountryInheritanceTaxRate('UK'), 0.25);
  assert.equal(getCountryInheritanceTaxRate('KR'), 0.35);
  assert.equal(getCountryInheritanceTaxRate('JP'), 0.4);

  const jpCalc = calculateInheritancePayout(100_000, 'JP');
  assert.equal(jpCalc.taxRate, 0.4);
  assert.equal(jpCalc.taxAmountUsd, 40_000);
  assert.equal(jpCalc.netInheritanceUsd, 60_000);

  // 2. ageUpOneYear triggers parentDeaths with 50% surviving non-divorced co-parent split, then 100% when second passes
  const baseLife = createNewLife({ ...baseConfig, countryCode: 'US', familyDynamic: 'loving' }, () => 0.5);
  const mom = baseLife.relationships.find((r) => r.role === 'mother')!;
  const dad = baseLife.relationships.find((r) => r.role === 'father')!;
  assert.ok(mom && dad);

  const lifeBeforeFirstDeath: LifeState = {
    ...baseLife,
    age: 40,
    cash: 10_000,
    relationships: [
      { ...mom, age: 88, relationship: 90, netWorth: 200_000, annualIncome: 0 },
      { ...dad, age: 65, relationship: 85, netWorth: 150_000, annualIncome: 0 },
    ],
  };

  // rng()=0.01 triggers death for age 89 mom (passChance=(89-76)*0.045=0.585), not for age 66 dad
  const firstDeathRes = ageUpOneYear(lifeBeforeFirstDeath, () => 0.01);
  assert.ok(firstDeathRes.parentDeaths && firstDeathRes.parentDeaths.length === 1);
  const momDeath = firstDeathRes.parentDeaths![0];
  assert.equal(momDeath.role, 'mother');
  assert.equal(momDeath.disinherited, false);
  // Surviving non-divorced dad -> 50% share of $200,000 = $100,000 gross; US 20% tax = $20,000 -> $80,000 net
  assert.equal(momDeath.grossEstateUsd, 100_000);
  assert.equal(momDeath.taxRate, 0.2);
  assert.equal(momDeath.taxAmountUsd, 20_000);
  assert.equal(momDeath.netInheritanceUsd, 80_000);

  // Claiming adds cash cleanly & is strictly idempotent
  const claimed1 = claimParentInheritance(firstDeathRes.life, momDeath);
  assert.equal(claimed1.life.cash, firstDeathRes.life.cash + 80_000);
  assert.ok(!claimed1.message.en.includes('$') && !claimed1.message.vi.includes('$'), 'Claim message must use {usd:...} tokens, zero hardcoded $');
  const claimed1Dup = claimParentInheritance(claimed1.life, momDeath);
  assert.equal(claimed1Dup.life.cash, claimed1.life.cash, 'Double-claiming must be a no-op');

  // 3. Second parent passes in Japan -> no surviving co-parent -> 100% share -> 40% JP tax
  const lifeBeforeDadDeath: LifeState = {
    ...claimed1.life,
    countryCode: 'JP',
    relationships: claimed1.life.relationships.map((r) =>
      r.id === dad.id ? { ...r, age: 88, relationship: 80, netWorth: 100_000, annualIncome: 0 } : r
    ),
  };
  const secondDeathRes = ageUpOneYear(lifeBeforeDadDeath, () => 0.01);
  assert.equal(secondDeathRes.parentDeaths?.length, 1);
  const dadDeath = secondDeathRes.parentDeaths![0];
  assert.equal(dadDeath.role, 'father');
  assert.equal(dadDeath.grossEstateUsd, 100_000, 'When co-parent already deceased, heir receives 100% of remaining estate');
  assert.equal(dadDeath.taxRate, 0.4);
  assert.equal(dadDeath.netInheritanceUsd, 60_000);

  // 4. Simultaneous dual parent deaths in same year queues both popups cleanly
  const dualDeathLife: LifeState = {
    ...baseLife,
    age: 45,
    relationships: [
      { ...mom, age: 90, relationship: 80, netWorth: 50_000, annualIncome: 0 },
      { ...dad, age: 91, relationship: 85, netWorth: 60_000, annualIncome: 0 },
    ],
  };
  const dualRes = ageUpOneYear(dualDeathLife, () => 0.01);
  assert.equal(dualRes.parentDeaths?.length, 2, 'Both parents passing in same year must emit 2 queued memorial popups');

  // 5. Estranged parent (rel <= 10) disinherits 100% and claiming pays $0
  const estrangedLife: LifeState = {
    ...baseLife,
    age: 42,
    cash: 5_000,
    relationships: [
      { ...mom, age: 89, relationship: 8, netWorth: 500_000, annualIncome: 0 },
      { ...dad, age: 60, relationship: 80, netWorth: 100_000, annualIncome: 0 },
    ],
  };
  const estrangedRes = ageUpOneYear(estrangedLife, () => 0.01);
  const estMom = estrangedRes.parentDeaths![0];
  assert.equal(estMom.disinherited, true);
  assert.equal(estMom.disinheritedReason, 'estranged');
  assert.equal(estMom.netInheritanceUsd, 0);
  const claimEst = claimParentInheritance(estrangedRes.life, estMom);
  assert.equal(claimEst.life.cash, estrangedRes.life.cash);

  // 6. Relationship-scaled grief happiness loss: up to -50 immediate & -5/yr for 5 yrs at 100% bond
  assert.equal(getParentDeathHappinessLoss(0), 3);
  assert.equal(getParentDeathHappinessLoss(100), 50);
  assert.ok(
    getParentDeathHappinessLoss(10) < getParentDeathHappinessLoss(50) &&
      getParentDeathHappinessLoss(50) < getParentDeathHappinessLoss(100),
    'Parent death happiness loss must increase strictly with relationship strength'
  );
  assert.deepEqual(getParentGriefAnnualEffect(0), { annualHappinessLoss: 0, years: 0 });
  assert.deepEqual(getParentGriefAnnualEffect(100), { annualHappinessLoss: 5, years: 5 });
  assert.equal(estMom.happinessLoss, getParentDeathHappinessLoss(estMom.relationshipAtDeath));
  assert.equal(momDeath.happinessLoss, getParentDeathHappinessLoss(momDeath.relationshipAtDeath));
  assert.ok(
    (momDeath.happinessLoss ?? 0) > (estMom.happinessLoss ?? 0),
    'Passing of a close parent (90% bond) must inflict more happiness loss than an estranged parent (8% bond)'
  );
  // Compare two identical lives differing only in parent relationship at death
  const closeGriefLife: LifeState = {
    ...baseLife,
    age: 42,
    stats: { ...baseLife.stats, happiness: 80, health: 80, smarts: 60, looks: 60 },
    relationships: [
      { ...mom, age: 89, relationship: 95, netWorth: 10_000, annualIncome: 0 },
      { ...dad, age: 60, relationship: 80, netWorth: 10_000, annualIncome: 0 },
    ],
  };
  const distantGriefLife: LifeState = {
    ...closeGriefLife,
    relationships: [
      { ...mom, age: 89, relationship: 5, netWorth: 10_000, annualIncome: 0 },
      { ...dad, age: 60, relationship: 80, netWorth: 10_000, annualIncome: 0 },
    ],
  };
  const closeGriefRes = ageUpOneYear(closeGriefLife, () => 0.01);
  const distantGriefRes = ageUpOneYear(distantGriefLife, () => 0.01);
  assert.ok(
    closeGriefRes.life.stats.happiness < distantGriefRes.life.stats.happiness,
    'Higher parent relationship must result in strictly lower post-death happiness'
  );
  // Verify 5-year annual mourning countdown ticks for 5 years (-5/yr) and expires cleanly
  let mourningLife: LifeState = {
    ...baseLife,
    age: 42,
    stats: { ...baseLife.stats, happiness: 90, health: 90, smarts: 60, looks: 60 },
    relationships: [],
    parentGriefPeriods: [
      {
        id: 'grief_test_100',
        parentName: mom.name,
        role: 'mother',
        annualHappinessLoss: 5,
        yearsRemaining: 5,
      },
    ],
  };
  for (let yr = 1; yr <= 5; yr++) {
    const res = ageUpOneYear(
      { ...mourningLife, stats: { ...mourningLife.stats, happiness: 90 } },
      () => 0.5
    );
    const hasMourningLog = res.life.logs.some(
      (entry) => entry.age === res.life.age && entry.text.en.includes('-5 Happiness')
    );
    assert.ok(hasMourningLog, `Year ${yr} of 5-year mourning must apply -5 Happiness log`);
    const rem = res.life.parentGriefPeriods?.[0]?.yearsRemaining ?? 0;
    assert.equal(rem, 5 - yr, `Year ${yr} must leave ${5 - yr} mourning years remaining`);
    mourningLife = res.life;
  }
  assert.equal(
    mourningLife.parentGriefPeriods?.length ?? 0,
    0,
    'Mourning period must expire completely after 5 years'
  );
});

test('Suite AH: Reworked Parent Relationship System (Diminished Low-Bond Gains, Rejection & No Cash Spent on Refusal)', () => {
  // 1. Relationship gain multiplier & rejection chance brackets
  assert.equal(getParentRelationshipGainMultiplier(80), 1.0);
  assert.equal(getParentRelationshipGainMultiplier(50), 0.7);
  assert.equal(getParentRelationshipGainMultiplier(25), 0.4);
  assert.equal(getParentRelationshipGainMultiplier(10), 0.2);

  assert.equal(getParentRejectionChance(75, 'standard'), 0);
  assert.equal(getParentRejectionChance(50, 'standard'), 0.15);
  assert.equal(getParentRejectionChance(50, 'gift', 50), 0.1);
  assert.equal(getParentRejectionChance(30, 'standard'), 0.45);
  assert.equal(getParentRejectionChance(30, 'gift', 50), 0.35);
  assert.equal(getParentRejectionChance(15, 'standard'), 0.7);
  assert.equal(getParentRejectionChance(15, 'gift', 50), 0.6);
  assert.equal(getParentRejectionChance(5, 'standard'), 0.85);
  assert.equal(getParentRejectionChance(5, 'gift', 50), 0.75);
  // Luxury gift mitigation (-10%)
  assert.equal(getParentRejectionChance(30, 'gift', 1500), 0.25);
  assert.equal(getParentRejectionChance(50, 'gift', 1500), 0);

  const baseLife = createNewLife(
    { ...baseConfig, familyDynamic: 'divorced', stats: { happiness: 70, health: 80, smarts: 70, looks: 70 } },
    () => 0.5
  );
  const mom = baseLife.relationships.find((r) => r.role === 'mother')!;
  assert.ok(mom);

  // 2. Estranged rejection on standard interaction: 0 rel gain, -3 hap, +3 stress, actedThisYear consumed
  const estrangedLife: LifeState = {
    ...baseLife,
    cash: 10_000,
    stress: 20,
    relationships: baseLife.relationships.map((r) =>
      r.id === mom.id ? { ...r, relationship: 10 } : r
    ),
  };
  const rejStd = interactWithPerson(estrangedLife, mom.id, 'spendTime', () => 0.05);
  assert.equal(rejStd.tone, 'negative');
  assert.equal(rejStd.life.relationships.find((r) => r.id === mom.id)!.relationship, 10);
  assert.equal(rejStd.life.stats.happiness, 67);
  assert.equal(rejStd.life.stress, 23);
  assert.equal(rejStd.life.actedThisYear[`social_${mom.id}_spendTime`], true);

  // 3. Rejection on Luxury Gift ($1,500): cash MUST NOT be deducted, -4 hap, +4 stress, 0 rel gain, Mom copy
  const rejGift = interactWithPerson(estrangedLife, mom.id, 'giftLuxury', () => 0.05);
  assert.equal(rejGift.tone, 'negative');
  assert.equal(rejGift.life.cash, 10_000, 'Rejected parent gift must NOT deduct cash');
  assert.equal(rejGift.life.relationships.find((r) => r.id === mom.id)!.relationship, 10);
  assert.equal(rejGift.life.stats.happiness, 66);
  assert.equal(rejGift.life.stress, 24);
  assert.ok(rejGift.message.en.includes('Mom') && rejGift.message.vi.includes('Mẹ'));

  // 4. Acceptance at low rel (rel=10) yields diminished +2 instead of full +10, while rel=80 yields full +10
  const accLow = interactWithPerson(estrangedLife, mom.id, 'spendTime', () => 0.99);
  assert.equal(accLow.tone, 'positive');
  assert.equal(accLow.life.relationships.find((r) => r.id === mom.id)!.relationship, 12);

  const closeLife: LifeState = {
    ...baseLife,
    relationships: baseLife.relationships.map((r) =>
      r.id === mom.id ? { ...r, relationship: 80 } : r
    ),
  };
  const accHigh = interactWithPerson(closeLife, mom.id, 'spendTime', () => 0.99);
  assert.equal(accHigh.tone, 'positive');
  assert.equal(accHigh.life.relationships.find((r) => r.id === mom.id)!.relationship, 90);

  // 5. Insufficient cash on parent gift checks cash BEFORE rng() & uses {usd:...} tokens without hardcoded $
  let rngCalled = false;
  const brokeLife: LifeState = { ...estrangedLife, cash: 100 };
  const brokeGift = interactWithPerson(brokeLife, mom.id, 'giftLuxury', () => {
    rngCalled = true;
    return 0.01;
  });
  assert.equal(rngCalled, false, 'Insufficient cash check must happen before rolling rejection rng()');
  assert.equal(brokeGift.tone, 'negative');
  assert.equal(brokeGift.life.cash, 100);
  assert.ok(!brokeGift.message.en.includes('$') && !brokeGift.message.vi.includes('$'));
  assert.ok(brokeGift.message.en.includes('{usd:1500}'));
});




