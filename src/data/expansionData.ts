import type {
  ActionIconName,
  HealthcareTier,
  LocalizedText,
  MegaprojectId,
  WorldCrisisId,
} from '../types';

// ==================== 1. HEALTHCARE TIERS ====================

export interface HealthcareTierSpec {
  id: HealthcareTier;
  icon: ActionIconName;
  name: LocalizedText;
  description: LocalizedText;
  usCostUsd: number;
  vnCostUsd: number;
  healthGainMin: number;
  healthGainMax: number;
  stressRelief: number;
  misdiagnosisChance: number;
  longevityChance: number;
}

export const HEALTHCARE_TIERS: HealthcareTierSpec[] = [
  {
    id: 'public_clinic',
    icon: 'clinicPublic',
    name: { en: 'Public / Local Clinic', vi: 'Phòng khám / Bệnh viện Công' },
    description: {
      en: 'Affordable or free care, but long queues carry a risk of slow recovery or misdiagnosis.',
      vi: 'Chi phí rất thấp hoặc miễn phí, nhưng quá tải nên dễ hồi phục chậm hoặc chẩn đoán sai.',
    },
    usCostUsd: 120,
    vnCostUsd: 25,
    healthGainMin: 4,
    healthGainMax: 10,
    stressRelief: 3,
    misdiagnosisChance: 0.24,
    longevityChance: 0,
  },
  {
    id: 'private_hospital',
    icon: 'clinicPrivate',
    name: { en: 'Private Hospital', vi: 'Bệnh viện Tư nhân Chất lượng cao' },
    description: {
      en: 'Reliable specialists, modern diagnostics, and steady physical recovery.',
      vi: 'Bác sĩ chuyên khoa giàu kinh nghiệm, thiết bị hiện đại và hồi phục ổn định.',
    },
    usCostUsd: 2400,
    vnCostUsd: 450,
    healthGainMin: 14,
    healthGainMax: 22,
    stressRelief: 10,
    misdiagnosisChance: 0.04,
    longevityChance: 0,
  },
  {
    id: 'vip_center',
    icon: 'clinicVip',
    name: { en: 'VIP International Medical Center', vi: 'Trung tâm Y tế Quốc tế VIP' },
    description: {
      en: 'Concierge regenerative care that maximizes recovery, clears burnout, and adds longevity.',
      vi: 'Chăm sóc phục hồi đẳng cấp quốc tế, xả stress tối đa và kéo dài tuổi thọ.',
    },
    usCostUsd: 28000,
    vnCostUsd: 8000,
    healthGainMin: 26,
    healthGainMax: 36,
    stressRelief: 24,
    misdiagnosisChance: 0,
    longevityChance: 0.35,
  },
];

// ==================== 2. SECRET INTELLIGENCE & ANOMALY AGENCY ====================

export interface IntelligenceRankSpec {
  index: number;
  title: LocalizedText;
  usSalary: number;
  vnSalary: number;
  minYears: number;
  minClearance: number;
}

export const INTELLIGENCE_RANKS: IntelligenceRankSpec[] = [
  {
    index: 0,
    title: { en: 'Field Operative', vi: 'Đặc vụ Hiện trường' },
    usSalary: 115_000,
    vnSalary: 32_000,
    minYears: 2,
    minClearance: 75,
  },
  {
    index: 1,
    title: { en: 'Senior Handler', vi: 'Điều phối viên Cấp cao' },
    usSalary: 185_000,
    vnSalary: 56_000,
    minYears: 3,
    minClearance: 85,
  },
  {
    index: 2,
    title: { en: 'Division Chief', vi: 'Trưởng phòng Đặc nhiệm' },
    usSalary: 290_000,
    vnSalary: 95_000,
    minYears: 4,
    minClearance: 92,
  },
  {
    index: 3,
    title: { en: 'Agency Director', vi: 'Tổng Cục trưởng Cục Tình báo' },
    usSalary: 480_000,
    vnSalary: 180_000,
    minYears: 99,
    minClearance: 100,
  },
];

