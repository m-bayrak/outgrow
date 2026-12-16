// SHOT 16 (13.2–16.2 s, 3.0 s at 60 fps): the red dimension, the logic of the ending.
// "HE PROMISED ONE OF EACH." — the promised pair as two contour islands, drawn in code like a topographic map: the
// level sets of a field with two peaks, so the inner lines ring each island and the outer ones merge round the pair.
// The black pebble (frame 0's) drops into the left island; the right one is empty.
// "SO HERS WAS WHITE." — the soul strikes the right island, the lines flash orange and a ripple rolls inward, and a
// white outline of the missing pebble draws itself in its centre.
// The pieces are exported for SHOT 19 (Final.tsx), where the pair returns.
// Recipes from the outgrow-style skill and SHOT 3 (RedBag.tsx): contour field, push, travelling colour, wave, sparks.

import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "./draw";

export const PAIR_FRAMES = 180;

export type Vec = { x: number; y: number };
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const inCubic = (x: number) => Math.pow(clamp(x), 3);
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
export const f1 = (n: number) => n.toFixed(1);

export const RED = "#8a0c13";
export const WHITE = "#ffffff";
export const ORANGE = "#ff6a00";
export const LINE_W = 3.6;

// ---- the field and its contours (computed once) ----
export const L: Vec = { x: 318, y: 1150 };
export const R: Vec = { x: 762, y: 1150 };
const A = 160; // island half-width at r = 1
const B = 146;
const ROT = (-8 / 180) * Math.PI;
const bump = (p: Vec, c: Vec) => {
  const dx = p.x - c.x;
  const dy = p.y - c.y;
  const u = (dx * Math.cos(ROT) + dy * Math.sin(ROT)) / A;
  const v = (-dx * Math.sin(ROT) + dy * Math.cos(ROT)) / B;
  return Math.exp(-(u * u + v * v));
};
const field = (p: Vec) => bump(p, L) + bump(p, R);
// evenly spaced in r for one island: r from 0.62 (round the pebble) to 1.78
const LEVELS = Array.from({ length: 15 }, (_, k) => Math.exp(-Math.pow(0.62 + (k * (1.78 - 0.62)) / 14, 2)));

const GX0 = 0;
const GY0 = 640;
const STEP = 4;
const NX = 270;
const NY = 260;

