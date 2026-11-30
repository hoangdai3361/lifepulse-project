import type {
  ActionIconName,
  LocalizedText,
  MartialDisciplineId,
  TournamentTierId,
} from '../types';

export const BASE_COMBAT_MAX_HP = 85;
export const BASE_COMBAT_ATK = 10;
export const MAX_ANNUAL_MA_TRAININGS = 2;
export const MAX_BELT_INDEX = 5;
export const SESSIONS_PER_BELT_PROMOTION = 2;
export const ANNUAL_TRAIN_HP_MIN = 8;
export const ANNUAL_TRAIN_HP_MAX = 11;
export const ANNUAL_TRAIN_ATK_MIN = 1.2;
export const ANNUAL_TRAIN_ATK_MAX = 1.8;
export const BELT_PROMOTION_HP_BONUS = 14;
export const BELT_PROMOTION_ATK_BONUS = 2.0;
export const INTER_ROUND_HEAL_RATIO = 0.35;

export const TOURNAMENT_TIER_ORDER: TournamentTierId[] = [
  'town',
  'province',
  'national',
  'global',
];

export interface MartialDisciplineSpec {
  id: MartialDisciplineId;
  icon: ActionIconName;
  name: LocalizedText;
  origin: LocalizedText;
  description: LocalizedText;
  techniqueName: LocalizedText;
  tuitionUsd: number;
  sessionFeeUsd: number;
  uniformPrimaryHex: string;
  uniformTrimHex: string;
  belts: LocalizedText[]; // 6 tiers (index 0..5)
}

