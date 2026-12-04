import { clampStat } from './format';

export function getLooksHappinessGainMultiplier(looks: number): number {
  const safeLooks = Number.isFinite(looks) ? clampStat(looks) : 50;
  if (safeLooks >= 50) return 1.0;
  return Number((0.2 + (Math.max(0, safeLooks) / 50) * 0.8).toFixed(2));
}

export function applyLooksScaledHappinessDelta(
  currentLooks: number,
  rawDelta: number
): number {
  if (!Number.isFinite(rawDelta) || rawDelta <= 0) {
    return rawDelta;
  }
  return Math.max(1, Math.round(rawDelta * getLooksHappinessGainMultiplier(currentLooks)));
}
