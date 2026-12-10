// Close and other single-world shots: inside the link (4a), the squeeze (4b),
// the plan (5), the slack chain from above (10b), the arches (11).

import React from "react";
import { type Vec, TAU, clamp, dampedSettle, hash01, inOutCubic, keyedVec, lerp, outBack, outCubic, progress, smooth } from "../math";
import { type Cam, type Link, type Wave, add, ellipse, pushOutOfCapsule, sagCurve, sample, sparksOf, stadium, toScreen, waveAt } from "./geom";
import { Label, Lit, ORANGE, Soul, Sparks, d, lineProps } from "./draw";
import { ARCH_STRIKES, PLAN_BOUNCES, T, TRAP_STRIKES } from "./timeline";

const heatNear = (p: Vec, s: Vec, r: number) => Math.exp(-(((p.x - s.x) ** 2 + (p.y - s.y) ** 2) / (r * r)));

/* ---------- 4a: from inside the link ---------- */

const IN_LINK: Link = { c: { x: 540, y: 1030 }, ang: Math.PI / 2, L: 330, rho: 430, h: 0 };
const IN_SOUL = { x: 800, y: 600 };

export const Inside: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 2.6;
  const zoom = 1.06 - 0.06 * outCubic(clamp(lt / 0.8));
  const cam: Cam = { c: { x: 540, y: 1000 }, zoom, rot: -0.05 };
  const S = toScreen(cam);
  // The shadow mass pushes in from the upper left.
  const tip = keyedVec(
    [
      { t: 2.6, v: { x: 120, y: 420 } },
      { t: 3.4, v: { x: 560, y: 640 }, ease: (x) => outCubic(x) },
    ],
    t,
  );
  const tail = { x: -260, y: 160 };
  const massR = 190;
  const soul = add(IN_SOUL, { x: 10 * Math.sin(t * 17), y: -8 * Math.abs(Math.sin(t * 11)) });
  const waves: Wave[] = TRAP_STRIKES.slice(0, 2).map((s) => ({ at: IN_SOUL, t0: s, amp: 30, speed: 1000 }));

  const opening = stadium(IN_LINK, -12);
  const lines = Array.from({ length: 64 }, (_, i) => {
    const y0 = 190 + i * 26;
    const pts: Vec[] = [];
    const heat: number[] = [];
    for (let j = 0; j <= 200; j++) {
      const x = 60 + (960 * j) / 200;
      let p = { x, y: y0 + 14 * Math.sin(x / 200 + i * 0.4 + t) };
      let h = 0;
      for (const w of waves) {
        const r = waveAt(w, t, p);
        p = add(p, r.d);
        h += r.heat;
      }
      p = pushOutOfCapsule(tail, tip, massR + 6, p);
      p = pushOutOfCapsule(soul, soul, 46, p);
      h += heatNear(p, soul, 170);
      pts.push(S(p));
      heat.push(clamp(h));
    }
    return { pts, heat };
  });
  const tube = Array.from({ length: 22 }, (_, k) => {
    const pts = stadium(IN_LINK, k * 19 + 4 * Math.sin(t * 2 + k * 0.5), 160);
    return { pts: pts.map(S), heat: pts.map((p) => clamp(heatNear(p, soul, 260) * (1 - k / 22) * 1.3)) };
  });
  const mass = d(sample(40, (u) => add(tail, { x: (tip.x - tail.x) * u, y: (tip.y - tail.y) * u })).map(S));
  const sparks = TRAP_STRIKES.slice(0, 2)
    .flatMap((s, k) => sparksOf(20 + k, soul, Math.PI * 0.85, s, t, 8, 1.1))
    .map((s) => ({ ...s, a: S(s.a), b: S(s.b) }));
  return (
    <g>
      <clipPath id="opening">
        <path d={d(opening.map(S), true)} />
      </clipPath>
      <g clipPath="url(#opening)">
        {lines.map((l, k) => (
          <Lit key={k} pts={l.pts} heat={l.heat} gap={40} />
        ))}
        <path d={mass} stroke="#000" strokeWidth={massR * 2 * zoom} {...lineProps} />
      </g>
      {tube.map((l, k) => (
        <Lit key={`t${k}`} pts={l.pts} heat={l.heat} />
      ))}
      <Sparks sparks={sparks} width={3.4} />
      <Soul p={S(soul)} r={34 * zoom} t={t} charge={0.4} />
    </g>
  );
};

