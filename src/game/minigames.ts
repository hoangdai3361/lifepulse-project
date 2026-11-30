import { CONTRADICTION_CASES, DIPLOMACY_CARDS, type ContradictionCase } from '../data/expansionData';
import type { ActiveMinigameRequest, EscapeSecurityTier, LifeState } from '../types';

// ==================== 1. TURN-BASED TACTICAL STEALTH ESCAPE GRID (7x7) ====================

export interface GridCoord {
  r: number;
  c: number;
}

export type EscapeDirection = 'up' | 'down' | 'left' | 'right';
export type EscapeGuardKind = 'guard' | 'fast_guard' | 'camera' | 'drone';

export interface EscapeGuard {
  id: string;
  kind: EscapeGuardKind;
  pos: GridCoord;
  facing: EscapeDirection;
  nextMoveDir: EscapeDirection;
  visionRange: number;
  speed: number;
  path: GridCoord[];
  pathIndex: number;
  rotateDirs?: EscapeDirection[];
  rotateIndex?: number;
  alerted: boolean;
}

export interface EscapeLayoutSpec {
  id: string;
  tier: EscapeSecurityTier;
  mode: 'prison' | 'containment';
  name: { en: string; vi: string };
  maxTurns: number;
  playerStart: GridCoord;
  exit: GridCoord;
  keycard: GridCoord | null;
  walls: GridCoord[];
  guards: Array<{
    id: string;
    kind: EscapeGuardKind;
    visionRange: number;
    speed: number;
    path: GridCoord[];
    initialFacing: EscapeDirection;
    rotateDirs?: EscapeDirection[];
  }>;
}

export interface EscapeGridState {
  layoutId: string;
  tier: EscapeSecurityTier;
  mode: 'prison' | 'containment';
  layoutName: { en: string; vi: string };
  size: number;
  player: GridCoord;
  exit: GridCoord;
  keycard: GridCoord | null;
  hasKeycard: boolean;
  walls: GridCoord[];
  guards: EscapeGuard[];
  turnsLeft: number;
  maxTurns: number;
  status: 'playing' | 'escaped' | 'caught';
  caughtReason?: 'spotted' | 'timeout';
}

function dirBetween(from: GridCoord, to: GridCoord, fallback: EscapeDirection): EscapeDirection {
  const dr = to.r - from.r;
  const dc = to.c - from.c;
  if (Math.abs(dr) >= Math.abs(dc)) {
    if (dr < 0) return 'up';
    if (dr > 0) return 'down';
  }
  if (dc < 0) return 'left';
  if (dc > 0) return 'right';
  return fallback;
}

function dirDelta(dir: EscapeDirection): GridCoord {
  switch (dir) {
    case 'up':
      return { r: -1, c: 0 };
    case 'down':
      return { r: 1, c: 0 };
    case 'left':
      return { r: 0, c: -1 };
    case 'right':
      return { r: 0, c: 1 };
  }
}

