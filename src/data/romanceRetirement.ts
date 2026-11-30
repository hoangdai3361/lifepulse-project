import type {
  ActionIconName,
  AvatarRaceId,
  EyeColorId,
  HairColorId,
  LocalizedText,
  SkinToneId,
  StatDelta,
} from '../types';

export type DatingChannelId = 'social_circle' | 'dating_app' | 'elite_agency';
export type PersonalityTraitId = 'loyal' | 'ambitious' | 'frugal' | 'materialistic';
export type DatingActionId =
  | 'go_on_date'
  | 'weekend_getaway'
  | 'give_gift'
  | 'couples_counseling'
  | 'break_up';
export type RingTierId = 'simple_band' | 'classic_gold' | 'diamond_solitaire' | 'royal_heirloom';
export type WeddingTierId =
  | 'civil_registration'
  | 'intimate_banquet'
  | 'five_star_ballroom'
  | 'ultra_luxury_destination';
export type MurderMethodId = 'poison' | 'staged_accident' | 'ambush' | 'hitman';

export interface DatingChannelSpec {
  id: DatingChannelId;
  icon: ActionIconName;
  name: LocalizedText;
  description: LocalizedText;
  baseFeeUsd: number;
  minAge: number;
}

export const DATING_CHANNELS: DatingChannelSpec[] = [
  {
    id: 'social_circle',
    icon: 'talk',
    name: { en: 'Social Circle / Campus / Workplace', vi: 'Quen biết tự nhiên' },
    description: {
      en: 'Free introductions matching your current school or career circle.',
      vi: 'Miễn phí, kết nối những người cùng môi trường học tập hoặc công việc của bạn.',
    },
    baseFeeUsd: 0,
    minAge: 16,
  },
  {
    id: 'dating_app',
    icon: 'findLove',
    name: { en: 'Dating App', vi: 'Ứng dụng hẹn hò' },
    description: {
      en: 'Low membership fee opening a broad pool of local singles.',
      vi: 'Phí thấp, mở rộng kết nối với nhiều ứng viên đa dạng tại địa phương.',
    },
    baseFeeUsd: 45,
    minAge: 18,
  },
  {
    id: 'elite_agency',
    icon: 'weddingTier',
    name: { en: 'Elite Matchmaking Agency', vi: 'Môi giới Thượng lưu' },
    description: {
      en: 'High-fee curated introductions to executives, heirs, and top professionals.',
      vi: 'Phí cao, tuyển chọn riêng các giám đốc, thiếu gia/tiểu thư và chuyên gia đầu ngành.',
    },
    baseFeeUsd: 4_500,
    minAge: 18,
  },
];

export const PERSONALITY_TRAIT_LABELS: Record<PersonalityTraitId, LocalizedText> = {
  loyal: { en: 'Loyal', vi: 'Chung thủy' },
  ambitious: { en: 'Ambitious', vi: 'Tham vọng' },
  frugal: { en: 'Frugal', vi: 'Tiết kiệm' },
  materialistic: { en: 'Materialistic', vi: 'Thực dụng' },
};

export interface DatingCandidate {
  id: string;
  name: string;
  gender: 'male' | 'female';
  age: number;
  occupation: LocalizedText;
  grossAnnualIncomeUsd: number;
  netAnnualIncomeUsd: number;
  netWorthUsd: number;
  looks: number;
  smarts: number;
  personalityTrait: PersonalityTraitId;
  race?: AvatarRaceId;
  skinTone?: SkinToneId;
  hairColor?: HairColorId;
  eyeColor?: EyeColorId;
}

export interface RandomOutcomeEntry {
  text: LocalizedText;
  relDelta: number;
  statDelta: StatDelta;
  extraCashDeltaUsd?: number;
}

export interface DatingActionSpec {
  id: DatingActionId;
  icon: ActionIconName;
  label: LocalizedText;
  baseCostUsd: number;
  outcomes: RandomOutcomeEntry[];
}

