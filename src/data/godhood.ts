import type {
  ActionIconName,
  CivilizationEraId,
  GodLawId,
  LocalizedText,
  MegastructureId,
} from '../types';

export interface NeoRealmSpec {
  countryCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK';
  name: LocalizedText;
  capitalTitle: LocalizedText;
  accentColor: string;
}

export const NEO_REALMS: NeoRealmSpec[] = [
  {
    countryCode: 'VN',
    name: { en: 'Neo-Vietnam Sanctuary', vi: 'Tân Việt Nam Thánh Địa' },
    capitalTitle: { en: 'Aurelia Red River Citadel', vi: 'Thành Trì Sông Hồng Ánh Vàng' },
    accentColor: '#EF4444',
  },
  {
    countryCode: 'US',
    name: { en: 'Neo-Columbia Dominion', vi: 'Lãnh Địa Tân Hoa Kỳ' },
    capitalTitle: { en: 'New Zenith Spire', vi: 'Tháp Đỉnh Tân Thiên' },
    accentColor: '#3B82F6',
  },
  {
    countryCode: 'KR',
    name: { en: 'Neo-Joseon Concord', vi: 'Liên Bang Tân Hàn Quốc' },
    capitalTitle: { en: 'Celestial Han Bastion', vi: 'Pháo Đài Sông Hàn Tinh Tú' },
    accentColor: '#A855F7',
  },
  {
    countryCode: 'JP',
    name: { en: 'Neo-Yamato Archipelago', vi: 'Quần Đảo Tân Nhật Bản' },
    capitalTitle: { en: 'Solar Fuji Sanctum', vi: 'Thánh Điện Phú Sĩ Thái Dương' },
    accentColor: '#EC4899',
  },
  {
    countryCode: 'UK',
    name: { en: 'Neo-Albion Crown', vi: 'Vương Cõi Tân Anh Quốc' },
    capitalTitle: { en: 'Astral Thames Crownhold', vi: 'Hoàng Thành Thames Tinh Không' },
    accentColor: '#14B8A6',
  },
];

export interface WorldLawSpec {
  id: GodLawId;
  name: LocalizedText;
  description: LocalizedText;
  effectSummary: LocalizedText;
  icon: ActionIconName;
  accentHex: string;
}

export const WORLD_LAWS: WorldLawSpec[] = [
  {
    id: 'harmony',
    name: { en: 'Golden Age of Harmony', vi: 'Thời Đại Hoàng Kim Hòa Hợp' },
    description: {
      en: 'Mortals prosper in peace, science blooms rapidly, and voluntary devotion elevates Faith.',
      vi: 'Phàm nhân thịnh vượng trong hòa bình, khoa học phát triển vượt bậc và Đức Tin tự nguyện dâng cao.',
    },
    effectSummary: {
      en: '+60% Population Growth · +Faith/century · Accelerated Era progress',
      vi: '+60% Tăng trưởng Dân số · +Đức Tin/thế kỷ · Đẩy nhanh tiến độ Kỷ nguyên',
    },
    icon: 'worldLawHarmony',
    accentHex: '#38BDF8',
  },
  {
    id: 'mutant_supremacy',
    name: { en: 'Mutant Supremacy', vi: 'Thượng Đẳng Dị Nhân' },
    description: {
      en: 'Awakened lineages govern the neo-realms, generating immense Divine Power and resilient champions.',
      vi: 'Các dòng tộc dị nhân thức tỉnh cai trị tân thế giới, tạo ra lượng Thần Lực khổng lồ và nhiều anh hùng.',
    },
    effectSummary: {
      en: '+75% Divine Power/century · Faster Archon ascension · Balanced Faith & Dread',
      vi: '+75% Thần Lực/thế kỷ · Thăng hoa Á Thần nhanh · Cân bằng Đức Tin & Nỗi Sợ',
    },
    icon: 'worldLawMutant',
    accentHex: '#A855F7',
  },
  {
    id: 'absolute_dread',
    name: { en: 'Absolute Dread & Tribute', vi: 'Nỗi Sợ Tuyệt Đối & Cống Nạp' },
    description: {
      en: 'Mortals kneel beneath perpetual celestial vigilance, offering colossal fear-forged tribute.',
      vi: 'Nhân loại quỳ phục dưới sự giám sát vĩnh hằng của bầu trời, dâng lên cống phẩm khổng lồ từ nỗi sợ.',
    },
    effectSummary: {
      en: '+110% Divine Power Tribute · +Dread/century · Higher Archon rebellion risk',
      vi: '+110% Cống nạp Thần Lực · +Nỗi Sợ/thế kỷ · Tăng nguy cơ Á Thần phản loạn',
    },
    icon: 'worldLawDread',
    accentHex: '#EF4444',
  },
];

