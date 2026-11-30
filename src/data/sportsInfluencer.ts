import type {
  ActionIconName,
  LocalizedText,
  ProAthleteInjuryType,
  ProSportId,
  SocialContentCategory,
  SocialPlatformId,
} from '../types';

export interface SportSkillSpec {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
}

export interface ProSportSpec {
  id: ProSportId;
  icon: ActionIconName;
  name: LocalizedText;
  tagline: LocalizedText;
  baseUsSalary: number;
  maxUsSuperstarSalary: number;
  leaguesByCountry: Record<string, LocalizedText>;
  leagueTiersByCountry: Record<string, [LocalizedText, LocalizedText, LocalizedText, LocalizedText]>;
  teamsByCountry: Record<string, LocalizedText[]>;
  skills: [SportSkillSpec, SportSkillSpec, SportSkillSpec, SportSkillSpec];
}

export const PRO_SPORTS: Record<ProSportId, ProSportSpec> = {
  badminton: {
    id: 'badminton',
    icon: 'sportBadminton',
    name: { en: 'Badminton', vi: 'Cầu lông' },
    tagline: {
      en: 'High-speed racquet precision, net deception, and explosive jump smashes.',
      vi: 'Tốc độ phản xạ, kỹ thuật bỏ nhỏ trên lưới và những cú đập cầu uy lực.',
    },
    baseUsSalary: 52_000,
    maxUsSuperstarSalary: 1_850_000,
    leaguesByCountry: {
      VN: { en: 'Vietnam National Super League', vi: 'Giải Vô địch Cầu lông Quốc gia' },
      US: { en: 'North America Pro Tour', vi: 'Hệ thống Cầu lông Chuyên nghiệp Bắc Mỹ' },
      KR: { en: 'KBF Pro Super Series', vi: 'Giải Cầu lông Chuyên nghiệp Hàn Quốc' },
      JP: { en: 'Nippon S/J Badminton League', vi: 'Giải Cầu lông Chuyên nghiệp Nhật Bản' },
      UK: { en: 'All-England National Premier', vi: 'Giải Ngoại hạng Cầu lông Anh' },
    },
    leagueTiersByCountry: {
      VN: [
        { en: 'Vietnam Division II Shuttle Series', vi: 'Giải Cầu lông Hạng Nhì Quốc gia' },
        { en: 'Vietnam National Club Championship', vi: 'Giải Cầu lông Các CLB Mạnh Toàn quốc' },
        { en: 'Vietnam National Super League', vi: 'Giải Vô địch Cầu lông Quốc gia' },
        { en: 'BWF World Tour Super 1000 Elite', vi: 'Hệ thống World Tour Super 1000 Thế giới' },
      ],
      US: [
        { en: 'US Regional Open Circuit', vi: 'Hệ thống Giải Cầu lông Khu vực Mỹ' },
        { en: 'USA Badminton National Challenge', vi: 'Giải Cầu lông Thử thách Quốc gia Mỹ' },
        { en: 'North America Pro Tour', vi: 'Hệ thống Cầu lông Chuyên nghiệp Bắc Mỹ' },
        { en: 'BWF World Tour Super 1000 Elite', vi: 'Hệ thống World Tour Super 1000 Thế giới' },
      ],
      KR: [
        { en: 'Korea Challenger Badminton Series', vi: 'Giải Cầu lông Thử thách Hàn Quốc' },
        { en: 'KBF National Division', vi: 'Giải Cầu lông Hạng Nhất Hàn Quốc' },
        { en: 'KBF Pro Super Series', vi: 'Giải Cầu lông Chuyên nghiệp Hàn Quốc' },
        { en: 'BWF World Tour Super 1000 Elite', vi: 'Hệ thống World Tour Super 1000 Thế giới' },
      ],
      JP: [
        { en: 'Japan Division II Shuttle League', vi: 'Giải Cầu lông Hạng Hai Nhật Bản' },
        { en: 'Nippon Challenge Circuit', vi: 'Hệ thống Cầu lông Quốc gia Nhật Bản' },
        { en: 'Nippon S/J Badminton League', vi: 'Giải Cầu lông Chuyên nghiệp Nhật Bản' },
        { en: 'BWF World Tour Super 1000 Elite', vi: 'Hệ thống World Tour Super 1000 Thế giới' },
      ],
      UK: [
        { en: 'England County Badminton League', vi: 'Giải Cầu lông Hạt Liên hiệp Anh' },
        { en: 'UK National Championship Series', vi: 'Giải Cầu lông Quốc gia Anh' },
        { en: 'All-England National Premier', vi: 'Giải Ngoại hạng Cầu lông Anh' },
        { en: 'BWF World Tour Super 1000 Elite', vi: 'Hệ thống World Tour Super 1000 Thế giới' },
      ],
    },
    teamsByCountry: {
      VN: [
        { en: 'Saigon Lotus Shuttle Club', vi: 'CLB Cầu lông Bông Sen Sài Gòn' },
        { en: 'Hanoi Capital Aces', vi: 'CLB Cầu lông Thủ Đô Hà Nội' },
        { en: 'Da Nang Coastal Smash', vi: 'CLB Cầu lông Đà Nẵng' },
        { en: 'Bac Giang Athletics', vi: 'CLB Cầu lông Bắc Giang' },
      ],
      US: [
        { en: 'California Apex Racquets', vi: 'CLB Cầu lông Apex California' },
        { en: 'Boston Harbor Shuttlers', vi: 'CLB Cầu lông Boston Harbor' },
        { en: 'Seattle Emerald Club', vi: 'CLB Cầu lông Seattle Emerald' },
        { en: 'New York Metro Smash', vi: 'CLB Cầu lông Metro New York' },
      ],
      KR: [
        { en: 'Incheon Sky Badminton', vi: 'CLB Cầu lông Incheon Sky' },
        { en: 'Samsung Electromechanics', vi: 'CLB Cầu lông Samsung' },
        { en: 'Seoul Metropolitan Club', vi: 'CLB Cầu lông Thủ đô Seoul' },
        { en: 'Busan Port Racquets', vi: 'CLB Cầu lông Cảng Busan' },
      ],
      JP: [
        { en: 'Tokyo Unisys Club', vi: 'CLB Cầu lông Tokyo Unisys' },
        { en: 'Osaka Tonami Eagles', vi: 'CLB Cầu lông Osaka Tonami' },
        { en: 'Kyoto Precision Racquets', vi: 'CLB Cầu lông Kyoto Precision' },
        { en: 'Yokohama Bay Shuttlers', vi: 'CLB Cầu lông Vịnh Yokohama' },
      ],
      UK: [
        { en: 'Birmingham All-England Club', vi: 'CLB Cầu lông Birmingham' },
        { en: 'London Thames Racquets', vi: 'CLB Cầu lông Thames London' },
        { en: 'Manchester Court Athletics', vi: 'CLB Cầu lông Manchester' },
        { en: 'Edinburgh Highland Smash', vi: 'CLB Cầu lông Edinburgh' },
      ],
    },
    skills: [
      {
        id: 'smash',
        name: { en: 'Smash Power', vi: 'Lực đập cầu' },
        description: { en: 'Steep downward finishing power', vi: 'Uy lực những pha đập cầu dứt điểm' },
      },
      {
        id: 'netplay',
        name: { en: 'Net Play', vi: 'Kỹ thuật lưới' },
        description: { en: 'Tight spinning drops and net kills', vi: 'Độ chuẩn xác của các pha bỏ nhỏ và bắt lưới' },
      },
      {
        id: 'footwork',
        name: { en: 'Court Footwork', vi: 'Bước di chuyển' },
        description: { en: 'Explosive lunges and rapid recovery speed', vi: 'Tốc độ bật bước và bao sân toàn diện' },
      },
      {
        id: 'deception',
        name: { en: 'Wrist Deception', vi: 'Đánh lừa đối thủ' },
        description: { en: 'Delayed wrist flicks that freeze opponents', vi: 'Kỹ thuật cổ tay biến hóa gây bất ngờ' },
      },
    ],
  },
  volleyball: {
    id: 'volleyball',
    icon: 'sportVolleyball',
    name: { en: 'Volleyball', vi: 'Bóng chuyền' },
    tagline: {
      en: 'Sky-high vertical spikes, triple-wall blocks, and disciplined court chemistry.',
      vi: 'Sức bật tầm cao, hàng chắn thép và sự ăn ý chiến thuật trên sân đấu.',
    },
    baseUsSalary: 68_000,
    maxUsSuperstarSalary: 2_600_000,
    leaguesByCountry: {
      VN: { en: 'Vietnam National Volleyball League', vi: 'Giải Bóng chuyền Vô địch Quốc gia' },
      US: { en: 'Pro Volleyball Federation', vi: 'Giải Bóng chuyền Chuyên nghiệp Mỹ' },
      KR: { en: 'KOVO V-League', vi: 'Giải Bóng chuyền KOVO V-League' },
      JP: { en: 'SV.League Japan', vi: 'Giải Bóng chuyền SV.League Nhật Bản' },
      UK: { en: 'England National Super League', vi: 'Giải Ngoại hạng Bóng chuyền Anh' },
    },
    leagueTiersByCountry: {
      VN: [
        { en: 'Vietnam Division A Volleyball', vi: 'Giải Bóng chuyền Hạng A Toàn quốc' },
        { en: 'Hung Vuong Cup Contender League', vi: 'Cúp Hùng Vương & Hạng Nhất Quốc gia' },
        { en: 'Vietnam National Volleyball League', vi: 'Giải Bóng chuyền Vô địch Quốc gia' },
        { en: 'FIVB World Club Championship', vi: 'Giải Vô địch Các CLB Thế giới (FIVB)' },
      ],
      US: [
        { en: 'USPV Challenger Division', vi: 'Giải Bóng chuyền Hạng Hai Mỹ' },
        { en: 'PVF Rising Contenders', vi: 'Giải Bóng chuyền Cúp Liên đoàn Mỹ' },
        { en: 'Pro Volleyball Federation', vi: 'Giải Bóng chuyền Chuyên nghiệp Mỹ' },
        { en: 'FIVB World Club Championship', vi: 'Giải Vô địch Các CLB Thế giới (FIVB)' },
      ],
      KR: [
        { en: 'Korea Semi-Pro V-Cup', vi: 'Giải Bóng chuyền Bán chuyên Hàn Quốc' },
        { en: 'KOVO National Invitational', vi: 'Cúp Bóng chuyền Quốc gia KOVO' },
        { en: 'KOVO V-League', vi: 'Giải Bóng chuyền KOVO V-League' },
        { en: 'FIVB World Club Championship', vi: 'Giải Vô địch Các CLB Thế giới (FIVB)' },
      ],
      JP: [
        { en: 'Japan V.League Division 2', vi: 'Giải Bóng chuyền Hạng Hai Nhật Bản' },
        { en: 'Kurowashiki All-Japan Cup', vi: 'Cúp Bóng chuyền Toàn Nhật Bản' },
        { en: 'SV.League Japan', vi: 'Giải Bóng chuyền SV.League Nhật Bản' },
        { en: 'FIVB World Club Championship', vi: 'Giải Vô địch Các CLB Thế giới (FIVB)' },
      ],
      UK: [
        { en: 'England Division 1 Volleyball', vi: 'Giải Bóng chuyền Hạng Nhất Anh' },
        { en: 'British Volleyball Trophy', vi: 'Cúp Bóng chuyền Liên hiệp Anh' },
        { en: 'England National Super League', vi: 'Giải Ngoại hạng Bóng chuyền Anh' },
        { en: 'FIVB World Club Championship', vi: 'Giải Vô địch Các CLB Thế giới (FIVB)' },
      ],
    },
    teamsByCountry: {
      VN: [
        { en: 'Border Guard VC', vi: 'CLB Bóng chuyền Biên Phòng' },
        { en: 'Ninh Binh LienViet VC', vi: 'CLB Bóng chuyền Ninh Bình' },
        { en: 'VTV Binh Dien Long An', vi: 'CLB VTV Bình Điền Long An' },
        { en: 'Ho Chi Minh City Spikers', vi: 'CLB Bóng chuyền TP. Hồ Chí Minh' },
      ],
      US: [
        { en: 'Omaha Supernovas', vi: 'CLB Omaha Supernovas' },
        { en: 'San Diego Mojo', vi: 'CLB San Diego Mojo' },
        { en: 'Atlanta Vibe', vi: 'CLB Atlanta Vibe' },
        { en: 'Columbus Fury', vi: 'CLB Columbus Fury' },
      ],
      KR: [
        { en: 'Incheon Pink Spiders', vi: 'CLB Incheon Pink Spiders' },
        { en: 'Daejeon Red Sparks', vi: 'CLB Daejeon Red Sparks' },
        { en: 'Cheonan Hyundai Skywalkers', vi: 'CLB Cheonan Skywalkers' },
        { en: 'Suwon Hillstate VC', vi: 'CLB Suwon Hillstate' },
      ],
      JP: [
        { en: 'Osaka Bluteon', vi: 'CLB Osaka Bluteon' },
        { en: 'Suntory Sunbirds', vi: 'CLB Suntory Sunbirds' },
        { en: 'JT Marvelous Osaka', vi: 'CLB JT Marvelous' },
        { en: 'Tokyo Great Bears', vi: 'CLB Tokyo Great Bears' },
      ],
      UK: [
        { en: 'London Docklands VC', vi: 'CLB Bóng chuyền London Docklands' },
        { en: 'Durham Palatinates', vi: 'CLB Bóng chuyền Durham' },
        { en: 'Polonia London VC', vi: 'CLB Bóng chuyền Polonia London' },
        { en: 'Sheffield Hallam VC', vi: 'CLB Bóng chuyền Sheffield' },
      ],
    },
    skills: [
      {
        id: 'spike',
        name: { en: 'Spike Power', vi: 'Lực đập bóng' },
        description: { en: 'Vertical approach and cross-court kills', vi: 'Sức bật và lực dứt điểm trên lưới' },
      },
      {
        id: 'block',
        name: { en: 'Block Timing', vi: 'Chắn bóng' },
        description: { en: 'Reading setters and sealing the net', vi: 'Phán đoán chuyền hai và khóa hướng tấn công' },
      },
      {
        id: 'serve',
        name: { en: 'Jump Serve', vi: 'Phát bóng tấn công' },
        description: { en: 'Topspin aces and tactical float serves', vi: 'Độ hiểm hóc và tốc độ phát bóng ăn điểm' },
      },
      {
        id: 'dig',
        name: { en: 'Passing & Digging', vi: 'Đỡ bước một' },
        description: { en: 'Stable serve-receive and floor defense', vi: 'Khả năng phòng thủ và cứu bóng bền bỉ' },
      },
    ],
  },
  football: {
    id: 'football',
    icon: 'sportFootball',
    name: { en: 'Football', vi: 'Bóng đá' },
    tagline: {
      en: 'The global game—club rivalries, continental cups, and stadium immortality.',
      vi: 'Môn thể thao vua—khát vọng sân cỏ, cúp châu lục và vinh quang sân vận động.',
    },
    baseUsSalary: 95_000,
    maxUsSuperstarSalary: 14_500_000,
    leaguesByCountry: {
      VN: { en: 'V.League 1', vi: 'Giải Vô địch Quốc gia V.League 1' },
      US: { en: 'Major League Soccer (MLS)', vi: 'Giải Bóng đá Nhà nghề Mỹ (MLS)' },
      KR: { en: 'K League 1', vi: 'Giải Vô địch Quốc gia K League 1' },
      JP: { en: 'J1 League', vi: 'Giải Vô địch Quốc gia J1 League' },
      UK: { en: 'English Premier Division', vi: 'Giải Ngoại hạng Anh' },
    },
    leagueTiersByCountry: {
      VN: [
        { en: 'Vietnam Division II League', vi: 'Giải Bóng đá Hạng Nhì Quốc gia' },
        { en: 'V.League 2 (First Division)', vi: 'Giải Hạng Nhất Quốc gia (V.League 2)' },
        { en: 'V.League 1', vi: 'Giải Vô địch Quốc gia V.League 1' },
        { en: 'AFC Champions League Elite', vi: 'Giải Vô địch Các CLB Châu Á (AFC Elite)' },
      ],
      US: [
        { en: 'MLS Next Pro', vi: 'Giải Bóng đá Phát triển MLS Next Pro' },
        { en: 'USL Championship', vi: 'Giải Hạng Nhất USL Championship' },
        { en: 'Major League Soccer (MLS)', vi: 'Giải Bóng đá Nhà nghề Mỹ (MLS)' },
        { en: 'CONCACAF Champions Cup', vi: 'Cúp Vô địch Các CLB Bắc Mỹ (CONCACAF)' },
      ],
      KR: [
        { en: 'K3 League', vi: 'Giải Bóng đá K3 League' },
        { en: 'K League 2', vi: 'Giải Hạng Nhì K League 2' },
        { en: 'K League 1', vi: 'Giải Vô địch Quốc gia K League 1' },
        { en: 'AFC Champions League Elite', vi: 'Giải Vô địch Các CLB Châu Á (AFC Elite)' },
      ],
      JP: [
        { en: 'J3 League', vi: 'Giải Bóng đá J3 League' },
        { en: 'J2 League', vi: 'Giải Hạng Nhì J2 League' },
        { en: 'J1 League', vi: 'Giải Vô địch Quốc gia J1 League' },
        { en: 'AFC Champions League Elite', vi: 'Giải Vô địch Các CLB Châu Á (AFC Elite)' },
      ],
      UK: [
        { en: 'English League One', vi: 'Giải Hạng Nhất Anh (League One)' },
        { en: 'EFL Championship', vi: 'Giải Hạng Nhất EFL Championship' },
        { en: 'English Premier Division', vi: 'Giải Ngoại hạng Anh' },
        { en: 'European Champions Cup', vi: 'Cúp Vô địch Các CLB Châu Âu' },
      ],
    },
    teamsByCountry: {
      VN: [
        { en: 'Hanoi Capital FC', vi: 'CLB Bóng đá Hà Nội' },
        { en: 'Cong An Hanoi FC', vi: 'CLB Công An Hà Nội' },
        { en: 'Thep Xanh Nam Dinh', vi: 'CLB Thép Xanh Nam Định' },
        { en: 'Becamex Binh Duong', vi: 'CLB Becamex Bình Dương' },
      ],
      US: [
        { en: 'Inter Miami Athletic', vi: 'CLB Inter Miami' },
        { en: 'LA Galaxy FC', vi: 'CLB LA Galaxy' },
        { en: 'Seattle Sounders FC', vi: 'CLB Seattle Sounders' },
        { en: 'New York City FC', vi: 'CLB New York City' },
      ],
      KR: [
        { en: 'Ulsan HD FC', vi: 'CLB Ulsan HD' },
        { en: 'Jeonbuk Hyundai Motors', vi: 'CLB Jeonbuk Hyundai' },
        { en: 'FC Seoul', vi: 'CLB FC Seoul' },
        { en: 'Pohang Steelers', vi: 'CLB Pohang Steelers' },
      ],
      JP: [
        { en: 'Vissel Kobe', vi: 'CLB Vissel Kobe' },
        { en: 'Yokohama F. Marinos', vi: 'CLB Yokohama F. Marinos' },
        { en: 'Urawa Red Diamonds', vi: 'CLB Urawa Red Diamonds' },
        { en: 'Kawasaki Frontale', vi: 'CLB Kawasaki Frontale' },
      ],
      UK: [
        { en: 'North London Gunners', vi: 'CLB North London Gunners' },
        { en: 'Manchester Sky Blues', vi: 'CLB Manchester Sky Blues' },
        { en: 'Merseyside Reds FC', vi: 'CLB Merseyside Reds' },
        { en: 'West London Lions FC', vi: 'CLB West London Lions' },
      ],
    },
    skills: [
      {
        id: 'finishing',
        name: { en: 'Finishing', vi: 'Dứt điểm' },
        description: { en: 'Composure inside the penalty area', vi: 'Độ sắc bén và bình tĩnh trước khung thành' },
      },
      {
        id: 'dribbling',
        name: { en: 'Dribbling', vi: 'Rê bóng' },
        description: { en: 'Close ball control under tight pressing', vi: 'Kỹ thuật qua người trong không gian hẹp' },
      },
      {
        id: 'passing',
        name: { en: 'Passing Vision', vi: 'Nhãn quan chuyền bóng' },
        description: { en: 'Line-breaking through balls and tempo', vi: 'Tầm nhìn chiến thuật và chuyền kiến tạo' },
      },
      {
        id: 'pace',
        name: { en: 'Pace & Stamina', vi: 'Tốc độ & Sức bền' },
        description: { en: 'Sprint bursts over full 90 minutes', vi: 'Khả năng bứt tốc và duy trì thể lực suốt trận' },
      },
    ],
  },
  basketball: {
    id: 'basketball',
    icon: 'sportBasketball',
    name: { en: 'Basketball', vi: 'Bóng rổ' },
    tagline: {
      en: 'Perimeter precision, clutch fourth-quarter shots, and championship rings.',
      vi: 'Những cú ném ba điểm chuẩn xác, bản lĩnh hiệp đấu cuối và nhẫn vô địch.',
    },
    baseUsSalary: 140_000,
    maxUsSuperstarSalary: 18_000_000,
    leaguesByCountry: {
      VN: { en: 'Vietnam Pro Basketball (VBA)', vi: 'Giải Bóng rổ Chuyên nghiệp VBA' },
      US: { en: 'National Basketball Association', vi: 'Giải Bóng rổ Nhà nghề Mỹ' },
      KR: { en: 'Korean Basketball League (KBL)', vi: 'Giải Bóng rổ Chuyên nghiệp KBL' },
      JP: { en: 'B.League Division 1', vi: 'Giải Bóng rổ B.League Nhật Bản' },
      UK: { en: 'Super League Basketball UK', vi: 'Giải Bóng rổ Chuyên nghiệp Anh' },
    },
    leagueTiersByCountry: {
      VN: [
        { en: 'VBA Developmental League', vi: 'Giải Bóng rổ Hạng Nhất Phát triển VBA' },
        { en: 'Vietnam National Pro Cup', vi: 'Cúp Bóng rổ Vô địch Quốc gia' },
        { en: 'Vietnam Pro Basketball (VBA)', vi: 'Giải Bóng rổ Chuyên nghiệp VBA' },
        { en: 'Basketball Champions League Asia', vi: 'Giải Vô địch Bóng rổ Châu Á (BCL Asia)' },
      ],
      US: [
        { en: 'North America G-League', vi: 'Giải Bóng rổ Phát triển G-League' },
        { en: 'North America Pro Contender Cup', vi: 'Giải Bóng rổ Hạng Hai Bắc Mỹ' },
        { en: 'National Basketball Association', vi: 'Giải Bóng rổ Nhà nghề Mỹ' },
        { en: 'World Basketball Finals Elite', vi: 'Chung kết Siêu Cúp Bóng rổ Thế giới' },
      ],
      KR: [
        { en: 'KBL D-League', vi: 'Giải Bóng rổ Phát triển KBL D-League' },
        { en: 'KBL Cup Invitational', vi: 'Cúp Bóng rổ Chuyên nghiệp KBL' },
        { en: 'Korean Basketball League (KBL)', vi: 'Giải Bóng rổ Chuyên nghiệp KBL' },
        { en: 'East Asia Super League', vi: 'Giải Bóng rổ Siêu Cúp Đông Á (EASL)' },
      ],
      JP: [
        { en: 'B.League Division 3', vi: 'Giải Bóng rổ B.League Hạng 3' },
        { en: 'B.League Division 2', vi: 'Giải Bóng rổ B.League Hạng 2' },
        { en: 'B.League Division 1', vi: 'Giải Bóng rổ B.League Nhật Bản' },
        { en: 'East Asia Super League', vi: 'Giải Bóng rổ Siêu Cúp Đông Á (EASL)' },
      ],
      UK: [
        { en: 'British Championship Basketball', vi: 'Giải Bóng rổ Hạng Nhất Anh' },
        { en: 'British Basketball Trophy', vi: 'Cúp Bóng rổ Liên hiệp Anh' },
        { en: 'Super League Basketball UK', vi: 'Giải Bóng rổ Chuyên nghiệp Anh' },
        { en: 'EuroLeague Champions Cup', vi: 'Giải Bóng rổ Vô địch Châu Âu' },
      ],
    },
    teamsByCountry: {
      VN: [
        { en: 'Saigon Heat', vi: 'CLB Saigon Heat' },
        { en: 'Hanoi Buffaloes', vi: 'CLB Hanoi Buffaloes' },
        { en: 'Cantho Catfish', vi: 'CLB Cantho Catfish' },
        { en: 'Nha Trang Dolphins', vi: 'CLB Nha Trang Dolphins' },
      ],
      US: [
        { en: 'Boston Shamrocks', vi: 'CLB Boston Shamrocks' },
        { en: 'Los Angeles Gold', vi: 'CLB Los Angeles Gold' },
        { en: 'Golden Bay Warriors', vi: 'CLB Golden Bay Warriors' },
        { en: 'New York Empire', vi: 'CLB New York Empire' },
      ],
      KR: [
        { en: 'Busan KCC Egis', vi: 'CLB Busan KCC Egis' },
        { en: 'Seoul SK Knights', vi: 'CLB Seoul SK Knights' },
        { en: 'Suwon KT Sonicboom', vi: 'CLB Suwon KT Sonicboom' },
        { en: 'Anyang JungKwanJang', vi: 'CLB Anyang Red Boosters' },
      ],
      JP: [
        { en: 'Chiba Jets Funabashi', vi: 'CLB Chiba Jets' },
        { en: 'Ryukyu Golden Kings', vi: 'CLB Ryukyu Golden Kings' },
        { en: 'Alvark Tokyo', vi: 'CLB Alvark Tokyo' },
        { en: 'Utsunomiya Brex', vi: 'CLB Utsunomiya Brex' },
      ],
      UK: [
        { en: 'London Lions BC', vi: 'CLB London Lions' },
        { en: 'Leicester Riders', vi: 'CLB Leicester Riders' },
        { en: 'Newcastle Eagles', vi: 'CLB Newcastle Eagles' },
        { en: 'Cheshire Phoenix', vi: 'CLB Cheshire Phoenix' },
      ],
    },
    skills: [
      {
        id: 'three_pt',
        name: { en: 'Three-Point Shot', vi: 'Ném 3 điểm' },
        description: { en: 'Deep perimeter release accuracy', vi: 'Độ chuẩn xác khi dứt điểm từ vòng ngoài' },
      },
      {
        id: 'handles',
        name: { en: 'Ball Handling', vi: 'Kiểm soát bóng' },
        description: { en: 'Creating separation off the dribble', vi: 'Kỹ năng dẫn bóng và thoát pressing' },
      },
      {
        id: 'defense',
        name: { en: 'Perimeter Defense', vi: 'Phòng ngự' },
        description: { en: 'Lateral agility, steals, and contests', vi: 'Cản phá, cướp bóng và bám sát đối thủ' },
      },
      {
        id: 'finishing',
        name: { en: 'Rim Finishing', vi: 'Xâm nhập & Úp rổ' },
        description: { en: 'Acrobatic layups and explosive dunks', vi: 'Khả năng đột phá và ghi điểm cận rổ' },
      },
    ],
  },
};

