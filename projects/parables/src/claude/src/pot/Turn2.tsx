// THE TURN, drawn from the film's own pictures (1.6 s). The lines are traced from shot 4 (the father), shot 5 (the
// lamp and the cat) and shot 8B (the pot) by scripts/prep-pot-turn.py.
// 0–0.32 s  X-ray: a scan line runs down shot 4; behind it the picture is red and only its white lines are left.
// 0.3–0.55  the lines gather into one level lake: the father on the left, the lamp on the right.
// 0.45–0.7  the soul dives onto his gaze and pulls it taut into a measure.
// 0.62–1.15 the drawing turns 90 degrees clockwise; the figures stay upright.
// 0.95–1.3  the father becomes the pot, the lamp becomes the fire; 1.15–1.6 the water becomes the heat between them.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FRAME, clip, outer } from "../pebbles/Frame0Layers";
import { ease, easeOut, K, lerp, lerpP, P, poly, resample, rot, Soul, span } from "./sketch";
import TL from "./turn-lines.json";

type Fig = { outer?: number[][]; inner: number[][][] };
const FIG = TL as unknown as { father: Fig; lamp: Fig; pot: Fig };
const pts = (a: number[][]) => a.map((p) => [p[0], p[1]] as P);

// placements: source px -> the level lake ("schematic"), and the pot after the turn
const C: P = [540, 960];
const FATHER = { s: 0.6, anchor: [200, 960] as P, src: [380, 1530] as P }; // the waterline under his shoulders
const LAMP_S4 = { s: 0.13, at: [828, 760] as P }; // the tiny lamp on the horizon of shot 4
const LAMP = { s: 0.9, anchor: [880, 960] as P, src: [690, 1122] as P }; // the foot of its post on the bank
const POT = { s: 1.45, src: [550, 690] as P };
const EYE_S4: P = [446, 1004];
const GLASS_SRC: P = [655, 880];

