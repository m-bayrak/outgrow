// The hammer, in local coordinates: the centre of the striking face is the
// origin, y down, the head rises toward -y. Scale 1 matches the layout target
// (frame-01). Its face is a stack of rings (a rhyme with the Outgrow shell),
// the head is a family of lines that flow up into two claw prongs, the handle
// is a bundle of parallel lines that can taper into the spark that draws it.

import { type Vec, lerp, mix } from "./math";
import { sample, v } from "./curves";

export const FACE_RX = 84;
export const FACE_RY = 30;
export const FACE_TOP = -95;

// Boundaries of the head, sampled at the same parameter. L is the outer edge
// of the outer prong, R the inner edge of the inner prong; M and M2 split the
// family into two prongs after the neck.
const L = [
  v(-84, -95),
  v(-86, -150),
  v(-85, -205),
  v(-74, -280),
  v(-40, -368),
  v(25, -440),
  v(100, -482),
  v(186, -494),
];
const R = [
  v(84, -95),
  v(84, -150),
  v(92, -215),
  v(90, -282),
  v(100, -360),
  v(135, -412),
  v(176, -442),
  v(222, -460),
];
const mid = L.map((p, i) => mix(p, R[i], 0.5));
const M = [...mid.slice(0, 4), v(22, -345), v(72, -418), v(124, -466), L[7]];
const M2 = [...mid.slice(0, 4), v(40, -336), v(92, -398), v(148, -432), R[7]];

const OUTER_LINES = 13;
const INNER_LINES = 9;
const HEAD_SAMPLES = 90;

const family = (a: Vec[], b: Vec[], n: number) => {
  const pa = sample(a, HEAD_SAMPLES);
  const pb = sample(b, HEAD_SAMPLES);
  return Array.from({ length: n }, (_, j) =>
    pa.map((p, i) => mix(p, pb[i], j / (n - 1))),
  );
};

export const headLines: Vec[][] = [
  ...family(L, M, OUTER_LINES),
  ...family(M2, R, INNER_LINES),
];

/** Horizontal rings around the face cylinder (front halves). */
export const faceBands: { cy: number }[] = Array.from(
  { length: 12 },
  (_, k) => ({ cy: FACE_TOP + (k * -FACE_TOP) / 11 }),
);
/** Concentric rings of the striking face. */
export const faceRings = [1, 0.86, 0.72, 0.58, 0.44, 0.3, 0.16];

export type Handle = {
  lines: Vec[][];
  outline: Vec[]; // closed, filled black to hide the head behind it
  wraps: Vec[][];
};

const HANDLE_START = v(84, -246);
const HANDLE_LINES = 15;

/**
 * Handle lines from the collar along `angle` (radians, screen; -25° rises to
 * the right). `taper` 1 converges every line into the far end, as if drawn out
 * of the spark there.
 */
export const handle = (
  length: number,
  halfWidth: number,
  taper: number,
  angle = (-25 * Math.PI) / 180,
): Handle => {
  const d = { x: Math.cos(angle), y: Math.sin(angle) };
  const n = { x: -d.y, y: d.x };
  const N = 60;
  const width = (t: number) =>
    halfWidth * (1 + 0.12 * Math.exp(-t * 14)) * lerp(1, 1 - t ** 0.9, taper);
  const at = (t: number, o: number) => ({
    x: HANDLE_START.x + d.x * length * t + n.x * o * width(t),
    y: HANDLE_START.y + d.y * length * t + n.y * o * width(t),
  });
  const lines = Array.from({ length: HANDLE_LINES }, (_, j) => {
    const o = -1 + (2 * j) / (HANDLE_LINES - 1);
    return Array.from({ length: N }, (_, i) => at(i / (N - 1), o));
  });
  // A rounded butt when the handle does not taper.
  const cap = Array.from({ length: 17 }, (_, i) => {
    const a = Math.PI * (i / 16) - Math.PI / 2;
    const e = at(1, 0);
    const w = width(1);
    return {
      x: e.x + d.x * Math.cos(a) * w * 0.35 * (1 - taper) + n.x * Math.sin(a) * w,
      y: e.y + d.y * Math.cos(a) * w * 0.35 * (1 - taper) + n.y * Math.sin(a) * w,
    };
  });
  const outline = [
    ...lines[0],
    ...cap,
    ...[...lines[HANDLE_LINES - 1]].reverse(),
  ];
  // Collar: short curved wraps across the handle near the head.
  const wraps = Array.from({ length: 6 }, (_, k) => {
    const t = 0.05 + k * (7 / length);
    return Array.from({ length: 13 }, (_, i) => {
      const o = -1.08 + (2.16 * i) / 12;
      const p = at(t, o);
      const bow = (1 - o * o) * 9;
      return { x: p.x + d.x * bow, y: p.y + d.y * bow };
    });
  });
  return { lines, outline, wraps };
};

export type HammerPose = {
  x: number; // face centre, world
  y: number;
  rot: number; // degrees
  scale: number;
  taper: number;
  length: number;
  halfWidth: number;
  opacity?: number;
  /** While the spark draws it: rings of the face, then the head lines from the face up. */
  draw?: { face: number; head: number };
};

/** A local hammer point in world units. */
export const hammerPoint = (p: HammerPose, q: Vec): Vec => {
  const r = (p.rot * Math.PI) / 180;
  return {
    x: p.x + (q.x * Math.cos(r) - q.y * Math.sin(r)) * p.scale,
    y: p.y + (q.x * Math.sin(r) + q.y * Math.cos(r)) * p.scale,
  };
};

export const lerpPose = (a: HammerPose, b: HammerPose, t: number): HammerPose => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  rot: lerp(a.rot, b.rot, t),
  scale: lerp(a.scale, b.scale, t),
  taper: lerp(a.taper, b.taper, t),
  length: lerp(a.length, b.length, t),
  halfWidth: lerp(a.halfWidth, b.halfWidth, t),
  opacity: lerp(a.opacity ?? 1, b.opacity ?? 1, t),
});

/** The same pose swung by `deg` around the far end of the handle (the hand). */
export const swing = (p: HammerPose, deg: number): HammerPose => {
  const hand = handleEnd(p);
  const a = (deg * Math.PI) / 180;
  const dx = p.x - hand.x;
  const dy = p.y - hand.y;
  return {
    ...p,
    x: hand.x + dx * Math.cos(a) - dy * Math.sin(a),
    y: hand.y + dx * Math.sin(a) + dy * Math.cos(a),
    rot: p.rot + deg,
  };
};

/** Handle far end in world units, for placing the spark. */
export const handleEnd = (p: HammerPose): Vec => {
  const a = (-25 * Math.PI) / 180;
  return hammerPoint(p, {
    x: HANDLE_START.x + Math.cos(a) * p.length,
    y: HANDLE_START.y + Math.sin(a) * p.length,
  });
};

export const COLLAR = HANDLE_START;