export const ESCAPE_LAYOUTS: EscapeLayoutSpec[] = [
  // ---- TIER 1: MINIMUM SECURITY (Open corridors, 1 patrol guard, direct exit) ----
  {
    id: 'min_1',
    tier: 'minimum',
    mode: 'prison',
    name: { en: 'Cellblock Corridor', vi: 'Hành Lang Khu A' },
    maxTurns: 18,
    playerStart: { r: 5, c: 0 },
    exit: { r: 0, c: 6 },
    keycard: null,
    walls: [
      { r: 1, c: 2 },
      { r: 2, c: 2 },
      { r: 2, c: 4 },
      { r: 4, c: 2 },
      { r: 4, c: 4 },
      { r: 5, c: 4 },
    ],
    guards: [
      {
        id: 'g1',
        kind: 'guard',
        visionRange: 2,
        speed: 1,
        initialFacing: 'right',
        path: [
          { r: 1, c: 3 },
          { r: 1, c: 4 },
          { r: 1, c: 5 },
          { r: 2, c: 5 },
          { r: 3, c: 5 },
          { r: 3, c: 4 },
          { r: 3, c: 3 },
          { r: 2, c: 3 },
        ],
      },
    ],
  },
  {
    id: 'min_2',
    tier: 'minimum',
    mode: 'prison',
    name: { en: 'Laundry Hall', vi: 'Nhà Giặt Trại Giam' },
    maxTurns: 18,
    playerStart: { r: 6, c: 1 },
    exit: { r: 0, c: 5 },
    keycard: null,
    walls: [
      { r: 1, c: 1 },
      { r: 1, c: 2 },
      { r: 3, c: 1 },
      { r: 3, c: 4 },
      { r: 3, c: 5 },
      { r: 5, c: 3 },
    ],
    guards: [
      {
        id: 'g1',
        kind: 'guard',
        visionRange: 2,
        speed: 1,
        initialFacing: 'right',
        path: [
          { r: 2, c: 2 },
          { r: 2, c: 3 },
          { r: 2, c: 4 },
          { r: 2, c: 5 },
          { r: 2, c: 4 },
          { r: 2, c: 3 },
        ],
      },
    ],
  },

  // ---- TIER 2: MEDIUM SECURITY (2 patrol guards, L-shaped cover walls, 1 Gold Keycard) ----
  {
    id: 'med_1',
    tier: 'medium',
    mode: 'prison',
    name: { en: 'East Wing Annex', vi: 'Phân Khu Cánh Đông' },
    maxTurns: 22,
    playerStart: { r: 6, c: 0 },
    keycard: { r: 1, c: 1 },
    exit: { r: 0, c: 6 },
    walls: [
      { r: 2, c: 1 },
      { r: 2, c: 2 },
      { r: 3, c: 1 },
      { r: 3, c: 4 },
      { r: 4, c: 4 },
      { r: 4, c: 3 },
      { r: 5, c: 1 },
      { r: 1, c: 5 },
    ],
    guards: [
      {
        id: 'g1',
        kind: 'guard',
        visionRange: 2,
        speed: 1,
        initialFacing: 'right',
        path: [
          { r: 0, c: 2 },
          { r: 0, c: 3 },
          { r: 1, c: 3 },
          { r: 2, c: 3 },
          { r: 1, c: 3 },
          { r: 0, c: 3 },
        ],
      },
      {
        id: 'g2',
        kind: 'guard',
        visionRange: 2,
        speed: 1,
        initialFacing: 'up',
        path: [
          { r: 5, c: 5 },
          { r: 4, c: 5 },
          { r: 3, c: 5 },
          { r: 2, c: 5 },
          { r: 3, c: 5 },
          { r: 4, c: 5 },
        ],
      },
    ],
  },
  {
    id: 'med_2',
    tier: 'medium',
    mode: 'prison',
    name: { en: 'Armory Courtyard', vi: 'Sân Kho Vũ Khí' },
    maxTurns: 22,
    playerStart: { r: 6, c: 3 },
    keycard: { r: 2, c: 6 },
    exit: { r: 0, c: 0 },
    walls: [
      { r: 4, c: 2 },
      { r: 4, c: 3 },
      { r: 5, c: 2 },
      { r: 1, c: 3 },
      { r: 2, c: 3 },
      { r: 2, c: 4 },
      { r: 3, c: 0 },
      { r: 1, c: 5 },
    ],
    guards: [
      {
        id: 'g1',
        kind: 'guard',
        visionRange: 2,
        speed: 1,
        initialFacing: 'right',
        path: [
          { r: 3, c: 1 },
          { r: 3, c: 2 },
          { r: 3, c: 3 },
          { r: 3, c: 4 },
          { r: 3, c: 3 },
          { r: 3, c: 2 },
        ],
      },
      {
        id: 'g2',
        kind: 'guard',
        visionRange: 2,
        speed: 1,
        initialFacing: 'down',
        path: [
          { r: 0, c: 2 },
          { r: 1, c: 2 },
          { r: 2, c: 2 },
          { r: 1, c: 2 },
        ],
      },
    ],
  },

  // ---- TIER 3: MAXIMUM SECURITY (2 fast guards + 1 rotating camera, keycard + chokepoints) ----
  {
    id: 'max_1',
    tier: 'maximum',
    mode: 'prison',
    name: { en: 'Panopticon Core', vi: 'Tháp Canh Trung Tâm' },
    maxTurns: 26,
    playerStart: { r: 6, c: 0 },
    keycard: { r: 0, c: 1 },
    exit: { r: 6, c: 6 },
    walls: [
      { r: 1, c: 0 },
      { r: 1, c: 2 },
      { r: 2, c: 2 },
      { r: 2, c: 4 },
      { r: 4, c: 1 },
      { r: 4, c: 2 },
      { r: 4, c: 4 },
      { r: 5, c: 4 },
    ],
    guards: [
      {
        id: 'g1',
        kind: 'fast_guard',
        visionRange: 2,
        speed: 2,
        initialFacing: 'right',
        path: [
          { r: 3, c: 0 },
          { r: 3, c: 1 },
          { r: 3, c: 2 },
          { r: 3, c: 3 },
          { r: 3, c: 4 },
          { r: 3, c: 5 },
          { r: 3, c: 6 },
          { r: 3, c: 5 },
          { r: 3, c: 4 },
          { r: 3, c: 3 },
          { r: 3, c: 2 },
          { r: 3, c: 1 },
        ],
      },
      {
        id: 'g2',
        kind: 'fast_guard',
        visionRange: 2,
        speed: 2,
        initialFacing: 'down',
        path: [
          { r: 1, c: 5 },
          { r: 2, c: 5 },
          { r: 3, c: 5 },
          { r: 4, c: 5 },
          { r: 5, c: 5 },
          { r: 4, c: 5 },
          { r: 3, c: 5 },
          { r: 2, c: 5 },
        ],
      },
      {
        id: 'c1',
        kind: 'camera',
        visionRange: 2,
        speed: 0,
        initialFacing: 'down',
        path: [{ r: 1, c: 3 }],
        rotateDirs: ['down', 'left', 'up', 'right'],
      },
    ],
  },
  {
    id: 'max_2',
    tier: 'maximum',
    mode: 'prison',
    name: { en: 'Supermax Solitary', vi: 'Khu Biệt Giam Tối Đa' },
    maxTurns: 26,
    playerStart: { r: 6, c: 6 },
    keycard: { r: 5, c: 0 },
    exit: { r: 0, c: 3 },
    walls: [
      { r: 1, c: 2 },
      { r: 1, c: 4 },
      { r: 2, c: 2 },
      { r: 4, c: 1 },
      { r: 4, c: 3 },
      { r: 4, c: 5 },
      { r: 5, c: 3 },
    ],
    guards: [
      {
        id: 'g1',
        kind: 'fast_guard',
        visionRange: 2,
        speed: 2,
        initialFacing: 'right',
        path: [
          { r: 2, c: 0 },
          { r: 2, c: 1 },
          { r: 3, c: 1 },
          { r: 3, c: 2 },
          { r: 3, c: 3 },
          { r: 3, c: 4 },
          { r: 3, c: 5 },
          { r: 2, c: 5 },
          { r: 3, c: 5 },
          { r: 3, c: 4 },
          { r: 3, c: 3 },
          { r: 3, c: 2 },
          { r: 3, c: 1 },
          { r: 2, c: 1 },
        ],
      },
      {
        id: 'g2',
        kind: 'fast_guard',
        visionRange: 2,
        speed: 2,
        initialFacing: 'left',
        path: [
          { r: 5, c: 5 },
          { r: 5, c: 4 },
          { r: 6, c: 4 },
          { r: 6, c: 3 },
          { r: 6, c: 2 },
          { r: 6, c: 1 },
          { r: 6, c: 2 },
          { r: 6, c: 3 },
          { r: 6, c: 4 },
          { r: 5, c: 4 },
        ],
      },
      {
        id: 'c1',
        kind: 'camera',
        visionRange: 2,
        speed: 0,
        initialFacing: 'left',
        path: [{ r: 1, c: 3 }],
        rotateDirs: ['left', 'down', 'right', 'up'],
      },
    ],
  },

  // ---- TIER 4: MUTANT CONTAINMENT LAB (2 AI Hunter Drones + laser barriers, keycard override) ----
  {
    id: 'mut_1',
    tier: 'containment',
    mode: 'containment',
    name: { en: 'Cryo-Sector Vault', vi: 'Hầm Đông Lạnh Tối Mật' },
    maxTurns: 28,
    playerStart: { r: 6, c: 3 },
    keycard: { r: 1, c: 0 },
    exit: { r: 0, c: 6 },
    walls: [
      { r: 1, c: 2 },
      { r: 2, c: 2 },
      { r: 2, c: 4 },
      { r: 4, c: 1 },
      { r: 4, c: 2 },
      { r: 4, c: 4 },
      { r: 5, c: 5 },
    ],
    guards: [
      {
        id: 'd1',
        kind: 'drone',
        visionRange: 3,
        speed: 2,
        initialFacing: 'down',
        path: [
          { r: 0, c: 3 },
          { r: 1, c: 3 },
          { r: 1, c: 4 },
          { r: 1, c: 5 },
          { r: 2, c: 5 },
          { r: 1, c: 5 },
          { r: 1, c: 4 },
          { r: 1, c: 3 },
        ],
      },
      {
        id: 'd2',
        kind: 'drone',
        visionRange: 3,
        speed: 2,
        initialFacing: 'right',
        path: [
          { r: 3, c: 1 },
          { r: 3, c: 2 },
          { r: 3, c: 3 },
          { r: 3, c: 4 },
          { r: 3, c: 5 },
          { r: 3, c: 4 },
          { r: 3, c: 3 },
          { r: 3, c: 2 },
        ],
      },
    ],
  },
  {
    id: 'mut_2',
    tier: 'containment',
    mode: 'containment',
    name: { en: 'Obsidian Laser Matrix', vi: 'Ma Trận Laser Hắc Ám' },
    maxTurns: 28,
    playerStart: { r: 6, c: 0 },
    keycard: { r: 3, c: 6 },
    exit: { r: 0, c: 0 },
    walls: [
      { r: 1, c: 1 },
      { r: 1, c: 3 },
      { r: 2, c: 5 },
      { r: 3, c: 2 },
      { r: 4, c: 4 },
      { r: 5, c: 1 },
      { r: 5, c: 3 },
    ],
    guards: [
      {
        id: 'd1',
        kind: 'drone',
        visionRange: 3,
        speed: 2,
        initialFacing: 'right',
        path: [
          { r: 2, c: 1 },
          { r: 2, c: 2 },
          { r: 2, c: 3 },
          { r: 2, c: 4 },
          { r: 1, c: 4 },
          { r: 0, c: 4 },
          { r: 1, c: 4 },
          { r: 2, c: 4 },
          { r: 2, c: 3 },
          { r: 2, c: 2 },
        ],
      },
      {
        id: 'd2',
        kind: 'drone',
        visionRange: 3,
        speed: 2,
        initialFacing: 'right',
        path: [
          { r: 4, c: 0 },
          { r: 4, c: 1 },
          { r: 4, c: 2 },
          { r: 4, c: 3 },
          { r: 4, c: 2 },
          { r: 4, c: 1 },
        ],
      },
    ],
  },
];

