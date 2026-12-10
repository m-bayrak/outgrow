// The wall world: the prisoner's view of the giant shadow of two chain links,
// carved out of dense white wall contours. Shots 1, 2 and 6.

import React from "react";
import { type Key, type Vec, clamp, dampedSettle, inCubic, inOutCubic, keyed, outCubic, progress } from "../math";
import { type Cam, type Link, type Wave, add, dir, pushOutOfCapsule, pushOutOfLink, scale, sparksOf, stadium, toScreen, waveAt } from "./geom";
import { Lit, Soul, Sparks, d } from "./draw";
import { T, WALL_STRIKES } from "./timeline";

const ANG = (-54 * Math.PI) / 180;
const AX = dir(ANG); // along the chain, up and to the right
const PERP = dir(ANG + Math.PI / 2);
const A0 = { x: 455, y: 1149 };
const LINK_A: Link = { c: A0, ang: ANG, L: 215, rho: 205, h: 84 };
const LINK_B: Link = { c: add(A0, scale(AX, 672)), ang: ANG, L: 290, rho: 130, h: 84 };

/** Where the soul rests, inside link A's opening, facing link B's wire. */
export const SOUL_REST = add(A0, scale(AX, 110));
export const SOUL_R = 38;
const CONTACT = 168 - 110 - SOUL_R; // travel along AX to touch B's edge

const strikeKeys: Key<number>[] = (() => {
  const k: Key<number>[] = [{ t: -1, v: -30 }];
  WALL_STRIKES.forEach((s) => {
    k.push({ t: s - 0.2, v: -46, ease: outCubic });
    k.push({ t: s, v: CONTACT, ease: inCubic });
    k.push({ t: s + 0.17, v: -34, ease: outCubic });
  });
  return k;
})();

/** The signature move: short left, long right, twice; then a freeze. Screen-x offset. */
const SIG_LAG = 0.55;
const sigKeys: Key<number>[] = [
  { t: 6.55, v: 0 },
  { t: 6.72, v: -70, ease: outCubic },
  { t: 7.05, v: 150, ease: inOutCubic },
  { t: 7.72, v: 0, ease: inOutCubic },
  { t: 7.89, v: -70, ease: outCubic },
  { t: 8.22, v: 150, ease: inOutCubic },
  { t: 8.6, v: 150 },
];
const sigY: Key<number>[] = [
  { t: 6.55, v: 0 },
  { t: 6.72, v: -60, ease: outCubic },
  { t: 6.9, v: 40, ease: inOutCubic },
  { t: 7.05, v: 0, ease: outCubic },
  { t: 7.72, v: 0 },
  { t: 7.89, v: -60, ease: outCubic },
  { t: 8.07, v: 40, ease: inOutCubic },
  { t: 8.22, v: 0, ease: outCubic },
];
export const sig = (t: number) => keyed(sigKeys, t);
export const sigV = (t: number): Vec => ({ x: keyed(sigKeys, t), y: keyed(sigY, t) });

export const wallSoul = (t: number): Vec => {
  if (t >= T.sig) return add(SOUL_REST, add(sigV(t), { x: 0, y: 4 * Math.sin(t * 9) * (t < T.freeze ? 1 : 0) }));
  const along = keyed(strikeKeys, t);
  const wob = 10 * Math.sin(t * 3.1);
  return add(SOUL_REST, add(scale(AX, along), scale(PERP, wob)));
};

const wallWaves: Wave[] = WALL_STRIKES.map((s) => ({
  at: add(SOUL_REST, scale(AX, CONTACT + SOUL_R)),
  t0: s,
  amp: 38,
  speed: 1150,
  sigma: 90,
}));

/** Shadow links at time t: elastic recoil on each strike, and the repeated move in shot 6. */
const linksAt = (t: number) => {
  let rec = 0;
  WALL_STRIKES.forEach((s) => {
    rec += dampedSettle(t - s, 2.6, 4.2);
  });
  const shadowShift = t >= T.sig ? scale(sigV(t - SIG_LAG), 2.2) : { x: 0, y: 0 };
  const a: Link = { ...LINK_A, c: add(add(LINK_A.c, scale(AX, -8 * rec)), shadowShift) };
  const b: Link = { ...LINK_B, c: add(add(LINK_B.c, scale(AX, 18 * rec)), shadowShift), h: LINK_B.h - 6 * rec };
  return { a, b };
};

export type Parting = { a: Vec; b: Vec; r: number }; // screen-space capsule the lines part around