export function getAgencyNameForCountry(countryCode: string): LocalizedText {
  switch (countryCode) {
    case 'VN':
      return {
        en: 'General Dept. of National Intelligence & Anomalies',
        vi: 'Tổng cục Tình báo & Kiểm soát Dị nhân Quốc gia',
      };
    case 'US':
      return {
        en: 'Directorate of Strategic Intelligence & Containment (DSIC)',
        vi: 'Cục Tình báo Chiến lược & Phong tỏa Dị nhân Hoa Kỳ',
      };
    case 'KR':
      return {
        en: 'National Intelligence & Anomaly Bureau (NIAB)',
        vi: 'Cục Tình báo & An ninh Dị biệt Hàn Quốc',
      };
    case 'JP':
      return {
        en: 'Public Security & Anomaly Countermeasures Agency',
        vi: 'Cơ quan Tình báo Công an & Đối phó Dị nhân Nhật Bản',
      };
    default:
      return {
        en: 'MI-9 Special Intelligence & Containment Directorate',
        vi: 'Cục Tình báo Đặc biệt MI-9 Vương quốc Anh',
      };
  }
}

export interface IntelligenceOpSpec {
  id: 'espionage' | 'intercept_traitor' | 'deploy_mech' | 'divert_budget';
  icon: ActionIconName;
  title: LocalizedText;
  description: LocalizedText;
  minRank: number;
  stressCost: number;
  usesVaultHack?: boolean;
}

export const INTELLIGENCE_OPS: IntelligenceOpSpec[] = [
  {
    id: 'espionage',
    icon: 'vaultHack',
    title: { en: 'Foreign Espionage Hack', vi: 'Điệp vụ Xâm nhập Mạng Nước ngoài' },
    description: {
      en: 'Infiltrate rival state servers via 4-Digit Hack Deduction to raise Clearance & Black Budget.',
      vi: 'Giải mã 4 chữ số xâm nhập hệ thống đối thủ để tăng Tín nhiệm & Ngân sách Mật.',
    },
    minRank: 0,
    stressCost: 14,
    usesVaultHack: true,
  },
  {
    id: 'intercept_traitor',
    icon: 'intelligence',
    title: { en: 'Intercept Corporate/Political Traitor', vi: 'Chặn đứng Gián điệp & Nội gián' },
    description: {
      en: 'Neutralize high-level leaks and earn direct commendations from National Leadership.',
      vi: 'Vô hiệu hóa đường dây phản gián cao cấp và nhận khen thưởng mật.',
    },
    minRank: 0,
    stressCost: 12,
  },
  {
    id: 'deploy_mech',
    icon: 'aiRobot',
    title: { en: 'Deploy AI Hunter Mechs', vi: 'Triển khai Robot Săn Dị nhân AI' },
    description: {
      en: 'Dispatch autonomous suppression mechs against rogue anomalies (+Clearance, +Agency prestige).',
      vi: 'Điều động đội hình Robot AI khống chế mục tiêu dị biệt nguy hiểm.',
    },
    minRank: 1,
    stressCost: 16,
  },
  {
    id: 'divert_budget',
    icon: 'blackBudget',
    title: { en: 'Divert Black-Budget Funds', vi: 'Rút Ngầm Ngân sách Mật' },
    description: {
      en: 'Quietly siphon off-the-books agency funds into offshore accounts (high Inspection Risk!).',
      vi: 'Âm thầm chuyển quỹ mật ngoài sổ sách sang tài khoản cá nhân (Rủi ro bị thanh tra!).',
    },
    minRank: 1,
    stressCost: 18,
  },
];

// ==================== 3. PHILANTHROPY, LOBBYING & MEGAPROJECTS ====================

export interface PhilanthropyCauseSpec {
  id: 'medical' | 'scholarships' | 'disaster';
  title: LocalizedText;
  description: LocalizedText;
  karmaGain: number;
  approvalGain: number;
}