export const PRO_SPORT_IDS: ProSportId[] = ['badminton', 'volleyball', 'football', 'basketball'];

export interface ProInjuryCatalogItem {
  type: ProAthleteInjuryType;
  name: LocalizedText;
  severity: 'mild' | 'moderate' | 'severe';
  fitnessDrop: number;
  healthDrop: number;
  ptCostUsd: number;
  surgeryCostUsd: number;
}

export const PRO_INJURIES: ProInjuryCatalogItem[] = [
  {
    type: 'hamstring_pull',
    name: { en: 'Hamstring Pull', vi: 'Căng cơ đùi sau' },
    severity: 'mild',
    fitnessDrop: 7,
    healthDrop: 4,
    ptCostUsd: 1_200,
    surgeryCostUsd: 4_500,
  },
  {
    type: 'ankle_sprain',
    name: { en: 'High Ankle Sprain', vi: 'Bong gân cổ chân nặng' },
    severity: 'mild',
    fitnessDrop: 8,
    healthDrop: 5,
    ptCostUsd: 1_600,
    surgeryCostUsd: 5_800,
  },
  {
    type: 'rotator_cuff',
    name: { en: 'Rotator Cuff Strain', vi: 'Chấn thương chóp xoay vai' },
    severity: 'moderate',
    fitnessDrop: 11,
    healthDrop: 7,
    ptCostUsd: 2_800,
    surgeryCostUsd: 12_500,
  },
  {
    type: 'stress_fracture',
    name: { en: 'Tibial Stress Fracture', vi: 'Nứt xương do quá tải' },
    severity: 'moderate',
    fitnessDrop: 14,
    healthDrop: 9,
    ptCostUsd: 3_500,
    surgeryCostUsd: 16_000,
  },
  {
    type: 'acl_tear',
    name: { en: 'ACL Ligament Tear', vi: 'Đứt dây chằng chéo trước (ACL)' },
    severity: 'severe',
    fitnessDrop: 20,
    healthDrop: 14,
    ptCostUsd: 5_200,
    surgeryCostUsd: 28_000,
  },
];

