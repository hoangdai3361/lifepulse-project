import React, { useState } from 'react';
import { HEALTHCARE_TIERS } from '../../data/expansionData';
import { COUNTRIES, l, t } from '../../data/i18n';
import { HUMANITY_POWER_THRESHOLD } from '../../data/mutant';
import { RIBBON_ORDER, RIBBONS } from '../../data/ribbons';
import { MURDER_METHODS, type MurderMethodId } from '../../data/romanceRetirement';
import {
  getInjuryTreatmentCostUsd,
  getMurderMethodCostUsd,
  isBlackMarketUnlocked,
  isEligibleForCabal,
} from '../../game/engine';
import type { Currency, Language, TombstoneRecord } from '../../types';
import { generateTombstoneFallbackBiography } from '../../utils/biography';
import { formatCurrency } from '../../utils/format';
import { ActionLogo } from '../ActionIcons';
import { BlackMarketPanel } from '../BlackMarketPanel';
import { CabalPanel } from '../CabalPanel';
import { InfluencePanel } from '../InfluencePanel';
import { InfluencerHubPanel } from '../InfluencerHubPanel';
import { LifeBiographyChart } from '../LifeBiographyChart';
import { MartialLongevitySection } from '../MartialLongevitySection';
import { NepoPanel } from '../NepoPanel';
import { SyndicatePanel } from '../SyndicatePanel';
import { type ActionDrawerProps, ActivityRow } from './shared';

