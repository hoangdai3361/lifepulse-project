import React, { useState } from 'react';
import {
  BACKGROUND_LABELS,
  BACKGROUND_PERKS,
  COUNTRIES,
  GENDER_LABELS,
  generateRandomName,
  l,
  t,
} from '../data/i18n';
import { MUTANT_ARCHETYPES } from '../data/mutant';
import { getNepoRankSpec, NEPO_RANKS } from '../data/nepo';
import {
  buildRandomNewLifeConfig,
  isValidAdminCreatorCode,
  type NewLifeConfig,
} from '../game/engine';
import type {
  EyeColorId,
  FamilyDynamicType,
  Gender,
  HairColorId,
  Language,
  LifeClass,
  MutantArchetype,
  NepoRankId,
  SkinToneId,
} from '../types';
import {
  getAvatarTierLabel,
  resolveAvatarLooksTier,
} from '../utils/avatarProfile';
import {
  loadAdminCreatorUnlocked,
  persistAdminCreatorUnlocked,
} from '../utils/format';
import { ActionLogo } from './ActionIcons';
import {
  EYE_COLOR_LIST,
  EYE_COLOR_PALETTES,
  HAIR_COLOR_LIST,
  HAIR_COLOR_PALETTES,
  pickDefaultAppearanceForCountry,
  PlayerAvatar,
  SKIN_TONE_LIST,
  SKIN_TONE_PALETTES,
} from './PlayerAvatar';

interface CharacterCreatorModalProps {
  lang: Language;
  onStart: (config: NewLifeConfig) => void;
  onCancel?: () => void;
  canCancel?: boolean;
  targetSlotNumber?: number;
  onOpenSaveSlots?: () => void;
  onOpenRibbonGallery?: () => void;
  initialAdminUnlocked?: boolean;
  onUnlockAdmin?: () => void;
}

const LIFE_CLASSES: LifeClass[] = ['poor', 'average', 'middle', 'wealthy', 'elite'];

const FAMILY_DYNAMICS: Array<{
  id: FamilyDynamicType;
  labelKey:
    | 'familyDynamicLoving'
    | 'familyDynamicDivorced'
    | 'familyDynamicAbusive'
    | 'familyDynamicParentless'
    | 'familyDynamicOrphan';
  hintKey:
    | 'familyDynamicLovingHint'
    | 'familyDynamicDivorcedHint'
    | 'familyDynamicAbusiveHint'
    | 'familyDynamicParentlessHint'
    | 'familyDynamicOrphanHint';
}> = [
  { id: 'loving', labelKey: 'familyDynamicLoving', hintKey: 'familyDynamicLovingHint' },
  { id: 'divorced', labelKey: 'familyDynamicDivorced', hintKey: 'familyDynamicDivorcedHint' },
  { id: 'abusive', labelKey: 'familyDynamicAbusive', hintKey: 'familyDynamicAbusiveHint' },
  { id: 'parentless', labelKey: 'familyDynamicParentless', hintKey: 'familyDynamicParentlessHint' },
  { id: 'orphan', labelKey: 'familyDynamicOrphan', hintKey: 'familyDynamicOrphanHint' },
];