export const MARTIAL_DISCIPLINES: MartialDisciplineSpec[] = [
  {
    id: 'vovinam',
    icon: 'maVovinam',
    name: { en: 'Vovinam', vi: 'Vovinam - Việt Võ Đạo' },
    origin: { en: 'Vietnam', vi: 'Việt Nam' },
    description: {
      en: 'Traditional Vietnamese martial art blending dynamic hand strikes, acrobatic leg scissors, and mental discipline.',
      vi: 'Môn võ cổ truyền Việt Nam kết hợp cương nhu phối triển, đòn chân tấn công và tinh thần thượng võ.',
    },
    techniqueName: { en: 'Flying Scissor Kick', vi: 'Đòn Chân Kẹp Cổ' },
    tuitionUsd: 160,
    sessionFeeUsd: 110,
    uniformPrimaryHex: '#1D4ED8',
    uniformTrimHex: '#FACC15',
    belts: [
      { en: 'Self-Defense Blue Belt', vi: 'Lam đai Tự vệ' },
      { en: 'Blue Belt I', vi: 'Lam đai Nhất cấp' },
      { en: 'Blue Belt II', vi: 'Lam đai Nhị cấp' },
      { en: 'Yellow Belt', vi: 'Hoàng đai' },
      { en: 'Red Belt', vi: 'Hồng đai' },
      { en: 'Grandmaster White Belt', vi: 'Bạch đai Chưởng môn' },
    ],
  },
  {
    id: 'karate',
    icon: 'maKarate',
    name: { en: 'Karate', vi: 'Karate' },
    origin: { en: 'Japan', vi: 'Nhật Bản' },
    description: {
      en: 'Precision Okinawan striking art centered on explosive linear punches, crisp blocks, and unyielding stance.',
      vi: 'Môn võ đạo Nhật Bản tinh luyện đòn đấm trực diện uy lực, thế thủ vững chãi và nội lực tập trung.',
    },
    techniqueName: { en: 'Reverse Dragon Punch', vi: 'Đấm Nghịch Gyaku-Zuki' },
    tuitionUsd: 210,
    sessionFeeUsd: 145,
    uniformPrimaryHex: '#F8FAFC',
    uniformTrimHex: '#0F172A',
    belts: [
      { en: 'White Belt', vi: 'Đai Trắng' },
      { en: 'Green Belt', vi: 'Đai Xanh lá' },
      { en: 'Brown Belt', vi: 'Đai Nâu' },
      { en: '1st Dan Black Belt', vi: 'Huyền đai Nhất đẳng' },
      { en: '5th Dan Master', vi: 'Huyền đai Ngũ đẳng' },
      { en: 'Hanshi Grandmaster', vi: 'Đại sư Hanshi' },
    ],
  },
  {
    id: 'taekwondo',
    icon: 'maTaekwondo',
    name: { en: 'Taekwondo', vi: 'Taekwondo' },
    origin: { en: 'South Korea', vi: 'Hàn Quốc' },
    description: {
      en: 'Korean Olympic martial art renowned for lightning-fast spinning kicks, agility, and explosive footwork.',
      vi: 'Môn võ Hàn Quốc nổi danh với các cú đá xoay tốc độ cao, bước di chuyển linh hoạt và sức bật vượt trội.',
    },
    techniqueName: { en: 'Tornado Roundhouse', vi: 'Đá Xoay Lốc Xoáy' },
    tuitionUsd: 200,
    sessionFeeUsd: 140,
    uniformPrimaryHex: '#FFFFFF',
    uniformTrimHex: '#1D4ED8',
    belts: [
      { en: 'White Belt', vi: 'Đai Trắng' },
      { en: 'Yellow Belt', vi: 'Đai Vàng' },
      { en: 'Blue Belt', vi: 'Đai Xanh dương' },
      { en: 'Red Belt', vi: 'Đai Đỏ' },
      { en: 'Black Belt (Dan)', vi: 'Đai Đen (Đẳng)' },
      { en: 'Grandmaster Kukkiwon', vi: 'Đại võ sư Kukkiwon' },
    ],
  },
  {
    id: 'judo',
    icon: 'maJudo',
    name: { en: 'Judo', vi: 'Judo' },
    origin: { en: 'Japan', vi: 'Nhật Bản' },
    description: {
      en: 'The gentle way of leverage, off-balancing throws, and decisive takedowns that turn an opponent’s momentum against them.',
      vi: 'Nhu đạo chú trọng kỹ thuật mượn lực đánh lực, phá thăng bằng và các đòn quật quyết định.',
    },
    techniqueName: { en: 'Ippon Shoulder Throw', vi: 'Đòn Quật Vai Ippon' },
    tuitionUsd: 210,
    sessionFeeUsd: 145,
    uniformPrimaryHex: '#E2E8F0',
    uniformTrimHex: '#0F766E',
    belts: [
      { en: 'White Belt', vi: 'Đai Trắng' },
      { en: 'Orange Belt', vi: 'Đai Cam' },
      { en: 'Blue Belt', vi: 'Đai Xanh' },
      { en: 'Brown Belt', vi: 'Đai Nâu' },
      { en: 'Black Belt (Shodan)', vi: 'Đai Đen (Sơ đẳng)' },
      { en: 'Red-White Grandmaster', vi: 'Đại sư Đai Đỏ Trắng' },
    ],
  },
  {
    id: 'boxing',
    icon: 'maBoxing',
    name: { en: 'Boxing', vi: 'Quyền Anh (Boxing)' },
    origin: { en: 'England', vi: 'Anh Quốc' },
    description: {
      en: 'The sweet science of crisp combinations, head movement, tactical counters, and relentless ring conditioning.',
      vi: 'Nghệ thuật quyền anh hiện đại với chuỗi đòn sắc bén, kỹ thuật né đòn, phản công và thể lực bền bỉ.',
    },
    techniqueName: { en: 'Counter Uppercut', vi: 'Đấm Móc Phản Công' },
    tuitionUsd: 240,
    sessionFeeUsd: 160,
    uniformPrimaryHex: '#B91C1C',
    uniformTrimHex: '#FDE047',
    belts: [
      { en: 'Gym Novice', vi: 'Tân binh Võ đài' },
      { en: 'Amateur Contender', vi: 'Võ sĩ Nghiệp dư' },
      { en: 'Golden Gloves', vi: 'Găng Tay Vàng' },
      { en: 'Pro Ranked Fighter', vi: 'Võ sĩ Chuyên nghiệp' },
      { en: 'Title Challenger', vi: 'Ứng viên Tranh đai' },
      { en: 'Undisputed Legend', vi: 'Huyền thoại Quyền Anh' },
    ],
  },
  {
    id: 'muay_thai',
    icon: 'maMuayThai',
    name: { en: 'Muay Thai', vi: 'Muay Thai' },
    origin: { en: 'Thailand', vi: 'Thái Lan' },
    description: {
      en: 'The Art of Eight Limbs utilizing punishing fists, elbows, knees, and steel-conditioned shins.',
      vi: 'Nghệ thuật Bát Chi kết hợp đòn đấm, chỏ, gối và ống quyển tôi luyện uy lực hàng đầu.',
    },
    techniqueName: { en: 'Spinning Elbow Strike', vi: 'Chỏ Lật Sấm Sét' },
    tuitionUsd: 220,
    sessionFeeUsd: 150,
    uniformPrimaryHex: '#D97706',
    uniformTrimHex: '#FEF08A',
    belts: [
      { en: 'White Pra Jiad', vi: 'Dây Pra Jiad Trắng' },
      { en: 'Yellow Pra Jiad', vi: 'Dây Pra Jiad Vàng' },
      { en: 'Green Pra Jiad', vi: 'Dây Pra Jiad Xanh' },
      { en: 'Red Pra Jiad', vi: 'Dây Pra Jiad Đỏ' },
      { en: 'Kru Instructor', vi: 'Huấn luyện viên Kru' },
      { en: 'Ajarn Grandmaster', vi: 'Đại sư Ajarn' },
    ],
  },
  {
    id: 'bjj',
    icon: 'maBjj',
    name: { en: 'Brazilian Jiu-Jitsu', vi: 'BJJ - Nhu thuật Brazil' },
    origin: { en: 'Brazil', vi: 'Brazil' },
    description: {
      en: 'Strategic grappling mastery focused on positional control, joint locks, and calm endurance under pressure.',
      vi: 'Nghệ thuật địa chiến và khóa siết tinh tế, đề cao khả năng kiểm soát thế trận và sức bền tinh thần.',
    },
    techniqueName: { en: 'Submission Counter-Lock', vi: 'Đòn Khóa Phản Công' },
    tuitionUsd: 250,
    sessionFeeUsd: 165,
    uniformPrimaryHex: '#15803D',
    uniformTrimHex: '#FACC15',
    belts: [
      { en: 'White Belt', vi: 'Đai Trắng' },
      { en: 'Blue Belt', vi: 'Đai Xanh dương' },
      { en: 'Purple Belt', vi: 'Đai Tím' },
      { en: 'Brown Belt', vi: 'Đai Nâu' },
      { en: 'Black Belt', vi: 'Đai Đen' },
      { en: 'Coral Grandmaster', vi: 'Đại sư Đai San Hô' },
    ],
  },
  {
    id: 'kung_fu',
    icon: 'maKungFu',
    name: { en: 'Kung Fu / Wushu', vi: 'Võ thuật Cổ truyền / Wushu' },
    origin: { en: 'China', vi: 'Trung Hoa' },
    description: {
      en: 'Centuries-old internal and external forms balancing fluid footwork, palm strikes, and deep breath conditioning.',
      vi: 'Tinh hoa võ học nội gia và ngoại gia, hài hòa giữa thân pháp uyển chuyển, chưởng pháp và khí công.',
    },
    techniqueName: { en: 'Eight-Trigram Palm', vi: 'Bát Quái Liên Hoàn Chưởng' },
    tuitionUsd: 190,
    sessionFeeUsd: 135,
    uniformPrimaryHex: '#991B1B',
    uniformTrimHex: '#FACC15',
    belts: [
      { en: 'Disciple Sash', vi: 'Đai Nhập môn' },
      { en: 'Bronze Sash', vi: 'Đai Đồng' },
      { en: 'Jade Sash', vi: 'Đai Ngọc Bích' },
      { en: 'Crimson Sash', vi: 'Đai Chu Sa' },
      { en: 'Gold Sifu Sash', vi: 'Đai Sư phụ Vàng' },
      { en: 'Grandmaster Sovereign', vi: 'Tông sư Võ học' },
    ],
  },
];

