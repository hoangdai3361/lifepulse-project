import type { ActionIconName, LocalizedText } from '../types';

export type AssetCountryCode = 'VN' | 'JP' | 'KR' | 'UK' | 'US';

export interface CountryAssetPrice {
  price: number; // USD
  annualUpkeep: number; // USD
}

export interface AssetTemplate {
  id: string;
  category: 'vehicle' | 'realestate';
  icon: ActionIconName;
  name: LocalizedText;
  description: LocalizedText;
  price: number; // USD
  annualUpkeep: number; // USD
  countryPricing?: Record<AssetCountryCode, CountryAssetPrice>;
  annualAppreciationPct: number; // negative for depreciation, positive for real estate
  annualRentYieldPct?: number; // 0.038 - 0.052 gross yield when rented out
  happinessBonus: number;
  looksBonus: number;
}

export function getAssetCountryPricing(
  tmpl: AssetTemplate,
  countryCode: string
): CountryAssetPrice {
  if (!tmpl.countryPricing) {
    return { price: tmpl.price, annualUpkeep: tmpl.annualUpkeep };
  }
  const cc: AssetCountryCode =
    countryCode === 'VN' ||
    countryCode === 'JP' ||
    countryCode === 'KR' ||
    countryCode === 'UK' ||
    countryCode === 'US'
      ? countryCode
      : 'US';
  return tmpl.countryPricing[cc];
}

export interface InvestmentTemplate {
  id: 'savings' | 'index' | 'bluechip' | 'gold' | 'crypto';
  name: LocalizedText;
  description: LocalizedText;
  minReturnPct: number;
  maxReturnPct: number;
  riskLabel: LocalizedText;
}

export interface PetTemplate {
  id: string;
  species: LocalizedText;
  defaultNames: string[];
  adoptionFee: number; // USD
  annualUpkeep: number; // USD
}

