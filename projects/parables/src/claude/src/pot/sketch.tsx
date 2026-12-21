// Rough-film helpers for "The pot above the fire" (version 02): plain outlines, no detail.
// These are placeholders for timing and angles only; the real shots come from the model sheet.

import React from "react";
import { fontFamily } from "../pebbles/draw";

export const W = 1080;
export const H = 1920;
export const FPS = 60;

export const K = {
  black: "#000000",
  red: "#8a0c13",
  white: "#ffffff",
  orange: "#ff6a00",
  crimson: "#c8102e",
  dim: "rgba(255,255,255,0.35)",
};

export type P = [number, number];

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** 0→1 over [a, b] in seconds, clamped. */
export const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerpP = (a: P, b: P, k: number): P => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

export const rot = (p: P, deg: number, c: P = [540, 960]): P => {
  const r = (deg * Math.PI) / 180;
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  return [c[0] + dx * Math.cos(r) - dy * Math.sin(r), c[1] + dx * Math.sin(r) + dy * Math.cos(r)];
};

export const poly = (pts: P[], close = false) =>
  pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + (close ? " Z" : "");

/** Resample a closed polygon to n points spaced evenly by arc length, starting at its first point. */
export const resample = (pts: P[], n: number): P[] => {
  const seg: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    seg.push(l);
    total += l;
  }
  const out: P[] = [];
  let i = 0;
  let acc = 0;
  for (let k = 0; k < n; k++) {
    const d = (k / n) * total;
    while (acc + seg[i] < d) {
      acc += seg[i];
      i++;
    }
    out.push(lerpP(pts[i], pts[(i + 1) % pts.length], (d - acc) / (seg[i] || 1)));
  }
  return out;
};

export const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n: number): P[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as P;
  });

export const ln = { fill: "none", stroke: K.white, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Soft orange glow plus a hot core: the soul. */
export const Soul: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 22, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r * 3.2} fill={K.orange} opacity={0.18} />
    <circle cx={x} cy={y} r={r * 1.8} fill={K.orange} opacity={0.35} />
    <circle cx={x} cy={y} r={r} fill={K.orange} />
    <circle cx={x} cy={y} r={r * 0.4} fill="#fff3e6" />
  </g>
);

/** A label in the corner saying which shot and line this is (rough film only). */
export const Slate: React.FC<{ n: string; note: string }> = ({ n, note }) => (
  <div style={{ position: "absolute", left: 40, top: 40, fontFamily, fontSize: 26, color: "rgba(255,255,255,0.45)", letterSpacing: 1 }}>
    {n} · {note}
  </div>
);

/** Inter Tight 800 caption; words wrapped in *stars* turn orange. */
export const Caption: React.FC<{ text: string; y: number; size?: number; o?: number }> = ({ text, y, size = 84, o = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: 60,
      right: 60,
      top: y,
      textAlign: "center",
      fontFamily,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.02,
      color: K.white,
      opacity: o,
      textTransform: "uppercase",
    }}
  >
    {text.split(/(\*[^*]+\*)/).map((s, i) =>
      s.startsWith("*") ? (
        <span key={i} style={{ color: K.orange }}>
          {s.slice(1, -1)}
        </span>
      ) : (
        <span key={i}>{s}</span>
      ),
    )}
  </div>
);

// ---- The cast as plain shapes (heights from the Pebbles canon: king 100, girl 125, father 140) ----

/** Head and shoulders of the father above the water; origin at the waterline, centre of his chest. */
export const MAN: P[] = [
  ...arc(0, -150, 45, -90, 60, 12),
  [24, -100], [60, -88], [88, -60], [96, -20], [96, 0],
  [-96, 0], [-96, -20], [-88, -60], [-60, -88], [-24, -100],
  ...arc(0, -150, 45, 120, 270, 12).slice(0, -1),
];

/** The pot, hanging; origin at the bottom of its belly. */
export const POT: P[] = [
  [0, -170], [80, -170], [96, -182], [106, -166], [100, -150], [128, -110], [140, -66], [126, -24], [76, 2], [0, 10],
  [-76, 2], [-126, -24], [-140, -66], [-128, -110], [-100, -150], [-106, -166], [-96, -182], [-80, -170],
];

