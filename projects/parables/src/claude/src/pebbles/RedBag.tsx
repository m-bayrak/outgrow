// SHOT 3 (1.8–2.3 s): a 0.5 s contrast cut into the red dimension. The open
// velvet bag seen from above (concept B, references/images/pebbles-shot-03-b-from-above.png)
// as one family of closed white contour lines around the two black pebbles; the
// soul strikes the outer ring from the left, the lines flash orange and a ripple
// runs inward to the pebbles, which rattle. Laid out as concept B: the island of
// rings centred on the pebbles, the bag's side hanging below it, a big knot on the
// rim. (A first take kept the pebbles where SHOT 2 leaves them; it read less clearly.)
// Built from the outgrow-style reference recipes: contour field, push, wave, sparks.

import React, { useMemo } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

type Vec = { x: number; y: number };
const TAU = Math.PI * 2;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const inCubic = (x: number) => Math.pow(clamp(x), 3);
const angDist = (a: number, b: number) => {
  const d = (((a - b) % TAU) + TAU) % TAU;
  return d > Math.PI ? d - TAU : d;
};
/** Seeded hash in [0, 1). */
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const RED = "#8a0c13";
const WHITE = "#ffffff";
const ORANGE = "#ff6a00";
const LINE_W = 2.4;

// The pebbles side by side in the middle of the bag, as in concept B.
const PEB: Vec[] = [
  { x: 448, y: 1000 },
  { x: 618, y: 1040 },
];
const PEB_ROT = [-14, -9];
const PEB_W = 165;
const PEB_IMG = { file: "f0/png/pebble.png", size: [1024, 1024], box: [354, 399, 669, 627] } as const;

// The contour field: inner rings hug the two pebbles; the outer ones open a little
// upward, so the island reads as the open mouth of a bag seen from above.
const LINES = 20;
const SAMPLES = 480;
const PAIR: Vec = { x: 533, y: 1022 };
const RIM_C: Vec = { x: 515, y: 960 };
const ringCentre = (u: number): Vec => ({ x: lerp(PAIR.x, RIM_C.x, Math.pow(u, 1.3)), y: lerp(PAIR.y, RIM_C.y, Math.pow(u, 1.3)) });
const ringRx = (u: number) => lerp(178, 470, Math.pow(u, 0.95));
const ringRy = (u: number) => lerp(98, 400, Math.pow(u, 0.95));
/** Gathers at the rim: soft lobes grow toward the outside, a pinch toward the knot. */
const KNOT_THETA = 0.55;
const gather = (u: number, theta: number) => {
  const lobes = 0.07 * Math.pow(u, 1.8) * Math.sin(6 * theta + 0.9) + 0.03 * Math.pow(u, 1.5) * Math.sin(3 * theta - 0.4);
  const pinch = -0.07 * Math.pow(u, 2) * Math.exp(-Math.pow(angDist(theta, KNOT_THETA) / 0.22, 2));
  return 1 + lobes + pinch;
};
const basePoint = (u: number, theta: number): Vec => {
  const c = ringCentre(u);
  const g = gather(u, theta);
  return { x: c.x + ringRx(u) * g * Math.cos(theta), y: c.y + ringRy(u) * g * Math.sin(theta) };
};

// The strike: the soul hits the outer ring on the left, just above the middle.
const STRIKE_T = -0.05; // a moment before the cut, so frame 0 is already action
const HIT_THETA = Math.PI + 0.42;
const HIT = basePoint(1, HIT_THETA);
const HIT_DIR = { x: Math.cos(HIT_THETA), y: Math.sin(HIT_THETA) }; // outward from the bag
const soulPos = (t: number): Vec => {
  const dt = t - STRIKE_T;
  // in from the left, a press into the rings, a small recoil
  if (dt < 0) {
    const k = clamp(-dt / 0.25);
    return { x: HIT.x + HIT_DIR.x * 520 * inCubic(k) - 40 * k, y: HIT.y + HIT_DIR.y * 520 * inCubic(k) - 160 * inCubic(k) };
  }
  const depth = 85 * outCubic(dt / 0.08) * (1 - 0.55 * outCubic((dt - 0.08) / 0.3));
  return { x: HIT.x - HIT_DIR.x * depth, y: HIT.y - HIT_DIR.y * depth };
};

// Ripple from the contact point inward through the rings to the pebbles.
const WAVE_SPEED = 2100;
const WAVE_AMP = 30;
const WAVE_SIGMA = 80;

type LinePoint = Vec & { orange: number };

/**
 * The soul pressing into the rings (outgrow-style "push"): every line keeps at
 * least a gap in front of the soul that grows by line order from the outside
 * (0 = outermost cord), so the lines stack up and compress but never cross.
 */
