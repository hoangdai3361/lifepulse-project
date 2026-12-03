import React from 'react';
import type {
  DatingActionId,
  DatingCandidate,
  MurderMethodId,
  RingTierId,
} from '../../data/romanceRetirement';
import type {
  ActivityActionId,
  AthleteActionId,
  CabalActionId,
  CampusActivityId,
  CelebrityActionId,
  DiplomaticActionId,
  EnrollUniOptions,
  FameActionId,
  FamousCeoActionId,
  FoundStartupInput,
  JobActionId,
  LaunchProductInput,
  MutantActionId,
  ParentingActionId,
  RivalActionId,
  RoyalDutyActionId,
  SchoolActionId,
  SocialInteractionType,
  SyndicateActionId,
} from '../../game/engine';
import type { CeoStrategyActionId } from '../../game/companyEngine';
import type { PresidentialActionId } from '../../game/politicsEngine';
import type {
  ActionIconName,
  AthleteDisciplineId,
  BulletHellTierNumber,
  CelebrityBranchId,
  Currency,
  EmployeePayTier,
  ExtracurricularId,
  FacilityKind,
  GodLawId,
  HealthcareTier,
  InvestmentId,
  K12SchoolTier,
  Language,
  LanguageCertId,
  LifeState,
  MajorId,
  MartialDisciplineId,
  MegaprojectId,
  MegastructureId,
  MoraleActivityId,
  MutantArchetype,
  MutantMinigameKind,
  OlympiadDisciplineId,
  PantheonDemigod,
  PostgradProgramId,
  PresidencyState,
  ProfessionalLicenseId,
  ProSportId,
  RentalHousingTierId,
  SocialContentCategory,
  SocialPlatformId,
  TombstoneRecord,
  UniformedBranch,
  WillConfig,
} from '../../types';
import { ActionLogo } from '../ActionIcons';

export type DrawerTab =
  | 'occupation'
  | 'education'
  | 'relationships'
  | 'assets'
  | 'activities'
  | 'healthMind'
  | 'mutant'
  | 'divineCreation'
  | 'pantheon'
  | 'graveyard';

