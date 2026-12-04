import type {
  AvatarRaceId,
  EyeColorId,
  Gender,
  HairColorId,
  LifeState,
  LocalizedText,
  Person,
  SkinToneId,
} from '../types';

export type AvatarAgeStage =
  | 'baby'
  | 'child'
  | 'teen'
  | 'young_adult'
  | 'middle_aged'
  | 'senior'
  | 'elderly';

export type AvatarLooksTier =
  | 'chad_stacy'
  | 'model'
  | 'attractive'
  | 'average'
  | 'ugly'
  | 'deformed_inhuman';

export type LooksAvatarTier =
  | 'severely_unattractive'
  | 'ugly'
  | 'below_average'
  | 'average'
  | 'attractive'
  | 'model'
  | 'stacy_chad';

export type HappinessAvatarTier =
  | 'severely_depressed'
  | 'depressed'
  | 'gloomy'
  | 'content'
  | 'happy'
  | 'euphoric';

export type AvatarHairStyle =
  | 'baby_curl'
  | 'child_playful'
  | 'chad_quiff'
  | 'stacy_waves'
  | 'androgynous_sculpt'
  | 'model_sweep'
  | 'model_sleek_bob'
  | 'attractive_neat'
  | 'attractive_layered'
  | 'average_plain'
  | 'average_straight'
  | 'ugly_frizzy_receding'
  | 'ugly_greasy_tangle'
  | 'deformed_sparse'
  | 'senior_classic'
  | 'senior_bun'
  | 'elderly_thinning';

export interface AvatarStatusFlags {
  isPrison: boolean;
  isRoyal: boolean;
  isMutant: boolean;
  isGod: boolean;
  hasFacialInjury: boolean;
}

export interface AvatarProfileSeedInput {
  id?: string;
  name?: string;
  countryCode?: string;
  race?: AvatarRaceId;
  skinTone?: SkinToneId;
  hairColor?: HairColorId;
  eyeColor?: EyeColorId;
  happiness?: number;
  isPrison?: boolean;
  isRoyal?: boolean;
  isMutant?: boolean;
  isGod?: boolean;
  hasFacialInjury?: boolean;
}

export interface AvatarPalette {
  skinBase: string;
  skinShadow: string;
  skinHighlight: string;
  cheekTint: string;
  lipColor: string;
  hairBase: string;
  hairHighlight: string;
  hairShadow: string;
  eyeColor: string;
  backdropFrom: string;
  backdropTo: string;
  collarPrimary: string;
  collarSecondary: string;
}

export interface SkinRamp {
  id: SkinToneId;
  label: LocalizedText;
  base: string;
  shadow: string;
  highlight: string;
  cheek: string;
  lip: string;
}

export interface HairRamp {
  base: string;
  highlight: string;
  shadow: string;
}

export interface HairColorSpec {
  id: HairColorId;
  label: LocalizedText;
  base: string;
  highlight: string;
  shadow: string;
}

export interface EyeColorSpec {
  id: EyeColorId;
  label: LocalizedText;
  hex: string;
}

export interface AvatarRaceSpec {
  id: AvatarRaceId;
  label: LocalizedText;
  skinTones: SkinToneId[];
  hairColors: HairColorId[];
  eyeColors: EyeColorId[];
}

export interface CountryAppearanceBranch {
  weight: number;
  race: AvatarRaceId;
  skinTones: SkinToneId[];
  hairColors: HairColorId[];
  eyeColors: EyeColorId[];
}

export interface CountryDefaultAppearance {
  race: AvatarRaceId;
  skinTone: SkinToneId;
  hairColor: HairColorId;
  eyeColor: EyeColorId;
}

export interface AvatarVisualProfile {
  gender: Gender;
  age: number;
  looks: number;
  happiness: number;
  race: AvatarRaceId;
  raceLabel: LocalizedText;
  skinTone: SkinToneId;
  skinToneLabel: LocalizedText;
  hairColor: HairColorId;
  hairColorLabel: LocalizedText;
  eyeColorId: EyeColorId;
  eyeColorLabel: LocalizedText;
  ageStage: AvatarAgeStage;
  looksTier: AvatarLooksTier;
  looksAvatarTier: LooksAvatarTier;
  looksAvatarLabel: LocalizedText;
  happinessTier: HappinessAvatarTier;
  happinessLabel: LocalizedText;
  tierLabel: LocalizedText;
  stageLabel: LocalizedText;
  hairStyle: AvatarHairStyle;
  palette: AvatarPalette;
  hasLuminousAura: boolean;
  hasEerieBackdrop: boolean;
  hasChiseledCheekbones: boolean;
  hasFacialHair: 'none' | 'sculpted_stubble' | 'neat_stubble' | 'patchy_unkempt';
  hasAcneOrBraces: boolean;
  hasReadingGlasses: boolean;
  hasEyeBags: boolean;
  hasWrinkles: 'none' | 'subtle' | 'pronounced' | 'deep';
  hasBlemishes: boolean;
  hasSevereScarsAndLumps: boolean;
  hasAsymmetricFace: boolean;
  hasPacifier: boolean;
  status: AvatarStatusFlags;
  seedHash: number;
}