export const ActivitiesPanel: React.FC<ActionDrawerProps> = ({
  life,
  lang,
  currency,
  onActivity,
  onEmigrate,
  onMutantAction,
  onDestroyWorld,
  onOpenCasino,
  onSiphonTax,
  onNepoRigJob,
  onNepoBailOut,
  onNepoCoverTracks,
  onJoinSyndicate,
  onSyndicateAction,
  onLaunderDirtyCash,
  onLaunchVaultHeist,
  onJoinCabal,
  onExecuteCabalDirective,
  onBlackMarketAuction,
  onUseBlackmailDossier,
  onInjectMutagenSerum,
  onAttemptMurderStranger,
  onCreateSocialAccount,
  onPostSocialContent,
  onBuySocialFollowers,
  onAppealSocialBan,
  onHandleSponsorOffer,
  onBecomeOfficialInfluencer,
  onLaunchInfluencerMerch,
  onJoinCelebrity,
}) => {
  const hasSpecialSection = Boolean(
    life.isMutant ||
      life.nepo?.isNepoBaby ||
      isEligibleForCabal(life) ||
      life.cabal?.member
  );
  const [actTab, setActTab] = useState<'lifestyle' | 'underworld' | 'special' | 'emigrate'>(
    hasSpecialSection ? 'special' : 'lifestyle'
  );
  const effectiveActTab =
    actTab === 'special' && !hasSpecialSection ? 'lifestyle' : actTab;

  const destinationCountries = COUNTRIES.filter((c) => c.code !== life.countryCode);
  const [targetCountry, setTargetCountry] = useState<string>(
    destinationCountries[0]?.code ?? 'US'
  );

  if (life.prisonYearsLeft > 0) {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl bg-slate-800 text-white p-4 flex items-center gap-3">
          <ActionLogo name="prison" size={44} />
          <div>
            <div className="text-sm font-extrabold">{t('prisonBanner', lang)}</div>
            <div className="text-xs text-slate-300">
              {life.prisonYearsLeft} {t('yearsLeft', lang)}
            </div>
          </div>
        </div>
        {life.nepo?.isNepoBaby && life.nepo.protectionActive && (
          <ActivityRow
            icon="rubberStamp"
            title={t('nepoBailOutBtn', lang)}
            subtitle={{
              en: t('nepoBailOutDesc', 'en'),
              vi: t('nepoBailOutDesc', 'vi'),
            }}
            onClick={onNepoBailOut}
            lang={lang}
          />
        )}
        <ActivityRow
          icon="library"
          title={{ en: 'Good Behavior & Library', vi: 'Cải tạo tốt & Đọc sách' }}
          subtitle={{ en: 'Chance to reduce sentence by 1 year', vi: 'Cơ hội giảm 1 năm án phạt' }}
          disabled={Boolean(life.actedThisYear.act_prisonBehavior)}
          onClick={() => onActivity('prisonBehavior')}
          lang={lang}
        />
        <ActivityRow
          icon="prison"
          title={t('prisonActionAppeal', lang)}
          subtitle={{
            en: `Hire legal counsel (${formatCurrency(1500, currency, lang)})`,
            vi: `Thuê luật sư kháng cáo (${formatCurrency(1500, currency, lang)})`,
          }}
          disabled={Boolean(life.actedThisYear.act_prisonAppeal) || life.cash < 1500}
          onClick={() => onActivity('prisonAppeal')}
          lang={lang}
        />
      </div>
    );
  }

  const relocationFee = life.familyBackground === 'elite' ? 0 : 2500;
  const activityTabs: Array<{
    id: 'lifestyle' | 'underworld' | 'special' | 'emigrate';
    label: string;
  }> = [
    ...(hasSpecialSection
      ? [{ id: 'special' as const, label: t('actCatSpecial', lang) }]
      : []),
    { id: 'lifestyle', label: t('actCatLifestyle', lang) },
    { id: 'underworld', label: t('actCatUnderworld', lang) },
    { id: 'emigrate', label: t('actCatTravel', lang) },
  ];

  return (
    <div className="space-y-4">
      {/* Decluttered Activities Category Tabs */}
      <div
        className={`grid gap-1 p-1 rounded-xl bg-slate-100 ${
          activityTabs.length === 4 ? 'grid-cols-4' : 'grid-cols-3'
        }`}
        role="tablist"
        data-testid="activities-category-tabs"
      >
        {activityTabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={effectiveActTab === item.id}
            data-testid={`act-tab-${item.id}`}
            onClick={() => setActTab(item.id)}
            className={`h-9 rounded-lg text-[11px] font-extrabold transition-colors px-1 truncate ${
              effectiveActTab === item.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {effectiveActTab === 'special' && hasSpecialSection && (
        <div className="space-y-4">
          <CabalPanel
            life={life}
            lang={lang}
            onJoinCabal={onJoinCabal}
            onExecuteDirective={onExecuteCabalDirective}
          />

          {life.nepo?.isNepoBaby && (
            <NepoPanel
              life={life}
              lang={lang}
              currency={currency}
              onSiphonTax={onSiphonTax}
              onRigCareer={onNepoRigJob}
              onBailOut={onNepoBailOut}
              onCoverTracks={onNepoCoverTracks}
            />
          )}

          {life.isMutant && (
            <section className="space-y-2.5 rounded-2xl border-2 border-purple-300 bg-purple-950 p-3.5 text-white">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-purple-200 truncate">
                  {t('mutantPowersSection', lang)}
                </h3>
                <span className="text-[11px] font-black font-mono-nums px-2 py-0.5 rounded-full bg-purple-800 text-purple-100 shrink-0">
                  {t('statSanity', lang)}: {life.sanity}%
                </span>
              </div>

              {Boolean(life.mutant && life.mutant.power > HUMANITY_POWER_THRESHOLD) && (
                <button
                  type="button"
                  onClick={onDestroyWorld}
                  className="w-full flex items-center gap-3 rounded-2xl border-2 border-red-400 bg-gradient-to-r from-red-700 to-rose-700 p-3 text-left shadow-lg shadow-red-900/50 hover:from-red-600 hover:to-rose-600 active:scale-[0.99] transition-all"
                >
                  <ActionLogo name="worldDestroyer" size={40} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-black uppercase tracking-wider text-white">
                      {t('destroyHumanityBtn', lang)}
                    </div>
                    <div className="text-[11px] text-red-100">
                      {t('strongerThanHumanityBadge', lang)}
                    </div>
                  </div>
                </button>
              )}

              <button
                type="button"
                disabled={Boolean(life.actedThisYear.mutant_telekinesis)}
                onClick={() => onMutantAction('telekinesis')}
                className="w-full flex items-center gap-3 rounded-2xl border border-purple-700 bg-purple-900/70 p-2.5 text-left hover:bg-purple-800/80 disabled:opacity-45"
              >
                <ActionLogo name="mutant" size={34} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {t('telekinesisBtn', lang)}
                  </div>
                  <div className="text-[11px] text-purple-200 font-mono-nums">
                    +Cash · -24% {t('statSanity', lang)}
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={Boolean(life.actedThisYear.mutant_mindControl)}
                onClick={() => onMutantAction('mindControl')}
                className="w-full flex items-center gap-3 rounded-2xl border border-purple-700 bg-purple-900/70 p-2.5 text-left hover:bg-purple-800/80 disabled:opacity-45"
              >
                <ActionLogo name="sanity" size={34} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {t('mindControlBtn', lang)}
                  </div>
                  <div className="text-[11px] text-purple-200 font-mono-nums">
                    +Smarts · -26% {t('statSanity', lang)}
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={Boolean(life.actedThisYear.mutant_darkBlast)}
                onClick={() => onMutantAction('darkBlast')}
                className="w-full flex items-center gap-3 rounded-2xl border border-purple-700 bg-purple-900/70 p-2.5 text-left hover:bg-purple-800/80 disabled:opacity-45"
              >
                <ActionLogo name="worldDestroyer" size={34} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-white truncate">
                    {t('darkBlastBtn', lang)}
                  </div>
                  <div className="text-[11px] text-purple-200 font-mono-nums">
                    +Cash · -32% {t('statSanity', lang)}
                  </div>
                </div>
              </button>
            </section>
          )}
        </div>
      )}

      {effectiveActTab === 'emigrate' && (
        <section className="space-y-2.5">
          <h3 className="text-xs font-extrabold text-teal-700">
            {t('emigrateSection', lang)}
          </h3>
          <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-3.5 space-y-2.5">
            <div className="flex items-center gap-3">
              <ActionLogo name="emigrate" size={38} />
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900">
                  {t('emigrateAction', lang)}
                </div>
                <div className="text-[11px] text-slate-600 leading-snug">
                  {t('emigrateSubtitle', lang)}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <select
                value={targetCountry}
                onChange={(e) => setTargetCountry(e.target.value)}
                aria-label={t('emigrateAction', lang)}
                className="flex-1 h-10 rounded-xl border border-teal-200 bg-white px-2.5 text-xs font-bold text-slate-900"
              >
                {destinationCountries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {l(c.name, lang)}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={life.age < 18 || life.cash < relocationFee}
                onClick={() => onEmigrate(targetCountry)}
                className="h-10 px-3.5 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700 disabled:opacity-45 shrink-0 font-mono-nums"
              >
                {t('emigrateBtn', lang)} ({formatCurrency(relocationFee, currency, lang)})
              </button>
            </div>
          </div>
        </section>
      )}

      {effectiveActTab === 'lifestyle' && (
        <div className="space-y-4">
          <section className="space-y-2">
            <h3 className="text-xs font-extrabold text-slate-500">
              {t('selfImprovementSection', lang)}
            </h3>
            <ActivityRow
              icon="library"
              title={{ en: 'Read at the Library', vi: 'Đọc sách tại Thư viện' }}
              subtitle={{ en: 'Boost Smarts & focus (Free)', vi: 'Tăng Trí tuệ & sự tập trung (Miễn phí)' }}
              disabled={Boolean(life.actedThisYear.act_readBook)}
              onClick={() => onActivity('readBook')}
              lang={lang}
            />
            <ActivityRow
              icon="meditate"
              title={{ en: 'Mindful Meditation', vi: 'Thiền định Tĩnh tâm' }}
              subtitle={{ en: 'Boost Happiness & Health (Free)', vi: 'Tăng Hạnh phúc & Sức khỏe (Miễn phí)' }}
              disabled={Boolean(life.actedThisYear.act_meditate)}
              onClick={() => onActivity('meditate')}
              lang={lang}
            />
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-extrabold text-slate-500">
              {t('entertainmentSection', lang)}
            </h3>
            <ActivityRow
              icon="nightlife"
              title={{ en: 'Nightlife & Club', vi: 'Quán Bar & Nightlife' }}
              subtitle={{
                en: `Age 18+ · ${formatCurrency(90, currency, lang)}`,
                vi: `Từ 18 tuổi · ${formatCurrency(90, currency, lang)}`,
              }}
              disabled={
                Boolean(life.actedThisYear.act_nightclub) || life.age < 18 || life.cash < 90
              }
              onClick={() => onActivity('nightclub')}
              lang={lang}
            />
            <ActivityRow
              icon="vacation"
              title={{ en: 'Coastal Vacation', vi: 'Du lịch Nghỉ dưỡng' }}
              subtitle={{
                en: `Big Happiness boost · ${formatCurrency(1400, currency, lang)}`,
                vi: `Tăng mạnh Hạnh phúc · ${formatCurrency(1400, currency, lang)}`,
              }}
              disabled={Boolean(life.actedThisYear.act_vacation) || life.cash < 1400}
              onClick={() => onActivity('vacation')}
              lang={lang}
            />
            <ActivityRow
              icon="lottery"
              title={{ en: 'Buy Lottery Ticket', vi: 'Mua Vé số Kiến thiết' }}
              subtitle={{
                en: `Win up to ${formatCurrency(85000, currency, lang)} · ${formatCurrency(20, currency, lang)}`,
                vi: `Giải độc đắc tới ${formatCurrency(85000, currency, lang)} · ${formatCurrency(20, currency, lang)}`,
              }}
              disabled={
                Boolean(life.actedThisYear.act_lottery) || life.age < 18 || life.cash < 20
              }
              onClick={() => onActivity('lottery')}
              lang={lang}
            />
            <ActivityRow
              icon="casino"
              title={t('blackjackTitle', lang)}
              subtitle={{
                en: 'Age 18+ · Interactive table game',
                vi: 'Từ 18 tuổi · Chơi bài Xì Dách trực tiếp',
              }}
              disabled={life.age < 18 || life.cash < 50}
              onClick={onOpenCasino}
              lang={lang}
            />
          </section>

          {life.age >= 13 && (
            <InfluencerHubPanel
              life={life}
              lang={lang}
              currency={currency}
              onCreateAccount={onCreateSocialAccount}
              onPostContent={onPostSocialContent}
              onBuyFollowers={onBuySocialFollowers}
              onAppealBan={onAppealSocialBan}
              onHandleSponsor={onHandleSponsorOffer}
              onBecomeOfficialInfluencer={onBecomeOfficialInfluencer}
              onLaunchMerch={onLaunchInfluencerMerch}
              onPivotCareer={(branch) => onJoinCelebrity(branch)}
            />
          )}
        </div>
      )}

      {effectiveActTab === 'underworld' && (
        <div className="space-y-4">
          <section className="space-y-2">
            <h3 className="text-xs font-extrabold text-rose-600">
              {t('crimeSection', lang)}
            </h3>
            <ActivityRow
              icon="crime"
              title={{ en: 'Pickpocket', vi: 'Móc túi nơi đông người' }}
              subtitle={{ en: 'Age 14+ · High risk of arrest', vi: 'Từ 14 tuổi · Rủi ro ngồi tù' }}
              disabled={Boolean(life.actedThisYear.act_pickpocket) || life.age < 14}
              onClick={() => onActivity('pickpocket')}
              lang={lang}
            />
            <ActivityRow
              icon="crime"
              title={{ en: 'Shoplift Boutique', vi: 'Trộm đồ Cửa hàng' }}
              subtitle={{ en: 'Age 14+ · Medium loot or jail', vi: 'Từ 14 tuổi · Thu lợi hoặc bị bắt' }}
              disabled={Boolean(life.actedThisYear.act_shoplift) || life.age < 14}
              onClick={() => onActivity('shoplift')}
              lang={lang}
            />
            <ActivityRow
              icon="crime"
              title={{ en: 'Corporate Fraud', vi: 'Gian lận Tài chính' }}
              subtitle={{ en: 'Age 18+ · Huge payout or 3 yrs prison', vi: 'Từ 18 tuổi · Tiền lớn hoặc 3 năm tù' }}
              disabled={Boolean(life.actedThisYear.act_corporateFraud) || life.age < 18}
              onClick={() => onActivity('corporateFraud')}
              lang={lang}
            />
          </section>

          {/* Murder Random Target (Age 16+) */}
          {life.age >= 16 && (
            <section
              className="rounded-2xl border border-rose-300 bg-rose-50/70 p-3.5 space-y-2.5"
              data-testid="underworld-murder-section"
            >
              <div className="flex items-center gap-2.5">
                <ActionLogo name="murderAmbush" size={32} />
                <div className="min-w-0">
                  <div className="text-xs font-black text-rose-950">
                    {t('murderRandomTitle', lang)}
                  </div>
                  <div className="text-[10px] text-rose-800 leading-snug">
                    {t('murderWarningNote', lang)}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {MURDER_METHODS.map((m) => {
                  const cost = getMurderMethodCostUsd(m.id, null);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={life.cash < cost}
                      data-testid={`stranger-murder-${m.id}`}
                      onClick={() => onAttemptMurderStranger(m.id)}
                      className="flex items-center gap-2 rounded-xl border border-rose-200 bg-white p-2 text-left text-[11px] font-bold text-rose-950 hover:bg-rose-100 disabled:opacity-45"
                    >
                      <ActionLogo name={m.icon} size={24} />
                      <div className="min-w-0">
                        <div className="truncate">{l(m.name, lang)}</div>
                        <div className="text-[10px] font-mono-nums text-rose-700">
                          {cost > 0 ? formatCurrency(cost, currency, lang) : t('freeLabel', lang)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {life.age >= 16 && (
            <SyndicatePanel
              life={life}
              lang={lang}
              currency={currency}
              onJoinSyndicate={onJoinSyndicate}
              onSyndicateAction={onSyndicateAction}
              onLaunderDirtyCash={onLaunderDirtyCash}
              onLaunchVaultHeist={onLaunchVaultHeist}
            />
          )}

          {isBlackMarketUnlocked(life) && (
            <BlackMarketPanel
              life={life}
              lang={lang}
              currency={currency}
              onResolveAuction={onBlackMarketAuction}
              onUseBlackmailDossier={onUseBlackmailDossier}
              onInjectMutagenSerum={onInjectMutagenSerum}
            />
          )}
        </div>
      )}
    </div>
  );
};

/* ---------------- HEALTH & MIND ---------------- */
export const HealthMindPanel: React.FC<ActionDrawerProps> = ({
  life,
  lang,
  currency,
  onActivity,
  onEnrollMartialDiscipline,
  onTrainMartialDiscipline,
  onLongevityTherapy,
  onVisitHealthcareTier,
  onTreatMedicalInjury,
  onLaunchMartialTournament,
}) => {
  const stressVal = life.stress ?? 15;
  const activeInjuries = life.medicalInjuries ?? [];
  const curseYears = life.poltergeistCurseYears ?? 0;
  return (
    <div className="space-y-3" data-testid="health-mind-panel">
      {/* Active Medical Injuries & Psychological Trauma Treatment */}
      {(activeInjuries.length > 0 || curseYears > 0) && (
        <div
          className="rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 space-y-2.5"
          data-testid="medical-injuries-section"
        >
          <div className="flex items-start gap-2.5">
            <ActionLogo name="emergencyRescue" size={34} />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-black text-rose-950">
                {t('medicalInjuriesTitle', lang)}
              </div>
              <div className="text-[10px] text-rose-800 leading-snug">
                {t('medicalInjuriesHint', lang)}
              </div>
            </div>
          </div>

          {curseYears > 0 && (
            <div className="flex items-center gap-2 rounded-xl bg-indigo-950/90 text-indigo-100 px-3 py-2 text-[11px] font-bold">
              <ActionLogo name="ghostHaunting" size={24} />
              <span>
                {t('poltergeistCurseActive', lang)} ({curseYears}{' '}
                {l({ en: 'yr', vi: 'năm' }, lang)})
              </span>
            </div>
          )}

          {activeInjuries.map((inj) => {
            const fee = getInjuryTreatmentCostUsd(inj, life);
            const canAfford = life.cash >= fee;
            return (
              <div
                key={inj.id}
                className="flex items-center justify-between gap-2.5 rounded-xl bg-white border border-rose-200 p-2.5"
              >
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900">
                    {l(inj.name, lang)}
                  </div>
                  <div className="text-[10px] text-rose-700 font-semibold">
                    -{inj.healthDrainPerYear} {t('statHealth', lang)} · -{inj.happinessDrainPerYear}{' '}
                    {t('statHappiness', lang)} / {l({ en: 'yr', vi: 'năm' }, lang)}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!canAfford}
                  data-testid={`treat-injury-${inj.type}`}
                  onClick={() => onTreatMedicalInjury(inj.id)}
                  className="shrink-0 px-2.5 py-1.5 rounded-xl bg-rose-600 text-white text-[11px] font-extrabold hover:bg-rose-700 disabled:opacity-45 transition"
                >
                  {inj.requiresTherapy
                    ? t('treatAtTherapyBtn', lang)
                    : t('treatAtHospitalBtn', lang)}{' '}
                  · {fee === 0 ? t('freeLabel', lang) : formatCurrency(fee, currency, lang)}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Section 11: Stress & Burnout Meter */}
      <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ActionLogo name="stress" size={34} />
            <div>
              <div className="text-xs font-black text-orange-950">
                {t('statStress', lang)}
              </div>
              {stressVal >= 75 && (
                <div className="text-[10px] font-bold text-rose-700">
                  {t('stressBurnoutWarning', lang)}
                </div>
              )}
            </div>
          </div>
          <span
            className={`text-sm font-black font-mono-nums ${
              stressVal >= 75 ? 'text-rose-600' : stressVal >= 45 ? 'text-amber-600' : 'text-emerald-700'
            }`}
          >
            {stressVal}%
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-orange-200/80 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              stressVal >= 75 ? 'bg-rose-600' : stressVal >= 45 ? 'bg-amber-500' : 'bg-emerald-500'
            }`}
            style={{ width: `${stressVal}%` }}
          />
        </div>
      </div>

      {/* Section 11: 3 Healthcare Tiers */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold text-slate-500">
            {t('healthcareTiersTitle', lang)}
          </h3>
          {life.seniorLife?.freeStateMedical && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-[9px] font-black text-white">
              {t('freeStateMedicalBadge', lang)}
            </span>
          )}
        </div>
        {HEALTHCARE_TIERS.map((tier) => {
          const baseFee = life.countryCode === 'VN' ? tier.vnCostUsd : tier.usCostUsd;
          const fee = life.seniorLife?.freeStateMedical ? 0 : baseFee;
          const disabled = Boolean(life.actedThisYear[`hc_${tier.id}`]) || life.cash < fee;
          return (
            <button
              key={tier.id}
              type="button"
              disabled={disabled}
              onClick={() => onVisitHealthcareTier(tier.id)}
              className="w-full flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left hover:bg-sky-50/60 disabled:opacity-45 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ActionLogo name={tier.icon} size={36} />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-slate-900 truncate">
                    {tier.name[lang]}
                  </div>
                  <div className="text-[11px] text-slate-500 leading-snug">
                    {tier.description[lang]}
                  </div>
                </div>
              </div>
              <span className="shrink-0 text-xs font-black font-mono-nums text-sky-700">
                {fee === 0 ? t('freeLabel', lang) : formatCurrency(fee, currency, lang)}
              </span>
            </button>
          );
        })}
      </div>

      <h3 className="text-xs font-extrabold text-slate-500 pt-1">
        {t('healthServicesSection', lang)}
      </h3>
      <ActivityRow
        icon="gym"
        title={{ en: 'Workout at the Gym', vi: 'Tập luyện tại Phòng Gym' }}
        subtitle={{
          en: `+Health, +Looks, -8% Stress · ${formatCurrency(40, currency, lang)}`,
          vi: `+Sức khỏe, +Ngoại hình, -8% Căng thẳng · ${formatCurrency(40, currency, lang)}`,
        }}
        disabled={Boolean(life.actedThisYear.act_gym) || life.cash < 40}
        onClick={() => onActivity('gym')}
        lang={lang}
      />
      <ActivityRow
        icon="meditate"
        title={{ en: 'Mindfulness & Breathwork', vi: 'Thiền & Thư giãn Tinh thần' }}
        subtitle={{ en: '+Happiness, -15% Stress (Free)', vi: '+Hạnh phúc, -15% Căng thẳng (Miễn phí)' }}
        disabled={Boolean(life.actedThisYear.act_meditate)}
        onClick={() => onActivity('meditate')}
        lang={lang}
      />
      <ActivityRow
        icon="surgery"
        title={{ en: 'Cosmetic Surgery', vi: 'Phẫu thuật Thẩm mỹ' }}
        subtitle={{
          en: `Age 18+ · High reward & risk · ${formatCurrency(3800, currency, lang)}`,
          vi: `Từ 18 tuổi · Hiệu quả cao nhưng có rủi ro · ${formatCurrency(3800, currency, lang)}`,
        }}
        disabled={
          Boolean(life.actedThisYear.act_plasticSurgery) ||
          life.age < 18 ||
          life.cash < 3800
        }
        onClick={() => onActivity('plasticSurgery')}
        lang={lang}
      />

      <MartialLongevitySection
        life={life}
        lang={lang}
        currency={currency}
        onEnrollMartialDiscipline={onEnrollMartialDiscipline}
        onTrainMartialDiscipline={onTrainMartialDiscipline}
        onCompeteMartialArts={onLaunchMartialTournament}
        onLongevityTherapy={onLongevityTherapy}
      />
    </div>
  );
};

