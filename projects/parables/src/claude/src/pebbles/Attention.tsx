// SHOT 9 (6.3–7.5 s, 1.2 s at 60 fps): red dimension, the lines of attention.
// Drawn in vector. Her hand and the field's pebbles are traced from Codex's clean plate of concept B with the
// pinch (references/images/pebbles-shot-09-b0-attention-hand-variant.png, study f9b) by scripts/prep-vector9.py
// (attentionLines.ts); the bag is Codex's own vector bag, closed, without the plate's stream
// (references/images/pebbles-shot-09-bag-alone-codex.svg → scripts/prep-bag9.py → bagLines.ts).
// The ground is our red, the two black pebbles in the bag are frame 0's.
// Her hand carries the soul to the bag's mouth and lets it go; the soul jumps in and runs down through the bag
// (the lines turn orange behind it); then the field's pebbles pour out of the bag's lower left, half
// transparent while they fly, and the soul rides one of them onto the path, where they flash. One continuous
// camera move from her hand down to the whole field.

import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FIELD, HAND } from "./attentionLines";
import { BAG_SVG, BAG_W } from "./bagLines";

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

const PINCH: P = [440, 462]; // between her fingertips
const MOUTH: P = [595, 520];
const DOWN: P[] = [
  MOUTH,
  [600, 640],
  [585, 780],
  [560, 905],
  [520, 1060],
  [450, 1180],
]; // through the bag
const SPOUT: P = [450, 1180]; // the pebbles leave the bag at its lower left
const BEND: P = [330, 1290]; // the control point of every flight
const BAG_K = 1080 / BAG_W; // Codex's bag is drawn on a 941 px wide canvas
const BAG_BASE: P = [568, 1240]; // the bag's bottom: it squeezes from here as it pours

const T_LET = 0.42; // her fingers let the soul go
const T_IN = 0.58; // the soul is in the mouth
const T_DOWN = 0.74; // it has run down through the bag
const T_POUR = [0.7, 1.0]; // the pebbles leave the bag in this window
const FLY = 0.28;

/** Her hand: in from the upper left to the mouth, then a small recoil and out of the frame. */
const handAt = (t: number) => {
  const a = Easing.out(Easing.cubic)(Math.min(1, t / T_LET));
  const b = Easing.in(Easing.cubic)(interpolate(t, [T_LET, 0.95], [0, 1], cl));
  return {
    x: -110 * (1 - a) - 260 * b,
    y: -90 * (1 - a) - 560 * b,
    r: -6 * (1 - a) - 10 * b,
  };
};

const lerp = (a: P, b: P, k: number): P => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
];
const quad = (a: P, c: P, b: P, k: number): P =>
  lerp(lerp(a, c, k), lerp(c, b, k), k);
const along = (pts: P[], u: number): P => {
  const seg = pts
    .slice(1)
    .map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = Math.max(0, Math.min(1, u)) * seg.reduce((x, y) => x + y, 0);
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1)
      return lerp(pts[i], pts[i + 1], Math.min(1, d / seg[i]));
    d -= seg[i];
  }
  return pts[pts.length - 1];
};

// each field pebble: when it leaves the bag (nearer ones first) and a small seeded wobble of its flight
const LEAD = FIELD.reduce(
  (best, p, i) =>
    Math.hypot(p.x - 200, p.y - 1400) <
    Math.hypot(FIELD[best].x - 200, FIELD[best].y - 1400)
      ? i
      : best,
  0,
);
const FLIGHTS = FIELD.map((p, i) => {
  const far = Math.hypot(p.x - BEND[0], p.y - BEND[1]) / 520;
  const jitter = Math.sin(i * 12.9898) * 43758.5453;
  const j = jitter - Math.floor(jitter);
  const start =
    i === LEAD
      ? T_DOWN
      : T_POUR[0] + (T_POUR[1] - T_POUR[0]) * Math.min(1, far * 0.7 + j * 0.3);
  return {
    start,
    dur: i === LEAD ? 0.32 : FLY,
    bend: [BEND[0] + (j - 0.5) * 120, BEND[1] + (j - 0.5) * 60] as P,
  };
});
const flightAt = (i: number, t: number) => {
  const f = FLIGHTS[i];
  const k = (t - f.start) / f.dur;
  const target: P = [FIELD[i].x, FIELD[i].y];
  if (k <= 0) return null;
  const e = Easing.out(Easing.quad)(Math.min(1, k));
  return { at: quad(SPOUT, f.bend, target, e), k: Math.min(1, k) };
};