export const DATING_ACTIONS: DatingActionSpec[] = [
  {
    id: 'go_on_date',
    icon: 'dateNight',
    label: { en: 'Go on a Date', vi: 'Hẹn hò' },
    baseCostUsd: 120,
    outcomes: [
      {
        text: {
          en: 'You shared a quiet candlelit dinner and talked late into the evening.',
          vi: 'Hai bạn có một bữa tối ấm cúng dưới ánh nến và trò chuyện đến khuya.',
        },
        relDelta: 12,
        statDelta: { happiness: 8 },
      },
      {
        text: {
          en: 'An unhurried walk through the waterfront museum deepened your mutual understanding.',
          vi: 'Buổi dạo bước thư thái tại bảo tàng ven sông giúp hai người thêm thấu hiểu nhau.',
        },
        relDelta: 10,
        statDelta: { happiness: 6, smarts: 2 },
      },
      {
        text: {
          en: 'The restaurant lost your reservation, yet you both laughed over street noodles instead.',
          vi: 'Nhà hàng làm mất lịch đặt bàn, nhưng cả hai vẫn vui vẻ thưởng thức quán ăn địa phương.',
        },
        relDelta: 7,
        statDelta: { happiness: 5 },
      },
      {
        text: {
          en: 'The evening felt polite but slightly distracted by work messages.',
          vi: 'Buổi hẹn diễn ra lịch sự nhưng hơi gián đoạn vì tin nhắn công việc.',
        },
        relDelta: 2,
        statDelta: { happiness: 1 },
      },
      {
        text: {
          en: 'A minor disagreement over future plans cooled the mood before dessert.',
          vi: 'Một bất đồng nhỏ về kế hoạch tương lai khiến không khí buổi hẹn trở nên trầm lắng.',
        },
        relDelta: -6,
        statDelta: { happiness: -4 },
      },
    ],
  },
  {
    id: 'weekend_getaway',
    icon: 'weekendGetaway',
    label: { en: 'Romantic Weekend Getaway', vi: 'Du lịch cặp đôi' },
    baseCostUsd: 1_100,
    outcomes: [
      {
        text: {
          en: 'A sunlit coastal retreat left you both refreshed and closer than ever.',
          vi: 'Chuyến nghỉ dưỡng ven biển đầy nắng giúp cả hai thư giãn và gắn bó sâu sắc hơn.',
        },
        relDelta: 18,
        statDelta: { happiness: 14, health: 4 },
      },
      {
        text: {
          en: 'Staying at a quiet mountain cabin brought calm conversations by the fireplace.',
          vi: 'Kỳ nghỉ tại căn nhà gỗ trên núi mang lại những cuộc trò chuyện bình yên bên lò sưởi.',
        },
        relDelta: 15,
        statDelta: { happiness: 11, health: 3 },
      },
      {
        text: {
          en: 'You explored heritage markets and took home memorable photographs together.',
          vi: 'Hai bạn cùng khám phá khu phố cổ và lưu giữ nhiều kỷ niệm đáng nhớ.',
        },
        relDelta: 12,
        statDelta: { happiness: 9 },
      },
      {
        text: {
          en: 'Heavy rain kept you indoors, leading to a quiet board-game weekend.',
          vi: 'Mưa lớn khiến hai bạn phải ở trong phòng, nhưng cuối tuần vẫn trôi qua nhẹ nhàng.',
        },
        relDelta: 6,
        statDelta: { happiness: 4 },
      },
      {
        text: {
          en: 'Flight delays and lost luggage tested both of your patience during the trip.',
          vi: 'Chuyến bay bị hoãn và thất lạc hành lý khiến cả hai đều mệt mỏi trong chuyến đi.',
        },
        relDelta: -5,
        statDelta: { happiness: -5 },
      },
    ],
  },
  {
    id: 'give_gift',
    icon: 'gift',
    label: { en: 'Give Gift', vi: 'Tặng quà' },
    baseCostUsd: 350,
    outcomes: [
      {
        text: {
          en: 'Your thoughtful choice of timepiece moved your partner deeply.',
          vi: 'Món quà được chọn lựa tinh tế khiến người ấy vô cùng xúc động.',
        },
        relDelta: 15,
        statDelta: { happiness: 8 },
      },
      {
        text: {
          en: 'They appreciated the fine leather piece and wore it immediately.',
          vi: 'Người ấy rất hài lòng với món quà sang trọng và sử dụng ngay lập tức.',
        },
        relDelta: 11,
        statDelta: { happiness: 6 },
      },
      {
        text: {
          en: 'A handwritten note accompanying the flowers earned a warm embrace.',
          vi: 'Tấm thiệp viết tay đi kèm bó hoa tươi mang lại một cái ôm đầy ấm áp.',
        },
        relDelta: 9,
        statDelta: { happiness: 5 },
      },
      {
        text: {
          en: 'They thanked you politely, though the style was slightly outside their usual taste.',
          vi: 'Người ấy cảm ơn lịch sự, dù kiểu dáng món quà hơi khác với gu thường ngày.',
        },
        relDelta: 4,
        statDelta: { happiness: 2 },
      },
      {
        text: {
          en: 'They gently remarked that you did not need to spend money unnecessarily.',
          vi: 'Người ấy nhẹ nhàng góp ý rằng bạn không cần phải chi tiêu quá tay như vậy.',
        },
        relDelta: -2,
        statDelta: { happiness: -1 },
      },
    ],
  },
  {
    id: 'couples_counseling',
    icon: 'couplesCounseling',
    label: { en: 'Couples Counseling', vi: 'Tư vấn tâm lý cặp đôi' },
    baseCostUsd: 260,
    outcomes: [
      {
        text: {
          en: 'Structured mediation resolved lingering financial and communication tensions.',
          vi: 'Buổi tham vấn chuyên sâu giúp hai bạn tháo gỡ triệt để các khúc mắc về tài chính và giao tiếp.',
        },
        relDelta: 16,
        statDelta: { happiness: 9, smarts: 2 },
      },
      {
        text: {
          en: 'You both established clear boundaries and healthier daily habits.',
          vi: 'Hai bạn đã thống nhất những nguyên tắc ứng xử lành mạnh và tôn trọng lẫn nhau hơn.',
        },
        relDelta: 12,
        statDelta: { happiness: 6 },
      },
      {
        text: {
          en: 'Honest dialogue reopened trust after a stressful quarter.',
          vi: 'Cuộc đối thoại thẳng thắn đã khôi phục lại niềm tin sau giai đoạn nhiều áp lực.',
        },
        relDelta: 9,
        statDelta: { happiness: 4 },
      },
      {
        text: {
          en: 'The session surfaced difficult topics, leaving both of you thoughtful.',
          vi: 'Buổi tư vấn chạm đến nhiều vấn đề nhạy cảm khiến cả hai cần thêm thời gian suy ngẫm.',
        },
        relDelta: 3,
        statDelta: { happiness: 1 },
      },
      {
        text: {
          en: 'Old grievances resurfaced during the session, creating brief distance.',
          vi: 'Những mâu thuẫn cũ bị khơi lại trong buổi gặp khiến không khí tạm thời căng thẳng.',
        },
        relDelta: -4,
        statDelta: { happiness: -4 },
      },
    ],
  },
  {
    id: 'break_up',
    icon: 'resign',
    label: { en: 'Break Up', vi: 'Chia tay' },
    baseCostUsd: 0,
    outcomes: [
      {
        text: {
          en: 'You parted ways amicably after agreeing your life goals had diverged.',
          vi: 'Hai bạn chia tay trong êm đẹp sau khi nhận ra mục tiêu sống không còn chung hướng.',
        },
        relDelta: -100,
        statDelta: { happiness: -6 },
      },
      {
        text: {
          en: 'The breakup was quiet and respectful, though the empty apartment felt heavy.',
          vi: 'Cuộc chia tay diễn ra nhẹ nhàng và tôn trọng, nhưng sự trống trải vẫn đọng lại.',
        },
        relDelta: -100,
        statDelta: { happiness: -10 },
      },
      {
        text: {
          en: 'Your partner left tearfully, leaving you conflicted yet relieved.',
          vi: 'Người ấy rời đi trong nước mắt, để lại cho bạn nhiều suy tư xen lẫn nhẹ nhõm.',
        },
        relDelta: -100,
        statDelta: { happiness: -12 },
      },
      {
        text: {
          en: 'A tense final conversation ended the relationship abruptly.',
          vi: 'Một cuộc trao đổi căng thẳng cuối cùng đã khép lại mối quan hệ.',
        },
        relDelta: -100,
        statDelta: { happiness: -14 },
      },
      {
        text: {
          en: 'Ending the relationship freed your schedule to focus entirely on your career.',
          vi: 'Kết thúc mối quan hệ giúp bạn tập trung toàn lực cho sự nghiệp phía trước.',
        },
        relDelta: -100,
        statDelta: { happiness: -5, smarts: 2 },
      },
    ],
  },
];

