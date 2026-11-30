import type { LifeRibbonId, LifeState, LocalizedText } from '../types';

export interface RibbonMeta {
  id: LifeRibbonId;
  title: LocalizedText;
  description: LocalizedText;
  unlockHint: LocalizedText;
  badgeColor: string;
  accentHex: string;
}

export const RIBBON_ORDER: LifeRibbonId[] = [
  'cosmicArchitect',
  'benevolentCreator',
  'sovereignOfDread',
  'worldDestroyer',
  'corruptNepo',
  'syndicateBoss',
  'shadowDirector',
  'nationalHero',
  'philanthropist',
  'sciencePrize',
  'hallOfFame',
  'worldMartialChampion',
  'superstar',
  'immortal',
  'rich',
  'successful',
  'academic',
  'scandalous',
  'family',
  'unlucky',
  'mediocre',
];

export const RIBBONS: Record<LifeRibbonId, RibbonMeta> = {
  cosmicArchitect: {
    id: 'cosmicArchitect',
    title: { en: 'Cosmic Architect', vi: 'Kiến Trúc Sư Vũ Trụ' },
    description: {
      en: 'Constructed all three Cosmic Megastructures and repelled Outer Void Leviathans across millennia.',
      vi: 'Hoàn thiện cả ba Siêu Công Trình Vũ Trụ và đẩy lùi các Quái Thú Hư Không xuyên suốt hàng thiên niên kỷ.',
    },
    unlockHint: {
      en: 'Ascend as New God of the World, build all 3 Cosmic Megastructures, and defeat at least 1 Outer Void Leviathan.',
      vi: 'Thăng hoa thành Tân Thần Thế Giới, xây đủ 3 Siêu Công Trình Vũ Trụ và đánh bại ít nhất 1 Quái Thú Hư Không.',
    },
    badgeColor: 'bg-indigo-950 text-amber-200 border-amber-400',
    accentHex: '#6366F1',
  },
  benevolentCreator: {
    id: 'benevolentCreator',
    title: { en: 'Benevolent Creator', vi: 'Đấng Sáng Thế Nhân Từ' },
    description: {
      en: 'Guided a reborn humanity from ash to an Interstellar Divine Empire through devotion and miracles.',
      vi: 'Dẫn dắt nhân loại tái sinh từ tro tàn lên Đế Chế Thần Thánh Liên Sao bằng đức tin và phép màu.',
    },
    unlockHint: {
      en: 'Ascend as New God, reach the Interstellar Divine Empire era with 80%+ Faith, and enter Eternal Slumber.',
      vi: 'Thăng hoa thành Tân Thần, đưa văn minh lên kỷ nguyên Liên Sao với Đức Tin >= 80% rồi bước vào Giấc Ngủ Vĩnh Hằng.',
    },
    badgeColor: 'bg-amber-950 text-amber-100 border-amber-300',
    accentHex: '#F59E0B',
  },
  sovereignOfDread: {
    id: 'sovereignOfDread',
    title: { en: 'Sovereign of Dread', vi: 'Chúa Tể Nỗi Sợ' },
    description: {
      en: 'Ruled mortal realms for centuries through absolute fear, tribute, and cataclysmic judgment.',
      vi: 'Thống trị các cõi phàm trần suốt nhiều thế kỷ bằng nỗi sợ tuyệt đối, cống nạp và thiên tai trừng phạt.',
    },
    unlockHint: {
      en: 'Ascend as New God, reign across centuries with 80%+ Dread and frequent cataclysms, then enter Eternal Slumber.',
      vi: 'Thăng hoa thành Tân Thần, trị vì nhiều thế kỷ với Nỗi Sợ >= 80% cùng nhiều thiên tai rồi bước vào Giấc Ngủ Vĩnh Hằng.',
    },
    badgeColor: 'bg-zinc-950 text-rose-200 border-rose-500',
    accentHex: '#BE123C',
  },
  worldDestroyer: {
    id: 'worldDestroyer',
    title: { en: 'Apex World Ender', vi: 'Kẻ Diệt Thế' },
    description: {
      en: 'Surpassed the 8.4 billion Power threshold, shattered humanity’s armies, and ended civilization.',
      vi: 'Vượt qua ngưỡng Sức mạnh 8,4 tỷ, nghiền nát mọi liên quân và đặt dấu chấm hết cho nhân loại.',
    },
    unlockHint: {
      en: 'Unlock Mutant Mode, exceed 8.4 billion Power, and trigger Destroy Humanity.',
      vi: 'Mở Chế độ Dị nhân, vượt 8,4 tỷ Sức mạnh và kích hoạt Hủy diệt Nhân loại.',
    },
    badgeColor: 'bg-rose-950 text-rose-100 border-rose-500',
    accentHex: '#9F1239',
  },
  corruptNepo: {
    id: 'corruptNepo',
    title: { en: 'Corrupt Nepo Tycoon', vi: 'Tài phiệt COCC' },
    description: {
      en: 'Built an empire on parental political clout and siphoned public tax billions.',
      vi: 'Dựng nên đế chế khổng lồ nhờ thế lực gia đình và rút ruột tiền thuế dân.',
    },
    unlockHint: {
      en: 'Start as a Nepo Baby and siphon $5M+ USD from tax budgets (or $500K+ with $5M+ Net Worth).',
      vi: 'Chơi Con ông cháu cha và rút ruột $5M+ USD ngân sách (hoặc $500K+ với tài sản $5M+).',
    },
    badgeColor: 'bg-amber-950 text-amber-200 border-amber-500',
    accentHex: '#B45309',
  },
  syndicateBoss: {
    id: 'syndicateBoss',
    title: { en: 'Syndicate Godfather', vi: 'Ông Trùm Thế Giới Ngầm' },
    description: {
      en: 'Ruled the criminal underworld and laundered vast fortunes without falling.',
      vi: 'Thống trị thế giới ngầm và rửa sạch khối tài sản khổng lồ.',
    },
    unlockHint: {
      en: 'Join the Crime Syndicate and climb to Underboss or Syndicate Boss (Rank 4+).',
      vi: 'Gia nhập Băng đảng Ngầm và leo lên cấp Phó Trùm hoặc Ông Trùm (Cấp 4+).',
    },
    badgeColor: 'bg-zinc-900 text-zinc-100 border-zinc-500',
    accentHex: '#27272A',
  },
  shadowDirector: {
    id: 'shadowDirector',
    title: { en: 'Shadow Director', vi: 'Tổng Cục trưởng Bóng tối' },
    description: {
      en: 'Commanded the National Intelligence & Anomaly Containment Agency from behind the curtain.',
      vi: 'Điều hành Cục Tình báo & Kiểm soát Dị nhân ở vị trí cao nhất trong bóng tối.',
    },
    unlockHint: {
      en: 'Join the Secret Intelligence Agency and rise all the way to Agency Director.',
      vi: 'Gia nhập Cơ quan Tình báo Mật và thăng chức lên cấp Tổng Cục trưởng.',
    },
    badgeColor: 'bg-slate-900 text-cyan-200 border-cyan-500',
    accentHex: '#0E7490',
  },
  nationalHero: {
    id: 'nationalHero',
    title: { en: 'National Hero', vi: 'Anh Hùng Dân Tộc' },
    description: {
      en: 'Donated billions to rebuild education, medicine, and disaster relief with spotless integrity.',
      vi: 'Hiến tặng hàng tỷ đô cho y tế, học bổng và cứu trợ thiên tai với uy tín vẹn toàn.',
    },
    unlockHint: {
      en: 'Donate $500M+ USD to philanthropic causes while keeping Karma at 80+.',
      vi: 'Quyên góp từ thiện từ $500M+ USD và giữ chỉ số Nghiệp tối thiểu 80.',
    },
    badgeColor: 'bg-sky-100 text-sky-900 border-sky-400',
    accentHex: '#0284C7',
  },
  philanthropist: {
    id: 'philanthropist',
    title: { en: 'Philanthropist', vi: 'Nhà Từ Thiện Lớn' },
    description: {
      en: 'Established a lasting private foundation transforming lives across generations.',
      vi: 'Sáng lập quỹ thiện nguyện lớn góp phần thay đổi cuộc sống của nhiều thế hệ.',
    },
    unlockHint: {
      en: 'Donate at least $25M USD through Philanthropy in Assets & Influence.',
      vi: 'Quyên góp ít nhất $25M USD qua mục Từ thiện trong Tài sản & Tầm ảnh hưởng.',
    },
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-400',
    accentHex: '#10B981',
  },
  sciencePrize: {
    id: 'sciencePrize',
    title: { en: 'Science Laureate', vi: 'Giải thưởng Khoa học Quốc tế' },
    description: {
      en: 'Published groundbreaking peer-reviewed research and patents recognized by the global scientific academy.',
      vi: 'Công bố các công trình nghiên cứu đột phá và bằng sáng chế được cộng đồng khoa học toàn cầu vinh danh.',
    },
    unlockHint: {
      en: 'Earn a PhD or conduct academic research, publish papers/patents, and reach 75+ Academic Prestige.',
      vi: 'Nghiên cứu khoa học, công bố bài báo hoặc bằng sáng chế và đạt Uy tín Khoa học từ 75+.',
    },
    badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-400',
    accentHex: '#4F46E5',
  },
  hallOfFame: {
    id: 'hallOfFame',
    title: { en: 'Hall of Fame Legend', vi: 'Huyền thoại Đại sảnh Danh vọng' },
    description: {
      en: 'Immortalized in the Pro Sports Hall of Fame with championships, MVP honors, and unblemished integrity.',
      vi: 'Được vinh danh tại Đại sảnh Danh vọng Thể thao Chuyên nghiệp với các chức vô địch, danh hiệu MVP và sự nghiệp trong sạch.',
    },
    unlockHint: {
      en: 'Reach 80%+ Greatness with Championships/MVPs and a clean PED record, then retire into the Hall of Fame.',
      vi: 'Đạt Vĩ đại >= 80% cùng chức vô địch/MVP và hồ sơ không doping, sau đó giải nghệ vào Đại sảnh Danh vọng.',
    },
    badgeColor: 'bg-amber-950 text-amber-200 border-amber-400',
    accentHex: '#D97706',
  },
  superstar: {
    id: 'superstar',
    title: { en: 'Global Superstar', vi: 'Siêu Sao Toàn Cầu' },
    description: {
      en: 'Commanded stadiums, hit charts, and millions of devoted fans worldwide.',
      vi: 'Chinh phục khán đài toàn cầu, bảng xếp hạng và hàng triệu người hâm mộ.',
    },
    unlockHint: {
      en: 'Reach 75+ Fame or experience 2+ viral moments in your lifetime.',
      vi: 'Đạt 75+ Danh tiếng hoặc tạo ra từ 2 khoảnh khắc gây bão mạng trở lên.',
    },
    badgeColor: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300',
    accentHex: '#C026D3',
  },
  immortal: {
    id: 'immortal',
    title: { en: 'Longevity Pioneer', vi: 'Huyền Thoại Trường Thọ' },
    description: {
      en: 'Defied biological aging past 120 through billionaire cellular science.',
      vi: 'Vượt qua giới hạn sinh học trên 120 tuổi nhờ công nghệ trường thọ tỷ phú.',
    },
    unlockHint: {
      en: 'Use billionaire longevity therapies to live to Age 120 or beyond.',
      vi: 'Sử dụng liệu pháp trường thọ để sống tới 120 tuổi trở lên.',
    },
    badgeColor: 'bg-cyan-100 text-cyan-900 border-cyan-300',
    accentHex: '#0891B2',
  },
  rich: {
    id: 'rich',
    title: { en: 'Tycoon', vi: 'Tài phiệt' },
    description: {
      en: 'Amassed extraordinary wealth and lasting financial power.',
      vi: 'Gây dựng khối tài sản khổng lồ và vị thế tài chính vững chắc.',
    },
    unlockHint: {
      en: 'Finish life with at least $1,000,000 USD in Net Worth.',
      vi: 'Kết thúc cuộc đời với Giá trị tài sản ròng tối thiểu $1,000,000 USD.',
    },
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    accentHex: '#D97706',
  },
  successful: {
    id: 'successful',
    title: { en: 'Successful', vi: 'Thành đạt' },
    description: {
      en: 'Climbed the career ladder with distinction and prosperity.',
      vi: 'Thăng tiến rực rỡ trên con đường sự nghiệp và sống sung túc.',
    },
    unlockHint: {
      en: 'Earn a $110K+ annual salary or build $250K+ Net Worth with 55+ Happiness.',
      vi: 'Đạt mức lương $110K+/năm hoặc tài sản $250K+ cùng Hạnh phúc từ 55%.',
    },
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    accentHex: '#059669',
  },
  academic: {
    id: 'academic',
    title: { en: 'Scholar', vi: 'Học giả' },
    description: {
      en: 'Dedicated a lifetime to intellect, education, and wisdom.',
      vi: 'Cống hiến trọn đời cho tri thức, học thuật và sự minh triết.',
    },
    unlockHint: {
      en: 'Graduate from university and maintain 80+ Smarts.',
      vi: 'Tốt nghiệp đại học và duy trì chỉ số Trí tuệ từ 80 trở lên.',
    },
    badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
    accentHex: '#2563EB',
  },
  scandalous: {
    id: 'scandalous',
    title: { en: 'Scandalous', vi: 'Tai tiếng' },
    description: {
      en: 'Walked the razor edge of law, risk, and notoriety.',
      vi: 'Sống bên ranh giới pháp luật với những phi vụ đầy sóng gió.',
    },
    unlockHint: {
      en: 'Commit 2+ crimes or spend at least 2 total years behind bars.',
      vi: 'Thực hiện từ 2 hành vi phạm pháp hoặc ngồi tù tổng cộng từ 2 năm trở lên.',
    },
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
    accentHex: '#E11D48',
  },
  family: {
    id: 'family',
    title: { en: 'Devoted', vi: 'Gia đình' },
    description: {
      en: 'Built deep bonds and cherished generations of loved ones.',
      vi: 'Gìn giữ mái ấm yêu thương và những mối gắn kết bền chặt.',
    },
    unlockHint: {
      en: 'Raise at least 1 child and keep 2+ living family members at 70+ relationship.',
      vi: 'Có ít nhất 1 người con và giữ 2+ người thân đạt mức gắn kết từ 70% trở lên.',
    },
    badgeColor: 'bg-pink-100 text-pink-900 border-pink-300',
    accentHex: '#DB2777',
  },
  unlucky: {
    id: 'unlucky',
    title: { en: 'Unlucky', vi: 'Lận đận' },
    description: {
      en: 'Faced relentless twists of fate before an early farewell.',
      vi: 'Đối mặt với quá nhiều biến cố bất ngờ trước khi kịp an yên.',
    },
    unlockHint: {
      en: 'Pass away before reaching Age 38 without triggering a rarer ending.',
      vi: 'Qua đời trước năm 38 tuổi mà không kích hoạt danh hiệu đặc biệt hơn.',
    },
    badgeColor: 'bg-slate-200 text-slate-800 border-slate-300',
    accentHex: '#475569',
  },
  worldMartialChampion: {
    id: 'worldMartialChampion',
    title: { en: 'World Martial Arts Champion', vi: 'Nhà Vô địch Võ thuật Thế giới' },
    description: {
      en: 'Conquered the Global Martial Arts Championship through decades of discipline and mastery.',
      vi: 'Chinh phục Giải Võ thuật Cấp Toàn cầu bằng hàng thập kỷ khổ luyện và bản lĩnh thượng thừa.',
    },
    unlockHint: {
      en: 'Climb from Town through Province and National tiers to win the Global Martial Arts Championship.',
      vi: 'Vượt qua Cấp Thị trấn, Cấp Tỉnh, Cấp Quốc gia để vô địch Giải Võ thuật Cấp Toàn cầu.',
    },
    badgeColor: 'bg-amber-100 text-amber-950 border-amber-400',
    accentHex: '#D97706',
  },
  mediocre: {
    id: 'mediocre',
    title: { en: 'Quiet Life', vi: 'Bình dị' },
    description: {
      en: 'Lived an unhurried, ordinary life free of grand chaos.',
      vi: 'Sống một cuộc đời giản dị, bình lặng giữa dòng đời hối hả.',
    },
    unlockHint: {
      en: 'Complete a modest, peaceful life without triggering other special ribbons.',
      vi: 'Hoàn thành một cuộc đời bình dị mà không kích hoạt các danh hiệu đặc biệt khác.',
    },
    badgeColor: 'bg-teal-100 text-teal-900 border-teal-300',
    accentHex: '#0D9488',
  },
};