export const PHILANTHROPY_CAUSES: PhilanthropyCauseSpec[] = [
  {
    id: 'medical',
    title: { en: 'Medical Research Endowment', vi: 'Quỹ Nghiên cứu Y học' },
    description: {
      en: 'Fund oncology & longevity breakthroughs (+Karma, +Health morale).',
      vi: 'Tài trợ đột phá y học và điều trị bệnh hiểm nghèo (+Nghiệp lực, +Uy tín).',
    },
    karmaGain: 10,
    approvalGain: 8,
  },
  {
    id: 'scholarships',
    title: { en: 'National University Scholarships', vi: 'Quỹ Học bổng Đại học Quốc gia' },
    description: {
      en: 'Sponsor thousands of underprivileged top students (+Karma, +Legacy prestige).',
      vi: 'Tài trợ học bổng toàn phần cho hàng nghìn sinh viên xuất sắc vượt khó.',
    },
    karmaGain: 12,
    approvalGain: 9,
  },
  {
    id: 'disaster',
    title: { en: 'Emergency Disaster Relief', vi: 'Quỹ Cứu trợ Thiên tai Khẩn cấp' },
    description: {
      en: 'Deploy immediate relief fleets during floods and storms (+Major Approval & Karma).',
      vi: 'Huy động cứu trợ tức thời cho vùng bão lũ (+Uy tín công chúng & Nghiệp lực cao).',
    },
    karmaGain: 14,
    approvalGain: 12,
  },
];

export interface LobbyingOptionSpec {
  id: 'tax_cut' | 'heat_shield' | 'defense_contract';
  title: LocalizedText;
  description: LocalizedText;
  costUsd: number;
  durationYears: number;
}

export const LOBBYING_OPTIONS: LobbyingOptionSpec[] = [
  {
    id: 'tax_cut',
    title: { en: 'Lobby for Corporate Tax Cuts', vi: 'Vận động Giảm Thuế Doanh nghiệp' },
    description: {
      en: 'Cuts personal/corporate effective tax burden by 35% for 4 years.',
      vi: 'Giảm 35% gánh nặng thuế thu nhập và doanh nghiệp trong 4 năm.',
    },
    costUsd: 2_500_000,
    durationYears: 4,
  },
  {
    id: 'heat_shield',
    title: { en: 'Regulatory Inspection Shield', vi: 'Vận động Hạ nhiệt Thanh tra' },
    description: {
      en: 'Immediately cuts Audit/Inspection Heat by 35% and shields against audits for 3 years.',
      vi: 'Giảm ngay 35% Rủi ro Thanh tra và tạo lá chắn pháp lý trong 3 năm.',
    },
    costUsd: 4_000_000,
    durationYears: 3,
  },
  {
    id: 'defense_contract',
    title: { en: 'Secure State Infrastructure / Defense Contract', vi: 'Đấu thầu Dự án Quốc phòng & Hạ tầng' },
    description: {
      en: 'Generates +$8M–$25M/yr in state contract windfalls (higher if CEO) for 4 years.',
      vi: 'Mang về nguồn thu hợp đồng nhà nước +$8M–$25M/năm trong 4 năm.',
    },
    costUsd: 8_000_000,
    durationYears: 4,
  },
];

export interface MegaprojectSpec {
  id: MegaprojectId;
  title: LocalizedText;
  description: LocalizedText;
  costUsd: number;
  annualDividendUsd: number;
  karmaBonus: number;
}

