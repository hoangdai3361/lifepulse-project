import type { LocalizedText, NepoRankId } from '../types';

export interface NepoRankSpec {
  id: NepoRankId;
  tier: 1 | 2 | 3 | 4 | 5 | 6;
  tierLabel: LocalizedText;
  officialTitle: LocalizedText;
  minSiphonUsd: number;
  maxSiphonUsd: number;
  rigCareerLevelIndex: number;
  parentIncomeUsd: number;
  parentNetWorthUsd: number;
  badgeColorClass: string;
}

export const NEPO_RANKS: NepoRankSpec[] = [
  {
    id: 'village',
    tier: 1,
    tierLabel: { en: 'Village Level', vi: 'Cấp Xã / Phường' },
    officialTitle: {
      en: 'Village Chief / Ward Official',
      vi: 'Chủ tịch Xã / Cán bộ Phường',
    },
    minSiphonUsd: 2_000,
    maxSiphonUsd: 8_000,
    rigCareerLevelIndex: 1,
    parentIncomeUsd: 28_000,
    parentNetWorthUsd: 220_000,
    badgeColorClass: 'bg-slate-100 text-slate-800 border-slate-300',
  },
  {
    id: 'town',
    tier: 2,
    tierLabel: { en: 'Town Level', vi: 'Cấp Huyện / Thị xã' },
    officialTitle: {
      en: 'District Chairman / Town Mayor',
      vi: 'Chủ tịch Huyện / Thị trưởng',
    },
    minSiphonUsd: 15_000,
    maxSiphonUsd: 60_000,
    rigCareerLevelIndex: 2,
    parentIncomeUsd: 95_000,
    parentNetWorthUsd: 1_400_000,
    badgeColorClass: 'bg-teal-100 text-teal-900 border-teal-300',
  },
  {
    id: 'province',
    tier: 3,
    tierLabel: { en: 'Province Level', vi: 'Cấp Tỉnh / Thành phố' },
    officialTitle: {
      en: 'Provincial Governor / City Chairman',
      vi: 'Chủ tịch Tỉnh / Thành phố',
    },
    minSiphonUsd: 100_000,
    maxSiphonUsd: 500_000,
    rigCareerLevelIndex: 2,
    parentIncomeUsd: 380_000,
    parentNetWorthUsd: 14_000_000,
    badgeColorClass: 'bg-blue-100 text-blue-900 border-blue-300',
  },
  {
    id: 'multiprovince',
    tier: 4,
    tierLabel: { en: 'Multi-Province Level', vi: 'Cấp Liên tỉnh / Vùng' },
    officialTitle: {
      en: 'Regional Director / Multi-Province Commissioner',
      vi: 'Đặc phái viên Liên tỉnh / Vùng',
    },
    minSiphonUsd: 1_000_000,
    maxSiphonUsd: 5_000_000,
    rigCareerLevelIndex: 3,
    parentIncomeUsd: 1_500_000,
    parentNetWorthUsd: 85_000_000,
    badgeColorClass: 'bg-indigo-100 text-indigo-900 border-indigo-300',
  },
  {
    id: 'national',
    tier: 5,
    tierLabel: { en: 'National Level', vi: 'Cấp Trung ương / Bộ trưởng' },
    officialTitle: {
      en: 'Cabinet Minister / National Director',
      vi: 'Bộ trưởng / Cục trưởng Trung ương',
    },
    minSiphonUsd: 10_000_000,
    maxSiphonUsd: 50_000_000,
    rigCareerLevelIndex: 4,
    parentIncomeUsd: 4_800_000,
    parentNetWorthUsd: 420_000_000,
    badgeColorClass: 'bg-purple-100 text-purple-900 border-purple-300',
  },
  {
    id: 'pm',
    tier: 6,
    tierLabel: { en: 'Prime Minister Level', vi: 'Cấp Thủ tướng / Lãnh đạo tối cao' },
    officialTitle: {
      en: 'Prime Minister / Supreme Head of Government',
      vi: 'Thủ tướng / Lãnh đạo Tối cao',
    },
    minSiphonUsd: 100_000_000,
    maxSiphonUsd: 500_000_000,
    rigCareerLevelIndex: 4,
    parentIncomeUsd: 18_000_000,
    parentNetWorthUsd: 2_200_000_000,
    badgeColorClass: 'bg-amber-100 text-amber-950 border-amber-400',
  },
];

export function getNepoRankSpec(rankId: NepoRankId): NepoRankSpec {
  return NEPO_RANKS.find((r) => r.id === rankId) ?? NEPO_RANKS[0];
}
