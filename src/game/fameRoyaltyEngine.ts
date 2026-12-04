import { getCountrySalary } from '../data/careers';
import type {
  ActionIconName,
  AthleteDisciplineId,
  CelebrityBranchId,
  FloatingStatPill,
  LifeState,
  LocalizedText,
  LogEntry,
  RoyaltyState,
  RoyalTitleRank,
} from '../types';
import { PRO_SPORTS } from '../data/sportsInfluencer';
import {
  buildProAthleteFromOffer,
  createScoutOfferForSport,
  getLeagueForSportRank,
  hasProAthleteQualification,
  isInfluencerUnlockEligible,
  resolveProSportId,
} from './sportsInfluencerEngine';
import { clampStat, makeId } from '../utils/format';
import { applyLooksScaledHappinessDelta } from '../utils/happinessScaling';

export interface FameRoyaltyActionResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
  icon: ActionIconName;
  title: LocalizedText;
  launchAthleticTiming?: boolean;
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

// ===================== 1. DYNAMIC POPULARITY BAR =====================

function scaleUsUsdForCountry(usUsd: number, countryCode: string): number {
  return getCountrySalary(
    { usSalary: usUsd, vnSalary: Math.round(usUsd * 0.16) },
    countryCode
  );
}

export function isFamousCeo(life: LifeState): boolean {
  if (!life.company) return false;
  return life.company.valuation >= 100_000_000 || life.company.isPublic;
}

/**
 * Popularity Bar is hidden for ordinary citizens and unlocks ONLY for High-Position / Public Figures:
 * 1. UK Royalty (from Age 0)
 * 2. Celebrity or Pro Athlete
 * 3. Famous CEO ($100M+ company valuation or Public IPO)
 * 4. Senior State & Military Leaders (President/PM, Đại tá..Đại tướng rankIndex >= 7, Intelligence Director, National/PM Nepo)
 */
export function isPopularityUnlocked(life: LifeState): boolean {
  if (life.royalty?.isRoyal) return true;
  if (life.proAthlete || life.hallOfFame) return true;
  if (life.influencerUnlocked) return true;
  if (life.celebrityCareer && (life.celebrityCareer.branch !== 'creator' || life.influencerUnlocked)) return true;
  if (life.career?.trackId === 'model' && !life.career.retired) return true;
  if ((life.fame?.level ?? 0) > 0) return true;
  if (isFamousCeo(life)) return true;
  if (life.presidency) return true;
  if (life.uniformed && life.uniformed.rankIndex >= 7) return true;
  if (life.intelligence && life.intelligence.rankIndex >= 3) return true;
  if (
    life.nepo?.isNepoBaby &&
    (life.nepo.rankId === 'national' || life.nepo.rankId === 'pm')
  ) {
    return true;
  }
  return false;
}

export function getEffectivePopularity(life: LifeState): number {
  const base = life.popularity ?? life.fame?.level ?? 0;
  return clampStat(Math.round(base));
}

export function getPopularityTierLabel(popularity: number): LocalizedText {
  if (popularity >= 85) {
    return { en: 'Global Phenomenon', vi: 'Hiện tượng Toàn cầu' };
  }
  if (popularity >= 60) {
    return { en: 'National Icon', vi: 'Biểu tượng Quốc gia' };
  }
  if (popularity >= 30) {
    return { en: 'Household Name', vi: 'Gương mặt Quen thuộc' };
  }
  return { en: 'Public Figure', vi: 'Nhân vật Công chúng' };
}

// ===================== 2. UK-ONLY ROYALTY ORIGIN =====================

export const ROYAL_TITLE_LABELS: Record<
  RoyalTitleRank,
  { male: LocalizedText; female: LocalizedText }
> = {
  prince_princess: {
    male: { en: 'HRH Prince of the Realm', vi: 'Hoàng tử Vương quốc Anh' },
    female: { en: 'HRH Princess of the Realm', vi: 'Công chúa Vương quốc Anh' },
  },
  duke_duchess: {
    male: { en: 'Royal Duke', vi: 'Công tước Hoàng gia' },
    female: { en: 'Royal Duchess', vi: 'Nữ Công tước Hoàng gia' },
  },
  crown_heir: {
    male: { en: 'Prince of Wales · Crown Heir', vi: 'Thái tử Kế vị Ngai vàng' },
    female: { en: 'Princess of Wales · Crown Heir', vi: 'Thái nữ Kế vị Ngai vàng' },
  },
  monarch: {
    male: { en: 'His Majesty The King', vi: 'Đức Vua Vương quốc Anh' },
    female: { en: 'Her Majesty The Queen', vi: 'Nữ hoàng Vương quốc Anh' },
  },
};

export function createUkRoyaltyState(
  monarchParentId: string,
  rng = Math.random
): { royalty: RoyaltyState; initialPopularity: number; trustCashUsd: number } {
  const initialPopularity = Math.round(80 + rng() * 15); // 80% - 95%
  const trustCashUsd = Math.round(4_500_000 + rng() * 3_500_000);
  return {
    royalty: {
      isRoyal: true,
      titleRank: 'prince_princess',
      sovereignGrantUsd: 650_000,
      abdicated: false,
      reigningMonarchParentId: monarchParentId,
      royalScandals: 0,
    },
    initialPopularity,
    trustCashUsd,
  };
}

export type RoyalDutyActionId =
  | 'state_banquet'
  | 'royal_tour'
  | 'address_parliament'
  | 'scandal_pr'
  | 'abdicate';

interface FiveOutcomeSpec {
  text: LocalizedText;
  popDelta: number;
  karmaDelta?: number;
  happinessDelta?: number;
  cashDeltaUsd?: number;
}

const ROYAL_DUTY_OUTCOMES: Record<
  Exclude<RoyalDutyActionId, 'abdicate'>,
  { icon: ActionIconName; title: LocalizedText; outcomes: FiveOutcomeSpec[] }
