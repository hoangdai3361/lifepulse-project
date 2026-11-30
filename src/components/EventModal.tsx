import React, { useEffect, useState } from 'react';
import { t } from '../data/i18n';
import {
  buildCountryContextVars,
  getMultiStageEventById,
  getVisibleNodeChoices,
  interpolateLocalizedText,
  isChoiceQualificationMet,
} from '../game/multiStageEventEngine';
import type {
  ActiveMultiStageEventState,
  Currency,
  DangerCueType,
  EventQualificationTag,
  GameEvent,
  Language,
  LifeState,
} from '../types';
import {
  formatEventCurrency,
  formatLocalizedEventText,
} from '../utils/format';
import { playEncounterAlertSfx } from '../utils/sound';
import { ActionLogo } from './ActionIcons';

interface EventModalProps {
  event?: GameEvent | null;
  multiStageEvent?: ActiveMultiStageEventState | null;
  life: LifeState;
  age: number;
  lang: Language;
  currency: Currency;
  onChoose: (choiceId: string) => void;
}

const DANGER_INPUT_LOCK_MS = 750;

function getQualificationLabel(tag: EventQualificationTag, lang: Language): string {
  switch (tag) {
    case 'martial_arts':
      return t('qualMartialArts', lang);
    case 'high_smarts':
      return t('qualHighSmarts', lang);
    case 'high_health':
      return t('qualHighHealth', lang);
    case 'owned_weapon':
      return t('qualOwnedWeapon', lang);
    case 'high_security':
      return t('qualHighSecurity', lang);
    case 'mutant_power':
      return t('qualMutantPower', lang);
    case 'god_power':
      return t('qualGodPower', lang);
    case 'high_wealth':
      return t('qualHighWealth', lang);
    case 'high_karma':
      return t('qualHighKarma', lang);
  }
}

function getDangerPresentation(cue: DangerCueType, lang: Language) {
  if (cue === 'killer' || cue === 'lethal') {
    return {
      label: t('dangerBannerKiller', lang),
      cardGlow:
        'border-2 border-red-500/85 ring-4 ring-red-600/20 shadow-[0_0_38px_rgba(220,38,38,0.34)]',
      stripClass:
        'bg-gradient-to-r from-red-700 via-rose-600 to-red-700 text-white border border-red-400/50 shadow-sm',
      lockTextClass: 'text-red-100/90',
      iconKind: 'lethal' as const,
    };
  }
  if (cue === 'ghost') {
    return {
      label: t('dangerBannerGhost', lang),
      cardGlow:
        'border-2 border-violet-500/80 ring-4 ring-violet-500/20 shadow-[0_0_38px_rgba(124,58,237,0.32)]',
      stripClass:
        'bg-gradient-to-r from-slate-800 via-violet-900 to-slate-800 text-violet-100 border border-violet-400/45 shadow-sm',
      lockTextClass: 'text-violet-200/90',
      iconKind: 'ghost' as const,
    };
  }
  return {
    label: t('dangerBannerCrime', lang),
    cardGlow:
      'border-2 border-amber-500/85 ring-4 ring-rose-500/20 shadow-[0_0_36px_rgba(217,119,6,0.3)]',
    stripClass:
      'bg-gradient-to-r from-amber-600 to-rose-700 text-white border border-amber-300/50 shadow-sm',
    lockTextClass: 'text-amber-50/95',
    iconKind: 'crime' as const,
  };
}

