import React, { useEffect } from 'react';
import { t } from '../data/i18n';
import type { Currency, Language, UiThemeId } from '../types';
import { UI_THEME_SPECS } from '../utils/uiThemes';

export interface SettingsModalProps {
  open: boolean;
  lang: Language;
  currency: Currency;
  muted: boolean;
  uiTheme: UiThemeId;
  isGodMode?: boolean;
  isMutantMode?: boolean;
  onChangeLanguage: (nextLang: Language) => void;
  onChangeCurrency: (nextCurrency: Currency) => void;
  onToggleMuted: () => void;
  onChangeTheme: (nextTheme: UiThemeId) => void;
  onOpenThemePreview?: () => void;
  onClose: () => void;
}

export const SettingsGearIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3.2" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

export const SettingsModal: React.FC<SettingsModalProps> = ({
  open,
  lang,
  currency,
  muted,
  uiTheme,
  isGodMode = false,
  isMutantMode = false,
  onChangeLanguage,
  onChangeCurrency,
  onToggleMuted,
  onChangeTheme,
  onOpenThemePreview,
  onClose,
}) => {
  const darkChrome = isGodMode || isMutantMode;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeSegmentClass = isGodMode
    ? 'bg-amber-400 text-slate-950 shadow-sm'
    : isMutantMode
    ? 'bg-purple-600 text-white shadow-sm'
    : 'bg-slate-900 text-white shadow-sm';

  const inactiveSegmentClass = darkChrome
    ? 'text-slate-300 hover:text-white'
    : 'text-slate-600 hover:text-slate-900';

  const segmentTrackClass = isGodMode
    ? 'bg-slate-950/90 border-amber-400/25'
    : isMutantMode
    ? 'bg-zinc-950/90 border-purple-800/60'
    : 'bg-slate-100 border-slate-200/80';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('settingsTitle', lang)}
      data-testid="settings-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full max-w-[390px] rounded-3xl border shadow-2xl overflow-hidden transition-all ${
          isGodMode
            ? 'bg-[#121024]/95 border-amber-400/45 text-indigo-50'
            : isMutantMode
            ? 'bg-zinc-950/95 border-purple-700/70 text-zinc-100'
            : 'bg-white/95 border-slate-200/90 text-slate-900'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between gap-3 px-5 py-4 border-b ${
            isGodMode
              ? 'border-amber-400/20'
              : isMutantMode
              ? 'border-purple-900/60'
              : 'border-slate-100'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 border ${
                isGodMode
                  ? 'bg-amber-400/15 border-amber-400/35 text-amber-300'
                  : isMutantMode
                  ? 'bg-purple-500/15 border-purple-500/40 text-purple-300'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              <SettingsGearIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-extrabold tracking-tight leading-tight">
                {t('settingsTitle', lang)}
              </h2>
              <p
                className={`text-xs mt-0.5 truncate ${
                  darkChrome ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {t('settingsSubtitle', lang)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('settingsCloseLabel', lang)}
            data-testid="settings-close-btn"
            className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg font-bold transition-colors shrink-0 ${
              darkChrome
                ? 'text-slate-400 hover:bg-slate-800 hover:text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          {/* 1. Language */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-extrabold tracking-tight">
                {t('settingsLanguageLabel', lang)}
              </span>
            </div>
            <div
              role="group"
              aria-label={t('settingsLanguageLabel', lang)}
              className={`grid grid-cols-2 gap-1 p-1 rounded-2xl border ${segmentTrackClass}`}
            >
              <button
                type="button"
                data-testid="settings-lang-en"
                onClick={() => onChangeLanguage('en')}
                className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${
                  lang === 'en' ? activeSegmentClass : inactiveSegmentClass
                }`}
              >
                {t('settingsLangEnOption', lang)}
              </button>
              <button
                type="button"
                data-testid="settings-lang-vi"
                onClick={() => onChangeLanguage('vi')}
                className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${
                  lang === 'vi' ? activeSegmentClass : inactiveSegmentClass
                }`}
              >
                {t('settingsLangViOption', lang)}
              </button>
            </div>
            <p
              className={`text-[11px] mt-1.5 leading-snug ${
                darkChrome ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {t('settingsLanguageDesc', lang)}
            </p>
          </div>

          {/* 2. Currency */}
          <div
            className={`pt-4 border-t ${
              isGodMode
                ? 'border-amber-400/20'
                : isMutantMode
                ? 'border-purple-900/50'
                : 'border-slate-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-extrabold tracking-tight">
                {t('settingsCurrencyLabel', lang)}
              </span>
            </div>
            <div
              role="group"
              aria-label={t('settingsCurrencyLabel', lang)}
              className={`grid grid-cols-2 gap-1 p-1 rounded-2xl border ${segmentTrackClass}`}
            >
              <button
                type="button"
                data-testid="settings-currency-usd"
                onClick={() => onChangeCurrency('USD')}
                className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${
                  currency === 'USD'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : inactiveSegmentClass
                }`}
              >
                {t('settingsCurrencyUsdOption', lang)}
              </button>
              <button
                type="button"
                data-testid="settings-currency-vnd"
                onClick={() => onChangeCurrency('VND')}
                className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${
                  currency === 'VND'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : inactiveSegmentClass
                }`}
              >
                {t('settingsCurrencyVndOption', lang)}
              </button>
            </div>
            <p
              className={`text-[11px] mt-1.5 leading-snug tabular-nums ${
                darkChrome ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {t('settingsCurrencyRateNote', lang)}
            </p>
          </div>

          {/* 3. Sound Effects */}
          <div
            className={`pt-4 border-t flex items-center justify-between gap-3 ${
              isGodMode
                ? 'border-amber-400/20'
                : isMutantMode
                ? 'border-purple-900/50'
                : 'border-slate-100'
            }`}
          >
            <div className="min-w-0">
              <div className="text-xs font-extrabold tracking-tight">
                {t('settingsSoundLabel', lang)}
              </div>
              <p
                className={`text-[11px] mt-0.5 leading-snug ${
                  darkChrome ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {t('settingsSoundDesc', lang)}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={!muted}
              data-testid="settings-sound-toggle"
              onClick={onToggleMuted}
              className={`shrink-0 min-h-[38px] px-3.5 rounded-xl text-xs font-extrabold border transition-all whitespace-nowrap ${
                !muted
                  ? isGodMode
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : isMutantMode
                    ? 'bg-purple-600 text-white border-purple-500'
                    : 'bg-emerald-600 text-white border-emerald-500'
                  : darkChrome
                  ? 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
            >
              {!muted ? t('settingsSoundOn', lang) : t('settingsSoundOff', lang)}
            </button>
          </div>

          {/* 4. UI Layout & Theme */}
          <div
            className={`pt-4 border-t ${
              isGodMode
                ? 'border-amber-400/20'
                : isMutantMode
                ? 'border-purple-900/50'
                : 'border-slate-100'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-extrabold tracking-tight">
                {t('settingsThemeLabel', lang)}
              </span>
              {onOpenThemePreview && (
                <button
                  type="button"
                  data-testid="settings-open-theme-preview"
                  onClick={() => {
                    onClose();
                    onOpenThemePreview();
                  }}
                  className="text-[11px] font-bold text-indigo-600 hover:underline"
                >
                  {t('themePickerBtnLabel', lang)}
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {UI_THEME_SPECS.map((spec) => {
                const selected = uiTheme === spec.id;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    data-testid={`settings-theme-${spec.id}`}
                    onClick={() => onChangeTheme(spec.id)}
                    className={`min-h-[38px] px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border text-left flex items-center gap-2 transition-all ${
                      selected
                        ? activeSegmentClass + ' border-transparent'
                        : darkChrome
                        ? 'bg-slate-900/70 border-slate-700 text-slate-200 hover:bg-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-slate-400/70 shadow-2xs"
                      style={{
                        backgroundColor:
                          spec.id === 'bitlife' || spec.id === 'midnight'
                            ? spec.previewPalette.header
                            : spec.previewPalette.accent,
                      }}
                    />
                    <span className="truncate">{t(spec.nameKey, lang)}</span>
                  </button>
                );
              })}
            </div>
            <p
              className={`text-[11px] mt-1.5 leading-snug ${
                darkChrome ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {t('settingsThemeDesc', lang)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
