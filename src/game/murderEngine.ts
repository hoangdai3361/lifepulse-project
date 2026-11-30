import {
  getCountryRetirementSpec,
  MURDER_METHODS,
  type MurderMethodId,
} from '../data/romanceRetirement';
import { createPendingTrial } from './expansionEngine';
import type {
  ActionIconName,
  FloatingStatPill,
  LifeState,
  LocalizedText,
  LogEntry,
  Person,
} from '../types';
import { clampStat, makeId } from '../utils/format';

export interface MurderActionResult {
  life: LifeState;
  deltas: FloatingStatPill[];
  message: LocalizedText;
  tone: LogEntry['tone'];
  sound: 'click' | 'positive' | 'negative' | 'age' | 'death';
  icon: ActionIconName;
  title: LocalizedText;
  succeeded: boolean;
  arrested: boolean;
}

export function getHitmanFeeUsd(target?: Person | null): number {
  if (!target) return 15_000;
  const wealth = Math.max(0, target.netWorth ?? 0);
  const income = Math.max(0, target.annualIncome ?? 0);
  if (target.officialTitle || wealth >= 5_000_000 || income >= 350_000) return 250_000;
  if (wealth >= 1_000_000 || income >= 150_000) return 95_000;
  if (wealth >= 200_000 || income >= 60_000) return 35_000;
  return 10_000;
}

export function getMurderMethodCostUsd(method: MurderMethodId, target?: Person | null): number {
  if (method === 'hitman') return getHitmanFeeUsd(target);
  const spec = MURDER_METHODS.find((m) => m.id === method) ?? MURDER_METHODS[0];
  return spec.baseCostUsd;
}