/* ---------------- GRAVEYARD ---------------- */
export const GraveyardPanel: React.FC<{
  graveyard: TombstoneRecord[];
  lang: Language;
  currency: Currency;
  unlockedRibbonsCount: number;
  onOpenRibbonGallery: () => void;
}> = ({ graveyard, lang, currency, unlockedRibbonsCount, onOpenRibbonGallery }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={onOpenRibbonGallery}
        data-testid="graveyard-open-ribbons-btn"
        className="w-full flex items-center justify-between gap-3 rounded-2xl border border-purple-200 bg-purple-50/80 p-3.5 text-left hover:bg-purple-100/70 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <ActionLogo name="ribbonGallery" size={36} />
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-purple-950 truncate">
              {t('ribbonGalleryTitle', lang)}
            </div>
            <div className="text-[11px] text-purple-800/80 truncate">
              {t('ribbonCollectedLabel', lang)}: {unlockedRibbonsCount} / {RIBBON_ORDER.length}
            </div>
          </div>
        </div>
        <span className="shrink-0 text-xs font-black text-purple-700">→</span>
      </button>

      {graveyard.length === 0 ? (
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-center text-xs text-slate-500">
          {t('graveyardEmpty', lang)}
        </div>
      ) : (
        graveyard.map((rec) => {
          const ribbon = RIBBONS[rec.ribbonId];
          const isExpanded = expandedId === rec.id;
          const paragraphs =
            rec.biographyParagraphs?.[lang] ??
            generateTombstoneFallbackBiography(rec, lang, currency);
          return (
            <div
              key={rec.id}
              className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5"
            >
              <div className="flex items-start gap-3">
                <ActionLogo name="graveyard" size={40} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-extrabold text-slate-900 truncate">
                      {rec.name}
                    </div>
                    <span className="text-xs font-bold text-slate-600 shrink-0">
                      {t('ageLabel', lang)} {rec.ageAtDeath}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 leading-snug">
                    {l(rec.cityName, lang)} · {l(rec.careerHighlight, lang)}
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-slate-100 text-xs">
                    <span className="font-bold text-slate-800 truncate">
                      {l(ribbon.title, lang)}
                    </span>
                    <span className="font-mono-nums font-bold text-emerald-700 shrink-0">
                      {formatCurrency(rec.netWorth, currency, lang)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  data-testid={`graveyard-bio-btn-${rec.id}`}
                  onClick={() => setExpandedId(isExpanded ? null : rec.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <ActionLogo name="biographyChart" size={16} />
                  <span>{t('viewBiographyBtn', lang)}</span>
                </button>
              </div>
              {isExpanded && (
                <div className="pt-1 border-t border-slate-100">
                  <LifeBiographyChart
                    history={rec.history ?? []}
                    paragraphs={paragraphs}
                    lang={lang}
                    currency={currency}
                  />
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};
