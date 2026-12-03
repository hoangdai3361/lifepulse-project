import React, { useEffect, useState } from 'react';
import { t } from '../data/i18n';
import {
  buildCountryContextVars,
  getEventVisualTone,
  getMultiStageEventById,
  getVisibleNodeChoices,
  interpolateLocalizedText,
} from '../game/multiStageEventEngine';
import type {
  ActiveMultiStageEventState,
  Currency,
  DangerCueType,
  EventVisualTone,
  GameEvent,
  Language,
  LifeState,
} from '../types';
import { formatLocalizedEventText } from '../utils/format';
import {
  getAppearanceSfxKind,
  playAppearanceSfx,
  playDisappointedSfx,
  playEncounterAlertSfx,
} from '../utils/sound';
import { ActionLogo } from './ActionIcons';

interface EventModalProps {
  event?: GameEvent | null;
  multiStageEvent?: ActiveMultiStageEventState | null;
  life: LifeState;
  age: number;
  lang: Language;
  currency: Currency;
  onChoose: (choiceId: string) => void;
  isShaking?: boolean;
}

const DANGER_INPUT_LOCK_MS = 750;

function getToneBorderClasses(tone: EventVisualTone, isDark: boolean): string {
  if (tone === 'danger') {
    return 'border-2 border-red-500 ring-4 ring-red-500/25 shadow-[0_0_40px_rgba(220,38,38,0.34)]';
  }
  if (tone === 'good') {
    return isDark
      ? 'border-2 border-emerald-400 ring-4 ring-emerald-500/25 shadow-[0_0_32px_rgba(16,185,129,0.28)]'
      : 'border-2 border-emerald-500 ring-4 ring-emerald-500/20 shadow-[0_0_28px_rgba(16,185,129,0.22)]';
  }
  return isDark
    ? 'border-2 border-blue-400 ring-4 ring-blue-500/20 shadow-[0_0_26px_rgba(59,130,246,0.24)]'
    : 'border-2 border-blue-500 ring-4 ring-blue-500/15 shadow-[0_0_24px_rgba(59,130,246,0.18)]';
}

function getToneBadgeClasses(tone: EventVisualTone, isDark: boolean): string {
  if (tone === 'danger') {
    return isDark
      ? 'bg-red-500/25 text-red-200 border border-red-400/40'
      : 'bg-red-100 text-red-800 border border-red-300';
  }
  if (tone === 'good') {
    return isDark
      ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40'
      : 'bg-emerald-100 text-emerald-800 border border-emerald-300';
  }
  return isDark
    ? 'bg-blue-500/25 text-blue-200 border border-blue-400/40'
    : 'bg-blue-100 text-blue-800 border border-blue-300';
}

function getToneBadgeLabel(tone: EventVisualTone, lang: Language): string {
  if (tone === 'danger') return t('eventToneDangerBadge', lang);
  if (tone === 'good') return t('eventToneGoodBadge', lang);
  return t('eventToneOrdinaryBadge', lang);
}

function getChoiceButtonClasses(tone: EventVisualTone, isDark: boolean): string {
  if (isDark) {
    if (tone === 'danger') {
      return 'border-2 border-red-500 bg-gradient-to-b from-red-900/75 to-red-950/90 text-red-50 shadow-[inset_0_1px_0_rgba(254,202,202,0.16),0_2px_8px_rgba(220,38,38,0.22)] hover:border-red-400 hover:from-red-800/80 hover:to-red-900/90';
    }
    if (tone === 'good') {
      return 'border-2 border-emerald-400 bg-gradient-to-b from-emerald-900/75 to-emerald-950/90 text-emerald-50 shadow-[inset_0_1px_0_rgba(167,243,208,0.16),0_2px_8px_rgba(16,185,129,0.22)] hover:border-emerald-300 hover:from-emerald-800/80 hover:to-emerald-900/90';
    }
    return 'border-2 border-blue-400 bg-gradient-to-b from-blue-900/75 to-blue-950/90 text-blue-50 shadow-[inset_0_1px_0_rgba(191,219,254,0.16),0_2px_8px_rgba(59,130,246,0.22)] hover:border-blue-300 hover:from-blue-800/80 hover:to-blue-900/90';
  }
  if (tone === 'danger') {
    return 'border-2 border-red-500 bg-gradient-to-b from-red-100 to-red-200/90 text-red-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_6px_rgba(239,68,68,0.15)] hover:border-red-600 hover:from-red-200 hover:to-red-300/85 hover:shadow-md';
  }
  if (tone === 'good') {
    return 'border-2 border-emerald-500 bg-gradient-to-b from-emerald-100 to-emerald-200/90 text-emerald-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_6px_rgba(16,185,129,0.15)] hover:border-emerald-600 hover:from-emerald-200 hover:to-emerald-300/85 hover:shadow-md';
  }
  return 'border-2 border-blue-500 bg-gradient-to-b from-blue-100 to-blue-200/90 text-blue-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_6px_rgba(59,130,246,0.15)] hover:border-blue-600 hover:from-blue-200 hover:to-blue-300/85 hover:shadow-md';
}

