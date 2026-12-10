// The profile blueprint: light (or the question of it) on the left, one small
// link hanging from the ceiling, the wall on the right with the giant shadow.
// The measuring rays are true: each runs from the light through an edge of the
// link to the matching edge of the shadow. Shots 3, 7, 8, 9, 10a.

import React from "react";
import { type Vec, clamp, inOutCubic, inQuad, lerp, outCubic, progress, smooth } from "../math";
import { type Cam, type Link, pushOutOfLink, sample, stadium, toScreen } from "./geom";
import { Label, Lit, ORANGE, Soul, d, lineProps } from "./draw";
import { T } from "./timeline";

export const P = {
  ys: 1000, // the light's height, the link's, the shadow's centre
  xs: 90, // the light (the reticle; later the soul)
  xk: 200, // the small link
  a: 52, // link: outer half-height
  b: 30, // link: outer half-width
  ai: 32, // link: hole half-height
  face: 780, // the wall's face
  wallR: 1072,
  ceil: 470,
  floor: 1530,
};
const WALL_C = (P.face + P.wallR) / 2 + 8;

/** Half-height of the shadow on the wall for a light of radius rl at x = xs (umbra, true geometry). */
export const shadowHalf = (rl: number, xs: number) => rl + (P.a - rl) * ((P.face - xs) / (P.xk - xs));

const shadowLink = (hs: number): Link => {
  const wo = Math.min(0.5 * hs, 128);
  const h = Math.min(0.12 * hs, 36);
  return { c: { x: WALL_C, y: P.ys }, ang: Math.PI / 2, L: Math.max(0, hs - wo), rho: wo - h, h };
};

const smallLink = (c: Vec, a: number, b: number, wire: number): Link => {
  const rho = b - wire / 2;
  return { c, ang: Math.PI / 2, L: a - b, rho, h: wire / 2 };
};

export type ProfileState = {
  soul: number; // 0 hidden … 1 shown at the light
  soulX: number;
  soulR: number;
  lightR: number; // radius of the light for the shadow geometry
  reticle: number; // 0 … 1
  rays: number; // traced fraction of the measuring rays, from the wall back towards the light
  rayHeat: number; // orange flooding the rays from the soul
  fan: number; // fan of light from the soul
  arc: number; // the 180° turn arc, 0 … 1
  oldOutline: number; // dashed outline of the giant shadow
  dim: number; // dimension mark on the shadow
  glowLeft: number; // a warm hint off the left edge
};

export const profileState = (t: number): ProfileState => {
  const near = inOutCubic(progress(t, T.near, T.near + 1.1));
  return {
    soul: t >= T.turn ? 1 : 0,
    soulX: lerp(P.xs, 132, near),
    soulR: t >= T.turn ? lerp(26, 50, near) * (1 + 0.25 * Math.exp(-(t - T.turn) * 6)) : 0,
    lightR: lerp(0, 50, near),
    reticle: t < T.turn ? 1 : 1 - progress(t, T.turn, T.turn + 0.15),
    rays: t < T.trace ? (t < 2.6 ? 1 : 0) : t < T.turn ? 0.965 * outCubic(progress(t, T.trace, T.hush)) : 1,
    rayHeat: smooth(progress(t, T.turn + 0.05, T.turn + 0.45)) * (1 - 0.4 * progress(t, T.near + 0.6, T.near + 1.4)),
    fan: t >= T.turn ? smooth(progress(t, T.turn + 0.1, T.turn + 0.45)) * (1 - near * 0.5) : 0,
    arc: t >= T.turn ? outCubic(progress(t, T.turn, T.turn + 0.5)) * (1 - progress(t, T.near + 0.2, T.near + 0.6)) : 0,
    oldOutline: progress(t, T.near + 0.15, T.near + 0.5),
    dim: progress(t, T.near + 0.3, T.near + 0.6),
    glowLeft: t < T.trace ? 1 : 0,
  };
};

