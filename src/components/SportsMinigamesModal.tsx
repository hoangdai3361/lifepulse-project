import React, { useEffect, useRef, useState } from 'react';
import { l, t } from '../data/i18n';
import { PRO_SPORTS } from '../data/sportsInfluencer';
import {
  createInitialFootballState,
  createInitialPenaltyState,
  PENALTY_GOAL_BOTTOM,
  PENALTY_GOAL_LEFT,
  PENALTY_GOAL_RIGHT,
  PENALTY_GOAL_TOP,
  PENALTY_LANE_X,
  PENALTY_REGULATION_KICKS,
  PENALTY_SPOT_X,
  PENALTY_SPOT_Y,
  resetFootballAfterGoal,
  stepFootballSimulation,
  stepPenaltySimulation,
  type PenaltyShootoutState,
  type PenaltyTurn,
} from '../game/footballPhysics';
import {
  BASKETBALL_TARGET_POINTS,
  computeBasketballGreenZoneHalfWidth,
  getSportDifficultyProfile,
} from '../game/sportsInfluencerEngine';
import type {
  Currency,
  HallOfFameInduction,
  Language,
  ProSportId,
  ScoutOfferData,
  SportMinigameRequest,
} from '../types';
import { formatEventCurrency } from '../utils/format';
import { ActionLogo } from './ActionIcons';

interface ScoutDraftOfferModalProps {
  offer: ScoutOfferData;
  lang: Language;
  currency: Currency;
  onAccept: () => void;
  onDecline: () => void;
}

