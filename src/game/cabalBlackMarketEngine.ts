import {
  BLACK_MARKET_LOTS,
  BLACK_MARKET_MIN_NET_WORTH_USD,
  CABAL_MIN_NET_WORTH_USD,
  type BlackMarketAuctionLot,
} from '../data/cabalBlackMarket';
import { computeNetWorth } from '../data/ribbons';
import type {
  ActionIconName,
  BlackMarketState,
  CabalState,
  FloatingStatPill,
  LifeState,
  LocalizedText,
  LogEntry,
  MutantArchetype,
} from '../types';
import { clampStat, makeId } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';
import { createInitialMutantState } from './mutantEngine';

export interface SpecialActionResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative';
  icon: ActionIconName;
  title: LocalizedText;
}

function appendLog(
  life: LifeState,
  text: LocalizedText,
  tone: LogEntry['tone'],
  icon: ActionIconName,
  amountUsd?: number
): LifeState {
  return {
    ...life,
    logs: [
      ...life.logs,
      {
        id: makeId('log'),
        age: life.age,
        text,
        tone,
        icon,
        ...(typeof amountUsd === 'number' ? { amountUsd } : {}),
      },
    ],
  };
}

// ==================== SECTION 7: SHADOW ILLUMINATI / THE DIRECTORATE ====================

export function isEligibleForCabal(life: LifeState): boolean {
  if (life.age < 18 || !life.alive || life.prisonYearsLeft > 0) return false;
  if (life.cabal?.member) return true;
  const netWorth = computeNetWorth(life);
  const isBillionaire50B = netWorth >= CABAL_MIN_NET_WORTH_USD;
  const isTopGeneral = Boolean(life.uniformed && life.uniformed.rankIndex >= 11);
  const isHeadOfState = Boolean(life.presidency && life.career?.isPresident);
  const isIntelDirector = Boolean(life.intelligence && life.intelligence.rankIndex >= 3);
  const isSyndicateBoss = Boolean(life.syndicate && life.syndicate.rankIndex >= 4);
  return isBillionaire50B || isTopGeneral || isHeadOfState || isIntelDirector || isSyndicateBoss;
}

export function joinTheDirectorate(life: LifeState): SpecialActionResult {
  const title: LocalizedText = { en: 'The Directorate', vi: 'Hội Kín Toàn Cầu' };
  if (!isEligibleForCabal(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires $50B+ Net Worth, Đại tướng General, Head of State, Intelligence Director, or Syndicate Boss.',
        vi: 'Cần Tài sản $50 Tỷ+, Đại tướng, Nguyên thủ, Giám đốc Tình báo hoặc Ông trùm Thế giới ngầm.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'cabal',
      title,
    };
  }
  if (life.cabal?.member) {
    return {
      life,
      deltas: [],
      message: { en: 'You already hold a seat on The Directorate.', vi: 'Bạn đã là thành viên Hội Kín Toàn Cầu.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'cabal',
      title,
    };
  }

  const nextCabal: CabalState = {
    member: true,
    joinedAge: life.age,
    influence: 40,
    marketManipulations: 0,
    proxyWarsTriggered: 0,
    chimeraActionTaken: 'none',
  };
  const cabalHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 8);
  const next: LifeState = {
    ...life,
    cabal: nextCabal,
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + cabalHapGain) },
  };
  const msg: LocalizedText = {
    en: 'An unmarked obsidian envelope arrived at midnight. Welcome to The Directorate—the world’s levers are now yours.',
    vi: 'Một phong thư đen không dấu bưu điện xuất hiện lúc nửa đêm. Chào mừng đến với Hội Kín Toàn Cầu!',
  };
  return {
    life: appendLog(next, msg, 'milestone', 'cabal'),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: cabalHapGain }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'cabal',
    title,
  };
}

export type CabalActionId =
  | 'force_bull'
  | 'force_crash'
  | 'proxy_war'
  | 'chimera_mechs'
  | 'chimera_harvest';

