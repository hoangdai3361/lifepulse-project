import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_UI_THEME,
  UI_THEME_SPECS,
  VALID_UI_THEMES,
  getNextUiTheme,
  getUiThemeSpec,
  isValidUiTheme,
  normalizeUiTheme,
  resolveInitialUiTheme,
} from './uiThemes';
import { getDefaultSaveData, normalizeSaveData } from './format';

test('VALID_UI_THEMES and UI_THEME_SPECS include Default Theme (bento), Pink Blossom, and 3 other styles', () => {
  assert.equal(DEFAULT_UI_THEME, 'bento');
  assert.deepEqual(
    [...VALID_UI_THEMES].sort(),
    ['bento', 'bitlife', 'editorial', 'midnight', 'pink']
  );
  assert.equal(UI_THEME_SPECS.length, 5);
  assert.equal(UI_THEME_SPECS[0].id, 'bento');
  assert.equal(UI_THEME_SPECS[0].isDefault, true);
  const pinkSpec = getUiThemeSpec('pink');
  assert.equal(pinkSpec.previewPalette.accent, '#DB2777');
  assert.equal(pinkSpec.previewPalette.dock, '#831843');
  const bitlifeSpec = getUiThemeSpec('bitlife');
  assert.equal(bitlifeSpec.previewPalette.header, '#D9230F');
  assert.equal(bitlifeSpec.previewPalette.dock, '#265878');
});

test('normalizeUiTheme validates themes and falls back safely to Default Theme (bento) including legacy original saves', () => {
  for (const id of VALID_UI_THEMES) {
    assert.equal(isValidUiTheme(id), true);
    assert.equal(normalizeUiTheme(id), id);
  }
  assert.equal(isValidUiTheme('original'), false);
  assert.equal(isValidUiTheme('unknown_theme'), false);
  assert.equal(normalizeUiTheme('original'), 'bento');
  assert.equal(normalizeUiTheme('unknown_theme'), 'bento');
  assert.equal(normalizeUiTheme(null), 'bento');
  assert.equal(normalizeUiTheme(123), 'bento');
  assert.equal(normalizeUiTheme(undefined), 'bento');
});

test('resolveInitialUiTheme prioritizes valid ?theme= query param (including default alias) over saved theme', () => {
  assert.equal(resolveInitialUiTheme('bento', '?autostart=1&theme=pink'), 'pink');
  assert.equal(resolveInitialUiTheme('midnight', '?theme=editorial'), 'editorial');
  assert.equal(resolveInitialUiTheme('midnight', '?theme=default'), 'bento');
  assert.equal(resolveInitialUiTheme('bitlife', '?theme=invalid'), 'bitlife');
  assert.equal(resolveInitialUiTheme('midnight', ''), 'midnight');
  assert.equal(resolveInitialUiTheme('original', ''), 'bento');
  assert.equal(resolveInitialUiTheme(undefined, ''), 'bento');
});

test('getNextUiTheme cycles deterministically through all 5 themes', () => {
  const visited = new Set<string>();
  let current = UI_THEME_SPECS[0].id;
  for (let i = 0; i < UI_THEME_SPECS.length; i += 1) {
    visited.add(current);
    current = getNextUiTheme(current);
  }
  assert.equal(visited.size, 5);
  assert.equal(current, UI_THEME_SPECS[0].id);
});

test('getDefaultSaveData and normalizeSaveData use bento as default and preserve valid uiTheme', () => {
  const def = getDefaultSaveData();
  assert.equal(def.uiTheme, 'bento');

  const pinkSave = normalizeSaveData({ language: 'vi', uiTheme: 'pink' });
  assert.equal(pinkSave.uiTheme, 'pink');

  const legacyOriginalSave = normalizeSaveData({ language: 'en', uiTheme: 'original' });
  assert.equal(legacyOriginalSave.uiTheme, 'bento');

  const fallback = normalizeSaveData({ language: 'en', uiTheme: 'broken_value' });
  assert.equal(fallback.uiTheme, 'bento');
});