/* ---------- 4b: the link snaps tight round the soul ---------- */

const SQ_C = { x: 540, y: 1060 };

export const Squeeze: React.FC<{ t: number }> = ({ t }) => {
  const dt = t - T.snap;
  const snap = clamp(outBack(clamp(dt / 0.16), 2.2));
  const pinch = clamp(0.82 * snap + 0.12 * dampedSettle(dt - 0.16, 3, 4)) ;
  const cam: Cam = { c: { x: 540, y: 1000 }, zoom: 1 + 0.05 * Math.exp(-dt * 6) };
  const S = toScreen(cam);
  const n = 18;
  const tube = Array.from({ length: n }, (_, k) => {
    const u = k / (n - 1);
    const A = 300 + 190 * u;
    const B = 150 + 150 * u;
    const eps = 0.07 + 0.12 * u;
    const pts = sample(220, (v) => {
      const th = v * TAU;
      const c = Math.cos(th);
      const f = 1 - pinch + pinch * (eps + (1 - eps) * Math.pow(Math.abs(c), 0.8));
      const breath = 1 + 0.01 * Math.sin(t * 4 + k);
      return { x: SQ_C.x + A * c * breath, y: SQ_C.y + B * Math.sin(th) * f * breath + 18 * Math.sin(th * 2 + t) * u };
    });
    const heat = pts.map((p) => {
      const along = Math.abs(p.x - SQ_C.x) / A;
      const front = 2.4 * Math.max(0, dt);
      const wave = dt > 0 ? Math.exp(-(((along - front) / 0.16) ** 2)) * Math.exp(-1.2 * dt) : 0;
      return clamp(wave + heatNear(p, SQ_C, 150) * 1.1);
    });
    return { pts: pts.map(S), heat };
  });
  // The giant shadow hangs above as a heavy band of lines.
  const big: Link = { c: { x: 380, y: 160 }, ang: -0.45, L: 420, rho: 470, h: 0 };
  const band = Array.from({ length: 16 }, (_, k) => {
    const pts = stadium(big, -120 + k * 16, 200).map((p) => add(p, { x: 0, y: 14 * Math.sin(p.x / 150 + t * 2) }));
    return pts.map(S);
  });
  // Floor in perspective fills the lower third.
  const floor = Array.from({ length: 12 }, (_, k) =>
    sample(100, (u) => {
      const x = -40 + 1160 * u;
      return S({ x, y: 1380 + 9 * k ** 1.55 + 10 * Math.sin(x / 210 + k * 0.6 - t * 1.5) });
    }),
  );
  const squash = 1 - 0.45 * Math.exp(-Math.max(0, dt) * 5) * snap;
  const sparks = [TRAP_STRIKES[2], TRAP_STRIKES[3]]
    .flatMap((s, k) => sparksOf(40 + k, SQ_C, -Math.PI / 2 + (k ? 0.6 : -0.6), s, t, 8, 1.1))
    .map((s) => ({ ...s, a: S(s.a), b: S(s.b) }));
  const sc = S(SQ_C);
  return (
    <g>
      {band.map((p, k) => (
        <Lit key={`b${k}`} pts={p} opacity={0.9} />
      ))}
      {floor.map((p, k) => (
        <Lit key={`f${k}`} pts={p} width={1.8} opacity={0.55} />
      ))}
      {tube.map((l, k) => (
        <Lit key={k} pts={l.pts} heat={l.heat} />
      ))}
      <Sparks sparks={sparks} width={3.4} />
      <g transform={`translate(${sc.x} ${sc.y}) scale(${1 / Math.sqrt(squash)} ${squash}) translate(${-sc.x} ${-sc.y})`}>
        <Soul p={sc} r={30} t={t} charge={0.5} />
      </g>
    </g>
  );
};

