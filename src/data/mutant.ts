import type {
  ActionIconName,
  GameEvent,
  LocalizedText,
  MutantArchetype,
  MutantEvolutionStage,
} from '../types';

export const HUMANITY_POWER_THRESHOLD = 8_400_000_000; // 8.4 billion (World Population scale)

export interface MutantArchetypeSpec {
  id: MutantArchetype;
  name: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  startingPower: number;
  soulGainMultiplier: number;
  combatAttackBonus: number;
  accentHex: string;
}

export const MUTANT_ARCHETYPES: MutantArchetypeSpec[] = [
  {
    id: 'soul_reaper',
    name: { en: 'Soul Reaper', vi: 'Thôn Phệ Linh Hồn' },
    title: { en: 'Bio-Vampiric Harvester', vi: 'Dị nhân Hấp Hồn' },
    description: {
      en: 'Passive 20% Lifesteal on damage dealt + 20% Bonus Combat XP; Crimson Soul Scythe crescent waves; Active Execution Domain.',
      vi: 'Nội tại Hút Máu 20% theo sát thương gây ra + 20% XP chiến đấu; Lưỡi Hái Đỏ quét bán nguyệt; Kỹ năng Lãnh Địa Tử Thần.',
    },
    startingPower: 2500,
    soulGainMultiplier: 1.35,
    combatAttackBonus: 1.08,
    accentHex: '#DC2626',
  },
  {
    id: 'psionic',
    name: { en: 'Telekinetic (Psionic)', vi: 'Ngoại Cảm / Điều Khiển Tâm Trí' },
    title: { en: 'Sovereign Mind', vi: 'Dị nhân Ngoại Cảm' },
    description: {
      en: 'Passive Psychic Subjugation mind-controls an enemy ally; Psionic Lance Barrage; Active Telekinetic Reversal.',
      vi: 'Nội tại Khống Chế Tâm Trí thu phục 1 quân địch; Thương Ngoại Cảm xuyên giáp; Đảo Ngược Đạn Địch.',
    },
    startingPower: 2200,
    soulGainMultiplier: 1.15,
    combatAttackBonus: 1.12,
    accentHex: '#A855F7',
  },
  {
    id: 'omega_plasma',
    name: { en: 'Omega Plasma', vi: 'Hạt Nhân Plasma Omega' },
    title: { en: 'Thermonuclear Conduit', vi: 'Dị nhân Plasma' },
    description: {
      en: 'Continuous 3.0s screen-piercing Omega Beam (1.0s recharge), Thermal Meltdown DoT, Active Solar Core Eruption.',
      vi: 'Tia Plasma xuyên màn hình liên tục 3,0 giây (nạp 1,0 giây), Thiêu Đốt Nhiệt Hạch, Bùng Nổ Lõi Mặt Trời.',
    },
    startingPower: 3200,
    soulGainMultiplier: 1.1,
    combatAttackBonus: 1.25,
    accentHex: '#F97316',
  },
  {
    id: 'void_shadow',
    name: { en: 'Void / Shadow', vi: 'Hư Không / Bóng Tối' },
    title: { en: 'Phantom Singularity', vi: 'Dị nhân Hư Không' },
    description: {
      en: 'Passive 20% Shadow Dodge with afterimage invulnerability; 0.5s Shadow AoE Pulse; Active Abyssal Rift Collapse.',
      vi: 'Nội tại 20% Né Bóng Ảnh kèm bất tử thoáng qua; Sóng Hư Không 0,5 giây diện rộng; Sụp Đổ Khe Nứt Vực Thẳm.',
    },
    startingPower: 2600,
    soulGainMultiplier: 1.2,
    combatAttackBonus: 1.15,
    accentHex: '#6366F1',
  },
];

export interface MutantStageSpec {
  id: MutantEvolutionStage;
  minPower: number;
  label: LocalizedText;
  badgeColor: string;
}

export const MUTANT_EVOLUTION_STAGES: MutantStageSpec[] = [
  {
    id: 'dormant',
    minPower: 0,
    label: { en: 'Stage I · Dormant', vi: 'Giai đoạn I · Tiềm Ẩn' },
    badgeColor: 'bg-zinc-800 text-purple-200 border-purple-700/60',
  },
  {
    id: 'awakened',
    minPower: 250_000,
    label: { en: 'Stage II · Awakened', vi: 'Giai đoạn II · Thức Tỉnh' },
    badgeColor: 'bg-purple-950 text-purple-200 border-purple-500/80',
  },
  {
    id: 'apex',
    minPower: 25_000_000,
    label: { en: 'Stage III · Apex Predator', vi: 'Giai đoạn III · Đỉnh Cao' },
    badgeColor: 'bg-fuchsia-950 text-fuchsia-200 border-fuchsia-500/80',
  },
  {
    id: 'calamity',
    minPower: 1_000_000_000,
    label: { en: 'Stage IV · Calamity Class', vi: 'Giai đoạn IV · Tai Ương' },
    badgeColor: 'bg-rose-950 text-rose-200 border-rose-500/80',
  },
  {
    id: 'transcendent',
    minPower: HUMANITY_POWER_THRESHOLD,
    label: { en: 'Stage V · Transcendent', vi: 'Giai đoạn V · Siêu Việt' },
    badgeColor: 'bg-red-950 text-amber-200 border-amber-400',
  },
];

export function getMutantArchetypeSpec(archetype: MutantArchetype): MutantArchetypeSpec {
  return MUTANT_ARCHETYPES.find((a) => a.id === archetype) ?? MUTANT_ARCHETYPES[0];
}

export function getMutantEvolutionStage(power: number): MutantStageSpec {
  let current = MUTANT_EVOLUTION_STAGES[0];
  for (const stage of MUTANT_EVOLUTION_STAGES) {
    if (power >= stage.minPower) {
      current = stage;
    }
  }
  return current;
}

// ===================== 3 SOUL CONSUMPTION OPERATIONS =====================
export interface SoulConsumptionSpec {
  id: 'stalk_isolated' | 'drain_district' | 'mass_siphon';
  title: LocalizedText;
  description: LocalizedText;
  minPowerRequired: number;
  basePowerGain: number;
  healthRestore: number;
  sanityDelta: number;
  threatDelta: number;
  karmaDelta: number;
}

export const SOUL_CONSUMPTION_OPS: SoulConsumptionSpec[] = [
  {
    id: 'stalk_isolated',
    title: { en: 'Stalk Isolated Targets', vi: 'Săn Mục Tiêu Đơn Lẻ' },
    description: {
      en: 'Quietly harvest stray souls in dark alleys for steady Power with minimal Threat.',
      vi: 'Âm thầm hấp thụ linh hồn trong hẻm tối để tăng Sức mạnh ít gây chú ý.',
    },
    minPowerRequired: 0,
    basePowerGain: 120_000,
    healthRestore: 10,
    sanityDelta: -6,
    threatDelta: 5,
    karmaDelta: -8,
  },
  {
    id: 'drain_district',
    title: { en: 'Drain a Crowded District', vi: 'Hút Linh Hồn Cả Khu Phố' },
    description: {
      en: 'Unleash a sweeping bio-vortex across a metro plaza for massive Power & Threat spike.',
      vi: 'Giải phóng cơn lốc sinh học khắp khu phố đông đúc để thu lượng Sức mạnh khổng lồ.',
    },
    minPowerRequired: 500_000,
    basePowerGain: 18_500_000,
    healthRestore: 18,
    sanityDelta: -14,
    threatDelta: 16,
    karmaDelta: -18,
  },
  {
    id: 'mass_siphon',
    title: { en: 'Mass Soul Siphon (Continental Rift)', vi: 'Đại Hấp Hồn (Khe Nứt Lục Địa)' },
    description: {
      en: 'Open a crimson astral rift draining millions of souls at once—alerts global militaries!',
      vi: 'Mở khe nứt đỏ rực hấp thụ hàng trăm triệu sinh mệnh—kích hoạt báo động toàn cầu!',
    },
    minPowerRequired: 40_000_000,
    basePowerGain: 680_000_000,
    healthRestore: 30,
    sanityDelta: -22,
    threatDelta: 28,
    karmaDelta: -30,
  },
];

// ===================== 12 REAL CITIES TO DESTROY ACROSS ALL 5 COUNTRIES =====================
export interface DestructibleCitySpec {
  id: string;
  countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  name: LocalizedText;
  population: number;
  populationLabel: LocalizedText;
  defenseStrength: number; // 1..100
  difficultyTier: 'regional' | 'capital' | 'megacity';
  requiredPower: number;
  soulPowerYield: number;
  cashPlunderUsd: number;
  threatJump: number;
}

