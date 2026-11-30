import type { LocalizedText, UniformedBranch } from '../types';

export type UniformedRankTier = 'company' | 'field' | 'general';

export interface UniformedRankSpec {
  index: number; // 0..11
  tier: UniformedRankTier;
  tierLabel: LocalizedText;
  title: LocalizedText;
  militaryTitle: LocalizedText;
  policeTitle: LocalizedText;
  minYearsRequired: number; // 2 yrs (company), 4 yrs (field/general)
  usSalary: number;
  vnSalary: number;
  starsLabel: string;
}

export const UNIFORMED_RANKS: UniformedRankSpec[] = [
  // ---- COMPANY-GRADE (Cấp Úy) — 2 yrs & 100% approval each ----
  {
    index: 0,
    tier: 'company',
    tierLabel: { en: 'Company-Grade (Cấp Úy)', vi: 'Sĩ quan Cấp Úy' },
    title: { en: 'Second Lieutenant (Thiếu úy)', vi: 'Thiếu úy' },
    militaryTitle: { en: 'Military Second Lieutenant (Thiếu úy)', vi: 'Thiếu úy Quân đội' },
    policeTitle: { en: 'Police Second Lieutenant (Thiếu úy)', vi: 'Thiếu úy Công an' },
    minYearsRequired: 2,
    usSalary: 56000,
    vnSalary: 6800,
    starsLabel: '★',
  },
  {
    index: 1,
    tier: 'company',
    tierLabel: { en: 'Company-Grade (Cấp Úy)', vi: 'Sĩ quan Cấp Úy' },
    title: { en: 'First Lieutenant (Trung úy)', vi: 'Trung úy' },
    militaryTitle: { en: 'Military First Lieutenant (Trung úy)', vi: 'Trung úy Quân đội' },
    policeTitle: { en: 'Police First Lieutenant (Trung úy)', vi: 'Trung úy Công an' },
    minYearsRequired: 2,
    usSalary: 68000,
    vnSalary: 8400,
    starsLabel: '★★',
  },
  {
    index: 2,
    tier: 'company',
    tierLabel: { en: 'Company-Grade (Cấp Úy)', vi: 'Sĩ quan Cấp Úy' },
    title: { en: 'Senior Lieutenant (Thượng úy)', vi: 'Thượng úy' },
    militaryTitle: { en: 'Military Senior Lieutenant (Thượng úy)', vi: 'Thượng úy Quân đội' },
    policeTitle: { en: 'Police Senior Lieutenant (Thượng úy)', vi: 'Thượng úy Công an' },
    minYearsRequired: 2,
    usSalary: 82000,
    vnSalary: 10500,
    starsLabel: '★★★',
  },
  {
    index: 3,
    tier: 'company',
    tierLabel: { en: 'Company-Grade (Cấp Úy)', vi: 'Sĩ quan Cấp Úy' },
    title: { en: 'Captain (Đại úy)', vi: 'Đại úy' },
    militaryTitle: { en: 'Military Captain (Đại úy)', vi: 'Đại úy Quân đội' },
    policeTitle: { en: 'Police Captain (Đại úy)', vi: 'Đại úy Công an' },
    minYearsRequired: 2,
    usSalary: 98000,
    vnSalary: 13200,
    starsLabel: '★★★★',
  },
  // ---- FIELD-GRADE (Cấp Tá) — 4 yrs & 100% approval each ----
  {
    index: 4,
    tier: 'field',
    tierLabel: { en: 'Field-Grade (Cấp Tá)', vi: 'Sĩ quan Cấp Tá' },
    title: { en: 'Major (Thiếu tá)', vi: 'Thiếu tá' },
    militaryTitle: { en: 'Military Major (Thiếu tá)', vi: 'Thiếu tá Quân đội' },
    policeTitle: { en: 'Police Major (Thiếu tá)', vi: 'Thiếu tá Công an' },
    minYearsRequired: 4,
    usSalary: 122000,
    vnSalary: 17000,
    starsLabel: '║ ★',
  },
  {
    index: 5,
    tier: 'field',
    tierLabel: { en: 'Field-Grade (Cấp Tá)', vi: 'Sĩ quan Cấp Tá' },
    title: { en: 'Lieutenant Colonel (Trung tá)', vi: 'Trung tá' },
    militaryTitle: { en: 'Lieutenant Colonel (Trung tá)', vi: 'Trung tá Quân đội' },
    policeTitle: { en: 'Police Lieutenant Colonel (Trung tá)', vi: 'Trung tá Công an' },
    minYearsRequired: 4,
    usSalary: 148000,
    vnSalary: 22000,
    starsLabel: '║ ★★',
  },
  {
    index: 6,
    tier: 'field',
    tierLabel: { en: 'Field-Grade (Cấp Tá)', vi: 'Sĩ quan Cấp Tá' },
    title: { en: 'Senior Colonel (Thượng tá)', vi: 'Thượng tá' },
    militaryTitle: { en: 'Senior Colonel (Thượng tá)', vi: 'Thượng tá Quân đội' },
    policeTitle: { en: 'Police Senior Colonel (Thượng tá)', vi: 'Thượng tá Công an' },
    minYearsRequired: 4,
    usSalary: 178000,
    vnSalary: 29000,
    starsLabel: '║ ★★★',
  },
  {
    index: 7,
    tier: 'field',
    tierLabel: { en: 'Field-Grade (Cấp Tá)', vi: 'Sĩ quan Cấp Tá' },
    title: { en: 'Colonel (Đại tá)', vi: 'Đại tá' },
    militaryTitle: { en: 'Military Colonel (Đại tá)', vi: 'Đại tá Quân đội' },
    policeTitle: { en: 'Police Colonel (Đại tá)', vi: 'Đại tá Công an' },
    minYearsRequired: 4,
    usSalary: 215000,
    vnSalary: 38000,
    starsLabel: '║ ★★★★',
  },
  // ---- GENERAL-GRADE (Cấp Tướng) — 4 yrs & 100% approval each ----
  {
    index: 8,
    tier: 'general',
    tierLabel: { en: 'General-Grade (Cấp Tướng)', vi: 'Sĩ quan Cấp Tướng' },
    title: { en: 'Major General (Thiếu tướng)', vi: 'Thiếu tướng' },
    militaryTitle: { en: 'Major General (Thiếu tướng)', vi: 'Thiếu tướng Quân đội' },
    policeTitle: { en: 'Police Major General (Thiếu tướng)', vi: 'Thiếu tướng Công an' },
    minYearsRequired: 4,
    usSalary: 260000,
    vnSalary: 52000,
    starsLabel: '✪',
  },
  {
    index: 9,
    tier: 'general',
    tierLabel: { en: 'General-Grade (Cấp Tướng)', vi: 'Sĩ quan Cấp Tướng' },
    title: { en: 'Lieutenant General (Trung tướng)', vi: 'Trung tướng' },
    militaryTitle: { en: 'Lieutenant General (Trung tướng)', vi: 'Trung tướng Quân đội' },
    policeTitle: { en: 'Police Lieutenant General (Trung tướng)', vi: 'Trung tướng Công an' },
    minYearsRequired: 4,
    usSalary: 310000,
    vnSalary: 70000,
    starsLabel: '✪✪',
  },
  {
    index: 10,
    tier: 'general',
    tierLabel: { en: 'General-Grade (Cấp Tướng)', vi: 'Sĩ quan Cấp Tướng' },
    title: { en: 'Senior Lieutenant General (Thượng tướng)', vi: 'Thượng tướng' },
    militaryTitle: { en: 'Senior Lieutenant General (Thượng tướng)', vi: 'Thượng tướng Quân đội' },
    policeTitle: { en: 'Police Senior General (Thượng tướng)', vi: 'Thượng tướng Công an' },
    minYearsRequired: 4,
    usSalary: 365000,
    vnSalary: 94000,
    starsLabel: '✪✪✪',
  },
  {
    index: 11,
    tier: 'general',
    tierLabel: { en: 'General-Grade (Cấp Tướng)', vi: 'Sĩ quan Cấp Tướng' },
    title: { en: 'Four-Star General (Đại tướng)', vi: 'Đại tướng' },
    militaryTitle: { en: 'Four-Star General (Đại tướng)', vi: 'Đại tướng Quân đội' },
    policeTitle: { en: 'Police Four-Star General (Đại tướng)', vi: 'Đại tướng Công an' },
    minYearsRequired: 4,
    usSalary: 440000,
    vnSalary: 125000,
    starsLabel: '✪✪✪✪',
  },
];