export const MEGAPROJECTS: MegaprojectSpec[] = [
  {
    id: 'fusion_reactor',
    title: { en: 'Commercial Fusion Reactor Grid', vi: 'Mạng lưới Lò Phản ứng Nhiệt hạch' },
    description: {
      en: 'Clean unlimited baseload power yielding massive energy dividends every year.',
      vi: 'Nguồn năng lượng sạch vô hạn mang lại cổ tức công nghệ khổng lồ hàng năm.',
    },
    costUsd: 5_000_000_000,
    annualDividendUsd: 650_000_000,
    karmaBonus: 15,
  },
  {
    id: 'orbital_colony',
    title: { en: 'Orbital Space Colony', vi: 'Thuộc địa Không gian Quỹ đạo' },
    description: {
      en: 'Permanent low-Earth orbital habitat generating orbital tourism & aerospace licensing royalties.',
      vi: 'Trạm định cư quỹ đạo vĩnh cửu tạo doanh thu hàng không vũ trụ kỷ lục.',
    },
    costUsd: 15_000_000_000,
    annualDividendUsd: 2_100_000_000,
    karmaBonus: 12,
  },
  {
    id: 'sovereign_ai',
    title: { en: 'Sovereign AI Supercluster', vi: 'Siêu Cụm Trí tuệ Nhân tạo Chủ quyền' },
    description: {
      en: 'Continental-scale compute monopoly delivering $14 billion/yr in global AI royalties.',
      vi: 'Hạ tầng tính toán quy mô châu lục tạo cổ tức bản quyền AI 14 tỷ USD/năm.',
    },
    costUsd: 100_000_000_000,
    annualDividendUsd: 14_000_000_000,
    karmaBonus: 8,
  },
];

// ==================== 4. GLOBAL WORLD CRISES ====================

export interface WorldCrisisSpec {
  id: WorldCrisisId;
  title: LocalizedText;
  summary: LocalizedText;
  durationYears: number;
}

export const WORLD_CRISES: Record<WorldCrisisId, WorldCrisisSpec> = {
  pandemic: {
    id: 'pandemic',
    title: { en: 'Global Pandemic', vi: 'Đại dịch Toàn cầu' },
    summary: {
      en: 'Hospitals strained (-Health), biotech/gold resilient, travel & retail depressed.',
      vi: 'Hệ thống y tế quá tải (-Sức khỏe), cổ phiếu dược/vàng tăng mạnh, du lịch suy giảm.',
    },
    durationYears: 3,
  },
  ai_wave: {
    id: 'ai_wave',
    title: { en: 'AI Automation Wave', vi: 'Làn sóng Tự động hóa AI' },
    summary: {
      en: 'Blue-chip tech stocks boom (+22%/yr) while entry-level salaries stagnate.',
      vi: 'Cổ phiếu công nghệ bùng nổ (+22%/năm) nhưng lương phổ thông chững lại.',
    },
    durationYears: 4,
  },
  energy_shock: {
    id: 'energy_shock',
    title: { en: 'Global Energy & Supply Shock', vi: 'Khủng hoảng Năng lượng & Chuỗi cung ứng' },
    summary: {
      en: 'Living expenses spike +35%, testing national presidential approval ratings.',
      vi: 'Chi phí sinh hoạt tăng vọt +35%, thử thách nghiêm trọng tín nhiệm chính phủ.',
    },
    durationYears: 3,
  },
};

// ==================== 5. COURTROOM CONTRADICTION SPOTTER CASES ====================

export interface ContradictionCase {
  id: string;
  witnessName: LocalizedText;
  statementLines: [LocalizedText, LocalizedText, LocalizedText];
  evidence: Array<{
    id: string;
    label: LocalizedText;
    detail: LocalizedText;
    isContradiction: boolean;
  }>;
  explanation: LocalizedText;
}

