import React, { useState } from 'react';
import { BLACK_MARKET_LOTS, type BlackMarketAuctionLot } from '../data/cabalBlackMarket';
import { l, t } from '../data/i18n';
import { MUTANT_ARCHETYPES } from '../data/mutant';
import {
  getEffectiveBlackMarket,
  isBlackMarketUnlocked,
} from '../game/cabalBlackMarketEngine';
import type {
  ActionIconName,
  Currency,
  Language,
  LifeState,
  MutantArchetype,
} from '../types';
import { formatCurrency, formatCurrencyExact } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface BlackMarketPanelProps {
  life: LifeState;
  lang: Language;
  currency: Currency;
  onResolveAuction: (lotId: string, playerBidUsd: number, npcHighBidUsd: number) => void;
  onUseBlackmailDossier: () => void;
  onInjectMutagenSerum: (archetype: MutantArchetype) => void;
}

interface ActiveAuctionSession {
  lot: BlackMarketAuctionLot;
  rivalBidUsd: number;
  yourBidUsd: number;
  npcMaxUsd: number;
  stepUsd: number;
}

function categoryIcon(cat: BlackMarketAuctionLot['category']): ActionIconName {
  switch (cat) {
    case 'masterpiece':
      return 'masterpiece';
    case 'military_prototype':
      return 'militaryPrototype';
    case 'blackmail_dossier':
      return 'blackmailDossier';
    case 'mutagen_serum':
      return 'mutagenSerum';
  }
}

