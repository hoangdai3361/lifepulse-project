export type Language = 'en' | 'vi';
export type Currency = 'USD' | 'VND';
export type Gender = 'male' | 'female' | 'nonbinary';
export type LifeClass = 'poor' | 'average' | 'middle' | 'wealthy' | 'elite';
export type FamilyBackground = LifeClass;

export type AvatarRaceId =
  | 'southeast_asian'
  | 'east_asian'
  | 'european'
  | 'black_african'
  | 'hispanic_latino'
  | 'south_asian'
  | 'middle_eastern';

export type SkinToneId =
  | 'porcelain'
  | 'fair_warm'
  | 'light_golden'
  | 'light_olive'
  | 'warm_tan'
  | 'medium_caramel'
  | 'rich_bronze'
  | 'deep_chestnut'
  | 'dark_mahogany'
  | 'deep_ebony';

export type HairColorId =
  | 'jet_black'
  | 'dark_espresso'
  | 'chestnut_brown'
  | 'golden_blonde'
  | 'platinum_blonde'
  | 'auburn_ginger'
  | 'ash_silver'
  | 'burgundy_rose';

export type EyeColorId =
  | 'dark_brown'
  | 'warm_brown'
  | 'amber'
  | 'hazel'
  | 'emerald_green'
  | 'ocean_blue'
  | 'storm_gray';

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface Stats {
  happiness: number;
  health: number;
  smarts: number;
  looks: number;
}

export interface StatDelta {
  happiness?: number;
  health?: number;
  smarts?: number;
  looks?: number;
  cash?: number;
  karma?: number;
  sanity?: number;
  stress?: number;
  power?: number;
  threat?: number;
}

export interface FloatingStatPill {
  id: string;
  stat: keyof Stats | 'cash' | 'sanity' | 'stress' | 'karma' | 'power' | 'threat';
  delta: number;
}

export interface ActionResultPopup {
  id: string;
  icon: ActionIconName;
  title: LocalizedText;
  subtitle?: LocalizedText;
  narrative: LocalizedText;
  tone: LogEntry['tone'];
  deltas: FloatingStatPill[];
  missedGoodChance?: boolean;
  disappointmentKind?: DisappointmentPopupKind;
  hideActionOutcomeLabel?: boolean;
}

export type ActionIconName =
  | 'ageUp'
  | 'occupation'
  | 'education'
  | 'relationships'
  | 'assets'
  | 'activities'
  | 'healthMind'
  | 'gym'
  | 'library'
  | 'meditate'
  | 'doctor'
  | 'surgery'
  | 'nightlife'
  | 'vacation'
  | 'lottery'
  | 'casino'
  | 'crime'
  | 'realestate'
  | 'vehicles'
  | 'investments'
  | 'partTime'
  | 'promote'
  | 'retire'
  | 'graveyard'
  | 'newLife'
  | 'prison'
  | 'pet'
  | 'baby'
  | 'ring'
  | 'gift'
  | 'talk'
  | 'lixi'
  | 'rentToggle'
  | 'renovate'
  | 'sellProperty'
  | 'studyHarder'
  | 'schoolClub'
  | 'skipClass'
  | 'tuitionHelp'
  | 'dropOut'
  | 'workHarder'
  | 'askRaise'
  | 'networkBoss'
  | 'slackOff'
  | 'resign'
  | 'ceoCrown'
  | 'rnd'
  | 'marketing'
  | 'acquisition'
  | 'corporateLoan'
  | 'ipoBell'
  | 'dividend'
  | 'sellShares'
  | 'buyback'
  | 'hrPayroll'
  // New 8-part expansion icons
  | 'emigrate'
  | 'politics'
  | 'campaign'
  | 'decree'
  | 'war'
  | 'peace'
  | 'askMoney'
  | 'coworker'
  | 'heartToHeart'
  | 'rumor'
  | 'businessTogether'
  | 'jobReferral'
  | 'megaMansion'
  | 'castle'
  | 'island'
  | 'skyscraper'
  | 'smartCity'
  | 'hypercar'
  | 'privateJet'
  | 'gigaYacht'
  | 'masterpiece'
  | 'sportsTeam'
  | 'spaceStation'
  | 'mutant'
  | 'sanity'
  | 'worldDestroyer'
  | 'nepoCrown'
  | 'siphonTax'
  | 'rubberStamp'
  | 'coverTracks'
  | 'entranceExam'
  | 'studyAbroad'
  | 'scholarship'
  | 'olympiad'
  | 'studentCouncil'
  | 'varsitySports'
  | 'volunteering'
  | 'roboticsClub'
  | 'artsMusic'
  | 'bluechip'
  | 'gold'
  | 'insiderTrade'
  | 'syndicate'
  | 'launder'
  | 'fameStar'
  | 'audition'
  | 'worldTour'
  | 'celebBrand'
  | 'martialArts'
  | 'longevity'
  | 'legacy'
  | 'rival'
  | 'sabotage'
  // Military, Police, 12 Side Gigs & Mutant Overhaul icons
  | 'military'
  | 'police'
  | 'enlist'
  | 'policeAcademy'
  | 'rankInsignia'
  | 'commandPuzzle'
  | 'powerAbuse'
  | 'sideGigDriver'
  | 'sideGigBarista'
  | 'sideGigCashier'
  | 'sideGigPet'
  | 'sideGigEvent'
  | 'sideGigTutor'
  | 'sideGigDev'
  | 'sideGigDesign'
  | 'sideGigStream'
  | 'sideGigTrainer'
  | 'sideGigModder'
  | 'sideGigQuant'
  | 'mutantHub'
  | 'soulOrb'
  | 'cityDestroy'
  | 'militaryWave'
  | 'aiRobot'
  | 'mutantRival'
  | 'combatBlast'
  | 'combatBarrier'
  | 'combatOverdrive'
  | 'combatEmp'
  | 'containmentBreakout'
  // New Sections 7-12 & 16 Expansion icons
  | 'courtroom'
  | 'prisonEscape'
  | 'prisonGang'
  | 'contraband'
  | 'expunge'
  | 'intelligence'
  | 'blackBudget'
  | 'tutor'
  | 'prenup'
  | 'willDoc'
  | 'philanthropy'
  | 'lobbying'
  | 'megaproject'
  | 'stress'
  | 'clinicPublic'
  | 'clinicPrivate'
  | 'clinicVip'
  | 'worldCrisis'
  | 'vaultHack'
  | 'timingStrike'
  | 'tickerRush'
  | 'diplomacyTug'
  // Direct Company Ownership & Polish Expansion icons
  | 'injectCapital'
  | 'foundStartup'
  | 'buyoutCompany'
  | 'saveSlots'
  | 'ribbonGallery'
  | 'worldNews'
  | 'autoResolve'
  // Part II Gameplay Systems icons
  | 'productLaunch'
  | 'diplomacyMatrix'
  | 'sanctions'
  | 'cyberWar'
  | 'defcon'
  | 'cabal'
  | 'marketRig'
  | 'proxyWar'
  | 'projectChimera'
  | 'blackMarket'
  | 'mutagenSerum'
  | 'blackmailDossier'
  | 'militaryPrototype'
  | 'biographyChart'
  // Education Overhaul icons
  | 'studyQuiz'
  | 'giftedSchool'
  | 'boardingSchool'
  | 'highSchoolExam'
  | 'doubleMajor'
  | 'campusResearch'
  | 'workStudy'
  | 'cheatExam'
  | 'studyExchange'
  | 'postgrad'
  | 'phdDefense'
  | 'languageCert'
  | 'licenseCert'
  | 'publication'
  | 'alumniNetwork'
  // Rental Housing, Living Expenses & Bullet-Hell icons
  | 'rentRoom'
  | 'rentStudio'
  | 'rentApartment'
  | 'rentTownhouse'
  | 'rentPenthouse'
  | 'rentMansion'
  | 'homeless'
  | 'askRent'
  | 'groceries'
  | 'internet4g'
  | 'carGas'
  | 'transit'
  | 'bulletHell'
  | 'shockwave'
  // Romance, Marriage & Dual-Income icons
  | 'findLove'
  | 'dateNight'
  | 'weekendGetaway'
  | 'couplesCounseling'
  | 'weddingTier'
  | 'stayAtHome'
  | 'bestFriend'
  // Retirement & Senior Life icons
  | 'downsizeHome'
  | 'mentorHeir'
  | 'publishMemoir'
  | 'familyTrust'
  // Murder System icons
  | 'murderPoison'
  | 'murderAccident'
  | 'murderAmbush'
  | 'hireHitman'
  // UK Royalty, Popularity, Celebrity, Pro Athlete & Famous CEO icons
  | 'royalCrown'
  | 'stateBanquet'
  | 'royalTour'
  | 'royalParliament'
  | 'royalScandal'
  | 'abdicate'
  | 'popularityStar'
  | 'proAthlete'
  | 'championshipCup'
  | 'recordAlbum'
  | 'worldTour'
  | 'blockbusterFilm'
  | 'megaStream'
  | 'ceoKeynote'
  | 'ceoInterview'
  | 'ceoManifesto'
  | 'billionaireSummit'
  // Mutant Overhaul & New God of the World icons
  | 'mutantAwakening'
  | 'soulHarvestGame'
  | 'sanityStabilize'
  | 'mindInfiltration'
  | 'destroyHumanityBoss'
  | 'apotheosis'
  | 'divineCreation'
  | 'pantheon'
  | 'seedHumanity'
  | 'worldLawHarmony'
  | 'worldLawMutant'
  | 'worldLawDread'
  | 'divineMiracle'
  | 'divineCataclysm'
  | 'divineProphet'
  | 'megastructureRings'
  | 'megastructureDyson'
  | 'megastructureCitadel'
  | 'anointDemigod'
  | 'resurrectLovedOne'
  | 'cosmicLeviathan'
  | 'eternalSlumber'
  | 'ghostHaunting'
  | 'robberMugging'
  | 'homeInvasion'
  | 'serialStalker'
  | 'moralDilemma'
  | 'emergencyRescue'
  | 'schoolDrama'
  | 'landlordRent'
  | 'officePolitics'
  | 'commuteTraffic'
  | 'scamAlert'
  | 'familyParenting'
  | 'seniorLife'
  | 'movingOut'
  | 'classroomReportCard'
  | 'academicOlympiad'
  | 'schoolRomance'
  | 'dormRoommates'
  | 'familyDinner'
  | 'holidayReunion'
  | 'parentingMilestone'
  | 'familyCrisis'
  // Corporate Business Overhaul & Bankruptcy icons
  | 'corpCredibility'
  | 'productPortfolio'
  | 'supplierNetwork'
  | 'facilitiesPayroll'
  | 'businessConsultant'
  | 'corporateLoanDebt'
  | 'productRecall'
  | 'bankruptcyAlert'
  // Pro Athlete, Sports Minigames, Hall of Fame & Influencer Rework icons
  | 'sportBadminton'
  | 'sportVolleyball'
  | 'sportFootball'
  | 'sportBasketball'
  | 'scoutDraft'
  | 'proRehab'
  | 'hallOfFame'
  | 'socialMediaHub'
  | 'verifiedCreator'
  | 'brandSponsorship'
  // Global Multi-Discipline Martial Arts & 4-Tier Tournament icons
  | 'maVovinam'
  | 'maKarate'
  | 'maTaekwondo'
  | 'maJudo'
  | 'maBoxing'
  | 'maMuayThai'
  | 'maBjj'
  | 'maKungFu'
  | 'tourneyTown'
  | 'tourneyProvince'
  | 'tourneyNational'
  | 'tourneyGlobal'
  | 'modelScout'
  | 'appearanceBullying'
  | 'appearanceCyberbully'
  | 'appearanceLoveLetter'
  | 'appearanceAdmiration'
  | 'appearanceWorkplaceRomance'
  | 'missedChance'
  | 'academicProdigy'
  | 'tutoringHustle'
  | 'scamTrap'
  | 'everydayBlunder'
  | 'headhunterPoach'
  | 'missed_chance_badge'
  | 'fumbled_chance_badge'
  | 'scammed_badge'
  | 'opportunityEquity'
  | 'fleaMarketTreasure'
  | 'liveAuditionSpotlight'
  | 'vipElevatorPitch'
  | 'school_gym_bully_badge'
  | 'parentMemorial';

