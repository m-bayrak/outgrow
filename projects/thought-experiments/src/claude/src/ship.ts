// The ship, as families of unbroken contour lines. Local units: the ship at
// frame 0 (hull 670 px long), origin on the waterline at mid-hull, y down.
// Every line is sampled at the same parameters in every pose, so the ship can
// rock, renew its planks, pull taut and grow without a line breaking.

import { type Vec, TAU, hash01, lerp } from "./math";

export const PLANKS = 20; // index 0 is the keel, PLANKS - 1 the deck
export const SAILS = 22;
export const JIBS = 18;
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
  rail: number; // 0 … 1: the new stern railing rises
};

export type Kind = "plank" | "edge" | "curl" | "mast" | "yard" | "sail" | "jib" | "rig" | "knot" | "rail";
export type Line = { kind: Kind; idx: number; pts: Vec[]; thin?: boolean };

const ring = (c: Vec, r: number): Vec[] =>
  Array.from({ length: 17 }, (_, i) => ({
    x: c.x + r * Math.cos((TAU * i) / 16),
    y: c.y + r * Math.sin((TAU * i) / 16),
  }));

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
// The stern: nearly upright, with a rounded top corner.
const xl = (k: number) => (-L / 2) * (1 - 0.06 * k * k) + 16 * Math.max(0, 1 - k / 0.2) ** 2;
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

  // The stern railing: a rounded rail on posts, rising out of the deck as
  // the ship grows.
  if (p.rail > 0.02) {
    const h = 46 * p.rail;
    const u0 = -1;
    const u1 = -0.62;
    const tube = 8;
    const at = (u: number, dy: number) => {
      const q = plankLocal(p, PLANKS - 1, u);
      return { x: q.x, y: q.y - dy };
    };
    // The rail sits a little higher at the stern and overhangs it.
    const railAt = (f: number, dy: number) => {
      const q = at(lerp(u0, u1, f), h + 6 * (1 - f) * p.rail - dy);
      return { x: q.x - 8 * (1 - f) ** 3, y: q.y };
    };
    const n = 28;
    const top = Array.from({ length: n }, (_, j) => railAt(j / (n - 1), 0));
    const bot = Array.from({ length: n }, (_, j) => railAt(1 - j / (n - 1), tube));
    const cap = (a: Vec, b: Vec, dir: number) => {
      const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const r = Math.hypot(b.x - a.x, b.y - a.y) / 2;
      const a0 = Math.atan2(a.y - c.y, a.x - c.x);
      return Array.from({ length: 9 }, (_, j) => {
        const ang = a0 + dir * Math.PI * (j / 8);
        return { x: c.x + r * Math.cos(ang), y: c.y + r * Math.sin(ang) };
      });
    };
    out.push({
      kind: "rail",
      idx: 0,
      pts: [
        ...top,
        ...cap(top[n - 1], bot[0], 1).slice(1),
        ...bot.slice(1),
        ...cap(bot[n - 1], top[0], 1).slice(1),
      ].map(W),
    });
    // Posts in pairs, closer together toward the stern.
    for (let k = 0; k < 6; k++) {
      const f = 0.04 + 0.92 * (k / 5) ** 1.2;
      const base = at(lerp(u0, u1, f), 0);
      const topY = railAt(f, tube).y;
      for (const d of [-1.8, 1.8])
        out.push({
          kind: "rail",
          idx: 1 + k * 2 + (d > 0 ? 1 : 0),
          pts: [
            { x: base.x + d, y: base.y },
            { x: base.x + d, y: topY },
          ].map(W),
        });
    }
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

  // The jib: a cloth fan hung from the main sail's leech, its lines gathered
  // at the bow. It unfolds downward from the head, out of a single stay.
  if (p.jib > 0.01) {
    const leech = sail(1, 48);
    const head = leech[19];
    const tack = { x: B.x - 4, y: B.y - 6 };
    const clew = leech[leech.length - 1];
    const open = p.jib;
    /** A point on the main sail's leech below the head, s in [0, 1]. */
    const onLeech = (s: number) => {
      const f = 19 + s * (leech.length - 1 - 19);
      const i = Math.min(leech.length - 2, Math.floor(f));
      return { x: lerp(leech[i].x, leech[i + 1].x, f - i), y: lerp(leech[i].y, leech[i + 1].y, f - i) };
    };
    for (let j = 0; j < JIBS; j++) {
      const s = (j / (JIBS - 1)) * open;
      const e = onLeech(s);
      const dx = tack.x - e.x;
      const dy = tack.y - e.y;
      const len = Math.hypot(dx, dy);
      // Belly away from the hull: strong for the long upper lines, slight below.
      const belly = len * lerp(0.16, 0.05, s);
      const c = { x: (e.x + tack.x) / 2 + (dy / len) * belly, y: (e.y + tack.y) / 2 - (dx / len) * belly };
      out.push({ kind: "jib", idx: j, pts: quad(e, c, tack, 40).map(W) });
    }
    // Fine rigging: a knot where it hangs from the main sail, a sheet from
    // the clew down to the deck, a lashing at the bow.
    out.push({ kind: "knot", idx: 0, thin: true, pts: ring(W(head), 3.2 * p.scale) });
    if (open > 0.6) {
      const deckPt = { x: clew.x + 30, y: deck(0.42) - 2 };
      out.push({ kind: "rig", idx: 0, thin: true, pts: [clew, deckPt].map(W) });
      out.push({ kind: "knot", idx: 1, thin: true, pts: ring(W(tack), 3.2 * p.scale) });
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