export const ProfileWorld: React.FC<{ t: number; cam: Cam; st: ProfileState }> = ({ t, cam, st }) => {
  const S = toScreen(cam);
  const hs = shadowHalf(st.lightR, st.soulX);
  const shadow = shadowLink(hs);
  const light: Vec = { x: st.soulX, y: P.ys };

  // Wall: a tall band of vertical lines that bend round the shadow.
  const wall = Array.from({ length: 22 }, (_, i) => {
    const x0 = P.face + ((P.wallR - P.face) * i) / 21;
    const pts = sample(300, (u) => {
      const y = -60 + 2040 * u;
      const p = { x: x0 + 3 * Math.sin(y / 190 + i * 0.4), y };
      return S(pushOutOfLink(shadow, p, 2));
    });
    return pts;
  });
  const fill = d(stadium(shadow, shadow.h).map(S), true) + d(stadium(shadow, -shadow.h).map(S), true);

  // Ceiling and floor: faint strata so the empty halves read as the cave.
  const strata = (y0: number, sgn: number) =>
    Array.from({ length: 5 }, (_, k) =>
      sample(120, (u) => {
        const x = -80 + (P.face + 80) * u;
        return S({ x, y: y0 - sgn * k * 15 + 6 * Math.sin(x / 140 + k) + sgn * 10 * Math.sin(x / 400) });
      }),
    );

  // The chain from the ceiling to the small link.
  const chainTop = { x: P.xk, y: P.ceil };
  const linkC = { x: P.xk, y: P.ys };
  const chain: Vec[][] = [];
  const pitch = 38;
  const nLinks = Math.floor((linkC.y - P.a - chainTop.y) / pitch);
  for (let k = 0; k < nLinks; k++) {
    const c = { x: P.xk, y: chainTop.y + pitch * (k + 0.5) + 8 };
    if (k % 2 === 0) {
      const l = smallLink(c, 24, 12, 7);
      chain.push(stadium(l, l.h).map(S), stadium(l, -l.h).map(S));
    } else {
      const l = smallLink(c, 24, 4, 4);
      chain.push(stadium(l, 0).map(S));
    }
  }
  const main = smallLink(linkC, P.a, P.b, P.a - P.ai);
  const tube = [-1, -0.34, 0.34, 1].map((f) => stadium(main, f * main.h).map(S));

  // Measuring rays: outer pair (link outside edges → shadow outside edges), inner pair (hole → hole).
  const hole = shadow.L + shadow.rho - shadow.h;
  const src = (sgn: number) => ({ x: light.x, y: P.ys + sgn * st.lightR });
  const rayEnds = [
    { from: src(-1), to: { x: P.face, y: P.ys - hs } },
    { from: src(1), to: { x: P.face, y: P.ys + hs } },
    { from: src(-1), to: { x: P.face, y: P.ys - hole } },
    { from: src(1), to: { x: P.face, y: P.ys + hole } },
  ];
  const rays = rayEnds.map(({ from, to }, k) => {
    if (st.rays <= 0) return null;
    const head = { x: lerp(to.x, from.x, st.rays), y: lerp(to.y, from.y, st.rays) };
    const a = S(to);
    const b = S(head);
    const n = 40;
    const pts = sample(n, (u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) }));
    const heat = pts.map((_, i) => st.rayHeat * clamp((i / n - 0.25) / 0.75));
    // Measuring ticks along the drawn part of the outer rays.
    const ticks: string[] = [];
    if (k < 2 && st.rays < 1) {
      const L = Math.hypot(head.x - to.x, head.y - to.y);
      const ux = (head.x - to.x) / (L || 1);
      const uy = (head.y - to.y) / (L || 1);
      for (let s = 60; s < L; s += 60) {
        const c = { x: to.x + ux * s, y: to.y + uy * s };
        const p1 = S({ x: c.x - uy * 9, y: c.y + ux * 9 });
        const p2 = S({ x: c.x + uy * 9, y: c.y - ux * 9 });
        ticks.push(`M${p1.x.toFixed(1)} ${p1.y.toFixed(1)}L${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`);
      }
    }
    return { pts, heat, k, head: b, ticks: ticks.join("") };
  });
  const hint = t < T.turn ? 0.75 * smooth(progress(t, 10.4, T.hush)) : 0;

  // The fan of light from the soul.
  const fan =
    st.fan > 0
      ? Array.from({ length: 23 }, (_, k) => {
          const yEnd = P.ys + (k / 22 - 0.5) * 1180;
          const a = S(light);
          const b = S({ x: P.face, y: yEnd });
          const pts = sample(24, (u) => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) }));
          return { pts, heat: pts.map((_, i) => 1 - i / 24) };
        })
      : [];

  const old = shadowLink(shadowHalf(0, P.xs));
  const sc = S(light);
  const z = cam.zoom;

  return (
    <g>
      {st.glowLeft > 0 ? <circle cx={S({ x: -40, y: P.ys }).x} cy={S({ x: -40, y: P.ys }).y} r={220 * z} fill="url(#glow)" opacity={0.55} /> : null}
      {strata(P.ceil, 1).map((p, k) => (
        <Lit key={`c${k}`} pts={p} width={1.6} opacity={0.5 - k * 0.07} />
      ))}
      {strata(P.floor, -1).map((p, k) => (
        <Lit key={`f${k}`} pts={p} width={1.6} opacity={0.5 - k * 0.07} />
      ))}
      {fan.map((f, k) => (
        <Lit key={`fan${k}`} pts={f.pts} heat={f.heat} width={1.3} opacity={st.fan * 0.85} />
      ))}
      {wall.map((p, k) => (
        <Lit key={`w${k}`} pts={p} gap={30} />
      ))}
      <path d={fill} fill="#000" fillRule="evenodd" />
      {st.oldOutline > 0 ? (
        <path d={d(stadium(old, old.h).map(S), true)} stroke="#fff" strokeWidth={2} strokeDasharray="12 10" opacity={st.oldOutline * 0.8} {...lineProps} />
      ) : null}
      {chain.map((p, k) => (
        <Lit key={`ch${k}`} pts={p} width={1.6} />
      ))}
      {tube.map((p, k) => (
        <Lit key={`t${k}`} pts={p} width={2} />
      ))}
      {rays.map((r) =>
        r ? <Lit key={`r${r.k}`} pts={r.pts} heat={r.heat} width={3} dash={r.k < 2 ? "16 11" : "9 9"} opacity={r.k < 2 ? 1 : 0.7} /> : null,
      )}
      {rays.map((r) =>
        r && st.rays < 1 && st.rays > 0 ? <circle key={`h${r.k}`} cx={r.head.x} cy={r.head.y} r={7} fill="#fff" /> : null,
      )}
      {rays.map((r) => (r && r.ticks ? <path key={`tk${r.k}`} d={r.ticks} stroke="#fff" strokeWidth={2} {...lineProps} /> : null))}
      {hint > 0 ? <circle cx={sc.x} cy={sc.y} r={150 * z} fill="url(#glow)" opacity={hint} /> : null}
      {st.reticle > 0 ? <Reticle p={sc} z={z} a={st.reticle} /> : null}
      {st.arc > 0 ? <TurnArc p={sc} r={(st.soulR * 2 + 44) * z} a={st.arc} /> : null}
      {st.dim > 0 ? <Dimension hs={hs} cam={cam} a={st.dim} /> : null}
      {st.soul > 0 ? <Soul p={sc} r={st.soulR * z} t={t} glow={1.2} /> : null}
    </g>
  );
};