export function determineEscapeTier(
  life: Pick<LifeState, 'criminalRecord' | 'prisonYearsLeft'>,
  mode: 'prison' | 'containment'
): EscapeSecurityTier {
  if (mode === 'containment') return 'containment';
  if (life.criminalRecord === 'violent' || life.prisonYearsLeft >= 10) {
    return 'maximum';
  }
  if (life.prisonYearsLeft >= 4) {
    return 'medium';
  }
  return 'minimum';
}

export function createEscapeGrid(
  mode: 'prison' | 'containment',
  options?: {
    tier?: EscapeSecurityTier;
    layoutId?: string;
    rng?: () => number;
  }
): EscapeGridState {
  const targetTier: EscapeSecurityTier =
    options?.tier ?? (mode === 'containment' ? 'containment' : 'minimum');

  let spec: EscapeLayoutSpec | undefined;
  if (options?.layoutId) {
    spec = ESCAPE_LAYOUTS.find((l) => l.id === options.layoutId);
  }
  if (!spec) {
    const candidates = ESCAPE_LAYOUTS.filter((l) => l.tier === targetTier);
    const pool = candidates.length > 0 ? candidates : ESCAPE_LAYOUTS;
    const idx = options?.rng ? Math.floor(options.rng() * pool.length) % pool.length : 0;
    spec = pool[idx];
  }

  const guards: EscapeGuard[] = spec.guards.map((g) => {
    const pos = g.path[0];
    const nextPathPos = g.path.length > 1 ? g.path[1] : pos;
    const nextMoveDir =
      g.kind === 'camera' && g.rotateDirs && g.rotateDirs.length > 0
        ? g.rotateDirs[1 % g.rotateDirs.length]
        : dirBetween(pos, nextPathPos, g.initialFacing);
    return {
      id: g.id,
      kind: g.kind,
      pos: { ...pos },
      facing: g.initialFacing,
      nextMoveDir,
      visionRange: g.visionRange,
      speed: g.speed,
      path: g.path.map((p) => ({ ...p })),
      pathIndex: 0,
      rotateDirs: g.rotateDirs ? [...g.rotateDirs] : undefined,
      rotateIndex: 0,
      alerted: false,
    };
  });

  return {
    layoutId: spec.id,
    tier: spec.tier,
    mode: spec.mode,
    layoutName: spec.name,
    size: 7,
    player: { ...spec.playerStart },
    exit: { ...spec.exit },
    keycard: spec.keycard ? { ...spec.keycard } : null,
    hasKeycard: spec.keycard === null,
    walls: spec.walls.map((w) => ({ ...w })),
    guards,
    turnsLeft: spec.maxTurns,
    maxTurns: spec.maxTurns,
    status: 'playing',
  };
}