export const DESTRUCTIBLE_CITIES: DestructibleCitySpec[] = [
  {
    id: 'city_danang',
    countryCode: 'VN',
    name: { en: 'Da Nang', vi: 'Đà Nẵng' },
    population: 1_200_000,
    populationLabel: { en: '1.2M Pop', vi: '1,2 triệu dân' },
    defenseStrength: 24,
    difficultyTier: 'regional',
    requiredPower: 1_500_000,
    soulPowerYield: 180_000_000,
    cashPlunderUsd: 4_500_000,
    threatJump: 18,
  },
  {
    id: 'city_houston',
    countryCode: 'US',
    name: { en: 'Houston', vi: 'Houston' },
    population: 2_300_000,
    populationLabel: { en: '2.3M Pop', vi: '2,3 triệu dân' },
    defenseStrength: 34,
    difficultyTier: 'regional',
    requiredPower: 5_500_000,
    soulPowerYield: 290_000_000,
    cashPlunderUsd: 10_500_000,
    threatJump: 19,
  },
  {
    id: 'city_manchester',
    countryCode: 'UK',
    name: { en: 'Manchester', vi: 'Manchester' },
    population: 2_800_000,
    populationLabel: { en: '2.8M Pop', vi: '2,8 triệu dân' },
    defenseStrength: 38,
    difficultyTier: 'regional',
    requiredPower: 8_000_000,
    soulPowerYield: 360_000_000,
    cashPlunderUsd: 12_000_000,
    threatJump: 20,
  },
  {
    id: 'city_busan',
    countryCode: 'KR',
    name: { en: 'Busan', vi: 'Busan' },
    population: 3_400_000,
    populationLabel: { en: '3.4M Pop', vi: '3,4 triệu dân' },
    defenseStrength: 42,
    difficultyTier: 'regional',
    requiredPower: 25_000_000,
    soulPowerYield: 520_000_000,
    cashPlunderUsd: 16_000_000,
    threatJump: 22,
  },
  {
    id: 'city_osaka',
    countryCode: 'JP',
    name: { en: 'Osaka', vi: 'Osaka' },
    population: 2_800_000,
    populationLabel: { en: '2.8M Pop', vi: '2,8 triệu dân' },
    defenseStrength: 46,
    difficultyTier: 'regional',
    requiredPower: 45_000_000,
    soulPowerYield: 640_000_000,
    cashPlunderUsd: 24_000_000,
    threatJump: 23,
  },
  {
    id: 'city_hanoi',
    countryCode: 'VN',
    name: { en: 'Hanoi', vi: 'Hà Nội' },
    population: 8_500_000,
    populationLabel: { en: '8.5M Pop', vi: '8,5 triệu dân' },
    defenseStrength: 62,
    difficultyTier: 'capital',
    requiredPower: 120_000_000,
    soulPowerYield: 950_000_000,
    cashPlunderUsd: 28_000_000,
    threatJump: 26,
  },
  {
    id: 'city_london',
    countryCode: 'UK',
    name: { en: 'London', vi: 'London' },
    population: 9_000_000,
    populationLabel: { en: '9.0M Pop', vi: '9,0 triệu dân' },
    defenseStrength: 72,
    difficultyTier: 'capital',
    requiredPower: 480_000_000,
    soulPowerYield: 1_450_000_000,
    cashPlunderUsd: 95_000_000,
    threatJump: 30,
  },
  {
    id: 'city_chicago',
    countryCode: 'US',
    name: { en: 'Chicago', vi: 'Chicago' },
    population: 9_500_000,
    populationLabel: { en: '9.5M Pop', vi: '9,5 triệu dân' },
    defenseStrength: 74,
    difficultyTier: 'capital',
    requiredPower: 650_000_000,
    soulPowerYield: 1_650_000_000,
    cashPlunderUsd: 110_000_000,
    threatJump: 31,
  },
  {
    id: 'city_hcmc',
    countryCode: 'VN',
    name: { en: 'Ho Chi Minh City', vi: 'TP. Hồ Chí Minh' },
    population: 10_000_000,
    populationLabel: { en: '10M Pop', vi: '10 triệu dân' },
    defenseStrength: 76,
    difficultyTier: 'capital',
    requiredPower: 220_000_000,
    soulPowerYield: 1_150_000_000,
    cashPlunderUsd: 42_000_000,
    threatJump: 28,
  },
  {
    id: 'city_los_angeles',
    countryCode: 'US',
    name: { en: 'Los Angeles', vi: 'Los Angeles' },
    population: 18_000_000,
    populationLabel: { en: '18M Metro', vi: '18 triệu dân' },
    defenseStrength: 86,
    difficultyTier: 'megacity',
    requiredPower: 1_200_000_000,
    soulPowerYield: 1_900_000_000,
    cashPlunderUsd: 145_000_000,
    threatJump: 34,
  },
  {
    id: 'city_new_york',
    countryCode: 'US',
    name: { en: 'New York City', vi: 'Thành phố New York' },
    population: 20_000_000,
    populationLabel: { en: '20M Metro', vi: '20 triệu dân' },
    defenseStrength: 92,
    difficultyTier: 'megacity',
    requiredPower: 2_600_000_000,
    soulPowerYield: 2_800_000_000,
    cashPlunderUsd: 260_000_000,
    threatJump: 40,
  },
  {
    id: 'city_seoul',
    countryCode: 'KR',
    name: { en: 'Seoul', vi: 'Seoul' },
    population: 26_000_000,
    populationLabel: { en: '26M Metro', vi: '26 triệu dân' },
    defenseStrength: 94,
    difficultyTier: 'megacity',
    requiredPower: 1_800_000_000,
    soulPowerYield: 2_300_000_000,
    cashPlunderUsd: 180_000_000,
    threatJump: 36,
  },
  {
    id: 'city_tokyo',
    countryCode: 'JP',
    name: { en: 'Tokyo', vi: 'Tokyo' },
    population: 37_000_000,
    populationLabel: { en: '37M Metro', vi: '37 triệu dân' },
    defenseStrength: 100,
    difficultyTier: 'megacity',
    requiredPower: 3_800_000_000,
    soulPowerYield: 3_600_000_000,
    cashPlunderUsd: 320_000_000,
    threatJump: 45,
  },
];

// ===================== 4 ESCALATING MILITARY WAVES =====================
export interface MilitaryWaveSpec {
  waveNumber: number; // 1..4
  name: LocalizedText;
  description: LocalizedText;
  requiredPower: number;
  powerReward: number;
  cashSalvageUsd: number;
}

export const MILITARY_WAVES: MilitaryWaveSpec[] = [
  {
    waveNumber: 1,
    name: { en: 'Wave 1 · Local SWAT & Special Forces', vi: 'Đợt 1 · Cảnh sát Cơ động & Đặc nhiệm' },
    description: {
      en: 'Armored tactical squads deploying thermal nets and tranquilizer rifles.',
      vi: 'Đội đặc nhiệm bọc thép triển khai lưới nhiệt và súng gây mê dị nhân.',
    },
    requiredPower: 500_000,
    powerReward: 3_500_000,
    cashSalvageUsd: 350_000,
  },
  {
    waveNumber: 2,
    name: { en: 'Wave 2 · Armored Tank & Artillery Divisions', vi: 'Đợt 2 · Sư đoàn Xe tăng & Pháo binh' },
    description: {
      en: 'Heavy main battle tanks and mobile artillery rings shelling your coordinates.',
      vi: 'Xe tăng hạng nặng và dàn pháo binh cơ động phong tỏa tọa độ của bạn.',
    },
    requiredPower: 35_000_000,
    powerReward: 160_000_000,
    cashSalvageUsd: 4_800_000,
  },
  {
    waveNumber: 3,
    name: { en: 'Wave 3 · Stealth Fighter Jets & Ballistic Missiles', vi: 'Đợt 3 · Tiêm kích Tàng hình & Tên lửa Đạn đạo' },
    description: {
      en: 'Supersonic air wings launching precision hypersonic warheads from orbit.',
      vi: 'Biên đội tiêm kích tàng hình phóng loạt tên lửa siêu vượt âm từ tầng bình lưu.',
    },
    requiredPower: 500_000_000,
    powerReward: 1_200_000_000,
    cashSalvageUsd: 45_000_000,
  },
  {
    waveNumber: 4,
    name: { en: 'Wave 4 · Global Coalition & Nuclear Strikes', vi: 'Đợt 4 · Liên quân Toàn cầu & Vũ khí Hạt nhân' },
    description: {
      en: 'Humanity’s final unified thermonuclear barrage—surviving proves you exceed Earth itself.',
      vi: 'Đòn tổng lực hạt nhân cuối cùng của toàn nhân loại—sống sót chứng minh bạn vượt qua Trái Đất.',
    },
    requiredPower: 3_500_000_000,
    powerReward: 4_500_000_000,
    cashSalvageUsd: 250_000_000,
  },
];

// ===================== 6 SECRET MUTANT SIDE GIGS =====================
export interface MutantSideGigSpec {
  id: string;
  outcomePoolKey: string;
  icon: ActionIconName;
  title: LocalizedText;
  description: LocalizedText;
  minPower: number;
  baseCashUsd: number;
}

export const MUTANT_SIDE_GIGS: MutantSideGigSpec[] = [
  {
    id: 'pit_fighter',
    outcomePoolKey: 'mgig_pit_fighter',
    icon: 'martialArts',
    title: { en: 'Underground Mutant Pit Fighter', vi: 'Võ sĩ Đấu trường Dị nhân Ngầm' },
    description: { en: 'No-rules bio-energy cage bouts for underground syndicate whales.', vi: 'Đấu lồng sắt siêu năng lực cho giới tài phiệt cá cược ngầm.' },
    minPower: 0,
    baseCashUsd: 45_000,
  },
  {
    id: 'shadow_enforcer',
    outcomePoolKey: 'mgig_shadow_enforcer',
    icon: 'syndicate',
    title: { en: 'Shadow Syndicate Enforcer', vi: 'Sát thủ Bảo kê Thế giới Ngầm' },
    description: { en: 'Crush rival cartel vaults and collect black-market bounties.', vi: 'Triệt hạ kho hàng băng đảng đối thủ và thu tiền thưởng ngầm.' },
    minPower: 5_000,
    baseCashUsd: 110_000,
  },
  {
    id: 'psychic_espionage',
    outcomePoolKey: 'mgig_psychic_espionage',
    icon: 'insiderTrade',
    title: { en: 'Psychic Corporate Espionage', vi: 'Gián điệp Ngoại cảm Doanh nghiệp' },
    description: { en: 'Extract confidential boardroom secrets directly from executive minds.', vi: 'Đọc trộm bí mật thương vụ trực tiếp từ tâm trí các ông trùm.' },
    minPower: 25_000,
    baseCashUsd: 260_000,
  },
  {
    id: 'lab_extraction',
    outcomePoolKey: 'mgig_lab_extraction',
    icon: 'containmentBreakout',
    title: { en: 'Containment Lab Escape Extraction', vi: 'Giải cứu Phòng Thí nghiệm Mật' },
    description: { en: 'Breach black-site containment bunkers to extract captive anomalies.', vi: 'Đột nhập boong-ke giam giữ bí mật để giải cứu dị nhân.' },
    minPower: 150_000,
    baseCashUsd: 520_000,
  },
  {
    id: 'relic_hunter',
    outcomePoolKey: 'mgig_relic_hunter',
    icon: 'soulOrb',
    title: { en: 'Anomaly Relic Hunter', vi: 'Thợ săn Cổ vật Dị thường' },
    description: { en: 'Harvest glowing meteorite shards & dark-matter relics in restricted zones.', vi: 'Săn lùng mảnh thiên thạch năng lượng trong vùng cấm địa.' },
    minPower: 600_000,
    baseCashUsd: 1_100_000,
  },
  {
    id: 'cult_leader',
    outcomePoolKey: 'mgig_cult_leader',
    icon: 'mutantHub',
    title: { en: 'Cult Leader (Soul Tithes)', vi: 'Giáo chủ Giáo phái Dị nhân' },
    description: { en: 'Command fanatical acolytes offering millions and soul energy.', vi: 'Lãnh đạo tín đồ cuồng tín dâng hiến tiền bạc và năng lượng linh hồn.' },
    minPower: 2_500_000,
    baseCashUsd: 2_800_000,
  },
];

// ===================== 22 MUTANT-SPECIFIC ANNUAL RANDOM EVENTS =====================
export interface MutantAnnualEvent {
  id: string;
  requiresLowSanity?: boolean;
  minThreat?: number;
  tone: 'positive' | 'negative' | 'milestone' | 'crime';
  icon: ActionIconName;
  text: LocalizedText;
  powerDelta: number;
  sanityDelta: number;
  healthDelta: number;
  threatDelta: number;
  cashDelta: number;
  karmaDelta: number;
}