export interface RingTierSpec {
  id: RingTierId;
  name: LocalizedText;
  costUsd: number;
  oddsBonus: number;
}

export const RING_TIERS: RingTierSpec[] = [
  { id: 'simple_band', name: { en: 'Simple Silver Band', vi: 'Nhẫn Bạc Tối giản' }, costUsd: 400, oddsBonus: 0.04 },
  { id: 'classic_gold', name: { en: '18K Gold Ring', vi: 'Nhẫn Vàng 18K' }, costUsd: 2_200, oddsBonus: 0.12 },
  { id: 'diamond_solitaire', name: { en: 'Diamond Solitaire', vi: 'Nhẫn Kim cương Solitaire' }, costUsd: 9_500, oddsBonus: 0.22 },
  { id: 'royal_heirloom', name: { en: 'Bespoke Platinum & Diamond', vi: 'Nhẫn Bạch kim Kim cương Thượng hạng' }, costUsd: 38_000, oddsBonus: 0.32 },
];

export interface WeddingTierSpec {
  id: WeddingTierId;
  name: LocalizedText;
  description: LocalizedText;
  baseCostUsd: number;
  happinessBonus: number;
  prestigeBonus: number;
}

export const WEDDING_TIERS: WeddingTierSpec[] = [
  {
    id: 'civil_registration',
    name: { en: 'Civil Registration', vi: 'Đăng ký kết hôn' },
    description: {
      en: 'Simple legal ceremony at the civil registry with close witnesses.',
      vi: 'Lễ đăng ký pháp lý trang trọng, gọn nhẹ cùng người thân làm chứng.',
    },
    baseCostUsd: 350,
    happinessBonus: 12,
    prestigeBonus: 2,
  },
  {
    id: 'intimate_banquet',
    name: { en: 'Intimate Family Banquet', vi: 'Tiệc cưới ấm cúng' },
    description: {
      en: 'Warm reception for family and closest friends with curated dining.',
      vi: 'Tiệc cưới ấm áp bên gia đình và bạn bè thân thiết với thực đơn tinh tế.',
    },
    baseCostUsd: 7_500,
    happinessBonus: 18,
    prestigeBonus: 8,
  },
  {
    id: 'five_star_ballroom',
    name: { en: '5-Star Hotel Ballroom', vi: 'Tiệc cưới Khách sạn 5 sao' },
    description: {
      en: 'Grand chandelier ballroom gala hosting business peers and extended family.',
      vi: 'Đại tiệc tại sảnh lớn khách sạn 5 sao cùng đối tác và họ hàng hai bên.',
    },
    baseCostUsd: 42_000,
    happinessBonus: 24,
    prestigeBonus: 18,
  },
  {
    id: 'ultra_luxury_destination',
    name: { en: 'Ultra-Luxury Destination Wedding', vi: 'Siêu đám cưới Xa hoa' },
    description: {
      en: 'Private resort charter, orchestra, and international press coverage.',
      vi: 'Thuê trọn khu nghỉ dưỡng biệt lập, dàn nhạc giao hưởng và truyền thông quốc tế.',
    },
    baseCostUsd: 240_000,
    happinessBonus: 32,
    prestigeBonus: 32,
  },
];