export function isWall(state: Pick<EscapeGridState, 'walls'>, r: number, c: number): boolean {
  return state.walls.some((w) => w.r === r && w.c === c);
}

export function getGuardVisionTiles(
  state: Pick<EscapeGridState, 'size' | 'walls'>,
  guard: Pick<EscapeGuard, 'pos' | 'facing' | 'visionRange'>
): GridCoord[] {
  const tiles: GridCoord[] = [];
  const { r: dr, c: dc } = dirDelta(guard.facing);
  for (let step = 1; step <= guard.visionRange; step++) {
    const nr = guard.pos.r + dr * step;
    const nc = guard.pos.c + dc * step;
    if (nr < 0 || nr >= state.size || nc < 0 || nc >= state.size) break;
    if (isWall(state, nr, nc)) break;
    tiles.push({ r: nr, c: nc });
  }
  return tiles;
}

export function getGuardSightlines(state: EscapeGridState): GridCoord[] {
  const danger: GridCoord[] = [];
  for (const g of state.guards) {
    danger.push({ ...g.pos });
    const cone = getGuardVisionTiles(state, g);
    for (const tile of cone) {
      if (!danger.some((d) => d.r === tile.r && d.c === tile.c)) {
        danger.push(tile);
      }
    }
  }
  return danger;
}

