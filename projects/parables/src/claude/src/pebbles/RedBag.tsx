// SHOT 3 (1.8–2.3 s): a 0.5 s contrast cut into the red dimension. The open
// velvet bag seen from above, drawn in code as continuous white lines after
// Codex's concept B (references/images/pebbles-shot-03-b-from-above.png). Its
// shape is measured from Codex's clean plate (scripts/bag-outline.py →
// bagOutline.ts): the empty centre and the outer silhouette. Between them run 19
// evenly spaced rings of the mouth; below the rim, 5 lines of the bag's side.
// The knot and both tassels are drawn whole, inside the phone frame. The soul
// strikes the rim at the upper left, the rings stack and flash orange, a ripple
// runs inward to the two pebbles (frame 0's drawing) and they rattle.
// Recipes from the outgrow-style skill: contour field, push, travelling colour,
// wave, sparks. (Earlier takes: q4, q5 coded rings of our own shape; q6 the plate itself.)

import React, { useMemo } from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CENTRE, INNER, OUTER } from "./bagOutline";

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
const LINE_W = 3;

// Plate pixels → screen: the bag (plate x 31–1360) lands at x 65–915.
const K = 0.64;
const O: Vec = { x: 45, y: 171 };
const toScreen = (x: number, y: number): Vec => ({ x: O.x + x * K, y: O.y + y * K });

/** A measured outline (one radius per 2°) at angle θ, linearly interpolated. */
const radius = (arr: number[], theta: number) => {
  const n = arr.length;
  const f = ((((theta / TAU) * n) % n) + n) % n;
  const i = Math.floor(f);
  return lerp(arr[i], arr[(i + 1) % n], f - i);
};
// The bag's side shows below the rim from the knot (15°) round the bottom and up
// the left (205°), deepest at the bottom and fading out smoothly at both ends;
// elsewhere the rim is the outer silhouette.
const SIDE_DEPTH = 150;
const sideWeight = (theta: number) => {
  const deg = ((theta / TAU) * 360 + 360) % 360;
  return deg <= 15 || deg >= 205 ? 0 : Math.pow(Math.sin((Math.PI * (deg - 15)) / 190), 1.3);
};
const rimR = (theta: number) => radius(OUTER, theta) - SIDE_DEPTH * sideWeight(theta);
const RINGS = 19;
const SIDE = 5;
/** Radius of mouth ring i (0 = around the pebbles, RINGS − 1 = the rim); gaps narrow outward as in B. */
const ringR = (i: number, theta: number) => lerp(radius(INNER, theta), rimR(theta), Math.pow(i / (RINGS - 1), 0.85));
/** Radius of side line j (1 … SIDE, outermost last). */
const sideR = (j: number, theta: number) => lerp(rimR(theta), radius(OUTER, theta), j / SIDE);
const polar = (r: number, theta: number) => toScreen(CENTRE.x + r * Math.cos(theta), CENTRE.y + r * Math.sin(theta));

// The pebbles side by side in the empty centre, as in concept B.
const PEB: Vec[] = [toScreen(582, 1262), toScreen(812, 1318)];
const PEB_ROT = [-14, -9];
const PEB_W = 149;
const PEB_IMG = { file: "f0/png/pebble.png", size: [1024, 1024], box: [354, 399, 669, 627] } as const;

// The strike: the soul hits the rim at the upper left, as in concept B.
const STRIKE_T = -0.05; // a moment before the cut, so frame 0 is already action
const HIT_THETA = (212 / 360) * TAU;
const HIT = polar(rimR(HIT_THETA), HIT_THETA);
const HIT_DIR = { x: Math.cos(HIT_THETA), y: Math.sin(HIT_THETA) }; // outward
const IN_DIR = { x: -HIT_DIR.x, y: -HIT_DIR.y };
const soulPos = (t: number): Vec => {
  const dt = t - STRIKE_T;
  if (dt < 0) {
    const k = clamp(-dt / 0.25);
    return { x: HIT.x + HIT_DIR.x * 520 * inCubic(k), y: HIT.y + HIT_DIR.y * 520 * inCubic(k) - 120 * inCubic(k) };
  }
  // a press into the rim, then a small recoil
  const depth = 70 * outCubic(dt / 0.08) * (1 - 0.55 * outCubic((dt - 0.08) / 0.3));
  return { x: HIT.x + IN_DIR.x * depth, y: HIT.y + IN_DIR.y * depth };
};

/**
 * The soul pressing into the rings (outgrow-style push): every line keeps at
 * least a gap in front of the soul that grows with its order from the outside,
 * so the lines stack up and compress but never cross.
 */
