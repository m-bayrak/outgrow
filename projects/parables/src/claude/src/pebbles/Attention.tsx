// SHOT 9 (6.3–7.5 s, 1.2 s at 60 fps): red dimension, the lines of attention.
// Drawn in vector after Codex's clean plate of concept B with the new pinch gesture
// (references/images/pebbles-shot-09-b0-attention-hand-variant.png, study f9b): scripts/prep-vector9.py traces
// its white lines into attentionLines.ts, so they stay sharp at any zoom; the ground is our red, the two
// pebbles in the bag are frame 0's. The soul sparks at her pinch, slides into the bag's mouth, down through
// the bag past the two black pebbles and out along the stream onto the field of pebbles. The lines themselves
// turn orange where it passes (an orange copy under a travelling mask), with a soft glow and a fading trail.
// Three framings with cuts that speed up (0.5 s, 0.35 s, 0.35 s): her hand at the mouth, the bag, the whole
// path to the field.

import React from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LINES } from "./attentionLines";

const RED = "#8a0c13"; // the red dimension, as in SHOT 3
const ORANGE = "#ff6a00";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type P = [number, number];
// the two black pebbles in the bag (plate coordinates, width), drawn with frame 0's pebble
const PEBBLES: [number, number, number][] = [
  [480, 945, 138],
  [614, 985, 142],
];
const PEB = { w: 315, h: 228, x: 354, y: 399 }; // the pebble's box inside f0/png/pebble.png (1024 px)
const ALL = LINES.join("");

// The soul's path in plate coordinates: the pinch, the mouth, down through the bag, the stream, the field.
const PATH: P[] = [
  [440, 462], [520, 482], [590, 525], [602, 640], [585, 780], [555, 905], [548, 1040],
  [505, 1150], [405, 1222], [285, 1292], [185, 1375], [118, 1450],
];
const SEG = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1]));
const LEN = SEG.reduce((a, b) => a + b, 0);
/** The point at fraction u (0–1) of the path's length. */
const along = (u: number): P => {
  let d = Math.max(0, Math.min(1, u)) * LEN;
  for (let i = 0; i < SEG.length; i++) {
    if (d <= SEG[i] || i === SEG.length - 1) {
      const k = Math.min(1, d / SEG[i]);
      return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * k, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * k];
    }
    d -= SEG[i];
  }
  return PATH[PATH.length - 1];
};

// The three framings: start and end of each cut (s), and the camera (scale about a plate point).
const CUTS = [
  { from: 0, to: 0.5, cam: [[2.0, 470, 520], [2.15, 520, 540]] },
  { from: 0.5, to: 0.85, cam: [[1.35, 560, 860], [1.45, 545, 940]] },
  { from: 0.85, to: 1.2, cam: [[1.0, 540, 960], [1.05, 420, 1100]] },
] as const;

// The soul's progress along the path over time: it waits at the pinch, then speeds up.
const progress = (t: number) =>
  interpolate(t, [0, 0.22, 0.5, 0.85, 1.12], [0, 0, 0.13, 0.62, 1], { ...cl, easing: Easing.inOut(Easing.sin) });

const Soul: React.FC<{ at: P; t: number; s: number }> = ({ at, t, s }) => {
  const pulse = 1 + 0.18 * Math.sin(t * 34);
  return (
    <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`}>
      <circle r={90 * pulse} fill="url(#halo)" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = i * 1.257 + t * 9 + Math.sin(i * 7.1) * 0.6;
        const r0 = 18 + ((t * 140 + i * 13) % 26);
        return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 16)} y2={Math.sin(a) * (r0 + 16)} stroke={ORANGE} strokeWidth={4} strokeLinecap="round" />;
      })}
      <circle r={9} fill="#fff3df" />
    </g>
  );
};

export const Attention: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cut = CUTS.find((c) => t < c.to) ?? CUTS[2];
  const k = interpolate(t, [cut.from, cut.to], [0, 1], cl);
  const [s, cx, cy] = cut.cam[0].map((v, i) => v + (cut.cam[1][i] - v) * k);
  const camT = `translate(${540 - cx * s} ${960 - cy * s}) scale(${s})`;

  const u = progress(t);
  const soul = along(u);
  const born = interpolate(t, [0.04, 0.14], [0, 1], { ...cl, easing: Easing.out(Easing.back(3)) });
  // the orange flash: a travelling mask, bright at the soul with a fading trail behind it
  const N = 14;
  const trail = Array.from({ length: N }, (_, i) => {
    const [x, y] = along(u - i * 0.035);
    return { x, y, r: 170 - i * 6, a: (1 - i / N) * born };
  });
  // when the soul reaches the field, the pebbles there flash
  const field = interpolate(t, [1.0, 1.2], [0, 1], { ...cl, easing: Easing.out(Easing.quad) });

  return (
    <AbsoluteFill style={{ backgroundColor: RED, overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="halo">
            <stop offset="0" stopColor={ORANGE} stopOpacity={0.95} />
            <stop offset="0.35" stopColor={ORANGE} stopOpacity={0.45} />
            <stop offset="1" stopColor={ORANGE} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="dot">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.45" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity={0} />
          </radialGradient>
          <mask id="trail" maskUnits="userSpaceOnUse" x={-200} y={-200} width={1480} height={2320}>
            {trail.map((p, i) => (p.a > 0 ? <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="url(#dot)" opacity={p.a} /> : null))}
            {field > 0 && <circle cx={160} cy={1420} r={160 + 520 * field} fill="url(#dot)" opacity={Math.min(1, field * 1.4)} />}
          </mask>
          <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={18} />
          </filter>
        </defs>
        <g transform={camT}>
          <g transform="scale(0.3333333)">
            <path d={ALL} fill="#fff" />
          </g>
          <g mask="url(#trail)">
            <g transform="scale(0.3333333)" filter="url(#glow)" opacity={0.8}>
              <path d={ALL} fill={ORANGE} />
            </g>
            <g transform="scale(0.3333333)">
              <path d={ALL} fill={ORANGE} />
            </g>
          </g>
          {PEBBLES.map(([x, y, w], i) => {
            const k = w / PEB.w;
            return <image key={i} href={staticFile("f0/png/pebble.png")} x={x - (PEB.x + PEB.w / 2) * k} y={y - (PEB.y + PEB.h / 2) * k} width={1024 * k} height={1024 * k} />;
          })}
          {born > 0 && <Soul at={soul} t={t} s={born / Math.sqrt(s)} />}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
