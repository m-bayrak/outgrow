// A nail: a bundle of vertical lines along a centreline that can bow, with a
// head of concentric rings. Bending is a smooth curvature bump, so the same
// lines morph from straight to a full bow without breaking.
//
// For the dive inside the straight nail the bundle has finer lines between the
// seven visible ones (`inner` fades them in); the lines can pinch together
// into a waist (`pinch`) and part around the drop (`lens`).

import { type Vec, clamp } from "./math";

export const SHAFT_LINES = 7;
export const SHAFT_HALF = 17;
export const HEAD_RX = 44;
/** Each gap between the seven lines holds FINE - 1 inner lines. */
const FINE = 4;
const ALL_LINES = (SHAFT_LINES - 1) * FINE + 1;
const SAMPLES = 240;

export type Nail = {
  x: number;
  base: number; // y where the shaft enters the board
  len: number;
  /** Total turn in radians; + bows toward +x. ±1.75 is a full bow. */
  bend: number;
  /** Orange along the shaft, d = 0 at the head, 1 at the board. */
  heat?: (d: number) => number;
  /** Orange on the head rings. */
  headHeat?: number;
  /** How much of the shaft is drawn, from the board up (0..1). */
  draw?: number;
  /** Scale of the head rings as they pop in (0..1+). */
  headPop?: number;
  /** Opacity of the fine inner lines (inside view). */
  inner?: number;
  /** Lines converge at d into a narrow waist; amount < 0 bulges them apart. */
  pinch?: { d: number; amount: number; sigma: number };
  /** The drop at d parts the lines around it (r in units). */
  lens?: { d: number; r: number };
};

export type ShaftLine = { pts: Vec[]; heat: number[]; alpha: number };

export type NailShape = {
  centre: Vec[];
  angle: number[]; // 0 = up, + turns clockwise on screen
  tip: Vec;
  tipAngle: number;
  shaft: ShaftLine[];
  headRy: number;
  headPop: number;
};

const A = 0.06;
const B = 1;

export const nailShape = (n: Nail): NailShape => {
  const ds = n.len / (SAMPLES - 1);
  const centre: Vec[] = [{ x: n.x, y: n.base }];
  const angle: number[] = [0];
  let th = 0;
  for (let i = 1; i < SAMPLES; i++) {
    const s = (i - 0.5) / (SAMPLES - 1);
    const u = clamp((s - A) / (B - A));
    const k = u > 0 && u < 1 ? (2 / (B - A)) * Math.sin(Math.PI * u) ** 2 : 0;
    th += (n.bend * k) / (SAMPLES - 1);
    const p = centre[i - 1];
    centre.push({ x: p.x + Math.sin(th) * ds, y: p.y - Math.cos(th) * ds });
    angle.push(th);
  }
  const tip = centre[SAMPLES - 1];
  const inner = n.inner ?? 0;
  const drawn = Math.round(clamp(n.draw ?? 1) * (SAMPLES - 1));
  const heatAt = (i: number) =>
    n.heat ? clamp(n.heat(1 - i / (SAMPLES - 1))) : 0;
  const heat = centre.map((_, i) => heatAt(i));
  const shaft: ShaftLine[] = [];
  for (let j = 0; j < ALL_LINES; j++) {
    const main = j % FINE === 0;
    const alpha = main ? 1 : inner;
    if (alpha <= 0.01 || drawn < 1) continue;
    const o = -SHAFT_HALF + (2 * SHAFT_HALF * j) / (ALL_LINES - 1);
    const eps = 0.04 + 0.05 * (Math.abs(o) / SHAFT_HALF);
    const pts = centre.slice(0, drawn + 1).map((p, i) => {
      const along = (1 - i / (SAMPLES - 1)) * n.len; // distance from the head
      let off = o;
      if (n.pinch) {
        const dd = along - n.pinch.d * n.len;
        const g = Math.exp(-(dd * dd) / (2 * n.pinch.sigma ** 2));
        off *= 1 - n.pinch.amount * g * (1 - eps);
      }
      if (n.lens && o !== 0) {
        const r = n.lens.r;
        const dd = along - n.lens.d * n.len;
        off +=
          Math.sign(o) *
          r *
          1.5 *
          Math.exp(-((dd / (1.5 * r)) ** 2)) *
          Math.exp(-((off / (3 * r)) ** 2));
      }
      return {
        x: p.x + Math.cos(angle[i]) * off,
        y: p.y + Math.sin(angle[i]) * off,
      };
    });
    // The shaft stops just under the head.
    if (drawn === SAMPLES - 1)
      pts[SAMPLES - 1] = {
        x: tip.x + Math.cos(th) * o + Math.sin(th) * -2,
        y: tip.y + Math.sin(th) * o - Math.cos(th) * -2,
      };
    shaft.push({ pts, heat: heat.slice(0, drawn + 1), alpha });
  }
  return {
    centre,
    angle,
    tip,
    tipAngle: th,
    shaft,
    headRy: 7 + 11 * clamp(Math.abs(n.bend) / 1.9),
    headPop: n.headPop ?? 1,
  };
};

/** Point on the shaft at d (0 = head, 1 = board). */
export const alongNail = (s: NailShape, d: number): Vec =>
  s.centre[Math.round((1 - clamp(d)) * (s.centre.length - 1))];