const press = (p: Vec, order: number, soul: Vec, dt: number) => {
  const rx = p.x - soul.x;
  const ry = p.y - soul.y;
  const along = rx * IN_DIR.x + ry * IN_DIR.y;
  const lateral = Math.abs(rx * IN_DIR.y - ry * IN_DIR.x);
  const k = Math.exp(-Math.pow(lateral / 160, 2)) * clamp(dt / 0.03);
  const gap = 30 + 7 * order;
  const over = Math.max(0, gap - along) * k;
  return {
    p: { x: p.x + IN_DIR.x * over, y: p.y + IN_DIR.y * over },
    contact: clamp((over / 18) * k) * Math.exp(-Math.max(0, dt) * 1.4),
  };
};

// The ripple from the hit inward through the rings to the pebbles.
const WAVE_SPEED = 1700;
const WAVE_AMP = 22;
const WAVE_SIGMA = 75;

const SAMPLES = 540;
type LinePoint = Vec & { orange: number };

/** One closed line: r(θ), its order from the outside, how much colour it carries. */
const buildLine = (r: (theta: number) => number, order: number, u: number, t: number): LinePoint[] => {
  const soul = soulPos(t);
  const dt = t - STRIKE_T;
  const breathe = 1 + 0.005 * Math.sin(TAU * 1.3 * t + u * 3);
  const pts: LinePoint[] = [];
  for (let s = 0; s < SAMPLES; s++) {
    const theta = (s / SAMPLES) * TAU;
    let p = polar(r(theta) * breathe, theta);
    const pressed = press(p, order, soul, dt);
    p = pressed.p;
    let orange = pressed.contact;
    if (dt > 0) {
      // the line flashes and its orange runs along it, away from the contact
      const lag = dt - (1 - u) * 0.05;
      if (lag > 0) {
        const travel = 2.6 * lag;
        const along = Math.max(
          Math.exp(-Math.pow(angDist(theta, HIT_THETA + travel) / 0.32, 2)),
          Math.exp(-Math.pow(angDist(theta, HIT_THETA - travel) / 0.32, 2)),
        );
        orange = Math.max(orange, along * Math.exp(-lag * 2.6) * (0.45 + 0.55 * u));
      }
      // the ripple: displacement and colour rolling inward from the hit
      const dx = p.x - HIT.x;
      const dy = p.y - HIT.y;
      const dist = Math.hypot(dx, dy) || 1;
      const env = Math.exp(-Math.pow((dist - WAVE_SPEED * dt) / WAVE_SIGMA, 2)) * Math.exp(-dt * 1.6);
      p = { x: p.x + (dx / dist) * WAVE_AMP * env, y: p.y + (dy / dist) * WAVE_AMP * env };
      orange = Math.max(orange, clamp(env * 1.3));
    }
    pts.push({ x: p.x, y: p.y, orange: clamp(orange) });
  }
  return pts;
};

const f1 = (n: number) => n.toFixed(1);
const openPath = (pts: Vec[]) => pts.map((q, j) => `${j ? "L" : "M"}${f1(q.x)} ${f1(q.y)}`).join("");
const closedPath = (pts: Vec[]) => openPath(pts) + "Z";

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

// The drawstring knot sits on the rim at the lower right; both tassels hang down
// from it, whole and inside the frame (Codex cut the right one at the image edge).
const KNOT_THETA = (20 / 360) * TAU;
const KNOT = polar(rimR(KNOT_THETA), KNOT_THETA);
const knotLoops = [0, 1, 2, 3].map((j) => ({ rx: 20 + 11 * j, ry: 15 + 8 * j, rot: -30 + 12 * j }));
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
  const knob = { cx: end.x, cy: end.y + 8, rx: 19, ry: 13 };
  const fringe: string[] = [];
  for (let j = 0; j < 7; j++) {
    const fx = (j - 3) * 9;
    fringe.push(openPath([{ x: end.x + fx * 0.4, y: end.y + 24 }, { x: end.x + fx * 1.3 + sway * 0.4, y: end.y + 125 }]));
  }
  fringe.push(openPath([{ x: end.x - 3 * 11.7 + sway * 0.4, y: end.y + 125 }, { x: end.x + 3 * 11.7 + sway * 0.4, y: end.y + 125 }]));
  return { cords, fringe, knob };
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

// Camera: a shake at the cut, a slight push-in that keeps the tassels in frame.
const C: Vec = { x: 540, y: 1000 };
const camera = (t: number) => {
  const zoom = 1 + 0.03 * outCubic(t / 0.5);
  const sh = 9 * Math.exp(-Math.max(0, t - STRIKE_T) / 0.05);
  return { zoom, shake: { x: sh * Math.sin(t * 190), y: sh * Math.cos(t * 150) } };
};