export const CharacterCreatorModal: React.FC<CharacterCreatorModalProps> = ({
  lang,
  onStart,
  onCancel,
  canCancel = false,
  targetSlotNumber,
  onOpenSaveSlots,
  onOpenRibbonGallery,
  initialAdminUnlocked = false,
  onUnlockAdmin,
}) => {
  const [config, setConfig] = useState<NewLifeConfig>(() => buildRandomNewLifeConfig());
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(
    () => Boolean(initialAdminUnlocked) || loadAdminCreatorUnlocked()
  );
  const [showAdminPrompt, setShowAdminPrompt] = useState(false);
  const [adminCodeInput, setAdminCodeInput] = useState('');
  const [adminCodeError, setAdminCodeError] = useState(false);

  const selectedCountry =
    COUNTRIES.find((c) => c.code === config.countryCode) ?? COUNTRIES[0];
  const selectedNepoRank = getNepoRankSpec(config.nepoRank ?? 'village');
  const activeFamilyDynamic: FamilyDynamicType = config.familyDynamic ?? 'loving';
  const activeDynamicMeta =
    FAMILY_DYNAMICS.find((d) => d.id === activeFamilyDynamic) ?? FAMILY_DYNAMICS[0];

  const previewTierLabel = getAvatarTierLabel(
    resolveAvatarLooksTier(config.stats.looks),
    config.gender
  );

  const handleRandomize = () => {
    if (!isAdminUnlocked) {
      setConfig((prev) => ({
        ...prev,
        name: generateRandomName(selectedCountry, prev.gender),
      }));
      return;
    }
    setConfig((prev) => ({
      ...buildRandomNewLifeConfig(),
      isMutant: prev.isMutant,
      mutantArchetype: prev.mutantArchetype,
    }));
  };

  const handleCountryChange = (code: string) => {
    const country = COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
    const nextIsRoyal =
      isAdminUnlocked && country.code === 'UK' ? Boolean(config.isUkRoyalty) : false;
    const appearance = pickDefaultAppearanceForCountry(country.code, {
      isUkRoyalty: nextIsRoyal,
    });
    setConfig((prev) => ({
      ...prev,
      countryCode: country.code,
      cityName: country.cities[0],
      name: generateRandomName(country, prev.gender),
      race: appearance.race,
      skinTone: appearance.skinTone,
      hairColor: appearance.hairColor,
      eyeColor: appearance.eyeColor,
      isUkRoyalty: nextIsRoyal,
    }));
  };

  const handleSkinToneChange = (skinTone: SkinToneId) => {
    setConfig((prev) => ({ ...prev, skinTone }));
  };

  const handleHairColorChange = (hairColor: HairColorId) => {
    setConfig((prev) => ({ ...prev, hairColor }));
  };

  const handleEyeColorChange = (eyeColor: EyeColorId) => {
    setConfig((prev) => ({ ...prev, eyeColor }));
  };

  const handleGenderChange = (gender: Gender) => {
    setConfig((prev) => ({
      ...prev,
      gender,
      name: generateRandomName(selectedCountry, gender),
    }));
  };

  const handleFamilyDynamicChange = (dynamic: FamilyDynamicType) => {
    setConfig((prev) => {
      const clearPrivilege = dynamic === 'orphan' || dynamic === 'parentless';
      return {
        ...prev,
        familyDynamic: dynamic,
        isUkRoyalty: clearPrivilege ? false : prev.isUkRoyalty,
        isNepoBaby: clearPrivilege ? false : prev.isNepoBaby,
        familyBackground: dynamic === 'orphan' ? 'poor' : prev.familyBackground,
      };
    });
  };

  const handleAdminUnlockSubmit = () => {
    if (isValidAdminCreatorCode(adminCodeInput)) {
      setIsAdminUnlocked(true);
      persistAdminCreatorUnlocked(true);
      onUnlockAdmin?.();
      setShowAdminPrompt(false);
      setAdminCodeError(false);
      setAdminCodeInput('');
    } else {
      setAdminCodeError(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdminUnlocked) {
      const rolledConfig = buildRandomNewLifeConfig(Math.random, {
        countryCode: config.countryCode,
        gender: config.gender,
        name: config.name,
      });
      onStart(rolledConfig);
      return;
    }
    onStart(config);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t('creatorTitle', lang)}
      data-testid="character-creator-modal"
      data-admin-unlocked={isAdminUnlocked ? 'true' : 'false'}
    >
      <div className="w-full max-w-[440px] max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`rounded-full ${
                isAdminUnlocked && config.isMutant
                  ? 'ring-3 ring-purple-500 shadow-lg shadow-purple-500/30'
                  : ''
              }`}
            >
              <ActionLogo
                name={
                  isAdminUnlocked && config.isMutant
                    ? 'mutant'
                    : isAdminUnlocked && config.isUkRoyalty
                    ? 'royalCrown'
                    : isAdminUnlocked && config.isNepoBaby
                    ? 'nepoCrown'
                    : 'newLife'
                }
                size={44}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                  {t('creatorTitle', lang)}
                </h2>
                {typeof targetSlotNumber === 'number' && (
                  <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 text-[10px] font-black uppercase">
                    {t('saveSlotLabel', lang)} {targetSlotNumber}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">{t('creatorSubtitle', lang)}</p>
            </div>
          </div>
          {canCancel && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors shrink-0"
            >
              {t('closeBtn', lang)}
            </button>
          )}
        </div>

        {(onOpenSaveSlots || onOpenRibbonGallery) && (
          <div className="grid grid-cols-2 gap-2 mb-4">
            {onOpenSaveSlots && (
              <button
                type="button"
                onClick={onOpenSaveSlots}
                className="flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-xl border border-sky-200 bg-sky-50/70 text-[11px] font-extrabold text-sky-900 hover:bg-sky-100/70 transition-colors"
              >
                <ActionLogo name="saveSlots" size={20} />
                <span className="truncate">{t('saveSlotsTitle', lang)}</span>
              </button>
            )}
            {onOpenRibbonGallery && (
              <button
                type="button"
                onClick={onOpenRibbonGallery}
                className="flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-xl border border-purple-200 bg-purple-50/70 text-[11px] font-extrabold text-purple-900 hover:bg-purple-100/70 transition-colors"
              >
                <ActionLogo name="ribbonGallery" size={20} />
                <span className="truncate">{t('ribbonGalleryBtn', lang)}</span>
              </button>
            )}
          </div>
        )}

        {/* Admin Mode Active Banner */}
        {isAdminUnlocked && (
          <div
            data-testid="admin-mode-badge"
            className="mb-4 rounded-2xl border border-emerald-300 bg-emerald-50/90 px-3.5 py-2.5 flex items-start gap-2.5"
          >
            <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white text-[11px] font-black shrink-0">
              ✓
            </span>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-emerald-950">
                {t('adminUnlockedBadge', lang)}
              </div>
              <div className="text-[11px] text-emerald-800/90 leading-snug">
                {t('adminModeSubtitle', lang)}
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label
              htmlFor="char-name-input"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              {t('fullName', lang)}
            </label>
            <div className="flex gap-2">
              <input
                id="char-name-input"
                type="text"
                value={config.name}
                maxLength={36}
                onChange={(e) => setConfig({ ...config, name: e.target.value })}
                className="flex-1 h-11 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-semibold text-slate-900 focus:bg-white focus:border-emerald-500 focus:outline-none"
                required
              />
              <button
                type="button"
                data-testid="randomize-creator-btn"
                onClick={handleRandomize}
                className="h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all whitespace-nowrap shrink-0"
              >
                {t('randomizeBtn', lang)}
              </button>
            </div>
          </div>

          {/* Gender */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              {t('gender', lang)}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['male', 'female', 'nonbinary'] as Gender[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  data-testid={`gender-btn-${g}`}
                  onClick={() => handleGenderChange(g)}
                  className={`h-10 rounded-xl text-xs font-semibold transition-all border ${
                    config.gender === g
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {l(GENDER_LABELS[g], lang)}
                </button>
              ))}
            </div>
          </div>

          {/* Country (and City in Admin Mode) */}
          <div className={isAdminUnlocked ? 'grid grid-cols-2 gap-2.5' : ''}>
            <div>
              <label
                htmlFor="country-select"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                {t('country', lang)}
              </label>
              <select
                id="country-select"
                value={config.countryCode}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {l(c.name, lang)}
                  </option>
                ))}
              </select>
            </div>
            {isAdminUnlocked && (
              <div>
                <label
                  htmlFor="city-select"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {lang === 'vi' ? 'Thành phố' : 'City'}
                </label>
                <select
                  id="city-select"
                  value={config.cityName.en}
                  onChange={(e) => {
                    const found =
                      selectedCountry.cities.find((ct) => ct.en === e.target.value) ??
                      selectedCountry.cities[0];
                    setConfig({ ...config, cityName: found });
                  }}
                  className="w-full h-11 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
                >
                  {selectedCountry.cities.map((ct) => (
                    <option key={ct.en} value={ct.en}>
                      {l(ct, lang)}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* LOCKED MODE: Random Roll Hint + Admin Unlock Trigger */}
          {!isAdminUnlocked && (
            <div className="space-y-2.5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-[11px] font-medium text-slate-600 leading-relaxed">
                {t('adminLockedHint', lang)}
              </div>

              {!showAdminPrompt ? (
                <button
                  type="button"
                  data-testid="admin-unlock-trigger-btn"
                  onClick={() => {
                    setShowAdminPrompt(true);
                    setAdminCodeError(false);
                  }}
                  className="w-full h-9 rounded-xl border border-slate-200 bg-white text-[11px] font-bold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  {t('adminUnlockBtn', lang)}
                </button>
              ) : (
                <div
                  data-testid="admin-passcode-box"
                  className="rounded-2xl border border-slate-300 bg-slate-50 p-3 space-y-2"
                >
                  <label
                    htmlFor="admin-code-input"
                    className="block text-xs font-bold text-slate-800"
                  >
                    {t('adminPasscodePrompt', lang)}
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="admin-code-input"
                      data-testid="admin-code-input"
                      type="password"
                      value={adminCodeInput}
                      placeholder={t('adminPasscodePlaceholder', lang)}
                      onChange={(e) => {
                        setAdminCodeInput(e.target.value);
                        if (adminCodeError) setAdminCodeError(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAdminUnlockSubmit();
                        }
                      }}
                      className="flex-1 h-10 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      data-testid="admin-code-submit-btn"
                      onClick={handleAdminUnlockSubmit}
                      className="h-10 px-3.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors shrink-0"
                    >
                      {t('adminPasscodeUnlockBtn', lang)}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAdminPrompt(false);
                        setAdminCodeInput('');
                        setAdminCodeError(false);
                      }}
                      className="h-10 px-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-100 shrink-0"
                    >
                      {t('adminPasscodeCancelBtn', lang)}
                    </button>
                  </div>
                  {adminCodeError && (
                    <div
                      data-testid="admin-code-error"
                      className="text-[11px] font-bold text-rose-600"
                    >
                      {t('adminPasscodeError', lang)}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ADMIN UNLOCKED CONTROLS */}
          {isAdminUnlocked && (
            <>
              {/* Mutant Toggle & Archetype */}
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({
                      ...prev,
                      isMutant: !prev.isMutant,
                      mutantArchetype: prev.mutantArchetype ?? 'soul_reaper',
                    }))
                  }
                  data-testid="mutant-toggle-btn"
                  className={`w-full flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                    config.isMutant
                      ? 'bg-purple-950 text-white border-purple-500 shadow-md'
                      : 'bg-purple-50 text-purple-950 border-purple-200 hover:bg-purple-100'
                  }`}
                >
                  <ActionLogo name="mutant" size={38} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-extrabold">{t('geneticAnomalyLabel', lang)}</div>
                    <div
                      className={`text-[11px] ${
                        config.isMutant ? 'text-purple-200' : 'text-purple-700'
                      }`}
                    >
                      {t('geneticAnomalyHint', lang)}
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                      config.isMutant ? 'bg-emerald-400 text-slate-950' : 'bg-purple-200 text-purple-800'
                    }`}
                  >
                    {config.isMutant ? 'ON' : 'OFF'}
                  </span>
                </button>

                {config.isMutant && (
                  <div className="rounded-2xl border border-purple-700/70 bg-zinc-950 p-3 space-y-2 text-zinc-100">
                    <div className="text-[11px] font-black uppercase tracking-wider text-fuchsia-300">
                      {t('mutantArchetypeLabel', lang)}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {MUTANT_ARCHETYPES.map((arch) => {
                        const active = (config.mutantArchetype ?? 'soul_reaper') === arch.id;
                        return (
                          <button
                            key={arch.id}
                            type="button"
                            onClick={() =>
                              setConfig((prev) => ({
                                ...prev,
                                mutantArchetype: arch.id as MutantArchetype,
                              }))
                            }
                            className={`rounded-xl border p-2 text-left transition ${
                              active
                                ? 'border-fuchsia-400 bg-purple-900/80 text-white shadow'
                                : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-purple-700'
                            }`}
                          >
                            <div className="text-[11px] font-extrabold leading-tight">
                              {l(arch.name, lang)}
                            </div>
                            <div className="mt-0.5 text-[10px] text-purple-200/75 leading-snug line-clamp-2">
                              {l(arch.description, lang)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Nepo Baby Option */}
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3 space-y-2.5">
                <button
                  type="button"
                  aria-pressed={Boolean(config.isNepoBaby)}
                  onClick={() =>
                    setConfig((prev) => {
                      const nextNepo = !prev.isNepoBaby;
                      return {
                        ...prev,
                        isNepoBaby: nextNepo,
                        nepoRank: prev.nepoRank ?? 'village',
                        familyDynamic:
                          nextNepo &&
                          (prev.familyDynamic === 'orphan' || prev.familyDynamic === 'parentless')
                            ? 'loving'
                            : prev.familyDynamic,
                      };
                    })
                  }
                  className="w-full flex items-center gap-3 text-left"
                >
                  <ActionLogo name="nepoCrown" size={36} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-extrabold text-amber-950">
                      {t('nepoCreatorLabel', lang)}
                    </div>
                    <div className="text-[11px] text-amber-800/80">
                      {t('nepoCreatorHint', lang)}
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase shrink-0 ${
                      config.isNepoBaby
                        ? 'bg-amber-600 text-white'
                        : 'bg-white text-amber-900 border border-amber-300'
                    }`}
                  >
                    {config.isNepoBaby ? 'ON' : 'OFF'}
                  </span>
                </button>

                {config.isNepoBaby && (
                  <div className="pt-2 border-t border-amber-200/80 space-y-1.5">
                    <label
                      htmlFor="nepo-rank-select"
                      className="block text-[11px] font-bold text-amber-950"
                    >
                      {t('nepoRankLabel', lang)}
                    </label>
                    <select
                      id="nepo-rank-select"
                      value={config.nepoRank ?? 'village'}
                      onChange={(e) =>
                        setConfig({ ...config, nepoRank: e.target.value as NepoRankId })
                      }
                      className="w-full h-10 rounded-xl border border-amber-300 bg-white px-2.5 text-xs font-bold text-slate-900 focus:border-amber-600 focus:outline-none"
                    >
                      {NEPO_RANKS.map((rank) => (
                        <option key={rank.id} value={rank.id}>
                          {rank.tier}. {l(rank.tierLabel, lang)} — {l(rank.officialTitle, lang)}
                        </option>
                      ))}
                    </select>
                    <div className="text-[11px] font-semibold text-amber-900">
                      {l(selectedNepoRank.officialTitle, lang)}
                    </div>
                  </div>
                )}
              </div>

              {/* UK-Only British Royal Family Origin */}
              <div
                className={`rounded-2xl border p-3 transition ${
                  config.countryCode === 'UK'
                    ? config.isUkRoyalty
                      ? 'border-purple-500 bg-purple-50/90 ring-1 ring-purple-300'
                      : 'border-purple-200 bg-purple-50/50'
                    : 'border-slate-200 bg-slate-100/70 opacity-70'
                }`}
              >
                <button
                  type="button"
                  disabled={config.countryCode !== 'UK'}
                  aria-pressed={Boolean(config.isUkRoyalty && config.countryCode === 'UK')}
                  data-testid="uk-royalty-toggle-btn"
                  onClick={() => {
                    if (config.countryCode !== 'UK') return;
                    setConfig((prev) => {
                      const nextRoyal = !prev.isUkRoyalty;
                      const appearance = pickDefaultAppearanceForCountry('UK', {
                        isUkRoyalty: nextRoyal,
                      });
                      return {
                        ...prev,
                        isUkRoyalty: nextRoyal,
                        familyBackground: nextRoyal ? 'elite' : prev.familyBackground,
                        isNepoBaby: nextRoyal ? false : prev.isNepoBaby,
                        familyDynamic:
                          nextRoyal &&
                          (prev.familyDynamic === 'orphan' || prev.familyDynamic === 'parentless')
                            ? 'loving'
                            : prev.familyDynamic,
                        race: appearance.race,
                        skinTone: appearance.skinTone,
                        hairColor: appearance.hairColor,
                        eyeColor: appearance.eyeColor,
                      };
                    });
                  }}
                  className="w-full flex items-center gap-3 text-left disabled:cursor-not-allowed"
                >
                  <ActionLogo name="royalCrown" size={36} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-extrabold text-slate-900">
                        {t('ukRoyaltyLabel', lang)}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase ${
                          config.countryCode === 'UK'
                            ? 'bg-purple-600 text-white'
                            : 'bg-slate-300 text-slate-700'
                        }`}
                      >
                        {t('ukOnlyBadge', lang)}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                      {t('ukRoyaltyHint', lang)}
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase shrink-0 ${
                      config.isUkRoyalty && config.countryCode === 'UK'
                        ? 'bg-purple-700 text-white'
                        : 'bg-white text-slate-600 border border-slate-300'
                    }`}
                  >
                    {config.isUkRoyalty && config.countryCode === 'UK' ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>

              {/* Live Portrait Preview + Skin Tone + Hair Color + Eye Color */}
              <div
                className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-3"
                data-testid="creator-appearance-section"
              >
                <div className="flex items-center gap-3">
                  <PlayerAvatar
                    gender={config.gender}
                    age={22}
                    looks={config.stats.looks}
                    seedOptions={{
                      id: 'creator_preview',
                      name: config.name || 'preview',
                      countryCode: config.countryCode,
                      race: config.race,
                      skinTone: config.skinTone,
                      hairColor: config.hairColor,
                      eyeColor: config.eyeColor,
                      isMutant: Boolean(config.isMutant),
                      isRoyal: Boolean(config.isUkRoyalty && config.countryCode === 'UK'),
                    }}
                    lang={lang}
                    interactive={false}
                    sizeClassName="w-16 h-16"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-extrabold text-slate-900 truncate">
                        {config.name || t('creatorTitle', lang)}
                      </span>
                      <span
                        data-testid="creator-looks-tier-label"
                        className="px-2 py-0.5 rounded-md bg-slate-200/90 text-slate-800 text-[10px] font-bold"
                      >
                        {l(previewTierLabel, lang)}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-full border border-slate-400/70"
                          style={{
                            backgroundColor:
                              SKIN_TONE_PALETTES[config.skinTone ?? SKIN_TONE_LIST[3].id].base,
                          }}
                        />
                        <span>
                          {l(
                            SKIN_TONE_PALETTES[config.skinTone ?? SKIN_TONE_LIST[3].id].label,
                            lang
                          )}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-full border border-slate-400/70"
                          style={{
                            backgroundColor:
                              HAIR_COLOR_PALETTES[config.hairColor ?? 'jet_black'].base,
                          }}
                        />
                        <span>
                          {l(
                            HAIR_COLOR_PALETTES[config.hairColor ?? 'jet_black'].label,
                            lang
                          )}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-full border border-slate-400/70"
                          style={{
                            backgroundColor:
                              EYE_COLOR_PALETTES[config.eyeColor ?? 'dark_brown'].hex,
                          }}
                        />
                        <span>
                          {l(
                            EYE_COLOR_PALETTES[config.eyeColor ?? 'dark_brown'].label,
                            lang
                          )}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold text-slate-700">
                      {t('avatarSkinToneLabel', lang)}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 truncate">
                      {l(
                        SKIN_TONE_PALETTES[config.skinTone ?? SKIN_TONE_LIST[3].id].label,
                        lang
                      )}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {SKIN_TONE_LIST.map((tone) => {
                      const active = (config.skinTone ?? SKIN_TONE_LIST[3].id) === tone.id;
                      return (
                        <button
                          key={tone.id}
                          type="button"
                          data-testid={`skin-tone-${tone.id}`}
                          title={l(tone.label, lang)}
                          aria-label={l(tone.label, lang)}
                          aria-pressed={active}
                          onClick={() => handleSkinToneChange(tone.id)}
                          className={`flex flex-col items-center gap-1 rounded-xl p-1.5 border transition-all ${
                            active
                              ? 'bg-white border-slate-900 ring-2 ring-slate-900/20 shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-slate-900/15 shadow-inner"
                            style={{ backgroundColor: tone.base }}
                          />
                          <span className="text-[9px] font-bold text-slate-700 truncate w-full text-center leading-none">
                            {l(tone.label, lang)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold text-slate-700">
                      {t('avatarHairColorLabel', lang)}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 truncate">
                      {l(
                        HAIR_COLOR_PALETTES[config.hairColor ?? 'jet_black'].label,
                        lang
                      )}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {HAIR_COLOR_LIST.map((hair) => {
                      const active = (config.hairColor ?? 'jet_black') === hair.id;
                      return (
                        <button
                          key={hair.id}
                          type="button"
                          data-testid={`hair-color-${hair.id}`}
                          title={l(hair.label, lang)}
                          aria-label={l(hair.label, lang)}
                          aria-pressed={active}
                          onClick={() => handleHairColorChange(hair.id)}
                          className={`flex flex-col items-center gap-1 rounded-xl p-1.5 border transition-all ${
                            active
                              ? 'bg-white border-slate-900 ring-2 ring-slate-900/20 shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-full border border-slate-900/20 shadow-inner"
                            style={{ backgroundColor: hair.base }}
                          />
                          <span className="text-[9px] font-bold text-slate-700 truncate w-full text-center leading-none">
                            {l(hair.label, lang)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-bold text-slate-700">
                      {t('avatarEyeColorLabel', lang)}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 truncate">
                      {l(
                        EYE_COLOR_PALETTES[config.eyeColor ?? 'dark_brown'].label,
                        lang
                      )}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {EYE_COLOR_LIST.map((eye) => {
                      const active = (config.eyeColor ?? 'dark_brown') === eye.id;
                      return (
                        <button
                          key={eye.id}
                          type="button"
                          data-testid={`eye-color-${eye.id}`}
                          title={l(eye.label, lang)}
                          aria-label={l(eye.label, lang)}
                          aria-pressed={active}
                          onClick={() => handleEyeColorChange(eye.id)}
                          className={`flex flex-col items-center gap-1 rounded-xl p-1.5 border transition-all ${
                            active
                              ? 'bg-white border-slate-900 ring-2 ring-slate-900/20 shadow-xs'
                              : 'bg-white border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-full border-2 border-white ring-1 ring-slate-900/20 shadow-inner"
                            style={{ backgroundColor: eye.hex }}
                          />
                          <span className="text-[9px] font-bold text-slate-700 truncate w-full text-center leading-none">
                            {l(eye.label, lang)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 5 Starting Family Dynamics */}
              <div data-testid="family-dynamic-picker">
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t('familyDynamicLabel', lang)}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {FAMILY_DYNAMICS.slice(0, 3).map((dyn) => (
                    <button
                      key={dyn.id}
                      type="button"
                      data-testid={`family-dynamic-${dyn.id}`}
                      onClick={() => handleFamilyDynamicChange(dyn.id)}
                      className={`h-9 rounded-xl text-[11px] font-bold transition-all border px-1.5 truncate ${
                        activeFamilyDynamic === dyn.id
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t(dyn.labelKey, lang)}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                  {FAMILY_DYNAMICS.slice(3).map((dyn) => (
                    <button
                      key={dyn.id}
                      type="button"
                      data-testid={`family-dynamic-${dyn.id}`}
                      onClick={() => handleFamilyDynamicChange(dyn.id)}
                      className={`h-9 rounded-xl text-[11px] font-bold transition-all border px-1.5 truncate ${
                        activeFamilyDynamic === dyn.id
                          ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {t(dyn.labelKey, lang)}
                    </button>
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] font-medium text-slate-600 bg-slate-50 border border-slate-200/70 rounded-xl px-2.5 py-1.5">
                  {t(activeDynamicMeta.hintKey, lang)}
                </p>
              </div>

              {/* 5 Starting Life Classes */}
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t('familyBg', lang)}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {LIFE_CLASSES.slice(0, 3).map((bg) => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setConfig({ ...config, familyBackground: bg })}
                      className={`h-9 rounded-xl text-[11px] font-bold transition-all border px-1.5 truncate ${
                        config.familyBackground === bg
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {l(BACKGROUND_LABELS[bg], lang)}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                  {LIFE_CLASSES.slice(3).map((bg) => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setConfig({ ...config, familyBackground: bg })}
                      className={`h-9 rounded-xl text-[11px] font-bold transition-all border px-1.5 truncate ${
                        config.familyBackground === bg
                          ? bg === 'elite'
                            ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                            : 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {l(BACKGROUND_LABELS[bg], lang)}
                    </button>
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] font-medium text-slate-500 bg-slate-50 border border-slate-200/70 rounded-xl px-2.5 py-1.5">
                  {l(BACKGROUND_PERKS[config.familyBackground], lang)}
                </p>
              </div>

              {/* Admin Interactive Starting Stats Sliders & Presets */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold text-slate-700">
                    {t('startingStats', lang)}
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          stats: { happiness: 100, health: 100, smarts: 100, looks: 100 },
                        }))
                      }
                      className="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 text-[10px] font-extrabold hover:bg-emerald-200"
                    >
                      {t('adminPresetMaxStats', lang)}
                    </button>
                    <button
                      type="button"
                      data-testid="admin-preset-zero-looks"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          stats: { ...prev.stats, looks: 5 },
                        }))
                      }
                      className="px-2 py-0.5 rounded-lg bg-rose-100 text-rose-900 text-[10px] font-extrabold hover:bg-rose-200"
                    >
                      {t('adminPresetZeroLooks', lang)}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          startingCashOverrideUsd: 1_000_000_000,
                        }))
                      }
                      className="px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 text-[10px] font-extrabold hover:bg-amber-200"
                    >
                      {t('adminPresetBillionaire', lang)}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {(
                    [
                      { key: 'happiness', label: t('statHappiness', lang), accent: 'accent-amber-500' },
                      { key: 'health', label: t('statHealth', lang), accent: 'accent-emerald-600' },
                      { key: 'smarts', label: t('statSmarts', lang), accent: 'accent-blue-600' },
                      { key: 'looks', label: t('statLooks', lang), accent: 'accent-pink-500' },
                    ] as const
                  ).map((item) => {
                    const val = config.stats[item.key];
                    return (
                      <div key={item.key}>
                        <div className="flex justify-between text-[11px] font-semibold text-slate-700 mb-1">
                          <span>{item.label}</span>
                          <span className="font-mono-nums">{val}%</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={1}
                          value={val}
                          data-testid={`stat-slider-${item.key}`}
                          aria-label={item.label}
                          onChange={(e) => {
                            const nextVal = Number(e.target.value);
                            setConfig((prev) => ({
                              ...prev,
                              stats: { ...prev.stats, [item.key]: nextVal },
                            }));
                          }}
                          className={`w-full h-2 rounded-full bg-slate-200 cursor-pointer ${item.accent}`}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-200/80">
                  <div>
                    <label
                      htmlFor="admin-cash-override"
                      className="block text-[10px] font-bold text-slate-600 mb-1"
                    >
                      {t('adminStartingCashLabel', lang)}
                    </label>
                    <input
                      id="admin-cash-override"
                      type="number"
                      min={0}
                      step={1000}
                      placeholder={t('adminResetOverride', lang)}
                      value={
                        typeof config.startingCashOverrideUsd === 'number'
                          ? config.startingCashOverrideUsd
                          : ''
                      }
                      onChange={(e) => {
                        const raw = e.target.value.trim();
                        setConfig((prev) => ({
                          ...prev,
                          startingCashOverrideUsd: raw === '' ? undefined : Math.max(0, Number(raw)),
                        }));
                      }}
                      className="w-full h-9 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
                      <span>{t('adminStartingKarmaLabel', lang)}</span>
                      <span className="font-mono-nums">
                        {typeof config.startingKarmaOverride === 'number'
                          ? `${config.startingKarmaOverride}%`
                          : '50%'}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={config.startingKarmaOverride ?? 50}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          startingKarmaOverride: Number(e.target.value),
                        }))
                      }
                      className="w-full h-2 mt-2 rounded-full bg-slate-200 cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            data-start="true"
            className="w-full h-12 rounded-2xl bg-emerald-600 text-white text-sm font-bold shadow-md shadow-emerald-600/20 hover:bg-emerald-700 active:scale-[0.98] transition-all"
          >
            {t('startLifeBtn', lang)}
          </button>
        </form>
      </div>
    </div>
  );
};
