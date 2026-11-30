import React, { useState } from 'react';
import { t } from '../data/i18n';
import type { Currency, Language, LocalizedText } from '../types';
import { formatCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface Card {
  label: string;
  suit: '♠' | '♥' | '♦' | '♣';
  value: number;
}

const RANKS: { label: string; value: number }[] = [
  { label: 'A', value: 11 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6', value: 6 },
  { label: '7', value: 7 },
  { label: '8', value: 8 },
  { label: '9', value: 9 },
  { label: '10', value: 10 },
  { label: 'J', value: 10 },
  { label: 'Q', value: 10 },
  { label: 'K', value: 10 },
];
const SUITS: ('♠' | '♥' | '♦' | '♣')[] = ['♠', '♥', '♦', '♣'];

function drawCard(): Card {
  const rank = RANKS[Math.floor(Math.random() * RANKS.length)];
  const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
  return { label: rank.label, suit, value: rank.value };
}

function handScore(cards: Card[]): number {
  let total = cards.reduce((s, c) => s + c.value, 0);
  let aces = cards.filter((c) => c.label === 'A').length;
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  return total;
}

interface CasinoModalProps {
  cash: number;
  lang: Language;
  currency: Currency;
  onFinishRound: (deltaUsd: number, summary: LocalizedText) => void;
  onClose: () => void;
}

const BET_PRESETS = [50, 200, 500, 2000];

export const CasinoModal: React.FC<CasinoModalProps> = ({
  cash,
  lang,
  currency,
  onFinishRound,
  onClose,
}) => {
  const [bet, setBet] = useState<number>(Math.min(50, Math.max(0, cash)));
  const [phase, setPhase] = useState<'betting' | 'playing' | 'done'>('betting');
  const [playerCards, setPlayerCards] = useState<Card[]>([]);
  const [dealerCards, setDealerCards] = useState<Card[]>([]);
  const [resultText, setResultText] = useState<LocalizedText | null>(null);

  const playerScore = handScore(playerCards);
  const dealerScore = handScore(dealerCards);

  const handleDeal = () => {
    if (bet <= 0 || cash < bet) return;
    const p = [drawCard(), drawCard()];
    const d = [drawCard(), drawCard()];
    setPlayerCards(p);
    setDealerCards(d);
    const pScore = handScore(p);
    if (pScore === 21) {
      const win = Math.round(bet * 1.5);
      const msg: LocalizedText = {
        en: `Blackjack! You won ${formatCurrency(win, currency, lang)}!`,
        vi: `Xì Dách tuyệt đối! Bạn thắng ${formatCurrency(win, currency, lang)}!`,
      };
      setResultText(msg);
      setPhase('done');
      onFinishRound(win, msg);
    } else {
      setResultText(null);
      setPhase('playing');
    }
  };

  const handleHit = () => {
    const next = [...playerCards, drawCard()];
    setPlayerCards(next);
    if (handScore(next) > 21) {
      const msg: LocalizedText = {
        en: `Busted over 21! Lost ${formatCurrency(bet, currency, lang)}.`,
        vi: `Quắc quá 21 điểm! Bạn thua ${formatCurrency(bet, currency, lang)}.`,
      };
      setResultText(msg);
      setPhase('done');
      onFinishRound(-bet, msg);
    }
  };

  const handleStand = () => {
    const d = [...dealerCards];
    while (handScore(d) < 17) {
      d.push(drawCard());
    }
    setDealerCards(d);
    const pVal = handScore(playerCards);
    const dVal = handScore(d);

    let delta = 0;
    let msg: LocalizedText;
    if (dVal > 21 || pVal > dVal) {
      delta = bet;
      msg = {
        en: `You beat the dealer (${pVal} vs ${dVal}) and won ${formatCurrency(bet, currency, lang)}!`,
        vi: `Bạn thắng nhà cái (${pVal} so với ${dVal}) và nhận ${formatCurrency(bet, currency, lang)}!`,
      };
    } else if (pVal < dVal) {
      delta = -bet;
      msg = {
        en: `Dealer won (${dVal} vs ${pVal}). Lost ${formatCurrency(bet, currency, lang)}.`,
        vi: `Nhà cái thắng (${dVal} so với ${pVal}). Bạn mất ${formatCurrency(bet, currency, lang)}.`,
      };
    } else {
      delta = 0;
      msg = {
        en: `Push (${pVal} tie). Bet returned.`,
        vi: `Hòa điểm (${pVal}). Hoàn lại tiền cược.`,
      };
    }
    setResultText(msg);
    setPhase('done');
    onFinishRound(delta, msg);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t('blackjackTitle', lang)}
    >
      <div className="w-full max-w-[410px] rounded-3xl bg-white p-5 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <ActionLogo name="casino" size={42} />
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                {t('blackjackTitle', lang)}
              </h3>
              <p className="text-xs font-mono-nums text-slate-500">
                {t('cashBalance', lang)}: {formatCurrency(cash, currency, lang)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
          >
            {t('closeBtn', lang)}
          </button>
        </div>

        {/* Felt Table */}
        <div className="rounded-2xl bg-emerald-900 p-4 text-white mb-4 space-y-4 shadow-inner">
          <div>
            <div className="flex justify-between text-xs text-emerald-200 mb-1.5 font-semibold">
              <span>{t('dealerLabel', lang)}</span>
              <span className="font-mono-nums">
                {phase === 'playing'
                  ? '?'
                  : dealerCards.length > 0
                  ? dealerScore
                  : '—'}
              </span>
            </div>
            <div className="flex gap-2 min-h-[56px]">
              {dealerCards.map((c, idx) => {
                const hidden = phase === 'playing' && idx === 1;
                const isRed = c.suit === '♥' || c.suit === '♦';
                return (
                  <div
                    key={idx}
                    className={`w-11 h-14 rounded-lg flex flex-col items-center justify-center font-bold text-sm shadow ${
                      hidden
                        ? 'bg-emerald-700 border-2 border-emerald-400/50 text-emerald-200'
                        : `bg-white ${isRed ? 'text-rose-600' : 'text-slate-900'}`
                    }`}
                  >
                    {hidden ? '?' : `${c.label}${c.suit}`}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-emerald-700/70 pt-3">
            <div className="flex justify-between text-xs text-emerald-200 mb-1.5 font-semibold">
              <span>{t('playerLabel', lang)}</span>
              <span className="font-mono-nums">
                {playerCards.length > 0 ? playerScore : '—'}
              </span>
            </div>
            <div className="flex gap-2 min-h-[56px]">
              {playerCards.map((c, idx) => {
                const isRed = c.suit === '♥' || c.suit === '♦';
                return (
                  <div
                    key={idx}
                    className={`w-11 h-14 rounded-lg bg-white flex flex-col items-center justify-center font-bold text-sm shadow ${
                      isRed ? 'text-rose-600' : 'text-slate-900'
                    }`}
                  >
                    {c.label}
                    {c.suit}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {resultText && (
          <div className="mb-3 rounded-xl bg-slate-100 px-3.5 py-2.5 text-xs font-semibold text-slate-800 text-center">
            {resultText[lang]}
          </div>
        )}

        {phase !== 'playing' ? (
          <div className="space-y-3">
            <div>
              <div className="text-xs font-semibold text-slate-600 mb-1.5">
                {t('placeBet', lang)}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {BET_PRESETS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    disabled={cash < amt}
                    onClick={() => setBet(amt)}
                    className={`h-10 rounded-xl text-xs font-bold font-mono-nums border transition-all disabled:opacity-40 ${
                      bet === amt
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {formatCurrency(amt, currency, lang)}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              disabled={bet <= 0 || cash < bet}
              onClick={handleDeal}
              className="w-full h-11 rounded-2xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 disabled:opacity-40 transition-colors"
            >
              {t('dealBtn', lang)} ({formatCurrency(bet, currency, lang)})
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleHit}
              className="h-11 rounded-2xl bg-amber-500 text-white text-sm font-bold hover:bg-amber-600 transition-colors"
            >
              {t('hitBtn', lang)}
            </button>
            <button
              type="button"
              onClick={handleStand}
              className="h-11 rounded-2xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-colors"
            >
              {t('standBtn', lang)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
