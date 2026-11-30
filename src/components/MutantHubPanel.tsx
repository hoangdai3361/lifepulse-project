import React, { useState } from 'react';
import { l, t } from '../data/i18n';
import {
  DESTRUCTIBLE_CITIES,
  getMutantArchetypeSpec,
  getMutantEvolutionStage,
  HUMANITY_POWER_THRESHOLD,
  MUTANT_CLASS_KITS,
  MUTANT_SIDE_GIGS,
  SOUL_CONSUMPTION_OPS,
} from '../data/mutant';
import {
  BULLET_HELL_TIERS,
  computeBulletHellAutoResolveChance,
  computeDestroyHumanityScaling,
  hasClaimedBulletHellWaveRewardThisYear,
} from '../game/bulletHellEngine';
import { getDestroyHumanityRequirements, isMutantAwakened } from '../game/mutantEngine';
import type {
  BulletHellTierNumber,
  Currency,
  Language,
  LifeState,
  MutantMinigameKind,
} from '../types';
import { formatCurrency, formatPowerNumber, getYearlyActionCount } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface MutantHubPanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onSoulConsume: (opId: 'stalk_isolated' | 'drain_district' | 'mass_siphon') => void;
  onDestroyCity: (cityId: string) => void;
  onEngageWave: (waveNumber: number) => void;
  onAutoResolveWave?: (tier: BulletHellTierNumber) => void;
  onMutantSideGig: (gigId: string) => void;
  onStartCombat: (enemyType: 'rival_mutant' | 'ai_robot', rivalId?: string) => void;
  onAttemptBreakout: () => void;
  onDestroyHumanity: () => void;
  onLaunchMutantMinigame: (kind: MutantMinigameKind) => void;
}

type HubTab = 'souls' | 'cities' | 'combat' | 'gigs';