/** Marching squares: the closed contours of `field` at `level`, as point loops. */
const contours = (level: number): Vec[][] => {
  const val = (i: number, j: number) => field({ x: GX0 + i * STEP, y: GY0 + j * STEP });
  const V: number[][] = Array.from({ length: NX + 1 }, (_, i) => Array.from({ length: NY + 1 }, (_, j) => val(i, j)));
  const pt = new Map<string, Vec>();
  const adj = new Map<string, string[]>();
  const edgePoint = (key: string, a: Vec, va: number, b: Vec, vb: number) => {
    if (!pt.has(key)) {
      const t = (level - va) / (vb - va);
      pt.set(key, { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
    return key;
  };
  const link = (a: string, b: string) => {
    adj.set(a, [...(adj.get(a) ?? []), b]);
    adj.set(b, [...(adj.get(b) ?? []), a]);
  };
  for (let i = 0; i < NX; i++) {
    for (let j = 0; j < NY; j++) {
      const p = [
        { x: GX0 + i * STEP, y: GY0 + j * STEP },
        { x: GX0 + (i + 1) * STEP, y: GY0 + j * STEP },
        { x: GX0 + (i + 1) * STEP, y: GY0 + (j + 1) * STEP },
        { x: GX0 + i * STEP, y: GY0 + (j + 1) * STEP },
      ];
      const v = [V[i][j], V[i + 1][j], V[i + 1][j + 1], V[i][j + 1]];
      const inside = v.map((x) => x > level);
      const idx = (inside[0] ? 1 : 0) | (inside[1] ? 2 : 0) | (inside[2] ? 4 : 0) | (inside[3] ? 8 : 0);
      if (idx === 0 || idx === 15) continue;
      const e = [
        () => edgePoint(`h${i},${j}`, p[0], v[0], p[1], v[1]),
        () => edgePoint(`v${i + 1},${j}`, p[1], v[1], p[2], v[2]),
        () => edgePoint(`h${i},${j + 1}`, p[3], v[3], p[2], v[2]),
        () => edgePoint(`v${i},${j}`, p[0], v[0], p[3], v[3]),
      ];
      const centre = (v[0] + v[1] + v[2] + v[3]) / 4 > level;
      const segs: Record<number, number[][]> = {
        1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]],
        9: [[2, 0]], 11: [[1, 2]], 12: [[1, 3]], 13: [[0, 1]], 14: [[3, 0]],
        5: centre ? [[3, 2], [1, 0]] : [[3, 0], [1, 2]],
        10: centre ? [[0, 3], [2, 1]] : [[0, 1], [2, 3]],
      };
      for (const [a, b] of segs[idx]) link(e[a](), e[b]());
    }
  }
  const seen = new Set<string>();
  const loops: Vec[][] = [];
  for (const start of adj.keys()) {
    if (seen.has(start)) continue;
    const loop: Vec[] = [];
    let prev = "";
    let cur = start;
    while (!seen.has(cur)) {
      seen.add(cur);
      loop.push(pt.get(cur)!);
      const next = (adj.get(cur) ?? []).find((n) => n !== prev && !seen.has(n));
      if (!next) break;
      prev = cur;
      cur = next;
    }
    if (loop.length > 20) loops.push(loop);
  }
  return loops;
};
/** Resample a closed loop to evenly spaced points (smooths the marching-squares steps). */
const resample = (loop: Vec[], spacing = 6): Vec[] => {
  const n = loop.length;
  const len: number[] = [0];
  for (let k = 1; k <= n; k++) len.push(len[k - 1] + Math.hypot(loop[k % n].x - loop[k - 1].x, loop[k % n].y - loop[k - 1].y));
  const total = len[n];
  const m = Math.max(24, Math.round(total / spacing));
  const out: Vec[] = [];
  let k = 0;
  for (let s = 0; s < m; s++) {
    const d = (s / m) * total;
    while (len[k + 1] < d) k++;
    const t = (d - len[k]) / (len[k + 1] - len[k] || 1);
    const a = loop[k];
    const b = loop[(k + 1) % n];
    out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  }
  // two passes of neighbour averaging
  let q = out;
  for (let pass = 0; pass < 2; pass++) q = q.map((p, s) => ({ x: (q[(s + m - 1) % m].x + 2 * p.x + q[(s + 1) % m].x) / 4, y: (q[(s + m - 1) % m].y + 2 * p.y + q[(s + 1) % m].y) / 4 }));
  return q;
};
type Line = { pts: Vec[]; order: number }; // order 0 = innermost
export const LINES: Line[] = LEVELS.flatMap((lv, k) => contours(lv).map((loop) => ({ pts: resample(loop), order: k })));

// ---- the action ----
const DROP = 0.0; // the black pebble lands in the left island
const BEAT2 = 1.4; // "SO HERS WAS WHITE."
export const STRIKE = 1.6; // the soul strikes the right island
const HIT: Vec = { x: R.x + 150, y: R.y - 150 };
const IN_DIR = (() => {
  const d = Math.hypot(R.x - HIT.x, R.y - HIT.y);
  return { x: (R.x - HIT.x) / d, y: (R.y - HIT.y) / d };
})();
export const soulPos = (t: number): Vec => {
  const dt = t - STRIKE;
  if (dt < 0) {
    const k = clamp(-dt / 0.22);
    return { x: HIT.x - IN_DIR.x * 520 * inCubic(k), y: HIT.y - IN_DIR.y * 520 * inCubic(k) };
  }
  const depth = 60 * outCubic(dt / 0.08) * (1 - 0.6 * outCubic((dt - 0.08) / 0.35));
  return { x: HIT.x + IN_DIR.x * depth, y: HIT.y + IN_DIR.y * depth };
};
const WAVE_SPEED = 900;
const WAVE_SIGMA = 60;

type P = Vec & { orange: number };
export const shape = (line: Line, t: number): P[] => {
  const soul = soulPos(t);
  const ds = t - STRIKE;
  const dd = t - DROP;
  const breathe = 1 + 0.004 * Math.sin(t * 7 + line.order);
  return line.pts.map((p0) => {
    const cx = p0.x < 540 ? L.x : R.x;
    let p = { x: cx + (p0.x - cx) * breathe, y: R.y + (p0.y - R.y) * breathe };
    let orange = 0;
    // the drop: a soft white ripple out of the left island
    if (dd > 0) {
      const dx = p.x - L.x;
      const dy = p.y - L.y;
      const dist = Math.hypot(dx, dy) || 1;
      const env = Math.exp(-Math.pow((dist - 80 - 700 * dd) / 50, 2)) * Math.exp(-dd * 2.2);
      p = { x: p.x + (dx / dist) * 12 * env, y: p.y + (dy / dist) * 12 * env };
    }
    if (ds > -0.05) {
      // the soul presses the lines in front of it (they stack, never cross)
      const rx = p.x - soul.x;
      const ry = p.y - soul.y;
      const along = rx * IN_DIR.x + ry * IN_DIR.y;
      const lateral = Math.abs(rx * IN_DIR.y - ry * IN_DIR.x);
      const k = Math.exp(-Math.pow(lateral / 170, 2));
      const gap = 26 + 6 * (LEVELS.length - 1 - line.order);
      // the dent springs back once the soul has struck
      const release = ds > 0.12 ? Math.exp(-(ds - 0.12) * 5) : 1;
      const over = Math.max(0, gap - along) * k * clamp((along + 90) / 60) * release;
      p = { x: p.x + IN_DIR.x * over, y: p.y + IN_DIR.y * over };
      orange = clamp((over / 16) * k) * Math.exp(-Math.max(0, ds) * 1.5);
    }
    if (ds > 0) {
      // the ripple and the orange rolling inward from the hit, and through the whole pair
      const dx = p.x - HIT.x;
      const dy = p.y - HIT.y;
      const dist = Math.hypot(dx, dy) || 1;
      const env = Math.exp(-Math.pow((dist - WAVE_SPEED * ds) / WAVE_SIGMA, 2)) * Math.exp(-ds * 1.4);
      p = { x: p.x + (dx / dist) * 18 * env, y: p.y + (dy / dist) * 18 * env };
      orange = Math.max(orange, clamp(env * 1.4));
    }
    return { x: p.x, y: p.y, orange };
  });
};
export const path = (pts: Vec[]) => pts.map((q, j) => `${j ? "L" : "M"}${f1(q.x)} ${f1(q.y)}`).join("") + "Z";
export const orangeRuns = (pts: P[]) => {
  const levels = 6;
  const runs: { d: string; level: number }[] = [];
  const n = pts.length;
  let cur: { pts: Vec[]; level: number } | null = null;
  for (let k = 0; k <= n; k++) {
    const p = pts[k % n];
    const level = Math.round(p.orange * levels);
    if (cur && (level !== cur.level || k === n)) {
      cur.pts.push(p);
      if (cur.level > 0 && cur.pts.length > 1) runs.push({ d: cur.pts.map((q, j) => `${j ? "L" : "M"}${f1(q.x)} ${f1(q.y)}`).join(""), level: cur.level / levels });
      cur = null;
    }
    if (!cur && k < n) cur = { pts: [p], level };
    else if (cur) cur.pts.push(p);
  }
  return runs;
};
export const sparks = (t: number) => {
  const dt = t - STRIKE;
  if (dt <= 0 || dt > 0.5) return [];
  const base = Math.atan2(-IN_DIR.y, -IN_DIR.x);
  return Array.from({ length: 11 }, (_, k) => {
    const a = base + (hash(k + 1) - 0.5) * 2.6;
    const travel = (900 + 600 * hash(k + 11)) / 4 * (1 - Math.exp(-4 * dt));
    const x = HIT.x + Math.cos(a) * travel;
    const y = HIT.y + Math.sin(a) * travel + 300 * dt * dt;
    const len = 24 + 20 * hash(k + 21);
    return { x1: x, y1: y, x2: x - Math.cos(a) * len, y2: y - Math.sin(a) * len, o: clamp(1 - dt / 0.45) };
  });
};

// the black pebble: frame 0's drawing, cropped from its sheet
export const PEB_IMG = { file: "f0/png/pebble.png", size: 1024, box: [354, 399, 669, 627] } as const;
export const PEB_W = 150;
// the white outline of the missing pebble (the same flattened oval)
export const OUTLINE = (() => {
  const pts: Vec[] = [];
  for (let s = 0; s < 64; s++) {
    const a = (s / 64) * Math.PI * 2;
    const r = 1 + 0.06 * Math.cos(2 * a + 0.6) + 0.03 * Math.cos(3 * a);
    const x = 74 * r * Math.cos(a);
    const y = 50 * r * Math.sin(a) + (Math.sin(a) > 0 ? 3 : 0);
    pts.push({ x: R.x + x * Math.cos(-0.17) - y * Math.sin(-0.17), y: R.y + x * Math.sin(-0.17) + y * Math.cos(-0.17) });
  }
  return path(pts);
})();

const CAP = 108;
const Caption: React.FC<{ t: number }> = ({ t }) => {
  const second = clamp((t - BEAT2) / 0.12);
  const line = (i: number) => 70 + CAP * 0.78 + i * CAP * 1.04;
  const txt = (i: number, children: React.ReactNode, o = 1) => (
    <text x={60} y={line(i)} fontFamily={fontFamily} fontWeight={800} fontSize={CAP} letterSpacing={-CAP * 0.025} fill={WHITE} opacity={o}>
      {children}
    </text>
  );
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {txt(0, "HE PROMISED")}
      {txt(1, "ONE OF EACH.")}
      {second > 0 && txt(2, "SO HERS WAS", second)}
      {second > 0 && txt(3, <tspan fill={ORANGE}>WHITE.</tspan>, second)}
    </svg>
  );
};

