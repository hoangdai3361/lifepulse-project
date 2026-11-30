import React from 'react';
import { t } from '../data/i18n';
import type { Currency, Language, LifeHistoryPoint } from '../types';
import { formatCurrency } from '../utils/format';

interface LifeBiographyChartProps {
  history: LifeHistoryPoint[];
  paragraphs: string[];
  lang: Language;
  currency: Currency;
  dark?: boolean;
}

function normalizeWealthPoints(history: LifeHistoryPoint[]): number[] {
  const logs = history.map((pt) =>
    pt.netWorth >= 0 ? Math.log10(1 + pt.netWorth) : -Math.log10(1 + Math.abs(pt.netWorth))
  );
  const minVal = Math.min(0, ...logs);
  const maxVal = Math.max(4, ...logs);
  const span = Math.max(1, maxVal - minVal);
  return logs.map((v) => ((v - minVal) / span) * 100);
}

function buildPolyline(values: number[], width: number, height: number, padX: number, padY: number): string {
  if (values.length === 0) return '';
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  if (values.length === 1) {
    const y = padY + innerH * (1 - Math.max(0, Math.min(100, values[0])) / 100);
    return `${padX},${y.toFixed(1)} ${(padX + innerW).toFixed(1)},${y.toFixed(1)}`;
  }
  return values
    .map((val, idx) => {
      const x = padX + (idx / (values.length - 1)) * innerW;
      const clamped = Math.max(0, Math.min(100, val));
      const y = padY + innerH * (1 - clamped / 100);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export const LifeBiographyChart: React.FC<LifeBiographyChartProps> = ({
  history,
  paragraphs,
  lang,
  currency,
  dark = false,
}) => {
  const safeHistory: LifeHistoryPoint[] =
    history.length > 0
      ? history
      : [{ age: 0, netWorth: 0, happiness: 70, powerOrFame: 0 }];

  const width = 360;
  const height = 150;
  const padX = 18;
  const padY = 14;

  const wealthNorm = normalizeWealthPoints(safeHistory);
  const happinessVals = safeHistory.map((pt) => pt.happiness);
  const powerVals = safeHistory.map((pt) => pt.powerOrFame);

  const wealthLine = buildPolyline(wealthNorm, width, height, padX, padY);
  const happyLine = buildPolyline(happinessVals, width, height, padX, padY);
  const powerLine = buildPolyline(powerVals, width, height, padX, padY);

  const startAge = safeHistory[0].age;
  const endAge = safeHistory[safeHistory.length - 1].age;
  const peakNetWorth = Math.max(...safeHistory.map((p) => p.netWorth));

  return (
    <div className="space-y-3" data-testid="life-biography-chart">
      {/* Trajectory Chart Card */}
      <div
        className={`rounded-2xl border p-3.5 space-y-2.5 ${
          dark ? 'bg-zinc-900 border-purple-800/60 text-zinc-100' : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold leading-snug">
            {t('trajectoryChartTitle', lang)}
          </h3>
          <span className="text-[11px] font-mono-nums font-bold text-emerald-600 shrink-0">
            {formatCurrency(peakNetWorth, currency, lang)}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={`w-full h-auto rounded-xl border ${
            dark ? 'bg-zinc-950 border-zinc-800' : 'bg-slate-50 border-slate-100'
          }`}
          role="img"
          aria-label={t('trajectoryChartTitle', lang)}
        >
          {/* Horizontal gridlines */}
          {[0.25, 0.5, 0.75].map((frac) => {
            const y = padY + (height - padY * 2) * frac;
            return (
              <line
                key={frac}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke={dark ? '#27272a' : '#e2e8f0'}
                strokeDasharray="3 3"
                strokeWidth="1"
              />
            );
          })}

          {/* Series 1: Net Worth (Emerald) */}
          <polyline
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={wealthLine}
          />
          {/* Series 2: Happiness (Amber) */}
          <polyline
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={happyLine}
          />
          {/* Series 3: Power / Fame (Violet) */}
          <polyline
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={powerLine}
          />
        </svg>

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-3 flex-wrap font-semibold">
            <span className="inline-flex items-center gap-1 text-emerald-600">
              <span className="w-2.5 h-1 rounded-full bg-emerald-500 inline-block" />
              {t('chartNetWorth', lang)}
            </span>
            <span className="inline-flex items-center gap-1 text-amber-600">
              <span className="w-2.5 h-1 rounded-full bg-amber-500 inline-block" />
              {t('chartHappiness', lang)}
            </span>
            <span className="inline-flex items-center gap-1 text-violet-600">
              <span className="w-2.5 h-1 rounded-full bg-violet-500 inline-block" />
              {t('chartPowerFame', lang)}
            </span>
          </div>
          <span className="font-mono-nums opacity-70 shrink-0">
            {t('ageLabel', lang)} {startAge} → {endAge}
          </span>
        </div>
      </div>

      {/* Formal Biographical Prose */}
      <div
        className={`rounded-2xl border p-3.5 space-y-2 ${
          dark ? 'bg-zinc-900 border-zinc-800 text-zinc-200' : 'bg-slate-50 border-slate-200 text-slate-700'
        }`}
      >
        <h3 className={`text-xs font-extrabold ${dark ? 'text-white' : 'text-slate-900'}`}>
          {t('biographyProseTitle', lang)}
        </h3>
        <div className="space-y-2 text-xs leading-relaxed">
          {paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
