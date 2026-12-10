// Close and other single-world shots: inside the link (4a), the squeeze (4b),
// the plan (5), the slack chain from above (10b), the arches (11).

import React from "react";
import { type Vec, TAU, clamp, dampedSettle, hash01, inOutCubic, keyedVec, lerp, outBack, outCubic, progress } from "../math";
import { type Cam, type Link, type Wave, add, ellipse, pushOutOfCapsule, sagCurve, sample, sparksOf, stadium, toScreen, waveAt } from "./geom";
import { Label, Lit, ORANGE, Soul, Sparks, d, lineProps } from "./draw";
import { CLIMB_STRIKES, PLAN_BOUNCES, T, TRAP_STRIKES } from "./timeline";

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
  return { x: PLAN_C.x + 186 * Math.cos(a), y: PLAN_C.y + 86 * Math.sin(a) };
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

export const Plan: React.FC<{ t: number; which: number }> = ({ t, which }) => {
  // Two framings: the whole plan, then close on the ring and the tally.
  const cam: Cam =
    which === 0
      ? { c: PLAN_C, zoom: 1.0 + 0.06 * progress(t, 4.5, 5.5), rot: 0.05 * (t - 5) }
      : { c: { x: PLAN_C.x + 40, y: PLAN_C.y + 90 }, zoom: 1.75 + 0.12 * progress(t, 5.5, 6.5), rot: -0.12 + 0.04 * (t - 6) };
  const S = toScreen(cam);
  const soul = planSoul(t);
  const hits = PLAN_BOUNCES.map((s, k) => ({ s, at: bouncePt(k) })).filter((h) => h.s <= t && t - h.s < 1.2);
  const nb = PLAN_BOUNCES.filter((b) => b <= t).length;
  const cave = Array.from({ length: 12 }, (_, k) =>
    sample(240, (u) => {
      const a = u * TAU;
      const r = 400 + 13 * k + 22 * Math.sin(5 * a + k * 0.3) + 12 * Math.sin(11 * a - k) + 6 * Math.sin(17 * a + t);
      return S({ x: PLAN_C.x + r * Math.cos(a), y: PLAN_C.y + 1.55 * r * Math.sin(a) });
    }),
  );
  const ring = Array.from({ length: 7 }, (_, k) => {
    const base = ellipse(PLAN_C, 214 + 9 * k, 112 + 9 * k, 0, 160);
    const heat: number[] = [];
    const pts = base.map((p) => {
      let q = p;
      let h = heatNear(p, soul, 110);
      for (const hit of hits) {
        const dt = t - hit.s;
        const dist = Math.hypot(p.x - hit.at.x, p.y - hit.at.y);
        const w = Math.exp(-((dist / 120) ** 2));
        const dx = p.x - PLAN_C.x;
        const dy = p.y - PLAN_C.y;
        const l = Math.hypot(dx, dy) || 1;
        const push = 30 * w * dampedSettle(dt - k * 0.015, 4, 5);
        q = { x: q.x + (dx / l) * push, y: q.y + (dy / l) * push };
        h += Math.exp(-(((dist - 560 * dt) / 60) ** 2)) * Math.exp(-2.5 * dt) + w * Math.exp(-6 * dt);
      }
      heat.push(clamp(h));
      return S(q);
    });
    return { pts, heat };
  });
  const path = sample(120, (u) => S(planSoul(4.5 + (t - 4.5) * u)));
  const tally = Array.from({ length: nb }, (_, k) => {
    const grp = Math.floor(k / 5);
    const i = k % 5;
    const x0 = 560 + grp * 110;
    const y0 = 1150;
    const age = clamp((t - PLAN_BOUNCES[k]) / 0.08);
    if (i === 4) return `M${x0 - 10} ${y0 + 56}L${lerp(x0 - 10, x0 + 82, age)} ${lerp(y0 + 56, y0 + 4, age)}`;
    return `M${x0 + i * 20} ${y0}L${x0 + i * 20 - 4 * age} ${y0 + 64 * age}`;
  });
  const tallyPath = tally.join("").replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => {
    const q = S({ x: parseFloat(x), y: parseFloat(y) });
    return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
  });
  const sparks = PLAN_BOUNCES.flatMap((s, k) => {
    const b = bouncePt(k);
    return sparksOf(80 + k, b, Math.atan2(PLAN_C.y - b.y, PLAN_C.x - b.x), s, t, 6, 0.8);
  }).map((sp) => ({ ...sp, a: S(sp.a), b: S(sp.b) }));
  const vel = { x: (planSoul(t + 1 / 120).x - planSoul(t - 1 / 120).x) * 60, y: (planSoul(t + 1 / 120).y - planSoul(t - 1 / 120).y) * 60 };
  return (
    <g>
      {cave.map((p, k) => (
        <Lit key={k} pts={p} opacity={0.9 - k * 0.03} />
      ))}
      {ring.map((l, k) => (
        <Lit key={`r${k}`} pts={l.pts} heat={l.heat} />
      ))}
      <path d={d(path)} stroke={ORANGE} strokeWidth={3.4} strokeDasharray="2 12" {...lineProps} />
      <path d={tallyPath} stroke="#fff" strokeWidth={4 * cam.zoom ** 0.5} {...lineProps} />
      <Sparks sparks={sparks} width={3.2} />
      <Soul p={S(soul)} r={26 * cam.zoom ** 0.6} vel={vel} t={t} />
    </g>
  );
};