const IN_DIR = { x: -HIT_DIR.x, y: -HIT_DIR.y };
const press = (p: Vec, order: number, soul: Vec, dt: number) => {
  const rx = p.x - soul.x;
  const ry = p.y - soul.y;
  const along = rx * IN_DIR.x + ry * IN_DIR.y;
  const lateral = Math.abs(rx * IN_DIR.y - ry * IN_DIR.x);
  const k = Math.exp(-Math.pow(lateral / 175, 2)) * clamp(dt / 0.03);
  const gap = 26 + 8 * order;
  const over = Math.max(0, gap - along) * k;
  return {
    p: { x: p.x + IN_DIR.x * over, y: p.y + IN_DIR.y * over },
    contact: clamp((over / 18) * k) * Math.exp(-Math.max(0, dt) * 1.4),
  };
};

const buildLine = (i: number, t: number): LinePoint[] => {
  const u = i / (LINES - 1);
  const soul = soulPos(t);
  const dt = t - STRIKE_T;
  const pts: LinePoint[] = [];
  for (let s = 0; s < SAMPLES; s++) {
    const theta = (s / SAMPLES) * TAU;
    let p = basePoint(u, theta);
    const breathe = 1 + 0.006 * Math.sin(TAU * 1.3 * t + u * 3);
    const c = ringCentre(u);
    p = { x: c.x + (p.x - c.x) * breathe, y: c.y + (p.y - c.y) * breathe };
    let orange = 0;

    // the soul's body pressing in: rings stack and compress, never cross
    const pressed = press(p, LINES - 1 - i + 3, soul, dt);
    p = pressed.p;
    orange = Math.max(orange, pressed.contact);

    // the ring flashes and its orange travels along it, away from the contact
    if (dt > 0) {
      const ang = Math.atan2((p.y - c.y) / ringRy(u), (p.x - c.x) / ringRx(u));
      const lag = dt - (1 - u) * 0.06; // outer rings first
      if (lag > 0) {
        const travel = 3.0 * lag;
        const along = Math.max(
          Math.exp(-Math.pow(angDist(ang, HIT_THETA + travel) / 0.3, 2)),
          Math.exp(-Math.pow(angDist(ang, HIT_THETA - travel) / 0.3, 2)),
        );
        orange = Math.max(orange, along * Math.exp(-lag * 2.6) * (0.5 + 0.5 * u));
      }
    }

    // the ripple: a ring of displacement and colour rolling inward from the contact
    if (dt > 0) {
      const dx = p.x - HIT.x;
      const dy = p.y - HIT.y;
      const dist = Math.hypot(dx, dy) || 1;
      const front = WAVE_SPEED * dt;
      const env = Math.exp(-Math.pow((dist - front) / WAVE_SIGMA, 2)) * Math.exp(-dt * 1.6);
      p = { x: p.x + (dx / dist) * WAVE_AMP * env, y: p.y + (dy / dist) * WAVE_AMP * env };
      orange = Math.max(orange, clamp(env * 1.3));
    }

    pts.push({ x: p.x, y: p.y, orange: clamp(orange) });
  }
  return pts;
};

const f1 = (n: number) => n.toFixed(1);
const closedPath = (pts: Vec[]) => pts.map((q, j) => `${j ? "L" : "M"}${f1(q.x)} ${f1(q.y)}`).join("") + "Z";
const openPath = (pts: Vec[]) => pts.map((q, j) => `${j ? "L" : "M"}${f1(q.x)} ${f1(q.y)}`).join("");

/** Orange runs along a closed line, grouped by quantised intensity. */
const orangeRuns = (pts: LinePoint[]) => {
  const levels = 6;
  const runs: { d: string; level: number }[] = [];
  const n = pts.length;
  let cur: { pts: Vec[]; level: number } | null = null;
  for (let k = 0; k <= n; k++) {
    const p = pts[k % n];
    const level = Math.round(p.orange * levels);
    if (cur && (level !== cur.level || k === n)) {
      cur.pts.push(p);
      if (cur.level > 0 && cur.pts.length > 1) runs.push({ d: openPath(cur.pts), level: cur.level / levels });
      cur = null;
    }
    if (!cur && k < n) cur = { pts: [p], level };
    else if (cur) cur.pts.push(p);
  }
  return runs;
};