export interface CivilizationEraSpec {
  id: CivilizationEraId;
  order: number;
  name: LocalizedText;
  description: LocalizedText;
  minPopulation: number;
  minYearsAsGod: number;
  minMegastructures: number;
  powerMultiplier: number;
}

export const CIVILIZATION_ERAS: CivilizationEraSpec[] = [
  {
    id: 'age_of_ash',
    order: 0,
    name: { en: 'Era I · Age of Ash', vi: 'Kỷ Nguyên I · Kỷ Nguyên Tro Tàn' },
    description: {
      en: 'Smoldering craters and silent oceans await the first spark of divine genesis.',
      vi: 'Những hố bom âm ỉ và đại dương tĩnh lặng đang chờ đợi tia lửa sáng thế đầu tiên.',
    },
    minPopulation: 0,
    minYearsAsGod: 0,
    minMegastructures: 0,
    powerMultiplier: 1.0,
  },
  {
    id: 'age_of_genesis',
    order: 1,
    name: { en: 'Era II · Age of Genesis', vi: 'Kỷ Nguyên II · Kỷ Nguyên Khởi Nguyên' },
    description: {
      en: 'Reborn settlements rise across the five neo-realms, erecting monolith temples in your honor.',
      vi: 'Các khu định cư tái sinh mọc lên khắp năm tân quốc gia, dựng nên những đền đài tôn vinh bạn.',
    },
    minPopulation: 50_000_000,
    minYearsAsGod: 10,
    minMegastructures: 0,
    powerMultiplier: 1.8,
  },
  {
    id: 'age_of_miracles',
    order: 2,
    name: { en: 'Era III · Age of Miracles', vi: 'Kỷ Nguyên III · Kỷ Nguyên Phép Màu' },
    description: {
      en: 'Billions thrive beneath celestial spires where bio-science and divine power intertwine.',
      vi: 'Hàng tỷ sinh mệnh phồn vinh dưới những ngọn tháp thiên giới nơi khoa học sinh học hòa quyện Thần Lực.',
    },
    minPopulation: 2_500_000_000,
    minYearsAsGod: 80,
    minMegastructures: 1,
    powerMultiplier: 3.5,
  },
  {
    id: 'interstellar_empire',
    order: 3,
    name: { en: 'Era IV · Interstellar Divine Empire', vi: 'Kỷ Nguyên IV · Đế Chế Thần Thánh Liên Sao' },
    description: {
      en: 'Humanity expands across star systems under your eternal celestial banner.',
      vi: 'Nhân loại vươn ra khắp các hệ sao dưới ngọn cờ thiên giới bất diệt của bạn.',
    },
    minPopulation: 8_000_000_000,
    minYearsAsGod: 200,
    minMegastructures: 2,
    powerMultiplier: 7.5,
  },
];

export interface CosmicMegastructureSpec {
  id: MegastructureId;
  name: LocalizedText;
  description: LocalizedText;
  costDivinePower: number;
  centuryPowerBonus: number;
  populationCapBonus: number;
  icon: ActionIconName;
}

