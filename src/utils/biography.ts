import { COUNTRIES, l } from '../data/i18n';
import { computeNetWorth, determineLifeRibbon, RIBBONS } from '../data/ribbons';
import type { Language, LifeHistoryPoint, LifeState, TombstoneRecord } from '../types';
import { formatCurrency } from './format';

export function computePowerOrFameScore(life: LifeState): number {
  let score = life.fame?.level ?? 0;
  if (life.isMutant && life.mutant) {
    // Log scale 0..100 up to 8.4B power
    const ratio = Math.min(1, Math.log10(Math.max(10, life.mutant.power)) / Math.log10(8_400_000_000));
    score = Math.max(score, Math.round(ratio * 100));
  }
  if (life.presidency) score = Math.max(score, 92);
  if (life.cabal?.member) score = Math.max(score, 95);
  if (life.uniformed) score = Math.max(score, Math.round(30 + (life.uniformed.rankIndex / 11) * 65));
  if (life.company?.isPublic) score = Math.max(score, 85);
  else if (life.company) score = Math.max(score, 68);
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function createLifeHistorySnapshot(life: LifeState): LifeHistoryPoint {
  return {
    age: life.age,
    netWorth: computeNetWorth(life),
    happiness: life.stats.happiness,
    powerOrFame: computePowerOrFameScore(life),
  };
}

export function appendLifeHistorySnapshot(life: LifeState): LifeHistoryPoint[] {
  const existing = Array.isArray(life.history) ? life.history : [];
  const snap = createLifeHistorySnapshot(life);
  const filtered = existing.filter((pt) => pt.age !== snap.age);
  return [...filtered, snap];
}

export function generateFormalBiography(
  life: LifeState,
  lang: Language,
  currency: 'USD' | 'VND' = 'USD'
): string[] {
  const country = COUNTRIES.find((c) => c.code === life.countryCode) ?? COUNTRIES[0];
  const netWorth = computeNetWorth(life);
  const ribbonId = determineLifeRibbon(life);
  const ribbon = RIBBONS[ribbonId];

  const bgEn =
    life.familyBackground === 'elite'
      ? 'an ultra-wealthy elite dynasty'
      : life.familyBackground === 'wealthy'
      ? 'an affluent household'
      : life.familyBackground === 'middle'
      ? 'a comfortable middle-class family'
      : life.familyBackground === 'average'
      ? 'an ordinary working family'
      : 'humble, low-income beginnings';

  const bgVi =
    life.familyBackground === 'elite'
      ? 'một gia tộc thượng lưu trâm anh thế phiệt'
      : life.familyBackground === 'wealthy'
      ? 'một gia đình giàu có sung túc'
      : life.familyBackground === 'middle'
      ? 'một gia đình trung lưu nề nếp'
      : life.familyBackground === 'average'
      ? 'một gia đình bình dân giản dị'
      : 'hoàn cảnh nghèo khó vươn lên từ hai bàn tay trắng';

  const cityName = l(life.cityName, lang);
  const countryName = l(country.name, lang);
  const nwStr = formatCurrency(netWorth, currency, lang);
  const childrenCount = life.relationships.filter((r) => r.role === 'child').length;
  const spouse = life.relationships.find((r) => r.role === 'spouse');

  if (lang === 'vi') {
    const p1 = `${life.name} chào đời tại ${cityName}, ${countryName} trong ${bgVi}.${
      life.nepo?.isNepoBaby
        ? ' Nhờ xuất thân con ông cháu cha (COCC), nhân vật sớm sở hữu nền tảng quan hệ quyền lực ngay từ thuở thiếu thời.'
        : ''
    }${
      life.education.hasDegree && life.education.schoolName
        ? ` Về học vấn, ${life.name} tốt nghiệp ${life.education.schoolName.vi}${
            life.education.uniGraduationGpa
              ? ` với điểm GPA ${life.education.uniGraduationGpa.toFixed(2)}/4.0`
              : ''
          }.`
        : ''
    }`;

    const careerHighlight = life.career?.title.vi ??
      (life.formerCareers.length > 0
        ? life.formerCareers[life.formerCareers.length - 1].vi
        : 'cuộc sống tự do');

    const p2 = `Trong sự nghiệp, ${life.name} để lại dấu ấn với vai trò ${careerHighlight}${
      life.company
        ? `, trực tiếp điều hành doanh nghiệp ${life.company.name.vi} (${
            life.company.isPublic ? `niêm yết ${life.company.ticker}` : 'tư nhân'
          }) đạt định giá ${formatCurrency(life.company.valuation, currency, 'vi')}`
        : ''
    }${
      life.presidency
        ? `, đồng thời giữ cương vị Nguyên thủ Quốc gia qua ${life.presidency.warsWon} chiến thắng quân sự`
        : ''
    }${
      life.cabal?.member
        ? ', cùng một ghế quyền lực tối mật trong Hội Kín Toàn Cầu'
        : ''
    }.`;

    const p3 = `${
      spouse
        ? `Về đời tư, ${life.name} kết hôn cùng ${spouse.name} và có ${childrenCount} người con.`
        : childrenCount > 0
        ? `Về gia đình, ${life.name} nuôi dạy ${childrenCount} người con.`
        : `${life.name} dành trọn tâm huyết cho con đường riêng của mình.`
    } ${
      life.isMutant && life.mutant
        ? `Mang trong mình dòng máu Dị nhân, sức mạnh của nhân vật đạt ngưỡng ${life.mutant.power.toLocaleString(
            'de-DE'
          )} đơn vị.`
        : ''
    } Tính đến năm ${life.age} tuổi, tổng tài sản ròng đạt ${nwStr}, gắn liền với danh hiệu "${
      ribbon.title.vi
    }".${
      !life.alive && life.causeOfDeath
        ? ` Cuộc đời khép lại ở tuổi ${life.age} (${life.causeOfDeath.vi}).`
        : ''
    }`;

    const customVi = Array.isArray(life.biographyEntries)
      ? life.biographyEntries
          .map((e) => (typeof e?.vi === 'string' ? e.vi.trim() : ''))
          .filter((s) => s.length > 0)
      : [];

    return [p1, p2, p3, ...customVi];
  }

  const p1 = `${life.name} was born in ${cityName}, ${countryName} into ${bgEn}.${
    life.nepo?.isNepoBaby
      ? ' Backed by entrenched political patronage from birth, early doors opened with unusual speed.'
      : ''
  }${
    life.education.hasDegree && life.education.schoolName
      ? ` Academically, ${life.name} graduated from ${life.education.schoolName.en}${
          life.education.uniGraduationGpa
            ? ` with a ${life.education.uniGraduationGpa.toFixed(2)}/4.0 GPA`
            : ''
        }.`
      : ''
  }`;

  const careerHighlight =
    life.career?.title.en ??
    (life.formerCareers.length > 0
      ? life.formerCareers[life.formerCareers.length - 1].en
      : 'an independent path');

  const p2 = `Professionally, ${life.name} rose to prominence as ${careerHighlight}${
    life.company
      ? `, steering ${life.company.name.en} (${
          life.company.isPublic ? `listed ${life.company.ticker}` : 'private enterprise'
        }) to a valuation of ${formatCurrency(life.company.valuation, currency, 'en')}`
      : ''
  }${
    life.presidency
      ? `, and governed as Head of State with ${life.presidency.warsWon} military victory/victories`
      : ''
  }${
    life.cabal?.member
      ? ' while quietly pulling global levers from a seat inside The Directorate'
      : ''
  }.`;

  const p3 = `${
    spouse
      ? `In private life, ${life.name} married ${spouse.name} and raised ${childrenCount} child(ren).`
      : childrenCount > 0
      ? `In family life, ${life.name} raised ${childrenCount} child(ren).`
      : `${life.name} walked an unconventional, fiercely independent path.`
  }${
    life.isMutant && life.mutant
      ? ` Awakened with anomalous genetics, personal Mutant Power reached ${life.mutant.power.toLocaleString(
          'en-US'
        )}.`
      : ''
  } By age ${life.age}, net worth stood at ${nwStr}, earning the Life Ribbon "${
    ribbon.title.en
  }".${
    !life.alive && life.causeOfDeath
      ? ` Their story concluded at age ${life.age} (${life.causeOfDeath.en}).`
      : ''
  }`;

  const customEn = Array.isArray(life.biographyEntries)
    ? life.biographyEntries
        .map((e) => (typeof e?.en === 'string' ? e.en.trim() : ''))
        .filter((s) => s.length > 0)
    : [];

  return [p1, p2, p3, ...customEn];
}

export function generateTombstoneFallbackBiography(
  rec: TombstoneRecord,
  lang: Language,
  currency: 'USD' | 'VND' = 'USD'
): string[] {
  if (rec.biographyParagraphs?.[lang]?.length) {
    return rec.biographyParagraphs[lang];
  }
  const ribbon = RIBBONS[rec.ribbonId];
  const nw = formatCurrency(rec.netWorth, currency, lang);
  if (lang === 'vi') {
    return [
      `${rec.name} sinh sống tại ${rec.cityName.vi} và ghi dấu ấn sự nghiệp với vai trò ${rec.careerHighlight.vi}.`,
      `Cuộc đời khép lại ở tuổi ${rec.ageAtDeath} (${rec.causeOfDeath.vi}) với tổng tài sản ${nw} và danh hiệu "${ribbon.title.vi}".`,
    ];
  }
  return [
    `${rec.name} lived in ${rec.cityName.en} and built a legacy remembered for ${rec.careerHighlight.en}.`,
    `Their life concluded at age ${rec.ageAtDeath} (${rec.causeOfDeath.en}) with a net worth of ${nw}, earning the "${ribbon.title.en}" Life Ribbon.`,
  ];
}