function appendMurderLog(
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

function computeSuccessProbability(life: LifeState, method: MurderMethodId): number {
  const spec = MURDER_METHODS.find((m) => m.id === method) ?? MURDER_METHODS[0];
  let chance = spec.baseSuccessChance;
  if (method === 'poison' || method === 'staged_accident') {
    chance += (life.stats.smarts - 50) * 0.004;
  } else if (method === 'ambush') {
    const belt = life.martialArts?.beltIndex ?? 0;
    chance += belt * 0.06 + (life.stats.health - 50) * 0.002;
  }
  if (life.isMutant && life.mutant) {
    chance += Math.min(0.28, Math.log10(Math.max(100, life.mutant.power)) * 0.03);
  }
  return Math.max(0.18, Math.min(0.88, chance));
}

function buildMurderTrial(
  life: LifeState,
  attempted: boolean,
  targetLabel: LocalizedText
) {
  const chargeTitle: LocalizedText = attempted
    ? { en: 'Attempted First-Degree Murder', vi: 'Tội danh Mưu sát Không thành' }
    : { en: 'First-Degree Homicide', vi: 'Tội danh Cố ý Giết người' };
  const chargeSummary: LocalizedText = attempted
    ? {
        en: `Arrested at the scene for attempting to murder ${targetLabel.en}. Violent felony—ineligible for expungement.`,
        vi: `Bị bắt giữ vì hành vi mưu sát ${targetLabel.vi}. Trọng tội bạo lực—không đủ điều kiện xóa án tích.`,
      }
    : {
        en: `Prosecuted for the unlawful killing of ${targetLabel.en}. Severe violent felony—ineligible for expungement.`,
        vi: `Bị truy tố về hành vi cố ý giết hại ${targetLabel.vi}. Trọng tội đặc biệt nghiêm trọng—không thể xóa án tích.`,
      };
  return createPendingTrial(chargeTitle, chargeSummary, {
    severity: 'severe',
    violent: true,
    basePrisonYears: attempted ? 12 : 22,
    fineUsd: Math.max(25_000, Math.round(life.cash * 0.15)),
    source: 'crime',
  });
}

export function attemptMurderNpc(
  life: LifeState,
  targetId: string,
  method: MurderMethodId,
  rng = Math.random
): MurderActionResult {
  const spec = MURDER_METHODS.find((m) => m.id === method) ?? MURDER_METHODS[0];
  const title: LocalizedText = { en: 'Assassination Attempt', vi: 'Ám sát / Mưu sát' };
  const target = life.relationships.find((p) => p.id === targetId && p.alive);
  if (!target) {
    return {
      life,
      deltas: [],
      message: { en: 'Target not found or already deceased.', vi: 'Mục tiêu không tồn tại hoặc đã qua đời.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title,
      succeeded: false,
      arrested: false,
    };
  }
  if (life.age < 16) {
    return {
      life,
      deltas: [],
      message: { en: 'This crime is unavailable under age 16.', vi: 'Hành vi này không khả dụng dưới 16 tuổi.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title,
      succeeded: false,
      arrested: false,
    };
  }
  if (life.prisonYearsLeft > 0) {
    return {
      life,
      deltas: [],
      message: { en: 'Unavailable while incarcerated.', vi: 'Không thể thực hiện khi đang thụ án tù.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title,
      succeeded: false,
      arrested: false,
    };
  }

  const cost = getMurderMethodCostUsd(method, target);
  if (life.cash < cost) {
    return {
      life,
      deltas: [],
      message: {
        en: 'Insufficient cash to fund this execution method.',
        vi: 'Không đủ tiền mặt để chi trả cho phương thức này.',
      },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title,
      succeeded: false,
      arrested: false,
    };
  }

  const baseLife: LifeState = {
    ...life,
    cash: life.cash - cost,
    crimesCommitted: life.crimesCommitted + 1,
    criminalRecord: 'violent',
  };

  // Hitman undercover / betrayal sting check (~16%)
  const hitmanSting = method === 'hitman' && rng() < 0.16;
  const successProb = computeSuccessProbability(life, method);
  const succeeded = !hitmanSting && rng() < successProb;

  if (succeeded) {
    const karmaLoss = 45 + Math.floor(rng() * 16); // -45 to -60
    let seizedCashUsd = 0;
    let seizureNoteEn = '';
    let seizureNoteVi = '';
    let triggeredAuditArrest = false;

    const isParent = target.role === 'mother' || target.role === 'father';
    const isSpouse = target.role === 'spouse';
    const isChild = target.role === 'child';

    if (isParent) {
      const livingSiblings = life.relationships.filter((p) => p.role === 'sibling' && p.alive).length;
      const heirShare = 1 / (livingSiblings + 1);
      const estateSpec = getCountryRetirementSpec(life.countryCode);
      const rawWorth = Math.max(5_000, target.netWorth ?? 50_000);
      const taxable = Math.max(0, rawWorth - estateSpec.estateTaxExemptionUsd);
      const afterTax = rawWorth - Math.round(taxable * estateSpec.estateTaxRate);
      seizedCashUsd = Math.max(1_000, Math.round(afterTax * heirShare));
      seizureNoteEn = `Inherited their estate share immediately.`;
      seizureNoteVi = `Thừa kế ngay phần tài sản ròng để lại.`;
    } else if (isSpouse) {
      seizedCashUsd = Math.max(5_000, Math.round((target.netWorth ?? 25_000) + (target.annualIncome ?? 0) * 0.5));
      seizureNoteEn = `Transferred your late spouse’s personal net worth and joint savings into your account.`;
      seizureNoteVi = `Chuyển toàn bộ tài sản cá nhân và tiền tiết kiệm chung của vợ/chồng vào tài khoản của bạn.`;
      // Elevated police audit if low relationship or massive sudden wealth transfer
      const auditRisk = (target.relationship < 40 ? 0.28 : 0.08) + (seizedCashUsd >= 250_000 ? 0.12 : 0);
      if (rng() < auditRisk) {
        triggeredAuditArrest = true;
      }
    } else if (isChild) {
      seizedCashUsd = Math.max(0, target.trustFundUsd ?? 0);
      seizureNoteEn =
        seizedCashUsd > 0
          ? `Reclaimed trust funds held in ${target.name}’s name and removed them from estate division.`
          : `Removed ${target.name} from future estate division.`;
      seizureNoteVi =
        seizedCashUsd > 0
          ? `Thu hồi toàn bộ quỹ tín thác đứng tên ${target.name} và loại khỏi danh sách chia thừa kế.`
          : `Loại ${target.name} khỏi danh sách phân chia thừa kế sau này.`;
    } else {
      // Friend, coworker, acquaintance, rival
      seizedCashUsd = Math.min(
        50_000,
        Math.max(500, Math.round(1_200 + (target.netWorth ?? 12_000) * 0.12 + rng() * 6_500))
      );
      seizureNoteEn = `Looted immediate cash and valuables from the scene.`;
      seizureNoteVi = `Chiếm đoạt tiền mặt và tài sản có giá trị ngay tại hiện trường.`;
    }

    const updatedRels = baseLife.relationships.map((p) => {
      if (p.id === targetId) return { ...p, alive: false, relationship: 0 };
      if (isParent || isSpouse || isChild) {
        return { ...p, relationship: clampStat(p.relationship - 10) };
      }
      return p;
    });

    const nextPop =
      typeof baseLife.popularity === 'number' && triggeredAuditArrest
        ? clampStat(baseLife.popularity - 35)
        : baseLife.popularity;

    let next: LifeState = {
      ...baseLife,
      cash: baseLife.cash + seizedCashUsd,
      karma: clampStat(baseLife.karma - karmaLoss),
      popularity: nextPop,
      relationships: updatedRels,
      ...(triggeredAuditArrest
        ? {
            pendingTrial: buildMurderTrial(baseLife, false, {
              en: target.name,
              vi: target.name,
            }),
          }
        : {}),
    };

    const msg: LocalizedText = triggeredAuditArrest
      ? {
          en: `Eliminated ${target.name} via ${spec.name.en} and seized their assets, but a sudden wealth audit exposed your crime—police arrested you for trial!`,
          vi: `Đã ra tay với ${target.name} bằng ${spec.name.vi} và chiếm đoạt tài sản, nhưng cuộc điều tra dòng tiền bất thường đã phanh phui—cảnh sát lập tức bắt giữ bạn ra tòa!`,
        }
      : {
          en: `Eliminated ${target.name} via ${spec.name.en}. ${seizureNoteEn}`,
          vi: `Đã thực hiện thành công vụ ám sát ${target.name} bằng ${spec.name.vi}. ${seizureNoteVi}`,
        };

    next = appendMurderLog(next, msg, 'crime', spec.icon, seizedCashUsd - cost);

    return {
      life: next,
      deltas: [
        ...(seizedCashUsd - cost !== 0
          ? [{ id: makeId('d'), stat: 'cash' as const, delta: seizedCashUsd - cost }]
          : []),
      ],
      message: msg,
      tone: 'crime',
      sound: triggeredAuditArrest ? 'negative' : 'click',
      icon: spec.icon,
      title,
      succeeded: true,
      arrested: triggeredAuditArrest,
    };
  }

  // FAILED / CAUGHT ATTEMPT:
  // 1. Immediate 0% Relationship Drop + sever ties (divorce if Spouse, disown if Parent) + major close family drop
  // 2. Strict 80% probability of arrest -> Courtroom Trial -> Interactive Prison Hub (20% evade capture)
  const arrested = rng() < 0.8;
  const isSpouse = target.role === 'spouse';
  const isParent = target.role === 'mother' || target.role === 'father';

  const updatedRels = baseLife.relationships
    .filter((p) => !(isSpouse && p.id === targetId)) // Immediate divorce if Spouse
    .map((p) => {
      if (p.id === targetId) {
        return {
          ...p,
          relationship: 0,
          ...(isParent ? { officialRetired: true } : {}),
        };
      }
      if (
        p.role === 'mother' ||
        p.role === 'father' ||
        p.role === 'spouse' ||
        p.role === 'child' ||
        p.role === 'sibling'
      ) {
        return { ...p, relationship: clampStat(p.relationship - 35) };
      }
      return p;
    });

  const nextPop =
    typeof baseLife.popularity === 'number'
      ? clampStat(baseLife.popularity - 38)
      : baseLife.popularity;

  let next: LifeState = {
    ...baseLife,
    karma: clampStat(baseLife.karma - 30),
    popularity: nextPop,
    isFugitive: arrested ? baseLife.isFugitive : true,
    relationships: updatedRels,
    ...(isParent && baseLife.housing
      ? {
          housing: {
            ...baseLife.housing,
            kickedOutByParents: true,
            livingWithParents: false,
            rentCoveredThisYearByParent: false,
          },
        }
      : {}),
    ...(arrested
      ? {
          pendingTrial: buildMurderTrial(baseLife, true, {
            en: target.name,
            vi: target.name,
          }),
        }
      : {}),
  };

  const severNoteEn = isSpouse
    ? `${target.name} immediately divorced you`
    : isParent
    ? `${target.name} disowned you and cut off all financial support`
    : `${target.name} severed all ties (Relationship 0%)`;
  const severNoteVi = isSpouse
    ? `${target.name} lập tức ly hôn với bạn`
    : isParent
    ? `${target.name} từ mặt và cắt đứt mọi hỗ trợ tài chính`
    : `${target.name} cắt đứt hoàn toàn quan hệ (0%)`;

  const msg: LocalizedText = arrested
    ? {
        en: `${
          hitmanSting ? 'The hired hitman was an undercover operative! ' : ''
        }Your murder attempt on ${target.name} failed and you were exposed. ${severNoteEn}. Police arrested you to face Trial for Attempted Murder!`,
        vi: `${
          hitmanSting ? 'Sát thủ bạn thuê thực chất là cảnh sát chìm! ' : ''
        }Vụ mưu sát ${target.name} thất bại và bị bại lộ. ${severNoteVi}. Cảnh sát đã bắt giữ bạn ra Tòa xét xử tội Mưu sát!`,
      }
    : {
        en: `${
          hitmanSting ? 'The hitman betrayed your plan! ' : ''
        }Your attempt on ${target.name} failed and was exposed. ${severNoteEn}. You barely evaded capture before police arrived, leaving law enforcement on high alert.`,
        vi: `${
          hitmanSting ? 'Sát thủ đã làm lộ kế hoạch! ' : ''
        }Vụ mưu sát ${target.name} thất bại và bị phát giác. ${severNoteVi}. Bạn vừa kịp tẩu thoát trước khi cảnh sát ập tới, khiến mức truy nã tăng cao.`,
      };

  next = appendMurderLog(next, msg, 'crime', spec.icon, cost ? -cost : undefined);

  return {
    life: next,
    deltas: cost > 0 ? [{ id: makeId('d'), stat: 'cash', delta: -cost }] : [],
    message: msg,
    tone: 'crime',
    sound: 'negative',
    icon: spec.icon,
    title,
    succeeded: false,
    arrested,
  };
}

export function attemptMurderStranger(
  life: LifeState,
  method: MurderMethodId,
  rng = Math.random
): MurderActionResult {
  const spec = MURDER_METHODS.find((m) => m.id === method) ?? MURDER_METHODS[0];
  const title: LocalizedText = { en: 'Target Random Stranger', vi: 'Ám sát Người lạ' };
  if (life.age < 16) {
    return {
      life,
      deltas: [],
      message: { en: 'Requires age 16+.', vi: 'Yêu cầu từ 16 tuổi trở lên.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title,
      succeeded: false,
      arrested: false,
    };
  }
  const cost = getMurderMethodCostUsd(method, null);
  if (life.cash < cost) {
    return {
      life,
      deltas: [],
      message: { en: 'Not enough cash for this method.', vi: 'Không đủ tiền mặt cho phương thức này.' },
      tone: 'negative',
      sound: 'negative',
      icon: spec.icon,
      title,
      succeeded: false,
      arrested: false,
    };
  }

  const baseLife: LifeState = {
    ...life,
    cash: life.cash - cost,
    crimesCommitted: life.crimesCommitted + 1,
    criminalRecord: 'violent',
  };

  const hitmanSting = method === 'hitman' && rng() < 0.16;
  const succeeded = !hitmanSting && rng() < computeSuccessProbability(life, method);

  if (succeeded) {
    const lootUsd = Math.round(500 + rng() * 49_500);
    const karmaLoss = 40 + Math.floor(rng() * 15);
    const next = appendMurderLog(
      {
        ...baseLife,
        cash: baseLife.cash + lootUsd,
        karma: clampStat(baseLife.karma - karmaLoss),
      },
      {
        en: `Eliminated a random target via ${spec.name.en} and looted cash and valuables while local Police Heat rose.`,
        vi: `Ra tay với một mục tiêu ngẫu nhiên bằng ${spec.name.vi}, chiếm đoạt tiền mặt và tài sản có giá trị khiến cảnh sát tăng cường truy quét.`,
      },
      'crime',
      spec.icon,
      lootUsd - cost
    );
    return {
      life: next,
      deltas: [{ id: makeId('d'), stat: 'cash', delta: lootUsd - cost }],
      message: next.logs[next.logs.length - 1].text,
      tone: 'crime',
      sound: 'click',
      icon: spec.icon,
      title,
      succeeded: true,
      arrested: false,
    };
  }

  // Failed attempt -> strict 80% imprisonment / trial probability
  const arrested = rng() < 0.8;
  const nextPop =
    typeof baseLife.popularity === 'number'
      ? clampStat(baseLife.popularity - 30)
      : baseLife.popularity;
  let next: LifeState = {
    ...baseLife,
    karma: clampStat(baseLife.karma - 25),
    popularity: nextPop,
    isFugitive: arrested ? baseLife.isFugitive : true,
    ...(arrested
      ? {
          pendingTrial: buildMurderTrial(baseLife, true, {
            en: 'a civilian victim',
            vi: 'một nạn nhân dân sự',
          }),
        }
      : {}),
  };

  const msg: LocalizedText = arrested
    ? {
        en: 'Witnesses alerted authorities and police intercepted you! You have been charged with Attempted Murder and sent to Trial.',
        vi: 'Nhân chứng đã báo cảnh sát và lực lượng chức năng lập tức khống chế bạn! Bạn bị truy tố tội Mưu sát và đưa ra xét xử.',
      }
    : {
        en: 'The attempt failed and witnesses spotted you, but you escaped the scene before police cordoned the block.',
        vi: 'Vụ mưu sát thất bại và bị nhân chứng phát hiện, nhưng bạn đã kịp tẩu thoát trước khi cảnh sát phong tỏa hiện trường.',
      };
  next = appendMurderLog(next, msg, 'crime', spec.icon, cost ? -cost : undefined);

  return {
    life: next,
    deltas: cost > 0 ? [{ id: makeId('d'), stat: 'cash', delta: -cost }] : [],
    message: msg,
    tone: 'crime',
    sound: 'negative',
    icon: spec.icon,
    title,
    succeeded: false,
    arrested,
  };
}