export function getValidEscapeMoves(state: EscapeGridState): GridCoord[] {
  if (state.status !== 'playing') return [];
  const dirs = [
    { dr: -1, dc: 0 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 0, dc: 1 },
  ];
  const valid: GridCoord[] = [];
  for (const { dr, dc } of dirs) {
    const nr = state.player.r + dr;
    const nc = state.player.c + dc;
    if (nr < 0 || nr >= state.size || nc < 0 || nc >= state.size) continue;
    if (isWall(state, nr, nc)) continue;
    valid.push({ r: nr, c: nc });
  }
  return valid;
}

function findNextChaseStep(
  size: number,
  walls: GridCoord[],
  from: GridCoord,
  target: GridCoord
): GridCoord | null {
  if (from.r === target.r && from.c === target.c) return null;
  const key = (r: number, c: number) => r * size + c;
  const visited = new Set<number>([key(from.r, from.c)]);
  const queue: Array<{ pos: GridCoord; firstStep: GridCoord | null }> = [
    { pos: from, firstStep: null },
  ];
  const wallSet = new Set(walls.map((w) => key(w.r, w.c)));
  const dirs = [
    { dr: -1, dc: 0 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 0, dc: 1 },
  ];

  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (const { dr, dc } of dirs) {
      const nr = cur.pos.r + dr;
      const nc = cur.pos.c + dc;
      if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
      const k = key(nr, nc);
      if (wallSet.has(k) || visited.has(k)) continue;
      const first = cur.firstStep ?? { r: nr, c: nc };
      if (nr === target.r && nc === target.c) {
        return first;
      }
      visited.add(k);
      queue.push({ pos: { r: nr, c: nc }, firstStep: first });
    }
  }
  return null;
}