export function computeNetWorth(life: LifeState): number {
  const assetTotal = life.assets.reduce((sum, a) => sum + a.currentValue, 0);
  const investTotal = life.investments.reduce((sum, inv) => sum + inv.balance, 0);
  const equityTotal =
    life.company && life.company.isPublic
      ? Math.round(life.company.stockPrice * life.company.totalShares * life.company.ceoOwnershipPct)
      : 0;
  const brandTotal = life.fame?.hasBrand ? life.fame.brandValuationUsd : 0;
  const megaMap: Record<string, number> = {
    fusion_reactor: 5_000_000_000,
    orbital_colony: 15_000_000_000,
    sovereign_ai: 100_000_000_000,
  };
  const megaTotal = (life.softPower?.megaprojects ?? []).reduce(
    (sum, id) => sum + (megaMap[id] ?? 0),
    0
  );
  const blackMarketArtTotal = (life.blackMarket?.ownedMasterpieces ?? []).reduce(
    (sum, item) => sum + item.currentValueUsd,
    0
  );
  return Math.round(
    life.cash +
      assetTotal +
      investTotal +
      equityTotal +
      brandTotal +
      megaTotal +
      blackMarketArtTotal -
      life.education.studentLoan -
      (life.bankruptcyDebtUsd ?? 0) -
      (life.totalPersonalDebt ?? 0)
  );
}

