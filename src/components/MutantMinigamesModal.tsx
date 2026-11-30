import React, { useEffect, useMemo, useRef, useState } from 'react';
import { t } from '../data/i18n';
import type { Language, MutantMinigameKind } from '../types';
import { ActionLogo } from './ActionIcons';

interface MutantMinigamesModalProps {
  kind: MutantMinigameKind;
  lang: Language;
  onCompleteSoulHarvest: (accuracyPct: number, perfectHits: number) => void;
  onCompleteSanityStabilize: (syncScorePct: number) => void;
  onCompleteMindInfiltration: (won: boolean, tracePct: number) => void;
  onClose: () => void;
}

// ===================== 1. SOUL SIPHON REFLEX HARVEST (12s RADIAL CONVERGENCE) =====================
const SoulSiphonReflexGame: React.FC<{
  lang: Language;
  onFinish: (accuracyPct: number, perfectHits: number) => void;
}> = ({ lang, onFinish }) => {
  const DURATION_MS = 12_000;
  const [timeLeftMs, setTimeLeftMs] = useState(DURATION_MS);
  const [ringRadius, setRingRadius] = useState(110); // converges 110 -> 26 (target zone 32..52)
  const [hits, setHits] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [perfects, setPerfects] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'perfect' | 'good' | 'miss'>('idle');
  const finishedRef = useRef(false);
  const statsRef = useRef({ hits: 0, attempts: 0, perfects: 0 });
  const radiusRef = useRef(110);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    let last = start;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const elapsed = now - start;
      const rem = Math.max(0, DURATION_MS - elapsed);
      setTimeLeftMs(rem);

      // Speed increases subtly over 12s
      const speed = 78 + (elapsed / DURATION_MS) * 32;
      let nextR = radiusRef.current - speed * dt;
      if (nextR < 20) {
        nextR = 112;
      }
      radiusRef.current = nextR;
      setRingRadius(nextR);

      if (rem <= 0 && !finishedRef.current) {
        finishedRef.current = true;
        const s = statsRef.current;
        const acc = s.attempts > 0 ? Math.min(100, Math.round((s.hits / s.attempts) * 100)) : 35;
        onFinishRef.current(acc, s.perfects);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleTap = () => {
    if (finishedRef.current) return;
    const r = radiusRef.current;
    statsRef.current.attempts += 1;
    setAttempts(statsRef.current.attempts);

    if (r >= 34 && r <= 50) {
      statsRef.current.hits += 1;
      statsRef.current.perfects += 1;
      setHits(statsRef.current.hits);
      setPerfects(statsRef.current.perfects);
      setFeedback('perfect');
      radiusRef.current = 112;
    } else if (r >= 24 && r <= 62) {
      statsRef.current.hits += 0.75;
      setHits(Math.round(statsRef.current.hits));
      setFeedback('good');
      radiusRef.current = 112;
    } else {
      setFeedback('miss');
    }
  };

  return (
    <div className="space-y-3 text-center">
      <div className="flex items-center justify-between rounded-xl bg-rose-950/50 px-3 py-2 text-xs font-bold text-rose-200">
        <span>
          {lang === 'vi' ? 'Thời gian' : 'Time'}: {(timeLeftMs / 1000).toFixed(1)}s
        </span>
        <span>
          {lang === 'vi' ? 'Chuẩn xác' : 'Perfect'}: {perfects} · {attempts > 0 ? Math.round((hits / attempts) * 100) : 0}%
        </span>
      </div>

      <p className="text-xs text-slate-300">
        {lang === 'vi'
          ? 'Nhấn nút Hấp Thụ ngay khi vòng đỏ co vào đúng vòng mục tiêu ánh vàng!'
          : 'Tap Siphon the moment the converging crimson ring enters the golden target band!'}
      </p>

      <div
        onClick={handleTap}
        className="mx-auto flex h-56 w-56 cursor-pointer items-center justify-center rounded-full border border-rose-500/40 bg-slate-950 shadow-inner select-none"
      >
        <svg viewBox="0 0 240 240" className="h-52 w-52">
          {/* Outer guide */}
          <circle cx="120" cy="120" r="110" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Golden Target Zone (r = 34..50) */}
          <circle cx="120" cy="120" r="42" fill="none" stroke="#FBBF24" strokeWidth="14" opacity="0.28" />
          <circle cx="120" cy="120" r="42" fill="none" stroke="#FDE047" strokeWidth="2.2" />
          {/* Core Orb */}
          <circle cx="120" cy="120" r="18" fill="#DC2626" />
          <circle cx="120" cy="120" r="9" fill="#FEF08A" />
          {/* Converging Ring */}
          <circle
            cx="120"
            cy="120"
            r={ringRadius}
            fill="none"
            stroke={ringRadius >= 34 && ringRadius <= 50 ? '#4ADE80' : '#F43F5E'}
            strokeWidth="4.5"
          />
        </svg>
      </div>

      <div className="h-5 text-xs font-extrabold tracking-wide">
        {feedback === 'perfect' && (
          <span className="text-emerald-400">
            {lang === 'vi' ? 'HOÀN HẢO! +Linh Lực Tối Đa' : 'PERFECT PULSE! +Peak Yield'}
          </span>
        )}
        {feedback === 'good' && (
          <span className="text-amber-300">{lang === 'vi' ? 'TỐT!' : 'GOOD TIMING'}</span>
        )}
        {feedback === 'miss' && (
          <span className="text-rose-400">{lang === 'vi' ? 'LỆCH NHỊP!' : 'OFF-BEAT'}</span>
        )}
      </div>

      <button
        type="button"
        onClick={handleTap}
        data-testid="soul-harvest-tap-btn"
        className="w-full rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 px-4 py-3 text-sm font-extrabold text-white shadow-lg active:scale-95"
      >
        {lang === 'vi' ? 'HẤP THỤ XUNG NĂNG LƯỢNG' : 'SIPHON PULSE NOW'}
      </button>
    </div>
  );
};