export function stepEscapeGrid(
  state: EscapeGridState,
  dr: number,
  dc: number
): EscapeGridState {
  if (state.status !== 'playing') return state;

  // Validate 1-tile orthogonal move or wait (0, 0)
  const dist = Math.abs(dr) + Math.abs(dc);
  if (dist > 1) return state;

  const nr = state.player.r + dr;
  const nc = state.player.c + dc;
  if (nr < 0 || nr >= state.size || nc < 0 || nc >= state.size) return state;
  if (isWall(state, nr, nc)) return state;

  // ---- STEP 1: Player moves / waits ----
  const movedPlayer: GridCoord = { r: nr, c: nc };
  const nextTurnsLeft = Math.max(0, state.turnsLeft - 1);
  const pickedKeycard =
    state.hasKeycard ||
    (state.keycard !== null &&
      movedPlayer.r === state.keycard.r &&
      movedPlayer.c === state.keycard.c);

  // Reaching unlocked EXIT wins immediately
  if (
    movedPlayer.r === state.exit.r &&
    movedPlayer.c === state.exit.c &&
    pickedKeycard
  ) {
    return {
      ...state,
      player: movedPlayer,
      hasKeycard: true,
      turnsLeft: nextTurnsLeft,
      status: 'escaped',
    };
  }

  // Walking directly onto an occupied guard/drone/camera catches player immediately
  if (
    state.guards.some(
      (g) => g.pos.r === movedPlayer.r && g.pos.c === movedPlayer.c
    )
  ) {
    return {
      ...state,
      player: movedPlayer,
      hasKeycard: pickedKeycard,
      turnsLeft: nextTurnsLeft,
      status: 'caught',
      caughtReason: 'spotted',
    };
  }

  // ---- STEP 2: Guards / Drones / Cameras execute move ----
  const nextGuards: EscapeGuard[] = state.guards.map((g) => {
    if (g.kind === 'camera') {
      const dirs = g.rotateDirs && g.rotateDirs.length > 0 ? g.rotateDirs : (['up', 'right', 'down', 'left'] as EscapeDirection[]);
      const nextRotIdx = ((g.rotateIndex ?? 0) + 1) % dirs.length;
      const facing = dirs[nextRotIdx];
      const nextMoveDir = dirs[(nextRotIdx + 1) % dirs.length];
      return {
        ...g,
        facing,
        nextMoveDir,
        rotateIndex: nextRotIdx,
      };
    }

    // Check if player entered this guard's pre-move unblocked sightline
    const preSight = getGuardVisionTiles(state, g);
    const seesPlayer = preSight.some(
      (t) => t.r === movedPlayer.r && t.c === movedPlayer.c
    );
    const alerted = g.alerted || seesPlayer;

    let pos = { ...g.pos };
    let facing = g.facing;
    let pathIndex = g.pathIndex;

    if (alerted) {
      for (let s = 0; s < g.speed; s++) {
        if (pos.r === movedPlayer.r && pos.c === movedPlayer.c) break;
        const step = findNextChaseStep(state.size, state.walls, pos, movedPlayer);
        if (!step) break;
        facing = dirBetween(pos, step, facing);
        pos = step;
      }
      const nextChase = findNextChaseStep(state.size, state.walls, pos, movedPlayer);
      const nextMoveDir = nextChase ? dirBetween(pos, nextChase, facing) : facing;
      return {
        ...g,
        pos,
        facing,
        nextMoveDir,
        pathIndex,
        alerted: true,
      };
    }

    // Deterministic patrol step(s)
    for (let s = 0; s < g.speed; s++) {
      const nextIdx = (pathIndex + 1) % g.path.length;
      const nextPos = g.path[nextIdx];
      facing = dirBetween(pos, nextPos, facing);
      pos = { ...nextPos };
      pathIndex = nextIdx;
      // Stop mid-stride if we step directly onto the player
      if (pos.r === movedPlayer.r && pos.c === movedPlayer.c) break;
    }

    const previewIdx = (pathIndex + 1) % g.path.length;
    const nextMoveDir = dirBetween(pos, g.path[previewIdx], facing);

    return {
      ...g,
      pos,
      facing,
      nextMoveDir,
      pathIndex,
      alerted: false,
    };
  });

  const nextState: EscapeGridState = {
    ...state,
    player: movedPlayer,
    hasKeycard: pickedKeycard,
    guards: nextGuards,
    turnsLeft: nextTurnsLeft,
    status: 'playing',
  };

  // Capture check ONLY on guard tile collision, unblocked front vision tile, or timeout
  const collidedWithGuard = nextGuards.some(
    (g) => g.pos.r === movedPlayer.r && g.pos.c === movedPlayer.c
  );
  const inVisionCone = nextGuards.some((g) =>
    getGuardVisionTiles(nextState, g).some(
      (v) => v.r === movedPlayer.r && v.c === movedPlayer.c
    )
  );
  const spotted = collidedWithGuard || inVisionCone;
  const timedOut = !spotted && nextTurnsLeft <= 0;

  if (spotted || timedOut) {
    return {
      ...nextState,
      status: 'caught',
      caughtReason: spotted ? 'spotted' : 'timeout',
    };
  }

  return nextState;
}

// ==================== 2. 4-DIGIT VAULT / HACK DEDUCTION ====================

export type VaultDigitFeedback = 'exact' | 'present' | 'absent';

export interface VaultGuessRow {
  digits: [number, number, number, number];
  feedback: [VaultDigitFeedback, VaultDigitFeedback, VaultDigitFeedback, VaultDigitFeedback];
}

export interface VaultHackState {
  secret: [number, number, number, number];
  revealedIndex: number | null;
  guesses: VaultGuessRow[];
  maxAttempts: number;
  status: 'playing' | 'won' | 'lost';
}

export function createVaultHack(smarts: number, rng = Math.random): VaultHackState {
  const secret: [number, number, number, number] = [
    Math.floor(rng() * 10),
    Math.floor(rng() * 10),
    Math.floor(rng() * 10),
    Math.floor(rng() * 10),
  ];
  return {
    secret,
    revealedIndex: smarts >= 78 ? 0 : null,
    guesses: [],
    maxAttempts: 5,
    status: 'playing',
  };
}

export function evaluateVaultGuess(
  secret: [number, number, number, number],
  guess: [number, number, number, number]
): [VaultDigitFeedback, VaultDigitFeedback, VaultDigitFeedback, VaultDigitFeedback] {
  const result: VaultDigitFeedback[] = ['absent', 'absent', 'absent', 'absent'];
  const remainingSecret: Array<number | null> = [...secret];

  for (let i = 0; i < 4; i++) {
    if (guess[i] === secret[i]) {
      result[i] = 'exact';
      remainingSecret[i] = null;
    }
  }
  for (let i = 0; i < 4; i++) {
    if (result[i] === 'exact') continue;
    const matchIdx = remainingSecret.findIndex((d) => d === guess[i]);
    if (matchIdx !== -1) {
      result[i] = 'present';
      remainingSecret[matchIdx] = null;
    }
  }
  return result as [
    VaultDigitFeedback,
    VaultDigitFeedback,
    VaultDigitFeedback,
    VaultDigitFeedback,
  ];
}

