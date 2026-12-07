// The board: a family of horizontal contour lines. It sags under a hit and
// carries waves that roll outward along every line, deeper lines a beat later.

import { type Vec, clamp } from "./math";

export const BOARD_TOP = 1025;
export const BOARD_LINES = 20;
export const BOARD_STEP = 7.6;
const X0 = -420;
const X1 = 1361;
const SAMPLES = 361;

/** A sag under the hit point: lines dip, the top line most. */
export type Sag = { x: number; amp: number; sigma: number; heat: number };
/** A ridge travelling outward both ways from x, at radius r. */
export type Wave = {
  x: number;
  r: number;
  amp: number;
  heat: number;
  sigma?: number;
};
export type Board = {
  sags: Sag[];
  waves: Wave[];
  /** While the spark draws: line 0 ends at this x, deeper lines lag behind. */
  draw?: number;
};

export const calmBoard: Board = { sags: [], waves: [] };

const gauss = (d: number, s: number) => Math.exp(-(d * d) / (2 * s * s));

/** Vertical shift and orange heat of line k at x. */
export const boardAt = (b: Board, k: number, x: number) => {
  const depth = 1 - 0.6 * (k / (BOARD_LINES - 1));
  let dy = 0;
  let heat = 0;
  for (const s of b.sags) {
    const g = gauss(x - s.x, s.sigma);
    dy += s.amp * g * depth;
    heat += s.heat * g * depth;
  }
  for (const w of b.waves) {
    const sigma = w.sigma ?? 46;
    const r = Math.max(0, w.r - k * 5);
    const d = Math.abs(x - w.x);
    // A ridge that pushes the lines down, with a small lift in front of it.
    const g = gauss(d - r, sigma) - 0.35 * gauss(d - r - 1.7 * sigma, sigma);
    dy += w.amp * g * depth;
    heat += w.heat * Math.max(0, g) * depth;
  }
  return { dy, heat: clamp(heat) };
};

export const boardTopY = (b: Board, x: number) =>
  BOARD_TOP + boardAt(b, 0, x).dy;

export const boardLines = (b: Board) =>
  Array.from({ length: BOARD_LINES }, (_, k) => {
    const pts: Vec[] = [];
    const heat: number[] = [];
    const end = b.draw === undefined ? X1 : b.draw - 16 * k;
    for (let i = 0; i < SAMPLES; i++) {
      const x = X0 + ((X1 - X0) * i) / (SAMPLES - 1);
      if (x > end) break;
      const a = boardAt(b, k, x);
      pts.push({ x, y: BOARD_TOP + k * BOARD_STEP + a.dy });
      heat.push(a.heat);
    }
    return { pts, heat };
  });
