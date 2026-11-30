import { ENCOUNTER_MULTI_STAGE_EVENTS } from '../data/encounterEvents';
import { FAMILY_LIFE_EVENTS } from '../data/familyLifeEvents';
import { COUNTRIES, generateRandomName } from '../data/i18n';
import { MULTI_STAGE_DILEMMA_EVENTS } from '../data/multiStageEvents';
import { SCHOOL_LIFE_EVENTS } from '../data/schoolLifeEvents';
import { enforceModelAppearanceRequirement } from '../data/careers';
import type {
  ActionIconName,
  ActiveMultiStageEventState,
  EventQualificationTag,
  FloatingStatPill,
  Gender,
  LifeState,
  LocalizedText,
  LogEntry,
  MedicalInjury,
  MedicalInjuryType,
  MultiStageEventCategory,
  MultiStageEventChoice,
  MultiStageEventNode,
  MultiStageEventOutcome,
  MultiStageEventSpec,
  Person,
  RivalPerson,
  ScheduledStoryArc,
  SchoolLifeBand,
} from '../types';
import { clampStat, makeId } from '../utils/format';
import { pickDefaultAppearanceForCountry } from '../utils/avatarProfile';
import { createPendingTrial } from './expansionEngine';

export { FAMILY_LIFE_EVENTS, SCHOOL_LIFE_EVENTS };

export const ALL_MULTI_STAGE_EVENTS: MultiStageEventSpec[] = [
  ...ENCOUNTER_MULTI_STAGE_EVENTS,
  ...MULTI_STAGE_DILEMMA_EVENTS,
  ...SCHOOL_LIFE_EVENTS,
  ...FAMILY_LIFE_EVENTS,
];

export const SPECIAL_ENCOUNTER_CATEGORIES: ReadonlySet<MultiStageEventCategory> = new Set([
  'paranormal',
  'robbery',
  'stalker',
]);

export function isSpecialEncounterCategory(category: MultiStageEventCategory): boolean {
  return SPECIAL_ENCOUNTER_CATEGORIES.has(category);
}

export const MEDICAL_INJURY_CATALOG: Record<
  MedicalInjuryType,
  {
    name: LocalizedText;
    healthDrainPerYear: number;
    happinessDrainPerYear: number;
    treatmentCostUsd: number;
    requiresTherapy: boolean;
  }
> = {
  concussion: {
    name: { en: 'Concussion', vi: 'Chấn động não' },
    healthDrainPerYear: 5,
    happinessDrainPerYear: 4,
    treatmentCostUsd: 1200,
    requiresTherapy: false,
  },
  fractured_ribs: {
    name: { en: 'Fractured Ribs', vi: 'Rạn xương sườn' },
    healthDrainPerYear: 7,
    happinessDrainPerYear: 5,
    treatmentCostUsd: 1800,
    requiresTherapy: false,
  },
  stab_wound: {
    name: { en: 'Stab Wound', vi: 'Vết thương do dao đâm' },
    healthDrainPerYear: 10,
    happinessDrainPerYear: 6,
    treatmentCostUsd: 3200,
    requiresTherapy: false,
  },
  gunshot_trauma: {
    name: { en: 'Gunshot Trauma', vi: 'Chấn thương do đạn bắn' },
    healthDrainPerYear: 14,
    happinessDrainPerYear: 8,
    treatmentCostUsd: 5500,
    requiresTherapy: false,
  },
  psychological_trauma: {
    name: { en: 'Acute Psychological Trauma', vi: 'Sang chấn Tâm lý Cấp tính' },
    healthDrainPerYear: 3,
    happinessDrainPerYear: 10,
    treatmentCostUsd: 1500,
    requiresTherapy: true,
  },
  mutation_sickness: {
    name: { en: 'Mutation Sickness & Cellular Necrosis', vi: 'Bệnh Đột Biến & Hoại Tử Tế Bào' },
    healthDrainPerYear: 6,
    happinessDrainPerYear: 5,
    treatmentCostUsd: 4500,
    requiresTherapy: false,
  },
};

const COUNTRY_LOCALIZATION: Record<
  string,
  {
    district: LocalizedText;
    landmark: LocalizedText;
    station: LocalizedText;
    police: LocalizedText;
    exorcist: LocalizedText;
    holiday: LocalizedText;
  }
> = {
  VN: {
    district: { en: 'Old Quarter alleyways', vi: 'khu phố cũ' },
    landmark: { en: 'Ba Vì misty ridge', vi: 'vùng núi sương mù Ba Vì' },
    station: { en: 'Central Railway Station', vi: 'Ga Trung tâm' },
    police: { en: 'Municipal Police', vi: 'Công an Thành phố' },
    exorcist: { en: 'a senior Buddhist monk', vi: 'vị đại sư trụ trì' },
    holiday: { en: 'Tết Lunar New Year', vi: 'Tết Nguyên Đán' },
  },
  US: {
    district: { en: 'Midtown backstreets', vi: 'khu phố Midtown' },
    landmark: { en: 'the Pine Ridge foothills', vi: 'vùng núi Pine Ridge' },
    station: { en: 'Union Metro Station', vi: 'Ga Tàu điện Union' },
    police: { en: 'Metro Police', vi: 'Cảnh sát Đô thị' },
    exorcist: { en: 'a diocesan priest', vi: 'vị linh mục giáo phận' },
    holiday: { en: 'Thanksgiving', vi: 'Lễ Tạ Ơn' },
  },
  KR: {
    district: { en: 'Euljiro night lanes', vi: 'khu ngõ đêm Euljiro' },
    landmark: { en: 'Bukhansan ridge', vi: 'dãy núi Bukhansan' },
    station: { en: 'Seoul Subway Transfer Hub', vi: 'Ga Tàu điện ngầm Trung tâm' },
    police: { en: 'Metropolitan Police', vi: 'Cảnh sát Đô thị' },
    exorcist: { en: 'a veteran Mudang shaman', vi: 'vị pháp sư Mudang lão luyện' },
    holiday: { en: 'Chuseok', vi: 'Lễ Trung Thu Chuseok' },
  },
  JP: {
    district: { en: 'Shinjuku back alleys', vi: 'khu hẻm sau Shinjuku' },
    landmark: { en: 'Hakone cedar hills', vi: 'đồi tuyết tùng Hakone' },
    station: { en: 'JR Commuter Station', vi: 'Ga Tàu JR' },
    police: { en: 'Prefectural Police', vi: 'Cảnh sát Tỉnh' },
    exorcist: { en: 'a Shinto Kannushi priest', vi: 'vị tư tế Thần đạo Kannushi' },
    holiday: { en: 'Obon & New Year', vi: 'Lễ Obon & Năm Mới' },
  },
  UK: {
    district: { en: 'East End cobbled lanes', vi: 'khu phố cổ East End' },
    landmark: { en: 'the Yorkshire Moors', vi: 'vùng đồi Yorkshire' },
    station: { en: 'Underground Junction Station', vi: 'Ga Tàu điện ngầm Trung tâm' },
    police: { en: 'Metropolitan Police', vi: 'Cảnh sát Đô thành' },
    exorcist: { en: 'an Anglican parish exorcist', vi: 'vị linh mục trừ tà Anh giáo' },
    holiday: { en: 'Christmas', vi: 'Lễ Giáng Sinh' },
  },
};