export const MUTANT_ANNUAL_EVENTS: MutantAnnualEvent[] = [
  {
    id: 'mev_lab_ambush',
    minThreat: 20,
    tone: 'negative',
    icon: 'aiRobot',
    text: { en: 'Black-site containment operatives ambushed your safehouse with EMP nets—you blasted free with bruises!', vi: 'Đội đặc nhiệm phòng thí nghiệm phục kích nơi ẩn náu bằng lưới EMP—bạn phá vây thoát ra!' },
    powerDelta: 150_000,
    sanityDelta: -5,
    healthDelta: -10,
    threatDelta: 8,
    cashDelta: 0,
    karmaDelta: -3,
  },
  {
    id: 'mev_fanatic_cult',
    tone: 'milestone',
    icon: 'soulOrb',
    text: { en: 'A hidden cult of zealots tracked your bio-signature and offered voluntary soul tribute and gold!', vi: 'Một giáo phái bí ẩn lần theo dấu vết năng lượng và dâng hiến linh lực cùng kho báu cho bạn!' },
    powerDelta: 650_000,
    sanityDelta: -8,
    healthDelta: 6,
    threatDelta: 6,
    cashDelta: 450_000,
    karmaDelta: -10,
  },
  {
    id: 'mev_overdrive_surge',
    tone: 'milestone',
    icon: 'mutantHub',
    text: { en: 'Mutation Overdrive! Your cells spontaneously evolved during a thunderstorm, multiplying raw Power!', vi: 'Đột biến Quá tải! Tế bào của bạn tự tiến hóa giữa cơn giông bão, Sức mạnh tăng bùng nổ!' },
    powerDelta: 1_200_000,
    sanityDelta: -6,
    healthDelta: 5,
    threatDelta: 5,
    cashDelta: 0,
    karmaDelta: 0,
  },
  {
    id: 'mev_hallucination_1',
    requiresLowSanity: true,
    tone: 'negative',
    icon: 'sanity',
    text: { en: 'Low-Sanity Hallucination: Phantom voices of consumed souls screamed through your bedroom walls all night.', vi: 'Ảo giác Mất Tỉnh táo: Tiếng gào thét của hàng nghìn linh hồn vang vọng xuyên tường suốt đêm.' },
    powerDelta: 220_000,
    sanityDelta: -8,
    healthDelta: -5,
    threatDelta: 4,
    cashDelta: 0,
    karmaDelta: -4,
  },
  {
    id: 'mev_hallucination_2',
    requiresLowSanity: true,
    tone: 'negative',
    icon: 'sanity',
    text: { en: 'Fractured Reality: You mistook a neon billboard for a hunter mech and vaporized half a city block!', vi: 'Rạn nứt Thực tại: Bạn tưởng nhầm bảng đèn neon là robot săn mồi và thổi bay nửa dãy phố!' },
    powerDelta: 480_000,
    sanityDelta: -10,
    healthDelta: -4,
    threatDelta: 12,
    cashDelta: 0,
    karmaDelta: -10,
  },
  {
    id: 'mev_hallucination_3',
    requiresLowSanity: true,
    tone: 'negative',
    icon: 'sanity',
    text: { en: 'Mirror Split: Your reflection spoke back in a calm voice urging you to surpass 8.4 billion Power.', vi: 'Phân liệt Trong Gương: Hình bóng trong gương cất lời thúc giục bạn vượt ngưỡng Sức mạnh 8,4 tỷ.' },
    powerDelta: 350_000,
    sanityDelta: -9,
    healthDelta: 0,
    threatDelta: 3,
    cashDelta: 0,
    karmaDelta: -5,
  },
  {
    id: 'mev_rogue_scientist',
    tone: 'positive',
    icon: 'longevity',
    text: { en: 'A sympathetic rogue geneticist delivered a stabilizing neural serum that restored Sanity and boosted Power.', vi: 'Nhà di truyền học ẩn danh gửi tặng huyết thanh ổn định thần kinh giúp hồi Tỉnh táo và tăng Sức mạnh.' },
    powerDelta: 320_000,
    sanityDelta: 14,
    healthDelta: 8,
    threatDelta: -4,
    cashDelta: 0,
    karmaDelta: 3,
  },
  {
    id: 'mev_blackout',
    tone: 'crime',
    icon: 'combatBlast',
    text: { en: 'Your bio-electric aura accidentally shorted out the metropolitan power grid for six hours.', vi: 'Hào quang điện sinh học của bạn vô tình làm sập lưới điện toàn thành phố suốt sáu tiếng.' },
    powerDelta: 280_000,
    sanityDelta: -3,
    healthDelta: 0,
    threatDelta: 7,
    cashDelta: 0,
    karmaDelta: -4,
  },
  {
    id: 'mev_satellite_scan',
    minThreat: 30,
    tone: 'negative',
    icon: 'aiRobot',
    text: { en: 'Orbital defense satellites locked onto your thermal anomaly—you scrambled their optics with a shockwave!', vi: 'Vệ tinh quốc phòng khóa mục tiêu bức xạ của bạn—bạn phát xung phá nhiễu cảm biến kịp thời!' },
    powerDelta: 420_000,
    sanityDelta: -4,
    healthDelta: -4,
    threatDelta: 10,
    cashDelta: 0,
    karmaDelta: -2,
  },
  {
    id: 'mev_mutant_sanctuary',
    tone: 'positive',
    icon: 'mutantHub',
    text: { en: 'You discovered an underground mutant refuge and meditated beside an ancient energy crystal.', vi: 'Bạn tìm thấy khu trú ẩn dị nhân dưới lòng đất và thiền định bên khối tinh thể cổ đại.' },
    powerDelta: 520_000,
    sanityDelta: 12,
    healthDelta: 10,
    threatDelta: -5,
    cashDelta: 0,
    karmaDelta: 4,
  },
  {
    id: 'mev_bounty_hunters',
    minThreat: 15,
    tone: 'crime',
    icon: 'mutantRival',
    text: { en: 'Syndicate bounty hunters tried to collect the price on your head—you confiscated their cash warchest!', vi: 'Thợ săn tiền thưởng phục kích đòi lấy đầu bạn—bạn hạ gục chúng và tịch thu toàn bộ quỹ thưởng!' },
    powerDelta: 310_000,
    sanityDelta: -3,
    healthDelta: -5,
    threatDelta: 6,
    cashDelta: 680_000,
    karmaDelta: -4,
  },
  {
    id: 'mev_solar_flare',
    tone: 'milestone',
    icon: 'combatOverdrive',
    text: { en: 'A rare geomagnetic solar storm supercharged your mutant chromosomes!', vi: 'Cơn bão từ Mặt Trời hiếm gặp nạp năng lượng siêu mạnh vào nhiễm sắc thể dị nhân của bạn!' },
    powerDelta: 1_800_000,
    sanityDelta: -4,
    healthDelta: 6,
    threatDelta: 4,
    cashDelta: 0,
    karmaDelta: 0,
  },
  {
    id: 'mev_psychic_whisper',
    tone: 'positive',
    icon: 'insiderTrade',
    text: { en: 'Stray telepathic echoes from Wall Street traders handed you a spotless short-term profit.', vi: 'Sóng ngoại cảm vô tình bắt được thông tin mật từ giới tài chính mang về khoản lời lớn.' },
    powerDelta: 120_000,
    sanityDelta: -2,
    healthDelta: 0,
    threatDelta: 2,
    cashDelta: 320_000,
    karmaDelta: -3,
  },
  {
    id: 'mev_media_leak',
    minThreat: 25,
    tone: 'negative',
    icon: 'politics',
    text: { en: 'Grainy drone footage of your powers leaked onto global news broadcasts, fueling public panic.', vi: 'Đoạn video mờ ghi lại siêu năng lực của bạn bị rò rỉ lên truyền hình toàn cầu gây chấn động.' },
    powerDelta: 180_000,
    sanityDelta: -4,
    healthDelta: 0,
    threatDelta: 11,
    cashDelta: 0,
    karmaDelta: -3,
  },
  {
    id: 'mev_astral_eclipse',
    tone: 'milestone',
    icon: 'soulOrb',
    text: { en: 'Under a blood lunar eclipse, your soul core expanded effortlessly without draining your mind.', vi: 'Dưới ánh nguyệt thực máu, lõi linh hồn của bạn mở rộng tự nhiên mà không tổn hại tinh thần.' },
    powerDelta: 950_000,
    sanityDelta: 6,
    healthDelta: 8,
    threatDelta: 3,
    cashDelta: 0,
    karmaDelta: 0,
  },
  {
    id: 'mev_drone_swarm',
    minThreat: 40,
    tone: 'negative',
    icon: 'aiRobot',
    text: { en: 'A swarm of autonomous AI hunter micro-drones tracked you through the subway—you vaporized them all!', vi: 'Bầy drone săn dị nhân AI truy đuổi bạn trong ga tàu điện ngầm—bạn thiêu rụi toàn bộ!' },
    powerDelta: 780_000,
    sanityDelta: -5,
    healthDelta: -7,
    threatDelta: 9,
    cashDelta: 240_000,
    karmaDelta: -3,
  },
  {
    id: 'mev_rival_truce',
    tone: 'positive',
    icon: 'mutantRival',
    text: { en: 'A wandering rogue mutant shared forbidden meditation techniques before vanishing into the mist.', vi: 'Một dị nhân lãng khách truyền thụ bí pháp điều hòa năng lượng rồi biến mất trong sương mù.' },
    powerDelta: 560_000,
    sanityDelta: 10,
    healthDelta: 4,
    threatDelta: -2,
    cashDelta: 0,
    karmaDelta: 2,
  },
  {
    id: 'mev_void_dream',
    requiresLowSanity: true,
    tone: 'negative',
    icon: 'sanity',
    text: { en: 'Nightmare Singularity: You floated asleep six feet above the floor while furniture orbited in shards.', vi: 'Ác mộng Hư không: Bạn lơ lửng giữa phòng trong cơn ngủ mê trong khi đồ đạc vỡ vụn xoay quanh.' },
    powerDelta: 410_000,
    sanityDelta: -7,
    healthDelta: -3,
    threatDelta: 4,
    cashDelta: 0,
    karmaDelta: -2,
  },
  {
    id: 'mev_arms_dealer',
    tone: 'crime',
    icon: 'syndicate',
    text: { en: 'A subterranean arms baron paid handsomely for a single drop of your glowing mutant blood.', vi: 'Ông trùm vũ khí ngầm chi hàng trăm nghìn đô chỉ để mua một giọt huyết thanh dị nhân của bạn.' },
    powerDelta: 90_000,
    sanityDelta: -4,
    healthDelta: -6,
    threatDelta: 6,
    cashDelta: 950_000,
    karmaDelta: -7,
  },
  {
    id: 'mev_healing_cocoon',
    tone: 'positive',
    icon: 'longevity',
    text: { en: 'Your mutated stem cells entered a rapid regeneration cycle, erasing scars and restoring peak vitality.', vi: 'Tế bào gốc đột biến bước vào chu kỳ tái tạo thần tốc, phục hồi hoàn toàn thể trạng đỉnh cao.' },
    powerDelta: 380_000,
    sanityDelta: 8,
    healthDelta: 18,
    threatDelta: 0,
    cashDelta: 0,
    karmaDelta: 2,
  },
  {
    id: 'mev_shadow_council',
    minThreat: 50,
    tone: 'milestone',
    icon: 'politics',
    text: { en: 'World defense ministers held an emergency closed-door summit declaring you an Omega-level anomaly.', vi: 'Hội đồng Quốc phòng toàn cầu họp khẩn xếp bạn vào danh sách Dị nhân Cấp Omega đặc biệt nguy hiểm.' },
    powerDelta: 1_500_000,
    sanityDelta: -6,
    healthDelta: 0,
    threatDelta: 12,
    cashDelta: 0,
    karmaDelta: -5,
  },
  {
    id: 'mev_ancient_monolith',
    tone: 'milestone',
    icon: 'soulOrb',
    text: { en: 'A subterranean tectonic tremor exposed an obsidian monolith resonating with your exact DNA!', vi: 'Cơn địa chấn ngầm làm lộ ra trụ đá hắc diện thạch cộng hưởng hoàn hảo với ADN dị nhân của bạn!' },
    powerDelta: 2_400_000,
    sanityDelta: -5,
    healthDelta: 5,
    threatDelta: 6,
    cashDelta: 0,
    karmaDelta: 0,
  },
];

export const RIVAL_MUTANT_NAMES: string[] = [
  'Kaelen Voss',
  'Sora Kurokawa',
  'Trần Hắc Long',
  'Vespera Nyx',
  'Kang Tae-Hoon',
  'Viktor Morozov',
  'Lê Huyết Ảnh',
  'Aurelia Vance',
];

