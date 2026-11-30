export const FOOTBALL_CANVAS_W = 420;
export const FOOTBALL_CANVAS_H = 300;
export const FOOTBALL_GOAL_TOP = 100;
export const FOOTBALL_GOAL_BOTTOM = 200;
export const FOOTBALL_PLAYER_RADIUS = 14;
export const FOOTBALL_BALL_RADIUS = 9;
export const FOOTBALL_GK_RADIUS = 12;

export interface FootballDifficultyConfig {
  difficulty: number;
  aiSpeed: number;
  rivalReturnSpeed: number;
  rivalHasGoalkeeper: boolean;
  goalkeeperSpeed: number;
  rivalAimPrecision: number;
}

export interface FootballInput {
  moveX: number; // -1, 0, 1
  moveY: number; // -1, 0, 1
  triggerKick: boolean;
  aimTarget?: { x: number; y: number } | null;
}

export interface FootballSimState {
  px: number;
  py: number;
  pFaceX: number;
  pFaceY: number;
  pSwing: number;
  playerKickCd: number;
  rx: number;
  ry: number;
  rFaceX: number;
  rFaceY: number;
  rSwing: number;
  rivalKickCd: number;
  aiClock: number;
  aiFlankSign: 1 | -1;
  aiFlankTimer: number;
  playerGkX: number;
  playerGkY: number;
  gkX: number;
  gkY: number;
  bx: number;
  by: number;
  bvx: number;
  bvy: number;
  hitFlash: number;
  kickoffCount: number;
}