export function getActiveSchoolBand(life: LifeState): SchoolLifeBand | null {
  if (life.education.stage === 'elementary') {
    if (life.age >= 6 && life.age <= 10) return 'primary';
    if (life.age >= 11 && life.age <= 14) return 'secondary';
  }
  if (life.education.stage === 'high_school' && life.age >= 15 && life.age <= 17) {
    return 'high_school';
  }
  if (life.education.stage === 'university') {
    return 'university';
  }
  return null;
}

export function getPartnerEventLabel(partner?: Person | null): LocalizedText {
  if (!partner) {
    return { en: 'your partner', vi: 'người yêu bạn' };
  }
  if (partner.role === 'spouse') {
    if (partner.gender === 'male') {
      return { en: 'your husband', vi: 'chồng bạn' };
    }
    if (partner.gender === 'female') {
      return { en: 'your wife', vi: 'vợ bạn' };
    }
    return { en: 'your spouse', vi: 'bạn đời của bạn' };
  }
  if (partner.gender === 'male') {
    return { en: 'your boyfriend', vi: 'bạn trai bạn' };
  }
  if (partner.gender === 'female') {
    return { en: 'your girlfriend', vi: 'bạn gái bạn' };
  }
  return { en: 'your partner', vi: 'người yêu bạn' };
}

export function getChildEventLabel(plural = false): LocalizedText {
  if (plural) {
    return { en: 'your kids', vi: 'các con bạn' };
  }
  return { en: 'your kid', vi: 'con bạn' };
}

export function getFamilyEventLabel(person?: Person | null): LocalizedText {
  if (!person) {
    return { en: 'your family', vi: 'gia đình bạn' };
  }
  if (person.role === 'spouse' || person.role === 'partner') {
    return getPartnerEventLabel(person);
  }
  if (person.role === 'child') {
    return getChildEventLabel(false);
  }
  if (person.role === 'mother') {
    return { en: 'Mom', vi: 'Mẹ' };
  }
  if (person.role === 'father') {
    return { en: 'Dad', vi: 'Bố' };
  }
  return { en: 'your family', vi: 'gia đình bạn' };
}

export function buildCountryContextVars(
  life: LifeState,
  spec?: MultiStageEventSpec
): Record<string, LocalizedText> {
  const loc = COUNTRY_LOCALIZATION[life.countryCode] ?? COUNTRY_LOCALIZATION.US;
  const liveInHome =
    life.assets.find((a) => a.category === 'realestate' && a.haunted) ??
    life.assets.find((a) => a.category === 'realestate' && a.housingStatus !== 'rent_out') ??
    life.assets.find((a) => a.category === 'realestate');
  const propertyLabel: LocalizedText = liveInHome
    ? liveInHome.name
    : { en: 'your apartment', vi: 'căn hộ của bạn' };

  const closeFamily =
    life.relationships.find((r) => r.alive && r.role === 'spouse') ??
    life.relationships.find((r) => r.alive && r.role === 'child') ??
    life.relationships.find((r) => r.alive && r.role === 'partner');
  const familyLabel: LocalizedText = getFamilyEventLabel(closeFamily);

  const agingMin = spec?.requiresAgingParentMinAge ?? 0;
  const eligibleParents =
    agingMin > 0
      ? life.relationships.filter(
          (r) => r.alive && (r.role === 'mother' || r.role === 'father') && r.age >= agingMin
        )
      : life.relationships.filter((r) => r.alive && (r.role === 'mother' || r.role === 'father'));
  const livingParent =
    eligibleParents.length > 0
      ? eligibleParents[Math.abs(life.age + (spec?.id.length ?? 0)) % eligibleParents.length]
      : life.relationships.find((r) => r.alive && (r.role === 'mother' || r.role === 'father'));
  const parentLabel: LocalizedText = livingParent
    ? livingParent.role === 'mother'
      ? { en: 'Mom', vi: 'Mẹ' }
      : { en: 'Dad', vi: 'Bố' }
    : { en: 'your parents', vi: 'bố mẹ bạn' };

  const livingPartner = life.relationships.find(
    (r) => r.alive && (r.role === 'spouse' || r.role === 'partner')
  );
  const partnerLabel: LocalizedText = getPartnerEventLabel(livingPartner);

  const livingChildrenCount = life.relationships.filter(
    (r) => r.alive && r.role === 'child'
  ).length;
  const childLabel: LocalizedText = getChildEventLabel(false);
  const kidsLabel: LocalizedText = getChildEventLabel(livingChildrenCount > 1);

  const schoolLabel: LocalizedText = life.education.schoolName ?? {
    en: 'your school',
    vi: 'trường học của bạn',
  };

  return {
    city: life.cityName,
    district: loc.district,
    landmark: loc.landmark,
    station: loc.station,
    police: loc.police,
    exorcist: loc.exorcist,
    holiday: loc.holiday,
    property: propertyLabel,
    family: familyLabel,
    parent: parentLabel,
    partner: partnerLabel,
    child: childLabel,
    kids: kidsLabel,
    school: schoolLabel,
  };
}

function capitalizeFirstChar(value: string): string {
  if (!value) return value;
  return value.charAt(0).toLocaleUpperCase() + value.slice(1);
}