export function performCabalAction(
  life: LifeState,
  action: CabalActionId,
  rng = Math.random
): SpecialActionResult {
  const title: LocalizedText = { en: 'The Directorate Council', vi: 'Hội đồng Hội Kín' };
  const cabal = life.cabal;
  if (!cabal?.member) {
    return {
      life,
      deltas: [],
      message: { en: 'Must join The Directorate first.', vi: 'Cần gia nhập Hội Kín trước.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'cabal',
      title,
    };
  }
  if (life.actedThisYear[`cabal_${action}`]) {
    return {
      life,
      deltas: [],
      message: {
        en: 'This Directorate directive has already been executed this year.',
        vi: 'Chỉ thị Hội Kín này đã được thực thi trong năm nay.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'cabal',
      title,
    };
  }

  if (action === 'force_bull' || action === 'force_crash') {
    const isBull = action === 'force_bull';
    const nextCycle = isBull ? 'bull' : 'recession';
    const nextInvestments = life.investments.map((inv) => {
      if (inv.balance <= 0) return inv;
      const mult =
        inv.id === 'savings'
          ? 1.03
          : isBull
          ? inv.id === 'crypto'
            ? 1.38
            : inv.id === 'bluechip' || inv.id === 'index'
            ? 1.24
            : 1.08
          : inv.id === 'gold'
          ? 1.22
          : inv.id === 'crypto'
          ? 0.68
          : 0.78;
      return {
        ...inv,
        balance: Math.round(inv.balance * mult),
        lastReturnPct: Math.round((mult - 1) * 100),
      };
    });

    const nextCompany = life.company
      ? {
          ...life.company,
          marketCycle: nextCycle as 'bull' | 'recession',
          stockPrice: Math.max(
            1,
            Number((life.company.stockPrice * (isBull ? 1.18 : 0.85)).toFixed(2))
          ),
          valuation: Math.max(
            300_000,
            Math.round(life.company.valuation * (isBull ? 1.18 : 0.85))
          ),
        }
      : null;

    const next: LifeState = {
      ...life,
      marketCycle: nextCycle,
      macroYearsLeft: 3,
      investments: nextInvestments,
      company: nextCompany,
      karma: clampStat(life.karma - 10),
      cabal: {
        ...cabal,
        influence: clampStat(cabal.influence + 10),
        marketManipulations: cabal.marketManipulations + 1,
      },
      actedThisYear: { ...life.actedThisYear, [`cabal_${action}`]: true },
    };
    const msg: LocalizedText = isBull
      ? {
          en: 'DIRECTIVE EXECUTED: Central banks injected emergency liquidity—Global Bull Run triggered immediately!',
          vi: 'CHỈ THỊ THỰC THI: Các ngân hàng trung ương đồng loạt bơm thanh khoản—Sóng Tăng Trưởng Toàn Cầu bùng nổ!',
        }
      : {
          en: 'DIRECTIVE EXECUTED: Coordinated rate shocks triggered an engineered Market Crash (Gold surged, equities tumbled)!',
          vi: 'CHỈ THỊ THỰC THI: Cú sốc lãi suất đồng loạt kích hoạt Khủng hoảng Thị trường nhân tạo (Vàng tăng mạnh, cổ phiếu lao dốc)!',
        };
    return {
      life: appendLog(next, msg, 'milestone', 'marketRig'),
      deltas: [{ id: makeId('d'), stat: 'karma', delta: -10 }],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'marketRig',
      title: { en: 'Market Manipulation', vi: 'Thao túng Thị trường Toàn cầu' },
    };
  }

  if (action === 'proxy_war') {
    const payoutUsd = Math.round(
      Math.max(25_000_000, Math.min(250_000_000, 35_000_000 + rng() * 65_000_000))
    );
    const next: LifeState = {
      ...life,
      cash: life.cash + payoutUsd,
      karma: clampStat(life.karma - 16),
      cabal: {
        ...cabal,
        influence: clampStat(cabal.influence + 12),
        proxyWarsTriggered: cabal.proxyWarsTriggered + 1,
      },
      actedThisYear: { ...life.actedThisYear, cabal_proxy_war: true },
    };
    const msg: LocalizedText = {
      en: 'PROXY COUP ORCHESTRATED: Toppled a foreign regime through defense & energy contractors—offshore dividends cleared!',
      vi: 'ĐẢO CHÍNH ỦY NHIỆM THÀNH CÔNG: Lật đổ chính quyền ngoại bang và thu lợi nhuận khổng lồ từ hợp đồng quốc phòng!',
    };
    return {
      life: appendLog(next, msg, 'crime', 'proxyWar', payoutUsd),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: payoutUsd },
        { id: makeId('d'), stat: 'karma', delta: -16 },
      ],
      message: msg,
      tone: 'crime',
      sound: 'positive',
      icon: 'proxyWar',
      title: { en: 'Proxy War & Regime Coup', vi: 'Chiến tranh Ủy nhiệm & Đảo chính' },
    };
  }

  // Project Chimera (Mutant Oversight)
  if (action === 'chimera_mechs') {
    const next: LifeState = {
      ...life,
      cabal: {
        ...cabal,
        influence: clampStat(cabal.influence + 8),
        chimeraActionTaken: 'suppression',
      },
      ...(life.mutant
        ? {
            mutant: {
              ...life.mutant,
              threatLevel: clampStat(life.mutant.threatLevel - 20),
            },
          }
        : {}),
      actedThisYear: { ...life.actedThisYear, cabal_chimera_mechs: true },
    };
    const msg: LocalizedText = {
      en: 'PROJECT CHIMERA: Funded autonomous AI Hunter-Mech squadrons worldwide (Anomaly Threat suppressed -20%).',
      vi: 'DỰ ÁN CHIMERA: Tài trợ phi đội Mech Săn Dị Nhân AI toàn cầu (Giảm 20% Mức độ Đe dọa dị nhân).',
    };
    return {
      life: appendLog(next, msg, 'milestone', 'projectChimera'),
      deltas: [],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'projectChimera',
      title: { en: 'Project Chimera Oversight', vi: 'Giám sát Dự án Chimera' },
    };
  }

  // chimera_harvest: harvest anomaly samples -> +Mutagen Serum OR +Mutant Power
  const currentBm = getEffectiveBlackMarket(life);
  const next: LifeState = {
    ...life,
    karma: clampStat(life.karma - 12),
    cabal: {
      ...cabal,
      influence: clampStat(cabal.influence + 12),
      chimeraActionTaken: 'harvest',
    },
    ...(life.isMutant && life.mutant
      ? {
          mutant: {
            ...life.mutant,
            power: life.mutant.power + Math.max(5_000_000, Math.round(life.mutant.power * 0.2)),
          },
        }
      : {
          blackMarket: {
            ...currentBm,
            mutagenSerums: currentBm.mutagenSerums + 1,
          },
        }),
    actedThisYear: { ...life.actedThisYear, cabal_chimera_harvest: true },
  };
  const msg: LocalizedText = life.isMutant
    ? {
        en: 'PROJECT CHIMERA HARVEST: Absorbed classified containment bio-samples (+20% Mutant Power)!',
        vi: 'THU HOẠCH CHIMERA: Hấp thụ mẫu vật sinh học tối mật (+20% Sức mạnh Dị nhân)!',
      }
    : {
        en: 'PROJECT CHIMERA HARVEST: Diverted an Experimental Mutagen Serum vial into your secret Black Market vault!',
        vi: 'THU HOẠCH CHIMERA: Chiếm đoạt 1 lọ Huyết thanh Đột biến Thử nghiệm đưa vào kho Chợ Đen cá nhân!',
      };
  return {
    life: appendLog(next, msg, 'crime', 'mutagenSerum'),
    deltas: [{ id: makeId('d'), stat: 'karma', delta: -12 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'projectChimera',
    title: { en: 'Project Chimera Harvest', vi: 'Thu hoạch Mẫu vật Chimera' },
  };
}

// ==================== SECTION 8: UNDERGROUND BLACK MARKET & ARTIFACTS ====================

export function getEffectiveBlackMarket(life: LifeState): BlackMarketState {
  return (
    life.blackMarket ?? {
      ownedMasterpieces: [],
      militaryPrototypeLevel: 0,
      blackmailDossiers: 0,
      mutagenSerums: 0,
      auctionsWon: 0,
    }
  );
}

export function isBlackMarketUnlocked(life: LifeState): boolean {
  if (life.age < 18 || !life.alive) return false;
  const netWorth = computeNetWorth(life);
  return (
    netWorth >= BLACK_MARKET_MIN_NET_WORTH_USD ||
    Boolean(life.syndicate) ||
    Boolean(life.intelligence) ||
    Boolean(life.isMutant) ||
    Boolean(life.cabal?.member)
  );
}

export function resolveBlackMarketAuction(
  life: LifeState,
  lotId: string,
  playerBidUsd: number,
  npcHighBidUsd: number
): SpecialActionResult {
  const title: LocalizedText = { en: 'Black Market Auction', vi: 'Đấu giá Chợ Đen' };
  const lot: BlackMarketAuctionLot | undefined = BLACK_MARKET_LOTS.find((l) => l.id === lotId);
  if (!lot) {
    return {
      life,
      deltas: [],
      message: { en: 'Auction lot not found.', vi: 'Không tìm thấy vật phẩm đấu giá.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'blackMarket',
      title,
    };
  }
  const cleanBid = Math.round(playerBidUsd);
  if (cleanBid < lot.startingBidUsd || cleanBid <= npcHighBidUsd) {
    return {
      life,
      deltas: [],
      message: {
        en: `Outbid by a shadow syndicate collector! Your bid did not beat the floor.`,
        vi: `Bạn đã bị một nhà sưu tầm ngầm trả giá cao hơn! Giao dịch không thành.`,
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'blackMarket',
      title,
    };
  }
  if (life.cash < cleanBid) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient personal cash to settle this underground auction.',
        vi: 'Tiền mặt cá nhân không đủ để thanh toán phiên đấu giá ngầm này.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'blackMarket',
      title,
    };
  }

  const bm = getEffectiveBlackMarket(life);
  const nextBm: BlackMarketState = {
    ...bm,
    auctionsWon: bm.auctionsWon + 1,
    ownedMasterpieces: [...bm.ownedMasterpieces],
  };

  let icon: ActionIconName = 'blackMarket';
  if (lot.category === 'masterpiece') {
    icon = 'masterpiece';
    nextBm.ownedMasterpieces.push({
      id: makeId('bmart'),
      templateId: lot.id,
      name: lot.name,
      category: 'masterpiece',
      paidUsd: cleanBid,
      currentValueUsd: Math.round(cleanBid * 1.15),
      acquiredAge: life.age,
    });
  } else if (lot.category === 'military_prototype') {
    icon = 'militaryPrototype';
    nextBm.militaryPrototypeLevel = Math.min(5, bm.militaryPrototypeLevel + (lot.militaryBonusLevel ?? 1));
  } else if (lot.category === 'blackmail_dossier') {
    icon = 'blackmailDossier';
    const count = lot.id === 'lot_sovereign_kompromat' ? 2 : 1;
    nextBm.blackmailDossiers = bm.blackmailDossiers + count;
  } else if (lot.category === 'mutagen_serum') {
    icon = 'mutagenSerum';
    nextBm.mutagenSerums = bm.mutagenSerums + 1;
  }

  const auctionHapGain = applyLooksScaledHappinessDelta(life.stats.looks, 8);
  const next: LifeState = {
    ...life,
    cash: life.cash - cleanBid,
    karma: clampStat(life.karma - 5),
    blackMarket: nextBm,
    stats: { ...life.stats, happiness: clampStat(life.stats.happiness + auctionHapGain) },
  };

  const msg: LocalizedText = {
    en: `GAVEL DOWN! You won "${lot.name.en}" in the underground auction!`,
    vi: `GÕ BÚA CHỐT GIÁ! Bạn đã đấu giá thành công "${lot.name.vi}" tại Chợ Đen!`,
  };

  return {
    life: appendLog(next, msg, 'milestone', icon, -cleanBid),
    deltas: [
      { id: makeId('d'), stat: 'cash', delta: -cleanBid },
      { id: makeId('d'), stat: 'happiness', delta: auctionHapGain },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon,
    title,
  };
}

export function useBlackmailDossier(life: LifeState): SpecialActionResult {
  const title: LocalizedText = { en: 'Diplomatic Blackmail Dossier', vi: 'Hồ sơ Tống tiền Ngoại giao' };
  const bm = getEffectiveBlackMarket(life);
  if (bm.blackmailDossiers <= 0) {
    return {
      life,
      deltas: [],
      message: { en: 'No Blackmail Dossiers in inventory.', vi: 'Bạn không có Hồ sơ Tống tiền nào.' },
      tone: 'negative',
      sound: 'negative',
      icon: 'blackmailDossier',
      title,
    };
  }

  const hasTrial = Boolean(life.pendingTrial);
  const hasHeat =
    (life.nepo?.auditHeat ?? 0) > 0 ||
    (life.uniformed?.inspectionHeat ?? 0) > 0 ||
    (life.intelligence?.auditHeat ?? 0) > 0 ||
    (life.syndicate?.heat ?? 0) > 0;

  if (!hasTrial && !hasHeat) {
    return {
      life,
      deltas: [],
      message: {
        en: 'No active Courtroom Trial or Audit/Inspection Heat to erase right now.',
        vi: 'Hiện không có phiên tòa hay hồ sơ thanh tra/truy quét nào cần xóa.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'blackmailDossier',
      title,
    };
  }

  const next: LifeState = {
    ...life,
    pendingTrial: null,
    blackMarket: { ...bm, blackmailDossiers: bm.blackmailDossiers - 1 },
    ...(life.nepo ? { nepo: { ...life.nepo, auditHeat: 0 } } : {}),
    ...(life.uniformed ? { uniformed: { ...life.uniformed, inspectionHeat: 0 } } : {}),
    ...(life.intelligence ? { intelligence: { ...life.intelligence, auditHeat: 0 } } : {}),
    ...(life.syndicate ? { syndicate: { ...life.syndicate, heat: 0 } } : {}),
    stress: clampStat((life.stress ?? 15) - 22),
  };

  const msg: LocalizedText = hasTrial
    ? {
        en: 'CASE DISMISSED! You leaked a classified Diplomatic Blackmail Dossier—the judge sealed the docket and cleared all charges & heat!',
        vi: 'HỦY ÁN LẬP TỨC! Bạn tung Hồ sơ Tống tiền Ngoại giao—tòa án đình chỉ xét xử và xóa sạch mọi vết thanh tra!',
      }
    : {
        en: 'FILES INCINERATED! Blackmail leverage wiped all Nepo Audit, Police Inspection, and Syndicate Heat to 0%!',
        vi: 'XÓA SẠCH DẤU VẾT! Hồ sơ Tống tiền đã đưa toàn bộ độ truy quét & thanh tra về 0%!',
      };

  return {
    life: appendLog(next, msg, 'milestone', 'blackmailDossier'),
    deltas: [{ id: makeId('d'), stat: 'stress', delta: -22 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'blackmailDossier',
    title,
  };
}

export function injectMutagenSerum(
  life: LifeState,
  archetype: MutantArchetype = 'soul_reaper',
  rng = Math.random
): SpecialActionResult {
  const title: LocalizedText = { en: 'Mutagen Serum Injection', vi: 'Tiêm Huyết thanh Đột biến' };
  const bm = getEffectiveBlackMarket(life);
  if (life.serumAttempted) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Your cellular receptors are permanently saturated—Mutagen Serum is strictly capped at 1 attempt per lifetime.',
        vi: 'Thụ thể tế bào đã bão hòa vĩnh viễn—Huyết thanh Đột biến chỉ được phép thử nghiệm 1 lần mỗi đời.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'mutagenSerum',
      title,
    };
  }
  if (bm.mutagenSerums <= 0) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Acquire an Experimental Mutagen Serum from the Black Market or Project Chimera first.',
        vi: 'Hãy sở hữu Huyết thanh Đột biến từ Chợ Đen hoặc Dự án Chimera trước.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'mutagenSerum',
      title,
    };
  }

  const consumedBlackMarket = { ...bm, mutagenSerums: bm.mutagenSerums - 1 };

  // 35% Severe Rejection / Complication Roll
  if (rng() < 0.35) {
    const hospitalFee = life.countryCode === 'VN' ? 4_500 : 18_000;
    const nextHealth = Math.max(8, life.stats.health - 32);
    const nextSanity = clampStat(life.sanity - 22);
    const injury: NonNullable<LifeState['medicalInjuries']>[number] = {
      id: makeId('inj'),
      type: 'mutation_sickness',
      name: {
        en: 'Mutation Sickness & Cellular Necrosis',
        vi: 'Bệnh Đột Biến & Hoại Tử Tế Bào',
      },
      acquiredAge: life.age,
      healthDrainPerYear: 6,
      happinessDrainPerYear: 5,
      treatmentCostUsd: hospitalFee,
      requiresTherapy: false,
    };
    const next: LifeState = {
      ...life,
      serumAttempted: true,
      blackMarket: consumedBlackMarket,
      sanity: nextSanity,
      isInsane: life.isInsane || nextSanity === 0,
      stress: clampStat((life.stress ?? 15) + 22),
      stats: {
        ...life.stats,
        health: nextHealth,
        happiness: clampStat(life.stats.happiness - 18),
      },
      medicalInjuries: [...(life.medicalInjuries ?? []), injury],
    };
    const msg: LocalizedText = {
      en: 'SEVERE MUTAGEN REJECTION! Your immune system collapsed under the unstable bio-agent (-32% Health, -22% Sanity & Mutation Sickness).',
      vi: 'ĐÀO THẢI HUYẾT THANH NGHIÊM TRỌNG! Hệ miễn dịch suy sụp trước hợp chất sinh học bất ổn (-32% Sức khỏe, -22% Tỉnh táo & Bệnh Đột biến).',
    };
    return {
      life: appendLog(next, msg, 'negative', 'mutagenSerum'),
      deltas: [
        { id: makeId('d'), stat: 'health', delta: -32 },
        { id: makeId('d'), stat: 'sanity', delta: -22 },
        { id: makeId('d'), stat: 'stress', delta: 22 },
      ],
      message: msg,
      tone: 'negative',
      sound: 'negative',
      icon: 'mutagenSerum',
      title,
    };
  }

  if (life.isMutant && life.mutant) {
    const powerGain = Math.max(25_000, Math.round(life.mutant.power * 0.08));
    const nextSanity = clampStat(life.sanity - 15);
    const next: LifeState = {
      ...life,
      serumAttempted: true,
      blackMarket: consumedBlackMarket,
      mutant: {
        ...life.mutant,
        power: life.mutant.power + powerGain,
        threatLevel: clampStat(life.mutant.threatLevel + 10),
      },
      sanity: nextSanity,
      isInsane: life.isInsane || nextSanity === 0,
    };
    const msg: LocalizedText = {
      en: 'MUTAGEN ADAPTATION: Cellular infusion stabilized and amplified Mutant Power by +8% (+10% Threat, -15% Sanity).',
      vi: 'THÍCH NGHI HUYẾT THANH: Huyết thanh giúp Sức mạnh Dị nhân tăng thêm +8% (+10% Đe dọa, -15% Tỉnh táo).',
    };
    return {
      life: appendLog(next, msg, 'milestone', 'mutagenSerum'),
      deltas: [
        { id: makeId('d'), stat: 'power', delta: powerGain },
        { id: makeId('d'), stat: 'sanity', delta: -15 },
        { id: makeId('d'), stat: 'threat', delta: 10 },
      ],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'mutagenSerum',
      title,
    };
  }

  // Transform Human -> Dormant/Awakened Mutant mid-life (modest starting Power, years of training still required!)
  const initialMutant = createInitialMutantState(archetype, rng);
  const boostedMutant = {
    ...initialMutant,
    awakened: true,
    awakenedAtAge: life.age,
    power: Math.max(initialMutant.power, 15_000),
    threatLevel: 14,
  };
  const nextSanity = clampStat(life.sanity - 20);
  const next: LifeState = {
    ...life,
    serumAttempted: true,
    isMutant: true,
    mutant: boostedMutant,
    sanity: nextSanity,
    isInsane: life.isInsane || nextSanity === 0,
    blackMarket: consumedBlackMarket,
  };
  const msg: LocalizedText = {
    en: 'METAMORPHOSIS COMPLETE! Unstable bio-serum unlocked your Mutant Genome at baseline strength (-20% Sanity).',
    vi: 'BIẾN ĐỔI HOÀN TẤT! Huyết thanh đã kích hoạt Hệ gen Dị nhân ở mức cơ bản (-20% Tỉnh táo).',
  };
  return {
    life: appendLog(next, msg, 'milestone', 'mutagenSerum'),
    deltas: [
      { id: makeId('d'), stat: 'power', delta: boostedMutant.power },
      { id: makeId('d'), stat: 'sanity', delta: -20 },
    ],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: 'mutagenSerum',
    title,
  };
}

export function appreciateBlackMarketMasterpieces(life: LifeState): BlackMarketState {
  const bm = getEffectiveBlackMarket(life);
  if (bm.ownedMasterpieces.length === 0) return bm;
  return {
    ...bm,
    ownedMasterpieces: bm.ownedMasterpieces.map((item) => {
      const lot = BLACK_MARKET_LOTS.find((l) => l.id === item.templateId);
      const rate = lot?.appreciationPct ?? 0.12;
      return {
        ...item,
        currentValueUsd: Math.round(item.currentValueUsd * (1 + rate)),
      };
    }),
  };
}