// ===================== 2. GENETIC SUPPRESSION & SANITY STABILIZATION (15s DUAL WAVE) =====================
const GeneticStabilizeGame: React.FC<{
  lang: Language;
  onFinish: (syncScorePct: number) => void;
}> = ({ lang, onFinish }) => {
  const DURATION_MS = 15_000;
  const [timeLeftMs, setTimeLeftMs] = useState(DURATION_MS);
  const [playerFreq, setPlayerFreq] = useState(2.2);
  const [playerAmp, setPlayerAmp] = useState(32);
  const [syncPct, setSyncPct] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetRef = useRef({ freq: 3.1, amp: 46 });
  const playerRef = useRef({ freq: 2.2, amp: 32 });
  const syncAccRef = useRef({ alignedMs: 0, totalMs: 0 });
  const finishedRef = useRef(false);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    playerRef.current = { freq: playerFreq, amp: playerAmp };
  }, [playerFreq, playerAmp]);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    let last = start;

    const tick = (now: number) => {
      const dtMs = Math.min(50, now - last);
      last = now;
      const elapsed = now - start;
      const rem = Math.max(0, DURATION_MS - elapsed);
      setTimeLeftMs(rem);

      // Gentle target drift so player actively tracks frequency & amplitude
      const tSec = elapsed / 1000;
      const tFreq = 2.8 + Math.sin(tSec * 0.55) * 0.8;
      const tAmp = 42 + Math.cos(tSec * 0.45) * 14;
      targetRef.current = { freq: tFreq, amp: tAmp };

      const freqErr = Math.abs(playerRef.current.freq - tFreq);
      const ampErr = Math.abs(playerRef.current.amp - tAmp);
      const instantSync = Math.max(0, 1 - (freqErr / 1.4 + ampErr / 30) * 0.5);
      syncAccRef.current.totalMs += dtMs;
      syncAccRef.current.alignedMs += dtMs * instantSync;
      const pct = Math.min(
        100,
        Math.round((syncAccRef.current.alignedMs / Math.max(1, syncAccRef.current.totalMs)) * 100)
      );
      setSyncPct(pct);

      // Draw dual sine waves on canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          ctx.fillStyle = '#042f2e';
          ctx.fillRect(0, 0, w, h);

          // Center axis
          ctx.strokeStyle = 'rgba(94,234,212,0.18)';
          ctx.beginPath();
          ctx.moveTo(0, h / 2);
          ctx.lineTo(w, h / 2);
          ctx.stroke();

          // Target waveform (Gold dashed)
          ctx.strokeStyle = '#FDE047';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          for (let x = 0; x <= w; x += 3) {
            const y = h / 2 + Math.sin((x / w) * Math.PI * 2 * tFreq + tSec * 3.5) * tAmp;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.setLineDash([]);

          // Player waveform (Teal glow)
          ctx.strokeStyle = instantSync > 0.72 ? '#4ADE80' : '#2DD4BF';
          ctx.lineWidth = 3;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 3) {
            const y =
              h / 2 +
              Math.sin((x / w) * Math.PI * 2 * playerRef.current.freq + tSec * 3.5) *
                playerRef.current.amp;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      if (rem <= 0 && !finishedRef.current) {
        finishedRef.current = true;
        onFinishRef.current(pct);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-xl bg-teal-950/70 px-3 py-2 text-xs font-bold text-teal-200">
        <span>
          {lang === 'vi' ? 'Thời gian' : 'Time'}: {(timeLeftMs / 1000).toFixed(1)}s
        </span>
        <span>
          {lang === 'vi' ? 'Độ đồng pha' : 'Sync'}: {syncPct}%
        </span>
      </div>

      <p className="text-xs text-slate-300">
        {lang === 'vi'
          ? 'Điều chỉnh Tần số và Biên độ để khớp sóng xanh với sóng chuẩn ánh vàng.'
          : 'Adjust Frequency and Amplitude to lock the teal bio-wave onto the golden neural baseline.'}
      </p>

      <canvas
        ref={canvasRef}
        width={340}
        height={130}
        className="w-full rounded-xl border border-teal-500/40 bg-teal-950"
      />

      <div className="space-y-2.5 rounded-xl border border-teal-500/30 bg-slate-900/80 p-3">
        <div>
          <div className="mb-1 flex justify-between text-[11px] font-bold text-teal-300">
            <span>{lang === 'vi' ? 'Tần số sóng' : 'Wave Frequency'}</span>
            <span>{playerFreq.toFixed(1)} Hz</span>
          </div>
          <input
            type="range"
            min={1.4}
            max={4.2}
            step={0.1}
            value={playerFreq}
            onChange={(e) => setPlayerFreq(parseFloat(e.target.value))}
            className="w-full accent-teal-400"
          />
        </div>
        <div>
          <div className="mb-1 flex justify-between text-[11px] font-bold text-amber-300">
            <span>{lang === 'vi' ? 'Biên độ ức chế' : 'Suppression Amplitude'}</span>
            <span>{Math.round(playerAmp)} mV</span>
          </div>
          <input
            type="range"
            min={18}
            max={60}
            step={1}
            value={playerAmp}
            onChange={(e) => setPlayerAmp(parseFloat(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          if (!finishedRef.current) {
            finishedRef.current = true;
            onFinish(syncPct);
          }
        }}
        data-testid="sanity-sync-finish-btn"
        className="w-full rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-teal-500"
      >
        {lang === 'vi' ? 'Khóa Tần Số & Hoàn Tất' : 'Lock Frequency & Complete'}
      </button>
    </div>
  );
};

// ===================== 3. PSYCHIC MIND-INFILTRATION GRID (5x5 NEURAL PATH) =====================
const MindInfiltrationGame: React.FC<{
  lang: Language;
  onFinish: (won: boolean, tracePct: number) => void;
}> = ({ lang, onFinish }) => {
  // Deterministic guaranteed-solvable 5x5 firewall layout (Entry 0,0 -> Core 4,4)
  const firewalls = useMemo(() => new Set(['1,0', '1,1', '3,1', '0,3', '2,3', '3,3']), []);
  const [path, setPath] = useState<Array<[number, number]>>([[0, 0]]);
  const [tracePct, setTracePct] = useState(0);
  const finishedRef = useRef(false);
  const traceRef = useRef(0);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (finishedRef.current) return;
      traceRef.current = Math.min(100, traceRef.current + 3.5);
      setTracePct(Math.round(traceRef.current));
      if (traceRef.current >= 100) {
        finishedRef.current = true;
        onFinishRef.current(false, 100);
      }
    }, 500);
    return () => window.clearInterval(id);
  }, []);

  const head = path[path.length - 1];
  const visitedSet = new Set(path.map(([r, c]) => `${r},${c}`));

  const handleNodeClick = (r: number, c: number) => {
    if (finishedRef.current) return;
    const key = `${r},${c}`;
    const dist = Math.abs(head[0] - r) + Math.abs(head[1] - c);
    if (dist !== 1) return;

    if (firewalls.has(key)) {
      traceRef.current = Math.min(100, traceRef.current + 18);
      setTracePct(Math.round(traceRef.current));
      if (traceRef.current >= 100) {
        finishedRef.current = true;
        onFinish(false, 100);
      }
      return;
    }

    if (visitedSet.has(key)) return;
    const nextPath: Array<[number, number]> = [...path, [r, c]];
    setPath(nextPath);

    if (r === 4 && c === 4) {
      finishedRef.current = true;
      onFinish(true, Math.round(traceRef.current));
    }
  };

  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-indigo-200">
            {lang === 'vi' ? 'Truy vết An ninh' : 'Security Trace'}
          </span>
          <span className={tracePct >= 70 ? 'text-rose-400' : 'text-amber-300'}>
            {tracePct}%
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full transition-all ${tracePct >= 70 ? 'bg-rose-500' : 'bg-amber-400'}`}
            style={{ width: `${tracePct}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-slate-300">
        {lang === 'vi'
          ? 'Chạm các nút kề nhau để nối mạch từ CỔNG (góc trên trái) tới LÕI (góc dưới phải). Tránh tường lửa đỏ!'
          : 'Tap adjacent nodes to route from ENTRY (top-left) to CORE (bottom-right). Avoid crimson firewalls!'}
      </p>

      <div className="mx-auto grid max-w-[280px] grid-cols-5 gap-2">
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 5 }).map((__, c) => {
            const key = `${r},${c}`;
            const isFirewall = firewalls.has(key);
            const isVisited = visitedSet.has(key);
            const isHead = head[0] === r && head[1] === c;
            const isCore = r === 4 && c === 4;
            const isAdjacent = Math.abs(head[0] - r) + Math.abs(head[1] - c) === 1;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNodeClick(r, c)}
                data-testid={`mind-node-${r}-${c}`}
                className={`flex h-12 w-full items-center justify-center rounded-xl border text-[10px] font-extrabold transition ${
                  isCore
                    ? 'border-amber-400 bg-amber-500/30 text-amber-200 shadow-md'
                    : isFirewall
                    ? 'border-rose-600/80 bg-rose-950/80 text-rose-300'
                    : isHead
                    ? 'border-cyan-300 bg-cyan-500 text-slate-950 shadow-lg'
                    : isVisited
                    ? 'border-indigo-400 bg-indigo-600/80 text-white'
                    : isAdjacent
                    ? 'border-indigo-400/70 bg-slate-800 text-indigo-200 hover:bg-indigo-900/70'
                    : 'border-slate-700 bg-slate-900 text-slate-500'
                }`}
              >
                {r === 0 && c === 0
                  ? 'IN'
                  : isCore
                  ? 'CORE'
                  : isFirewall
                  ? 'FW'
                  : isHead
                  ? '●'
                  : isVisited
                  ? '✓'
                  : '○'}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};