export const CONTRADICTION_CASES: ContradictionCase[] = [
  {
    id: 'case_wire_time',
    witnessName: { en: 'Prosecution Auditor', vi: 'Kiểm toán viên Viện Kiểm sát' },
    statementLines: [
      {
        en: '1. "The defendant personally authorized the offshore wire at 11:40 PM on Tuesday."',
        vi: '1. "Bị cáo đã đích thân ký lệnh chuyển tiền ra nước ngoài lúc 23:40 tối thứ Ba."',
      },
      {
        en: '2. "No other executive held the hardware token inside the vault that evening."',
        vi: '2. "Không có lãnh đạo nào khác cầm thiết bị xác thực trong kho bạc tối hôm đó."',
      },
      {
        en: '3. "The bank servers confirmed the signature came from the downtown terminal."',
        vi: '3. "Máy chủ ngân hàng xác nhận lệnh ký phát đi từ máy trạm trung tâm."',
      },
    ],
    evidence: [
      {
        id: 'ev_a',
        label: { en: 'Office Keycard Log', vi: 'Nhật ký Thẻ từ Văn phòng' },
        detail: {
          en: 'Shows the defendant entered the building at 9:15 AM Tuesday morning.',
          vi: 'Ghi nhận bị cáo vào tòa nhà lúc 09:15 sáng thứ Ba.',
        },
        isContradiction: false,
      },
      {
        id: 'ev_b',
        label: { en: 'International Flight Boarding Pass', vi: 'Thẻ lên Máy bay Quốc tế' },
        detail: {
          en: 'Airlines & Customs confirm the defendant was mid-flight at 35,000 ft from 8:00 PM to 4:00 AM.',
          vi: 'Hải quan xác nhận bị cáo đang trên chuyến bay quốc tế từ 20:00 đến 04:00 sáng hôm sau.',
        },
        isContradiction: true,
      },
      {
        id: 'ev_c',
        label: { en: 'Corporate Org Chart', vi: 'Sơ đồ Tổ chức Công ty' },
        detail: {
          en: 'Lists the defendant as an authorized account signatory since last year.',
          vi: 'Liệt kê bị cáo có quyền ký duyệt tài khoản từ năm ngoái.',
        },
        isContradiction: false,
      },
    ],
    explanation: {
      en: 'Direct contradiction! The defendant could not physically operate the downtown terminal while airborne.',
      vi: 'Mâu thuẫn trực tiếp! Bị cáo không thể trực tiếp thao tác máy trạm trung tâm khi đang ở trên chuyến bay quốc tế.',
    },
  },
  {
    id: 'case_cctv_jacket',
    witnessName: { en: 'Night Security Guard', vi: 'Bảo vệ Ca đêm' },
    statementLines: [
      {
        en: '1. "I clearly watched the suspect unlock the rear storage gate under bright floodlights."',
        vi: '1. "Tôi nhìn rõ nghi phạm mở khóa cổng kho sau dưới ánh đèn pha sáng rực."',
      },
      {
        en: '2. "The suspect fled immediately in a red sports coupe at 1:15 AM."',
        vi: '2. "Nghi phạm lập tức lái chiếc xe thể thao màu đỏ tẩu thoát lúc 01:15 sáng."',
      },
      {
        en: '3. "I called dispatch three minutes later once the alarm tripped."',
        vi: '3. "Tôi gọi báo trung tâm 3 phút sau khi chuông báo động reo."',
      },
    ],
    evidence: [
      {
        id: 'ev_a',
        label: { en: 'Municipal Power Outage Report', vi: 'Báo cáo Mất điện Khu vực' },
        detail: {
          en: 'District grid suffered a total blackout from 12:30 AM to 2:00 AM—all floodlights were dead.',
          vi: 'Toàn khu vực mất điện hoàn toàn từ 00:30 đến 02:00 sáng—toàn bộ đèn pha đều tắt ngúm.',
        },
        isContradiction: true,
      },
      {
        id: 'ev_b',
        label: { en: 'Vehicle Registration Slip', vi: 'Giấy Đăng ký Xe' },
        detail: {
          en: 'Confirms a red sedan was parked three blocks away earlier that week.',
          vi: 'Xác nhận có một xe màu đỏ đỗ cách đó ba dãy phố hồi đầu tuần.',
        },
        isContradiction: false,
      },
      {
        id: 'ev_c',
        label: { en: 'Dispatch Audio Transcript', vi: 'Bản ghi Cuộc gọi Báo tin' },
        detail: {
          en: 'Logs an incoming call from the security booth at 1:18 AM.',
          vi: 'Ghi nhận cuộc gọi từ chốt bảo vệ lúc 01:18 sáng.',
        },
        isContradiction: false,
      },
    ],
    explanation: {
      en: 'Direct contradiction! In a total municipal blackout, the witness could not identify anyone under "bright floodlights."',
      vi: 'Mâu thuẫn rõ ràng! Trong tình trạng mất điện toàn khu vực, nhân chứng không thể thấy rõ dưới "đèn pha sáng rực".',
    },
  },
  {
    id: 'case_insider_email',
    witnessName: { en: 'Compliance Investigator', vi: 'Điều tra viên Chứng khoán' },
    statementLines: [
      {
        en: '1. "The defendant received the confidential earnings PDF at 2:00 PM Friday."',
        vi: '1. "Bị cáo nhận file PDF báo cáo tài chính mật lúc 14:00 chiều thứ Sáu."',
      },
      {
        en: '2. "Ten minutes later, the defendant bought 50,000 call options based on that leak."',
        vi: '2. "Mười phút sau, bị cáo lập tức mua 50.000 hợp đồng quyền chọn dựa trên tin rò rỉ đó."',
      },
      {
        en: '3. "The public press release did not go out until Monday morning."',
        vi: '3. "Thông cáo báo chí chính thức mãi tới sáng thứ Hai mới công bố."',
      },
    ],
    evidence: [
      {
        id: 'ev_a',
        label: { en: 'Brokerage Automated Plan (10b5-1)', vi: 'Lệnh Giao dịch Định kỳ Tự động' },
        detail: {
          en: 'Notarized brokerage filing shows the trade was scheduled 90 days earlier on autopilot.',
          vi: 'Hồ sơ công chứng sàn chứng khoán chứng minh lệnh mua đã được cài đặt tự động từ 90 ngày trước.',
        },
        isContradiction: true,
      },
      {
        id: 'ev_b',
        label: { en: 'Company Press Calendar', vi: 'Lịch Công bố Thông tin' },
        detail: {
          en: 'Confirms quarterly results were released Monday at 8:00 AM.',
          vi: 'Xác nhận kết quả quý được công bố sáng thứ Hai lúc 08:00.',
        },
        isContradiction: false,
      },
      {
        id: 'ev_c',
        label: { en: 'Server Mail Header', vi: 'Tiêu đề Máy chủ Email' },
        detail: {
          en: 'Shows the internal newsletter arrived in 40 executive inboxes Friday afternoon.',
          vi: 'Cho thấy thư nội bộ được gửi tới 40 hộp thư quản lý chiều thứ Sáu.',
        },
        isContradiction: false,
      },
    ],
    explanation: {
      en: 'Case collapsed! A pre-scheduled 90-day automated trading plan refutes allegations of reactive insider trading.',
      vi: 'Vụ án sụp đổ! Lệnh giao dịch tự động đăng ký trước 90 ngày bác bỏ hoàn toàn cáo buộc giao dịch nội gián.',
    },
  },
  {
    id: 'case_envelope_cash',
    witnessName: { en: 'Procurement Contractor', vi: 'Nhà thầu Đấu thầu' },
    statementLines: [
      {
        en: '1. "I handed the official a briefcase stuffed with $200,000 in sequential new bills."',
        vi: '1. "Tôi đã trao tận tay vị quan chức chiếc cặp đựng 200.000 USD tiền mới liền seri."',
      },
      {
        en: '2. "We met privately inside the hotel restaurant on May 14th."',
        vi: '2. "Chúng tôi gặp riêng tại nhà hàng khách sạn vào ngày 14 tháng 5."',
      },
      {
        en: '3. "The tender was awarded to my company the following week."',
        vi: '3. "Gói thầu được trao cho công ty tôi vào tuần kế tiếp."',
      },
    ],
    evidence: [
      {
        id: 'ev_a',
        label: { en: 'Tender Award Notice', vi: 'Thông báo Trúng thầu' },
        detail: {
          en: 'Shows the contractor won the bid on May 22nd by lowest-price scoring.',
          vi: 'Thể hiện nhà thầu trúng thầu ngày 22/5 với mức giá bỏ thầu thấp nhất.',
        },
        isContradiction: false,
      },
      {
        id: 'ev_b',
        label: { en: 'Hotel Renovation Permit', vi: 'Giấy phép Sửa chữa Khách sạn' },
        detail: {
          en: 'City inspection records prove the hotel restaurant was closed and gutted from May 1 to May 30.',
          vi: 'Hồ sơ đô thị chứng minh nhà hàng khách sạn đóng cửa cải tạo toàn bộ từ 1/5 đến 30/5.',
        },
        isContradiction: true,
      },
      {
        id: 'ev_c',
        label: { en: 'Bank Withdrawal Slip', vi: 'Biên lai Rút tiền Ngân hàng' },
        detail: {
          en: 'Shows the contractor withdrew cash for payroll in early May.',
          vi: 'Ghi nhận nhà thầu rút tiền mặt chi lương vào đầu tháng 5.',
        },
        isContradiction: false,
      },
    ],
    explanation: {
      en: 'Direct contradiction! No meeting could occur inside a restaurant that was closed and under demolition all month.',
      vi: 'Mâu thuẫn không thể chối cãi! Không thể có cuộc gặp nào trong nhà hàng đóng cửa sửa chữa suốt cả tháng.',
    },
  },
];

