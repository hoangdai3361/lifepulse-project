import React, { useState } from 'react';
import { CAREER_TRACKS, getCountrySalary, MAJORS, PART_TIME_GIGS } from '../../data/careers';
import { l, t } from '../../data/i18n';
import { getCountryRetirementSpec } from '../../data/romanceRetirement';
import { TIER_LABELS } from '../../data/universities';
import { PRO_SPORT_IDS, PRO_SPORTS } from '../../data/sportsInfluencer';
import {
  calculateNetIncome,
  canJoinMilitary,
  canJoinPolice,
  CELEBRITY_BRANCHES,
  CELEBRITY_RANKS,
  getAthleticism,
  getDiplomaHireProfile,
  getJobInterviewChance,
  getPromotionRequirements,
  isEligibleForIntelligence,
  isEligibleForMemoirs,
  isFameCareerTrack,
  isFamousCeo,
  MAX_YEARLY_JOB_ACTIONS,
  MAX_YEARLY_SIDE_GIG_SHIFTS,
  ROYAL_TITLE_LABELS,
  type CelebrityActionId,
} from '../../game/engine';
import type { ActionIconName, LocalizedText, MajorId } from '../../types';
import { formatCurrency, formatCurrencyExact } from '../../utils/format';
import { ActionLogo } from '../ActionIcons';
import { AthleteDashboard } from '../AthleteDashboard';
import { BusinessOwnershipPanel } from '../BusinessOwnershipPanel';
import { CabalPanel } from '../CabalPanel';
import { CeoDashboard } from '../CeoDashboard';
import { FamePanel } from '../FamePanel';
import { InfluencerHubPanel } from '../InfluencerHubPanel';
import { IntelligenceDashboard } from '../IntelligenceDashboard';
import { NepoPanel } from '../NepoPanel';
import { PoliticsDashboard } from '../PoliticsDashboard';
import { PrisonPanel } from '../PrisonPanel';
import { RivalsPanel } from '../RivalsPanel';
import { UniformedDashboard } from '../UniformedDashboard';
import type { ActionDrawerProps } from './shared';

