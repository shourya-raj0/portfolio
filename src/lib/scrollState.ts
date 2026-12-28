/**
 * Shared mutable scroll state read inside Three.js useFrame().
 * Kept outside React state to avoid triggering 60fps component re-renders.
 */
export interface ScrollSceneState {
  /** Normalized progress through the full document (0 -> 1). */
  pageProgress: number;
  /**
   * Normalized progress for the Stage A -> B -> C entry transition
   * (0 = outside lotus in Hero, 1 = settled inside the lotus at Projects).
   */
  entryProgress: number;
  /** Subtle normalized cursor offset (-1 -> 1) for gentle camera parallax. */
  pointerX: number;
  pointerY: number;
}

export const scrollSceneState: ScrollSceneState = {
  pageProgress: 0,
  entryProgress: 0,
  pointerX: 0,
  pointerY: 0,
};

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}