export const VEHICLE_CATALOG: AssetTemplate[] = [
  {
    id: 'scooter_commuter',
    category: 'vehicle',
    icon: 'vehicles',
    name: { en: 'Urban Commuter Scooter', vi: 'Xe máy tay ga đô thị' },
    description: {
      en: 'Nimble 125cc scooter built for weaving through city traffic.',
      vi: 'Xe tay ga 125cc linh hoạt, tiết kiệm xăng cho phố thị.',
    },
    price: 1600,
    annualUpkeep: 180,
    annualAppreciationPct: -0.08,
    happinessBonus: 3,
    looksBonus: 1,
  },
  {
    id: 'compact_sedan',
    category: 'vehicle',
    icon: 'vehicles',
    name: { en: 'Hybrid Sedan', vi: 'Sedan Hybrid Gia đình' },
    description: {
      en: 'Reliable everyday car with smooth comfort and low fuel bills.',
      vi: 'Mẫu xe gia đình êm ái, bền bỉ và chi phí vận hành thấp.',
    },
    price: 26000,
    annualUpkeep: 1400,
    annualAppreciationPct: -0.1,
    happinessBonus: 6,
    looksBonus: 4,
  },
  {
    id: 'supercar',
    category: 'vehicle',
    icon: 'vehicles',
    name: { en: 'Twin-Turbo Supercar', vi: 'Siêu xe Thể thao V8' },
    description: {
      en: 'Carbon-fiber gullwing coupe that turns every sidewalk into a runway.',
      vi: 'Thân vỏ sợi carbon, động cơ gầm vang thu hút mọi ánh nhìn trên phố.',
    },
    price: 400_000,
    annualUpkeep: 18_000,
    annualAppreciationPct: -0.05,
    happinessBonus: 14,
    looksBonus: 12,
  },
  {
    id: 'track_hypercar',
    category: 'vehicle',
    icon: 'hypercar',
    name: { en: 'Limited-Edition Hypercar', vi: 'Siêu phẩm Hypercar Giới hạn' },
    description: {
      en: '1,800-horsepower bespoke carbon projectile built for billionaire collectors.',
      vi: 'Cỗ máy 1.800 mã lực bằng sợi carbon siêu nhẹ, sản xuất giới hạn toàn cầu.',
    },
    price: 4_500_000,
    annualUpkeep: 160_000,
    annualAppreciationPct: 0.02,
    happinessBonus: 18,
    looksBonus: 16,
  },
  {
    id: 'gulfstream_jet',
    category: 'vehicle',
    icon: 'privateJet',
    name: { en: 'Gulfstream Private Jet', vi: 'Chuyên cơ Riêng Gulfstream' },
    description: {
      en: 'Intercontinental ultra-long-range jet with private stateroom and satellite Wi-Fi.',
      vi: 'Chuyên cơ tầm xa xuyên lục địa với phòng ngủ riêng và nội thất mạ vàng.',
    },
    price: 85_000_000,
    annualUpkeep: 3_200_000,
    annualAppreciationPct: -0.04,
    happinessBonus: 24,
    looksBonus: 18,
  },
  {
    id: 'giga_yacht',
    category: 'vehicle',
    icon: 'gigaYacht',
    name: { en: '120m Giga-Yacht', vi: 'Siêu Du thuyền Giga 120m' },
    description: {
      en: 'Dual helipads, submarine dock, beach club, and full ocean crew.',
      vi: 'Hai bãi đáp trực thăng, khoang tàu ngầm mini và câu lạc bộ biển đẳng cấp.',
    },
    price: 450_000_000,
    annualUpkeep: 18_000_000,
    annualAppreciationPct: -0.03,
    happinessBonus: 28,
    looksBonus: 20,
  },
  {
    id: 'masterpiece_painting',
    category: 'vehicle',
    icon: 'masterpiece',
    name: { en: 'Famous Masterpiece Painting', vi: 'Tuyệt tác Hội họa Thế kỷ' },
    description: {
      en: 'Priceless museum-grade Renaissance oil painting coveted by sovereign museums.',
      vi: 'Bức sơn dầu kinh điển vô giá từng được trưng bày tại các bảo tàng lớn nhất thế giới.',
    },
    price: 800_000_000,
    annualUpkeep: 2_400_000,
    annualAppreciationPct: 0.06,
    happinessBonus: 22,
    looksBonus: 14,
  },
  {
    id: 'pro_sports_franchise',
    category: 'vehicle',
    icon: 'sportsTeam',
    name: { en: 'Major Pro Sports Franchise', vi: 'Đội bóng Chuyên nghiệp Hàng đầu' },
    description: {
      en: 'Own a premier global sports club, championship stadium, and broadcast empire.',
      vi: 'Sở hữu câu lạc bộ thể thao danh giá, sân vận động và bản quyền truyền hình.',
    },
    price: 7_500_000_000,
    annualUpkeep: 180_000_000,
    annualAppreciationPct: 0.08,
    happinessBonus: 32,
    looksBonus: 20,
  },
  {
    id: 'orbital_space_station',
    category: 'vehicle',
    icon: 'spaceStation',
    name: { en: 'Private Orbital Space Station', vi: 'Trạm Vũ trụ Tư nhân Quỹ đạo' },
    description: {
      en: 'Zero-gravity luxury habitat orbiting Earth with private rocket shuttles.',
      vi: 'Khu nghỉ dưỡng ngoài không gian quay quanh Trái Đất cùng đội tàu con thoi riêng.',
    },
    price: 90_000_000_000,
    annualUpkeep: 1_800_000_000,
    annualAppreciationPct: 0.04,
    happinessBonus: 40,
    looksBonus: 25,
  },
];

