import React, { useEffect, useId, useRef, useState } from 'react';
import { l, t } from '../data/i18n';
import type {
  AvatarRaceId,
  EyeColorId,
  Gender,
  HairColorId,
  Language,
  LifeState,
  Person,
  SkinToneId,
} from '../types';
import {
  AVATAR_RACES,
  AVATAR_RACE_LIST,
  EYE_COLOR_LIST,
  EYE_COLOR_PALETTES,
  extractAvatarPropsFromLife,
  extractAvatarPropsFromPerson,
  getAvatarStageLabel,
  getAvatarTierLabel,
  getAvatarVisualProfile,
  getHappinessAvatarTier,
  getHappinessTierLabel,
  getLooksAvatarTier,
  getLooksAvatarTierLabel,
  HAIR_COLOR_LIST,
  HAIR_COLOR_PALETTES,
  pickDefaultAppearanceForCountry,
  pickRandomRaceForCountry,
  pickRandomSkinToneForRace,
  resolveAvatarAgeStage,
  resolveAvatarLooksTier,
  resolveNpcLooks,
  SKIN_TONE_LIST,
  SKIN_TONE_PALETTES,
  type AvatarAgeStage,
  type AvatarHairStyle,
  type AvatarLooksTier,
  type AvatarPalette,
  type AvatarProfileSeedInput,
  type AvatarStatusFlags,
  type AvatarVisualProfile,
  type HappinessAvatarTier,
  type LooksAvatarTier,
} from '../utils/avatarProfile';

export {
  AVATAR_RACES,
  AVATAR_RACE_LIST,
  EYE_COLOR_LIST,
  EYE_COLOR_PALETTES,
  extractAvatarPropsFromLife,
  extractAvatarPropsFromPerson,
  getAvatarVisualProfile,
  getAvatarStageLabel,
  getAvatarTierLabel,
  getHappinessAvatarTier,
  getHappinessTierLabel,
  getLooksAvatarTier,
  getLooksAvatarTierLabel,
  HAIR_COLOR_LIST,
  HAIR_COLOR_PALETTES,
  pickDefaultAppearanceForCountry,
  pickRandomRaceForCountry,
  pickRandomSkinToneForRace,
  resolveAvatarAgeStage,
  resolveAvatarLooksTier,
  SKIN_TONE_LIST,
  SKIN_TONE_PALETTES,
  type AvatarAgeStage,
  type AvatarHairStyle,
  type AvatarLooksTier,
  type AvatarPalette,
  type AvatarProfileSeedInput,
  type AvatarStatusFlags,
  type AvatarVisualProfile,
  type HappinessAvatarTier,
  type LooksAvatarTier,
} from '../utils/avatarProfile';

export interface PlayerAvatarProps {
  life?: LifeState | null;
  gender?: Gender;
  age?: number;
  looks?: number;
  happiness?: number;
  seedOptions?: AvatarProfileSeedInput;
  lang: Language;
  sizeClassName?: string;
  interactive?: boolean;
  darkChrome?: boolean;
}

