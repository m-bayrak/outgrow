// The wings: two mirrored families of flowing lines that start at the head of
// the straight nail. The innermost lines of each wing are the orange threads
// that rose first; the white lines follow them.

import { type Vec, clamp, hash01, lerp } from "./math";
import { spline, v } from "./curves";

export const WING_LINES = 34;
export const THREADS = 3; // outermost lines per wing: they rise along the channel, the wings' inner edge
const SAMPLES = 120;

// The outermost line of the right wing, relative to the node: it rises along
// the central channel, arcs over the top and comes down the outer edge. The
// other lines are smaller copies nested inside it, so their ends make the
// wing's lower fringe.
const OUTER = [
  v(0, 0),
  v(16, -150),
  v(70, -360),
  v(150, -540),
  v(250, -632),
  v(360, -610),
  v(438, -500),
  v(452, -350),
  v(420, -235),
  v(372, -170),
];

/** Line j of the right wing, relative to the node; j = 0 outermost. */
const wingLine = (j: number): Vec[] => {
  const s = j / (WING_LINES - 1);
  // Inner lines are lower and flatter, so their ends spread into a fringe.
  const kx = lerp(1, 0.72, s);
  const ky = lerp(1, 0.12, s ** 0.8);
  const k = (kx + ky) / 2;
  const shift = v(4 + 10 * s, -2 - 4 * s);
  // Lower lines stop earlier, before they would fold back under the others;
  // a seeded jitter makes the fringe of ends feel feathered.
  const end = lerp(1, 0.8, s) - 0.035 * hash01(j * 31 + 7) * s;
  const pts = Array.from({ length: SAMPLES }, (_, i) => {
    const p = spline(OUTER, (end * i) / (SAMPLES - 1));
    // Lower lines lean outward a little more, like feathers.
    const lean = s * 0.12 * (i / (SAMPLES - 1));
    return v(
      shift.x + (p.x * Math.cos(lean) - p.y * Math.sin(lean)) * kx,
      shift.y + (p.x * Math.sin(lean) + p.y * Math.cos(lean)) * ky,
    );
  });
  // Each end flicks down and in, a feather tip on the fringe.
  const e = pts[SAMPLES - 1];
  const d = v(e.x - pts[SAMPLES - 4].x, e.y - pts[SAMPLES - 4].y);
  const hook = Array.from({ length: 8 }, (_, i) => {
    const t = (i + 1) / 8;
    const ang = Math.atan2(d.y, d.x) - 0.7 * t;
    const r = (8 + 10 * k) * t;
    return v(e.x + Math.cos(ang) * r, e.y + Math.sin(ang) * r);
  });
  return [...pts, ...hook];
};

const RIGHT = Array.from({ length: WING_LINES }, (_, j) => wingLine(j));

export type WingLine = { pts: Vec[]; heat: number[] };

/**
 * Both wings around `node`. `grow` (0..1) is how far each line is drawn; the
 * threads lead and the white lines follow, inner ones first.
 */
export const wings = (
  node: Vec,
  grow: number,
  scale = 1,
  beat = 0,
): WingLine[] => {
  // A slow wingbeat: the far parts of the wings open and close a little.
  const flap = (p: Vec) => {
    const k = Math.min(1.3, Math.hypot(p.x, p.y) / 650) ** 1.5;
    return { x: p.x * (1 + beat * k), y: p.y * (1 + 0.4 * beat * k) };
  };
  const out: WingLine[] = [];
  for (let j = 0; j < WING_LINES; j++) {
    const thread = j < THREADS;
    const s = j / (WING_LINES - 1);
    const full = RIGHT[j].length - 1;
    const lead = thread ? grow * 1.2 : grow * 1.3 - 0.12 - 0.35 * s;
    const n = Math.round(clamp(lead) * full);
    if (n < 2) continue;
    // A thread is orange all along while it grows; once the wing is drawn
    // only its rising part, the wing's inner edge, stays orange.
    const hotTo = Math.max(0.42, lead);
    const heat = Array.from({ length: n + 1 }, (_, i) =>
      thread ? clamp((hotTo + 0.12 - i / full) / 0.12) : 0,
    );
    for (const side of [1, -1]) {
      out.push({
        heat,
        pts: RIGHT[j]
          .slice(0, n + 1)
          .map(flap)
          .map((p) => ({ x: node.x + side * p.x * scale, y: node.y + p.y * scale })),
      });
    }
  }
  return out;
};

/** The end of a fully drawn thread (the lead spark's last point). */
export const wingTip = (node: Vec, side: 1 | -1, scale = 1): Vec => {
  const l = RIGHT[0];
  const p = l[l.length - 1];
  return { x: node.x + side * p.x * scale, y: node.y + p.y * scale };
};