export const MARTIAL_DISCIPLINE_MAP: Record<MartialDisciplineId, MartialDisciplineSpec> =
  Object.fromEntries(MARTIAL_DISCIPLINES.map((d) => [d.id, d])) as Record<
    MartialDisciplineId,
    MartialDisciplineSpec
  >;

export function getMartialDisciplineSpec(id: MartialDisciplineId): MartialDisciplineSpec {
  return MARTIAL_DISCIPLINE_MAP[id] ?? MARTIAL_DISCIPLINES[0];
}

export interface TournamentOpponentSpec {
  round: 1 | 2 | 3;
  name: LocalizedText;
  title: LocalizedText;
  disciplineId: MartialDisciplineId;
  hpRaw: number;
  atkRaw: number;
  hp: number;
  atk: number;
}

export interface TournamentTierSpec {
  id: TournamentTierId;
  tierNumber: 1 | 2 | 3 | 4;
  icon: ActionIconName;
  name: LocalizedText;
  shortName: LocalizedText;
  arenaLabel: LocalizedText;
  prizeUsd: number;
  nextTier: TournamentTierId | null;
  opponents: [TournamentOpponentSpec, TournamentOpponentSpec, TournamentOpponentSpec];
}

const TIER_OPPONENT_ROSTERS: Record<
  TournamentTierId,
  [
    { name: LocalizedText; title: LocalizedText; disciplineId: MartialDisciplineId },
    { name: LocalizedText; title: LocalizedText; disciplineId: MartialDisciplineId },
    { name: LocalizedText; title: LocalizedText; disciplineId: MartialDisciplineId },
  ]