export interface SocialPlatformSpec {
  id: SocialPlatformId;
  name: LocalizedText;
  baseGrowth: number;
  cpmUsdPer100k: number;
  accentHex: string;
}

export const SOCIAL_PLATFORMS: Record<SocialPlatformId, SocialPlatformSpec> = {
  youtube: {
    id: 'youtube',
    name: { en: 'YouTube', vi: 'YouTube' },
    baseGrowth: 480,
    cpmUsdPer100k: 6_200,
    accentHex: '#DC2626',
  },
  tiktok: {
    id: 'tiktok',
    name: { en: 'TikTok', vi: 'TikTok' },
    baseGrowth: 920,
    cpmUsdPer100k: 2_800,
    accentHex: '#0F172A',
  },
  instagram: {
    id: 'instagram',
    name: { en: 'Instagram', vi: 'Instagram' },
    baseGrowth: 610,
    cpmUsdPer100k: 4_100,
    accentHex: '#C026D3',
  },
  twitch: {
    id: 'twitch',
    name: { en: 'Twitch', vi: 'Twitch' },
    baseGrowth: 390,
    cpmUsdPer100k: 5_400,
    accentHex: '#7C3AED',
  },
};

export const SOCIAL_PLATFORM_IDS: SocialPlatformId[] = ['youtube', 'tiktok', 'instagram', 'twitch'];

