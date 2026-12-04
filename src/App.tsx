import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActionDrawer, type DrawerTab } from './components/ActionDrawers';
import { ActionLogo } from './components/ActionIcons';
import { ActionResultModal } from './components/ActionResultModal';
import { Age18MilestoneModal } from './components/Age18MilestoneModal';
import { ApotheosisModal } from './components/ApotheosisModal';
import { CasinoModal } from './components/CasinoModal';
import { CharacterCreatorModal } from './components/CharacterCreatorModal';
import { CommandPuzzleModal } from './components/CommandPuzzleModal';
import {
  CorporateBankruptcyModal,
  CorporateDilemmaModal,
  FiscalYearReportModal,
} from './components/CorporateModals';
import { CourtroomTrialModal } from './components/CourtroomTrialModal';
import {
  EducationChallengeModal,
  type EducationChallengeRequest,
} from './components/EducationChallengeModal';
import { EntranceExamModal } from './components/EntranceExamModal';
import { EventModal } from './components/EventModal';
import { LifeBiographyChart } from './components/LifeBiographyChart';
import {
  MartialArtsTournamentModal,
  MartialTournamentInviteModal,
  type PreTournamentCampBoost,
} from './components/MartialArtsTournamentModal';
import { MinigameModal, type MinigameCompletionPayload } from './components/MinigameModals';
import { MutantAwakeningModal } from './components/MutantAwakeningModal';
import { MutantBulletHellModal } from './components/MutantBulletHellModal';
import { MutantMinigamesModal } from './components/MutantMinigamesModal';
import { ParentDeathModal } from './components/ParentDeathModal';
import { PlayerAvatar } from './components/PlayerAvatar';
import { RibbonGalleryModal } from './components/RibbonGalleryModal';
import { SaveSlotsModal } from './components/SaveSlotsModal';
import { SettingsGearIcon, SettingsModal } from './components/SettingsModal';
import {
  HallOfFameModal,
  ScoutDraftOfferModal,
  SportsMinigameCanvasModal,
} from './components/SportsMinigamesModal';
import { StudyQuizModal } from './components/StudyQuizModal';
import { ThemePaletteIcon, ThemePickerModal } from './components/ThemePickerModal';
import { TombstoneModal } from './components/TombstoneModal';
// === [EXPERIMENTAL TEST: DEATH ANIMATION START] ===
import {
  DeathAnimationOverlay,
  ENABLE_EXPERIMENTAL_DEATH_ANIMATION,
} from './components/DeathAnimationOverlay';
import {
  playExperimentalDeathToccata,
  stopExperimentalDeathToccata,
} from './utils/experimentalDeathAudio';
// === [EXPERIMENTAL TEST: DEATH ANIMATION END] ===
import { WeddingPrenupModal } from './components/WeddingPrenupModal';
import { WorldNewsTicker } from './components/WorldNewsTicker';
import type { StudyQuizQuestion } from './data/educationOverhaul';
import { WORLD_CRISES } from './data/expansionData';
import { BACKGROUND_LABELS, COUNTRIES, l, t } from './data/i18n';
import {
  DESTRUCTIBLE_CITIES,
  getMutantEvolutionStage,
  HUMANITY_POWER_THRESHOLD,
} from './data/mutant';
import { computeNetWorth } from './data/ribbons';
import {
  acceptScoutOffer,
  acceptTournamentQualification,
  adoptPet,
  advanceGodYears,
  ageUpOneYear,
  anointMortalChampion,
  appealSocialBan,
  applyContradictionResultToTrial,
  applyForCareerTrack,
  applyForPartTimeGig,
  applyLongevityBiohacking,
  applyStatDelta,
  ascendToGodhood,
  createActiveMultiStageEvent,
  getDisappointmentPopupMeta,
  getMultiStageEventById,
  askParentForMoney,
  askParentForRentMoney,
  attemptContainmentBreakout,
  attemptMurderNpc,
  attemptMurderStranger,
  attemptOpenProTryout,
  bailOutCrimes,
  becomeOfficialInfluencer,
  begParentsToStay,
  blackMarketInjectSerum,
  blackMarketResolveAuction,
  blackMarketUseDossier,
  borrowPersonalLoan,
  buildRandomNewLifeConfig,
  buyAsset,
  buyoutExistingCompany,
  buySocialFollowers,
  cabalExecuteDirective,
  cabalJoinDirectorate,
  ceoAcquireFacility,
  ceoAcquireTarget,
  ceoAdjustHeadcount,
  ceoBorrowCorporateLoan,
  ceoHireConsultant,
  ceoInjectPersonalCapital,
  ceoLaunchFlagshipProduct,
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
  chooseAge18Homeless,
  claimParentInheritance,
  cleanseInspectionHeat,
  competeMartialArtsTournament,
  completeCommandPuzzle,
  completeMutantAwakening,
  completeWeddingAndPrenup,
  computeBulletHellAutoResolveChance,
  concludeAsWorldEnder,
  constructMegastructure,
  continueAsChild,
  coverAuditTracks,
  createBulletHellRequest,
  createCityBulletHellRequest,
  createDestroyHumanityBulletHellRequest,
  createLeagueMatchMinigameRequest,
  createNewLife,
  createOuterVoidLeviathanRequest,
  createRebelliousArchonRequest,
  createSocialAccount,
  createTombstone,
  declareSecondaryMajorAction,
  declineTournamentInvitation,
  divorceSpouseWithPrenup,
  donatePhilanthropy,
  downsizeResidence,
  dropOutSchool,
  emigrateToCountry,
  endHousingLease,
  enlistMilitaryService,
  enrollInPostgradAction,
  enrollInUniversity,
  enrollMartialDiscipline,
  enrollSemesterExchangeAction,
  enterEternalSlumber,
  establishFamilyTrust,
  executeDivorceWithSettlement,
  executeInsiderTrade,
  expungeCriminalRecord,
  foundStartupCompany,
  getDestroyHumanityRequirements,
  getEffectiveHousingSituation,
  getEffectivePopularity,
  getMartialArtsSpecForCountry,
  getMartialArtsTournamentMeta,
  getNextOlympiadChallenge,
  getPopularityTierLabel,
  handleSponsorshipOffer,
  interactPantheonDemigod,
  interactWithPerson,
  interactWithRival,
  investMegaproject,
  investMoney,
  isMutantAwakened,
  isPopularityUnlocked,
  joinCelebrityCareer,
  joinCrimeSyndicate,
  joinIntelligenceAgency,
  joinProAthlete,
  joinSchoolSportClub,
  joinUniformedCareer,
  launderDirtyCash,
  launchInfluencerMerch,
  leaveParentsHome,
  marryPartnerWithPrenup,
  meetNewPerson,
  mentorChosenHeir,
  moveIntoOwnedHouse,
  payOffBankruptcyDebt,
  payStudentLoan,
  performAcademicResearchAction,
  performActivity,
  performAthleteAction,
  performCampusActivityAction,
  performCelebrityAction,
  performDatingAction,
  performExtracurricular,
  performFameAction,
  performFamousCeoAction,
  postponeAge18Exam,
  postSocialContent,
  practiceSchoolSportClub,
  performGodAction,
  performIntelligenceOp,
  performJobAction,
  performMutantAction,
  performMutantSideGig,
  performParentingAction,
  performPoliticalLobbying,
  performPrisonAction,
  performRoyalDuty,
  performSchoolAction,
  performSoulConsumption,
  performSyndicateAction,
  performUniformedAction,
  performUniformedPowerAbuse,
  pickStudyQuizQuestions,
  politicsDeclareWar,
  politicsEscalateDefcon,
  politicsNegotiatePeace,
  politicsPerformDiplomacy,
  politicsRunAction,
  politicsUpdatePolicy,
  promoteIntelligenceRank,
  promoteToBestFriend,
  proposeMarriage,
  quitCareer,
  renewOrNegotiateContract,
  renovateProperty,
  rentHousingTier,
  repayPersonalLoan,
  requestAlumniHelpAction,
  requestPromotion,
  requestProTrade,
  requestUniformedPromotion,
  resignIntelligenceAgency,
  resignUniformedCareer,
  resolveBulletHellOutcome,
  resolveCosmicBattleOutcome,
  resolveCourtroomTrial,
  resolveDestroyHumanityBattle,
  resolveDiplomacyTugOutcome,
  resolveEventChoice,
  resolveGeneticStabilizeMinigame,
  resolveMartialTimingOutcome,
  resolveMindInfiltrationMinigame,
  resolvePostGradVisa,
  resolvePrisonEscape,
  resolveSoulSiphonMinigame,
  resolveSportMinigameResult,
  resolveStudyQuizAction,
  resolveTickerRushOutcome,
  resolveVaultHackOutcome,
  resurrectLovedOne,
  retireCareer,
  retireProAthlete,
  rigCareerFastTrack,
  seedNewHumanity,
  sellAsset,
  setWorldLaw,
  siphonTaxFunds,
  startDatingCandidate,
  submitEntranceExam,
  submitHighSchoolPlacementExamAction,
  submitLanguageCertExamAction,
  submitOlympiadAnswerAction,
  resolveMultiStageChoice,
  submitPhdDefenseAction,
  submitProfessionalLicenseExamAction,
  switchK12SchoolTierAction,
  takeProPed,
  togglePropertyHousing,
  toggleSpouseStayAtHome,
  trainAndAcceptTournamentInvitation,
  trainMartialArts,
  trainMartialDiscipline,
  trainProSkill,
  treatMedicalInjury,
  treatProInjury,
  updateWillConfig,
  visitHealthcareTier,
  withdrawInvestment,
  workSideGigShift,
  writeAndPublishMemoir,
  type ActionResult,
  type ActivityActionId,
  type AthleteActionId,
  type CabalActionId,
  type CampusActivityId,
  type CelebrityActionId,
  type DatingActionId,
  type DatingCandidate,
  type DiplomaticActionId,
  type FameActionId,
  type FamousCeoActionId,
  type FoundStartupInput,
  type JobActionId,
  type LaunchProductInput,
  type MurderMethodId,
  type NewLifeConfig,
  type RingTierId,
  type RivalActionId,
  type RoyalDutyActionId,
  type SchoolActionId,
  type SocialInteractionType,
  type SyndicateActionId,
  type WeddingTierId,
} from './game/engine';
import {
  getMartialDisciplineSpec,
  getMartialTournamentGate,
  resolveMartialTournamentRun,
} from './game/engine';
import {
  autoResolveMinigame,
  determineEscapeTier,
  getMinigameAutoResolveWinChance,
  isAutoResolveAllowedForMinigame,
} from './game/minigames';
import type {
  ActionIconName,
  ActionResultPopup,
  ActiveMinigameRequest,
  ActiveMultiStageEventState,
  Age18ModalStage,
  AppSaveData,
  AthleteDisciplineId,
  BulletHellRequest,
  BulletHellTierNumber,
  CelebrityBranchId,
  CorporateBankruptcySummary,
  CorporateDilemmaEvent,
  CorporateFiscalReport,
  EventOutcomeFeedbackKind,
  FacilityKind,
  FloatingStatPill,
  GameEvent,
  Gender,
  GodLawId,
  HallOfFameInduction,
  K12SchoolTier,
  LanguageCertId,
  LifeState,
  LocalizedText,
  LogEntry,
  MajorId,
  MartialDisciplineId,
  MegastructureId,
  MoraleActivityId,
  MutantArchetype,
  MutantMinigameKind,
  OlympiadDisciplineId,
  PantheonDemigod,
  ParentDeathEvent,
  Person,
  PostgradProgramId,
  ProfessionalLicenseId,
  ProSportId,
  RentalHousingTierId,
  SaveSlotIndex,
  ScoutOfferData,
  SocialContentCategory,
  SocialPlatformId,
  SportMinigameRequest,
  TombstoneRecord,
  TournamentTierId,
  UiThemeId,
} from './types';
import { generateFormalBiography } from './utils/biography';
import {
  deleteSaveSlot,
  formatCurrency,
  formatCurrencyExact,
  formatEventCurrency,
  formatLocalizedEventText,
  formatPowerNumber,
  loadSaveData,
  makeId,
  persistSaveData,
  resolveFirstJoinLanguageAndCurrency,
  switchSaveSlot,
  updateSlotInSave,
} from './utils/format';
import {
  getAppearanceSfxKind,
  playDamageOuchSfx,
  playDisappointedSfx,
  soundEngine,
} from './utils/sound';
import { DEFAULT_UI_THEME, resolveInitialUiTheme } from './utils/uiThemes';

