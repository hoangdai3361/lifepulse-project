import React, { useEffect } from 'react';
import { t } from '../data/i18n';
import type { Language, UiThemeId } from '../types';
import { UI_THEME_SPECS, type UiThemeSpec } from '../utils/uiThemes';

export interface ThemePickerModalProps {
  open: boolean;
  lang: Language;
  activeTheme: UiThemeId;
  onSelectTheme: (themeId: UiThemeId) => void;
  onClose: () => void;
}

export const ThemePaletteIcon: React.FC<{ className?: string }> = ({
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
    <rect x="3" y="3" width="8" height="8" rx="2" />
    <rect x="13" y="3" width="8" height="8" rx="2" />
    <rect x="3" y="13" width="8" height="8" rx="2" />
    <circle cx="17" cy="17" r="4" />
  </svg>
);

const MiniThemeWireframe: React.FC<{ spec: UiThemeSpec }> = ({ spec }) => {
  const p = spec.previewPalette;
  const isBitlife = spec.id === 'bitlife';
  const isMidnight = spec.id === 'midnight';
  const isBento = spec.id === 'bento';
  const isPink = spec.id === 'pink';

  return (
    <div
      className="w-[62px] h-[92px] rounded-xl overflow-hidden border shadow-xs flex flex-col shrink-0 select-none"
      style={{
        backgroundColor: p.canvas,
        borderColor: isMidnight ? '#334155' : isPink ? '#F9A8D4' : '#CBD5E1',
      }}
      aria-hidden="true"
    >
      {/* Top Header Strip */}
      {isBitlife ? (
        <>
          <div
            className="h-4 px-1.5 flex items-center justify-between"
            style={{ backgroundColor: p.header }}
          >
            <span className="w-2 h-2 rounded-full border border-white/80" />
            <span className="h-1.5 w-7 rounded-sm bg-[#FFE600]" />
            <span className="w-2.5 h-1.5 rounded-sm bg-amber-300" />
          </div>
          <div
            className="px-1.5 py-1 flex items-center gap-1 border-b border-slate-300"
            style={{ backgroundColor: p.card }}
          >
            <span className="w-3.5 h-3.5 rounded-full bg-amber-200 border border-slate-400 shrink-0" />
            <div className="flex-1 space-y-0.5">
              <span className="block h-1.5 w-8 rounded-sm bg-blue-700" />
              <span className="block h-1 w-6 rounded-sm bg-slate-400" />
            </div>
          </div>
        </>
      ) : (
        <div
          className={`px-1.5 py-1.5 flex items-center gap-1 ${
            spec.id === 'editorial' || isBento || isPink ? 'm-1 mb-0 rounded-lg border' : 'border-b'
          }`}
          style={{
            backgroundColor: p.header,
            borderColor: isMidnight ? '#1E293B' : isPink ? '#FBCFE8' : '#CBD5E1',
          }}
        >
          <span
            className={`w-3.5 h-3.5 shrink-0 ${isBento || isPink ? 'rounded-md' : 'rounded-full'}`}
            style={{
              backgroundColor: isMidnight ? '#1E293B' : isPink ? '#FCE7F3' : '#E2E8F0',
              border: `1.5px solid ${p.accent}`,
            }}
          />
          <div className="flex-1 space-y-0.5">
            <span
              className="block h-1.5 w-8 rounded-sm"
              style={{ backgroundColor: p.text }}
            />
            <span
              className="block h-1 w-5 rounded-sm opacity-50"
              style={{ backgroundColor: p.text }}
            />
          </div>
        </div>
      )}

      {/* World News Micro Bar */}
      <div
        className={`h-2 ${spec.id === 'editorial' || isBento || isPink ? 'mx-1 mt-1 rounded-sm' : ''}`}
        style={{
          backgroundColor: isMidnight
            ? '#090E1A'
            : isBento
            ? '#102A5C'
            : isPink
            ? '#6D1B4B'
            : '#1E293B',
        }}
      />

      {/* Feed Preview */}
      <div className="flex-1 p-1.5 space-y-1 overflow-hidden">
        <div
          className={`h-3.5 px-1 flex items-center ${
            isBitlife ? '' : isBento || isPink ? 'rounded-md border' : 'rounded-sm border'
          }`}
          style={{
            backgroundColor: isBitlife ? 'transparent' : p.card,
            borderColor: isMidnight ? '#1E293B' : isPink ? '#FBCFE8' : '#E2E8F0',
          }}
        >
          <span
            className="h-1 w-9 rounded-sm opacity-65"
            style={{ backgroundColor: p.text }}
          />
        </div>
        <div
          className={`h-3.5 px-1 flex items-center ${
            isBitlife ? '' : isBento || isPink ? 'rounded-md border' : 'rounded-sm border'
          }`}
          style={{
            backgroundColor: isBitlife ? 'transparent' : p.card,
            borderColor: isMidnight ? '#1E293B' : isPink ? '#FBCFE8' : '#E2E8F0',
          }}
        >
          <span
            className="h-1 w-7 rounded-sm opacity-45"
            style={{ backgroundColor: p.text }}
          />
        </div>
      </div>

      {/* Bottom Dock + Stat Bars */}
      <div
        className="px-1.5 pt-1 pb-1.5 border-t"
        style={{
          backgroundColor: p.dock,
          borderColor: isMidnight ? '#1E293B' : isPink ? '#9D174D' : '#CBD5E1',
        }}
      >
        <div className="flex items-center justify-center gap-1 -mt-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400/90" />
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400/90" />
          <span
            className={`w-4 h-4 border-2 border-white shadow-xs ${
              isBento ? 'rounded-md' : 'rounded-full'
            }`}
            style={{ backgroundColor: p.bar }}
          />
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400/90" />
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400/90" />
        </div>
        <div className="space-y-0.5">
          <div className="h-1 rounded-full bg-slate-300/40 overflow-hidden">
            <div className="h-full w-4/5 rounded-full" style={{ backgroundColor: p.bar }} />
          </div>
          <div className="h-1 rounded-full bg-slate-300/40 overflow-hidden">
            <div className="h-full w-3/5 rounded-full" style={{ backgroundColor: p.bar }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export const ThemePickerModal: React.FC<ThemePickerModalProps> = ({
  open,
  lang,
  activeTheme,
  onSelectTheme,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('themePickerTitle', lang)}
      data-testid="theme-picker-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[440px] max-h-[88dvh] rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0">
              <ThemePaletteIcon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-extrabold tracking-tight leading-tight">
                {t('themePickerTitle', lang)}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                {t('themePickerSubtitle', lang)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('closeBtn', lang)}
            data-testid="theme-picker-close-btn"
            className="w-9 h-9 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center text-lg font-bold transition-colors shrink-0"
          >
            ×
          </button>
        </div>

        {/* All 5 Live Theme Previews */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-2 life-scroll">
          {UI_THEME_SPECS.map((spec) => {
            const isSelected = activeTheme === spec.id;
            return (
              <button
                key={spec.id}
                type="button"
                data-testid={`theme-option-${spec.id}`}
                onClick={() => onSelectTheme(spec.id)}
                className={`w-full text-left rounded-2xl border-2 p-2.5 flex items-center gap-3 transition-all active:scale-[0.99] ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <MiniThemeWireframe spec={spec} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-extrabold text-slate-900">
                      {t(spec.nameKey, lang)}
                    </span>
                    {spec.isDefault && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        · {t('themeDefaultBadge', lang)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {t(spec.descKey, lang)}
                  </p>
                  <div className="mt-2 flex items-center gap-1" aria-hidden="true">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-300"
                      style={{ backgroundColor: spec.previewPalette.header }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-300"
                      style={{ backgroundColor: spec.previewPalette.canvas }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-300"
                      style={{ backgroundColor: spec.previewPalette.dock }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-300"
                      style={{ backgroundColor: spec.previewPalette.bar }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