export const WallWorld: React.FC<{
  t: number;
  cam: Cam;
  parts?: Parting[];
  soul?: boolean;
  soulTrace?: number; // draw the soul's own path since this time (shot 6)
  shadowTrace?: boolean;
  density?: number;
  hotR?: number;
}> = ({ t, cam, parts = [], soul = true, soulTrace, shadowTrace, density = 1, hotR = 150 }) => {
  const S = toScreen(cam);
  const { a, b } = linksAt(t);
  const sp = wallSoul(t);
  const spScreen = S(sp);
  const rScreen = SOUL_R * cam.zoom;

  // Visible world window.
  const halfW = 640 / cam.zoom + 140;
  const halfH = 1060 / cam.zoom + 140;
  const gap = 27 / density;
  const i0 = Math.floor((cam.c.y - halfH) / gap);
  const i1 = Math.ceil((cam.c.y + halfH) / gap);
  const nx = 260;

  const lines: { pts: Vec[]; heat: number[] }[] = [];
  for (let i = i0; i <= i1; i++) {
    const y0 = i * gap;
    const pts: Vec[] = [];
    const heat: number[] = [];
    for (let j = 0; j <= nx; j++) {
      const x = cam.c.x - halfW + (2 * halfW * j) / nx;
      let p: Vec = { x, y: y0 + 22 * Math.sin(x / 270 + i * 0.31 + t * 0.6) + 9 * Math.sin(x / 113 - i * 0.7) };
      let h = 0;
      for (const w of wallWaves) {
        const r = waveAt(w, t, p);
        p = add(p, r.d);
        h += r.heat;
      }
      p = pushOutOfLink(b, p);
      p = pushOutOfLink(a, p);
      if (soul) p = pushOutOfCapsule(sp, sp, SOUL_R + 14, p);
      const dist = Math.hypot(p.x - sp.x, p.y - sp.y);
      if (soul) h += 0.95 * Math.exp(-((dist / hotR) ** 2));
      let q = S(p);
      for (const pt of parts) q = pushOutOfCapsule(pt.a, pt.b, pt.r, q);
      pts.push(q);
      heat.push(clamp(h));
    }
    lines.push({ pts, heat });
  }

  const fills = [a, b].map((k) => d(stadium(k, k.h).map(S), true) + d(stadium(k, -k.h).map(S), true));

  // Sparks from each strike, recoiling back down the chain.
  const sparks = soul
    ? WALL_STRIKES.flatMap((s, k) =>
        sparksOf(k + 1, add(SOUL_REST, scale(AX, CONTACT + SOUL_R * 0.6)), ANG + Math.PI, s, t, 8, 1.4),
      ).map((s) => ({ ...s, a: S(s.a), b: S(s.b) }))
    : [];

  const tail = soul ? Array.from({ length: 10 }, (_, k) => S(wallSoul(t - (k + 1) / 60))) : [];
  const vel = soul ? { x: (spScreen.x - tail[0].x) * 60, y: (spScreen.y - tail[0].y) * 60 } : { x: 0, y: 0 };

  const trace =
    soulTrace !== undefined && t > soulTrace
      ? Array.from({ length: 60 }, (_, k) => S(wallSoul(soulTrace + ((t - soulTrace) * k) / 59)))
      : null;
  const joint = add(SOUL_REST, scale(AX, 160));
  const shTrace =
    shadowTrace && t - SIG_LAG > 6.55
      ? Array.from({ length: 60 }, (_, k) => {
          const tt = 6.55 + ((t - SIG_LAG - 6.55) * k) / 59;
          return S(add(joint, scale(sigV(tt), 2.2)));
        })
      : null;

  return (
    <g>
      {lines.map((l, k) => (
        <Lit key={k} pts={l.pts} heat={l.heat} gap={40} />
      ))}
      {fills.map((f, k) => (
        <path key={k} d={f} fill="#000" fillRule="evenodd" />
      ))}
      {shTrace ? <path d={d(shTrace)} stroke="#fff" strokeWidth={6} strokeDasharray="2 18" strokeLinecap="round" fill="none" /> : null}
      {trace ? <Lit pts={trace} heat={trace.map(() => 1)} width={3.4} /> : null}
      <Sparks sparks={sparks} width={4.2} />
      {soul ? <Soul p={spScreen} r={rScreen} vel={vel} tail={tail} t={t} charge={0.25 * (1 - progress(t, 0, 2))} /> : null}
    </g>
  );
};

/** Camera for the macro shot: close on the contact point. */
export const macroCam = (t: number): Cam => {
  const c = add(SOUL_REST, scale(AX, 40));
  const z = 2.7 - 0.25 * progress(t, T.where, T.fire);
  return { c, zoom: z, rot: 0.12 };
};

export const wallCam = (t: number): Cam => {
  // Frame 0: a slight push-in that keeps the frame alive.
  const z = 0.86 + 0.04 * inOutCubic(progress(t, 0, 1));
  return { c: { x: 620, y: 880 }, zoom: z };
};