export const MutantMinigamesModal: React.FC<MutantMinigamesModalProps> = ({
  kind,
  lang,
  onCompleteSoulHarvest,
  onCompleteSanityStabilize,
  onCompleteMindInfiltration,
  onClose,
}) => {
  const icon =
    kind === 'soul_siphon_harvest'
      ? 'soulHarvestGame'
      : kind === 'genetic_stabilize'
      ? 'sanityStabilize'
      : 'mindInfiltration';
  const title =
    kind === 'soul_siphon_harvest'
      ? t('mgSoulHarvestTitle', lang)
      : kind === 'genetic_stabilize'
      ? t('mgSanityStabilizeTitle', lang)
      : t('mgMindInfiltrationTitle', lang);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      data-testid="mutant-minigame-modal"
    >
      <div className="w-full max-w-[420px] overflow-hidden rounded-3xl border border-purple-500/60 bg-slate-950 text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <ActionLogo name={icon} size={36} />
            <h3 className="text-sm font-extrabold text-white">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-bold text-slate-300 hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        <div className="p-4">
          {kind === 'soul_siphon_harvest' && (
            <SoulSiphonReflexGame lang={lang} onFinish={onCompleteSoulHarvest} />
          )}
          {kind === 'genetic_stabilize' && (
            <GeneticStabilizeGame lang={lang} onFinish={onCompleteSanityStabilize} />
          )}
          {kind === 'mind_infiltration' && (
            <MindInfiltrationGame lang={lang} onFinish={onCompleteMindInfiltration} />
          )}
        </div>
      </div>
    </div>
  );
};
