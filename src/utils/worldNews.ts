import { WORLD_CRISES } from '../data/expansionData';
import { COUNTRIES } from '../data/i18n';
import { DESTRUCTIBLE_CITIES } from '../data/mutant';
import type { LifeState, LocalizedText } from '../types';

export interface WorldNewsHeadline {
  id: string;
  tag: LocalizedText;
  text: LocalizedText;
  tone: 'neutral' | 'positive' | 'negative' | 'breaking';
}

export function buildWorldNewsHeadlines(life: LifeState | null): WorldNewsHeadline[] {
  if (!life) {
    return [
      {
        id: 'welcome_markets',
        tag: { en: 'GLOBAL', vi: 'TOÀN CẦU' },
        text: {
          en: 'Global markets open steady across Asia, Europe, and North America.',
          vi: 'Thị trường tài chính toàn cầu mở cửa ổn định tại châu Á, châu Âu và Bắc Mỹ.',
        },
        tone: 'neutral',
      },
    ];
  }

  const headlines: WorldNewsHeadline[] = [];
  const country = COUNTRIES.find((c) => c.code === life.countryCode) ?? COUNTRIES[0];

  // 1. Mutant World / City Destruction Breaking News
  if (life.isMutant && life.mutant && life.mutant.destroyedCities.length > 0) {
    const lastCityId = life.mutant.destroyedCities[life.mutant.destroyedCities.length - 1];
    const cityObj = DESTRUCTIBLE_CITIES.find((c) => c.id === lastCityId);
    const cityEn = cityObj ? cityObj.name.en : lastCityId;
    const cityVi = cityObj ? cityObj.name.vi : lastCityId;
    headlines.push({
      id: `city_razed_${lastCityId}`,
      tag: { en: 'ALERT', vi: 'KHẨN CẤP' },
      text: {
        en: `Global Emergency: ${cityEn} devastated by an Omega-class anomaly; UN raises Threat Level to ${life.mutant.threatLevel}%.`,
        vi: `Khẩn cấp Toàn cầu: ${cityVi} bị san phẳng bởi thực thể cấp Omega; LHQ nâng Mức đe dọa lên ${life.mutant.threatLevel}%.`,
      },
      tone: 'breaking',
    });
  }

  // 2. Active World Crisis
  if (life.worldCrisis && WORLD_CRISES[life.worldCrisis.id]) {
    const crisis = WORLD_CRISES[life.worldCrisis.id];
    headlines.push({
      id: `crisis_${life.worldCrisis.id}`,
      tag: { en: 'CRISIS', vi: 'KHỦNG HOẢNG' },
      text: {
        en: `${crisis.title.en}: Governments coordinate emergency response (${life.worldCrisis.yearsLeft} yrs remaining).`,
        vi: `${crisis.title.vi}: Các chính phủ phối hợp ứng phó khẩn cấp (còn ${life.worldCrisis.yearsLeft} năm).`,
      },
      tone: 'breaking',
    });
  }

  // 3. Declared War
  if (life.presidency?.activeWar) {
    const war = life.presidency.activeWar;
    headlines.push({
      id: `war_${war.enemyCode}`,
      tag: { en: 'WAR', vi: 'CHIẾN SỰ' },
      text: {
        en: `Armed conflict escalates between ${country.name.en} and ${war.enemyName.en} (Year ${war.yearsAtWar}).`,
        vi: `Xung đột vũ trang leo thang giữa ${country.name.vi} và ${war.enemyName.vi} (Năm thứ ${war.yearsAtWar}).`,
      },
      tone: 'breaking',
    });
  }

  // 4. Corporate Bankruptcy Breaking Headline & Company Headlines
  if (life.lastBankruptcy && life.age - life.lastBankruptcy.yearAge <= 3) {
    headlines.push({
      id: `bankruptcy_${life.lastBankruptcy.yearAge}`,
      tag: { en: 'BANKRUPTCY', vi: 'PHÁ SẢN' },
      text: {
        en: `Breaking Business News: ${life.lastBankruptcy.companyName.en} collapses into forced liquidation; former CEO ${life.name} faces personal debt garnishment and a 5-year corporate ban.`,
        vi: `Tin Nóng Kinh tế: ${life.lastBankruptcy.companyName.vi} tuyên bố phá sản và bị thanh lý tài sản; cựu CEO ${life.name} chịu án phạt nợ cá nhân và lệnh cấm kinh doanh 5 năm.`,
      },
      tone: 'breaking',
    });
  } else if (life.company?.isPublic) {
    const deltaPct =
      life.company.prevStockPrice > 0
        ? ((life.company.stockPrice - life.company.prevStockPrice) / life.company.prevStockPrice) * 100
        : 0;
    const sign = deltaPct >= 0 ? '+' : '';
    headlines.push({
      id: `ipo_${life.company.ticker}`,
      tag: { en: 'IPO', vi: 'CHỨNG KHOÁN' },
      text: {
        en: `${life.company.name.en} (${life.company.ticker}) trades on ${life.company.exchangeName} (${sign}${deltaPct.toFixed(1)}% YoY).`,
        vi: `${life.company.name.vi} (${life.company.ticker}) niêm yết trên sàn ${life.company.exchangeName} (${sign}${deltaPct.toFixed(1)}% năm).`,
      },
      tone: deltaPct >= 0 ? 'positive' : 'negative',
    });
  } else if (life.company) {
    headlines.push({
      id: `private_${life.company.id}`,
      tag: { en: 'BUSINESS', vi: 'KINH DOANH' },
      text: {
        en: `Private venture ${life.company.name.en} operates in ${life.company.sector.en} with ${life.company.employees} staff (Credibility ${Math.round(life.company.credibility ?? 55)}%).`,
        vi: `Doanh nghiệp ${life.company.name.vi} hoạt động trong ngành ${life.company.sector.vi} với ${life.company.employees} nhân sự (Tín nhiệm ${Math.round(life.company.credibility ?? 55)}%).`,
      },
      tone: (life.company.consecutiveLossYears ?? 0) >= 3 ? 'negative' : 'positive',
    });
  }

  // 5. Nepo / Audit / Corruption Scandal News
  if (
    (life.nepo && life.nepo.auditHeat >= 40) ||
    (life.uniformed && life.uniformed.inspectionHeat >= 45) ||
    (life.intelligence && life.intelligence.auditHeat >= 45)
  ) {
    headlines.push({
      id: 'audit_scandal',
      tag: { en: 'SCANDAL', vi: 'BÊ BỐI' },
      text: {
        en: `Anti-corruption inspectors launch sweeping public budget audits in ${country.name.en}.`,
        vi: `Thanh tra chống tham nhũng mở đợt kiểm toán ngân sách diện rộng tại ${country.name.vi}.`,
      },
      tone: 'negative',
    });
  }

  // 6. Megaproject Headlines
  if (life.softPower && life.softPower.megaprojects.length > 0) {
    headlines.push({
      id: `mega_${life.softPower.megaprojects.length}`,
      tag: { en: 'TECH', vi: 'CÔNG NGHỆ' },
      text: {
        en: `Private megaprojects reshape global infrastructure as ${life.softPower.megaprojects.length} landmark initiative(s) come online.`,
        vi: `Các siêu dự án tư nhân tái định hình hạ tầng toàn cầu với ${life.softPower.megaprojects.length} công trình mang tính biểu tượng.`,
      },
      tone: 'positive',
    });
  }

  // 7. Global Economic Cycle
  const cycle = life.marketCycle ?? 'sideways';
  if (cycle === 'bull') {
    headlines.push({
      id: 'macro_bull',
      tag: { en: 'MARKETS', vi: 'THỊ TRƯỜNG' },
      text: {
        en: `Global Bull Market rallies: Tech, equities, and real estate surge in ${country.name.en}.`,
        vi: `Thị trường toàn cầu tăng trưởng mạnh: Cổ phiếu, công nghệ và bất động sản bứt phá tại ${country.name.vi}.`,
      },
      tone: 'positive',
    });
  } else if (cycle === 'recession') {
    headlines.push({
      id: 'macro_recession',
      tag: { en: 'ECONOMY', vi: 'KINH TẾ' },
      text: {
        en: `Global Recession deepens: Property valuations dip 25% while central banks tighten liquidity.`,
        vi: `Suy thoái toàn cầu kéo dài: Giá bất động sản giảm 25%, các ngân hàng trung ương thắt chặt tín dụng.`,
      },
      tone: 'negative',
    });
  } else {
    headlines.push({
      id: 'macro_sideways',
      tag: { en: 'ECONOMY', vi: 'KINH TẾ' },
      text: {
        en: `${country.name.en} economy maintains steady growth; inflation and hiring remain balanced.`,
        vi: `Kinh tế ${country.name.vi} duy trì đà tăng trưởng ổn định; lạm phát và thị trường lao động cân bằng.`,
      },
      tone: 'neutral',
    });
  }

  // 8. Hall of Fame, World Martial Arts Champion, Fame & Influencer Headlines
  if ((life.martialArtsProfile?.worldTitlesWon ?? 0) >= 1) {
    headlines.push({
      id: `world_martial_champ_${life.martialArtsProfile?.worldTitlesWon ?? 1}`,
      tag: { en: 'MARTIAL ARTS', vi: 'VÕ THUẬT' },
      text: {
        en: `WORLD CHAMPION: ${life.name} conquers the Global Martial Arts Championship (${life.martialArtsProfile?.worldTitlesWon}x World Title) and commands worldwide acclaim!`,
        vi: `VÔ ĐỊCH THẾ GIỚI: ${life.name} đăng quang Giải Võ thuật Cấp Toàn cầu (${life.martialArtsProfile?.worldTitlesWon} lần Vô địch) và làm chấn động làng võ quốc tế!`,
      },
      tone: 'breaking',
    });
  }
  if (life.hallOfFame) {
    headlines.push({
      id: `hof_${life.hallOfFame.sportId}`,
      tag: { en: 'HALL OF FAME', vi: 'DANH VỌNG' },
      text: {
        en: `Sports Legend: ${life.name} officially inducted into the ${life.hallOfFame.sportName.en} Hall of Fame (${life.hallOfFame.championshipsWon} Titles, ${life.hallOfFame.mvpsWon} MVPs)!`,
        vi: `Huyền thoại Thể thao: ${life.name} chính thức được vinh danh tại Đại sảnh Danh vọng ${life.hallOfFame.sportName.vi} (${life.hallOfFame.championshipsWon} Chức vô địch, ${life.hallOfFame.mvpsWon} MVP)!`,
      },
      tone: 'positive',
    });
  }
  if (life.influencerUnlocked && life.socialMedia && life.socialMedia.totalFollowers >= 250_000) {
    headlines.push({
      id: 'influencer_buzz',
      tag: { en: 'CREATOR', vi: 'TRUYỀN THÔNG' },
      text: {
        en: `Digital Pulse: ${life.name} commands ${life.socialMedia.totalFollowers.toLocaleString('en-US')} total followers across social platforms.`,
        vi: `Sóng Truyền thông: ${life.name} sở hữu ${life.socialMedia.totalFollowers.toLocaleString('en-US')} người theo dõi trên các nền tảng mạng xã hội.`,
      },
      tone: 'positive',
    });
  }
  if (life.fame && life.fame.level >= 50) {
    headlines.push({
      id: 'fame_spotlight',
      tag: { en: 'CULTURE', vi: 'GIẢI TRÍ' },
      text: {
        en: `Spotlight: ${life.name} dominates international media headlines with ${life.fame.fans.toLocaleString('en-US')} fans.`,
        vi: `Tâm điểm: ${life.name} phủ sóng truyền thông quốc tế với ${life.fame.fans.toLocaleString('en-US')} người hâm mộ.`,
      },
      tone: 'positive',
    });
  }

  // 9. DEFCON High Alert
  if (life.presidency && (life.presidency.defconLevel ?? 5) <= 2) {
    headlines.push({
      id: `defcon_${life.presidency.defconLevel}`,
      tag: { en: 'DEFCON', vi: 'BÁO ĐỘNG' },
      text: {
        en: `STRATEGIC ALERT: ${country.name.en} raises Defense Readiness to DEFCON ${life.presidency.defconLevel}!`,
        vi: `CẢNH BÁO CHIẾN LƯỢC: ${country.name.vi} nâng mức sẵn sàng lên DEFCON ${life.presidency.defconLevel}!`,
      },
      tone: 'breaking',
    });
  }

  // 10. Viral Flagship Product Launch
  if (life.company?.launchedProducts && life.company.launchedProducts.length > 0) {
    const latest = life.company.launchedProducts[0];
    if (latest.reception === 'viral_hit') {
      headlines.push({
        id: `prod_${latest.id}`,
        tag: { en: 'TECH', vi: 'SẢN PHẨM' },
        text: {
          en: `Breakthrough Launch: ${life.company.name.en}'s "${latest.name}" sparks global demand surge (+${latest.revenueImpactPct}% revenue).`,
          vi: `Siêu phẩm bùng nổ: "${latest.name}" của ${life.company.name.vi} gây sốt toàn cầu (+${latest.revenueImpactPct}% doanh thu).`,
        },
        tone: 'positive',
      });
    }
  }

  return headlines;
}
