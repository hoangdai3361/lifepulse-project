import React, { useState } from 'react';
import { MUTANT_ARCHETYPES, MUTANT_CLASS_KITS } from '../data/mutant';
import { l, t } from '../data/i18n';
import type { Language, MutantArchetype } from '../types';
import { ActionLogo } from './ActionIcons';

interface MutantAwakeningModalProps {
  age: number;
  initialArchetype: MutantArchetype;
  lang: Language;
  onAwaken: (archetype: MutantArchetype) => void;
}

export const MutantAwakeningModal: React.FC<MutantAwakeningModalProps> = ({
  age,
  initialArchetype,
  lang,
  onAwaken,
}) => {
  const [selected, setSelected] = useState<MutantArchetype>(initialArchetype);
  const activeKit = MUTANT_CLASS_KITS[selected];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      data-testid="mutant-awakening-modal"
    >
      <div className="flex max-h-[92vh] w-full max-w-[440px] flex-col overflow-hidden rounded-3xl border border-purple-500/70 bg-gradient-to-b from-slate-950 via-purple-950/90 to-slate-950 text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-purple-500/30 bg-purple-950/50 px-4 py-3.5">
          <ActionLogo name="mutantAwakening" size={44} />
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
              {lang === 'vi' ? `TUỔI ${age} · BIẾN CỐ SINH HỌC` : `AGE ${age} · BIOLOGICAL RUPTURE`}
            </div>
            <h2 className="truncate text-base font-extrabold text-white">
              {t('mutantAwakeningTitle', lang)}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
          <p className="rounded-xl border border-purple-500/30 bg-purple-950/40 p-3 text-xs leading-relaxed text-purple-100">
            {t('mutantAwakeningSubtitle', lang)}
          </p>

          {/* 4 Class Selector Grid */}
          <div className="grid grid-cols-2 gap-2">
            {MUTANT_ARCHETYPES.map((arch) => {
              const isSelected = selected === arch.id;
              return (
                <button
                  key={arch.id}
                  type="button"
                  onClick={() => setSelected(arch.id)}
                  data-testid={`awaken-class-${arch.id}`}
                  className={`flex flex-col items-start rounded-xl border p-2.5 text-left transition ${
                    isSelected
                      ? 'border-amber-400 bg-purple-900/80 shadow-lg ring-1 ring-amber-400/50'
                      : 'border-purple-800/60 bg-slate-900/70 hover:border-purple-500'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: arch.accentHex }}
                    />
                    <span className="text-[10px] font-bold uppercase tracking-wide text-purple-300">
                      {l(arch.title, lang)}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-extrabold text-white">
                    {l(arch.name, lang)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Class Kit Breakdown */}
          <div className="space-y-2 rounded-2xl border border-purple-500/40 bg-slate-900/85 p-3">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              {t('mutantClassKitTitle', lang)}
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="rounded-lg bg-purple-950/50 px-2.5 py-2">
                <div className="font-bold text-cyan-300">
                  {t('mutantPassiveLabel', lang)}: {l(activeKit.passiveTitle, lang)}
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                  {l(activeKit.passiveDesc, lang)}
                </p>
              </div>
              <div className="rounded-lg bg-purple-950/50 px-2.5 py-2">
                <div className="font-bold text-amber-300">
                  {t('mutantPrimaryLabel', lang)}: {l(activeKit.primaryTitle, lang)}
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                  {l(activeKit.primaryDesc, lang)}
                </p>
              </div>
              <div className="rounded-lg bg-purple-950/50 px-2.5 py-2">
                <div className="font-bold text-rose-300">
                  {t('mutantActiveLabel', lang)}: {l(activeKit.activeTitle, lang)}
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                  {l(activeKit.activeDesc, lang)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="border-t border-purple-500/30 bg-slate-950/90 p-3.5">
          <button
            type="button"
            onClick={() => onAwaken(selected)}
            data-testid="confirm-mutant-awakening-btn"
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-amber-500 px-4 py-3 text-sm font-extrabold text-white shadow-lg transition hover:brightness-110 active:scale-[0.98]"
          >
            {t('mutantAwakeningConfirmBtn', lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