/* ---------- 10b: from above, the chain hangs slack ---------- */

export const Above: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - T.slack;
  const cam: Cam = { c: { x: 540, y: 960 }, zoom: 1.04 - 0.04 * outCubic(clamp(lt / 1.5)) };
  const S = toScreen(cam);
  const anchor = { x: 46, y: 560 };
  const sway = 26 * Math.sin(lt * 3.4) * Math.exp(-lt * 0.9);
  const end = { x: 530 + sway, y: 980 };
  const sag = 120 + 260 * clamp(outBack(clamp(lt / 0.7), 1.6));
  const curve = sagCurve(anchor, end, sag);
  // Chain links along the curve, alternating face-on and edge-on.
  const n = 17;
  const links: { pts: Vec[]; heat: number }[] = [];
  for (let k = 0; k < n; k++) {
    const u0 = (k + 0.5) / n;
    const p = curve(u0);
    const q = curve(Math.min(1, u0 + 0.01));
    const ang = Math.atan2(q.y - p.y, q.x - p.x);
    const face = k % 2 === 0;
    const l: Link = { c: p, ang, L: 14, rho: face ? 13 : 4, h: face ? 4 : 1.5 };
    // A clink runs up the chain from the soul to the anchor as it goes slack.
    const heat = clamp(Math.exp(-((((1 - u0) - 1.8 * lt) / 0.12) ** 2)) * Math.exp(-1.2 * lt) * 1.3);
    const offs = face ? [1, -1, 0] : [1, -1];
    offs.forEach((f) => links.push({ pts: stadium(l, f * l.h, 48).map(S), heat }));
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
  const sh = { x: 790 + sway * 0.4, y: 760 };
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
      {links.map((l, k) => (
        <Lit key={`l${k}`} pts={l.pts} heat={l.pts.map(() => l.heat)} width={1.8} />
      ))}
      <Soul p={S(add(end, { x: -22, y: 6 }))} r={30} t={t} glow={1.1} />
    </g>
  );
};

/* ---------- 11: up along the slack chain ---------- */

const PITCH = 104;
const N_LINKS = 22;
const CHAIN_X = 540;
/** Link k hangs at world y = -k·PITCH; the last one is the door to the horizon. */
const linkY = (k: number) => -k * PITCH - (k === N_LINKS - 1 ? 50 : 0);

/** The soul's height: accelerating up the chain, one link per strike at the end. */
const climbY = (t: number) => {
  const u = progress(t, T.out, CLIMB_STRIKES[CLIMB_STRIKES.length - 1]);
  return lerp(260, linkY(N_LINKS - 1.6), Math.pow(u, 1.7));
};

