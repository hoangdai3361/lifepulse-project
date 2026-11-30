import React from 'react';
import { t } from '../data/i18n';
import type { ActionIconName } from '../types';
import { ActionLogo } from './ActionIcons';
import { DivineHubPanel } from './DivineHubPanel';
import { MutantHubPanel } from './MutantHubPanel';
import { PantheonPanel } from './PantheonPanel';
import {
  ActivitiesPanel,
  GraveyardPanel,
  HealthMindPanel,
} from './drawers/ActivitiesDrawer';
import { AssetsPanel } from './drawers/AssetsDrawer';
import { EducationPanel } from './drawers/EducationDrawer';
import { OccupationPanel } from './drawers/OccupationDrawer';
import { RelationshipsPanel } from './drawers/RelationshipsDrawer';
import type { ActionDrawerProps, DrawerTab } from './drawers/shared';

export type { ActionDrawerProps, DrawerTab };
export {
  ActivitiesPanel,
  AssetsPanel,
  EducationPanel,
  GraveyardPanel,
  HealthMindPanel,
  OccupationPanel,
  RelationshipsPanel,
};

const DRAWER_META: Record<DrawerTab, { icon: ActionIconName; titleKey: Parameters<typeof t>[0] }> = {
  occupation: { icon: 'occupation', titleKey: 'actionOccupation' },
  education: { icon: 'education', titleKey: 'actionEducation' },
  relationships: { icon: 'relationships', titleKey: 'actionRelationships' },
  assets: { icon: 'assets', titleKey: 'actionAssets' },
  activities: { icon: 'activities', titleKey: 'actionActivities' },
  healthMind: { icon: 'healthMind', titleKey: 'actionHealthMind' },
  mutant: { icon: 'mutantHub', titleKey: 'mutantHubTitle' },
  divineCreation: { icon: 'divineCreation', titleKey: 'actionDivineCreation' },
  pantheon: { icon: 'pantheon', titleKey: 'actionPantheon' },
  graveyard: { icon: 'graveyard', titleKey: 'graveyardTitle' },
};

export const ActionDrawer: React.FC<ActionDrawerProps> = (props) => {
  const { tab, life, lang, currency, onClose } = props;
  const meta = DRAWER_META[tab];
  const isPrisonDrawer = tab === 'occupation' && life.prisonYearsLeft > 0;
  const isCeoSuite =
    tab === 'occupation' &&
    !isPrisonDrawer &&
    Boolean(life.career?.isCeo && !life.career.retired && life.company);
  const isPresidentSuite =
    tab === 'occupation' &&
    !isPrisonDrawer &&
    Boolean(life.career?.isPresident && !life.career.retired && life.presidency);
  const isUniformedSuite =
    tab === 'occupation' &&
    !isPrisonDrawer &&
    Boolean(life.uniformed && life.career && !life.career.retired);

  const headerTitle = isPrisonDrawer
    ? t('prisonDrawerTitle', lang)
    : isPresidentSuite
      ? t('presidencySuiteTitle', lang)
      : isCeoSuite
        ? t('ceoSuiteTitle', lang)
        : isUniformedSuite
          ? t('uniformedSuiteTitle', lang)
          : t(meta.titleKey, lang);
  const headerIcon: ActionIconName = isPrisonDrawer
    ? 'prison'
    : isPresidentSuite
      ? 'politics'
      : isCeoSuite
        ? 'ceoCrown'
        : isUniformedSuite
          ? life.uniformed?.branch === 'police'
            ? 'police'
            : 'military'
          : meta.icon;

  const isGodDark = Boolean(
    tab === 'divineCreation' || tab === 'pantheon' || life.godhood?.active
  );
  const isMutantDark = !isGodDark && life.isMutant && tab === 'mutant';

  return (
    <div
      className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={headerTitle}
    >
      <div
        className={`w-full max-w-[480px] h-[84vh] sm:h-[680px] sm:rounded-3xl rounded-t-3xl shadow-2xl border flex flex-col overflow-hidden ${
          isGodDark
            ? 'bg-[#09090f] border-amber-400/70 text-indigo-50'
            : isMutantDark
            ? 'bg-zinc-950 border-purple-700/80 text-zinc-100'
            : life.isMutant
            ? 'bg-white border-purple-400'
            : 'bg-white border-slate-200'
        }`}
      >
        {/* Drawer Header */}
        <div
          className={`flex items-center justify-between px-4 py-3 border-b shrink-0 ${
            isGodDark
              ? 'border-amber-400/40 bg-gradient-to-r from-[#09090f] via-[#1c1630] to-[#09090f]'
              : isMutantDark
              ? 'border-purple-800/70 bg-gradient-to-r from-zinc-950 via-purple-950/70 to-rose-950/50'
              : life.isMutant
              ? 'border-purple-200 bg-purple-50/40'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <ActionLogo name={headerIcon} size={38} />
            <h2
              className={`text-base font-extrabold ${
                isGodDark
                  ? 'text-amber-200'
                  : isMutantDark
                  ? 'text-white'
                  : 'text-slate-900'
              }`}
            >
              {headerTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold transition-colors ${
              isGodDark
                ? 'bg-amber-400/15 border border-amber-400/40 text-amber-200 hover:bg-amber-400/25'
                : isMutantDark
                ? 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {t('closeBtn', lang)}
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 life-scroll">
          {tab === 'occupation' && <OccupationPanel {...props} />}
          {tab === 'education' && <EducationPanel {...props} />}
          {tab === 'relationships' && <RelationshipsPanel {...props} />}
          {tab === 'assets' && <AssetsPanel {...props} />}
          {tab === 'activities' && <ActivitiesPanel {...props} />}
          {tab === 'healthMind' && <HealthMindPanel {...props} />}
          {tab === 'mutant' && (
            <MutantHubPanel
              life={life}
              lang={lang}
              currency={currency}
              onSoulConsume={props.onMutantSoulConsume}
              onDestroyCity={props.onMutantDestroyCity}
              onEngageWave={props.onMutantEngageWave}
              onAutoResolveWave={props.onMutantAutoResolveWave}
              onMutantSideGig={props.onMutantSideGig}
              onStartCombat={props.onMutantStartCombat}
              onAttemptBreakout={props.onMutantAttemptBreakout}
              onDestroyHumanity={props.onDestroyWorld}
              onLaunchMutantMinigame={props.onLaunchMutantMinigame}
            />
          )}
          {tab === 'divineCreation' && (
            <DivineHubPanel
              life={life}
              lang={lang}
              onSeedHumanity={props.onSeedHumanity}
              onSetWorldLaw={props.onSetWorldLaw}
              onPerformGodAction={props.onPerformGodAction}
              onBuildMegastructure={props.onBuildCosmicMegastructure}
              onLaunchLeviathanBattle={props.onLaunchLeviathanBattle}
              onEnterEternalSlumber={props.onEnterEternalSlumber}
            />
          )}
          {tab === 'pantheon' && (
            <PantheonPanel
              life={life}
              lang={lang}
              onAnointChampion={props.onAnointChampion}
              onResurrectLovedOne={props.onResurrectLovedOne}
              onInteractDemigod={props.onInteractDemigod}
              onDuelRebelliousArchon={props.onDuelRebelliousArchon}
            />
          )}
          {tab === 'graveyard' && (
            <GraveyardPanel
              graveyard={props.graveyard}
              lang={lang}
              currency={currency}
              unlockedRibbonsCount={props.unlockedRibbonsCount}
              onOpenRibbonGallery={props.onOpenRibbonGallery}
            />
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- OCCUPATION ---------------- */