export interface SocialCategorySpec {
  id: SocialContentCategory;
  name: LocalizedText;
  viralMultiplier: number;
}

export const SOCIAL_CATEGORIES: SocialCategorySpec[] = [
  { id: 'vlog', name: { en: 'Daily Life & Travel Vlog', vi: 'Vlog Đời sống & Du lịch' }, viralMultiplier: 1.05 },
  { id: 'gaming', name: { en: 'Competitive Gaming', vi: 'Chơi game & Bình luận' }, viralMultiplier: 1.15 },
  { id: 'comedy', name: { en: 'Comedy Skit', vi: 'Tiểu phẩm Hài hước' }, viralMultiplier: 1.3 },
  { id: 'fitness', name: { en: 'Athletic & Fitness Routine', vi: 'Thể hình & Luyện tập' }, viralMultiplier: 1.1 },
  { id: 'beauty_fashion', name: { en: 'Style & Lookbook', vi: 'Thời trang & Phong cách' }, viralMultiplier: 1.2 },
  { id: 'tech_review', name: { en: 'Tech Deep-Dive', vi: 'Đánh giá Công nghệ' }, viralMultiplier: 1.12 },
  { id: 'challenge', name: { en: 'Viral Challenge', vi: 'Thử thách Cộng đồng' }, viralMultiplier: 1.45 },
];