export const COUNTRY_WEDDING_MULTIPLIER: Record<string, number> = {
  VN: 0.42,
  US: 1.0,
  KR: 0.85,
  JP: 0.9,
  UK: 0.95,
};

export function getWeddingTierCostUsd(tierId: WeddingTierId, countryCode: string): number {
  const tier = WEDDING_TIERS.find((w) => w.id === tierId) ?? WEDDING_TIERS[0];
  const mult = COUNTRY_WEDDING_MULTIPLIER[countryCode] ?? 1.0;
  return Math.max(120, Math.round(tier.baseCostUsd * mult));
}

// ===================== RETIREMENT & ESTATE TAX COUNTRY TABLES =====================

export interface CountryRetirementSpec {
  countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  standardRetirementAge: number;
  mandatoryRetirementAge: number;
  socialSecurityBaseUsd: number;
  estateTaxRate: number; // e.g. 0.40 for US/UK, 0.55 JP, 0.50 KR, 0.10 VN
  estateTaxExemptionUsd: number;
  estateTaxLabel: LocalizedText;
  tutorFeeUsd: number;
}

export const COUNTRY_RETIREMENT_SPECS: Record<string, CountryRetirementSpec> = {
  VN: {
    countryCode: 'VN',
    standardRetirementAge: 60,
    mandatoryRetirementAge: 65,
    socialSecurityBaseUsd: 2_800,
    estateTaxRate: 0.1,
    estateTaxExemptionUsd: 40_000,
    estateTaxLabel: { en: '10% above exemption', vi: '10% phần vượt mức miễn thuế' },
    tutorFeeUsd: 480,
  },
  US: {
    countryCode: 'US',
    standardRetirementAge: 65,
    mandatoryRetirementAge: 70,
    socialSecurityBaseUsd: 22_000,
    estateTaxRate: 0.4,
    estateTaxExemptionUsd: 1_000_000,
    estateTaxLabel: { en: 'Up to 40% Federal Estate Tax', vi: 'Tối đa 40% Thuế Thừa kế Liên bang' },
    tutorFeeUsd: 3_200,
  },
  KR: {
    countryCode: 'KR',
    standardRetirementAge: 65,
    mandatoryRetirementAge: 68,
    socialSecurityBaseUsd: 14_500,
    estateTaxRate: 0.5,
    estateTaxExemptionUsd: 400_000,
    estateTaxLabel: { en: 'Up to 50% Inheritance Tax', vi: 'Tối đa 50% Thuế Thừa kế Hàn Quốc' },
    tutorFeeUsd: 2_400,
  },
  JP: {
    countryCode: 'JP',
    standardRetirementAge: 65,
    mandatoryRetirementAge: 70,
    socialSecurityBaseUsd: 16_000,
    estateTaxRate: 0.55,
    estateTaxExemptionUsd: 350_000,
    estateTaxLabel: { en: 'Up to 55% Inheritance Tax', vi: 'Tối đa 55% Thuế Thừa kế Nhật Bản' },
    tutorFeeUsd: 2_200,
  },
  UK: {
    countryCode: 'UK',
    standardRetirementAge: 66,
    mandatoryRetirementAge: 70,
    socialSecurityBaseUsd: 15_200,
    estateTaxRate: 0.4,
    estateTaxExemptionUsd: 420_000,
    estateTaxLabel: { en: '40% Inheritance Tax (IHT)', vi: '40% Thuế Thừa kế Anh Quốc (IHT)' },
    tutorFeeUsd: 2_600,
  },
};

