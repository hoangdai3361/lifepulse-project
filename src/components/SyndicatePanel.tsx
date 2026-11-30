import React from 'react';
import { SYNDICATE_LADDERS } from '../data/careers';
import { l, t } from '../data/i18n';
import type { SyndicateActionId } from '../game/engine';
import type { Currency, Language, LifeState, LocalizedText } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface SyndicatePanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onJoinSyndicate: () => void;
  onSyndicateAction: (action: SyndicateActionId) => void;
  onLaunderDirtyCash: () => void;
  onLaunchVaultHeist?: () => void;
}

const SYNDICATE_JOIN_DESC: LocalizedText = {
  en: 'Swear loyalty to the local underworld clan—earn Dirty Cash via extortion, smuggling & vaults, then launder it cleanly.',
  vi: 'Gia nhập bang hội ngầm bản địa—kiếm Tiền bẩn qua bảo kê, buôn lậu & trộm két sắt rồi rửa sạch hợp pháp.',
};

const EXTORT_SUB: LocalizedText = { en: 'Low risk · Modest dirty cash', vi: 'Rủi ro thấp · Tiền bẩn ổn định' };
const SMUGGLE_SUB: LocalizedText = { en: 'Medium risk · High payout', vi: 'Rủi ro vừa · Lợi nhuận cao' };
const HEIST_SUB: LocalizedText = { en: 'High stakes · Huge vault haul', vi: 'Nguy hiểm cao · Khoản tiền cực lớn' };
const TURF_SUB: LocalizedText = { en: '-25% Police Heat · Cool down', vi: '-25% Truy nã · Giữ địa bàn' };

export const SyndicatePanel: React.FC<SyndicatePanelProps> = ({
  life,
  lang,
  currency,
  onJoinSyndicate,
  onSyndicateAction,
  onLaunderDirtyCash,
  onLaunchVaultHeist,
}) => {
  const ladder = SYNDICATE_LADDERS[life.syndicate?.countryCode ?? life.countryCode] ?? SYNDICATE_LADDERS.US;
  const rankSpec = life.syndicate
    ? ladder.ranks[life.syndicate.rankIndex] ?? ladder.ranks[0]
    : ladder.ranks[0];
  const hasLaunderChannel =
    life.assets.some((a) => a.category === 'realestate') || Boolean(life.company);

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <ActionLogo name="syndicate" size={36} />
          <div className="min-w-0">
            <h3 className="text-xs font-extrabold text-white truncate">
              {life.syndicate ? l(life.syndicate.clanName, lang) : t('syndicateTabTitle', lang)}
            </h3>
            <div className="text-[11px] text-zinc-400 truncate">
              {life.syndicate
                ? `${t('syndicateRankLabel', lang)}: ${l(rankSpec.title, lang)}`
                : l(ladder.clanName, lang)}
            </div>
          </div>
        </div>
        {life.dirtyCashUsd > 0 && (
          <div className="text-right shrink-0">
            <div className="text-[10px] text-amber-300 font-semibold">
              {t('dirtyCashLabel', lang)}
            </div>
            <div className="text-xs font-extrabold font-mono-nums text-amber-400">
              {formatCurrency(life.dirtyCashUsd, currency, lang)}
            </div>
          </div>
        )}
      </div>

      {!life.syndicate ? (
        <div className="space-y-2.5">
          <p className="text-[11px] text-zinc-300 leading-relaxed">
            {l(SYNDICATE_JOIN_DESC, lang)}
          </p>
          <button
            type="button"
            disabled={life.age < 16 || life.prisonYearsLeft > 0}
            onClick={onJoinSyndicate}
            className="w-full h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold disabled:opacity-40 transition-colors"
          >
            {t('joinSyndicateBtn', lang)}
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {/* Heat Meter */}
          <div>
            <div className="flex justify-between text-[11px] font-semibold text-zinc-300 mb-1">
              <span>{t('syndicateHeatLabel', lang)}</span>
              <span className="font-mono-nums text-rose-400">{life.syndicate.heat}%</span>
            </div>
            <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  life.syndicate.heat >= 70 ? 'bg-rose-500' : 'bg-amber-500'
                }`}
                style={{ width: `${life.syndicate.heat}%` }}
              />
            </div>
          </div>

          {/* 4 Syndicate Operations */}
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'extort' as const, label: t('syndicateExtortBtn', lang), sub: l(EXTORT_SUB, lang) },
                { id: 'smuggle' as const, label: t('syndicateSmuggleBtn', lang), sub: l(SMUGGLE_SUB, lang) },
                { id: 'heist' as const, label: t('syndicateHeistBtn', lang), sub: l(HEIST_SUB, lang) },
                { id: 'turf' as const, label: t('syndicateTurfBtn', lang), sub: l(TURF_SUB, lang) },
              ] as const
            ).map((op) => (
              <button
                key={op.id}
                type="button"
                disabled={Boolean(life.actedThisYear[`syn_${op.id}`]) || life.prisonYearsLeft > 0}
                onClick={() => onSyndicateAction(op.id)}
                className="flex items-center gap-2 rounded-xl bg-zinc-800/90 border border-zinc-700 p-2 text-left hover:bg-zinc-800 disabled:opacity-40 transition-colors"
              >
                <ActionLogo name="syndicate" size={28} />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-white truncate">{op.label}</div>
                  <div className="text-[10px] text-zinc-400 truncate">{op.sub}</div>
                </div>
              </button>
            ))}
          </div>

          {onLaunchVaultHeist && (
            <button
              type="button"
              disabled={life.prisonYearsLeft > 0}
              onClick={onLaunchVaultHeist}
              className="w-full flex items-center gap-2.5 rounded-xl border border-emerald-500/60 bg-gradient-to-r from-emerald-800 to-teal-800 p-2.5 text-left text-white hover:brightness-110 disabled:opacity-40 transition"
            >
              <ActionLogo name="vaultHack" size={32} />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-black">{t('launchVaultHeistBtn', lang)}</div>
                <div className="text-[10px] text-emerald-200 truncate">{t('mgVaultDesc', lang)}</div>
              </div>
              <span className="shrink-0 rounded-lg bg-white/15 px-2 py-0.5 text-[10px] font-black">
                {t('playMinigame', lang)}
              </span>
            </button>
          )}

          {/* Money Laundering Desk */}
          <div className="rounded-xl bg-zinc-800/70 border border-zinc-700 p-2.5 space-y-2">
            <div className="flex items-center gap-2.5">
              <ActionLogo name="launder" size={30} />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-extrabold text-emerald-300">
                  {t('launderTitle', lang)}
                </div>
                <div className="text-[10px] text-zinc-300 leading-snug">
                  {hasLaunderChannel ? t('launderDesc', lang) : t('syndicateNeedChannel', lang)}
                </div>
              </div>
            </div>
            <button
              type="button"
              disabled={
                life.dirtyCashUsd <= 0 ||
                !hasLaunderChannel ||
                Boolean(life.actedThisYear.launderDirty)
              }
              onClick={onLaunderDirtyCash}
              className="w-full h-9 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold disabled:opacity-40 transition-colors"
            >
              {t('launderBtn', lang)}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