> = {
  state_banquet: {
    icon: 'stateBanquet',
    title: { en: 'State Banquet & Charity Gala', vi: 'Dự Quốc yến & Từ thiện' },
    outcomes: [
      {
        text: {
          en: 'Your dignified speech at the palace charity gala raised record donations for children’s hospitals.',
          vi: 'Bài phát biểu trang trọng tại tiệc từ thiện hoàng cung quyên góp mức kỷ lục cho bệnh viện nhi.',
        },
        popDelta: 8,
        karmaDelta: 10,
        happinessDelta: 6,
      },
      {
        text: {
          en: 'Hosted visiting diplomats smoothly at Buckingham Palace, earning warm national press.',
          vi: 'Đón tiếp trang trọng phái đoàn ngoại giao tại cung điện, nhận được nhiều lời khen từ báo chí.',
        },
        popDelta: 6,
        karmaDelta: 6,
        happinessDelta: 4,
      },
      {
        text: {
          en: 'Greeted civic volunteers throughout the evening, strengthening public goodwill.',
          vi: 'Thăm hỏi tận tình các tình nguyện viên cộng đồng, củng cố thiện cảm của công chúng.',
        },
        popDelta: 5,
        karmaDelta: 8,
        happinessDelta: 4,
      },
      {
        text: {
          en: 'The state banquet passed quietly according to centuries-old royal protocol.',
          vi: 'Buổi quốc yến diễn ra nghiêm trang đúng nghi lễ truyền thống của hoàng gia.',
        },
        popDelta: 3,
        karmaDelta: 4,
        happinessDelta: 2,
      },
      {
        text: {
          en: 'Tabloids criticized the lavish table menu during a tight economic quarter.',
          vi: 'Báo lá cải chỉ trích thực đơn xa hoa trong bối cảnh kinh tế đang thắt chặt.',
        },
        popDelta: -4,
        karmaDelta: 2,
        happinessDelta: -2,
      },
    ],
  },
  royal_tour: {
    icon: 'royalTour',
    title: { en: 'Commonwealth Royal Tour', vi: 'Công du Khối Thịnh vượng chung' },
    outcomes: [
      {
        text: {
          en: 'Massive cheering crowds greeted your Commonwealth tour across three capitals.',
          vi: 'Hàng chục nghìn người dân nồng nhiệt chào đón chuyến công du Khối Thịnh vượng chung của bạn.',
        },
        popDelta: 12,
        karmaDelta: 6,
        happinessDelta: 8,
      },
      {
        text: {
          en: 'Inaugurated joint climate and university scholarships, winning international acclaim.',
          vi: 'Khánh thành chương trình học bổng và hợp tác khí hậu, nhận được đánh giá cao từ quốc tế.',
        },
        popDelta: 9,
        karmaDelta: 8,
        happinessDelta: 5,
      },
      {
        text: {
          en: 'Strengthened trade and cultural ties during formal state visits.',
          vi: 'Củng cố quan hệ văn hóa và thương mại qua các buổi tiếp kiến cấp nhà nước.',
        },
        popDelta: 7,
        karmaDelta: 4,
        happinessDelta: 4,
      },
      {
        text: {
          en: 'The packed itinerary left you fatigued, though diplomatic reports remained positive.',
          vi: 'Lịch trình dày đặc khiến bạn khá mệt mỏi nhưng kết quả ngoại giao vẫn rất khả quan.',
        },
        popDelta: 4,
        karmaDelta: 2,
        happinessDelta: -1,
      },
      {
        text: {
          en: 'Protesters questioned colonial history during a stopover, dampening tour headlines.',
          vi: 'Người biểu tình đặt câu hỏi về lịch sử tại một điểm dừng chân, khiến dư luận trái chiều.',
        },
        popDelta: -6,
        karmaDelta: -2,
        happinessDelta: -4,
      },
    ],
  },
  address_parliament: {
    icon: 'royalParliament',
    title: { en: 'Address Parliament / Royal Assent', vi: 'Phát biểu trước Nghị viện' },
    outcomes: [
      {
        text: {
          en: 'Delivered a poised, unifying address at Westminster that resonated across party lines.',
          vi: 'Bài phát biểu chững chạc, gắn kết tại Nghị viện Westminster nhận được sự đồng thuận rộng rãi.',
        },
        popDelta: 10,
        karmaDelta: 6,
        happinessDelta: 6,
      },
      {
        text: {
          en: 'Granted Royal Assent to landmark healthcare and education bills with full ceremonial grace.',
          vi: 'Ban hành Phê chuẩn Hoàng gia cho đạo luật y tế và giáo dục trọng điểm với nghi thức trang nghiêm.',
        },
        popDelta: 7,
        karmaDelta: 5,
        happinessDelta: 4,
      },
      {
        text: {
          en: 'Consulted quietly with the Prime Minister on national resilience initiatives.',
          vi: 'Trao đổi kín đáo cùng Thủ tướng về các sáng kiến ổn định quốc gia.',
        },
        popDelta: 5,
        karmaDelta: 3,
        happinessDelta: 3,
      },
      {
        text: {
          en: 'The constitutional ceremony proceeded smoothly with steady public approval.',
          vi: 'Nghi lễ hiến định diễn ra suôn sẻ với tỷ lệ ủng hộ ổn định.',
        },
        popDelta: 3,
        karmaDelta: 2,
        happinessDelta: 1,
      },
      {
        text: {
          en: 'Commentators felt one remark leaned too close to partisan politics, drawing constitutional scrutiny.',
          vi: 'Giới bình luận cho rằng một phát ngôn hơi chạm vào chính trị đảng phái, gây tranh luận hiến pháp.',
        },
        popDelta: -7,
        karmaDelta: -3,
        happinessDelta: -3,
      },
    ],
  },
  scandal_pr: {
    icon: 'royalScandal',
    title: { en: 'Royal Scandal & Paparazzi Management', vi: 'Xử lý Bê bối Truyền thông' },
    outcomes: [
      {
        text: {
          en: 'Palace communications officers issued a calm, transparent statement that defused tabloid rumors.',
          vi: 'Đội ngũ truyền thông hoàng cung phát thông cáo minh bạch, nhanh chóng dập tắt tin đồn thất thiệt.',
        },
        popDelta: 7,
        happinessDelta: 4,
      },
      {
        text: {
          en: 'Secured a privacy injunction against intrusive paparazzi agencies.',
          vi: 'Giành lệnh bảo vệ quyền riêng tư trước các nhóm săn ảnh quá khích.',
        },
        popDelta: 4,
        happinessDelta: 3,
      },
      {
        text: {
          en: 'A measured television sit-down humanized the royal family without sparking controversy.',
          vi: 'Cuộc trò chuyện truyền hình chừng mực giúp công chúng cảm thông hơn với gia đình hoàng gia.',
        },
        popDelta: 5,
        happinessDelta: 2,
      },
      {
        text: {
          en: 'The press moved on to other headlines, leaving minor lingering gossip.',
          vi: 'Truyền thông chuyển sang tin tức khác nhưng vẫn còn một vài lời đồn đoán nhỏ.',
        },
        popDelta: -2,
        happinessDelta: -2,
      },
      {
        text: {
          en: 'An unapproved tell-all leak backfired badly, triggering constitutional backlash and a sharp Popularity drop.',
          vi: 'Một phát ngôn rò rỉ chưa được duyệt gây phản ứng dữ dội, kéo tụt mạnh Độ nổi tiếng.',
        },
        popDelta: -14,
        karmaDelta: -4,
        happinessDelta: -8,
      },
    ],
  },
};

export function performRoyalDuty(
  life: LifeState,
  actionId: RoyalDutyActionId,
  rng = Math.random
): FameRoyaltyActionResult {
  if (!life.royalty?.isRoyal || life.royalty.abdicated) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Royal Palace duties are exclusive to active British Royalty.',
        vi: 'Nghi lễ Hoàng cung chỉ dành cho thành viên Hoàng gia Anh đang tại vị.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'royalCrown',
      title: { en: 'British Royalty', vi: 'Hoàng gia Anh' },
    };
  }

  if (actionId === 'abdicate') {
    const residualPop = Math.max(25, Math.round(getEffectivePopularity(life) * 0.72));
    const abdicateHap = applyLooksScaledHappinessDelta(life.stats.looks, 8);
    const next: LifeState = {
      ...life,
      popularity: residualPop,
      popularityActedThisYear: true,
      royalty: {
        ...life.royalty,
        abdicated: true,
        sovereignGrantUsd: 0,
      },
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness + abdicateHap) },
    };
    const msg: LocalizedText = {
      en: 'Formally stepped back from Royal duties and the Sovereign Grant. You retain residual fame and are free to pursue private ventures or move abroad.',
      vi: 'Chính thức thoái vị và rời khỏi ngân sách Hoàng gia. Bạn vẫn giữ được danh tiếng nhất định và tự do theo đuổi sự nghiệp riêng hoặc định cư nước ngoài.',
    };
    return {
      life: appendLog(next, msg, 'milestone', 'abdicate'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: abdicateHap }],
      message: msg,
      tone: 'milestone',
      sound: 'click',
      icon: 'abdicate',
      title: { en: 'Abdicate Royal Duties', vi: 'Thoái vị / Rời Hoàng gia' },
    };
  }

  const key = `royal_${actionId}`;
  const spec = ROYAL_DUTY_OUTCOMES[actionId];
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Already performed this royal engagement this year.',
        vi: 'Bạn đã thực hiện hoạt động hoàng gia này trong năm nay.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: spec.icon,
      title: spec.title,
    };
  }

  const out = spec.outcomes[Math.floor(rng() * spec.outcomes.length)] ?? spec.outcomes[0];
  const nextPop = clampStat(getEffectivePopularity(life) + out.popDelta);
  const royalHapDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    out.happinessDelta ?? 0
  );
  const next: LifeState = {
    ...life,
    popularity: nextPop,
    popularityActedThisYear: true,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    karma: clampStat(life.karma + (out.karmaDelta ?? 0)),
    royalty: {
      ...life.royalty,
      royalScandals:
        actionId === 'scandal_pr' && out.popDelta < 0
          ? life.royalty.royalScandals + 1
          : life.royalty.royalScandals,
    },
    stats: {
      ...life.stats,
      happiness: clampStat(life.stats.happiness + royalHapDelta),
    },
  };
  return {
    life: appendLog(next, out.text, out.popDelta >= 0 ? 'positive' : 'negative', spec.icon),
    deltas: royalHapDelta
      ? [{ id: makeId('d'), stat: 'happiness', delta: royalHapDelta }]
      : [],
    message: out.text,
    tone: out.popDelta >= 0 ? 'positive' : 'negative',
    sound: out.popDelta >= 0 ? 'positive' : 'negative',
    icon: spec.icon,
    title: spec.title,
  };
}

// ===================== 3. PRO ATHLETE CAREER LADDER =====================

export const ATHLETE_DISCIPLINES: Array<{
  id: AthleteDisciplineId;
  name: LocalizedText;
}> = [
  { id: 'football', name: { en: 'Football / Soccer', vi: 'Bóng đá Chuyên nghiệp' } },
  { id: 'basketball', name: { en: 'Basketball', vi: 'Bóng rổ Chuyên nghiệp' } },
  { id: 'tennis', name: { en: 'Tennis', vi: 'Quần vợt Chuyên nghiệp' } },
  { id: 'vovinam', name: { en: 'Vovinam Martial Arts', vi: 'Võ thuật Vovinam' } },
  { id: 'taekwondo', name: { en: 'Taekwondo', vi: 'Taekwondo' } },
  { id: 'karate_judo', name: { en: 'Karate / Judo', vi: 'Karate / Judo' } },
  { id: 'boxing', name: { en: 'Pro Boxing', vi: 'Quyền anh Chuyên nghiệp' } },
  { id: 'mma', name: { en: 'Mixed Martial Arts (MMA)', vi: 'Võ tổng hợp MMA' } },
  { id: 'esports', name: { en: 'Pro Esports', vi: 'Thể thao Điện tử (Esports)' } },
];

export const ATHLETE_RANKS: Array<{
  title: LocalizedText;
  baseUsSalary: number;
}> = [
  { title: { en: 'Youth Academy / Rookie', vi: 'Học viện Trẻ / Tân binh' }, baseUsSalary: 48_000 },
  { title: { en: 'First-Team Starter', vi: 'Cầu thủ / Tuyển thủ Đội chính' }, baseUsSalary: 195_000 },
  { title: { en: 'All-Star / Team Captain', vi: 'Ngôi sao All-Star / Đội trưởng' }, baseUsSalary: 880_000 },
  { title: { en: 'World Champion / Hall of Fame Legend', vi: 'Nhà Vô địch Thế giới / Huyền thoại' }, baseUsSalary: 3_400_000 },
  { title: { en: 'National Coach / Sports Club Owner', vi: 'Huấn luyện viên Quốc gia / Chủ CLB' }, baseUsSalary: 1_250_000 },
];