export const Pair: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const lines = LINES.map((l) => {
    const pts = shape(l, t);
    return { d: path(pts), runs: orangeRuns(pts) };
  });
  // camera: a jolt on the cut, a slow push on the pair, drifting toward the right island for the strike; a shake
  const push = 1 + 0.05 * outCubic(t / 3);
  const drift = 60 * outCubic((t - 1.2) / 0.8);
  const sh = t > STRIKE ? 8 * Math.exp(-(t - STRIKE) / 0.06) : 0;
  const jolt = 1 + 0.03 * Math.exp(-t * 14);
  const cx = 540 + drift;
  const cy = 1150;
  const cam = `translate(${f1(540 + sh * Math.sin(t * 190))} ${f1(cy + sh * Math.cos(t * 150))}) scale(${(push * jolt).toFixed(4)}) translate(${f1(-cx)} ${-cy})`;
  const soul = soulPos(t);
  const soulOn = t > STRIKE - 0.22 && t < STRIKE + 0.7;
  const soulO = t < STRIKE + 0.35 ? 1 : clamp(1 - (t - STRIKE - 0.35) / 0.35);
  const draw = outCubic((t - STRIKE - 0.12) / 0.35);
  // the black pebble drops in: from a little above and larger, onto the island
  const land = outCubic((t - DROP) / 0.22);
  const [x0, y0, x1, y1] = PEB_IMG.box;
  const ps = (PEB_W / (x1 - x0)) * (1.35 - 0.35 * land);
  return (
    <AbsoluteFill style={{ backgroundColor: RED }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <filter id="soft16" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1480} height={2320}>
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <radialGradient id="halo16">
            <stop offset={0} stopColor={ORANGE} stopOpacity={0.8} />
            <stop offset={1} stopColor={ORANGE} stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform={cam} fill="none" strokeLinejoin="round" strokeLinecap="round">
          <g stroke={WHITE} strokeWidth={LINE_W}>
            {lines.map((l, i) => (
              <path key={i} d={l.d} />
            ))}
          </g>
          {lines.map((l, i) => l.runs.map((r, j) => <path key={`h${i}-${j}`} d={r.d} stroke={ORANGE} strokeWidth={LINE_W * 4} opacity={r.level * 0.4} filter="url(#soft16)" />))}
          {lines.map((l, i) => l.runs.map((r, j) => <path key={`o${i}-${j}`} d={r.d} stroke={ORANGE} strokeWidth={LINE_W * 1.15} opacity={r.level} />))}
          {draw > 0 && (
            <>
              <path d={OUTLINE} stroke={ORANGE} strokeWidth={LINE_W * 5} opacity={0.35 * draw * (1 - outCubic((t - STRIKE - 0.5) / 0.8))} filter="url(#soft16)" />
              <path d={OUTLINE} stroke={WHITE} strokeWidth={LINE_W * 1.8} pathLength={1} strokeDasharray={`${draw} 1`} />
            </>
          )}
          {sparks(t).map((s, k) => (
            <line key={k} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={ORANGE} strokeWidth={4} opacity={s.o} />
          ))}
          {soulOn && (
            <g opacity={soulO}>
              <circle cx={soul.x} cy={soul.y} r={70} fill="url(#halo16)" />
              <circle cx={soul.x} cy={soul.y} r={15} fill={ORANGE} />
              <circle cx={soul.x} cy={soul.y} r={6} fill="#ffd2a8" />
            </g>
          )}
        </g>
      </svg>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: cam.replace(/translate\(([-\d.]+) ([-\d.]+)\)/g, "translate($1px, $2px)") }}>
        <Img
          src={staticFile(PEB_IMG.file)}
          style={{
            position: "absolute",
            width: PEB_IMG.size * ps,
            height: PEB_IMG.size * ps,
            left: L.x - ((x0 + x1) / 2) * ps,
            top: L.y - ((y0 + y1) / 2) * ps - 40 * (1 - land),
            transform: "rotate(-10deg)",
            opacity: clamp((t - DROP) / 0.05),
          }}
        />
      </div>
      <Caption t={t} />
    </AbsoluteFill>
  );
};