/** Where the soul is at time t. */
const soulAt = (t: number): P => {
  if (t <= T_LET) {
    const h = handAt(t);
    return [PINCH[0] + h.x, PINCH[1] + h.y];
  }
  if (t <= T_IN) {
    const k = Easing.inOut(Easing.sin)((t - T_LET) / (T_IN - T_LET));
    return quad(PINCH, [540, 380], MOUTH, k);
  }
  if (t <= T_DOWN)
    return along(DOWN, Easing.in(Easing.sin)((t - T_IN) / (T_DOWN - T_IN)));
  const lead = flightAt(LEAD, t);
  if (!lead) return DOWN[DOWN.length - 1];
  return [lead.at[0], lead.at[1] - 26];
};
const T_LAND = FLIGHTS[LEAD].start + FLIGHTS[LEAD].dur;

// the camera: scale about a plate point, one continuous move from her hand down to the field
const CAM_T = [0, 0.45, 0.8, 1.2];
const CAM_S = [2.0, 1.6, 1.2, 0.95];
const CAM_X = [460, 580, 540, 440];
const CAM_Y = [470, 650, 930, 1060];

const Soul: React.FC<{ at: P; t: number; s: number }> = ({ at, t, s }) => {
  const pulse = 1 + 0.18 * Math.sin(t * 34);
  return (
    <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`}>
      <circle r={90 * pulse} fill="url(#halo)" />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = i * 1.257 + t * 9 + Math.sin(i * 7.1) * 0.6;
        const r0 = 18 + ((t * 140 + i * 13) % 26);
        return (
          <line
            key={i}
            x1={Math.cos(a) * r0}
            y1={Math.sin(a) * r0}
            x2={Math.cos(a) * (r0 + 16)}
            y2={Math.sin(a) * (r0 + 16)}
            stroke={ORANGE}
            strokeWidth={4}
            strokeLinecap="round"
          />
        );
      })}
      <circle r={9} fill="#fff3df" />
    </g>
  );
};

export const Attention: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const tc = Easing.inOut(Easing.sin)(Math.min(1, t / 1.2)) * 1.2;
  const s = interpolate(tc, CAM_T, CAM_S, cl);
  const cx = interpolate(tc, CAM_T, CAM_X, cl);
  const cy = interpolate(tc, CAM_T, CAM_Y, cl);
  const camT = `translate(${540 - cx * s} ${960 - cy * s}) scale(${s})`;

  const hand = handAt(t);
  const squeeze = Math.sin(
    Math.PI * interpolate(t, [T_POUR[0] - 0.05, T_POUR[1] + 0.12], [0, 1], cl),
  );
  const soul = soulAt(t);
  const born = interpolate(t, [0.02, 0.12], [0, 1], {
    ...cl,
    easing: Easing.out(Easing.back(3)),
  });
  // the orange on the hand and the bag: a travelling mask along the soul's own past positions
  const N = 14;
  const trail = Array.from({ length: N }, (_, i) => ({
    at: soulAt(Math.max(0, t - i * 0.03)),
    r: 170 - i * 6,
    a: (1 - i / N) * born,
  }));
  const land = interpolate(t, [T_LAND, T_LAND + 0.06, 1.2], [0, 1, 0.6], cl);
  const ripple = interpolate(t, [T_LAND, 1.2], [0, 1], cl);

  return (
    <AbsoluteFill style={{ backgroundColor: RED, overflow: "hidden" }}>
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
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
          <mask
            id="trail"
            maskUnits="userSpaceOnUse"
            x={-1500}
            y={-1500}
            width={4000}
            height={5000}
          >
            {trail.map((p, i) =>
              p.a > 0 ? (
                <circle
                  key={i}
                  cx={p.at[0]}
                  cy={p.at[1]}
                  r={p.r}
                  fill="url(#dot)"
                  opacity={p.a}
                />
              ) : null,
            )}
          </mask>
          <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation={18} />
          </filter>
        </defs>
        <g transform={camT}>
          {/* the bag, with the orange running through its lines behind the soul; it squeezes as it pours */}
          <g
            transform={`translate(${BAG_BASE[0]} ${BAG_BASE[1]}) scale(${1 + squeeze * 0.03} ${1 - squeeze * 0.05}) translate(${-BAG_BASE[0]} ${-BAG_BASE[1]})`}
          >
            <g
              transform={`scale(${BAG_K})`}
              color="#fff"
              dangerouslySetInnerHTML={{ __html: BAG_SVG }}
            />
            <g mask="url(#trail)">
              <g
                transform={`scale(${BAG_K})`}
                color={ORANGE}
                filter="url(#glow)"
                opacity={0.8}
                dangerouslySetInnerHTML={{ __html: BAG_SVG }}
              />
              <g
                transform={`scale(${BAG_K})`}
                color={ORANGE}
                dangerouslySetInnerHTML={{ __html: BAG_SVG }}
              />
            </g>
          </g>
          {PEBBLES.map(([x, y, w], i) => {
            const k = w / PEB.w;
            return (
              <image
                key={i}
                href={staticFile("f0/png/pebble.png")}
                x={x - (PEB.x + PEB.w / 2) * k}
                y={y - (PEB.y + PEB.h / 2) * k}
                width={1024 * k}
                height={1024 * k}
              />
            );
          })}
          {/* the field's pebbles pour out of the bag along the stream */}
          {FIELD.map((p, i) => {
            const f = flightAt(i, t);
            if (!f) return null;
            const sc = 0.7 + 0.3 * f.k;
            const op =
              f.k < 1
                ? 0.6
                : 0.6 +
                  0.4 *
                    Math.min(1, (t - FLIGHTS[i].start - FLIGHTS[i].dur) / 0.08);
            // orange where the soul passes, and a ripple out from where it lands
            const near = Math.max(
              0,
              1 - Math.hypot(f.at[0] - soul[0], f.at[1] - soul[1]) / 140,
            );
            const dist = Math.hypot(p.x - FIELD[LEAD].x, p.y - FIELD[LEAD].y);
            const wave =
              land > 0
                ? Math.max(0, 1 - Math.abs(dist - ripple * 520) / 120) * land
                : 0;
            const hot = Math.min(
              1,
              near + wave + (i === LEAD && land > 0 ? 1 : 0),
            );
            return (
              <g
                key={i}
                transform={`translate(${f.at[0]} ${f.at[1]}) scale(${sc / 3}) translate(${-p.x * 3} ${-p.y * 3})`}
                opacity={op}
              >
                <path
                  d={p.d}
                  fill={
                    hot > 0.02
                      ? `rgb(255,${Math.round(255 - 149 * hot)},${Math.round(255 * (1 - hot))})`
                      : "#fff"
                  }
                />
              </g>
            );
          })}
          {/* her hand carries the soul in, lets it go and leaves */}
          <g
            transform={`translate(${hand.x} ${hand.y}) rotate(${hand.r} ${PINCH[0]} ${PINCH[1]})`}
          >
            <g transform="scale(0.3333333)">
              <path d={HAND} fill="#fff" />
            </g>
            <g
              opacity={interpolate(
                t,
                [0.05, 0.2, T_LET, T_LET + 0.15],
                [0, 1, 1, 0],
                cl,
              )}
            >
              <g transform="scale(0.3333333)" filter="url(#glow)" opacity={0.7}>
                <path d={HAND} fill={ORANGE} />
              </g>
            </g>
          </g>
          {born > 0 && <Soul at={soul} t={t} s={born / Math.sqrt(s)} />}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