export const AI_ROBOT_MODELS: Array<{ name: LocalizedText; subtitle: LocalizedText; powerFactor: number; salvageUsd: number }> = [
  {
    name: { en: 'SENTINEL-MK IV Hunter Mech', vi: 'Robot Săn Dị Nhân SENTINEL-MK IV' },
    subtitle: { en: 'Autonomous Anti-Mutant Enforcement Unit', vi: 'Cỗ máy Tác chiến Diệt Dị nhân Tự hành' },
    powerFactor: 0.78,
    salvageUsd: 1_800_000,
  },
  {
    name: { en: 'AEGIS-OMEGA Titan Exosuit', vi: 'Siêu Robot Chiến đấu AEGIS-OMEGA' },
    subtitle: { en: 'Heavy Railgun & EMP Suppression Frame', vi: 'Khung giáp Railgun & Khắc chế Năng lượng EMP' },
    powerFactor: 0.92,
    salvageUsd: 6_500_000,
  },
  {
    name: { en: 'VALKYRIE-X9 Orbital Hunter', vi: 'Robot Săn Mồi Quỹ đạo VALKYRIE-X9' },
    subtitle: { en: 'Adaptive AI Neural-Countermeasure Drone', vi: 'AI Thích nghi Phản đòn Ngoại cảm' },
    powerFactor: 1.05,
    salvageUsd: 18_000_000,
  },
];

// ===================== CLASS KITS (MORTAL & CELESTIAL GOD-TIER) =====================
export interface MutantClassKitSpec {
  archetype: MutantArchetype;
  passiveTitle: LocalizedText;
  passiveDesc: LocalizedText;
  primaryTitle: LocalizedText;
  primaryDesc: LocalizedText;
  activeTitle: LocalizedText;
  activeDesc: LocalizedText;
  celestialUpgradeDesc: LocalizedText;
}

export const MUTANT_CLASS_KITS: Record<MutantArchetype, MutantClassKitSpec> = {
  void_shadow: {
    archetype: 'void_shadow',
    passiveTitle: { en: 'Shadow Dodge (20%)', vi: 'Né Bóng Ảnh (20%)' },
    passiveDesc: {
      en: '20% chance to phase through any enemy bullet with an afterimage distortion and 0.3s invulnerability.',
      vi: '20% cơ hội hóa hư không né mọi viên đạn địch kèm ảo ảnh bóng tối và 0,3 giây bất tử.',
    },
    primaryTitle: { en: 'Shadow AoE Pulse (0.5s)', vi: 'Xung Hư Không Diện Rộng (0,5s)' },
    primaryDesc: {
      en: 'Emits a dark-violet radial shockwave around you every 0.5s, shredding nearby enemies without bullets.',
      vi: 'Phóng vòng sóng tím đen diện rộng quanh người mỗi 0,5 giây, nghiền nát địch xung quanh mà không cần đạn thường.',
    },
    activeTitle: { en: 'Abyssal Rift Collapse', vi: 'Sụp Đổ Khe Nứt Vực Thẳm' },
    activeDesc: {
      en: 'Briefly phases invulnerable, erases nearby bullets, and detonates a void singularity pulling & bursting enemies.',
      vi: 'Bất tử thoáng qua, xóa sạch đạn xung quanh và kích nổ điểm kỳ dị hút toàn bộ địch rồi phát nổ.',
    },
    celestialUpgradeDesc: {
      en: 'Celestial Evolution: 30% Shadow Dodge + planetary dark-matter collapse radius.',
      vi: 'Tiến Hóa Thần Thánh: 30% Né Bóng Ảnh + bán kính sụp đổ vật chất tối cấp hành tinh.',
    },
  },
  omega_plasma: {
    archetype: 'omega_plasma',
    passiveTitle: { en: 'Thermal Meltdown', vi: 'Thiêu Đốt Nhiệt Hạch' },
    passiveDesc: {
      en: 'Beam hits ignite enemies with high-heat Plasma Burn DoT that erupts in splash damage on kill.',
      vi: 'Chùm tia thiêu đốt địch theo thời gian và kích nổ sóng nhiệt lan rộng khi mục tiêu bị tiêu diệt.',
    },
    primaryTitle: { en: 'Continuous Omega Beam (3.0s / 1.0s)', vi: 'Tia Plasma Liên Tục (3,0s / 1,0s)' },
    primaryDesc: {
      en: 'Fires a thick screen-piercing golden-crimson laser continuously for 3.0s followed by a 1.0s recharge.',
      vi: 'Bắn chùm tia năng lượng dày xuyên toàn màn hình trong 3,0 giây, sau đó nạp tụ điện 1,0 giây.',
    },
    activeTitle: { en: 'Solar Core Eruption', vi: 'Bùng Nổ Lõi Mặt Trời' },
    activeDesc: {
      en: 'Unleashes an expanding solar shockwave that vaporizes all enemy projectiles and applies maximum burn.',
      vi: 'Giải phóng sóng xung kích mặt trời bốc hơi toàn bộ đạn địch và áp đặt thiêu đốt tối đa lên chiến trường.',
    },
    celestialUpgradeDesc: {
      en: 'Celestial Evolution: Twin super-wide Omega Beams firing 3.5s with 0.8s capacitor recharge.',
      vi: 'Tiến Hóa Thần Thánh: Song Tia Plasma siêu rộng bắn 3,5 giây và chỉ nạp 0,8 giây.',
    },
  },
  psionic: {
    archetype: 'psionic',
    passiveTitle: { en: 'Psychic Subjugation', vi: 'Khống Chế Tâm Trí' },
    passiveDesc: {
      en: 'Automatically mind-controls 1 enemy unit with a violet ring, turning its weapons on hostile forces.',
      vi: 'Tự động thu phục 1 đơn vị địch bằng vòng sáng tím, buộc nó quay ngược hỏa lực tiêu diệt đồng minh.',
    },
    primaryTitle: { en: 'Psionic Lance Barrage', vi: 'Loạt Thương Ngoại Cảm' },
    primaryDesc: {
      en: 'Projects razor-fast, armor-piercing telekinetic force shards forward along the battlefield.',
      vi: 'Phóng hàng loạt mảnh lực ngoại cảm tốc độ cao xuyên thủng lớp giáp quân địch.',
    },
    activeTitle: { en: 'Telekinetic Reversal', vi: 'Đảo Ngược Ngoại Cảm' },
    activeDesc: {
      en: 'Freezes nearby enemy bullets in midair and launches them violently back into hostile targets.',
      vi: 'Đóng băng đạn địch xung quanh giữa không trung rồi đẩy ngược chúng lao thẳng vào đội hình địch.',
    },
    celestialUpgradeDesc: {
      en: 'Celestial Evolution: Subjugates up to 2 cosmic invaders simultaneously with astral resonance.',
      vi: 'Tiến Hóa Thần Thánh: Khống chế đồng thời 2 thực thể xâm lược vũ trụ bằng cộng hưởng tinh tú.',
    },
  },
  soul_reaper: {
    archetype: 'soul_reaper',
    passiveTitle: { en: 'Soul Siphon (20% Lifesteal) + 20% Bonus XP', vi: 'Hấp Hồn (20% Hút Máu) + 20% XP' },
    passiveDesc: {
      en: '20% Lifesteal on all damage dealt (plus kill siphon) and permanently earns +20% more combat XP for rapid evolution.',
      vi: 'Hút máu 20% trên mọi sát thương gây ra (kèm hồi máu khi hạ địch) và nhận thêm +20% XP chiến đấu để nâng cấp nhanh hơn.',
    },
    primaryTitle: { en: 'Crimson Soul Scythes', vi: 'Lưỡi Hái Linh Hồn Đỏ' },
    primaryDesc: {
      en: 'Unleashes wide sweeping crimson crescent cleave waves that slice cleanly through enemy squads.',
      vi: 'Vung các làn sóng lưỡi hái đỏ hình bán nguyệt rộng chém xuyên đội hình quân địch.',
    },
    activeTitle: { en: "Reaper's Execution Domain", vi: 'Lãnh Địa Hành Quyết Tử Thần' },
    activeDesc: {
      en: 'Manifests an arena-wide spectral scythe storm executing weakened enemies and converting essence to HP.',
      vi: 'Triệu hồi bão lưỡi hái linh hồn khắp đấu trường, kết liễu địch suy yếu và chuyển hóa thành sinh lực.',
    },
    celestialUpgradeDesc: {
      en: 'Celestial Evolution: +35% Bonus XP, amplified astral cleave waves, and enhanced 30% lifesteal.',
      vi: 'Tiến Hóa Thần Thánh: +35% XP thưởng, sóng lưỡi hái tinh tú mở rộng và tăng hút máu lên 30%.',
    },
  },
};

// ===================== 16 CLASS-EXCLUSIVE ROGUELIKE POWER-UP CARDS =====================
export type ClassPowerUpCardId =
  // Void / Shadow
  | 'void_phantom_reflexes'
  | 'void_expanding_abyss'
  | 'void_rapid_pulse'
  | 'void_shadow_decoy'
  // Omega Plasma
  | 'plasma_overcharged_emitter'
  | 'plasma_rapid_capacitor'
  | 'plasma_twin_arrays'
  | 'plasma_scorching_corona'
  // Telekinetic (Psionic)
  | 'psionic_dual_mind'
  | 'psionic_overclocked_thralls'
  | 'psionic_kinetic_barrier'
  | 'psionic_shatter'
  // Soul Reaper
  | 'reaper_insatiable_harvest'
  | 'reaper_crimson_feast'
  | 'reaper_twin_crescents'
  | 'reaper_soul_wisps';

export interface ClassPowerUpCardSpec {
  id: ClassPowerUpCardId;
  archetype: MutantArchetype;
  name: LocalizedText;
  description: LocalizedText;
  badgeText: LocalizedText;
  accentColor: string;
  maxRank: number;
}