export const RedBag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  const scene = useMemo(() => {
    const rings = Array.from({ length: RINGS }, (_, i) => {
      const pts = buildLine((th) => ringR(i, th), SIDE + (RINGS - 1 - i), i / (RINGS - 1), t);
      return { d: closedPath(pts), runs: orangeRuns(pts) };
    });
    // the side lines move with the rim where they meet it
    const side = Array.from({ length: SIDE }, (_, j) => closedPath(buildLine((th) => sideR(j + 1, th), SIDE, 1, t)));
    return { rings, side, rim: rings[RINGS - 1].d };
  }, [t]);

  const cam = camera(t);
  const camT = `translate(${f1(C.x + cam.shake.x)} ${f1(C.y + cam.shake.y)}) scale(${cam.zoom}) translate(${-C.x} ${-C.y})`;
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
  const sway = 5 * Math.sin(t * 9) * Math.exp(-t * 2);
  const tl = tassel({ x: KNOT.x - 12, y: KNOT.y + 22 }, { x: KNOT.x - 50, y: KNOT.y + 215 }, -18, sway);
  const tr = tassel({ x: KNOT.x + 10, y: KNOT.y + 22 }, { x: KNOT.x + 20, y: KNOT.y + 170 }, 22, sway * 1.3);
  const [x0, y0, x1, y1] = PEB_IMG.box;
  const ps = PEB_W / (x1 - x0);

  return (
    <AbsoluteFill style={{ backgroundColor: RED }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute" }}>
        <defs>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <g transform={camT} fill="none" strokeLinejoin="round" strokeLinecap="round">
          <g stroke={WHITE} strokeWidth={LINE_W}>
            {scene.side.map((d, i) => (
              <path key={`s${i}`} d={d} />
            ))}
            {/* the mouth hides the side behind it; its rim is the boldest line, as in B */}
            <path d={scene.rim} fill={RED} strokeWidth={LINE_W * 2} />
            {scene.rings.slice(0, -1).map((l, i) => (
              <path key={i} d={l.d} />
            ))}
          </g>
          {scene.rings.map((l, i) =>
            l.runs.map((r, j) => (
              <path key={`h${i}-${j}`} d={r.d} stroke={ORANGE} strokeWidth={LINE_W * 4} opacity={r.level * 0.4} filter="url(#soft)" />
            )),
          )}
          {scene.rings.map((l, i) =>
            l.runs.map((r, j) => <path key={`o${i}-${j}`} d={r.d} stroke={ORANGE} strokeWidth={LINE_W * 1.15} opacity={r.level} />),
          )}
          <g stroke={WHITE} strokeWidth={LINE_W}>
            {[tl, tr].map((tt, k) => (
              <g key={`t${k}`}>
                {[...tt.cords, ...tt.fringe].map((d, j) => (
                  <path key={j} d={d} />
                ))}
                <ellipse {...tt.knob} fill={RED} />
              </g>
            ))}
            <g transform={`translate(${f1(KNOT.x)} ${f1(KNOT.y)})`}>
              {knotLoops.map((k, j) => (
                <ellipse key={j} rx={k.rx} ry={k.ry} transform={`rotate(${k.rot})`} fill={j === knotLoops.length - 1 ? RED : "none"} />
              ))}
              {knotLoops.slice(0, -1).map((k, j) => (
                <ellipse key={`i${j}`} rx={k.rx} ry={k.ry} transform={`rotate(${k.rot})`} />
              ))}
            </g>
          </g>
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformOrigin: "0 0",
          transform: `translate(${C.x + cam.shake.x}px, ${C.y + cam.shake.y}px) scale(${cam.zoom}) translate(${-C.x}px, ${-C.y}px)`,
        }}
      >
        {PEB.map((p, k) => (
          <Img
            key={k}
            src={staticFile(PEB_IMG.file)}
            style={{
              position: "absolute",
              left: p.x + rattle[k].x - ((x0 + x1) / 2) * ps,
              top: p.y + rattle[k].y - ((y0 + y1) / 2) * ps,
              width: PEB_IMG.size[0] * ps,
              height: PEB_IMG.size[1] * ps,
              transform: `rotate(${PEB_ROT[k] + rattle[k].r}deg)`,
            }}
          />
        ))}
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>
          {sp.map((s, k) => (
            <line key={k} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={ORANGE} strokeWidth={4} strokeLinecap="round" opacity={s.o} />
          ))}
          <g transform={`translate(${f1(soul.x)} ${f1(soul.y)})`}>
            <circle r={80} fill={ORANGE} opacity={0.55} filter="url(#glow)" />
            <circle r={24} fill={ORANGE} />
            <circle r={9} fill="#fff3e6" />
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