export function getCountryRetirementSpec(countryCode: string): CountryRetirementSpec {
  return COUNTRY_RETIREMENT_SPECS[countryCode] ?? COUNTRY_RETIREMENT_SPECS.US;
}

export interface MentorHeirOutcome {
  text: LocalizedText;
  smartsBoost: number;
  disciplineBoost: number;
  relBoost: number;
  grantCareerBonus: boolean;
}

export const MENTOR_HEIR_OUTCOMES: MentorHeirOutcome[] = [
  {
    text: {
      en: 'Passed down decades of executive judgment and boardroom negotiation instincts.',
      vi: 'Truyền đạt hàng thập kỷ kinh nghiệm điều hành và bản lĩnh đàm phán cấp cao cho thế hệ kế cận.',
    },
    smartsBoost: 10,
    disciplineBoost: 8,
    relBoost: 10,
    grantCareerBonus: true,
  },
  {
    text: {
      en: 'Introduced your heir personally to senior institutional leaders and lifelong mentors.',
      vi: 'Trực tiếp giới thiệu người kế thừa với các nhân vật đầu ngành và mạng lưới cố vấn lâu năm.',
    },
    smartsBoost: 7,
    disciplineBoost: 6,
    relBoost: 12,
    grantCareerBonus: true,
  },
  {
    text: {
      en: 'Reviewed family asset ledgers together, instilling steady capital stewardship.',
      vi: 'Cùng rà soát sổ sách tài sản gia đình, rèn luyện tư duy quản trị tài chính vững vàng.',
    },
    smartsBoost: 8,
    disciplineBoost: 10,
    relBoost: 8,
    grantCareerBonus: false,
  },
  {
    text: {
      en: 'Shared candid lessons from past setbacks so your heir avoids costly mistakes.',
      vi: 'Chia sẻ thẳng thắn những bài học từ sai lầm trong quá khứ để con cháu tránh vấp ngã.',
    },
    smartsBoost: 6,
    disciplineBoost: 7,
    relBoost: 9,
    grantCareerBonus: false,
  },
  {
    text: {
      en: 'Your heir listened respectfully, though they prefer carving out their own independent path.',
      vi: 'Người kế thừa lắng nghe đầy tôn trọng nhưng vẫn muốn tự định hình con đường riêng.',
    },
    smartsBoost: 4,
    disciplineBoost: 3,
    relBoost: 5,
    grantCareerBonus: false,
  },
];

