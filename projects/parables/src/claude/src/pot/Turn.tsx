// THE TURN (1.6 s): the red dimension turns the lake by 90 degrees. The man becomes the pot, the lamp becomes the
// fire, the lake becomes the air between them; the distance stays 760 px throughout.
// Before: man at (160, 960), lamp at (920, 960). After: pot at (540, 580), fire at (540, 1340).
// 0–0.3 s the soul pulls one line of the water taut; 0.3–1.0 the turn; 0.65–1.1 the morphs; 1.1–1.5 the rest clears.

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ease, easeOut, Fire, K, lerp, lerpP, Lamp, MAN, P, POT, poly, resample, rot, Soul, span } from "./sketch";

export const TURN_S = 1.6;

const N = 96;
const MAN_N = resample(MAN, N);
const POT_N = resample(POT, N);
const LINES = 11;
const PTS = 40;
const X0 = 40;
const X1 = 1040;
const TAUT: [number, number] = [256, 898];

const wave = (x: number, i: number, t: number) => 7 * Math.sin(x * 0.018 + i * 1.3 + t * 3) + 3 * Math.sin(x * 0.05 - t * 2 + i);

/** The turn at time t (s). `ground` black is the same picture before the cut into red, with no soul. */
export const TurnScene: React.FC<{ t: number; ground?: "red" | "black" }> = ({ t, ground = "red" }) => {
  const red = ground === "red";
  const p = red ? easeOut(span(t, 0.08, 0.3)) : 0; // tautness
  const th = 90 * ease(span(t, 0.3, 1.0));
  const m = ease(span(t, 0.65, 1.1));
  const c = ease(span(t, 1.1, 1.5));
  const A = rot([160, 960], th);
  const B = rot([920, 960], th);

  // The water: line 0 is the surface; between the man and the lamp it becomes the measure.
  const water = Array.from({ length: LINES }, (_, i) =>
    Array.from({ length: PTS }, (_, k) => {
      const x = X0 + ((X1 - X0) * k) / (PTS - 1);
      const y = 960 + 26 * (i + 0.6) + wave(x, i, t) * (1 - i * 0.04);
      const heat: P = [540 + (i - 5) * 16 + 6 * Math.sin(k * 0.6 + t * 8 + i), 640 + (k * 560) / (PTS - 1)];
      return lerpP(rot([x, y], th), heat, c);
    }),
  );
  const surf = (from: number, to: number, amp: number) =>
    Array.from({ length: 24 }, (_, k) => {
      const x = from + ((to - from) * k) / 23;
      return rot([x, 958 + wave(x, -1, t) * amp], th);
    });
  const end0 = lerpP(rot([TAUT[0], 958], th), [540, 596], m);
  const end1 = lerpP(rot([TAUT[1], 958], th), [540, 1222], m);
  const dir: P = [(end1[0] - end0[0]) / 760, (end1[1] - end0[1]) / 760];
  const nrm: P = [-dir[1], dir[0]];
  const tick = (e: P) => poly([[e[0] - nrm[0] * 22, e[1] - nrm[1] * 22], [e[0] + nrm[0] * 22, e[1] + nrm[1] * 22]]);

  const body = MAN_N.map((q, i) => lerpP(q, POT_N[i], m)).map(([x, y]) => [A[0] + x, A[1] + y] as P);
  const near = [lerpP(rot([-20, 924], th), [540, -40], m), lerpP(rot([90, 962], th), [540, A[1] - 182], m)];

  // The soul: dives onto the surface, rides the taut line to the lamp, and becomes the flame.
  const dive = easeOut(span(t, 0, 0.24));
  const ride = ease(span(t, 0.3, 0.85));
  const onLine = lerpP(end0, end1, lerp(0.45, 0.9, ride));
  const soul = lerpP([1000, 260], onLine, dive);

  return (
    <AbsoluteFill style={{ backgroundColor: red ? K.red : K.black }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {water.map((pts, i) => (
          <path key={i} d={poly(pts)} fill="none" stroke={K.white} strokeWidth={3} opacity={lerp(0.7 - i * 0.04, 0.35, c)} strokeLinecap="round" />
        ))}
        <path d={poly(surf(X0, TAUT[0], 1))} fill="none" stroke={K.white} strokeWidth={4} opacity={1 - p} />
        <path d={poly(surf(TAUT[1], X1, 1))} fill="none" stroke={K.white} strokeWidth={4} opacity={1 - p} />
        <path d={poly(near)} fill="none" stroke={K.white} strokeWidth={5} strokeLinecap="round" />
        <path d={poly([rot([960, 962], th), rot([1100, 924], th)])} fill="none" stroke={K.white} strokeWidth={5} opacity={1 - m} />
        {p < 1 ? <path d={poly(surf(TAUT[0], TAUT[1], 1 - p))} fill="none" stroke={K.white} strokeWidth={4} /> : null}
        {p > 0 ? (
          <g opacity={p}>
            <path d={poly([end0, end1])} stroke={K.white} strokeWidth={7} strokeLinecap="round" />
            <path d={tick(end0)} stroke={K.white} strokeWidth={6} strokeLinecap="round" />
            <path d={tick(end1)} stroke={K.white} strokeWidth={6} strokeLinecap="round" />
          </g>
        ) : null}

        {/* the man, then the pot */}
        <path d={poly(body, true)} fill={red ? K.red : K.black} stroke={K.white} strokeWidth={6} strokeLinejoin="round" />
        <g opacity={1 - m}>
          <circle cx={A[0] - 15} cy={A[1] - 152} r={5} fill={K.white} />
          <circle cx={A[0] + 15} cy={A[1] - 152} r={5} fill={K.white} />
          <path d={`M${A[0] - 18} ${A[1] - 122} l6 22 M${A[0]} ${A[1] - 118} l0 24 M${A[0] + 18} ${A[1] - 122} l-6 22`} stroke={K.white} strokeWidth={3} />
        </g>

        {/* the lamp, then the fire */}
        <g opacity={1 - m}>
          <Lamp x={B[0]} y={B[1]} post={lerp(220, 40, m)} />
        </g>
        <Fire x={B[0]} y={B[1]} t={t} s={lerp(0.3, 1, m)} o={m} />

        {red ? <Soul x={soul[0]} y={soul[1]} r={lerp(20, 34, span(t, 0.6, 0.9))} o={1 - m} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

/** The turn alone, with `lead` s of the same lake on black before the cut and `tail` s held after it. */
export const PotTurn: React.FC<{ lead?: number; tail?: number }> = ({ lead = 0.4, tail = 0.5 }) => {
  const s = useCurrentFrame() / 60;
  if (s < lead) return <TurnScene t={s * 0.25} ground="black" />;
  return <TurnScene t={Math.min(s - lead, TURN_S + tail)} />;
};