/** The hook phrase, whole, then knocked off the top by the snap's wave (4a → 4b), word by word. */
export const HookPhrase: React.FC<{ t: number; font: string }> = ({ t, font }) => {
  const words = ["WHERE’S ", "THE ", "FIRE?"];
  const y = 200;
  return (
    <text x={64} y={y} fill="#fff" fontFamily={font} fontWeight={800} fontSize={104} letterSpacing="-0.025em">
      {words.map((w, k) => {
        const kt = t - T.knock - Math.abs(k - 1) * 0.06;
        const f = clamp(kt / 0.45);
        const lift = kt > 0 ? -f * f * 420 - 24 * Math.sin(Math.min(1, kt / 0.1) * Math.PI) : 0;
        return (
          <tspan key={k} y={y + lift} opacity={f >= 1 ? 0 : 1 - f * 0.6}>
            {w}
          </tspan>
        );
      })}
    </text>
  );
};

/* ---------- 5: top-down plan, the soul bouncing inside its ring ---------- */

const PLAN_C = { x: 540, y: 960 };
const bouncePt = (k: number): Vec => {
  const a = k * 2.399 + 0.7 + 0.5 * hash01(k + 3);
  return { x: PLAN_C.x + 190 * Math.cos(a), y: PLAN_C.y + 92 * Math.sin(a) };
};
const planSoul = (t: number): Vec => {
  const b = PLAN_BOUNCES;
  if (t <= b[0]) return bouncePt(0);
  for (let i = 1; i < b.length; i++) {
    if (t <= b[i]) {
      const u = (t - b[i - 1]) / (b[i] - b[i - 1]);
      const p = bouncePt(i - 1);
      const q = bouncePt(i);
      return { x: lerp(p.x, q.x, u), y: lerp(p.y, q.y, u) };
    }
  }
  return bouncePt(b.length - 1);
};

export const Plan: React.FC<{ t: number }> = ({ t }) => {
  const cam: Cam = { c: PLAN_C, zoom: 1.0 + 0.08 * progress(t, 4.5, 6.5), rot: 0.04 * (t - 5.5) };
  const S = toScreen(cam);
  const soul = planSoul(t);
  const lastBounce = PLAN_BOUNCES.filter((b) => b <= t);
  const nb = lastBounce.length;
  const cave = Array.from({ length: 12 }, (_, k) =>
    sample(240, (u) => {
      const a = u * TAU;
      const r = 400 + 13 * k + 22 * Math.sin(5 * a + k * 0.3) + 12 * Math.sin(11 * a - k) + 6 * Math.sin(17 * a + t);
      return S({ x: PLAN_C.x + r * Math.cos(a), y: PLAN_C.y + 1.55 * r * Math.sin(a) });
    }),
  );
  const ring = Array.from({ length: 6 }, (_, k) => {
    const last = lastBounce[nb - 1] ?? -10;
    const kick = 6 * dampedSettle(t - last - k * 0.02, 4, 6);
    const pts = ellipse(PLAN_C, 214 + 9 * k + kick, 112 + 9 * k + kick, 0, 120);
    return { pts: pts.map(S), heat: pts.map((p) => clamp(heatNear(p, soul, 120) * 1.2)) };
  });
  const path = sample(80, (u) => S(planSoul(4.5 + (t - 4.5) * u)));
  const tally = Array.from({ length: nb }, (_, k) => {
    const grp = Math.floor(k / 5);
    const i = k % 5;
    const x0 = 640 + grp * 110;
    const y0 = 1460;
    if (i === 4) return `M${x0 - 10} ${y0 + 56}L${x0 + 82} ${y0 + 4}`;
    return `M${x0 + i * 20} ${y0}L${x0 + i * 20 - 4} ${y0 + 64}`;
  });
  return (
    <g>
      {cave.map((p, k) => (
        <Lit key={k} pts={p} opacity={0.9 - k * 0.03} />
      ))}
      {ring.map((l, k) => (
        <Lit key={`r${k}`} pts={l.pts} heat={l.heat} />
      ))}
      <path d={d(path)} stroke={ORANGE} strokeWidth={3} strokeDasharray="2 12" {...lineProps} />
      <path d={tally.join("")} stroke="#fff" strokeWidth={4} {...lineProps} />
      <Soul p={S(soul)} r={22} t={t} />
    </g>
  );
};