export const SKIN_TONE_PALETTES: Record<SkinToneId, SkinRamp> = {
  porcelain: {
    id: 'porcelain',
    label: { en: 'Porcelain Ivory', vi: 'Trắng sứ' },
    base: '#fce3d2',
    shadow: '#e1beaa',
    highlight: '#fff2e8',
    cheek: '#f3a197',
    lip: '#d47f78',
  },
  fair_warm: {
    id: 'fair_warm',
    label: { en: 'Fair Warm', vi: 'Trắng hồng' },
    base: '#f6d3bc',
    shadow: '#d7ae94',
    highlight: '#ffe8d8',
    cheek: '#ee9689',
    lip: '#cb756e',
  },
  light_golden: {
    id: 'light_golden',
    label: { en: 'Light Golden', vi: 'Vàng sáng' },
    base: '#f0c8a4',
    shadow: '#d4a379',
    highlight: '#fbe0c7',
    cheek: '#e88d7a',
    lip: '#c87268',
  },
  light_olive: {
    id: 'light_olive',
    label: { en: 'Warm Olive', vi: 'Da vàng ấm' },
    base: '#e5b88f',
    shadow: '#c59268',
    highlight: '#f4d2b2',
    cheek: '#df8572',
    lip: '#bc6a61',
  },
  warm_tan: {
    id: 'warm_tan',
    label: { en: 'Golden Tan', vi: 'Nâu sáng / Mật ong' },
    base: '#d9a47c',
    shadow: '#b77f58',
    highlight: '#eac09d',
    cheek: '#cf7b67',
    lip: '#a95c55',
  },
  medium_caramel: {
    id: 'medium_caramel',
    label: { en: 'Medium Caramel', vi: 'Nâu caramel' },
    base: '#c78d62',
    shadow: '#a26a43',
    highlight: '#dcab84',
    cheek: '#bd6d5b',
    lip: '#98504a',
  },
  rich_bronze: {
    id: 'rich_bronze',
    label: { en: 'Rich Bronze', vi: 'Nâu đồng' },
    base: '#ae7049',
    shadow: '#88502e',
    highlight: '#c88d67',
    cheek: '#a95b4c',
    lip: '#864440',
  },
  deep_chestnut: {
    id: 'deep_chestnut',
    label: { en: 'Deep Chestnut', vi: 'Nâu hạt dẻ đậm' },
    base: '#8d5536',
    shadow: '#6a3b22',
    highlight: '#ab7252',
    cheek: '#914b3f',
    lip: '#723836',
  },
  dark_mahogany: {
    id: 'dark_mahogany',
    label: { en: 'Dark Mahogany', vi: 'Nâu sẫm' },
    base: '#6d3f26',
    shadow: '#4e2916',
    highlight: '#8b5a3e',
    cheek: '#763b33',
    lip: '#5e2d2d',
  },
  deep_ebony: {
    id: 'deep_ebony',
    label: { en: 'Deep Ebony', vi: 'Đen mun' },
    base: '#4e2c1b',
    shadow: '#331a0e',
    highlight: '#6c4430',
    cheek: '#5c2d29',
    lip: '#4a2426',
  },
};

export const SKIN_TONE_LIST: SkinRamp[] = [
  SKIN_TONE_PALETTES.porcelain,
  SKIN_TONE_PALETTES.fair_warm,
  SKIN_TONE_PALETTES.light_golden,
  SKIN_TONE_PALETTES.light_olive,
  SKIN_TONE_PALETTES.warm_tan,
  SKIN_TONE_PALETTES.medium_caramel,
  SKIN_TONE_PALETTES.rich_bronze,
  SKIN_TONE_PALETTES.deep_chestnut,
  SKIN_TONE_PALETTES.dark_mahogany,
  SKIN_TONE_PALETTES.deep_ebony,
];

export const HAIR_COLOR_PALETTES: Record<HairColorId, HairColorSpec> = {
  jet_black: {
    id: 'jet_black',
    label: { en: 'Jet Black', vi: 'Đen tuyền' },
    base: '#1a1920',
    highlight: '#383545',
    shadow: '#0c0b10',
  },
  dark_espresso: {
    id: 'dark_espresso',
    label: { en: 'Dark Espresso', vi: 'Nâu đen' },
    base: '#2e211b',
    highlight: '#4f3a30',
    shadow: '#160f0c',
  },
  chestnut_brown: {
    id: 'chestnut_brown',
    label: { en: 'Chestnut Brown', vi: 'Nâu hạt dẻ' },
    base: '#5b3924',
    highlight: '#85573a',
    shadow: '#351f12',
  },
  golden_blonde: {
    id: 'golden_blonde',
    label: { en: 'Golden Blonde', vi: 'Vàng mật ong' },
    base: '#c49442',
    highlight: '#e6ba65',
    shadow: '#8e6623',
  },
  platinum_blonde: {
    id: 'platinum_blonde',
    label: { en: 'Platinum Blonde', vi: 'Vàng bạch kim' },
    base: '#dfd4b8',
    highlight: '#f5eedc',
    shadow: '#b1a383',
  },
  auburn_ginger: {
    id: 'auburn_ginger',
    label: { en: 'Auburn Ginger', vi: 'Đỏ đồng' },
    base: '#943c20',
    highlight: '#bf5736',
    shadow: '#5f2310',
  },
  ash_silver: {
    id: 'ash_silver',
    label: { en: 'Ash Silver', vi: 'Xám khói' },
    base: '#8d94a0',
    highlight: '#bfc6d1',
    shadow: '#5b626e',
  },
  burgundy_rose: {
    id: 'burgundy_rose',
    label: { en: 'Burgundy Wine', vi: 'Đỏ rượu vang' },
    base: '#6b2234',
    highlight: '#99364f',
    shadow: '#3d101b',
  },
};

export const HAIR_COLOR_LIST: HairColorSpec[] = [
  HAIR_COLOR_PALETTES.jet_black,
  HAIR_COLOR_PALETTES.dark_espresso,
  HAIR_COLOR_PALETTES.chestnut_brown,
  HAIR_COLOR_PALETTES.golden_blonde,
  HAIR_COLOR_PALETTES.platinum_blonde,
  HAIR_COLOR_PALETTES.auburn_ginger,
  HAIR_COLOR_PALETTES.ash_silver,
  HAIR_COLOR_PALETTES.burgundy_rose,
];

