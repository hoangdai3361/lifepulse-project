import React from 'react';
import { t } from '../data/i18n';
import type { Language } from '../types';
import { ActionLogo } from './ActionIcons';

interface ApotheosisModalProps {
  lang: Language;
  onLeaveInAshes: () => void;
  onAscendToGodhood: () => void;
}

export const ApotheosisModal: React.FC<ApotheosisModalProps> = ({
  lang,
  onLeaveInAshes,
  onAscendToGodhood,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      data-testid="apotheosis-modal"
    >
      <div className="w-full max-w-[440px] overflow-hidden rounded-3xl border border-amber-400/70 bg-gradient-to-b from-[#09090f] via-[#151226] to-[#09090f] text-white shadow-[0_0_50px_rgba(251,191,36,0.28)]">
        {/* Celestial Header */}
        <div className="flex flex-col items-center border-b border-amber-400/30 bg-amber-500/10 px-5 py-5 text-center">
          <div className="rounded-full p-1 ring-2 ring-amber-400/80 shadow-[0_0_24px_rgba(251,191,36,0.5)]">
            <ActionLogo name="apotheosis" size={56} />
          </div>
          <h2 className="mt-3 text-lg font-extrabold tracking-tight text-amber-200">
            {t('apotheosisModalTitle', lang)}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-indigo-100/90">
            {t('apotheosisModalSubtitle', lang)}
          </p>
        </div>

        {/* Two Destiny Choices */}
        <div className="space-y-3 p-4">
          {/* Option 1: Ascend as the World's New God */}
          <button
            type="button"
            onClick={onAscendToGodhood}
            data-testid="apotheosis-ascend-btn"
            className="flex w-full items-start gap-3 rounded-2xl border border-amber-400/80 bg-gradient-to-r from-amber-500/20 via-indigo-900/50 to-amber-500/10 p-3.5 text-left shadow-lg transition hover:border-amber-300 hover:bg-amber-500/25 active:scale-[0.98]"
          >
            <ActionLogo name="divineCreation" size={44} />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-extrabold text-amber-200">
                {t('apotheosisAscendGodTitle', lang)}
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-indigo-100/90">
                {t('apotheosisAscendGodDesc', lang)}
              </p>
            </div>
          </button>

          {/* Option 2: Leave Earth in Ashes */}
          <button
            type="button"
            onClick={onLeaveInAshes}
            data-testid="apotheosis-leave-ashes-btn"
            className="flex w-full items-start gap-3 rounded-2xl border border-rose-500/50 bg-rose-950/40 p-3.5 text-left transition hover:border-rose-400 hover:bg-rose-950/65 active:scale-[0.98]"
          >
            <ActionLogo name="worldDestroyer" size={44} />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-extrabold text-rose-200">
                {t('apotheosisLeaveAshesTitle', lang)}
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-rose-100/80">
                {t('apotheosisLeaveAshesDesc', lang)}
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