// The drawstring: a cord of three lines just outside the rim, gathered into a
// knot at the upper right, two cords with tassels hanging out over the rim.
const KNOT = basePoint(1, KNOT_THETA);
const cordLines = (soul: Vec, dt: number): string[] => {
  const out: string[] = [];
  for (let j = 0; j < 3; j++) {
    const pts: Vec[] = [];
    for (let s = 0; s <= 240; s++) {
      const theta = (s / 240) * TAU;
      const p = basePoint(1, theta);
      const c = ringCentre(1);
      const d = Math.hypot(p.x - c.x, p.y - c.y) || 1;
      const off = 14 + 9 * j;
      pts.push(press({ x: p.x + ((p.x - c.x) / d) * off, y: p.y + ((p.y - c.y) / d) * off }, 2 - j, soul, dt).p);
    }
    out.push(closedPath(pts));
  }
  return out;
};
/** The bag's side below the mouth: the rim's shape repeated lower and a little wider, hidden behind the mouth. */
const BODY_LINES = 8;
const bodyLines = (soul: Vec, dt: number): string[] => {
  const out: string[] = [];
  const c = ringCentre(1);
  for (let k = 1; k <= BODY_LINES; k++) {
    const pts: Vec[] = [];
    for (let s = 0; s <= 240; s++) {
      const theta = (s / 240) * TAU;
      const p = basePoint(1, theta);
      const d = Math.hypot(p.x - c.x, p.y - c.y) || 1;
      const off = 32;
      const q = { x: p.x + ((p.x - c.x) / d) * off, y: p.y + ((p.y - c.y) / d) * off };
      const wide = 1 + 0.005 * k;
      pts.push(press({ x: c.x + (q.x - c.x) * wide, y: q.y + 13 * k + 0.018 * k * Math.max(0, q.y - c.y) }, 0, soul, dt).p);
    }
    out.push(closedPath(pts));
  }
  return out;
};
const knotLoops = () =>
  [0, 1, 2, 3, 4].map((j) => ({ rx: 20 + 13 * j, ry: 15 + 10 * j, rot: -20 + 10 * j }));
/** A hanging cord (three lines) ending in a tassel. */
const tassel = (from: Vec, to: Vec, bend: number, sway: number) => {
  const mid = { x: (from.x + to.x) / 2 + bend, y: (from.y + to.y) / 2 };
  const cords: string[] = [];
  for (let j = -1; j <= 1; j++) {
    const pts: Vec[] = [];
    for (let s = 0; s <= 30; s++) {
      const k = s / 30;
      const a = { x: lerp(from.x, mid.x, k), y: lerp(from.y, mid.y, k) };
      const b = { x: lerp(mid.x, to.x + sway, k), y: lerp(mid.y, to.y, k) };
      pts.push({ x: lerp(a.x, b.x, k) + j * 8, y: lerp(a.y, b.y, k) });
    }
    cords.push(openPath(pts));
  }
  const end = { x: to.x + sway, y: to.y };
  const fringe: string[] = [];
  for (let j = 0; j < 7; j++) {
    const fx = (j - 3) * 10;
    fringe.push(openPath([{ x: end.x + fx * 0.45, y: end.y + 18 }, { x: end.x + fx * 1.3 + sway * 0.4, y: end.y + 125 }]));
  }
  const bind = [0, 1, 2].map((j) => openPath([{ x: end.x - 17, y: end.y + 4 + j * 9 }, { x: end.x + 17, y: end.y + 4 + j * 9 }]));
  return { cords, fringe, bind, end };
};

// Sparks from the strike: seeded, a pure function of time since the strike.
const sparks = (t: number) => {
  const dt = t - STRIKE_T;
  if (dt <= 0 || dt > 0.45) return [];
  const base = Math.atan2(HIT_DIR.y, HIT_DIR.x);
  return Array.from({ length: 10 }, (_, k) => {
    const a = base + (hash(k + 1) - 0.5) * 2.4;
    const v = 900 + 600 * hash(k + 11);
    const travel = (v / 4) * (1 - Math.exp(-4 * dt));
    const x = HIT.x + Math.cos(a) * travel;
    const y = HIT.y + Math.sin(a) * travel + 300 * dt * dt;
    const len = 26 + 20 * hash(k + 21);
    return { x1: x, y1: y, x2: x - Math.cos(a) * len, y2: y - Math.sin(a) * len, o: clamp(1 - dt / 0.4) };
  });
};

// Camera: a small shake at the cut, then a push-in toward the pebbles.
const camera = (t: number) => {
  const zoom = 1 + 0.08 * outCubic(t / 0.5);
  const sh = 9 * Math.exp(-Math.max(0, t - STRIKE_T) / 0.05);
  return { zoom, centre: { x: lerp(540, 530, outCubic(t / 0.5)), y: lerp(960, 1000, outCubic(t / 0.5)) }, shake: { x: sh * Math.sin(t * 190), y: sh * Math.cos(t * 150) } };
};

