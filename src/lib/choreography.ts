import { SCENE_CONFIG } from "./sceneConfig";

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function rangeProgress(start: number, end: number, value: number): number {
  if (end === start) return 0;
  return clamp01((value - start) / (end - start));
}

export function smoothstep(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

export function expDamp(current: number, target: number, lambda: number, dt: number): number {
  const safeDt = Math.min(Math.max(dt, 0.001), 0.05);
  const alpha = 1 - Math.exp(-lambda * safeDt);
  return current + (target - current) * alpha;
}

/**
 * Computes synchronized target values for the head lid and the 4 emerging world pieces
 * from the normalized about-section scroll progress (0..1).
 */
export function computeScrollBeats(aboutProgress: number, currentLid: number) {
  const { lidOpenRange, lidCloseRange, emergeRange } = SCENE_CONFIG.choreography;

  const lidOpen = smoothstep(rangeProgress(lidOpenRange[0], lidOpenRange[1], aboutProgress));
  const lidClose = smoothstep(rangeProgress(lidCloseRange[0], lidCloseRange[1], aboutProgress));
  const lidTarget = lidOpen * (1 - lidClose);

  // Prevent pieces from clipping through the closed crown while opening.
  const lidGate = aboutProgress < 0.65 ? clamp01(rangeProgress(0.1, 0.48, currentLid)) : 1;
  const emergeTarget = smoothstep(rangeProgress(emergeRange[0], emergeRange[1], aboutProgress)) * lidGate;

  return { lidTarget, emergeTarget };
}
