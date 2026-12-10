// Shots 12–14: the horizon, the final words, the push into the slack link.

import React from "react";
import { type Vec, TAU, clamp, inCubic, inOutCubic, lerp, outBack, outCubic, progress } from "../math";
import { type Cam, type Link, sagCurve, sample, stadium, toScreen } from "./geom";
import { Lit, ORANGE, Soul, Word, d, fontFamily, lineProps } from "./draw";
import { DURATION, T } from "./timeline";

const HZ = 900; // horizon line
const LINK_C = { x: 540, y: 968 };
const SUN = { x: 760, y: 820 };

const soulAt = (t: number): Vec => {
  const u = inOutCubic(progress(t, T.sunrise, T.sunrise + 1.3));
  return { x: lerp(540, SUN.x, u), y: lerp(1060, SUN.y, outCubic(u)) + 6 * Math.sin(t * 2.2) };
};

const horizonCam = (t: number): Cam => {
  const base: Cam = { c: { x: 540, y: 960 }, zoom: 1 + 0.015 * progress(t, T.sunrise, T.push) };
  if (t < T.push) return base;
  const u = inCubic(progress(t, T.push, DURATION));
  return { c: { x: lerp(540, LINK_C.x, u), y: lerp(960, LINK_C.y, u) }, zoom: lerp(1.03, 26, u), rot: -0.9 * u };
};

export const Horizon: React.FC<{ t: number }> = ({ t }) => {
  const cam = horizonCam(t);
  const S = toScreen(cam);
  const soul = soulAt(t);
  const lines = Array.from({ length: 15 }, (_, k) =>
    sample(140, (u) => {
      const x = -60 + 1200 * u;
      const dip = 46 * Math.exp(-(((x - LINK_C.x) / 260) ** 2)) * (k < 9 ? 1 - k / 9 : 0);
      return S({ x, y: HZ + 7 * k ** 1.45 + 9 * Math.sin(x / 230 + k * 0.5 - t * 0.8) + dip });
    }),
  );
  // The slack link and a little of its chain, resting on the horizon.
  const chainL = sagCurve({ x: 270, y: 935 }, { x: LINK_C.x - 44, y: LINK_C.y }, 14);
  const chainR = sagCurve({ x: LINK_C.x + 44, y: LINK_C.y }, { x: 800, y: 930 }, 14);
  const small: Vec[][] = [];
  [chainL, chainR].forEach((c, side) => {
    for (let k = 0; k < 9; k++) {
      const u = (k + 0.5) / 9;
      const p = c(u);
      const q = c(Math.min(1, u + 0.02));
      const face = (k + side) % 2 === 0;
      const l: Link = { c: p, ang: Math.atan2(q.y - p.y, q.x - p.x), L: 8, rho: face ? 7 : 2.5, h: face ? 2 : 1 };
      small.push(stadium(l, l.h, 40).map(S), stadium(l, -l.h, 40).map(S));
    }
  });
  const main: Link = { c: LINK_C, ang: 0, L: 18, rho: 16, h: 6 };
  const tube = [-1, 0, 1].map((f) => stadium(main, f * main.h, 80).map(S));
  const sunArc = sample(80, (u) => {
    const a = Math.PI + Math.PI * u;
    return S({ x: SUN.x + 170 * Math.cos(a), y: HZ + 170 * Math.sin(a) });
  });
  const arcA = clamp(progress(t, T.sunrise + 0.6, T.sunrise + 1.4)) * (1 - progress(t, T.strike, T.strike + 0.4));
  const rays = Array.from({ length: 14 }, (_, k) => {
    const a = (k / 14) * TAU + t * 0.25;
    const sp = S(soul);
    const r0 = 52 * cam.zoom;
    const r1 = (78 + 14 * Math.sin(t * 3 + k * 2)) * cam.zoom;
    return `M${sp.x + Math.cos(a) * r0} ${sp.y + Math.sin(a) * r0}L${sp.x + Math.cos(a) * r1} ${sp.y + Math.sin(a) * r1}`;
  }).join("");
  const raysA = progress(t, T.sunrise + 1.0, T.sunrise + 1.5);
  return (
    <g>
      {lines.map((p, k) => (
        <Lit key={k} pts={p} opacity={1 - k * 0.035} />
      ))}
      {arcA > 0 ? <path d={d(sunArc)} stroke={ORANGE} strokeWidth={2.6} strokeOpacity={arcA} {...lineProps} /> : null}
      {small.map((p, k) => (
        <Lit key={`s${k}`} pts={p} width={1.6} />
      ))}
      {tube.map((p, k) => (
        <Lit key={`t${k}`} pts={p} width={2.2} />
      ))}
      {raysA > 0 ? <path d={rays} stroke={ORANGE} strokeWidth={2} strokeOpacity={raysA * 0.9} {...lineProps} /> : null}
      <Soul p={S(soul)} r={30 * cam.zoom} t={t} glow={1.3} />
      {t >= T.strike - 0.3 ? <g opacity={1 - progress(t, T.push, T.push + 0.18)}><FinalWords t={t} cam={cam} /></g> : null}
    </g>
  );
};