export interface ParentDeathEvent {
  id: string;
  personId: string;
  name: string;
  role: 'mother' | 'father';
  ageAtDeath: number;
  causeOfDeath: LocalizedText;
  relationshipAtDeath: number;
  happinessLoss?: number;
  annualHappinessLoss?: number;
  griefYears?: number;
  grossEstateUsd: number;
  countryCode: string;
  taxRate: number;
  taxAmountUsd: number;
  netInheritanceUsd: number;
  disinherited: boolean;
  disinheritedReason?: 'estranged' | 'zero_estate';
}

export interface ParentGriefPeriod {
  id: string;
  parentName: string;
  role: 'mother' | 'father';
  annualHappinessLoss: number;
  yearsRemaining: number;
}

export type FamilyDynamicType =
  | 'loving'
  | 'divorced'
  | 'abusive'
  | 'parentless'
  | 'orphan';

export type EventVisualTone = 'danger' | 'good' | 'ordinary';

export type EventOutcomeFeedbackKind = 'ouch' | 'disappointed' | 'none';

export type DisappointmentPopupKind = 'missed_chance' | 'fumbled_chance' | 'scammed';

export type RelationshipRole =
  | 'mother'
  | 'father'
  | 'sibling'
  | 'friend'
  | 'coworker'
  | 'partner'
  | 'spouse'
  | 'child'
  | 'pet';

export interface ChildGroomingStats {
  smarts: number; // 0 - 100
  discipline: number; // 0 - 100
  martialArtsLevel: number; // 0 - 5
  academicPush: boolean;
  careerTrackBonus: boolean;
}

export interface Person {
  id: string;
  name: string;
  role: RelationshipRole;
  gender: Gender;
  age: number;
  relationship: number; // 0 - 100
  alive: boolean;
  petSpecies?: LocalizedText;
  annualIncome?: number; // USD (parents)
  netWorth?: number; // USD (parents)
  jobTitle?: LocalizedText;
  officialTitle?: LocalizedText;
  officialRetired?: boolean;
  hasPrenup?: boolean; // spouse prenup flag
  childStats?: ChildGroomingStats;
  // Expanded Romance, Categorized Relationships, Parenting & Inheritance fields
  personalityTrait?: 'loyal' | 'ambitious' | 'frugal' | 'materialistic';
  looks?: number;
  smarts?: number;
  yearsDated?: number;
  marriedAge?: number;
  preMaritalNetWorthUsd?: number;
  isBestFriend?: boolean;
  stayAtHomeParent?: boolean;
  mentoredCount?: number;
  trustFundUsd?: number;
  race?: AvatarRaceId;
  skinTone?: SkinToneId;
  hairColor?: HairColorId;
  eyeColor?: EyeColorId;
}

export type NepoRankId =
  | 'village'
  | 'town'
  | 'province'
  | 'multiprovince'
  | 'national'
  | 'pm';

export interface NepoState {
  isNepoBaby: boolean;
  rankId: NepoRankId;
  patronParentId: string;
  patronRetired: boolean;
  protectionActive: boolean;
  auditHeat: number; // 0 - 100
  totalSiphonedUsd: number;
  yearlySiphonsUsed: number;
}

export type EducationStage =
  | 'none'
  | 'elementary'
  | 'high_school'
  | 'university'
  | 'graduated';

export type MajorId =
  | 'cs'
  | 'medicine'
  | 'law'
  | 'business'
  | 'engineering'
  | 'science'
  | 'arts'
  | 'education';
export type UniversityTier = 'low' | 'mid' | 'high';
export type ExtracurricularId =
  | 'olympiad'
  | 'council'
  | 'sports'
  | 'volunteer'
  | 'robotics'
  | 'arts_music';