export function getUniformedRankTitle(rankIndex: number, branch: UniformedBranch): LocalizedText {
  const spec = UNIFORMED_RANKS[Math.max(0, Math.min(11, rankIndex))] ?? UNIFORMED_RANKS[0];
  return branch === 'military' ? spec.militaryTitle : spec.policeTitle;
}

export function getUniformedRankSpec(
  branch: UniformedBranch,
  rankIndex: number
): UniformedRankSpec & { baseUsSalary: number } {
  const spec = UNIFORMED_RANKS[Math.max(0, Math.min(11, rankIndex))] ?? UNIFORMED_RANKS[0];
  return {
    ...spec,
    title: branch === 'military' ? spec.militaryTitle : spec.policeTitle,
    baseUsSalary: spec.usSalary,
  };
}

export interface PowerAbuseOperation {
  id: string;
  minRankIndex: number; // 5 = Trung tá, 7 = Đại tá, 9 = Trung tướng
  maxRankIndex: number;
  tierLabel: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  minPayoutUsd: number;
  maxPayoutUsd: number;
  heatAdd: number;
  karmaLoss: number;
  branchScope: 'both' | UniformedBranch;
}

export const POWER_ABUSE_OPERATIONS: PowerAbuseOperation[] = [
  // ---- TIER 1: Trung tá (5) – Thượng tá (6) ($5K – $50K scale) ----
  {
    id: 'abuse_supply_skim',
    minRankIndex: 5,
    maxRankIndex: 11,
    tierLabel: { en: 'Field Tier ($5K–$50K)', vi: 'Cấp Trung tá – Thượng tá ($5K–$50K)' },
    title: { en: 'Skim Unit Supply & Fuel Contracts', vi: 'Ăn bớt Ngân sách Vật tư & Nhiên liệu Đơn vị' },
    description: {
      en: 'Inflate unit logistics invoices and pocket kickbacks from local contractors.',
      vi: 'Kê khống hóa đơn hậu cần đơn vị và nhận tiền lại quả từ nhà thầu địa phương.',
    },
    minPayoutUsd: 8000,
    maxPayoutUsd: 42000,
    heatAdd: 12,
    karmaLoss: 8,
    branchScope: 'both',
  },
  {
    id: 'abuse_dismiss_infraction',
    minRankIndex: 5,
    maxRankIndex: 11,
    tierLabel: { en: 'Field Tier ($5K–$50K)', vi: 'Cấp Trung tá – Thượng tá ($5K–$50K)' },
    title: { en: 'Accept Bribes to Dismiss Violations / Permits', vi: 'Nhận Hối lộ Bỏ qua Vi phạm & Cấp phép' },
    description: {
      en: 'Quietly bury commercial inspection fines or traffic infractions for wealthy brokers.',
      vi: 'Lặng lẽ xóa biên bản thanh tra, vi phạm hành chính cho các doanh nhân địa phương.',
    },
    minPayoutUsd: 5000,
    maxPayoutUsd: 50000,
    heatAdd: 15,
    karmaLoss: 10,
    branchScope: 'both',
  },
  // ---- TIER 2: Đại tá (7) – Thiếu tướng (8) ($100K – $1.5M scale) ----
  {
    id: 'abuse_rig_procurement',
    minRankIndex: 7,
    maxRankIndex: 11,
    tierLabel: { en: 'Senior Tier ($100K–$1.5M)', vi: 'Cấp Đại tá – Thiếu tướng ($100K–$1.5M)' },
    title: { en: 'Rig Regional Equipment Procurement', vi: 'Thông thầu Mua sắm Trang thiết bị Vùng' },
    description: {
      en: 'Steer regional vehicle, radar, and infrastructure tenders to shell bidding firms.',
      vi: 'Dàn xếp gói thầu trang thiết bị, phương tiện cấp vùng cho doanh nghiệp sân sau.',
    },
    minPayoutUsd: 180000,
    maxPayoutUsd: 1100000,
    heatAdd: 22,
    karmaLoss: 15,
    branchScope: 'both',
  },
  {
    id: 'abuse_protect_ring',
    minRankIndex: 7,
    maxRankIndex: 11,
    tierLabel: { en: 'Senior Tier ($100K–$1.5M)', vi: 'Cấp Đại tá – Thiếu tướng ($100K–$1.5M)' },
    title: { en: 'Protect Smuggling Ring & Suppress Inquiries', vi: 'Bảo kê Đường dây Buôn lậu & Ém Điều tra' },
    description: {
      en: 'Tip off border syndicates before raids and shelve regional case files for massive payoffs.',
      vi: 'Báo trước lịch truy quét và xếp hồ sơ điều tra khu vực để nhận khoản lót tay khổng lồ.',
    },
    minPayoutUsd: 250000,
    maxPayoutUsd: 1500000,
    heatAdd: 28,
    karmaLoss: 20,
    branchScope: 'both',
  },
  // ---- TIER 3: Trung tướng (9) – Đại tướng (11) ($5M – $100M+ scale) ----
  {
    id: 'abuse_national_budget',
    minRankIndex: 9,
    maxRankIndex: 11,
    tierLabel: { en: 'General Tier ($5M–$100M+)', vi: 'Cấp Tướng Lĩnh ($5M–$100M+)' },
    title: { en: 'Divert National Defense / Security Budgets', vi: 'Rút ruột Ngân sách Quốc phòng / An ninh Quốc gia' },
    description: {
      en: 'Channel classified modernization funds through offshore procurement syndicates.',
      vi: 'Chuyển hướng nguồn ngân sách hiện đại hóa mật qua các tập đoàn trung gian nước ngoài.',
    },
    minPayoutUsd: 8000000,
    maxPayoutUsd: 55000000,
    heatAdd: 34,
    karmaLoss: 25,
    branchScope: 'both',
  },
  {
    id: 'abuse_strategic_coverup',
    minRankIndex: 9,
    maxRankIndex: 11,
    tierLabel: { en: 'General Tier ($5M–$100M+)', vi: 'Cấp Tướng Lĩnh ($5M–$100M+)' },
    title: { en: 'State Contract Monopolies & High-Level Cover-Ups', vi: 'Thâu tóm Hợp đồng Chiến lược & Che chắn Cấp cao' },
    description: {
      en: 'Auction strategic security clearances and shield tycoon conglomerates from prosecution.',
      vi: 'Độc quyền phê duyệt dự án chiến lược và che chắn điều tra cho siêu tài phiệt.',
    },
    minPayoutUsd: 18000000,
    maxPayoutUsd: 110000000,
    heatAdd: 40,
    karmaLoss: 30,
    branchScope: 'both',
  },
];