function replaceTokenWithCase(source: string, token: string, replacement: string): string {
  if (!source.includes(token)) return source;
  const parts = source.split(token);
  let result = parts[0];
  for (let i = 1; i < parts.length; i++) {
    const atSentenceStart =
      result.length === 0 || /(?:[.!?…]["”’')\]]*\s+|[\n\r]\s*)$/.test(result);
    result += (atSentenceStart ? capitalizeFirstChar(replacement) : replacement) + parts[i];
  }
  return result;
}

export function interpolateLocalizedText(
  text: LocalizedText,
  vars: Record<string, LocalizedText>
): LocalizedText {
  let en = text.en;
  let vi = text.vi;
  for (const [key, val] of Object.entries(vars)) {
    const token = `{${key}}`;
    if (en.includes(token)) en = replaceTokenWithCase(en, token, val.en);
    if (vi.includes(token)) vi = replaceTokenWithCase(vi, token, val.vi);
  }
  return { en, vi };
}

export function getMultiStageEventById(specId: string): MultiStageEventSpec | undefined {
  return ALL_MULTI_STAGE_EVENTS.find((ev) => ev.id === specId);
}

export function isChoiceQualificationMet(
  life: LifeState,
  tag?: EventQualificationTag
): boolean {
  if (!tag) return false;
  switch (tag) {
    case 'martial_arts':
      return Boolean(life.martialArts && life.martialArts.beltIndex >= 1);
    case 'high_smarts':
      return life.stats.smarts >= 70;
    case 'high_health':
      return life.stats.health >= 70;
    case 'owned_weapon':
      return Boolean(
        life.uniformed ||
          life.intelligence ||
          life.syndicate ||
          life.militaryService?.status === 'completed' ||
          (life.blackMarket?.militaryPrototypeLevel ?? 0) > 0
      );
    case 'high_security':
      return Boolean(
        life.assets.some((a) => a.category === 'realestate' && a.purchasePrice >= 300_000) ||
          life.housing?.activeRentalTierId === 'luxury_condo' ||
          life.housing?.activeRentalTierId === 'skyline_penthouse' ||
          life.housing?.activeRentalTierId === 'ultra_mansion'
      );
    case 'mutant_power':
      return Boolean(life.isMutant && life.mutant?.awakened && !life.godhood?.active);
    case 'god_power':
      return Boolean(life.godhood?.active);
    case 'high_wealth':
      return life.cash >= 25_000;
    case 'high_karma':
      return life.karma >= 65;
    default:
      return false;
  }
}

export function getVisibleNodeChoices(
  node: MultiStageEventNode,
  life: LifeState
): MultiStageEventChoice[] {
  return node.choices.filter((choice) => {
    if (choice.requiresMutant && !isChoiceQualificationMet(life, 'mutant_power')) {
      return false;
    }
    if (choice.requiresGod && !isChoiceQualificationMet(life, 'god_power')) {
      return false;
    }
    return true;
  });
}

export function createActiveMultiStageEvent(
  spec: MultiStageEventSpec,
  life: LifeState
): ActiveMultiStageEventState {
  const entryNode = spec.nodes[spec.entryNodeId];
  return {
    specId: spec.id,
    title: spec.title,
    icon: spec.icon,
    category: spec.category,
    ...(spec.dangerCue ? { dangerCue: spec.dangerCue } : {}),
    currentNodeId: spec.entryNodeId,
    stageNumber: entryNode?.stageNumber ?? 1,
    totalStages: spec.totalStages,
    lastStepOutcomeText: null,
    stepLogs: [],
    accumulatedCashUsd: 0,
    accumulatedHealthDelta: 0,
    accumulatedHappinessDelta: 0,
    accumulatedSmartsDelta: 0,
    accumulatedKarmaDelta: 0,
    inflictedInjuries: [],
    contextVars: buildCountryContextVars(life, spec),
  };
}

export function isMiddleClassOrBelowHousehold(life: LifeState): boolean {
  if (
    life.familyBackground !== 'poor' &&
    life.familyBackground !== 'average' &&
    life.familyBackground !== 'middle'
  ) {
    return false;
  }
  if (life.nepo?.isNepoBaby) return false;
  if (life.royalty?.isRoyal) return false;
  const hasOfficialParent = life.relationships.some(
    (r) => r.alive && (r.role === 'mother' || r.role === 'father') && Boolean(r.officialTitle)
  );
  if (hasOfficialParent) return false;
  return true;
}

export function isSpecEligibleForLife(spec: MultiStageEventSpec, life: LifeState): boolean {
  if (spec.isFollowUpArc) return false;
  if (life.age < spec.minAge || life.age > spec.maxAge) return false;
  if (life.prisonYearsLeft > 0) return false;
  if (life.godhood?.active) return false;
  if (spec.requiresMiddleClassOrBelow && !isMiddleClassOrBelowHousehold(life)) return false;

  const schoolBand = getActiveSchoolBand(life);
  const hasLivingParent = life.relationships.some(
    (r) => r.alive && (r.role === 'mother' || r.role === 'father')
  );
  const hasLivingFamilyOrSibling = life.relationships.some(
    (r) => r.alive && (r.role === 'mother' || r.role === 'father' || r.role === 'sibling')
  );
  const hasPartnerOrSpouse = life.relationships.some(
    (r) => r.alive && (r.role === 'spouse' || r.role === 'partner')
  );
  const hasChildInSchool = life.relationships.some(
    (r) => r.alive && r.role === 'child' && r.age >= 6 && r.age <= 18
  );

  if (spec.requiredSchoolBand && schoolBand !== spec.requiredSchoolBand) return false;
  if (spec.requiresLivingParent && !hasLivingParent) return false;
  if (typeof spec.requiresAgingParentMinAge === 'number') {
    const hasAgingParent = life.relationships.some(
      (r) =>
        r.alive &&
        (r.role === 'mother' || r.role === 'father') &&
        r.age >= spec.requiresAgingParentMinAge!
    );
    if (!hasAgingParent) return false;
  }
  if (spec.requiresLivingFamilyOrSibling && !hasLivingFamilyOrSibling) return false;
  if (spec.requiresPartnerOrSpouse && !hasPartnerOrSpouse) return false;
  if (spec.requiresChildInSchool && !hasChildInSchool) return false;
  if (spec.requiresChildAgeRange) {
    const [minChildAge, maxChildAge] = spec.requiresChildAgeRange;
    const hasMatchingChild = life.relationships.some(
      (r) => r.alive && r.role === 'child' && r.age >= minChildAge && r.age <= maxChildAge
    );
    if (!hasMatchingChild) return false;
  }

  const hasHauntedProp = life.assets.some((a) => a.category === 'realestate' && a.haunted);
  const hasOwnedProp = life.assets.some((a) => a.category === 'realestate');
  const hasPropOrRental = Boolean(hasOwnedProp || life.housing?.activeRentalTierId);
  const isRenting = Boolean(life.housing?.activeRentalTierId);
  const hasLuxuryVehicle = life.assets.some(
    (a) => a.category === 'vehicle' && a.purchasePrice >= 20_000
  );
  const hasHighLooksOrFame =
    life.stats.looks >= 75 ||
    (life.popularity ?? 0) >= 45 ||
    (life.fame?.level ?? 0) >= 25 ||
    Boolean(life.royalty?.isRoyal) ||
    Boolean(life.celebrityCareer);
  const inSchool =
    life.education.stage === 'elementary' ||
    life.education.stage === 'high_school' ||
    life.education.stage === 'university' ||
    Boolean(life.education.activePostgrad);
  const hasCareer = Boolean(life.career && !life.career.retired);

  if (spec.requiresHauntedProperty && !hasHauntedProp) return false;
  if (spec.requiresOwnedProperty && !hasOwnedProp) return false;
  if (spec.requiresPropertyOrRental && !hasPropOrRental) return false;
  if (spec.requiresRenting && !isRenting) return false;
  if (spec.requiresEmployed && !hasCareer) return false;
  if (spec.requiresLuxuryVehicle && !hasLuxuryVehicle) return false;
  if (spec.requiresHighCashUsd && life.cash < spec.requiresHighCashUsd) return false;
  if (spec.requiresHighLooksOrFame && !hasHighLooksOrFame) return false;
  if (spec.requiresInSchool && !inSchool) return false;
  if (spec.requiresCareer && !hasCareer) return false;

  return true;
}

/**
 * Decade-pacing trigger curve strictly for Rare / Extreme Special Encounters
 * (Paranormal / Ghost Hauntings, Robbers / Muggings / Home Invasions, Serial Killers / Stalkers):
 * - Strict 6-year quiet cooldown after the last special encounter (`yearsSince <= 6` => 0%)
 * - Years 7-8: 15% annual chance
 * - Years 9-11: 25% annual chance
 * - Year 12: 55% annual chance
 * - Year 13: 85% annual chance
 * - Year 14+: 100% guaranteed trigger
 * Expected interval between rare special encounters is ~9.98 years (~7-8 encounters across an 80-year life).
 */
export function getSpecialEncounterTriggerProbability(
  age: number,
  lastSpecialEncounterAge?: number
): number {
  const baseline =
    typeof lastSpecialEncounterAge === 'number' && Number.isFinite(lastSpecialEncounterAge)
      ? lastSpecialEncounterAge
      : -99;
  // First special encounter begins eligible at age 14; use (age - 7) when baseline < 0 so
  // the first rare encounter distributes naturally across ages 14-21 rather than always firing at age 14.
  const yearsSince = baseline < 0 ? Math.max(0, age - 7) : age - baseline;
  if (yearsSince <= 6) return 0;
  if (yearsSince <= 8) return 0.15;
  if (yearsSince <= 11) return 0.25;
  if (yearsSince === 12) return 0.55;
  if (yearsSince === 13) return 0.85;
  return 1.0;
}

/** Backward-compatible alias for getSpecialEncounterTriggerProbability */
export const getMultiStageEventTriggerProbability = getSpecialEncounterTriggerProbability;

/**
 * Picks a Rare / Extreme Special Encounter ONLY from `ENCOUNTER_MULTI_STAGE_EVENTS`
 * (paranormal hauntings, robbers/muggings/home invasions, serial killers/stalkers).
 * Enforces the 6-year cooldown / ~1-per-10-years throttle via `life.lastSpecialEncounterAge`.
 */
export function pickSpecialEncounterForAge(
  life: LifeState,
  rng = Math.random,
  options?: { ignoreCooldown?: boolean }
): { activeEvent: ActiveMultiStageEventState } | null {
  if (!life.alive || life.prisonYearsLeft > 0 || life.godhood?.active) return null;
  if (life.age < 14) return null;

  if (!options?.ignoreCooldown) {
    const triggerChance = getSpecialEncounterTriggerProbability(
      life.age,
      life.lastSpecialEncounterAge
    );
    if (triggerChance <= 0) return null;
    if (triggerChance < 1 && rng() >= triggerChance) return null;
  }

  // Prioritize Haunted Property encounter if player owns a haunted residence (still obeys 6-yr cooldown!)
  const hasHauntedProp = life.assets.some((a) => a.category === 'realestate' && a.haunted);
  if (hasHauntedProp && rng() < 0.5) {
    const hauntedSpec = getMultiStageEventById('para_hallway_footsteps');
    if (hauntedSpec && life.age >= hauntedSpec.minAge) {
      return { activeEvent: createActiveMultiStageEvent(hauntedSpec, life) };
    }
  }

  const eligible = ENCOUNTER_MULTI_STAGE_EVENTS.filter((spec) =>
    isSpecEligibleForLife(spec, life)
  );
  if (eligible.length === 0) return null;

  const unseen = eligible.filter((spec) => !life.seenEventIds.includes(spec.id));
  const pool = unseen.length > 0 ? unseen : eligible;
  const picked = pool[Math.floor(rng() * pool.length)] ?? pool[0];
  return { activeEvent: createActiveMultiStageEvent(picked, life) };
}

/**
 * Picks an Ordinary / Everyday Multi-Stage Event from the combined ordinary pool:
 * - School Life Pack (Primary 6-10, Secondary 11-14, High School 15-17, University 18+)
 * - Family Life Pack (Parents & Extended Family, Marriage & In-Laws, Parenting & Legacy)
 * - Everyday Multi-Stage Dilemmas
 * Context-aware weighting prioritizes School events while enrolled and Family events when living
 * with parents, partnered/married, or raising children. NEVER blocked by `lastSpecialEncounterAge`.
 */
export function pickOrdinaryMultiStageEventForAge(
  life: LifeState,
  rng = Math.random
): { activeEvent: ActiveMultiStageEventState } | null {
  if (!life.alive || life.prisonYearsLeft > 0 || life.godhood?.active) return null;

  const ordinaryCatalog: MultiStageEventSpec[] = [
    ...SCHOOL_LIFE_EVENTS,
    ...FAMILY_LIFE_EVENTS,
    ...MULTI_STAGE_DILEMMA_EVENTS,
  ];

  const eligible = ordinaryCatalog.filter(
    (spec) =>
      !spec.isFollowUpArc &&
      !isSpecialEncounterCategory(spec.category) &&
      isSpecEligibleForLife(spec, life)
  );
  if (eligible.length === 0) return null;

  const unseen = eligible.filter((spec) => !life.seenEventIds.includes(spec.id));
  const candidatePool = unseen.length > 0 ? unseen : eligible;

  const schoolCandidates = candidatePool.filter((s) => s.category === 'school_life');
  const familyCandidates = candidatePool.filter((s) => s.category === 'family_life');

  const inSchoolBand = getActiveSchoolBand(life) !== null;
  const hasRichFamilyContext =
    Boolean(life.housing?.livingWithParents) ||
    life.relationships.some(
      (r) => r.alive && (r.role === 'spouse' || r.role === 'partner' || r.role === 'child')
    ) ||
    life.relationships.some(
      (r) => r.alive && (r.role === 'mother' || r.role === 'father') && r.age >= 60
    );

  let selectedBucket = candidatePool;
  if (inSchoolBand && schoolCandidates.length > 0 && rng() < 0.6) {
    selectedBucket = schoolCandidates;
  } else if (hasRichFamilyContext && familyCandidates.length > 0 && rng() < 0.55) {
    selectedBucket = familyCandidates;
  } else if (familyCandidates.length > 0 && rng() < 0.35) {
    selectedBucket = familyCandidates;
  }

  const picked = selectedBucket[Math.floor(rng() * selectedBucket.length)] ?? selectedBucket[0];
  return { activeEvent: createActiveMultiStageEvent(picked, life) };
}

export function pickMultiStageEventForAge(
  life: LifeState,
  rng = Math.random,
  options?: { ignoreCooldown?: boolean }
): { activeEvent: ActiveMultiStageEventState; consumedArcId?: string; isScheduledArc?: boolean } | null {
  if (!life.alive || life.prisonYearsLeft > 0 || life.godhood?.active) return null;

  // 1. Check due delayed multi-year story arcs first (always exempt from cooldowns!)
  const arcs = life.scheduledStoryArcs ?? [];
  const dueArc = arcs.find((a) => a.triggerAge <= life.age);
  if (dueArc) {
    const arcSpec = getMultiStageEventById(dueArc.arcEventId);
    if (arcSpec) {
      return {
        activeEvent: createActiveMultiStageEvent(arcSpec, life),
        consumedArcId: dueArc.id,
        isScheduledArc: true,
      };
    }
  }

  // 2. Check Rare Special Encounter pool (enforces 6-year cooldown unless ignoreCooldown)
  const special = pickSpecialEncounterForAge(life, rng, options);
  if (special) return special;

  // 3. Fallback to Ordinary Multi-Stage Dilemma pool (never blocked by rare cooldown)
  return pickOrdinaryMultiStageEventForAge(life, rng);
}

export function computeEffectiveOutcomeWeight(
  outcome: MultiStageEventOutcome,
  life: LifeState
): number {
  let w = Math.max(1, outcome.weight);
  const m = outcome.modifiers;
  if (!m) return w;

  if (m.smartsHigh && life.stats.smarts >= 70) w += m.smartsHigh;
  if (m.healthHigh && life.stats.health >= 70) w += m.healthHigh;
  if (m.karmaHigh && life.karma >= 65) w += m.karmaHigh;
  if (m.stressHigh && (life.stress ?? 15) >= 65) w += m.stressHigh;
  if (m.martialArtsBonus && life.martialArts && life.martialArts.beltIndex >= 1) {
    const beltScale = 0.55 + life.martialArts.beltIndex * 0.15;
    w += Math.round(m.martialArtsBonus * beltScale);
  }
  if (m.ownedWeaponBonus && isChoiceQualificationMet(life, 'owned_weapon')) {
    w += m.ownedWeaponBonus;
  }
  if (m.highSecurityBonus && isChoiceQualificationMet(life, 'high_security')) {
    w += m.highSecurityBonus;
  }
  if (m.highWealthBonus && life.cash >= 25_000) {
    w += m.highWealthBonus;
  }
  if (m.mutantBonus && isChoiceQualificationMet(life, 'mutant_power')) {
    w += m.mutantBonus;
  }
  if (m.godBonus && isChoiceQualificationMet(life, 'god_power')) {
    w += m.godBonus;
  }
  return Math.max(1, w);
}

export function createMedicalInjury(type: MedicalInjuryType, age: number): MedicalInjury {
  const spec = MEDICAL_INJURY_CATALOG[type];
  return {
    id: makeId('inj'),
    type,
    name: spec.name,
    acquiredAge: age,
    healthDrainPerYear: spec.healthDrainPerYear,
    happinessDrainPerYear: spec.happinessDrainPerYear,
    treatmentCostUsd: spec.treatmentCostUsd,
    requiresTherapy: spec.requiresTherapy,
  };
}

export function getInjuryTreatmentCostUsd(injury: MedicalInjury, life: LifeState): number {
  if (life.seniorLife?.freeStateMedical) return 0;
  const mult = life.countryCode === 'VN' ? 0.38 : 1;
  return Math.max(120, Math.round(injury.treatmentCostUsd * mult));
}

export interface MultiStageChoiceResolution {
  completed: boolean;
  life: LifeState;
  nextActiveEvent: ActiveMultiStageEventState | null;
  deltas: FloatingStatPill[];
  died: boolean;
  tone: 'neutral' | 'positive' | 'negative' | 'milestone' | 'crime';
}

export function resolveMultiStageChoice(
  life: LifeState,
  activeEvent: ActiveMultiStageEventState,
  choiceId: string,
  rng = Math.random
): MultiStageChoiceResolution {
  const spec = getMultiStageEventById(activeEvent.specId);
  if (!spec) {
    return {
      completed: true,
      life,
      nextActiveEvent: null,
      deltas: [],
      died: !life.alive,
      tone: 'neutral',
    };
  }

  const node = spec.nodes[activeEvent.currentNodeId];
  if (!node) {
    return {
      completed: true,
      life,
      nextActiveEvent: null,
      deltas: [],
      died: !life.alive,
      tone: 'neutral',
    };
  }

  const visibleChoices = getVisibleNodeChoices(node, life);
  const choice = visibleChoices.find((c) => c.id === choiceId) ?? visibleChoices[0];

  // Weighted roll using live character stats
  const weights = choice.outcomes.map((o) => computeEffectiveOutcomeWeight(o, life));
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);
  let roll = rng() * totalWeight;
  let picked = choice.outcomes[0];
  for (let i = 0; i < choice.outcomes.length; i++) {
    roll -= weights[i];
    if (roll <= 0) {
      picked = choice.outcomes[i];
      break;
    }
  }

  const deltas: FloatingStatPill[] = [];
  let next: LifeState = {
    ...life,
    stats: { ...life.stats },
    assets: life.assets.map((a) => ({ ...a })),
    relationships: life.relationships.map((r) => ({ ...r })),
    medicalInjuries: [...(life.medicalInjuries ?? [])],
    scheduledStoryArcs: [...(life.scheduledStoryArcs ?? [])],
    storyFlags: { ...(life.storyFlags ?? {}) },
  };

  let stepCashDelta = 0;
  let stepHealthDelta = 0;
  let stepHappinessDelta = 0;
  let stepSmartsDelta = 0;
  let stepKarmaDelta = 0;

  if (picked.effects) {
    const ef = picked.effects;
    if (typeof ef.health === 'number' && ef.health !== 0) {
      const before = next.stats.health;
      next.stats.health = clampStat(before + ef.health);
      stepHealthDelta = next.stats.health - before;
      if (stepHealthDelta !== 0) deltas.push({ id: makeId('d'), stat: 'health', delta: stepHealthDelta });
    }
    if (typeof ef.happiness === 'number' && ef.happiness !== 0) {
      const before = next.stats.happiness;
      next.stats.happiness = clampStat(before + ef.happiness);
      stepHappinessDelta = next.stats.happiness - before;
      if (stepHappinessDelta !== 0) {
        deltas.push({ id: makeId('d'), stat: 'happiness', delta: stepHappinessDelta });
      }
    }
    if (typeof ef.smarts === 'number' && ef.smarts !== 0) {
      const before = next.stats.smarts;
      next.stats.smarts = clampStat(before + ef.smarts);
      stepSmartsDelta = next.stats.smarts - before;
      if (stepSmartsDelta !== 0) deltas.push({ id: makeId('d'), stat: 'smarts', delta: stepSmartsDelta });
    }
    if (typeof ef.looks === 'number' && ef.looks !== 0) {
      const before = next.stats.looks;
      next.stats.looks = clampStat(before + ef.looks);
      const diff = next.stats.looks - before;
      if (diff !== 0) deltas.push({ id: makeId('d'), stat: 'looks', delta: diff });
    }
    if (typeof ef.karma === 'number' && ef.karma !== 0) {
      const before = next.karma;
      next.karma = clampStat(before + ef.karma);
      stepKarmaDelta = next.karma - before;
      if (stepKarmaDelta !== 0) deltas.push({ id: makeId('d'), stat: 'karma', delta: stepKarmaDelta });
    }
    if (typeof ef.stress === 'number' && ef.stress !== 0) {
      const before = next.stress ?? 15;
      next.stress = clampStat(before + ef.stress);
      const diff = next.stress - before;
      if (diff !== 0) deltas.push({ id: makeId('d'), stat: 'stress', delta: diff });
    }
    if (typeof ef.sanity === 'number' && ef.sanity !== 0 && next.isMutant) {
      const before = next.sanity;
      next.sanity = clampStat(before + ef.sanity);
      const diff = next.sanity - before;
      if (diff !== 0) deltas.push({ id: makeId('d'), stat: 'sanity', delta: diff });
    }
    if (typeof ef.cash === 'number' && ef.cash !== 0) {
      // Never push cash below 0 for negative cash losses unless explicit debt; deduct up to available cash on robberies
      const appliedCash = ef.cash < 0 ? -Math.min(next.cash, Math.abs(ef.cash)) : ef.cash;
      next.cash = Math.max(0, next.cash + appliedCash);
      stepCashDelta += appliedCash;
      if (appliedCash !== 0) deltas.push({ id: makeId('d'), stat: 'cash', delta: appliedCash });
    }
  }

  // Handle discounted haunted asset sale
  if (picked.sellHauntedDiscountPct && picked.sellHauntedDiscountPct > 0) {
    const hauntedIdx = next.assets.findIndex(
      (a) => a.category === 'realestate' && (a.haunted || a.housingStatus !== 'rent_out')
    );
    if (hauntedIdx >= 0) {
      const sold = next.assets[hauntedIdx];
      const saleProceeds = Math.round(sold.currentValue * (1 - picked.sellHauntedDiscountPct));
      next.assets.splice(hauntedIdx, 1);
      next.cash += saleProceeds;
      stepCashDelta += saleProceeds;
      deltas.push({ id: makeId('d'), stat: 'cash', delta: saleProceeds });
    }
  }

  // Clear or set haunted property tag
  if (picked.clearHaunted) {
    next.assets = next.assets.map((a) =>
      a.category === 'realestate' ? { ...a, haunted: false } : a
    );
    next.poltergeistCurseYears = 0;
  } else if (picked.setHaunted) {
    const idx = next.assets.findIndex((a) => a.category === 'realestate');
    if (idx >= 0) {
      next.assets[idx] = { ...next.assets[idx], haunted: true };
    }
  }

  if (typeof picked.setCurseYears === 'number' && picked.setCurseYears > 0) {
    next.poltergeistCurseYears = Math.max(
      next.poltergeistCurseYears ?? 0,
      picked.setCurseYears
    );
  }

  if (picked.setStoryFlag) {
    next.storyFlags[picked.setStoryFlag] = true;
  }

  // Inflict specific named medical injury
  const newInjuries = [...activeEvent.inflictedInjuries];
  if (picked.inflictInjury) {
    const alreadyHas = next.medicalInjuries!.some((inj) => inj.type === picked.inflictInjury);
    if (!alreadyHas) {
      next.medicalInjuries!.push(createMedicalInjury(picked.inflictInjury, next.age));
    }
    if (!newInjuries.includes(picked.inflictInjury)) {
      newInjuries.push(picked.inflictInjury);
    }
  }

  // Schedule delayed multi-year story arc (1 to 5 years later)
  if (picked.scheduleArc) {
    const minY = Math.max(1, picked.scheduleArc.delayMinYears);
    const maxY = Math.max(minY, picked.scheduleArc.delayMaxYears);
    const delay = minY + Math.floor(rng() * (maxY - minY + 1));
    const alreadyScheduled = next.scheduledStoryArcs!.some(
      (a) => a.arcEventId === picked.scheduleArc!.arcEventId
    );
    if (!alreadyScheduled) {
      const arc: ScheduledStoryArc = {
        id: makeId('arc'),
        arcEventId: picked.scheduleArc.arcEventId,
        triggerAge: next.age + delay,
        sourceEventId: spec.id,
      };
      next.scheduledStoryArcs!.push(arc);
    }
  }

  // Popularity / Fame boost
  if (typeof picked.popularityDelta === 'number' && picked.popularityDelta !== 0) {
    const curPop = next.popularity ?? 30;
    next.popularity = clampStat(curPop + picked.popularityDelta);
    if (next.fame) {
      next.fame = {
        ...next.fame,
        level: clampStat(next.fame.level + Math.round(picked.popularityDelta * 0.7)),
      };
    }
  }

  // Family relationship bond delta (spouse, partner, children)
  if (typeof picked.familyRelDelta === 'number' && picked.familyRelDelta !== 0) {
    next.relationships = next.relationships.map((r) =>
      r.alive && (r.role === 'spouse' || r.role === 'partner' || r.role === 'child')
        ? { ...r, relationship: clampStat(r.relationship + picked.familyRelDelta!) }
        : r
    );
  }

  // Targeted Parent relationship delta
  if (typeof picked.parentRelDelta === 'number' && picked.parentRelDelta !== 0) {
    next.relationships = next.relationships.map((r) =>
      r.alive && (r.role === 'mother' || r.role === 'father')
        ? { ...r, relationship: clampStat(r.relationship + picked.parentRelDelta!) }
        : r
    );
  }

  // Targeted Spouse / Partner relationship delta
  if (typeof picked.partnerRelDelta === 'number' && picked.partnerRelDelta !== 0) {
    next.relationships = next.relationships.map((r) =>
      r.alive && (r.role === 'spouse' || r.role === 'partner')
        ? { ...r, relationship: clampStat(r.relationship + picked.partnerRelDelta!) }
        : r
    );
  }

  // Targeted Child relationship & smarts deltas
  if (
    (typeof picked.childRelDelta === 'number' && picked.childRelDelta !== 0) ||
    (typeof picked.childSmartsDelta === 'number' && picked.childSmartsDelta !== 0)
  ) {
    const childRange = spec.requiresChildAgeRange;
    next.relationships = next.relationships.map((r) => {
      if (!r.alive || r.role !== 'child') return r;
      if (childRange && (r.age < childRange[0] || r.age > childRange[1])) return r;
      const updatedRel =
        typeof picked.childRelDelta === 'number'
          ? clampStat(r.relationship + picked.childRelDelta)
          : r.relationship;
      const updatedChildStats =
        typeof picked.childSmartsDelta === 'number' && picked.childSmartsDelta !== 0
          ? {
              smarts: clampStat((r.childStats?.smarts ?? 55) + picked.childSmartsDelta),
              discipline: r.childStats?.discipline ?? 55,
              martialArtsLevel: r.childStats?.martialArtsLevel ?? 0,
              academicPush: r.childStats?.academicPush ?? false,
              careerTrackBonus: r.childStats?.careerTrackBonus ?? false,
            }
          : r.childStats;
      return {
        ...r,
        relationship: updatedRel,
        ...(updatedChildStats ? { childStats: updatedChildStats } : {}),
      };
    });
  }

  // Education GPA, Extracurricular, Primary Honor Roll & Alumni Referral effects
  if (
    (typeof picked.gpaDelta === 'number' && picked.gpaDelta !== 0) ||
    (typeof picked.extracurricularDelta === 'number' && picked.extracurricularDelta !== 0) ||
    picked.setPrimaryHonorRoll ||
    picked.unlockAlumniReferral
  ) {
    next.education = { ...next.education };
    if (typeof picked.gpaDelta === 'number' && picked.gpaDelta !== 0) {
      const clampGpa4 = (val: number) =>
        Math.round(Math.max(0, Math.min(4.0, val)) * 100) / 100;
      const band = getActiveSchoolBand(next);
      if (band === 'primary') {
        next.education.primaryGpa = clampGpa4((next.education.primaryGpa ?? 3.0) + picked.gpaDelta);
      } else if (band === 'secondary') {
        next.education.middleSchoolGpa = clampGpa4(
          (next.education.middleSchoolGpa ?? 3.0) + picked.gpaDelta
        );
      } else if (band === 'high_school') {
        next.education.highSchoolGpa = clampGpa4(
          (next.education.highSchoolGpa ?? 3.0) + picked.gpaDelta
        );
      } else if (band === 'university') {
        next.education.uniGpa = clampGpa4((next.education.uniGpa ?? 3.0) + picked.gpaDelta);
      }
      next.education.gpa = clampStat(Math.round(next.education.gpa + picked.gpaDelta * 18));
    }
    if (typeof picked.extracurricularDelta === 'number' && picked.extracurricularDelta !== 0) {
      next.education.extracurricularScore = clampStat(
        (next.education.extracurricularScore ?? 0) + picked.extracurricularDelta
      );
    }
    if (picked.setPrimaryHonorRoll) {
      next.education.primaryHonorRoll = true;
    }
    if (picked.unlockAlumniReferral) {
      next.education.alumniReferralActive = true;
    }
  }

  // Social Relationship creations: Best Friend, School Rival, High School Lover, Partner Separation
  const countryPreset = COUNTRIES.find((c) => c.code === next.countryCode) ?? COUNTRIES[0];
  if (picked.addBestFriend) {
    const existingBest = next.relationships.find((r) => r.alive && r.role === 'friend' && r.isBestFriend);
    if (existingBest) {
      next.relationships = next.relationships.map((r) =>
        r.id === existingBest.id ? { ...r, relationship: clampStat(r.relationship + 12) } : r
      );
    } else {
      const g: Gender = rng() < 0.5 ? 'male' : 'female';
      const friendAppearance = pickDefaultAppearanceForCountry(next.countryCode, {}, rng);
      const newBest: Person = {
        id: makeId('p'),
        name: generateRandomName(countryPreset, g),
        role: 'friend',
        gender: g,
        age: Math.max(5, next.age),
        relationship: 82,
        alive: true,
        isBestFriend: true,
        personalityTrait: 'loyal',
        race: friendAppearance.race,
        skinTone: friendAppearance.skinTone,
        hairColor: friendAppearance.hairColor,
        eyeColor: friendAppearance.eyeColor,
      };
      next.relationships = [...next.relationships, newBest];
    }
  }

  if (picked.addSchoolRival) {
    const existingRivals = [...(next.rivals ?? [])];
    if (existingRivals.filter((rv) => !rv.defeated && rv.stage === 'school').length < 3) {
      const g: Gender = rng() < 0.5 ? 'male' : 'female';
      const rival: RivalPerson = {
        id: makeId('rival'),
        name: generateRandomName(countryPreset, g),
        gender: g,
        age: Math.max(6, next.age),
        stage: 'school',
        title: { en: 'Classroom Academic Rival', vi: 'Đối thủ Học tập Cùng lớp' },
        hostility: 62,
        powerScore: clampStat(next.stats.smarts + 5),
        defeated: false,
      };
      next.rivals = [...existingRivals, rival];
    }
  }

  if (picked.addSchoolLover) {
    const hasCurrentPartner = next.relationships.some(
      (r) => r.alive && (r.role === 'partner' || r.role === 'spouse')
    );
    if (!hasCurrentPartner) {
      const g: Gender = next.gender === 'male' ? 'female' : next.gender === 'female' ? 'male' : rng() < 0.5 ? 'female' : 'male';
      const loverAppearance = pickDefaultAppearanceForCountry(next.countryCode, {}, rng);
      const lover: Person = {
        id: makeId('p'),
        name: generateRandomName(countryPreset, g),
        role: 'partner',
        gender: g,
        age: Math.max(15, next.age),
        relationship: 76,
        alive: true,
        yearsDated: 0,
        smarts: clampStat(60 + Math.floor(rng() * 30)),
        looks: clampStat(58 + Math.floor(rng() * 32)),
        personalityTrait: 'loyal',
        race: loverAppearance.race,
        skinTone: loverAppearance.skinTone,
        hairColor: loverAppearance.hairColor,
        eyeColor: loverAppearance.eyeColor,
      };
      next.relationships = [...next.relationships, lover];
    }
  }

  if (typeof picked.riskPartnerBreakupChance === 'number' && picked.riskPartnerBreakupChance > 0) {
    if (rng() < picked.riskPartnerBreakupChance) {
      next.relationships = next.relationships.filter(
        (r) => !(r.alive && (r.role === 'partner' || r.role === 'spouse'))
      );
    }
  }

  // Trigger Courtroom Trial if legal escalation occurred
  if (picked.triggerTrial && !next.pendingTrial) {
    next.pendingTrial = createPendingTrial(
      picked.triggerTrial.chargeTitle,
      picked.triggerTrial.chargeSummary,
      {
        severity: picked.triggerTrial.severity,
        violent: picked.triggerTrial.violent,
        basePrisonYears: picked.triggerTrial.basePrisonYears,
        fineUsd: picked.triggerTrial.fineUsd,
        source: 'crime',
      },
      rng
    );
  }

  // Fatal outcome check
  if (picked.causeDeath || next.stats.health <= 0) {
    next.alive = false;
    next.causeOfDeath = picked.causeDeath ?? {
      en: 'Succumbed to critical injuries during a violent encounter',
      vi: 'Qua đời do vết thương quá nặng sau một biến cố nguy hiểm',
    };
  }

  const refreshedContextVars = picked.addSchoolLover
    ? buildCountryContextVars(next, spec)
    : activeEvent.contextVars;

  const interpolatedStepText = interpolateLocalizedText(picked.text, refreshedContextVars);
  const updatedStepLogs = [...activeEvent.stepLogs, interpolatedStepText];
  const accCash = activeEvent.accumulatedCashUsd + stepCashDelta;
  const accHealth = activeEvent.accumulatedHealthDelta + stepHealthDelta;
  const accHappiness = activeEvent.accumulatedHappinessDelta + stepHappinessDelta;
  const accSmarts = activeEvent.accumulatedSmartsDelta + stepSmartsDelta;
  const accKarma = activeEvent.accumulatedKarmaDelta + stepKarmaDelta;

  const modelAppearanceCheck = enforceModelAppearanceRequirement(next);
  if (modelAppearanceCheck.lostModelJob && modelAppearanceCheck.message) {
    next = {
      ...modelAppearanceCheck.life,
      logs: [
        ...modelAppearanceCheck.life.logs,
        {
          id: makeId('log'),
          age: modelAppearanceCheck.life.age,
          text: modelAppearanceCheck.message,
          tone: 'negative',
          icon: 'modelScout',
        },
      ],
    };
  }

  const nextNode =
    picked.nextNodeId && next.alive ? spec.nodes[picked.nextNodeId] : undefined;

  if (nextNode) {
    const nextActiveEvent: ActiveMultiStageEventState = {
      ...activeEvent,
      currentNodeId: nextNode.id,
      stageNumber: nextNode.stageNumber,
      lastStepOutcomeText: interpolatedStepText,
      stepLogs: updatedStepLogs,
      accumulatedCashUsd: accCash,
      accumulatedHealthDelta: accHealth,
      accumulatedHappinessDelta: accHappiness,
      accumulatedSmartsDelta: accSmarts,
      accumulatedKarmaDelta: accKarma,
      contextVars: refreshedContextVars,
      inflictedInjuries: newInjuries,
    };
    return {
      completed: false,
      life: next,
      nextActiveEvent,
      deltas,
      died: false,
      tone: picked.tone ?? 'neutral',
    };
  }

  // Final stage completed — mark event seen, stamp rare-encounter tracker ONLY for extreme encounters, and append summary!
  if (!next.seenEventIds.includes(spec.id)) {
    next.seenEventIds = [...next.seenEventIds, spec.id];
  }
  if (!spec.isFollowUpArc && isSpecialEncounterCategory(spec.category)) {
    next.lastSpecialEncounterAge = next.age;
  }

  const injurySuffixEn =
    newInjuries.length > 0
      ? ` Condition acquired: ${newInjuries
          .map((t) => MEDICAL_INJURY_CATALOG[t].name.en)
          .join(', ')}.`
      : '';
  const injurySuffixVi =
    newInjuries.length > 0
      ? ` Chấn thương ghi nhận: ${newInjuries
          .map((t) => MEDICAL_INJURY_CATALOG[t].name.vi)
          .join(', ')}.`
      : '';

  const combinedText: LocalizedText = {
    en: `${spec.title.en}: ${interpolatedStepText.en}${injurySuffixEn}`,
    vi: `${spec.title.vi}: ${interpolatedStepText.vi}${injurySuffixVi}`,
  };

  const resolvedTone: LogEntry['tone'] =
    !next.alive || picked.triggerTrial
      ? 'crime'
      : picked.tone ??
        (accCash > 0 || accHappiness > 0 || accKarma > 4
          ? 'positive'
          : accHealth < 0 || accCash < 0 || newInjuries.length > 0
          ? 'negative'
          : 'neutral');

  const summaryLog: LogEntry = {
    id: makeId('log'),
    age: next.age,
    text: combinedText,
    tone: resolvedTone,
    icon: spec.icon,
    ...(accCash !== 0 ? { amountUsd: accCash } : {}),
  };

  next.logs = [...next.logs, summaryLog];

  return {
    completed: true,
    life: next,
    nextActiveEvent: null,
    deltas,
    died: !next.alive,
    tone: resolvedTone,
  };
}

export function treatMedicalInjury(
  life: LifeState,
  injuryId: string
): {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: 'positive' | 'negative' | 'neutral';
  sound: 'positive' | 'negative' | 'click';
  icon: ActionIconName;
  title: LocalizedText;
} {
  const injuries = life.medicalInjuries ?? [];
  const target = injuries.find((inj) => inj.id === injuryId);
  if (!target) {
    return {
      life,
      deltas: [],
      message: { en: 'Medical condition not found.', vi: 'Không tìm thấy chấn thương cần điều trị.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'emergencyRescue',
      title: { en: 'Medical Treatment', vi: 'Điều trị Y tế' },
    };
  }

  const cost = getInjuryTreatmentCostUsd(target, life);
  if (life.cash < cost) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient cash for specialized treatment.',
        vi: 'Chưa đủ tiền mặt cho gói điều trị chuyên khoa này.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'emergencyRescue',
      title: target.name,
    };
  }

  const healthRestore = target.requiresTherapy ? 4 : 12;
  const happyRestore = target.requiresTherapy ? 12 : 6;
  const stressRelief = target.requiresTherapy ? 16 : 8;

  const next: LifeState = {
    ...life,
    cash: life.cash - cost,
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health + healthRestore),
      happiness: clampStat(life.stats.happiness + happyRestore),
    },
    stress: clampStat((life.stress ?? 15) - stressRelief),
    medicalInjuries: injuries.filter((inj) => inj.id !== injuryId),
  };

  const msg: LocalizedText = target.requiresTherapy
    ? {
        en: `Completed clinical therapy for ${target.name.en}. Your composure and peace of mind have been restored.`,
        vi: `Hoàn thành liệu trình trị liệu tâm lý cho ${target.name.vi}. Tinh thần và sự bình an của bạn đã hồi phục.`,
      }
    : {
        en: `Received full hospital treatment for ${target.name.en}. Doctors confirm a clean recovery.`,
        vi: `Hoàn tất điều trị bệnh viện cho ${target.name.vi}. Bác sĩ xác nhận vết thương đã hồi phục tốt.`,
      };

  const entry: LogEntry = {
    id: makeId('log'),
    age: next.age,
    text: msg,
    tone: 'positive',
    icon: 'emergencyRescue',
    ...(cost > 0 ? { amountUsd: -cost } : {}),
  };

  next.logs = [...next.logs, entry];

  const deltas: FloatingStatPill[] = [
    { id: makeId('d'), stat: 'health', delta: healthRestore },
    { id: makeId('d'), stat: 'happiness', delta: happyRestore },
    { id: makeId('d'), stat: 'stress', delta: -stressRelief },
    ...(cost > 0 ? [{ id: makeId('d'), stat: 'cash' as const, delta: -cost }] : []),
  ];

  return {
    life: next,
    deltas,
    message: msg,
    tone: 'positive',
    sound: 'positive',
    icon: 'emergencyRescue',
    title: target.name,
  };
}