export interface EntranceExamRecord {
  countryCode: string;
  examSystem: 'vn_thpt' | 'us_sat' | 'kr_suneung' | 'jp_kyotsu' | 'uk_alevel';
  primaryScore: number; // VN /30, US SAT 400-1600, KR /400, JP /900, UK UCAS 48-168
  secondaryMetric?: number; // KR grade (1.0-9.0) or JP Hensachi (35-75)
  displayLabel: LocalizedText;
  combinationId?: string; // e.g. 'A00', 'A01', 'D01', 'B00', 'C00'
  aLevelGrades?: string; // e.g. 'A*AA'
  subjectBreakdown: Array<{
    subjectName: LocalizedText;
    scoreLabel: string;
  }>;
}

export type K12SchoolTier = 'public' | 'gifted' | 'boarding';
export type OlympiadDisciplineId =
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'informatics'
  | 'debate';
export type OlympiadLevel = 'city' | 'national' | 'international';
export type OlympiadMedalTier = 'bronze' | 'silver' | 'gold';

export interface OlympiadMedalRecord {
  id?: string;
  discipline: OlympiadDisciplineId;
  level: OlympiadLevel;
  medal: OlympiadMedalTier;
  yearAge: number;
}

export type PostgradProgramId = 'master' | 'mba' | 'md' | 'jd' | 'phd';
export type LanguageCertId = 'ielts' | 'toefl' | 'topik' | 'jlpt' | 'cefr';
export type ProfessionalLicenseId =
  | 'cfa_cpa'
  | 'bar_exam'
  | 'medical_board'
  | 'ai_cloud'
  | 'command_staff';

export interface ActivePostgradState {
  programId: PostgradProgramId;
  yearsDone: number;
  durationYears: number;
  readyForDefense: boolean;
}

export interface LanguageCertRecord {
  id: LanguageCertId;
  levelLabel: string;
  numericTier: number;
  topTier: boolean;
}

export interface AlumniContact {
  id: string;
  name: string;
  universityName: LocalizedText;
  roleTitle: LocalizedText;
  roleKind: 'recruiter' | 'mentor' | 'investor';
  bond: number;
  helpUsedThisYear?: boolean;
}

export interface EducationState {
  stage: EducationStage;
  schoolName: LocalizedText | null;
  major: MajorId | null;
  uniYearsDone: number;
  hasDegree: boolean;
  degreeMajor: MajorId | null;
  gpa: number; // 0 - 100
  primaryGpa: number | null; // 0.0 - 4.0 (Ages 6-10, null before Age 6)
  middleSchoolGpa: number | null; // 0.0 - 4.0 (Ages 11-14, null before Age 11)
  highSchoolGpa: number | null; // 0.0 - 4.0 (Ages 15-17, null before Age 15)
  uniGpa: number | null; // 0.0 - 4.0 (null until university)
  uniGraduationGpa: number | null; // 0.0 - 4.0 frozen upon graduation
  primaryHonorRoll?: boolean;
  extracurricularScore: number; // 0 - 100
  extracurricularIds: ExtracurricularId[];
  universityId: string | null;
  universityTier: UniversityTier | null;
  universityCountryCode: string | null;
  homeCountryCode: string | null;
  isStudyAbroad: boolean;
  meritScholarshipPct: number | null; // 0 - 100 (null before High School Age 15)
  postGradVisaPending: boolean;
  entranceExamsByCountry: Partial<Record<string, EntranceExamRecord>>;
  graduatedPoliceAcademy?: boolean;
  popularity: number; // 0 - 100
  studentLoan: number; // USD (total combined loan)
  // Education Overhaul fields
  schoolTier?: K12SchoolTier;
  highSchoolExamTaken?: boolean;
  highSchoolExamPassed?: boolean;
  olympiadMedals?: OlympiadMedalRecord[];
  olympiadScholarshipBonusPct?: number; // +10% to +35%
  directAdmissionUnlocked?: boolean;
  secondaryMajor?: MajorId | null;
  secondaryMajorKind?: 'minor' | 'double' | null;
  academicProbation?: boolean;
  cheatWarnings?: number;
  disciplinaryWarnings?: number;
  expelledFromUni?: boolean;
  exchangeCountryCode?: string | null;
  exchangeCompleted?: boolean;
  govStudentLoan?: number; // USD
  privateStudentLoan?: number; // USD
  activePostgrad?: ActivePostgradState | null;
  completedPostgrads?: PostgradProgramId[];
  languageCerts?: LanguageCertRecord[];
  licenses?: ProfessionalLicenseId[];
  publicationsCount?: number;
  patentsCount?: number;
  annualPatentRoyaltyUsd?: number;
  academicPrestige?: number; // 0 - 100
  sciencePrizeWon?: boolean;
  alumniContacts?: AlumniContact[];
  alumniReferralActive?: boolean;
  hasFullRideScholarship?: boolean;
  skippedGradesCount?: number;
}

export interface CareerState {
  trackId: string;
  title: LocalizedText;
  levelIndex: number;
  salary: number; // USD per year
  performance: number; // 0 - 100
  supervisorApproval: number; // 0 - 100
  yearsInJob: number;
  isPartTime: boolean;
  retired: boolean;
  pension: number; // USD per year
  isCeo?: boolean;
  isPresident?: boolean;
}

export type EmployeePayTier = 'below_market' | 'competitive' | 'above_market' | 'top_talent';
export type MarketCycle = 'bull' | 'sideways' | 'recession';

export type ProductCategoryId =
  | 'ai_model'
  | 'smartphone'
  | 'autonomous_ev'
  | 'breakthrough_drug'
  | 'blockbuster_game';

export type ProductPricingTier = 'budget' | 'mass_market' | 'luxury';

export interface LaunchedProductRecord {
  id: string;
  name: string;
  categoryId: ProductCategoryId;
  pricingTier: ProductPricingTier;
  rdBudgetUsd: number;
  marketingBlitz: boolean;
  launchedAge: number;
  reception: 'viral_hit' | 'steady' | 'recall';
  revenueImpactPct: number;
  stockImpactPct: number;
}

export type MacroEconomyCycle = 'expansion' | 'stable' | 'high_inflation' | 'recession';

export type ProductLifecycleStage = 'launch' | 'growth' | 'mature' | 'declining';

export type FacilityKind = 'office' | 'warehouse' | 'factory';

export type MoraleActivityId = 'team_building' | 'staff_bonus' | 'executive_retreat';

export interface SupplierOption {
  id: string;
  tier: 'bargain' | 'standard' | 'reliable' | 'elite';
  name: LocalizedText;
  unitCostUsd: number;
  quality: number; // 0 - 100
  minCredibility: number; // 0 - 100
  reliability: number; // 0 - 100
  defectRiskPct: number; // 0 - 100
}

export interface CompanyProduct {
  id: string;
  templateId: string;
  name: LocalizedText;
  lifecycleStage: ProductLifecycleStage;
  yearsActive: number;
  demand: number; // 0 - 100
  competition: number; // 0 - 100
  quality: number; // 0 - 100
  unitPriceUsd: number;
  marketBasePriceUsd: number;
  productionUnits: number;
  marketingBudgetUsd: number;
  supplierId: string;
  suppliers: SupplierOption[];
  perishableDecayPct: number; // 50 - 100 (% of unsold inventory written off at year end)
  retired: boolean;
  lastUnitsProduced: number;
  lastUnitsSold: number;
  lastRevenueUsd: number;
  lastCogsUsd: number;
  lastWriteOffUsd: number;
}

export interface CompanyFacility {
  id: string;
  kind: FacilityKind;
  name: LocalizedText;
  level: number; // 1 - 5
  capacityUnits: number;
  staffCap: number;
  annualRentUsd: number;
  bookValueUsd: number;
  owned: boolean;
}

export interface ConsultantProductAdvice {
  productId: string;
  productName: LocalizedText;
  forecastDemandPct: number;
  minRecommendedPriceUsd: number;
  maxRecommendedPriceUsd: number;
  suggestedUnits: number;
  supplierWarning: LocalizedText | null;
}

