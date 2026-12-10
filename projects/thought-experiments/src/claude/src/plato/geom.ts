// Geometry for Plato's Cave: cameras, shadow bands that wall lines bend around,
// link and chain outlines, waves. Pure functions only.

import { type Vec, TAU, clamp, hash01, rotate } from "../math";

export const W = 1080;
export const H = 1920;

export const add = (a: Vec, b: Vec): Vec => ({ x: a.x + b.x, y: a.y + b.y });
export const sub = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y });
export const scale = (a: Vec, k: number): Vec => ({ x: a.x * k, y: a.y * k });
export const len = (a: Vec) => Math.hypot(a.x, a.y);
export const dir = (ang: number): Vec => ({ x: Math.cos(ang), y: Math.sin(ang) });

/** World → screen: rotate about `c`, zoom, put `c` at the frame centre, then shake. */
export type Cam = { c: Vec; zoom: number; rot?: number; shake?: Vec };
export const ID_CAM: Cam = { c: { x: W / 2, y: H / 2 }, zoom: 1 };
export const toScreen = (cam: Cam) => (p: Vec): Vec => {
  const q = rotate(sub(p, cam.c), cam.rot ?? 0);
  return {
    x: q.x * cam.zoom + W / 2 + (cam.shake?.x ?? 0),
    y: q.y * cam.zoom + H / 2 + (cam.shake?.y ?? 0),
  };
};

/**
 * A chain link (or its shadow) as a stadium: a straight axis of half-length L
 * at angle `ang`, a centre-line at distance `rho` from it, a wire of half-thickness `h`.
 */
export type Link = { c: Vec; ang: number; L: number; rho: number; h: number };

const local = (k: Link, p: Vec) => rotate(sub(p, k.c), -k.ang);
const world = (k: Link, q: Vec) => add(rotate(q, k.ang), k.c);

/** Signed distance to the link's centre-line (negative towards the axis). */
export const linkS = (k: Link, p: Vec) => {
  const q = local(k, p);
  const cx = clamp(q.x, -k.L, k.L);
  return Math.hypot(q.x - cx, q.y) - k.rho;
};

/**
 * Push a point out of the link's wire so lines crowd along both edges of the
 * shadow instead of crossing it. Smooth, monotonic, never tears a line: a line
 * that crosses the wire jumps from one edge to the other under the black fill.
 */
export const pushOutOfLink = (k: Link, p: Vec, margin = 3): Vec => {
  const q = local(k, p);
  const cx = clamp(q.x, -k.L, k.L);
  const dx = q.x - cx;
  const dy = q.y;
  const dist = Math.hypot(dx, dy) || 1e-6;
  const s = dist - k.rho;
  const Hh = k.h + margin;
  let nd: number;
  if (s >= 0) nd = k.rho + Math.sqrt(s * s + Hh * Hh);
  else {
    const r = Math.min(-s, k.rho);
    nd = k.rho - Math.sqrt(r * r + Hh * Hh * (1 - (r / k.rho) ** 2));
  }
  const f = nd / dist;
  return world(k, { x: cx + dx * f, y: dy * f });
};

/** Push a point out of a disc (or capsule from a to b) of radius r: lines part around it. */
export const pushOutOfCapsule = (a: Vec, b: Vec, r: number, p: Vec, strength = 1): Vec => {
  const ab = sub(b, a);
  const L2 = ab.x * ab.x + ab.y * ab.y;
  const t = L2 > 0 ? clamp(((p.x - a.x) * ab.x + (p.y - a.y) * ab.y) / L2) : 0;
  const c = add(a, scale(ab, t));
  const d = sub(p, c);
  const dist = len(d) || 1e-6;
  const nd = Math.sqrt(dist * dist + r * r * strength);
  return add(c, scale(d, nd / dist));
};

/** Stadium outline (closed polygon) of the link at centre-line offset `off`. */
export const stadium = (k: Link, off: number, n = 96): Vec[] => {
  const r = k.rho + off;
  const pts: Vec[] = [];
  const half = Math.floor(n / 2);
  for (let i = 0; i <= half; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / half;
    pts.push(world(k, { x: k.L + r * Math.cos(a), y: r * Math.sin(a) }));
  }
  for (let i = 0; i <= half; i++) {
    const a = Math.PI / 2 + (Math.PI * i) / half;
    pts.push(world(k, { x: -k.L + r * Math.cos(a), y: r * Math.sin(a) }));
  }
  pts.push(pts[0]);
  return pts;
};