export function joinProAthlete(
  life: LifeState,
  disciplineId: AthleteDisciplineId
): FameRoyaltyActionResult {
  const title: LocalizedText = { en: 'Pro Athlete Contract', vi: 'Hợp đồng Vận động viên Chuyên nghiệp' };
  if (!hasProAthleteQualification(life, disciplineId)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Cannot enter Pro Sports directly. Build Athleticism through School Sport Clubs, earn an Athletic Scholarship, accept a Scout Draft Offer, or pass Open Pro Tryouts (Ages 18–26).',
        vi: 'Không thể gia nhập VĐV Chuyên nghiệp trực tiếp. Hãy rèn Thể chất qua CLB Thể thao Trường học, giành Học bổng Thể thao, nhận Thư mời Tuyển trạch hoặc vượt qua Thử việc Mở rộng (18–26 tuổi).',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'scoutDraft',
      title,
    };
  }
  if (life.age < 16 || life.age > 26) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Pro Athlete academy drafts are open for ages 16–26.',
        vi: 'Tuyển chọn Vận động viên Chuyên nghiệp mở cho độ tuổi 16–26.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'proAthlete',
      title,
    };
  }
  if (life.stats.health < 75 && disciplineId !== 'esports') {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires Health ≥ 75% to pass pro physical trials.',
        vi: 'Cần Sức khỏe ≥ 75% để vượt qua kiểm tra thể lực chuyên nghiệp.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'proAthlete',
      title,
    };
  }

  const sportId = resolveProSportId(disciplineId);
  const sport = PRO_SPORTS[sportId];
  const offer = createScoutOfferForSport(life, sportId, 'club_scout');
  const next = buildProAthleteFromOffer(
    life,
    sportId,
    offer.teamName,
    offer.leagueName,
    offer.annualSalaryUsd,
    offer.contractYears,
    offer.signingBonusUsd
  );
  if (next.proAthlete) {
    next.proAthlete = { ...next.proAthlete, disciplineId };
  }

  const msg: LocalizedText = {
    en: `Signed your first professional contract in ${sport.name.en} with ${offer.teamName.en}! Your Popularity Bar is now active.`,
    vi: `Chính thức ký hợp đồng chuyên nghiệp bộ môn ${sport.name.vi} cùng ${offer.teamName.vi}! Thanh Độ nổi tiếng của bạn đã được kích hoạt.`,
  };
  return {
    life: appendLog(next, msg, 'milestone', sport.icon),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: 10 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: sport.icon,
    title,
  };
}

export type AthleteActionId =
  | 'conditioning'
  | 'championship'
  | 'endorsement'
  | 'play_injured'
  | 'retire_to_coach';