/* ---------- 10b: from above, the chain hangs slack ---------- */

export const Above: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - T.slack;
  const cam: Cam = { c: { x: 540, y: 960 }, zoom: 1.04 - 0.04 * outCubic(clamp(lt / 1.5)) };
  const S = toScreen(cam);
  const anchor = { x: 46, y: 560 };
  const end = { x: 530, y: 980 };
  const sag = 120 + 260 * clamp(outBack(clamp(lt / 0.7), 1.6));
  const curve = sagCurve(anchor, end, sag);
  // Chain links along the curve, alternating face-on and edge-on.
  const n = 17;
  const links: Vec[][] = [];
  for (let k = 0; k < n; k++) {
    const u0 = (k + 0.5) / n;
    const p = curve(u0);
    const q = curve(Math.min(1, u0 + 0.01));
    const ang = Math.atan2(q.y - p.y, q.x - p.x);
    const face = k % 2 === 0;
    const l: Link = { c: p, ang, L: 14, rho: face ? 13 : 4, h: face ? 4 : 1.5 };
    if (face) links.push(stadium(l, l.h, 48).map(S), stadium(l, -l.h, 48).map(S), stadium(l, 0, 48).map(S));
    else links.push(stadium(l, l.h, 48).map(S), stadium(l, -l.h, 48).map(S));
  }
  // The cave's edge (upper left) and the wall sweeping down to the right.
  const edge = Array.from({ length: 10 }, (_, k) =>
    sample(80, (u) => S({ x: -40 + 560 * u, y: 120 + k * 22 + 160 * Math.sin(u * 3.1 + 0.4) * (1 - u) + 40 * u })),
  );
  const wall = Array.from({ length: 26 }, (_, k) =>
    sample(120, (u) => {
      const y = -40 + 1560 * u;
      return S({ x: 420 + k * 26 + 0.00032 * (y + 200) ** 2 + 6 * Math.sin(y / 120 + k), y });
    }),
  );
  const sh = { x: 790, y: 760 };
  const shadow = ellipse(sh, 26, 38, 0.5, 60).map(S);
  const shadowIn = ellipse(sh, 10, 20, 0.5, 60).map(S);
  const old = ellipse(sh, 118, 190, 0.5, 90).map(S);
  const tipLink = curve(0.98);
  const rays = [-1, 1].map((sgn) => [S(add(tipLink, { x: 8, y: sgn * 10 })), S(add(sh, { x: -14, y: sgn * 34 }))]);
  const shScreen = S(sh);
  return (
    <g>
      {edge.map((p, k) => (
        <Lit key={`e${k}`} pts={p} opacity={0.85} />
      ))}
      {wall.map((p, k) => (
        <Lit key={`w${k}`} pts={p} opacity={0.9} />
      ))}
      <path d={d(shadow, true) + d(shadowIn, true)} fill="#000" fillRule="evenodd" stroke="#fff" strokeWidth={2} />
      <path d={d(old, true)} stroke="#fff" strokeWidth={2.2} strokeDasharray="12 10" {...lineProps} />
      <path
        d={`M${shScreen.x + 70} ${shScreen.y - 44}V${shScreen.y + 44}M${shScreen.x + 56} ${shScreen.y - 44}H${shScreen.x + 84}M${shScreen.x + 56} ${shScreen.y + 44}H${shScreen.x + 84}`}
        stroke="#fff"
        strokeWidth={2.4}
        {...lineProps}
      />
      <Label x={shScreen.x + 96} y={shScreen.y + 14} size={40}>
        ×1.3
      </Label>
      {rays.map((r, k) => (
        <path key={`r${k}`} d={d(r)} stroke="#fff" strokeWidth={2} strokeDasharray="10 9" {...lineProps} />
      ))}
      {links.map((p, k) => (
        <Lit key={`l${k}`} pts={p} width={1.8} />
      ))}
      <Soul p={S(add(end, { x: -22, y: 6 }))} r={30} t={t} glow={1.1} />
    </g>
  );
};

/* ---------- 11: up through the arches ---------- */