export const COSMIC_MEGASTRUCTURES: CosmicMegastructureSpec[] = [
  {
    id: 'elysium_rings',
    name: { en: 'Orbital Elysium Rings', vi: 'Vành Đai Thiên Đường Quỹ Đạo' },
    description: {
      en: 'Gilded habitat rings encircling Earth, sheltering billions and harvesting planetary devotion.',
      vi: 'Hệ thống vành đai định cư mạ vàng bao quanh Trái Đất, che chở hàng tỷ cư dân và thu tụ đức tin.',
    },
    costDivinePower: 5_000_000_000_000, // 5 Trillion
    centuryPowerBonus: 18_000_000_000_000, // +18T / century
    populationCapBonus: 12_000_000_000,
    icon: 'megastructureRings',
  },
  {
    id: 'dyson_sphere',
    name: { en: 'Solar Dyson Sphere', vi: 'Quả Cầu Dyson Thái Dương' },
    description: {
      en: 'Encloses the sun in a lattice of starlight collectors, pouring trillions of Divine Power each decade.',
      vi: 'Bao bọc Mặt Trời bằng mạng lưới thu năng lượng tinh tú, rót hàng chục nghìn tỷ Thần Lực mỗi thập kỷ.',
    },
    costDivinePower: 45_000_000_000_000, // 45 Trillion
    centuryPowerBonus: 140_000_000_000_000, // +140T / century
    populationCapBonus: 25_000_000_000,
    icon: 'megastructureDyson',
  },
  {
    id: 'astral_citadel',
    name: { en: 'Astral Citadel', vi: 'Thành Trì Tinh Không' },
    description: {
      en: 'A dimensional fortress anchored beyond the heliosphere, radiating quadrillion-scale cosmic sovereignty.',
      vi: 'Pháo đài đa chiều neo đậu ngoài rìa hệ Mặt Trời, tỏa ra quyền uy vũ trụ ở cấp độ triệu tỷ Thần Lực.',
    },
    costDivinePower: 350_000_000_000_000, // 350 Trillion
    centuryPowerBonus: 1_200_000_000_000_000, // +1.2 Quadrillion / century
    populationCapBonus: 60_000_000_000,
    icon: 'megastructureCitadel',
  },
];

export interface DivineActionOutcomeSpec {
  text: LocalizedText;
  faithDelta: number;
  dreadDelta: number;
  powerMultiplier: number; // multiplies base return
  popDeltaRatio: number; // fraction of current population
}