export default function App() {
  const [save, setSave] = useState<AppSaveData>(() => {
    const loaded = loadSaveData();
    const search = typeof window !== 'undefined' ? window.location.search : '';
    const params = search ? new URLSearchParams(search) : null;
    const resolvedTheme = resolveInitialUiTheme(loaded.uiTheme, search);
    const withTheme: AppSaveData =
      resolvedTheme !== loaded.uiTheme ? { ...loaded, uiTheme: resolvedTheme } : loaded;
    if (!withTheme.activeLife && params?.get('autostart') === '1') {
      const fresh = createNewLife(buildRandomNewLifeConfig());
      return updateSlotInSave(withTheme, withTheme.activeSlotIndex, fresh);
    }
    return withTheme;
  });

  const [showLanguagePrompt, setShowLanguagePrompt] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (new URLSearchParams(window.location.search).get('autostart') === '1') return false;
    try {
      return window.localStorage.getItem('bilingual_life_sim_lang_chosen_v1') !== '1';
    } catch {
      return true;
    }
  });
  const [showCreator, setShowCreator] = useState<boolean>(() => !save.activeLife);
  const [creatorTargetSlot, setCreatorTargetSlot] = useState<SaveSlotIndex | null>(null);
  const [showSaveSlots, setShowSaveSlots] = useState<boolean>(false);
  const [showRibbonGallery, setShowRibbonGallery] = useState<boolean>(false);
  const [showBiography, setShowBiography] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showThemePicker, setShowThemePicker] = useState<boolean>(false);
  const [showBitlifeMenu, setShowBitlifeMenu] = useState<boolean>(false);

  useEffect(() => {
    if (!showBitlifeMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowBitlifeMenu(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showBitlifeMenu]);
  const [activeDrawer, setActiveDrawer] = useState<DrawerTab | null>(null);
  const [activeEvent, setActiveEvent] = useState<GameEvent | null>(null);
  const [activeMultiStageEvent, setActiveMultiStageEvent] =
    useState<ActiveMultiStageEventState | null>(() => {
      if (typeof window === 'undefined' || !save.activeLife) return null;
      const specId = new URLSearchParams(window.location.search).get('test_encounter');
      if (!specId) return null;
      const spec = getMultiStageEventById(specId);
      return spec ? createActiveMultiStageEvent(spec, save.activeLife) : null;
    });
  const [showCasino, setShowCasino] = useState<boolean>(false);
  const [examCountry, setExamCountry] = useState<'VN' | 'US' | 'KR' | 'JP' | 'UK' | null>(null);
  const [tombstone, setTombstone] = useState<TombstoneRecord | null>(null);
  const [statPills, setStatPills] = useState<FloatingStatPill[]>([]);
  const [toastMsg, setToastMsg] = useState<LocalizedText | null>(null);
  const [hurtFeedbackActive, setHurtFeedbackActive] = useState<boolean>(false);
  const [actionPopup, setActionPopup] = useState<ActionResultPopup | null>(() => {
    if (typeof window === 'undefined') return null;
    const rawKind = new URLSearchParams(window.location.search).get('test_popup');
    if (rawKind !== 'missed_chance' && rawKind !== 'fumbled_chance' && rawKind !== 'scammed') {
      return null;
    }
    const meta = getDisappointmentPopupMeta(rawKind);
    return {
      id: `test-pop-${rawKind}`,
      icon: meta.icon,
      title: meta.title,
      subtitle:
        rawKind === 'missed_chance'
          ? { en: 'Garage Startup Seed Equity Offer', vi: 'Lời Mời Góp Vốn Startup Công Nghệ Từ Gara' }
          : rawKind === 'fumbled_chance'
          ? { en: 'Walk-In Breakout Talent Audition', vi: 'Buổi Tuyển Chọn Tài Năng Đột Phá' }
          : { en: 'Rooftop Blind Date', vi: 'Buổi Hẹn Giấu Mặt Trên Sân Thượng' },
      narrative:
        rawKind === 'missed_chance'
          ? {
              en: 'Fourteen months later, a tech giant acquired their garage startup—your declined 8% slice would have paid out {usd:85000}!',
              vi: 'Mười bốn tháng sau, một tập đoàn công nghệ lớn mua lại startup gara đó—phần 8% cổ phần bạn từ chối đáng giá tới {usd:85000}!',
            }
          : rawKind === 'fumbled_chance'
          ? {
              en: 'Your voice cracked on the very first line, you tripped over a studio cable, and all three judges buzzed you off stage in awkward silence.',
              vi: 'Giọng bạn lạc tông ngay câu mở đầu, chân vấp vào dây điện trường quay và cả ba giám khảo đồng loạt bấm nút loại trong sự im lặng đến nghẹt thở.',
            }
          : {
              en: 'They spent the whole dinner pitching an MLM wellness powder. Polite exit.',
              vi: 'Đối phương dành cả bữa tối để rủ bạn bán hàng đa cấp. Bạn xin phép về sớm.',
            },
      tone: 'negative',
      deltas:
        rawKind === 'scammed'
          ? [
              { id: 'd-cash', stat: 'cash', delta: -45 },
              { id: 'd-hap', stat: 'happiness', delta: -4 },
            ]
          : [{ id: 'd-hap', stat: 'happiness', delta: -8 }],
      missedGoodChance: rawKind === 'missed_chance',
      disappointmentKind: rawKind,
    };
  });
  const [queuedAgeUpPopups, setQueuedAgeUpPopups] = useState<ActionResultPopup[]>([]);
  const [showCommandPuzzle, setShowCommandPuzzle] = useState<boolean>(false);
  const [activeBulletHell, setActiveBulletHell] = useState<BulletHellRequest | null>(null);
  const [activeMinigame, setActiveMinigame] = useState<ActiveMinigameRequest | null>(null);
  const [activeStudyQuiz, setActiveStudyQuiz] = useState<{
    intensity: 'standard' | 'hard';
    questions: StudyQuizQuestion[];
  } | null>(null);
  const [activeEduChallenge, setActiveEduChallenge] =
    useState<EducationChallengeRequest | null>(null);
  const [activeMutantMinigame, setActiveMutantMinigame] =
    useState<MutantMinigameKind | null>(null);
  const [weddingPartner, setWeddingPartner] = useState<Person | null>(null);
  const [age18Stage, setAge18Stage] = useState<Age18ModalStage | null>(null);
  const [age18PendingMoveOut, setAge18PendingMoveOut] = useState<boolean>(false);
  const [age18RentReturnStage, setAge18RentReturnStage] = useState<
    'move_out_prompt' | 'beg_rejected' | 'kicked_out'
  >('move_out_prompt');
  const [assetsInitialTab, setAssetsInitialTab] = useState<
    'owned' | 'rental' | 'vehicles' | 'realestate' | 'invest' | 'influence'
  >('owned');
  const [activeFiscalReport, setActiveFiscalReport] = useState<CorporateFiscalReport | null>(null);
  const [activeBankruptcySummary, setActiveBankruptcySummary] =
    useState<CorporateBankruptcySummary | null>(null);
  const [activeCorporateDilemma, setActiveCorporateDilemma] =
    useState<CorporateDilemmaEvent | null>(null);
  const [pendingScoutOffer, setPendingScoutOffer] = useState<ScoutOfferData | null>(null);
  const [pendingSportMinigame, setPendingSportMinigame] = useState<SportMinigameRequest | null>(null);
  const [pendingHallOfFame, setPendingHallOfFame] = useState<HallOfFameInduction | null>(null);
  const [activeMartialTournamentTier, setActiveMartialTournamentTier] =
    useState<TournamentTierId | null>(null);
  const [pendingMartialInviteTier, setPendingMartialInviteTier] =
    useState<TournamentTierId | null>(null);
  const [preTournamentCampBoost, setPreTournamentCampBoost] =
    useState<PreTournamentCampBoost | null>(null);
  const [pendingParentDeaths, setPendingParentDeaths] = useState<ParentDeathEvent[]>([]);

  const feedEndRef = useRef<HTMLDivElement | null>(null);

  const lang = save.language;
  const currency = save.currency;
  const life = save.activeLife;

  // === [EXPERIMENTAL TEST: DEATH ANIMATION START] ===
  const [showDeathAnimation, setShowDeathAnimation] = useState<boolean>(false);
  const prevLifeAliveRef = useRef<{ id: string | null; alive: boolean }>({
    id: save.activeLife?.id ?? null,
    alive: Boolean(save.activeLife?.alive),
  });
  const mutedRefForDeathAudio = useRef<boolean>(save.muted);
  mutedRefForDeathAudio.current = save.muted;

  const justDiedThisRender =
    ENABLE_EXPERIMENTAL_DEATH_ANIMATION &&
    life !== null &&
    prevLifeAliveRef.current.id === life.id &&
    prevLifeAliveRef.current.alive &&
    !life.alive;
  const isDeathAnimationBlocking =
    ENABLE_EXPERIMENTAL_DEATH_ANIMATION && (showDeathAnimation || justDiedThisRender);

  useEffect(() => {
    if (!ENABLE_EXPERIMENTAL_DEATH_ANIMATION) return;
    const prev = prevLifeAliveRef.current;
    const currId = life?.id ?? null;
    const currAlive = Boolean(life?.alive);

    if (currId !== null && prev.id === currId && prev.alive && !currAlive) {
      setShowDeathAnimation(true);
      playExperimentalDeathToccata(mutedRefForDeathAudio.current);
    } else if (currAlive || currId !== prev.id) {
      setShowDeathAnimation(false);
      stopExperimentalDeathToccata();
    }

    prevLifeAliveRef.current = { id: currId, alive: currAlive };
  }, [life?.id, life?.alive]);

  useEffect(() => {
    if (!ENABLE_EXPERIMENTAL_DEATH_ANIMATION) return;
    if (save.muted) {
      stopExperimentalDeathToccata();
    }
  }, [save.muted]);

  useEffect(() => {
    return () => {
      if (ENABLE_EXPERIMENTAL_DEATH_ANIMATION) {
        stopExperimentalDeathToccata();
      }
    };
  }, []);
  // === [EXPERIMENTAL TEST: DEATH ANIMATION END] ===

  useEffect(() => {
    soundEngine.setMuted(save.muted);
    persistSaveData(save);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = save.language.toLowerCase();
    }
  }, [save]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.dataset.state = showCreator
        ? 'title'
        : life && !life.alive
        ? 'gameover'
        : 'playing';
    }
  }, [showCreator, life]);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [life?.logs.length]);

  const toastTimerRef = useRef<number | null>(null);
  const hurtTimerRef = useRef<number | null>(null);
  const deltaTimersRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const timers = deltaTimersRef.current;
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
      if (hurtTimerRef.current !== null) {
        window.clearTimeout(hurtTimerRef.current);
        hurtTimerRef.current = null;
      }
      for (const id of timers) {
        window.clearTimeout(id);
      }
      timers.clear();
    };
  }, []);

  const triggerOutcomeFeedback = (
    kind?: EventOutcomeFeedbackKind,
    gender?: Gender
  ): boolean => {
    if (kind === 'ouch') {
      playDamageOuchSfx(gender ?? life?.gender);
      setHurtFeedbackActive(true);
      if (hurtTimerRef.current !== null) {
        window.clearTimeout(hurtTimerRef.current);
      }
      hurtTimerRef.current = window.setTimeout(() => {
        hurtTimerRef.current = null;
        setHurtFeedbackActive(false);
      }, 650);
      return true;
    }
    if (kind === 'disappointed') {
      playDisappointedSfx();
      return true;
    }
    return false;
  };

  const showFloatingDeltas = (deltas: FloatingStatPill[]) => {
    if (deltas.length === 0) return;
    setStatPills((prev) => [...prev.slice(-6), ...deltas]);
    const timerId = window.setTimeout(() => {
      deltaTimersRef.current.delete(timerId);
      const ids = new Set(deltas.map((d) => d.id));
      setStatPills((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1700);
    deltaTimersRef.current.add(timerId);
  };

  const flashToast = (text: LocalizedText) => {
    setToastMsg(text);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      toastTimerRef.current = null;
      setToastMsg((cur) => (cur === text ? null : cur));
    }, 2400);
  };

  const resetTransientUiState = () => {
    setTombstone(null);
    setShowBiography(false);
    setActiveDrawer(null);
    setActiveEvent(null);
    setActiveMultiStageEvent(null);
    setActionPopup(null);
    setQueuedAgeUpPopups([]);
    setActiveBulletHell(null);
    setActiveMinigame(null);
    setActiveStudyQuiz(null);
    setActiveEduChallenge(null);
    setActiveMutantMinigame(null);
    setActiveMartialTournamentTier(null);
    setPendingMartialInviteTier(null);
    setPreTournamentCampBoost(null);
    setWeddingPartner(null);
    setAge18Stage(null);
    setAge18PendingMoveOut(false);
    setAge18RentReturnStage('move_out_prompt');
    setAssetsInitialTab('owned');
    setShowCasino(false);
    setExamCountry(null);
    setShowCommandPuzzle(false);
    setActiveFiscalReport(null);
    setActiveBankruptcySummary(null);
    setActiveCorporateDilemma(null);
    setPendingScoutOffer(null);
    setPendingSportMinigame(null);
    setPendingHallOfFame(null);
    setPendingParentDeaths([]);
  };

  const handleLifeDeath = (deadLife: LifeState) => {
    const record = createTombstone(deadLife);
    setSave((prev) => {
      const updated = updateSlotInSave(prev, prev.activeSlotIndex, deadLife);
      const nextRibbons = prev.unlockedRibbons.includes(record.ribbonId)
        ? prev.unlockedRibbons
        : [...prev.unlockedRibbons, record.ribbonId];
      return {
        ...updated,
        graveyard: [record, ...prev.graveyard].slice(0, 30),
        unlockedRibbons: nextRibbons,
      };
    });
    setActiveDrawer(null);
    setActiveEvent(null);
    setQueuedAgeUpPopups([]);
    setShowCasino(false);
    setActiveBulletHell(null);
    setActiveMinigame(null);
    setActiveStudyQuiz(null);
    setActiveEduChallenge(null);
    setPendingParentDeaths([]);
    setTombstone(record);
  };

  const applyActionResult = (
    res: ActionResult,
    popupOpts?: {
      showPopup?: boolean;
      defaultIcon?: ActionIconName;
      defaultTitle?: LocalizedText;
    }
  ) => {
    const effectiveFeedback =
      res.outcomeFeedback && res.outcomeFeedback !== 'none'
        ? res.outcomeFeedback
        : res.disappointmentKind || res.missedGoodChance
        ? 'disappointed'
        : res.outcomeFeedback;
    const playedSpecialFeedback = triggerOutcomeFeedback(effectiveFeedback, res.life.gender);
    if (!playedSpecialFeedback) {
      if (res.sound === 'positive') soundEngine.playPositive();
      else if (res.sound === 'negative') soundEngine.playNegative();
      else if (res.sound === 'click') soundEngine.playClick();
    }

    showFloatingDeltas(res.deltas);
    flashToast(res.message);

    if (!res.life.alive) {
      setActionPopup(null);
      handleLifeDeath(res.life);
    } else {
      setSave((prev) => updateSlotInSave(prev, prev.activeSlotIndex, res.life));
      const disappointmentKind =
        res.disappointmentKind ?? (res.missedGoodChance ? 'missed_chance' : undefined);
      const disappointmentMeta = disappointmentKind
        ? getDisappointmentPopupMeta(disappointmentKind)
        : null;
      const shouldShowPopup = Boolean(disappointmentMeta || popupOpts?.showPopup || res.title);
      if (shouldShowPopup) {
        setActionPopup({
          id: makeId('pop'),
          icon: disappointmentMeta
            ? disappointmentMeta.icon
            : res.icon ?? popupOpts?.defaultIcon ?? 'activities',
          title: disappointmentMeta
            ? disappointmentMeta.title
            : res.title ??
              popupOpts?.defaultTitle ?? {
                en: 'Action Outcome',
                vi: 'Kết quả Hành động',
              },
          ...(disappointmentMeta && (res.title ?? popupOpts?.defaultTitle)
            ? { subtitle: res.title ?? popupOpts?.defaultTitle }
            : {}),
          narrative: res.message,
          tone: res.tone,
          deltas: res.deltas,
          missedGoodChance: disappointmentKind === 'missed_chance',
          ...(disappointmentKind ? { disappointmentKind } : {}),
        });
      }
    }
  };

  const pendingActionEffectsRef = useRef<Array<() => void>>([]);

  useEffect(() => {
    if (pendingActionEffectsRef.current.length === 0) return;
    const queue = pendingActionEffectsRef.current.splice(0);
    for (const run of queue) {
      run();
    }
  }, [save]);

  const applyFreshLifeAction = <T extends ActionResult>(
    compute: (curLife: LifeState) => T | null,
    popupOpts?: {
      showPopup?: boolean | ((res: T) => boolean);
      defaultIcon?: ActionIconName | ((res: T) => ActionIconName);
      defaultTitle?: LocalizedText | ((res: T) => LocalizedText | undefined);
    },
    hooks?: {
      extraSaveTransform?: (prev: typeof save, res: T) => typeof save;
      afterApply?: (res: T) => void;
    }
  ) => {
    let effectQueued = false;
    setSave((prev) => {
      const curLife = prev.activeLife;
      if (!curLife) return prev;
      const res = compute(curLife);
      if (!res) return prev;
      if (!effectQueued) {
        effectQueued = true;
        pendingActionEffectsRef.current.push(() => {
          const effectiveFeedback =
            res.outcomeFeedback && res.outcomeFeedback !== 'none'
              ? res.outcomeFeedback
              : res.disappointmentKind || res.missedGoodChance
              ? 'disappointed'
              : res.outcomeFeedback;
          const playedSpecialFeedback = triggerOutcomeFeedback(effectiveFeedback, res.life.gender);
          if (!playedSpecialFeedback) {
            if (res.sound === 'positive') soundEngine.playPositive();
            else if (res.sound === 'negative') soundEngine.playNegative();
            else if (res.sound === 'click') soundEngine.playClick();
          }

          showFloatingDeltas(res.deltas);
          flashToast(res.message);

          if (!res.life.alive) {
            setActionPopup(null);
            setActiveDrawer(null);
            setActiveEvent(null);
            setShowCasino(false);
            setActiveBulletHell(null);
            setActiveMinigame(null);
            setActiveStudyQuiz(null);
            setActiveEduChallenge(null);
            setTombstone(createTombstone(res.life));
          } else {
            const disappointmentKind =
              res.disappointmentKind ?? (res.missedGoodChance ? 'missed_chance' : undefined);
            const disappointmentMeta = disappointmentKind
              ? getDisappointmentPopupMeta(disappointmentKind)
              : null;
            const showOpt =
              Boolean(disappointmentMeta) ||
              (typeof popupOpts?.showPopup === 'function'
                ? popupOpts.showPopup(res)
                : popupOpts?.showPopup);
            if (Boolean(showOpt || res.title)) {
              const resolvedIcon =
                typeof popupOpts?.defaultIcon === 'function'
                  ? popupOpts.defaultIcon(res)
                  : popupOpts?.defaultIcon;
              const resolvedTitle =
                typeof popupOpts?.defaultTitle === 'function'
                  ? popupOpts.defaultTitle(res)
                  : popupOpts?.defaultTitle;
              setActionPopup({
                id: makeId('pop'),
                icon: disappointmentMeta
                  ? disappointmentMeta.icon
                  : res.icon ?? resolvedIcon ?? 'activities',
                title: disappointmentMeta
                  ? disappointmentMeta.title
                  : res.title ??
                    resolvedTitle ?? {
                      en: 'Action Outcome',
                      vi: 'Kết quả Hành động',
                    },
                ...(disappointmentMeta && (res.title ?? resolvedTitle)
                  ? { subtitle: res.title ?? resolvedTitle }
                  : {}),
                narrative: res.message,
                tone: res.tone,
                deltas: res.deltas,
                missedGoodChance: disappointmentKind === 'missed_chance',
                ...(disappointmentKind ? { disappointmentKind } : {}),
              });
            }
          }
          hooks?.afterApply?.(res);
        });
      }
      if (!res.life.alive) {
        const record = createTombstone(res.life);
        const updated = updateSlotInSave(prev, prev.activeSlotIndex, res.life);
        const nextRibbons = prev.unlockedRibbons.includes(record.ribbonId)
          ? prev.unlockedRibbons
          : [...prev.unlockedRibbons, record.ribbonId];
        const withDeath: typeof save = {
          ...updated,
          graveyard: [record, ...prev.graveyard].slice(0, 30),
          unlockedRibbons: nextRibbons,
        };
        return hooks?.extraSaveTransform ? hooks.extraSaveTransform(withDeath, res) : withDeath;
      }
      const updated = updateSlotInSave(prev, prev.activeSlotIndex, res.life);
      return hooks?.extraSaveTransform ? hooks.extraSaveTransform(updated, res) : updated;
    });
  };

  const handleStartNewLife = (config: NewLifeConfig) => {
    soundEngine.playPositive();
    const fresh = createNewLife(config);
    setSave((prev) => {
      const targetSlot = creatorTargetSlot ?? prev.activeSlotIndex;
      return updateSlotInSave(prev, targetSlot, fresh);
    });
    setCreatorTargetSlot(null);
    setShowCreator(false);
    setShowSaveSlots(false);
    resetTransientUiState();
  };

  const handleContinueAsChild = (childId: string) => {
    if (!life) return;
    const heirLife = continueAsChild(life, childId);
    if (!heirLife) return;
    soundEngine.playPositive();
    setSave((prev) => updateSlotInSave(prev, prev.activeSlotIndex, heirLife));
    resetTransientUiState();
  };

  const handleSelectSaveSlot = (slotIndex: SaveSlotIndex) => {
    soundEngine.playClick();
    setSave((prev) => switchSaveSlot(prev, slotIndex));
    setShowSaveSlots(false);
    setShowCreator(false);
    setCreatorTargetSlot(null);
    resetTransientUiState();
  };

  const handleStartNewInSlot = (slotIndex: SaveSlotIndex) => {
    soundEngine.playClick();
    setCreatorTargetSlot(slotIndex);
    setShowSaveSlots(false);
    setShowCreator(true);
  };

  const handleDeleteSaveSlot = (slotIndex: SaveSlotIndex) => {
    soundEngine.playNegative();
    setSave((prev) => {
      const next = deleteSaveSlot(prev, slotIndex);
      if (!next.activeLife) {
        setShowCreator(true);
        setCreatorTargetSlot(next.activeSlotIndex);
      }
      return next;
    });
    resetTransientUiState();
  };

  const handleAgeUp = () => {
    if (
      !life ||
      !life.alive ||
      activeEvent ||
      activeMultiStageEvent ||
      activeBulletHell ||
      life.pendingTrial ||
      life.mutant?.pendingAwakening ||
      life.mutant?.pendingApotheosis ||
      activeMinigame ||
      activeMutantMinigame ||
      weddingPartner ||
      activeStudyQuiz ||
      activeEduChallenge ||
      examCountry ||
      age18Stage ||
      activeFiscalReport ||
      activeBankruptcySummary ||
      activeCorporateDilemma ||
      showCommandPuzzle ||
      showCasino ||
      pendingScoutOffer ||
      pendingSportMinigame ||
      pendingHallOfFame ||
      activeMartialTournamentTier ||
      pendingMartialInviteTier ||
      life.martialArtsProfile?.pendingInviteTier ||
      pendingParentDeaths.length > 0 ||
      actionPopup ||
      queuedAgeUpPopups.length > 0
    ) {
      return;
    }
    const res = ageUpOneYear(life);
    if (res.died) {
      handleLifeDeath(res.life);
      return;
    }
    const hasDangerPopup = Boolean(res.multiStageEvent?.dangerCue || res.event?.dangerCue);
    const isAppearanceLifeEventThisYear =
      res.multiStageEvent?.category === 'appearance' ||
      res.event?.id === 'model_scout_discovery';
    const hasHigherPriorityOverlay = Boolean(
      (res.parentDeaths && res.parentDeaths.length > 0) ||
        res.life.mutant?.pendingApotheosis ||
        res.life.mutant?.pendingAwakening ||
        res.life.pendingTrial ||
        res.corporateBankruptcySummary ||
        res.corporateFiscalReport ||
        res.corporateDilemma ||
        res.pendingHallOfFame ||
        res.pendingScoutOffer ||
        res.pendingSportMinigame ||
        res.pendingMartialInviteTier ||
        res.life.martialArtsProfile?.pendingInviteTier ||
        res.triggerAge18Milestone ||
        res.triggerKickedOutByParents ||
        res.triggerMutantAwakening ||
        res.ambushBulletHellTier ||
        res.triggerSanityStabilizeCrisis
    );
    const willShowAppearancePopupFirst = Boolean(
      res.appearanceComplimentPopup &&
        !isAppearanceLifeEventThisYear &&
        !hasHigherPriorityOverlay
    );
    const hasImmediateAppearanceSfx = Boolean(
      willShowAppearancePopupFirst ||
        (res.multiStageEvent &&
          getAppearanceSfxKind({
            icon: res.multiStageEvent.icon,
            category: res.multiStageEvent.category,
            eventTone: res.multiStageEvent.eventTone,
            id: res.multiStageEvent.specId,
          })) ||
        res.event?.id === 'model_scout_discovery'
    );
    if (res.outcomeFeedback === 'disappointed') {
      soundEngine.playDisappointedSfx();
    } else if (!hasDangerPopup && !hasImmediateAppearanceSfx) {
      soundEngine.playAgeUp();
    }
    setSave((prev) => {
      const updated = updateSlotInSave(prev, prev.activeSlotIndex, res.life);
      if (res.pendingHallOfFame && !updated.unlockedRibbons.includes('hallOfFame')) {
        return {
          ...updated,
          unlockedRibbons: [...updated.unlockedRibbons, 'hallOfFame'],
        };
      }
      return updated;
    });
    if (res.corporateBankruptcySummary) {
      setActiveDrawer(null);
      setActiveBankruptcySummary(res.corporateBankruptcySummary);
    }
    if (res.corporateFiscalReport) {
      setActiveFiscalReport(res.corporateFiscalReport);
    }
    if (res.corporateDilemma) {
      setActiveCorporateDilemma(res.corporateDilemma);
    }
    if (res.pendingHallOfFame) {
      setActiveDrawer(null);
      setPendingHallOfFame(res.pendingHallOfFame);
    }
    if (res.pendingScoutOffer) {
      setActiveDrawer(null);
      setPendingScoutOffer(res.pendingScoutOffer);
    }
    if (res.pendingSportMinigame) {
      setActiveDrawer(null);
      setPendingSportMinigame(res.pendingSportMinigame);
    }
    if (res.parentDeaths && res.parentDeaths.length > 0) {
      setActiveDrawer(null);
      setPendingParentDeaths(res.parentDeaths);
    }
    if (res.pendingMartialInviteTier) {
      setActiveDrawer(null);
      setPendingMartialInviteTier(res.pendingMartialInviteTier);
    }
    if (res.triggerAge18Milestone) {
      setActiveDrawer(null);
      setAge18Stage('exam_prompt');
    } else if (res.triggerKickedOutByParents) {
      setActiveDrawer(null);
      setAge18Stage('kicked_out');
    }
    if (res.triggerMutantAwakening) {
      setActiveDrawer(null);
    } else if (res.ambushBulletHellTier) {
      setActiveDrawer(null);
      setActiveBulletHell(createBulletHellRequest(res.ambushBulletHellTier, 'ambush'));
    } else if (res.triggerSanityStabilizeCrisis) {
      setActiveDrawer(null);
      setActiveMutantMinigame('genetic_stabilize');
    } else if (res.multiStageEvent) {
      setActiveDrawer(null);
      setActiveMultiStageEvent(res.multiStageEvent);
    } else if (res.event) {
      setActiveDrawer(null);
      setActiveEvent(res.event);
    }

    let immediatePopupUsed = false;
    if (res.appearanceComplimentPopup && !isAppearanceLifeEventThisYear) {
      if (hasHigherPriorityOverlay) {
        setQueuedAgeUpPopups((prev) => [...prev, res.appearanceComplimentPopup!]);
      } else {
        immediatePopupUsed = true;
        setActiveDrawer(null);
        setActionPopup(res.appearanceComplimentPopup);
        const appearanceKind = getAppearanceSfxKind({
          icon: res.appearanceComplimentPopup.icon,
          popupTone: res.appearanceComplimentPopup.tone,
        });
        if (appearanceKind) {
          soundEngine.playAppearanceSfx(appearanceKind);
        } else if (
          res.appearanceComplimentPopup.tone === 'negative' ||
          res.appearanceComplimentPopup.tone === 'crime'
        ) {
          soundEngine.playNegative();
        } else {
          soundEngine.playPositive();
        }
      }
    }

    if (res.housingNoticePopup) {
      if (hasHigherPriorityOverlay || immediatePopupUsed) {
        setQueuedAgeUpPopups((prev) => [...prev, res.housingNoticePopup!]);
      } else {
        setActiveDrawer(null);
        setActionPopup(res.housingNoticePopup);
        if (res.housingNoticePopup.tone === 'negative') {
          soundEngine.playNegative();
        } else {
          soundEngine.playClick();
        }
      }
    }
  };

  const handleAdvanceGodYears = (years: 1 | 10 | 100) => {
    if (!life || !life.alive || !life.godhood?.active || activeBulletHell) return;
    soundEngine.playAgeUp();
    const res = advanceGodYears(life, years);
    setSave((prev) => updateSlotInSave(prev, prev.activeSlotIndex, res.life));
    if (res.leviathanIncursion) {
      const tier = Math.min(3, (res.life.godhood?.leviathansDefeated ?? 0) + 1);
      setActiveDrawer(null);
      setActiveBulletHell(createOuterVoidLeviathanRequest(tier));
    }
  };

  const handleMinigameComplete = (
    payload: MinigameCompletionPayload,
    isAutoResolved = false
  ) => {
    setActiveMinigame(null);
    const markCompleted = (prev: typeof save): typeof save =>
      !isAutoResolved && !prev.completedMinigames.includes(payload.kind)
        ? { ...prev, completedMinigames: [...prev.completedMinigames, payload.kind] }
        : prev;

    switch (payload.kind) {
      case 'escape_grid':
        if (payload.mode === 'containment') {
          applyFreshLifeAction(
            (curLife) => attemptContainmentBreakout(curLife, () => (payload.won ? 0.01 : 0.99)),
            { showPopup: true, defaultIcon: 'containmentBreakout' },
            { extraSaveTransform: (prev) => markCompleted(prev) }
          );
        } else {
          applyFreshLifeAction(
            (curLife) => resolvePrisonEscape(curLife, payload.won),
            { showPopup: true, defaultIcon: 'prisonEscape' },
            { extraSaveTransform: (prev) => markCompleted(prev) }
          );
        }
        return;
      case 'vault_hack':
        applyFreshLifeAction(
          (curLife) => resolveVaultHackOutcome(curLife, payload.context, payload.won),
          { showPopup: true, defaultIcon: 'vaultHack' },
          { extraSaveTransform: (prev) => markCompleted(prev) }
        );
        return;
      case 'martial_timing':
        applyFreshLifeAction(
          (curLife) => resolveMartialTimingOutcome(curLife, payload.won),
          { showPopup: true, defaultIcon: 'timingStrike' },
          { extraSaveTransform: (prev) => markCompleted(prev) }
        );
        return;
      case 'ticker_rush':
        applyFreshLifeAction(
          (curLife) =>
            resolveTickerRushOutcome(
              curLife,
              payload.context === 'ipo' ? 'ceo_ipo' : 'investment_trade',
              payload.profitUsd
            ),
          { showPopup: true, defaultIcon: 'tickerRush' },
          { extraSaveTransform: (prev) => markCompleted(prev) }
        );
        return;
      case 'courtroom_spotter':
        applyFreshLifeAction(
          (curLife) => applyContradictionResultToTrial(curLife, payload.won),
          { showPopup: true, defaultIcon: 'courtroom' },
          { extraSaveTransform: (prev) => markCompleted(prev) }
        );
        return;
      case 'diplomacy_tug': {
        const ctx =
          payload.context === 'command_review'
            ? 'military_command'
            : payload.context === 'hostile_takeover'
            ? 'ceo_acquisition'
            : 'peace_treaty';
        applyFreshLifeAction(
          (curLife) => resolveDiplomacyTugOutcome(curLife, ctx, payload.won),
          { showPopup: true, defaultIcon: 'diplomacyTug' },
          { extraSaveTransform: (prev) => markCompleted(prev) }
        );
        return;
      }
    }
  };

  const handleAutoResolveMinigame = () => {
    const req = activeMinigame;
    if (!req || !isAutoResolveAllowedForMinigame(req.kind)) return;
    let outcome: MinigameCompletionPayload | null = null;
    setSave((prev) => {
      if (prev.activeLife) {
        outcome = autoResolveMinigame(req, prev.activeLife);
      }
      return prev;
    });
    queueMicrotask(() => {
      if (outcome) handleMinigameComplete(outcome, true);
    });
  };

  const handleEventChoice = (choiceId: string) => {
    if (!life) return;
    if (activeMultiStageEvent) {
      const res = resolveMultiStageChoice(life, activeMultiStageEvent, choiceId);
      if (res.deltas.length > 0) showFloatingDeltas(res.deltas);
      if (res.died) {
        if (res.outcomeFeedback === 'ouch') {
          triggerOutcomeFeedback('ouch', res.life.gender);
        }
        setActiveMultiStageEvent(null);
        handleLifeDeath(res.life);
        return;
      }
      const disappointmentKind =
        res.disappointmentKind ?? (res.missedGoodChance ? 'missed_chance' : undefined);
      const effectiveFeedback =
        !res.completed && disappointmentKind && res.outcomeFeedback === 'disappointed'
          ? 'none'
          : res.outcomeFeedback && res.outcomeFeedback !== 'none'
          ? res.outcomeFeedback
          : res.completed && disappointmentKind
          ? 'disappointed'
          : res.outcomeFeedback;
      const playedSpecialFeedback = triggerOutcomeFeedback(effectiveFeedback, res.life.gender);
      if (!playedSpecialFeedback) {
        if (res.tone === 'positive' || res.tone === 'milestone') {
          soundEngine.playPositive();
        } else if (res.tone === 'negative' || res.tone === 'crime') {
          soundEngine.playNegative();
        } else {
          soundEngine.playClick();
        }
      }
      setSave((prev) => updateSlotInSave(prev, prev.activeSlotIndex, res.life));
      if (res.completed) {
        setActiveMultiStageEvent(null);
        if (disappointmentKind) {
          const meta = getDisappointmentPopupMeta(disappointmentKind);
          setActionPopup({
            id: makeId('pop'),
            icon: meta.icon,
            title: meta.title,
            ...(res.eventTitle ? { subtitle: res.eventTitle } : {}),
            narrative: res.finalText ?? meta.subtitle,
            tone: res.tone,
            deltas: res.deltas,
            missedGoodChance: disappointmentKind === 'missed_chance',
            disappointmentKind,
          });
        }
      } else {
        setActiveMultiStageEvent(res.nextActiveEvent);
      }
      return;
    }
    if (!activeEvent) return;
    const res = resolveEventChoice(life, activeEvent, choiceId);
    setActiveEvent(null);
    applyActionResult(res);
  };

  const handleStartMutantCombat = (
    enemyType: 'rival_mutant' | 'ai_robot',
    rivalId?: string
  ) => {
    if (!life || !life.isMutant || !life.mutant || !isMutantAwakened(life)) return;
    soundEngine.playClick();
    setActiveDrawer(null);
    if (enemyType === 'rival_mutant') {
      const rival = life.mutant.activeRivals.find((r) => r.id === rivalId && !r.defeated);
      const rivalPower = rival?.power ?? Math.max(5_000_000, life.mutant.power);
      const tier: BulletHellTierNumber =
        rivalPower >= 1_500_000_000
          ? 4
          : rivalPower >= 150_000_000
          ? 3
          : rivalPower >= 15_000_000
          ? 2
          : 1;
      setActiveBulletHell(
        createBulletHellRequest(tier, 'wave', {
          en: rival ? `Rogue Mutant · ${rival.name}` : 'Rogue Mutant Encounter',
          vi: rival ? `Dị Nhân Đối Thủ · ${rival.name}` : 'Đụng Độ Dị Nhân Đối Thủ',
        })
      );
      return;
    }
    const threat = life.mutant.threatLevel;
    const mechTier: BulletHellTierNumber =
      threat >= 80 ? 4 : threat >= 55 ? 3 : threat >= 30 ? 2 : 1;
    setActiveBulletHell(
      createBulletHellRequest(mechTier, 'ambush', {
        en: 'Coalition Hunter-Killer Mech Squad',
        vi: 'Biệt Đội Robot Săn Dị Nhân AI',
      })
    );
  };

  const handleCasinoRound = (deltaUsd: number, summary: { en: string; vi: string }) => {
    if (!life) return;
    const applied = applyStatDelta(life, {
      cash: deltaUsd,
      happiness: deltaUsd > 0 ? 6 : deltaUsd < 0 ? -4 : 0,
    });
    const entry: LogEntry = {
      id: makeId('log'),
      age: life.age,
      text: summary,
      tone: deltaUsd > 0 ? 'positive' : deltaUsd < 0 ? 'negative' : 'neutral',
    };
    const updated: LifeState = {
      ...applied.next,
      logs: [...applied.next.logs, entry],
    };
    if (deltaUsd > 0) soundEngine.playPositive();
    else if (deltaUsd < 0) soundEngine.playNegative();
    else soundEngine.playClick();

    showFloatingDeltas(applied.deltas);
    setSave((prev) => updateSlotInSave(prev, prev.activeSlotIndex, updated));
  };

  // Group logs by unique age for crisp chronological reading (never emits duplicate age keys)
  const groupedLogs = useMemo(() => {
    if (!life) return [];
    const byAge = new Map<number, { age: number; entries: LogEntry[] }>();
    const seenIds = new Set<string>();
    for (const entry of life.logs) {
      if (!entry || typeof entry.age !== 'number' || !Number.isFinite(entry.age)) continue;
      if (typeof entry.id === 'string' && seenIds.has(entry.id)) continue;
      if (typeof entry.id === 'string') seenIds.add(entry.id);
      let bucket = byAge.get(entry.age);
      if (!bucket) {
        bucket = { age: entry.age, entries: [] };
        byAge.set(entry.age, bucket);
      }
      bucket.entries.push(entry);
    }
    return Array.from(byAge.values()).sort((a, b) => a.age - b.age);
  }, [life]);

  const country = life
    ? COUNTRIES.find((c) => c.code === life.countryCode) ?? COUNTRIES[0]
    : COUNTRIES[0];
  const netWorth = life ? computeNetWorth(life) : 0;

  const isGodMode = Boolean(life?.godhood?.active);
  const isMutantMode = Boolean(life?.isMutant) && !isGodMode;
  const mutantAwakened = Boolean(life && isMutantAwakened(life));
  const mutantPower = life?.mutant?.power ?? 0;
  const mutantStage = life?.isMutant ? getMutantEvolutionStage(mutantPower) : null;
  const strongerThanHumanity = Boolean(
    life && isMutantMode && getDestroyHumanityRequirements(life).unlocked
  );
  const mutantPowerPct = Math.min(
    100,
    Math.round((mutantPower / HUMANITY_POWER_THRESHOLD) * 100)
  );
  const popularityVisible = Boolean(life && !isGodMode && isPopularityUnlocked(life));
  const popularityScore = life ? getEffectivePopularity(life) : 0;
  const isCustomMode = isGodMode || isMutantMode;
  const savedUiTheme: UiThemeId = save.uiTheme ?? DEFAULT_UI_THEME;
  const activeTheme: UiThemeId = savedUiTheme;
  const isEditorial = !isCustomMode && activeTheme === 'editorial';
  const isMidnight = !isCustomMode && activeTheme === 'midnight';
  const isBento = !isCustomMode && activeTheme === 'bento';
  const isPink = !isCustomMode && activeTheme === 'pink';
  const isBitlife = !isCustomMode && activeTheme === 'bitlife';
  const darkChrome = isMutantMode || isGodMode || isMidnight;

  const effectiveMartialInviteTier: TournamentTierId | null =
    pendingMartialInviteTier ?? life?.martialArtsProfile?.pendingInviteTier ?? null;

  const isAppearanceActionPopup = Boolean(
    actionPopup &&
      (actionPopup.icon === 'appearanceAdmiration' ||
        actionPopup.icon === 'appearanceBullying')
  );
  const hasQueuedAppearancePopup = Boolean(
    queuedAgeUpPopups.length > 0 &&
      (queuedAgeUpPopups[0].icon === 'appearanceAdmiration' ||
        queuedAgeUpPopups[0].icon === 'appearanceBullying')
  );

  // Strict Sequential Modal Queue Priority (prevents overlapping popups or soft-locks)
  const activeOverlay = showCreator
    ? 'creator'
    : showSaveSlots
    ? 'saveSlots'
    : showRibbonGallery
    ? 'ribbonGallery'
    : showBiography
    ? 'biography'
    : tombstone
    ? 'tombstone'
    : pendingParentDeaths.length > 0 && life
    ? 'parentDeath'
    : life?.mutant?.pendingApotheosis
    ? 'apotheosis'
    : life?.mutant?.pendingAwakening
    ? 'mutantAwakening'
    : activeBulletHell && life && life.mutant
    ? 'bulletHell'
    : activeMutantMinigame && life
    ? 'mutantMinigame'
    : activeMartialTournamentTier && life
    ? 'martialTournament'
    : activeMinigame && life
    ? 'minigame'
    : weddingPartner && life
    ? 'wedding'
    : examCountry && life
    ? 'exam'
    : life && life.pendingTrial
    ? 'trial'
    : age18Stage && life
    ? 'age18'
    : activeBankruptcySummary && life
    ? 'bankruptcy'
    : activeFiscalReport && life
    ? 'fiscalReport'
    : activeCorporateDilemma && life
    ? 'corporateDilemma'
    : pendingHallOfFame && life
    ? 'hallOfFame'
    : effectiveMartialInviteTier && life
    ? 'martialInvite'
    : pendingScoutOffer && life
    ? 'scoutOffer'
    : pendingSportMinigame && life
    ? 'sportMinigame'
    : isAppearanceActionPopup
    ? 'actionPopup'
    : hasQueuedAppearancePopup
    ? 'queuedAppearance'
    : (activeMultiStageEvent || activeEvent) && life
    ? 'event'
    : activeStudyQuiz && life
    ? 'studyQuiz'
    : activeEduChallenge && life
    ? 'eduChallenge'
    : showCommandPuzzle && life
    ? 'commandPuzzle'
    : showCasino && life
    ? 'casino'
    : actionPopup
    ? 'actionPopup'
    : null;

  useEffect(() => {
    const canFlushQueuedPopup =
      activeOverlay === null ||
      (activeOverlay === 'queuedAppearance' && hasQueuedAppearancePopup);
    if (
      queuedAgeUpPopups.length === 0 ||
      !canFlushQueuedPopup ||
      activeDrawer !== null ||
      !life ||
      !life.alive
    ) {
      return;
    }
    const [nextPopup, ...rest] = queuedAgeUpPopups;
    setQueuedAgeUpPopups(rest);
    setActionPopup(nextPopup);
    const appearanceKind = getAppearanceSfxKind({
      icon: nextPopup.icon,
      popupTone: nextPopup.tone,
    });
    if (appearanceKind) {
      soundEngine.playAppearanceSfx(appearanceKind);
    } else if (nextPopup.tone === 'positive' || nextPopup.tone === 'milestone') {
      soundEngine.playPositive();
    } else if (nextPopup.tone === 'negative' || nextPopup.tone === 'crime') {
      soundEngine.playNegative();
    }
  }, [queuedAgeUpPopups, activeOverlay, hasQueuedAppearancePopup, activeDrawer, life]);

  const headerDividerColor = isGodMode
    ? 'border-amber-400/20'
    : isMutantMode
    ? 'border-purple-900/50'
    : isMidnight
    ? 'border-slate-800'
    : isPink
    ? 'border-pink-100'
    : isEditorial
    ? 'border-stone-200/80'
    : 'border-slate-200/80';

  const utilPillColors = darkChrome
    ? {
        slots:
          'bg-sky-950/65 hover:bg-sky-900/75 text-sky-100 border border-sky-500/50',
        ribbons:
          'bg-amber-950/65 hover:bg-amber-900/75 text-amber-100 border border-amber-500/50',
        bio: 'bg-rose-950/65 hover:bg-rose-900/75 text-rose-100 border border-rose-500/50',
        grave:
          'bg-violet-950/65 hover:bg-violet-900/75 text-violet-100 border border-violet-500/50',
        newLife:
          'bg-emerald-950/65 hover:bg-emerald-900/75 text-emerald-100 border border-emerald-500/50',
      }
    : {
        slots: 'bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-300',
        ribbons:
          'bg-amber-100/90 hover:bg-amber-200 text-amber-950 border border-amber-300',
        bio: 'bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-300',
        grave:
          'bg-violet-50 hover:bg-violet-100 text-violet-900 border border-violet-300',
        newLife:
          'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300',
      };

  const renderUtilityButtons = (spreadFull = false) => (
    <div
      className={`flex items-center ${
        spreadFull ? 'gap-1.5 w-full' : 'gap-1 shrink-0'
      }`}
    >
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setShowSaveSlots(true);
        }}
        data-testid="header-save-slots-btn"
        aria-label={t('saveSlotsTitle', lang)}
        title={t('saveSlotsTitle', lang)}
        className={`h-7 px-2 text-[10px] font-bold rounded-full flex items-center justify-center gap-1 transition-colors active:scale-95 ${
          spreadFull ? 'flex-1' : ''
        } ${utilPillColors.slots}`}
      >
        <ActionLogo name="saveSlots" size={16} />
        <span className="font-mono-nums">S{save.activeSlotIndex + 1}</span>
      </button>
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setShowRibbonGallery(true);
        }}
        data-testid="header-ribbon-gallery-btn"
        aria-label={t('ribbonGalleryTitle', lang)}
        title={t('ribbonGalleryTitle', lang)}
        className={`h-7 px-2 text-[10px] font-bold rounded-full flex items-center justify-center gap-1 transition-colors active:scale-95 ${
          spreadFull ? 'flex-1' : ''
        } ${utilPillColors.ribbons}`}
      >
        <ActionLogo name="ribbonGallery" size={16} />
        <span className="font-mono-nums">{save.unlockedRibbons.length}</span>
      </button>
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setShowBiography(true);
        }}
        data-testid="header-biography-btn"
        aria-label={t('biographyTitle', lang)}
        title={t('biographyTitle', lang)}
        className={`h-7 w-7 text-[10px] font-bold rounded-full flex items-center justify-center transition-colors active:scale-95 ${
          spreadFull ? 'flex-1' : ''
        } ${utilPillColors.bio}`}
      >
        <ActionLogo name="biographyChart" size={16} />
      </button>
      <button
        type="button"
        onClick={() => setActiveDrawer('graveyard')}
        aria-label={t('graveyardTitle', lang)}
        title={t('graveyardTitle', lang)}
        className={`h-7 px-2 text-[10px] font-bold rounded-full flex items-center justify-center gap-1 transition-colors active:scale-95 ${
          spreadFull ? 'flex-1' : ''
        } ${utilPillColors.grave}`}
      >
        <ActionLogo name="graveyard" size={16} />
        <span className="font-mono-nums">{save.graveyard.length}</span>
      </button>
      <button
        type="button"
        onClick={() => {
          setCreatorTargetSlot(save.activeSlotIndex);
          setShowCreator(true);
        }}
        aria-label={t('newLifeBtn', lang)}
        title={t('newLifeBtn', lang)}
        className={`h-7 w-7 text-[10px] font-bold rounded-full flex items-center justify-center transition-colors active:scale-95 ${
          spreadFull ? 'flex-1' : ''
        } ${utilPillColors.newLife}`}
      >
        <ActionLogo name="newLife" size={16} />
      </button>
    </div>
  );

  const renderHeaderFinanceRow = () => {
    if (isBitlife) return null;
    return (
      <div
        className={`mt-2 pt-2 border-t ${headerDividerColor} flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 min-w-0`}
      >
        {life ? (
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <div className="leading-tight">
              <div
                className={`text-[10px] font-semibold ${
                  darkChrome
                    ? 'text-slate-400'
                    : isPink
                    ? 'text-pink-600/80'
                    : 'text-slate-400'
                }`}
              >
                {t('cashBalance', lang)}
              </div>
              <div
                data-testid="header-cash-val"
                title={formatCurrencyExact(life.cash, currency)}
                className={`text-xs sm:text-[13px] font-extrabold font-mono-nums whitespace-nowrap ${
                  life.cash < 0
                    ? 'text-rose-500'
                    : darkChrome
                    ? 'text-emerald-400'
                    : 'text-emerald-700'
                }`}
              >
                {formatCurrency(life.cash, currency, lang)}
              </div>
            </div>

            <div className={`pl-2.5 border-l ${headerDividerColor} leading-tight`}>
              <div
                className={`text-[10px] font-semibold ${
                  darkChrome
                    ? 'text-slate-400'
                    : isPink
                    ? 'text-pink-600/80'
                    : 'text-slate-400'
                }`}
              >
                {t('netWorth', lang)}
              </div>
              <div
                data-testid="header-networth-val"
                title={formatCurrencyExact(netWorth, currency)}
                className={`text-xs sm:text-[13px] font-extrabold font-mono-nums whitespace-nowrap ${
                  isGodMode
                    ? 'text-amber-200'
                    : darkChrome
                    ? 'text-white'
                    : isPink
                    ? 'text-[#500724]'
                    : 'text-slate-900'
                }`}
              >
                {formatCurrency(netWorth, currency, lang)}
              </div>
            </div>
          </div>
        ) : (
          <div />
        )}

        {renderUtilityButtons(false)}
      </div>
    );
  };

  return (
    <div
      className={`min-h-[100dvh] w-full flex items-center justify-center sm:p-4 transition-colors duration-300 ${
        isGodMode
          ? 'bg-gradient-to-br from-[#040409] via-[#09090f] to-[#1a1433]'
          : isMutantMode
          ? 'bg-gradient-to-br from-black via-zinc-950 to-purple-950/90'
          : isEditorial
          ? 'bg-[#F3EFE6]'
          : isMidnight
          ? 'bg-[#060A12]'
          : isBento
          ? 'bg-[#D7E2EE]'
          : isPink
          ? 'bg-[#FCE7F3]'
          : isBitlife
          ? 'bg-[#D9DFE7]'
          : 'bg-slate-200/80'
      }`}
      data-mutant-mode={isMutantMode ? 'true' : 'false'}
      data-god-mode={isGodMode ? 'true' : 'false'}
      data-ui-theme={activeTheme}
    >
      {/* Full-viewport Crimson Damage Pulse Overlay */}
      {hurtFeedbackActive && (
        <div
          data-testid="hurt-red-pulse-overlay"
          className="pointer-events-none fixed inset-0 z-[70] animate-hurt-red-pulse bg-red-600/35 ring-inset ring-8 ring-red-500/70"
          aria-hidden="true"
        />
      )}

      {/* Centered Mobile-App Shell (480px max on desktop, full height on mobile) */}
      <div
        className={`relative w-full max-w-[480px] h-[100dvh] sm:h-[min(860px,94dvh)] sm:rounded-[32px] sm:shadow-2xl flex flex-col overflow-hidden transition-colors duration-300 ${
          hurtFeedbackActive ? 'animate-hurt-shake' : ''
        } ${
          isGodMode
            ? 'bg-[#09090f] sm:border sm:border-amber-400/75 sm:shadow-[0_0_50px_rgba(251,191,36,0.22)] text-indigo-50'
            : isMutantMode
            ? 'bg-zinc-950 sm:border sm:border-purple-700/70 sm:shadow-purple-950/70 text-zinc-100'
            : isEditorial
            ? 'bg-[#FAF9F6] sm:border sm:border-stone-300/80 text-stone-900'
            : isMidnight
            ? 'bg-[#0C1220] sm:border sm:border-slate-800 text-slate-100'
            : isBento
            ? 'bg-[#E8EFF6] sm:border sm:border-slate-300 text-slate-900'
            : isPink
            ? 'bg-[#FFF7FA] sm:border sm:border-pink-200 text-slate-900'
            : isBitlife
            ? 'bg-white sm:border sm:border-slate-300 text-slate-900'
            : 'bg-slate-50 sm:border sm:border-slate-300/80 text-slate-900'
        }`}
      >
        {/* BITLIFE SIGNATURE CRIMSON TOP BRAND BAR */}
        {isBitlife && (
          <div
            data-testid="bitlife-top-bar"
            className="bg-[#D9230F] text-white px-3 py-2 flex items-center justify-between gap-2 border-b border-[#B11A0A] shrink-0"
          >
            <button
              type="button"
              data-testid="bitlife-menu-btn"
              aria-label={t('bitlifeMenuBtnLabel', lang)}
              title={t('bitlifeMenuBtnLabel', lang)}
              onClick={() => {
                soundEngine.playClick();
                setShowBitlifeMenu(true);
              }}
              className="w-8 h-8 rounded-full border-2 border-white/90 bg-[#C01D0B] hover:bg-[#A61708] flex items-center justify-center transition-colors active:scale-95 shrink-0 shadow-xs"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="w-4 h-4 text-white"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>

            <div className="flex items-center gap-1.5 min-w-0">
              <span className="w-6 h-6 rounded-full bg-white text-[#D9230F] flex items-center justify-center shrink-0 shadow-xs">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <polyline points="2 12 6 12 9 5 14 19 17 12 22 12" />
                </svg>
              </span>
              <span className="text-[17px] font-black tracking-tight uppercase text-[#FFE600] drop-shadow-[0_1px_0_rgba(0,0,0,0.3)] truncate">
                {t('appName', lang)}
              </span>
            </div>

            <button
              type="button"
              data-testid="header-theme-btn"
              aria-label={t('themePickerBtnLabel', lang)}
              title={t('themePickerBtnLabel', lang)}
              onClick={() => {
                soundEngine.playClick();
                setShowThemePicker(true);
              }}
              className="shrink-0 flex items-center gap-1 rounded-full bg-gradient-to-b from-amber-300 to-amber-500 border border-yellow-200 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-amber-950 shadow-xs hover:brightness-105 active:scale-95"
            >
              <ThemePaletteIcon className="w-3.5 h-3.5" />
              <span>{t('themePickerShortLabel', lang)}</span>
            </button>
          </div>
        )}

        {/* TOP APP HEADER */}
        <header
          className={`shrink-0 transition-colors ${
            isGodMode
              ? 'border-b px-2.5 sm:px-3.5 py-2 bg-gradient-to-b from-[#131026] via-[#09090f] to-[#09090f] border-amber-400/45'
              : isMutantMode
              ? 'border-b px-2.5 sm:px-3.5 py-2 bg-gradient-to-b from-zinc-950 via-purple-950/50 to-zinc-950 border-purple-800/70'
              : isEditorial
              ? 'border-b border-stone-200/90 bg-white px-2.5 sm:px-3 py-2'
              : isMidnight
              ? 'border-b border-slate-800/90 bg-[#101828] px-2.5 sm:px-3 py-2'
              : isBento
              ? 'border-b border-slate-300/90 bg-white px-2.5 sm:px-3 py-2'
              : isPink
              ? 'border-b border-pink-200/90 bg-white px-2.5 sm:px-3 py-2'
              : isBitlife
              ? 'border-b border-slate-300 bg-[#E5ECF4] px-2.5 sm:px-3 py-2'
              : 'border-b px-2.5 sm:px-3.5 py-2 bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {/* Top-Left Player Portrait */}
            {life && (
              <div className="shrink-0">
                <PlayerAvatar
                  life={life}
                  lang={lang}
                  sizeClassName="w-12 h-12 sm:w-14 sm:h-14"
                  darkChrome={darkChrome}
                />
              </div>
            )}

            {/* Identity & Top-Right Action Icons (or Cash/Net Worth in BitLife) */}
            <div className="min-w-0 flex-1 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  {isGodMode ? (
                    <span
                      className="inline-flex rounded-full ring-1 ring-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.65)] shrink-0"
                      data-testid="godhood-halo-avatar"
                    >
                      <ActionLogo name="apotheosis" size={18} />
                    </span>
                  ) : isMutantMode ? (
                    <span className="inline-flex rounded-full ring-1 ring-rose-500/80 shadow-sm shadow-rose-600/40 shrink-0">
                      <ActionLogo name="mutantHub" size={18} />
                    </span>
                  ) : (
                    <span className="text-sm leading-none shrink-0" aria-hidden="true">
                      {country.flag}
                    </span>
                  )}
                  <h1
                    className={`text-sm sm:text-[15px] font-extrabold truncate leading-tight ${
                      isGodMode
                        ? 'text-amber-200'
                        : isMutantMode || isMidnight
                        ? 'text-white'
                        : isBitlife
                        ? 'text-[#1D4ED8] underline decoration-2 underline-offset-2'
                        : isPink
                        ? 'text-[#500724]'
                        : 'text-slate-900'
                    }`}
                  >
                    {life ? life.name : t('appName', lang)}
                  </h1>
                  {isBitlife && life && (
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setShowBiography(true);
                      }}
                      aria-label={t('biographyTitle', lang)}
                      title={t('biographyTitle', lang)}
                      className="w-4 h-4 rounded bg-[#0284C7] hover:bg-[#0369A1] text-white text-[10px] font-black flex items-center justify-center shrink-0 shadow-2xs"
                    >
                      i
                    </button>
                  )}
                  {life &&
                    (isGodMode ? (
                      <span
                        data-testid="godhood-immortal-badge"
                        className="px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider shrink-0 bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950"
                      >
                        {t('godModeBadge', lang)}
                      </span>
                    ) : (
                      life.isMutant && (
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider shrink-0 ${
                            life.isInsane
                              ? 'bg-red-600 text-white'
                              : !mutantAwakened
                              ? 'bg-zinc-700 text-amber-200'
                              : 'bg-gradient-to-r from-purple-600 to-rose-600 text-white'
                          }`}
                        >
                          {life.isInsane
                            ? t('insaneBadge', lang)
                            : !mutantAwakened
                            ? t('mutantDormantBadge', lang)
                            : t('mutantBadge', lang)}
                        </span>
                      )
                    ))}
                  {life && !isGodMode && life.nepo?.isNepoBaby && (
                    <span className="px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider shrink-0 bg-amber-500 text-white">
                      {t('nepoBadge', lang)}
                    </span>
                  )}
                  {life && (life.generationNumber ?? 1) > 1 && (
                    <span className="px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider shrink-0 bg-yellow-600 text-white font-mono-nums">
                      {t('generationBadge', lang)} {life.generationNumber}
                    </span>
                  )}
                  {life && !isGodMode && getEffectiveHousingSituation(life).situation === 'homeless' && (
                    <span
                      data-testid="homeless-header-badge"
                      className="px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider shrink-0 bg-rose-600 text-white"
                    >
                      {l(getEffectiveHousingSituation(life).label, lang)}
                    </span>
                  )}
                </div>

                {life && (
                  <div
                    className={`text-[11px] font-medium truncate mt-0.5 ${
                      isGodMode
                        ? 'text-indigo-200/90'
                        : isMutantMode
                        ? 'text-purple-200/80'
                        : isMidnight
                        ? 'text-slate-400'
                        : isBitlife
                        ? 'text-slate-600 font-semibold'
                        : isPink
                        ? 'text-pink-700/80'
                        : 'text-slate-500'
                    }`}
                  >
                    {isGodMode && life.godhood
                      ? `${t('ageLabel', lang)} ${life.age} · ${t('godImmortalTag', lang)} · ${t('godChronicleYearsLabel', lang)}: ${life.godhood.yearsAsGod}`
                      : `${t('ageLabel', lang)} ${life.age} · ${l(life.cityName, lang)} · ${
                          isMutantMode && mutantStage
                            ? l(mutantStage.label, lang)
                            : life.career && !life.career.retired
                            ? `${l(life.career.title, lang)}${
                                life.company?.isPublic ? ` (${life.company.ticker})` : ''
                              }`
                            : life.education.schoolName
                            ? l(life.education.schoolName, lang)
                            : l(BACKGROUND_LABELS[life.familyBackground], lang)
                        }`}
                  </div>
                )}
              </div>

              {isBitlife ? (
                life && (
                  <div className="text-right shrink-0 leading-tight">
                    <div
                      data-testid="header-cash-val"
                      title={formatCurrencyExact(life.cash, currency)}
                      className={`text-[15px] sm:text-[16px] font-extrabold font-mono-nums whitespace-nowrap ${
                        life.cash < 0 ? 'text-rose-600' : 'text-emerald-700'
                      }`}
                    >
                      {formatCurrency(life.cash, currency, lang)}
                    </div>
                    <div className="text-[10px] font-semibold text-slate-600 whitespace-nowrap">
                      {t('cashBalance', lang)}
                    </div>
                    <div
                      className="text-[10px] font-semibold text-slate-600 whitespace-nowrap mt-0.5"
                      title={formatCurrencyExact(netWorth, currency)}
                    >
                      <span>{t('netWorth', lang)}: </span>
                      <span
                        data-testid="header-networth-val"
                        className="font-bold font-mono-nums text-slate-900"
                      >
                        {formatCurrency(netWorth, currency, lang)}
                      </span>
                    </div>
                  </div>
                )
              ) : (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    data-testid="header-theme-btn"
                    aria-label={t('themePickerBtnLabel', lang)}
                    title={t('themePickerBtnLabel', lang)}
                    onClick={() => {
                      soundEngine.playClick();
                      setShowThemePicker(true);
                    }}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors active:scale-95 ${
                      isGodMode
                        ? 'bg-[#141126] hover:bg-[#1d1838] border-amber-400/40 text-amber-300'
                        : isMutantMode
                        ? 'bg-zinc-900/90 hover:bg-zinc-800 border-purple-700/60 text-fuchsia-300'
                        : isMidnight
                        ? 'bg-cyan-950/40 hover:bg-cyan-900/50 border-cyan-500/45 text-cyan-400'
                        : isPink
                        ? 'bg-pink-50 hover:bg-pink-100 border-pink-200 text-pink-700'
                        : isEditorial
                        ? 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <ThemePaletteIcon className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    data-testid="header-sound-btn"
                    aria-label={save.muted ? t('unmuteLabel', lang) : t('muteLabel', lang)}
                    title={save.muted ? t('unmuteLabel', lang) : t('muteLabel', lang)}
                    onClick={() =>
                      setSave((prev) => ({ ...prev, muted: !prev.muted }))
                    }
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors active:scale-95 ${
                      isGodMode
                        ? 'bg-[#141126] hover:bg-[#1d1838] border-amber-400/40 text-amber-200'
                        : isMutantMode
                        ? 'bg-zinc-900/90 hover:bg-zinc-800 border-purple-700/60 text-purple-200'
                        : isMidnight
                        ? 'bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-200'
                        : isPink
                        ? 'bg-pink-50 hover:bg-pink-100 border-pink-200 text-pink-700'
                        : isEditorial
                        ? 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    {save.muted ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4"
                        aria-hidden="true"
                      >
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <line x1="22" y1="9" x2="16" y2="15" />
                        <line x1="16" y1="9" x2="22" y2="15" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4"
                        aria-hidden="true"
                      >
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                      </svg>
                    )}
                  </button>

                  <button
                    type="button"
                    data-testid="header-settings-btn"
                    aria-label={t('settingsBtnLabel', lang)}
                    title={t('settingsTitle', lang)}
                    onClick={() => {
                      soundEngine.playClick();
                      setShowSettings(true);
                    }}
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors active:scale-95 ${
                      isGodMode
                        ? 'bg-[#141126] hover:bg-[#1d1838] border-amber-400/40 text-amber-200'
                        : isMutantMode
                        ? 'bg-zinc-900/90 hover:bg-zinc-800 border-purple-700/60 text-purple-200'
                        : isMidnight
                        ? 'bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-200'
                        : isPink
                        ? 'bg-pink-50 hover:bg-pink-100 border-pink-200 text-pink-700'
                        : isEditorial
                        ? 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <SettingsGearIcon className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Finance & Utility Row (Cash | Net Worth + Save/Ribbon/Bio/Graveyard/NewLife pills) */}
          {renderHeaderFinanceRow()}

          {/* CELESTIAL GODHOOD METERS (NEW GOD OF THE WORLD PHASE) */}
          {life && isGodMode && life.godhood && (
            <div
              className="mt-2 rounded-2xl border border-amber-400/55 bg-gradient-to-r from-[#131024] via-[#1c1633] to-[#131024] px-3 py-2 space-y-2 shadow-[0_0_24px_rgba(251,191,36,0.16)]"
              data-testid="godhood-header-meters"
            >
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-xl border border-amber-400/30 bg-[#09090f]/80 px-2.5 py-1.5">
                  <div className="text-[9px] font-bold uppercase tracking-wider text-amber-300/85">
                    {t('godDivinePowerLabel', lang)}
                  </div>
                  <div
                    className="text-xs font-black font-mono-nums text-amber-200"
                    data-testid="god-divine-power-val"
                  >
                    {formatPowerNumber(life.godhood.divinePower, lang)}
                  </div>
                </div>
                <div className="rounded-xl border border-indigo-400/30 bg-[#09090f]/80 px-2.5 py-1.5">
                  <div className="text-[9px] font-bold uppercase tracking-wider text-indigo-300/85">
                    {t('godWorldPopLabel', lang)}
                  </div>
                  <div
                    className="text-xs font-black font-mono-nums text-indigo-100"
                    data-testid="god-world-pop-val"
                  >
                    {formatPowerNumber(life.godhood.worldPopulation, lang)}
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[10px] font-extrabold">
                  <span className="text-amber-300">
                    {t('godFaithLabel', lang)}: {life.godhood.faith}%
                  </span>
                  <span className="text-rose-400">
                    {t('godDreadLabel', lang)}: {life.godhood.dread}%
                  </span>
                </div>
                <div className="mt-1 flex h-2 w-full overflow-hidden rounded-full bg-slate-900">
                  <div
                    className="h-full bg-gradient-to-r from-amber-300 to-yellow-500 transition-all"
                    style={{
                      width: `${Math.round(
                        (life.godhood.faith /
                          Math.max(1, life.godhood.faith + life.godhood.dread)) *
                          100
                      )}%`,
                    }}
                  />
                  <div
                    className="h-full bg-gradient-to-r from-rose-600 to-purple-700 transition-all"
                    style={{
                      width: `${Math.round(
                        (life.godhood.dread /
                          Math.max(1, life.godhood.faith + life.godhood.dread)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* DYNAMIC POPULARITY BAR (HIGH-POSITION & PUBLIC FIGURES ONLY) */}
          {life && popularityVisible && (
            <div
              className={`mt-2 rounded-2xl border px-3 py-1.5 ${
                isMutantMode
                  ? 'border-amber-500/50 bg-amber-950/35'
                  : 'border-amber-300 bg-gradient-to-r from-amber-50 via-yellow-50/80 to-orange-50'
              }`}
              data-testid="header-popularity-bar"
            >
              <div className="flex items-center justify-between text-[10px] font-extrabold">
                <span
                  className={isMutantMode ? 'text-amber-200' : 'text-amber-900'}
                >
                  ★ {t('popularityBarLabel', lang)} ·{' '}
                  {l(getPopularityTierLabel(popularityScore), lang)}
                </span>
                <span
                  className={`font-mono-nums ${
                    isMutantMode ? 'text-amber-300' : 'text-amber-950'
                  }`}
                >
                  {popularityScore}%
                </span>
              </div>
              <div
                className={`mt-1 h-1.5 w-full overflow-hidden rounded-full ${
                  isMutantMode ? 'bg-zinc-900' : 'bg-amber-200/80'
                }`}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 transition-all duration-300"
                  style={{ width: `${Math.max(4, popularityScore)}%` }}
                />
              </div>
            </div>
          )}

          {/* GLOWING MUTANT POWER BAR (MUTANT MODE ONLY) */}
          {life && isMutantMode && life.mutant && (
            <div
              className="mt-2 rounded-2xl border border-purple-700/70 bg-gradient-to-r from-zinc-950 via-purple-950/70 to-rose-950/60 px-3 py-2 shadow-md shadow-purple-950/50"
              data-testid="mutant-power-bar"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[11px] font-black">
                    <span className="text-fuchsia-300 shrink-0">
                      {mutantAwakened ? t('powerBarLabel', lang) : t('mutantDormantBadge', lang)}:{' '}
                      <span className="text-white font-mono-nums">
                        {formatPowerNumber(mutantPower, lang)}
                      </span>
                    </span>
                    <span className="text-[10px] font-bold text-zinc-400 whitespace-nowrap">
                      {t('humanityThresholdLabel', lang)}: {formatPowerNumber(HUMANITY_POWER_THRESHOLD, lang)}
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-zinc-900">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        strongerThanHumanity
                          ? 'bg-gradient-to-r from-amber-400 via-rose-500 to-fuchsia-500'
                          : 'bg-gradient-to-r from-purple-600 via-fuchsia-500 to-rose-500'
                      }`}
                      style={{ width: `${Math.max(4, mutantPowerPct)}%` }}
                    />
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('mutant');
                  }}
                  data-testid="open-mutant-hub-btn"
                  className="shrink-0 flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-700 to-rose-600 px-2.5 py-1.5 text-[11px] font-black text-white shadow hover:brightness-110 active:scale-95 disabled:opacity-45"
                >
                  <ActionLogo name="mutantHub" size={18} />
                  <span>{t('actionMutantHub', lang)}</span>
                </button>
              </div>
              {strongerThanHumanity && (
                <div className="mt-1.5 flex items-center justify-between gap-2 pt-1.5 border-t border-rose-700/50">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 animate-pulse">
                    ★ {t('strongerThanHumanityBadge', lang)}
                  </span>
                  <button
                    type="button"
                    data-testid="header-destroy-humanity-btn"
                    onClick={() => {
                      if (!life || !getDestroyHumanityRequirements(life).unlocked) return;
                      setActiveDrawer(null);
                      setActiveBulletHell(createDestroyHumanityBulletHellRequest(mutantPower));
                    }}
                    className="rounded-lg bg-rose-600 px-2.5 py-1 text-[10px] font-black uppercase text-white hover:bg-rose-500"
                  >
                    {t('destroyHumanityBtn', lang)}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STATUS STRIP: FUGITIVE / WORLD CRISIS / HIGH STRESS */}
          {life &&
            life.alive &&
            (life.isFugitive || life.worldCrisis || (life.stress ?? 15) >= 50) && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {life.isFugitive && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2 py-0.5 text-[10px] font-black uppercase text-white shadow-xs">
                    {t('fugitiveBadge', lang)}
                  </span>
                )}
                {life.worldCrisis && WORLD_CRISES[life.worldCrisis.id] && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-black text-amber-950">
                    {t('worldCrisisBanner', lang)}:{' '}
                    {WORLD_CRISES[life.worldCrisis.id].title[lang]} ({life.worldCrisis.yearsLeft}y)
                  </span>
                )}
                {(life.stress ?? 15) >= 50 && (
                  <button
                    type="button"
                    onClick={() => setActiveDrawer('healthMind')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[10px] font-black ${
                      (life.stress ?? 15) >= 80
                        ? 'bg-rose-100 text-rose-800 border border-rose-300'
                        : 'bg-orange-100 text-orange-900 border border-orange-300'
                    }`}
                  >
                    {t('statStress', lang)}: {life.stress}%
                  </button>
                )}
              </div>
            )}

          {life && life.prisonYearsLeft > 0 && (
            <div className="mt-2 rounded-xl bg-slate-900 text-white px-3 py-1.5 text-xs font-bold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <ActionLogo name="prison" size={22} />
                {t('prisonBanner', lang)}
              </span>
              <span className="font-mono-nums text-amber-300">
                {life.prisonYearsLeft} {t('yearsLeft', lang)}
              </span>
            </div>
          )}
        </header>

        {/* LIVE WORLD NEWS TICKER */}
        <WorldNewsTicker
          life={life}
          lang={lang}
          isMutantMode={isMutantMode}
          uiTheme={activeTheme}
        />

        {/* TOAST NOTIFICATION */}
        {toastMsg && !actionPopup && (
          <div
            className={`pointer-events-none absolute left-4 right-4 z-30 flex justify-center ${
              isBitlife ? 'top-36' : 'top-32'
            }`}
          >
            <div
              className={`rounded-2xl px-4 py-2 text-xs font-semibold shadow-lg text-center max-w-[380px] ${
                isMutantMode
                  ? 'bg-purple-950/95 border border-purple-500/60 text-white'
                  : 'bg-slate-900/95 text-white'
              }`}
            >
              {l(toastMsg, lang)}
            </div>
          </div>
        )}

        {/* YEAR-BY-YEAR CHRONOLOGICAL LIFE FEED */}
        <main
          className={`flex-1 overflow-y-auto px-3.5 py-3 space-y-3 life-scroll ${
            isBitlife ? 'bg-white px-4' : ''
          }`}
        >
          {!life || groupedLogs.length === 0 ? (
            <div className="h-full flex items-center justify-center text-center text-xs text-slate-400">
              {t('emptyFeed', lang)}
            </div>
          ) : (
            groupedLogs.map((group) => (
              <section
                key={group.age}
                className={
                  isGodMode
                    ? 'rounded-2xl border p-3.5 shadow-2xs space-y-2 bg-[#111022]/95 border-amber-400/35'
                    : isMutantMode
                    ? 'rounded-2xl border p-3.5 shadow-2xs space-y-2 bg-zinc-900/90 border-purple-900/60'
                    : isEditorial || isMidnight || isBento || isPink
                    ? 'space-y-2'
                    : isBitlife
                    ? 'space-y-1.5 pb-1'
                    : 'rounded-2xl border p-3.5 shadow-2xs space-y-2 bg-white border-slate-200/80'
                }
              >
                <div
                  className={`flex items-center justify-between ${
                    isBitlife
                      ? 'pb-0.5'
                      : isEditorial || isMidnight || isBento || isPink
                      ? 'px-0.5 pb-0.5'
                      : isGodMode
                      ? 'border-b pb-1.5 border-amber-400/25'
                      : isMutantMode
                      ? 'border-b pb-1.5 border-purple-900/50'
                      : 'border-b pb-1.5 border-slate-100'
                  }`}
                >
                  <h2
                    className={`font-extrabold ${
                      isGodMode
                        ? 'text-xs text-amber-300'
                        : isMutantMode
                        ? 'text-xs text-fuchsia-400'
                        : isBitlife
                        ? 'text-[14px] text-[#163A5F]'
                        : isMidnight
                        ? 'text-xs text-cyan-300'
                        : isEditorial
                        ? 'text-xs text-stone-800'
                        : isBento
                        ? 'text-xs text-slate-800'
                        : isPink
                        ? 'text-xs text-[#831843]'
                        : 'text-xs text-emerald-700'
                    }`}
                  >
                    {isBitlife
                      ? `${t('bitlifeAgePrefix', lang)} ${group.age} ${
                          group.age === 1
                            ? t('bitlifeYearSingular', lang)
                            : t('bitlifeYearsSuffix', lang)
                        }`
                      : `${t('yearHeading', lang)} ${group.age}`}
                  </h2>
                  {!isBitlife && (
                    <span
                      className={`text-[11px] font-medium ${
                        darkChrome ? 'text-slate-400' : isPink ? 'text-pink-500/85' : 'text-slate-400'
                      }`}
                    >
                      {group.entries.length}{' '}
                      {lang === 'vi' ? 'sự kiện' : group.entries.length === 1 ? 'entry' : 'entries'}
                    </span>
                  )}
                </div>
                <div className={isBitlife ? 'space-y-1.5' : 'space-y-2'}>
                  {group.entries.map((entry) => {
                    const toneCls = isGodMode
                      ? entry.tone === 'positive'
                        ? 'text-amber-100 bg-amber-950/35 border-amber-400/40'
                        : entry.tone === 'negative'
                        ? 'text-rose-200 bg-rose-950/45 border-rose-600/50'
                        : entry.tone === 'milestone'
                        ? 'text-amber-100 bg-indigo-950/60 border-amber-400/55 font-semibold'
                        : 'text-indigo-100 bg-[#09090f]/80 border-indigo-500/25'
                      : isMutantMode
                      ? entry.tone === 'positive'
                        ? 'text-emerald-200 bg-emerald-950/45 border-emerald-800/60'
                        : entry.tone === 'negative'
                        ? 'text-rose-200 bg-rose-950/45 border-rose-800/60'
                        : entry.tone === 'milestone'
                        ? 'text-fuchsia-100 bg-purple-950/60 border-purple-700/70 font-semibold'
                        : entry.tone === 'crime'
                        ? 'text-amber-100 bg-rose-950/65 border-rose-600/70'
                        : 'text-zinc-200 bg-zinc-950/70 border-zinc-800'
                      : isMidnight
                      ? entry.tone === 'positive'
                        ? 'text-emerald-200 bg-[#112224] border-emerald-700/50'
                        : entry.tone === 'negative'
                        ? 'text-rose-200 bg-[#23141C] border-rose-700/50'
                        : entry.tone === 'milestone'
                        ? 'text-cyan-100 bg-[#122036] border-cyan-600/50 font-semibold'
                        : entry.tone === 'crime'
                        ? 'text-amber-100 bg-[#261B12] border-amber-600/50'
                        : 'text-slate-200 bg-[#131C2E] border-slate-700/60'
                      : isEditorial
                      ? entry.tone === 'positive'
                        ? 'text-emerald-950 bg-white border-emerald-200/90 shadow-2xs'
                        : entry.tone === 'negative'
                        ? 'text-rose-950 bg-white border-rose-200/90 shadow-2xs'
                        : entry.tone === 'milestone'
                        ? 'text-stone-900 bg-white border-sky-200/90 font-semibold shadow-2xs'
                        : entry.tone === 'crime'
                        ? 'text-amber-950 bg-white border-amber-200/90 shadow-2xs'
                        : 'text-stone-700 bg-white border-stone-200/80 shadow-2xs'
                      : isBento
                      ? entry.tone === 'positive'
                        ? 'text-emerald-950 bg-white border-emerald-300 shadow-xs'
                        : entry.tone === 'negative'
                        ? 'text-rose-950 bg-white border-rose-300 shadow-xs'
                        : entry.tone === 'milestone'
                        ? 'text-slate-900 bg-white border-sky-300 font-semibold shadow-xs'
                        : entry.tone === 'crime'
                        ? 'text-amber-950 bg-white border-amber-300 shadow-xs'
                        : 'text-slate-700 bg-white border-slate-300/90 shadow-xs'
                      : isPink
                      ? entry.tone === 'positive'
                        ? 'text-emerald-950 bg-white border-emerald-200 shadow-xs'
                        : entry.tone === 'negative'
                        ? 'text-rose-950 bg-white border-rose-300 shadow-xs'
                        : entry.tone === 'milestone'
                        ? 'text-[#500724] bg-white border-pink-300 font-semibold shadow-xs'
                        : entry.tone === 'crime'
                        ? 'text-amber-950 bg-white border-amber-300 shadow-xs'
                        : 'text-slate-700 bg-white border-pink-200/90 shadow-xs'
                      : isBitlife
                      ? entry.tone === 'positive'
                        ? 'text-emerald-800'
                        : entry.tone === 'negative'
                        ? 'text-rose-700'
                        : entry.tone === 'milestone'
                        ? 'text-[#163A5F] font-semibold'
                        : entry.tone === 'crime'
                        ? 'text-amber-800'
                        : 'text-slate-700'
                      : entry.tone === 'positive'
                      ? 'text-emerald-900 bg-emerald-50/70 border-emerald-200/70'
                      : entry.tone === 'negative'
                      ? 'text-rose-900 bg-rose-50/70 border-rose-200/70'
                      : entry.tone === 'milestone'
                      ? 'text-blue-950 bg-blue-50/80 border-blue-200/80 font-semibold'
                      : entry.tone === 'crime'
                      ? 'text-slate-900 bg-amber-50/80 border-amber-200'
                      : 'text-slate-700 bg-slate-50/70 border-slate-100';

                    if (entry.expenseBreakdown) {
                      const b = entry.expenseBreakdown;
                      return (
                        <div
                          key={entry.id}
                          data-testid="annual-expense-card"
                          className={`rounded-2xl border p-3 space-y-2 ${
                            isMutantMode
                              ? 'bg-zinc-950/85 border-purple-800/70 text-zinc-100'
                              : isMidnight
                              ? 'bg-[#131C2E] border-slate-700/70 text-slate-100'
                              : isPink
                              ? 'bg-white border-pink-200 text-slate-800 shadow-xs'
                              : 'bg-slate-50/95 border-slate-200 text-slate-800'
                          }`}
                        >
                          <div
                            className={`flex items-center justify-between gap-2 pb-1.5 border-b ${
                              isMutantMode
                                ? 'border-purple-900/50'
                                : isMidnight
                                ? 'border-slate-700/70'
                                : isPink
                                ? 'border-pink-100'
                                : 'border-slate-200/70'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <ActionLogo name={b.housingSituation === 'homeless' ? 'homeless' : 'groceries'} size={24} />
                              <span className="text-xs font-extrabold truncate">
                                {t('expenseCardTitle', lang)}
                              </span>
                            </div>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                                b.housingSituation === 'homeless'
                                  ? 'bg-rose-600 text-white'
                                  : isMutantMode
                                  ? 'bg-purple-950 text-purple-200 border border-purple-700/60'
                                  : isMidnight
                                  ? 'bg-slate-800 text-slate-200 border border-slate-700'
                                  : isPink
                                  ? 'bg-pink-50 text-pink-800 border border-pink-200'
                                  : 'bg-white text-slate-600 border border-slate-200'
                              }`}
                            >
                              {l(b.housingLabel, lang)}
                            </span>
                          </div>

                          <div className="space-y-1 text-[12px]">
                            <div className="flex items-center justify-between gap-2">
                              <span className={isMutantMode ? 'text-zinc-300' : isMidnight ? 'text-slate-300' : 'text-slate-600'}>
                                {t('expenseNetIncome', lang)}
                                {b.grossIncomeUsd > 0 && (
                                  <span className="ml-1 text-[10px] opacity-75">
                                    ({t('expenseGrossNote', lang)} {formatCurrency(b.grossIncomeUsd, currency, lang)} · -{b.effectiveTaxRatePct}% {t('expenseTaxNote', lang)})
                                  </span>
                                )}
                              </span>
                              <span className="font-extrabold font-mono-nums text-emerald-500 shrink-0">
                                +{formatCurrency(b.netIncomeUsd, currency, lang)}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <span className={isMutantMode ? 'text-zinc-300' : isMidnight ? 'text-slate-300' : 'text-slate-600'}>
                                {t('expenseHousingRent', lang)}
                                {b.rentCoveredByParents && (
                                  <span className="ml-1.5 text-[10px] font-bold text-emerald-500">
                                    ({t('rentCoveredByParentsBadge', lang)})
                                  </span>
                                )}
                              </span>
                              <span className="font-bold font-mono-nums text-rose-500 shrink-0">
                                -{formatCurrency(b.housingRentUsd, currency, lang)}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <span className={isMutantMode ? 'text-zinc-300' : isMidnight ? 'text-slate-300' : 'text-slate-600'}>
                                {t('expenseGroceries', lang)}
                                {b.gymActive && (
                                  <span className="ml-1.5 inline-block px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9px] font-extrabold">
                                    {t('expenseGymProteinTag', lang)}
                                  </span>
                                )}
                              </span>
                              <span className="font-bold font-mono-nums text-rose-500 shrink-0">
                                -{formatCurrency(b.groceriesUsd, currency, lang)}
                              </span>
                            </div>

                            {b.gymMembershipUsd > 0 && (
                              <div className="flex items-center justify-between gap-2">
                                <span className={isMutantMode ? 'text-zinc-300' : isMidnight ? 'text-slate-300' : 'text-slate-600'}>
                                  {t('expenseGymFee', lang)}
                                </span>
                                <span className="font-bold font-mono-nums text-rose-500 shrink-0">
                                  -{formatCurrency(b.gymMembershipUsd, currency, lang)}
                                </span>
                              </div>
                            )}

                            <div className="flex items-center justify-between gap-2">
                              <span className={isMutantMode ? 'text-zinc-300' : isMidnight ? 'text-slate-300' : 'text-slate-600'}>
                                {t('expenseInternet4g', lang)}
                              </span>
                              <span className="font-bold font-mono-nums text-rose-500 shrink-0">
                                -{formatCurrency(b.internet4gUsd, currency, lang)}
                              </span>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                              <span className={isMutantMode ? 'text-zinc-300' : isMidnight ? 'text-slate-300' : 'text-slate-600'}>
                                {b.transportMode === 'car_gas'
                                  ? t('expenseCarGas', lang)
                                  : t('expensePublicTransit', lang)}
                              </span>
                              <span className="font-bold font-mono-nums text-rose-500 shrink-0">
                                -{formatCurrency(b.transportUsd, currency, lang)}
                              </span>
                            </div>

                            {b.otherUpkeepUsd > 0 && (
                              <div className="flex items-center justify-between gap-2">
                                <span className={isMutantMode ? 'text-zinc-300' : isMidnight ? 'text-slate-300' : 'text-slate-600'}>
                                  {t('expenseOtherUpkeep', lang)}
                                </span>
                                <span className="font-bold font-mono-nums text-rose-500 shrink-0">
                                  -{formatCurrency(b.otherUpkeepUsd, currency, lang)}
                                </span>
                              </div>
                            )}
                          </div>

                          <div
                            className={`flex items-center justify-between pt-1.5 border-t text-xs font-extrabold ${
                              isMutantMode
                                ? 'border-purple-900/60'
                                : isMidnight
                                ? 'border-slate-700/70'
                                : isPink
                                ? 'border-pink-100'
                                : 'border-slate-200'
                            }`}
                          >
                            <span>
                              {t('expenseTotalLabel', lang)}:{' '}
                              <span className="font-mono-nums text-rose-500">
                                -{formatCurrency(b.totalExpensesUsd, currency, lang)}
                              </span>
                            </span>
                            <span
                              title={formatCurrencyExact(b.netSavingsUsd, currency)}
                              className={`font-mono-nums ${
                                b.netSavingsUsd >= 0 ? 'text-emerald-500' : 'text-rose-500'
                              }`}
                            >
                              {t('expenseNetSavings', lang)}:{' '}
                              {b.netSavingsUsd >= 0 ? '+' : ''}
                              {formatCurrency(b.netSavingsUsd, currency, lang)}
                            </span>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={entry.id}
                        className={
                          isBitlife
                            ? `text-[13px] leading-relaxed flex items-start gap-2 py-0.5 ${toneCls}`
                            : `text-[13px] leading-relaxed border px-3 py-2 flex items-center gap-2.5 ${
                                isBento || isPink ? 'rounded-2xl' : 'rounded-xl'
                              } ${toneCls}`
                        }
                      >
                        {entry.icon && !isBitlife && (
                          <span
                            className={`shrink-0 ${
                              isBento
                                ? 'rounded-full bg-slate-100 p-0.5 border border-slate-200'
                                : isPink
                                ? 'rounded-full bg-pink-50 p-0.5 border border-pink-200'
                                : ''
                            }`}
                          >
                            <ActionLogo name={entry.icon} size={26} />
                          </span>
                        )}
                        <p className="flex-1 min-w-0">
                          {formatLocalizedEventText(entry.text, lang, currency)}
                          {typeof entry.amountUsd === 'number' && (
                            <span
                              title={formatCurrencyExact(
                                entry.amountUsd,
                                lang === 'vi' || currency === 'VND' ? 'VND' : 'USD'
                              )}
                              className={`ml-1.5 inline-block font-extrabold font-mono-nums ${
                                entry.amountUsd >= 0
                                  ? darkChrome
                                    ? 'text-emerald-400'
                                    : 'text-emerald-700'
                                  : darkChrome
                                  ? 'text-rose-400'
                                  : 'text-rose-700'
                              }`}
                            >
                              {entry.amountUsd > 0 ? '+' : ''}
                              {formatEventCurrency(entry.amountUsd, lang, currency)}
                            </span>
                          )}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
          <div ref={feedEndRef} />
        </main>

        {/* FLOATING STAT DELTA PILLS */}
        {statPills.length > 0 && !actionPopup && (
          <div className="pointer-events-none absolute bottom-44 left-0 right-0 z-30 flex flex-wrap justify-center gap-1.5 px-4">
            {statPills.map((pill) => {
              const isPos =
                pill.stat === 'threat' || pill.stat === 'stress'
                  ? pill.delta < 0
                  : pill.delta > 0;
              const statLabel =
                pill.stat === 'cash'
                  ? formatEventCurrency(pill.delta, lang, currency)
                  : pill.stat === 'power'
                  ? `${t('powerBarLabel', lang)} ${pill.delta > 0 ? '+' : ''}${formatPowerNumber(
                      Math.abs(pill.delta),
                      lang
                    )}`
                  : pill.stat === 'threat'
                  ? `${t('globalThreatLabel', lang)} ${pill.delta > 0 ? '+' : ''}${pill.delta}%`
                  : `${
                      pill.stat === 'happiness'
                        ? t('statHappiness', lang)
                        : pill.stat === 'health'
                        ? t('statHealth', lang)
                        : pill.stat === 'smarts'
                        ? t('statSmarts', lang)
                        : pill.stat === 'sanity'
                        ? t('statSanity', lang)
                        : pill.stat === 'stress'
                        ? t('statStress', lang)
                        : pill.stat === 'karma'
                        ? t('statKarma', lang)
                        : t('statLooks', lang)
                    } ${pill.delta > 0 ? '+' : ''}${pill.delta}`;
              return (
                <span
                  key={pill.id}
                  className={`animate-stat-delta rounded-full px-3 py-1 text-xs font-extrabold shadow-md ${
                    isPos
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  {pill.stat === 'cash' && pill.delta > 0 ? `+${statLabel}` : statLabel}
                </span>
              );
            })}
          </div>
        )}

        {/* DEAD LIFE QUICK ACTION BANNER */}
        {life && !life.alive && !tombstone && !showCreator && (
          <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between gap-2 shrink-0">
            <span className="text-xs font-semibold truncate">
              {t('restInPeace', lang)} · {t('ageLabel', lang)} {life.age}
            </span>
            <button
              type="button"
              onClick={() => setShowCreator(true)}
              className="px-3 py-1.5 rounded-xl bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-400 shrink-0"
            >
              {t('startNewLifeBtn', lang)}
            </button>
          </div>
        )}

        {/* ACTION DOCK + CENTER HERO + AGE / GOD TIME-SKIP BUTTONS */}
        <div
          className={`shrink-0 transition-colors ${
            isGodMode
              ? 'border-t px-2 pt-2.5 pb-2 bg-[#09090f] border-amber-400/45'
              : isMutantMode
              ? 'border-t px-2 pt-3 pb-2 bg-zinc-950 border-purple-800/70'
              : isEditorial
              ? 'px-2.5 pt-2.5 pb-2.5 bg-[#FAF9F6]'
              : isMidnight
              ? 'border-t border-slate-800/90 bg-[#0C1220] px-2.5 pt-2 pb-3.5'
              : isBento
              ? 'pt-2 bg-[#E8EFF6]'
              : isPink
              ? 'pt-2 bg-[#FFF7FA]'
              : isBitlife
              ? 'pt-2 bg-white'
              : 'border-t px-2 pt-3 pb-2 bg-white border-slate-200'
          }`}
        >
          {isGodMode && life?.godhood ? (
            <div className="space-y-2" data-testid="godhood-bottom-dock">
              <div className="flex items-center justify-between gap-1">
                <DockButton
                  icon="divineCreation"
                  label={t('actionDivineCreation', lang)}
                  dark
                  disabled={!life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('divineCreation');
                  }}
                />
                <DockButton
                  icon="pantheon"
                  label={t('actionPantheon', lang)}
                  dark
                  disabled={!life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('pantheon');
                  }}
                />
                <div className="flex items-center gap-1 px-1">
                  <button
                    type="button"
                    data-testid="god-skip-1y"
                    onClick={() => handleAdvanceGodYears(1)}
                    className="rounded-xl border border-amber-400/60 bg-amber-500/20 px-2 py-2.5 text-[10px] font-black text-amber-200 hover:bg-amber-500/35 active:scale-95"
                  >
                    {t('godTimeSkip1', lang)}
                  </button>
                  <button
                    type="button"
                    data-testid="god-skip-10y"
                    onClick={() => handleAdvanceGodYears(10)}
                    className="rounded-xl border border-amber-400 bg-gradient-to-b from-amber-400 to-yellow-500 px-2.5 py-2.5 text-[10px] font-black text-slate-950 shadow-md hover:brightness-110 active:scale-95"
                  >
                    {t('godTimeSkip10', lang)}
                  </button>
                  <button
                    type="button"
                    data-testid="god-skip-100y"
                    onClick={() => handleAdvanceGodYears(100)}
                    className="rounded-xl border border-amber-400/70 bg-amber-500/25 px-2 py-2.5 text-[10px] font-black text-amber-100 hover:bg-amber-500/40 active:scale-95"
                  >
                    {t('godTimeSkip100', lang)}
                  </button>
                </div>
                <DockButton
                  icon="cosmicLeviathan"
                  label={t('actionCosmicWar', lang)}
                  dark
                  disabled={!life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    const tier = Math.min(3, (life.godhood?.leviathansDefeated ?? 0) + 1);
                    setActiveBulletHell(createOuterVoidLeviathanRequest(tier));
                  }}
                />
                <DockButton
                  icon="eternalSlumber"
                  label={t('actionSlumber', lang)}
                  dark
                  disabled={!life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    applyActionResult(enterEternalSlumber(life));
                  }}
                />
              </div>
            </div>
          ) : (
            <>
              {/* In Midnight Dark, 2x2 stat grid sits cleanly above the floating capsule dock */}
              {life && isMidnight && (
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mb-3.5 px-1">
                  <StatBar
                    label={t('statHappiness', lang)}
                    value={life.stats.happiness}
                    colorClass="bg-amber-400"
                    dark
                    uiTheme={isCustomMode ? undefined : activeTheme}
                  />
                  <StatBar
                    label={t('statSmarts', lang)}
                    value={life.stats.smarts}
                    colorClass="bg-sky-400"
                    dark
                    uiTheme={isCustomMode ? undefined : activeTheme}
                  />
                  <StatBar
                    label={t('statHealth', lang)}
                    value={life.stats.health}
                    colorClass={life.stats.health <= 30 ? 'bg-rose-500' : 'bg-emerald-400'}
                    dark
                    uiTheme={isCustomMode ? undefined : activeTheme}
                  />
                  <StatBar
                    label={t('statLooks', lang)}
                    value={life.stats.looks}
                    colorClass="bg-pink-400"
                    dark
                    uiTheme={isCustomMode ? undefined : activeTheme}
                  />
                  {life.isMutant && (
                    <StatBar
                      label={t('statSanity', lang)}
                      value={life.sanity}
                      colorClass={life.isInsane || life.sanity <= 25 ? 'bg-red-600' : 'bg-purple-500'}
                      dark
                      uiTheme={isCustomMode ? undefined : activeTheme}
                    />
                  )}
                </div>
              )}

              {/* Center Hero + Age Row + 6 Custom Action Logo Buttons */}
              <div
                className={`relative flex items-center justify-between gap-0.5 ${
                  isEditorial
                    ? 'rounded-2xl border border-stone-200/90 bg-white px-1.5 py-1.5 shadow-sm mb-3.5'
                    : isMidnight
                    ? 'rounded-2xl border border-slate-700/70 bg-[#131C2E] px-1.5 py-1.5 shadow-lg'
                    : isBento
                    ? 'bg-[#284552] border-t border-[#1A2F38] px-1.5 py-1.5'
                    : isPink
                    ? 'bg-[#831843] border-t border-[#500724] px-1.5 py-1.5'
                    : isBitlife
                    ? 'bg-[#265878] border-t border-[#1B425B] px-1.5 py-1.5'
                    : 'mb-3.5 py-1'
                }`}
              >
                <DockButton
                  icon={life && life.prisonYearsLeft > 0 ? 'prison' : 'occupation'}
                  label={
                    life && life.prisonYearsLeft > 0
                      ? t('actionPrison', lang)
                      : t('actionOccupation', lang)
                  }
                  dark={isMutantMode || isMidnight || isBento || isBitlife || isPink}
                  uiTheme={isCustomMode ? undefined : activeTheme}
                  disabled={!life || !life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('occupation');
                  }}
                />
                <DockButton
                  icon="education"
                  label={t('actionEducation', lang)}
                  dark={isMutantMode || isMidnight || isBento || isBitlife || isPink}
                  uiTheme={isCustomMode ? undefined : activeTheme}
                  disabled={!life || !life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('education');
                  }}
                />
                <DockButton
                  icon="relationships"
                  label={t('actionRelationships', lang)}
                  dark={isMutantMode || isMidnight || isBento || isBitlife || isPink}
                  uiTheme={isCustomMode ? undefined : activeTheme}
                  disabled={!life || !life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('relationships');
                  }}
                />

                {/* CENTER HERO + AGE BUTTON (vertically centered in the bar, slightly bigger than the bar across all UIs) */}
                <button
                  type="button"
                  disabled={!life || !life.alive}
                  onClick={handleAgeUp}
                  aria-label={t('actionAgeUp', lang)}
                  data-testid="age-up-btn"
                  className={`relative z-10 -my-2.5 mx-0.5 flex flex-col items-center justify-center text-white active:scale-95 transition-all disabled:opacity-45 shrink-0 ${
                    isMutantMode
                      ? 'w-[70px] h-[70px] rounded-full shadow-lg ring-4 bg-gradient-to-br from-purple-700 via-fuchsia-600 to-rose-600 shadow-rose-600/45 ring-zinc-950 hover:brightness-110'
                      : isBento
                      ? 'w-[70px] h-[70px] rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-600 border-b-4 border-emerald-800 shadow-lg ring-2 ring-white/85 hover:brightness-105'
                      : isPink
                      ? 'w-[70px] h-[70px] rounded-full bg-gradient-to-b from-pink-400 to-rose-500 border-b-4 border-rose-700 shadow-lg ring-3 ring-[#FFF7FA] hover:brightness-105'
                      : isBitlife
                      ? 'w-[72px] h-[72px] rounded-full bg-[#28B446] hover:bg-[#229E3C] ring-4 ring-white shadow-lg'
                      : isMidnight
                      ? 'w-[70px] h-[70px] rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 ring-4 ring-[#0C1220] shadow-lg shadow-emerald-500/30 hover:brightness-110'
                      : 'w-[70px] h-[70px] rounded-full bg-emerald-600 shadow-lg shadow-emerald-600/35 ring-4 ring-white hover:bg-emerald-500'
                  }`}
                >
                  <ActionLogo name="ageUp" size={isBitlife ? 38 : 36} />
                  <span className="text-[11px] font-extrabold leading-none mt-0.5 whitespace-nowrap">
                    {t('actionAgeUp', lang)}
                  </span>
                </button>

                <DockButton
                  icon="assets"
                  label={t('actionAssets', lang)}
                  dark={isMutantMode || isMidnight || isBento || isBitlife || isPink}
                  uiTheme={activeTheme}
                  disabled={!life || !life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('assets');
                  }}
                />
                <DockButton
                  icon="activities"
                  label={t('actionActivities', lang)}
                  dark={isMutantMode || isMidnight || isBento || isBitlife || isPink}
                  uiTheme={activeTheme}
                  disabled={!life || !life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('activities');
                  }}
                />
                <DockButton
                  icon="healthMind"
                  label={t('actionHealthMind', lang)}
                  dark={isMutantMode || isMidnight || isBento || isBitlife || isPink}
                  uiTheme={activeTheme}
                  disabled={!life || !life.alive}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveDrawer('healthMind');
                  }}
                />
              </div>

              {/* CORE STAT BARS (0 - 100%) + SANITY FOR MUTANTS */}
              {life && !isMidnight && (
                <div
                  className={
                    isBento
                      ? 'mx-2.5 mt-3 mb-2 rounded-2xl border border-slate-300 bg-white px-3 py-2 space-y-1.5 shadow-2xs'
                      : isPink
                      ? 'mx-2.5 mt-3 mb-2 rounded-2xl border border-pink-200 bg-white px-3 py-2 space-y-1.5 shadow-2xs'
                      : isBitlife
                      ? 'bg-white border-t border-slate-200 px-3 pt-3 pb-2 space-y-1.5'
                      : isEditorial
                      ? 'px-1.5 space-y-1.5'
                      : `grid gap-2 pt-2 border-t ${
                          isMutantMode
                            ? 'border-purple-900/60 grid-cols-5'
                            : 'border-slate-100 grid-cols-4'
                        }`
                  }
                >
                  <StatBar
                    label={t('statHappiness', lang)}
                    value={life.stats.happiness}
                    colorClass={
                      isPink
                        ? 'bg-pink-500'
                        : isBento || isBitlife
                        ? 'bg-[#28B446]'
                        : 'bg-amber-400'
                    }
                    dark={isMutantMode}
                    uiTheme={activeTheme}
                    statKind="happiness"
                  />
                  <StatBar
                    label={t('statHealth', lang)}
                    value={life.stats.health}
                    colorClass={
                      isPink
                        ? life.stats.health <= 30
                          ? 'bg-red-600'
                          : 'bg-rose-500'
                        : isBento || isBitlife
                        ? life.stats.health <= 30
                          ? 'bg-rose-500'
                          : 'bg-[#28B446]'
                        : life.stats.health <= 30
                        ? 'bg-rose-500'
                        : 'bg-emerald-500'
                    }
                    dark={isMutantMode}
                    uiTheme={activeTheme}
                    statKind="health"
                  />
                  <StatBar
                    label={t('statSmarts', lang)}
                    value={life.stats.smarts}
                    colorClass={
                      isPink
                        ? 'bg-fuchsia-500'
                        : isBento || isBitlife
                        ? 'bg-[#28B446]'
                        : 'bg-blue-500'
                    }
                    dark={isMutantMode}
                    uiTheme={activeTheme}
                    statKind="smarts"
                  />
                  <StatBar
                    label={t('statLooks', lang)}
                    value={life.stats.looks}
                    colorClass={
                      isPink
                        ? 'bg-pink-400'
                        : isBento || isBitlife
                        ? 'bg-[#28B446]'
                        : 'bg-pink-500'
                    }
                    dark={isMutantMode}
                    uiTheme={activeTheme}
                    statKind="looks"
                  />
                  {life.isMutant && (
                    <StatBar
                      label={t('statSanity', lang)}
                      value={life.sanity}
                      colorClass={
                        life.isInsane || life.sanity <= 25
                          ? 'bg-red-600'
                          : 'bg-purple-500'
                      }
                      dark={isMutantMode}
                      uiTheme={activeTheme}
                      statKind="sanity"
                    />
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* MODALS & DRAWERS (Sequential Overlay Priority) */}
      {activeOverlay === 'creator' && (
        <CharacterCreatorModal
          lang={lang}
          canCancel={Boolean(life && life.alive)}
          targetSlotNumber={(creatorTargetSlot ?? save.activeSlotIndex) + 1}
          initialAdminUnlocked={Boolean(save.adminCreatorUnlocked)}
          onUnlockAdmin={() =>
            setSave((prev) =>
              prev.adminCreatorUnlocked ? prev : { ...prev, adminCreatorUnlocked: true }
            )
          }
          onCancel={() => {
            setCreatorTargetSlot(null);
            setShowCreator(false);
          }}
          onStart={handleStartNewLife}
          onOpenSaveSlots={() => {
            setShowCreator(false);
            setShowSaveSlots(true);
          }}
          onOpenRibbonGallery={() => {
            setShowCreator(false);
            setShowRibbonGallery(true);
          }}
        />
      )}

      {activeOverlay === 'saveSlots' && (
        <SaveSlotsModal
          slots={save.slots}
          activeSlotIndex={save.activeSlotIndex}
          lang={lang}
          currency={currency}
          onSelectSlot={handleSelectSaveSlot}
          onStartNewInSlot={handleStartNewInSlot}
          onDeleteSlot={handleDeleteSaveSlot}
          onClose={() => {
            setShowSaveSlots(false);
            if (!life) setShowCreator(true);
          }}
        />
      )}

      {activeOverlay === 'ribbonGallery' && (
        <RibbonGalleryModal
          unlockedRibbons={save.unlockedRibbons}
          lang={lang}
          onClose={() => {
            setShowRibbonGallery(false);
            if (!life) setShowCreator(true);
          }}
        />
      )}

      {activeOverlay === 'biography' && life && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          data-testid="biography-modal"
        >
          <div
            className={`w-full max-w-[440px] max-h-[88dvh] rounded-3xl shadow-2xl border flex flex-col overflow-hidden ${
              isMutantMode
                ? 'bg-zinc-950 border-purple-700 text-zinc-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div
              className={`flex items-center justify-between px-4 py-3 border-b shrink-0 ${
                isMutantMode ? 'border-purple-900/70' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <ActionLogo name="biographyChart" size={32} />
                <h2 className="text-sm font-extrabold truncate">
                  {t('biographyTitle', lang)}
                </h2>
              </div>
              <button
                type="button"
                data-testid="close-biography-btn"
                onClick={() => setShowBiography(false)}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-bold transition-colors ${
                  isMutantMode
                    ? 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t('closeBtn', lang)}
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 life-scroll">
              <LifeBiographyChart
                history={life.history ?? []}
                paragraphs={generateFormalBiography(life, lang, currency)}
                lang={lang}
                currency={currency}
                dark={isMutantMode}
              />
            </div>
          </div>
        </div>
      )}

      {activeOverlay === 'event' && (activeMultiStageEvent || activeEvent) && life && (
        <EventModal
          event={activeEvent}
          multiStageEvent={activeMultiStageEvent}
          life={life}
          age={life.age}
          lang={lang}
          currency={currency}
          onChoose={handleEventChoice}
          isShaking={hurtFeedbackActive}
        />
      )}

      {activeDrawer && life && (
        <ActionDrawer
          tab={activeDrawer}
          life={life}
          graveyard={save.graveyard}
          lang={lang}
          currency={currency}
          initialAssetsSubTab={assetsInitialTab}
          unlockedRibbonsCount={save.unlockedRibbons.length}
          onOpenRibbonGallery={() => {
            setActiveDrawer(null);
            setShowRibbonGallery(true);
          }}
          onClose={() => {
            setActiveDrawer(null);
            setAssetsInitialTab('owned');
          }}
          onApplyPartTime={(id) =>
            applyActionResult(applyForPartTimeGig(life, id), { showPopup: true })
          }
          onWorkSideGigShift={(id) =>
            applyActionResult(workSideGigShift(life, id), { showPopup: true })
          }
          onApplyCareer={(id) =>
            applyActionResult(applyForCareerTrack(life, id), {
              showPopup: true,
              defaultIcon: 'occupation',
            })
          }
          onJobAction={(act) =>
            applyActionResult(performJobAction(life, act), { showPopup: true })
          }
          onRequestPromotion={() =>
            applyActionResult(requestPromotion(life), {
              showPopup: true,
              defaultIcon: 'promote',
            })
          }
          onRetire={() => applyActionResult(retireCareer(life), { showPopup: true })}
          onQuitCareer={() => applyActionResult(quitCareer(life), { showPopup: true })}
          onEnlistMilitaryService={() =>
            applyActionResult(enlistMilitaryService(life), {
              showPopup: true,
              defaultIcon: 'enlist',
            })
          }
          onJoinUniformed={(branch) =>
            applyActionResult(joinUniformedCareer(life, branch), {
              showPopup: true,
              defaultIcon: branch === 'police' ? 'police' : 'military',
            })
          }
          onUniformedAction={(act) =>
            applyActionResult(performUniformedAction(life, act), { showPopup: true })
          }
          onUniformedPromote={() =>
            applyActionResult(requestUniformedPromotion(life), {
              showPopup: true,
              defaultIcon: 'rankInsignia',
            })
          }
          onLaunchCommandPuzzle={() => setShowCommandPuzzle(true)}
          onUniformedPowerAbuse={(opId) =>
            applyActionResult(performUniformedPowerAbuse(life, opId), {
              showPopup: true,
              defaultIcon: 'powerAbuse',
            })
          }
          onUniformedCleanseHeat={() =>
            applyActionResult(cleanseInspectionHeat(life), {
              showPopup: true,
              defaultIcon: 'coverTracks',
            })
          }
          onUniformedResign={() =>
            applyActionResult(resignUniformedCareer(life), {
              showPopup: true,
              defaultIcon: 'resign',
            })
          }
          onCeoUpdateComp={(patch) =>
            setSave((prev) =>
              prev.activeLife
                ? updateSlotInSave(
                    prev,
                    prev.activeSlotIndex,
                    ceoUpdateCompensation(prev.activeLife, patch)
                  )
                : prev
            )
          }
          onCeoHeadcount={(dir) =>
            applyActionResult(ceoAdjustHeadcount(life, dir), { showPopup: true })
          }
          onCeoStrategy={(act) =>
            applyActionResult(ceoRunStrategy(life, act), { showPopup: true })
          }
          onCeoAcquire={(id, mode) =>
            applyActionResult(ceoAcquireTarget(life, id, mode), { showPopup: true })
          }
          onCeoTakePublic={() =>
            applyActionResult(ceoTakePublic(life), {
              showPopup: true,
              defaultIcon: 'ipoBell',
            })
          }
          onCeoStockAction={(act) =>
            applyActionResult(ceoStockAction(life, act), { showPopup: true })
          }
          onCeoInjectCapital={(amountUsd) =>
            applyActionResult(ceoInjectPersonalCapital(life, amountUsd), {
              showPopup: true,
              defaultIcon: 'injectCapital',
            })
          }
          onCeoLaunchProduct={(input: LaunchProductInput) =>
            applyActionResult(ceoLaunchFlagshipProduct(life, input), {
              showPopup: true,
              defaultIcon: 'productLaunch',
            })
          }
          onCeoLaunchPortfolioProduct={(templateId: string) =>
            applyActionResult(ceoLaunchPortfolioProduct(life, templateId), {
              showPopup: true,
              defaultIcon: 'productPortfolio',
            })
          }
          onCeoUpdateProductControls={(productId, patch) =>
            applyActionResult(ceoUpdateProductControls(life, productId, patch), {
              showPopup: false,
            })
          }
          onCeoRetirePortfolioProduct={(productId: string) =>
            applyActionResult(ceoRetirePortfolioProduct(life, productId), {
              showPopup: true,
              defaultIcon: 'productPortfolio',
            })
          }
          onCeoSelectProductSupplier={(productId: string, supplierId: string) =>
            applyActionResult(ceoSelectProductSupplier(life, productId, supplierId), {
              showPopup: true,
              defaultIcon: 'supplierNetwork',
            })
          }
          onCeoAcquireFacility={(kind: FacilityKind, mode: 'buy' | 'lease') =>
            applyActionResult(ceoAcquireFacility(life, kind, mode), {
              showPopup: true,
              defaultIcon: 'facilitiesPayroll',
            })
          }
          onCeoUpgradeFacility={(facilityId: string) =>
            applyActionResult(ceoUpgradeFacility(life, facilityId), {
              showPopup: true,
              defaultIcon: 'facilitiesPayroll',
            })
          }
          onCeoSellOrCloseFacility={(facilityId: string) =>
            applyActionResult(ceoSellOrCloseFacility(life, facilityId), {
              showPopup: true,
              defaultIcon: 'facilitiesPayroll',
            })
          }
          onCeoRunMoraleActivity={(activityId: MoraleActivityId) =>
            applyActionResult(ceoRunMoraleActivity(life, activityId), {
              showPopup: true,
              defaultIcon: 'facilitiesPayroll',
            })
          }
          onCeoHireConsultant={() =>
            applyActionResult(ceoHireConsultant(life), {
              showPopup: true,
              defaultIcon: 'businessConsultant',
            })
          }
          onCeoRunFinancialAudit={() =>
            applyActionResult(ceoRunFinancialAudit(life), {
              showPopup: true,
              defaultIcon: 'corpCredibility',
            })
          }
          onCeoBorrowLoan={(amountUsd: number) =>
            applyActionResult(ceoBorrowCorporateLoan(life, amountUsd), {
              showPopup: true,
              defaultIcon: 'corporateLoanDebt',
            })
          }
          onCeoRepayLoan={(amountUsd: number) =>
            applyActionResult(ceoRepayCorporateLoan(life, amountUsd), {
              showPopup: true,
              defaultIcon: 'corporateLoanDebt',
            })
          }
          onCeoSellCompanyOutright={() => {
            const res = ceoSellCompanyOutright(life);
            if (!res.life.company) {
              setActiveDrawer(null);
            }
            applyActionResult(res, {
              showPopup: true,
              defaultIcon: 'buyoutCompany',
            });
          }}
          onPayBankruptcyDebt={(amountUsd: number) =>
            applyActionResult(payOffBankruptcyDebt(life, amountUsd), {
              showPopup: true,
              defaultIcon: 'corporateLoanDebt',
            })
          }
          onFoundStartup={(input: FoundStartupInput) =>
            applyActionResult(foundStartupCompany(life, input), {
              showPopup: true,
              defaultIcon: 'foundStartup',
            })
          }
          onBuyoutCompany={(listingId) =>
            applyActionResult(buyoutExistingCompany(life, listingId), {
              showPopup: true,
              defaultIcon: 'buyoutCompany',
            })
          }
          onPoliticsPolicy={(patch) =>
            setSave((prev) =>
              prev.activeLife
                ? updateSlotInSave(
                    prev,
                    prev.activeSlotIndex,
                    politicsUpdatePolicy(prev.activeLife, patch)
                  )
                : prev
            )
          }
          onPoliticsAction={(act) =>
            applyActionResult(politicsRunAction(life, act), { showPopup: true })
          }
          onDiplomacyAction={(targetCode: string, action: DiplomaticActionId) =>
            applyActionResult(politicsPerformDiplomacy(life, targetCode, action), {
              showPopup: true,
              defaultIcon: action === 'cyber_warfare' ? 'cyberWar' : action === 'sanctions' ? 'sanctions' : 'diplomacyMatrix',
            })
          }
          onEscalateDefcon={() =>
            applyActionResult(politicsEscalateDefcon(life), {
              showPopup: true,
              defaultIcon: 'defcon',
            })
          }
          onDeclareWar={(enemyCode) =>
            applyActionResult(politicsDeclareWar(life, enemyCode), {
              showPopup: true,
              defaultIcon: 'war',
            })
          }
          onNegotiatePeace={() =>
            applyActionResult(politicsNegotiatePeace(life), {
              showPopup: true,
              defaultIcon: 'peace',
            })
          }
          onJoinCabal={() =>
            applyActionResult(cabalJoinDirectorate(life), {
              showPopup: true,
              defaultIcon: 'cabal',
            })
          }
          onExecuteCabalDirective={(action: CabalActionId) =>
            applyActionResult(cabalExecuteDirective(life, action), {
              showPopup: true,
              defaultIcon: 'cabal',
            })
          }
          onBlackMarketAuction={(lotId, playerBidUsd, npcHighBidUsd) =>
            applyActionResult(
              blackMarketResolveAuction(life, lotId, playerBidUsd, npcHighBidUsd),
              { showPopup: true, defaultIcon: 'blackMarket' }
            )
          }
          onUseBlackmailDossier={() =>
            applyActionResult(blackMarketUseDossier(life), {
              showPopup: true,
              defaultIcon: 'blackmailDossier',
            })
          }
          onInjectMutagenSerum={(archetype: MutantArchetype) =>
            applyActionResult(blackMarketInjectSerum(life, archetype), {
              showPopup: true,
              defaultIcon: 'mutagenSerum',
            })
          }
          onSchoolAction={(act) =>
            applyActionResult(performSchoolAction(life, act), { showPopup: true })
          }
          onOpenStudyQuiz={(intensity) => {
            const questions = pickStudyQuizQuestions(life, intensity);
            setActiveStudyQuiz({ intensity, questions });
          }}
          onSwitchK12Tier={(tier: K12SchoolTier) =>
            applyActionResult(switchK12SchoolTierAction(life, tier), {
              showPopup: true,
              defaultIcon: tier === 'gifted' ? 'giftedSchool' : tier === 'boarding' ? 'boardingSchool' : 'education',
            })
          }
          onOpenHighSchoolExam={() => setActiveEduChallenge({ kind: 'hs_exam' })}
          onOpenOlympiad={(disciplineId: OlympiadDisciplineId) => {
            const ch = getNextOlympiadChallenge(life, disciplineId);
            if (!ch) return;
            setActiveEduChallenge({
              kind: 'olympiad',
              disciplineId,
              roundLevel: ch.roundLevel,
              question: ch.question,
            });
          }}
          onDeclareSecondaryMajor={(majorId: MajorId, kind: 'minor' | 'double') =>
            applyActionResult(declareSecondaryMajorAction(life, majorId, kind), {
              showPopup: true,
              defaultIcon: 'doubleMajor',
            })
          }
          onCampusActivity={(activity: CampusActivityId) =>
            applyActionResult(performCampusActivityAction(life, activity), {
              showPopup: true,
              defaultIcon:
                activity === 'campus_research'
                  ? 'campusResearch'
                  : activity === 'work_study'
                  ? 'workStudy'
                  : activity === 'cheat_exam'
                  ? 'cheatExam'
                  : 'education',
            })
          }
          onEnrollExchange={(code) =>
            applyActionResult(enrollSemesterExchangeAction(life, code), {
              showPopup: true,
              defaultIcon: 'studyExchange',
            })
          }
          onEnrollPostgrad={(programId: PostgradProgramId, paymentMode) =>
            applyActionResult(enrollInPostgradAction(life, programId, paymentMode), {
              showPopup: true,
              defaultIcon: 'postgrad',
            })
          }
          onOpenPhdDefense={() => setActiveEduChallenge({ kind: 'phd_defense' })}
          onOpenLanguageCert={(certId: LanguageCertId) =>
            setActiveEduChallenge({ kind: 'language_cert', certId })
          }
          onOpenLicenseExam={(licenseId: ProfessionalLicenseId) =>
            setActiveEduChallenge({ kind: 'license_exam', licenseId })
          }
          onAcademicResearch={(mode) =>
            applyActionResult(performAcademicResearchAction(life, mode), {
              showPopup: true,
              defaultIcon: 'publication',
            })
          }
          onRequestAlumniHelp={(contactId, favor) =>
            applyActionResult(requestAlumniHelpAction(life, contactId, favor), {
              showPopup: true,
              defaultIcon: 'alumniNetwork',
            })
          }
          onExtracurricular={(id) =>
            applyActionResult(performExtracurricular(life, id), {
              showPopup: true,
              defaultIcon: 'olympiad',
            })
          }
          onOpenEntranceExam={(code) => setExamCountry(code)}
          onDropOut={() => applyActionResult(dropOutSchool(life), { showPopup: true })}
          onEnrollUni={(major, mode, options) =>
            applyActionResult(enrollInUniversity(life, major, mode, options), {
              showPopup: true,
              defaultIcon: 'education',
            })
          }
          onPostGradVisa={(decision) =>
            applyActionResult(resolvePostGradVisa(life, decision), {
              showPopup: true,
              defaultIcon: 'studyAbroad',
            })
          }
          onPayLoan={() => applyActionResult(payStudentLoan(life), { showPopup: true })}
          onSocialAction={(personId, act) =>
            applyActionResult(interactWithPerson(life, personId, act), {
              showPopup: true,
              defaultIcon: 'relationships',
            })
          }
          onMeetNew={(kind) =>
            applyActionResult(meetNewPerson(life, kind), {
              showPopup: true,
              defaultIcon: 'relationships',
            })
          }
          onAdoptPet={(id) =>
            applyActionResult(adoptPet(life, id), {
              showPopup: true,
              defaultIcon: 'pet',
            })
          }
          onAskParentMoney={(parentId, amountUsd) =>
            applyActionResult(askParentForMoney(life, parentId, amountUsd), {
              showPopup: true,
              defaultIcon: 'askMoney',
            })
          }
          onAskParentRent={(parentId: string, tierId: RentalHousingTierId, years?: number) =>
            applyActionResult(askParentForRentMoney(life, parentId, tierId, years ?? 1), {
              showPopup: true,
              defaultIcon: 'askRent',
            })
          }
          onBuyAsset={(id) =>
            applyActionResult(buyAsset(life, id), {
              showPopup: true,
              defaultIcon: 'assets',
            })
          }
          onBorrowPersonalLoan={(amt) =>
            applyActionResult(borrowPersonalLoan(life, amt), {
              showPopup: true,
              defaultIcon: 'corporateLoanDebt',
            })
          }
          onRepayPersonalLoan={(amt) =>
            applyActionResult(repayPersonalLoan(life, amt), {
              showPopup: true,
              defaultIcon: 'corporateLoanDebt',
            })
          }
          onSellAsset={(uid) =>
            applyActionResult(sellAsset(life, uid), {
              showPopup: true,
              defaultIcon: 'sellProperty',
            })
          }
          onToggleHousing={(uid) =>
            applyActionResult(togglePropertyHousing(life, uid), {
              showPopup: true,
              defaultIcon: 'rentToggle',
            })
          }
          onRenovateAsset={(uid) =>
            applyActionResult(renovateProperty(life, uid), {
              showPopup: true,
              defaultIcon: 'renovate',
            })
          }
          onRentHousing={(tierId: RentalHousingTierId) =>
            applyActionResult(rentHousingTier(life, tierId), {
              showPopup: true,
              defaultIcon: 'rentApartment',
            })
          }
          onEndHousingLease={() =>
            applyActionResult(endHousingLease(life), {
              showPopup: true,
              defaultIcon: 'rentApartment',
            })
          }
          onLeaveParentsHome={() =>
            applyActionResult(leaveParentsHome(life), {
              showPopup: true,
              defaultIcon: 'rentApartment',
            })
          }
          onInvest={(id, amt) =>
            applyActionResult(investMoney(life, id, amt), {
              showPopup: true,
              defaultIcon: 'investments',
            })
          }
          onWithdrawInv={(id) =>
            applyActionResult(withdrawInvestment(life, id), {
              showPopup: true,
              defaultIcon: 'investments',
            })
          }
          onInsiderTrade={() =>
            applyActionResult(executeInsiderTrade(life), {
              showPopup: true,
              defaultIcon: 'insiderTrade',
            })
          }
          onActivity={(id) =>
            applyActionResult(performActivity(life, id), { showPopup: true })
          }
          onEmigrate={(countryCode) =>
            applyActionResult(emigrateToCountry(life, countryCode), {
              showPopup: true,
              defaultIcon: 'emigrate',
            })
          }
          onMutantAction={(act) =>
            applyActionResult(performMutantAction(life, act), {
              showPopup: true,
              defaultIcon: 'mutant',
            })
          }
          onDestroyWorld={() => {
            if (!life || !getDestroyHumanityRequirements(life).unlocked) return;
            setActiveDrawer(null);
            setActiveBulletHell(createDestroyHumanityBulletHellRequest(mutantPower));
          }}
          onMutantSoulConsume={(opId) =>
            applyActionResult(performSoulConsumption(life, opId), {
              showPopup: true,
              defaultIcon: 'soulOrb',
            })
          }
          onMutantDestroyCity={(cityId) => {
            const cityObj = DESTRUCTIBLE_CITIES.find((c) => c.id === cityId);
            if (!cityObj) return;
            setActiveDrawer(null);
            setActiveBulletHell(createCityBulletHellRequest(cityObj));
          }}
          onMutantEngageWave={(waveNumber) => {
            setActiveDrawer(null);
            const tier = Math.max(1, Math.min(4, waveNumber)) as BulletHellTierNumber;
            setActiveBulletHell(createBulletHellRequest(tier, 'wave'));
          }}
          onMutantAutoResolveWave={(tier: BulletHellTierNumber) => {
            applyFreshLifeAction(
              (curLife) => {
                const odds = computeBulletHellAutoResolveChance(curLife.mutant?.power ?? 0, tier);
                const won = Math.random() < odds;
                return resolveBulletHellOutcome(curLife, tier, won ? 'victory' : 'defeat', {
                  manualClear: false,
                });
              },
              {
                showPopup: (res) => !res.launchContainmentEscape,
                defaultIcon: (res) => res.icon ?? 'bulletHell',
                defaultTitle: (res) => res.title,
              },
              {
                afterApply: (res) => {
                  if (res.launchContainmentEscape && res.life.alive) {
                    setActiveDrawer(null);
                    setActiveMinigame({
                      kind: 'escape_grid',
                      mode: 'containment',
                      securityTier: 'containment',
                    });
                  }
                },
              }
            );
          }}
          onMutantSideGig={(gigId) =>
            applyActionResult(performMutantSideGig(life, gigId), { showPopup: true })
          }
          onMutantStartCombat={handleStartMutantCombat}
          onMutantAttemptBreakout={() => {
            setActiveDrawer(null);
            setActiveMinigame({
              kind: 'escape_grid',
              mode: 'containment',
              securityTier: 'containment',
            });
          }}
          onOpenCasino={() => {
            setActiveDrawer(null);
            setShowCasino(true);
          }}
          onSiphonTax={(mode) =>
            applyActionResult(siphonTaxFunds(life, mode), {
              showPopup: true,
              defaultIcon: 'siphonTax',
            })
          }
          onNepoRigJob={(trackId) =>
            applyActionResult(rigCareerFastTrack(life, trackId), {
              showPopup: true,
              defaultIcon: 'rubberStamp',
            })
          }
          onNepoBailOut={() =>
            applyActionResult(bailOutCrimes(life), {
              showPopup: true,
              defaultIcon: 'nepoCrown',
            })
          }
          onNepoCoverTracks={() =>
            applyActionResult(coverAuditTracks(life), {
              showPopup: true,
              defaultIcon: 'coverTracks',
            })
          }
          onJoinSyndicate={() =>
            applyActionResult(joinCrimeSyndicate(life), {
              showPopup: true,
              defaultIcon: 'syndicate',
            })
          }
          onSyndicateAction={(act) =>
            applyActionResult(performSyndicateAction(life, act), {
              showPopup: true,
              defaultIcon: 'syndicate',
            })
          }
          onLaunderDirtyCash={() =>
            applyActionResult(launderDirtyCash(life), {
              showPopup: true,
              defaultIcon: 'launder',
            })
          }
          onFameAction={(act) =>
            applyActionResult(performFameAction(life, act), {
              showPopup: true,
              defaultIcon: 'fameStar',
            })
          }
          onEnrollMartialDiscipline={(disciplineId: MartialDisciplineId) => {
            const res = enrollMartialDiscipline(life, disciplineId);
            const spec = getMartialDisciplineSpec(disciplineId);
            applyActionResult(
              {
                life: res.life,
                deltas: [],
                message: res.message,
                tone: res.tone,
                sound: res.sound,
              },
              {
                showPopup: true,
                defaultIcon: spec.icon,
              }
            );
          }}
          onTrainMartialDiscipline={(disciplineId: MartialDisciplineId) => {
            const res = trainMartialDiscipline(life, disciplineId);
            const spec = getMartialDisciplineSpec(disciplineId);
            applyActionResult(
              {
                life: res.life,
                deltas: [],
                message: res.message,
                tone: res.tone,
                sound: res.sound,
              },
              {
                showPopup: true,
                defaultIcon: spec.icon,
              }
            );
          }}
          onTrainMartialArts={() =>
            applyActionResult(trainMartialArts(life), {
              showPopup: true,
              defaultIcon: 'martialArts',
            })
          }
          onCompeteMartialArts={() => {
            const gate = getMartialTournamentGate(life, 'town');
            if (!gate.eligible) {
              if (gate.reason) flashToast(gate.reason);
              return;
            }
            setActiveDrawer(null);
            setPreTournamentCampBoost(null);
            setActiveMartialTournamentTier('town');
          }}
          onLongevityTherapy={() =>
            applyActionResult(applyLongevityBiohacking(life), {
              showPopup: true,
              defaultIcon: 'longevity',
            })
          }
          onInteractRival={(rivalId, act) =>
            applyActionResult(interactWithRival(life, rivalId, act), {
              showPopup: true,
              defaultIcon: 'rival',
            })
          }
          onPrisonAction={(action) =>
            applyActionResult(performPrisonAction(life, action), {
              showPopup: true,
              defaultIcon: 'prison',
            })
          }
          onLaunchPrisonEscape={() => {
            setActiveDrawer(null);
            setActiveMinigame({
              kind: 'escape_grid',
              mode: 'prison',
              securityTier: determineEscapeTier(life, 'prison'),
            });
          }}
          onExpungeRecord={() =>
            applyActionResult(expungeCriminalRecord(life), {
              showPopup: true,
              defaultIcon: 'expunge',
            })
          }
          onJoinIntelligence={() =>
            applyActionResult(joinIntelligenceAgency(life), {
              showPopup: true,
              defaultIcon: 'intelligence',
            })
          }
          onIntelligenceOp={(opId) =>
            applyActionResult(performIntelligenceOp(life, opId), {
              showPopup: true,
              defaultIcon: 'intelligence',
            })
          }
          onLaunchAgencyEspionage={() => {
            setActiveDrawer(null);
            setActiveMinigame({
              kind: 'vault_hack',
              context: 'agency_espionage',
              smarts: life.stats.smarts,
            });
          }}
          onPromoteIntelligence={() =>
            applyActionResult(promoteIntelligenceRank(life), {
              showPopup: true,
              defaultIcon: 'intelligence',
            })
          }
          onResignIntelligence={() =>
            applyActionResult(resignIntelligenceAgency(life), {
              showPopup: true,
              defaultIcon: 'intelligence',
            })
          }
          onParentingAction={(childId, action) =>
            applyActionResult(performParentingAction(life, childId, action), {
              showPopup: true,
              defaultIcon: 'tutor',
            })
          }
          onMarryWithPrenup={(partnerId, withPrenup) =>
            applyActionResult(marryPartnerWithPrenup(life, partnerId, withPrenup), {
              showPopup: true,
              defaultIcon: 'prenup',
            })
          }
          onDivorceSpouse={(spouseId) =>
            applyActionResult(executeDivorceWithSettlement(life, spouseId), {
              showPopup: true,
              defaultIcon: 'prenup',
            })
          }
          onUpdateWill={(will) =>
            applyActionResult(updateWillConfig(life, will), {
              showPopup: true,
              defaultIcon: 'willDoc',
            })
          }
          onDonatePhilanthropy={(causeId, amountUsd) =>
            applyActionResult(donatePhilanthropy(life, causeId, amountUsd), {
              showPopup: true,
              defaultIcon: 'philanthropy',
            })
          }
          onLobbying={(optionId) =>
            applyActionResult(performPoliticalLobbying(life, optionId), {
              showPopup: true,
              defaultIcon: 'lobbying',
            })
          }
          onBuildMegaproject={(projectId) =>
            applyActionResult(investMegaproject(life, projectId), {
              showPopup: true,
              defaultIcon: 'megaproject',
            })
          }
          onVisitHealthcareTier={(tier) =>
            applyActionResult(visitHealthcareTier(life, tier), {
              showPopup: true,
              defaultIcon: tier === 'vip_center' ? 'clinicVip' : tier === 'private_hospital' ? 'clinicPrivate' : 'clinicPublic',
            })
          }
          onTreatMedicalInjury={(injuryId) =>
            applyActionResult(treatMedicalInjury(life, injuryId), {
              showPopup: true,
              defaultIcon: 'emergencyRescue',
            })
          }
          onLaunchTickerRush={(context) => {
            setActiveDrawer(null);
            const stakeUsd = Math.max(1_000, Math.min(250_000, Math.round(life.cash * 0.25)));
            setActiveMinigame({ kind: 'ticker_rush', context, stakeUsd });
          }}
          onLaunchInsiderHack={() => {
            setActiveDrawer(null);
            setActiveMinigame({
              kind: 'vault_hack',
              context: 'insider_hack',
              smarts: life.stats.smarts,
            });
          }}
          onLaunchVaultHeist={() => {
            setActiveDrawer(null);
            setActiveMinigame({
              kind: 'vault_hack',
              context: 'syndicate_heist',
              smarts: life.stats.smarts,
            });
          }}
          onLaunchCommandReview={() => {
            setActiveDrawer(null);
            setActiveMinigame({ kind: 'diplomacy_tug', context: 'command_review' });
          }}
          onLaunchPeaceMinigame={() => {
            setActiveDrawer(null);
            setActiveMinigame({ kind: 'diplomacy_tug', context: 'peace_treaty' });
          }}
          onLaunchMnaMinigame={() => {
            setActiveDrawer(null);
            setActiveMinigame({ kind: 'diplomacy_tug', context: 'hostile_takeover' });
          }}
          onLaunchMartialTournament={() => {
            const gate = getMartialTournamentGate(life, 'town');
            if (!gate.eligible) {
              if (gate.reason) flashToast(gate.reason);
              return;
            }
            setActiveDrawer(null);
            setPreTournamentCampBoost(null);
            setActiveMartialTournamentTier('town');
          }}
          onMoveIntoOwnedHouse={(uid) =>
            applyActionResult(moveIntoOwnedHouse(life, uid), {
              showPopup: true,
              defaultIcon: 'rentToggle',
            })
          }
          onChargeDatingChannelFee={(nextLife) => {
            setSave((prev) => updateSlotInSave(prev, prev.activeSlotIndex, nextLife));
          }}
          onStartDating={(candidate: DatingCandidate) =>
            applyActionResult(startDatingCandidate(life, candidate), {
              showPopup: true,
              defaultIcon: 'findLove',
            })
          }
          onDatingAction={(partnerId: string, actionId: DatingActionId) =>
            applyActionResult(performDatingAction(life, partnerId, actionId), {
              showPopup: true,
              defaultIcon: 'relationships',
            })
          }
          onProposeMarriage={(partnerId: string, ringId: RingTierId) => {
            const res = proposeMarriage(life, partnerId, ringId);
            applyActionResult(res, {
              showPopup: !res.proposalAccepted,
              defaultIcon: 'ring',
            });
            if (res.proposalAccepted) {
              const partner = res.life.relationships.find((p) => p.id === partnerId) ?? null;
              if (partner) {
                setActiveDrawer(null);
                setWeddingPartner(partner);
              }
            }
          }}
          onToggleStayAtHome={(spouseId: string) =>
            applyActionResult(toggleSpouseStayAtHome(life, spouseId), {
              showPopup: true,
              defaultIcon: 'stayAtHome',
            })
          }
          onPromoteBestFriend={(personId: string) =>
            applyActionResult(promoteToBestFriend(life, personId), {
              showPopup: true,
              defaultIcon: 'bestFriend',
            })
          }
          onAttemptMurderNpc={(targetId: string, method: MurderMethodId) => {
            const res = attemptMurderNpc(life, targetId, method);
            applyActionResult(res, {
              showPopup: !res.life.pendingTrial,
              defaultIcon: 'murderAmbush',
            });
            if (res.life.pendingTrial) setActiveDrawer(null);
          }}
          onAttemptMurderStranger={(method: MurderMethodId) => {
            const res = attemptMurderStranger(life, method);
            applyActionResult(res, {
              showPopup: !res.life.pendingTrial,
              defaultIcon: 'murderAmbush',
            });
            if (res.life.pendingTrial) setActiveDrawer(null);
          }}
          onDownsizeResidence={() =>
            applyActionResult(downsizeResidence(life), {
              showPopup: true,
              defaultIcon: 'downsizeHome',
            })
          }
          onMentorHeir={(childId: string) =>
            applyActionResult(mentorChosenHeir(life, childId), {
              showPopup: true,
              defaultIcon: 'mentorHeir',
            })
          }
          onWriteMemoir={() =>
            applyActionResult(writeAndPublishMemoir(life), {
              showPopup: true,
              defaultIcon: 'publishMemoir',
            })
          }
          onEstablishFamilyTrust={() =>
            applyActionResult(establishFamilyTrust(life), {
              showPopup: true,
              defaultIcon: 'familyTrust',
            })
          }
          onRoyalDuty={(actionId: RoyalDutyActionId) =>
            applyActionResult(performRoyalDuty(life, actionId), {
              showPopup: true,
              defaultIcon: 'royalCrown',
            })
          }
          onJoinProAthlete={(disciplineId: AthleteDisciplineId) =>
            applyActionResult(joinProAthlete(life, disciplineId), {
              showPopup: true,
              defaultIcon: 'proAthlete',
            })
          }
          onAthleteAction={(actionId: AthleteActionId) =>
            applyActionResult(performAthleteAction(life, actionId), {
              showPopup: true,
              defaultIcon: 'proAthlete',
            })
          }
          onJoinSchoolSportClub={(sportId: ProSportId) =>
            applyActionResult(joinSchoolSportClub(life, sportId), {
              showPopup: true,
              defaultIcon: 'sportsTeam',
            })
          }
          onPracticeSchoolSportClub={() =>
            applyActionResult(practiceSchoolSportClub(life), {
              showPopup: true,
              defaultIcon: 'sportsTeam',
            })
          }
          onAttemptProTryout={(sportId: ProSportId) =>
            applyActionResult(attemptOpenProTryout(life, sportId), {
              showPopup: true,
              defaultIcon: 'proAthlete',
            })
          }
          onTrainProSkill={(skillId: string, intensity: 'normal' | 'intense') =>
            applyActionResult(trainProSkill(life, skillId, intensity), {
              showPopup: true,
              defaultIcon: 'proAthlete',
            })
          }
          onTreatProInjury={(mode: 'physical_therapy' | 'surgery' | 'rest' | 'play_through') =>
            applyActionResult(treatProInjury(life, mode), {
              showPopup: true,
              defaultIcon: 'proRehab',
            })
          }
          onRequestProTrade={() =>
            applyActionResult(requestProTrade(life), {
              showPopup: true,
              defaultIcon: 'scoutDraft',
            })
          }
          onNegotiateProContract={() =>
            applyActionResult(renewOrNegotiateContract(life, 're_sign'), {
              showPopup: true,
              defaultIcon: 'occupation',
            })
          }
          onTakeProPed={(pedType: 'stamina_booster' | 'anabolic_cycle') =>
            applyActionResult(takeProPed(life, pedType), {
              showPopup: true,
              defaultIcon: 'crime',
            })
          }
          onPlayLeagueMatch={() => {
            const req = createLeagueMatchMinigameRequest(life, false);
            if (req) {
              setActiveDrawer(null);
              setPendingSportMinigame(req);
            }
          }}
          onRetireProAthlete={(nextPath: 'clean' | 'coach' | 'analyst' | 'owner') => {
            const mapped =
              nextPath === 'clean'
                ? 'retire'
                : nextPath === 'owner'
                ? 'buy_franchise'
                : nextPath;
            const res = retireProAthlete(life, mapped);
            applyActionResult(res, {
              showPopup: !res.hallOfFame,
              defaultIcon: res.hallOfFame ? 'hallOfFame' : 'proAthlete',
            });
            if (res.hallOfFame) {
              setSave((prev) =>
                prev.unlockedRibbons.includes('hallOfFame')
                  ? prev
                  : { ...prev, unlockedRibbons: [...prev.unlockedRibbons, 'hallOfFame'] }
              );
              setActiveDrawer(null);
              setPendingHallOfFame(res.hallOfFame);
            }
          }}
          onCreateSocialAccount={(platformId: SocialPlatformId) =>
            applyActionResult(createSocialAccount(life, platformId), {
              showPopup: true,
              defaultIcon: 'socialMediaHub',
            })
          }
          onPostSocialContent={(
            platformId: SocialPlatformId,
            category: SocialContentCategory,
            opts?: { viralTrend?: boolean; collab?: boolean }
          ) =>
            applyActionResult(postSocialContent(life, platformId, category, opts ?? {}), {
              showPopup: true,
              defaultIcon: 'socialMediaHub',
            })
          }
          onBuySocialFollowers={(platformId: SocialPlatformId) =>
            applyActionResult(buySocialFollowers(life, platformId, 'small'), {
              showPopup: true,
              defaultIcon: 'socialMediaHub',
            })
          }
          onAppealSocialBan={(platformId: SocialPlatformId) =>
            applyActionResult(appealSocialBan(life, platformId), {
              showPopup: true,
              defaultIcon: 'socialMediaHub',
            })
          }
          onHandleSponsorOffer={(offerId: string, accept: boolean) =>
            applyActionResult(handleSponsorshipOffer(life, offerId, accept), {
              showPopup: true,
              defaultIcon: 'brandSponsorship',
            })
          }
          onBecomeOfficialInfluencer={() =>
            applyActionResult(becomeOfficialInfluencer(life), {
              showPopup: true,
              defaultIcon: 'verifiedCreator',
            })
          }
          onLaunchInfluencerMerch={() =>
            applyActionResult(launchInfluencerMerch(life), {
              showPopup: true,
              defaultIcon: 'brandSponsorship',
            })
          }
          onJoinCelebrity={(branch: CelebrityBranchId) =>
            applyActionResult(joinCelebrityCareer(life, branch), {
              showPopup: true,
              defaultIcon: 'fameStar',
            })
          }
          onCelebrityAction={(actionId: CelebrityActionId) =>
            applyActionResult(performCelebrityAction(life, actionId), {
              showPopup: true,
              defaultIcon: 'fameStar',
            })
          }
          onFamousCeoAction={(actionId: FamousCeoActionId) =>
            applyActionResult(performFamousCeoAction(life, actionId), {
              showPopup: true,
              defaultIcon: 'ceoKeynote',
            })
          }
          onLaunchMutantMinigame={(kind: MutantMinigameKind) => {
            setActiveDrawer(null);
            setActiveMutantMinigame(kind);
          }}
          onSeedHumanity={(target) =>
            applyActionResult(seedNewHumanity(life, target), {
              showPopup: true,
              defaultIcon: 'seedHumanity',
            })
          }
          onSetWorldLaw={(lawId: GodLawId) =>
            applyActionResult(setWorldLaw(life, lawId), {
              showPopup: true,
              defaultIcon: 'worldLawHarmony',
            })
          }
          onPerformGodAction={(action) =>
            applyActionResult(performGodAction(life, action), {
              showPopup: true,
              defaultIcon:
                action === 'miracle'
                  ? 'divineMiracle'
                  : action === 'cataclysm'
                  ? 'divineCataclysm'
                  : 'divineProphet',
            })
          }
          onBuildCosmicMegastructure={(id: MegastructureId) =>
            applyActionResult(constructMegastructure(life, id), {
              showPopup: true,
              defaultIcon: 'megastructureDyson',
            })
          }
          onLaunchLeviathanBattle={() => {
            setActiveDrawer(null);
            const tier = Math.min(3, (life.godhood?.leviathansDefeated ?? 0) + 1);
            setActiveBulletHell(createOuterVoidLeviathanRequest(tier));
          }}
          onEnterEternalSlumber={() => {
            setActiveDrawer(null);
            applyActionResult(enterEternalSlumber(life));
          }}
          onAnointChampion={(realmCode) =>
            applyActionResult(anointMortalChampion(life, realmCode), {
              showPopup: true,
              defaultIcon: 'anointDemigod',
            })
          }
          onResurrectLovedOne={(personId) =>
            applyActionResult(resurrectLovedOne(life, personId), {
              showPopup: true,
              defaultIcon: 'resurrectLovedOne',
            })
          }
          onInteractDemigod={(demigodId, action) =>
            applyActionResult(interactPantheonDemigod(life, demigodId, action), {
              showPopup: true,
              defaultIcon: 'pantheon',
            })
          }
          onDuelRebelliousArchon={(demigod: PantheonDemigod) => {
            setActiveDrawer(null);
            setActiveBulletHell(createRebelliousArchonRequest(demigod));
          }}
        />
      )}

      {activeOverlay === 'trial' && life && life.pendingTrial && (
        <CourtroomTrialModal
          life={life}
          lang={lang}
          currency={currency}
          onSelectDefense={(opt) =>
            applyActionResult(resolveCourtroomTrial(life, opt), {
              showPopup: true,
              defaultIcon: 'courtroom',
            })
          }
          onLaunchContradiction={(caseId) =>
            setActiveMinigame({ kind: 'courtroom_spotter', caseId })
          }
          onUseBlackmailDossier={() =>
            applyActionResult(blackMarketUseDossier(life), {
              showPopup: true,
              defaultIcon: 'blackmailDossier',
            })
          }
        />
      )}

      {activeOverlay === 'martialTournament' && activeMartialTournamentTier && life && (
        <MartialArtsTournamentModal
          life={life}
          tier={activeMartialTournamentTier}
          lang={lang}
          currency={currency}
          campBoost={preTournamentCampBoost}
          onCompleteRun={(tier, won, roundsCleared) => {
            setSave((prev) => {
              const curLife = prev.activeLife;
              if (!curLife) return prev;
              const res = resolveMartialTournamentRun(curLife, tier, won, roundsCleared);
              const updated = updateSlotInSave(prev, prev.activeSlotIndex, res.life);
              if (
                res.wonGlobalChampionship &&
                !updated.unlockedRibbons.includes('worldMartialChampion')
              ) {
                return {
                  ...updated,
                  unlockedRibbons: [...updated.unlockedRibbons, 'worldMartialChampion'],
                };
              }
              return updated;
            });
          }}
          onAcceptQualification={(nextTier) => {
            setSave((prev) => {
              const curLife = prev.activeLife;
              if (!curLife) return prev;
              const qualifiedLife = acceptTournamentQualification(curLife, nextTier);
              return updateSlotInSave(prev, prev.activeSlotIndex, qualifiedLife);
            });
          }}
          onClose={() => {
            setActiveMartialTournamentTier(null);
            setPreTournamentCampBoost(null);
          }}
        />
      )}

      {activeOverlay === 'martialInvite' && effectiveMartialInviteTier && life && (
        <MartialTournamentInviteModal
          life={life}
          tier={effectiveMartialInviteTier}
          lang={lang}
          currency={currency}
          onParticipate={() => {
            const chosenTier = effectiveMartialInviteTier;
            let boost: PreTournamentCampBoost | null = null;
            setSave((prev) => {
              const curLife = prev.activeLife;
              if (!curLife) return prev;
              const res = trainAndAcceptTournamentInvitation(curLife, chosenTier);
              boost = {
                hpGain: res.hpGain,
                atkGain: res.atkGain,
                promotedBelts: res.promotedBelts,
              };
              return updateSlotInSave(prev, prev.activeSlotIndex, res.life);
            });
            soundEngine.playPositive();
            setPendingMartialInviteTier(null);
            queueMicrotask(() => {
              if (boost) setPreTournamentCampBoost(boost);
              setActiveMartialTournamentTier(chosenTier);
            });
          }}
          onDecline={() => {
            setPendingMartialInviteTier(null);
            applyFreshLifeAction(
              (curLife) => {
                const res = declineTournamentInvitation(curLife);
                return {
                  life: res.life,
                  deltas: [],
                  message: res.message,
                  tone: res.tone,
                  sound: res.sound,
                  outcomeFeedback: res.outcomeFeedback,
                  missedGoodChance: res.missedGoodChance,
                  disappointmentKind: res.disappointmentKind,
                  title: res.title,
                };
              },
              {
                showPopup: true,
                defaultIcon: 'martialArts',
              }
            );
          }}
        />
      )}

      {activeOverlay === 'minigame' && activeMinigame && life && (
        <MinigameModal
          request={activeMinigame}
          lang={lang}
          currency={currency}
          canAutoResolve={
            isAutoResolveAllowedForMinigame(activeMinigame.kind) &&
            save.completedMinigames.includes(activeMinigame.kind)
          }
          autoResolveWinPct={Math.round(
            getMinigameAutoResolveWinChance(activeMinigame, life) * 100
          )}
          onAutoResolve={handleAutoResolveMinigame}
          onComplete={(payload) => handleMinigameComplete(payload, false)}
          onCancel={() => setActiveMinigame(null)}
        />
      )}

      {activeOverlay === 'actionPopup' && actionPopup && (
        <ActionResultModal
          popup={actionPopup}
          lang={lang}
          currency={currency}
          isMutant={isMutantMode}
          onClose={() => {
            setActionPopup(null);
            if (age18PendingMoveOut) {
              setAge18PendingMoveOut(false);
              setAge18Stage('move_out_prompt');
            }
          }}
        />
      )}

      {activeOverlay === 'commandPuzzle' && showCommandPuzzle && life && (
        <CommandPuzzleModal
          lang={lang}
          isMutant={isMutantMode}
          onClose={() => setShowCommandPuzzle(false)}
          onComplete={(passed) => {
            setShowCommandPuzzle(false);
            applyFreshLifeAction((curLife) => completeCommandPuzzle(curLife, passed), {
              showPopup: true,
              defaultIcon: 'commandPuzzle',
            });
          }}
        />
      )}

      {activeOverlay === 'parentDeath' && pendingParentDeaths.length > 0 && life && (
        <ParentDeathModal
          event={pendingParentDeaths[0]}
          lang={lang}
          currency={currency}
          onClose={(closedEvent) => {
            setPendingParentDeaths((prev) => prev.slice(1));
            applyFreshLifeAction((curLife) => claimParentInheritance(curLife, closedEvent), {
              showPopup: false,
            });
          }}
        />
      )}

      {activeOverlay === 'apotheosis' && life && life.mutant?.pendingApotheosis && (
        <ApotheosisModal
          lang={lang}
          onLeaveInAshes={() => applyFreshLifeAction((curLife) => concludeAsWorldEnder(curLife))}
          onAscendToGodhood={() =>
            applyFreshLifeAction((curLife) => ascendToGodhood(curLife), {
              showPopup: true,
              defaultIcon: 'apotheosis',
            })
          }
        />
      )}

      {activeOverlay === 'mutantAwakening' && life && life.mutant?.pendingAwakening && (
        <MutantAwakeningModal
          age={life.age}
          initialArchetype={life.mutant.archetype}
          lang={lang}
          onAwaken={(archetype) =>
            applyFreshLifeAction((curLife) => completeMutantAwakening(curLife, archetype), {
              showPopup: true,
              defaultIcon: 'mutantAwakening',
            })
          }
        />
      )}

      {activeOverlay === 'mutantMinigame' && activeMutantMinigame && life && (
        <MutantMinigamesModal
          kind={activeMutantMinigame}
          lang={lang}
          onCompleteSoulHarvest={(accuracyPct, perfectHits) => {
            setActiveMutantMinigame(null);
            applyFreshLifeAction(
              (curLife) => resolveSoulSiphonMinigame(curLife, accuracyPct, perfectHits),
              {
                showPopup: true,
                defaultIcon: 'soulHarvestGame',
              }
            );
          }}
          onCompleteSanityStabilize={(syncScorePct) => {
            setActiveMutantMinigame(null);
            applyFreshLifeAction(
              (curLife) => resolveGeneticStabilizeMinigame(curLife, syncScorePct),
              {
                showPopup: true,
                defaultIcon: 'sanityStabilize',
              }
            );
          }}
          onCompleteMindInfiltration={(won, tracePct) => {
            setActiveMutantMinigame(null);
            applyFreshLifeAction(
              (curLife) => resolveMindInfiltrationMinigame(curLife, won, tracePct),
              {
                showPopup: true,
                defaultIcon: 'mindInfiltration',
              }
            );
          }}
          onClose={() => setActiveMutantMinigame(null)}
        />
      )}

      {activeOverlay === 'wedding' && weddingPartner && life && (
        <WeddingPrenupModal
          partner={weddingPartner}
          countryCode={life.countryCode}
          cashUsd={life.cash}
          lang={lang}
          currency={currency}
          onConfirm={(weddingTierId: WeddingTierId, withPrenup: boolean) => {
            const partner = weddingPartner;
            setWeddingPartner(null);
            applyFreshLifeAction(
              (curLife) => completeWeddingAndPrenup(curLife, partner.id, weddingTierId, withPrenup),
              { showPopup: true, defaultIcon: 'weddingTier' }
            );
          }}
          onCancel={() => setWeddingPartner(null)}
        />
      )}

      {activeOverlay === 'bulletHell' && activeBulletHell && life && life.mutant && (
        <MutantBulletHellModal
          life={life}
          request={activeBulletHell}
          lang={lang}
          currency={currency}
          onFinish={(outcome, meta) => {
            const req = activeBulletHell;
            setActiveBulletHell(null);
            if (req.reason === 'destroy_humanity') {
              applyFreshLifeAction((curLife) => resolveDestroyHumanityBattle(curLife, outcome), {
                showPopup: outcome !== 'victory',
                defaultIcon: 'destroyHumanityBoss',
              });
              return;
            }
            if (req.reason === 'outer_void_leviathan' || req.reason === 'rebellious_archon') {
              applyFreshLifeAction((curLife) => resolveCosmicBattleOutcome(curLife, req, outcome), {
                showPopup: true,
                defaultIcon: 'cosmicLeviathan',
              });
              return;
            }
            applyFreshLifeAction(
              (curLife) =>
                resolveBulletHellOutcome(curLife, req.tier, outcome, {
                  ...meta,
                  request: req,
                }),
              {
                showPopup: (res) => !res.launchContainmentEscape,
                defaultIcon: (res) => res.icon ?? 'bulletHell',
                defaultTitle: (res) => res.title,
              },
              {
                afterApply: (res) => {
                  if (res.launchContainmentEscape && res.life.alive) {
                    setActiveMinigame({
                      kind: 'escape_grid',
                      mode: 'containment',
                      securityTier: 'containment',
                    });
                  }
                },
              }
            );
          }}
        />
      )}

      {activeOverlay === 'casino' && showCasino && life && (
        <CasinoModal
          cash={life.cash}
          lang={lang}
          currency={currency}
          onFinishRound={handleCasinoRound}
          onClose={() => setShowCasino(false)}
        />
      )}

      {activeOverlay === 'exam' && examCountry && life && (
        <EntranceExamModal
          countryCode={examCountry}
          lang={lang}
          smarts={life.stats.smarts}
          onSubmit={(input) => {
            setExamCountry(null);
            applyFreshLifeAction((curLife) => submitEntranceExam(curLife, input), {
              showPopup: true,
              defaultIcon: 'entranceExam',
            });
          }}
          onClose={() => {
            setExamCountry(null);
            if (age18PendingMoveOut) {
              setAge18PendingMoveOut(false);
              setAge18Stage('move_out_prompt');
            }
          }}
        />
      )}

      {activeOverlay === 'age18' && age18Stage && life && (
        <Age18MilestoneModal
          stage={age18Stage}
          life={life}
          lang={lang}
          currency={currency}
          canReturnFromRentPicker={age18Stage === 'rent_picker'}
          onTakeExam={() => {
            soundEngine.playClick();
            setAge18PendingMoveOut(true);
            setAge18Stage(null);
            const examCode = (
              ['VN', 'US', 'KR', 'JP', 'UK'].includes(life.countryCode)
                ? life.countryCode
                : 'US'
            ) as 'VN' | 'US' | 'KR' | 'JP' | 'UK';
            setExamCountry(examCode);
          }}
          onTakeExamLater={() => {
            soundEngine.playClick();
            setSave((prev) => {
              const curLife = prev.activeLife;
              if (!curLife) return prev;
              const res = postponeAge18Exam(curLife);
              return updateSlotInSave(prev, prev.activeSlotIndex, res.life);
            });
            setAge18Stage('move_out_prompt');
          }}
          onOpenRentPicker={() => {
            soundEngine.playClick();
            if (
              age18Stage === 'move_out_prompt' ||
              age18Stage === 'beg_rejected' ||
              age18Stage === 'kicked_out'
            ) {
              setAge18RentReturnStage(age18Stage);
            }
            setAge18Stage('rent_picker');
          }}
          onBackFromRentPicker={() => {
            soundEngine.playClick();
            setAge18Stage(age18RentReturnStage);
          }}
          onRentApartment={(tierId) => {
            setAge18Stage(null);
            applyFreshLifeAction((curLife) => rentHousingTier(curLife, tierId), {
              showPopup: true,
              defaultIcon: 'rentApartment',
            });
          }}
          onAskParentRent={(parentId, tierId, years) => {
            applyFreshLifeAction(
              (curLife) => askParentForRentMoney(curLife, parentId, tierId, years),
              {
                showPopup: true,
                defaultIcon: 'askRent',
              },
              {
                afterApply: (res) => {
                  if (res.tone === 'positive') {
                    setAge18Stage(null);
                  }
                },
              }
            );
          }}
          onOpenFullHousingMarket={() => {
            soundEngine.playClick();
            setAge18Stage(null);
            setAssetsInitialTab('rental');
            setActiveDrawer('assets');
          }}
          onChooseHomeless={() => {
            setAge18Stage(null);
            applyFreshLifeAction((curLife) => chooseAge18Homeless(curLife), {
              showPopup: true,
              defaultIcon: 'homeless',
            });
          }}
          onBegParents={() => {
            applyFreshLifeAction(
              (curLife) => begParentsToStay(curLife),
              {
                showPopup: (res) => res.approved,
                defaultIcon: 'relationships',
              },
              {
                afterApply: (res) => {
                  if (res.approved) {
                    setAge18Stage(null);
                  } else {
                    setAge18Stage('beg_rejected');
                  }
                },
              }
            );
          }}
          onStayOwnedHome={() => {
            soundEngine.playPositive();
            setAge18Stage(null);
          }}
          onAcceptKickedOutHomeless={() => {
            soundEngine.playNegative();
            setAge18Stage(null);
          }}
        />
      )}

      {activeOverlay === 'bankruptcy' && activeBankruptcySummary && life && (
        <CorporateBankruptcyModal
          summary={activeBankruptcySummary}
          lang={lang}
          currency={currency}
          onClose={() => {
            soundEngine.playNegative();
            setActiveBankruptcySummary(null);
          }}
        />
      )}

      {activeOverlay === 'fiscalReport' && activeFiscalReport && life && (
        <FiscalYearReportModal
          report={activeFiscalReport}
          lang={lang}
          currency={currency}
          onClose={() => {
            soundEngine.playClick();
            setActiveFiscalReport(null);
          }}
        />
      )}

      {activeOverlay === 'corporateDilemma' && activeCorporateDilemma && life && (
        <CorporateDilemmaModal
          dilemma={activeCorporateDilemma}
          lang={lang}
          currency={currency}
          onSelectChoice={(choiceId) => {
            const dilemma = activeCorporateDilemma;
            setActiveCorporateDilemma(null);
            applyFreshLifeAction(
              (curLife) => ceoResolveCorporateDilemma(curLife, dilemma, choiceId),
              {
                showPopup: true,
                defaultIcon: dilemma.icon,
              }
            );
          }}
        />
      )}

      {activeOverlay === 'hallOfFame' && pendingHallOfFame && life && (
        <HallOfFameModal
          induction={pendingHallOfFame}
          playerName={life.name}
          lang={lang}
          currency={currency}
          onAcknowledge={() => {
            soundEngine.playPositive();
            setPendingHallOfFame(null);
          }}
        />
      )}

      {activeOverlay === 'scoutOffer' && pendingScoutOffer && life && (
        <ScoutDraftOfferModal
          offer={pendingScoutOffer}
          lang={lang}
          currency={currency}
          onAccept={() => {
            const offer = pendingScoutOffer;
            setPendingScoutOffer(null);
            applyFreshLifeAction((curLife) => acceptScoutOffer(curLife, offer, true), {
              showPopup: true,
              defaultIcon: 'scoutDraft',
            });
          }}
          onDecline={() => {
            const offer = pendingScoutOffer;
            setPendingScoutOffer(null);
            applyFreshLifeAction((curLife) => acceptScoutOffer(curLife, offer, false), {
              showPopup: true,
              defaultIcon: 'scoutDraft',
            });
          }}
        />
      )}

      {activeOverlay === 'sportMinigame' && pendingSportMinigame && life && (
        <SportsMinigameCanvasModal
          request={pendingSportMinigame}
          lang={lang}
          onComplete={(won, playerScore, opponentScore) => {
            const req = pendingSportMinigame;
            setPendingSportMinigame(null);
            applyFreshLifeAction(
              (curLife) =>
                resolveSportMinigameResult(curLife, {
                  sportId: req.sportId,
                  won,
                  playerScore,
                  opponentScore,
                  isChampionship: req.isChampionship,
                }),
              { showPopup: true, defaultIcon: 'championshipCup' }
            );
          }}
        />
      )}

      {activeOverlay === 'studyQuiz' && activeStudyQuiz && life && (
        <StudyQuizModal
          questions={activeStudyQuiz.questions}
          intensity={activeStudyQuiz.intensity}
          lang={lang}
          smarts={life.stats.smarts}
          onResolve={(lastSelectedIndex, batchScore) => {
            const quiz = activeStudyQuiz;
            setActiveStudyQuiz(null);
            applyFreshLifeAction(
              (curLife) =>
                resolveStudyQuizAction(
                  curLife,
                  quiz.intensity,
                  quiz.questions[quiz.questions.length - 1],
                  lastSelectedIndex,
                  batchScore
                ),
              { showPopup: true, defaultIcon: 'studyQuiz' }
            );
          }}
          onCancel={() => setActiveStudyQuiz(null)}
        />
      )}

      {activeOverlay === 'eduChallenge' && activeEduChallenge && life && (
        <EducationChallengeModal
          challenge={activeEduChallenge}
          lang={lang}
          currency={currency}
          onSubmitHsExam={(answers) => {
            setActiveEduChallenge(null);
            applyFreshLifeAction(
              (curLife) => submitHighSchoolPlacementExamAction(curLife, answers),
              {
                showPopup: true,
                defaultIcon: 'highSchoolExam',
              }
            );
          }}
          onSubmitOlympiad={(disciplineId, selectedIndex) => {
            setActiveEduChallenge(null);
            applyFreshLifeAction(
              (curLife) => submitOlympiadAnswerAction(curLife, disciplineId, selectedIndex),
              {
                showPopup: true,
                defaultIcon: 'olympiad',
              }
            );
          }}
          onSubmitPhdDefense={(answers) => {
            setActiveEduChallenge(null);
            applyFreshLifeAction((curLife) => submitPhdDefenseAction(curLife, answers), {
              showPopup: true,
              defaultIcon: 'phdDefense',
            });
          }}
          onSubmitLanguageCert={(certId, answers) => {
            setActiveEduChallenge(null);
            applyFreshLifeAction(
              (curLife) => submitLanguageCertExamAction(curLife, certId, answers),
              {
                showPopup: true,
                defaultIcon: 'languageCert',
              }
            );
          }}
          onSubmitLicense={(licenseId, answers) => {
            setActiveEduChallenge(null);
            applyFreshLifeAction(
              (curLife) => submitProfessionalLicenseExamAction(curLife, licenseId, answers),
              {
                showPopup: true,
                defaultIcon: 'licenseCert',
              }
            );
          }}
          onClose={() => setActiveEduChallenge(null)}
        />
      )}

      {/* === [EXPERIMENTAL TEST: DEATH ANIMATION START] === */}
      {isDeathAnimationBlocking && life && (
        <DeathAnimationOverlay
          name={tombstone?.name ?? life.name}
          age={tombstone?.ageAtDeath ?? life.age}
          causeOfDeath={tombstone?.causeOfDeath ?? life.causeOfDeath}
          lang={lang}
          onComplete={() => {
            setShowDeathAnimation(false);
          }}
        />
      )}
      {/* === [EXPERIMENTAL TEST: DEATH ANIMATION END] === */}

      {activeOverlay === 'tombstone' && tombstone && !isDeathAnimationBlocking && (
        <TombstoneModal
          record={tombstone}
          lang={lang}
          currency={currency}
          livingChildren={
            life
              ? life.relationships.filter((r) => r.role === 'child' && r.alive)
              : []
          }
          onContinueAsChild={handleContinueAsChild}
          onStartNewLife={() => {
            setTombstone(null);
            setCreatorTargetSlot(save.activeSlotIndex);
            setShowCreator(true);
          }}
          onOpenGraveyard={() => {
            setTombstone(null);
            setActiveDrawer('graveyard');
          }}
          onOpenRibbonGallery={() => {
            setTombstone(null);
            setShowRibbonGallery(true);
          }}
        />
      )}

      <SettingsModal
        open={showSettings}
        lang={lang}
        currency={currency}
        muted={save.muted}
        uiTheme={savedUiTheme}
        isGodMode={isGodMode}
        isMutantMode={isMutantMode}
        onChangeLanguage={(nextLang) => {
          soundEngine.playClick();
          setSave((prev) => ({
            ...prev,
            language: nextLang,
            currency: nextLang === 'vi' ? 'VND' : prev.currency,
          }));
        }}
        onChangeCurrency={(nextCurrency) => {
          soundEngine.playClick();
          setSave((prev) => ({ ...prev, currency: nextCurrency }));
        }}
        onToggleMuted={() => {
          setSave((prev) => ({ ...prev, muted: !prev.muted }));
        }}
        onChangeTheme={(nextTheme) => {
          soundEngine.playClick();
          setSave((prev) => ({ ...prev, uiTheme: nextTheme }));
        }}
        onOpenThemePreview={() => setShowThemePicker(true)}
        onClose={() => setShowSettings(false)}
      />

      <ThemePickerModal
        open={showThemePicker}
        lang={lang}
        activeTheme={savedUiTheme}
        onSelectTheme={(nextTheme) => {
          soundEngine.playClick();
          setSave((prev) => ({ ...prev, uiTheme: nextTheme }));
          setShowThemePicker(false);
        }}
        onClose={() => setShowThemePicker(false)}
      />

      {showBitlifeMenu && isBitlife && (
        <div
          data-testid="bitlife-menu-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bitlife-menu-title"
          onClick={() => setShowBitlifeMenu(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-2xl bg-white border border-slate-300 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="bg-[#D9230F] text-white px-4 py-3 flex items-center justify-between border-b border-[#B11A0A]">
              <div className="min-w-0">
                <h2 id="bitlife-menu-title" className="text-base font-extrabold tracking-tight">
                  {t('bitlifeMenuTitle', lang)}
                </h2>
                <p className="text-[11px] text-white/85 truncate">
                  {t('bitlifeMenuSubtitle', lang)}
                </p>
              </div>
              <button
                type="button"
                data-testid="bitlife-menu-close-btn"
                aria-label={t('bitlifeMenuCloseLabel', lang)}
                onClick={() => setShowBitlifeMenu(false)}
                className="w-7 h-7 rounded-full bg-[#B81C0A] hover:bg-[#9E1607] text-white flex items-center justify-center font-bold text-sm shrink-0"
              >
                ×
              </button>
            </div>

            <div className="p-3 space-y-1.5 bg-[#F4F7FA]">
              <button
                type="button"
                data-testid="header-save-slots-btn"
                onClick={() => {
                  soundEngine.playClick();
                  setShowBitlifeMenu(false);
                  setShowSaveSlots(true);
                }}
                className="w-full rounded-xl bg-white hover:bg-sky-50 border border-slate-200 px-3 py-2 flex items-center justify-between text-left transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                  <ActionLogo name="saveSlots" size={22} />
                  <span>{t('saveSlotsTitle', lang)}</span>
                </span>
                <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 text-xs font-extrabold font-mono-nums">
                  S{save.activeSlotIndex + 1}
                </span>
              </button>

              <button
                type="button"
                data-testid="header-ribbon-gallery-btn"
                onClick={() => {
                  soundEngine.playClick();
                  setShowBitlifeMenu(false);
                  setShowRibbonGallery(true);
                }}
                className="w-full rounded-xl bg-white hover:bg-amber-50 border border-slate-200 px-3 py-2 flex items-center justify-between text-left transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                  <ActionLogo name="ribbonGallery" size={22} />
                  <span>{t('ribbonGalleryTitle', lang)}</span>
                </span>
                <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-xs font-extrabold font-mono-nums">
                  {save.unlockedRibbons.length}
                </span>
              </button>

              <button
                type="button"
                data-testid="header-biography-btn"
                onClick={() => {
                  soundEngine.playClick();
                  setShowBitlifeMenu(false);
                  setShowBiography(true);
                }}
                className="w-full rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 px-3 py-2 flex items-center justify-between text-left transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                  <ActionLogo name="biographyChart" size={22} />
                  <span>{t('biographyTitle', lang)}</span>
                </span>
              </button>

              <button
                type="button"
                data-testid="bitlife-menu-graveyard-btn"
                onClick={() => {
                  soundEngine.playClick();
                  setShowBitlifeMenu(false);
                  setActiveDrawer('graveyard');
                }}
                className="w-full rounded-xl bg-white hover:bg-violet-50 border border-slate-200 px-3 py-2 flex items-center justify-between text-left transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                  <ActionLogo name="graveyard" size={22} />
                  <span>{t('graveyardTitle', lang)}</span>
                </span>
                <span className="px-2 py-0.5 rounded-md bg-violet-100 text-violet-900 text-xs font-extrabold font-mono-nums">
                  {save.graveyard.length}
                </span>
              </button>

              <button
                type="button"
                data-testid="bitlife-menu-newlife-btn"
                onClick={() => {
                  soundEngine.playClick();
                  setShowBitlifeMenu(false);
                  setCreatorTargetSlot(save.activeSlotIndex);
                  setShowCreator(true);
                }}
                className="w-full rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 px-3 py-2 flex items-center justify-between text-left transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                  <ActionLogo name="newLife" size={22} />
                  <span>{t('newLifeBtn', lang)}</span>
                </span>
              </button>

              <div className="pt-1.5 mt-1 border-t border-slate-200 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  data-testid="header-sound-btn"
                  onClick={() =>
                    setSave((prev) => ({ ...prev, muted: !prev.muted }))
                  }
                  className="rounded-xl bg-white hover:bg-slate-100 border border-slate-200 px-3 py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700 transition-colors"
                >
                  <span>{save.muted ? t('unmuteLabel', lang) : t('muteLabel', lang)}</span>
                </button>

                <button
                  type="button"
                  data-testid="header-settings-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    setShowBitlifeMenu(false);
                    setShowSettings(true);
                  }}
                  className="rounded-xl bg-white hover:bg-slate-100 border border-slate-200 px-3 py-2 flex items-center justify-center gap-1.5 text-xs font-bold text-slate-700 transition-colors"
                >
                  <SettingsGearIcon className="w-3.5 h-3.5" />
                  <span>{t('settingsTitle', lang)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showLanguagePrompt && (
        <div
          data-testid="language-picker-modal"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
        >
          <div className="w-full max-w-[380px] rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-6 py-5 text-center text-white">
              <div className="mx-auto mb-3 flex justify-center">
                <ActionLogo name="emigrate" size={52} />
              </div>
              <span className="inline-block rounded-md bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest text-indigo-200 uppercase mb-2">
                {t('langPromptBadge', lang)}
              </span>
              <h2 className="text-xl font-black tracking-tight text-white leading-snug">
                {t('langPromptTitleEn', lang)}
              </h2>
              <p className="text-sm font-semibold text-amber-300 mt-1">
                {t('langPromptTitleVi', lang)}
              </p>
            </div>

            <div className="p-5 space-y-3 bg-slate-50">
              <button
                type="button"
                data-testid="choose-lang-en"
                onClick={() => {
                  try {
                    window.localStorage.setItem('bilingual_life_sim_lang_chosen_v1', '1');
                  } catch {
                    // ignore storage error
                  }
                  setSave((prev) => ({ ...prev, ...resolveFirstJoinLanguageAndCurrency('en') }));
                  setShowLanguagePrompt(false);
                }}
                className="w-full flex items-center justify-between rounded-2xl bg-white hover:bg-indigo-50/70 active:scale-[0.99] border-2 border-slate-200 hover:border-indigo-500 px-4 py-3.5 shadow-sm transition-all text-left group"
              >
                <div className="flex items-center gap-3.5">
                  <ActionLogo name="studyAbroad" size={40} />
                  <div>
                    <div className="text-base font-extrabold text-slate-900 group-hover:text-indigo-700">
                      {t('langOptionEnglish', lang)}
                    </div>
                    <div className="text-xs font-medium text-slate-500">
                      {t('langOptionEnglishSub', lang)}
                    </div>
                  </div>
                </div>
                <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-black text-white">
                  EN
                </span>
              </button>

              <button
                type="button"
                data-testid="choose-lang-vi"
                onClick={() => {
                  try {
                    window.localStorage.setItem('bilingual_life_sim_lang_chosen_v1', '1');
                  } catch {
                    // ignore storage error
                  }
                  setSave((prev) => ({ ...prev, ...resolveFirstJoinLanguageAndCurrency('vi') }));
                  setShowLanguagePrompt(false);
                }}
                className="w-full flex items-center justify-between rounded-2xl bg-white hover:bg-rose-50/70 active:scale-[0.99] border-2 border-slate-200 hover:border-rose-500 px-4 py-3.5 shadow-sm transition-all text-left group"
              >
                <div className="flex items-center gap-3.5">
                  <ActionLogo name="fameStar" size={40} />
                  <div>
                    <div className="text-base font-extrabold text-slate-900 group-hover:text-rose-700">
                      {t('langOptionVietnamese', lang)}
                    </div>
                    <div className="text-xs font-medium text-slate-500">
                      {t('langOptionVietnameseSub', lang)}
                    </div>
                  </div>
                </div>
                <span className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-black text-white">
                  VI
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const DockButton: React.FC<{
  icon: Parameters<typeof ActionLogo>[0]['name'];
  label: string;
  dark?: boolean;
  uiTheme?: UiThemeId;
  disabled?: boolean;
  onClick: () => void;
}> = ({ icon, label, dark, uiTheme, disabled, onClick }) => {
  const isLightOnDarkBar = uiTheme === 'bento' || uiTheme === 'bitlife' || uiTheme === 'pink';
  const textColor =
    isLightOnDarkBar || uiTheme === 'midnight'
      ? 'text-white'
      : dark
      ? 'text-purple-100'
      : 'text-slate-700';

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`flex flex-col items-center justify-center min-w-0 min-h-[48px] flex-1 rounded-xl active:scale-95 transition-all disabled:opacity-40 ${
        isLightOnDarkBar
          ? 'hover:bg-white/10'
          : uiTheme === 'midnight'
          ? 'hover:bg-slate-800/70'
          : dark
          ? 'hover:bg-purple-950/60'
          : 'hover:bg-slate-100'
      }`}
    >
      <span
        className={
          uiTheme === 'bitlife'
            ? 'w-9 h-9 rounded-full bg-[#3A7D9E]/80 border border-white/35 flex items-center justify-center'
            : ''
        }
      >
        <ActionLogo name={icon} size={uiTheme === 'bitlife' ? 28 : 34} />
      </span>
      <span
        className={`text-[10px] font-bold mt-1 leading-none truncate max-w-[54px] ${textColor}`}
      >
        {label}
      </span>
    </button>
  );
};

const StatBarGlyph: React.FC<{ kind?: 'happiness' | 'health' | 'smarts' | 'looks' | 'sanity' }> = ({
  kind,
}) => {
  if (kind === 'happiness') {
    return (
      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
        <circle cx="10" cy="10" r="8.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.2" />
        <circle cx="7" cy="8" r="1.1" fill="#422006" />
        <circle cx="13" cy="8" r="1.1" fill="#422006" />
        <path d="M6.5 12.2c1 1.6 2.2 2.2 3.5 2.2s2.5-.6 3.5-2.2" fill="none" stroke="#422006" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'health') {
    return (
      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
        <path d="M10 17.5s-6.5-4.2-6.5-8.9A3.8 3.8 0 0 1 10 6.2a3.8 3.8 0 0 1 6.5 2.4c0 4.7-6.5 8.9-6.5 8.9z" fill="#EF4444" stroke="#B91C1C" strokeWidth="1" />
      </svg>
    );
  }
  if (kind === 'smarts') {
    return (
      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
        <rect x="4" y="4" width="12" height="12" rx="4" fill="#F472B6" stroke="#DB2777" strokeWidth="1" />
        <path d="M7 9h6M10 6.5v5" stroke="#FFF1F2" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'looks') {
    return (
      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
        <polygon points="10,2 12.4,7.1 18,7.8 13.8,11.6 15,17 10,14.2 5,17 6.2,11.6 2,7.8 7.6,7.1" fill="#38BDF8" stroke="#0284C7" strokeWidth="1" />
      </svg>
    );
  }
  return null;
};

const StatBar: React.FC<{
  label: string;
  value: number;
  colorClass: string;
  dark?: boolean;
  uiTheme?: UiThemeId;
  statKind?: 'happiness' | 'health' | 'smarts' | 'looks' | 'sanity';
}> = ({ label, value, colorClass, dark, uiTheme, statKind }) => {
  if (!dark && (uiTheme === 'bitlife' || uiTheme === 'bento' || uiTheme === 'pink')) {
    return (
      <div className="flex items-center gap-2">
        <div
          className={`w-[82px] shrink-0 flex items-center justify-end gap-1.5 text-[11px] font-bold ${
            uiTheme === 'pink' ? 'text-[#831843]' : 'text-slate-700'
          }`}
        >
          <span className="truncate">{label}</span>
          <StatBarGlyph kind={statKind} />
        </div>
        <div
          className={`relative flex-1 h-4 overflow-hidden ${
            uiTheme === 'bitlife'
              ? 'rounded-sm bg-slate-200'
              : uiTheme === 'pink'
              ? 'rounded-full bg-pink-100/90'
              : 'rounded-full bg-slate-200/90'
          }`}
        >
          <div
            className={`h-full transition-all duration-300 ${colorClass}`}
            style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
          />
          <span
            className={`absolute inset-y-0 right-1.5 flex items-center text-[10px] font-extrabold font-mono-nums ${
              value >= 86 ? 'text-white' : uiTheme === 'pink' ? 'text-[#500724]' : 'text-slate-800'
            }`}
          >
            {value}%
          </span>
        </div>
      </div>
    );
  }

  if (uiTheme === 'editorial') {
    return (
      <div className="flex items-center gap-2.5">
        <span className="w-[72px] shrink-0 text-right text-[11px] font-bold text-stone-600 truncate">
          {label}
        </span>
        <div className="relative flex-1 h-3.5 rounded-full bg-stone-200/80 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${colorClass}`}
            style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
          />
          <span
            className={`absolute inset-y-0 right-2 flex items-center text-[10px] font-extrabold font-mono-nums ${
              value >= 86 ? 'text-white' : 'text-stone-700'
            }`}
          >
            {value}%
          </span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        className={`flex items-center justify-between text-[10px] font-bold mb-1 ${
          dark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        <span className="truncate">{label}</span>
        <span className={`font-mono-nums ${dark ? 'text-white' : 'text-slate-900'}`}>
          {value}%
        </span>
      </div>
      <div
        className={`h-2 w-full rounded-full overflow-hidden ${
          uiTheme === 'midnight'
            ? 'bg-slate-800'
            : dark
            ? 'bg-zinc-800'
            : 'bg-slate-200'
        }`}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${colorClass}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};