export interface ConsultantReport {
  yearAge: number;
  macroForecast: MacroEconomyCycle;
  advisorNote: LocalizedText;
  productAdvice: ConsultantProductAdvice[];
}

export interface CorporateFiscalReport {
  yearAge: number;
  companyName: LocalizedText;
  macroCycle: MacroEconomyCycle;
  unitsProduced: number;
  unitsSold: number;
  unsoldWriteOffUsd: number;
  grossRevenueUsd: number;
  cogsUsd: number;
  payrollUsd: number;
  facilityOverheadUsd: number;
  marketingUsd: number;
  rndMaintenanceUsd: number;
  debtInterestUsd: number;
  corporateTaxUsd: number;
  netProfitUsd: number;
  cashReservesAfterUsd: number;
  consecutiveLossYears: number;
  credibilityBefore: number;
  credibilityAfter: number;
  headlineNote: LocalizedText;
}

export interface CorporateBankruptcySummary {
  yearAge: number;
  companyName: LocalizedText;
  reason: 'five_loss_years' | 'insolvency';
  liquidationProceedsUsd: number;
  totalLiabilitiesUsd: number;
  personalCashSeizedUsd: number;
  unpaidDebtCarriedUsd: number;
  popularityDrop: number;
  banUntilAge: number;
  divorced: boolean;
}

export interface CorporateDilemmaChoice {
  id: string;
  label: LocalizedText;
  costUsd?: number;
  hint?: LocalizedText;
}

export interface CorporateDilemmaEvent {
  id: string;
  scenarioId:
    | 'product_flaw_recall'
    | 'supplier_bankruptcy'
    | 'worker_union_demand'
    | 'rival_acquisition_offer'
    | 'tax_audit'
    | 'regulatory_fine';
  icon: ActionIconName;
  title: LocalizedText;
  prompt: LocalizedText;
  offerAmountUsd?: number;
  choices: CorporateDilemmaChoice[];
}

export interface CompanyState {
  id: string;
  name: LocalizedText;
  sector: LocalizedText;
  trackId: string;
  foundedAge: number;
  valuation: number; // USD
  annualRevenue: number; // USD
  operatingExpenses: number; // USD
  netProfit: number; // USD
  cashReserves: number; // USD
  debt: number; // USD
  marketSharePct: number; // 0.1 - 100
  employeeMorale: number; // 0 - 100
  employeeCompetence?: number; // 0 - 100
  brandReputation: number; // 0 - 100
  boardApproval: number; // 0 - 100
  credibility?: number; // 0 - 100 (Tín nhiệm)
  consecutiveLossYears?: number; // 0 - 5 (Bankruptcy at 5)
  macroCycle?: MacroEconomyCycle;
  employees: number;
  payTier: EmployeePayTier;
  ceoSalary: number; // USD (100,000 - 5,000,000+)
  ceoBonusPct: number; // 0 - 100
  dividendPayoutPct: number; // 0 - 60
  rndLevel: number;
  consecutiveProfitYears: number;
  acquiredIds: string[];
  marketCycle: MarketCycle;
  isPublic: boolean;
  exchangeName: string; // e.g. 'HOSE (VN-Index)' | 'NASDAQ'
  ticker: string;
  stockPrice: number; // USD
  prevStockPrice: number; // USD
  totalShares: number;
  ceoOwnershipPct: number; // 0 - 1
  ipoYearAge: number | null;
  yearlyActionsUsed: number;
  launchedProducts?: LaunchedProductRecord[];
  products?: CompanyProduct[];
  facilities?: CompanyFacility[];
  lastFiscalReport?: CorporateFiscalReport | null;
  consultantReport?: ConsultantReport | null;
  consultantUsedThisYear?: boolean;
  auditUsedThisYear?: boolean;
  moraleActivityUsedThisYear?: boolean;
  loanBorrowedThisYear?: boolean;
}

export interface WarState {
  enemyCode: string;
  enemyName: LocalizedText;
  yearsAtWar: number;
  militaryStrength: number; // 0 - 100
  enemyStrength: number; // 0 - 100
  casualties: number;
}

export type DiplomaticStatus = 'allied' | 'friendly' | 'neutral' | 'sanctioned' | 'at_war';

export interface DiplomaticRelation {
  countryCode: string;
  status: DiplomaticStatus;
  score: number; // 0 - 100
}

export interface PresidencyState {
  countryCode: string;
  termStartAge: number;
  taxRatePct: number; // 10 - 55
  budgets: {
    healthcare: number; // 5 - 50
    education: number; // 5 - 50
    military: number; // 5 - 50
    infrastructure: number; // 5 - 50
  };
  publicApproval: number; // 0 - 100
  gdpUsd: number; // USD
  gdpGrowthPct: number;
  activeWar: WarState | null;
  warsWon: number;
  warsLost: number;
  embezzledTotalUsd: number;
  yearlyActionsUsed: number;
  diplomacy?: Record<string, DiplomaticRelation>;
  defconLevel?: 5 | 4 | 3 | 2 | 1;
}

export type PropertyHousingStatus = 'live_in' | 'rent_out';

export interface OwnedAsset {
  uid: string;
  templateId: string;
  category: 'vehicle' | 'realestate';
  icon?: ActionIconName;
  name: LocalizedText;
  purchasePrice: number; // USD
  currentValue: number; // USD
  annualUpkeep: number; // USD
  condition: number; // 0 - 100
  purchasedAge: number;
  housingStatus?: PropertyHousingStatus;
  renovationCount?: number;
  lastRenovatedAge?: number;
  rentYieldPct?: number;
  haunted?: boolean;
  countryCode?: string;
}

export type InvestmentId = 'savings' | 'index' | 'bluechip' | 'gold' | 'crypto';

export interface InvestmentHolding {
  id: InvestmentId;
  balance: number; // USD
  totalDeposited: number; // USD
  lastReturnPct: number;
}

export interface SyndicateState {
  countryCode: string;
  clanName: LocalizedText;
  rankIndex: number; // 0: Associate .. 4: Syndicate Boss
  heat: number; // 0 - 100
  yearsInSyndicate: number;
  totalLaunderedUsd: number;
}

export interface FameState {
  level: number; // 0 - 100
  fans: number;
  category: 'none' | 'idol' | 'actor' | 'athlete' | 'creator' | 'model';
  hasBrand: boolean;
  brandValuationUsd: number;
  toursCompleted: number;
}

export type MartialDisciplineId =
  | 'vovinam'
  | 'karate'
  | 'taekwondo'
  | 'judo'
  | 'boxing'
  | 'muay_thai'
  | 'bjj'
  | 'kung_fu';

export type TournamentTierId = 'town' | 'province' | 'national' | 'global';

export interface EnrolledDisciplineState {
  id: MartialDisciplineId;
  beltIndex: number; // 0..5 (Novice -> Grandmaster)
  sessionsTrained: number;
  trainedThisYear: boolean;
}

export interface MartialArtsProfile {
  enrolledDisciplines: Partial<Record<MartialDisciplineId, EnrolledDisciplineState>>;
  combatMaxHp: number;
  combatAttack: number;
  pendingTournamentTier: TournamentTierId | null;
  pendingInviteTier: TournamentTierId | null;
  tournamentYearlyTrainedCount: number;
  competedThisYear: boolean;
  worldTitlesWon: number;
  tournamentsWon: number;
}

export interface MartialArtsState {
  styleId: 'vovinam' | 'taekwondo' | 'karate' | 'boxing' | 'mma' | MartialDisciplineId;
  styleName: LocalizedText;
  beltIndex: number; // 0..5 (Novice -> Grandmaster)
  tournamentsWon: number;
}

export type RivalStage = 'school' | 'coworker' | 'ceo' | 'politics';

export interface RivalPerson {
  id: string;
  name: string;
  gender: Gender;
  age: number;
  stage: RivalStage;
  title: LocalizedText;
  hostility: number; // 0 - 100
  powerScore: number; // 0 - 100
  defeated: boolean;
}