export const VIRAL_TREND_TOPICS: LocalizedText[] = [
  { en: '24-Hour Minimalist Budget Challenge', vi: 'Thử thách Chi tiêu Tối giản 24 Giờ' },
  { en: 'Behind-the-Scenes Day in the Life', vi: 'Một ngày Hậu trường Thực tế' },
  { en: 'High-Speed Reaction Commentary', vi: 'Phân tích Xu hướng Nóng trong Tuần' },
  { en: 'Pro Training Routine Breakdown', vi: 'Chia sẻ Giáo án Rèn luyện Chuyên sâu' },
  { en: 'Cross-Creator Mystery Box Collab', vi: 'Hợp tác Mở Hộp Bí ẩn cùng Khách mời' },
  { en: 'Unfiltered Q&A with Fans', vi: 'Hỏi Đáp Thẳng thắn cùng Khán giả' },
];

export interface SponsorPoolTemplate {
  brandName: LocalizedText;
  basePayoutUsd: number;
  isShady: boolean;
  karmaRisk: number;
  popularityImpact: number;
  followerImpact: number;
}

export const SPONSORSHIP_POOL: SponsorPoolTemplate[] = [
  {
    brandName: { en: 'Nordic Audio Studio Gear', vi: 'Thiết bị Âm thanh Nordic Studio' },
    basePayoutUsd: 12_000,
    isShady: false,
    karmaRisk: 0,
    popularityImpact: 2,
    followerImpact: 12_000,
  },
  {
    brandName: { en: 'Veloce Hydration Beverage', vi: 'Nước uống Thể thao Veloce' },
    basePayoutUsd: 18_500,
    isShady: false,
    karmaRisk: 0,
    popularityImpact: 3,
    followerImpact: 18_000,
  },
  {
    brandName: { en: 'Horizon Cloud Productivity', vi: 'Nền tảng Công việc Horizon Cloud' },
    basePayoutUsd: 24_000,
    isShady: false,
    karmaRisk: 0,
    popularityImpact: 2,
    followerImpact: 14_000,
  },
  {
    brandName: { en: 'MoonVault Yield Token (High-Risk)', vi: 'Token Lợi suất MoonVault (Rủi ro cao)' },
    basePayoutUsd: 68_000,
    isShady: true,
    karmaRisk: -16,
    popularityImpact: -18,
    followerImpact: -35_000,
  },
  {
    brandName: { en: 'HyperBurn Unregulated Supplement (High-Risk)', vi: 'Thực phẩm HyperBurn Không Kiểm định (Rủi ro cao)' },
    basePayoutUsd: 54_000,
    isShady: true,
    karmaRisk: -14,
    popularityImpact: -15,
    followerImpact: -28_000,
  },
];