export function submitVaultGuess(
  state: VaultHackState,
  digits: [number, number, number, number]
): VaultHackState {
  if (state.status !== 'playing') return state;
  const feedback = evaluateVaultGuess(state.secret, digits);
  const nextGuesses = [...state.guesses, { digits, feedback }];
  const won = feedback.every((f) => f === 'exact');
  const lost = !won && nextGuesses.length >= state.maxAttempts;
  return {
    ...state,
    guesses: nextGuesses,
    status: won ? 'won' : lost ? 'lost' : 'playing',
  };
}

// ==================== 3. MARTIAL ARTS TIMING BAR ====================

export interface MartialTimingRoundSpec {
  round: number; // 1..3
  zoneStart: number; // 0..100
  zoneWidth: number;
  speedPctPerSec: number;
}

export function getMartialTimingRound(round: number): MartialTimingRoundSpec {
  if (round === 1) {
    return { round: 1, zoneStart: 36, zoneWidth: 28, speedPctPerSec: 85 };
  }
  if (round === 2) {
    return { round: 2, zoneStart: 40, zoneWidth: 20, speedPctPerSec: 118 };
  }
  return { round: 3, zoneStart: 43, zoneWidth: 14, speedPctPerSec: 150 };
}

export function evaluateTimingStrike(cursorPct: number, round: number): boolean {
  const spec = getMartialTimingRound(round);
  return cursorPct >= spec.zoneStart && cursorPct <= spec.zoneStart + spec.zoneWidth;
}

export const VOVINAM_DUEL_SPEC = {
  maxHp: 100,
  basePlayerDmg: 20,
  critMultiplier: 1.5, // +50% => 30 damage
  critPlayerDmg: 30,
  enemyDmg: 20,
  enemyIntervalMs: 3000,
  zoneStart: 36,
  zoneWidth: 28, // spans 36%..64% (constant size across all strikes)
  critWidthPctOfGreen: 0.3, // 30% of green bar width => 8.4%
  critStart: 45.8, // 36 + (28 - 8.4) / 2 = 45.8
  critWidth: 8.4, // spans 45.8%..54.2% (constant size across all strikes)
  speedPctPerSec: 175, // significantly faster cursor so strikes are challenging
} as const;

export type VovinamStrikeQuality = 'crit' | 'hit' | 'miss';

export function evaluateVovinamStrike(cursorPct: number): VovinamStrikeQuality {
  if (
    cursorPct >= VOVINAM_DUEL_SPEC.critStart &&
    cursorPct <= VOVINAM_DUEL_SPEC.critStart + VOVINAM_DUEL_SPEC.critWidth
  ) {
    return 'crit';
  }
  if (
    cursorPct >= VOVINAM_DUEL_SPEC.zoneStart &&
    cursorPct <= VOVINAM_DUEL_SPEC.zoneStart + VOVINAM_DUEL_SPEC.zoneWidth
  ) {
    return 'hit';
  }
  return 'miss';
}

// ==================== 4. LIVE MARKET TICKER RUSH ====================

export function computeTickerRushProfit(
  initialStakeUsd: number,
  finalCashUsd: number,
  sharesHeld: number,
  finalPrice: number
): number {
  const totalValue = finalCashUsd + sharesHeld * finalPrice;
  return Math.round(totalValue - initialStakeUsd);
}

// ==================== 5. COURTROOM CONTRADICTION SPOTTER ====================

export function getContradictionCaseById(caseId: string): ContradictionCase {
  return (
    CONTRADICTION_CASES.find((c) => c.id === caseId) ?? CONTRADICTION_CASES[0]
  );
}

export function evaluateContradictionPick(caseId: string, evidenceId: string): boolean {
  const c = getContradictionCaseById(caseId);
  const picked = c.evidence.find((e) => e.id === evidenceId);
  return Boolean(picked?.isContradiction);
}

// ==================== 6. DIPLOMACY & LEVERAGE TUG-OF-WAR ====================

export interface DiplomacyTugState {
  meter: number; // 0 (Full Concession) .. 100 (Maximum Pressure)
  targetMin: number;
  targetMax: number;
  turnsPlayed: number;
  maxTurns: number;
  playedCardIds: string[];
  status: 'playing' | 'won' | 'lost';
}

