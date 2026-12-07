// A nail: a bundle of vertical lines along a centreline that can bow, with a
// head of concentric rings. Bending is a smooth curvature bump, so the same
// lines morph from straight to a full bow without breaking.

import { type Vec, clamp } from "./math";

export const SHAFT_LINES = 7;
export const SHAFT_HALF = 17;
export const HEAD_RX = 44;
const SAMPLES = 90;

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
};

export type NailShape = {
  centre: Vec[];
  angle: number[]; // 0 = up, + turns clockwise on screen
  tip: Vec;
  tipAngle: number;
  shaft: { pts: Vec[]; heat: number[] }[];
  headRy: number;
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
  const shaft = Array.from({ length: SHAFT_LINES }, (_, j) => {
    const o = -SHAFT_HALF + (2 * SHAFT_HALF * j) / (SHAFT_LINES - 1);
    const pts = centre.map((p, i) => ({
      x: p.x + Math.cos(angle[i]) * o,
      y: p.y + Math.sin(angle[i]) * o,
    }));
    // The shaft stops just under the head.
    pts[SAMPLES - 1] = {
      x: tip.x + Math.cos(th) * o + Math.sin(th) * -2,
      y: tip.y + Math.sin(th) * o - Math.cos(th) * -2,
    };
    const heat = pts.map((_, i) =>
      n.heat ? clamp(n.heat(1 - i / (SAMPLES - 1))) : 0,
    );
    return { pts, heat };
  });
  return {
    centre,
    angle,
    tip,
    tipAngle: th,
    shaft,
    headRy: 7 + 11 * clamp(Math.abs(n.bend) / 1.9),
  };
};

/** Point on the shaft at d (0 = head, 1 = board). */
export const alongNail = (s: NailShape, d: number): Vec =>
  s.centre[Math.round((1 - clamp(d)) * (s.centre.length - 1))];