export function performAthleteAction(
  life: LifeState,
  actionId: AthleteActionId,
  rng = Math.random
): FameRoyaltyActionResult {
  const ath = life.proAthlete;
  const title: LocalizedText = { en: 'Pro Athlete Career', vi: 'Sự nghiệp Vận động viên' };
  if (!ath) {
    return {
      life,
      deltas: [],
      message: { en: 'You are not currently a Pro Athlete.', vi: 'Bạn hiện chưa phải Vận động viên Chuyên nghiệp.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proAthlete',
      title,
    };
  }

  const key = `athlete_${actionId}`;
  if (actionId !== 'retire_to_coach' && life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already completed this athletic action this year.', vi: 'Bạn đã thực hiện hoạt động thi đấu này trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'proAthlete',
      title,
    };
  }

  const disc = ATHLETE_DISCIPLINES.find((d) => d.id === ath.disciplineId) ?? ATHLETE_DISCIPLINES[0];

  if (actionId === 'retire_to_coach') {
    const coachRank = ATHLETE_RANKS[4];
    const salary = scaleUsUsdForCountry(coachRank.baseUsSalary, life.countryCode);
    const next: LifeState = {
      ...life,
      proAthlete: { ...ath, rankIndex: 4, retiredToCoach: true },
      career: {
        ...(life.career ?? {
          trackId: 'pro_athlete',
          title: coachRank.title,
          levelIndex: 4,
          salary,
          performance: 85,
          supervisorApproval: 85,
          yearsInJob: 10,
          isPartTime: false,
          retired: false,
          pension: 0,
        }),
        title: {
          en: `${coachRank.title.en} · ${disc.name.en}`,
          vi: `${coachRank.title.vi} · ${disc.name.vi}`,
        },
        levelIndex: 4,
        salary,
      },
    };
    const msg: LocalizedText = {
      en: `Transitioned gracefully from active competition to ${coachRank.title.en} (${disc.name.en}).`,
      vi: `Chuyển đổi sự nghiệp thành công sang vị trí ${coachRank.title.vi} (${disc.name.vi}).`,
    };
    return {
      life: appendLog(next, msg, 'milestone', 'proAthlete'),
      deltas: [{ id: makeId('d'), stat: 'happiness', delta: 8 }],
      message: msg,
      tone: 'milestone',
      sound: 'positive',
      icon: 'proAthlete',
      title,
    };
  }

  if (actionId === 'conditioning') {
    const outcomes: FiveOutcomeSpec[] = [
      { text: { en: 'Peak conditioning camp shattered personal speed and stamina records.', vi: 'Kỳ tập huấn thể lực đỉnh cao giúp bạn phá kỷ lục tốc độ và sức bền cá nhân.' }, popDelta: 4, happinessDelta: 5 },
      { text: { en: 'Biomechanics coaching sharpened your technique noticeably.', vi: 'Huấn luyện cơ sinh học nâng cao rõ rệt kỹ thuật thi đấu của bạn.' }, popDelta: 3, happinessDelta: 4 },
      { text: { en: 'Steady strength sessions kept you ahead of younger challengers.', vi: 'Chế độ rèn luyện đều đặn giúp bạn duy trì phong độ vượt trội.' }, popDelta: 2, happinessDelta: 2 },
      { text: { en: 'Heavy drills left your muscles sore but built durable endurance.', vi: 'Các bài tập nặng gây nhức mỏi nhưng củng cố sức bền lâu dài.' }, popDelta: 1, happinessDelta: 0 },
      { text: { en: 'Overtraining caused a mild hamstring strain requiring rest.', vi: 'Tập luyện quá sức gây căng cơ nhẹ, cần vài tuần hồi phục.' }, popDelta: 0, happinessDelta: -3 },
    ];
    const out = outcomes[Math.floor(rng() * outcomes.length)];
    const canPromote = ath.rankIndex < 3 && (life.career?.performance ?? 70) >= 82;
    const nextRankIdx = canPromote ? ath.rankIndex + 1 : ath.rankIndex;
    const nextRank = ATHLETE_RANKS[nextRankIdx];
    const nextLeague = getLeagueForSportRank(resolveProSportId(ath.disciplineId), life.countryCode, nextRankIdx);
    const nextSal = scaleUsUsdForCountry(nextRank.baseUsSalary, life.countryCode);
    const next: LifeState = {
      ...life,
      actedThisYear: { ...life.actedThisYear, [key]: true },
      popularity: clampStat(getEffectivePopularity(life) + out.popDelta),
      popularityActedThisYear: true,
      proAthlete: { ...ath, rankIndex: nextRankIdx, leagueName: nextLeague },
      career: life.career
        ? {
            ...life.career,
            levelIndex: nextRankIdx,
            title: { en: `${nextRank.title.en} · ${disc.name.en}`, vi: `${nextRank.title.vi} · ${disc.name.vi}` },
            salary: nextSal,
            performance: clampStat(life.career.performance + 10),
          }
        : life.career,
      stats: {
        ...life.stats,
        health: clampStat(life.stats.health + (out.happinessDelta && out.happinessDelta < 0 ? -4 : 5)),
        happiness: clampStat(
          life.stats.happiness +
            applyLooksScaledHappinessDelta(life.stats.looks, out.happinessDelta ?? 0)
        ),
      },
    };
    return {
      life: appendLog(next, out.text, 'positive', 'proAthlete'),
      deltas: [{ id: makeId('d'), stat: 'health', delta: 5 }],
      message: out.text,
      tone: 'positive',
      sound: 'positive',
      icon: 'proAthlete',
      title: { en: 'Intense Conditioning', vi: 'Tập luyện Thể lực Chuyên sâu' },
    };
  }

  if (actionId === 'championship') {
    const outcomes: FiveOutcomeSpec[] = [
      { text: { en: 'Captured the World Championship title in a dramatic final, cementing national legend status!', vi: 'Giành chức Vô địch Thế giới trong trận chung kết kịch tính, trở thành huyền thoại quốc gia!' }, popDelta: 18, happinessDelta: 16, cashDeltaUsd: 420_000 },
      { text: { en: 'Won the Continental Gold Medal with an undefeated tournament run.', vi: 'Giành Huy chương Vàng châu lục với thành tích toàn thắng.' }, popDelta: 13, happinessDelta: 12, cashDeltaUsd: 185_000 },
      { text: { en: 'Earned a podium Silver finish and standout broadcast highlights.', vi: 'Giành Huy chương Bạc cùng màn trình diễn ấn tượng trên sóng truyền hình.' }, popDelta: 9, happinessDelta: 7, cashDeltaUsd: 90_000 },
      { text: { en: 'Reached the semifinals before falling to the top-seeded rival.', vi: 'Lọt vào bán kết trước khi dừng bước trước hạt giống số một.' }, popDelta: 4, happinessDelta: 2, cashDeltaUsd: 32_000 },
      { text: { en: 'Suffered an early upset in the opening round despite strong preparation.', vi: 'Bị loại sớm đầy tiếc nuối ngay từ vòng mở màn dù chuẩn bị kỹ lưỡng.' }, popDelta: -3, happinessDelta: -6, cashDeltaUsd: 8_000 },
    ];
    const out = outcomes[Math.floor(rng() * outcomes.length)];
    const wonMajor = out.popDelta >= 13;
    const nextRankIdx = wonMajor ? Math.min(3, ath.rankIndex + 1) : ath.rankIndex;
    const nextRank = ATHLETE_RANKS[nextRankIdx];
    const nextLeague = getLeagueForSportRank(resolveProSportId(ath.disciplineId), life.countryCode, nextRankIdx);
    const prizeUsd = Math.round(scaleUsUsdForCountry(out.cashDeltaUsd ?? 0, life.countryCode));
    const champHapDelta = applyLooksScaledHappinessDelta(
      life.stats.looks,
      out.happinessDelta ?? 0
    );
    const next: LifeState = {
      ...life,
      cash: life.cash + prizeUsd,
      actedThisYear: { ...life.actedThisYear, [key]: true },
      popularity: clampStat(getEffectivePopularity(life) + out.popDelta),
      popularityActedThisYear: true,
      proAthlete: {
        ...ath,
        rankIndex: nextRankIdx,
        leagueName: nextLeague,
        championshipsWon: ath.championshipsWon + (wonMajor ? 1 : 0),
      },
      career: life.career
        ? {
            ...life.career,
            levelIndex: nextRankIdx,
            title: { en: `${nextRank.title.en} · ${disc.name.en}`, vi: `${nextRank.title.vi} · ${disc.name.vi}` },
            salary: scaleUsUsdForCountry(nextRank.baseUsSalary, life.countryCode),
          }
        : life.career,
      stats: { ...life.stats, happiness: clampStat(life.stats.happiness + champHapDelta) },
    };
    return {
      life: appendLog(next, out.text, wonMajor ? 'milestone' : 'positive', 'championshipCup', prizeUsd),
      deltas: [
        { id: makeId('d'), stat: 'cash', delta: prizeUsd },
        { id: makeId('d'), stat: 'happiness', delta: champHapDelta },
      ],
      message: out.text,
      tone: wonMajor ? 'milestone' : 'positive',
      sound: out.popDelta >= 0 ? 'positive' : 'negative',
      icon: 'championshipCup',
      title: { en: 'Championship / Olympics', vi: 'Thi đấu Vô địch / Olympic' },
      launchAthleticTiming: true,
    };
  }

  if (actionId === 'endorsement') {
    const popMult = 0.6 + (getEffectivePopularity(life) / 100) * 3.2;
    const outcomes: FiveOutcomeSpec[] = [
      { text: { en: 'Signed a multi-year global athletic footwear signature line!', vi: 'Ký hợp đồng dòng giày thể thao mang tên riêng trên toàn cầu!' }, popDelta: 8, cashDeltaUsd: Math.round(280_000 * popMult) },
      { text: { en: 'Fronted a flagship luxury watch campaign aired worldwide.', vi: 'Làm gương mặt đại diện chiến dịch đồng hồ cao cấp phát sóng toàn cầu.' }, popDelta: 6, cashDeltaUsd: Math.round(165_000 * popMult) },
      { text: { en: 'Partnered with a leading sports beverage brand for the season.', vi: 'Hợp tác quảng bá cùng thương hiệu đồ uống thể thao hàng đầu.' }, popDelta: 4, cashDeltaUsd: Math.round(85_000 * popMult) },
      { text: { en: 'Completed a regional sportswear commercial shoot.', vi: 'Hoàn thành chiến dịch quảng cáo trang phục thể thao khu vực.' }, popDelta: 2, cashDeltaUsd: Math.round(35_000 * popMult) },
      { text: { en: 'Sponsor negotiations stalled over exclusivity clauses, yielding a modest appearance fee.', vi: 'Đàm phán độc quyền gặp trục trặc, chỉ thu về khoản thù lao xuất hiện khiêm tốn.' }, popDelta: 0, cashDeltaUsd: Math.round(12_000 * popMult) },
    ];
    const out = outcomes[Math.floor(rng() * outcomes.length)];
    const payout = Math.round(scaleUsUsdForCountry(out.cashDeltaUsd ?? 10_000, life.countryCode));
    const next: LifeState = {
      ...life,
      cash: life.cash + payout,
      actedThisYear: { ...life.actedThisYear, [key]: true },
      popularity: clampStat(getEffectivePopularity(life) + out.popDelta),
      popularityActedThisYear: true,
      proAthlete: { ...ath, endorsementIncomeUsd: ath.endorsementIncomeUsd + payout },
    };
    return {
      life: appendLog(next, out.text, 'positive', 'popularityStar', payout),
      deltas: [{ id: makeId('d'), stat: 'cash', delta: payout }],
      message: out.text,
      tone: 'positive',
      sound: 'positive',
      icon: 'popularityStar',
      title: { en: 'Global Brand Endorsements', vi: 'Ký Hợp đồng Đại sứ Thương hiệu' },
    };
  }

  // play_injured
  const outcomes: FiveOutcomeSpec[] = [
    { text: { en: 'Delivered an iconic heroic performance despite pain, captivating fans nationwide!', vi: 'Thi đấu quả cảm bất chấp chấn thương, làm lay động hàng triệu người hâm mộ!' }, popDelta: 14, happinessDelta: 8, cashDeltaUsd: 80_000 },
    { text: { en: 'Pushed through the match and secured a crucial team victory.', vi: 'Cố gắng nén đau giúp đội nhà giành chiến thắng quyết định.' }, popDelta: 8, happinessDelta: 4, cashDeltaUsd: 35_000 },
    { text: { en: 'Managed limited minutes without aggravating the injury.', vi: 'Thi đấu giữ sức trong ít phút mà không làm chấn thương nặng thêm.' }, popDelta: 3, happinessDelta: 1, cashDeltaUsd: 10_000 },
    { text: { en: 'Aggravated the ligament tear, taking a steep Health toll (-16%).', vi: 'Chấn thương dây chằng trở nặng, khiến Sức khỏe suy giảm đáng kể (-16%).' }, popDelta: -2, happinessDelta: -8, cashDeltaUsd: 0 },
    { text: { en: 'Suffered a severe career-threatening injury on the field (-28% Health).', vi: 'Gặp chấn thương nghiêm trọng đe dọa sự nghiệp ngay trên sân đấu (-28% Sức khỏe).' }, popDelta: -4, happinessDelta: -14, cashDeltaUsd: 0 },
  ];
  const idx = Math.floor(rng() * outcomes.length);
  const out = outcomes[idx];
  const hpLoss = idx === 4 ? 28 : idx === 3 ? 16 : 6;
  const payout = out.cashDeltaUsd ?? 0;
  const next: LifeState = {
    ...life,
    cash: life.cash + payout,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    popularity: clampStat(getEffectivePopularity(life) + out.popDelta),
    popularityActedThisYear: true,
    proAthlete: { ...ath, injuriesSustained: ath.injuriesSustained + 1 },
    stats: {
      ...life.stats,
      health: clampStat(life.stats.health - hpLoss),
      happiness: clampStat(
        life.stats.happiness +
          applyLooksScaledHappinessDelta(life.stats.looks, out.happinessDelta ?? 0)
      ),
    },
  };
  return {
    life: appendLog(next, out.text, idx >= 3 ? 'negative' : 'positive', 'proAthlete', payout || undefined),
    deltas: [{ id: makeId('d'), stat: 'health', delta: -hpLoss }],
    message: out.text,
    tone: idx >= 3 ? 'negative' : 'positive',
    sound: idx >= 3 ? 'negative' : 'positive',
    icon: 'proAthlete',
    title: { en: 'Play Through Injury', vi: 'Nén đau Thi đấu' },
  };
}

// ===================== 4. EXPANDED CELEBRITY CAREER LADDER =====================

export const CELEBRITY_BRANCHES: Array<{
  id: CelebrityBranchId;
  icon: ActionIconName;
  name: LocalizedText;
}> = [
  { id: 'musician', icon: 'recordAlbum', name: { en: 'Musician / Idol', vi: 'Ca sĩ / Thần tượng' } },
  { id: 'actor', icon: 'blockbusterFilm', name: { en: 'Film & Stage Actor', vi: 'Diễn viên Điện ảnh' } },
  { id: 'creator', icon: 'megaStream', name: { en: 'Digital Creator / Streamer', vi: 'Nhà Sáng tạo Nội dung / Streamer' } },
];