export interface MilitaryServiceState {
  status: 'none' | 'enlisted' | 'completed';
  yearsServed: number; // 0..2
  performance: number; // 0..100
  completedAtAge: number | null;
}

export type UniformedBranch = 'military' | 'police';

export interface UniformedState {
  branch: UniformedBranch;
  rankIndex: number; // 0 (Thiếu úy) .. 11 (Đại tướng)
  yearsInRank: number;
  approval: number; // 0..100
  inspectionHeat: number; // 0..100
  commendationMedals: number;
  commandPuzzlePassed: boolean;
  totalAbuseUsd: number;
  yearlyAbuseUsed: number;
}

export type MutantArchetype =
  | 'soul_reaper'
  | 'psionic'
  | 'omega_plasma'
  | 'void_shadow';

export type MutantEvolutionStage =
  | 'dormant'
  | 'awakened'
  | 'apex'
  | 'calamity'
  | 'transcendent';

export interface MutantRivalEntity {
  id: string;
  name: string;
  archetype: MutantArchetype;
  power: number;
  defeated: boolean;
}

export interface MutantState {
  archetype: MutantArchetype;
  power: number;
  threatLevel: number; // 0..100
  destroyedCities: string[];
  militaryWavesDefeated: number; // 0..4
  containmentCaptured: boolean;
  containmentYears: number;
  rivalsDefeated: number;
  robotsDestroyed: number;
  activeRivals: MutantRivalEntity[];
  clearedBulletHellTiers?: number[];
  awakened?: boolean;
  awakeningAge?: number; // randomized 10..16 (< 18)
  awakenedAtAge?: number;
  pendingAwakening?: boolean;
  pendingApotheosis?: boolean;
}

export type MutantMinigameKind =
  | 'soul_siphon_harvest'
  | 'genetic_stabilize'
  | 'mind_infiltration';

export interface MutantMinigameRequest {
  kind: MutantMinigameKind;
  triggeredBySanityCrisis?: boolean;
}

export type GodLawId = 'harmony' | 'mutant_supremacy' | 'absolute_dread';

export type CivilizationEraId =
  | 'age_of_ash'
  | 'age_of_genesis'
  | 'age_of_miracles'
  | 'interstellar_empire';

export type MegastructureId =
  | 'elysium_rings'
  | 'dyson_sphere'
  | 'astral_citadel';

export interface NeoRealmPopulation {
  countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  population: number;
}

export interface PantheonDemigod {
  id: string;
  name: string;
  title: LocalizedText;
  realmCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  origin: 'champion' | 'resurrected';
  originalRole?: RelationshipRole;
  devotion: number; // 0..100
  divineRank: number; // 1..5
  rebellious: boolean;
  banished?: boolean;
}

export interface GodhoodState {
  active: boolean;
  slumberConcluded: boolean;
  ascendedAtAge: number;
  yearsAsGod: number;
  divinePower: number; // Trillions -> Quadrillions scale
  worldPopulation: number;
  realms: NeoRealmPopulation[];
  faith: number; // 0..100
  dread: number; // 0..100
  worldLaw: GodLawId;
  era: CivilizationEraId;
  megastructures: MegastructureId[];
  pantheon: PantheonDemigod[];
  leviathansDefeated: number;
  archonDuelsWon: number;
  miraclesBestowed: number;
  cataclysmsUnleashed: number;
  prophetsGuided: number;
  yearsSinceLastLeviathan: number;
  pendingLeviathanAttack?: boolean;
  pendingArchonRebellionId?: string | null;
}

export type BulletHellTierNumber = 1 | 2 | 3 | 4;
export type CityDefenseDifficultyTier = 'regional' | 'capital' | 'megacity';

export interface BulletHellRequest {
  tier: BulletHellTierNumber;
  reason:
    | 'wave'
    | 'city_assault'
    | 'city_retaliation'
    | 'ambush'
    | 'destroy_humanity'
    | 'outer_void_leviathan'
    | 'rebellious_archon';
  sourceCityName?: LocalizedText;
  cityId?: string;
  cityCountryCode?: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  cityPopulation?: number;
  cityPopulationLabel?: LocalizedText;
  cityDefenseTier?: CityDefenseDifficultyTier;
  cityDefenseStrength?: number; // 1..100
  cityRecommendedPower?: number;
  cityPowerReward?: number;
  cityCashPlunderUsd?: number;
  cityThreatJump?: number;
  godMode?: boolean;
  leviathanTier?: number;
  archonId?: string;
  archonName?: LocalizedText;
}

export interface ActiveMutantCombatState {
  id: string;
  enemyType: 'rival_mutant' | 'ai_robot';
  enemyId?: string;
  enemyName: LocalizedText;
  enemySubtitle: LocalizedText;
  enemyPower: number;
  playerHp: number;
  playerMaxHp: number;
  playerEnergy: number;
  enemyHp: number;
  enemyMaxHp: number;
  enemyEnergy: number;
  enemyStunned: boolean;
  playerBarrierActive: boolean;
  turn: number;
  logs: LocalizedText[];
  resolved: boolean;
  victory: boolean | null;
  rewardSummary?: LocalizedText;
}

export type RentalHousingTierId =
  | 'shared_room'
  | 'studio_budget'
  | 'two_bed_standard'
  | 'luxury_condo'
  | 'skyline_penthouse'
  | 'ultra_mansion';

export type HousingSituation =
  | 'parents'
  | 'dorm'
  | 'barracks'
  | 'owned'
  | 'rented'
  | 'homeless'
  | 'prison';

export interface HousingState {
  activeRentalTierId: RentalHousingTierId | null;
  livingWithParents: boolean;
  kickedOutByParents: boolean;
  rentCoveredThisYearByParent: boolean;
  parentRentYearsRemaining?: number;
  parentRentTotalTermYears?: number;
  parentRentCompletedMultiYearTerms?: number;
  parentRentSponsorId?: string | null;
  homelessYears: number;
  rentalLooksCarry?: number;
}

export interface AnnualExpenseBreakdown {
  countryCode: string;
  grossIncomeUsd: number;
  taxDeductedUsd: number;
  netIncomeUsd: number;
  effectiveTaxRatePct: number;
  housingSituation: HousingSituation;
  housingLabel: LocalizedText;
  housingRentUsd: number;
  rentCoveredByParents: boolean;
  groceriesUsd: number;
  gymActive: boolean;
  gymMembershipUsd: number;
  internet4gUsd: number;
  transportMode: 'transit' | 'car_gas';
  transportUsd: number;
  otherUpkeepUsd: number;
  totalExpensesUsd: number;
  netSavingsUsd: number;
  spouseNetIncomeUsd?: number;
  spouseRentShareUsd?: number;
  pensionIncomeUsd?: number;
  royaltyIncomeUsd?: number;
  alimonyPaidUsd?: number;
}

export interface LogEntry {
  id: string;
  age: number;
  text: LocalizedText;
  tone: 'neutral' | 'positive' | 'negative' | 'milestone' | 'crime';
  icon?: ActionIconName;
  amountUsd?: number;
  expenseBreakdown?: AnnualExpenseBreakdown;
}

export interface EventOutcome {
  weight: number;
  text: LocalizedText;
  effects: StatDelta;
  addPartner?: boolean;
  addFriend?: boolean;
  addPrisonYears?: number;
  causeDeath?: LocalizedText;
  setStoryFlag?: string;
  startCareerTrackId?: string;
  companyEffects?: {
    cashDelta?: number;
    revenueFactor?: number;
    moraleDelta?: number;
    reputationDelta?: number;
    boardDelta?: number;
    marketShareDelta?: number;
  };
  nepoEffects?: {
    auditHeatDelta?: number;
    confiscateCashPct?: number;
    clearAudit?: boolean;
    fleeCountry?: boolean;
  };
  feedbackCue?: EventOutcomeFeedbackKind;
  disappointmentKind?: DisappointmentPopupKind;
}

export interface EventChoice {
  id: string;
  label: LocalizedText;
  outcomes: EventOutcome[];
}

export type DangerCueType = 'killer' | 'ghost' | 'crime' | 'lethal';