const Reticle: React.FC<{ p: Vec; z: number; a: number }> = ({ p, z, a }) => {
  const r = 24 * z;
  return (
    <g opacity={a}>
      <circle cx={p.x} cy={p.y} r={r} stroke="#fff" strokeWidth={2} fill="none" />
      <path d={`M${p.x - r * 2} ${p.y}H${p.x + r * 2}M${p.x} ${p.y - r * 2}V${p.y + r * 2}`} stroke="#fff" strokeWidth={2} />
      <Label x={p.x + r * 1.2} y={p.y - r * 1.4} size={38 * Math.min(2, z)}>
        ?
      </Label>
    </g>
  );
};

/** The turn: an orange half-circle drawn behind the soul, with protractor ticks. */
const TurnArc: React.FC<{ p: Vec; r: number; a: number }> = ({ p, r, a }) => {
  const sweep = Math.PI * a;
  const a0 = -Math.PI / 2;
  const pts = sample(60, (u) => {
    const ang = a0 - sweep * u;
    return { x: p.x + Math.cos(ang) * r, y: p.y + Math.sin(ang) * r };
  });
  const ticks = Array.from({ length: 7 }, (_, k) => k / 6).filter((u) => u <= a + 1e-6);
  return (
    <g>
      <path d={d(pts)} stroke={ORANGE} strokeWidth={10} strokeOpacity={0.35} filter="url(#halo)" {...lineProps} />
      <path d={d(pts)} stroke={ORANGE} strokeWidth={4} {...lineProps} />
      {ticks.map((u, k) => {
        const ang = a0 - Math.PI * u;
        const l = k % 3 === 0 ? 34 : 18;
        return (
          <path
            key={k}
            d={`M${p.x + Math.cos(ang) * (r - l / 2)} ${p.y + Math.sin(ang) * (r - l / 2)}L${p.x + Math.cos(ang) * (r + l / 2)} ${p.y + Math.sin(ang) * (r + l / 2)}`}
            stroke={ORANGE}
            strokeWidth={3}
            {...lineProps}
          />
        );
      })}
    </g>
  );
};