/** ~~WHERE'S~~ YOU'RE THE FIRE. / Every shadow proves it. */
const FinalWords: React.FC<{ t: number; cam: Cam }> = ({ t, cam }) => {
  const S = toScreen(cam);
  const z = cam.zoom;
  const X = 64;
  const pop = (t0: number) => clamp(outBack(clamp((t - t0) / 0.32), 2));
  const fade = (t0: number) => clamp((t - t0) / 0.12);
  const at = (x: number, y: number) => S({ x, y });
  const word = (x: number, y: number, size: number, k: number, children: React.ReactNode, a: number, fill = "#fff") => {
    const p = at(x, y);
    return (
      <Word x={p.x} y={p.y} size={size * z} fill={fill} opacity={a} transform={`translate(${p.x} ${p.y}) scale(${lerp(0.82, 1, k)}) translate(${-p.x} ${-p.y})`}>
        {children}
      </Word>
    );
  };
  // The strike: a spark leaves the soul and draws an orange line through WHERE'S.
  const sx = lerp(X - 8, X + 452, outCubic(progress(t, T.strike, T.strike + 0.32)));
  const s0 = at(X - 8, 232);
  const s1 = at(sx, 222);
  const struck = t >= T.strike;
  return (
    <g>
      {word(X, 262, 104, pop(T.strike - 0.3), "WHERE’S", fade(T.strike - 0.3))}
      {struck ? <path d={`M${s0.x} ${s0.y}L${s1.x} ${s1.y}`} stroke={ORANGE} strokeWidth={9 * z} {...lineProps} /> : null}
      {word(X, 540, 196, pop(T.you), "YOU’RE", fade(T.you))}
      {word(X, 716, 196, pop(T.you + 0.14), "THE FIRE.", fade(T.you + 0.14))}
      {(() => {
        const k = pop(T.line2);
        const a = fade(T.line2);
        const p1 = at(X, 1236);
        const p2 = at(X, 1376);
        const kv = pop(T.line2 + 0.18);
        return (
          <g opacity={a}>
            <Word x={p1.x} y={p1.y} size={132 * z} transform={`translate(${p1.x} ${p1.y}) scale(${lerp(0.85, 1, k)}) translate(${-p1.x} ${-p1.y})`}>
              Every shadow
            </Word>
            <text x={p2.x} y={p2.y} fontFamily={fontFamily} fontWeight={800} fontSize={132 * z} letterSpacing="-0.025em">
              <tspan fill={ORANGE} opacity={clamp((t - T.line2 - 0.18) / 0.1)} fontSize={132 * z * lerp(0.6, 1, kv)}>
                proves
              </tspan>
              <tspan fill="#fff"> it.</tspan>
            </text>
          </g>
        );
      })()}
    </g>
  );
};
