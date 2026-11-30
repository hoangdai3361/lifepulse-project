import React, { useState } from 'react';
import { l, t } from '../data/i18n';
import {
  SOCIAL_CATEGORIES,
  SOCIAL_PLATFORM_IDS,
  SOCIAL_PLATFORMS,
} from '../data/sportsInfluencer';
import { isInfluencerUnlockEligible } from '../game/engine';
import type {
  Currency,
  Language,
  LifeState,
  SocialContentCategory,
  SocialPlatformId,
} from '../types';
import { formatEventCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface InfluencerHubPanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onCreateAccount: (platformId: SocialPlatformId) => void;
  onPostContent: (
    platformId: SocialPlatformId,
    category: SocialContentCategory,
    opts?: { viralTrend?: boolean; collab?: boolean }
  ) => void;
  onBuyFollowers: (platformId: SocialPlatformId) => void;
  onAppealBan: (platformId: SocialPlatformId) => void;
  onHandleSponsor: (offerId: string, accept: boolean) => void;
  onBecomeOfficialInfluencer: () => void;
  onLaunchMerch: () => void;
  onPivotCareer?: (branch: 'musician' | 'actor') => void;
}

export const InfluencerHubPanel: React.FC<InfluencerHubPanelProps> = ({
  life,
  lang,
  currency,
  onCreateAccount,
  onPostContent,
  onBuyFollowers,
  onAppealBan,
  onHandleSponsor,
  onBecomeOfficialInfluencer,
  onLaunchMerch,
  onPivotCareer,
}) => {
  const sm = life.socialMedia ?? {
    accounts: {},
    totalFollowers: 0,
    annualAdRevenueUsd: 0,
    totalEarnedUsd: 0,
    viralPostsCount: 0,
    pendingSponsorOffers: [],
    merchLaunched: false,
    annualMerchIncomeUsd: 0,
  };

  const [selectedCategory, setSelectedCategory] = useState<SocialContentCategory>('vlog');
  const [viralTrend, setViralTrend] = useState(false);
  const [collab, setCollab] = useState(false);

  const hasVerified = Object.values(sm.accounts).some((acc) => acc?.verified);
  const eligibleOfficial = isInfluencerUnlockEligible(life);
  const followerPct = Math.min(100, Math.round((sm.totalFollowers / 250_000) * 100));

  return (
    <div
      className="rounded-2xl border-2 border-fuchsia-200 bg-gradient-to-b from-fuchsia-50/75 to-white p-4 space-y-3.5"
      data-testid="influencer-hub-panel"
    >
      {/* Header & Unlock Gate Progress */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <ActionLogo
            name={life.influencerUnlocked ? 'verifiedCreator' : 'socialMediaHub'}
            size={42}
          />
          <div className="min-w-0">
            <div className="text-[10px] font-black uppercase tracking-wider text-fuchsia-800">
              {t('socialHubTitle', lang)}
            </div>
            <div className="text-base font-extrabold font-mono-nums text-slate-900">
              {sm.totalFollowers.toLocaleString()} {t('socialFollowersTotalLabel', lang)}
            </div>
            <div className="text-[11px] font-semibold font-mono-nums text-emerald-700">
              {t('socialAdRevLabel', lang)}:{' '}
              {formatEventCurrency(
                sm.annualAdRevenueUsd + (sm.merchLaunched ? sm.annualMerchIncomeUsd : 0),
                lang,
                currency
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Progress Banner */}
      {!life.influencerUnlocked ? (
        <div className="rounded-xl border border-fuchsia-200 bg-white p-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-fuchsia-950">
            <span className="truncate">{t('socialUnlockProgressLabel', lang)}</span>
            <span className="font-mono-nums shrink-0">{followerPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-fuchsia-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-fuchsia-600 transition-all"
              style={{ width: `${followerPct}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
            <span
              className={`px-2 py-0.5 rounded ${
                sm.totalFollowers >= 250_000
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              250K+ Followers
            </span>
            <span
              className={`px-2 py-0.5 rounded ${
                hasVerified ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {t('socialVerifiedTag', lang)} (100K+)
            </span>
            <span
              className={`px-2 py-0.5 rounded ${
                life.age >= 16 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
              }`}
            >
              16+
            </span>
          </div>
          {eligibleOfficial && (
            <button
              type="button"
              onClick={onBecomeOfficialInfluencer}
              data-testid="become-official-influencer-btn"
              className="w-full h-9 rounded-xl bg-fuchsia-600 text-white text-xs font-extrabold hover:bg-fuchsia-700 transition"
            >
              {t('socialOfficialBtn', lang)}
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50/90 p-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-950">
              <ActionLogo name="verifiedCreator" size={24} />
              <span>{t('socialActiveInfluencerTag', lang)}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {!sm.merchLaunched && (
              <button
                type="button"
                onClick={onLaunchMerch}
                data-testid="launch-influencer-merch-btn"
                className="h-8 px-3 rounded-lg bg-emerald-700 text-white text-[11px] font-extrabold hover:bg-emerald-800"
              >
                {t('socialLaunchMerchBtn', lang)}
              </button>
            )}
            {onPivotCareer && !life.celebrityCareer && life.age >= 18 && (
              <>
                <button
                  type="button"
                  onClick={() => onPivotCareer('musician')}
                  className="h-8 px-2.5 rounded-lg border border-fuchsia-300 bg-white text-[11px] font-bold text-fuchsia-900 hover:bg-fuchsia-50"
                >
                  {l({ en: 'Pivot: Musician', vi: 'Chuyển hướng: Ca sĩ' }, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onPivotCareer('actor')}
                  className="h-8 px-2.5 rounded-lg border border-fuchsia-300 bg-white text-[11px] font-bold text-fuchsia-900 hover:bg-fuchsia-50"
                >
                  {l({ en: 'Pivot: Actor', vi: 'Chuyển hướng: Diễn viên' }, lang)}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Post Studio Controls */}
      {Object.keys(sm.accounts).length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-2.5 space-y-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as SocialContentCategory)}
            aria-label={t('socialPostBtn', lang)}
            className="w-full h-9 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-800"
          >
            {SOCIAL_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {l(cat.name, lang)}
              </option>
            ))}
          </select>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-slate-700">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={viralTrend}
                onChange={(e) => setViralTrend(e.target.checked)}
                className="rounded border-slate-300 text-fuchsia-600"
              />
              <span>{t('socialViralTrendOpt', lang)}</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={collab}
                onChange={(e) => setCollab(e.target.checked)}
                className="rounded border-slate-300 text-fuchsia-600"
              />
              <span>{t('socialCollabOpt', lang)}</span>
            </label>
          </div>
        </div>
      )}

      {/* 4 Platforms Cards */}
      <div className="space-y-2">
        {SOCIAL_PLATFORM_IDS.map((pid) => {
          const spec = SOCIAL_PLATFORMS[pid];
          const acc = sm.accounts[pid];
          return (
            <div
              key={pid}
              className="rounded-xl border border-slate-200 bg-white p-3 space-y-2"
              data-testid={`social-platform-${pid}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <ActionLogo
                    name={acc?.verified ? 'verifiedCreator' : 'socialMediaHub'}
                    size={32}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-extrabold text-slate-900">
                        {l(spec.name, lang)}
                      </span>
                      {acc?.verified && (
                        <span className="px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 text-[10px] font-black">
                          ✓ {t('socialVerifiedTag', lang)}
                        </span>
                      )}
                      {acc?.suspended && (
                        <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-black">
                          {t('socialSuspendedTag', lang)}
                        </span>
                      )}
                      {acc && acc.shadowbanYears > 0 && !acc.suspended && (
                        <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-black">
                          {t('socialShadowbanTag', lang)}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono-nums text-slate-500">
                      {acc
                        ? `${acc.followers.toLocaleString()} ${t('socialFollowersTotalLabel', lang)}`
                        : `@${pid} · ${formatEventCurrency(spec.cpmUsdPer100k, lang, currency)} / 100K`}
                    </div>
                  </div>
                </div>
                {!acc && (
                  <button
                    type="button"
                    disabled={life.age < 13}
                    onClick={() => onCreateAccount(pid)}
                    data-testid={`create-social-${pid}`}
                    className="h-8 px-3 rounded-lg bg-fuchsia-600 text-white text-[11px] font-extrabold hover:bg-fuchsia-700 disabled:opacity-45 shrink-0"
                  >
                    {t('socialCreateAccBtn', lang)}
                  </button>
                )}
              </div>

              {acc && (
                <div className="grid grid-cols-2 gap-1.5">
                  {acc.suspended ? (
                    <button
                      type="button"
                      disabled={Boolean(life.actedThisYear[`appeal_${pid}`])}
                      onClick={() => onAppealBan(pid)}
                      data-testid={`appeal-social-${pid}`}
                      className="col-span-2 h-8 rounded-lg bg-amber-600 text-white text-[11px] font-extrabold hover:bg-amber-700 disabled:opacity-45"
                    >
                      {t('socialAppealBanBtn', lang)}
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={acc.postsThisYear >= 4}
                        onClick={() =>
                          onPostContent(pid, selectedCategory, { viralTrend, collab })
                        }
                        data-testid={`post-social-${pid}`}
                        className="h-8 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold hover:bg-slate-800 disabled:opacity-45 truncate"
                      >
                        {t('socialPostBtn', lang)} ({Math.max(0, 4 - acc.postsThisYear)}/4)
                      </button>
                      <button
                        type="button"
                        disabled={Boolean(life.actedThisYear[`social_buy_${pid}`])}
                        onClick={() => onBuyFollowers(pid)}
                        data-testid={`buy-followers-${pid}`}
                        className="h-8 rounded-lg border border-rose-200 bg-rose-50 text-rose-900 text-[11px] font-bold hover:bg-rose-100 disabled:opacity-45 truncate"
                      >
                        {t('socialBuyFollowersBtn', lang)}
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pending Sponsorship Proposals */}
      {sm.pendingSponsorOffers.length > 0 && (
        <div className="space-y-2 border-t border-fuchsia-200 pt-2.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wide text-fuchsia-950">
            {t('socialSponsorshipsTitle', lang)}
          </div>
          {sm.pendingSponsorOffers.map((offer) => (
            <div
              key={offer.id}
              className="rounded-xl border border-amber-200 bg-white p-2.5 space-y-2"
              data-testid={`sponsor-offer-${offer.id}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-extrabold text-slate-900">
                      {l(offer.brandName, lang)}
                    </span>
                    {offer.isShady && (
                      <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[9px] font-black">
                        {t('socialRiskySponsorTag', lang)}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono-nums font-bold text-emerald-700">
                    +{formatEventCurrency(offer.payoutUsd, lang, currency)}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onHandleSponsor(offer.id, true)}
                  data-testid={`accept-sponsor-${offer.id}`}
                  className="h-8 rounded-lg bg-emerald-600 text-white text-[11px] font-extrabold hover:bg-emerald-700"
                >
                  {t('socialAcceptSponsorBtn', lang)}
                </button>
                <button
                  type="button"
                  onClick={() => onHandleSponsor(offer.id, false)}
                  className="h-8 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 text-[11px] font-bold hover:bg-slate-100"
                >
                  {t('socialDeclineSponsorBtn', lang)}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