export const EYE_COLOR_PALETTES: Record<EyeColorId, EyeColorSpec> = {
  dark_brown: {
    id: 'dark_brown',
    label: { en: 'Dark Brown', vi: 'Nâu sẫm' },
    hex: '#261a14',
  },
  warm_brown: {
    id: 'warm_brown',
    label: { en: 'Warm Brown', vi: 'Nâu ấm' },
    hex: '#4b311f',
  },
  amber: {
    id: 'amber',
    label: { en: 'Amber', vi: 'Hổ phách' },
    hex: '#8b5a22',
  },
  hazel: {
    id: 'hazel',
    label: { en: 'Hazel', vi: 'Nâu lục nhạt' },
    hex: '#62562d',
  },
  emerald_green: {
    id: 'emerald_green',
    label: { en: 'Emerald Green', vi: 'Xanh lục bảo' },
    hex: '#2f6f52',
  },
  ocean_blue: {
    id: 'ocean_blue',
    label: { en: 'Ocean Blue', vi: 'Xanh dương' },
    hex: '#2563a6',
  },
  storm_gray: {
    id: 'storm_gray',
    label: { en: 'Storm Gray', vi: 'Xám tro' },
    hex: '#5b6978',
  },
};

export const EYE_COLOR_LIST: EyeColorSpec[] = [
  EYE_COLOR_PALETTES.dark_brown,
  EYE_COLOR_PALETTES.warm_brown,
  EYE_COLOR_PALETTES.amber,
  EYE_COLOR_PALETTES.hazel,
  EYE_COLOR_PALETTES.emerald_green,
  EYE_COLOR_PALETTES.ocean_blue,
  EYE_COLOR_PALETTES.storm_gray,
];

export const AVATAR_RACES: Record<AvatarRaceId, AvatarRaceSpec> = {
  southeast_asian: {
    id: 'southeast_asian',
    label: { en: 'Southeast Asian', vi: 'Đông Nam Á' },
    skinTones: ['fair_warm', 'light_golden', 'light_olive', 'warm_tan', 'medium_caramel'],
    hairColors: ['jet_black', 'dark_espresso'],
    eyeColors: ['dark_brown', 'warm_brown'],
  },
  east_asian: {
    id: 'east_asian',
    label: { en: 'East Asian', vi: 'Đông Á' },
    skinTones: ['porcelain', 'fair_warm', 'light_golden', 'light_olive'],
    hairColors: ['jet_black', 'dark_espresso'],
    eyeColors: ['dark_brown', 'warm_brown'],
  },
  european: {
    id: 'european',
    label: { en: 'European / Caucasian', vi: 'Châu Âu / Da trắng' },
    skinTones: ['porcelain', 'fair_warm', 'light_golden', 'light_olive', 'warm_tan'],
    hairColors: ['chestnut_brown', 'dark_espresso', 'golden_blonde', 'auburn_ginger', 'jet_black'],
    eyeColors: ['ocean_blue', 'emerald_green', 'hazel', 'storm_gray', 'warm_brown'],
  },
  black_african: {
    id: 'black_african',
    label: { en: 'Black / African', vi: 'Gốc Phi / Da màu' },
    skinTones: ['rich_bronze', 'deep_chestnut', 'dark_mahogany', 'deep_ebony'],
    hairColors: ['jet_black', 'dark_espresso'],
    eyeColors: ['dark_brown', 'warm_brown'],
  },
  hispanic_latino: {
    id: 'hispanic_latino',
    label: { en: 'Hispanic / Latino', vi: 'Mỹ Latinh' },
    skinTones: ['fair_warm', 'light_olive', 'warm_tan', 'medium_caramel', 'rich_bronze'],
    hairColors: ['jet_black', 'dark_espresso', 'chestnut_brown'],
    eyeColors: ['dark_brown', 'warm_brown', 'hazel'],
  },
  south_asian: {
    id: 'south_asian',
    label: { en: 'South Asian', vi: 'Nam Á' },
    skinTones: ['light_olive', 'warm_tan', 'medium_caramel', 'rich_bronze', 'deep_chestnut'],
    hairColors: ['jet_black', 'dark_espresso'],
    eyeColors: ['dark_brown', 'warm_brown'],
  },
  middle_eastern: {
    id: 'middle_eastern',
    label: { en: 'Middle Eastern', vi: 'Trung Đông' },
    skinTones: ['fair_warm', 'light_olive', 'warm_tan', 'medium_caramel'],
    hairColors: ['jet_black', 'dark_espresso', 'chestnut_brown'],
    eyeColors: ['dark_brown', 'warm_brown', 'hazel', 'emerald_green'],
  },
};

export const AVATAR_RACE_LIST: AvatarRaceSpec[] = [
  AVATAR_RACES.southeast_asian,
  AVATAR_RACES.east_asian,
  AVATAR_RACES.european,
  AVATAR_RACES.black_african,
  AVATAR_RACES.hispanic_latino,
  AVATAR_RACES.south_asian,
  AVATAR_RACES.middle_eastern,
];

const UK_ROYAL_APPEARANCE_BRANCH: CountryAppearanceBranch[] = [
  {
    weight: 100,
    race: 'european',
    skinTones: ['porcelain', 'fair_warm'],
    hairColors: ['chestnut_brown', 'golden_blonde', 'auburn_ginger', 'dark_espresso'],
    eyeColors: ['ocean_blue', 'emerald_green', 'hazel'],
  },
];