/** Point at arc-length fraction u (0…1) round a stadium outline, and its outward normal. */
export const stadiumAt = (k: Link, off: number, u: number): { p: Vec; n: Vec } => {
  const r = k.rho + off;
  const straight = 2 * k.L;
  const arc = Math.PI * r;
  const total = 2 * straight + 2 * arc;
  let s = (((u % 1) + 1) % 1) * total;
  // Bottom straight (left → right), right cap, top straight (right → left), left cap.
  if (s < straight) return { p: world(k, { x: -k.L + s, y: r }), n: rotate({ x: 0, y: 1 }, k.ang) };
  s -= straight;
  if (s < arc) {
    const a = Math.PI / 2 - s / r;
    return { p: world(k, { x: k.L + r * Math.cos(a), y: r * Math.sin(a) }), n: rotate(dir(a), k.ang) };
  }
  s -= arc;
  if (s < straight) return { p: world(k, { x: k.L - s, y: -r }), n: rotate({ x: 0, y: -1 }, k.ang) };
  s -= straight;
  const a = -Math.PI / 2 - s / r;
  return { p: world(k, { x: -k.L + r * Math.cos(a), y: r * Math.sin(a) }), n: rotate(dir(a), k.ang) };
};

/** A ripple ring from a strike: radial displacement and tint at point p. */
export type Wave = { at: Vec; t0: number; amp: number; speed?: number; sigma?: number; life?: number };
export const waveAt = (w: Wave, t: number, p: Vec): { d: Vec; heat: number } => {
  const dt = t - w.t0;
  const life = w.life ?? 1.6;
  if (dt <= 0 || dt > life) return { d: { x: 0, y: 0 }, heat: 0 };
  const sigma = w.sigma ?? 85;
  const R = (w.speed ?? 1100) * dt;
  const v = sub(p, w.at);
  const r = len(v) || 1e-6;
  const g = Math.exp(-(((r - R) / sigma) ** 2)) * Math.exp(-1.3 * dt) * (1 - dt / life);
  return { d: scale(v, (w.amp * g) / r), heat: clamp(g * 1.4) };
};

/** Sparks of one strike: short dashes on arcs, cooling orange → white, gone in ~0.42 s. */
export type Spark = { a: Vec; b: Vec; heat: number; alpha: number };
export const sparksOf = (seed: number, at: Vec, recoil: number, t0: number, t: number, count = 7, size = 1): Spark[] => {
  const dt = t - t0;
  if (dt < 0 || dt > 0.45) return [];
  const out: Spark[] = [];
  for (let j = 0; j < count; j++) {
    const h1 = hash01(seed * 131 + j * 7 + 1);
    const h2 = hash01(seed * 977 + j * 13 + 5);
    const a = recoil + (h1 - 0.5) * 2 * (70 * Math.PI) / 180;
    const v0 = (950 + 650 * h2) * size;
    const k = 4.2;
    const dist = (v0 * (1 - Math.exp(-k * dt))) / k;
    const g = 520 * size;
    const p = { x: at.x + Math.cos(a) * dist, y: at.y + Math.sin(a) * dist + 0.5 * g * dt * dt };
    const vx = Math.cos(a) * v0 * Math.exp(-k * dt);
    const vy = Math.sin(a) * v0 * Math.exp(-k * dt) + g * dt;
    const sp = Math.hypot(vx, vy) || 1;
    const L = (26 + 26 * hash01(seed * 53 + j)) * size * clamp(0.35 + sp / (v0 + 1));
    out.push({
      a: { x: p.x - (vx / sp) * L, y: p.y - (vy / sp) * L },
      b: p,
      heat: 1 - clamp(dt / 0.28),
      alpha: 1 - clamp((dt - 0.18) / 0.26),
    });
  }
  return out;
};

/** Even samples of a polyline function. */
export const sample = (n: number, f: (u: number) => Vec): Vec[] =>
  Array.from({ length: n + 1 }, (_, i) => f(i / n));

export const ellipse = (c: Vec, rx: number, ry: number, rot = 0, n = 72): Vec[] =>
  sample(n, (u) => add(c, rotate({ x: rx * Math.cos(u * TAU), y: ry * Math.sin(u * TAU) }, rot)));

/** Catenary-like sag between two points: a parabola below the chord. */
export const sagCurve = (a: Vec, b: Vec, sag: number) => (u: number): Vec => ({
  x: a.x + (b.x - a.x) * u,
  y: a.y + (b.y - a.y) * u + 4 * sag * u * (1 - u),
});