const DangerBannerIcon: React.FC<{ kind: 'lethal' | 'ghost' | 'crime' }> = ({ kind }) => {
  if (kind === 'ghost') {
    return (
      <svg
        viewBox="0 0 20 20"
        className="w-4 h-4 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 2.5C6.4 2.5 4 5.1 4 8.7V16.8L6.5 15.1L8.8 16.8L10 15.6L11.2 16.8L13.5 15.1L16 16.8V8.7C16 5.1 13.6 2.5 10 2.5Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="8.8" r="1.1" fill="currentColor" />
        <circle cx="12" cy="8.8" r="1.1" fill="currentColor" />
      </svg>
    );
  }
  if (kind === 'crime') {
    return (
      <svg
        viewBox="0 0 20 20"
        className="w-4 h-4 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 2.4L17.2 15.8C17.5 16.4 17.1 17.1 16.4 17.1H3.6C2.9 17.1 2.5 16.4 2.8 15.8L10 2.4Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M10 7.4V11.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="10" cy="14.3" r="1" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 20 20"
      className="w-4 h-4 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="10"
        cy="10"
        r="7.4"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M10 6V10.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="13.9" r="1.15" fill="currentColor" />
    </svg>
  );
};

export const EventModal: React.FC<EventModalProps> = ({
  event,
  multiStageEvent,
  life,
  age,
  lang,
  currency,
  onChoose,
}) => {
  const msSpec = multiStageEvent ? getMultiStageEventById(multiStageEvent.specId) : undefined;
  const activeDangerCue: DangerCueType | undefined = multiStageEvent
    ? multiStageEvent.dangerCue ?? msSpec?.dangerCue
    : event?.dangerCue;

  // Strictly keyed to the encounter instance opening (Stage 1 / event.id), NOT lang/currency or later stages
  const encounterInstanceKey = multiStageEvent
    ? `ms:${multiStageEvent.specId}:${age}`
    : event
    ? `ev:${event.id}:${age}`
    : null;

  const [isDangerLocked, setIsDangerLocked] = useState<boolean>(() => Boolean(activeDangerCue));

  useEffect(() => {
    if (!encounterInstanceKey || !activeDangerCue) {
      setIsDangerLocked(false);
      return;
    }

    // Play BitLife-inspired danger stinger immediately on modal pop-up
    playEncounterAlertSfx(activeDangerCue);

    // Prevent accidental rapid Age-Up click-through for 750ms
    setIsDangerLocked(true);
    const unlockTimer = window.setTimeout(() => {
      setIsDangerLocked(false);
    }, DANGER_INPUT_LOCK_MS);

    return () => {
      window.clearTimeout(unlockTimer);
    };
    // Intentionally keyed ONLY to encounterInstanceKey & activeDangerCue so lang/currency toggles never replay SFX or re-lock
  }, [encounterInstanceKey, activeDangerCue]);

  const handleChoiceClick = (choiceId: string) => {
    if (isDangerLocked) return;
    onChoose(choiceId);
  };

  const dangerUI = activeDangerCue ? getDangerPresentation(activeDangerCue, lang) : null;

  if (multiStageEvent) {
    const spec = msSpec;
    const node = spec?.nodes[multiStageEvent.currentNodeId];
    if (!spec || !node) return null;

    const visibleChoices = getVisibleNodeChoices(node, life);
    const promptText = interpolateLocalizedText(node.prompt, multiStageEvent.contextVars);
    const isDarkEvent =
      multiStageEvent.category === 'paranormal' ||
      multiStageEvent.category === 'stalker' ||
      activeDangerCue === 'ghost' ||
      activeDangerCue === 'killer' ||
      activeDangerCue === 'lethal';

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        role="dialog"
        aria-modal="true"
        aria-label={formatLocalizedEventText(multiStageEvent.title, lang, currency)}
        data-testid="multi-stage-event-modal"
        data-danger-cue={activeDangerCue ?? 'none'}
        data-danger-locked={isDangerLocked ? 'true' : 'false'}
      >
        <div
          className={`w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-3xl p-5 shadow-2xl animate-[floatUpFade_0.2s_ease-out_reverse] ${
            isDarkEvent
              ? 'bg-slate-900 text-slate-100'
              : 'bg-white text-slate-900'
          } ${
            dangerUI
              ? dangerUI.cardGlow
              : isDarkEvent
              ? 'border border-slate-700'
              : 'border border-slate-200'
          }`}
        >
          {dangerUI && (
            <div
              data-testid="danger-alert-banner"
              data-danger-cue={activeDangerCue}
              className={`mb-3.5 rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2 ${dangerUI.stripClass}`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <DangerBannerIcon kind={dangerUI.iconKind} />
                <span className="text-[11px] font-black uppercase tracking-wider leading-tight">
                  {dangerUI.label}
                </span>
              </div>
              {isDangerLocked && (
                <span
                  data-testid="danger-lock-indicator"
                  className={`text-[10px] font-semibold shrink-0 animate-pulse ${dangerUI.lockTextClass}`}
                >
                  {t('dangerLockNotice', lang)}
                </span>
              )}
            </div>
          )}

          <div className="flex items-start gap-3.5 mb-3.5">
            <ActionLogo name={multiStageEvent.icon} size={48} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span
                  className={`text-[11px] font-semibold ${
                    isDarkEvent ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {t('yearHeading', lang)} {age} · {t('chooseWisely', lang)}
                </span>
                <span
                  data-testid="event-stage-badge"
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide ${
                    isDarkEvent
                      ? 'bg-indigo-500/25 text-indigo-200 border border-indigo-400/30'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  {t('eventStageLabel', lang)} {multiStageEvent.stageNumber} / {multiStageEvent.totalStages}
                </span>
              </div>
              <h3
                className={`text-base font-extrabold leading-snug mt-1 ${
                  isDarkEvent ? 'text-white' : 'text-slate-900'
                }`}
              >
                {formatLocalizedEventText(multiStageEvent.title, lang, currency)}
              </h3>
            </div>
          </div>

          {multiStageEvent.lastStepOutcomeText && (
            <div
              data-testid="event-previous-update"
              className={`mb-3 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed border ${
                isDarkEvent
                  ? 'bg-amber-500/10 border-amber-400/30 text-amber-100'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div
                className={`text-[10px] font-black uppercase tracking-wider mb-0.5 ${
                  isDarkEvent ? 'text-amber-300' : 'text-amber-700'
                }`}
              >
                {t('eventPreviousUpdateLabel', lang)}
              </div>
              <div>{formatLocalizedEventText(multiStageEvent.lastStepOutcomeText, lang, currency)}</div>
            </div>
          )}

          <p
            data-testid="event-stage-prompt"
            className={`text-sm leading-relaxed mb-4 rounded-2xl p-3.5 border ${
              isDarkEvent
                ? 'bg-slate-800/80 border-slate-700 text-slate-200'
                : 'bg-slate-50 border-slate-100 text-slate-700'
            }`}
          >
            {formatLocalizedEventText(promptText, lang, currency)}
          </p>

          <div className="space-y-2.5">
            {visibleChoices.map((choice) => {
              const labelText = interpolateLocalizedText(
                choice.label,
                multiStageEvent.contextVars
              );
              const costUsd = choice.costUsd ?? 0;
              const cannotAfford = costUsd > 0 && life.cash < costUsd;
              const qualMet = isChoiceQualificationMet(life, choice.qualificationTag);
              const isDisabled = cannotAfford || isDangerLocked;

              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={isDisabled}
                  data-testid={`event-choice-${choice.id}`}
                  onClick={() => handleChoiceClick(choice.id)}
                  className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl border text-left text-sm font-semibold active:scale-[0.98] transition-all duration-200 flex items-center justify-between gap-2.5 disabled:opacity-60 disabled:cursor-not-allowed ${
                    isDarkEvent
                      ? 'border-slate-700 bg-slate-800/90 text-slate-100 hover:border-indigo-400 hover:bg-indigo-950/70'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-500 hover:bg-emerald-50/60'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="leading-snug">
                      {formatLocalizedEventText(labelText, lang, currency)}
                    </div>
                    {(choice.qualificationTag || costUsd > 0) && (
                      <div className="flex items-center flex-wrap gap-1.5">
                        {choice.qualificationTag && (
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                              qualMet
                                ? isDarkEvent
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                                  : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                : isDarkEvent
                                ? 'bg-slate-700/80 text-slate-300'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {getQualificationLabel(choice.qualificationTag, lang)}
                          </span>
                        )}
                        {costUsd > 0 && (
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-extrabold font-mono-nums ${
                              cannotAfford
                                ? 'bg-rose-500/20 text-rose-400'
                                : isDarkEvent
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {formatEventCurrency(costUsd, lang, currency)}
                            {cannotAfford ? ` · ${t('qualInsufficientFunds', lang)}` : ''}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <span
                    className={`text-xs shrink-0 ${
                      isDarkEvent ? 'text-slate-400' : 'text-slate-400'
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (!event) return null;

  const classicContextVars = buildCountryContextVars(life);
  const classicTitle = interpolateLocalizedText(event.title, classicContextVars);
  const classicPrompt = interpolateLocalizedText(event.prompt, classicContextVars);

  const isDarkClassic =
    activeDangerCue === 'ghost' || activeDangerCue === 'killer' || activeDangerCue === 'lethal';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={formatLocalizedEventText(classicTitle, lang, currency)}
      data-testid="classic-event-modal"
      data-danger-cue={activeDangerCue ?? 'none'}
      data-danger-locked={isDangerLocked ? 'true' : 'false'}
    >
      <div
        className={`w-full max-w-[420px] rounded-3xl p-5 shadow-2xl animate-[floatUpFade_0.2s_ease-out_reverse] ${
          isDarkClassic ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900'
        } ${dangerUI ? dangerUI.cardGlow : 'border border-slate-200'}`}
      >
        {dangerUI && (
          <div
            data-testid="danger-alert-banner"
            data-danger-cue={activeDangerCue}
            className={`mb-3.5 rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2 ${dangerUI.stripClass}`}
          >
            <div className="flex items-center gap-2 min-w-0">
              <DangerBannerIcon kind={dangerUI.iconKind} />
              <span className="text-[11px] font-black uppercase tracking-wider leading-tight">
                {dangerUI.label}
              </span>
            </div>
            {isDangerLocked && (
              <span
                data-testid="danger-lock-indicator"
                className={`text-[10px] font-semibold shrink-0 animate-pulse ${dangerUI.lockTextClass}`}
              >
                {t('dangerLockNotice', lang)}
              </span>
            )}
          </div>
        )}

        <div className="flex items-start gap-3.5 mb-3.5">
          <ActionLogo name={event.icon} size={48} />
          <div className="min-w-0 flex-1">
            <div
              className={`text-[11px] font-semibold ${
                isDarkClassic ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {t('yearHeading', lang)} {age} · {t('chooseWisely', lang)}
            </div>
            <h3
              className={`text-base font-extrabold leading-snug mt-0.5 ${
                isDarkClassic ? 'text-white' : 'text-slate-900'
              }`}
            >
              {formatLocalizedEventText(classicTitle, lang, currency)}
            </h3>
          </div>
        </div>

        <p
          data-testid="classic-event-prompt"
          className={`text-sm leading-relaxed mb-5 rounded-2xl p-3.5 border ${
            isDarkClassic
              ? 'bg-slate-800/80 border-slate-700 text-slate-200'
              : 'bg-slate-50 border-slate-100 text-slate-700'
          }`}
        >
          {formatLocalizedEventText(classicPrompt, lang, currency)}
        </p>

        <div className="space-y-2.5">
          {event.choices.map((choice) => {
            const classicChoiceLabel = interpolateLocalizedText(choice.label, classicContextVars);
            return (
              <button
                key={choice.id}
                type="button"
                disabled={isDangerLocked}
                data-testid={`event-choice-${choice.id}`}
                onClick={() => handleChoiceClick(choice.id)}
                className={`w-full min-h-[46px] px-4 py-2.5 rounded-2xl border text-left text-sm font-semibold active:scale-[0.98] transition-all duration-200 flex items-center justify-between gap-2 disabled:opacity-60 disabled:cursor-not-allowed ${
                  isDarkClassic
                    ? 'border-slate-700 bg-slate-800/90 text-slate-100 hover:border-indigo-400 hover:bg-indigo-950/70'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-500 hover:bg-emerald-50/60'
                }`}
              >
                <span>{formatLocalizedEventText(classicChoiceLabel, lang, currency)}</span>
                <span className="text-slate-400 text-xs shrink-0">→</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