const V = { x: 540, y: 760 };
export const Arches: React.FC<{ t: number; which: number }> = ({ t, which }) => {
  // Depth travelled: one arch per strike.
  const passed = ARCH_STRIKES.filter((s) => s <= t).length;
  const last = ARCH_STRIKES[Math.max(0, passed - 1)];
  const next = ARCH_STRIKES[Math.min(ARCH_STRIKES.length - 1, passed)];
  const seg = passed === 0 ? smooth(progress(t, T.out, ARCH_STRIKES[0])) : passed >= ARCH_STRIKES.length ? 1 : inOutCubic(progress(t, last, next));
  const depth = passed - 1 + seg;
  const rots = [0, 0.09, -0.07, 0.12, -0.1, 0.05];
  const zooms = [1, 1.15, 0.95, 1.25, 1.1, 1.3];
  const cam: Cam = { c: { x: 540, y: 900 }, zoom: zooms[which] ?? 1, rot: rots[which] ?? 0 };
  const S = toScreen(cam);
  const arches: { pts: Vec[]; heat: number[]; o: number }[] = [];
  for (let k = 7; k >= 0; k--) {
    const z = k + 1.2 - depth;
    if (z < 0.35) continue;
    const s = 560 / z;
    const strike = ARCH_STRIKES[k];
    const dt = t - strike;
    for (let j = 0; j < 6; j++) {
      const r = 1 + j * 0.055;
      const pts = sample(90, (u) => {
        // Legs up, a half-circle over the top, legs down.
        const L = 1.5;
        const total = 2 * L + Math.PI * r;
        let sLen = u * total;
        if (sLen < L) return { x: V.x - r * s, y: V.y + (L - sLen) * s };
        sLen -= L;
        if (sLen < Math.PI * r) {
          const a = Math.PI + sLen / r;
          return { x: V.x + r * Math.cos(a) * s, y: V.y + r * Math.sin(a) * s };
        }
        sLen -= Math.PI * r;
        return { x: V.x + r * s, y: V.y + sLen * s };
      });
      const heat = pts.map((_, i) => {
        if (dt < 0 || dt > 1.2) return 0;
        const pos = Math.abs(i / 90 - 0.5) * 2;
        return clamp(Math.exp(-(((pos - dt * 1.8) / 0.25) ** 2)) * Math.exp(-1.6 * dt) * 1.5);
      });
      arches.push({ pts: pts.map(S), heat, o: clamp((z - 0.35) / 0.5) * clamp(1.6 - z * 0.18) });
    }
  }
  const floor = Array.from({ length: 10 }, (_, k) =>
    sample(80, (u) => S({ x: -60 + 1200 * u, y: V.y + 300 + 14 * k ** 1.5 + 8 * Math.sin(u * 9 + k + t * 2) })),
  );
  // The soul climbs towards the apex of the next arch.
  const z = Math.max(0.6, passed + 1.2 - depth);
  const apex = { x: V.x + 40 * Math.sin(t * 3), y: V.y - 560 / z - 20 };
  const soulP = { x: lerp(V.x + 60, apex.x, seg), y: lerp(V.y + 380, apex.y + 30, seg) };
  const trail = sample(30, (u) => ({ x: lerp(V.x - 300, soulP.x, u * u), y: lerp(1900, soulP.y, u) + 40 * Math.sin(u * 5) }));
  const sparks = ARCH_STRIKES.flatMap((s, k) => sparksOf(60 + k, soulP, Math.PI / 2, s, t, 7, 1)).map((s) => ({ ...s, a: S(s.a), b: S(s.b) }));
  return (
    <g>
      {floor.map((p, k) => (
        <Lit key={`f${k}`} pts={p} width={1.8} opacity={0.5} />
      ))}
      {arches.map((a, k) => (
        <Lit key={k} pts={a.pts} heat={a.heat} opacity={a.o} />
      ))}
      <Lit pts={trail.map(S)} heat={trail.map((_, i) => i / 30)} width={3} opacity={0.8} />
      <Sparks sparks={sparks} width={3.2} />
      <Soul p={S(soulP)} r={28} t={t} glow={1.2} />
    </g>
  );
};