export const CLASS_POWER_UP_CARDS: ClassPowerUpCardSpec[] = [
  // --- VOID / SHADOW ---
  {
    id: 'void_phantom_reflexes',
    archetype: 'void_shadow',
    name: { en: 'Phantom Reflexes', vi: 'Phản Xạ Bóng Ảnh' },
    description: {
      en: '+5% Shadow Dodge chance per rank, extending phase-out survivability.',
      vi: 'Tăng +5% tỷ lệ Né Bóng Ảnh mỗi cấp, kéo dài khả năng né đạn bất tử.',
    },
    badgeText: { en: 'DODGE+', vi: 'NÉ ĐÒN+' },
    accentColor: '#818CF8',
    maxRank: 4,
  },
  {
    id: 'void_expanding_abyss',
    archetype: 'void_shadow',
    name: { en: 'Expanding Abyss', vi: 'Vực Thẳm Mở Rộng' },
    description: {
      en: '+25% Shadow AoE Pulse radius and +20% void shockwave damage.',
      vi: 'Tăng +25% bán kính Xung Hư Không và +20% sát thương sóng bóng tối.',
    },
    badgeText: { en: 'RADIUS+', vi: 'PHẠM VI+' },
    accentColor: '#A78BFA',
    maxRank: 4,
  },
  {
    id: 'void_rapid_pulse',
    archetype: 'void_shadow',
    name: { en: 'Rapid Void Pulse', vi: 'Nhịp Hư Không Thần Tốc' },
    description: {
      en: 'Accelerates Shadow Pulse cycle (0.50s → 0.38s → 0.30s → 0.24s).',
      vi: 'Rút ngắn chu kỳ Xung Hư Không (0,50s → 0,38s → 0,30s → 0,24s).',
    },
    badgeText: { en: 'TEMPO+', vi: 'TỐC ĐỘ+' },
    accentColor: '#6366F1',
    maxRank: 3,
  },
  {
    id: 'void_shadow_decoy',
    archetype: 'void_shadow',
    name: { en: 'Shadow Decoy', vi: 'Phân Thân Bóng Tối' },
    description: {
      en: 'Triggering a Shadow Dodge leaves behind a volatile dark clone that detonates on nearby foes.',
      vi: 'Mỗi lần Né Bóng Ảnh để lại phân thân hắc ám tự kích nổ gây sát thương lớn lên địch gần đó.',
    },
    badgeText: { en: 'DECOY', vi: 'PHÂN THÂN' },
    accentColor: '#C084FC',
    maxRank: 3,
  },

  // --- OMEGA PLASMA ---
  {
    id: 'plasma_overcharged_emitter',
    archetype: 'omega_plasma',
    name: { en: 'Overcharged Emitter', vi: 'Đầu Phát Quá Tải' },
    description: {
      en: '+35% Omega Beam width and +22% piercing thermal output per rank.',
      vi: 'Tăng +35% bề rộng Tia Plasma Omega và +22% sát thương xuyên thấu mỗi cấp.',
    },
    badgeText: { en: 'WIDTH+', vi: 'ĐỘ RỘNG+' },
    accentColor: '#F97316',
    maxRank: 4,
  },
  {
    id: 'plasma_rapid_capacitor',
    archetype: 'omega_plasma',
    name: { en: 'Rapid Capacitor', vi: 'Tụ Điện Nạp Nhanh' },
    description: {
      en: 'Cuts Omega Beam recharge downtime from 1.0s down to 0.5s (0.35s at max rank).',
      vi: 'Giảm thời gian nạp Tia Plasma từ 1,0 giây xuống 0,5 giây (0,35 giây ở cấp tối đa).',
    },
    badgeText: { en: 'CHARGE+', vi: 'NẠP NHANH' },
    accentColor: '#FACC15',
    maxRank: 3,
  },
  {
    id: 'plasma_twin_arrays',
    archetype: 'omega_plasma',
    name: { en: 'Twin Plasma Arrays', vi: 'Song Mạch Plasma' },
    description: {
      en: 'Splits the emitter into dual parallel Omega Beams sweeping a wider thermal corridor.',
      vi: 'Tách nguồn phát thành hai Tia Plasma song song quét sạch hành lang chiến trường rộng hơn.',
    },
    badgeText: { en: 'TWIN BEAM', vi: 'SONG TIA' },
    accentColor: '#EF4444',
    maxRank: 3,
  },
  {
    id: 'plasma_scorching_corona',
    archetype: 'omega_plasma',
    name: { en: 'Scorching Corona', vi: 'Nhật Hoa Thiêu Đốt' },
    description: {
      en: '+50% Thermal Meltdown burn DoT and wider solar explosion radius on kill.',
      vi: 'Tăng +50% sát thương Thiêu Đốt Nhiệt Hạch và mở rộng vùng nổ lan khi địch bị tiêu diệt.',
    },
    badgeText: { en: 'BURN+', vi: 'THIÊU ĐỐT+' },
    accentColor: '#FB923C',
    maxRank: 4,
  },

  // --- TELEKINETIC (PSIONIC) ---
  {
    id: 'psionic_dual_mind',
    archetype: 'psionic',
    name: { en: 'Dual Mind Control', vi: 'Song Trùng Khống Chế' },
    description: {
      en: 'Increases simultaneous subjugated enemy allies (+1 max ally per rank) and speeds re-conversion.',
      vi: 'Tăng số lượng quân địch bị khống chế đồng thời (+1 đồng minh mỗi cấp) và rút ngắn hồi chiêu.',
    },
    badgeText: { en: '+ALLY', vi: '+ĐỒNG MINH' },
    accentColor: '#A855F7',
    maxRank: 3,
  },
  {
    id: 'psionic_overclocked_thralls',
    archetype: 'psionic',
    name: { en: 'Overclocked Thralls', vi: 'Cường Hóa Con Rối' },
    description: {
      en: 'Subjugated enemy units gain +60% fire rate, +60% damage, and reinforced shields.',
      vi: 'Đơn vị địch bị khống chế nhận +60% tốc độ bắn, +60% sát thương và giáp cường hóa.',
    },
    badgeText: { en: 'THRALL+', vi: 'CƯỜNG HÓA' },
    accentColor: '#D946EF',
    maxRank: 4,
  },
  {
    id: 'psionic_kinetic_barrier',
    archetype: 'psionic',
    name: { en: 'Kinetic Barrier', vi: 'Khiên Động Lực' },
    description: {
      en: 'Generates a recharging telekinetic barrier blocking 1 incoming bullet every 6s (faster per rank).',
      vi: 'Tạo lớp khiên động lực tự hồi chặn 1 viên đạn địch mỗi 6 giây (nhanh hơn theo cấp).',
    },
    badgeText: { en: 'SHIELD', vi: 'KHIÊN' },
    accentColor: '#38BDF8',
    maxRank: 3,
  },
  {
    id: 'psionic_shatter',
    archetype: 'psionic',
    name: { en: 'Psionic Shatter', vi: 'Nổ Vỡ Tâm Linh' },
    description: {
      en: 'When a mind-controlled unit is destroyed, it detonates in a massive psychic shockwave.',
      vi: 'Khi đơn vị bị khống chế bị phá hủy, nó phát nổ tạo sóng xung kích tâm linh diện rộng.',
    },
    badgeText: { en: 'BLAST', vi: 'PHÁT NỔ' },
    accentColor: '#E879F9',
    maxRank: 3,
  },

  // --- SOUL REAPER ---
  {
    id: 'reaper_insatiable_harvest',
    archetype: 'soul_reaper',
    name: { en: 'Insatiable Harvest', vi: 'Thu Hoạch Vô Tận' },
    description: {
      en: 'Amplifies combat XP bonus from +20% up to +35% (+15% per rank) for relentless level-ups.',
      vi: 'Tăng phần thưởng XP chiến đấu từ +20% lên +35% (+15% mỗi cấp) để tiến hóa cực nhanh.',
    },
    badgeText: { en: 'XP+', vi: 'XP+' },
    accentColor: '#F59E0B',
    maxRank: 3,
  },
  {
    id: 'reaper_crimson_feast',
    archetype: 'soul_reaper',
    name: { en: 'Crimson Feast', vi: 'Đại Tiệc Huyết Hồn' },
    description: {
      en: 'Doubles Soul Siphon HP restoration per kill and adds temporary overheal resilience.',
      vi: 'Gấp đôi lượng HP hồi phục từ Hấp Hồn mỗi khi hạ địch và tăng sức chống chịu.',
    },
    badgeText: { en: 'HEAL x2', vi: 'HỒI MÁU x2' },
    accentColor: '#10B981',
    maxRank: 3,
  },
  {
    id: 'reaper_twin_crescents',
    archetype: 'soul_reaper',
    name: { en: 'Twin Crescent Scythes', vi: 'Song Nguyệt Lưỡi Hái' },
    description: {
      en: 'Unleashes wider multi-wave crimson scythe arcs with faster cleave tempo.',
      vi: 'Phóng đồng thời nhiều làn sóng lưỡi hái đỏ rộng hơn với nhịp chém nhanh hơn.',
    },
    badgeText: { en: 'CLEAVE+', vi: 'CHÉM RỘNG' },
    accentColor: '#F43F5E',
    maxRank: 4,
  },
  {
    id: 'reaper_soul_wisps',
    archetype: 'soul_reaper',
    name: { en: 'Vengeful Soul Wisps', vi: 'Oán Hồn Tự Truy Đuổi' },
    description: {
      en: 'Summons orbiting spirit orbs that automatically lock on and rip into nearby enemies.',
      vi: 'Triệu hồi các cầu linh hồn xoay quanh cơ thể, tự động khóa mục tiêu và lao vào địch gần nhất.',
    },
    badgeText: { en: 'WISPS', vi: 'OÁN HỒN' },
    accentColor: '#FB7185',
    maxRank: 4,
  },
];

export function getClassPowerUpCards(archetype: MutantArchetype): ClassPowerUpCardSpec[] {
  return CLASS_POWER_UP_CARDS.filter((c) => c.archetype === archetype);
}

// ===================== GROUNDED BIOPUNK / SCI-FI MUTANT ANNUAL LIFE EVENTS =====================
// 100% serious, grounded events replacing generic civilian events during Mutant runs.