export function tickMedicalInjuriesAndCurses(
  life: LifeState,
  pushLog: (
    text: LocalizedText,
    tone?: LogEntry['tone'],
    amountUsd?: number,
    icon?: ActionIconName
  ) => void
): LifeState {
  let next = life;
  const injuries = next.medicalInjuries ?? [];

  if (injuries.length > 0 && !next.godhood?.active) {
    let totalHealthDrain = 0;
    let totalHappyDrain = 0;
    for (const inj of injuries) {
      totalHealthDrain += inj.healthDrainPerYear;
      totalHappyDrain += inj.happinessDrainPerYear;
    }
    next = {
      ...next,
      stats: {
        ...next.stats,
        health: clampStat(next.stats.health - totalHealthDrain),
        happiness: clampStat(next.stats.happiness - totalHappyDrain),
      },
      stress: clampStat((next.stress ?? 15) + 4 * injuries.length),
    };
    const namesEn = injuries.map((i) => i.name.en).join(', ');
    const namesVi = injuries.map((i) => i.name.vi).join(', ');
    pushLog(
      {
        en: `Untreated medical condition (${namesEn}) drained -${totalHealthDrain} Health and -${totalHappyDrain} Happiness. Visit Health & Mind to treat it.`,
        vi: `Chấn thương chưa điều trị (${namesVi}) làm giảm -${totalHealthDrain} Sức khỏe và -${totalHappyDrain} Hạnh phúc. Hãy tới mục Sức khỏe & Tinh thần để chữa trị.`,
      },
      'negative',
      undefined,
      'emergencyRescue'
    );
  }

  const curseYears = next.poltergeistCurseYears ?? 0;
  if (curseYears > 0 && !next.godhood?.active) {
    next = {
      ...next,
      poltergeistCurseYears: Math.max(0, curseYears - 1),
      stats: {
        ...next.stats,
        happiness: clampStat(next.stats.happiness - 5),
      },
      stress: clampStat((next.stress ?? 15) + 7),
    };
    pushLog(
      {
        en: 'An unsettling poltergeist chill disrupted your sleep this year (-5 Happiness, +7% Stress).',
        vi: 'Luồng khí lạnh kỳ lạ từ lời nguyền vong linh khiến bạn mất ngủ trong năm nay (-5 Hạnh phúc, +7% Căng thẳng).',
      },
      'negative',
      undefined,
      'ghostHaunting'
    );
  }

  return next;
}