export const REAL_ESTATE_CATALOG: AssetTemplate[] = [
  {
    id: 'studio_apt',
    category: 'realestate',
    icon: 'realestate',
    name: { en: 'Downtown Studio', vi: 'Căn hộ Studio Trung tâm' },
    description: {
      en: 'Sunlit starter apartment steps away from coffee shops and transit.',
      vi: 'Căn hộ gọn gàng tràn ngập nắng, ngay gần quán cà phê và tuyến metro.',
    },
    price: 45_200,
    annualUpkeep: 1_400,
    countryPricing: {
      VN: { price: 45_200, annualUpkeep: 1_400 },
      JP: { price: 170_000, annualUpkeep: 4_600 },
      KR: { price: 215_000, annualUpkeep: 5_600 },
      UK: { price: 270_000, annualUpkeep: 7_000 },
      US: { price: 310_000, annualUpkeep: 8_200 },
    },
    annualAppreciationPct: 0.045,
    annualRentYieldPct: 0.052,
    happinessBonus: 6,
    looksBonus: 2,
  },
  {
    id: 'suburban_house',
    category: 'realestate',
    icon: 'realestate',
    name: { en: 'Suburban Garden Townhouse', vi: 'Nhà phố Ngoại ô Sân vườn' },
    description: {
      en: 'Three-bedroom family home with a shaded courtyard and home office.',
      vi: 'Nhà 3 phòng ngủ ấm cúng có khoảng sân xanh và phòng làm việc riêng.',
    },
    price: 320_000,
    annualUpkeep: 6_200,
    countryPricing: {
      VN: { price: 320_000, annualUpkeep: 6_200 },
      JP: { price: 450_000, annualUpkeep: 9_000 },
      KR: { price: 610_000, annualUpkeep: 12_200 },
      UK: { price: 640_000, annualUpkeep: 12_800 },
      US: { price: 690_000, annualUpkeep: 13_800 },
    },
    annualAppreciationPct: 0.055,
    annualRentYieldPct: 0.048,
    happinessBonus: 10,
    looksBonus: 4,
  },
  {
    id: 'luxury_penthouse',
    category: 'realestate',
    icon: 'realestate',
    name: { en: 'Tower-Top Ultra Penthouse', vi: 'Penthouse Siêu sang Đỉnh tháp' },
    description: {
      en: 'Private elevator foyer, panoramic infinity pool, and skyline terrace.',
      vi: 'Thang máy riêng, hồ bơi vô cực trên không và tầm nhìn 360 độ toàn thành phố.',
    },
    price: 6_000_000,
    annualUpkeep: 120_000,
    countryPricing: {
      VN: { price: 6_000_000, annualUpkeep: 120_000 },
      JP: { price: 9_000_000, annualUpkeep: 180_000 },
      KR: { price: 10_500_000, annualUpkeep: 210_000 },
      UK: { price: 15_000_000, annualUpkeep: 300_000 },
      US: { price: 18_000_000, annualUpkeep: 360_000 },
    },
    annualAppreciationPct: 0.065,
    annualRentYieldPct: 0.045,
    happinessBonus: 18,
    looksBonus: 12,
  },
  {
    id: 'mega_mansion',
    category: 'realestate',
    icon: 'megaMansion',
    name: { en: 'Million-Dollar Mega-Mansion', vi: 'Siêu Dinh thự Triệu đô' },
    description: {
      en: '25-bedroom hillside compound with private cinema, helipad, and 20-car vault.',
      vi: 'Siêu dinh thự 25 phòng ngủ có rạp phim riêng, bãi đáp trực thăng và hầm 20 siêu xe.',
    },
    price: 65_200_000,
    annualUpkeep: 1_250_000,
    countryPricing: {
      VN: { price: 65_200_000, annualUpkeep: 1_250_000 },
      JP: { price: 85_000_000, annualUpkeep: 1_650_000 },
      KR: { price: 90_000_000, annualUpkeep: 1_750_000 },
      UK: { price: 110_000_000, annualUpkeep: 2_150_000 },
      US: { price: 125_000_000, annualUpkeep: 2_450_000 },
    },
    annualAppreciationPct: 0.07,
    annualRentYieldPct: 0.042,
    happinessBonus: 24,
    looksBonus: 16,
  },
  {
    id: 'historic_castle',
    category: 'realestate',
    icon: 'castle',
    name: { en: 'European Fairytale Castle', vi: 'Lâu đài Cổ tích Châu Âu' },
    description: {
      en: '14th-century stone fortress with vineyards, moat, and grand royal banquet hall.',
      vi: 'Tòa lâu đài đá cổ kính thế kỷ 14 kèm vườn nho, hào nước và đại sảnh hoàng gia.',
    },
    price: 450_000_000,
    annualUpkeep: 9_000_000,
    countryPricing: {
      VN: { price: 450_000_000, annualUpkeep: 9_000_000 },
      JP: { price: 480_000_000, annualUpkeep: 9_600_000 },
      KR: { price: 480_000_000, annualUpkeep: 9_600_000 },
      UK: { price: 520_000_000, annualUpkeep: 10_400_000 },
      US: { price: 540_000_000, annualUpkeep: 10_800_000 },
    },
    annualAppreciationPct: 0.06,
    annualRentYieldPct: 0.04,
    happinessBonus: 28,
    looksBonus: 18,
  },
  {
    id: 'private_island',
    category: 'realestate',
    icon: 'island',
    name: { en: 'Private Tropical Island', vi: 'Hòn đảo Nhiệt đới Tư nhân' },
    description: {
      en: 'Turquoise lagoon archipelago with private runway, coral reef, and resort villas.',
      vi: 'Quần đảo biển xanh ngọc bích kèm đường băng riêng, rạn san hô và cụm biệt thự biển.',
    },
    price: 3_500_000_000,
    annualUpkeep: 65_200_000,
    countryPricing: {
      VN: { price: 3_500_000_000, annualUpkeep: 65_200_000 },
      JP: { price: 3_600_000_000, annualUpkeep: 67_000_000 },
      KR: { price: 3_600_000_000, annualUpkeep: 67_000_000 },
      UK: { price: 3_800_000_000, annualUpkeep: 71_000_000 },
      US: { price: 4_000_000_000, annualUpkeep: 75_000_000 },
    },
    annualAppreciationPct: 0.075,
    annualRentYieldPct: 0.039,
    happinessBonus: 34,
    looksBonus: 20,
  },
  {
    id: 'downtown_skyscraper',
    category: 'realestate',
    icon: 'skyscraper',
    name: { en: 'Iconic 110-Floor Skyscraper', vi: 'Tòa Tháp Chọc Trời Biểu tượng' },
    description: {
      en: '110-story financial landmark tower generating colossal global commercial leases.',
      vi: 'Tòa tháp tài chính 110 tầng biểu tượng mang lại dòng tiền cho thuê khổng lồ.',
    },
    price: 22_000_000_000,
    annualUpkeep: 420_000_000,
    countryPricing: {
      VN: { price: 22_000_000_000, annualUpkeep: 420_000_000 },
      JP: { price: 26_000_000_000, annualUpkeep: 500_000_000 },
      KR: { price: 27_500_000_000, annualUpkeep: 525_000_000 },
      UK: { price: 31_000_000_000, annualUpkeep: 590_000_000 },
      US: { price: 34_000_000_000, annualUpkeep: 650_000_000 },
    },
    annualAppreciationPct: 0.07,
    annualRentYieldPct: 0.044,
    happinessBonus: 36,
    looksBonus: 22,
  },
  {
    id: 'sovereign_smart_city',
    category: 'realestate',
    icon: 'smartCity',
    name: { en: 'Smart Megacity & Resort', vi: 'Siêu Đô thị Thông minh' },
    description: {
      en: 'Futuristic coastal metropolis with maglev transit, vertical forests, and sovereign docks.',
      vi: 'Thành phố tương lai bên bờ biển với tàu đệm từ, rừng thẳng đứng và bến siêu du thuyền.',
    },
    price: 100_000_000_000,
    annualUpkeep: 1_900_000_000,
    countryPricing: {
      VN: { price: 100_000_000_000, annualUpkeep: 1_900_000_000 },
      JP: { price: 115_000_000_000, annualUpkeep: 2_185_000_000 },
      KR: { price: 120_000_000_000, annualUpkeep: 2_280_000_000 },
      UK: { price: 135_000_000_000, annualUpkeep: 2_565_000_000 },
      US: { price: 150_000_000_000, annualUpkeep: 2_850_000_000 },
    },
    annualAppreciationPct: 0.08,
    annualRentYieldPct: 0.042,
    happinessBonus: 45,
    looksBonus: 25,
  },
];