export const ScoutDraftOfferModal: React.FC<ScoutDraftOfferModalProps> = ({
  offer,
  lang,
  currency,
  onAccept,
  onDecline,
}) => {
  const sport = PRO_SPORTS[offer.sportId];
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      data-testid="scout-draft-modal"
    >
      <div className="w-full max-w-[430px] rounded-3xl border border-emerald-400/50 bg-white shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-900 to-teal-900 px-5 py-4 text-white flex items-center gap-3">
          <ActionLogo name="scoutDraft" size={44} />
          <div className="min-w-0">
            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-300">
              {t('scoutModalBadge', lang)}
            </div>
            <h2 className="text-base font-extrabold truncate">{t('scoutModalTitle', lang)}</h2>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1">
            <div className="text-xs font-black uppercase tracking-wider text-emerald-800">
              {l(sport.name, lang)} · {l(offer.leagueName, lang)}
            </div>
            <div className="text-lg font-black text-slate-900">{l(offer.teamName, lang)}</div>
            <div className="text-xs text-slate-600">
              {offer.source === 'university_draft'
                ? l(
                    {
                      en: 'Recruited directly off your standout University Athletic Scholarship seasons.',
                      vi: 'Được chiêu mộ trực tiếp từ thành tích xuất sắc tại Đội tuyển Học bổng Đại học.',
                    },
                    lang
                  )
                : l(
                    {
                      en: 'Scouts attended your high-school showcase and tendered an immediate pro contract.',
                      vi: 'Các tuyển trạch viên chuyên nghiệp đã theo dõi giải học đường và gửi lời mời ký hợp đồng.',
                    },
                    lang
                  )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-500">
                {t('scoutSalaryLabel', lang)}
              </div>
              <div className="mt-0.5 text-sm font-black font-mono-nums text-emerald-700">
                {formatEventCurrency(offer.annualSalaryUsd, lang, currency)}
                {t('perYearShort', lang)}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold uppercase text-slate-500">
                {t('scoutBonusLabel', lang)}
              </div>
              <div className="mt-0.5 text-sm font-black font-mono-nums text-amber-700">
                +{formatEventCurrency(offer.signingBonusUsd, lang, currency)}
              </div>
            </div>
          </div>

          <div className="text-center text-xs font-bold text-slate-600 font-mono-nums">
            {t('proContractYearsLabel', lang)}: {offer.contractYears} {t('proYearsUnit', lang)}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onDecline}
              data-testid="decline-scout-btn"
              className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              {t('scoutDeclineBtn', lang)}
            </button>
            <button
              type="button"
              onClick={onAccept}
              data-testid="accept-scout-btn"
              className="min-h-[44px] rounded-xl bg-emerald-600 px-4 text-xs font-extrabold text-white hover:bg-emerald-700 shadow-sm"
            >
              {t('scoutAcceptBtn', lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface HallOfFameModalProps {
  induction: HallOfFameInduction;
  playerName: string;
  lang: Language;
  currency: Currency;
  onAcknowledge: () => void;
}

export const HallOfFameModal: React.FC<HallOfFameModalProps> = ({
  induction,
  playerName,
  lang,
  currency,
  onAcknowledge,
}) => {
  const sport = PRO_SPORTS[induction.sportId];
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
      role="dialog"
      aria-modal="true"
      data-testid="hall-of-fame-modal"
    >
      <div className="w-full max-w-[430px] rounded-3xl border-2 border-amber-400 bg-white shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-amber-600 via-yellow-600 to-amber-700 px-5 py-5 text-white flex items-center gap-3.5">
          <ActionLogo name="hallOfFame" size={50} />
          <div className="min-w-0">
            <div className="text-[10px] font-black uppercase tracking-widest text-amber-100">
              {t('hofBadge', lang)}
            </div>
            <h2 className="text-lg font-black leading-tight">{t('hofTitle', lang)}</h2>
            <div className="text-xs font-semibold text-amber-100 mt-0.5 truncate">
              {playerName} · {l(sport.name, lang)}
            </div>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
              <div className="text-[10px] font-bold text-amber-800 uppercase">
                {t('proChampionshipsLabel', lang)}
              </div>
              <div className="text-base font-black font-mono-nums text-slate-900">
                {induction.championshipsWon}
              </div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
              <div className="text-[10px] font-bold text-amber-800 uppercase">
                {t('proMvpsLabel', lang)} / {t('proAllStarsLabel', lang)}
              </div>
              <div className="text-base font-black font-mono-nums text-slate-900">
                {induction.mvpsWon} / {induction.allStarSelections}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold text-slate-500 uppercase">
                {t('proGreatnessLabel', lang)}
              </div>
              <div className="text-base font-black font-mono-nums text-amber-700">
                {induction.greatness}%
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold text-slate-500 uppercase">
                {l({ en: 'Career Earnings', vi: 'Tổng Thu nhập' }, lang)}
              </div>
              <div className="text-sm font-black font-mono-nums text-emerald-700">
                {formatEventCurrency(induction.careerEarningsUsd, lang, currency)}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onAcknowledge}
            data-testid="hof-ack-btn"
            className="w-full min-h-[46px] rounded-2xl bg-amber-600 text-white text-xs font-extrabold hover:bg-amber-700 shadow-md"
          >
            {t('hofAckBtn', lang)}
          </button>
        </div>
      </div>
    </div>
  );
};

// ===================== PLAYABLE 2D SPORTS MINIGAMES MODAL =====================

interface SportsMinigameCanvasModalProps {
  request: SportMinigameRequest;
  lang: Language;
  onComplete: (won: boolean, playerScore: number, opponentScore: number) => void;
}

const CANVAS_W = 420;
const CANVAS_H = 300;
const DIFF_TIER_KEYS = [
  'minigameDiffTier1',
  'minigameDiffTier2',
  'minigameDiffTier3',
  'minigameDiffTier4',
] as const;

function getSportInstructions(
  sportId: ProSportId,
  targetPoints: number | null,
  matchSeconds: number,
  difficulty: number
): { en: string; vi: string; actEn: string; actVi: string } {
  const pts = targetPoints ?? 5;
  if (sportId === 'badminton') {
    return {
      en: `Move Left/Right & press SMASH/Space to return the shuttlecock. First to ${pts} points wins (higher leagues raise AI speed & shuttle pace).`,
      vi: `Di chuyển Trái/Phải và bấm ĐẬP CẦU/Space để đánh trả cầu lông. Chạm ${pts} điểm trước sẽ thắng (giải cao hơn đối thủ nhanh và đập gắt hơn).`,
      actEn: 'SMASH',
      actVi: 'ĐẬP CẦU',
    };
  }
  if (sportId === 'volleyball') {
    return {
      en: `Move Left/Right & JUMP/SPIKE cleanly over the net. First to ${pts} points wins — higher leagues deliver steeper, faster rival spikes!`,
      vi: `Di chuyển Trái/Phải và bấm NHẢY ĐẬP BÓNG/Space qua lưới. Chạm ${pts} điểm trước sẽ thắng — giải càng cao đối thủ đập càng hiểm!`,
      actEn: 'JUMP & SPIKE',
      actVi: 'NHẢY ĐẬP BÓNG',
    };
  }
  if (sportId === 'football') {
    return {
      en: `Steer in 8 directions (WASD / Arrows / D-Pad) to dribble & aim KICK/Space—or click the pitch to shoot! Both sides have a goalkeeper; a draw after ${matchSeconds}s goes to a Penalty Shootout where you play as both Shooter & Goalkeeper.`,
      vi: `Di chuyển 8 hướng (WASD / Mũi tên / D-Pad) để rê bóng & chỉnh hướng SÚT/Space—hoặc bấm trực tiếp lên sân để sút! Cả hai đội đều có thủ môn; nếu hòa sau ${matchSeconds} giây sẽ đá Luân lưu (bạn vừa Sút phạt vừa làm Thủ môn).`,
      actEn: 'KICK',
      actVi: 'SÚT BÓNG',
    };
  }
  return {
    en: `Press SHOOT/Space inside the green bar to sink 3-pointers! First to ${BASKETBALL_TARGET_POINTS} points wins immediately — the green bar shrinks after every made shot!`,
    vi: `Bấm NÉM RỔ/Space đúng vùng xanh để ghi 3 điểm! Chạm ${BASKETBALL_TARGET_POINTS} điểm trước đối thủ sẽ thắng ngay — vùng xanh sẽ thu nhỏ sau mỗi cú ném trúng!`,
    actEn: 'SHOOT',
    actVi: 'NÉM RỔ',
  };
}

export const SportsMinigameCanvasModal: React.FC<SportsMinigameCanvasModalProps> = ({
  request,
  lang,
  onComplete,
}) => {
  const sport = PRO_SPORTS[request.sportId];
  const profile = getSportDifficultyProfile(request.sportId, request.difficulty);
  const tierKey = DIFF_TIER_KEYS[Math.max(0, Math.min(3, profile.difficulty - 1))];
  const guide = getSportInstructions(
    request.sportId,
    profile.targetPoints,
    profile.matchSeconds,
    profile.difficulty
  );

  const [phase, setPhase] = useState<'title' | 'playing' | 'won' | 'lost'>('title');
  const [hudScore, setHudScore] = useState<{
    you: number;
    rival: number;
    timeLeft: number;
    greenPct: number;
    inPenalties: boolean;
    penYou: number;
    penRival: number;
    penTurn: PenaltyTurn;
    penSuddenDeath: boolean;
  }>({
    you: 0,
    rival: 0,
    timeLeft: profile.matchSeconds,
    greenPct:
      request.sportId === 'basketball'
        ? Math.round(computeBasketballGreenZoneHalfWidth(profile.difficulty, 0) * 200)
        : 0,
    inPenalties: false,
    penYou: 0,
    penRival: 0,
    penTurn: 'player_shoot',
    penSuddenDeath: false,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<'title' | 'playing' | 'won' | 'lost'>('title');
  const langRef = useRef<Language>(lang);
  langRef.current = lang;
  const keysRef = useRef<{ left: boolean; right: boolean; up: boolean; down: boolean }>({
    left: false,
    right: false,
    up: false,
    down: false,
  });
  const actionQueuedRef = useRef(false);
  const footballAimRef = useRef<{ x: number; y: number } | null>(null);

  // Sync body dataset.state cleanly for testing & restore on unmount
  useEffect(() => {
    const prevState = document.body.dataset.state;
    document.body.dataset.state = phase;
    return () => {
      if (prevState === undefined) {
        delete document.body.dataset.state;
      } else {
        document.body.dataset.state = prevState;
      }
    };
  }, [phase]);

  // Keyboard & focus-loss release guards
  useEffect(() => {
    const clearHeld = () => {
      keysRef.current = { left: false, right: false, up: false, down: false };
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') keysRef.current.up = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keysRef.current.down = true;
      if (e.code === 'Space' || e.code === 'Enter') {
        if (!e.repeat && phaseRef.current === 'playing') {
          e.preventDefault();
          actionQueuedRef.current = true;
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = false;
      if (e.code === 'ArrowUp' || e.code === 'KeyW') keysRef.current.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keysRef.current.down = false;
    };
    const onVis = () => {
      if (document.hidden) clearHeld();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearHeld);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearHeld);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const startLoopRef = useRef<(() => void) | null>(null);

  // Main 60fps Canvas loop mounted once per modal open; RAF runs only while actively playing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sportId = request.sportId;
    const prof = getSportDifficultyProfile(sportId, request.difficulty);
    const diff = prof.difficulty;

    const fbTimeOverride =
      sportId === 'football' && typeof window !== 'undefined'
        ? Number(new URLSearchParams(window.location.search).get('fb_time'))
        : 0;
    const initialMatchSeconds =
      Number.isFinite(fbTimeOverride) && fbTimeOverride > 0 && fbTimeOverride <= 60
        ? fbTimeOverride
        : prof.matchSeconds;

    // Unified mutable simulation state inside closure (never triggers 60Hz React renders)
    const sim = {
      youScore: 0,
      rivalScore: 0,
      timer: initialMatchSeconds,
      lastReportedYou: 0,
      lastReportedRival: 0,
      lastReportedSec: initialMatchSeconds,
      lastReportedGreenPct:
        sportId === 'basketball'
          ? Math.round(computeBasketballGreenZoneHalfWidth(diff, 0) * 200)
          : 0,
      hitFlash: 0,
      // Shared player/rival entities
      px: sportId === 'football' ? 105 : 100,
      py: sportId === 'football' ? 150 : 254,
      pvy: 0,
      pSwing: 0,
      rx: sportId === 'football' ? 305 : 320,
      ry: sportId === 'football' ? 150 : 254,
      rvy: 0,
      rSwing: 0,
      gkX: CANVAS_W - 26,
      gkY: 150,
      // Ball / Shuttlecock
      bx: sportId === 'football' ? 210 : 120,
      by: sportId === 'football' ? 150 : 120,
      bvx: sportId === 'badminton' ? 140 : sportId === 'volleyball' ? 130 : 0,
      bvy: sportId === 'badminton' ? -150 : sportId === 'volleyball' ? -180 : 0,
      // Dedicated 2D football physics, flanking AI & penalty shootout state
      football: createInitialFootballState(true, 0),
      penalty: null as PenaltyShootoutState | null,
      lastReportedInPen: false,
      lastReportedPenYou: 0,
      lastReportedPenRival: 0,
      lastReportedPenTurn: 'player_shoot' as PenaltyTurn,
      lastReportedPenSudden: false,
      // Basketball specific
      successfulShots: 0,
      meterVal: 0.25,
      meterDir: 1,
      shotFlying: false,
      shotX: 90,
      shotY: 220,
      shotVx: 0,
      shotVy: 0,
      shotWillScore: false,
      shotScoredFlash: 0,
      rivalShotCd: prof.rivalShotMinCd,
    };

    const resetPoint = (serveToRight: boolean) => {
      if (sportId === 'badminton') {
        sim.bx = serveToRight ? 100 : 320;
        sim.by = 160;
        sim.bvx = serveToRight ? 165 : -prof.rivalReturnSpeed;
        sim.bvy = -210;
      } else if (sportId === 'volleyball') {
        sim.bx = serveToRight ? 105 : 315;
        sim.by = 140;
        sim.bvx = serveToRight ? 145 : -prof.rivalReturnSpeed;
        sim.bvy = -225;
      } else if (sportId === 'football') {
        resetFootballAfterGoal(sim.football, serveToRight);
      }
    };

    let rafId = 0;
    let prevTs = performance.now();

    const drawCourtBackground = () => {
      if (sportId === 'badminton') {
        ctx.fillStyle = '#0f766e';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
        // Court lines
        ctx.strokeStyle = 'rgba(255,255,255,0.82)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 38, CANVAS_W - 48, 224);
        ctx.beginPath();
        ctx.moveTo(24, 262);
        ctx.lineTo(CANVAS_W - 24, 262);
        ctx.stroke();
        // Net
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(CANVAS_W / 2 - 2, 182, 4, 80);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(CANVAS_W / 2 - 4, 180, 8, 5);
      } else if (sportId === 'volleyball') {
        const sky = ctx.createLinearGradient(0, 0, 0, 235);
        sky.addColorStop(0, '#0284c7');
        sky.addColorStop(1, '#7dd3fc');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, CANVAS_W, 235);
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(0, 235, CANVAS_W, 65);
        ctx.fillStyle = '#92400e';
        ctx.fillRect(CANVAS_W / 2 - 3, 155, 6, 85);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(CANVAS_W / 2 - 5, 152, 10, 8);
      } else if (sportId === 'football') {
        for (let i = 0; i < 7; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#16a34a';
          ctx.fillRect(i * (CANVAS_W / 7), 0, CANVAS_W / 7 + 1, CANVAS_H);
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 2;
        ctx.strokeRect(18, 18, CANVAS_W - 36, CANVAS_H - 36);
        ctx.beginPath();
        ctx.moveTo(CANVAS_W / 2, 18);
        ctx.lineTo(CANVAS_W / 2, CANVAS_H - 18);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(CANVAS_W / 2, CANVAS_H / 2, 36, 0, Math.PI * 2);
        ctx.stroke();
        // Penalty areas & center spot
        ctx.strokeStyle = 'rgba(255,255,255,0.5)';
        ctx.strokeRect(18, 74, 58, 152);
        ctx.strokeRect(CANVAS_W - 76, 74, 58, 152);
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath();
        ctx.arc(CANVAS_W / 2, CANVAS_H / 2, 3, 0, Math.PI * 2);
        ctx.fill();
        // Left (Your) Goal & Right (Rival) Goal
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.fillRect(4, 100, 14, 100);
        ctx.fillRect(CANVAS_W - 18, 100, 14, 100);
        ctx.strokeStyle = '#ffffff';
        ctx.strokeRect(4, 100, 14, 100);
        ctx.strokeRect(CANVAS_W - 18, 100, 14, 100);
      } else {
        // Basketball hardwood parquet
        ctx.fillStyle = '#d97706';
        ctx.fillRect(0, 0, CANVAS_W, 240);
        ctx.fillStyle = '#b45309';
        ctx.fillRect(0, 240, CANVAS_W, 60);
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(345, 165, 115, Math.PI * 0.6, Math.PI * 1.4);
        ctx.stroke();
        // Backboard & Hoop
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(368, 62, 10, 62);
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 3;
        ctx.strokeRect(368, 86, 8, 22);
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(334, 108);
        ctx.lineTo(368, 108);
        ctx.stroke();
        // Net
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(336, 109);
        ctx.lineTo(342, 132);
        ctx.lineTo(360, 132);
        ctx.lineTo(366, 109);
        ctx.stroke();
      }
    };

    const finishMatch = (won: boolean) => {
      phaseRef.current = won ? 'won' : 'lost';
      setPhase(phaseRef.current);
      const pen = sim.penalty;
      setHudScore({
        you: sim.youScore,
        rival: sim.rivalScore,
        timeLeft: Math.max(0, Math.ceil(sim.timer)),
        greenPct:
          sportId === 'basketball'
            ? Math.round(computeBasketballGreenZoneHalfWidth(diff, sim.successfulShots) * 200)
            : 0,
        inPenalties: Boolean(pen),
        penYou: pen?.youScore ?? 0,
        penRival: pen?.rivalScore ?? 0,
        penTurn: pen?.turn ?? 'player_shoot',
        penSuddenDeath: Boolean(
          pen && (pen.youKicks >= PENALTY_REGULATION_KICKS || pen.rivalKicks >= PENALTY_REGULATION_KICKS)
        ),
      });
    };

    const stepSimulation = (dt: number) => {
      if (phaseRef.current !== 'playing') return;

      if (!sim.penalty) {
        sim.timer = Math.max(0, sim.timer - dt);
      }
      sim.hitFlash = Math.max(0, sim.hitFlash - dt);
      sim.pSwing = Math.max(0, sim.pSwing - dt);
      sim.rSwing = Math.max(0, sim.rSwing - dt);
      sim.shotScoredFlash = Math.max(0, sim.shotScoredFlash - dt);

      const moveDirX = (keysRef.current.right ? 1 : 0) - (keysRef.current.left ? 1 : 0);
      const moveDirY = (keysRef.current.down ? 1 : 0) - (keysRef.current.up ? 1 : 0);
      const triggerAction = actionQueuedRef.current;
      actionQueuedRef.current = false;

      if (sportId === 'badminton') {
        const targetPts = prof.targetPoints ?? 5;
        sim.px = Math.max(36, Math.min(CANVAS_W / 2 - 20, sim.px + moveDirX * 230 * dt));
        // AI tracks shuttlecock on right side (faster in higher leagues)
        const targetX = sim.bx > CANVAS_W / 2 ? Math.max(CANVAS_W / 2 + 24, Math.min(CANVAS_W - 36, sim.bx)) : 310;
        if (Math.abs(targetX - sim.rx) > 4) {
          sim.rx += Math.sign(targetX - sim.rx) * prof.aiSpeed * dt;
        }

        // Shuttlecock drag + league-scaled gravity
        sim.bvx *= Math.pow(0.75, dt);
        sim.bvy += prof.gravity * dt;
        sim.bx += sim.bvx * dt;
        sim.by += sim.bvy * dt;

        // Walls & net bounce
        if (sim.bx < 16) { sim.bx = 16; sim.bvx = Math.abs(sim.bvx); }
        if (sim.bx > CANVAS_W - 16) { sim.bx = CANVAS_W - 16; sim.bvx = -Math.abs(sim.bvx); }
        if (sim.by < 14) { sim.by = 14; sim.bvy = Math.abs(sim.bvy) * 0.7; }
        if (Math.abs(sim.bx - CANVAS_W / 2) < 8 && sim.by > 180) {
          sim.bvx = sim.bx < CANVAS_W / 2 ? -120 : 120;
        }

        // Player hit (Smash triggers strong fast clear; passive racket bounce if close)
        if (triggerAction) sim.pSwing = 0.25;
        const distP = Math.hypot(sim.bx - sim.px, sim.by - (sim.py - 20));
        if (distP < (triggerAction || sim.pSwing > 0 ? 48 : 26) && sim.bvx < 60) {
          const smashBoost = triggerAction || sim.pSwing > 0 ? 1.25 : 0.95;
          sim.bvx = (210 + (sim.px < 100 ? 40 : 0)) * smashBoost;
          sim.bvy = -(220 + Math.random() * 60);
          sim.hitFlash = 0.14;
        }

        // Rival return (sharper drops & faster drives in higher leagues)
        const distR = Math.hypot(sim.bx - sim.rx, sim.by - (sim.ry - 20));
        if (distR < 34 + diff * 2 && sim.bvx > 0) {
          sim.rSwing = 0.2;
          sim.bvx = -(prof.rivalReturnSpeed + Math.random() * 26);
          const netDrop = diff >= 3 && Math.random() < 0.35;
          sim.bvy = netDrop ? -(165 + Math.random() * 40) : -(210 + Math.random() * 55);
        }

        // Floor point check
        if (sim.by >= 258) {
          if (sim.bx > CANVAS_W / 2) {
            sim.youScore += 1;
            resetPoint(false);
          } else {
            sim.rivalScore += 1;
            resetPoint(true);
          }
        }

        if (sim.youScore >= targetPts) return finishMatch(true);
        if (sim.rivalScore >= targetPts) return finishMatch(false);
        if (sim.timer <= 0) return finishMatch(sim.youScore > sim.rivalScore);
      } else if (sportId === 'volleyball') {
        const targetPts = prof.targetPoints ?? 5;
        sim.px = Math.max(36, Math.min(CANVAS_W / 2 - 22, sim.px + moveDirX * 220 * dt));
        if ((triggerAction || keysRef.current.up) && sim.py >= 235) {
          sim.pvy = -340;
          sim.pSwing = 0.25;
        }
        sim.pvy += 880 * dt;
        sim.py = Math.min(236, sim.py + sim.pvy * dt);
        if (sim.py >= 236) sim.pvy = 0;

        // Rival AI (faster speed & jump spikes in higher leagues)
        const targetRx = sim.bx > CANVAS_W / 2 ? Math.max(CANVAS_W / 2 + 24, Math.min(CANVAS_W - 34, sim.bx)) : 315;
        sim.rx += Math.sign(targetRx - sim.rx) * prof.aiSpeed * dt;
        if (
          sim.bx > CANVAS_W / 2 &&
          sim.by < 195 &&
          sim.ry >= 235 &&
          Math.abs(sim.bx - sim.rx) < 36 + diff * 6
        ) {
          sim.rvy = -315 - diff * 10;
        }
        sim.rvy += 880 * dt;
        sim.ry = Math.min(236, sim.ry + sim.rvy * dt);
        if (sim.ry >= 236) sim.rvy = 0;

        // Ball physics
        sim.bvy += prof.gravity * dt;
        sim.bx += sim.bvx * dt;
        sim.by += sim.bvy * dt;
        if (sim.bx < 14) { sim.bx = 14; sim.bvx = Math.abs(sim.bvx); }
        if (sim.bx > CANVAS_W - 14) { sim.bx = CANVAS_W - 14; sim.bvx = -Math.abs(sim.bvx); }
        if (sim.by < 14) { sim.by = 14; sim.bvy = Math.abs(sim.bvy) * 0.7; }
        if (Math.abs(sim.bx - CANVAS_W / 2) < 9 && sim.by > 152) {
          sim.bvx = sim.bx < CANVAS_W / 2 ? -Math.abs(sim.bvx) - 40 : Math.abs(sim.bvx) + 40;
        }

        const distP = Math.hypot(sim.bx - sim.px, sim.by - (sim.py - 18));
        if (distP < 34) {
          const isSpiking = sim.py < 228 || triggerAction;
          sim.bvx = isSpiking ? 235 : 165;
          sim.bvy = isSpiking ? -245 : -295;
          sim.hitFlash = 0.14;
        }
        const distR = Math.hypot(sim.bx - sim.rx, sim.by - (sim.ry - 18));
        if (distR < 32 + diff * 2 && sim.bvx > -20) {
          sim.bvx = -(prof.rivalReturnSpeed + Math.random() * 22);
          sim.bvy = sim.ry < 226 ? prof.rivalSpikeVy : -260;
        }

        if (sim.by >= 235) {
          if (sim.bx > CANVAS_W / 2) {
            sim.youScore += 1;
            resetPoint(false);
          } else {
            sim.rivalScore += 1;
            resetPoint(true);
          }
        }
        if (sim.youScore >= targetPts) return finishMatch(true);
        if (sim.rivalScore >= targetPts) return finishMatch(false);
        if (sim.timer <= 0) return finishMatch(sim.youScore > sim.rivalScore);
      } else if (sportId === 'football') {
        const aimTarget = footballAimRef.current;
        footballAimRef.current = null;
        if (sim.penalty) {
          stepPenaltySimulation(
            sim.penalty,
            {
              moveX: moveDirX,
              moveY: moveDirY,
              triggerAction,
              clickTarget: aimTarget,
            },
            diff,
            dt
          );
          if (sim.penalty.winner !== null) {
            return finishMatch(sim.penalty.winner === 'you');
          }
        } else {
          const outcome = stepFootballSimulation(
            sim.football,
            {
              moveX: moveDirX,
              moveY: moveDirY,
              triggerKick: triggerAction || Boolean(aimTarget),
              aimTarget,
            },
            prof,
            dt
          );
          if (outcome.scoredBy === 'you') {
            sim.youScore += 1;
            resetPoint(false);
          } else if (outcome.scoredBy === 'rival') {
            sim.rivalScore += 1;
            resetPoint(true);
          }
          if (sim.timer <= 0) {
            if (sim.youScore === sim.rivalScore) {
              // Full-time draw (0-0, 1-1, etc.) -> enter interactive Penalty Shootout!
              sim.penalty = createInitialPenaltyState(diff);
              footballAimRef.current = null;
            } else {
              return finishMatch(sim.youScore > sim.rivalScore);
            }
          }
        }
      } else {
        // Basketball Timing Shootout (First to 15 pts wins, green bar shrinks on every successful basket!)
        sim.meterVal += sim.meterDir * prof.meterSpeed * dt;
        if (sim.meterVal >= 1) { sim.meterVal = 1; sim.meterDir = -1; }
        if (sim.meterVal <= 0) { sim.meterVal = 0; sim.meterDir = 1; }

        if (triggerAction && !sim.shotFlying) {
          sim.shotFlying = true;
          sim.shotX = 88;
          sim.shotY = 195;
          const currentHalfW = computeBasketballGreenZoneHalfWidth(diff, sim.successfulShots);
          const distFromCenter = Math.abs(sim.meterVal - 0.5);
          sim.shotWillScore = distFromCenter <= currentHalfW;
          sim.shotVx = 275;
          sim.shotVy = sim.shotWillScore ? -345 : -280;
          sim.pSwing = 0.25;
        }

        if (sim.shotFlying) {
          sim.shotVy += 520 * dt;
          sim.shotX += sim.shotVx * dt;
          sim.shotY += sim.shotVy * dt;
          if (sim.shotX >= 346 && sim.shotY >= 104) {
            if (sim.shotWillScore) {
              sim.youScore += 3;
              sim.successfulShots += 1;
              sim.shotScoredFlash = 0.65;
              sim.shotFlying = false;
              if (sim.youScore >= BASKETBALL_TARGET_POINTS) {
                return finishMatch(true);
              }
            } else {
              sim.shotFlying = false;
            }
          } else if (sim.shotX > CANVAS_W + 20 || sim.shotY > 250) {
            sim.shotFlying = false;
          }
        }

        // Rival shooter cadence scaled by league difficulty
        sim.rivalShotCd -= dt;
        if (sim.rivalShotCd <= 0) {
          sim.rivalShotCd =
            prof.rivalShotMinCd +
            Math.random() * (prof.rivalShotMaxCd - prof.rivalShotMinCd);
          if (Math.random() < prof.rivalShotAccuracy) {
            sim.rivalScore += 3;
            if (sim.rivalScore >= BASKETBALL_TARGET_POINTS) {
              return finishMatch(false);
            }
          }
        }

        if (sim.timer <= 0) {
          return finishMatch(sim.youScore > sim.rivalScore);
        }
      }

      const secNow = Math.ceil(sim.timer);
      const greenPctNow =
        sportId === 'basketball'
          ? Math.round(computeBasketballGreenZoneHalfWidth(diff, sim.successfulShots) * 200)
          : 0;
      const inPenNow = Boolean(sim.penalty);
      const penYouNow = sim.penalty?.youScore ?? 0;
      const penRivalNow = sim.penalty?.rivalScore ?? 0;
      const penTurnNow: PenaltyTurn = sim.penalty?.turn ?? 'player_shoot';
      const penSuddenNow = Boolean(
        sim.penalty &&
          (sim.penalty.youKicks >= PENALTY_REGULATION_KICKS ||
            sim.penalty.rivalKicks >= PENALTY_REGULATION_KICKS)
      );
      if (
        sim.youScore !== sim.lastReportedYou ||
        sim.rivalScore !== sim.lastReportedRival ||
        secNow !== sim.lastReportedSec ||
        greenPctNow !== sim.lastReportedGreenPct ||
        inPenNow !== sim.lastReportedInPen ||
        penYouNow !== sim.lastReportedPenYou ||
        penRivalNow !== sim.lastReportedPenRival ||
        penTurnNow !== sim.lastReportedPenTurn ||
        penSuddenNow !== sim.lastReportedPenSudden
      ) {
        sim.lastReportedYou = sim.youScore;
        sim.lastReportedRival = sim.rivalScore;
        sim.lastReportedSec = secNow;
        sim.lastReportedGreenPct = greenPctNow;
        sim.lastReportedInPen = inPenNow;
        sim.lastReportedPenYou = penYouNow;
        sim.lastReportedPenRival = penRivalNow;
        sim.lastReportedPenTurn = penTurnNow;
        sim.lastReportedPenSudden = penSuddenNow;
        setHudScore({
          you: sim.youScore,
          rival: sim.rivalScore,
          timeLeft: secNow,
          greenPct: greenPctNow,
          inPenalties: inPenNow,
          penYou: penYouNow,
          penRival: penRivalNow,
          penTurn: penTurnNow,
          penSuddenDeath: penSuddenNow,
        });
      }
    };

    const renderScene = () => {
      drawCourtBackground();

      if (sportId === 'basketball') {
        // Shooter avatar
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.arc(82, 206, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(74, 221, 16, 26);

        // Basketball in hand or flight
        const bx = sim.shotFlying ? sim.shotX : 96;
        const by = sim.shotFlying ? sim.shotY : 194;
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.arc(bx, by, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#7c2d12';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Timing Sweet-Spot Meter bar (green zone shrinks after every successful shot)
        const meterX = 70;
        const meterW = 280;
        const halfW = computeBasketballGreenZoneHalfWidth(diff, sim.successfulShots);
        const greenX = meterX + (0.5 - halfW) * meterW;
        const greenW = halfW * 2 * meterW;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(meterX, 260, meterW, 18);
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(greenX, 260, greenW, 18);
        ctx.strokeStyle = '#86efac';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(greenX, 260, greenW, 18);
        ctx.fillStyle = '#facc15';
        const markerX = meterX + sim.meterVal * meterW;
        ctx.fillRect(markerX - 4, 256, 8, 26);

        if (sim.shotScoredFlash > 0) {
          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 18px sans-serif';
          ctx.fillText('SWISH +3!', 255, 50);
          ctx.fillStyle = '#86efac';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText(`${Math.round(halfW * 200)}% ZONE`, 262, 66);
        }
        return;
      }

      if (sportId === 'football' && sim.penalty) {
        const pen = sim.penalty;
        const curLang = langRef.current;

        // 1. Stadium Backdrop & Floodlight Top Banner
        const skyGrad = ctx.createLinearGradient(0, 0, 0, 56);
        skyGrad.addColorStop(0, '#0f172a');
        skyGrad.addColorStop(1, '#1e293b');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, CANVAS_W, 56);

        // Penalty Box Pitch (front-on perspective)
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#16a34a';
          ctx.fillRect(0, 56 + i * 41, CANVAS_W, 42);
        }

        // Goal line & penalty box markings
        ctx.strokeStyle = 'rgba(255,255,255,0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, PENALTY_GOAL_BOTTOM);
        ctx.lineTo(CANVAS_W, PENALTY_GOAL_BOTTOM);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.strokeRect(36, PENALTY_GOAL_BOTTOM, CANVAS_W - 72, 118);

        // Penalty spot
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(PENALTY_SPOT_X, PENALTY_SPOT_Y, 4, 0, Math.PI * 2);
        ctx.fill();

        // Top Shootout Tally Strip (5 kick dots each + Sudden Death indicator)
        const totalSlots = Math.max(PENALTY_REGULATION_KICKS, pen.youHistory.length, pen.rivalHistory.length);
        const drawDots = (history: boolean[], startX: number, label: string, color: string) => {
          ctx.fillStyle = color;
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText(label, startX, 18);
          for (let i = 0; i < totalSlots; i++) {
            const cx = startX + 36 + i * 16;
            const cy = 14;
            ctx.beginPath();
            ctx.arc(cx, cy, 5, 0, Math.PI * 2);
            if (i < history.length) {
              ctx.fillStyle = history[i] ? '#22c55e' : '#ef4444';
              ctx.fill();
            } else {
              ctx.fillStyle = 'rgba(148,163,184,0.35)';
              ctx.fill();
            }
            ctx.strokeStyle = 'rgba(255,255,255,0.65)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        };
        drawDots(pen.youHistory, 12, curLang === 'vi' ? 'BẠN' : 'YOU', '#60a5fa');
        drawDots(pen.rivalHistory, 240, curLang === 'vi' ? 'ĐỐI' : 'RIV', '#fca5a5');

        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        const isSudden =
          pen.youKicks >= PENALTY_REGULATION_KICKS || pen.rivalKicks >= PENALTY_REGULATION_KICKS;
        ctx.fillText(
          isSudden
            ? `${t('minigamePenaltySuddenDeath', curLang)} · ${pen.youScore} - ${pen.rivalScore}`
            : `${t('minigamePenaltyBadge', curLang)} · ${pen.youScore} - ${pen.rivalScore}`,
          CANVAS_W / 2,
          38
        );

        // 2. Goal Interior & Woven Net
        const goalW = PENALTY_GOAL_RIGHT - PENALTY_GOAL_LEFT;
        const goalH = PENALTY_GOAL_BOTTOM - PENALTY_GOAL_TOP;
        ctx.fillStyle = 'rgba(15,23,42,0.45)';
        ctx.fillRect(PENALTY_GOAL_LEFT, PENALTY_GOAL_TOP, goalW, goalH);

        // Subtle 3-lane highlight zones for easy aiming & diving
        const laneBoxes: Array<{ lane: 'left' | 'center' | 'right'; x: number; w: number }> = [
          { lane: 'left', x: PENALTY_GOAL_LEFT, w: goalW / 3 },
          { lane: 'center', x: PENALTY_GOAL_LEFT + goalW / 3, w: goalW / 3 },
          { lane: 'right', x: PENALTY_GOAL_LEFT + (goalW * 2) / 3, w: goalW / 3 },
        ];
        if (pen.turn === 'player_keep' && pen.subPhase !== 'result') {
          for (const lb of laneBoxes) {
            const selected = pen.playerSelectedLane === lb.lane;
            ctx.fillStyle = selected ? 'rgba(56, 189, 248, 0.28)' : 'rgba(255,255,255,0.04)';
            ctx.fillRect(lb.x, PENALTY_GOAL_TOP, lb.w, goalH);
          }
        }

        // Net mesh lines
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.26)';
        ctx.lineWidth = 1;
        for (let x = PENALTY_GOAL_LEFT + 16; x < PENALTY_GOAL_RIGHT; x += 18) {
          ctx.beginPath();
          ctx.moveTo(x, PENALTY_GOAL_TOP);
          ctx.lineTo(x, PENALTY_GOAL_BOTTOM);
          ctx.stroke();
        }
        for (let y = PENALTY_GOAL_TOP + 16; y < PENALTY_GOAL_BOTTOM; y += 16) {
          ctx.beginPath();
          ctx.moveTo(PENALTY_GOAL_LEFT, y);
          ctx.lineTo(PENALTY_GOAL_RIGHT, y);
          ctx.stroke();
        }

        // Goal Frame Posts & Crossbar
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(PENALTY_GOAL_LEFT, PENALTY_GOAL_BOTTOM);
        ctx.lineTo(PENALTY_GOAL_LEFT, PENALTY_GOAL_TOP);
        ctx.lineTo(PENALTY_GOAL_RIGHT, PENALTY_GOAL_TOP);
        ctx.lineTo(PENALTY_GOAL_RIGHT, PENALTY_GOAL_BOTTOM);
        ctx.stroke();

        // 3. Goalkeeper (YOU in cyan-blue during player_keep; RIVAL in crimson during player_shoot)
        const isPlayerKeeper = pen.turn === 'player_keep';
        ctx.save();
        ctx.translate(pen.keeperX, PENALTY_GOAL_BOTTOM - 26);
        ctx.rotate(pen.keeperDiveAngle);
        // Outstretched diving arms + gloves
        ctx.strokeStyle = isPlayerKeeper ? '#0284c7' : '#dc2626';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-22, -4);
        ctx.lineTo(22, -4);
        ctx.stroke();
        // Gloves
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(-24, -4, 6, 0, Math.PI * 2);
        ctx.arc(24, -4, 6, 0, Math.PI * 2);
        ctx.fill();
        // Torso
        ctx.fillStyle = isPlayerKeeper ? '#0284c7' : '#b91c1c';
        ctx.fillRect(-10, -10, 20, 24);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-10, -10, 20, 24);
        // Head
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(0, -18, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 4. Aiming Reticle (player_shoot) OR Rival Windup Telegraph (player_keep)
        if (pen.turn === 'player_shoot' && pen.subPhase === 'aiming') {
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(pen.aimX, pen.aimY, 13, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(pen.aimX - 18, pen.aimY);
          ctx.lineTo(pen.aimX + 18, pen.aimY);
          ctx.moveTo(pen.aimX, pen.aimY - 18);
          ctx.lineTo(pen.aimX, pen.aimY + 18);
          ctx.stroke();
        } else if (pen.turn === 'player_keep' && pen.subPhase === 'aiming') {
          const wPct = Math.min(1, pen.windupTimer / Math.max(0.1, pen.windupDuration));
          // Charge ring around rival striker
          ctx.strokeStyle = wPct > 0.7 ? '#f97316' : '#facc15';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(PENALTY_SPOT_X, PENALTY_SPOT_Y + 14, 18, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * wPct);
          ctx.stroke();

          // Late-windup glance telegraph tell so skilled keepers can read & react
          if (wPct > 0.62) {
            const tellX = PENALTY_LANE_X[pen.rivalIntendedLane];
            ctx.strokeStyle = 'rgba(251, 146, 60, 0.75)';
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(PENALTY_SPOT_X, PENALTY_SPOT_Y - 8);
            ctx.lineTo(
              PENALTY_SPOT_X + (tellX - PENALTY_SPOT_X) * 0.42,
              PENALTY_SPOT_Y - 46
            );
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        // 5. Striker at Penalty Spot
        const strikerColor = pen.turn === 'player_shoot' ? '#2563eb' : '#dc2626';
        ctx.fillStyle = strikerColor;
        ctx.beginPath();
        ctx.arc(PENALTY_SPOT_X, PENALTY_SPOT_Y + 16, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // 6. Ball (scales down with depth during flight)
        const ballRadius = Math.max(6.5, 10 - pen.flightProgress * 2.8);
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.beginPath();
        ctx.ellipse(pen.ballX + 2, pen.ballY + 5, ballRadius * 0.9, ballRadius * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(pen.ballX, pen.ballY, ballRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(pen.ballX, pen.ballY, ballRadius * 0.34, 0, Math.PI * 2);
        ctx.fill();

        // 7. Result Banner (GOAL! / SAVED! / RIVAL SCORES)
        if (pen.subPhase === 'result' && pen.lastOutcome) {
          const isGoodForPlayer =
            (pen.turn === 'player_shoot' && pen.lastOutcome === 'goal') ||
            (pen.turn === 'player_keep' && pen.lastOutcome === 'saved');
          const bannerText =
            pen.lastOutcome === 'saved'
              ? t('minigamePenaltySavedBanner', curLang)
              : pen.turn === 'player_shoot'
              ? t('minigamePenaltyGoalBanner', curLang)
              : t('minigamePenaltyRivalGoalBanner', curLang);

          ctx.fillStyle = isGoodForPlayer ? 'rgba(6, 95, 70, 0.92)' : 'rgba(153, 27, 27, 0.92)';
          ctx.fillRect(105, 178, 210, 38);
          ctx.strokeStyle = isGoodForPlayer ? '#34d399' : '#fca5a5';
          ctx.lineWidth = 2;
          ctx.strokeRect(105, 178, 210, 38);

          ctx.fillStyle = '#ffffff';
          ctx.font = '900 18px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(bannerText, CANVAS_W / 2, 203);
        }
        ctx.textAlign = 'left';
        return;
      }

      if (sportId === 'football') {
        const fb = sim.football;
        const drawFacingArrow = (x: number, y: number, fx: number, fy: number, color: string) => {
          const tipX = x + fx * 22;
          const tipY = y + fy * 22;
          const perpX = -fy;
          const perpY = fx;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(tipX, tipY);
          ctx.lineTo(x + fx * 14 + perpX * 5, y + fy * 14 + perpY * 5);
          ctx.lineTo(x + fx * 14 - perpX * 5, y + fy * 14 - perpY * 5);
          ctx.closePath();
          ctx.fill();
        };

        // Kick power arc flash
        if (fb.pSwing > 0) {
          const angle = Math.atan2(fb.pFaceY, fb.pFaceX);
          ctx.strokeStyle = 'rgba(250, 204, 21, 0.9)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(fb.px, fb.py, 21, angle - 0.65, angle + 0.65);
          ctx.stroke();
        }

        // Player-Side Friendly Goalkeeper (Left Goal, Cyan-Blue with Gold Trim)
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.arc(fb.playerGkX, fb.playerGkY, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 8px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('GK', fb.playerGkX, fb.playerGkY + 3);

        // Player (Blue) + clear directional aim chevron
        drawFacingArrow(fb.px, fb.py, fb.pFaceX, fb.pFaceY, '#fde047');
        ctx.fillStyle = '#2563eb';
        ctx.beginPath();
        ctx.arc(fb.px, fb.py, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Rival (Red) + facing indicator
        drawFacingArrow(fb.rx, fb.ry, fb.rFaceX, fb.rFaceY, 'rgba(254, 202, 202, 0.9)');
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(fb.rx, fb.ry, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Rival Goalkeeper (Tier 2-4)
        if (prof.rivalHasGoalkeeper) {
          ctx.fillStyle = '#991b1b';
          ctx.beginPath();
          ctx.arc(fb.gkX, fb.gkY, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('GK', fb.gkX, fb.gkY + 3);
        }
        ctx.textAlign = 'left';

        // Football shadow + stitched ball
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath();
        ctx.ellipse(fb.bx + 2, fb.by + 4, 8.5, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(fb.bx, fb.by, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(fb.bx, fb.by, 3.2, 0, Math.PI * 2);
        ctx.fill();
        return;
      }

      // Draw Player (Badminton / Volleyball)
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(sim.px, sim.py - 14, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw Rival (Badminton / Volleyball)
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(sim.rx, sim.ry - 14, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      // Draw Ball / Shuttlecock
      ctx.fillStyle = sportId === 'badminton' ? '#fef08a' : '#ffffff';
      ctx.beginPath();
      ctx.arc(sim.bx, sim.by, sportId === 'badminton' ? 7 : 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    const loop = (now: number) => {
      if (phaseRef.current !== 'playing') {
        rafId = 0;
        renderScene();
        return;
      }
      const dt = Math.min((now - prevTs) / 1000, 0.05);
      prevTs = now;
      stepSimulation(dt);
      renderScene();
      if (phaseRef.current === 'playing') {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId || phaseRef.current !== 'playing') return;
      prevTs = performance.now();
      rafId = requestAnimationFrame(loop);
    };

    startLoopRef.current = startLoop;
    renderScene();
    if (phaseRef.current === 'playing') {
      startLoop();
    }

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      startLoopRef.current = null;
    };
  }, [request]);

  const handleStart = () => {
    phaseRef.current = 'playing';
    setPhase('playing');
    startLoopRef.current?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3"
      role="dialog"
      aria-modal="true"
      data-testid="sports-minigame-modal"
    >
      <div className="w-full max-w-[460px] rounded-3xl border border-slate-700 bg-slate-900 text-white shadow-2xl overflow-hidden">
        {/* Top Match HUD */}
        <div className="px-4 py-3 bg-slate-950 flex items-center justify-between gap-2 border-b border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <ActionLogo name={sport.icon} size={34} />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                  {t('minigameBadge', lang)}
                </span>
                <span
                  data-testid="minigame-difficulty-badge"
                  className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-[9px] font-black uppercase text-amber-300"
                >
                  {t(tierKey, lang)}
                </span>
              </div>
              <div className="text-xs font-extrabold text-white truncate">
                {request.leagueName ? l(request.leagueName, lang) : l(request.matchLabel, lang)}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 font-mono-nums text-xs font-black shrink-0">
            {request.sportId === 'basketball' && (
              <div
                data-testid="basketball-zone-hud"
                className="px-2 py-1 rounded-lg bg-emerald-950 border border-emerald-700/60 text-emerald-300 text-[10px]"
              >
                {hudScore.greenPct}%
              </div>
            )}
            <div className="px-2 py-1 rounded-lg bg-slate-800 text-emerald-300">
              {hudScore.inPenalties
                ? `${t('minigamePenaltyScoreLabel', lang)} ${hudScore.penYou} - ${hudScore.penRival}`
                : `${t('minigameYouLabel', lang)} ${hudScore.you} - ${hudScore.rival} ${t('minigameRivalLabel', lang)}`}
            </div>
            <div
              data-testid="minigame-timer-badge"
              className={`px-2 py-1 rounded-lg ${
                hudScore.inPenalties
                  ? 'bg-amber-500/20 border border-amber-400/50 text-amber-300'
                  : 'bg-slate-800 text-amber-300'
              }`}
            >
              {hudScore.inPenalties ? t('minigamePenaltyBadge', lang) : `${hudScore.timeLeft}s`}
            </div>
          </div>
        </div>

        {/* Canvas Arena Stage (No backdrop-filter over canvas!) */}
        <div className="relative flex justify-center bg-slate-950 p-2">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            data-testid="sports-minigame-canvas"
            onPointerDown={(e) => {
              if (request.sportId !== 'football' || phaseRef.current !== 'playing') return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * CANVAS_W;
              const y = ((e.clientY - rect.top) / rect.height) * CANVAS_H;
              footballAimRef.current = { x, y };
            }}
            className="w-full max-w-[420px] aspect-[7/5] rounded-xl border border-slate-800 block cursor-crosshair"
          />

          {phase === 'title' && (
            <div className="absolute inset-2 rounded-xl bg-slate-950/90 flex flex-col items-center justify-center p-5 text-center space-y-3">
              <ActionLogo name={sport.icon} size={50} />
              <div>
                <div className="text-base font-black text-white">{l(sport.name, lang)}</div>
                <div className="mt-1 flex items-center justify-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-[10px] font-black text-amber-300">
                    {t(tierKey, lang)}
                  </span>
                  {profile.targetPoints !== null && (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-black text-emerald-300">
                      {t('minigameTargetFirstTo', lang)} {profile.targetPoints}{' '}
                      {t('minigamePointsUnit', lang)}
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-slate-300 mt-1.5">
                  vs {l(request.opponentTeamName, lang)}
                </div>
                <p className="text-[11px] text-slate-300 mt-2 leading-relaxed max-w-[310px]">
                  {lang === 'vi' ? guide.vi : guide.en}
                </p>
              </div>
              <button
                type="button"
                data-start="true"
                data-testid="minigame-start-btn"
                onClick={handleStart}
                className="min-h-[44px] px-7 rounded-2xl bg-emerald-500 text-slate-950 text-xs font-black uppercase tracking-wider hover:bg-emerald-400 transition"
              >
                {t('minigameStartBtn', lang)}
              </button>
            </div>
          )}

          {(phase === 'won' || phase === 'lost') && (
            <div className="absolute inset-2 rounded-xl bg-slate-950/92 flex flex-col items-center justify-center p-5 text-center space-y-3.5">
              <ActionLogo
                name={phase === 'won' ? 'championshipCup' : 'proRehab'}
                size={52}
              />
              <div>
                <div
                  className={`text-lg font-black uppercase tracking-wider ${
                    phase === 'won' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {phase === 'won'
                    ? t('minigameVictoryLabel', lang)
                    : t('minigameDefeatLabel', lang)}
                </div>
                <div className="text-sm font-mono-nums font-bold text-white mt-1">
                  {hudScore.you} - {hudScore.rival}
                  {hudScore.inPenalties && (
                    <span className="ml-2 text-amber-300">
                      ({t('minigamePenaltyScoreLabel', lang)} {hudScore.penYou} - {hudScore.penRival})
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                data-testid="minigame-finish-btn"
                onClick={() => onComplete(phase === 'won', hudScore.you, hudScore.rival)}
                className="min-h-[44px] px-6 rounded-2xl bg-amber-500 text-slate-950 text-xs font-black hover:bg-amber-400 transition"
              >
                {t('minigameContinueBtn', lang)}
              </button>
            </div>
          )}
        </div>

        {/* Penalty Shootout Live Role Prompt */}
        {phase === 'playing' && hudScore.inPenalties && (
          <div
            data-testid="penalty-role-banner"
            className={`px-3 py-1.5 text-center text-[11px] font-black border-t ${
              hudScore.penTurn === 'player_shoot'
                ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
                : 'bg-sky-950/90 border-sky-400/40 text-sky-200'
            }`}
          >
            {hudScore.penTurn === 'player_shoot'
              ? t('minigamePenaltyShooterRole', lang)
              : t('minigamePenaltyKeeperRole', lang)}
          </div>
        )}

        {/* Mobile Touch Controls (>= 44px hit targets) */}
        <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-2">
          {request.sportId !== 'basketball' ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Move Left"
                onPointerDown={() => {
                  keysRef.current.left = true;
                }}
                onPointerUp={() => {
                  keysRef.current.left = false;
                }}
                onPointerLeave={() => {
                  keysRef.current.left = false;
                }}
                className="min-h-[46px] min-w-[54px] rounded-xl bg-slate-800 border border-slate-700 text-sm font-black text-white active:bg-slate-700"
              >
                ◀
              </button>
              {request.sportId === 'football' && (
                <>
                  <button
                    type="button"
                    aria-label="Move Up"
                    onPointerDown={() => {
                      keysRef.current.up = true;
                    }}
                    onPointerUp={() => {
                      keysRef.current.up = false;
                    }}
                    onPointerLeave={() => {
                      keysRef.current.up = false;
                    }}
                    className="min-h-[46px] min-w-[46px] rounded-xl bg-slate-800 border border-slate-700 text-sm font-black text-white active:bg-slate-700"
                  >
                    ▲
                  </button>
                  <button
                    type="button"
                    aria-label="Move Down"
                    onPointerDown={() => {
                      keysRef.current.down = true;
                    }}
                    onPointerUp={() => {
                      keysRef.current.down = false;
                    }}
                    onPointerLeave={() => {
                      keysRef.current.down = false;
                    }}
                    className="min-h-[46px] min-w-[46px] rounded-xl bg-slate-800 border border-slate-700 text-sm font-black text-white active:bg-slate-700"
                  >
                    ▼
                  </button>
                </>
              )}
              <button
                type="button"
                aria-label="Move Right"
                onPointerDown={() => {
                  keysRef.current.right = true;
                }}
                onPointerUp={() => {
                  keysRef.current.right = false;
                }}
                onPointerLeave={() => {
                  keysRef.current.right = false;
                }}
                className="min-h-[46px] min-w-[54px] rounded-xl bg-slate-800 border border-slate-700 text-sm font-black text-white active:bg-slate-700"
              >
                ▶
              </button>
            </div>
          ) : (
            <div className="text-[11px] font-semibold text-slate-400">
              {l({ en: 'Space / Tap Button', vi: 'Phím Space / Nút Ném' }, lang)}
            </div>
          )}

          <button
            type="button"
            disabled={phase !== 'playing'}
            data-testid="minigame-action-btn"
            onPointerDown={() => {
              if (phaseRef.current === 'playing') {
                actionQueuedRef.current = true;
              }
            }}
            className={`min-h-[46px] flex-1 max-w-[165px] rounded-xl text-xs font-black uppercase tracking-wider active:scale-[0.98] disabled:opacity-40 ${
              hudScore.inPenalties && hudScore.penTurn === 'player_keep'
                ? 'bg-sky-500 text-slate-950 hover:bg-sky-400'
                : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
            }`}
          >
            {hudScore.inPenalties
              ? hudScore.penTurn === 'player_shoot'
                ? t('minigamePenaltyShootBtn', lang)
                : t('minigamePenaltyKeepCenterBtn', lang)
              : lang === 'vi'
              ? guide.actVi
              : guide.actEn}
          </button>
        </div>
      </div>
    </div>
  );
};