export const Climb: React.FC<{ t: number }> = ({ t }) => {
  const sy = climbY(t);
  const side = Math.sin((t - T.out) * 7.5);
  const soul = { x: CHAIN_X + 70 * side, y: sy };
  // The camera rises with the soul; at the end it dives into the last link.
  const door = { x: CHAIN_X, y: linkY(N_LINKS - 1) };
  const dive = inOutCubic(progress(t, 17.95, T.climbEnd));
  const follow: Vec = { x: CHAIN_X, y: sy - 260 };
  const cam: Cam = {
    c: { x: lerp(follow.x, door.x, dive), y: lerp(follow.y, door.y, dive) },
    zoom: lerp(1.05, 9, dive * dive),
    rot: 0.12 * Math.sin((t - T.out) * 1.3) * (1 - dive),
  };
  const S = toScreen(cam);

  // Cave walls on both sides, rushing down past the camera.
  const walls = [-1, 1].flatMap((sgn) =>
    Array.from({ length: 9 }, (_, k) =>
      sample(80, (u) => {
        const y = sy - 1500 + 2600 * u;
        return S({ x: CHAIN_X + sgn * (330 + k * 24 + 40 * Math.sin(y / 260 + k * 0.4)), y });
      }),
    ),
  );

  // The chain: alternate links face-on and edge-on; each struck link rings orange.
  const links: { pts: Vec[]; heat: number[]; o: number }[] = [];
  for (let k = 0; k < N_LINKS; k++) {
    const c = { x: CHAIN_X + 6 * Math.sin(k * 0.7 + t), y: linkY(k) };
    const last = k === N_LINKS - 1;
    const face = k % 2 === 0 || last;
    const l: Link = { c, ang: Math.PI / 2, L: last ? 40 : 30, rho: face ? (last ? 40 : 30) : 8, h: face ? 9 : 3 };
    const hit = CLIMB_STRIKES.findIndex((s) => Math.abs(climbY(s) - c.y) < PITCH * 0.6);
    const dt = hit >= 0 ? t - CLIMB_STRIKES[hit] : -1;
    const ring = dt >= 0 && dt < 1 ? Math.exp(-2.2 * dt) : 0;
    const offs = face ? [-1, 0, 1] : [-1, 1];
    offs.forEach((f) => {
      const pts = stadium(l, f * l.h, 64);
      links.push({ o: last ? 1 : 1 - dive, pts: pts.map(S), heat: pts.map((p) => clamp(ring * (0.5 + 0.5 * Math.cos((p.y - c.y) / 12 - dt * 30)) + heatNear(p, soul, 90))) });
    });
  }

  // The horizon shows through the last link's opening.
  const doorLink: Link = { c: door, ang: Math.PI / 2, L: 40, rho: 40, h: 9 };
  const opening = stadium(doorLink, -doorLink.h - 1, 96).map(S);
  const horizon = Array.from({ length: 8 }, (_, k) =>
    sample(40, (u) => S({ x: door.x - 60 + 120 * u, y: door.y - 4 + k * (1.6 + k * 0.7) + 1.2 * Math.sin(u * 8 + k) })),
  );

  const trail = sample(40, (u) => {
    const tt = t - 0.35 * (1 - u);
    return S({ x: CHAIN_X + 70 * Math.sin((tt - T.out) * 7.5), y: climbY(tt) });
  });
  const sparks = CLIMB_STRIKES.flatMap((s, k) => {
    const sideS = Math.sin((s - T.out) * 7.5);
    return sparksOf(60 + k, { x: CHAIN_X + 40 * sideS, y: climbY(s) }, Math.PI / 2 + (sideS > 0 ? -0.5 : 0.5), s, t, 7, 1.1);
  }).map((s) => ({ ...s, a: S(s.a), b: S(s.b) }));
  const fadeSoul = 1 - dive;
  return (
    <g>
      {walls.map((p, k) => (
        <Lit key={`w${k}`} pts={p} width={1.8} opacity={0.45} />
      ))}
      <clipPath id="door">
        <path d={d(opening, true)} />
      </clipPath>
      <g clipPath="url(#door)" opacity={progress(t, 17.6, 18.1)}>
        <path d={d(opening, true)} fill="#000" />
        {horizon.map((p, k) => (
          <Lit key={`h${k}`} pts={p} width={2.2} />
        ))}
      </g>
      {links.map((l, k) => (
        <Lit key={k} pts={l.pts} heat={l.heat} width={2.2} opacity={l.o} />
      ))}
      <Lit pts={trail} heat={trail.map((_, i) => i / 40)} width={4} opacity={fadeSoul} />
      <Sparks sparks={sparks} width={3.4} />
      <g opacity={fadeSoul}>
        <Soul p={S(soul)} r={30 * cam.zoom ** 0.3} t={t} glow={1.2} />
      </g>
    </g>
  );
};