/** A standing figure: head, body as a tapering column, optional arm. Origin at the feet. */
export const Figure: React.FC<{
  x: number;
  y: number;
  h: number;
  w?: number;
  crown?: boolean;
  fill?: string;
  stroke?: string;
  arm?: number; // arm angle in degrees from straight down; undefined = no arm
  head?: number; // head tilt
}> = ({ x, y, h, w = 0.32, crown, fill = K.black, stroke = K.white, arm, head = 0 }) => {
  const r = h * 0.075;
  const top = y - h + r * 2;
  const bw = h * w;
  const sh = top + r * 0.4;
  return (
    <g>
      <path
        d={poly([[x - bw * 0.28, sh], [x + bw * 0.28, sh], [x + bw * 0.5, y], [x - bw * 0.5, y]], true)}
        fill={fill}
        stroke={stroke}
        strokeWidth={5}
        strokeLinejoin="round"
      />
      {arm !== undefined ? (
        <line
          x1={x + bw * 0.26}
          y1={sh + r * 0.4}
          x2={x + bw * 0.26 + Math.sin((arm * Math.PI) / 180) * h * 0.38}
          y2={sh + r * 0.4 + Math.cos((arm * Math.PI) / 180) * h * 0.38}
          stroke={stroke}
          strokeWidth={6}
          strokeLinecap="round"
        />
      ) : null}
      <g transform={`rotate(${head} ${x} ${top})`}>
        <circle cx={x} cy={top - r * 0.1} r={r} fill={fill} stroke={stroke} strokeWidth={5} />
        {crown ? (
          <path
            d={poly([[x - r * 0.8, top - r * 0.8], [x - r * 0.8, top - r * 1.7], [x - r * 0.4, top - r * 1.25], [x, top - r * 1.9], [x + r * 0.4, top - r * 1.25], [x + r * 0.8, top - r * 1.7], [x + r * 0.8, top - r * 0.8]], true)}
            fill={K.crimson}
            stroke={stroke}
            strokeWidth={4}
          />
        ) : null}
      </g>
    </g>
  );
};

/** Small round glasses, centred at (x, y). */
export const Glasses: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...ln} strokeWidth={4}>
    <circle cx={-26} cy={0} r={20} fill={K.black} />
    <circle cx={26} cy={0} r={20} fill={K.black} />
    <line x1={-6} y1={-2} x2={6} y2={-2} />
    <line x1={-46} y1={-4} x2={-62} y2={-10} />
    <line x1={46} y1={-4} x2={62} y2={-10} />
  </g>
);

/** A cat sitting, side view; origin at its paws. */
export const Cat: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} {...ln} strokeWidth={4 / s}>
    <path d="M-30 0 C-36 -30 -26 -60 -4 -64 C14 -66 26 -50 24 -26 L22 0 Z" fill={K.black} />
    <circle cx={10} cy={-78} r={17} fill={K.black} />
    <path d="M0 -90 L-2 -106 L10 -94 M18 -92 L24 -106 L26 -88" />
    <path d="M-30 -4 C-56 -6 -62 -30 -50 -44" />
  </g>
);

/** A small fire: two crossed logs and one flame; origin at the bottom of the logs. */
export const Fire: React.FC<{ x: number; y: number; s?: number; t: number; o?: number }> = ({ x, y, s = 1, t, o = 1 }) => {
  const f = 1 + 0.08 * Math.sin(t * 19) + 0.05 * Math.sin(t * 31 + 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d={`M-40 -8 Q-34 ${-70 * f} 0 ${-110 * f} Q34 ${-70 * f} 40 -8 Z`} fill={K.orange} />
      <path d={`M-16 -10 Q-12 ${-40 * f} 0 ${-62 * f} Q12 ${-40 * f} 16 -10 Z`} fill="#ffd2a0" />
      <line x1={-60} y1={0} x2={50} y2={-24} {...ln} strokeWidth={10} />
      <line x1={60} y1={0} x2={-50} y2={-24} {...ln} strokeWidth={10} />
    </g>
  );
};

/** The lamp on its post; origin at the foot of the post. */
export const Lamp: React.FC<{ x: number; y: number; s?: number; post?: number; glow?: number }> = ({ x, y, s = 1, post = 220, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={0} y1={0} x2={0} y2={-post} {...ln} />
    <circle cx={0} cy={-post - 35} r={40} fill={K.orange} opacity={0.25 * glow} />
    <path d={poly([[-22, -post], [22, -post], [22, -post - 60], [-22, -post - 60]], true)} {...ln} fill={K.black} />
    <path d={poly([[-30, -post - 60], [0, -post - 84], [30, -post - 60]])} {...ln} />
    <circle cx={0} cy={-post - 30} r={10} fill={K.orange} opacity={glow} />
  </g>
);