/** Dimension mark beside the shadow with the ratio shadow : link. */
const Dimension: React.FC<{ hs: number; cam: Cam; a: number }> = ({ hs, cam, a }) => {
  const S = toScreen(cam);
  const x = P.face - 40;
  const top = S({ x, y: P.ys - hs });
  const bot = S({ x, y: P.ys + hs });
  const tick = (p: Vec) => `M${p.x - 14} ${p.y}H${p.x + 14}`;
  const ratio = hs / P.a;
  const lbl = S({ x: x - 16, y: P.ys + 12 });
  return (
    <g opacity={a}>
      <path d={`M${top.x} ${top.y}L${bot.x} ${bot.y}${tick(top)}${tick(bot)}`} stroke="#fff" strokeWidth={2.4} {...lineProps} />
      <Label x={lbl.x} y={lbl.y} size={40} anchor="end">
        ×{ratio.toFixed(1)}
      </Label>
    </g>
  );
};

/** Cameras for the profile shots: the blueprint framing, and the close framings of shot 7. */
export const profileCam = (t: number, which?: number): Cam => {
  const base = { x: 490, y: P.ys };
  if (which === undefined) {
    if (t < 2.6) return { c: base, zoom: lerp(1.14, 1.0, outCubic(progress(t, T.fire, T.fire + 0.7))) };
    if (t < T.near) {
      // The turn: crash punch, then settle.
      const dt = t - T.turn;
      const punch = dt < 0.12 ? inQuad(dt / 0.12) : 1 - outCubic(clamp((dt - 0.12) / 0.5));
      const shake = 14 * Math.exp(-dt / 0.06) * Math.sin(dt * 90);
      return { c: base, zoom: 1 + 0.16 * punch, shake: { x: shake, y: shake * 0.6 } };
    }
    return { c: base, zoom: 1.0 + 0.03 * progress(t, T.near, T.slack) };
  }
  // Shot 7 / 8: close framings along the rays.
  const st = profileState(t);
  const head = { x: lerp(P.face, P.xs, st.rays), y: lerp(P.ys - shadowHalf(0, P.xs), P.ys, st.rays) };
  switch (which) {
    case 1:
      return t < 10.1
        ? { c: { x: P.face - 150, y: P.ys - 170 }, zoom: 1.7 + 0.15 * progress(t, 9.5, 10.1), rot: -0.1 }
        : { c: head, zoom: 2.2, rot: -0.15 };
    case 2:
      return { c: { x: P.xk + 40, y: P.ys - 40 }, zoom: 2.6 };
    case 3:
      return { c: { x: P.face + 80, y: P.ys }, zoom: 1.35, rot: 0.08 };
    case 4:
      return { c: { x: P.xs + 40, y: P.ys }, zoom: 3.2 + 0.4 * progress(t, 11.05, 11.4) };
    case 5:
      return { c: { x: (head.x + P.xs) / 2, y: P.ys - 20 }, zoom: 2.0 };
    default:
      return { c: { x: P.xs + 70, y: P.ys }, zoom: 2.6 + 0.2 * progress(t, T.hush, T.turn) };
  }
};