export const RedBag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  const scene = useMemo(() => {
    const lines = Array.from({ length: LINES }, (_, i) => {
      const pts = buildLine(i, t);
      return { d: closedPath(pts), runs: orangeRuns(pts) };
    });
    return { lines, cords: cordLines(soulPos(t), t - STRIKE_T), body: bodyLines(soulPos(t), t - STRIKE_T) };
  }, [t]);

  const cam = camera(t);
  const camT = `translate(${f1(width / 2 + cam.shake.x)} ${f1(height / 2 + cam.shake.y)}) scale(${cam.zoom}) translate(${f1(-cam.centre.x)} ${f1(-cam.centre.y)})`;
  // at frame 0 the camera is the identity: scene pixels are screen pixels, so the cut lands on the pebbles

  const soul = soulPos(t);
  const sp = sparks(t);
  // the pebbles rattle when the ripple reaches them
  const rattle = PEB.map((p, k) => {
    const d = Math.hypot(p.x - HIT.x, p.y - HIT.y);
    const dt = t - STRIKE_T - d / WAVE_SPEED;
    if (dt <= 0) return { x: 0, y: 0, r: 0 };
    const s = Math.exp(-dt * 10) * Math.sin(dt * 60 + k);
    return { x: ((p.x - HIT.x) / d) * 9 * s, y: ((p.y - HIT.y) / d) * 9 * s, r: 5 * s };
  });
  const sway = 6 * Math.sin(t * 9) * Math.exp(-t * 2);
  const tl = tassel({ x: KNOT.x - 10, y: KNOT.y + 30 }, { x: KNOT.x - 25, y: KNOT.y + 230 }, 30, sway);
  const tr = tassel({ x: KNOT.x + 14, y: KNOT.y + 28 }, { x: KNOT.x + 50, y: KNOT.y + 190 }, 28, sway * 1.3);

  const [x0, y0, x1] = PEB_IMG.box;
  const ps = PEB_W / (x1 - x0);

  return (
    <AbsoluteFill style={{ backgroundColor: RED }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <g transform={camT}>
          <g>
            <g fill="none" strokeLinejoin="round" strokeLinecap="round" stroke={WHITE} strokeWidth={LINE_W}>
              {scene.body.map((d, i) => (
                <path key={`b${i}`} d={d} />
              ))}
              {/* the mouth hides the side behind it */}
              <path d={scene.cords[2]} fill={RED} stroke="none" />
              {scene.lines.map((l, i) => (
                <path key={i} d={l.d} />
              ))}
              {scene.cords.map((d, i) => (
                <path key={`c${i}`} d={d} />
              ))}
              {[tl, tr].map((tt, k) => (
                <g key={`t${k}`}>
                  {[...tt.cords, ...tt.fringe, ...tt.bind].map((d, j) => (
                    <path key={j} d={d} />
                  ))}
                </g>
              ))}
              <g transform={`translate(${f1(KNOT.x)} ${f1(KNOT.y)})`}>
                {knotLoops().map((k, j) => (
                  <ellipse key={j} rx={k.rx} ry={k.ry} transform={`rotate(${k.rot})`} fill={j === 3 ? RED : "none"} />
                ))}
                {knotLoops().map((k, j) => (
                  <ellipse key={`i${j}`} rx={k.rx} ry={k.ry} transform={`rotate(${k.rot})`} />
                ))}
              </g>
            </g>
            <g fill="none" strokeLinejoin="round" strokeLinecap="round">
              {scene.lines.map((l, i) =>
                l.runs.map((r, j) => (
                  <path key={`h${i}-${j}`} d={r.d} stroke={ORANGE} strokeWidth={LINE_W * 4} opacity={r.level * 0.4} filter="url(#soft)" />
                )),
              )}
              {scene.lines.map((l, i) =>
                l.runs.map((r, j) => <path key={`o${i}-${j}`} d={r.d} stroke={ORANGE} strokeWidth={LINE_W * 1.2} opacity={r.level} />),
              )}
            </g>
            {sp.map((s, k) => (
              <line key={k} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={ORANGE} strokeWidth={4} strokeLinecap="round" opacity={s.o} />
            ))}
            <g transform={`translate(${f1(soul.x)} ${f1(soul.y)})`}>
              <circle r={80} fill={ORANGE} opacity={0.55} filter="url(#glow)" />
              <circle r={27} fill={ORANGE} />
              <circle r={10} fill="#fff3e6" />
            </g>
          </g>
        </g>
      </svg>
      {/* the pebbles, the same drawing as on earth, under the same camera */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "0 0",
          transform: `translate(${width / 2 + cam.shake.x}px, ${height / 2 + cam.shake.y}px) scale(${cam.zoom}) translate(${-cam.centre.x}px, ${-cam.centre.y}px)`,
        }}
      >
        {PEB.map((p, k) => (
          <Img
            key={k}
            src={staticFile(PEB_IMG.file)}
            style={{
              position: "absolute",
              left: p.x + rattle[k].x - ((x0 + x1) / 2) * ps,
              top: p.y + rattle[k].y - ((y0 + PEB_IMG.box[3]) / 2) * ps,
              width: PEB_IMG.size[0] * ps,
              height: PEB_IMG.size[1] * ps,
              transform: `rotate(${PEB_ROT[k] + rattle[k].r}deg)`,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