export interface FootballStepOutcome {
  scoredBy: 'you' | 'rival' | null;
  playerKicked: boolean;
  rivalKicked: boolean;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function normalize(x: number, y: number, fallbackX = 1, fallbackY = 0): { x: number; y: number } {
  const len = Math.hypot(x, y);
  if (len < 1e-5) return { x: fallbackX, y: fallbackY };
  return { x: x / len, y: y / len };
}

export function createInitialFootballState(
  serveToPlayer = true,
  kickoffCount = 0
): FootballSimState {
  const flankSign: 1 | -1 = kickoffCount % 2 === 0 ? -1 : 1;
  return {
    px: 108,
    py: 150,
    pFaceX: 1,
    pFaceY: 0,
    pSwing: 0,
    playerKickCd: 0,
    rx: 306,
    ry: 150 + flankSign * 14,
    rFaceX: -1,
    rFaceY: 0,
    rSwing: 0,
    rivalKickCd: 0.45,
    aiClock: kickoffCount * 1.1,
    aiFlankSign: flankSign,
    aiFlankTimer: 1.4,
    playerGkX: 26,
    playerGkY: 150,
    gkX: FOOTBALL_CANVAS_W - 26,
    gkY: 150,
    bx: FOOTBALL_CANVAS_W / 2,
    by: FOOTBALL_CANVAS_H / 2,
    bvx: serveToPlayer ? -24 : 24,
    bvy: flankSign * 14,
    hitFlash: 0,
    kickoffCount,
  };
}

export function resetFootballAfterGoal(state: FootballSimState, serveToRight: boolean): void {
  const fresh = createInitialFootballState(serveToRight, state.kickoffCount + 1);
  Object.assign(state, fresh);
}

/**
 * Pure directional kick calculator.
 * - Pointer aimTarget (click/tap on pitch): kicks directly from ball toward aimTarget.
 * - Directional keys held: kicks in the exact 8-way steering direction (85% input + 15% contact angle).
 * - Standing still: kicks in the player-to-ball contact direction blended with facing (70% contact + 30% facing).
 * Never hardcodes auto-aim straight into the center of the goal.
 */
export function computePlayerKickVelocity(
  state: Pick<FootballSimState, 'px' | 'py' | 'pFaceX' | 'pFaceY' | 'bx' | 'by'>,
  input: Pick<FootballInput, 'moveX' | 'moveY' | 'aimTarget'>,
  power = 365
): { vx: number; vy: number; dirX: number; dirY: number } {
  if (input.aimTarget) {
    const dir = normalize(
      input.aimTarget.x - state.bx,
      input.aimTarget.y - state.by,
      state.pFaceX,
      state.pFaceY
    );
    return {
      vx: dir.x * power,
      vy: dir.y * power,
      dirX: dir.x,
      dirY: dir.y,
    };
  }

  const contact = normalize(
    state.bx - state.px,
    state.by - state.py,
    state.pFaceX,
    state.pFaceY
  );

  const hasMove = input.moveX !== 0 || input.moveY !== 0;
  if (hasMove) {
    const steer = normalize(input.moveX, input.moveY, state.pFaceX, state.pFaceY);
    const blended = normalize(
      steer.x * 0.86 + contact.x * 0.14,
      steer.y * 0.86 + contact.y * 0.14,
      steer.x,
      steer.y
    );
    return {
      vx: blended.x * power,
      vy: blended.y * power,
      dirX: blended.x,
      dirY: blended.y,
    };
  }

  const standing = normalize(
    contact.x * 0.7 + state.pFaceX * 0.3,
    contact.y * 0.7 + state.pFaceY * 0.3,
    state.pFaceX,
    state.pFaceY
  );
  return {
    vx: standing.x * power,
    vy: standing.y * power,
    dirX: standing.x,
    dirY: standing.y,
  };
}

/**
 * Steps the 2D top-down football physics and rival AI by `dt` seconds.
 */
export function stepFootballSimulation(
  state: FootballSimState,
  input: FootballInput,
  prof: FootballDifficultyConfig,
  dt: number
): FootballStepOutcome {
  const safeDt = Math.max(0, Math.min(dt, 0.05));
  state.aiClock += safeDt;
  state.aiFlankTimer -= safeDt;
  state.hitFlash = Math.max(0, state.hitFlash - safeDt);
  state.pSwing = Math.max(0, state.pSwing - safeDt);
  state.rSwing = Math.max(0, state.rSwing - safeDt);
  state.playerKickCd = Math.max(0, state.playerKickCd - safeDt);
  state.rivalKickCd = Math.max(0, state.rivalKickCd - safeDt);

  let playerKicked = false;
  let rivalKicked = false;

  // 1. Player 8-way normalized movement & facing
  const moveLen = Math.hypot(input.moveX, input.moveY);
  const pSpeed = 205;
  let pVx = 0;
  let pVy = 0;
  if (moveLen > 0) {
    const nx = input.moveX / moveLen;
    const ny = input.moveY / moveLen;
    pVx = nx * pSpeed;
    pVy = ny * pSpeed;
    state.pFaceX = nx;
    state.pFaceY = ny;
  } else if (input.aimTarget) {
    const aimDir = normalize(
      input.aimTarget.x - state.px,
      input.aimTarget.y - state.py,
      state.pFaceX,
      state.pFaceY
    );
    state.pFaceX = aimDir.x;
    state.pFaceY = aimDir.y;
  }

  state.px = clamp(state.px + pVx * safeDt, 24, FOOTBALL_CANVAS_W - 24);
  state.py = clamp(state.py + pVy * safeDt, 28, FOOTBALL_CANVAS_H - 28);

  // 2. Dynamic 2D Rival AI (wing flanking, orbiting wrong-side balls, angled pressing & corner shots)
  // Pick open wing dynamically away from player & away from pitch boundaries
  const topSpace = state.by - 32;
  const bottomSpace = FOOTBALL_CANVAS_H - 32 - state.by;
  if (state.aiFlankTimer <= 0) {
    state.aiFlankTimer = 1.25 + (prof.difficulty <= 2 ? 0.55 : 0.2);
    if (topSpace < 50) {
      state.aiFlankSign = 1;
    } else if (bottomSpace < 50) {
      state.aiFlankSign = -1;
    } else {
      // Favor whichever vertical side the player is NOT occupying
      state.aiFlankSign = state.py <= state.ry ? 1 : -1;
    }
  } else if (state.by < 48 && state.aiFlankSign === -1) {
    state.aiFlankSign = 1;
  } else if (state.by > FOOTBALL_CANVAS_H - 48 && state.aiFlankSign === 1) {
    state.aiFlankSign = -1;
  }

  const distPlayerToBall = Math.hypot(state.bx - state.px, state.by - state.py);
  const distRivalToBall = Math.hypot(state.bx - state.rx, state.by - state.ry);
  const rivalBehindBall = state.rx < state.bx + 4; // Rival is to the left of the ball (wrong side for attacking left)

  let targetRx: number;
  let targetRy: number;

  if (rivalBehindBall) {
    // Arc laterally around the ball to get goal-side instead of knocking it into its own net
    const orbitSide: 1 | -1 =
      state.by < 65 ? 1 : state.by > FOOTBALL_CANVAS_H - 65 ? -1 : state.aiFlankSign;
    targetRx = clamp(state.bx + 28, 52, FOOTBALL_CANVAS_W - 36);
    targetRy = clamp(state.by + orbitSide * 44, 34, FOOTBALL_CANVAS_H - 34);
  } else if (distRivalToBall < 48 && distRivalToBall <= distPlayerToBall + 10) {
    // Attacking/Dribbling phase: approach slightly offset vertically so rival cuts around player into open wing
    const playerBlockingAhead =
      state.px < state.rx &&
      state.rx - state.px < 95 &&
      Math.abs(state.py - state.ry) < 42;
    const evadeY = playerBlockingAhead
      ? (state.py >= state.ry ? -30 : 30)
      : state.aiFlankSign * 14;
    targetRx = clamp(state.bx + 8, 42, FOOTBALL_CANVAS_W - 36);
    targetRy = clamp(state.by + evadeY, 34, FOOTBALL_CANVAS_H - 34);
  } else {
    // Intelligent angled pressing / intercepting predicted ball position with lateral weave
    const lookAhead = 0.16 + prof.difficulty * 0.03;
    const predBx = clamp(state.bx + state.bvx * lookAhead, 30, FOOTBALL_CANVAS_W - 30);
    const predBy = clamp(state.by + state.bvy * lookAhead, 32, FOOTBALL_CANVAS_H - 32);
    const weaveY = Math.sin(state.aiClock * 3.0 + state.kickoffCount) * 26;
    const shadowOffsetX = distPlayerToBall < 55 ? 24 : 12;
    targetRx = clamp(predBx + shadowOffsetX, 55, FOOTBALL_CANVAS_W - 38);
    targetRy = clamp(predBy + weaveY * 0.78 + state.aiFlankSign * 16, 34, FOOTBALL_CANVAS_H - 34);
  }

  const rdx = targetRx - state.rx;
  const rdy = targetRy - state.ry;
  const rLen = Math.hypot(rdx, rdy);
  if (rLen > 2.5) {
    const rnx = rdx / rLen;
    const rny = rdy / rLen;
    state.rx = clamp(state.rx + rnx * prof.aiSpeed * safeDt, 28, FOOTBALL_CANVAS_W - 28);
    state.ry = clamp(state.ry + rny * prof.aiSpeed * safeDt, 28, FOOTBALL_CANVAS_H - 28);
    state.rFaceX = rnx;
    state.rFaceY = rny;
  }

  // 3. Player vs Rival body collision separation
  const prDx = state.px - state.rx;
  const prDy = state.py - state.ry;
  const prDist = Math.hypot(prDx, prDy);
  const minPlayerDist = FOOTBALL_PLAYER_RADIUS * 2;
  if (prDist > 0.001 && prDist < minPlayerDist) {
    const overlap = (minPlayerDist - prDist) * 0.5;
    const nx = prDx / prDist;
    const ny = prDy / prDist;
    state.px = clamp(state.px + nx * overlap, 24, FOOTBALL_CANVAS_W - 24);
    state.py = clamp(state.py + ny * overlap, 28, FOOTBALL_CANVAS_H - 28);
    state.rx = clamp(state.rx - nx * overlap, 28, FOOTBALL_CANVAS_W - 28);
    state.ry = clamp(state.ry - ny * overlap, 28, FOOTBALL_CANVAS_H - 28);
  }

  // 4A. Player-Side Friendly Goalkeeper (always defends the left goal)
  const playerGkSpeed = Math.max(108, prof.goalkeeperSpeed * 0.92);
  const anticipatedPlayerBy = state.bvx < -40 ? state.by + state.bvy * 0.14 : state.by;
  const desiredPlayerGkY = clamp(
    anticipatedPlayerBy,
    FOOTBALL_GOAL_TOP + 6,
    FOOTBALL_GOAL_BOTTOM - 6
  );
  const playerGkDiff = desiredPlayerGkY - state.playerGkY;
  if (Math.abs(playerGkDiff) > 2) {
    state.playerGkY +=
      Math.sign(playerGkDiff) * Math.min(Math.abs(playerGkDiff), playerGkSpeed * safeDt);
  }

  // 4B. Rival Goalkeeper (Tier 2–4 leagues) with subtle velocity anticipation
  if (prof.rivalHasGoalkeeper) {
    const anticipatedBy = state.bvx > 40 ? state.by + state.bvy * 0.14 : state.by;
    const desiredGkY = clamp(anticipatedBy, FOOTBALL_GOAL_TOP + 6, FOOTBALL_GOAL_BOTTOM - 6);
    const gkDiff = desiredGkY - state.gkY;
    if (Math.abs(gkDiff) > 2) {
      state.gkY += Math.sign(gkDiff) * Math.min(Math.abs(gkDiff), prof.goalkeeperSpeed * safeDt);
    }
  }

  // 5. Ball motion + grass friction
  const friction = Math.pow(0.24, safeDt);
  state.bvx *= friction;
  state.bvy *= friction;
  if (Math.hypot(state.bvx, state.bvy) < 4) {
    state.bvx = 0;
    state.bvy = 0;
  }
  state.bx += state.bvx * safeDt;
  state.by += state.bvy * safeDt;

  // 6. Pitch boundary & goalpost collisions
  if (state.by < 22) {
    state.by = 22;
    state.bvy = Math.abs(state.bvy) * 0.82;
  }
  if (state.by > FOOTBALL_CANVAS_H - 22) {
    state.by = FOOTBALL_CANVAS_H - 22;
    state.bvy = -Math.abs(state.bvy) * 0.82;
  }

  const inGoalBand = state.by >= FOOTBALL_GOAL_TOP && state.by <= FOOTBALL_GOAL_BOTTOM;
  if (!inGoalBand && state.bx < 22) {
    state.bx = 22;
    state.bvx = Math.abs(state.bvx) * 0.82;
  }
  if (!inGoalBand && state.bx > FOOTBALL_CANVAS_W - 22) {
    state.bx = FOOTBALL_CANVAS_W - 22;
    state.bvx = -Math.abs(state.bvx) * 0.82;
  }

  // 7. Player Power Kick (full 360° directional) OR Soft Directional Dribble
  if (input.triggerKick) {
    state.pSwing = 0.24;
  }

  const pBallDx = state.bx - state.px;
  const pBallDy = state.by - state.py;
  const pBallDist = Math.hypot(pBallDx, pBallDy);
  const touchDist = FOOTBALL_PLAYER_RADIUS + FOOTBALL_BALL_RADIUS; // 23px
  const kickReach = 38;

  if ((input.triggerKick || state.pSwing > 0.12) && pBallDist <= kickReach && state.playerKickCd <= 0) {
    const kick = computePlayerKickVelocity(state, input, 365);
    state.bvx = kick.vx;
    state.bvy = kick.vy;
    state.pFaceX = kick.dirX;
    state.pFaceY = kick.dirY;
    state.playerKickCd = 0.22;
    state.hitFlash = 0.14;
    playerKicked = true;
  } else if (pBallDist < touchDist && state.playerKickCd <= 0.1) {
    // Push ball cleanly outside player circle so it never sticks inside
    const contact = normalize(pBallDx, pBallDy, state.pFaceX, state.pFaceY);
    state.bx = clamp(state.px + contact.x * (touchDist + 1), 18, FOOTBALL_CANVAS_W - 18);
    state.by = clamp(state.py + contact.y * (touchDist + 1), 22, FOOTBALL_CANVAS_H - 22);

    if (moveLen > 0) {
      const steer = { x: input.moveX / moveLen, y: input.moveY / moveLen };
      const dribbleDir = normalize(
        steer.x * 0.78 + contact.x * 0.22,
        steer.y * 0.78 + contact.y * 0.22,
        steer.x,
        steer.y
      );
      const dribbleSpeed = 215;
      state.bvx = dribbleDir.x * dribbleSpeed;
      state.bvy = dribbleDir.y * dribbleSpeed;
    } else {
      // Gentle deflection along exact contact normal
      const bounceSpeed = Math.max(95, Math.hypot(state.bvx, state.bvy) * 0.65);
      state.bvx = contact.x * bounceSpeed;
      state.bvy = contact.y * bounceSpeed;
    }
    state.hitFlash = 0.08;
  }

  // 8. Rival Ball Interaction: Diagonal Flanking Dribble vs Angled Corner Shot
  const rBallDx = state.bx - state.rx;
  const rBallDy = state.by - state.ry;
  const rBallDist = Math.hypot(rBallDx, rBallDy);
  if (rBallDist < touchDist + 2 && state.rivalKickCd <= 0) {
    const rContact = normalize(rBallDx, rBallDy, -1, state.aiFlankSign * 0.35);
    state.bx = clamp(state.rx + rContact.x * (touchDist + 1), 18, FOOTBALL_CANVAS_W - 18);
    state.by = clamp(state.ry + rContact.y * (touchDist + 1), 22, FOOTBALL_CANVAS_H - 22);

    const playerAheadBlocking =
      state.px < state.bx &&
      state.bx - state.px < 105 &&
      Math.abs(state.py - state.by) < 34;

    const inShootZone = state.bx < 205 && (!playerAheadBlocking || state.bx < 155);

    if (inShootZone) {
      // Aim into the open top or bottom corner opposite the player's vertical position
      const openCornerY = state.py <= 150 ? FOOTBALL_GOAL_BOTTOM - 16 : FOOTBALL_GOAL_TOP + 16;
      const aimY = 150 + (openCornerY - 150) * Math.max(0.45, prof.rivalAimPrecision);
      const shotDir = normalize(8 - state.bx, aimY - state.by, -1, 0);
      state.bvx = shotDir.x * prof.rivalReturnSpeed;
      state.bvy = shotDir.y * prof.rivalReturnSpeed;
      state.rFaceX = shotDir.x;
      state.rFaceY = shotDir.y;
      state.rSwing = 0.22;
      state.rivalKickCd = 0.34;
      rivalKicked = true;
    } else {
      // Diagonal wing dribble cut around the player (never straight horizontal rail!)
      const cutSign: 1 | -1 =
        state.by < 60
          ? 1
          : state.by > FOOTBALL_CANVAS_H - 60
          ? -1
          : state.py <= state.ry
          ? 1
          : -1;
      state.aiFlankSign = cutSign;
      const cutDir = normalize(-0.76, cutSign * 0.65, -0.8, cutSign * 0.6);
      const cutSpeed = Math.min(220, prof.aiSpeed * 1.28);
      state.bvx = cutDir.x * cutSpeed;
      state.bvy = cutDir.y * cutSpeed;
      state.rFaceX = cutDir.x;
      state.rFaceY = cutDir.y;
      state.rivalKickCd = 0.22;
      rivalKicked = true;
    }
  }

  // 9A. Player-Side Goalkeeper Save (parries incoming shots forward away from center)
  const distPlayerGk = Math.hypot(state.bx - state.playerGkX, state.by - state.playerGkY);
  if (distPlayerGk < FOOTBALL_GK_RADIUS + FOOTBALL_BALL_RADIUS && state.bvx < 0) {
    const parrySign = state.by >= state.playerGkY ? 1 : -1;
    const parryDir = normalize(0.84, parrySign * 0.54, 1, 0);
    const parrySpeed = Math.max(205, prof.rivalReturnSpeed * 0.84);
    state.bvx = parryDir.x * parrySpeed;
    state.bvy = parryDir.y * parrySpeed;
    state.bx = state.playerGkX + (FOOTBALL_GK_RADIUS + FOOTBALL_BALL_RADIUS + 1);
    state.hitFlash = 0.12;
  }

  // 9B. Rival Goalkeeper Save (parries diagonally away from center)
  if (prof.rivalHasGoalkeeper) {
    const distGk = Math.hypot(state.bx - state.gkX, state.by - state.gkY);
    if (distGk < FOOTBALL_GK_RADIUS + FOOTBALL_BALL_RADIUS && state.bvx > 0) {
      const parrySign = state.by >= state.gkY ? 1 : -1;
      const parryDir = normalize(-0.82, parrySign * 0.57, -1, 0);
      const parrySpeed = Math.max(210, prof.rivalReturnSpeed * 0.85);
      state.bvx = parryDir.x * parrySpeed;
      state.bvy = parryDir.y * parrySpeed;
      state.bx = state.gkX - (FOOTBALL_GK_RADIUS + FOOTBALL_BALL_RADIUS + 1);
      state.hitFlash = 0.12;
    }
  }

  // 10. Goal Checks
  const postInGoalBand = state.by >= FOOTBALL_GOAL_TOP && state.by <= FOOTBALL_GOAL_BOTTOM;
  if (state.bx >= FOOTBALL_CANVAS_W - 14 && postInGoalBand) {
    return { scoredBy: 'you', playerKicked, rivalKicked };
  }
  if (state.bx <= 14 && postInGoalBand) {
    return { scoredBy: 'rival', playerKicked, rivalKicked };
  }

  return { scoredBy: null, playerKicked, rivalKicked };
}

/* ---------------- PENALTY SHOOTOUT PURE SIMULATION ENGINE ---------------- */

export type PenaltyTurn = 'player_shoot' | 'player_keep';
export type PenaltySubPhase = 'aiming' | 'flight' | 'result';
export type PenaltyLane = 'left' | 'center' | 'right';

export const PENALTY_GOAL_LEFT = 72;
export const PENALTY_GOAL_RIGHT = 348;
export const PENALTY_GOAL_TOP = 54;
export const PENALTY_GOAL_BOTTOM = 160;
export const PENALTY_SPOT_X = 210;
export const PENALTY_SPOT_Y = 252;
export const PENALTY_REGULATION_KICKS = 5;

export const PENALTY_LANE_X: Record<PenaltyLane, number> = {
  left: 118,
  center: 210,
  right: 302,
};

export interface PenaltyInput {
  moveX: number; // -1 left, 0 neutral, 1 right
  moveY: number; // -1 up/center, 0 neutral, 1 down
  triggerAction: boolean;
  clickTarget?: { x: number; y: number } | null;
}

export interface PenaltyShootoutState {
  turn: PenaltyTurn;
  subPhase: PenaltySubPhase;
  youScore: number;
  rivalScore: number;
  youKicks: number;
  rivalKicks: number;
  youHistory: boolean[];
  rivalHistory: boolean[];
  // Aiming / windup state
  aimX: number;
  aimY: number;
  aimDir: 1 | -1;
  playerSelectedLane: PenaltyLane | null;
  keeperX: number;
  keeperDiveTargetX: number;
  keeperDiveAngle: number; // radians for diving tilt
  // Rival shooter windup (when turn === 'player_keep')
  windupTimer: number;
  windupDuration: number;
  rivalIntendedLane: PenaltyLane;
  rivalTargetX: number;
  rivalTargetY: number;
  // Ball flight
  ballX: number;
  ballY: number;
  ballStartX: number;
  ballStartY: number;
  ballTargetX: number;
  ballTargetY: number;
  flightProgress: number; // 0..1
  shotSaved: boolean;
  // Result pause
  resultTimer: number;
  lastOutcome: 'goal' | 'saved' | null;
  winner: 'you' | 'rival' | null;
}

export function laneFromGoalX(x: number): PenaltyLane {
  if (x < 164) return 'left';
  if (x > 256) return 'right';
  return 'center';
}

export function evaluatePenaltyWinner(
  youScore: number,
  rivalScore: number,
  youKicks: number,
  rivalKicks: number
): 'you' | 'rival' | null {
  if (youKicks <= PENALTY_REGULATION_KICKS && rivalKicks <= PENALTY_REGULATION_KICKS) {
    const youRemaining = PENALTY_REGULATION_KICKS - youKicks;
    const rivalRemaining = PENALTY_REGULATION_KICKS - rivalKicks;
    if (youScore > rivalScore + rivalRemaining) return 'you';
    if (rivalScore > youScore + youRemaining) return 'rival';
    if (youKicks === PENALTY_REGULATION_KICKS && rivalKicks === PENALTY_REGULATION_KICKS) {
      if (youScore > rivalScore) return 'you';
      if (rivalScore > youScore) return 'rival';
    }
    return null;
  }
  // Sudden death (both sides must have taken an equal number of kicks)
  if (youKicks === rivalKicks && youScore !== rivalScore) {
    return youScore > rivalScore ? 'you' : 'rival';
  }
  return null;
}

function pickRandomLane(rng: () => number): PenaltyLane {
  const r = rng();
  if (r < 0.36) return 'left';
  if (r < 0.72) return 'right';
  return 'center';
}

function setupPenaltyTurn(
  state: PenaltyShootoutState,
  nextTurn: PenaltyTurn,
  difficulty: number,
  rng: () => number
): void {
  state.turn = nextTurn;
  state.subPhase = 'aiming';
  state.aimX = PENALTY_SPOT_X;
  state.aimY = 104;
  state.aimDir = rng() < 0.5 ? 1 : -1;
  state.playerSelectedLane = null;
  state.keeperX = PENALTY_SPOT_X;
  state.keeperDiveTargetX = PENALTY_SPOT_X;
  state.keeperDiveAngle = 0;
  state.ballX = PENALTY_SPOT_X;
  state.ballY = PENALTY_SPOT_Y;
  state.ballStartX = PENALTY_SPOT_X;
  state.ballStartY = PENALTY_SPOT_Y;
  state.ballTargetX = PENALTY_SPOT_X;
  state.ballTargetY = 104;
  state.flightProgress = 0;
  state.shotSaved = false;
  state.resultTimer = 0;
  state.lastOutcome = null;

  const rivalLane = pickRandomLane(rng);
  state.rivalIntendedLane = rivalLane;
  const jitterX = (rng() - 0.5) * 26;
  state.rivalTargetX = clamp(
    PENALTY_LANE_X[rivalLane] + jitterX,
    PENALTY_GOAL_LEFT + 22,
    PENALTY_GOAL_RIGHT - 22
  );
  state.rivalTargetY = 76 + rng() * 56;
  state.windupDuration = Math.max(0.95, 1.48 - (difficulty - 1) * 0.14);
  state.windupTimer = 0;
}

export function createInitialPenaltyState(
  difficulty = 1,
  rng: () => number = Math.random
): PenaltyShootoutState {
  const state: PenaltyShootoutState = {
    turn: 'player_shoot',
    subPhase: 'aiming',
    youScore: 0,
    rivalScore: 0,
    youKicks: 0,
    rivalKicks: 0,
    youHistory: [],
    rivalHistory: [],
    aimX: PENALTY_SPOT_X,
    aimY: 104,
    aimDir: 1,
    playerSelectedLane: null,
    keeperX: PENALTY_SPOT_X,
    keeperDiveTargetX: PENALTY_SPOT_X,
    keeperDiveAngle: 0,
    windupTimer: 0,
    windupDuration: 1.45,
    rivalIntendedLane: 'left',
    rivalTargetX: PENALTY_LANE_X.left,
    rivalTargetY: 96,
    ballX: PENALTY_SPOT_X,
    ballY: PENALTY_SPOT_Y,
    ballStartX: PENALTY_SPOT_X,
    ballStartY: PENALTY_SPOT_Y,
    ballTargetX: PENALTY_SPOT_X,
    ballTargetY: 104,
    flightProgress: 0,
    shotSaved: false,
    resultTimer: 0,
    lastOutcome: null,
    winner: null,
  };
  setupPenaltyTurn(state, 'player_shoot', difficulty, rng);
  return state;
}

export function stepPenaltySimulation(
  state: PenaltyShootoutState,
  input: PenaltyInput,
  difficulty: number,
  dt: number,
  rng: () => number = Math.random
): PenaltyShootoutState {
  if (state.winner) return state;
  const safeDt = Math.max(0, Math.min(dt, 0.05));

  if (state.subPhase === 'aiming') {
    if (state.turn === 'player_shoot') {
      // Auto-sweep reticle gently unless player actively steers with Left/Right/Up/Down
      const sweepSpeed = 145 + (difficulty - 1) * 24;
      if (input.moveX !== 0) {
        state.aimX = clamp(
          state.aimX + input.moveX * 225 * safeDt,
          PENALTY_GOAL_LEFT + 18,
          PENALTY_GOAL_RIGHT - 18
        );
      } else {
        state.aimX += state.aimDir * sweepSpeed * safeDt;
        if (state.aimX >= PENALTY_GOAL_RIGHT - 18) {
          state.aimX = PENALTY_GOAL_RIGHT - 18;
          state.aimDir = -1;
        } else if (state.aimX <= PENALTY_GOAL_LEFT + 18) {
          state.aimX = PENALTY_GOAL_LEFT + 18;
          state.aimDir = 1;
        }
      }
      if (input.moveY !== 0) {
        state.aimY = clamp(
          state.aimY + input.moveY * 145 * safeDt,
          PENALTY_GOAL_TOP + 16,
          PENALTY_GOAL_BOTTOM - 16
        );
      }

      // Click directly on goal sets target & fires immediately; or press SHOOT/Space
      const clickedGoal = input.clickTarget
        ? {
            x: clamp(input.clickTarget.x, PENALTY_GOAL_LEFT + 18, PENALTY_GOAL_RIGHT - 18),
            y: clamp(input.clickTarget.y, PENALTY_GOAL_TOP + 16, PENALTY_GOAL_BOTTOM - 16),
          }
        : null;

      if (clickedGoal || input.triggerAction) {
        const targetX = clickedGoal ? clickedGoal.x : state.aimX;
        const targetY = clickedGoal ? clickedGoal.y : state.aimY;
        state.aimX = targetX;
        state.aimY = targetY;
        state.ballStartX = PENALTY_SPOT_X;
        state.ballStartY = PENALTY_SPOT_Y;
        state.ballTargetX = targetX;
        state.ballTargetY = targetY;
        state.flightProgress = 0;

        // Rival GK predicts lane based on league difficulty (22% Tier 1 -> 44% Tier 4)
        const shotLane = laneFromGoalX(targetX);
        const readChance = clamp(0.22 + (difficulty - 1) * 0.075, 0.2, 0.45);
        let diveLane: PenaltyLane;
        if (rng() < readChance) {
          diveLane = shotLane;
        } else {
          const otherLanes = (['left', 'center', 'right'] as PenaltyLane[]).filter(
            (ln) => ln !== shotLane
          );
          diveLane = otherLanes[rng() < 0.5 ? 0 : 1];
        }
        state.keeperDiveTargetX = PENALTY_LANE_X[diveLane];
        const saveReach = 40 + (difficulty - 1) * 3;
        state.shotSaved = Math.abs(state.keeperDiveTargetX - targetX) <= saveReach;
        state.subPhase = 'flight';
      }
    } else {
      // YOU ARE THE GOALKEEPER: choose dive lane (Left / Center / Right) via arrows/D-Pad or clicking goal
      if (input.clickTarget) {
        state.playerSelectedLane = laneFromGoalX(input.clickTarget.x);
      } else if (input.moveX < 0) {
        state.playerSelectedLane = 'left';
      } else if (input.moveX > 0) {
        state.playerSelectedLane = 'right';
      } else if (input.moveY < 0 || input.triggerAction) {
        state.playerSelectedLane = 'center';
      }

      // Gently shift keeper preview toward selected lane
      const previewX = state.playerSelectedLane
        ? PENALTY_SPOT_X + (PENALTY_LANE_X[state.playerSelectedLane] - PENALTY_SPOT_X) * 0.24
        : PENALTY_SPOT_X;
      state.keeperX += (previewX - state.keeperX) * Math.min(1, safeDt * 10);

      state.windupTimer += safeDt;
      if (state.windupTimer >= state.windupDuration) {
        const chosenLane: PenaltyLane = state.playerSelectedLane ?? 'center';
        state.keeperDiveTargetX = PENALTY_LANE_X[chosenLane];
        state.ballStartX = PENALTY_SPOT_X;
        state.ballStartY = PENALTY_SPOT_Y;
        state.ballTargetX = state.rivalTargetX;
        state.ballTargetY = state.rivalTargetY;
        state.flightProgress = 0;

        // Player goalkeeper saves if diving into the right zone (generous 48px reach in Tier 1 -> 40px Tier 4)
        const playerSaveReach = Math.max(38, 48 - (difficulty - 1) * 3);
        state.shotSaved = Math.abs(state.keeperDiveTargetX - state.rivalTargetX) <= playerSaveReach;
        state.subPhase = 'flight';
      }
    }
    return state;
  }

  if (state.subPhase === 'flight') {
    // Allow last-split-second player goalkeeper dive reaction during early flight!
    if (state.turn === 'player_keep' && state.flightProgress < 0.45) {
      let updatedLane: PenaltyLane | null = null;
      if (input.clickTarget) {
        updatedLane = laneFromGoalX(input.clickTarget.x);
      } else if (input.moveX < 0) {
        updatedLane = 'left';
      } else if (input.moveX > 0) {
        updatedLane = 'right';
      } else if (input.moveY < 0) {
        updatedLane = 'center';
      }
      if (updatedLane) {
        state.playerSelectedLane = updatedLane;
        state.keeperDiveTargetX = PENALTY_LANE_X[updatedLane];
        const playerSaveReach = Math.max(38, 48 - (difficulty - 1) * 3);
        state.shotSaved = Math.abs(state.keeperDiveTargetX - state.rivalTargetX) <= playerSaveReach;
      }
    }

    const flightSpeed = state.turn === 'player_keep' ? 2.15 + (difficulty - 1) * 0.18 : 2.35;
    state.flightProgress = Math.min(1, state.flightProgress + safeDt * flightSpeed);
    const p = state.flightProgress;
    // Slight realistic arc on the ball flight
    const arcLift = Math.sin(p * Math.PI) * 18;
    state.ballX = state.ballStartX + (state.ballTargetX - state.ballStartX) * p;
    state.ballY = state.ballStartY + (state.ballTargetY - state.ballStartY) * p - arcLift;

    // Animate goalkeeper diving across the goal line
    const diveEase = 1 - Math.pow(1 - p, 2);
    state.keeperX = PENALTY_SPOT_X + (state.keeperDiveTargetX - PENALTY_SPOT_X) * diveEase;
    const diveDelta = state.keeperDiveTargetX - PENALTY_SPOT_X;
    state.keeperDiveAngle =
      Math.abs(diveDelta) > 20 ? Math.sign(diveDelta) * 0.85 * diveEase : 0;

    if (state.flightProgress >= 1) {
      const scored = !state.shotSaved;
      state.lastOutcome = scored ? 'goal' : 'saved';
      if (state.turn === 'player_shoot') {
        state.youKicks += 1;
        state.youHistory.push(scored);
        if (scored) state.youScore += 1;
      } else {
        state.rivalKicks += 1;
        state.rivalHistory.push(scored);
        if (scored) state.rivalScore += 1;
      }
      if (state.shotSaved) {
        // Deflect ball outward visually on save
        const deflectSign = state.ballTargetX >= PENALTY_SPOT_X ? 1 : -1;
        state.ballX += deflectSign * 22;
        state.ballY += 18;
      }
      state.subPhase = 'result';
      state.resultTimer = 1.05;
    }
    return state;
  }

  // Sub-phase: result beat before advancing turn or finishing shootout
  state.resultTimer -= safeDt;
  if (state.resultTimer <= 0) {
    const decided = evaluatePenaltyWinner(
      state.youScore,
      state.rivalScore,
      state.youKicks,
      state.rivalKicks
    );
    if (decided) {
      state.winner = decided;
      return state;
    }
    const nextTurn: PenaltyTurn = state.turn === 'player_shoot' ? 'player_keep' : 'player_shoot';
    setupPenaltyTurn(state, nextTurn, difficulty, rng);
  }
  return state;
}