export function determineLifeRibbon(life: LifeState): LifeRibbonId {
  if (life.godhood && (life.godhood.active || life.godhood.slumberConcluded)) {
    const g = life.godhood;
    if (g.megastructures.length >= 3 && g.leviathansDefeated >= 1) {
      return 'cosmicArchitect';
    }
    if (g.era === 'interstellar_empire' && g.faith >= 80) {
      return 'benevolentCreator';
    }
    if (g.yearsAsGod >= 200 && g.dread >= 80 && g.cataclysmsUnleashed >= 3) {
      return 'sovereignOfDread';
    }
  }
  if (life.worldDestroyed) {
    return 'worldDestroyer';
  }
  const netWorth = computeNetWorth(life);
  if (
    life.nepo?.isNepoBaby &&
    (life.nepo.totalSiphonedUsd >= 5_000_000 ||
      (life.nepo.totalSiphonedUsd >= 500_000 && netWorth >= 5_000_000))
  ) {
    return 'corruptNepo';
  }
  if (life.intelligence && life.intelligence.rankIndex >= 3) {
    return 'shadowDirector';
  }
  if ((life.softPower?.totalDonatedUsd ?? 0) >= 500_000_000 && life.karma >= 80) {
    return 'nationalHero';
  }
  if ((life.softPower?.totalDonatedUsd ?? 0) >= 25_000_000) {
    return 'philanthropist';
  }
  if (life.syndicate && life.syndicate.rankIndex >= 3) {
    return 'syndicateBoss';
  }
  if (life.education.sciencePrizeWon || ((life.education.academicPrestige ?? 0) >= 75 && ((life.education.publicationsCount ?? 0) >= 3 || (life.education.patentsCount ?? 0) >= 1))) {
    return 'sciencePrize';
  }
  if (life.age >= 120) {
    return 'immortal';
  }
  if (life.hallOfFame) {
    return 'hallOfFame';
  }
  if ((life.martialArtsProfile?.worldTitlesWon ?? 0) >= 1) {
    return 'worldMartialChampion';
  }
  if ((life.fame?.level ?? 0) >= 75 || life.viralMoments >= 2) {
    return 'superstar';
  }
  const childrenCount = life.relationships.filter((r) => r.role === 'child').length;
  const closeFamily = life.relationships.filter(
    (r) => r.alive && r.relationship >= 70
  ).length;

  if (life.crimesCommitted >= 2 || life.totalPrisonYears >= 2) {
    return 'scandalous';
  }
  if (netWorth >= 1_000_000) {
    return 'rich';
  }
  if (life.age < 38) {
    return 'unlucky';
  }
  if (life.peakSalary >= 110_000 || (netWorth >= 250_000 && life.stats.happiness >= 55)) {
    return 'successful';
  }
  if (life.education.hasDegree && life.stats.smarts >= 80) {
    return 'academic';
  }
  if (childrenCount >= 1 && closeFamily >= 2) {
    return 'family';
  }
  return 'mediocre';
}