export const MutantHubPanel: React.FC<MutantHubPanelProps> = ({
  life,
  lang,
  currency,
  onSoulConsume,
  onDestroyCity,
  onEngageWave,
  onAutoResolveWave,
  onMutantSideGig,
  onStartCombat,
  onAttemptBreakout,
  onDestroyHumanity,
  onLaunchMutantMinigame,
}) => {
  const [tab, setTab] = useState<HubTab>('souls');
  const m = life.mutant;
  if (!life.isMutant || !m) return null;

  const awakened = isMutantAwakened(life);
  const archetype = getMutantArchetypeSpec(m.archetype);
  const classKit = MUTANT_CLASS_KITS[m.archetype];
  const stage = getMutantEvolutionStage(m.power);
  const destroyReq = getDestroyHumanityRequirements(life);
  const strongerThanHumanity = destroyReq.unlocked;
  const destroyScaling = strongerThanHumanity
    ? computeDestroyHumanityScaling(m.power)
    : null;
  const pctToThreshold = Math.min(
    100,
    Math.round((m.power / HUMANITY_POWER_THRESHOLD) * 100)
  );
  const trainLocked = Boolean(
    life.mutantTrainingThisYear || getYearlyActionCount(life, 'mutant_training') >= 1
  );
  const activeRivals = m.activeRivals.filter((r) => !r.defeated);

  return (
    <div className="space-y-4 text-zinc-100" data-testid="mutant-hub-panel">
      {/* Containment Lockout Banner */}
      {m.containmentCaptured && (
        <div className="rounded-3xl border-2 border-rose-500 bg-gradient-to-br from-rose-950 via-red-950 to-zinc-950 p-4 shadow-lg shadow-rose-950/60">
          <div className="flex items-start gap-3">
            <ActionLogo name="containmentBreakout" size={46} />
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-black uppercase tracking-wide text-rose-300">
                {t('containmentCapturedTitle', lang)}
              </h4>
              <p className="mt-1 text-xs text-rose-100/85">
                {t('containmentCapturedDesc', lang)}
              </p>
              <button
                type="button"
                onClick={onAttemptBreakout}
                className="mt-3 w-full rounded-2xl bg-gradient-to-r from-rose-600 to-purple-600 py-2.5 text-xs font-black uppercase tracking-wider text-white shadow-md hover:from-rose-500 hover:to-purple-500 active:scale-[0.98]"
              >
                {t('attemptBreakoutBtn', lang)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRE-AWAKENING DORMANT LOCK STATE (< Awakening Age 10-16) */}
      {!awakened && (
        <div
          className="rounded-3xl border border-purple-500/60 bg-gradient-to-br from-slate-950 via-purple-950/70 to-slate-950 p-4 space-y-3 shadow-xl"
          data-testid="mutant-dormant-banner"
        >
          <div className="flex items-start gap-3">
            <ActionLogo name="mutantAwakening" size={48} />
            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-lg border border-amber-400/60 bg-amber-500/15 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-300">
                {t('mutantDormantBadge', lang)}
              </span>
              <h3 className="mt-1 text-base font-black text-white">
                {t('mutantDormantTitle', lang)}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-purple-100/85">
                {t('mutantDormantDesc', lang)}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 rounded-2xl border border-purple-800/60 bg-black/40 p-3 text-center text-[11px] font-bold">
            <div>
              <div className="text-[10px] text-zinc-400">{t('ageLabel', lang)}</div>
              <div className="text-sm font-black text-white">{life.age}</div>
            </div>
            <div>
              <div className="text-[10px] text-zinc-400">
                {lang === 'vi' ? 'Cửa sổ Thức tỉnh' : 'Awakening Window'}
              </div>
              <div className="text-sm font-black text-amber-300">
                {lang === 'vi' ? '10 – 16 tuổi' : 'Ages 10 – 16'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Archetype, Class Kit & Power Overview */}
      {awakened && (
        <div className="rounded-3xl border border-purple-700/60 bg-gradient-to-br from-zinc-950 via-purple-950/60 to-rose-950/40 p-4 shadow-xl space-y-3">
          <div className="flex items-center gap-3">
            <ActionLogo name="mutantHub" size={48} />
            <div className="min-w-0 flex-1">
              <span
                className={`inline-block rounded-lg border px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${stage.badgeColor}`}
              >
                {l(stage.label, lang)}
              </span>
              <h3 className="mt-1 truncate text-base font-black text-white">
                {l(archetype.name, lang)}
              </h3>
              <p className="text-[11px] text-purple-200/80">
                {l(archetype.description, lang)}
              </p>
            </div>
          </div>

          {/* Class Combat Kit Summary */}
          <div
            className="rounded-2xl border border-purple-800/60 bg-black/45 p-3 space-y-1.5 text-[11px]"
            data-testid="mutant-class-kit-card"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-300">
                {t('mutantClassPassiveLabel', lang)}: {l(classKit.passiveTitle, lang)}
              </span>
            </div>
            <p className="text-[10px] leading-snug text-zinc-300">
              {l(classKit.passiveDesc, lang)}
            </p>
            <div className="pt-1 border-t border-purple-900/50 flex flex-col gap-0.5 text-[10px]">
              <div>
                <span className="font-bold text-fuchsia-300">
                  {t('mutantClassPrimaryLabel', lang)}:
                </span>{' '}
                <span className="text-zinc-200">{l(classKit.primaryTitle, lang)}</span>
              </div>
              <div>
                <span className="font-bold text-rose-300">
                  {t('mutantClassActiveLabel', lang)}:
                </span>{' '}
                <span className="text-zinc-200">{l(classKit.activeTitle, lang)}</span>
              </div>
            </div>
          </div>

          {/* Power Progress toward 8.4 Billion */}
          <div className="rounded-2xl border border-purple-800/70 bg-black/45 p-3">
            <div className="flex items-center justify-between text-xs font-black">
              <span className="text-fuchsia-300">
                {t('powerBarLabel', lang)}: {formatPowerNumber(m.power, lang)}
              </span>
              <span className="text-[11px] text-zinc-400">
                {t('humanityThresholdLabel', lang)}: 8.4B
              </span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-zinc-900">
              <div
                className={`h-full rounded-full transition-all ${
                  strongerThanHumanity
                    ? 'bg-gradient-to-r from-amber-400 via-rose-500 to-fuchsia-500'
                    : 'bg-gradient-to-r from-purple-600 via-fuchsia-500 to-rose-500'
                }`}
                style={{ width: `${Math.max(4, pctToThreshold)}%` }}
              />
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
              <div className="rounded-xl bg-zinc-900/90 py-1.5">
                <div className="text-[10px] text-zinc-400">
                  {t('globalThreatLabel', lang)}
                </div>
                <div className="text-rose-400">{m.threatLevel}%</div>
              </div>
              <div className="rounded-xl bg-zinc-900/90 py-1.5">
                <div className="text-[10px] text-zinc-400">
                  {t('statSanity', lang)}
                </div>
                <div className="text-purple-300">{life.sanity}%</div>
              </div>
              <div className="rounded-xl bg-zinc-900/90 py-1.5">
                <div className="text-[10px] text-zinc-400">
                  {l({ en: 'Cities Fallen', vi: 'Thành phố Hủy' }, lang)}
                </div>
                <div className="text-amber-300">
                  {m.destroyedCities.length}/{DESTRUCTIBLE_CITIES.length}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Playable Mutant Minigames Strip */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
              {t('mutantMinigamesSection', lang)}
            </h4>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                disabled={m.containmentCaptured || trainLocked}
                onClick={() => onLaunchMutantMinigame('soul_siphon_harvest')}
                data-testid="mutant-mg-soul-harvest"
                className="flex flex-col items-center gap-1 rounded-2xl border border-rose-700/60 bg-zinc-900/90 p-2 text-center transition hover:border-rose-400 active:scale-95 disabled:opacity-45"
              >
                <ActionLogo name="soulHarvestGame" size={32} />
                <span className="text-[10px] font-extrabold leading-tight text-rose-200">
                  {t('mgSoulHarvestTitle', lang)}
                </span>
              </button>
              <button
                type="button"
                disabled={m.containmentCaptured}
                onClick={() => onLaunchMutantMinigame('genetic_stabilize')}
                data-testid="mutant-mg-sanity-sync"
                className="flex flex-col items-center gap-1 rounded-2xl border border-emerald-700/60 bg-zinc-900/90 p-2 text-center transition hover:border-emerald-400 active:scale-95 disabled:opacity-45"
              >
                <ActionLogo name="sanityStabilize" size={32} />
                <span className="text-[10px] font-extrabold leading-tight text-emerald-200">
                  {t('mgSanitySyncTitle', lang)}
                </span>
              </button>
              <button
                type="button"
                disabled={m.containmentCaptured}
                onClick={() => onLaunchMutantMinigame('mind_infiltration')}
                data-testid="mutant-mg-mind-grid"
                className="flex flex-col items-center gap-1 rounded-2xl border border-purple-700/60 bg-zinc-900/90 p-2 text-center transition hover:border-purple-400 active:scale-95 disabled:opacity-45"
              >
                <ActionLogo name="mindInfiltration" size={32} />
                <span className="text-[10px] font-extrabold leading-tight text-purple-200">
                  {t('mgMindInfiltrationTitle', lang)}
                </span>
              </button>
            </div>
          </div>

          {/* FINAL WAR: DESTROY HUMANITY 4-PHASE BOSS RUSH (MULTI-GATE) */}
          <div>
            {strongerThanHumanity && destroyScaling ? (
              <div className="rounded-2xl border-2 border-amber-400 bg-gradient-to-r from-red-950/90 via-rose-950/90 to-purple-950/90 p-3 space-y-2 shadow-lg shadow-rose-950/70">
                <div className="flex items-center gap-2.5">
                  <ActionLogo name="destroyHumanityBoss" size={40} />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black uppercase tracking-wider text-amber-300">
                      {t('destroyHumanityBossTitle', lang)}
                    </div>
                    <div className="text-[10px] text-rose-100/90">
                      {lang === 'vi'
                        ? `4 Giai đoạn Liên hoàn · Hệ số Sức mạnh: HP ×${destroyScaling.hpMultiplier} · Sát thương ×${destroyScaling.damageMultiplier}`
                        : `4-Phase Boss Rush · Power Scaling: HP ×${destroyScaling.hpMultiplier} · DMG ×${destroyScaling.damageMultiplier}`}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={m.containmentCaptured}
                  onClick={onDestroyHumanity}
                  data-testid="destroy-humanity-btn"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600 py-2.5 text-xs font-black uppercase tracking-wider text-slate-950 shadow-md transition hover:brightness-110 active:scale-[0.98] disabled:opacity-45"
                >
                  <span>{t('destroyHumanityBtn', lang)}</span>
                </button>
              </div>
            ) : (
              <div
                className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-3 space-y-1.5"
                data-testid="destroy-humanity-checklist"
              >
                <div className="text-[11px] font-black text-amber-300">
                  🔒 {t('destroyHumanityGateChecklistTitle', lang)}
                </div>
                <div className="grid grid-cols-1 gap-1 text-[10px] font-bold">
                  <div className={destroyReq.powerMet ? 'text-emerald-400' : 'text-zinc-400'}>
                    {destroyReq.powerMet ? '✓' : '•'} {t('destroyHumanityGatePower', lang)}
                  </div>
                  <div className={destroyReq.yearsMet ? 'text-emerald-400' : 'text-zinc-400'}>
                    {destroyReq.yearsMet ? '✓' : '•'} {t('destroyHumanityGateYears', lang)} (
                    {destroyReq.yearsSinceAwakening}/5)
                  </div>
                  <div className={destroyReq.raidsMet ? 'text-emerald-400' : 'text-zinc-400'}>
                    {destroyReq.raidsMet ? '✓' : '•'} {t('destroyHumanityGateRaids', lang)} (
                    {destroyReq.raidsDefeated}/2)
                  </div>
                  <div className="text-zinc-400">
                    • {t('destroyHumanityGateBattle', lang)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sub-navigation Tabs (Locked until Awakened) */}
      {awakened && (
        <>
          <div className="grid grid-cols-4 gap-1.5 rounded-2xl border border-zinc-800 bg-zinc-950 p-1">
            {(
              [
                { id: 'souls', label: { en: 'Souls', vi: 'Linh hồn' } },
                { id: 'cities', label: { en: 'Cities & War', vi: 'Phá hủy' } },
                { id: 'combat', label: { en: 'Combat', vi: 'Chiến đấu' } },
                { id: 'gigs', label: { en: 'Dark Gigs', vi: 'Phi vụ (6)' } },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`rounded-xl py-2 text-[11px] font-extrabold transition ${
                  tab === item.id
                    ? 'bg-gradient-to-r from-purple-700 to-rose-600 text-white shadow'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                {l(item.label, lang)}
              </button>
            ))}
          </div>

          {/* TAB 1: SOUL CONSUMPTION */}
          {tab === 'souls' && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-300">
                {t('soulConsumptionSection', lang)}
              </h4>
              {trainLocked && (
                <div
                  className="rounded-xl border border-amber-500/50 bg-amber-950/60 px-3 py-2 text-[11px] font-bold text-amber-200"
                  data-testid="mutant-train-year-locked"
                >
                  {t('mutantTrainYearLocked', lang)}
                </div>
              )}
              {SOUL_CONSUMPTION_OPS.map((op) => {
                const unlocked = m.power >= op.minPowerRequired;
                return (
                  <button
                    key={op.id}
                    type="button"
                    disabled={!unlocked || m.containmentCaptured || trainLocked}
                    onClick={() => onSoulConsume(op.id)}
                    data-testid={`soul-op-${op.id}`}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      unlocked && !m.containmentCaptured && !trainLocked
                        ? 'border-purple-700/70 bg-zinc-900/95 hover:border-fuchsia-500 active:scale-[0.99]'
                        : 'cursor-not-allowed border-zinc-800 bg-zinc-950/60 opacity-50'
                    }`}
                  >
                    <ActionLogo name="soulOrb" size={42} />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-white">
                        {l(op.title, lang)}
                      </div>
                      <div className="mt-0.5 text-[11px] text-zinc-400">
                        {l(op.description, lang)}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-2 text-[10px] font-bold">
                        <span className="text-fuchsia-300">
                          +{formatPowerNumber(op.basePowerGain, lang)} {t('powerBarLabel', lang)}
                        </span>
                        <span className="text-rose-400">
                          {op.sanityDelta} {t('statSanity', lang)}
                        </span>
                        <span className="text-amber-300">
                          +{op.threatDelta}% {t('globalThreatLabel', lang)}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-black text-fuchsia-300">
                      {unlocked ? '→' : '🔒'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* TAB 2: 12 REAL CITIES & 4 MILITARY WAVES */}
          {tab === 'cities' && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  {t('militaryWavesSection', lang)} ({m.militaryWavesDefeated}/4)
                </h4>
                {BULLET_HELL_TIERS.map((tierSpec) => {
                  const clearedManually = Boolean(
                    m.clearedBulletHellTiers?.includes(tierSpec.tier)
                  );
                  const defeated = m.militaryWavesDefeated >= tierSpec.tier;
                  const unlocked =
                    tierSpec.tier === 1 || m.militaryWavesDefeated >= tierSpec.tier - 1;
                  const enoughPower = m.power >= tierSpec.recommendedPower;
                  const autoOdds = Math.round(
                    computeBulletHellAutoResolveChance(m.power, tierSpec.tier) * 100
                  );

                  return (
                    <div
                      key={tierSpec.tier}
                      className={`rounded-2xl border p-3 space-y-2.5 transition ${
                        defeated
                          ? 'border-emerald-700/60 bg-emerald-950/25'
                          : unlocked
                          ? 'border-rose-600/60 bg-zinc-900'
                          : 'border-zinc-800 bg-zinc-950/60 opacity-60'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <ActionLogo name="bulletHell" size={40} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="text-xs font-extrabold text-white">
                              {l(tierSpec.name, lang)}
                            </span>
                            {defeated && (
                              <span className="rounded-md bg-emerald-700 px-1.5 py-0.5 text-[9px] font-black text-white">
                                {t('bulletHellClearedBadge', lang)}
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 text-[11px] text-zinc-400">
                            {l(tierSpec.description, lang)}
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-2 text-[10px] font-bold">
                            <span className={enoughPower ? 'text-emerald-300' : 'text-rose-400'}>
                              Rec: {formatPowerNumber(tierSpec.recommendedPower, lang)}
                            </span>
                            <span className="text-fuchsia-300">
                              +{formatPowerNumber(tierSpec.powerReward, lang)}
                            </span>
                            <span className="text-amber-300">
                              +{formatCurrency(tierSpec.cashSalvageUsd, currency, lang)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={!unlocked || m.containmentCaptured}
                          data-testid={`launch-bullet-hell-tier-${tierSpec.tier}`}
                          onClick={() => onEngageWave(tierSpec.tier)}
                          className="flex-1 rounded-xl bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 disabled:opacity-40 py-2 px-3 text-[11px] font-extrabold text-white transition cursor-pointer"
                        >
                          {t('bulletHellPlayBtn', lang)}
                        </button>
                        {clearedManually && onAutoResolveWave && (() => {
                          const waveRewardClaimed = hasClaimedBulletHellWaveRewardThisYear(life);
                          return (
                            <button
                              type="button"
                              disabled={m.containmentCaptured || waveRewardClaimed}
                              data-testid={`autoresolve-bullet-hell-tier-${tierSpec.tier}`}
                              onClick={() => onAutoResolveWave(tierSpec.tier)}
                              className={`rounded-xl border py-2 px-2.5 text-[11px] font-bold transition shrink-0 ${
                                waveRewardClaimed
                                  ? 'bg-zinc-800/80 border-zinc-600/60 text-zinc-400 cursor-not-allowed'
                                  : 'bg-emerald-900/70 hover:bg-emerald-800 border-emerald-500/50 text-emerald-200 cursor-pointer disabled:opacity-40'
                              }`}
                            >
                              {waveRewardClaimed
                                ? t('completedThisYearBadge', lang)
                                : `${t('autoResolveBtn', lang)} (${autoOdds}%)`}
                            </button>
                          );
                        })()}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-rose-300">
                  {t('cityDestructionSection', lang)}
                </h4>
                <div className="space-y-2">
                  {DESTRUCTIBLE_CITIES.map((city) => {
                    const obliterated = m.destroyedCities.includes(city.id);
                    const enoughPower = m.power >= city.requiredPower;
                    const diffBadgeLabel =
                      city.difficultyTier === 'megacity'
                        ? t('cityDifficultyMegacity', lang)
                        : city.difficultyTier === 'capital'
                        ? t('cityDifficultyHigh', lang)
                        : t('cityDifficultyModerate', lang);
                    const diffBadgeClass =
                      city.difficultyTier === 'megacity'
                        ? 'bg-rose-900/90 text-rose-200 border border-rose-500/60'
                        : city.difficultyTier === 'capital'
                        ? 'bg-amber-900/80 text-amber-200 border border-amber-500/50'
                        : 'bg-sky-900/80 text-sky-200 border border-sky-500/50';
                    return (
                      <div
                        key={city.id}
                        data-testid={`city-card-${city.id}`}
                        className={`flex items-center justify-between gap-3 rounded-2xl border p-3 ${
                          obliterated
                            ? 'border-zinc-800 bg-zinc-950/50 opacity-60'
                            : 'border-rose-900/70 bg-zinc-900/95'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <ActionLogo name="cityDestroy" size={38} />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="truncate text-xs font-extrabold text-white">
                                {l(city.name, lang)}
                              </span>
                              <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[9px] font-bold text-zinc-300">
                                {city.countryCode}
                              </span>
                              <span
                                className={`rounded px-1.5 py-0.5 text-[9px] font-black ${diffBadgeClass}`}
                              >
                                {diffBadgeLabel}
                              </span>
                            </div>
                            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-zinc-400">
                              <span>
                                {t('cityPopulationLabel', lang)}:{' '}
                                <strong className="text-zinc-200">
                                  {l(city.populationLabel, lang)}
                                </strong>
                              </span>
                              <span>
                                {t('cityDefenseLabel', lang)}:{' '}
                                <strong className="text-amber-300">
                                  {city.defenseStrength}/100
                                </strong>
                              </span>
                            </div>
                            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[10px]">
                              <span className="text-zinc-400">
                                {t('cityRecPowerLabel', lang)}:{' '}
                                <span
                                  className={
                                    enoughPower
                                      ? 'text-emerald-300 font-bold'
                                      : 'text-rose-400 font-bold'
                                  }
                                >
                                  {formatPowerNumber(city.requiredPower, lang)}
                                </span>
                              </span>
                              <span className="font-bold text-fuchsia-300">
                                +{formatPowerNumber(city.soulPowerYield, lang)} · +
                                {formatCurrency(city.cashPlunderUsd, currency, lang)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {obliterated ? (
                          <span className="shrink-0 rounded-lg bg-rose-950 px-2 py-1 text-[10px] font-black text-rose-300">
                            {t('cityDestroyedBadge', lang)}
                          </span>
                        ) : (
                          <button
                            type="button"
                            disabled={m.containmentCaptured}
                            data-testid={`assault-city-${city.id}`}
                            onClick={() => onDestroyCity(city.id)}
                            className={`shrink-0 rounded-xl px-3 py-2 text-[11px] font-extrabold text-white transition active:scale-[0.97] ${
                              enoughPower
                                ? 'bg-rose-600 hover:bg-rose-500'
                                : 'bg-zinc-700 hover:bg-zinc-600'
                            }`}
                          >
                            {t('destroyCityBtn', lang)}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: RIVAL MUTANTS & AI HUNTER ROBOTS COMBAT */}
          {tab === 'combat' && (
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-300">
                {t('mutantCombatSection', lang)}
              </h4>

              <button
                type="button"
                disabled={m.containmentCaptured}
                onClick={() => onStartCombat('ai_robot')}
                data-testid="fight-ai-robot-btn"
                className="flex w-full items-center gap-3 rounded-2xl border border-sky-700/70 bg-gradient-to-r from-slate-900 to-zinc-900 p-3.5 text-left transition hover:border-sky-400 active:scale-[0.99] disabled:opacity-50"
              >
                <ActionLogo name="aiRobot" size={44} />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-black text-sky-300">
                    {t('fightAiRobotBtn', lang)}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">
                    {l(
                      {
                        en: `Intercept coalition Hunter-Killer Mechs (${m.robotsDestroyed} destroyed). High cash salvage & Power surge.`,
                        vi: `Chặn đánh Robot Săn Dị Nhân AI (${m.robotsDestroyed} đã hạ). Thu linh kiện triệu đô & tăng Sức mạnh.`,
                      },
                      lang
                    )}
                  </div>
                </div>
                <span className="text-xs font-black text-sky-300">⚔</span>
              </button>

              <div className="space-y-2">
                {activeRivals.map((rival) => {
                  const rArch = getMutantArchetypeSpec(rival.archetype);
                  return (
                    <button
                      key={rival.id}
                      type="button"
                      disabled={m.containmentCaptured}
                      onClick={() => onStartCombat('rival_mutant', rival.id)}
                      data-testid={`fight-rival-${rival.id}`}
                      className="flex w-full items-center gap-3 rounded-2xl border border-purple-700/70 bg-zinc-900 p-3.5 text-left transition hover:border-fuchsia-400 active:scale-[0.99] disabled:opacity-50"
                    >
                      <ActionLogo name="mutantRival" size={44} />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black text-fuchsia-200">
                          {rival.name}
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          {l(rArch.name, lang)} · {t('powerBarLabel', lang)}:{' '}
                          <span className="font-bold text-rose-300">
                            {formatPowerNumber(rival.power, lang)}
                          </span>
                        </div>
                      </div>
                      <span className="rounded-xl bg-purple-700 px-2.5 py-1.5 text-[10px] font-black text-white">
                        {t('fightRivalMutantBtn', lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: 6 SECRET MUTANT SIDE GIGS */}
          {tab === 'gigs' && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-300">
                {t('mutantSideGigsSection', lang)}
              </h4>
              {MUTANT_SIDE_GIGS.map((gig) => {
                const unlocked = m.power >= gig.minPower;
                return (
                  <button
                    key={gig.id}
                    type="button"
                    disabled={!unlocked || m.containmentCaptured}
                    onClick={() => onMutantSideGig(gig.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      unlocked && !m.containmentCaptured
                        ? 'border-purple-800/80 bg-zinc-900 hover:border-purple-500 active:scale-[0.99]'
                        : 'cursor-not-allowed border-zinc-800 bg-zinc-950/60 opacity-50'
                    }`}
                  >
                    <ActionLogo name={gig.icon} size={42} />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold text-white">
                        {l(gig.title, lang)}
                      </div>
                      <div className="mt-0.5 text-[11px] text-zinc-400">
                        {l(gig.description, lang)}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-2 text-[10px] font-bold">
                        <span className="text-emerald-300">
                          ~{formatCurrency(gig.baseCashUsd, currency, lang)}
                        </span>
                        {gig.minPower > 0 && (
                          <span className={unlocked ? 'text-purple-300' : 'text-rose-400'}>
                            Req: {formatPowerNumber(gig.minPower, lang)}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-black text-purple-300">
                      {unlocked ? '→' : '🔒'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};