> = {
  town: [
    {
      name: { en: 'Minh Quan', vi: 'Minh Quân' },
      title: { en: 'District Challenger', vi: 'Võ sinh Phường' },
      disciplineId: 'vovinam',
    },
    {
      name: { en: 'Kenji Sato', vi: 'Kenji Sato' },
      title: { en: 'Dojo Semifinalist', vi: 'Á quân Võ đường' },
      disciplineId: 'karate',
    },
    {
      name: { en: 'Tran Hai Long', vi: 'Trần Hải Long' },
      title: { en: 'Town Circuit Boss', vi: 'Quán quân Thị trấn' },
      disciplineId: 'vovinam',
    },
  ],
  province: [
    {
      name: { en: 'Park Ji-Hoon', vi: 'Park Ji-Hoon' },
      title: { en: 'Regional Striker', vi: 'Cao thủ Khu vực' },
      disciplineId: 'taekwondo',
    },
    {
      name: { en: 'Somchai Kiet', vi: 'Somchai Kiet' },
      title: { en: 'Provincial Semifinalist', vi: 'Tuyển thủ Cấp Tỉnh' },
      disciplineId: 'muay_thai',
    },
    {
      name: { en: 'Nguyen Dinh Vu', vi: 'Nguyễn Đình Vũ' },
      title: { en: 'Province Titleholder', vi: 'Đương kim Vô địch Tỉnh' },
      disciplineId: 'judo',
    },
  ],
  national: [
    {
      name: { en: 'Marcus Sterling', vi: 'Marcus Sterling' },
      title: { en: 'National Contender', vi: 'Kiện tướng Quốc gia' },
      disciplineId: 'boxing',
    },
    {
      name: { en: 'Rafael Silva', vi: 'Rafael Silva' },
      title: { en: 'National Grappling Ace', vi: 'Bậc thầy Nhu thuật' },
      disciplineId: 'bjj',
    },
    {
      name: { en: 'Master Li Wei', vi: 'Võ sư Lý Vỹ' },
      title: { en: 'National Grand Finalist', vi: 'Nhà Vô địch Quốc gia' },
      disciplineId: 'kung_fu',
    },
  ],
  global: [
    {
      name: { en: 'Takeshi Kuroda', vi: 'Takeshi Kuroda' },
      title: { en: 'Asian Continental Champion', vi: 'Vô địch Châu Á' },
      disciplineId: 'karate',
    },
    {
      name: { en: 'Viktor Volkov', vi: 'Viktor Volkov' },
      title: { en: 'Intercontinental Titan', vi: 'Đấu sĩ Liên lục địa' },
      disciplineId: 'boxing',
    },
    {
      name: { en: 'Grandmaster Phan Thanh', vi: 'Đại Tông sư Phan Thành' },
      title: { en: 'Reigning World Sovereign', vi: 'Đương kim Vô địch Toàn cầu' },
      disciplineId: 'vovinam',
    },
  ],
};

/**
 * Exact floating-point compounding across all 4 tournament tiers & 3 rounds per tier:
 * - Tier 1 (Town) Round 1: 100 HP / 14 ATK
 * - Within each tier: Round 2 = Round 1 * 1.20; Round 3 = Round 2 * 1.20
 * - Across tiers: Next Tier Round 1 = Previous Tier Round 3 * 1.15
 */