export function createDiplomacyTug(
  context: 'peace_treaty' | 'hostile_takeover' | 'command_review',
  rng = Math.random
): DiplomacyTugState {
  const startMeter =
    context === 'command_review'
      ? Math.round(25 + rng() * 18) // starts low, needs strategic push
      : context === 'hostile_takeover'
      ? Math.round(68 + rng() * 16) // starts too aggressive
      : Math.round(20 + rng() * 22);
  return {
    meter: startMeter,
    targetMin: 44,
    targetMax: 62,
    turnsPlayed: 0,
    maxTurns: 3,
    playedCardIds: [],
    status: 'playing',
  };
}

export function playDiplomacyCard(
  state: DiplomacyTugState,
  cardId: string,
  rng = Math.random
): DiplomacyTugState {
  if (state.status !== 'playing') return state;
  const card = DIPLOMACY_CARDS.find((c) => c.id === cardId);
  if (!card) return state;

  const jitter = Math.round((rng() * 2 - 1) * card.volatility);
  const nextMeter = Math.max(0, Math.min(100, state.meter + card.meterShift + jitter));
  const nextTurns = state.turnsPlayed + 1;
  const inZone = nextMeter >= state.targetMin && nextMeter <= state.targetMax;

  let status: DiplomacyTugState['status'] = 'playing';
  if (nextTurns >= state.maxTurns) {
    status = inZone ? 'won' : 'lost';
  }

  return {
    ...state,
    meter: nextMeter,
    turnsPlayed: nextTurns,
    playedCardIds: [...state.playedCardIds, cardId],
    status,
  };
}

// ==================== 7. STAT-SCALED AUTO-RESOLVE (FOR REPEAT MINIGAMES) ====================

export type AutoResolvedMinigamePayload =
  | { kind: 'escape_grid'; mode: 'prison' | 'containment'; won: boolean }
  | {
      kind: 'vault_hack';
      context: 'syndicate_heist' | 'agency_espionage' | 'insider_hack';
      won: boolean;
    }
  | { kind: 'martial_timing'; won: boolean }
  | { kind: 'ticker_rush'; context: 'market' | 'ipo'; profitUsd: number }
  | { kind: 'courtroom_spotter'; won: boolean }
  | {
      kind: 'diplomacy_tug';
      context: 'peace_treaty' | 'hostile_takeover' | 'command_review';
      targetId?: string;
      won: boolean;
    };

export function isAutoResolveAllowedForMinigame(kind: ActiveMinigameRequest['kind']): boolean {
  return kind !== 'escape_grid' && kind !== 'martial_timing';
}

export function getMinigameAutoResolveWinChance(
  request: ActiveMinigameRequest,
  life: LifeState
): number {
  if (!isAutoResolveAllowedForMinigame(request.kind)) {
    return 0;
  }
  const smarts = Math.max(0, Math.min(100, life.stats.smarts));
  const approval =
    life.presidency?.publicApproval ??
    life.company?.boardApproval ??
    life.uniformed?.approval ??
    life.career?.supervisorApproval ??
    60;

  switch (request.kind) {
    case 'vault_hack':
      return Math.min(0.9, Math.max(0.2, 0.22 + smarts * 0.0065));
    case 'ticker_rush':
      return Math.min(0.85, Math.max(0.32, 0.34 + smarts * 0.0048));
    case 'courtroom_spotter':
      return Math.min(0.9, Math.max(0.25, 0.28 + smarts * 0.0058));
    case 'diplomacy_tug':
      return Math.min(0.9, Math.max(0.25, 0.26 + approval * 0.0042 + smarts * 0.0022));
    default:
      return 0;
  }
}

export function autoResolveMinigame(
  request: ActiveMinigameRequest,
  life: LifeState,
  rng: () => number = Math.random
): AutoResolvedMinigamePayload {
  if (!isAutoResolveAllowedForMinigame(request.kind)) {
    throw new Error(
      `Auto-resolve is strictly disabled for manual-only minigame "${request.kind}".`
    );
  }
  const chance = getMinigameAutoResolveWinChance(request, life);
  const won = rng() < chance;

  switch (request.kind) {
    case 'vault_hack':
      return { kind: 'vault_hack', context: request.context, won };
    case 'ticker_rush': {
      const swingPct = won
        ? 0.12 + rng() * 0.24
        : -(0.08 + rng() * 0.16);
      const profitUsd = Math.round(request.stakeUsd * swingPct);
      return { kind: 'ticker_rush', context: request.context, profitUsd };
    }
    case 'courtroom_spotter':
      return { kind: 'courtroom_spotter', won };
    case 'diplomacy_tug':
      return {
        kind: 'diplomacy_tug',
        context: request.context,
        targetId: request.targetId,
        won,
      };
    default:
      throw new Error(`Unsupported auto-resolve minigame kind.`);
  }
}