export interface GameEvent {
  id: string;
  minAge: number;
  maxAge: number;
  category:
    | 'childhood'
    | 'school'
    | 'teen'
    | 'career'
    | 'romance'
    | 'health'
    | 'wealth'
    | 'viral'
    | 'dilemma'
    | 'elder'
    | 'mutant';
  icon: ActionIconName;
  dangerCue?: DangerCueType;
  eventTone?: EventVisualTone;
  title: LocalizedText;
  prompt: LocalizedText;
  requiresJob?: boolean;
  requiresCeo?: boolean;
  requiresPartner?: boolean;
  requiresLivingParent?: boolean;
  requiresInSchool?: boolean;
  requiresRentedProperty?: boolean;
  requiresMutant?: boolean;
  requiredStoryFlag?: string;
  forbiddenStoryFlag?: string;
  hardshipEvent?: boolean;
  requiresMiddleClassOrBelow?: boolean;
  minLooks?: number;
  excludeCareerTrackId?: string;
  choices: EventChoice[];
}

// ==================== MULTI-STAGE BRANCHING EVENTS & INJURIES ====================

export type MedicalInjuryType =
  | 'concussion'
  | 'fractured_ribs'
  | 'stab_wound'
  | 'gunshot_trauma'
  | 'psychological_trauma'
  | 'mutation_sickness';

export interface MedicalInjury {
  id: string;
  type: MedicalInjuryType;
  name: LocalizedText;
  acquiredAge: number;
  healthDrainPerYear: number;
  happinessDrainPerYear: number;
  treatmentCostUsd: number;
  requiresTherapy: boolean;
}

export interface ScheduledStoryArc {
  id: string;
  arcEventId: string;
  triggerAge: number;
  sourceEventId?: string;
}

export type EventQualificationTag =
  | 'martial_arts'
  | 'high_smarts'
  | 'high_health'
  | 'owned_weapon'
  | 'high_security'
  | 'mutant_power'
  | 'god_power'
  | 'high_wealth'
  | 'high_karma';

export interface MultiStageOutcomeModifiers {
  smartsHigh?: number;
  healthHigh?: number;
  karmaHigh?: number;
  stressHigh?: number;
  martialArtsBonus?: number;
  ownedWeaponBonus?: number;
  highSecurityBonus?: number;
  highWealthBonus?: number;
  mutantBonus?: number;
  godBonus?: number;
}

export interface MultiStageTrialTrigger {
  chargeTitle: LocalizedText;
  chargeSummary: LocalizedText;
  severity: 'minor' | 'moderate' | 'severe';
  violent: boolean;
  basePrisonYears: number;
  fineUsd: number;
}

export interface MultiStageEventOutcome {
  weight: number;
  modifiers?: MultiStageOutcomeModifiers;
  text: LocalizedText;
  effects?: StatDelta;
  nextNodeId?: string | null;
  inflictInjury?: MedicalInjuryType;
  clearHaunted?: boolean;
  setHaunted?: boolean;
  setCurseYears?: number;
  setStoryFlag?: string;
  scheduleArc?: {
    arcEventId: string;
    delayMinYears: number;
    delayMaxYears: number;
  };
  triggerTrial?: MultiStageTrialTrigger;
  causeDeath?: LocalizedText;
  popularityDelta?: number;
  familyRelDelta?: number;
  parentRelDelta?: number;
  partnerRelDelta?: number;
  childRelDelta?: number;
  childSmartsDelta?: number;
  gpaDelta?: number;
  extracurricularDelta?: number;
  setPrimaryHonorRoll?: boolean;
  addBestFriend?: boolean;
  addSchoolRival?: boolean;
  addSchoolLover?: boolean;
  acceptConfession?: boolean;
  setAdoptedFamily?: boolean;
  riskPartnerBreakupChance?: number;
  unlockAlumniReferral?: boolean;
  sellHauntedDiscountPct?: number;
  feedbackCue?: EventOutcomeFeedbackKind;
  outcomeSfx?: EventOutcomeFeedbackKind;
  disappointmentKind?: DisappointmentPopupKind;
  condition?: 'high_martial_arts_bully' | 'low_martial_arts_bully';
  minHealthFloor?: number;
  biographyEntry?: LocalizedText;
  disciplinaryWarning?: boolean;
  skipGrade?: boolean;
  salaryRaisePct?: number;
  cashDelta?: number;
  healthDelta?: number;
  happinessDelta?: number;
  smartsDelta?: number;
  looksDelta?: number;
  karmaDelta?: number;
  stressDelta?: number;
  tone?: 'neutral' | 'positive' | 'negative' | 'milestone' | 'crime';
}

export interface MultiStageEventChoice {
  id: string;
  label: LocalizedText;
  costUsd?: number;
  qualificationTag?: EventQualificationTag;
  requiresMutant?: boolean;
  requiresGod?: boolean;
  outcomes: MultiStageEventOutcome[];
}

export interface MultiStageEventNode {
  id: string;
  stageNumber: number;
  title?: LocalizedText;
  onEnterSfx?: EventOutcomeFeedbackKind;
  prompt: LocalizedText;
  choices: MultiStageEventChoice[];
}

export type SchoolLifeBand = 'primary' | 'secondary' | 'high_school' | 'university';

export type MultiStageEventCategory =
  | 'paranormal'
  | 'robbery'
  | 'stalker'
  | 'dilemma'
  | 'arc_followup'
  | 'daily_childhood'
  | 'daily_adulthood'
  | 'daily_family_senior'
  | 'school_life'
  | 'family_life'
  | 'appearance'
  | 'intelligence'
  | 'opportunity'
  | 'legacy_upgraded';

export type Age18ModalStage =
  | 'exam_prompt'
  | 'move_out_prompt'
  | 'rent_picker'
  | 'beg_rejected'
  | 'kicked_out';

export interface MultiStageEventSpec {
  id: string;
  category: MultiStageEventCategory;
  icon: ActionIconName;
  dangerCue?: DangerCueType;
  eventTone?: EventVisualTone;
  title: LocalizedText;
  minAge: number;
  maxAge: number;
  minLooks?: number;
  maxLooks?: number;
  minSmarts?: number;
  maxSmarts?: number;
  totalStages: number;
  entryNodeId: string;
  isFollowUpArc?: boolean;
  excludeFromRandomPool?: boolean;
  requiredSchoolBand?: SchoolLifeBand;
  requiresFamilyDynamic?: FamilyDynamicType | FamilyDynamicType[];
  requiresLivingParent?: boolean;
  requiresAgingParentMinAge?: number;
  requiresLivingFamilyOrSibling?: boolean;
  requiresChildAgeRange?: [number, number];
  requiresHauntedProperty?: boolean;
  requiresOwnedProperty?: boolean;
  requiresPropertyOrRental?: boolean;
  requiresRenting?: boolean;
  requiresEmployed?: boolean;
  requiresEmployedOrGraduated?: boolean;
  requiresPartnerOrSpouse?: boolean;
  requiresChildInSchool?: boolean;
  requiresLuxuryVehicle?: boolean;
  requiresHighCashUsd?: number;
  requiresFamilyAtHome?: boolean;
  requiresHighLooksOrFame?: boolean;
  requiresInSchool?: boolean;
  requiresCareer?: boolean;
  requiresMiddleClassOrBelow?: boolean;
  nodes: Record<string, MultiStageEventNode>;
}

export interface ActiveMultiStageEventState {
  specId: string;
  title: LocalizedText;
  icon: ActionIconName;
  category: MultiStageEventCategory;
  dangerCue?: DangerCueType;
  eventTone?: EventVisualTone;
  currentNodeId: string;
  stageNumber: number;
  totalStages: number;
  lastStepOutcomeText: LocalizedText | null;
  stepLogs: LocalizedText[];
  accumulatedCashUsd: number;
  accumulatedHealthDelta: number;
  accumulatedHappinessDelta: number;
  accumulatedSmartsDelta: number;
  accumulatedKarmaDelta: number;
  inflictedInjuries: MedicalInjuryType[];
  contextVars: Record<string, LocalizedText>;
  dynamicSpec?: MultiStageEventSpec;
}