// the morph: both outlines resampled, started at their top point, in the same direction
const N = 220;
const norm = (o: P[]) => {
  let a = 0;
  for (let i = 0; i < o.length; i++) {
    const p = o[i];
    const q = o[(i + 1) % o.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  const r = a < 0 ? [...o].reverse() : o;
  const s = resample([...r, r[0]], N + 1).slice(0, N);
  let top = 0;
  s.forEach((p, i) => {
    if (p[1] < s[top][1]) top = i;
  });
  return [...s.slice(top), ...s.slice(0, top)];
};
const relF = (p: P): P => [(p[0] - FATHER.src[0]) * FATHER.s, (p[1] - FATHER.src[1]) * FATHER.s];
const relL = (p: P): P => [(p[0] - LAMP.src[0]) * LAMP.s, (p[1] - LAMP.src[1]) * LAMP.s];
const relP = (p: P): P => [(p[0] - POT.src[0]) * POT.s, (p[1] - POT.src[1]) * POT.s];
const F_OUT = norm(pts(FIG.father.outer!)).map(relF);
const P_OUT = norm(pts(FIG.pot.outer!)).map(relP);
const F_IN = FIG.father.inner.map((l) => pts(l));
const L_IN = FIG.lamp.inner.map((l) => pts(l));
const P_IN = FIG.pot.inner.map((l) => pts(l).map(relP));

// source px of shot 4 for a schematic point of the father and the lamp (for the X-ray, before they gather)
const fatherS4 = (p: P): P => p;
const lampS4 = (p: P): P => [LAMP_S4.at[0] + (p[0] - LAMP.src[0]) * LAMP_S4.s, LAMP_S4.at[1] + (p[1] - LAMP.src[1]) * LAMP_S4.s];

const WATER = 12;
const WPTS = 36;
const wave = (x: number, i: number, t: number) => 6 * Math.sin(x * 0.017 + i * 1.3 + t * 3) + 3 * Math.sin(x * 0.05 - t * 2 + i);

const FlameOutline: React.FC<{ x: number; y: number; s: number; t: number; o: number }> = ({ x, y, s, t, o }) => {
  const f = (k: number) => 1 + 0.14 * Math.sin(t * (15 + k * 5) + k) + 0.07 * Math.sin(t * (27 + k * 3) + 2 * k);
  // a flame: round belly, pointed tip that sways
  const flame = (h: number, w: number, k: number) => {
    const H = h * f(k);
    const sw = 10 * Math.sin(t * (8 + k) + k);
    return `M ${-0.6 * w} 0 C ${-1.15 * w} ${-0.28 * H}, ${-0.45 * w} ${-0.6 * H}, ${sw} ${-H} C ${0.45 * w} ${-0.6 * H}, ${1.15 * w} ${-0.28 * H}, ${0.6 * w} 0 Z`;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={6} rx={140} ry={20} fill={K.orange} opacity={0.3} />
      <path d={flame(120, 34, 3)} transform="translate(-52 4)" fill={K.orange} fillOpacity={0.25} stroke={K.white} strokeWidth={3.5 / s} strokeLinejoin="round" />
      <path d={flame(110, 32, 4)} transform="translate(54 4)" fill={K.orange} fillOpacity={0.25} stroke={K.white} strokeWidth={3.5 / s} strokeLinejoin="round" />
      <path d={flame(200, 62, 0)} fill={K.orange} fillOpacity={0.4} stroke={K.white} strokeWidth={5 / s} strokeLinejoin="round" />
      <path d={flame(90, 26, 2)} fill={K.white} fillOpacity={0.9} />
      <path d="M -95 14 L 95 -8 M -95 -8 L 95 14" stroke={K.white} strokeWidth={10 / s} strokeLinecap="round" />
    </g>
  );
};

export const TurnScene2: React.FC<{ t: number }> = ({ t }) => {
  const scan = span(t, 0, 0.36); // the X-ray line
  const scanY = lerp(340, 1860, ease(scan));
  const gather = ease(span(t, 0.3, 0.55));
  const taut = easeOut(span(t, 0.47, 0.66));
  const th = 90 * ease(span(t, 0.62, 1.15));
  const m = ease(span(t, 0.95, 1.3));
  const heat = ease(span(t, 1.15, 1.6));
  const push = lerp(1.05, 1, gather); // shot 4 ended pushed in on the lamp
  const s4 = (p: P): P => [LAMP_S4.at[0] + (p[0] - 828) * push, 742 + (p[1] - 742) * push];

  const A = rot(FATHER.anchor, th, C);
  const B = rot(LAMP.anchor, th, C);
  // a father point: shot 4 px -> the level lake -> upright at the turning anchor
  const fPt = (p: P): P => {
    const r = relF(p);
    return lerpP(s4(fatherS4(p)), [A[0] + r[0], A[1] + r[1]], gather);
  };
  const lPt = (p: P): P => {
    const r = relL(p);
    return lerpP(s4(lampS4(p)), [B[0] + r[0], B[1] + r[1]], gather);
  };

  const body = F_OUT.map((q, i) => {
    const r = lerpP(q, P_OUT[i], m);
    const lake: P = [A[0] + r[0], A[1] + r[1]];
    const src: P = [q[0] / FATHER.s + FATHER.src[0], q[1] / FATHER.s + FATHER.src[1]];
    return lerpP(s4(src), lake, gather);
  });

  // the water: a family of level lines; in shot 4 they spread over its lake, at the end they are the heat
  const water = Array.from({ length: WATER }, (_, i) =>
    Array.from({ length: WPTS }, (_, k) => {
      const x = 40 + (1000 * k) / (WPTS - 1);
      const yS4 = 830 + i * 85 + wave(x, i, t);
      const yLake = 975 + 24 * i + wave(x, i, t) * 0.8;
      const lake = rot([x, lerp(yS4, yLake, gather)], th, C);
      const hx = 540 + (i - WATER / 2) * 14 + 7 * Math.sin(k * 0.6 + t * 8 + i);
      const hy = lerp(A[1] + 30, B[1] - 170, k / (WPTS - 1));
      return lerpP(lake, [hx, hy], heat);
    }),
  );

  // the gaze, pulled taut into a measure; it turns with the drawing and ends between the pot and the fire
  const eye = fPt(EYE_S4);
  const glass = lPt(GLASS_SRC);
  const e0 = lerpP(eye, [540, A[1] + 30], m);
  const e1 = lerpP(glass, [540, B[1] - 170], m);
  const dir: P = [(e1[0] - e0[0]) / Math.hypot(e1[0] - e0[0], e1[1] - e0[1]), (e1[1] - e0[1]) / Math.hypot(e1[0] - e0[0], e1[1] - e0[1])];
  const nrm: P = [-dir[1], dir[0]];
  const tick = (e: P) => poly([[e[0] - nrm[0] * 24, e[1] - nrm[1] * 24], [e[0] + nrm[0] * 24, e[1] + nrm[1] * 24]]);
  const dots = Array.from({ length: 22 }, (_, i) => lerpP(e0, e1, (i + 0.5) / 22));

  const dive = easeOut(span(t, 0.42, 0.56));
  const ride = ease(span(t, 0.62, 1.05));
  const soul = lerpP([980, 300], lerpP(e0, e1, lerp(0.4, 1, ride)), dive);

  const lineW = lerp(3, 4.5, gather);
  const drop = 170 * ease(span(t, 0.62, 1.3)); // after the turn the pair sits lower, centred in the frame
  const below = `polygon(0px ${scanY}px, 1080px ${scanY}px, 1080px 1920px, 0px 1920px)`;
  const above = `polygon(0px 0px, 1080px 0px, 1080px ${scanY}px, 0px ${scanY}px)`;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {/* the red dimension, revealed by the scan */}
      <AbsoluteFill style={{ backgroundColor: K.red, clipPath: scan < 1 ? above : undefined }} />
      {/* shot 4 still below the scan line, in its frame */}
      {scan < 1 && (
        <div style={{ position: "absolute", inset: 0, clipPath: below }}>
          <svg width={1080} height={1920} style={{ position: "absolute" }}>
            <polygon points={outer(FRAME, 14)} fill="none" stroke={K.white} strokeWidth={4} />
          </svg>
          <div style={{ position: "absolute", inset: 0, clipPath: clip(FRAME) }}>
            <div style={{ position: "absolute", inset: 0, transform: `scale(${push})`, transformOrigin: "828px 742px" }}>
              <Img src={staticFile("pot/s4.png")} style={{ width: 1080, height: 1920 }} />
            </div>
          </div>
        </div>
      )}
      <svg width={1080} height={1920} style={{ position: "absolute", clipPath: scan < 1 ? above : undefined }}>
        <g transform={`translate(0 ${drop})`}>
        {water.map((w, i) => (
          <path key={i} d={poly(w)} fill="none" stroke={K.white} strokeWidth={2.5} opacity={lerp(0.55 - i * 0.025, 0.4, heat)} strokeLinecap="round" />
        ))}

        {/* the father, then the pot */}
        <path d={poly(body, true)} fill={K.red} stroke={K.white} strokeWidth={lineW + 1} strokeLinejoin="round" />
        <g opacity={1 - span(t, 0.95, 1.12)}>
          {F_IN.map((l, i) => (
            <path key={i} d={poly(l.map(fPt))} fill="none" stroke={K.white} strokeWidth={lineW * 0.6} strokeLinejoin="round" strokeLinecap="round" />
          ))}
        </g>
        <g opacity={span(t, 1.12, 1.32)}>
          {P_IN.map((l, i) => (
            <path key={i} d={poly(l.map((r) => [A[0] + r[0], A[1] + r[1]] as P))} fill="none" stroke={K.white} strokeWidth={3} strokeLinejoin="round" />
          ))}
          {/* the rope up to the ceiling */}
          <path d={`M 540 ${A[1] + (500 - POT.src[1]) * POT.s} L 540 -40`} stroke={K.white} strokeWidth={4} />
        </g>

        {/* the lamp and the cat, then the fire */}
        <g opacity={1 - span(t, 0.95, 1.2)}>
          {L_IN.map((l, i) => (
            <path key={i} d={poly(l.map(lPt))} fill="none" stroke={K.white} strokeWidth={lerp(1.2, 3, gather)} strokeLinejoin="round" strokeLinecap="round" />
          ))}
        </g>
        <FlameOutline x={B[0]} y={B[1] - 20} s={lerp(0.4, 1, m)} t={t} o={m} />

        {/* the gaze: dotted, then taut */}
        <g opacity={(1 - taut) * span(t, 0.36, 0.46)}>
          {dots.map((d, i) => (
            <circle key={i} cx={d[0]} cy={d[1]} r={6} fill={K.white} />
          ))}
        </g>
        <g opacity={taut * (1 - heat * 0.6)}>
          <path d={poly([e0, e1])} stroke={K.white} strokeWidth={7} strokeLinecap="round" />
          <path d={tick(e0)} stroke={K.white} strokeWidth={6} strokeLinecap="round" />
          <path d={tick(e1)} stroke={K.white} strokeWidth={6} strokeLinecap="round" />
        </g>
        {t > 0.42 && <Soul x={soul[0]} y={soul[1]} r={lerp(20, 32, span(t, 0.6, 0.9))} o={1 - m} />}
        </g>
      </svg>
      {/* the scan line itself */}
      {scan < 1 && <div style={{ position: "absolute", left: 0, top: scanY - 3, width: 1080, height: 6, background: K.orange, boxShadow: `0 0 24px ${K.orange}` }} />}
    </AbsoluteFill>
  );
};