// ==================== 6. DIPLOMACY & LEVERAGE TUG-OF-WAR CARDS ====================

export interface DiplomacyCard {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  /** Positive pushes toward Pressure (+), Negative pulls toward Concession (-) */
  meterShift: number;
  volatility: number;
}

export const DIPLOMACY_CARDS: DiplomacyCard[] = [
  {
    id: 'card_hard_ultimatum',
    title: { en: 'Hard Ultimatum', vi: 'Tối hậu thư Cứng rắn' },
    description: { en: 'Push +26 toward Pressure', vi: 'Đẩy +26 về phía Áp lực' },
    meterShift: 26,
    volatility: 4,
  },
  {
    id: 'card_strategic_leverage',
    title: { en: 'Cite Strategic Leverage', vi: 'Đưa Đòn bẩy Chiến lược' },
    description: { en: 'Push +15 toward Pressure', vi: 'Đẩy +15 về phía Áp lực' },
    meterShift: 15,
    volatility: 2,
  },
  {
    id: 'card_calibrated_audit',
    title: { en: 'Calibrated Fact Briefing', vi: 'Trình bày Dữ liệu Chuẩn xác' },
    description: { en: 'Nudge +8 toward Pressure', vi: 'Nhích +8 về phía Áp lực' },
    meterShift: 8,
    volatility: 1,
  },
  {
    id: 'card_tactical_olive',
    title: { en: 'Tactical Olive Branch', vi: 'Nhượng bộ Chiến thuật Nhẹ' },
    description: { en: 'Pull -10 toward Concession', vi: 'Kéo -10 về phía Nhượng bộ' },
    meterShift: -10,
    volatility: 1,
  },
  {
    id: 'card_mutual_guarantee',
    title: { en: 'Mutual Guarantee Offer', vi: 'Đề xuất Đảm bảo Song phương' },
    description: { en: 'Pull -18 toward Concession', vi: 'Kéo -18 về phía Nhượng bộ' },
    meterShift: -18,
    volatility: 2,
  },
  {
    id: 'card_grand_compromise',
    title: { en: 'Grand Compromise Package', vi: 'Gói Thỏa hiệp Toàn diện' },
    description: { en: 'Pull -28 toward Concession', vi: 'Kéo -28 về phía Nhượng bộ' },
    meterShift: -28,
    volatility: 4,
  },
];