// ==================== SECTIONS 7-12 & 16 EXPANSION TYPES ====================

export type CriminalRecordType = 'none' | 'non_violent' | 'violent';

export interface PendingTrialState {
  id: string;
  chargeTitle: LocalizedText;
  chargeSummary: LocalizedText;
  severity: 'minor' | 'moderate' | 'severe';
  violent: boolean;
  basePrisonYears: number;
  fineUsd: number;
  source: 'crime' | 'audit' | 'siphon' | 'insider' | 'agency';
  contradictionCaseId: string;
  contradictionWon: boolean;
  contradictionAttempted: boolean;
}

export interface PrisonState {
  inGang: boolean;
  gangName: LocalizedText | null;
  yardWorkouts: number;
  contrabandEarnedUsd: number;
  escapeAttempts: number;
}

export interface IntelligenceAgencyState {
  agencyName: LocalizedText;
  rankIndex: number; // 0 (Field Operative) .. 3 (Agency Director)
  yearsInAgency: number;
  clearanceScore: number; // 0..100
  blackBudgetUsd: number; // agency operational pool
  divertedUsd: number;
  auditHeat: number; // 0..100
  missionsCompleted: number;
  anomaliesNeutralized: number;
}

export type WillDistributionMode = 'equal' | 'single_heir' | 'charity';

export interface WillConfig {
  mode: WillDistributionMode;
  chosenHeirId: string | null;
  familyTrustEstablished?: boolean;
  trustShieldPct?: number; // 0.60 - 0.80
  trustSetupFeePaidUsd?: number;
}

export type RoyalTitleRank = 'prince_princess' | 'duke_duchess' | 'crown_heir' | 'monarch';

export interface RoyaltyState {
  isRoyal: boolean;
  titleRank: RoyalTitleRank;
  sovereignGrantUsd: number;
  abdicated: boolean;
  reigningMonarchParentId: string | null;
  royalScandals: number;
}

export interface SeniorLifeState {
  retiredAge: number | null;
  annualPensionUsd: number;
  isMilitaryOfficerPension: boolean;
  freeStateMedical: boolean;
  nationalHonor: boolean;
  memoirProgress: number; // 0, 1, 2
  memoirPublished: boolean;
  annualBookRoyaltyUsd: number;
  alimonyAnnualUsd: number;
  alimonyYearsLeft: number;
}

export type ProSportId = 'badminton' | 'volleyball' | 'football' | 'basketball';

export type AthleteDisciplineId =
  | ProSportId
  | 'vovinam'
  | 'taekwondo'
  | 'karate_judo'
  | 'boxing'
  | 'mma'
  | 'tennis'
  | 'esports';

export interface SchoolSportClubState {
  sportId: ProSportId;
  level: 'middle_school' | 'high_school' | 'university';
  yearsPlayed: number;
  performance: number; // 0 - 100
  isCaptain: boolean;
}

export type ProAthleteInjuryType =
  | 'acl_tear'
  | 'ankle_sprain'
  | 'rotator_cuff'
  | 'hamstring_pull'
  | 'stress_fracture';

export interface ProAthleteInjury {
  id: string;
  type: ProAthleteInjuryType;
  name: LocalizedText;
  severity: 'mild' | 'moderate' | 'severe';
  acquiredAge: number;
  treated: boolean;
}

export interface ScoutOfferData {
  id: string;
  sportId: ProSportId;
  source: 'high_school_draft' | 'university_draft' | 'club_scout';
  teamName: LocalizedText;
  leagueName: LocalizedText;
  leagueTier?: number; // 1 - 4
  annualSalaryUsd: number;
  signingBonusUsd: number;
  contractYears: number;
}

export interface SportMinigameRequest {
  sportId: ProSportId;
  matchLabel: LocalizedText;
  opponentTeamName: LocalizedText;
  difficulty: number; // 1 - 4 (scales with league tier)
  leagueName?: LocalizedText;
  isChampionship?: boolean;
}

export interface HallOfFameInduction {
  sportId: ProSportId;
  sportName: LocalizedText;
  inductedAtAge: number;
  greatness: number;
  championshipsWon: number;
  mvpsWon: number;
  allStarSelections: number;
  seasonsPlayed: number;
  careerEarningsUsd: number;
}

export interface ProAthleteState {
  disciplineId: AthleteDisciplineId;
  sportId?: ProSportId;
  leagueName?: LocalizedText;
  teamName?: LocalizedText;
  contractSalaryUsd?: number;
  contractYearsLeft?: number;
  fitness?: number; // 0 - 100
  greatness?: number; // 0 - 100
  respect?: number; // 0 - 100
  seasonPerformance?: number; // 0 - 100
  skills?: Record<string, number>; // 4 sport-specific trainable skills (0 - 100)
  activeInjury?: ProAthleteInjury | null;
  seasonsPlayed?: number;
  mvpsWon?: number;
  allStarSelections?: number;
  pedUsed?: boolean;
  pedSuspendedYears?: number;
  pedBannedHallOfFame?: boolean;
  careerEarningsUsd?: number;
  rankIndex: number; // 0..4
  championshipsWon: number;
  injuriesSustained: number;
  endorsementIncomeUsd: number;
  retiredToCoach: boolean;
}

export type SocialPlatformId = 'youtube' | 'tiktok' | 'instagram' | 'twitch';

export type SocialContentCategory =
  | 'vlog'
  | 'gaming'
  | 'comedy'
  | 'fitness'
  | 'beauty_fashion'
  | 'tech_review'
  | 'challenge';

export interface SocialPlatformAccount {
  platformId: SocialPlatformId;
  handle: string;
  followers: number;
  verified: boolean;
  suspended: boolean;
  shadowbanYears: number;
  postsThisYear: number;
  totalPosts: number;
}

export interface SponsorshipOffer {
  id: string;
  brandName: LocalizedText;
  platformId: SocialPlatformId;
  payoutUsd: number;
  isShady: boolean;
  karmaRisk: number;
  popularityImpact: number;
  followerImpact: number;
}

export interface SocialMediaState {
  accounts: Partial<Record<SocialPlatformId, SocialPlatformAccount>>;
  totalFollowers: number;
  annualAdRevenueUsd: number;
  totalEarnedUsd: number;
  viralPostsCount: number;
  pendingSponsorOffers: SponsorshipOffer[];
  merchLaunched: boolean;
  annualMerchIncomeUsd: number;
}

export type CelebrityBranchId = 'musician' | 'actor' | 'creator';

export interface CelebrityCareerState {
  branch: CelebrityBranchId;
  rankIndex: number; // 0..3
  albumsReleased: number;
  worldTours: number;
  blockbusters: number;
  awardsWon: number;
  brandCompanyLaunched: boolean;
  annualStreamingRoyaltyUsd: number;
}

export type MegaprojectId = 'fusion_reactor' | 'orbital_colony' | 'sovereign_ai';

export interface SoftPowerState {
  totalDonatedUsd: number;
  philanthropyGrants: number;
  lobbyingTaxCutYears: number;
  lobbyingHeatShieldYears: number;
  lobbyingGovContractYears: number;
  megaprojects: MegaprojectId[];
}

export type HealthcareTier = 'public_clinic' | 'private_hospital' | 'vip_center';

export type WorldCrisisId = 'pandemic' | 'ai_wave' | 'energy_shock';

export interface WorldCrisisState {
  id: WorldCrisisId;
  yearsLeft: number;
}

export type EscapeSecurityTier = 'minimum' | 'medium' | 'maximum' | 'containment';

export type ActiveMinigameRequest =
  | { kind: 'escape_grid'; mode: 'prison' | 'containment'; securityTier?: EscapeSecurityTier }
  | {
      kind: 'vault_hack';
      context: 'syndicate_heist' | 'agency_espionage' | 'insider_hack';
      smarts: number;
    }
  | { kind: 'martial_timing'; styleName: LocalizedText }
  | { kind: 'ticker_rush'; context: 'market' | 'ipo'; stakeUsd: number }
  | { kind: 'courtroom_spotter'; caseId: string }
  | {
      kind: 'diplomacy_tug';
      context: 'peace_treaty' | 'hostile_takeover' | 'command_review';
      targetId?: string;
    };

