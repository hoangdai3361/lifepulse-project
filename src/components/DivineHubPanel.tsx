import React from 'react';
import {
  CIVILIZATION_ERAS,
  COSMIC_MEGASTRUCTURES,
  getCivilizationEraSpec,
  NEO_REALMS,
  WORLD_LAWS,
} from '../data/godhood';
import { l, t } from '../data/i18n';
import type { GodLawId, Language, LifeState, MegastructureId } from '../types';
import { formatPowerNumber } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface DivineHubPanelProps {
  life: LifeState;
  lang: Language;
  onSeedHumanity: (target: 'VN' | 'US' | 'KR' | 'JP' | 'UK' | 'ALL') => void;
  onSetWorldLaw: (lawId: GodLawId) => void;
  onPerformGodAction: (action: 'miracle' | 'cataclysm' | 'prophet') => void;
  onBuildMegastructure: (id: MegastructureId) => void;
  onLaunchLeviathanBattle: () => void;
  onEnterEternalSlumber: () => void;
}

export const DivineHubPanel: React.FC<DivineHubPanelProps> = ({
  life,
  lang,
  onSeedHumanity,
  onSetWorldLaw,
  onPerformGodAction,
  onBuildMegastructure,
  onLaunchLeviathanBattle,
  onEnterEternalSlumber,
}) => {
  const g = life.godhood;
  if (!g?.active) return null;

  const currentEra = getCivilizationEraSpec(g.era);

  return (
    <div className="space-y-4 text-indigo-50" data-testid="divine-creation-hub">
      {/* Civilization Era Banner */}
      <div className="rounded-2xl border border-amber-400/50 bg-gradient-to-br from-[#121024] to-[#09090f] p-3.5 shadow-lg">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
              {t('godChronicleYearsLabel', lang)}: {g.yearsAsGod.toLocaleString(lang === 'vi' ? 'de-DE' : 'en-US')}
            </div>
            <div className="text-sm font-extrabold text-amber-100">
              {l(currentEra.name, lang)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-indigo-300">{t('godDivinePowerLabel', lang)}</div>
            <div className="text-xs font-extrabold text-amber-300">
              {formatPowerNumber(g.divinePower, lang)}
            </div>
          </div>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-indigo-200/90">
          {l(currentEra.description, lang)}
        </p>
        <div className="mt-2.5 grid grid-cols-4 gap-1">
          {CIVILIZATION_ERAS.map((era) => {
            const reached = currentEra.order >= era.order;
            return (
              <div
                key={era.id}
                className={`rounded-md px-1.5 py-1 text-center text-[9px] font-bold ${
                  reached
                    ? 'bg-amber-400/25 text-amber-200 border border-amber-400/60'
                    : 'bg-slate-900/70 text-slate-500 border border-slate-800'
                }`}
              >
                {era.order + 1}
              </div>
            );
          })}
        </div>
      </div>

      {/* Outer Void Leviathan Alert / Defend Realm */}
      <div
        className={`rounded-2xl border p-3.5 ${
          g.pendingLeviathanAttack
            ? 'border-rose-400 bg-rose-950/50 shadow-[0_0_24px_rgba(244,63,94,0.3)]'
            : 'border-indigo-500/40 bg-[#111022]'
        }`}
      >
        <div className="flex items-center gap-3">
          <ActionLogo name="cosmicLeviathan" size={40} />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold text-amber-200">
              {t('defendRealmTitle', lang)}
            </div>
            <div className="text-[11px] text-indigo-200/80">
              {lang === 'vi'
                ? `Đã tiêu diệt: ${g.leviathansDefeated} Quái Thú Hư Không`
                : `Defeated: ${g.leviathansDefeated} Outer Void Leviathans`}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onLaunchLeviathanBattle}
          data-testid="launch-leviathan-battle-btn"
          className="mt-2.5 w-full rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 px-3 py-2.5 text-xs font-extrabold text-white shadow transition hover:brightness-110"
        >
          {t('defendRealmBtn', lang)}
        </button>
      </div>

      {/* Seed New Humanity (5 Neo-Realms) */}
      <div className="space-y-2.5 rounded-2xl border border-amber-400/30 bg-[#111022] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ActionLogo name="seedHumanity" size={32} />
            <div>
              <div className="text-xs font-extrabold text-amber-200">
                {t('seedHumanityTitle', lang)}
              </div>
              <div className="text-[10px] text-indigo-300">
                {t('godWorldPopLabel', lang)}: {formatPowerNumber(g.worldPopulation, lang)}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSeedHumanity('ALL')}
            data-testid="seed-all-realms-btn"
            className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-emerald-500"
          >
            {t('seedHumanityBtn', lang)} (800B)
          </button>
        </div>

        <div className="grid grid-cols-1 gap-1.5">
          {NEO_REALMS.map((realm) => {
            const popObj = g.realms.find((r) => r.countryCode === realm.countryCode);
            const pop = popObj?.population ?? 0;
            return (
              <div
                key={realm.countryCode}
                className="flex items-center justify-between rounded-xl border border-indigo-500/20 bg-[#09090f]/80 px-2.5 py-2"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-indigo-100">
                    {l(realm.name, lang)}
                  </div>
                  <div className="text-[10px] text-amber-300">
                    {formatPowerNumber(pop, lang)}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSeedHumanity(realm.countryCode)}
                  className="shrink-0 rounded-lg border border-emerald-400/40 bg-emerald-950/60 px-2 py-1 text-[10px] font-bold text-emerald-200 hover:bg-emerald-900/70"
                >
                  +Seed (220B)
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3 World Laws */}
      <div className="space-y-2 rounded-2xl border border-amber-400/30 bg-[#111022] p-3.5">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
          {t('worldLawsTitle', lang)}
        </div>
        <div className="space-y-2">
          {WORLD_LAWS.map((law) => {
            const active = g.worldLaw === law.id;
            return (
              <button
                key={law.id}
                type="button"
                onClick={() => onSetWorldLaw(law.id)}
                data-testid={`world-law-${law.id}`}
                className={`flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition ${
                  active
                    ? 'border-amber-400 bg-amber-500/15 ring-1 ring-amber-400/40'
                    : 'border-indigo-500/20 bg-[#09090f]/75 hover:border-amber-400/40'
                }`}
              >
                <ActionLogo name={law.icon} size={34} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-white">{l(law.name, lang)}</span>
                    {active && (
                      <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-200">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[10px] leading-snug text-indigo-200/80">
                    {l(law.effectSummary, lang)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Divine Interventions */}
      <div className="space-y-2 rounded-2xl border border-amber-400/30 bg-[#111022] p-3.5">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
          {t('divineActionsTitle', lang)}
        </div>
        <div className="grid grid-cols-1 gap-2">
          <button
            type="button"
            onClick={() => onPerformGodAction('miracle')}
            data-testid="god-action-miracle"
            className="flex items-center gap-3 rounded-xl border border-amber-400/40 bg-amber-950/35 p-2.5 text-left hover:bg-amber-900/40"
          >
            <ActionLogo name="divineMiracle" size={36} />
            <div className="flex-1">
              <div className="text-xs font-extrabold text-amber-100">
                {t('divineMiracleBtn', lang)}
              </div>
              <div className="text-[10px] text-amber-200/80">
                {lang === 'vi' ? '+Đức Tin · +Dân số · +Thần Lực' : '+Faith · +Population · +Divine Power'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onPerformGodAction('cataclysm')}
            data-testid="god-action-cataclysm"
            className="flex items-center gap-3 rounded-xl border border-rose-500/40 bg-rose-950/35 p-2.5 text-left hover:bg-rose-900/40"
          >
            <ActionLogo name="divineCataclysm" size={36} />
            <div className="flex-1">
              <div className="text-xs font-extrabold text-rose-100">
                {t('divineCataclysmBtn', lang)}
              </div>
              <div className="text-[10px] text-rose-200/80">
                {lang === 'vi' ? '+Nỗi Sợ · Cống nạp Thần Lực cực đại' : '+Dread · Massive Tribute Divine Power'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onPerformGodAction('prophet')}
            data-testid="god-action-prophet"
            className="flex items-center gap-3 rounded-xl border border-indigo-400/40 bg-indigo-950/40 p-2.5 text-left hover:bg-indigo-900/50"
          >
            <ActionLogo name="divineProphet" size={36} />
            <div className="flex-1">
              <div className="text-xs font-extrabold text-indigo-100">
                {t('divineProphetBtn', lang)}
              </div>
              <div className="text-[10px] text-indigo-200/80">
                {lang === 'vi' ? 'Đẩy nhanh tiến hóa Kỷ nguyên & Đức Tin' : 'Accelerates Era progression & devotion'}
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* 3 Cosmic Megastructures */}
      <div className="space-y-2 rounded-2xl border border-amber-400/30 bg-[#111022] p-3.5">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
          {t('megastructuresTitle', lang)} ({g.megastructures.length}/3)
        </div>
        <div className="space-y-2">
          {COSMIC_MEGASTRUCTURES.map((ms) => {
            const built = g.megastructures.includes(ms.id);
            const canAfford = g.divinePower >= ms.costDivinePower;
            return (
              <div
                key={ms.id}
                className="flex items-center gap-3 rounded-xl border border-indigo-500/25 bg-[#09090f]/80 p-2.5"
              >
                <ActionLogo name={ms.icon} size={38} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-extrabold text-amber-100">
                    {l(ms.name, lang)}
                  </div>
                  <div className="text-[10px] text-indigo-200/80">
                    +{formatPowerNumber(ms.centuryPowerBonus, lang)} / 100y
                  </div>
                </div>
                {built ? (
                  <span className="rounded-lg border border-emerald-400/60 bg-emerald-950/70 px-2 py-1 text-[10px] font-extrabold text-emerald-300">
                    {t('builtBadge', lang)}
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onBuildMegastructure(ms.id)}
                    data-testid={`build-mega-${ms.id}`}
                    className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[10px] font-extrabold ${
                      canAfford
                        ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {formatPowerNumber(ms.costDivinePower, lang)}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Enter Eternal Slumber (Conclude Playthrough & Unlock Godhood Ribbon) */}
      <div className="rounded-2xl border border-amber-400/40 bg-gradient-to-r from-[#18142c] to-[#0b0a14] p-3.5">
        <div className="flex items-start gap-3">
          <ActionLogo name="eternalSlumber" size={40} />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-extrabold text-amber-200">
              {t('eternalSlumberTitle', lang)}
            </div>
            <p className="mt-0.5 text-[11px] leading-relaxed text-indigo-200/80">
              {t('eternalSlumberDesc', lang)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onEnterEternalSlumber}
          data-testid="enter-eternal-slumber-btn"
          className="mt-3 w-full rounded-xl border border-amber-400/70 bg-amber-500/20 px-3 py-2 text-xs font-extrabold text-amber-200 transition hover:bg-amber-500/30"
        >
          {t('eternalSlumberBtn', lang)}
        </button>
      </div>
    </div>
  );
};