export const OccupationPanel: React.FC<ActionDrawerProps> = (props) => {
  const {
    life,
    lang,
    currency,
    onApplyPartTime,
    onApplyCareer,
    onJobAction,
    onRequestPromotion,
    onRetire,
    onQuitCareer,
    onCeoUpdateComp,
    onCeoHeadcount,
    onCeoStrategy,
    onCeoAcquire,
    onCeoTakePublic,
    onCeoStockAction,
    onPoliticsPolicy,
    onPoliticsAction,
    onDeclareWar,
    onNegotiatePeace,
    onFameAction,
  } = props;

  const [occTab, setOccTab] = useState<'primary' | 'business' | 'sidegigs' | 'authority'>(
    life.age < 18 && !(life.career && !life.career.isPartTime) ? 'sidegigs' : 'primary'
  );
  const [majorFilter, setMajorFilter] = useState<'all' | 'open' | MajorId>('all');

  if (life.prisonYearsLeft > 0) {
    return (
      <PrisonPanel
        life={life}
        lang={lang}
        currency={currency}
        onPrisonAction={props.onPrisonAction}
        onAttemptEscape={props.onLaunchPrisonEscape}
        onLegacyPrisonBehavior={() => props.onActivity('prisonBehavior')}
        onLegacyPrisonAppeal={() => props.onActivity('prisonAppeal')}
      />
    );
  }

  if (life.intelligence) {
    return (
      <IntelligenceDashboard
        life={life}
        lang={lang}
        currency={currency}
        onRunOp={props.onIntelligenceOp}
        onLaunchEspionageMinigame={props.onLaunchAgencyEspionage}
        onPromote={props.onPromoteIntelligence}
        onResign={props.onResignIntelligence}
      />
    );
  }

  if (life.career?.isPresident && !life.career.retired && life.presidency) {
    return (
      <PoliticsDashboard
        life={life}
        lang={lang}
        currency={currency}
        onUpdatePolicy={onPoliticsPolicy}
        onRunAction={onPoliticsAction}
        onDiplomacyAction={props.onDiplomacyAction}
        onEscalateDefcon={props.onEscalateDefcon}
        onDeclareWar={onDeclareWar}
        onNegotiatePeace={onNegotiatePeace}
        onLaunchPeaceMinigame={props.onLaunchPeaceMinigame}
        onRetire={onRetire}
        onQuit={onQuitCareer}
      />
    );
  }

  if (life.career?.isCeo && !life.career.retired && life.company) {
    return (
      <div className="space-y-4">
        {isFamousCeo(life) && (
          <div
            className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 p-3.5 space-y-2.5"
            data-testid="famous-ceo-hub"
          >
            <div className="flex items-center gap-2.5">
              <ActionLogo name="ceoKeynote" size={34} />
              <div className="min-w-0">
                <div className="text-xs font-black text-amber-950">
                  {t('famousCeoHubTitle', lang)}
                </div>
                <div className="text-[10px] text-amber-800">
                  {t('popularityBarLabel', lang)}: {Math.round(life.popularity ?? 0)}%
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'global_keynote' as const, icon: 'ceoKeynote' as const, label: { en: 'Global Keynote', vi: 'Diễn thuyết Toàn cầu' } },
                  { id: 'financial_interview' as const, icon: 'ceoInterview' as const, label: { en: 'Financial TV Interview', vi: 'Phỏng vấn Tài chính' } },
                  { id: 'publish_manifesto' as const, icon: 'ceoManifesto' as const, label: { en: 'Publish Manifesto', vi: 'Xuất bản Tuyên ngôn' } },
                  { id: 'billionaire_summit' as const, icon: 'billionaireSummit' as const, label: { en: 'Billionaire Summit', vi: 'Hội nghị Tỷ phú' } },
                ] as const
              ).map((act) => (
                <button
                  key={act.id}
                  type="button"
                  disabled={Boolean(life.actedThisYear[`famous_ceo_${act.id}`])}
                  onClick={() => props.onFamousCeoAction(act.id)}
                  className="flex items-center gap-2 rounded-xl border border-amber-200 bg-white p-2 text-left text-[11px] font-bold text-slate-800 hover:bg-amber-50 disabled:opacity-45"
                >
                  <ActionLogo name={act.icon} size={24} />
                  <span className="truncate">{l(act.label, lang)}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <CeoDashboard
          life={life}
          lang={lang}
          currency={currency}
          onCeoUpdateComp={onCeoUpdateComp}
          onCeoHeadcount={onCeoHeadcount}
          onCeoStrategy={onCeoStrategy}
          onCeoAcquire={onCeoAcquire}
          onCeoTakePublic={onCeoTakePublic}
          onCeoStockAction={onCeoStockAction}
          onCeoInjectCapital={props.onCeoInjectCapital}
          onCeoLaunchProduct={props.onCeoLaunchProduct}
          onCeoLaunchPortfolioProduct={props.onCeoLaunchPortfolioProduct}
          onCeoUpdateProductControls={props.onCeoUpdateProductControls}
          onCeoRetirePortfolioProduct={props.onCeoRetirePortfolioProduct}
          onCeoSelectProductSupplier={props.onCeoSelectProductSupplier}
          onCeoAcquireFacility={props.onCeoAcquireFacility}
          onCeoUpgradeFacility={props.onCeoUpgradeFacility}
          onCeoSellOrCloseFacility={props.onCeoSellOrCloseFacility}
          onCeoRunMoraleActivity={props.onCeoRunMoraleActivity}
          onCeoHireConsultant={props.onCeoHireConsultant}
          onCeoRunFinancialAudit={props.onCeoRunFinancialAudit}
          onCeoBorrowLoan={props.onCeoBorrowLoan}
          onCeoRepayLoan={props.onCeoRepayLoan}
          onCeoSellCompanyOutright={props.onCeoSellCompanyOutright}
          onLaunchMnaMinigame={props.onLaunchMnaMinigame}
          onLaunchIpoTicker={() => props.onLaunchTickerRush('ipo')}
          onRetire={onRetire}
          onQuitCareer={onQuitCareer}
        />
      </div>
    );
  }

  if (life.uniformed && life.career && !life.career.retired) {
    return (
      <UniformedDashboard
        life={life}
        lang={lang}
        currency={currency}
        onOfficerAction={props.onUniformedAction}
        onRequestPromotion={props.onUniformedPromote}
        onLaunchCommandPuzzle={props.onLaunchCommandPuzzle}
        onLaunchCommandReview={props.onLaunchCommandReview}
        onPowerAbuse={props.onUniformedPowerAbuse}
        onCleanseHeat={props.onUniformedCleanseHeat}
        onResign={props.onUniformedResign}
      />
    );
  }

  const jobActionsLeft = Math.max(0, MAX_YEARLY_JOB_ACTIONS - (life.yearlyJobActions ?? 0));
  const approval = life.career?.supervisorApproval ?? 70;
  const eliteGrace = life.familyBackground === 'elite' ? 8 : 0;
  const promoReq = life.career && !life.career.isPartTime ? getPromotionRequirements(life) : null;
  const intelEligible = isEligibleForIntelligence(life);

  const retSpec = getCountryRetirementSpec(life.countryCode);

  return (
    <div className="space-y-4">
      {/* UK Royal Palace Duties Hub */}
      {life.royalty?.isRoyal && !life.royalty.abdicated && (
        <div
          className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 via-yellow-50/70 to-white p-3.5 space-y-2.5"
          data-testid="royal-palace-hub"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <ActionLogo name="royalCrown" size={38} />
              <div className="min-w-0">
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-700">
                  {t('royalPalaceHubTitle', lang)}
                </div>
                <div className="text-sm font-extrabold text-slate-900 truncate">
                  {l(
                    ROYAL_TITLE_LABELS[life.royalty.titleRank][
                      life.gender === 'female' ? 'female' : 'male'
                    ],
                    lang
                  )}
                </div>
                <div className="text-[11px] font-mono-nums font-semibold text-emerald-700">
                  {formatCurrency(life.royalty.sovereignGrantUsd, currency, lang)}
                  {t('perYearShort', lang)}
                </div>
              </div>
            </div>
          </div>
          {life.age >= 16 && (
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'state_banquet' as const, icon: 'stateBanquet' as const, label: { en: 'Host State Banquet', vi: 'Tổ chức Quốc yến' } },
                  { id: 'royal_tour' as const, icon: 'royalTour' as const, label: { en: 'Commonwealth Tour', vi: 'Công du Khối Thịnh vượng' } },
                  { id: 'address_parliament' as const, icon: 'royalParliament' as const, label: { en: 'Address Parliament', vi: 'Phát biểu Nghị viện' } },
                  { id: 'scandal_pr' as const, icon: 'royalScandal' as const, label: { en: 'Palace PR & Media', vi: 'Xử lý Truyền thông' } },
                ] as const
              ).map((act) => (
                <button
                  key={act.id}
                  type="button"
                  disabled={Boolean(life.actedThisYear[`royal_${act.id}`])}
                  onClick={() => props.onRoyalDuty(act.id)}
                  className="flex items-center gap-2 rounded-xl border border-amber-200 bg-white p-2 text-left text-[11px] font-bold text-slate-800 hover:bg-amber-50 disabled:opacity-45"
                >
                  <ActionLogo name={act.icon} size={24} />
                  <span className="truncate">{l(act.label, lang)}</span>
                </button>
              ))}
              {life.age >= 18 && (
                <button
                  type="button"
                  onClick={() => props.onRoyalDuty('abdicate')}
                  className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-2 text-[11px] font-bold text-rose-800 hover:bg-rose-100"
                >
                  <ActionLogo name="abdicate" size={22} />
                  <span>{l({ en: 'Abdicate Royal Duties', vi: 'Thoái vị / Rời bỏ Tước vị Hoàng gia' }, lang)}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Senior Life: Write & Publish Memoirs (Age 60+) */}
      {life.age >= 60 && isEligibleForMemoirs(life) && !life.seniorLife?.memoirPublished && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <ActionLogo name="publishMemoir" size={36} />
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-indigo-950">
                {t('writeMemoirBtn', lang)}
              </div>
              <div className="text-[11px] text-indigo-800 leading-snug">
                {l(
                  {
                    en: 'Publish your life chronicle for lifetime annual book royalties & prestige.',
                    vi: 'Xuất bản hồi ký cuộc đời để nhận bản quyền hàng năm trọn đời & danh vọng.',
                  },
                  lang
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={props.onWriteMemoir}
            data-testid="write-memoir-btn"
            className="shrink-0 rounded-xl bg-indigo-600 px-3 py-2 text-[11px] font-extrabold text-white hover:bg-indigo-700"
          >
            {l({ en: 'Publish', vi: 'Xuất bản' }, lang)}
          </button>
        </div>
      )}

      {/* Active Pro Athlete Career Dashboard */}
      {life.proAthlete && (
        <AthleteDashboard
          life={life}
          lang={lang}
          currency={currency}
          onTrainSkill={props.onTrainProSkill}
          onTreatInjury={props.onTreatProInjury}
          onRequestTrade={props.onRequestProTrade}
          onNegotiateContract={props.onNegotiateProContract}
          onTakePed={props.onTakeProPed}
          onAthleteAction={props.onAthleteAction}
          onPlayLeagueMatch={props.onPlayLeagueMatch}
          onRetireAthlete={props.onRetireProAthlete}
        />
      )}

      {/* Active Expanded Celebrity Hub */}
      {life.celebrityCareer && (
        <div
          className="rounded-2xl border-2 border-fuchsia-300 bg-fuchsia-50/70 p-3.5 space-y-2.5"
          data-testid="celebrity-career-hub"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ActionLogo
              name={CELEBRITY_BRANCHES.find((b) => b.id === life.celebrityCareer?.branch)?.icon ?? 'fameStar'}
              size={38}
            />
            <div className="min-w-0">
              <div className="text-[10px] font-black uppercase tracking-wider text-fuchsia-800">
                {t('celebrityHubTitle', lang)} · {l(CELEBRITY_BRANCHES.find((b) => b.id === life.celebrityCareer?.branch)?.name, lang)}
              </div>
              <div className="text-sm font-extrabold text-slate-900 truncate">
                {l(CELEBRITY_RANKS[life.celebrityCareer.rankIndex]?.title, lang)}
              </div>
              <div className="text-[11px] text-slate-600 font-mono-nums">
                {l({ en: 'Works', vi: 'Tác phẩm' }, lang)}:{' '}
                {life.celebrityCareer.albumsReleased +
                  life.celebrityCareer.blockbusters +
                  life.celebrityCareer.worldTours}{' '}
                · {t('royaltyLabel', lang)}:{' '}
                {formatCurrency(life.celebrityCareer.annualStreamingRoyaltyUsd, currency, lang)}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ...(life.celebrityCareer.branch === 'musician'
                  ? [
                      { id: 'record_album', icon: 'recordAlbum', label: { en: 'Record Album', vi: 'Thu âm Album' } },
                      { id: 'world_tour', icon: 'worldTour', label: { en: 'World Tour', vi: 'Lưu diễn Thế giới' } },
                    ]
                  : life.celebrityCareer.branch === 'actor'
                    ? [
                        { id: 'blockbuster_film', icon: 'blockbusterFilm', label: { en: 'Blockbuster Film', vi: 'Đóng Phim Bom tấn' } },
                        { id: 'film_awards', icon: 'championshipCup', label: { en: 'Film Awards', vi: 'Dự Giải Điện ảnh' } },
                      ]
                    : [
                        { id: 'mega_stream', icon: 'megaStream', label: { en: 'Mega-Stream Event', vi: 'Đại sự kiện Livestream' } },
                        { id: 'signature_merch', icon: 'gift', label: { en: 'Signature Merch', vi: 'Ra mắt Dòng Sản phẩm' } },
                      ]),
                { id: 'charity_gala', icon: 'stateBanquet', label: { en: 'Charity Gala', vi: 'Gala Từ thiện' } },
                { id: 'crisis_pr', icon: 'royalScandal', label: { en: 'Crisis PR Team', vi: 'Xử lý Khủng hoảng PR' } },
                { id: 'celebrity_feud', icon: 'rival', label: { en: 'Public Feud', vi: 'Khẩu chiến Truyền thông' } },
                { id: 'launch_brand', icon: 'foundStartup', label: { en: 'Launch Personal Brand', vi: 'Ra mắt Thương hiệu Riêng' } },
              ] as Array<{ id: CelebrityActionId; icon: ActionIconName; label: LocalizedText }>
            ).map((act) => (
              <button
                key={act.id}
                type="button"
                disabled={Boolean(life.actedThisYear[`celeb_${act.id}`])}
                onClick={() => props.onCelebrityAction(act.id)}
                className="flex items-center gap-2 rounded-xl border border-fuchsia-200 bg-white p-2 text-left text-[11px] font-bold text-slate-800 hover:bg-fuchsia-50 disabled:opacity-45"
              >
                <ActionLogo name={act.icon} size={24} />
                <span className="truncate">{l(act.label, lang)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Criminal Record Status & Expungement Banner */}
      {life.criminalRecord && life.criminalRecord !== 'none' && (
        <div className="rounded-2xl border border-rose-300 bg-rose-50 p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <ActionLogo name="expunge" size={36} />
            <div className="min-w-0">
              <div className="text-xs font-black text-rose-900">
                {t('criminalRecordBanner', lang)}
              </div>
              <div className="text-[11px] text-rose-800 leading-snug">
                {life.criminalRecord === 'violent'
                  ? t('violentRecordLocked', lang)
                  : t('expungeRecordBtn', lang)}
              </div>
            </div>
          </div>
          {life.criminalRecord === 'non_violent' && (
            <button
              type="button"
              disabled={life.cash < 35_000}
              onClick={props.onExpungeRecord}
              className="shrink-0 rounded-xl bg-sky-600 px-3 py-2 text-[11px] font-black text-white hover:bg-sky-700 disabled:opacity-45 font-mono-nums"
            >
              {formatCurrency(35_000, currency, lang)}
            </button>
          )}
        </div>
      )}

      {life.career ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              {life.career.trackId === 'model' && (
                <ActionLogo name="modelScout" size={38} />
              )}
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-amber-800">
                  {life.career.retired ? t('retiredStatus', lang) : t('currentJob', lang)}
                </div>
                <div className="text-base font-extrabold text-slate-900 truncate">
                  {l(life.career.title, lang)}
                </div>
              </div>
            </div>
            {(() => {
              const grossPay = life.career.retired
                ? life.career.pension
                : life.career.salary;
              const netInfo = calculateNetIncome(grossPay, life.countryCode, {
                taxCutActive: (life.softPower?.lobbyingTaxCutYears ?? 0) > 0,
              });
              return (
                <div className="text-right shrink-0">
                  <div
                    className="text-sm font-extrabold font-mono-nums text-emerald-700"
                    title={formatCurrencyExact(netInfo.netUsd, currency)}
                  >
                    {t('netPayLabel', lang)}: {formatCurrency(netInfo.netUsd, currency, lang)}
                    <span className="text-[10px] font-normal text-slate-500">
                      {t('perYearShort', lang)}
                    </span>
                  </div>
                  <div
                    className="text-[11px] font-semibold font-mono-nums text-slate-600"
                    title={formatCurrencyExact(grossPay, currency)}
                  >
                    {t('grossPayLabel', lang)}: {formatCurrency(grossPay, currency, lang)} · -
                    {netInfo.effectiveTaxRatePct}% {t('expenseTaxNote', lang)}
                  </div>
                </div>
              );
            })()}
          </div>

          {!life.career.retired && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span>{t('performance', lang)}</span>
                    <span className="font-mono-nums">{life.career.performance}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-amber-200/70 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all"
                      style={{ width: `${life.career.performance}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span>{t('supervisorApproval', lang)}</span>
                    <span className="font-mono-nums">{approval}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-indigo-200/70 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all"
                      style={{ width: `${approval}%` }}
                    />
                  </div>
                </div>
              </div>

              {life.career.trackId === 'model' && (() => {
                const modelTrack = CAREER_TRACKS.find((tr) => tr.id === 'model');
                if (!modelTrack) return null;
                return (
                  <div
                    className="rounded-xl border border-pink-200 bg-white/90 p-2.5 space-y-1.5"
                    data-testid="model-career-ladder"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-wide text-pink-800">
                      <span>{l(modelTrack.category, lang)}</span>
                      <span className="font-mono-nums">
                        {life.career.levelIndex + 1} / {modelTrack.levels.length}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {modelTrack.levels.map((lvl, idx) => {
                        const isCurrent = idx === life.career?.levelIndex;
                        const isReached = idx <= (life.career?.levelIndex ?? 0);
                        return (
                          <div
                            key={lvl.title.en}
                            className={`rounded-lg px-1 py-1 text-center text-[9px] font-extrabold leading-tight border ${
                              isCurrent
                                ? 'bg-pink-600 text-white border-pink-600 shadow-xs'
                                : isReached
                                ? 'bg-pink-100 text-pink-900 border-pink-200'
                                : 'bg-slate-50 text-slate-400 border-slate-200'
                            }`}
                          >
                            {l(lvl.title, lang)}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              <div className="flex items-center justify-between text-[11px] font-bold text-amber-900 pt-1 gap-1.5 flex-wrap">
                <span>{t('actionsRemainingYear', lang)}</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {promoReq && (
                    <span className="font-mono-nums px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-950">
                      {t('tenureLabel', lang)}: {life.career.yearsInJob}/{promoReq.requiredTenure} {t('yearsShort', lang)}
                    </span>
                  )}
                  {promoReq?.requiredLooks && (
                    <span className="font-mono-nums px-2 py-0.5 rounded-md bg-pink-100 border border-pink-300 text-pink-950">
                      {t('statLooks', lang)}: {life.stats.looks}/{promoReq.requiredLooks}%
                    </span>
                  )}
                  <span className="font-mono-nums px-2 py-0.5 rounded-md bg-white border border-amber-200">
                    {jobActionsLeft} / {MAX_YEARLY_JOB_ACTIONS}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onJobAction('workHarder')}
                  disabled={jobActionsLeft <= 0}
                  className="flex items-center gap-2 p-2 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-800 hover:bg-amber-100/50 disabled:opacity-45"
                >
                  <ActionLogo name="workHarder" size={28} />
                  <span className="truncate">{t('workHarder', lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onJobAction('askForRaise')}
                  disabled={jobActionsLeft <= 0 || Boolean(life.actedThisYear.askRaise)}
                  className="flex items-center gap-2 p-2 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-800 hover:bg-amber-100/50 disabled:opacity-45"
                >
                  <ActionLogo name="askRaise" size={28} />
                  <span className="truncate">{t('askForRaise', lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onJobAction('networkBoss')}
                  disabled={jobActionsLeft <= 0}
                  className="flex items-center gap-2 p-2 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-800 hover:bg-amber-100/50 disabled:opacity-45"
                >
                  <ActionLogo name="networkBoss" size={28} />
                  <span className="truncate">{t('networkBoss', lang)}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onJobAction('slackOff')}
                  disabled={jobActionsLeft <= 0}
                  className="flex items-center gap-2 p-2 rounded-xl bg-white border border-amber-200 text-xs font-bold text-slate-800 hover:bg-amber-100/50 disabled:opacity-45"
                >
                  <ActionLogo name="slackOff" size={28} />
                  <span className="truncate">{t('slackOff', lang)}</span>
                </button>

                {!life.career.isPartTime && (
                  <button
                    type="button"
                    onClick={onRequestPromotion}
                    disabled={Boolean(life.actedThisYear.promote)}
                    className="flex items-center gap-2 p-2 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-emerald-800 hover:bg-emerald-50 disabled:opacity-45"
                  >
                    <ActionLogo name="promote" size={28} />
                    <span className="truncate">{t('askRaise', lang)}</span>
                  </button>
                )}

                {life.age >= 60 && (
                  <button
                    type="button"
                    onClick={onRetire}
                    title={`${l({ en: 'Benchmark', vi: 'Mốc chuẩn' }, lang)}: ${retSpec.standardRetirementAge}`}
                    className="flex items-center gap-2 p-2 rounded-xl bg-white border border-teal-200 text-xs font-bold text-teal-800 hover:bg-teal-50"
                  >
                    <ActionLogo name="retire" size={28} />
                    <span className="truncate">{t('retirePensionBtn', lang)}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onQuitCareer}
                  className="flex items-center gap-2 p-2 rounded-xl bg-white border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-50"
                >
                  <ActionLogo name="resign" size={28} />
                  <span className="truncate">{t('quitBtn', lang)}</span>
                </button>
              </div>
              {!life.career.isPartTime && (
                <div className="text-[11px] font-medium text-amber-900/80 pt-1">
                  ★ {t('degreeAccelNote', lang)}
                </div>
              )}
            </>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600">
          <div className="font-bold text-slate-800 mb-0.5">{t('noJobYet', lang)}</div>
          {life.age < 14 && <p>{t('tooYoungToWork', lang)}</p>}
        </div>
      )}

      {life.age >= 14 && (
        <>
          {/* Decluttered 4-Category Occupation Tab Bar */}
          <div
            className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-100"
            role="tablist"
            data-testid="occupation-category-tabs"
          >
            {(
              [
                { id: 'primary', label: t('occCatPrimary', lang) },
                { id: 'business', label: t('occCatBusiness', lang) },
                { id: 'sidegigs', label: t('occCatSideGigs', lang) },
                { id: 'authority', label: t('occCatAuthority', lang) },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={occTab === item.id}
                data-testid={`occ-tab-${item.id}`}
                onClick={() => setOccTab(item.id)}
                className={`h-9 rounded-lg text-[11px] font-extrabold transition-colors px-1 truncate ${
                  occTab === item.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {occTab === 'business' && (
            <div className="space-y-4">
              <BusinessOwnershipPanel
                life={life}
                lang={lang}
                currency={currency}
                onFoundStartup={props.onFoundStartup}
                onBuyoutCompany={props.onBuyoutCompany}
              />
              {life.age >= 18 && (
                <FamePanel
                  life={life}
                  lang={lang}
                  currency={currency}
                  onFameAction={onFameAction}
                />
              )}
            </div>
          )}

          {occTab === 'authority' && (
            <div className="space-y-3">
              {/* Secret Directorate Cabal Invitation / Inner Chamber */}
              <CabalPanel
                life={life}
                lang={lang}
                onJoinCabal={props.onJoinCabal}
                onExecuteDirective={props.onExecuteCabalDirective}
              />

              {/* Secret Intelligence Recruitment Invite */}
              {intelEligible && (
                <div className="rounded-2xl border border-sky-400 bg-gradient-to-r from-slate-900 to-sky-950 p-4 text-white shadow-md">
                  <div className="flex items-start gap-3">
                    <ActionLogo name="intelligence" size={42} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-black uppercase tracking-widest text-sky-300">
                        {t('intelInviteTitle', lang)}
                      </div>
                      <p className="mt-1 text-xs text-slate-200 leading-relaxed">
                        {t('intelInviteDesc', lang)}
                      </p>
                      <button
                        type="button"
                        onClick={props.onJoinIntelligence}
                        className="mt-2.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-sky-400 transition"
                      >
                        {t('intelJoinBtn', lang)}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Mandatory Military Service & Uniformed Officer Tracks */}
              {life.age >= 18 ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 space-y-3">
                  <div className="flex items-start gap-3">
                    <ActionLogo name="enlist" size={40} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h4 className="text-xs font-extrabold text-emerald-950">
                          {t('militaryServiceTitle', lang)}
                        </h4>
                        {life.militaryService?.status === 'enlisted' && (
                          <span className="rounded-md bg-emerald-700 px-2 py-0.5 text-[10px] font-black text-white">
                            {t('enlistedBadge', lang)} ({life.militaryService.yearsServed}/2)
                          </span>
                        )}
                        {life.militaryService?.status === 'completed' && (
                          <span className="rounded-md bg-teal-700 px-2 py-0.5 text-[10px] font-black text-white">
                            ✓ {t('serviceCompletedBadge', lang)} ({life.militaryService.performance}%)
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-emerald-900/80">
                        {t('militaryServiceDesc', lang)}
                      </p>
                      {life.militaryService?.status === 'none' && (
                        <button
                          type="button"
                          onClick={props.onEnlistMilitaryService}
                          data-testid="enlist-military-btn"
                          className="mt-2 w-full rounded-xl bg-emerald-700 py-2 text-xs font-extrabold text-white hover:bg-emerald-800 transition-colors"
                        >
                          {t('enlistNowBtn', lang)}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Military & Police Officer Commissioning Cards */}
                  <div className="border-t border-emerald-200 pt-2.5 space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wide text-slate-700">
                      {t('uniformedCareersTitle', lang)}
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {(() => {
                        const milReady = canJoinMilitary(life);
                        const polReady = canJoinPolice(life);
                        return (
                          <>
                            <div className="flex items-center justify-between gap-2.5 rounded-xl border border-emerald-200 bg-white p-2.5">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <ActionLogo name="military" size={34} />
                                <div className="min-w-0">
                                  <div className="text-xs font-extrabold text-slate-900 leading-tight">
                                    {t('joinMilitaryBtn', lang)}
                                  </div>
                                  <div className="text-[10px] text-slate-500 leading-tight mt-0.5">
                                    {t('militaryPrereqHint', lang)}
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                disabled={!milReady}
                                onClick={() => props.onJoinUniformed('military')}
                                data-testid="join-military-btn"
                                className="h-8 px-3 rounded-lg bg-emerald-700 text-white text-[11px] font-extrabold hover:bg-emerald-800 disabled:opacity-40 shrink-0"
                              >
                                {milReady ? t('applyBtn', lang) : '🔒'}
                              </button>
                            </div>

                            <div className="flex items-center justify-between gap-2.5 rounded-xl border border-blue-200 bg-white p-2.5">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <ActionLogo name="police" size={34} />
                                <div className="min-w-0">
                                  <div className="text-xs font-extrabold text-slate-900 leading-tight">
                                    {t('joinPoliceBtn', lang)}
                                  </div>
                                  <div className="text-[10px] text-slate-500 leading-tight mt-0.5">
                                    {t('policePrereqHint', lang)}
                                  </div>
                                </div>
                              </div>
                              <button
                                type="button"
                                disabled={!polReady}
                                onClick={() => props.onJoinUniformed('police')}
                                data-testid="join-police-btn"
                                className="h-8 px-3 rounded-lg bg-blue-700 text-white text-[11px] font-extrabold hover:bg-blue-800 disabled:opacity-40 shrink-0"
                              >
                                {polReady ? t('applyBtn', lang) : '🔒'}
                              </button>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600">
                  {t('militaryServiceDesc', lang)}
                </div>
              )}
            </div>
          )}

          {occTab === 'sidegigs' && (
            <div className="space-y-4">
              {(() => {
                const shiftsUsed = Object.keys(life.actedThisYear).filter((k) =>
                  k.startsWith('sidegig_shift_')
                ).length;
                const shiftsLeft = Math.max(0, MAX_YEARLY_SIDE_GIG_SHIFTS - shiftsUsed);
                const lowBarrierGigs = PART_TIME_GIGS.filter((g) => g.tier === 'low');
                const skillBasedGigs = PART_TIME_GIGS.filter((g) => g.tier === 'skill');

                const renderGigCard = (gig: (typeof PART_TIME_GIGS)[number]) => {
                  const meetsAge = life.age >= gig.minAge;
                  const meetsStats =
                    (!gig.minSmarts || life.stats.smarts >= gig.minSmarts) &&
                    (!gig.minHealth || life.stats.health >= gig.minHealth) &&
                    (!gig.minLooks || life.stats.looks >= gig.minLooks);
                  const eligible = meetsAge && meetsStats;
                  const gigSalary = getCountrySalary(gig, life.countryCode);
                  const shiftPay = getCountrySalary(
                    { usSalary: gig.shiftPayoutUs, vnSalary: gig.shiftPayoutVn },
                    life.countryCode
                  );
                  return (
                    <div
                      key={gig.id}
                      className="rounded-2xl border border-slate-200 p-3 bg-white space-y-2.5"
                    >
                      <div className="flex items-start gap-3">
                        <ActionLogo name={gig.icon} size={40} />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-extrabold text-slate-900 leading-snug">
                            {l(gig.title, lang)}
                          </div>
                          <div className="text-[11px] text-slate-500 leading-snug">
                            {l(gig.description, lang)}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] font-mono-nums font-bold">
                            <span className="text-emerald-700">
                              {formatCurrency(gigSalary, currency, lang)}{t('perYearShort', lang)}
                            </span>
                            <span className="text-blue-700">
                              ~{formatCurrency(shiftPay, currency, lang)}/{l({ en: 'shift', vi: 'ca' }, lang)}
                            </span>
                            <span className="text-slate-500">
                              {t('ageLabel', lang)} {gig.minAge}+
                              {gig.minSmarts ? ` · ${t('statSmarts', lang)} ${gig.minSmarts}+` : ''}
                              {gig.minHealth ? ` · ${t('statHealth', lang)} ${gig.minHealth}+` : ''}
                              {gig.minLooks ? ` · ${t('statLooks', lang)} ${gig.minLooks}+` : ''}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          disabled={!eligible || shiftsLeft <= 0}
                          onClick={() => props.onWorkSideGigShift(gig.id)}
                          data-testid={`work-shift-${gig.id}`}
                          className="h-9 px-2 rounded-xl bg-emerald-600 text-white text-[11px] font-extrabold hover:bg-emerald-700 disabled:opacity-40 transition-colors truncate"
                        >
                          {t('workShiftBtn', lang)} ({shiftsLeft}/{MAX_YEARLY_SIDE_GIG_SHIFTS})
                        </button>
                        <button
                          type="button"
                          disabled={!eligible}
                          onClick={() => onApplyPartTime(gig.id)}
                          className="h-9 px-2 rounded-xl bg-slate-900 text-white text-[11px] font-bold hover:bg-slate-800 disabled:opacity-40 transition-colors truncate"
                        >
                          {t('steadyPartTimeBtn', lang)}
                        </button>
                      </div>
                    </div>
                  );
                };

                return (
                  <>
                    <div className="space-y-2">
                      <h4 className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
                        {t('sideGigsLowBarrier', lang)}
                      </h4>
                      {lowBarrierGigs.map(renderGigCard)}
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xs font-extrabold uppercase tracking-wide text-indigo-700">
                        {t('sideGigsSkillBased', lang)}
                      </h4>
                      {skillBasedGigs.map(renderGigCard)}
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {occTab === 'primary' && (
            <div className="space-y-3">
              {/* Going Pro Athletics Pathway & Open Tryouts (Strict Qualification Gate) */}
              {!life.proAthlete && life.age >= 15 && life.age <= 26 && (
                <div
                  className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3 space-y-2.5"
                  data-testid="going-pro-pathway-card"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ActionLogo name="proAthlete" size={34} />
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-emerald-950">
                          {t('goingProSectionTitle', lang)}
                        </div>
                        <div className="text-[10px] text-emerald-800 leading-snug">
                          {t('goingProGateNotice', lang)}
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-emerald-200 text-[10px] font-extrabold font-mono-nums text-emerald-900 shrink-0">
                      {t('athleticismLabel', lang)}: {getAthleticism(life)}%
                    </span>
                  </div>

                  {life.age >= 18 && life.age <= 26 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-black uppercase tracking-wide text-emerald-900">
                        {t('openProTryoutsTitle', lang)}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {PRO_SPORT_IDS.map((sid) => {
                          const spec = PRO_SPORTS[sid];
                          const canTryout = getAthleticism(life) >= 65 && !life.actedThisYear[`tryout_${sid}`];
                          return (
                            <button
                              key={sid}
                              type="button"
                              disabled={!canTryout}
                              onClick={() => props.onAttemptProTryout(sid)}
                              data-testid={`tryout-sport-${sid}`}
                              className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-2.5 py-2 text-left hover:bg-emerald-100 disabled:opacity-45"
                            >
                              <ActionLogo name={spec.icon} size={24} />
                              <div className="min-w-0">
                                <div className="text-[11px] font-extrabold text-emerald-950 truncate">
                                  {l(spec.name, lang)}
                                </div>
                                <div className="text-[9px] font-semibold text-emerald-700 truncate">
                                  {t('attemptTryoutBtn', lang)}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {!life.celebrityCareer && life.age >= 16 && (
                <div className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50/60 p-3 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <ActionLogo name="fameStar" size={34} />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-fuchsia-950">
                        {t('celebrityHubTitle', lang)}
                      </div>
                      <div className="text-[10px] text-fuchsia-800">
                        {l(
                          {
                            en: 'Ages 16+ · Launch an Idol, Film Actor, or verified Digital Creator career',
                            vi: 'Từ 16 tuổi · Khởi đầu con đường Ca sĩ/Idol, Diễn viên hoặc Influencer (khi đủ 250K+ follow)',
                          },
                          lang
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {CELEBRITY_BRANCHES.map((branch) => {
                      const creatorLocked = branch.id === 'creator' && !life.influencerUnlocked;
                      return (
                        <button
                          key={branch.id}
                          type="button"
                          disabled={creatorLocked}
                          onClick={() => props.onJoinCelebrity(branch.id)}
                          data-testid={`join-celeb-${branch.id}`}
                          className="flex flex-col items-center gap-1 rounded-xl border border-fuchsia-200 bg-white p-2 text-[10px] font-bold text-fuchsia-950 hover:bg-fuchsia-100 disabled:opacity-45"
                        >
                          <ActionLogo name={branch.icon} size={24} />
                          <span className="truncate w-full text-center">{l(branch.name, lang)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {life.age >= 16 && (
                <InfluencerHubPanel
                  life={life}
                  lang={lang}
                  currency={currency}
                  onCreateAccount={props.onCreateSocialAccount}
                  onPostContent={props.onPostSocialContent}
                  onBuyFollowers={props.onBuySocialFollowers}
                  onAppealBan={props.onAppealSocialBan}
                  onHandleSponsor={props.onHandleSponsorOffer}
                  onBecomeOfficialInfluencer={props.onBecomeOfficialInfluencer}
                  onLaunchMerch={props.onLaunchInfluencerMerch}
                  onPivotCareer={(branch) => props.onJoinCelebrity(branch)}
                />
              )}

              {life.education.hasDegree && (() => {
                const dTier = life.education.universityTier ?? 'mid';
                const prof = getDiplomaHireProfile(dTier, life.education.uniGraduationGpa);
                const bandLabel =
                  prof.gradeBand === 'good'
                    ? t('gradeBandGood', lang)
                    : prof.gradeBand === 'average'
                    ? t('gradeBandAverage', lang)
                    : t('gradeBandBad', lang);
                return (
                  <div className="rounded-xl bg-blue-50 border border-blue-200 px-3 py-2 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold text-blue-950">
                      <span className="truncate">
                        {t('diplomaOddsBanner', lang)} · {l(TIER_LABELS[dTier], lang)}
                      </span>
                      <span className="font-mono-nums px-1.5 py-0.5 rounded-md bg-blue-700 text-white shrink-0">
                        {Math.round(prof.hireChance * 100)}%
                      </span>
                    </div>
                    <div className="text-[11px] text-blue-800 font-medium">
                      {t('graduationGpaLabel', lang)}:{' '}
                      <span className="font-mono-nums font-bold">
                        {(life.education.uniGraduationGpa ?? 2.85).toFixed(2)}
                      </span>{' '}
                      ({bandLabel})
                    </div>
                    {prof.salaryBoostPct > 0 && (
                      <div className="text-[11px] font-bold text-emerald-700">
                        ★ {t('highTierBonusTag', lang)}
                      </div>
                    )}
                  </div>
                );
              })()}
              {life.familyBackground === 'elite' && !life.education.hasDegree && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] font-bold text-amber-800">
                  ★ {t('eliteInterviewBoost', lang)} (100% · +8)
                </div>
              )}
              <select
                value={majorFilter}
                onChange={(e) => setMajorFilter(e.target.value as 'all' | 'open' | MajorId)}
                aria-label={t('chooseMajorLabel', lang)}
                className="w-full h-9 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-800"
              >
                <option value="all">{l({ en: 'All Career Tracks', vi: 'Tất cả Ngành nghề' }, lang)}</option>
                <option value="open">{l({ en: 'Open / No Major Lock', vi: 'Không yêu cầu Chuyên ngành' }, lang)}</option>
                {MAJORS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {l(m.name, lang)}
                  </option>
                ))}
              </select>
              {CAREER_TRACKS.filter((tr) => {
                if (majorFilter === 'all') return true;
                if (majorFilter === 'open') return !tr.requiredMajor;
                return tr.requiredMajor === majorFilter;
              }).map((track) => {
                const majorObj = MAJORS.find((m) => m.id === track.requiredMajor);
                const hasMajor =
                  !track.requiredMajor ||
                  life.education.degreeMajor === track.requiredMajor;
                const hasAnyDegree = !track.requiresAnyDegree || life.education.hasDegree;
                const meetsStats =
                  life.stats.smarts + eliteGrace >= track.minSmarts &&
                  life.stats.looks + eliteGrace >= track.minLooks;
                const scoutUnlocked =
                  !track.scoutOnly || Boolean(life.storyFlags?.model_scout_accepted);
                const minAgeForTrack =
                  track.id === 'model' && scoutUnlocked ? 16 : 18;
                const eligible =
                  life.age >= minAgeForTrack &&
                  hasMajor &&
                  hasAnyDegree &&
                  meetsStats &&
                  scoutUnlocked;
                const chancePct = Math.round(getJobInterviewChance(life, track) * 100);
                const localEntrySalary = getCountrySalary(track.levels[0], life.countryCode);
                const localEntryNet = calculateNetIncome(localEntrySalary, life.countryCode);
                const trackIcon: ActionIconName =
                  track.id === 'model'
                    ? 'modelScout'
                    : track.id === 'politics'
                      ? 'politics'
                      : isFameCareerTrack(track.id)
                        ? track.id === 'athlete'
                          ? 'varsitySports'
                          : 'fameStar'
                        : 'occupation';

                return (
                  <div
                    key={track.id}
                    className="rounded-2xl border border-slate-200 p-3 bg-white flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <ActionLogo name={trackIcon} size={38} />
                      <div className="min-w-0">
                        <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5 flex-wrap">
                          <span>{l(track.category, lang)} · {chancePct}%</span>
                          {track.scoutOnly && !scoutUnlocked && (
                            <span className="px-1.5 py-0.5 rounded bg-pink-100 text-[9px] font-black text-pink-900">
                              {t('modelScoutOnlyBadge', lang)}
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-bold text-slate-900 truncate">
                          {l(track.levels[0].title, lang)}
                        </div>
                        <div className="text-xs font-mono-nums text-emerald-700 font-semibold">
                          {t('netPayLabel', lang)}: {formatCurrency(localEntryNet.netUsd, currency, lang)}
                          {t('perYearShort', lang)}
                          <span className="text-[10px] font-medium text-slate-500 ml-1">
                            ({t('grossPayLabel', lang)} {formatCurrency(localEntrySalary, currency, lang)} · -{localEntryNet.effectiveTaxRatePct}%)
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {track.id === 'model'
                            ? t('modelCareerRankNote', lang)
                            : majorObj
                              ? `${t('requiresDegree', lang)} ${l(majorObj.name, lang)}`
                              : track.requiresAnyDegree
                                ? t('requiresAnyDegree', lang)
                                : t('requirementsMet', lang)}
                          {track.minSmarts > 0 ? ` · ${t('requiresSmarts', lang)} ${track.minSmarts}+` : ''}
                          {track.minLooks > 0 ? ` · ${t('requiresLooks', lang)} ${track.minLooks}+` : ''}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!eligible}
                      onClick={() => onApplyCareer(track.id)}
                      className="h-9 px-3.5 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 disabled:opacity-40 shrink-0"
                    >
                      {track.scoutOnly && !scoutUnlocked ? '🔒' : t('applyBtn', lang)}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};

/* ---------------- EDUCATION ---------------- */