export type MinigameKind = ActiveMinigameRequest['kind'];

export type LifeRibbonId =
  | 'benevolentCreator'
  | 'sovereignOfDread'
  | 'cosmicArchitect'
  | 'worldDestroyer'
  | 'corruptNepo'
  | 'syndicateBoss'
  | 'shadowDirector'
  | 'nationalHero'
  | 'philanthropist'
  | 'sciencePrize'
  | 'hallOfFame'
  | 'worldMartialChampion'
  | 'superstar'
  | 'immortal'
  | 'rich'
  | 'successful'
  | 'academic'
  | 'scandalous'
  | 'family'
  | 'unlucky'
  | 'mediocre';

export interface CabalState {
  member: boolean;
  joinedAge: number;
  influence: number; // 0 - 100
  marketManipulations: number;
  proxyWarsTriggered: number;
  chimeraActionTaken: 'none' | 'suppression' | 'harvest';
}

export type BlackMarketCategory =
  | 'masterpiece'
  | 'military_prototype'
  | 'blackmail_dossier'
  | 'mutagen_serum';

export interface BlackMarketItemOwned {
  id: string;
  templateId: string;
  name: LocalizedText;
  category: BlackMarketCategory;
  paidUsd: number;
  currentValueUsd: number;
  acquiredAge: number;
}

export interface BlackMarketState {
  ownedMasterpieces: BlackMarketItemOwned[];
  militaryPrototypeLevel: number; // 0 - 5
  blackmailDossiers: number;
  mutagenSerums: number;
  auctionsWon: number;
}

export interface LifeHistoryPoint {
  age: number;
  netWorth: number; // USD
  happiness: number; // 0 - 100
  powerOrFame: number; // 0 - 100
}

export interface TombstoneRecord {
  id: string;
  name: string;
  gender: Gender;
  countryCode: string;
  cityName: LocalizedText;
  ageAtDeath: number;
  causeOfDeath: LocalizedText;
  netWorth: number; // USD
  peakSalary: number; // USD
  careerHighlight: LocalizedText;
  ribbonId: LifeRibbonId;
  childrenCount: number;
  crimesCommitted: number;
  diedAtIso: string;
  history?: LifeHistoryPoint[];
  biographyParagraphs?: { en: string[]; vi: string[] };
}

export interface LifeState {
  id: string;
  name: string;
  gender: Gender;
  race?: AvatarRaceId;
  skinTone?: SkinToneId;
  hairColor?: HairColorId;
  eyeColor?: EyeColorId;
  countryCode: string;
  cityName: LocalizedText;
  familyBackground: LifeClass;
  familyDynamic?: FamilyDynamicType;
  isOrphan?: boolean;
  age: number;
  alive: boolean;
  causeOfDeath: LocalizedText | null;
  stats: Stats;
  karma: number; // 0 - 100
  isMutant: boolean;
  sanity: number; // 0 - 100
  isInsane: boolean;
  worldDestroyed: boolean;
  cash: number; // USD
  lastAnnualIncome: number; // USD
  lastAnnualExpenses: number; // USD
  peakSalary: number; // USD
  education: EducationState;
  career: CareerState | null;
  company: CompanyState | null;
  presidency: PresidencyState | null;
  nepo: NepoState | null;
  formerCareers: LocalizedText[];
  relationships: Person[];
  assets: OwnedAsset[];
  investments: InvestmentHolding[];
  logs: LogEntry[];
  seenEventIds: string[];
  storyFlags: Record<string, boolean>;
  prisonYearsLeft: number;
  totalPrisonYears: number;
  crimesCommitted: number;
  viralMoments: number;
  dirtyCashUsd: number; // USD (Crime Syndicate unlaundered cash)
  generationNumber: number;
  ancestorName?: string;
  longevityBonusYears: number;
  insiderFreezeYears: number;
  marketCycle: MarketCycle;
  syndicate: SyndicateState | null;
  fame: FameState;
  martialArts: MartialArtsState | null;
  martialArtsProfile?: MartialArtsProfile;
  rivals: RivalPerson[];
  militaryService: MilitaryServiceState;
  uniformed: UniformedState | null;
  mutant: MutantState | null;
  // Sections 7-12 Expansion State
  stress: number; // 0 - 100
  isFugitive: boolean;
  criminalRecord: CriminalRecordType;
  pendingTrial: PendingTrialState | null;
  prisonState: PrisonState;
  intelligence: IntelligenceAgencyState | null;
  will: WillConfig;
  softPower: SoftPowerState;
  macroYearsLeft: number;
  worldCrisis: WorldCrisisState | null;
  // Part II Systems State
  cabal?: CabalState | null;
  blackMarket?: BlackMarketState;
  history?: LifeHistoryPoint[];
  housing?: HousingState;
  popularity?: number; // 0 - 100 (visible for High-Position / Public Figures)
  popularityActedThisYear?: boolean;
  royalty?: RoyaltyState | null;
  seniorLife?: SeniorLifeState | null;
  proAthlete?: ProAthleteState | null;
  celebrityCareer?: CelebrityCareerState | null;
  // BitLife Pro Athlete, School Clubs, Hall of Fame & Social Media / Influencer Rework
  athleticism?: number; // 0 - 100
  schoolSportClub?: SchoolSportClubState | null;
  athleticScholarshipActive?: boolean;
  lastSportMinigameAge?: number;
  hallOfFame?: HallOfFameInduction | null;
  socialMedia?: SocialMediaState;
  influencerUnlocked?: boolean;
  godhood?: GodhoodState | null;
  medicalInjuries?: MedicalInjury[];
  scheduledStoryArcs?: ScheduledStoryArc[];
  parentGriefPeriods?: ParentGriefPeriod[];
  poltergeistCurseYears?: number;
  lastSpecialEncounterAge?: number;
  lastMultiStageEventAge?: number;
  lastAppearanceEventAge?: number;
  lastAppearanceAmbientAge?: number;
  appearanceRecentIds?: Record<string, number>;
  lastIntelligenceEventAge?: number;
  lastIntelligenceAmbientAge?: number;
  intelligenceRecentIds?: Record<string, number>;
  schoolBullyTargetAge?: number;
  hasSeenSchoolBullyEvent?: boolean;
  biographyEntries?: LocalizedText[];
  hasFullRideScholarship?: boolean;
  skippedGradesCount?: number;
  // Corporate Credibility & Bankruptcy Carryover
  personalCredibility?: number; // 0 - 100
  bankruptcyDebtUsd?: number; // Remaining post-bankruptcy personal liability (USD)
  businessBanUntilAge?: number | null; // Legal 5-year business & credit ban
  lastBankruptcy?: CorporateBankruptcySummary | null;
  // Anti-exploit, credit limit & annual action throttling state
  yearlyActionCounts?: Record<string, number>;
  totalPersonalDebt?: number; // Personal bank loans (USD)
  maxCreditLimit?: number; // Cached dynamic credit ceiling (USD)
  delinquentDebtYears?: number; // Consecutive delinquent years on personal debt
  mutantTrainingThisYear?: boolean;
  serumAttempted?: boolean;
  actedThisYear: Record<string, boolean>;
  yearlySchoolActions: number;
  yearlyJobActions: number;
  createdAtIso: string;
}

export type SaveSlotIndex = 0 | 1 | 2;
export type UiThemeId = 'bento' | 'editorial' | 'midnight' | 'pink' | 'bitlife';

export interface AppSaveData {
  version: number;
  language: Language;
  currency: Currency;
  muted: boolean;
  uiTheme?: UiThemeId;
  adminCreatorUnlocked?: boolean;
  activeSlotIndex: SaveSlotIndex;
  slots: [LifeState | null, LifeState | null, LifeState | null];
  activeLife: LifeState | null;
  graveyard: TombstoneRecord[];
  unlockedRibbons: LifeRibbonId[];
  completedMinigames: MinigameKind[];
}