export const CELEBRITY_RANKS: Array<{ title: LocalizedText; baseUsSalary: number }> = [
  { title: { en: 'Trainee / Indie Creator', vi: 'Thực tập sinh / Nghệ sĩ Độc lập' }, baseUsSalary: 34_000 },
  { title: { en: 'Breakout Talent', vi: 'Tài năng Đột phá' }, baseUsSalary: 160_000 },
  { title: { en: 'A-List Headliner', vi: 'Ngôi sao Hạng A' }, baseUsSalary: 950_000 },
  { title: { en: 'Global Cultural Icon', vi: 'Biểu tượng Văn hóa Toàn cầu' }, baseUsSalary: 4_200_000 },
];

export function joinCelebrityCareer(
  life: LifeState,
  branch: CelebrityBranchId
): FameRoyaltyActionResult {
  const bSpec = CELEBRITY_BRANCHES.find((b) => b.id === branch) ?? CELEBRITY_BRANCHES[0];
  const title: LocalizedText = { en: 'Celebrity Career', vi: 'Sự nghiệp Giải trí' };
  if (life.age < 15) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires age 15+ to debut in entertainment.', vi: 'Cần từ 15 tuổi để ra mắt trong ngành giải trí.' },
      tone: 'negative',
      sound: 'negative',
      icon: bSpec.icon,
      title,
    };
  }
  if (branch === 'creator' && !life.influencerUnlocked && !isInfluencerUnlockEligible(life)) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Official Digital Creator / Influencer requires 250,000+ total followers and at least 1 Verified account (100K+) in the Social Media Hub first.',
        vi: 'Để trở thành Nhà sáng tạo Nội dung / Influencer chính thức, bạn cần đạt 250.000+ tổng người theo dõi và có ít nhất 1 tài khoản Tích xanh (100K+) trong Trung tâm Mạng xã hội trước.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: 'socialMediaHub',
      title,
    };
  }

  const rank = CELEBRITY_RANKS[0];
  const salary = scaleUsUsdForCountry(rank.baseUsSalary, life.countryCode);
  const next: LifeState = {
    ...life,
    popularity: Math.max(20, getEffectivePopularity(life)),
    popularityActedThisYear: true,
    celebrityCareer: {
      branch,
      rankIndex: 0,
      albumsReleased: 0,
      worldTours: 0,
      blockbusters: 0,
      awardsWon: 0,
      brandCompanyLaunched: false,
      annualStreamingRoyaltyUsd: 0,
    },
    career: {
      trackId: 'celebrity',
      title: { en: `${rank.title.en} · ${bSpec.name.en}`, vi: `${rank.title.vi} · ${bSpec.name.vi}` },
      levelIndex: 0,
      salary,
      performance: 74,
      supervisorApproval: 78,
      yearsInJob: 0,
      isPartTime: false,
      retired: false,
      pension: 0,
    },
  };
  const msg: LocalizedText = {
    en: `Debuted as a ${bSpec.name.en}! Build your Popularity toward Global Cultural Icon.`,
    vi: `Chính thức ra mắt với vai trò ${bSpec.name.vi}! Hãy xây dựng Độ nổi tiếng để trở thành Biểu tượng Văn hóa Toàn cầu.`,
  };
  return {
    life: appendLog(next, msg, 'milestone', bSpec.icon),
    deltas: [{ id: makeId('d'), stat: 'happiness', delta: 10 }],
    message: msg,
    tone: 'milestone',
    sound: 'positive',
    icon: bSpec.icon,
    title,
  };
}

export type CelebrityActionId =
  | 'record_album'
  | 'world_tour'
  | 'blockbuster_film'
  | 'film_awards'
  | 'mega_stream'
  | 'signature_merch'
  | 'charity_gala'
  | 'crisis_pr'
  | 'celebrity_feud'
  | 'launch_brand';

