// The ship, as families of unbroken contour lines. Local units: the ship at
// frame 0 (hull 670 px long), origin on the waterline at mid-hull, y down.
// Every line is sampled at the same parameters in every pose, so the ship can
// rock, renew its planks, pull taut and grow without a line breaking.

import { type Vec, TAU, hash01, lerp } from "./math";

export const PLANKS = 20; // index 0 is the keel, PLANKS - 1 the deck
export const SAILS = 22;
export const JIBS = 12;
const L = 670;
const SAMPLES = 64;

export type Pose = {
  x: number; // waterline centre, world
  y: number;
  scale: number;
  mast: number; // extra mast height factor
  rot: number; // degrees
  worn: number[]; // per plank, 0 new … 1 worn
  bend: number[]; // per plank recoil, px
  tilt: number[]; // per plank tilt, px at the ends
  taut: number; // 0 … 1: lines pulled straight
  jib: number; // 0 … 1: the new fore sail unfolds
};

export type Kind = "plank" | "edge" | "curl" | "mast" | "yard" | "sail" | "jib";
export type Line = { kind: Kind; idx: number; pts: Vec[] };

/** Smooth 1-D noise in about [-1, 1]. */
const wobble = (x: number, seed: number) => {
  let s = 0;
  for (let i = 0; i < 3; i++) {
    const f = (0.5 + 0.42 * i) * (0.8 + 0.4 * hash01(seed * 7 + i));
    s += Math.sin(TAU * (f * x + hash01(seed * 13 + i + 101))) / (1 + i * 0.7);
  }
  return s / 2.02;
};

const deck = (u: number) => -125 - 30 * Math.max(0, u) ** 2 + 8 * (1 - u * u);
const kOf = (i: number) => 1 - i / (PLANKS - 1); // 0 at the deck, 1 at the keel
const xl = (k: number) => (-L / 2) * (1 - 0.06 * k * k);
const xr = (k: number) => (L / 2) * (1 - 0.32 * k ** 1.4);
const rawY = (k: number, u: number) =>
  deck(u) + k * 175 - k * 70 * Math.abs(u) ** 3 * (u > 0 ? 1.3 : 0.6);

/** A point on plank i at u in [-1, 1], local units. */
export const plankLocal = (p: Pose, i: number, u: number): Vec => {
  const k = kOf(i);
  const x = lerp(xl(k), xr(k), (u + 1) / 2);
  const straight = lerp(rawY(k, -1), rawY(k, 1), (u + 1) / 2);
  let y = lerp(rawY(k, u), straight, p.taut * 0.8);
  y += p.worn[i] * 3.2 * wobble(u * 4, i + 1);
  y += p.bend[i] * (1 - u * u);
  y += p.tilt[i] * u;
  return { x, y };
};

export const toWorld = (p: Pose, q: Vec): Vec => {
  const a = (p.rot * Math.PI) / 180;
  const c = Math.cos(a) * p.scale;
  const s = Math.sin(a) * p.scale;
  return { x: p.x + c * q.x - s * q.y, y: p.y + s * q.x + c * q.y };
};

export const plankPt = (p: Pose, i: number, u: number) => toWorld(p, plankLocal(p, i, u));

const us = Array.from({ length: SAMPLES }, (_, j) => -1 + (2 * j) / (SAMPLES - 1));

const quad = (a: Vec, c: Vec, b: Vec, n: number): Vec[] =>
  Array.from({ length: n }, (_, j) => {
    const s = j / (n - 1);
    return {
      x: (1 - s) ** 2 * a.x + 2 * s * (1 - s) * c.x + s * s * b.x,
      y: (1 - s) ** 2 * a.y + 2 * s * (1 - s) * c.y + s * s * b.y,
    };
  });

/** The black silhouette of the hull, to hide the sea behind it. */
export const hullOutline = (p: Pose): Vec[] => {
  const top = us.map((u) => plankLocal(p, PLANKS - 1, u));
  const bot = us.map((u) => plankLocal(p, 0, u)).reverse();
  return [...top, ...bot].map((q) => toWorld(p, q));
};