export const COUNTRY_APPEARANCE_BRANCHES: Record<string, CountryAppearanceBranch[]> = {
  VN: [
    {
      weight: 100,
      race: 'southeast_asian',
      skinTones: ['fair_warm', 'light_golden', 'light_golden', 'light_olive', 'light_olive', 'warm_tan'],
      hairColors: ['jet_black', 'jet_black', 'jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'dark_brown', 'dark_brown', 'warm_brown'],
    },
  ],
  KR: [
    {
      weight: 100,
      race: 'east_asian',
      skinTones: ['porcelain', 'porcelain', 'fair_warm', 'fair_warm', 'light_golden', 'light_olive'],
      hairColors: ['jet_black', 'jet_black', 'jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'dark_brown', 'dark_brown', 'warm_brown'],
    },
  ],
  JP: [
    {
      weight: 100,
      race: 'east_asian',
      skinTones: ['porcelain', 'fair_warm', 'fair_warm', 'light_golden', 'light_olive'],
      hairColors: ['jet_black', 'jet_black', 'jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'dark_brown', 'dark_brown', 'warm_brown'],
    },
  ],
  UK: [
    {
      weight: 82,
      race: 'european',
      skinTones: ['porcelain', 'fair_warm', 'light_golden', 'light_olive'],
      hairColors: ['chestnut_brown', 'dark_espresso', 'golden_blonde', 'auburn_ginger', 'jet_black'],
      eyeColors: ['ocean_blue', 'emerald_green', 'hazel', 'storm_gray', 'warm_brown'],
    },
    {
      weight: 8,
      race: 'south_asian',
      skinTones: ['light_olive', 'warm_tan', 'medium_caramel', 'rich_bronze'],
      hairColors: ['jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'warm_brown'],
    },
    {
      weight: 6,
      race: 'black_african',
      skinTones: ['rich_bronze', 'deep_chestnut', 'dark_mahogany', 'deep_ebony'],
      hairColors: ['jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'warm_brown'],
    },
    {
      weight: 4,
      race: 'east_asian',
      skinTones: ['porcelain', 'fair_warm', 'light_golden', 'light_olive'],
      hairColors: ['jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'warm_brown'],
    },
  ],
  US: [
    {
      weight: 55,
      race: 'european',
      skinTones: ['porcelain', 'fair_warm', 'light_golden', 'light_olive', 'warm_tan'],
      hairColors: ['chestnut_brown', 'dark_espresso', 'golden_blonde', 'auburn_ginger', 'jet_black'],
      eyeColors: ['ocean_blue', 'hazel', 'emerald_green', 'warm_brown', 'storm_gray'],
    },
    {
      weight: 18,
      race: 'hispanic_latino',
      skinTones: ['fair_warm', 'light_olive', 'warm_tan', 'medium_caramel', 'rich_bronze'],
      hairColors: ['jet_black', 'dark_espresso', 'chestnut_brown'],
      eyeColors: ['dark_brown', 'warm_brown', 'hazel'],
    },
    {
      weight: 15,
      race: 'black_african',
      skinTones: ['rich_bronze', 'deep_chestnut', 'dark_mahogany', 'deep_ebony'],
      hairColors: ['jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'warm_brown'],
    },
    {
      weight: 5,
      race: 'east_asian',
      skinTones: ['porcelain', 'fair_warm', 'light_golden', 'light_olive'],
      hairColors: ['jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'warm_brown'],
    },
    {
      weight: 4,
      race: 'southeast_asian',
      skinTones: ['fair_warm', 'light_golden', 'light_olive', 'warm_tan'],
      hairColors: ['jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'warm_brown'],
    },
    {
      weight: 3,
      race: 'south_asian',
      skinTones: ['light_olive', 'warm_tan', 'medium_caramel', 'rich_bronze'],
      hairColors: ['jet_black', 'dark_espresso'],
      eyeColors: ['dark_brown', 'warm_brown'],
    },
  ],
};

function getBranchesForCountry(
  countryCode: string | undefined,
  isUkRoyalty?: boolean
): CountryAppearanceBranch[] {
  if (isUkRoyalty && countryCode === 'UK') {
    return UK_ROYAL_APPEARANCE_BRANCH;
  }
  if (countryCode && Object.prototype.hasOwnProperty.call(COUNTRY_APPEARANCE_BRANCHES, countryCode)) {
    return COUNTRY_APPEARANCE_BRANCHES[countryCode];
  }
  return COUNTRY_APPEARANCE_BRANCHES.US;
}

function pickWeightedBranch(
  branches: CountryAppearanceBranch[],
  rollFraction: number
): CountryAppearanceBranch {
  if (branches.length === 1) return branches[0];
  const totalWeight = branches.reduce((acc, b) => acc + Math.max(1, b.weight), 0);
  const clamped = Math.max(0, Math.min(0.999999, rollFraction));
  let cursor = clamped * totalWeight;
  for (const branch of branches) {
    cursor -= Math.max(1, branch.weight);
    if (cursor < 0) return branch;
  }
  return branches[branches.length - 1];
}

function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

export function isValidAvatarRace(race?: string): race is AvatarRaceId {
  return Boolean(race && Object.prototype.hasOwnProperty.call(AVATAR_RACES, race));
}

export function isValidSkinTone(tone?: string): tone is SkinToneId {
  return Boolean(tone && Object.prototype.hasOwnProperty.call(SKIN_TONE_PALETTES, tone));
}

export function isValidHairColor(hair?: string): hair is HairColorId {
  return Boolean(hair && Object.prototype.hasOwnProperty.call(HAIR_COLOR_PALETTES, hair));
}

export function isValidEyeColor(eye?: string): eye is EyeColorId {
  return Boolean(eye && Object.prototype.hasOwnProperty.call(EYE_COLOR_PALETTES, eye));
}

export function pickDefaultAppearanceForCountry(
  countryCode: string,
  options?: { isUkRoyalty?: boolean },
  rng = Math.random
): CountryDefaultAppearance {
  const branches = getBranchesForCountry(countryCode, options?.isUkRoyalty);
  const branch = pickWeightedBranch(branches, rng());
  const skinTone =
    branch.skinTones[Math.floor(rng() * branch.skinTones.length)] ?? branch.skinTones[0];
  const hairColor =
    branch.hairColors[Math.floor(rng() * branch.hairColors.length)] ?? branch.hairColors[0];
  const eyeColor =
    branch.eyeColors[Math.floor(rng() * branch.eyeColors.length)] ?? branch.eyeColors[0];
  return {
    race: branch.race,
    skinTone,
    hairColor,
    eyeColor,
  };
}

export function pickRandomRaceForCountry(countryCode: string, rng = Math.random): AvatarRaceId {
  const branches = getBranchesForCountry(countryCode);
  return pickWeightedBranch(branches, rng()).race;
}

export function pickRandomSkinToneForRace(race: AvatarRaceId, rng = Math.random): SkinToneId {
  const spec = AVATAR_RACES[race] ?? AVATAR_RACES.european;
  return spec.skinTones[Math.floor(rng() * spec.skinTones.length)] ?? spec.skinTones[0];
}

export function pickRelatedSkinTone(
  baseTone: SkinToneId,
  race: AvatarRaceId,
  rng = Math.random
): SkinToneId {
  const spec = AVATAR_RACES[race] ?? AVATAR_RACES.european;
  const idx = spec.skinTones.indexOf(baseTone);
  if (idx < 0) return pickRandomSkinToneForRace(race, rng);
  const shift = rng() < 0.5 ? 0 : rng() < 0.5 ? -1 : 1;
  const clamped = Math.max(0, Math.min(spec.skinTones.length - 1, idx + shift));
  return spec.skinTones[clamped] ?? baseTone;
}

export function pickRelatedHairColor(
  baseHair: HairColorId,
  race: AvatarRaceId,
  rng = Math.random
): HairColorId {
  const spec = AVATAR_RACES[race] ?? AVATAR_RACES.european;
  if (rng() < 0.65 && spec.hairColors.includes(baseHair)) return baseHair;
  return spec.hairColors[Math.floor(rng() * spec.hairColors.length)] ?? baseHair;
}

export function pickRelatedEyeColor(
  baseEye: EyeColorId,
  race: AvatarRaceId,
  rng = Math.random
): EyeColorId {
  const spec = AVATAR_RACES[race] ?? AVATAR_RACES.european;
  if (rng() < 0.65 && spec.eyeColors.includes(baseEye)) return baseEye;
  return spec.eyeColors[Math.floor(rng() * spec.eyeColors.length)] ?? baseEye;
}

export function resolveAvatarRace(
  countryCode: string | undefined,
  seedHash: number,
  explicitRace?: AvatarRaceId,
  isUkRoyalty?: boolean
): AvatarRaceId {
  if (isValidAvatarRace(explicitRace)) return explicitRace;
  const branches = getBranchesForCountry(countryCode, isUkRoyalty);
  const branch = pickWeightedBranch(branches, ((seedHash >>> 0) % 1000) / 1000);
  return branch.race;
}

export function resolveAvatarSkinTone(
  race: AvatarRaceId,
  seedHash: number,
  explicitTone?: SkinToneId,
  countryCode?: string,
  isUkRoyalty?: boolean
): SkinToneId {
  if (isValidSkinTone(explicitTone)) return explicitTone;
  const branches = getBranchesForCountry(countryCode, isUkRoyalty);
  const branch = branches.find((b) => b.race === race);
  const pool = branch ? branch.skinTones : (AVATAR_RACES[race] ?? AVATAR_RACES.european).skinTones;
  return pool[(seedHash >>> 2) % pool.length] ?? pool[0];
}

export function resolveAvatarHairColor(
  race: AvatarRaceId,
  seedHash: number,
  explicitHair?: HairColorId,
  countryCode?: string,
  isUkRoyalty?: boolean
): HairColorId {
  if (isValidHairColor(explicitHair)) return explicitHair;
  const branches = getBranchesForCountry(countryCode, isUkRoyalty);
  const branch = branches.find((b) => b.race === race);
  const pool = branch ? branch.hairColors : (AVATAR_RACES[race] ?? AVATAR_RACES.european).hairColors;
  return pool[(seedHash >>> 4) % pool.length] ?? pool[0];
}

export function resolveAvatarEyeColor(
  race: AvatarRaceId,
  seedHash: number,
  explicitEye?: EyeColorId,
  countryCode?: string,
  isUkRoyalty?: boolean
): EyeColorId {
  if (isValidEyeColor(explicitEye)) return explicitEye;
  const branches = getBranchesForCountry(countryCode, isUkRoyalty);
  const branch = branches.find((b) => b.race === race);
  const pool = branch ? branch.eyeColors : (AVATAR_RACES[race] ?? AVATAR_RACES.european).eyeColors;
  return pool[(seedHash >>> 7) % pool.length] ?? pool[0];
}

export function resolveAvatarAgeStage(age: number): AvatarAgeStage {
  const safeAge = Number.isFinite(age) ? Math.max(0, Math.floor(age)) : 0;
  if (safeAge <= 3) return 'baby';
  if (safeAge <= 11) return 'child';
  if (safeAge <= 17) return 'teen';
  if (safeAge <= 34) return 'young_adult';
  if (safeAge <= 59) return 'middle_aged';
  if (safeAge <= 79) return 'senior';
  return 'elderly';
}

export function resolveAvatarLooksTier(looks: number): AvatarLooksTier {
  const clamped = Number.isFinite(looks) ? Math.max(0, Math.min(100, Math.round(looks))) : 50;
  if (clamped >= 100) return 'chad_stacy';
  if (clamped >= 70) return 'model';
  if (clamped >= 50) return 'attractive';
  if (clamped >= 30) return 'average';
  if (clamped >= 10) return 'ugly';
  return 'deformed_inhuman';
}

export function getLooksAvatarTier(looks: number): LooksAvatarTier {
  const clamped = Number.isFinite(looks) ? Math.max(0, Math.min(100, Math.round(looks))) : 50;
  if (clamped < 10) return 'severely_unattractive';
  if (clamped < 25) return 'ugly';
  if (clamped < 45) return 'below_average';
  if (clamped < 55) return 'average';
  if (clamped < 70) return 'attractive';
  if (clamped < 90) return 'model';
  return 'stacy_chad';
}

export function getLooksAvatarTierLabel(tier: LooksAvatarTier, gender: Gender): LocalizedText {
  switch (tier) {
    case 'stacy_chad':
      if (gender === 'male') return { en: 'Chad', vi: 'Cực phẩm (Chad)' };
      if (gender === 'female') return { en: 'Stacy', vi: 'Cực phẩm (Stacy)' };
      return { en: 'Iconic Beauty', vi: 'Đỉnh cao Cực phẩm' };
    case 'model':
      return { en: 'Model Level', vi: 'Chuẩn người mẫu' };
    case 'attractive':
      return { en: 'Attractive', vi: 'Thu hút' };
    case 'average':
      return { en: 'Average', vi: 'Trung bình' };
    case 'below_average':
      return { en: 'Below Average', vi: 'Dưới trung bình' };
    case 'ugly':
      return { en: 'Ugly', vi: 'Xấu xí' };
    case 'severely_unattractive':
      return { en: 'Severely Unattractive', vi: 'Rất kém sắc' };
  }
}

export function getHappinessAvatarTier(happiness: number): HappinessAvatarTier {
  const clamped = Number.isFinite(happiness)
    ? Math.max(0, Math.min(100, Math.round(happiness)))
    : 60;
  if (clamped <= 10) return 'severely_depressed';
  if (clamped <= 30) return 'depressed';
  if (clamped <= 50) return 'gloomy';
  if (clamped <= 70) return 'content';
  if (clamped <= 90) return 'happy';
  return 'euphoric';
}

export function getHappinessTierLabel(tier: HappinessAvatarTier): LocalizedText {
  switch (tier) {
    case 'severely_depressed':
      return { en: 'Severely Depressed', vi: 'Trầm cảm nặng' };
    case 'depressed':
      return { en: 'Depressed', vi: 'Trầm cảm' };
    case 'gloomy':
      return { en: 'Gloomy', vi: 'U sầu' };
    case 'content':
      return { en: 'Content', vi: 'Bình thường' };
    case 'happy':
      return { en: 'Happy', vi: 'Vui vẻ' };
    case 'euphoric':
      return { en: 'Euphoric', vi: 'Hạnh phúc tột độ' };
  }
}

export function getAvatarTierLabel(tier: AvatarLooksTier, gender: Gender): LocalizedText {
  switch (tier) {
    case 'chad_stacy':
      if (gender === 'male') return { en: 'Peak Chad', vi: 'Đỉnh cao Cực phẩm' };
      if (gender === 'female') return { en: 'Peak Stacy', vi: 'Đỉnh cao Cực phẩm' };
      return { en: 'Peak Icon', vi: 'Đỉnh cao Cực phẩm' };
    case 'model':
      return { en: 'Model Level', vi: 'Chuẩn Người mẫu' };
    case 'attractive':
      return { en: 'Attractive', vi: 'Ưa nhìn / Cuốn hút' };
    case 'average':
      return { en: 'Average', vi: 'Trung bình' };
    case 'ugly':
      return { en: 'Ugly', vi: 'Kém sắc' };
    case 'deformed_inhuman':
      return { en: 'Severely Unattractive', vi: 'Rất Kém Sắc' };
  }
}

export function getAvatarStageLabel(stage: AvatarAgeStage): LocalizedText {
  switch (stage) {
    case 'baby':
      return { en: 'Infant (0–3)', vi: 'Trẻ sơ sinh (0–3)' };
    case 'child':
      return { en: 'Child (4–11)', vi: 'Thiếu nhi (4–11)' };
    case 'teen':
      return { en: 'Teen (12–17)', vi: 'Thiếu niên (12–17)' };
    case 'young_adult':
      return { en: 'Young Adult (18–34)', vi: 'Thanh niên (18–34)' };
    case 'middle_aged':
      return { en: 'Middle-Aged (35–59)', vi: 'Trung niên (35–59)' };
    case 'senior':
      return { en: 'Senior (60–79)', vi: 'Cao tuổi (60–79)' };
    case 'elderly':
      return { en: 'Elderly (80+)', vi: 'Bô lão (80+)' };
  }
}

function resolveHairStyle(
  gender: Gender,
  stage: AvatarAgeStage,
  tier: AvatarLooksTier
): AvatarHairStyle {
  if (stage === 'baby') return 'baby_curl';
  if (tier === 'deformed_inhuman') return 'deformed_sparse';
  if (stage === 'elderly') return 'elderly_thinning';

  if (tier === 'ugly') {
    return gender === 'female' ? 'ugly_greasy_tangle' : 'ugly_frizzy_receding';
  }

  if (stage === 'child') return 'child_playful';

  if (stage === 'senior') {
    return gender === 'female' ? 'senior_bun' : 'senior_classic';
  }

  if (tier === 'chad_stacy') {
    if (gender === 'male') return 'chad_quiff';
    if (gender === 'female') return 'stacy_waves';
    return 'androgynous_sculpt';
  }
  if (tier === 'model') {
    if (gender === 'female') return 'model_sleek_bob';
    return 'model_sweep';
  }
  if (tier === 'attractive') {
    return gender === 'female' ? 'attractive_layered' : 'attractive_neat';
  }
  return gender === 'female' ? 'average_straight' : 'average_plain';
}

export function getAvatarVisualProfile(
  gender: Gender,
  age: number,
  looks: number,
  options?: AvatarProfileSeedInput
): AvatarVisualProfile {
  const safeGender: Gender =
    gender === 'male' || gender === 'female' || gender === 'nonbinary' ? gender : 'male';
  const safeAge = Number.isFinite(age) ? Math.max(0, Math.floor(age)) : 0;
  const safeLooks = Number.isFinite(looks) ? Math.max(0, Math.min(100, Math.round(looks))) : 50;
  const safeHappiness =
    typeof options?.happiness === 'number' && Number.isFinite(options.happiness)
      ? Math.max(0, Math.min(100, Math.round(options.happiness)))
      : 60;

  const ageStage = resolveAvatarAgeStage(safeAge);
  const looksTier = resolveAvatarLooksTier(safeLooks);
  const looksAvatarTier = getLooksAvatarTier(safeLooks);
  const looksAvatarLabel = getLooksAvatarTierLabel(looksAvatarTier, safeGender);
  const happinessTier = getHappinessAvatarTier(safeHappiness);
  const happinessLabel = getHappinessTierLabel(happinessTier);
  const countryKey =
    options?.countryCode &&
    Object.prototype.hasOwnProperty.call(COUNTRY_APPEARANCE_BRANCHES, options.countryCode)
      ? options.countryCode
      : 'US';
  const isRoyalOpt = Boolean(options?.isRoyal);

  const seedInput = `${options?.id ?? ''}|${options?.name ?? 'citizen'}|${countryKey}`;
  const seedHash = stableHash(seedInput);

  const race = resolveAvatarRace(countryKey, seedHash, options?.race, isRoyalOpt);
  const raceSpec = AVATAR_RACES[race] ?? AVATAR_RACES.european;
  const skinTone = resolveAvatarSkinTone(
    race,
    seedHash,
    options?.skinTone,
    countryKey,
    isRoyalOpt
  );
  const baseSkin = SKIN_TONE_PALETTES[skinTone] ?? SKIN_TONE_PALETTES.light_golden;

  const hairColorId = resolveAvatarHairColor(
    race,
    seedHash,
    options?.hairColor,
    countryKey,
    isRoyalOpt
  );
  const baseHairSpec = HAIR_COLOR_PALETTES[hairColorId] ?? HAIR_COLOR_PALETTES.jet_black;

  const eyeColorId = resolveAvatarEyeColor(
    race,
    seedHash,
    options?.eyeColor,
    countryKey,
    isRoyalOpt
  );
  const baseEyeSpec = EYE_COLOR_PALETTES[eyeColorId] ?? EYE_COLOR_PALETTES.dark_brown;

  const status: AvatarStatusFlags = {
    isPrison: Boolean(options?.isPrison),
    isRoyal: isRoyalOpt,
    isMutant: Boolean(options?.isMutant) && !options?.isGod,
    isGod: Boolean(options?.isGod),
    hasFacialInjury: Boolean(options?.hasFacialInjury),
  };

  // Skin adjustments for extreme looks tiers
  let skinBase = baseSkin.base;
  let skinShadow = baseSkin.shadow;
  let skinHighlight = baseSkin.highlight;
  let cheekTint = baseSkin.cheek;
  let lipColor = baseSkin.lip;

  if (looksTier === 'deformed_inhuman') {
    // Grounded, realistic human skin tone (preserves player's selected natural skin ramp, never green/corpse/alien)
    skinBase = baseSkin.base;
    skinShadow = baseSkin.shadow;
    skinHighlight = baseSkin.highlight;
    cheekTint = baseSkin.cheek;
    lipColor = baseSkin.lip;
  } else if (looksTier === 'ugly') {
    skinShadow = baseSkin.shadow;
    cheekTint = baseSkin.cheek;
  }

  // Hair graying/whitening with age
  let hairBase = baseHairSpec.base;
  let hairHighlight = baseHairSpec.highlight;
  let hairShadow = baseHairSpec.shadow;
  if (ageStage === 'senior') {
    hairBase = '#949ca8';
    hairHighlight = '#c6cdd6';
    hairShadow = '#646d7a';
  } else if (ageStage === 'elderly') {
    hairBase = '#d9dfe7';
    hairHighlight = '#f4f7fb';
    hairShadow = '#a2aab6';
  }

  // Eye color overlays for Mutant / God (respect explicit user eyeColor across looks tiers)
  let eyeColor = baseEyeSpec.hex;
  if (status.isGod) {
    eyeColor = '#f59e0b';
  } else if (status.isMutant) {
    eyeColor = '#e11d48';
  } else if (looksTier === 'chad_stacy' && !isValidEyeColor(options?.eyeColor)) {
    eyeColor = race === 'european' ? EYE_COLOR_PALETTES.ocean_blue.hex : baseEyeSpec.hex;
  }

  // Backdrop palette calibrated by mode and attractiveness tier
  let backdropFrom = '#e2ecfa';
  let backdropTo = '#cbd8f0';
  if (status.isGod) {
    backdropFrom = '#241b4b';
    backdropTo = '#4a3210';
  } else if (status.isMutant) {
    backdropFrom = '#240b24';
    backdropTo = '#4c0f24';
  } else if (looksTier === 'deformed_inhuman') {
    backdropFrom = '#cfd6dc';
    backdropTo = '#adb7c2';
  } else if (looksTier === 'chad_stacy') {
    backdropFrom = '#fef3c7';
    backdropTo = '#dbeafe';
  } else if (looksTier === 'model') {
    backdropFrom = '#e0f2fe';
    backdropTo = '#ede9fe';
  } else if (looksTier === 'ugly') {
    backdropFrom = '#d6d9d5';
    backdropTo = '#b7bdb8';
  } else if (status.isRoyal) {
    backdropFrom = '#e0e7ff';
    backdropTo = '#fef3c7';
  }

  // Collar clothing colors
  let collarPrimary = '#334155';
  let collarSecondary = '#e2e8f0';
  if (status.isPrison) {
    collarPrimary = '#ea580c';
    collarSecondary = '#fed7aa';
  } else if (status.isGod) {
    collarPrimary = '#f59e0b';
    collarSecondary = '#fef3c7';
  } else if (status.isMutant) {
    collarPrimary = '#3b0764';
    collarSecondary = '#f43f5e';
  } else if (status.isRoyal) {
    collarPrimary = '#312e81';
    collarSecondary = '#fbbf24';
  } else if (ageStage === 'baby') {
    collarPrimary = safeGender === 'female' ? '#f9a8d4' : '#93c5fd';
    collarSecondary = '#ffffff';
  } else if (ageStage === 'child') {
    collarPrimary = safeGender === 'female' ? '#ec4899' : '#2563eb';
    collarSecondary = '#f8fafc';
  } else if (ageStage === 'teen') {
    collarPrimary = '#4f46e5';
    collarSecondary = '#c7d2fe';
  } else if (ageStage === 'senior' || ageStage === 'elderly') {
    collarPrimary = '#64748b';
    collarSecondary = '#cbd5e1';
  } else if (looksTier === 'chad_stacy' || looksTier === 'model') {
    collarPrimary = safeGender === 'female' ? '#881337' : '#0f172a';
    collarSecondary = '#f8fafc';
  } else if (looksTier === 'deformed_inhuman') {
    collarPrimary = '#3f4742';
    collarSecondary = '#282e2b';
  }

  // Facial hair for adult males
  let hasFacialHair: AvatarVisualProfile['hasFacialHair'] = 'none';
  const isAdultStage =
    ageStage === 'young_adult' ||
    ageStage === 'middle_aged' ||
    ageStage === 'senior' ||
    ageStage === 'elderly';
  if (safeGender === 'male' && isAdultStage) {
    if (looksTier === 'chad_stacy' || looksTier === 'model') {
      hasFacialHair = 'sculpted_stubble';
    } else if (looksTier === 'attractive' && (seedHash & 1) === 1) {
      hasFacialHair = 'neat_stubble';
    } else if (looksTier === 'ugly' || looksTier === 'deformed_inhuman') {
      hasFacialHair = 'patchy_unkempt';
    }
  }

  const hasWrinkles: AvatarVisualProfile['hasWrinkles'] =
    ageStage === 'elderly'
      ? 'deep'
      : ageStage === 'senior'
      ? 'pronounced'
      : ageStage === 'middle_aged'
      ? 'subtle'
      : 'none';

  return {
    gender: safeGender,
    age: safeAge,
    looks: safeLooks,
    happiness: safeHappiness,
    race,
    raceLabel: raceSpec.label,
    skinTone,
    skinToneLabel: baseSkin.label,
    hairColor: hairColorId,
    hairColorLabel: baseHairSpec.label,
    eyeColorId,
    eyeColorLabel: baseEyeSpec.label,
    ageStage,
    looksTier,
    looksAvatarTier,
    looksAvatarLabel,
    happinessTier,
    happinessLabel,
    tierLabel: getAvatarTierLabel(looksTier, safeGender),
    stageLabel: getAvatarStageLabel(ageStage),
    hairStyle: resolveHairStyle(safeGender, ageStage, looksTier),
    palette: {
      skinBase,
      skinShadow,
      skinHighlight,
      cheekTint,
      lipColor,
      hairBase,
      hairHighlight,
      hairShadow,
      eyeColor,
      backdropFrom,
      backdropTo,
      collarPrimary,
      collarSecondary,
    },
    hasLuminousAura: looksTier === 'chad_stacy' || status.isGod,
    hasEerieBackdrop: false,
    hasChiseledCheekbones:
      (looksAvatarTier === 'stacy_chad' || looksAvatarTier === 'model') &&
      ageStage !== 'baby' &&
      ageStage !== 'child',
    hasFacialHair,
    hasAcneOrBraces: ageStage === 'teen' && safeLooks < 45,
    hasReadingGlasses: ageStage === 'senior' && (seedHash % 3 !== 0),
    hasEyeBags:
      looksAvatarTier === 'ugly' ||
      looksAvatarTier === 'severely_unattractive' ||
      looksAvatarTier === 'below_average' ||
      ageStage === 'elderly' ||
      (looksAvatarTier === 'average' && ageStage === 'middle_aged'),
    hasWrinkles,
    hasBlemishes:
      looksAvatarTier === 'ugly' ||
      looksAvatarTier === 'severely_unattractive' ||
      looksAvatarTier === 'below_average' ||
      (ageStage === 'teen' && safeLooks < 45),
    hasSevereScarsAndLumps: false,
    hasAsymmetricFace:
      looksTier === 'ugly' ||
      looksTier === 'deformed_inhuman' ||
      looksAvatarTier === 'below_average',
    hasPacifier: ageStage === 'baby',
    status,
    seedHash,
  };
}

export function extractAvatarPropsFromLife(life: LifeState): AvatarProfileSeedInput {
  const hasFacialInjury = Boolean(
    life.medicalInjuries?.some(
      (inj) =>
        inj.type === 'concussion' ||
        inj.type === 'stab_wound' ||
        inj.type === 'gunshot_trauma' ||
        inj.type === 'mutation_sickness'
    )
  );
  return {
    id: life.id,
    name: life.name,
    countryCode: life.countryCode,
    race: life.race,
    skinTone: life.skinTone,
    hairColor: life.hairColor,
    eyeColor: life.eyeColor,
    happiness: life.stats.happiness,
    isPrison: life.prisonYearsLeft > 0,
    isRoyal: Boolean(life.royalty?.isRoyal),
    isMutant: Boolean(life.isMutant) && !life.godhood?.active,
    isGod: Boolean(life.godhood?.active),
    hasFacialInjury,
  };
}

export function resolveNpcLooks(person: Pick<Person, 'id' | 'name' | 'looks'>): number {
  if (typeof person.looks === 'number' && Number.isFinite(person.looks)) {
    return Math.max(0, Math.min(100, Math.round(person.looks)));
  }
  const h = stableHash(`${person.id}|${person.name}|looks`);
  // Natural bell-like distribution 35..82 for NPCs without explicit looks
  return 35 + ((h >>> 2) % 48);
}

export function extractAvatarPropsFromPerson(
  person: Person,
  lifeOrCountry: Pick<LifeState, 'countryCode' | 'race' | 'skinTone' | 'hairColor' | 'eyeColor' | 'royalty'> | string
): AvatarProfileSeedInput {
  const isLifeObj = typeof lifeOrCountry !== 'string';
  const countryCode = isLifeObj ? lifeOrCountry.countryCode : lifeOrCountry;
  const isFamilyBloodline =
    person.role === 'mother' ||
    person.role === 'father' ||
    person.role === 'sibling' ||
    person.role === 'child';
  const isRoyalParent =
    isLifeObj &&
    Boolean(lifeOrCountry.royalty?.isRoyal) &&
    (person.role === 'mother' || person.role === 'father');

  return {
    id: person.id,
    name: person.name,
    countryCode,
    race: person.race ?? (isFamilyBloodline && isLifeObj ? lifeOrCountry.race : undefined),
    skinTone: person.skinTone,
    hairColor: person.hairColor,
    eyeColor: person.eyeColor,
    isRoyal: isRoyalParent,
  };
}