export function buildAllTournamentTiers(): Record<TournamentTierId, TournamentTierSpec> {
  const tierMeta: Record<
    TournamentTierId,
    {
      tierNumber: 1 | 2 | 3 | 4;
      icon: ActionIconName;
      name: LocalizedText;
      shortName: LocalizedText;
      arenaLabel: LocalizedText;
      prizeUsd: number;
      nextTier: TournamentTierId | null;
    }
  > = {
    town: {
      tierNumber: 1,
      icon: 'tourneyTown',
      name: { en: 'Local / Town Tournament', vi: 'Giải Đấu Cấp Thị trấn' },
      shortName: { en: 'Town Tier', vi: 'Cấp Thị trấn' },
      arenaLabel: { en: 'Municipal Martial Arts Hall', vi: 'Nhà thi đấu Thị trấn' },
      prizeUsd: 1_200,
      nextTier: 'province',
    },
    province: {
      tierNumber: 2,
      icon: 'tourneyProvince',
      name: { en: 'Province Tournament', vi: 'Giải Đấu Cấp Tỉnh' },
      shortName: { en: 'Province Tier', vi: 'Cấp Tỉnh' },
      arenaLabel: { en: 'Provincial Indoor Stadium', vi: 'Nhà thi đấu Tỉnh' },
      prizeUsd: 6_000,
      nextTier: 'national',
    },
    national: {
      tierNumber: 3,
      icon: 'tourneyNational',
      name: { en: 'National Championship', vi: 'Giải Vô địch Cấp Quốc gia' },
      shortName: { en: 'National Tier', vi: 'Cấp Quốc gia' },
      arenaLabel: { en: 'National Grand Arena', vi: 'Cung Thể thao Quốc gia' },
      prizeUsd: 30_000,
      nextTier: 'global',
    },
    global: {
      tierNumber: 4,
      icon: 'tourneyGlobal',
      name: { en: 'Global Championship', vi: 'Giải Vô địch Cấp Toàn cầu' },
      shortName: { en: 'Global Tier', vi: 'Cấp Toàn cầu' },
      arenaLabel: { en: 'World Martial Arts Coliseum', vi: 'Đấu trường Võ thuật Thế giới' },
      prizeUsd: 200_000,
      nextTier: null,
    },
  };

  let curHpRaw = 100;
  let curAtkRaw = 14;

  const result = {} as Record<TournamentTierId, TournamentTierSpec>;

  TOURNAMENT_TIER_ORDER.forEach((tierId, tierIdx) => {
    if (tierIdx > 0) {
      curHpRaw = curHpRaw * 1.15;
      curAtkRaw = curAtkRaw * 1.15;
    }
    const r1Hp = curHpRaw;
    const r1Atk = curAtkRaw;
    const r2Hp = r1Hp * 1.2;
    const r2Atk = r1Atk * 1.2;
    const r3Hp = r2Hp * 1.2;
    const r3Atk = r2Atk * 1.2;
    curHpRaw = r3Hp;
    curAtkRaw = r3Atk;

    const roster = TIER_OPPONENT_ROSTERS[tierId];
    const opponents: [TournamentOpponentSpec, TournamentOpponentSpec, TournamentOpponentSpec] = [
      {
        round: 1,
        name: roster[0].name,
        title: roster[0].title,
        disciplineId: roster[0].disciplineId,
        hpRaw: r1Hp,
        atkRaw: r1Atk,
        hp: Math.round(r1Hp),
        atk: Math.round(r1Atk),
      },
      {
        round: 2,
        name: roster[1].name,
        title: roster[1].title,
        disciplineId: roster[1].disciplineId,
        hpRaw: r2Hp,
        atkRaw: r2Atk,
        hp: Math.round(r2Hp),
        atk: Math.round(r2Atk),
      },
      {
        round: 3,
        name: roster[2].name,
        title: roster[2].title,
        disciplineId: roster[2].disciplineId,
        hpRaw: r3Hp,
        atkRaw: r3Atk,
        hp: Math.round(r3Hp),
        atk: Math.round(r3Atk),
      },
    ];

    result[tierId] = {
      id: tierId,
      ...tierMeta[tierId],
      opponents,
    };
  });

  return result;
}

export const TOURNAMENT_TIERS: Record<TournamentTierId, TournamentTierSpec> =
  buildAllTournamentTiers();

export function getTournamentTierSpec(tier: TournamentTierId): TournamentTierSpec {
  return TOURNAMENT_TIERS[tier] ?? TOURNAMENT_TIERS.town;
}

export function getNextTournamentTier(tier: TournamentTierId): TournamentTierId | null {
  return getTournamentTierSpec(tier).nextTier;
}