export interface ActionDrawerProps {
  tab: DrawerTab;
  life: LifeState;
  graveyard: TombstoneRecord[];
  lang: Language;
  currency: Currency;
  initialAssetsSubTab?: 'owned' | 'rental' | 'vehicles' | 'realestate' | 'invest' | 'influence';
  onClose: () => void;
  // Occupation & 12 Side Gigs
  onApplyPartTime: (gigId: string) => void;
  onWorkSideGigShift: (gigId: string) => void;
  onApplyCareer: (trackId: string) => void;
  onJobAction: (action: JobActionId) => void;
  onRequestPromotion: () => void;
  onRetire: () => void;
  onQuitCareer: () => void;
  // Military Service & Uniformed Officer Tracks
  onEnlistMilitaryService: () => void;
  onJoinUniformed: (branch: UniformedBranch) => void;
  onUniformedAction: (action: 'duty' | 'drill') => void;
  onUniformedPromote: () => void;
  onLaunchCommandPuzzle: () => void;
  onUniformedPowerAbuse: (opId: string) => void;
  onUniformedCleanseHeat: () => void;
  onUniformedResign: () => void;
  // CEO & Stock Market
  onCeoUpdateComp: (
    patch: Partial<{
      ceoSalary: number;
      ceoBonusPct: number;
      dividendPayoutPct: number;
      payTier: EmployeePayTier;
    }>
  ) => void;
  onCeoHeadcount: (direction: 'hire' | 'downsize') => void;
  onCeoStrategy: (action: CeoStrategyActionId) => void;
  onCeoAcquire: (targetId: string, mode: 'cash' | 'debt') => void;
  onCeoTakePublic: () => void;
  onCeoStockAction: (action: 'issueDividend' | 'sellShares' | 'buyback') => void;
  onCeoInjectCapital: (amountUsd: number) => void;
  onCeoLaunchProduct: (input: LaunchProductInput) => void;
  onCeoLaunchPortfolioProduct: (templateId: string) => void;
  onCeoUpdateProductControls: (
    productId: string,
    patch: Partial<{ unitPriceUsd: number; productionUnits: number; marketingBudgetUsd: number }>
  ) => void;
  onCeoRetirePortfolioProduct: (productId: string) => void;
  onCeoSelectProductSupplier: (productId: string, supplierId: string) => void;
  onCeoAcquireFacility: (kind: FacilityKind, mode: 'buy' | 'lease') => void;
  onCeoUpgradeFacility: (facilityId: string) => void;
  onCeoSellOrCloseFacility: (facilityId: string) => void;
  onCeoRunMoraleActivity: (activityId: MoraleActivityId) => void;
  onCeoHireConsultant: () => void;
  onCeoRunFinancialAudit: () => void;
  onCeoBorrowLoan: (amountUsd: number) => void;
  onCeoRepayLoan: (amountUsd: number) => void;
  onCeoSellCompanyOutright: () => void;
  onPayBankruptcyDebt: (amountUsd: number) => void;
  onFoundStartup: (input: FoundStartupInput) => void;
  onBuyoutCompany: (listingId: string) => void;
  onOpenRibbonGallery: () => void;
  unlockedRibbonsCount: number;
  // Politics, Geopolitics & DEFCON
  onPoliticsPolicy: (
    patch: Partial<{
      taxRatePct: number;
      budgets: Partial<PresidencyState['budgets']>;
    }>
  ) => void;
  onPoliticsAction: (action: PresidentialActionId) => void;
  onDiplomacyAction: (targetCode: string, action: DiplomaticActionId) => void;
  onEscalateDefcon: () => void;
  onDeclareWar: (enemyCode: string) => void;
  onNegotiatePeace: () => void;
  // Shadow Cabal & Underground Black Market
  onJoinCabal: () => void;
  onExecuteCabalDirective: (action: CabalActionId) => void;
  onBlackMarketAuction: (lotId: string, playerBidUsd: number, npcHighBidUsd: number) => void;
  onUseBlackmailDossier: () => void;
  onInjectMutagenSerum: (archetype: MutantArchetype) => void;
  // Education
  onSchoolAction: (action: SchoolActionId) => void;
  onOpenStudyQuiz: (intensity: 'standard' | 'hard') => void;
  onSwitchK12Tier: (tier: K12SchoolTier) => void;
  onOpenHighSchoolExam: () => void;
  onOpenOlympiad: (disciplineId: OlympiadDisciplineId) => void;
  onDeclareSecondaryMajor: (majorId: MajorId, kind: 'minor' | 'double') => void;
  onCampusActivity: (activity: CampusActivityId) => void;
  onEnrollExchange: (countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK') => void;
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
  onExtracurricular: (activityId: ExtracurricularId) => void;
  onOpenEntranceExam: (countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK') => void;
  onDropOut: () => void;
  onEnrollUni: (
    majorId: MajorId,
    mode: 'cash' | 'loan' | 'scholarship',
    options?: EnrollUniOptions
  ) => void;
  onPostGradVisa: (decision: 'stay' | 'return') => void;
  onPayLoan: () => void;
  // Relationships & Parents Wealth
  onSocialAction: (personId: string, action: SocialInteractionType) => void;
  onMeetNew: (kind: 'partner' | 'friend' | 'coworker') => void;
  onAdoptPet: (templateId: string) => void;
  onAskParentMoney: (parentId: string, amountUsd: number) => void;
  onAskParentRent: (parentId: string, tierId: RentalHousingTierId, years?: number) => void;
  // Assets & Housing Rental
  onBuyAsset: (templateId: string) => void;
  onSellAsset: (uid: string) => void;
  onToggleHousing: (uid: string) => void;
  onRenovateAsset: (uid: string) => void;
  onRentHousing: (tierId: RentalHousingTierId) => void;
  onEndHousingLease: () => void;
  onLeaveParentsHome: () => void;
  onInvest: (id: InvestmentId, amountUsd: number) => void;
  onWithdrawInv: (id: InvestmentId) => void;
  onInsiderTrade: () => void;
  onBorrowPersonalLoan: (amountUsd: number) => void;
  onRepayPersonalLoan: (amountUsd: number) => void;
  // Activities, Emigration, Health & Mutant Overhaul
  onActivity: (id: ActivityActionId) => void;
  onEmigrate: (countryCode: string) => void;
  onMutantAction: (action: MutantActionId) => void;
  onDestroyWorld: () => void;
  onMutantSoulConsume: (opId: 'stalk_isolated' | 'drain_district' | 'mass_siphon') => void;
  onMutantDestroyCity: (cityId: string) => void;
  onMutantEngageWave: (waveNumber: number) => void;
  onMutantAutoResolveWave: (tier: BulletHellTierNumber) => void;
  onMutantSideGig: (gigId: string) => void;
  onMutantStartCombat: (enemyType: 'rival_mutant' | 'ai_robot', rivalId?: string) => void;
  onMutantAttemptBreakout: () => void;
  onOpenCasino: () => void;
  // Nepo Baby Privilege
  onSiphonTax: (mode: 'skim' | 'loot') => void;
  onNepoRigJob: (trackId: string) => void;
  onNepoBailOut: () => void;
  onNepoCoverTracks: () => void;
  // Syndicate, Fame, Martial Arts, Longevity & Rivals
  onJoinSyndicate: () => void;
  onSyndicateAction: (action: SyndicateActionId) => void;
  onLaunderDirtyCash: () => void;
  onFameAction: (action: FameActionId) => void;
  onEnrollMartialDiscipline: (disciplineId: MartialDisciplineId) => void;
  onTrainMartialDiscipline: (disciplineId: MartialDisciplineId) => void;
  onTrainMartialArts: () => void;
  onCompeteMartialArts: () => void;
  onLongevityTherapy: () => void;
  onInteractRival: (rivalId: string, action: RivalActionId) => void;
  // Sections 7-12 & 16 Expansion Handlers
  onPrisonAction: (action: 'join_gang' | 'yard_workout' | 'contraband' | 'bribe_guards') => void;
  onLaunchPrisonEscape: () => void;
  onExpungeRecord: () => void;
  onJoinIntelligence: () => void;
  onIntelligenceOp: (opId: 'espionage' | 'intercept_traitor' | 'deploy_mech' | 'divert_budget') => void;
  onLaunchAgencyEspionage: () => void;
  onPromoteIntelligence: () => void;
  onResignIntelligence: () => void;
  onParentingAction: (childId: string, action: ParentingActionId) => void;
  onMarryWithPrenup: (partnerId: string, withPrenup: boolean) => void;
  onDivorceSpouse: (spouseId: string) => void;
  onUpdateWill: (will: WillConfig) => void;
  onDonatePhilanthropy: (causeId: 'medical' | 'scholarships' | 'disaster', amountUsd: number) => void;
  onLobbying: (optionId: 'tax_cut' | 'heat_shield' | 'defense_contract') => void;
  onBuildMegaproject: (projectId: MegaprojectId) => void;
  onVisitHealthcareTier: (tier: HealthcareTier) => void;
  onTreatMedicalInjury: (injuryId: string) => void;
  onLaunchTickerRush: (context: 'market' | 'ipo') => void;
  onLaunchInsiderHack: () => void;
  onLaunchVaultHeist: () => void;
  onLaunchCommandReview: () => void;
  onLaunchPeaceMinigame: () => void;
  onLaunchMnaMinigame: () => void;
  onLaunchMartialTournament: () => void;
  // Owned Housing Move-In, Romance, Retirement, Murder, Popularity, Royalty & Fame
  onMoveIntoOwnedHouse: (uid: string) => void;
  onChargeDatingChannelFee: (nextLife: LifeState) => void;
  onStartDating: (candidate: DatingCandidate) => void;
  onDatingAction: (partnerId: string, actionId: DatingActionId) => void;
  onProposeMarriage: (partnerId: string, ringId: RingTierId) => void;
  onToggleStayAtHome: (spouseId: string) => void;
  onPromoteBestFriend: (personId: string) => void;
  onAttemptMurderNpc: (targetId: string, method: MurderMethodId) => void;
  onAttemptMurderStranger: (method: MurderMethodId) => void;
  onDownsizeResidence: () => void;
  onMentorHeir: (childId: string) => void;
  onWriteMemoir: () => void;
  onEstablishFamilyTrust: () => void;
  onRoyalDuty: (actionId: RoyalDutyActionId) => void;
  onJoinProAthlete: (disciplineId: AthleteDisciplineId) => void;
  onAthleteAction: (actionId: AthleteActionId) => void;
  onJoinSchoolSportClub: (sportId: ProSportId) => void;
  onPracticeSchoolSportClub: () => void;
  onAttemptProTryout: (sportId: ProSportId) => void;
  onTrainProSkill: (skillId: string, intensity: 'normal' | 'intense') => void;
  onTreatProInjury: (mode: 'physical_therapy' | 'surgery' | 'rest' | 'play_through') => void;
  onRequestProTrade: () => void;
  onNegotiateProContract: () => void;
  onTakeProPed: (pedType: 'stamina_booster' | 'anabolic_cycle') => void;
  onPlayLeagueMatch: () => void;
  onRetireProAthlete: (nextPath: 'clean' | 'coach' | 'analyst' | 'owner') => void;
  onCreateSocialAccount: (platformId: SocialPlatformId) => void;
  onPostSocialContent: (
    platformId: SocialPlatformId,
    category: SocialContentCategory,
    opts?: { viralTrend?: boolean; collab?: boolean }
  ) => void;
  onBuySocialFollowers: (platformId: SocialPlatformId) => void;
  onAppealSocialBan: (platformId: SocialPlatformId) => void;
  onHandleSponsorOffer: (offerId: string, accept: boolean) => void;
  onBecomeOfficialInfluencer: () => void;
  onLaunchInfluencerMerch: () => void;
  onJoinCelebrity: (branch: CelebrityBranchId) => void;
  onCelebrityAction: (actionId: CelebrityActionId) => void;
  onFamousCeoAction: (actionId: FamousCeoActionId) => void;
  // Mutant Minigames & New God of the World Sandbox
  onLaunchMutantMinigame: (kind: MutantMinigameKind) => void;
  onSeedHumanity: (target: 'VN' | 'US' | 'KR' | 'JP' | 'UK' | 'ALL') => void;
  onSetWorldLaw: (lawId: GodLawId) => void;
  onPerformGodAction: (action: 'miracle' | 'cataclysm' | 'prophet') => void;
  onBuildCosmicMegastructure: (id: MegastructureId) => void;
  onLaunchLeviathanBattle: () => void;
  onEnterEternalSlumber: () => void;
  onAnointChampion: (realmCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK') => void;
  onResurrectLovedOne: (personId: string) => void;
  onInteractDemigod: (demigodId: string, action: 'bless' | 'strip' | 'banish') => void;
  onDuelRebelliousArchon: (demigod: PantheonDemigod) => void;
}

export const SocialActionBtn: React.FC<{
  icon: ActionIconName;
  label: string;
  disabled?: boolean;
  testId?: string;
  onClick: () => void;
}> = ({ icon, label, disabled, testId, onClick }) => (
  <button
    type="button"
    disabled={disabled}
    data-testid={testId}
    onClick={onClick}
    className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-2.5 text-left hover:bg-slate-50 active:scale-[0.98] transition-all disabled:opacity-50 disabled:bg-slate-100"
  >
    <ActionLogo name={icon} size={32} />
    <span className="text-xs font-bold text-slate-800 leading-snug">{label}</span>
  </button>
);

export const ActivityRow: React.FC<{
  icon: ActionIconName;
  title: string | { en: string; vi: string };
  subtitle: { en: string; vi: string };
  disabled?: boolean;
  onClick: () => void;
  lang: Language;
}> = ({ icon, title, subtitle, disabled, onClick, lang }) => {
  const titleStr = typeof title === 'string' ? title : title[lang];
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="w-full flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] transition-all disabled:opacity-45"
    >
      <div className="flex items-center gap-3 min-w-0">
        <ActionLogo name={icon} size={36} />
        <div className="min-w-0">
          <div className="text-sm font-bold text-slate-900 leading-snug">{titleStr}</div>
          <div className="text-xs text-slate-500 leading-snug">{subtitle[lang]}</div>
        </div>
      </div>
      <span className="text-slate-400 text-xs font-bold shrink-0">→</span>
    </button>
  );
};