const AvatarFaceSvg: React.FC<{
  profile: AvatarVisualProfile;
  className?: string;
}> = ({ profile, className = 'w-full h-full' }) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const { palette, gender, ageStage, looksTier, looksAvatarTier, happinessTier, hairStyle, status } = profile;

  const isBaby = ageStage === 'baby';
  const isChild = ageStage === 'child';
  const isTeen = ageStage === 'teen';
  const isSenior = ageStage === 'senior';
  const isElderly = ageStage === 'elderly';
  const isStacyChad = looksAvatarTier === 'stacy_chad';
  const isModel = looksAvatarTier === 'model';
  const isAttractive = looksAvatarTier === 'attractive';
  const isBelowAverage = looksAvatarTier === 'below_average';
  const isUgly = looksAvatarTier === 'ugly';
  const isDeformed = looksAvatarTier === 'severely_unattractive';
  const isChadStacy = isStacyChad || looksTier === 'chad_stacy';
  const isYouth = isBaby || isChild;

  const isSeverelyDepressed = happinessTier === 'severely_depressed';
  const isDepressed = happinessTier === 'depressed';
  const isGloomy = happinessTier === 'gloomy';
  const isContent = happinessTier === 'content';
  const isHappyMood = happinessTier === 'happy';
  const isEuphoric = happinessTier === 'euphoric';

  // Head geometry tailored by age, gender, and 7-tier attractiveness
  const getHeadPath = (): string => {
    if (isDeformed) {
      // Grounded severely unattractive human silhouette: asymmetric cheeks, recessed weak chin & heavy lower jowls
      return 'M 32 49 C 31 30, 44 22, 60 22 C 77 22, 88 31, 87 51 C 89 67, 84 80, 72 85 C 65 89, 55 89, 47 85 C 35 81, 30 68, 32 49 Z';
    }
    if (isBaby) {
      return 'M 31 55 C 31 32, 43 24, 60 24 C 77 24, 89 32, 89 55 C 89 76, 78 88, 60 88 C 42 88, 31 76, 31 55 Z';
    }
    if (isChild) {
      return 'M 34 52 C 34 31, 44 23, 60 23 C 76 23, 86 31, 86 52 C 86 73, 75 87, 60 87 C 45 87, 34 73, 34 52 Z';
    }
    if (isUgly) {
      // Lumpy asymmetrical recessed jaw & heavy jowls
      return 'M 32 50 C 31 30, 44 22, 60 22 C 77 22, 88 32, 87 52 C 88 67, 83 79, 71 84 C 65 89, 54 90, 46 85 C 36 81, 32 69, 32 50 Z';
    }
    if (isBelowAverage) {
      // Visibly a bit uglier than average without cartoon extremes: softer/less-defined lower face & mild asymmetry
      return 'M 33 49 C 32.5 30, 44 22.5, 60 22.5 C 76 22.5, 87 30.5, 86.5 50.5 C 87 67.5, 80 81.5, 61.5 87 C 42 83, 33.5 67.5, 33 49 Z';
    }
    if (isChadStacy && gender === 'male') {
      // Hyper-sculpted chiseled square jawline
      return 'M 32 46 C 32 28, 43 21, 60 21 C 77 21, 88 28, 88 46 L 87 68 L 77 84 L 68 89 L 52 89 L 43 84 L 33 68 Z';
    }
    if (isChadStacy && gender === 'female') {
      // Sculpted hourglass cheekbones & delicate V-chin
      return 'M 34 46 C 34 28, 45 21, 60 21 C 75 21, 86 28, 86 46 C 86 60, 81 74, 69 85 C 64 89, 56 89, 51 85 C 39 74, 34 60, 34 46 Z';
    }
    if (isModel && gender === 'male') {
      // Clean defined angular jawline
      return 'M 33 47 C 33 29, 44 22, 60 22 C 76 22, 87 29, 87 47 L 85 69 C 83 78, 74 87, 60 89 C 46 87, 37 78, 35 69 Z';
    }
    if (gender === 'female') {
      // Soft contoured feminine jaw & chin
      return 'M 35 48 C 35 30, 45 22, 60 22 C 75 22, 85 30, 85 48 C 85 65, 77 82, 60 88 C 43 82, 35 65, 35 48 Z';
    }
    if (gender === 'nonbinary') {
      // Balanced androgynous contour
      return 'M 34 48 C 34 29, 44 22, 60 22 C 76 22, 86 29, 86 48 C 86 66, 77 83, 60 88 C 43 83, 34 66, 34 48 Z';
    }
    // Male standard adult/teen
    return 'M 33 48 C 33 29, 44 22, 60 22 C 76 22, 87 29, 87 48 C 87 67, 79 84, 60 89 C 41 84, 33 67, 33 48 Z';
  };

  // Back hair layer (behind head/ears for longer hairstyles)
  const renderBackHair = () => {
    if (hairStyle === 'stacy_waves') {
      return (
        <g>
          <path
            d="M 27 48 C 23 70, 22 92, 29 109 L 91 109 C 98 92, 97 70, 93 48 C 91 25, 78 14, 60 14 C 42 14, 29 25, 27 48 Z"
            fill={palette.hairShadow}
          />
          <path
            d="M 29 52 C 26 72, 26 90, 33 106 C 37 96, 39 84, 40 74 L 80 74 C 81 84, 83 96, 87 106 C 94 90, 94 72, 91 52 Z"
            fill={palette.hairBase}
          />
        </g>
      );
    }
    if (hairStyle === 'model_sleek_bob') {
      return (
        <path
          d="M 28 48 C 26 65, 27 83, 34 94 L 86 94 C 93 83, 94 65, 92 48 C 90 25, 77 15, 60 15 C 43 15, 30 25, 28 48 Z"
          fill={palette.hairShadow}
        />
      );
    }
    if (hairStyle === 'attractive_layered' || hairStyle === 'average_straight') {
      return (
        <path
          d="M 29 48 C 26 68, 27 88, 33 102 L 87 102 C 93 88, 94 68, 91 48 C 89 26, 77 16, 60 16 C 43 16, 31 26, 29 48 Z"
          fill={palette.hairShadow}
        />
      );
    }
    if (hairStyle === 'ugly_greasy_tangle') {
      return (
        <path
          d="M 26 48 C 21 67, 24 85, 29 98 C 35 94, 38 99, 43 96 L 78 97 C 84 100, 89 92, 93 96 C 97 82, 98 63, 93 46 C 90 25, 76 16, 59 17 C 40 16, 29 27, 26 48 Z"
          fill={palette.hairShadow}
        />
      );
    }
    if (hairStyle === 'senior_bun') {
      return (
        <g>
          <circle cx="60" cy="17" r="13" fill={palette.hairBase} />
          <path
            d="M 51 14 C 55 10, 65 10, 69 14"
            stroke={palette.hairHighlight}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 31 48 C 31 27, 43 17, 60 17 C 77 17, 89 27, 89 48 C 89 62, 85 73, 81 79 L 39 79 C 35 73, 31 62, 31 48 Z"
            fill={palette.hairShadow}
          />
        </g>
      );
    }
    if (hairStyle === 'androgynous_sculpt') {
      return (
        <path
          d="M 29 49 C 28 64, 30 77, 36 86 L 84 86 C 90 77, 92 64, 91 49 C 89 26, 77 16, 60 16 C 43 16, 31 26, 29 49 Z"
          fill={palette.hairShadow}
        />
      );
    }
    if (hairStyle === 'child_playful' && gender === 'female') {
      return (
        <g>
          <circle cx="29" cy="56" r="10" fill={palette.hairBase} />
          <circle cx="91" cy="56" r="10" fill={palette.hairBase} />
          <circle cx="34" cy="53" r="2.8" fill="#f43f5e" />
          <circle cx="86" cy="53" r="2.8" fill="#f43f5e" />
        </g>
      );
    }
    return null;
  };

  // Front hair / crown layer
  const renderFrontHair = () => {
    switch (hairStyle) {
      case 'baby_curl':
        return (
          <g>
            <path
              d="M 55 25 C 53 16, 62 14, 65 20 C 67 24, 61 27, 58 23"
              stroke={palette.hairBase}
              strokeWidth="3.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 48 27 C 48 21, 54 19, 56 24"
              stroke={palette.hairBase}
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        );
      case 'child_playful':
        return (
          <g>
            <path
              d="M 32 48 C 31 27, 43 17, 60 17 C 77 17, 89 27, 88 48 C 85 38, 79 34, 71 36 C 65 32, 55 32, 48 37 C 42 35, 36 39, 32 48 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 45 25 C 53 21, 66 21, 74 25"
              stroke={palette.hairHighlight}
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </g>
        );
      case 'chad_quiff':
        return (
          <g>
            <path
              d="M 30 47 C 28 31, 35 16, 56 13 C 73 10, 88 18, 90 34 C 91 41, 89 47, 87 49 C 85 36, 79 29, 68 29 C 56 29, 47 32, 37 37 C 34 39, 32 43, 30 47 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 42 22 C 55 15, 72 16, 81 24"
              stroke={palette.hairHighlight}
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 47 26 C 58 22, 69 22, 76 26"
              stroke={palette.hairHighlight}
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
          </g>
        );
      case 'stacy_waves':
        return (
          <g>
            <path
              d="M 30 50 C 29 28, 42 14, 60 14 C 78 14, 91 28, 90 50 C 86 38, 79 29, 68 29 C 61 29, 57 34, 52 36 C 44 37, 36 41, 30 50 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 40 23 C 51 17, 69 17, 80 24"
              stroke={palette.hairHighlight}
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 30 48 C 28 60, 31 74, 34 83"
              stroke={palette.hairHighlight}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
            <path
              d="M 90 48 C 92 60, 89 74, 86 83"
              stroke={palette.hairHighlight}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
          </g>
        );
      case 'androgynous_sculpt':
        return (
          <g>
            <path
              d="M 30 49 C 29 27, 42 15, 60 15 C 78 15, 91 27, 90 49 C 85 37, 77 31, 65 30 C 53 30, 44 36, 36 41 C 33 43, 31 46, 30 49 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 42 22 C 54 17, 68 18, 78 24"
              stroke={palette.hairHighlight}
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.75"
            />
          </g>
        );
      case 'model_sweep':
        return (
          <g>
            <path
              d="M 31 47 C 30 27, 42 16, 60 15 C 78 15, 89 25, 89 47 C 85 36, 78 31, 66 30 C 54 30, 45 34, 35 40 C 33 42, 32 44, 31 47 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 43 22 C 54 18, 68 18, 77 24"
              stroke={palette.hairHighlight}
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </g>
        );
      case 'model_sleek_bob':
        return (
          <g>
            <path
              d="M 30 50 C 30 27, 42 15, 60 15 C 78 15, 90 27, 90 50 C 86 38, 77 30, 63 30 C 51 30, 40 36, 30 50 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 42 22 C 53 17, 67 17, 78 22"
              stroke={palette.hairHighlight}
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.78"
            />
          </g>
        );
      case 'attractive_layered':
        return (
          <g>
            <path
              d="M 31 49 C 31 27, 43 16, 60 16 C 77 16, 89 27, 89 49 C 84 37, 76 32, 62 32 C 49 32, 39 37, 31 49 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 45 23 C 54 19, 66 19, 75 23"
              stroke={palette.hairHighlight}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />
          </g>
        );
      case 'attractive_neat':
        return (
          <g>
            <path
              d="M 32 47 C 31 27, 43 17, 60 17 C 77 17, 89 27, 88 47 C 85 37, 78 32, 65 32 C 52 32, 42 35, 32 47 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 45 23 C 55 20, 66 20, 74 23"
              stroke={palette.hairHighlight}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
          </g>
        );
      case 'average_straight':
        return (
          <path
            d="M 32 49 C 32 28, 43 18, 60 18 C 77 18, 88 28, 88 49 C 83 38, 74 34, 60 34 C 46 34, 37 38, 32 49 Z"
            fill={palette.hairBase}
          />
        );
      case 'average_plain':
        return (
          <path
            d="M 32 46 C 32 28, 44 19, 60 19 C 76 19, 88 28, 88 46 C 84 37, 75 33, 60 33 C 45 33, 36 37, 32 46 Z"
            fill={palette.hairBase}
          />
        );
      case 'ugly_frizzy_receding':
        return (
          <g>
            {/* Receding M-hairline + frizzy unkempt tufts */}
            <path
              d="M 31 48 C 30 33, 37 22, 47 21 C 52 27, 56 29, 60 27 C 64 29, 69 27, 74 21 C 84 22, 90 33, 89 48 C 86 41, 83 37, 78 36 C 74 32, 68 35, 60 33 C 52 35, 46 32, 42 36 C 37 37, 34 41, 31 48 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 36 25 L 31 19 M 44 21 L 42 15 M 78 22 L 84 17 M 86 30 L 92 27"
              stroke={palette.hairBase}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        );
      case 'ugly_greasy_tangle':
        return (
          <g>
            <path
              d="M 29 50 C 29 28, 41 18, 60 18 C 79 18, 91 28, 91 50 C 86 39, 81 36, 75 40 C 70 34, 62 39, 55 35 C 47 41, 41 35, 36 42 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 34 24 L 28 20 M 85 24 L 91 21 M 53 19 L 50 13"
              stroke={palette.hairBase}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        );
      case 'deformed_sparse':
        return (
          <g>
            {/* Unkempt, greasy, thinning human hairline with unruly stray strands */}
            <path
              d="M 31 47 C 30 33, 36 22, 46 21 C 50 28, 55 31, 60 29 C 65 31, 70 28, 75 21 C 84 22, 90 33, 89 47 C 86 39, 82 35, 76 35 C 72 31, 67 34, 60 32 C 53 34, 47 31, 43 35 C 37 35, 34 39, 31 47 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 35 25 L 30 20 M 44 21 L 42 15 M 62 24 L 64 17 M 77 22 L 83 18 M 85 31 L 91 28"
              stroke={palette.hairBase}
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        );
      case 'senior_classic':
        return (
          <g>
            <path
              d="M 32 47 C 32 29, 44 20, 60 20 C 76 20, 88 29, 88 47 C 85 38, 79 33, 68 33 C 58 32, 50 32, 42 35 C 37 37, 34 41, 32 47 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 46 25 C 55 22, 66 22, 74 25"
              stroke={palette.hairHighlight}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        );
      case 'senior_bun':
        return (
          <g>
            <path
              d="M 32 48 C 32 28, 43 19, 60 19 C 77 19, 88 28, 88 48 C 83 37, 74 32, 60 32 C 46 32, 37 37, 32 48 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 44 25 C 53 21, 67 21, 76 25"
              stroke={palette.hairHighlight}
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        );
      case 'elderly_thinning':
        return (
          <g>
            <path
              d="M 32 49 C 32 37, 36 29, 43 26 C 41 34, 39 40, 35 48 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 88 49 C 88 37, 84 29, 77 26 C 79 34, 81 40, 85 48 Z"
              fill={palette.hairBase}
            />
            <path
              d="M 48 24 C 55 21, 65 21, 72 24"
              stroke={palette.hairHighlight}
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
          </g>
        );
    }
  };

  // Eyes & Eyebrows layer (Base Looks geometry + Independent 6-tier Happiness expression)
  const renderEyesAndBrows = () => {
    const leftEyeX = isDeformed ? 46 : 47;
    const rightEyeX = isDeformed ? 74 : 73;
    const leftEyeY = isDeformed ? 52 : isUgly ? 52 : isBelowAverage ? 52.5 : isBaby ? 55 : 53;
    const rightEyeY = isDeformed ? 54.5 : isUgly ? 54.5 : isBelowAverage ? 53.7 : isBaby ? 55 : 53;

    const leftEyeR = isBaby ? 5.2 : isDeformed ? 4.3 : isChadStacy || isModel ? 4.4 : 4.2;
    const rightEyeR = isBaby ? 5.2 : isDeformed ? 3.4 : isUgly ? 3.7 : isBelowAverage ? 3.95 : leftEyeR;

    const eyeGlowFilter = status.isMutant || status.isGod ? `url(#${uid}-eyeglow)` : undefined;
    const baseLeftRy = isBaby ? 5.4 : isChadStacy && gender === 'male' ? 3.4 : isChadStacy && gender === 'female' ? 4.3 : 4.2;
    const baseRightRy = isBaby ? 5.4 : isChadStacy && gender === 'male' ? 3.4 : isChadStacy && gender === 'female' ? 4.3 : isUgly ? 3.5 : isBelowAverage ? 3.85 : 4.2;
    const moodEyeScale = isSeverelyDepressed ? 0.72 : isDepressed ? 0.84 : isEuphoric ? 1.12 : isHappyMood ? 1.06 : 1;
    const leftRy = Number((baseLeftRy * moodEyeScale).toFixed(2));
    const rightRy = Number((baseRightRy * moodEyeScale).toFixed(2));
    const browSadOffset = isSeverelyDepressed ? -2.4 : isDepressed ? -1.4 : isGloomy ? -0.4 : isEuphoric ? 1.8 : isHappyMood ? 1.0 : 0;

    return (
      <g>
        {/* Eye bags / tired under-eye shadows (stronger when low attractiveness or depressed) */}
        {(profile.hasEyeBags || isSeverelyDepressed || isDepressed) && (
          <g opacity={isDeformed ? 0.62 : isUgly ? 0.48 : isBelowAverage ? 0.28 : isSeverelyDepressed ? 0.45 : 0.28}>
            <path
              d={`M ${leftEyeX - 6} ${leftEyeY + 4.8} Q ${leftEyeX} ${leftEyeY + 8.6} ${leftEyeX + 6} ${leftEyeY + 4.8}`}
              stroke="#6b5d75"
              strokeWidth={isDeformed ? 2.4 : isBelowAverage ? 1.4 : 1.9}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M ${rightEyeX - 6} ${rightEyeY + 4.8} Q ${rightEyeX} ${rightEyeY + 8.6} ${rightEyeX + 6} ${rightEyeY + 4.8}`}
              stroke="#6b5d75"
              strokeWidth={isDeformed ? 2.4 : isBelowAverage ? 1.4 : 1.9}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {/* Sclera */}
        {isDeformed ? (
          <>
            <ellipse cx={leftEyeX} cy={leftEyeY} rx="5.5" ry={Number((3.8 * moodEyeScale).toFixed(2))} fill="#f8f6f2" stroke={palette.skinShadow} strokeWidth="0.9" />
            <ellipse cx={rightEyeX} cy={rightEyeY} rx="5.1" ry={Number((3.1 * moodEyeScale).toFixed(2))} fill="#f8f6f2" stroke={palette.skinShadow} strokeWidth="0.9" />
          </>
        ) : (
          <>
            <ellipse
              cx={leftEyeX}
              cy={leftEyeY}
              rx={isBaby ? 5.8 : isChadStacy && gender === 'male' ? 6.2 : 5.8}
              ry={leftRy}
              fill="#ffffff"
            />
            <ellipse
              cx={rightEyeX}
              cy={rightEyeY}
              rx={isBaby ? 5.8 : isChadStacy && gender === 'male' ? 6.2 : 5.8}
              ry={rightRy}
              fill="#ffffff"
            />
          </>
        )}

        {/* Irises */}
        <circle
          cx={isDeformed ? leftEyeX + 0.6 : leftEyeX}
          cy={leftEyeY}
          r={isDeformed ? 2.6 : isBaby ? 3.6 : 2.9}
          fill={palette.eyeColor}
          filter={eyeGlowFilter}
        />
        <circle
          cx={isDeformed ? rightEyeX - 0.8 : rightEyeX}
          cy={rightEyeY}
          r={isDeformed ? 2.3 : isBaby ? 3.6 : 2.9}
          fill={palette.eyeColor}
          filter={eyeGlowFilter}
        />

        {/* Pupils */}
        <circle
          cx={isDeformed ? leftEyeX + 0.6 : leftEyeX}
          cy={leftEyeY}
          r={isDeformed ? 1.3 : isBaby ? 1.9 : 1.4}
          fill={status.isGod ? '#fef3c7' : '#0f172a'}
        />
        <circle
          cx={isDeformed ? rightEyeX - 0.8 : rightEyeX}
          cy={rightEyeY}
          r={isDeformed ? 1.2 : isBaby ? 1.9 : 1.4}
          fill={status.isGod ? '#fef3c7' : '#0f172a'}
        />

        {/* Mood-driven heavy upper eyelid droop for depressed / severely depressed */}
        {(isSeverelyDepressed || isDepressed) && (
          <g>
            <path
              d={`M ${leftEyeX - 6.1} ${leftEyeY - 0.8} Q ${leftEyeX} ${leftEyeY - (isSeverelyDepressed ? 1.2 : 2.4)} ${leftEyeX + 6.1} ${leftEyeY - 0.8} L ${leftEyeX + 6.1} ${leftEyeY - 4.8} L ${leftEyeX - 6.1} ${leftEyeY - 4.8} Z`}
              fill={palette.skinBase}
              opacity={isSeverelyDepressed ? 0.92 : 0.72}
            />
            <path
              d={`M ${rightEyeX - 6.1} ${rightEyeY - 0.8} Q ${rightEyeX} ${rightEyeY - (isSeverelyDepressed ? 1.2 : 2.4)} ${rightEyeX + 6.1} ${rightEyeY - 0.8} L ${rightEyeX + 6.1} ${rightEyeY - 4.8} L ${rightEyeX - 6.1} ${rightEyeY - 4.8} Z`}
              fill={palette.skinBase}
              opacity={isSeverelyDepressed ? 0.92 : 0.72}
            />
          </g>
        )}

        {/* Luminous catchlights (dimmed in depressed states, extra sparkle in happy/euphoric) */}
        {!isDeformed ? (
          <>
            <circle
              cx={leftEyeX + 1.2}
              cy={leftEyeY - 1.2}
              r={isSeverelyDepressed ? 0.55 : isEuphoric ? 1.45 : isHappyMood || isBaby || isChadStacy ? 1.2 : 0.9}
              fill="#ffffff"
              opacity={isSeverelyDepressed ? 0.45 : isDepressed ? 0.65 : 1}
            />
            <circle
              cx={rightEyeX + 1.2}
              cy={rightEyeY - 1.2}
              r={isSeverelyDepressed ? 0.55 : isEuphoric ? 1.45 : isHappyMood || isBaby || isChadStacy ? 1.2 : 0.9}
              fill="#ffffff"
              opacity={isSeverelyDepressed ? 0.45 : isDepressed ? 0.65 : 1}
            />
            {isEuphoric && (
              <>
                <circle cx={leftEyeX - 1.2} cy={leftEyeY + 1.1} r="0.65" fill="#ffffff" />
                <circle cx={rightEyeX - 1.2} cy={rightEyeY + 1.1} r="0.65" fill="#ffffff" />
              </>
            )}
          </>
        ) : (
          <>
            <circle cx={leftEyeX + 0.8} cy={leftEyeY - 0.9} r={isEuphoric ? 1.05 : 0.55} fill="#ffffff" opacity={isEuphoric ? 0.95 : 0.65} />
            <circle cx={rightEyeX + 0.5} cy={rightEyeY - 0.9} r={isEuphoric ? 1.0 : 0.5} fill="#ffffff" opacity={isEuphoric ? 0.95 : 0.6} />
          </>
        )}

        {/* Subtle tear glints when severely depressed */}
        {isSeverelyDepressed && (
          <g fill="#93c5fd" opacity="0.82">
            <ellipse cx={leftEyeX - 4.2} cy={leftEyeY + 3.2} rx="1.1" ry="1.6" />
            <ellipse cx={rightEyeX + 4.2} cy={rightEyeY + 3.2} rx="1.1" ry="1.6" />
          </g>
        )}

        {/* Upper eyelid / Eyelashes */}
        {gender === 'female' && !isBaby && !isDeformed ? (
          <g stroke="#1e293b" strokeLinecap="round" fill="none">
            <path
              d={`M ${leftEyeX - 6.5} ${leftEyeY - 0.5} Q ${leftEyeX} ${leftEyeY - (isSeverelyDepressed ? 2.4 : 5.2)} ${leftEyeX + 6} ${leftEyeY - 1}`}
              strokeWidth={isChadStacy || isModel ? 2.1 : 1.5}
            />
            <path
              d={`M ${rightEyeX - 6} ${rightEyeY - 1} Q ${rightEyeX} ${rightEyeY - (isSeverelyDepressed ? 2.4 : 5.2)} ${rightEyeX + 6.5} ${rightEyeY - 0.5}`}
              strokeWidth={isChadStacy || isModel ? 2.1 : 1.5}
            />
            {(isChadStacy || isModel || isAttractive) && !isSeverelyDepressed && (
              <>
                <path d={`M ${leftEyeX - 6.2} ${leftEyeY - 1} L ${leftEyeX - 8.8} ${leftEyeY - 3.2}`} strokeWidth="1.5" />
                <path d={`M ${rightEyeX + 6.2} ${rightEyeY - 1} L ${rightEyeX + 8.8} ${rightEyeY - 3.2}`} strokeWidth="1.5" />
              </>
            )}
          </g>
        ) : (
          !isBaby && (
            <g stroke="#1e293b" strokeWidth={isChadStacy && gender === 'male' ? 1.9 : 1.2} strokeLinecap="round" fill="none" opacity="0.85">
              <path d={`M ${leftEyeX - 6} ${leftEyeY - 1.5} Q ${leftEyeX} ${leftEyeY - (isSeverelyDepressed ? 2.2 : 4.4)} ${leftEyeX + 6} ${leftEyeY - 1.5}`} />
              <path d={`M ${rightEyeX - 6} ${rightEyeY - 1.5} Q ${rightEyeX} ${rightEyeY - (isSeverelyDepressed ? 2.2 : 4.4)} ${rightEyeX + 6} ${rightEyeY - 1.5}`} />
            </g>
          )
        )}

        {/* Eyebrows (Looks geometry + Mood angle) */}
        {isDeformed ? (
          <g stroke={palette.hairBase} strokeLinecap="round" fill="none">
            <path d={`M 37 ${45 - browSadOffset * 0.6} Q 48 ${42 + browSadOffset * 0.5} 59 ${46 + browSadOffset * 0.7}`} strokeWidth="3.6" />
            <path d={`M 59 ${46 + browSadOffset * 0.7} Q 71 ${42.5 + browSadOffset * 0.5} 83 ${47.5 - browSadOffset * 0.6}`} strokeWidth="3.2" />
          </g>
        ) : isUgly ? (
          <g stroke={palette.hairBase} strokeLinecap="round" fill="none">
            <path d={`M 38 ${46 - browSadOffset * 0.6} Q 48 ${44 + browSadOffset * 0.4} 58 ${46 + browSadOffset * 0.6}`} strokeWidth="3.2" />
            <path d={`M 61 ${47 + browSadOffset * 0.6} Q 72 ${44 + browSadOffset * 0.4} 82 ${48 - browSadOffset * 0.6}`} strokeWidth="2.9" />
          </g>
        ) : isBelowAverage ? (
          <g stroke={palette.hairBase} strokeLinecap="round" fill="none">
            <path d={`M 38.5 ${46.5 - browSadOffset * 0.6} Q 46.5 ${44.2 - browSadOffset * 0.4} 54.5 ${46 + browSadOffset * 0.7}`} strokeWidth="2.7" />
            <path d={`M 65.5 ${46.5 + browSadOffset * 0.7} Q 73.5 ${44.5 - browSadOffset * 0.4} 81.5 ${47 - browSadOffset * 0.6}`} strokeWidth="2.6" />
          </g>
        ) : isChadStacy && gender === 'male' ? (
          <g stroke={palette.hairBase} strokeLinecap="round" fill="none">
            <path d={`M 38 ${47 - browSadOffset * 0.6} L 54.5 ${47.5 + browSadOffset * 0.7}`} strokeWidth="3.4" />
            <path d={`M 65.5 ${47.5 + browSadOffset * 0.7} L 82 ${47 - browSadOffset * 0.6}`} strokeWidth="3.4" />
          </g>
        ) : gender === 'female' ? (
          <g stroke={palette.hairBase} strokeLinecap="round" fill="none">
            <path
              d={`M 39 ${(isBaby ? 46 : 45) - browSadOffset * 0.5} Q 47 ${(isBaby ? 43.5 : 41.5) - browSadOffset * 0.8} 54 ${(isBaby ? 45.5 : 44.5) + browSadOffset * 0.6}`}
              strokeWidth={isChadStacy || isModel ? 2.1 : 1.8}
            />
            <path
              d={`M 66 ${(isBaby ? 45.5 : 44.5) + browSadOffset * 0.6} Q 73 ${(isBaby ? 43.5 : 41.5) - browSadOffset * 0.8} 81 ${(isBaby ? 46 : 45) - browSadOffset * 0.5}`}
              strokeWidth={isChadStacy || isModel ? 2.1 : 1.8}
            />
          </g>
        ) : (
          <g stroke={palette.hairBase} strokeLinecap="round" fill="none">
            <path
              d={`M 39 ${(isBaby ? 46 : 45) - browSadOffset * 0.5} Q 47 ${(isBaby ? 44 : 43) - browSadOffset * 0.7} 54 ${(isBaby ? 45.5 : 45) + browSadOffset * 0.6}`}
              strokeWidth={isBaby ? 1.8 : 2.6}
            />
            <path
              d={`M 66 ${(isBaby ? 45.5 : 45) + browSadOffset * 0.6} Q 73 ${(isBaby ? 44 : 43) - browSadOffset * 0.7} 81 ${(isBaby ? 46 : 45) - browSadOffset * 0.5}`}
              strokeWidth={isBaby ? 1.8 : 2.6}
            />
          </g>
        )}
      </g>
    );
  };

  // Nose layer
  const renderNose = () => {
    if (isDeformed) {
      return (
        <g>
          {/* Prominent crooked bulbous human nose */}
          <path
            d="M 58 49 C 54 57, 52 64, 57 68 C 62 70, 69 67, 66 61 C 64 56, 62 52, 58 49 Z"
            fill={palette.skinShadow}
            opacity="0.58"
          />
          <path
            d="M 58 49 L 55 64 C 57 68, 65 69, 67 63"
            stroke={palette.skinShadow}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    }
    if (isUgly) {
      return (
        <g>
          <path
            d="M 59 50 C 56 58, 53 64, 57 67 C 61 69, 68 67, 65 62"
            fill={palette.skinShadow}
            opacity="0.55"
          />
          <path
            d="M 59 50 L 56 64 C 57 67, 64 68, 66 64"
            stroke={palette.skinShadow}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    }
    if (isBelowAverage) {
      return (
        <g>
          <path
            d="M 59 51 L 57 62.5 C 58 65, 63.5 65.5, 64.5 62.5"
            stroke={palette.skinShadow}
            strokeWidth="1.85"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="60.5" cy="64" rx="3.4" ry="1.4" fill={palette.skinShadow} opacity="0.22" />
        </g>
      );
    }
    if (isBaby) {
      return (
        <path
          d="M 57.5 61 Q 60 63.5 62.5 61"
          stroke={palette.skinShadow}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (isChadStacy || isModel) {
      return (
        <g>
          <path
            d="M 60 49 L 60 62"
            stroke={palette.skinHighlight}
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M 56.5 63.5 Q 60 65.5 63.5 63.5"
            stroke={palette.skinShadow}
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    }
    return (
      <path
        d="M 60 52 L 58.5 62.5 Q 60.5 65 63 63"
        stroke={palette.skinShadow}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    );
  };

  // Mouth / Expression layer (6-tier Happiness expression over ANY Looks tier)
  const renderMouth = () => {
    if (profile.hasPacifier) {
      return (
        <g>
          <ellipse cx="60" cy="74" rx="8.5" ry="6" fill={gender === 'female' ? '#f472b6' : '#38bdf8'} stroke="#ffffff" strokeWidth="1.4" />
          <circle cx="60" cy="74" r="3" fill="#ffffff" />
          <circle cx="60" cy="79" r="4" fill="none" stroke="#ffffff" strokeWidth="1.7" />
        </g>
      );
    }

    const baseStroke = gender === 'female' && !isDeformed && !isUgly ? '#8c4448' : '#6e3c38';
    const hasGlossedLips = gender === 'female' && (isStacyChad || isModel || isAttractive);

    if (isSeverelyDepressed) {
      return (
        <g>
          <path
            d="M 48 79 Q 60 70.5 72 79"
            stroke={isDeformed || isUgly ? palette.lipColor : baseStroke}
            strokeWidth={isDeformed ? 2.6 : 2.3}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 56 80.2 Q 60 79.4 64 80.2"
            stroke={palette.skinShadow}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      );
    }

    if (isDepressed) {
      return (
        <g>
          {hasGlossedLips && (
            <path d="M 51 76.8 Q 60 73 69 76.8 Q 60 75 51 76.8 Z" fill={palette.lipColor} opacity="0.75" />
          )}
          <path
            d="M 49.5 77.5 Q 60 72.5 70.5 77.5"
            stroke={baseStroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    }

    if (isGloomy) {
      return (
        <g>
          {profile.hasAcneOrBraces ? (
            <>
              <path d="M 51 75 Q 60 76.2 69 75 Q 60 73.5 51 75 Z" fill="#ffffff" stroke="#7c4f4b" strokeWidth="1.3" />
              <line x1="53" y1="75.2" x2="67" y2="75.2" stroke="#64748b" strokeWidth="1.1" />
            </>
          ) : (
            <path
              d="M 50.5 75.8 Q 60 74.3 69.5 76.3"
              stroke={baseStroke}
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>
      );
    }

    if (isEuphoric) {
      return (
        <g>
          <path
            d="M 47.5 72 Q 60 83.5 72.5 72 Q 60 74.2 47.5 72 Z"
            fill="#ffffff"
            stroke={hasGlossedLips ? palette.lipColor : baseStroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {hasGlossedLips && (
            <path
              d="M 49 72.5 Q 60 82 71 72.5"
              stroke={palette.lipColor}
              strokeWidth="2.1"
              strokeLinecap="round"
              fill="none"
            />
          )}
          {profile.hasAcneOrBraces && (
            <line x1="51" y1="75" x2="69" y2="75" stroke="#64748b" strokeWidth="1.1" />
          )}
        </g>
      );
    }

    if (isHappyMood) {
      return (
        <g>
          <path
            d="M 49 73 Q 60 80.5 71 73 Q 60 74.2 49 73 Z"
            fill="#ffffff"
            stroke={hasGlossedLips ? palette.lipColor : baseStroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {profile.hasAcneOrBraces && (
            <line x1="52" y1="74.8" x2="68" y2="74.8" stroke="#64748b" strokeWidth="1.1" />
          )}
        </g>
      );
    }

    // Content (51–70)
    if (isChadStacy && gender === 'male') {
      return (
        <g>
          <path d="M 50 74.5 Q 60 77.5 71 72" stroke="#6e3c38" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M 55 75.8 Q 61 77.2 66 75" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </g>
      );
    }
    if (hasGlossedLips) {
      return (
        <g>
          <path
            d="M 50 73.5 Q 55 71 60 72.8 Q 65 71 70 73.5 Q 65 78.8 60 78.8 Q 55 78.8 50 73.5 Z"
            fill={palette.lipColor}
            opacity="0.9"
          />
          <path d="M 51.5 74 Q 60 76.5 68.5 74" stroke="#ffffff" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </g>
      );
    }
    return (
      <g>
        {profile.hasAcneOrBraces ? (
          <>
            <path d="M 51 74 Q 60 78 69 74 Q 60 72 51 74 Z" fill="#ffffff" stroke="#7c4f4b" strokeWidth="1.3" />
            <line x1="53" y1="74.8" x2="67" y2="74.8" stroke="#64748b" strokeWidth="1.1" />
          </>
        ) : (
          <path
            d="M 50.5 74 Q 60 78 69.5 74"
            stroke={baseStroke}
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </g>
    );
  };

  return (
    <svg
      viewBox="4 4 112 112"
      className={className}
      role="img"
      aria-hidden="true"
      data-avatar-tier={looksTier}
      data-looks-tier={looksAvatarTier}
      data-happiness-tier={happinessTier}
      data-avatar-stage={ageStage}
      data-avatar-gender={gender}
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.backdropFrom} />
          <stop offset="100%" stopColor={palette.backdropTo} />
        </linearGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor={status.isGod ? '#fde68a' : '#fef08a'} stopOpacity="0.88" />
          <stop offset="55%" stopColor={status.isGod ? '#f59e0b' : '#93c5fd'} stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-skin`} x1="0.2" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor={palette.skinHighlight} />
          <stop offset="48%" stopColor={palette.skinBase} />
          <stop offset="100%" stopColor={palette.skinShadow} />
        </linearGradient>
        <filter id={`${uid}-eyeglow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g>
        {/* 1. Backdrop */}
        <rect x="0" y="0" width="120" height="120" fill={`url(#${uid}-bg)`} />

        {/* Luminous aura for 100% Chad/Stacy or Godhood */}
        {profile.hasLuminousAura && (
          <g>
            <circle cx="60" cy="56" r="56" fill={`url(#${uid}-aura)`} />
            {/* Subtle sparkle accents */}
            <path
              d="M 18 22 L 20 16 L 22 22 L 28 24 L 22 26 L 20 32 L 18 26 L 12 24 Z"
              fill={status.isGod ? '#fde047' : '#ffffff'}
              opacity="0.9"
            />
            <path
              d="M 99 27 L 100.5 23 L 102 27 L 106 28.5 L 102 30 L 100.5 34 L 99 30 L 95 28.5 Z"
              fill={status.isGod ? '#fde047' : '#ffffff'}
              opacity="0.85"
            />
          </g>
        )}

        {/* Eerie cold vignette for Deformed / Inhuman */}
        {profile.hasEerieBackdrop && (
          <g opacity="0.45">
            <circle cx="22" cy="24" r="24" fill="#0f2922" />
            <circle cx="102" cy="30" r="22" fill="#182730" />
          </g>
        )}

        {/* Celestial Godhood Halo behind head */}
        {status.isGod && (
          <ellipse
            cx="60"
            cy="15"
            rx="24"
            ry="5.2"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="3.2"
            filter={`url(#${uid}-eyeglow)`}
          />
        )}

        {/* 2. Back hair layer */}
        {renderBackHair()}

        {/* 3. Shoulders, Neck & Collar */}
        <g>
          {/* Neck */}
          <rect
            x={gender === 'male' && !isYouth ? 48 : 51}
            y="80"
            width={gender === 'male' && !isYouth ? 24 : 18}
            height="22"
            rx="7"
            fill={palette.skinShadow}
          />
          <rect
            x={gender === 'male' && !isYouth ? 50 : 52.5}
            y="80"
            width={gender === 'male' && !isYouth ? 20 : 15}
            height="19"
            rx="6"
            fill={palette.skinBase}
          />
          {/* Shoulders / Torso */}
          <path
            d={
              gender === 'male' && !isYouth
                ? 'M 14 120 C 16 101, 31 94, 48 94 L 72 94 C 89 94, 104 101, 106 120 Z'
                : 'M 20 120 C 22 103, 35 95, 50 95 L 70 95 C 85 95, 98 103, 100 120 Z'
            }
            fill={palette.collarPrimary}
          />
          {/* Prison stripes overlay */}
          {status.isPrison && (
            <g stroke="#9a3412" strokeWidth="3.2" opacity="0.7">
              <line x1="22" y1="104" x2="98" y2="104" />
              <line x1="18" y1="112" x2="102" y2="112" />
            </g>
          )}
          {/* Baby bib */}
          {isBaby && !status.isPrison && (
            <path
              d="M 43 95 Q 60 116 77 95 Q 60 101 43 95 Z"
              fill={palette.collarSecondary}
            />
          )}
          {/* Collar lapels / Royal trim */}
          {!isBaby && (
            <path
              d="M 48 94 L 60 107 L 72 94 L 66 94 L 60 101 L 54 94 Z"
              fill={palette.collarSecondary}
            />
          )}
          {status.isRoyal && (
            <path
              d="M 38 96 L 60 111 L 82 96"
              stroke="#fbbf24"
              strokeWidth="2.5"
              fill="none"
            />
          )}
        </g>

        {/* 4. Ears */}
        <g>
          <ellipse
            cx={isDeformed ? 27 : isUgly ? 28.5 : 32}
            cy={isDeformed ? 53 : 56}
            rx={isDeformed ? 7 : isUgly ? 6.2 : 4.6}
            ry={isDeformed ? 9.5 : isUgly ? 8.2 : 7}
            fill={palette.skinBase}
            stroke={palette.skinShadow}
            strokeWidth="1.2"
          />
          <ellipse
            cx={isDeformed ? 92 : isUgly ? 91.5 : 88}
            cy={isDeformed ? 59 : 56}
            rx={isDeformed ? 6.2 : isUgly ? 6.5 : 4.6}
            ry={isDeformed ? 8.2 : isUgly ? 8.6 : 7}
            fill={palette.skinBase}
            stroke={palette.skinShadow}
            strokeWidth="1.2"
          />
        </g>

        {/* 5. Head / Jaw Silhouette */}
        <path
          d={getHeadPath()}
          fill={`url(#${uid}-skin)`}
          stroke={palette.skinShadow}
          strokeWidth="1.2"
        />

        {/* 6. Cheekbones, Blush, Age Wrinkles, Blemishes & Scars */}
        {/* Cheek warmth for youth, attractive females, or happy/euphoric mood */}
        {(isBaby || isChild || isHappyMood || isEuphoric || (gender === 'female' && (isChadStacy || isModel || isAttractive))) &&
          !isSeverelyDepressed && !isDepressed && (
            <g opacity={isEuphoric ? 0.38 : isBaby ? 0.42 : isHappyMood ? 0.28 : 0.22}>
              <ellipse cx="42" cy="64" rx="6.2" ry="3.8" fill={palette.cheekTint} />
              <ellipse cx="78" cy="64" rx="6.2" ry="3.8" fill={palette.cheekTint} />
            </g>
          )}

        {/* Euphoric mood sparkles */}
        {isEuphoric && (
          <g fill="#fde047" opacity="0.9">
            <path d="M 19 37 L 20.5 33 L 22 37 L 26 38.5 L 22 40 L 20.5 44 L 19 40 L 15 38.5 Z" />
            <path d="M 98 37 L 99.5 33.5 L 101 37 L 104.5 38.5 L 101 40 L 99.5 43.5 L 98 40 L 94.5 38.5 Z" />
          </g>
        )}

        {/* Subtle cool mood shadow vignette when depressed / severely depressed */}
        {(isSeverelyDepressed || isDepressed) && (
          <rect
            x="0"
            y="0"
            width="120"
            height="120"
            fill={isSeverelyDepressed ? 'rgba(15, 23, 42, 0.16)' : 'rgba(15, 23, 42, 0.08)'}
          />
        )}

        {/* Chiseled hollow cheekbone shading for Chad/Stacy & Model */}
        {profile.hasChiseledCheekbones && (
          <g opacity={isChadStacy ? 0.36 : 0.2}>
            <path d="M 36 62 L 45 71 L 39 74 Z" fill={palette.skinShadow} />
            <path d="M 84 62 L 75 71 L 81 74 Z" fill={palette.skinShadow} />
          </g>
        )}

        {/* Age Wrinkles */}
        {profile.hasWrinkles !== 'none' && (
          <g stroke={palette.skinShadow} strokeLinecap="round" fill="none" opacity={isElderly ? 0.8 : isSenior ? 0.62 : 0.42}>
            {/* Forehead creases */}
            <path d="M 46 37 Q 60 35.5 74 37" strokeWidth="1.2" />
            {(isSenior || isElderly) && <path d="M 48 40.5 Q 60 39.2 72 40.5" strokeWidth="1.1" />}
            {/* Nasolabial laugh lines */}
            <path d="M 47 64 Q 44 71 47 77" strokeWidth={isElderly ? 1.5 : 1.1} />
            <path d="M 73 64 Q 76 71 73 77" strokeWidth={isElderly ? 1.5 : 1.1} />
            {/* Crow's feet for seniors/elderly */}
            {(isSenior || isElderly) && (
              <>
                <path d="M 37 52 L 40 53.5 M 37 55.5 L 40 55" strokeWidth="1" />
                <path d="M 83 52 L 80 53.5 M 83 55.5 L 80 55" strokeWidth="1" />
              </>
            )}
          </g>
        )}

        {/* Skin blemishes: light spots for Below Average, pronounced for Ugly / Severely Unattractive */}
        {profile.hasBlemishes && (
          <g opacity={isDeformed ? 0.72 : isUgly ? 0.58 : 0.34}>
            <circle cx="43" cy="64" r={isBelowAverage ? 1.1 : 1.6} fill="#b94e4e" />
            <circle cx="76" cy="66" r={isBelowAverage ? 1.0 : 1.5} fill="#b94e4e" />
            {!isBelowAverage && (
              <circle cx="46" cy="68" r="1.2" fill="#c95b5b" />
            )}
            {(isUgly || isDeformed) && (
              <>
                <circle cx="53" cy="39" r="1.4" fill="#a85252" />
                <ellipse cx="75" cy="60" rx="3.4" ry="2.2" fill="#a16c6c" opacity="0.45" />
              </>
            )}
            {isDeformed && (
              <>
                <circle cx="40" cy="68" r="1.3" fill="#a84848" />
                <circle cx="69" cy="38" r="1.5" fill="#b35353" />
                <circle cx="79" cy="70" r="1.2" fill="#a84848" />
                <ellipse cx="44" cy="71" rx="2.8" ry="1.8" fill="#9c6464" opacity="0.4" />
              </>
            )}
          </g>
        )}

        {/* Deformed / Inhuman cranial lumps, sickly patches & severe scars */}
        {profile.hasSevereScarsAndLumps && (
          <g>
            {/* Cranial lump */}
            <ellipse cx="77" cy="34" rx="5.5" ry="3.8" fill="#9ea88e" stroke="#6f7a62" strokeWidth="1" />
            {/* Blotchy sickly skin patches */}
            <ellipse cx="42" cy="67" rx="5" ry="3.5" fill="#7c8771" opacity="0.55" />
            <ellipse cx="74" cy="70" rx="4.2" ry="3" fill="#6d6473" opacity="0.48" />
            {/* Jagged facial scar */}
            <path
              d="M 65 40 L 71 49 L 68 57 L 74 66"
              stroke="#6b2833"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path d="M 67 45 L 70 44 M 68 53 L 71 54 M 70 61 L 73 60" stroke="#4c1d24" strokeWidth="1.1" />
          </g>
        )}

        {/* Mutant Mode subtle crimson energy veins */}
        {status.isMutant && (
          <g stroke="#e11d48" strokeWidth="1.1" fill="none" opacity="0.65">
            <path d="M 35 50 L 39 54 L 38 59" />
            <path d="M 85 50 L 81 55 L 82 60" />
          </g>
        )}

        {/* Facial Hair / Stubble (Adult Male) */}
        {profile.hasFacialHair === 'sculpted_stubble' && (
          <path
            d="M 36 66 C 39 81, 49 89, 60 89 C 71 89, 81 81, 84 66 C 80 73, 73 79, 60 79 C 47 79, 40 73, 36 66 Z"
            fill={palette.hairBase}
            opacity="0.22"
          />
        )}
        {profile.hasFacialHair === 'neat_stubble' && (
          <path
            d="M 38 69 C 41 81, 50 88, 60 88 C 70 88, 79 81, 82 69 C 77 76, 70 81, 60 81 C 50 81, 43 76, 38 69 Z"
            fill={palette.hairBase}
            opacity="0.18"
          />
        )}
        {profile.hasFacialHair === 'patchy_unkempt' && (
          <g fill={palette.hairBase} opacity="0.38">
            <ellipse cx="45" cy="79" rx="4.5" ry="2.2" />
            <ellipse cx="62" cy="84" rx="5.5" ry="2.4" />
            <ellipse cx="75" cy="77" rx="3.8" ry="2.2" />
            <circle cx="52" cy="83" r="1.4" />
            <circle cx="69" cy="82" r="1.3" />
          </g>
        )}

        {/* 7. Eyes & Brows */}
        {renderEyesAndBrows()}

        {/* 8. Nose */}
        {renderNose()}

        {/* 9. Mouth */}
        {renderMouth()}

        {/* 10. Senior Reading Glasses */}
        {profile.hasReadingGlasses && !isDeformed && (
          <g stroke="#334155" strokeWidth="1.7" fill="rgba(255,255,255,0.22)">
            <rect x="38" y="48.5" width="17" height="10.5" rx="4.2" />
            <rect x="65" y="48.5" width="17" height="10.5" rx="4.2" />
            <line x1="55" y1="53.5" x2="65" y2="53.5" />
          </g>
        )}

        {/* 11. Untreated Facial Injury Bandage Overlay */}
        {status.hasFacialInjury && (
          <g transform="rotate(-14 75 63)">
            <rect x="68" y="60" width="15" height="6.2" rx="2.4" fill="#fde6c4" stroke="#d4a373" strokeWidth="0.9" />
            <rect x="72.5" y="60.8" width="6" height="4.6" rx="1" fill="#f8fafc" />
            <circle cx="70.2" cy="63.1" r="0.6" fill="#c08d60" />
            <circle cx="80.8" cy="63.1" r="0.6" fill="#c08d60" />
          </g>
        )}

        {/* 12. Front Hair */}
        {renderFrontHair()}

        {/* 13. UK Royalty Crown Accent */}
        {status.isRoyal && (
          <g>
            <path
              d="M 42 21 L 46 8 L 54 15 L 60 6 L 66 15 L 74 8 L 78 21 Z"
              fill="#fbbf24"
              stroke="#b45309"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="14" r="2.2" fill="#e11d48" />
            <circle cx="50" cy="16.5" r="1.5" fill="#2563eb" />
            <circle cx="70" cy="16.5" r="1.5" fill="#2563eb" />
          </g>
        )}

      </g>
    </svg>
  );
};

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  life,
  gender,
  age,
  looks,
  happiness,
  seedOptions,
  lang,
  sizeClassName = 'w-14 h-14 sm:w-16 sm:h-16',
  interactive = true,
  darkChrome = false,
}) => {
  const [openSummary, setOpenSummary] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const resolvedGender: Gender = life?.gender ?? gender ?? 'male';
  const resolvedAge: number = life?.age ?? age ?? 0;
  const resolvedLooks: number = life?.stats.looks ?? looks ?? 50;
  const resolvedHappiness: number = life?.stats.happiness ?? happiness ?? 60;
  const resolvedSeed: AvatarProfileSeedInput = life
    ? extractAvatarPropsFromLife(life)
    : { ...(seedOptions ?? {}), happiness: seedOptions?.happiness ?? resolvedHappiness };

  const profile = getAvatarVisualProfile(
    resolvedGender,
    resolvedAge,
    resolvedLooks,
    resolvedSeed
  );

  useEffect(() => {
    if (!openSummary) return;
    const handlePointerDown = (ev: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(ev.target as Node)) {
        setOpenSummary(false);
      }
    };
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setOpenSummary(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openSummary]);

  const frameBorderClass = profile.status.isGod
    ? 'border-amber-400/80 shadow-[0_0_14px_rgba(251,191,36,0.35)]'
    : profile.status.isMutant
    ? 'border-rose-500/80 shadow-[0_0_14px_rgba(225,29,72,0.32)]'
    : profile.looksAvatarTier === 'stacy_chad'
    ? 'border-amber-300/90 shadow-sm'
    : profile.looksAvatarTier === 'severely_unattractive'
    ? 'border-slate-500/70 shadow-xs'
    : darkChrome
    ? 'border-slate-600/80 shadow-xs'
    : 'border-slate-300/80 shadow-xs';

  const tierTextClass =
    profile.looksAvatarTier === 'stacy_chad'
      ? darkChrome
        ? 'text-amber-300'
        : 'text-amber-700'
      : profile.looksAvatarTier === 'model'
      ? darkChrome
        ? 'text-sky-300'
        : 'text-sky-700'
      : profile.looksAvatarTier === 'attractive'
      ? darkChrome
        ? 'text-emerald-300'
        : 'text-emerald-700'
      : profile.looksAvatarTier === 'below_average'
      ? darkChrome
        ? 'text-amber-200'
        : 'text-amber-700'
      : profile.looksAvatarTier === 'ugly'
      ? darkChrome
        ? 'text-orange-300'
        : 'text-orange-700'
      : profile.looksAvatarTier === 'severely_unattractive'
      ? darkChrome
        ? 'text-rose-400'
        : 'text-rose-700'
      : darkChrome
      ? 'text-slate-200'
      : 'text-slate-700';

  if (!interactive) {
    return (
      <div
        className={`relative rounded-xl border overflow-hidden shrink-0 ${sizeClassName} ${frameBorderClass}`}
        data-testid="player-avatar"
        data-avatar-tier={profile.looksTier}
        data-looks-tier={profile.looksAvatarTier}
        data-happiness-tier={profile.happinessTier}
        data-avatar-stage={profile.ageStage}
      >
        <AvatarFaceSvg profile={profile} />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpenSummary((v) => !v)}
        aria-label={`${t('avatarPortraitAria', lang)} — ${l(profile.looksAvatarLabel, lang)} (${profile.looks}%) · ${l(profile.happinessLabel, lang)}`}
        aria-expanded={openSummary}
        title={`${l(profile.looksAvatarLabel, lang)} · ${profile.looks}% · ${l(profile.happinessLabel, lang)}`}
        data-testid="player-avatar-btn"
        data-avatar-tier={profile.looksTier}
        data-looks-tier={profile.looksAvatarTier}
        data-happiness-tier={profile.happinessTier}
        data-avatar-stage={profile.ageStage}
        className={`relative block rounded-xl border overflow-hidden shrink-0 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${sizeClassName} ${frameBorderClass}`}
      >
        <AvatarFaceSvg profile={profile} />
      </button>

      {openSummary && (
        <div
          role="dialog"
          aria-label={t('avatarCardTitle', lang)}
          data-testid="player-avatar-summary"
          className={`absolute left-0 top-full mt-2 z-50 w-72 rounded-2xl border p-3.5 shadow-2xl backdrop-blur-xl ${
            darkChrome
              ? 'bg-slate-900/95 border-slate-700 text-slate-100'
              : 'bg-white/95 border-slate-200 text-slate-900'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-extrabold tracking-tight">
              {t('avatarCardTitle', lang)}
            </span>
            <button
              type="button"
              onClick={() => setOpenSummary(false)}
              aria-label={t('avatarCloseSummary', lang)}
              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                darkChrome
                  ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              ×
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`w-[72px] h-[72px] rounded-xl border overflow-hidden shrink-0 ${frameBorderClass}`}
            >
              <AvatarFaceSvg profile={profile} />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className={`text-sm font-black leading-tight ${tierTextClass}`}>
                {l(profile.looksAvatarLabel, lang)}
              </div>
              <div
                className={`text-xs font-semibold tabular-nums ${
                  darkChrome ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {t('avatarLooksStatLabel', lang)}: <span className="font-mono-nums font-extrabold">{profile.looks}%</span>
              </div>
              <div
                className={`text-xs font-semibold tabular-nums ${
                  darkChrome ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {t('avatarMoodStatLabel', lang)}: <span className="font-extrabold">{l(profile.happinessLabel, lang)}</span>
              </div>
              <div
                className={`text-[11px] font-medium ${
                  darkChrome ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {l(profile.stageLabel, lang)}
              </div>
            </div>
          </div>

          <div className="mt-2.5">
              <div
                className={`h-1.5 w-full rounded-full overflow-hidden ${
                  darkChrome ? 'bg-slate-800' : 'bg-slate-200'
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    profile.looksAvatarTier === 'stacy_chad'
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-500'
                      : profile.looksAvatarTier === 'model'
                      ? 'bg-gradient-to-r from-sky-500 to-indigo-500'
                      : profile.looksAvatarTier === 'attractive'
                      ? 'bg-emerald-500'
                      : profile.looksAvatarTier === 'average'
                      ? 'bg-slate-500'
                      : profile.looksAvatarTier === 'below_average'
                      ? 'bg-amber-500'
                      : profile.looksAvatarTier === 'ugly'
                      ? 'bg-orange-500'
                      : 'bg-rose-600'
                  }`}
                  style={{ width: `${Math.max(4, profile.looks)}%` }}
                />
              </div>
            </div>
          </div>
      )}
    </div>
  );
};

export interface NpcAvatarDirectInput {
  id: string;
  name: string;
  gender: Gender;
  age: number;
  looks?: number;
  race?: AvatarRaceId;
  skinTone?: SkinToneId;
  hairColor?: HairColorId;
  eyeColor?: EyeColorId;
  alive?: boolean;
  isRoyal?: boolean;
}

export interface NpcAvatarProps {
  person?: Person;
  npc?: NpcAvatarDirectInput;
  countryCode: string;
  lang: Language;
  sizeClassName?: string;
  className?: string;
}

export const NpcAvatar: React.FC<NpcAvatarProps> = ({
  person,
  npc,
  countryCode,
  lang,
  sizeClassName = 'w-11 h-11',
  className = '',
}) => {
  const resolvedGender: Gender = person ? person.gender : npc?.gender ?? 'male';
  const resolvedAge: number = person ? person.age : npc?.age ?? 25;
  const resolvedLooks: number = person ? resolveNpcLooks(person) : npc?.looks ?? 60;
  const seedOptions: AvatarProfileSeedInput = person
    ? extractAvatarPropsFromPerson(person, countryCode)
    : {
        id: npc?.id ?? 'npc',
        name: npc?.name ?? 'person',
        countryCode,
        race: npc?.race,
        skinTone: npc?.skinTone,
        hairColor: npc?.hairColor,
        eyeColor: npc?.eyeColor,
        isRoyal: Boolean(npc?.isRoyal),
      };

  const isAlive = person ? person.alive : npc?.alive !== false;
  const displayName = person?.name ?? npc?.name ?? '';
  const profile = getAvatarVisualProfile(
    resolvedGender,
    resolvedAge,
    resolvedLooks,
    seedOptions
  );

  const borderClass = !isAlive
    ? 'border-slate-300 grayscale opacity-75'
    : person?.role === 'spouse' || person?.role === 'partner'
    ? 'border-rose-300'
    : person?.officialTitle
    ? 'border-amber-400'
    : person?.isBestFriend
    ? 'border-indigo-300'
    : 'border-slate-200/90';

  return (
    <div
      className={`relative rounded-xl border overflow-hidden shrink-0 shadow-xs ${sizeClassName} ${borderClass} ${className}`}
      data-testid={person ? `npc-avatar-${person.id}` : npc ? `npc-avatar-${npc.id}` : 'npc-avatar'}
      data-npc-role={person?.role ?? 'npc'}
      data-avatar-skin-tone={profile.skinTone}
      data-avatar-hair-color={profile.hairColor}
      data-avatar-eye-color={profile.eyeColorId}
      title={`${displayName} · ${l(profile.stageLabel, lang)}`}
      aria-label={`${displayName} (${l(profile.stageLabel, lang)})`}
    >
      <AvatarFaceSvg profile={profile} />
    </div>
  );
};