export function performCelebrityAction(
  life: LifeState,
  actionId: CelebrityActionId,
  rng = Math.random
): FameRoyaltyActionResult {
  const celeb = life.celebrityCareer;
  const fallbackTitle: LocalizedText = { en: 'Celebrity Action', vi: 'Hoạt động Ngôi sao' };
  if (!celeb) {
    return {
      life,
      deltas: [],
      message: { en: 'Join a Celebrity career branch first.', vi: 'Hãy gia nhập một nhánh sự nghiệp Ngôi sao trước.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'popularityStar',
      title: fallbackTitle,
    };
  }
  const key = `celeb_${actionId}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already completed this activity this year.', vi: 'Bạn đã thực hiện hoạt động này trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'popularityStar',
      title: fallbackTitle,
    };
  }

  const popMult = 0.7 + (getEffectivePopularity(life) / 100) * 3.0;
  const bSpec = CELEBRITY_BRANCHES.find((b) => b.id === celeb.branch) ?? CELEBRITY_BRANCHES[0];

  const actionMeta: Record<
    CelebrityActionId,
    { icon: ActionIconName; title: LocalizedText; basePayout: number; outcomes: FiveOutcomeSpec[] }
  > = {
    record_album: {
      icon: 'recordAlbum',
      title: { en: 'Record Studio Album', vi: 'Thu âm Album' },
      basePayout: 140_000,
      outcomes: [
        { text: { en: 'Album debuted at #1 worldwide with multi-platinum streaming numbers!', vi: 'Album ra mắt ở vị trí số 1 toàn cầu với lượt phát trực tuyến kỷ lục!' }, popDelta: 15, happinessDelta: 12, cashDeltaUsd: Math.round(320_000 * popMult) },
        { text: { en: 'Critical acclaim praised the songwriting and studio production.', vi: 'Giới phê bình đánh giá cao chất lượng sáng tác và hòa âm phối khí.' }, popDelta: 10, happinessDelta: 8, cashDeltaUsd: Math.round(180_000 * popMult) },
        { text: { en: 'Two singles climbed the domestic charts steadily.', vi: 'Hai đĩa đơn trong album leo hạng ổn định trên bảng xếp hạng trong nước.' }, popDelta: 7, happinessDelta: 5, cashDeltaUsd: Math.round(95_000 * popMult) },
        { text: { en: 'Dedicated fans streamed the album loyally despite modest radio play.', vi: 'Người hâm mộ trung thành ủng hộ nhiệt tình dù độ phủ sóng ở mức vừa phải.' }, popDelta: 3, happinessDelta: 2, cashDeltaUsd: Math.round(40_000 * popMult) },
        { text: { en: 'Mixed reviews called the album derivative, slowing sales.', vi: 'Đánh giá trái chiều khiến doanh số album tăng chậm hơn kỳ vọng.' }, popDelta: -3, happinessDelta: -4, cashDeltaUsd: Math.round(12_000 * popMult) },
      ],
    },
    world_tour: {
      icon: 'worldTour',
      title: { en: 'Launch World Tour', vi: 'Lưu diễn Thế giới' },
      basePayout: 450_000,
      outcomes: [
        { text: { en: 'Sold out 40 stadiums across 5 continents in minutes—historic box office!', vi: 'Bán sạch vé 40 sân vận động tại 5 châu lục chỉ trong vài phút—doanh thu lịch sử!' }, popDelta: 18, happinessDelta: 14, cashDeltaUsd: Math.round(850_000 * popMult) },
        { text: { en: 'Packed arenas nightly with rave live-vocal reviews.', vi: 'Các đêm diễn chật kín khán giả với nhiều lời khen về phong độ hát live.' }, popDelta: 12, happinessDelta: 10, cashDeltaUsd: Math.round(480_000 * popMult) },
        { text: { en: 'Successful international tour expanded your global fanbase.', vi: 'Chuyến lưu diễn quốc tế thành công rực rỡ, mở rộng mạnh lượng người hâm mộ.' }, popDelta: 8, happinessDelta: 6, cashDeltaUsd: Math.round(240_000 * popMult) },
        { text: { en: 'Intense travel schedule drained energy, though ticket revenue stayed solid.', vi: 'Lịch bay dày đặc khá vất vả nhưng doanh thu bán vé vẫn rất khả quan.' }, popDelta: 4, happinessDelta: -2, cashDeltaUsd: Math.round(120_000 * popMult) },
        { text: { en: 'Vocal fatigue forced two rescheduled dates, trimming tour profits.', vi: 'Khàn giọng buộc phải dời hai đêm diễn, làm giảm một phần lợi nhuận.' }, popDelta: -2, happinessDelta: -5, cashDeltaUsd: Math.round(45_000 * popMult) },
      ],
    },
    blockbuster_film: {
      icon: 'blockbusterFilm',
      title: { en: 'Audition for Lead Blockbuster Role', vi: 'Đóng phim Bom tấn' },
      basePayout: 320_000,
      outcomes: [
        { text: { en: 'Your lead performance carried the blockbuster past $1B global box office!', vi: 'Vai chính của bạn đưa bộ phim bom tấn vượt mốc doanh thu toàn cầu kỷ lục!' }, popDelta: 17, happinessDelta: 13, cashDeltaUsd: Math.round(720_000 * popMult) },
        { text: { en: 'Audiences praised your screen chemistry and commanding acting range.', vi: 'Khán giả đánh giá rất cao diễn xuất có chiều sâu và sức hút màn ảnh của bạn.' }, popDelta: 11, happinessDelta: 9, cashDeltaUsd: Math.round(360_000 * popMult) },
        { text: { en: 'The film became a top streaming hit across international markets.', vi: 'Bộ phim dẫn đầu bảng xếp hạng trực tuyến tại nhiều thị trường quốc tế.' }, popDelta: 7, happinessDelta: 5, cashDeltaUsd: Math.round(180_000 * popMult) },
        { text: { en: 'Delivered a solid supporting turn that earned director referrals.', vi: 'Hoàn thành tròn vai và nhận được lời giới thiệu từ nhiều đạo diễn uy tín.' }, popDelta: 4, happinessDelta: 3, cashDeltaUsd: Math.round(75_000 * popMult) },
        { text: { en: 'The script struggled at the box office despite your disciplined acting.', vi: 'Kịch bản chưa thuyết phục khiến doanh thu phòng vé thấp hơn dự kiến.' }, popDelta: -3, happinessDelta: -4, cashDeltaUsd: Math.round(25_000 * popMult) },
      ],
    },
    film_awards: {
      icon: 'championshipCup',
      title: { en: 'Compete for International Film Awards', vi: 'Tranh giải Điện ảnh' },
      basePayout: 90_000,
      outcomes: [
        { text: { en: 'Won Best Lead Actor/Actress at the International Film Awards!', vi: 'Xuất sắc giành tượng vàng Diễn viên Chính Xuất sắc nhất tại Giải Điện ảnh Quốc tế!' }, popDelta: 16, happinessDelta: 15, cashDeltaUsd: Math.round(220_000 * popMult) },
        { text: { en: 'Earned a prestigious Jury Grand Prize nomination and standing ovation.', vi: 'Nhận đề cử Giải thưởng Lớn của Ban Giám khảo cùng tràng pháo tay vang dội.' }, popDelta: 10, happinessDelta: 9, cashDeltaUsd: Math.round(95_000 * popMult) },
        { text: { en: 'Your red-carpet appearance dominated international fashion coverage.', vi: 'Màn xuất hiện trên thảm đỏ của bạn chiếm trọn tâm điểm truyền thông thời trang.' }, popDelta: 7, happinessDelta: 6, cashDeltaUsd: Math.round(45_000 * popMult) },
        { text: { en: 'Networked with veteran producers throughout awards week.', vi: 'Mở rộng kết nối với các nhà sản xuất kỳ cựu trong suốt tuần lễ trao giải.' }, popDelta: 3, happinessDelta: 3, cashDeltaUsd: 15_000 },
        { text: { en: 'Left empty-handed this season despite a respected performance.', vi: 'Chưa giành được giải thưởng mùa này nhưng vẫn để lại dấu ấn chuyên môn.' }, popDelta: 1, happinessDelta: -3, cashDeltaUsd: 0 },
      ],
    },
    mega_stream: {
      icon: 'megaStream',
      title: { en: 'Host Viral Mega-Stream', vi: 'Livestream Sự kiện Lớn' },
      basePayout: 110_000,
      outcomes: [
        { text: { en: 'Peak concurrent viewers broke platform records with massive sponsor payouts!', vi: 'Lượng người xem trực tiếp phá kỷ lục nền tảng cùng doanh thu tài trợ bùng nổ!' }, popDelta: 14, happinessDelta: 10, cashDeltaUsd: Math.round(260_000 * popMult) },
        { text: { en: 'Collaborative charity stream trended #1 across five countries.', vi: 'Buổi livestream thiện nguyện lọt top 1 xu hướng tại năm quốc gia.' }, popDelta: 10, karmaDelta: 6, happinessDelta: 8, cashDeltaUsd: Math.round(135_000 * popMult) },
        { text: { en: 'Clips from the broadcast generated tens of millions of organic views.', vi: 'Các đoạn cắt từ buổi phát sóng đạt hàng chục triệu lượt xem tự nhiên.' }, popDelta: 7, happinessDelta: 5, cashDeltaUsd: Math.round(70_000 * popMult) },
        { text: { en: 'Steady audience turnout brought reliable ad and subscription income.', vi: 'Lượng người xem ổn định mang lại nguồn thu quảng cáo và hội viên đều đặn.' }, popDelta: 3, happinessDelta: 2, cashDeltaUsd: Math.round(30_000 * popMult) },
        { text: { en: 'Server outages interrupted the finale, frustrating part of the chat.', vi: 'Sự cố đường truyền làm gián đoạn phần cuối khiến khán giả hơi hụt hẫng.' }, popDelta: -3, happinessDelta: -3, cashDeltaUsd: Math.round(10_000 * popMult) },
      ],
    },
    signature_merch: {
      icon: 'gift',
      title: { en: 'Drop Signature Merch', vi: 'Ra mắt Thương hiệu Cá nhân' },
      basePayout: 130_000,
      outcomes: [
        { text: { en: 'Limited-edition collection sold out worldwide in under ten minutes!', vi: 'Bộ sưu tập giới hạn cháy hàng trên toàn cầu chỉ sau chưa đầy 10 phút!' }, popDelta: 9, happinessDelta: 9, cashDeltaUsd: Math.round(310_000 * popMult) },
        { text: { en: 'High-quality capsule line drew strong repeat orders from fans.', vi: 'Dòng sản phẩm chất lượng cao thu hút lượng đặt hàng lặp lại rất lớn.' }, popDelta: 6, happinessDelta: 6, cashDeltaUsd: Math.round(165_000 * popMult) },
        { text: { en: 'Clean branding boosted both storefront revenue and mainstream visibility.', vi: 'Thiết kế tinh tế giúp tăng đồng thời doanh số và độ nhận diện đại chúng.' }, popDelta: 4, happinessDelta: 4, cashDeltaUsd: Math.round(85_000 * popMult) },
        { text: { en: 'Modest profit after logistics and textile production costs.', vi: 'Lợi nhuận ở mức khá sau khi trừ chi phí sản xuất và vận chuyển.' }, popDelta: 2, happinessDelta: 2, cashDeltaUsd: Math.round(32_000 * popMult) },
        { text: { en: 'Shipping delays triggered refund requests and negative social threads.', vi: 'Giao hàng chậm trễ dẫn đến yêu cầu hoàn tiền và phản hồi chưa tích cực.' }, popDelta: -4, happinessDelta: -4, cashDeltaUsd: 0 },
      ],
    },
    charity_gala: {
      icon: 'stateBanquet',
      title: { en: 'Host Charity Gala', vi: 'Tổ chức Đêm tiệc Từ thiện' },
      basePayout: 0,
      outcomes: [
        { text: { en: 'Your charity gala funded rural clinics and earned national humanitarian praise.', vi: 'Đêm tiệc từ thiện gây quỹ xây trạm y tế vùng cao, nhận được sự trân trọng toàn quốc.' }, popDelta: 11, karmaDelta: 14, happinessDelta: 10 },
        { text: { en: 'Fellow stars joined your auction, multiplying public admiration.', vi: 'Nhiều nghệ sĩ đồng hành cùng phiên đấu giá, nhân đôi thiện cảm công chúng.' }, popDelta: 8, karmaDelta: 10, happinessDelta: 7 },
        { text: { en: 'Raised meaningful scholarship funds for arts students.', vi: 'Gây quỹ học bổng thiết thực cho sinh viên ngành nghệ thuật.' }, popDelta: 6, karmaDelta: 8, happinessDelta: 5 },
        { text: { en: 'A graceful evening with steady philanthropic impact.', vi: 'Một buổi tối trang trọng với đóng góp xã hội thiết thực.' }, popDelta: 4, karmaDelta: 5, happinessDelta: 3 },
        { text: { en: 'Critics nitpicked event overhead, though donations still reached beneficiaries.', vi: 'Một số ý kiến soi xét chi phí tổ chức nhưng khoản đóng góp vẫn đến đúng nơi cần hỗ trợ.' }, popDelta: -1, karmaDelta: 4, happinessDelta: 0 },
      ],
    },
    crisis_pr: {
      icon: 'royalScandal',
      title: { en: 'Hire Crisis PR Team', vi: 'Thuê Đội Xử lý Khủng hoảng Truyền thông' },
      basePayout: -18_000,
      outcomes: [
        { text: { en: 'Elite PR strategists restored your public image swiftly and cleanly.', vi: 'Đội ngũ truyền thông chuyên nghiệp nhanh chóng khôi phục trọn vẹn hình ảnh công chúng.' }, popDelta: 9, happinessDelta: 5 },
        { text: { en: 'Published a grounded interview that put tabloid speculation to rest.', vi: 'Bài phỏng vấn điềm tĩnh đã khép lại hoàn toàn các tin đồn suy diễn.' }, popDelta: 6, happinessDelta: 4 },
        { text: { en: 'Refocused media narratives back onto your upcoming creative work.', vi: 'Chuyển hướng sự chú ý của truyền thông trở lại các dự án nghệ thuật sắp tới.' }, popDelta: 4, happinessDelta: 2 },
        { text: { en: 'Stabilized public sentiment after a turbulent news cycle.', vi: 'Ổn định lại dư luận sau giai đoạn nhiều biến động.' }, popDelta: 2, happinessDelta: 1 },
        { text: { en: 'The campaign felt overly rehearsed, bringing minimal image lift.', vi: 'Chiến dịch truyền thông hơi cứng nhắc nên chưa tạo được hiệu ứng rõ rệt.' }, popDelta: 0, happinessDelta: -1 },
      ],
    },
    celebrity_feud: {
      icon: 'rumor',
      title: { en: 'Feud with Rival Celebrity', vi: 'Khẩu chiến với Ngôi sao Đối thủ' },
      basePayout: 0,
      outcomes: [
        { text: { en: 'Your sharp wit won public opinion overnight, spiking search interest!', vi: 'Phản hồi sắc sảo giúp bạn chiếm trọn cảm tình dư luận và bùng nổ lượng tìm kiếm!' }, popDelta: 12, karmaDelta: -4, happinessDelta: 4 },
        { text: { en: 'Headlines kept your name trending across entertainment portals all week.', vi: 'Tên tuổi của bạn liên tục phủ sóng các trang tin giải trí suốt cả tuần.' }, popDelta: 8, karmaDelta: -5, happinessDelta: 2 },
        { text: { en: 'Both fanbases debated fiercely without changing long-term standing.', vi: 'Hai nhóm người hâm mộ tranh luận sôi nổi nhưng cục diện không thay đổi nhiều.' }, popDelta: 3, karmaDelta: -4, happinessDelta: -1 },
        { text: { en: 'Sponsors asked both sides to tone down public remarks.', vi: 'Các nhãn hàng đề nghị cả hai bên hạ nhiệt phát ngôn.' }, popDelta: -4, karmaDelta: -6, happinessDelta: -4 },
        { text: { en: 'The feud backfired harshly, costing endorsement goodwill and Popularity.', vi: 'Màn khẩu chiến phản tác dụng, làm tổn hại uy tín và Độ nổi tiếng.' }, popDelta: -11, karmaDelta: -8, happinessDelta: -7 },
      ],
    },
    launch_brand: {
      icon: 'ceoKeynote',
      title: { en: 'Launch Billion-Dollar Celebrity Consumer Brand', vi: 'Ra mắt Thương hiệu Tiêu dùng Tỷ đô' },
      basePayout: 1_500_000,
      outcomes: [
        { text: { en: 'Your cosmetics & beverage line achieved unicorn status and global retail distribution!', vi: 'Thương hiệu mỹ phẩm & đồ uống của bạn đạt quy mô kỳ lân và phủ sóng bán lẻ toàn cầu!' }, popDelta: 16, happinessDelta: 15, cashDeltaUsd: Math.round(3_500_000 * popMult) },
        { text: { en: 'Major department stores placed massive debut orders nationwide.', vi: 'Các chuỗi bán lẻ lớn đặt lô hàng ra mắt quy mô khủng trên toàn quốc.' }, popDelta: 11, happinessDelta: 10, cashDeltaUsd: Math.round(1_600_000 * popMult) },
        { text: { en: 'Strong direct-to-consumer margins turned profitable in the first year.', vi: 'Biên lợi nhuận bán trực tiếp cao giúp thương hiệu có lãi ngay năm đầu.' }, popDelta: 8, happinessDelta: 7, cashDeltaUsd: Math.round(780_000 * popMult) },
        { text: { en: 'Steady early traction laid a dependable consumer business foundation.', vi: 'Tốc độ tăng trưởng ban đầu vững chắc, tạo nền tảng kinh doanh lâu dài.' }, popDelta: 4, happinessDelta: 4, cashDeltaUsd: Math.round(280_000 * popMult) },
        { text: { en: 'Supply-chain hiccups narrowed first-year margins, though brand awareness grew.', vi: 'Trục trặc chuỗi cung ứng thu hẹp biên lợi nhuận năm đầu nhưng tăng mạnh độ nhận diện.' }, popDelta: 2, happinessDelta: -2, cashDeltaUsd: Math.round(90_000 * popMult) },
      ],
    },
  };

  const meta = actionMeta[actionId];
  const out = meta.outcomes[Math.floor(rng() * meta.outcomes.length)] ?? meta.outcomes[0];
  const rawCash =
    actionId === 'crisis_pr'
      ? -18_000
      : Math.round(scaleUsUsdForCountry(out.cashDeltaUsd ?? 0, life.countryCode));
  if (rawCash < 0 && life.cash < Math.abs(rawCash)) {
    return {
      life,
      deltas: [],
      message: { en: 'Insufficient cash for this PR campaign.', vi: 'Chưa đủ tiền mặt cho chiến dịch truyền thông này.' },
      tone: 'negative',
      sound: 'negative',
      icon: meta.icon,
      title: meta.title,
    };
  }

  const nextPop = clampStat(getEffectivePopularity(life) + out.popDelta);
  const nextRankIdx =
    nextPop >= 85 ? 3 : nextPop >= 60 ? Math.max(celeb.rankIndex, 2) : nextPop >= 35 ? Math.max(celeb.rankIndex, 1) : celeb.rankIndex;
  const nextRank = CELEBRITY_RANKS[nextRankIdx];
  const royaltyGain =
    actionId === 'record_album' || actionId === 'blockbuster_film' || actionId === 'launch_brand'
      ? Math.round(18_000 * popMult)
      : 0;

  const next: LifeState = {
    ...life,
    cash: life.cash + rawCash,
    actedThisYear: { ...life.actedThisYear, [key]: true },
    popularity: nextPop,
    popularityActedThisYear: true,
    karma: clampStat(life.karma + (out.karmaDelta ?? 0)),
    celebrityCareer: {
      ...celeb,
      rankIndex: nextRankIdx,
      albumsReleased: celeb.albumsReleased + (actionId === 'record_album' ? 1 : 0),
      worldTours: celeb.worldTours + (actionId === 'world_tour' ? 1 : 0),
      blockbusters: celeb.blockbusters + (actionId === 'blockbuster_film' ? 1 : 0),
      awardsWon: celeb.awardsWon + (actionId === 'film_awards' && out.popDelta >= 15 ? 1 : 0),
      brandCompanyLaunched: celeb.brandCompanyLaunched || actionId === 'launch_brand',
      annualStreamingRoyaltyUsd: celeb.annualStreamingRoyaltyUsd + royaltyGain,
    },
    career: life.career
      ? {
          ...life.career,
          levelIndex: nextRankIdx,
          title: { en: `${nextRank.title.en} · ${bSpec.name.en}`, vi: `${nextRank.title.vi} · ${bSpec.name.vi}` },
          salary: scaleUsUsdForCountry(nextRank.baseUsSalary, life.countryCode),
        }
      : life.career,
    stats: {
      ...life.stats,
      happiness: clampStat(
        life.stats.happiness +
          applyLooksScaledHappinessDelta(life.stats.looks, out.happinessDelta ?? 0)
      ),
    },
  };

  const celebHapDelta = applyLooksScaledHappinessDelta(
    life.stats.looks,
    out.happinessDelta ?? 0
  );
  return {
    life: appendLog(next, out.text, out.popDelta >= 0 ? 'positive' : 'negative', meta.icon, rawCash || undefined),
    deltas: [
      ...(rawCash !== 0 ? [{ id: makeId('d'), stat: 'cash' as const, delta: rawCash }] : []),
      ...(celebHapDelta ? [{ id: makeId('d'), stat: 'happiness' as const, delta: celebHapDelta }] : []),
    ],
    message: out.text,
    tone: out.popDelta >= 0 ? 'positive' : 'negative',
    sound: out.popDelta >= 0 ? 'positive' : 'negative',
    icon: meta.icon,
    title: meta.title,
  };
}

// ===================== 5. FAMOUS CEO MEDIA & KEYNOTE ACTIONS =====================

export type FamousCeoActionId =
  | 'global_keynote'
  | 'financial_interview'
  | 'publish_manifesto'
  | 'billionaire_summit';

export function performFamousCeoAction(
  life: LifeState,
  actionId: FamousCeoActionId,
  rng = Math.random
): FameRoyaltyActionResult {
  const title: LocalizedText = { en: 'Famous CEO Spotlight', vi: 'CEO Nổi tiếng & Truyền thông' };
  if (!isFamousCeo(life) || !life.company) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Requires leading a company valued at $100M+ USD or publicly listed on the stock exchange.',
        vi: 'Cần điều hành công ty định giá từ $100 triệu USD trở lên hoặc đã niêm yết IPO.',
      },
      tone: 'neutral',
      sound: 'click',
      icon: 'ceoKeynote',
      title,
    };
  }
  const key = `fceo_${actionId}`;
  if (life.actedThisYear[key]) {
    return {
      life,
      deltas: [],
      message: { en: 'Already completed this Famous CEO media event this year.', vi: 'Bạn đã thực hiện sự kiện truyền thông CEO này trong năm nay.' },
      tone: 'neutral',
      sound: 'click',
      icon: 'ceoKeynote',
      title,
    };
  }

  const curPop = getEffectivePopularity(life);
  const comp = life.company;

  interface CeoMediaOutcome {
    text: LocalizedText;
    popDelta: number;
    valMult: number;
    boardDelta: number;
    cashDeltaUsd?: number;
    royaltyGainUsd?: number;
  }

  const tables: Record<
    FamousCeoActionId,
    { icon: ActionIconName; title: LocalizedText; outcomes: CeoMediaOutcome[] }
  > = {
    global_keynote: {
      icon: 'ceoKeynote',
      title: { en: 'Host Global Keynote Unveiling', vi: 'Tổ chức Sự kiện Ra mắt Toàn cầu' },
      outcomes: [
        { text: { en: 'Your flagship keynote went viral worldwide—pre-orders smashed records and shares surged +16%!', vi: 'Sự kiện ra mắt sản phẩm gây sốt toàn cầu—đơn đặt trước phá kỷ lục và cổ phiếu tăng +16%!' }, popDelta: 12, valMult: 1.16, boardDelta: 8 },
        { text: { en: 'Analysts praised your clear product roadmap, lifting valuation by +9%.', vi: 'Giới phân tích đánh giá cao lộ trình sản phẩm, đẩy định giá tăng +9%.' }, popDelta: 8, valMult: 1.09, boardDelta: 5 },
        { text: { en: 'Solid stage demonstration generated healthy press coverage (+4% valuation).', vi: 'Màn trình diễn sân khấu chắc chắn mang lại hiệu ứng truyền thông tích cực (+4% định giá).' }, popDelta: 5, valMult: 1.04, boardDelta: 3 },
        { text: { en: 'Press found the update incremental; markets remained steady.', vi: 'Báo chí đánh giá bản nâng cấp ở mức vừa phải; thị trường đi ngang.' }, popDelta: 2, valMult: 1.0, boardDelta: 0 },
        { text: { en: 'A live hardware demo glitched on stage, sparking viral mockery and a -9% share drop.', vi: 'Bản thử nghiệm gặp lỗi ngay trên sân khấu trực tiếp, khiến cổ phiếu giảm -9%.' }, popDelta: -7, valMult: 0.91, boardDelta: -6 },
      ],
    },
    financial_interview: {
      icon: 'ceoInterview',
      title: { en: 'Financial TV & Podcast Interview', vi: 'Phỏng vấn Truyền thông & Kinh tế' },
      outcomes: [
        { text: { en: 'Your poised vision captivated retail and institutional investors alike (+10% shares)!', vi: 'Tầm nhìn sắc sảo của bạn thuyết phục cả nhà đầu tư cá nhân lẫn tổ chức (+10% cổ phiếu)!' }, popDelta: 10, valMult: 1.1, boardDelta: 5 },
        { text: { en: 'Clear quarterly commentary calmed market volatility and raised executive credibility.', vi: 'Bình luận tài chính minh bạch giúp ổn định thị trường và nâng cao uy tín điều hành.' }, popDelta: 6, valMult: 1.05, boardDelta: 4 },
        { text: { en: 'Long-form podcast appearance broadened your personal following.', vi: 'Buổi trò chuyện podcast chuyên sâu giúp mở rộng lượng công chúng theo dõi.' }, popDelta: 5, valMult: 1.02, boardDelta: 2 },
        { text: { en: 'Tough anchor questioning kept sentiment neutral.', vi: 'Những câu hỏi hóc búa từ người dẫn chương trình giữ tâm lý thị trường ở mức trung tính.' }, popDelta: 1, valMult: 1.0, boardDelta: 0 },
        { text: { en: 'An off-the-cuff remark sparked a consumer boycott and regulatory fine (-8% shares).', vi: 'Một phát ngôn thiếu kiểm soát dẫn đến làn sóng tẩy chay và án phạt quản lý (-8% cổ phiếu).' }, popDelta: -10, valMult: 0.92, boardDelta: -8, cashDeltaUsd: -250_000 },
      ],
    },
    publish_manifesto: {
      icon: 'ceoManifesto',
      title: { en: 'Publish Business Best-Seller / Tech Manifesto', vi: 'Xuất bản Sách Kinh doanh' },
      outcomes: [
        { text: { en: 'Your management manifesto topped global business charts with strong royalties!', vi: 'Cuốn sách quản trị của bạn đứng đầu bảng xếp hạng sách kinh doanh toàn cầu!' }, popDelta: 11, valMult: 1.06, boardDelta: 5, cashDeltaUsd: 350_000, royaltyGainUsd: 55_000 },
        { text: { en: 'Business schools adopted your case studies as required reading.', vi: 'Nhiều trường kinh doanh đưa cuốn sách của bạn vào danh mục tài liệu tham khảo.' }, popDelta: 8, valMult: 1.04, boardDelta: 4, cashDeltaUsd: 180_000, royaltyGainUsd: 30_000 },
        { text: { en: 'Readers appreciated your disciplined capital allocation principles.', vi: 'Độc giả đánh giá cao các nguyên tắc phân bổ vốn kỷ luật của bạn.' }, popDelta: 6, valMult: 1.02, boardDelta: 3, cashDeltaUsd: 90_000, royaltyGainUsd: 18_000 },
        { text: { en: 'The book sold respectably among industry peers.', vi: 'Cuốn sách đạt doanh số khả quan trong cộng đồng doanh nhân.' }, popDelta: 3, valMult: 1.01, boardDelta: 1, cashDeltaUsd: 35_000, royaltyGainUsd: 8_000 },
        { text: { en: 'Critics called the manifesto overly self-promotional, muting reception.', vi: 'Giới phê bình cho rằng cuốn sách hơi thiên về tự quảng bá.' }, popDelta: -2, valMult: 0.99, boardDelta: -1, cashDeltaUsd: 10_000 },
      ],
    },
    billionaire_summit: {
      icon: 'billionaireSummit',
      title: { en: 'Tech Titan / Billionaire Philanthropy Summit', vi: 'Hội nghị Thượng đỉnh Tỷ phú' },
      outcomes: [
        { text: { en: 'Co-chaired the Global Summit alongside Heads of State and sovereign funds (+12% valuation)!', vi: 'Đồng chủ trì Hội nghị Thượng đỉnh cùng các Nguyên thủ và quỹ đầu tư quốc gia (+12% định giá)!' }, popDelta: 14, valMult: 1.12, boardDelta: 8 },
        { text: { en: 'Announced a clean-energy alliance with top global industrialists.', vi: 'Công bố liên minh năng lượng sạch cùng các tập đoàn công nghiệp hàng đầu.' }, popDelta: 10, valMult: 1.07, boardDelta: 6 },
        { text: { en: 'Forged strategic introductions with senior policymakers and financiers.', vi: 'Mở rộng kết nối chiến lược với giới hoạch định chính sách và tài chính toàn cầu.' }, popDelta: 7, valMult: 1.04, boardDelta: 4 },
        { text: { en: 'Closed-door panels strengthened your board’s confidence.', vi: 'Các phiên thảo luận kín củng cố vững chắc niềm tin từ Hội đồng Quản trị.' }, popDelta: 4, valMult: 1.02, boardDelta: 3 },
        { text: { en: 'Activists protested private jets outside the venue, slightly denting PR.', vi: 'Những người biểu tình phản đối chuyên cơ bên ngoài hội nghị khiến dư luận hơi trái chiều.' }, popDelta: -4, valMult: 0.98, boardDelta: -1 },
      ],
    },
  };

  const spec = tables[actionId];
  const out = spec.outcomes[Math.floor(rng() * spec.outcomes.length)] ?? spec.outcomes[0];
  const popBoostScale = curPop >= 75 && out.valMult > 1 ? 1 + (out.valMult - 1) * 1.25 : out.valMult;
  const nextVal = Math.max(10_000_000, Math.round(comp.valuation * popBoostScale));
  const nextSharePrice = Number(Math.max(1, (comp.stockPrice * popBoostScale)).toFixed(2));
  const prevSenior = life.seniorLife ?? {
    retiredAge: null,
    annualPensionUsd: 0,
    isMilitaryOfficerPension: false,
    freeStateMedical: false,
    nationalHonor: false,
    memoirProgress: 0,
    memoirPublished: false,
    annualBookRoyaltyUsd: 0,
    alimonyAnnualUsd: 0,
    alimonyYearsLeft: 0,
  };

  const next: LifeState = {
    ...life,
    cash: Math.max(0, life.cash + (out.cashDeltaUsd ?? 0)),
    actedThisYear: { ...life.actedThisYear, [key]: true },
    popularity: clampStat(curPop + out.popDelta),
    popularityActedThisYear: true,
    seniorLife: {
      ...prevSenior,
      annualBookRoyaltyUsd: prevSenior.annualBookRoyaltyUsd + (out.royaltyGainUsd ?? 0),
    },
    company: {
      ...comp,
      valuation: nextVal,
      stockPrice: nextSharePrice,
      boardApproval: clampStat(comp.boardApproval + out.boardDelta),
    },
    stats: {
      ...life.stats,
      smarts: clampStat(life.stats.smarts + (actionId === 'publish_manifesto' ? 3 : 0)),
    },
  };

  return {
    life: appendLog(next, out.text, out.popDelta >= 0 ? 'milestone' : 'negative', spec.icon, out.cashDeltaUsd),
    deltas: out.cashDeltaUsd ? [{ id: makeId('d'), stat: 'cash', delta: out.cashDeltaUsd }] : [],
    message: out.text,
    tone: out.popDelta >= 0 ? 'milestone' : 'negative',
    sound: out.popDelta >= 0 ? 'positive' : 'negative',
    icon: spec.icon,
    title: spec.title,
  };
}
