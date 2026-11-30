import type { BlackMarketCategory, LocalizedText } from '../types';

export interface BlackMarketAuctionLot {
  id: string;
  category: BlackMarketCategory;
  name: LocalizedText;
  description: LocalizedText;
  startingBidUsd: number;
  npcMaxMultiplier: number;
  appreciationPct?: number;
  militaryBonusLevel?: number;
}

export const CABAL_MIN_NET_WORTH_USD = 50_000_000_000; // $50B+
export const BLACK_MARKET_MIN_NET_WORTH_USD = 10_000_000; // $10M+

export const BLACK_MARKET_LOTS: BlackMarketAuctionLot[] = [
  {
    id: 'lot_lost_rembrandt',
    category: 'masterpiece',
    name: { en: 'Stolen 17th-Century Dutch Masterpiece', vi: 'Kiệt tác Hội họa Hà Lan Thế kỷ 17' },
    description: {
      en: 'Recovered from an unindexed vault; appreciates 12% annually in private net worth.',
      vi: 'Thu hồi từ hầm ngầm vô danh; tăng giá 12% mỗi năm trong tổng tài sản.',
    },
    startingBidUsd: 2_800_000,
    npcMaxMultiplier: 1.9,
    appreciationPct: 0.12,
  },
  {
    id: 'lot_imperial_jade',
    category: 'masterpiece',
    name: { en: 'Dynastic Imperial Jade Seal', vi: 'Ngọc Tỷ Hoàng Triều Cổ Đại' },
    description: {
      en: 'Museum-grade artifact sought by sovereign collectors; appreciates 15% annually.',
      vi: 'Cổ vật hoàng gia quý hiếm được giới sưu tầm săn đón; tăng giá 15% mỗi năm.',
    },
    startingBidUsd: 8_500_000,
    npcMaxMultiplier: 2.1,
    appreciationPct: 0.15,
  },
  {
    id: 'lot_stealth_exo',
    category: 'military_prototype',
    name: { en: 'Classified Stealth Exosuit Blueprint', vi: 'Bản thiết kế Giáp Tàng hình Tuyệt mật' },
    description: {
      en: 'Boosts military war strength, syndicate raid odds, and tactical authority (+1 Tier).',
      vi: 'Tăng sức mạnh quân sự, tỷ lệ thành công phi vụ ngầm và uy lực chiến đấu (+1 Cấp).',
    },
    startingBidUsd: 1_500_000,
    npcMaxMultiplier: 1.75,
    militaryBonusLevel: 1,
  },
  {
    id: 'lot_railgun_core',
    category: 'military_prototype',
    name: { en: 'Prototype Orbital Railgun Targeting Core', vi: 'Lõi Dẫn đường Pháo Điện từ Nguyên mẫu' },
    description: {
      en: 'Declassified black-ops weapons telemetry; boosts military & war dominance (+1 Tier).',
      vi: 'Hệ thống điều khiển vũ khí tối mật; tăng mạnh sức mạnh chiến tranh & tác chiến (+1 Cấp).',
    },
    startingBidUsd: 5_000_000,
    npcMaxMultiplier: 1.85,
    militaryBonusLevel: 1,
  },
  {
    id: 'lot_diplomatic_dossier',
    category: 'blackmail_dossier',
    name: { en: 'Encrypted Diplomatic Blackmail Dossier', vi: 'Hồ sơ Tống tiền Ngoại giao Mã hóa' },
    description: {
      en: 'Consumable: dismisses any Courtroom Trial 100% instantly OR erases all Audit/Inspection Heat.',
      vi: 'Vật phẩm tiêu hao: hủy bỏ ngay 100% phiên tòa xét xử HOẶC xóa sạch độ truy quét/thanh tra.',
    },
    startingBidUsd: 900_000,
    npcMaxMultiplier: 1.65,
  },
  {
    id: 'lot_sovereign_kompromat',
    category: 'blackmail_dossier',
    name: { en: 'Judicial & Cabinet Kompromat Archive', vi: 'Kho Hồ sơ Mật Tòa án & Nội các' },
    description: {
      en: 'Grants 2 Blackmail Dossiers to nullify future criminal indictments or heat.',
      vi: 'Cung cấp 2 Hồ sơ Tống tiền để vô hiệu hóa mọi cáo buộc hoặc thanh tra trong tương lai.',
    },
    startingBidUsd: 1_900_000,
    npcMaxMultiplier: 1.7,
  },
  {
    id: 'lot_mutagen_serum',
    category: 'mutagen_serum',
    name: { en: 'Experimental Mutagen Serum (Omega-V)', vi: 'Huyết thanh Đột biến Thử nghiệm (Omega-V)' },
    description: {
      en: 'Contraband bio-vial: transforms a human into a Mutant mid-life (unlocks 8.4B Power Bar) or boosts Mutant Power.',
      vi: 'Huyết thanh cấm: biến người thường thành Dị nhân giữa đời (mở khóa Thanh 8.4 Tỷ) hoặc tăng Sức mạnh Dị nhân.',
    },
    startingBidUsd: 4_200_000,
    npcMaxMultiplier: 2.0,
  },
  {
    id: 'lot_void_codex',
    category: 'masterpiece',
    name: { en: 'Pre-Modern Celestial Star Codex', vi: 'Thiên Văn Đồ Cổ Mật Tịch' },
    description: {
      en: 'Ultra-rare astronomical manuscript; appreciates 14% annually.',
      vi: 'Bản thảo thiên văn học cổ đại cực hiếm; tăng giá 14% mỗi năm.',
    },
    startingBidUsd: 16_000_000,
    npcMaxMultiplier: 2.0,
    appreciationPct: 0.14,
  },
];
