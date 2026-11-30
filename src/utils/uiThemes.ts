import type { UiThemeId } from '../types';

export interface UiThemeSpec {
  id: UiThemeId;
  nameKey:
    | 'themeBentoName'
    | 'themeEditorialName'
    | 'themeMidnightName'
    | 'themePinkName'
    | 'themeBitlifeName';
  descKey:
    | 'themeBentoDesc'
    | 'themeEditorialDesc'
    | 'themeMidnightDesc'
    | 'themePinkDesc'
    | 'themeBitlifeDesc';
  isDark: boolean;
  isDefault?: boolean;
  previewPalette: {
    canvas: string;
    header: string;
    card: string;
    accent: string;
    dock: string;
    bar: string;
    text: string;
  };
}

export const DEFAULT_UI_THEME: UiThemeId = 'bento';

export const VALID_UI_THEMES: readonly UiThemeId[] = [
  'bento',
  'editorial',
  'midnight',
  'pink',
  'bitlife',
] as const;

export const UI_THEME_SPECS: readonly UiThemeSpec[] = [
  {
    id: 'bento',
    nameKey: 'themeBentoName',
    descKey: 'themeBentoDesc',
    isDark: false,
    isDefault: true,
    previewPalette: {
      canvas: '#E8EFF6',
      header: '#FFFFFF',
      card: '#FFFFFF',
      accent: '#102A5C',
      dock: '#284552',
      bar: '#16A34A',
      text: '#0F172A',
    },
  },
  {
    id: 'editorial',
    nameKey: 'themeEditorialName',
    descKey: 'themeEditorialDesc',
    isDark: false,
    previewPalette: {
      canvas: '#FAF9F6',
      header: '#FFFFFF',
      card: '#FFFFFF',
      accent: '#10B981',
      dock: '#FFFFFF',
      bar: '#F59E0B',
      text: '#1C1917',
    },
  },
  {
    id: 'midnight',
    nameKey: 'themeMidnightName',
    descKey: 'themeMidnightDesc',
    isDark: true,
    previewPalette: {
      canvas: '#0C1220',
      header: '#101828',
      card: '#131C2E',
      accent: '#22D3EE',
      dock: '#131C2E',
      bar: '#10B981',
      text: '#F8FAFC',
    },
  },
  {
    id: 'pink',
    nameKey: 'themePinkName',
    descKey: 'themePinkDesc',
    isDark: false,
    previewPalette: {
      canvas: '#FFF7FA',
      header: '#FFFFFF',
      card: '#FFFFFF',
      accent: '#DB2777',
      dock: '#831843',
      bar: '#EC4899',
      text: '#500724',
    },
  },
  {
    id: 'bitlife',
    nameKey: 'themeBitlifeName',
    descKey: 'themeBitlifeDesc',
    isDark: false,
    previewPalette: {
      canvas: '#FFFFFF',
      header: '#D9230F',
      card: '#E5ECF4',
      accent: '#28B446',
      dock: '#265878',
      bar: '#28B446',
      text: '#163A5F',
    },
  },
] as const;

export function isValidUiTheme(value: unknown): value is UiThemeId {
  return (
    value === 'bento' ||
    value === 'editorial' ||
    value === 'midnight' ||
    value === 'pink' ||
    value === 'bitlife'
  );
}

export function normalizeUiTheme(raw: unknown): UiThemeId {
  return isValidUiTheme(raw) ? raw : DEFAULT_UI_THEME;
}

export function resolveInitialUiTheme(
  savedTheme: unknown,
  searchQuery?: string
): UiThemeId {
  if (typeof searchQuery === 'string' && searchQuery.length > 0) {
    try {
      const params = new URLSearchParams(searchQuery);
      const paramTheme = params.get('theme');
      if (paramTheme === 'default') return DEFAULT_UI_THEME;
      if (isValidUiTheme(paramTheme)) {
        return paramTheme;
      }
    } catch {
      // Ignore malformed query string
    }
  }
  return normalizeUiTheme(savedTheme);
}

export function getUiThemeSpec(themeId: UiThemeId): UiThemeSpec {
  return UI_THEME_SPECS.find((spec) => spec.id === themeId) ?? UI_THEME_SPECS[0];
}

export function getNextUiTheme(current: UiThemeId): UiThemeId {
  const idx = UI_THEME_SPECS.findIndex((spec) => spec.id === current);
  if (idx === -1) return UI_THEME_SPECS[0].id;
  return UI_THEME_SPECS[(idx + 1) % UI_THEME_SPECS.length].id;
}