export const BlackMarketPanel: React.FC<BlackMarketPanelProps> = ({
  life,
  lang,
  currency,
  onResolveAuction,
  onUseBlackmailDossier,
  onInjectMutagenSerum,
}) => {
  const [session, setSession] = useState<ActiveAuctionSession | null>(null);
  const [selectedStrain, setSelectedStrain] = useState<MutantArchetype>('soul_reaper');

  if (!isBlackMarketUnlocked(life)) return null;

  const bm = getEffectiveBlackMarket(life);
  const hasActiveHeatOrTrial =
    Boolean(life.pendingTrial) ||
    (life.nepo?.auditHeat ?? 0) > 0 ||
    (life.uniformed?.inspectionHeat ?? 0) > 0 ||
    (life.intelligence?.auditHeat ?? 0) > 0 ||
    (life.syndicate?.heat ?? 0) > 0;

  const startAuction = (lot: BlackMarketAuctionLot) => {
    const stepUsd = Math.max(100_000, Math.round(lot.startingBidUsd * 0.12));
    const npcCap = Math.round(lot.startingBidUsd * (1.2 + (lot.npcMaxMultiplier - 1) * 0.55));
    setSession({
      lot,
      rivalBidUsd: lot.startingBidUsd,
      yourBidUsd: lot.startingBidUsd + stepUsd,
      npcMaxUsd: npcCap,
      stepUsd,
    });
  };

  const handleRaiseBid = () => {
    if (!session) return;
    const nextYourBid = session.yourBidUsd + session.stepUsd;
    const nextRivalBid =
      nextYourBid <= session.npcMaxUsd
        ? Math.min(session.npcMaxUsd, session.yourBidUsd)
        : session.rivalBidUsd;
    setSession({
      ...session,
      yourBidUsd: nextYourBid,
      rivalBidUsd: nextRivalBid,
    });
  };

  const handleSettle = () => {
    if (!session) return;
    onResolveAuction(session.lot.id, session.yourBidUsd, session.rivalBidUsd);
    setSession(null);
  };

  return (
    <section
      className="rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 p-4 space-y-3.5 shadow-md"
      data-testid="black-market-panel"
    >
      <div className="flex items-start gap-3">
        <ActionLogo name="blackMarket" size={42} />
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-amber-300">
            {t('blackMarketTitle', lang)}
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">
            {t('blackMarketDesc', lang)}
          </p>
        </div>
      </div>

      {/* Contraband & Artifact Vault */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/90 p-3 space-y-2.5">
        <div className="text-xs font-extrabold text-zinc-200">
          {t('ownedVaultTitle', lang)}
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-2">
            <div className="text-[11px] text-zinc-400 truncate">
              {t('masterpiecesOwnedLabel', lang)}
            </div>
            <div className="font-extrabold font-mono-nums text-amber-300 mt-0.5">
              {bm.ownedMasterpieces.length}
            </div>
          </div>
          <div className="rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-2">
            <div className="text-[11px] text-zinc-400 truncate">
              {t('militaryPrototypesLabel', lang)}
            </div>
            <div className="font-extrabold font-mono-nums text-sky-300 mt-0.5">
              Lv.{bm.militaryPrototypeLevel} / 5
            </div>
          </div>
          <div className="rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-2">
            <div className="text-[11px] text-zinc-400 truncate">
              {t('blackmailDossiersLabel', lang)}
            </div>
            <div className="font-extrabold font-mono-nums text-rose-300 mt-0.5">
              {bm.blackmailDossiers}
            </div>
          </div>
          <div className="rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-2">
            <div className="text-[11px] text-zinc-400 truncate">
              {t('mutagenSerumsLabel', lang)}
            </div>
            <div className="font-extrabold font-mono-nums text-purple-300 mt-0.5">
              {bm.mutagenSerums}
            </div>
          </div>
        </div>

        {/* Blackmail Dossier Action */}
        {bm.blackmailDossiers > 0 && (
          <button
            type="button"
            disabled={!hasActiveHeatOrTrial}
            onClick={onUseBlackmailDossier}
            data-testid="use-blackmail-btn"
            className="w-full min-h-[42px] flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-3 py-2 text-xs font-extrabold text-white hover:bg-amber-500 disabled:opacity-45 transition"
          >
            <ActionLogo name="blackmailDossier" size={22} />
            <span>{t('useBlackmailBtn', lang)}</span>
          </button>
        )}

        {/* Mutagen Serum Injection */}
        {bm.mutagenSerums > 0 && (
          <div className="rounded-xl border border-purple-700/60 bg-purple-950/50 p-2.5 space-y-2">
            {life.serumAttempted ? (
              <div className="text-[11px] font-bold text-rose-300 leading-snug">
                {t('serumOneAttemptLock', lang)}
              </div>
            ) : (
              <div className="text-[10px] font-semibold text-amber-300 leading-snug">
                {t('serumRiskWarning', lang)}
              </div>
            )}
            {!life.isMutant && (
              <div>
                <label className="block text-[11px] font-bold text-purple-200 mb-1">
                  {t('chooseMutantArchetypeLabel', lang)}
                </label>
                <select
                  value={selectedStrain}
                  disabled={Boolean(life.serumAttempted)}
                  onChange={(e) => setSelectedStrain(e.target.value as MutantArchetype)}
                  aria-label={t('chooseMutantArchetypeLabel', lang)}
                  className="w-full h-10 rounded-lg border border-purple-700 bg-zinc-900 px-2.5 text-xs font-bold text-white disabled:opacity-45"
                >
                  {MUTANT_ARCHETYPES.map((arch) => (
                    <option key={arch.id} value={arch.id}>
                      {l(arch.name, lang)}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <button
              type="button"
              disabled={Boolean(life.serumAttempted)}
              onClick={() => onInjectMutagenSerum(selectedStrain)}
              data-testid="inject-serum-btn"
              className="w-full min-h-[44px] flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 px-3 py-2 text-xs font-extrabold text-white hover:brightness-110 disabled:opacity-40 transition"
            >
              <ActionLogo name="mutagenSerum" size={24} />
              <span>
                {life.serumAttempted
                  ? t('serumOneAttemptLock', lang)
                  : t('injectSerumBtn', lang)}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Live Bidding Floor OR Auction Catalog */}
      {session ? (
        <div
          className="rounded-xl border border-amber-500/70 bg-zinc-900 p-3.5 space-y-3"
          data-testid="live-auction-floor"
        >
          <div className="flex items-center gap-2.5">
            <ActionLogo name={categoryIcon(session.lot.category)} size={36} />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-bold text-amber-300">
                {t('biddingActiveLabel', lang)}
              </div>
              <div className="text-sm font-extrabold text-white truncate">
                {l(session.lot.name, lang)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-zinc-950 border border-zinc-800 p-2.5">
              <div className="text-[11px] text-zinc-400">{t('currentHighBidLabel', lang)}</div>
              <div
                className="text-sm font-extrabold font-mono-nums text-rose-300 mt-0.5"
                title={formatCurrencyExact(session.rivalBidUsd, currency)}
              >
                {formatCurrency(session.rivalBidUsd, currency, lang)}
              </div>
            </div>
            <div className="rounded-lg bg-zinc-950 border border-emerald-700/60 p-2.5">
              <div className="text-[11px] text-zinc-400">{t('yourBidLabel', lang)}</div>
              <div
                className="text-sm font-extrabold font-mono-nums text-emerald-300 mt-0.5"
                title={formatCurrencyExact(session.yourBidUsd, currency)}
              >
                {formatCurrency(session.yourBidUsd, currency, lang)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              disabled={life.cash < session.yourBidUsd + session.stepUsd}
              onClick={handleRaiseBid}
              data-testid="auction-raise-btn"
              className="min-h-[42px] rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold hover:bg-amber-400 disabled:opacity-40 px-2"
            >
              {t('bidStepPlusBtn', lang)}
            </button>
            <button
              type="button"
              disabled={life.cash < session.yourBidUsd}
              onClick={handleSettle}
              data-testid="auction-settle-btn"
              className="min-h-[42px] rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-500 disabled:opacity-40 px-2"
            >
              {t('settleAuctionBtn', lang)}
            </button>
            <button
              type="button"
              onClick={() => setSession(null)}
              className="min-h-[42px] rounded-xl border border-zinc-700 bg-zinc-800 text-zinc-200 text-xs font-bold hover:bg-zinc-700 px-2"
            >
              {t('walkAwayBtn', lang)}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {BLACK_MARKET_LOTS.map((lot) => {
            const affordable = life.cash >= lot.startingBidUsd;
            return (
              <div
                key={lot.id}
                className="rounded-xl border border-zinc-800 bg-zinc-900/75 p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  <ActionLogo name={categoryIcon(lot.category)} size={36} />
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-white leading-snug">
                      {l(lot.name, lang)}
                    </div>
                    <div className="text-[11px] text-zinc-400 leading-snug mt-0.5">
                      {l(lot.description, lang)}
                    </div>
                    <div
                      className="text-xs font-mono-nums font-bold text-amber-300 mt-1"
                      title={formatCurrencyExact(lot.startingBidUsd, currency)}
                    >
                      {formatCurrency(lot.startingBidUsd, currency, lang)}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!affordable}
                  onClick={() => startAuction(lot)}
                  data-testid={`open-auction-${lot.id}`}
                  className="min-h-[40px] px-3 rounded-xl bg-amber-500 text-slate-950 text-xs font-extrabold hover:bg-amber-400 disabled:opacity-40 shrink-0"
                >
                  {t('placeBidBtn', lang)}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