// ===================== MURDER SYSTEM METHOD SPECS =====================

export interface MurderMethodSpec {
  id: MurderMethodId;
  icon: ActionIconName;
  name: LocalizedText;
  description: LocalizedText;
  baseCostUsd: number;
  baseSuccessChance: number;
  isHitman: boolean;
}

export const MURDER_METHODS: MurderMethodSpec[] = [
  {
    id: 'poison',
    icon: 'murderPoison',
    name: { en: 'Poison', vi: 'Đầu độc' },
    description: {
      en: 'Covert toxin; stealth and success scale with Smarts.',
      vi: 'Hạ độc kín đáo; độ thành công và che giấu phụ thuộc vào Trí tuệ.',
    },
    baseCostUsd: 400,
    baseSuccessChance: 0.44,
    isHitman: false,
  },
  {
    id: 'staged_accident',
    icon: 'murderAccident',
    name: { en: 'Staged Accident', vi: 'Dàn dựng Tai nạn' },
    description: {
      en: 'Calculated mechanical sabotage; lower suspicion if it succeeds.',
      vi: 'Dàn dựng sự cố kỹ thuật; giảm nghi vấn nếu thực hiện trót lọt.',
    },
    baseCostUsd: 800,
    baseSuccessChance: 0.42,
    isHitman: false,
  },
  {
    id: 'ambush',
    icon: 'murderAmbush',
    name: { en: 'Direct Ambush', vi: 'Phục kích Trực tiếp' },
    description: {
      en: 'Zero upfront cost; scales strongly with Martial Arts belt or Mutant Power.',
      vi: 'Không tốn chi phí ban đầu; tỷ lệ thành công tăng mạnh theo Võ thuật hoặc Sức mạnh Dị nhân.',
    },
    baseCostUsd: 0,
    baseSuccessChance: 0.4,
    isHitman: false,
  },
  {
    id: 'hitman',
    icon: 'hireHitman',
    name: { en: 'Hire a Professional Hitman', vi: 'Thuê sát thủ' },
    description: {
      en: 'High upfront fee ($10,000–$250,000+ USD); high success but carries undercover sting or betrayal risk.',
      vi: 'Chi phí cao ($10.000–$250.000+ USD); tỷ lệ thành công cao nhưng có nguy cơ đụng cảnh sát chìm hoặc bị phản bội.',
    },
    baseCostUsd: 15_000,
    baseSuccessChance: 0.72,
    isHitman: true,
  },
];