function getChoiceArrowClass(tone: EventVisualTone, isDark: boolean): string {
  if (isDark) {
    if (tone === 'danger') return 'text-red-200';
    if (tone === 'good') return 'text-emerald-200';
    return 'text-blue-200';
  }
  if (tone === 'danger') return 'text-red-700';
  if (tone === 'good') return 'text-emerald-700';
  return 'text-blue-700';
}

function getDangerPresentation(cue: DangerCueType, lang: Language) {
  if (cue === 'killer' || cue === 'lethal') {
    return {
      label: t('dangerBannerKiller', lang),
      stripClass:
        'bg-gradient-to-r from-red-700 via-rose-600 to-red-700 text-white border border-red-400/50 shadow-sm',
      lockTextClass: 'text-red-100/90',
      iconKind: 'lethal' as const,
    };
  }
  if (cue === 'ghost') {
    return {
      label: t('dangerBannerGhost', lang),
      stripClass:
        'bg-gradient-to-r from-slate-800 via-red-900 to-slate-800 text-rose-100 border border-red-400/45 shadow-sm',
      lockTextClass: 'text-rose-200/90',
      iconKind: 'ghost' as const,
    };
  }
  return {
    label: t('dangerBannerCrime', lang),
    stripClass:
      'bg-gradient-to-r from-red-600 to-rose-700 text-white border border-red-300/50 shadow-sm',
    lockTextClass: 'text-red-50/95',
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
  isShaking = false,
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

  const activeAppearanceSfx = activeDangerCue
    ? null
    : getAppearanceSfxKind({
        icon: multiStageEvent ? multiStageEvent.icon : event?.icon,
        category: multiStageEvent ? multiStageEvent.category : event?.category,
        eventTone: multiStageEvent
          ? multiStageEvent.eventTone ?? msSpec?.eventTone
          : event?.eventTone,
        id: multiStageEvent ? multiStageEvent.specId : event?.id,
      });

  const [isDangerLocked, setIsDangerLocked] = useState<boolean>(() => Boolean(activeDangerCue));

  useEffect(() => {
    if (!encounterInstanceKey) {
      setIsDangerLocked(false);
      return;
    }

    if (!activeDangerCue) {
      setIsDangerLocked(false);
      if (activeAppearanceSfx) {
        playAppearanceSfx(activeAppearanceSfx);
      }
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
    // Intentionally keyed ONLY to encounterInstanceKey, activeDangerCue & activeAppearanceSfx so lang/currency toggles never replay SFX or re-lock
  }, [encounterInstanceKey, activeDangerCue, activeAppearanceSfx]);

  const activeNodeEnterSfx =
    multiStageEvent && msSpec
      ? msSpec.nodes[multiStageEvent.currentNodeId]?.onEnterSfx
      : undefined;
  const stageNodeInstanceKey = multiStageEvent
    ? `msnode:${multiStageEvent.specId}:${multiStageEvent.currentNodeId}:${age}`
    : null;

  useEffect(() => {
    if (!stageNodeInstanceKey || !activeNodeEnterSfx || activeNodeEnterSfx === 'none') {
      return;
    }
    if (activeNodeEnterSfx === 'disappointed') {
      playDisappointedSfx();
    }
    // Intentionally keyed ONLY to stageNodeInstanceKey & activeNodeEnterSfx so language/currency toggles never replay SFX
  }, [stageNodeInstanceKey, activeNodeEnterSfx]);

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
    const eventTone: EventVisualTone = getEventVisualTone({
      dangerCue: activeDangerCue,
      category: multiStageEvent.category,
      eventTone: multiStageEvent.eventTone ?? spec.eventTone,
      specId: multiStageEvent.specId,
      icon: multiStageEvent.icon,
      title: multiStageEvent.title,
    });
    const isDarkEvent =
      multiStageEvent.category === 'paranormal' ||
      multiStageEvent.category === 'stalker' ||
      activeDangerCue === 'ghost' ||
      activeDangerCue === 'killer' ||
      activeDangerCue === 'lethal';

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs animate-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label={formatLocalizedEventText(multiStageEvent.title, lang, currency)}
        data-testid="multi-stage-event-modal"
        data-danger-cue={activeDangerCue ?? 'none'}
        data-danger-locked={isDangerLocked ? 'true' : 'false'}
        data-event-tone={eventTone}
      >
        <div
          className={`w-full max-w-[440px] max-h-[88dvh] overflow-y-auto rounded-3xl p-5 shadow-2xl ${
            isShaking ? 'animate-hurt-shake' : 'animate-modal-pop'
          } ${
            isDarkEvent
              ? 'bg-slate-900 text-slate-100'
              : 'bg-white text-slate-900'
          } ${getToneBorderClasses(eventTone, isDarkEvent)}`}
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
                <div className="flex items-center gap-1.5">
                  <span
                    data-testid="event-tone-badge"
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide ${getToneBadgeClasses(
                      eventTone,
                      isDarkEvent
                    )}`}
                  >
                    {getToneBadgeLabel(eventTone, lang)}
                  </span>
                  <span
                    data-testid="event-stage-badge"
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide ${
                      isDarkEvent
                        ? 'bg-slate-800 text-slate-200 border border-slate-600'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {t('eventStageLabel', lang)} {multiStageEvent.stageNumber} / {multiStageEvent.totalStages}
                  </span>
                </div>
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

          {node.title && (
            <div
              data-testid="event-stage-subtitle"
              className={`mb-2 px-1 text-xs font-extrabold uppercase tracking-wider ${
                isDarkEvent
                  ? 'text-red-300'
                  : eventTone === 'danger'
                  ? 'text-red-700'
                  : 'text-slate-600'
              }`}
            >
              {formatLocalizedEventText(
                interpolateLocalizedText(node.title, multiStageEvent.contextVars),
                lang,
                currency
              )}
            </div>
          )}

          <p
            data-testid="event-stage-prompt"
            className={`text-sm leading-relaxed mb-4 rounded-2xl p-3.5 border ${
              isDarkEvent
                ? 'bg-slate-800/80 border-slate-700 text-slate-200'
                : 'bg-slate-50 border-slate-200/80 text-slate-800'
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
              const isDisabled = cannotAfford || isDangerLocked;

              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={isDisabled}
                  data-testid={`event-choice-${choice.id}`}
                  onClick={() => handleChoiceClick(choice.id)}
                  className={`w-full min-h-[50px] px-4 py-3 rounded-2xl text-left text-sm font-bold active:scale-[0.98] transition-all duration-150 flex items-center justify-between gap-2.5 disabled:opacity-55 disabled:cursor-not-allowed ${getChoiceButtonClasses(
                    eventTone,
                    isDarkEvent
                  )}`}
                >
                  <div className="min-w-0 flex-1 leading-snug">
                    {formatLocalizedEventText(labelText, lang, currency)}
                  </div>
                  <span
                    className={`text-sm font-black shrink-0 ${getChoiceArrowClass(
                      eventTone,
                      isDarkEvent
                    )}`}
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
  const classicTone: EventVisualTone = getEventVisualTone({
    dangerCue: activeDangerCue,
    eventTone: event.eventTone,
    id: event.id,
    icon: event.icon,
    title: classicTitle,
  });

  const isDarkClassic =
    activeDangerCue === 'ghost' || activeDangerCue === 'killer' || activeDangerCue === 'lethal';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={formatLocalizedEventText(classicTitle, lang, currency)}
      data-testid="classic-event-modal"
      data-danger-cue={activeDangerCue ?? 'none'}
      data-danger-locked={isDangerLocked ? 'true' : 'false'}
      data-event-tone={classicTone}
    >
      <div
        className={`w-full max-w-[420px] rounded-3xl p-5 shadow-2xl ${
          isShaking ? 'animate-hurt-shake' : 'animate-modal-pop'
        } ${
          isDarkClassic ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-900'
        } ${getToneBorderClasses(classicTone, isDarkClassic)}`}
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
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div
                className={`text-[11px] font-semibold ${
                  isDarkClassic ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {t('yearHeading', lang)} {age} · {t('chooseWisely', lang)}
              </div>
              <span
                data-testid="event-tone-badge"
                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide ${getToneBadgeClasses(
                  classicTone,
                  isDarkClassic
                )}`}
              >
                {getToneBadgeLabel(classicTone, lang)}
              </span>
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
              : 'bg-slate-50 border-slate-200/80 text-slate-800'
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
                className={`w-full min-h-[48px] px-4 py-3 rounded-2xl text-left text-sm font-bold active:scale-[0.98] transition-all duration-150 flex items-center justify-between gap-2 disabled:opacity-55 disabled:cursor-not-allowed ${getChoiceButtonClasses(
                  classicTone,
                  isDarkClassic
                )}`}
              >
                <span>{formatLocalizedEventText(classicChoiceLabel, lang, currency)}</span>
                <span
                  className={`text-sm font-black shrink-0 ${getChoiceArrowClass(
                    classicTone,
                    isDarkClassic
                  )}`}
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
};