export const INVESTMENT_CATALOG: InvestmentTemplate[] = [
  {
    id: 'savings',
    name: { en: 'High-Yield Savings', vi: 'Tiết kiệm Lãi suất cao' },
    description: {
      en: 'Guaranteed steady annual interest with zero principal loss.',
      vi: 'Lãi suất ổn định hàng năm, an toàn tuyệt đối cho vốn gốc.',
    },
    minReturnPct: 0.035,
    maxReturnPct: 0.055,
    riskLabel: { en: 'Low Risk', vi: 'Rủi ro thấp' },
  },
  {
    id: 'gold',
    name: { en: 'Gold Reserves', vi: 'Vàng Vật chất (SJC / Bullion)' },
    description: {
      en: 'Defensive inflation hedge that shines during market recessions.',
      vi: 'Tài sản trú ẩn an toàn giúp bảo toàn giá trị khi thị trường suy thoái.',
    },
    minReturnPct: -0.04,
    maxReturnPct: 0.14,
    riskLabel: { en: 'Defensive Hedge', vi: 'Trú ẩn An toàn' },
  },
  {
    id: 'index',
    name: { en: 'Global Equity Index', vi: 'Quỹ Chỉ số Cổ phiếu' },
    description: {
      en: 'Diversified ETF basket tracking top global companies.',
      vi: 'Danh mục ETF đa dạng theo dõi các tập đoàn hàng đầu thế giới.',
    },
    minReturnPct: -0.12,
    maxReturnPct: 0.24,
    riskLabel: { en: 'Moderate Risk', vi: 'Rủi ro trung bình' },
  },
  {
    id: 'bluechip',
    name: { en: 'Blue-Chip Tech Stocks', vi: 'Cổ phiếu Công nghệ Blue-Chip' },
    description: {
      en: 'High-growth semiconductor, cloud, and AI market leaders.',
      vi: 'Cổ phiếu đầu ngành bán dẫn, điện toán đám mây và AI tăng trưởng mạnh.',
    },
    minReturnPct: -0.22,
    maxReturnPct: 0.42,
    riskLabel: { en: 'Growth Equity', vi: 'Tăng trưởng Cao' },
  },
  {
    id: 'crypto',
    name: { en: 'Digital Assets / Crypto', vi: 'Tài sản số / Crypto' },
    description: {
      en: 'Wild volatility with dramatic bull runs and sharp drawdowns.',
      vi: 'Biến động cực mạnh với những đợt tăng phi mã hoặc sụt giảm sâu.',
    },
    minReturnPct: -0.45,
    maxReturnPct: 0.95,
    riskLabel: { en: 'High Volatility', vi: 'Biến động cao' },
  },
];

export const PET_CATALOG: PetTemplate[] = [
  {
    id: 'corgi',
    species: { en: 'Pembroke Corgi', vi: 'Chó Corgi chân ngắn' },
    defaultNames: ['Biscuit', 'Milo', 'Mochi', 'Bông'],
    adoptionFee: 450,
    annualUpkeep: 380,
  },
  {
    id: 'tabby',
    species: { en: 'British Shorthair Cat', vi: 'Mèo Anh lông ngắn' },
    defaultNames: ['Luna', 'Nori', 'Miu', 'Cam'],
    adoptionFee: 320,
    annualUpkeep: 280,
  },
  {
    id: 'retriever',
    species: { en: 'Golden Retriever', vi: 'Chó Golden Retriever' },
    defaultNames: ['Sunny', 'Max', 'Vàng', 'Charlie'],
    adoptionFee: 550,
    annualUpkeep: 460,
  },
  {
    id: 'shiba',
    species: { en: 'Shiba Inu', vi: 'Chó Shiba Inu' },
    defaultNames: ['Kibo', 'Yuzu', 'Kuma', 'Gấu'],
    adoptionFee: 600,
    annualUpkeep: 400,
  },
];