export const MUTANT_DORMANT_EVENTS: GameEvent[] = [
  {
    id: 'mut_dormant_mri_anomaly',
    minAge: 1,
    maxAge: 16,
    category: 'mutant',
    icon: 'sanityStabilize',
    requiresLivingParent: true,
    title: { en: 'Unexplained Pediatric Scan Anomaly', vi: 'Bất Thường Trong Bản Chụp Y Tế Nhi Khoa' },
    prompt: {
      en: 'During a routine hospital checkup, the electroencephalogram spiked off the chart and overloaded two monitor leads. The attending physician quietly asked your parents to sign a referral to a federal genetics clinic.',
      vi: 'Trong buổi khám sức khỏe định kỳ, máy đo điện não đồ tăng vọt vượt thang đo và làm chập hai đầu cảm biến. Bác sĩ trực lặng lẽ đề nghị cha mẹ bạn ký giấy chuyển viện tới viện di truyền liên bang.',
    },
    choices: [
      {
        id: 'decline_transfer',
        label: { en: 'Have your parents decline and leave quietly', vi: 'Nhờ cha mẹ từ chối và lặng lẽ rời bệnh viện' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Your parents blamed faulty hospital wiring and kept your file out of national registries, though their quiet worry lingered for months.',
              vi: 'Cha mẹ bạn viện lý do thiết bị bệnh viện lỗi để giữ hồ sơ của bạn khỏi hệ thống giám sát quốc gia, dù nỗi lo âm thầm kéo dài nhiều tháng.',
            },
            effects: { sanity: 3, threat: -3, happiness: -2, power: 150 },
          },
        ],
      },
      {
        id: 'submit_bloodwork',
        label: { en: 'Submit to private follow-up bloodwork', vi: 'Chấp nhận xét nghiệm máu chuyên sâu bí mật' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The private clinic flagged a dormant chromosomal divergence. The doctors prescribed heavy sedatives and quietly filed a sealed anomaly report.',
              vi: 'Phòng khám ghi nhận sai lệch nhiễm sắc thể tiềm ẩn. Các bác sĩ kê thuốc an thần liều nhẹ và lặng lẽ lưu một báo cáo niêm phong.',
            },
            effects: { health: 4, smarts: 3, threat: 5, sanity: -3, power: 320 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_dormant_power_surge',
    minAge: 2,
    maxAge: 16,
    category: 'mutant',
    icon: 'mutantAwakening',
    requiresLivingParent: true,
    title: { en: 'Localized Grid Fluctuation', vi: 'Biến Động Lưới Điện Cục Bộ' },
    prompt: {
      en: 'While you suffered a high fever at night, every fluorescent bulb on your street flickered in unison and the temperature in your bedroom plunged ten degrees below ambient.',
      vi: 'Trong một đêm bạn sốt cao, toàn bộ đèn huỳnh quang dọc khu phố đồng loạt nhấp nháy còn nhiệt độ trong phòng ngủ giảm sâu đột ngột mười độ.',
    },
    choices: [
      {
        id: 'breathe_control',
        label: { en: 'Focus on slow breathing until the tremor subsides', vi: 'Tập trung điều hòa nhịp thở cho tới khi dịu lại' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Through sheer concentration, the static in the air settled before neighbors alerted the utility inspectors.',
              vi: 'Nhờ kiểm soát nhịp thở, dòng tĩnh điện trong không khí dần lắng xuống trước khi hàng xóm kịp báo nhân viên điện lực.',
            },
            effects: { sanity: 5, smarts: 2, power: 260 },
          },
        ],
      },
      {
        id: 'let_it_vent',
        label: { en: 'Let the biological pressure discharge into the room', vi: 'Để luồng áp suất sinh học tự giải phóng ra xung quanh' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The bedroom window cracked from thermal shock and a neighborhood transformer blew, leaving your family shaken.',
              vi: 'Cửa kính phòng ngủ rạn nứt vì sốc nhiệt và trạm biến áp gần nhà nổ cầu chì, khiến cả gia đình bàng hoàng.',
            },
            effects: { power: 550, threat: 4, sanity: -4, health: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_dormant_school_screening',
    minAge: 6,
    maxAge: 16,
    category: 'mutant',
    icon: 'intelligence',
    title: { en: 'Mandatory School Biometric Screening', vi: 'Đợt Sàng Lọc Sinh Trắc Học Bắt Buộc Tại Trường' },
    prompt: {
      en: 'Unmarked ministry vans arrived at your school conducting "public health biometric scans." When the optical scanner hovered near your temple, its diagnostic LED flashed amber.',
      vi: 'Những chiếc xe chuyên dụng không biển hiệu của bộ y tế xuất hiện tại trường tiến hành "sàng lọc sinh trắc học cộng đồng". Khi máy quét đưa gần thái dương bạn, đèn chẩn đoán chuyển vàng.',
    },
    choices: [
      {
        id: 'feign_nausea',
        label: { en: 'Feign sudden dizziness to cut the scan short', vi: 'Giả vờ chóng mặt đột ngột để ngắt quá trình quét' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The nurse escorted you out before the secondary telemetry upload completed. Your file remained marked inconclusive.',
              vi: 'Y tá đưa bạn rời hàng trước khi dữ liệu chi tiết kịp truyền về trung tâm. Hồ sơ của bạn chỉ được ghi nhận là chưa đủ cơ sở.',
            },
            effects: { smarts: 3, sanity: 2, threat: -2 },
          },
        ],
      },
      {
        id: 'endure_scan',
        label: { en: 'Sit motionless and endure the full calibration', vi: 'Ngồi bất động chịu đựng toàn bộ chu trình đo' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The technician stared silently at the waveform printout, tucked it into a red folder, and dismissed you without comment.',
              vi: 'Kỹ thuật viên nhìn chằm chằm vào bản in dạng sóng, kẹp nó vào bìa hồ sơ đỏ rồi cho bạn về lớp mà không giải thích.',
            },
            effects: { threat: 6, sanity: -4, power: 400 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_dormant_parents_fear',
    minAge: 5,
    maxAge: 16,
    category: 'mutant',
    icon: 'relationships',
    requiresLivingParent: true,
    title: { en: 'Whispered Conversation Behind Closed Doors', vi: 'Cuộc Đối Thoại Thì Thầm Sau Cánh Cửa Đóng Kín' },
    prompt: {
      en: 'Late at night you overheard your parents arguing softly over printed news clippings about "Containment Facilities" and whether keeping you at home puts the neighborhood in danger.',
      vi: 'Nửa đêm, bạn tình cờ nghe thấy cha mẹ tranh luận nhỏ giọng bên những mẩu tin in về "Cơ sở Phong tỏa" và băn khoăn liệu giữ bạn ở nhà có gây nguy hiểm hay không.',
    },
    choices: [
      {
        id: 'reassure_parents',
        label: { en: 'Step in calmly and promise to stay disciplined', vi: 'Bước vào bình tĩnh và cam kết sẽ tự kiềm chế bản thân' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Your composure eased their panic. Your parents vowed never to hand you over to state containment authorities.',
              vi: 'Sự điềm tĩnh của bạn giúp họ bớt hoảng loạn. Cha mẹ bạn thề sẽ không bao giờ giao bạn cho cơ quan phong tỏa.',
            },
            effects: { happiness: 6, sanity: 5 },
          },
        ],
      },
      {
        id: 'withdraw_silently',
        label: { en: 'Retreat to your room and guard your thoughts', vi: 'Lặng lẽ quay về phòng và khép kín nội tâm' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'You learned early that relying on anyone else is a liability. Solitude sharpened your mental focus at the cost of warmth.',
              vi: 'Bạn sớm nhận ra sự phụ thuộc vào người khác là rủi ro. Sự cô lập rèn luyện tâm trí sắc bén nhưng khiến khoảng cách gia đình lớn dần.',
            },
            effects: { smarts: 4, happiness: -5, sanity: -2, power: 280 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_dormant_metal_compass',
    minAge: 4,
    maxAge: 15,
    category: 'mutant',
    icon: 'studyHarder',
    title: { en: 'Science Lab Instrument Interference', vi: 'Nhiễu Loạn Thiết Bị Phòng Thí Nghiệm' },
    prompt: {
      en: 'During science class, every magnetic compass and digital scale within three meters of your desk drifted unpredictably whenever your pulse accelerated.',
      vi: 'Trong tiết thực hành khoa học, mọi la bàn từ tính và cân điện tử trong bán kính ba mét quanh bàn bạn đều dao động bất thường mỗi khi nhịp tim bạn tăng.',
    },
    choices: [
      {
        id: 'mask_effect',
        label: { en: 'Step back from the bench and stay inconspicuous', vi: 'Lùi khỏi bàn thí nghiệm để tránh bị chú ý' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The teacher blamed cheap lab hardware. You quietly recorded the threshold of your dormant bio-field in a private notebook.',
              vi: 'Giáo viên cho rằng dụng cụ phòng thí nghiệm kém chất lượng. Bạn âm thầm ghi chép ngưỡng trường sinh học tiềm ẩn vào sổ riêng.',
            },
            effects: { smarts: 4, sanity: 3, power: 200 },
          },
        ],
      },
      {
        id: 'test_threshold',
        label: { en: 'Subtly push the interference to measure its range', vi: 'Thử đẩy nhẹ mức nhiễu để đo phạm vi ảnh hưởng' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'A glass beaker hairline-fractured on the counter. Two classmates looked at you with uneasy suspicion.',
              vi: 'Một cốc thủy tinh rạn chân chim trên mặt bàn. Hai bạn cùng lớp nhìn bạn với ánh mắt đầy nghi ngại.',
            },
            effects: { power: 420, smarts: 2, threat: 3, happiness: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_dormant_sleep_tremor',
    minAge: 3,
    maxAge: 16,
    category: 'mutant',
    icon: 'sanity',
    title: { en: 'Nocturnal Neural Resonance', vi: 'Cộng Hưởng Thần Kinh Về Đêm' },
    prompt: {
      en: 'For a week straight, vivid low-frequency hums woke you at 3:00 AM, accompanied by faint static discharge across your fingertips and mild nosebleeds.',
      vi: 'Suốt một tuần liền, những âm thanh tần số thấp đánh thức bạn lúc 3 giờ sáng, kèm theo tia tĩnh điện mờ ở đầu ngón tay và chảy máu cam nhẹ.',
    },
    choices: [
      {
        id: 'cold_compress',
        label: { en: 'Apply cold compresses and ground your nervous system', vi: 'Chườm lạnh và tập bài tập ổn định hệ thần kinh' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The headaches subsided over several nights, leaving your dormant mutation calmer and more resilient.',
              vi: 'Những cơn đau đầu dần lắng xuống sau vài đêm, giúp nguồn đột biến tiềm ẩn ổn định và bền bỉ hơn.',
            },
            effects: { health: 4, sanity: 5, power: 180 },
          },
        ],
      },
      {
        id: 'trace_frequency',
        label: { en: 'Listen closely to the resonance until dawn', vi: 'Lắng nghe tần số cộng hưởng cho tới bình minh' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'You lost sleep and felt drained, yet you grasped how your body channels ambient bio-energy before awakening.',
              vi: 'Bạn mất ngủ và kiệt sức nhẹ, nhưng đã nắm được cách cơ thể dẫn truyền năng lượng sinh học trước ngưỡng thức tỉnh.',
            },
            effects: { power: 500, health: -3, sanity: -4, smarts: 3 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_dormant_neighborhood_watchers',
    minAge: 7,
    maxAge: 16,
    category: 'mutant',
    icon: 'aiRobot',
    title: { en: 'Unmarked Sedan Near the Bus Stop', vi: 'Chiếc Xe Không Biển Đỗ Gần Trạm Xe Buýt' },
    prompt: {
      en: 'Three days in a row, a matte-gray sedan with tinted glass and a roof-mounted thermal dish parked across from your walk home from school.',
      vi: 'Ba ngày liên tiếp, một chiếc sedan màu xám mờ dán kính tối màu gắn ăng-ten cảm biến nhiệt đỗ đối diện tuyến đường đi học về của bạn.',
    },
    choices: [
      {
        id: 'alter_route',
        label: { en: 'Change routes through crowded transit corridors', vi: 'Đổi lộ trình qua các khu vực giao thông đông người' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Dense crowd thermal signatures masked your anomalous reading. By Friday, the surveillance car vanished.',
              vi: 'Tín hiệu nhiệt từ đám đông che khuất chỉ số bất thường của bạn. Tới thứ Sáu, chiếc xe giám sát đã biến mất.',
            },
            effects: { smarts: 4, threat: -4, sanity: 3 },
          },
        ],
      },
      {
        id: 'stare_back',
        label: { en: 'Memorize the license plate and maintain composure', vi: 'Ghi nhớ biển số xe và giữ thái độ bình thản' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The occupants pulled away slowly once they realized you had spotted their telemetry sweep.',
              vi: 'Những người bên trong từ từ lái xe rời đi khi nhận ra bạn đã phát hiện thiết bị đo đạc của họ.',
            },
            effects: { sanity: 2, threat: 3, smarts: 2, power: 240 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_dormant_clinic_suppressant',
    minAge: 8,
    maxAge: 16,
    category: 'mutant',
    icon: 'clinicPrivate',
    title: { en: 'Experimental Stabilizer Prescription', vi: 'Đơn Thuốc Ổn Định Di Truyền Thử Nghiệm' },
    prompt: {
      en: 'A sympathetic family doctor offered an off-label neuro-stabilizer designed to keep latent mutant markers invisible on standard hospital blood panels.',
      vi: 'Một bác sĩ gia đình đáng tin cậy đề nghị loại thuốc ổn định thần kinh ngoài danh mục nhằm che giấu dấu ấn đột biến tiềm ẩn trên xét nghiệm máu thông thường.',
    },
    choices: [
      {
        id: 'take_course',
        label: { en: 'Take the measured stabilizer course', vi: 'Sử dụng liệu trình ổn định theo đúng liều lượng' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Your biomarkers normalized for the year, giving you breathing room to grow up safely without triggering containment flags.',
              vi: 'Các chỉ số sinh học trở lại bình thường suốt cả năm, giúp bạn lớn lên an toàn mà không kích hoạt cảnh báo phong tỏa.',
            },
            effects: { health: 5, sanity: 6, threat: -5 },
          },
        ],
      },
      {
        id: 'refuse_drugs',
        label: { en: 'Refuse chemical suppression and adapt naturally', vi: 'Từ chối ức chế hóa học và tự thích nghi tự nhiên' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Your latent cellular density climbed steadily through adolescence, though the pressure behind your eyes grew sharper.',
              vi: 'Mật độ năng lượng tế bào tăng dần theo tuổi thiếu niên, dù cảm giác căng tức thần kinh ngày càng rõ rệt.',
            },
            effects: { power: 600, sanity: -3, threat: 2 },
          },
        ],
      },
    ],
  },
];

export const MUTANT_AWAKENED_EVENTS: GameEvent[] = [
  {
    id: 'mut_awakened_underground_network',
    minAge: 12,
    maxAge: 120,
    category: 'mutant',
    icon: 'mindInfiltration',
    title: { en: 'Underground Mutant Relay Contact', vi: 'Liên Lạc Từ Mạng Lưới Dị Nhân Ngầm' },
    prompt: {
      en: 'An encrypted burner message invited you to a subterranean safe room run by awakened anomalies who trade false identities, scanner jammers, and survival intelligence.',
      vi: 'Một tin nhắn mã hóa mời bạn tới căn hầm an toàn của mạng lưới dị nhân đã thức tỉnh—nơi trao đổi giấy tờ giả, thiết bị gây nhiễu cảm biến và tin tình báo sinh tồn.',
    },
    choices: [
      {
        id: 'exchange_intel',
        label: { en: 'Attend carefully and trade surveillance telemetry', vi: 'Tham dự thận trọng và trao đổi dữ liệu giám sát' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The cell shared containment patrol schedules and a clean transit cipher, reducing agency heat while refining your discipline.',
              vi: 'Tổ chức chia sẻ lịch tuần tra của cục phong tỏa và bộ mã che dấu danh tính, giúp giảm mức đe dọa và củng cố kỹ năng kiểm soát.',
            },
            effects: { threat: -8, sanity: 6, smarts: 3, power: 180_000 },
          },
        ],
      },
      {
        id: 'reject_contact',
        label: { en: 'Burn the relay address—trust nobody', vi: 'Hủy địa chỉ liên lạc—không tin tưởng bất kỳ ai' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Two weeks later, tactical units raided that sector. Your caution kept you off the capture manifest.',
              vi: 'Hai tuần sau, lực lượng đặc nhiệm đột kích khu vực đó. Sự cảnh giác đã giữ bạn ngoài danh sách truy nã.',
            },
            effects: { sanity: 4, threat: -4, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_containment_sweep',
    minAge: 13,
    maxAge: 120,
    category: 'mutant',
    icon: 'aiRobot',
    title: { en: 'Covert Containment Agency Sweep', vi: 'Chiến Dịch Quét Ngầm Của Cục Phong Tỏa' },
    prompt: {
      en: 'Plainclothes agents from the Anomaly Containment Directorate sealed both exits of the metro station with portable bio-resonance scanners.',
      vi: 'Các đặc vụ mặc thường phục thuộc Cục Kiểm soát Dị nhân phong tỏa hai lối ra ga tàu điện ngầm bằng máy quét cộng hưởng sinh học di động.',
    },
    choices: [
      {
        id: 'suppress_signature',
        label: { en: 'Compress your bio-signature and slip through the crowd', vi: 'Nén kín tín hiệu sinh học và hòa vào dòng người' },
        outcomes: [
          {
            weight: 0.72,
            text: {
              en: 'You held your cellular output near baseline until you cleared the turnstiles, walking away undetected.',
              vi: 'Bạn nén năng lượng tế bào về ngưỡng người thường cho tới khi qua cổng soát vé và rời đi hoàn toàn an toàn.',
            },
            effects: { sanity: 5, smarts: 3, threat: -6, power: 120_000 },
          },
          {
            weight: 0.28,
            text: {
              en: 'A scanner chirped as you passed; you triggered a brief blackout to break line of sight and escape.',
              vi: 'Một máy quét phát tín hiệu khi bạn đi qua; bạn buộc phải gây mất điện cục bộ trong tích tắc để thoát thân.',
            },
            effects: { threat: 9, sanity: -4, power: 260_000 },
          },
        ],
      },
      {
        id: 'disable_scanners',
        label: { en: 'Overload their portable array from the shadows', vi: 'Làm quá tải dàn máy quét từ trong bóng tối' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Their diagnostic rigs sparked dead simultaneously, allowing dozens of unregistered civilians and yourself to disperse—at the cost of higher agency alert.',
              vi: 'Toàn bộ thiết bị đo đồng loạt chập mạch, giúp bạn cùng nhiều người khác phân tán an toàn—nhưng đẩy báo động cục phong tỏa lên cao.',
            },
            effects: { power: 420_000, threat: 10, karma: 4, sanity: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_black_suppressant',
    minAge: 14,
    maxAge: 120,
    category: 'mutant',
    icon: 'sanityStabilize',
    title: { en: 'Black-Market Genetic Suppressant Broker', vi: 'Đầu Mối Huyết Thanh Ức Chế Chợ Đen' },
    prompt: {
      en: 'A former bio-defense chemist offered military-grade neural stabilizers that calm severe mutation feedback loops—or a raw catalyst serum that accelerates cellular yield at serious psychological cost.',
      vi: 'Một cựu chuyên gia hóa sinh quốc phòng chào bán huyết thanh ổn định thần kinh cấp quân sự giúp làm dịu cơn phản chấn đột biến—hoặc chất xúc tác thô giúp tăng tốc năng lượng nhưng gây tổn thương tâm lý nặng.',
    },
    choices: [
      {
        id: 'buy_stabilizer',
        label: { en: 'Purchase the neural stabilizer (-{usd:8000})', vi: 'Mua huyết thanh ổn định thần kinh (-{usd:8000})' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The pharmaceutical-grade compound steadied your synaptic firing and eased weeks of cognitive static.',
              vi: 'Hợp chất đạt chuẩn dược phẩm giúp ổn định xung thần kinh và xoa dịu hàng tuần căng thẳng nhận thức.',
            },
            effects: { cash: -8000, sanity: 18, health: 8, threat: -4 },
          },
        ],
      },
      {
        id: 'take_catalyst',
        label: { en: 'Acquire the raw cellular catalyst (-{usd:12000})', vi: 'Mua chất xúc tác tế bào thô (-{usd:12000})' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Your energy core expanded violently through a feverish night, amplifying output while leaving razor-thin mental clarity.',
              vi: 'Lõi năng lượng mở rộng dữ dội suốt đêm sốt cao, nâng mạnh công suất nhưng khiến độ tỉnh táo suy giảm rõ rệt.',
            },
            effects: { cash: -12000, power: 850_000, sanity: -12, health: -5, threat: 5 },
          },
        ],
      },
      {
        id: 'walk_away',
        label: { en: 'Decline unregulated compounds', vi: 'Từ chối các hợp chất không qua kiểm định' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'You kept your biology uncompromised and left before undercover buyers moved in.',
              vi: 'Bạn giữ cơ thể không phụ thuộc hóa chất lạ và rút lui trước khi nhóm đặc vụ chìm ập tới.',
            },
            effects: { sanity: 3, smarts: 2 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_bridge_collapse',
    minAge: 14,
    maxAge: 110,
    category: 'mutant',
    icon: 'mutantHub',
    title: { en: 'Ethical Dilemma: Commuter Tunnel Collapse', vi: 'Tình Thế Tiến Thoái Lưỡng Nan: Sập Hầm Giao Thông' },
    prompt: {
      en: 'A structural girder failed inside a crowded commuter tunnel directly ahead of you. Using your powers in full view of dashcams could save dozens of lives—but would immediately expose your identity to national intelligence.',
      vi: 'Một dầm chịu lực gãy sập ngay trong đường hầm giao thông đông đúc trước mắt bạn. Dùng năng lực trước hàng chục camera hành trình có thể cứu nhiều sinh mạng—nhưng sẽ lập tức lộ diện trước tình báo quốc gia.',
    },
    choices: [
      {
        id: 'intervene_publicly',
        label: { en: 'Use your powers to hold the debris until commuters escape', vi: 'Dùng năng lực chống đỡ mảng sập để người dân thoát ra' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Everyone cleared the tunnel alive. Within an hour, blurred dashcam footage circulated across emergency defense channels.',
              vi: 'Mọi người đều thoát khỏi hầm an toàn. Chỉ một giờ sau, đoạn video mờ từ camera hành trình đã xuất hiện trên kênh quốc phòng khẩn cấp.',
            },
            effects: { karma: 18, sanity: 10, happiness: 8, threat: 14, power: 300_000 },
          },
        ],
      },
      {
        id: 'stay_hidden',
        label: { en: 'Maintain strict secrecy and slip out with the crowd', vi: 'Giữ kín thân phận tuyệt đối và rút theo dòng người' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Your cover remained intact and containment satellites detected nothing—yet the sirens haunted your thoughts for months.',
              vi: 'Vỏ bọc của bạn hoàn toàn nguyên vẹn và vệ tinh giám sát không phát hiện gì—nhưng tiếng còi cứu thương ám ảnh tâm trí suốt nhiều tháng.',
            },
            effects: { threat: -5, karma: -10, sanity: -7, happiness: -6 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_rogue_clash',
    minAge: 15,
    maxAge: 120,
    category: 'mutant',
    icon: 'mutantRival',
    title: { en: 'Territorial Clash With a Rogue Anomaly', vi: 'Đụng Độ Lãnh Thổ Với Dị Nhân Lưu Vong' },
    prompt: {
      en: 'An unstable awakened mutant cornered you in an abandoned industrial yard, accusing you of drawing military drones into their district and demanding you surrender your territory.',
      vi: 'Một dị nhân mất kiểm soát chặn đường bạn tại khu nhà xưởng bỏ hoang, cáo buộc bạn kéo máy bay trinh sát quân sự vào khu vực và đòi bạn rời khỏi thành phố.',
    },
    choices: [
      {
        id: 'overwhelm_rogue',
        label: { en: 'Overpower them cleanly and siphon stray energy', vi: 'Áp đảo dứt khoát và hấp thụ nguồn năng lượng dư thừa' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'You neutralized their barrage in seconds and absorbed the residual discharge before tactical responders arrived.',
              vi: 'Bạn vô hiệu hóa đợt công kích trong vài giây và hấp thụ phần năng lượng dư thừa trước khi đội phản ứng nhanh kéo tới.',
            },
            effects: { power: 650_000, health: -4, threat: 7, sanity: -4 },
          },
        ],
      },
      {
        id: 'negotiate_ceasefire',
        label: { en: 'De-escalate and share patrol blind-spots', vi: 'Hạ nhiệt căng thẳng và chia sẻ điểm mù tuần tra' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Recognizing mutual risk, the rogue stood down and passed along encrypted police scanner frequencies.',
              vi: 'Nhận thức được rủi ro chung, dị nhân kia rút lui và gửi lại tần số mã hóa của lực lượng tuần tra.',
            },
            effects: { sanity: 6, threat: -6, smarts: 3, power: 150_000 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_sanity_strain',
    minAge: 14,
    maxAge: 120,
    category: 'mutant',
    icon: 'sanity',
    title: { en: 'Acute Bio-Neural Overload', vi: 'Quá Tải Thần Kinh Sinh Học Cấp Tính' },
    prompt: {
      en: 'Sustained cellular output pushed your nervous system past safe tolerances: metallic tastes, fragmented sleep, and involuntary micro-discharges whenever your heart rate climbed.',
      vi: 'Công suất tế bào duy trì ở mức cao đẩy hệ thần kinh vượt ngưỡng an toàn: giấc ngủ đứt quãng, ù tai kéo dài và phát xung ngoài ý muốn mỗi khi căng thẳng.',
    },
    choices: [
      {
        id: 'isolation_protocol',
        label: { en: 'Enter a week-long sensory isolation protocol', vi: 'Thực hiện quy trình cách ly tĩnh tâm suốt một tuần' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Stripping away urban noise allowed your cortical rhythms to recalibrate cleanly.',
              vi: 'Tách biệt khỏi nhiễu loạn đô thị giúp nhịp sóng vỏ não của bạn tái cân bằng hoàn toàn.',
            },
            effects: { sanity: 15, health: 6, threat: -4 },
          },
        ],
      },
      {
        id: 'channel_overload',
        label: { en: 'Channel the overload into raw mutation expansion', vi: 'Dẫn luồng quá tải để cưỡng ép mở rộng giới hạn năng lực' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Your output surged dramatically, though a persistent migraine reminded you how fragile mental discipline can be.',
              vi: 'Giới hạn sức mạnh tăng vọt rõ rệt, nhưng cơn đau nửa đầu dai dẳng nhắc nhở ranh giới mong manh của sự tỉnh táo.',
            },
            effects: { power: 920_000, sanity: -11, health: -5, threat: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_corporate_biolab',
    minAge: 17,
    maxAge: 110,
    category: 'mutant',
    icon: 'rnd',
    title: { en: 'Defense Contractor Recruitment Offer', vi: 'Lời Mời Tuyển Dụng Từ Tập Đoàn Quốc Phòng' },
    prompt: {
      en: 'A private aerospace-defense executive tracked your anomaly profile and offered a lucrative off-books retainer in exchange for periodic cellular tissue samples.',
      vi: 'Giám đốc một tập đoàn quốc phòng tư nhân lần ra hồ sơ dị thường của bạn và đề nghị khoản thù lao ngoài sổ sách rất lớn để đổi lấy mẫu mô tế bào định kỳ.',
    },
    choices: [
      {
        id: 'sell_diluted_sample',
        label: { en: 'Sell a degraded sample through an intermediary', vi: 'Bán mẫu tế bào đã suy giảm hoạt tính qua trung gian' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The wire transfer cleared cleanly while their lab struggled to replicate inert genetic fragments.',
              vi: 'Khoản chuyển khoản hoàn tất êm đẹp trong khi phòng thí nghiệm của họ không thể nhân bản đoạn gen suy yếu.',
            },
            effects: { cash: 185_000, smarts: 3, threat: 5, sanity: -2 },
          },
        ],
      },
      {
        id: 'erase_dossier',
        label: { en: 'Refuse and force them to purge their dossier', vi: 'Từ chối và buộc họ xóa sạch hồ sơ theo dõi' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'A single quiet demonstration of your powers in their parking garage convinced the executive to wipe every server backup.',
              vi: 'Chỉ một màn phô diễn năng lực lặng lẽ tại hầm đỗ xe đủ khiến vị giám đốc lập tức xóa sạch toàn bộ bản sao lưu dữ liệu.',
            },
            effects: { threat: -7, sanity: 5, power: 240_000 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_satellite_thermal',
    minAge: 16,
    maxAge: 120,
    category: 'mutant',
    icon: 'bulletHell',
    title: { en: 'Orbital Thermal Anomaly Lock', vi: 'Khóa Mục Tiêu Nhiệt Từ Vệ Tinh Quỹ Đạo' },
    prompt: {
      en: 'A high-altitude reconnaissance satellite began tracking anomalous thermal and electromagnetic spikes across your postal district.',
      vi: 'Một vệ tinh trinh sát tầm cao bắt đầu theo dõi các đỉnh bức xạ nhiệt và điện từ bất thường trong khu vực sinh sống của bạn.',
    },
    choices: [
      {
        id: 'relocate_subsurface',
        label: { en: 'Relocate temporarily below reinforced concrete', vi: 'Tạm lánh xuống khu vực có kết cấu bê tông cốt thép dày' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Subterranean shielding broke the orbital lock until the satellite pass drifted out of sector.',
              vi: 'Lớp chắn ngầm cắt đứt tín hiệu khóa mục tiêu cho tới khi vệ tinh trôi khỏi quỹ đạo vùng.',
            },
            effects: { threat: -9, sanity: 4, smarts: 2 },
          },
        ],
      },
      {
        id: 'jam_transponder',
        label: { en: 'Emit an upward pulse to blind the optical array', vi: 'Phát xung hướng lên làm mù cảm biến quang học vệ tinh' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'You fried the satellite sensor module cleanly, gaining combat mastery while escalating defense readiness.',
              vi: 'Bạn đánh hỏng mô-đun cảm biến vệ tinh gọn gàng, nâng cao năng lực kiểm soát nhưng khiến mức báo động quốc phòng tăng vọt.',
            },
            effects: { power: 580_000, threat: 12, sanity: -3 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_journalist_trail',
    minAge: 18,
    maxAge: 110,
    category: 'mutant',
    icon: 'worldNews',
    title: { en: 'Investigative Journalist on Your Trail', vi: 'Nhà Báo Điều Tra Lần Theo Dấu Vết' },
    prompt: {
      en: 'An independent investigative reporter connected three unexplained power outages to your past addresses and asked for an off-the-record interview.',
      vi: 'Một nhà báo điều tra độc lập nối kết ba sự cố mất điện bí ẩn với những nơi bạn từng cư trú và đề nghị một cuộc phỏng vấn không ghi danh.',
    },
    choices: [
      {
        id: 'misdirect_story',
        label: { en: 'Plant plausible technical documentation to misdirect them', vi: 'Cung cấp tài liệu kỹ thuật hợp lý để đánh lạc hướng' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The journalist pivoted their investigation toward aging municipal substations, leaving your name untouched.',
              vi: 'Nhà báo chuyển hướng điều tra sang hạ tầng trạm biến áp xuống cấp của thành phố, không còn nhắc tới tên bạn.',
            },
            effects: { smarts: 4, threat: -7, sanity: 4 },
          },
        ],
      },
      {
        id: 'give_anonymous_warning',
        label: { en: 'Speak anonymously about containment abuses', vi: 'Phát ngôn ẩn danh phơi bày sự lạm quyền của cục phong tỏa' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The published exposé sparked parliamentary oversight over containment black-sites, reducing pressure on hidden mutants.',
              vi: 'Bài phóng sự gây sức ép khiến nghị viện giám sát chặt các cơ sở giam giữ bí mật, giảm áp lực săn lùng dị nhân.',
            },
            effects: { karma: 10, threat: -10, sanity: 6, happiness: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_geomagnetic_window',
    minAge: 14,
    maxAge: 120,
    category: 'mutant',
    icon: 'combatOverdrive',
    title: { en: 'Solar Geomagnetic Resonance Window', vi: 'Cửa Sổ Cộng Hưởng Bão Từ Mặt Trời' },
    prompt: {
      en: 'Astrophysicists issued a G4 geomagnetic storm alert. As charged particles struck the upper atmosphere, your mutated cells began absorbing ambient radiation at ten times normal efficiency.',
      vi: 'Giới vật lý thiên văn phát cảnh báo bão từ cấp G4. Khi hạt mang điện va vào tầng khí quyển, tế bào đột biến của bạn hấp thụ bức xạ nền với hiệu suất gấp mười lần bình thường.',
    },
    choices: [
      {
        id: 'harvest_storm',
        label: { en: 'Ascend to an open rooftop and absorb the storm peak', vi: 'Lên tầng thượng trống và hấp thụ đỉnh điểm cơn bão từ' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Sheets of violet aurora shimmered above the skyline as your internal reserve leaped to a new threshold.',
              vi: 'Những dải cực quang tím mờ lóe sáng trên bầu trời khi nguồn dự trữ năng lượng bên trong bạn vượt sang ngưỡng mới.',
            },
            effects: { power: 1_250_000, health: 6, sanity: -4, threat: 6 },
          },
        ],
      },
      {
        id: 'meditate_indoors',
        label: { en: 'Absorb a controlled trickle from indoors', vi: 'Hấp thụ một phần năng lượng có kiểm soát từ trong nhà' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'A measured absorption strengthened both cellular vitality and mental equilibrium without drawing sensor sweeps.',
              vi: 'Việc hấp thụ chừng mực củng cố cả sinh lực tế bào lẫn độ cân bằng tinh thần mà không làm kích hoạt cảm biến.',
            },
            effects: { power: 450_000, sanity: 10, health: 8 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_young_anomaly',
    minAge: 20,
    maxAge: 120,
    category: 'mutant',
    icon: 'mutantAwakening',
    title: { en: 'Newly Awakened Adolescent in Panic', vi: 'Thiếu Niên Mới Thức Tỉnh Trong Cơn Hoảng Loạn' },
    prompt: {
      en: 'You detected a raw, uncontrolled bio-signature in an empty transit depot: a terrified teenager whose powers had just manifested minutes earlier.',
      vi: 'Bạn cảm nhận một tín hiệu sinh học thô và mất kiểm soát tại nhà ga vắng: một thiếu niên hoảng loạn vừa mới thức tỉnh năng lực vài phút trước.',
    },
    choices: [
      {
        id: 'teach_suppression',
        label: { en: 'Calm them and teach basic breathing suppression', vi: 'Trấn an và chỉ dạy kỹ thuật hít thở nén năng lượng cơ bản' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Within ten minutes their aura stabilized. Helping another mutant survive reminded you of your own humanity.',
              vi: 'Chỉ sau mười phút, trường năng lượng của em ổn định trở lại. Việc cứu giúp một dị nhân khác giúp bạn giữ vững phần nhân tính.',
            },
            effects: { karma: 14, sanity: 12, happiness: 8, power: 220_000 },
          },
        ],
      },
      {
        id: 'siphon_overflow',
        label: { en: 'Drain their excess instability into your own core', vi: 'Hút phần năng lượng mất kiểm soát về lõi của chính mình' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'You stripped the volatile surge cleanly into your own reserves, leaving the youth unconscious but unharmed before authorities arrived.',
              vi: 'Bạn hút gọn luồng năng lượng bất ổn về lõi của mình, để thiếu niên ngất lịm nhưng không nguy hiểm tính mạng trước khi nhà chức trách tới.',
            },
            effects: { power: 980_000, sanity: -6, karma: -8, threat: 5 },
          },
        ],
      },
    ],
  },
  {
    id: 'mut_awakened_neural_clinic',
    minAge: 18,
    maxAge: 120,
    category: 'mutant',
    icon: 'soulHarvestGame',
    title: { en: 'Abandoned Cold-War Bio-Bunker Discovery', vi: 'Phát Hiện Boong-ke Sinh Học Thời Chiến Tranh Lạnh' },
    prompt: {
      en: 'While tracing electromagnetic dead zones outside the city, you uncovered a sealed 1970s research bunker containing intact anomalous isotopes and early mutant genome archives.',
      vi: 'Khi lần theo vùng nhiễu điện từ ngoại ô thành phố, bạn phát hiện một boong-ke nghiên cứu niêm phong từ thập niên 1970 chứa đồng vị dị thường nguyên vẹn và hồ sơ hệ gen dị nhân sơ khai.',
    },
    choices: [
      {
        id: 'study_archives',
        label: { en: 'Study the genome archives to refine mental control', vi: 'Nghiên cứu kho lưu trữ hệ gen để hoàn thiện khả năng kiểm soát' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'Decades-old clinical notes explained how to vent cellular stress cleanly without fracturing neural pathways.',
              vi: 'Những ghi chép lâm sàng hàng chục năm tuổi giúp bạn nắm rõ cách xả áp lực tế bào mà không làm tổn thương hệ thần kinh.',
            },
            effects: { smarts: 8, sanity: 14, power: 360_000 },
          },
        ],
      },
      {
        id: 'absorb_isotopes',
        label: { en: 'Absorb the sealed anomalous isotopes directly', vi: 'Hấp thụ trực tiếp khối đồng vị dị thường niêm phong' },
        outcomes: [
          {
            weight: 1,
            text: {
              en: 'The sealed canister emptied in a blinding flash, supercharging your mutant evolution at heavy physiological strain.',
              vi: 'Bình chứa cạn sạch trong một tia chớp chói lòa, đẩy tiến hóa dị nhân tăng vọt nhưng gây áp lực lớn lên thể trạng.',
            },
            effects: { power: 1_650_000, health: -6, sanity: -8, threat: 7 },
          },
        ],
      },
    ],
  },
];