export interface CommandPuzzleStep {
  id: string;
  situation: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface CommandPuzzleCase {
  id: string;
  title: LocalizedText;
  briefing: LocalizedText;
  steps: CommandPuzzleStep[];
}

export const COMMAND_PUZZLE_CASES: CommandPuzzleCase[] = [
  {
    id: 'case_border_logistics',
    title: {
      en: 'Operation Iron Meridian — Joint Tactical & Legal Review',
      vi: 'Chuyên án Kinh Tuyến Thép — Đánh giá Chỉ huy Chiến lược',
    },
    briefing: {
      en: 'To cross the Senior Colonel (Thượng tá) promotion gate without high-level connections, pass all 3 sequential command decisions with ZERO mistakes.',
      vi: 'Để vượt qua cửa ải thăng quân hàm Thượng tá không cần quan hệ cấp cao, bạn phải xử lý chuẩn xác tuyệt đối cả 3 tình huống chỉ huy liên tiếp.',
    },
    steps: [
      {
        id: 'step_1',
        situation: {
          en: 'Phase 1 (Logistics): Your forward unit has 48 hours of fuel left, two supply bridges are flooded, and intelligence warns of an ambush along Highway 9.',
          vi: 'Giai đoạn 1 (Hậu cần): Đơn vị tiền phương chỉ còn 48 giờ nhiên liệu, hai cầu tiếp tế bị ngập lũ và tình báo cảnh báo phục kích trên Quốc lộ 9.',
        },
        options: [
          {
            en: 'Dispatch an unescorted night convoy down Highway 9 at maximum speed.',
            vi: 'Điều đoàn xe tải chạy đêm không hộ tống phóng hết tốc lực qua Quốc lộ 9.',
          },
          {
            en: 'Reroute split light-load air/river resupply while deploying a decoy recon patrol toward Highway 9.',
            vi: 'Chia nhỏ tiếp tế đường thủy/không vận kết hợp điều tổ trinh sát nghi binh trên Quốc lộ 9.',
          },
          {
            en: 'Halt all supply movements for 72 hours and wait for floodwaters to recede.',
            vi: 'Dừng toàn bộ tiếp tế trong 72 giờ để chờ nước lũ rút hoàn toàn.',
          },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Split-mode resupply preserves combat readiness while decoy recon neutralizes the ambush vector.',
          vi: 'Tiếp tế phân tán giữ vững sức chiến đấu đồng thời nghi binh làm vô hiệu hóa ổ phục kích.',
        },
      },
      {
        id: 'step_2',
        situation: {
          en: 'Phase 2 (Law & Rules of Engagement): A detained suspect in a cross-border cyber-smuggling ring invokes diplomatic immunity without verified credentials, while encrypted servers are auto-wiping in 10 minutes.',
          vi: 'Giai đoạn 2 (Pháp lý & Tác chiến): Nghi phạm cầm đầu đường dây buôn lậu công nghệ cao tự xưng có quyền miễn trừ ngoại giao nhưng không xuất trình được thẻ hợp lệ, trong khi máy chủ đang tự xóa dữ liệu sau 10 phút.',
        },
        options: [
          {
            en: 'Isolate the server network immediately under emergency forensic warrant while holding the suspect pending Foreign Ministry verification.',
            vi: 'Cô lập mạng máy chủ ngay theo lệnh khẩn cấp thu giữ chứng cứ số, đồng thời tạm giữ xác minh thân phận qua Bộ Ngoại giao.',
          },
          {
            en: 'Release the suspect and shut down power to the entire city district without court orders.',
            vi: 'Thả ngay nghi phạm và cắt điện toàn bộ quận mà không có lệnh tòa án.',
          },
          {
            en: 'Interrogate the suspect off the record without legal counsel or evidence logging.',
            vi: 'Thẩm vấn không ghi biên bản và không lập hồ sơ niêm phong tang vật.',
          },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Preserving volatile digital evidence via emergency forensic isolation while verifying diplomatic status strictly follows protocol.',
          vi: 'Cô lập chứng cứ số đúng quy trình khẩn cấp kết hợp xác minh ngoại giao đảm bảo tính hợp pháp tuyệt đối trước tòa.',
        },
      },
      {
        id: 'step_3',
        situation: {
          en: 'Phase 3 (Crisis Chain of Command): Two subordinate commanders report conflicting casualty figures and accuse each other of leaking patrol schedules to the press.',
          vi: 'Giai đoạn 3 (Kỷ luật Chỉ huy): Hai chỉ huy cấp dưới báo cáo số liệu thiệt hại trái ngược nhau và cáo buộc lẫn nhau làm lộ lịch trình tuần tra ra báo chí.',
        },
        options: [
          {
            en: 'Issue a public press release blaming the junior commander before auditing.',
            vi: 'Họp báo đổ lỗi công khai cho sĩ quan cấp thấp hơn trước khi thanh tra.',
          },
          {
            en: 'Ignore both reports to keep the annual unit rating looking clean.',
            vi: 'Bỏ qua cả hai báo cáo để giữ thành tích thi đua cuối năm.',
          },
          {
            en: 'Temporarily rotate communications authority to headquarters, open an independent inspectorate audit, and verify primary field logs.',
            vi: 'Tạm thu hồi quyền thông tin về sở chỉ huy, mở thanh tra độc lập và đối chiếu nhật ký thực địa gốc.',
          },
        ],
        correctIndex: 2,
        explanation: {
          en: 'Securing communications and auditing primary logs restores command integrity without premature bias.',
          vi: 'Khóa lỗ hổng thông tin và kiểm toán nhật ký gốc giữ vững kỷ luật quân đội và công minh tuyệt đối.',
        },
      },
    ],
  },
];