export const DIVINE_ACTION_OUTCOMES: Record<'miracle' | 'cataclysm' | 'prophet', DivineActionOutcomeSpec[]> = {
  miracle: [
    {
      text: {
        en: 'Golden rain fell across drought-stricken plains, reviving ruined soil into terraced harvests across all five neo-realms.',
        vi: 'Cơn mưa ánh vàng rơi xuống những đồng bằng khô cằn, hồi sinh đất đai hoang tàn thành mùa màng trù phú khắp năm tân quốc gia.',
      },
      faithDelta: 12,
      dreadDelta: -6,
      powerMultiplier: 1.2,
      popDeltaRatio: 0.14,
    },
    {
      text: {
        en: 'You purged a lingering bioweapon plague in a single atmospheric pulse; millions gathered beneath clear skies to sing hymns of gratitude.',
        vi: 'Bạn thanh tẩy dịch bệnh sinh học tàn dư chỉ bằng một xung khí quyển; hàng triệu người tụ họp dưới bầu trời quang đãng hát lời tri ân.',
      },
      faithDelta: 15,
      dreadDelta: -8,
      powerMultiplier: 1.35,
      popDeltaRatio: 0.18,
    },
    {
      text: {
        en: 'Crystalline fresh-water aquifers surfaced beneath coastal metropolises, doubling life expectancy for an entire generation.',
        vi: 'Các mạch nước ngầm tinh khiết trào lên dưới những đô thị ven biển, nâng gấp đôi tuổi thọ trung bình của cả một thế hệ.',
      },
      faithDelta: 10,
      dreadDelta: -5,
      powerMultiplier: 1.15,
      popDeltaRatio: 0.12,
    },
    {
      text: {
        en: 'You illuminated the night sky with stabilizing aurora currents that repaired orbital weather grids and inspired a renaissance of art.',
        vi: 'Bạn thắp sáng bầu trời đêm bằng dòng cực quang ổn định khí hậu, khôi phục lưới thời tiết và mở ra thời kỳ phục hưng nghệ thuật.',
      },
      faithDelta: 13,
      dreadDelta: -4,
      powerMultiplier: 1.25,
      popDeltaRatio: 0.10,
    },
    {
      text: {
        en: 'Miraculous cellular healing swept through regional hospitals overnight, cementing unshakable mortal devotion.',
        vi: 'Làn sóng chữa lành tế bào kỳ diệu lan khắp các bệnh viện trong một đêm, củng cố Đức Tin bất diệt nơi phàm trần.',
      },
      faithDelta: 14,
      dreadDelta: -7,
      powerMultiplier: 1.3,
      popDeltaRatio: 0.16,
    },
  ],
  cataclysm: [
    {
      text: {
        en: 'You split an uninhabited mountain range in half with an orbital beam, reminding every sovereign council who commands the heavens.',
        vi: 'Bạn chẻ đôi một dãy núi hoang vu bằng tia sáng từ tầng quỹ đạo, nhắc nhở mọi hội đồng nhân loại ai là chủ nhân bầu trời.',
      },
      faithDelta: -6,
      dreadDelta: 15,
      powerMultiplier: 1.45,
      popDeltaRatio: -0.04,
    },
    {
      text: {
        en: 'Crimson lightning storms blackened the skies for forty days; terrified rulers poured vast energy tributes into your altars.',
        vi: 'Cơn bão sét đỏ phủ đen bầu trời suốt bốn mươi ngày; những người đứng đầu kinh hoàng dâng lên lượng cống phẩm năng lượng khổng lồ.',
      },
      faithDelta: -9,
      dreadDelta: 18,
      powerMultiplier: 1.65,
      popDeltaRatio: -0.07,
    },
    {
      text: {
        en: 'A tectonic tremor flattened defiant military garrisons overnight, extinguishing all talk of mortal insurrection.',
        vi: 'Cơn địa chấn san phẳng các căn cứ quân sự bất tuân trong đêm, dập tắt hoàn toàn mọi mầm mống nổi loạn.',
      },
      faithDelta: -8,
      dreadDelta: 16,
      powerMultiplier: 1.55,
      popDeltaRatio: -0.06,
    },
    {
      text: {
        en: 'You reversed the tides around rebellious ports until their governors knelt in ash and swore perpetual fealty.',
        vi: 'Bạn đảo ngược thủy triều quanh các hải cảng bất phục cho tới khi thống đốc của họ quỳ xuống thề trung thành vĩnh viễn.',
      },
      faithDelta: -7,
      dreadDelta: 14,
      powerMultiplier: 1.4,
      popDeltaRatio: -0.05,
    },
    {
      text: {
        en: 'A blinding eclipse of dark plasma suspended daylight for a week, harvesting raw planetary terror into pure Divine Power.',
        vi: 'Nhật thực plasma tối đen che khuất ánh mặt trời suốt một tuần, chuyển hóa nỗi kinh hoàng toàn cầu thành Thần Lực thuần khiết.',
      },
      faithDelta: -10,
      dreadDelta: 20,
      powerMultiplier: 1.8,
      popDeltaRatio: -0.08,
    },
  ],
  prophet: [
    {
      text: {
        en: 'You imparted advanced clean-fusion mathematics to a humble scholar, accelerating civilization by half a century.',
        vi: 'Bạn truyền đạt toán học nhiệt hạch sạch cho một học giả khiêm nhường, đẩy văn minh tiến trước nửa thế kỷ.',
      },
      faithDelta: 9,
      dreadDelta: 2,
      powerMultiplier: 1.25,
      popDeltaRatio: 0.08,
    },
    {
      text: {
        en: 'A visionary prophet codified your Celestial Doctrine into universal law, uniting rival provinces under one peaceful charter.',
        vi: 'Một nhà tiên tri lỗi lạc hệ thống hóa Thiên Luật của bạn thành hiến chương chung, thống nhất các vùng lãnh thổ đối địch.',
      },
      faithDelta: 11,
      dreadDelta: 3,
      powerMultiplier: 1.3,
      popDeltaRatio: 0.06,
    },
    {
      text: {
        en: 'Guided by your whisper, neo-architects erected obsidian-and-gold monoliths that channel mortal prayer into steady Divine Power.',
        vi: 'Theo lời dẫn dắt của bạn, các kiến trúc sư xây dựng những trụ đá hắc diện mạ vàng dẫn truyền lời cầu nguyện thành Thần Lực ổn định.',
      },
      faithDelta: 8,
      dreadDelta: 4,
      powerMultiplier: 1.4,
      popDeltaRatio: 0.05,
    },
    {
      text: {
        en: 'Your chosen envoy mediated a continental trade pact, turning fragile settlements into humming orbital-age metropolises.',
        vi: 'Sứ giả được bạn chọn đã hòa giải hiệp ước thương mại liên lục địa, biến các khu định cư non trẻ thành đại đô thị kỷ nguyên quỹ đạo.',
      },
      faithDelta: 10,
      dreadDelta: -2,
      powerMultiplier: 1.2,
      popDeltaRatio: 0.11,
    },
    {
      text: {
        en: 'An order of astral chroniclers recorded your mortal origins and apotheosis, inspiring disciplined devotion across every realm.',
        vi: 'Hội sử gia tinh tú ghi chép lại nguồn gốc phàm trần và cuộc thăng hoa của bạn, khơi dậy đức tin kỷ luật khắp mọi cõi.',
      },
      faithDelta: 12,
      dreadDelta: 1,
      powerMultiplier: 1.35,
      popDeltaRatio: 0.07,
    },
  ],
};