export const shipLines = (p: Pose): Line[] => {
  const out: Line[] = [];
  const W = (q: Vec) => toWorld(p, q);

  for (let i = 0; i < PLANKS; i++)
    out.push({ kind: "plank", idx: i, pts: us.map((u) => plankPt(p, i, u)) });

  // Stern and bow edges close the planks.
  const ks = Array.from({ length: PLANKS }, (_, i) => i);
  out.push({ kind: "edge", idx: 0, pts: ks.map((i) => plankPt(p, i, -1)) });
  out.push({ kind: "edge", idx: 1, pts: ks.map((i) => plankPt(p, i, 1)) });

  // The bow curl: three lines rising from the deck end.
  const B = plankLocal(p, PLANKS - 1, 1);
  for (let c = 0; c < 3; c++) {
    const o = c * 3.5;
    const pts = [
      { x: B.x - o, y: B.y + o },
      { x: B.x + 14 - o, y: B.y - 20 + o * 0.3 },
      { x: B.x + 25 - o, y: B.y - 46 },
      { x: B.x + 19 - o * 0.6, y: B.y - 63 + o },
      { x: B.x + 6, y: B.y - 61 + o * 1.2 },
    ];
    out.push({ kind: "curl", idx: c, pts: quadChain(pts).map(W) });
  }

  // Mast and yard as small bundles.
  const mastX = -0.08 * L;
  const mastBase = deck(-0.08) + 4;
  const mastTop = mastBase - 480 * p.mast;
  for (let m = -1; m <= 1; m++)
    out.push({
      kind: "mast",
      idx: m + 1,
      pts: [
        { x: mastX + m * 4.5, y: mastBase },
        { x: mastX + m * 4.5, y: mastTop - 14 },
      ].map(W),
    });
  const yardY = mastTop + 34;
  const yardR = 0.27 * L;
  for (let m = -1; m <= 1; m++)
    out.push({
      kind: "yard",
      idx: m + 1,
      pts: [
        { x: mastX - 42, y: yardY + m * 4 },
        { x: mastX + yardR + 12, y: yardY + m * 4 },
      ].map(W),
    });

  // The main sail: a fan from the luff (on the mast) to the bellied leech.
  const footY = deck(-0.08) - 22;
  const bulge = 0.19 * L * (1 - 0.75 * p.taut);
  const sail = (j: number, n: number) => {
    const T = { x: mastX + 6 + j * yardR, y: yardY + 6 };
    const Bt = { x: mastX + 6 + j * 0.31 * L, y: footY - j * 10 };
    const C = {
      x: (T.x + Bt.x) / 2 + bulge * j ** 1.1,
      y: (T.y + Bt.y) / 2 + 20 * j,
    };
    return quad(T, C, Bt, n);
  };
  for (let j = 0; j < SAILS; j++)
    out.push({ kind: "sail", idx: j, pts: sail(j / (SAILS - 1), 48).map(W) });

  // The jib: unfolds at the bow out of a single stay.
  if (p.jib > 0.01) {
    // Its own triangle between the main sail's leech and the bow.
    const head = { x: mastX + 0.43 * L, y: lerp(mastTop, mastBase, 0.36) };
    const tack = { x: B.x - 6, y: B.y - 8 };
    const clew = { x: mastX + 0.41 * L, y: deck(0.33) - 14 };
    for (let j = 0; j < JIBS; j++) {
      const f = (j / (JIBS - 1)) * p.jib;
      const foot = { x: lerp(tack.x, clew.x, f), y: lerp(tack.y, clew.y, f) };
      const mid = {
        x: (head.x + foot.x) / 2 + 8 + 30 * f * (1 - f),
        y: (head.y + foot.y) / 2,
      };
      out.push({ kind: "jib", idx: j, pts: quad(head, mid, foot, 32).map(W) });
    }
  }
  return out;
};

/** Smooth chain of quadratic pieces through points (midpoint method). */
const quadChain = (p: Vec[]): Vec[] => {
  const out: Vec[] = [p[0]];
  for (let i = 1; i < p.length - 1; i++) {
    const a = i === 1 ? p[0] : { x: (p[i - 1].x + p[i].x) / 2, y: (p[i - 1].y + p[i].y) / 2 };
    const b =
      i === p.length - 2 ? p[i + 1] : { x: (p[i].x + p[i + 1].x) / 2, y: (p[i].y + p[i + 1].y) / 2 };
    out.push(...quad(a, p[i], b, 10).slice(1));
  }
  return out;
};

