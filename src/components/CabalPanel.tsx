import React from 'react';
import { t } from '../data/i18n';
import { isEligibleForCabal, type CabalActionId } from '../game/cabalBlackMarketEngine';
import type { Language, LifeState } from '../types';
import { ActionLogo } from './ActionIcons';

interface CabalPanelProps {
  life: LifeState;
  lang: Language;
  onJoinCabal: () => void;
  onExecuteDirective: (action: CabalActionId) => void;
}

export const CabalPanel: React.FC<CabalPanelProps> = ({
  life,
  lang,
  onJoinCabal,
  onExecuteDirective,
}) => {
  const eligible = isEligibleForCabal(life);
  const cabal = life.cabal;

  if (!eligible && !cabal?.member) return null;

  if (!cabal?.member) {
    return (
      <section
        className="rounded-2xl border border-amber-400/60 bg-gradient-to-br from-zinc-950 via-slate-900 to-zinc-950 p-4 text-white shadow-md space-y-3"
        data-testid="cabal-invite-card"
      >
        <div className="flex items-start gap-3">
          <ActionLogo name="cabal" size={44} />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
              {t('cabalInviteBadge', lang)}
            </div>
            <h3 className="text-sm font-extrabold text-white mt-0.5">
              {t('cabalTitle', lang)}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mt-1">
              {t('cabalInviteDesc', lang)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onJoinCabal}
          data-testid="join-cabal-btn"
          className="w-full min-h-[44px] rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300 active:scale-[0.99] transition"
        >
          {t('cabalJoinBtn', lang)}
        </button>
      </section>
    );
  }

  return (
    <section
      className="rounded-2xl border border-amber-500/50 bg-gradient-to-br from-zinc-950 via-slate-900 to-zinc-950 p-4 text-white shadow-md space-y-3"
      data-testid="cabal-council-panel"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-3 min-w-0">
          <ActionLogo name="cabal" size={40} />
          <div className="min-w-0">
            <div className="text-[11px] font-extrabold text-amber-300">
              {t('cabalMemberBadge', lang)}
            </div>
            <h3 className="text-sm font-extrabold text-white truncate">
              {t('cabalTitle', lang)}
            </h3>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[10px] text-slate-400 font-semibold">
            {t('cabalInfluenceLabel', lang)}
          </div>
          <div className="text-sm font-extrabold font-mono-nums text-amber-300">
            {cabal.influence}%
          </div>
        </div>
      </div>

      {/* Influence Bar */}
      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all"
          style={{ width: `${Math.min(100, Math.max(5, cabal.influence))}%` }}
        />
      </div>

      <div className="space-y-2">
        <button
          type="button"
          disabled={Boolean(life.actedThisYear.cabal_force_bull)}
          onClick={() => onExecuteDirective('force_bull')}
          data-testid="cabal-force-bull-btn"
          className="w-full min-h-[44px] flex items-center gap-3 rounded-xl border border-emerald-700/60 bg-emerald-950/50 p-2.5 text-left hover:bg-emerald-900/60 disabled:opacity-45 transition"
        >
          <ActionLogo name="marketRig" size={34} />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold text-emerald-200">
              {t('cabalForceBullBtn', lang)}
            </div>
            <div className="text-[11px] text-slate-300 leading-snug">
              {t('cabalForceBullDesc', lang)}
            </div>
          </div>
        </button>

        <button
          type="button"
          disabled={Boolean(life.actedThisYear.cabal_force_crash)}
          onClick={() => onExecuteDirective('force_crash')}
          data-testid="cabal-force-crash-btn"
          className="w-full min-h-[44px] flex items-center gap-3 rounded-xl border border-rose-700/60 bg-rose-950/50 p-2.5 text-left hover:bg-rose-900/60 disabled:opacity-45 transition"
        >
          <ActionLogo name="marketRig" size={34} />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold text-rose-200">
              {t('cabalForceCrashBtn', lang)}
            </div>
            <div className="text-[11px] text-slate-300 leading-snug">
              {t('cabalForceCrashDesc', lang)}
            </div>
          </div>
        </button>

        <button
          type="button"
          disabled={Boolean(life.actedThisYear.cabal_proxy_war)}
          onClick={() => onExecuteDirective('proxy_war')}
          data-testid="cabal-proxy-war-btn"
          className="w-full min-h-[44px] flex items-center gap-3 rounded-xl border border-amber-700/60 bg-amber-950/40 p-2.5 text-left hover:bg-amber-900/50 disabled:opacity-45 transition"
        >
          <ActionLogo name="proxyWar" size={34} />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold text-amber-200">
              {t('cabalProxyWarBtn', lang)}
            </div>
            <div className="text-[11px] text-slate-300 leading-snug">
              {t('cabalProxyWarDesc', lang)}
            </div>
          </div>
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            disabled={Boolean(life.actedThisYear.cabal_chimera_mechs)}
            onClick={() => onExecuteDirective('chimera_mechs')}
            data-testid="cabal-chimera-mechs-btn"
            className="min-h-[44px] flex items-center gap-2.5 rounded-xl border border-cyan-700/60 bg-cyan-950/50 p-2.5 text-left hover:bg-cyan-900/60 disabled:opacity-45 transition"
          >
            <ActionLogo name="projectChimera" size={32} />
            <span className="text-[11px] font-extrabold text-cyan-200 leading-tight">
              {t('cabalChimeraMechsBtn', lang)}
            </span>
          </button>

          <button
            type="button"
            disabled={Boolean(life.actedThisYear.cabal_chimera_harvest)}
            onClick={() => onExecuteDirective('chimera_harvest')}
            data-testid="cabal-chimera-harvest-btn"
            className="min-h-[44px] flex items-center gap-2.5 rounded-xl border border-purple-700/60 bg-purple-950/50 p-2.5 text-left hover:bg-purple-900/60 disabled:opacity-45 transition"
          >
            <ActionLogo name="mutagenSerum" size={32} />
            <span className="text-[11px] font-extrabold text-purple-200 leading-tight">
              {t('cabalChimeraHarvestBtn', lang)}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