export const CHAMPION_NAMES_BY_REALM: Record<'VN' | 'US' | 'KR' | 'JP' | 'UK', string[]> = {
  VN: ['Lý Thiên Long', 'Trần Minh Nguyệt', 'Nguyễn Quang Khải', 'Lê Bảo Ngọc', 'Phạm Hưng Đạo'],
  US: ['Aurelius Vance', 'Seraphina Cole', 'Cassian Mercer', 'Lyra Sterling', 'Orion Hale'],
  KR: ['Kang Seo-Jun', 'Yoon Ha-Neul', 'Baek Jin-Woo', 'Han Ji-Won', 'Shin Tae-Yang'],
  JP: ['Kuroda Ren', 'Amaterasu Hikari', 'Takahashi Sora', 'Minamoto Rei', 'Aoki Haruka'],
  UK: ['Alastair Pendragon', 'Eleanor Ashcroft', 'Gideon Blackwood', 'Isolde Fairfax', 'Rowan Sterling'],
};

export const ARCHON_TITLES: LocalizedText[] = [
  { en: 'Archon of the Dawn', vi: 'Á Thần Bình Minh' },
  { en: 'Warden of the Starlight Vault', vi: 'Người Gác Kho Tinh Tú' },
  { en: 'Herald of the Crimson Horizon', vi: 'Sứ Giả Chân Trời Đỏ' },
  { en: 'Sovereign of the Orbital Spire', vi: 'Chúa Tể Tháp Quỹ Đạo' },
  { en: 'Keeper of the Celestial Law', vi: 'Người Giữ Thiên Luật' },
  { en: 'Valkyrie of the Astral Sea', vi: 'Chiến Thần Biển Tinh Không' },
];

export const OUTER_VOID_LEVIATHANS: Array<{
  tier: number;
  name: LocalizedText;
  subtitle: LocalizedText;
  powerReward: number;
}> = [
  {
    tier: 1,
    name: { en: 'XERATH-NULL · Void Devourer', vi: 'XERATH-NULL · Kẻ Thôn Phệ Hư Không' },
    subtitle: { en: 'Outer-Rim Singularity Predator', vi: 'Quái Thú Kỳ Dị Ngoài Rìa Vũ Trụ' },
    powerReward: 25_000_000_000_000, // 25 Trillion
  },
  {
    tier: 2,
    name: { en: 'NYX-SOVEREIGN · Astral Leviathan', vi: 'NYX-SOVEREIGN · Quái Thú Tinh Không' },
    subtitle: { en: 'Star-Eater of the Deep Rift', vi: 'Kẻ Ăn Sao Từ Khe Nứt Sâu Thẳm' },
    powerReward: 120_000_000_000_000, // 120 Trillion
  },
  {
    tier: 3,
    name: { en: 'CHRONO-ABYSS · World-Eater Prime', vi: 'CHRONO-ABYSS · Thái Cổ Thực Thế' },
    subtitle: { en: 'Apex Intergalactic Void Entity', vi: 'Thực Thể Hư Không Liên Thiên Hà Tối Thượng' },
    powerReward: 650_000_000_000_000, // 650 Trillion
  },
];

export function getCivilizationEraSpec(era: CivilizationEraId): CivilizationEraSpec {
  return CIVILIZATION_ERAS.find((e) => e.id === era) ?? CIVILIZATION_ERAS[0];
}

export function getWorldLawSpec(law: GodLawId): WorldLawSpec {
  return WORLD_LAWS.find((l) => l.id === law) ?? WORLD_LAWS[0];
}
