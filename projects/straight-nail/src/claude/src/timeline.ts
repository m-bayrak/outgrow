// The film: 28 s as one pure function of time. It drives the same parameters
// the six approved key frames use (scene.ts) and passes through each of them;
// only the transitions and the two beats without a still are new.
//
//  0.0  the spark draws the board, the three nails and the hammer
//  2.9  first strike: the left nail starts to bow … four strikes, accelerating
//  7.0  freeze: the spark runs into the middle nail as a tear, line 1a
// 10.05 impact: light runs down the nail, the board sags, line 1b is stamped
// 11.5  the energy throws the hammer away; line 1 leaves; the tear forms again
// 12.9  the camera dives into the nail; the drop strikes a waist of lines
// 15.9  breakthrough: orange floods the nail; the camera pulls out
// 17.0  threads rise from the head, white lines follow: the wings
// 21.35 the spark dives down the stem and strikes the text zone (Words.tsx)

import {
  type Vec,
  clamp,
  dampedSettle,
  hash01,
  inCubic,
  inOutCubic,
  inQuad,
  lerp,
  mix,
  outCubic,
  progress,
  smooth,
  TAU,
} from "./math";
import { H, W, v } from "./curves";
import { type Board, BOARD_TOP, type Sag, type Wave, boardTopY } from "./board";
import {
  COLLAR,
  FACE_RX,
  FACE_RY,
  type HammerPose,
  handleEnd,
  hammerPoint,
  headLines,
  lerpPose,
  swing,
} from "./hammer";
import { type Nail, type NailShape, alongNail, nailShape } from "./nail";
import {
  BOW,
  type Camera,
  LEFT_X,
  MID_LEN,
  MID_X,
  RIGHT_X,
  type Ring,
  type Scene,
  SIDE_LEN,
  type Soul,
  onHead,
} from "./scene";
import { wingTip } from "./wings";
import { WORDS } from "./wordTimes";

export const DURATION = 27;
export const FPS = 60;

const gauss = (d: number, s: number) => Math.exp(-(d * d) / (2 * s * s));

/** Where things happen, in seconds. */
export const E = {
  boardEnd: 0.85,
  // The spark draws the nails right → middle → left: hop, then up the shaft.
  nailDraw: [
    { n: 2, hop: 0.85, up: 0.97, top: 1.11 },
    { n: 1, hop: 1.11, up: 1.23, top: 1.39 },
    { n: 0, hop: 1.39, up: 1.5, top: 1.64 },
  ],
  face: [1.72, 1.88],
  head: [1.88, 2.08],
  handle: [2.14, 2.5],
  leave: 2.5,
  perch: 2.85,
  hits: [
    { t: 2.9, n: 0, a: 0, b: 1.05 },
    { t: 3.9, n: 0, a: 1.05, b: BOW },
    { t: 4.85, n: 2, a: 0, b: -1.05 },
    { t: 5.65, n: 2, a: -1.05, b: -BOW },
  ],
  above: 6.6,
  tear: 7.0,
  line1a: [7.75, 8.45],
  nod: 8.75,
  drip: 9.05,
  windup: 9.2,
  impact: 10.05,
  echo: 10.55,
  build: 10.85,
  throw: 11.5,
  gone: 12.7,
  line1out: [12.3, 12.9],
  reform: [12.15, 12.9],
  dive: [12.9, 14.3],
  strikes: [14.75, 15.35],
  breakT: 15.9,
  pullOut: [16.05, 17.0],
  flood: 16.3,
  threads: 17.0,
  reveal: [18.4, 20.6],
  wingsDone: 20.6,
  merge: 21.1,
};

// ——— the drawing spark ———

const sparkX = (t: number) => {
  const u = progress(t, 0, E.boardEnd);
  return 40 + 860 * (u * (1.4 - 0.4 * u));
};
const boardDraw = (t: number) =>
  t < E.boardEnd ? sparkX(t) : 900 + 2600 * (t - E.boardEnd);
const onBoard = (x: number) => v(x, BOARD_TOP - 8 + 3 * Math.sin(x / 37));

const hop = (a: Vec, b: Vec, u: number, lift: number) => {
  const e = smooth(u);
  return v(lerp(a.x, b.x, e), lerp(a.y, b.y, e) - lift * Math.sin(Math.PI * u));
};

/** The hammer as the spark draws it (still 1, with the handle still growing). */
const H1: HammerPose = {
  x: 185,
  y: 680,
  rot: 0,
  scale: 1,
  taper: 1,
  length: 628,
  halfWidth: 58,
};
const HEAD_GUIDE = headLines[6];
const headPoint = (f: number) =>
  hammerPoint(H1, HEAD_GUIDE[Math.round(clamp(f) * (HEAD_GUIDE.length - 1))]);
const handleLen = (t: number) =>
  lerp(8, H1.length, outCubic(progress(t, E.handle[0], E.handle[1])));

const nailTop = (i: number) => {
  const x = [LEFT_X, MID_X, RIGHT_X][i];
  const len = i === 1 ? MID_LEN : SIDE_LEN;
  return v(x, BOARD_TOP - len);
};

/** The spark while it draws everything (t < E.leave). */
const drawingSpark = (t: number): Vec => {
  if (t <= E.boardEnd) return onBoard(sparkX(t));
  let prev = onBoard(sparkX(E.boardEnd));
  for (const d of E.nailDraw) {
    const base = v(nailTop(d.n).x, BOARD_TOP - 4);
    if (t <= d.up) return hop(prev, base, progress(t, d.hop, d.up), 70);
    const top = nailTop(d.n);
    if (t <= d.top)
      return mix(base, v(top.x, top.y - 4), inOutCubic(progress(t, d.up, d.top)));
    prev = v(top.x, top.y - 4);
  }
  const faceStart = hammerPoint(H1, v(-FACE_RX, 0));
  if (t <= E.face[0]) return hop(prev, faceStart, progress(t, 1.64, E.face[0]), 30);
  if (t <= E.face[1]) {
    const a = Math.PI + TAU * smooth(progress(t, E.face[0], E.face[1]));
    return hammerPoint(H1, v(FACE_RX * Math.cos(a), FACE_RY * Math.sin(a)));
  }
  if (t <= E.head[1]) return headPoint(0.45 * smooth(progress(t, E.head[0], E.head[1])));
  const collar = hammerPoint(H1, COLLAR);
  if (t <= E.handle[0]) return mix(headPoint(0.45), collar, smooth(progress(t, E.head[1], E.handle[0])));
  return handleEnd({ ...H1, length: handleLen(t) });
};

// ——— nails ———

/** Bend of nail n: each hit bows it further with an elastic overshoot. */
const bendAt = (n: number, t: number) => {
  let b = 0;
  for (const h of E.hits) {
    if (h.n !== n || t < h.t) continue;
    const dt = t - h.t;
    b = h.b - (h.b - h.a) * Math.exp(-7 * dt) * Math.cos(TAU * 1.8 * dt);
  }
  // In the freeze both bent nails bow once more toward the straight one.
  const dt = t - E.nod;
  if (b !== 0 && dt > 0 && dt < 2)
    b += Math.sign(b) * 0.16 * Math.sin(Math.PI * clamp(dt / 0.5)) * (dt < 0.5 ? 1 : Math.exp(-3 * (dt - 0.5)) * Math.cos(TAU * 1.5 * (dt - 0.5)));
  return b;
};

/** Contact colour on a bowed nail after each of its hits. */
const sideHeat = (n: number, t: number) => {
  let amp = 0;
  for (const h of E.hits)
    if (h.n === n && t >= h.t) amp = Math.max(amp, Math.exp(-1.4 * (t - h.t)));
  if (amp < 0.01) return undefined;
  return (d: number) =>
    amp * (0.95 * gauss(d - 0.5, 0.16) + 0.4 * gauss(d - 1, 0.1));
};
const sideHeadHeat = (n: number, t: number) => {
  let a = 0;
  for (const h of E.hits)
    if (h.n === n && t >= h.t) a = Math.max(a, Math.exp(-3 * (t - h.t)));
  return a;
};

// ——— inside the nail ———

const D_PINCH = 0.5; // where the lines pinch into a waist (and the camera's anchor)
const D_REST = 0.47; // where the drop waits above it
const GAP = (D_PINCH - D_REST) * MID_LEN; // units between them
const DROP_SCREEN = 44; // the drop's radius on screen while inside (ref units)

/** The drop's offset toward the pinch (units) and how far it pushes the waist down. */
const dropStrikes = (t: number) => {
  const contact = GAP - 2 - 1.2;
  let u = 0;
  let push = 0;
  const strikes = [
    { s: E.strikes[0], p: 3 },
    { s: E.strikes[1], p: 5.5 },
  ];
  for (const { s, p } of strikes) {
    const dt = t - s;
    if (dt > -0.37 && dt <= -0.12) u = -2 * outCubic(progress(dt, -0.37, -0.12));
    else if (dt > -0.12 && dt <= 0) u = lerp(-2, contact, inCubic(progress(dt, -0.12, 0)));
    else if (dt > 0 && dt <= 0.1) u = contact + p * outCubic(dt / 0.1);
    else if (dt > 0.1 && dt <= 0.45) u = lerp(contact + p, 0, inOutCubic(progress(dt, 0.1, 0.45)));
    if (dt > 0)
      push +=
        dt < 0.1
          ? p * outCubic(dt / 0.1)
          : p * Math.exp(-5 * (dt - 0.1)) * Math.cos(TAU * 2.8 * (dt - 0.1));
  }
  // The breakthrough: a bigger wind-up, then straight through.
  const dt = t - E.breakT;
  if (dt > -0.45 && dt <= -0.13) u = -3.2 * outCubic(progress(dt, -0.45, -0.13));
  else if (dt > -0.13 && dt <= 0) u = lerp(-3.2, contact, inCubic(progress(dt, -0.13, 0)));
  else if (dt > 0) u = contact + 70 * inQuad(progress(dt, 0, 0.35)) + 8 * outCubic(progress(dt, 0, 0.08));
  if (dt > 0) push += 7 * Math.exp(-9 * dt);
  return { u, push };
};

const pinchAmount = (t: number) => {
  if (t < E.breakT) return 0.86 * smooth(progress(t, 13.9, 14.45));
  const dt = t - E.breakT;
  return 0.86 * (1 - outCubic(clamp(dt / 0.08))) - 0.55 * dampedSettle(dt, 2.2, 4);
};

// ——— the middle nail's light ———

const impactPulse = (t: number, d: number) => {
  if (t < E.impact || t > E.reform[1] + 0.1) return 0;
  const front = 1.05 * outCubic(progress(t, E.impact, E.impact + 0.45));
  const edge = clamp((front - d) / 0.08);
  const shape = (0.62 + 0.38 * gauss(d - 0.2, 0.1)) * (0.35 + 0.65 * clamp((0.95 - d) / 0.2));
  // A second wave of light rises back up before the throw.
  const back = clamp((d - (1 - 1.1 * progress(t, E.build, E.throw))) / 0.1);
  const level =
    t < E.build
      ? lerp(1, 0.72, progress(t, E.impact + 0.3, E.build))
      : t < E.throw
        ? 0.72 + 0.28 * back
        : lerp(1, 0, smooth(progress(t, E.throw + 0.2, E.reform[1])));
  return edge * shape * level;
};

const midHeat = (t: number) => {
  if (t < E.impact) return undefined;
  if (t < E.dive[1]) {
    const f = (d: number) => impactPulse(t, d);
    return t > E.reform[1] + 0.1 ? undefined : f;
  }
  const { push } = dropStrikes(t);
  // Contact colour at the waist, running both ways along the lines.
  const strikeHeat = (d: number) => {
    let h = 0;
    for (const s of [...E.strikes, E.breakT]) {
      const dt = t - s;
      if (dt < 0 || dt > 1.6) continue;
      const dist = Math.abs((d - D_PINCH) * MID_LEN - push * 0.5);
      h += Math.exp(-2.4 * dt) * (gauss(dist, 3) + 0.7 * gauss(dist - 40 * dt, 4));
    }
    return h;
  };
  if (t < E.breakT) return strikeHeat;
  // The flood: orange runs down to the board and up to the head, then stays.
  const dt = t - E.breakT;
  const down = D_PINCH + outCubic(clamp(dt / 0.45)) * (1 - D_PINCH + 0.05);
  const up = D_PINCH - outCubic(clamp((dt - 0.05) / 0.55)) * (D_PINCH + 0.05);
  const base = lerp(0.75, 0.9, progress(t, E.threads, E.wingsDone));
  return (d: number) => {
    const inFlood = clamp((down - d) / 0.03) * clamp((d - up) / 0.03);
    const flash = Math.exp(-3 * dt) * 0.25;
    // In the final hold, a soft band of light climbs the stem now and then.
    const climb =
      t > WORDS.cool
        ? 0.4 * gauss(d - (1.1 - ((t - WORDS.cool) % 1.1) / 0.8), 0.06)
        : 0;
    const lvl = t > WORDS.cool ? lerp(base, 0.6, progress(t, WORDS.cool, WORDS.cool + 0.4)) + climb : base + flash;
    return Math.max(strikeHeat(d), inFlood * lvl);
  };
};

const midHeadHeat = (t: number) => {
  let h = 0;
  if (t >= E.impact) h = Math.max(h, Math.exp(-3 * (t - E.impact)));
  if (t >= E.build && t < E.throw + 0.6)
    h = Math.max(h, smooth(progress(t, E.build, E.throw)) * (1 - progress(t, E.throw, E.throw + 0.6)));
  if (t >= E.flood) h = Math.max(h, Math.exp(-4 * (t - E.flood - 0.1)) * 0.8);
  if (t >= E.threads - 0.1)
    h = Math.max(h, lerp(1, 0, smooth(progress(t, E.threads, E.wingsDone))) * clamp((t - E.threads + 0.1) / 0.1));
  if (t >= E.merge) h = Math.max(h, 0.9 * Math.exp(-4 * (t - E.merge)));
  return h;
};

/** The pinch and the drop's lens while inside the nail. */
const inside = (t: number, zoom: number) => {
  const inner = clamp((Math.log(zoom) - Math.log(2.5)) / (Math.log(8) - Math.log(2.5)));
  if (inner <= 0) return {};
  const { push } = dropStrikes(t);
  const drop = tearState(t, zoom);
  return {
    inner,
    pinch: { d: D_PINCH + push / MID_LEN, amount: pinchAmount(t), sigma: 4.2 },
    lens: drop && drop.alpha > 0.05 ? { d: drop.d, r: drop.r * 1.15 } : undefined,
  };
};

// ——— the board ———

const impulseSag = (x: number, t: number, at: number, amp: number, heat: number, sigma: number): Sag | null => {
  const dt = t - at;
  if (dt < 0 || dt > 3) return null;
  return {
    x,
    amp: amp * Math.exp(-5 * dt) * Math.cos(TAU * 2.2 * dt),
    heat: heat * Math.exp(-2.2 * dt),
    sigma,
  };
};
const waveFrom = (x: number, t: number, at: number, amp: number, heat: number, speed = 560): Wave | null => {
  const dt = t - at;
  if (dt < 0 || dt > 2.6) return null;
  return { x, r: speed * dt, amp: amp * Math.exp(-1.3 * dt), heat: heat * Math.exp(-1.5 * dt) };
};

const boardAtT = (t: number): Board => {
  const sags: (Sag | null)[] = [];
  const waves: (Wave | null)[] = [];
  const dent = (x: number, first: number) =>
    t > first ? { x, amp: 4 * smooth(progress(t, first, first + 0.3)), heat: 0, sigma: 60 } : null;
  sags.push(dent(LEFT_X, E.hits[0].t), dent(RIGHT_X, E.hits[2].t));
  for (const h of E.hits) {
    const x = h.n === 0 ? LEFT_X : RIGHT_X;
    sags.push(impulseSag(x, t, h.t, 9, 0.7, 50));
    waves.push(waveFrom(x, t, h.t, 10, 0.85));
  }
  // The impact leaves a lasting dent under the straight nail.
  if (t > E.impact) {
    const dt = t - E.impact;
    sags.push({
      x: MID_X,
      amp: 7 + 9 * Math.exp(-4 * dt) * Math.cos(TAU * 1.6 * dt),
      heat: lerp(1, 0, smooth(progress(t, E.impact + 0.3, E.throw))),
      sigma: 70,
    });
  }
  sags.push(impulseSag(MID_X, t, E.flood, 6, 0.7, 70));
  waves.push(
    waveFrom(MID_X, t, E.impact, 11, 0.95, 620),
    waveFrom(MID_X, t, E.echo, 6, 0.6, 520),
    waveFrom(MID_X, t, E.flood, 9, 0.8, 600),
    waveFrom(MID_X, t, E.threads, 4, 0.35, 500),
  );
  // The spark crossing the board on its way to the words.
  waves.push(waveFrom(MID_X, t, WORDS.dive + 0.17, 7, 0.7, 520));
  return {
    sags: sags.filter((s): s is Sag => s !== null),
    waves: waves.filter((w): w is Wave => w !== null),
    draw: t < 1.6 ? boardDraw(t) : undefined,
  };
};

// ——— the hammer ———

const contactPose = (shape: NailShape, lean: number, gap = 4) =>
  onHead(shape, lean, 0.82, gap);
const SWING = 14;

const nailAt = (board: Board, n: number, bend: number): Nail => {
  const x = [LEFT_X, MID_X, RIGHT_X][n];
  return { x, base: boardTopY(board, x), len: n === 1 ? MID_LEN : SIDE_LEN, bend };
};

/** Poses during the four side hits (t in [E.leave, E.above]). */
const hitHammer = (t: number, board: Board): HammerPose => {
  const contactAt = (i: number, bend: number) =>
    contactPose(nailShape(nailAt(board, E.hits[i].n, bend)), 0.25);
  const raised = (i: number) => swing(contactAt(i, E.hits[i].a), SWING);
  // Strike durations shorten: the hits accelerate.
  const strike = [0.18, 0.16, 0.14, 0.12];
  let from: HammerPose = H1;
  let fromT = E.leave;
  for (let i = 0; i < E.hits.length; i++) {
    const h = E.hits[i];
    const s0 = h.t - strike[i];
    const R = raised(i);
    if (t <= s0) {
      const u = outCubic(progress(t, fromT, s0));
      const p = lerpPose(from, R, u);
      // Arc over the middle nail when crossing to the other side.
      return { ...p, y: p.y - 50 * Math.sin(Math.PI * u) * (i === 2 ? 1 : 0) };
    }
    if (t <= h.t) return lerpPose(R, contactAt(i, h.a), inCubic(progress(t, s0, h.t)));
    const follow = h.t + 0.22;
    if (t <= follow) return contactAt(i, bendAt(h.n, t));
    from = contactAt(i, bendAt(h.n, follow));
    fromT = follow;
  }
  return lerpPose(from, FREEZE, outCubic(progress(t, fromT, E.above)));
};

/** Above the middle nail in the freeze (still 3). */
const FREEZE: HammerPose = {
  x: MID_X,
  y: 572,
  rot: -6,
  scale: 0.82,
  taper: 0,
  length: 470,
  halfWidth: 40,
};

/** A point of the hammer to spin it around when it is thrown. */
const SPIN_CENTRE = v(170, -250);

const hammerAt = (t: number, board: Board, mid: NailShape): HammerPose | null => {
  if (t < E.face[0]) return null;
  if (t < E.leave) {
    return {
      ...H1,
      length: t < E.handle[0] ? 1 : handleLen(t),
      draw: {
        face: smooth(progress(t, E.face[0], E.face[1])),
        head: t < E.head[0] ? 0 : t < E.head[1] ? 0.45 * smooth(progress(t, E.head[0], E.head[1])) : lerp(0.45, 1, smooth(progress(t, E.head[1], 2.35))),
      },
    };
  }
  if (t < E.above) return hitHammer(t, board);
  const shiver = (amp: number) => amp * Math.sin(TAU * 13 * t) ;
  if (t < E.windup) return { ...FREEZE, y: FREEZE.y - 8 * smooth(progress(t, E.above, E.windup)), rot: FREEZE.rot + 0.6 * Math.sin(TAU * 0.7 * t) };
  const contact = contactPose(mid, 0, 6);
  const top: HammerPose = { ...FREEZE, y: FREEZE.y - 46, rot: FREEZE.rot - 12 };
  const s0 = E.impact - 0.16;
  if (t < s0) {
    const u = outCubic(progress(t, E.windup, s0 - 0.1));
    const p = lerpPose({ ...FREEZE, y: FREEZE.y - 8 }, top, u);
    return { ...p, x: p.x + shiver(2.4 * u) };
  }
  if (t < E.impact) return lerpPose(top, contact, inCubic(progress(t, s0, E.impact)));
  if (t < E.throw) {
    // Rests on the head; the energy builds under it and makes it tremble.
    const bounce = 9 * Math.abs(dampedSettle(t - E.impact, 3, 6));
    const build = smooth(progress(t, E.build, E.throw));
    return { ...contact, y: contact.y - bounce - 8 * build, x: contact.x + shiver(4 * build), rot: contact.rot + 1.5 * build * Math.sin(TAU * 9 * t) };
  }
  if (t > E.gone) return null;
  // Thrown: up and to the right, spinning, shrinking, out of the frame.
  const u = progress(t, E.throw, E.gone);
  const e = 1 - (1 - u) * (1 - u);
  const c0 = hammerPoint(contact, SPIN_CENTRE);
  const ctrl = v(760, 260);
  const end = v(1290, -420);
  const c = v(
    (1 - e) ** 2 * c0.x + 2 * (1 - e) * e * ctrl.x + e * e * end.x,
    (1 - e) ** 2 * c0.y + 2 * (1 - e) * e * ctrl.y + e * e * end.y,
  );
  const rot = contact.rot + 560 * e;
  const scale = lerp(0.82, 0.3, e);
  const r = (rot * Math.PI) / 180;
  const q = SPIN_CENTRE;
  return {
    ...contact,
    x: c.x - (q.x * Math.cos(r) - q.y * Math.sin(r)) * scale,
    y: c.y - (q.x * Math.sin(r) + q.y * Math.cos(r)) * scale,
    rot,
    scale,
  };
};

// ——— the tear and the drop ———

type TearState = { d: number; r: number; morph: number; alpha: number };

const tearState = (t: number, zoom: number): TearState | null => {
  if (t >= E.tear && t < E.impact + 0.12) {
    const u = progress(t, E.tear, E.tear + 0.6);
    const drip = 0.035 * Math.max(0, dampedSettle(t - E.drip, 1.1, 2.5));
    const swell = 1 + 0.12 * gauss(t - E.drip - 0.15, 0.18) + 0.05 * Math.sin(TAU * 1.3 * t);
    return {
      d: lerp(-0.05, 0.2, outCubic(u)) + drip,
      r: lerp(11, 15, u) * swell,
      morph: smooth(u),
      alpha: 1 - progress(t, E.impact, E.impact + 0.12),
    };
  }
  if (t >= E.reform[0] && t < E.breakT + 0.4) {
    const gather = smooth(progress(t, E.reform[0], E.reform[1]));
    const d = lerp(0.2, D_REST, inOutCubic(progress(t, E.reform[1], E.dive[1] - 0.1)));
    const { u } = dropStrikes(t);
    const screen = Math.min(15, DROP_SCREEN / zoom);
    const thru = progress(t, E.breakT + 0.05, E.breakT + 0.4);
    return {
      d: d + u / MID_LEN,
      r: screen * gather * (1 - thru) * (1 + 0.06 * Math.sin(TAU * 1.6 * t)),
      morph: 1,
      alpha: gather * (1 - thru),
    };
  }
  return null;
};

// ——— the soul ———

const restOnMid = (t: number, mid: NailShape): Soul => {
  let flinch = 0;
  for (const h of E.hits) flinch += Math.abs(dampedSettle(t - h.t, 3, 7));
  return {
    x: mid.tip.x,
    y: mid.tip.y - 17 - 9 * flinch,
    r: 11 * (1 + 0.1 * Math.sin(TAU * 1.6 * t)),
  };
};

/** The single soul (spark), in world units, when there is one. */
const soulPos = (t: number, mid: NailShape): Soul | null => {
  if (t < E.leave) {
    const p = drawingSpark(t);
    return { ...p, r: lerp(8, 12, progress(t, 0, E.leave)) };
  }
  if (t < E.perch) {
    const a = handleEnd(H1);
    const b = restOnMid(E.perch, mid);
    const u = inOutCubic(progress(t, E.leave, E.perch));
    const c = v(720, 330);
    return {
      x: (1 - u) ** 2 * a.x + 2 * (1 - u) * u * c.x + u * u * b.x,
      y: (1 - u) ** 2 * a.y + 2 * (1 - u) * u * c.y + u * u * b.y,
      r: lerp(12, 11, u),
    };
  }
  if (t < E.tear) return restOnMid(t, mid);
  if (t >= E.merge && t < WORDS.dive) {
    const node = v(mid.tip.x, mid.tip.y - 6);
    const charge = smooth(progress(t, E.merge + 0.02, WORDS.dive - 0.05));
    return { ...node, y: node.y - 10 * charge, r: lerp(7, 11, charge), charge };
  }
  return null;
};

/** Lead sparks: the thread ends while the wings grow, then their merge. */
const leadsAt = (t: number, mid: NailShape): Soul[] | undefined => {
  if (t < E.threads || t >= E.merge) return [];
  const node = v(mid.tip.x, mid.tip.y - 6);
  if (t < E.wingsDone) return undefined; // the default: the growing thread ends
  const u = inOutCubic(progress(t, E.wingsDone, E.merge));
  return ([1, -1] as const).map((side) => {
    const a = wingTip(node, side);
    const c = v(node.x + side * 330, node.y + 80);
    return {
      x: (1 - u) ** 2 * a.x + 2 * (1 - u) * u * c.x + u * u * node.x,
      y: (1 - u) ** 2 * a.y + 2 * (1 - u) * u * c.y + u * u * node.y,
      r: 6,
    };
  });
};

// ——— the camera ———

const CALM: Camera = { x: W / 2, y: H / 2, zoom: 1 };
const S4: Camera = { x: MID_X, y: 905, zoom: 1.04 };
const S5: Camera = { x: MID_X, y: 860, zoom: 0.86 };
const S6: Camera = { x: MID_X, y: 1040, zoom: 0.7 };

const toScreen = (c: Camera, p: Vec) =>
  v((p.x - c.x) * c.zoom + W / 2, (p.y - c.y) * c.zoom + H / 2);

/** Zoom between two cameras keeping the world point A on a straight screen path. */
const zoomAbout = (from: Camera, to: Camera, A: Vec, u: number): Camera => {
  const z = Math.exp(lerp(Math.log(from.zoom), Math.log(to.zoom), u));
  const S = mix(toScreen(from, A), toScreen(to, A), u);
  return { x: A.x - (S.x - W / 2) / z, y: A.y - (S.y - H / 2) / z, zoom: z };
};

/** The waist inside the nail, the dive's anchor (the board is still there). */
const ANCHOR = v(MID_X, BOARD_TOP + 7 - (1 - D_PINCH) * MID_LEN);
const INSIDE: Camera = { x: ANCHOR.x, y: ANCHOR.y - 6, zoom: 22 };

const punch = (t: number, at: number, amount: number) => {
  const dt = t - at;
  if (dt < -0.12 || dt > 0.8) return 1;
  if (dt < 0) return 1 + amount * inQuad(progress(dt, -0.12, 0));
  return 1 + amount * (1 - outCubic(progress(dt, 0, 0.6)));
};
const shake = (t: number, at: number, amp: number, seed: number) => {
  const dt = t - at;
  if (dt < 0 || dt > 0.5) return v(0, 0);
  const k = amp * Math.exp(-dt / 0.06);
  return v(k * Math.sin(TAU * 31 * dt + seed), k * Math.cos(TAU * 27 * dt + 2 * seed));
};

const baseCamera = (t: number, mid: NailShape): Camera => {
  if (t < E.impact) {
    // Attracted to the drawing spark: a weighted average of its last 0.3 s.
    let c = CALM;
    if (t < 3.4) {
      let sx = 0;
      let sy = 0;
      let w = 0;
      for (let k = 0; k <= 6; k++) {
        const s = soulPos(Math.max(0, t - k * 0.05), mid);
        if (!s) continue;
        const wk = 1 - k / 7;
        sx += s.x * wk;
        sy += s.y * wk;
        w += wk;
      }
      const f = 0.08 * (1 - progress(t, 2.6, 3.4));
      if (w > 0) c = { ...CALM, x: lerp(CALM.x, sx / w, f), y: lerp(CALM.y, sy / w, f) };
    }
    return { ...c, zoom: 1 + 0.012 * smooth(progress(t, E.tear, E.impact)) };
  }
  if (t < E.dive[0]) return S4;
  if (t < E.dive[1]) return zoomAbout(S4, INSIDE, ANCHOR, inOutCubic(progress(t, E.dive[0], E.dive[1])));
  if (t < E.pullOut[0]) return INSIDE;
  if (t < E.pullOut[1]) return zoomAbout(INSIDE, S5, ANCHOR, inOutCubic(progress(t, E.pullOut[0], E.pullOut[1])));
  if (t < E.reveal[0]) return { ...S5, zoom: lerp(0.86, 0.85, progress(t, E.pullOut[1], E.reveal[0])) };
  if (t < E.reveal[1]) {
    const u = inOutCubic(progress(t, E.reveal[0], E.reveal[1]));
    const from = { ...S5, zoom: 0.85 };
    return { x: lerp(from.x, S6.x, u), y: lerp(from.y, S6.y, u), zoom: Math.exp(lerp(Math.log(from.zoom), Math.log(S6.zoom), u)) };
  }
  // The end is never frozen: a slow drift in.
  return { ...S6, zoom: lerp(0.7, 0.712, progress(t, E.reveal[1], DURATION)) };
};

export const cameraAt = (t: number, mid: NailShape): Camera => {
  const c = baseCamera(t, mid);
  let z = c.zoom;
  // Crash punches for the two decisive moments, nudges for the rest.
  z *= punch(t, E.impact, 0.3) * punch(t, E.breakT, 0.3);
  for (const h of E.hits) z *= punch(t, h.t, 0.04);
  for (const s of E.strikes) z *= punch(t, s, 0.05);
  z *= punch(t, WORDS.land, 0.05);
  const sh = [
    shake(t, E.impact, 15, 1),
    shake(t, E.breakT, 15, 2),
    ...E.hits.map((h, i) => shake(t, h.t, 4, 3 + i)),
    ...E.strikes.map((s, i) => shake(t, s, 4, 9 + i)),
    shake(t, WORDS.land, 4, 12),
  ].reduce((a, b) => v(a.x + b.x, a.y + b.y), v(0, 0));
  // A slight lean while the hammer fights the side nails.
  const lean = 0.7 * Math.sin(TAU * 0.35 * (t - 2.5)) * clamp((t - 2.5) / 0.5) * (1 - progress(t, 6.2, 7.0));
  return { ...c, zoom: z, rot: lean, shakeX: sh.x, shakeY: sh.y };
};

// ——— line 1 ———

const line1At = (t: number) => {
  if (t < E.line1a[0] || t > E.line1out[1]) return null;
  const a = progress(t, E.line1a[0], E.line1a[1]);
  const b = progress(t, E.impact, E.impact + 0.12);
  const wave = t > E.impact && t < E.impact + 1.6 ? 620 * (t - E.impact) : 0;
  const out = inQuad(progress(t, E.line1out[0], E.line1out[1]));
  return { a, b, wave, out };
};

// ——— rings ———

const ringsAt = (t: number, mid: NailShape): Ring[] => {
  const head = v(mid.tip.x, mid.tip.y - 6);
  const out: Ring[] = [];
  const ring = (at: Vec, t0: number, r0: number, r1: number, dur: number) => {
    const p = progress(t, t0, t0 + dur);
    if (p > 0 && p < 1) out.push({ ...at, r: lerp(r0, r1, outCubic(p)), a: 1 - p });
  };
  ring(head, E.impact, 30, 300, 0.55);
  ring(head, E.throw, 30, 220, 0.5);
  ring(head, E.threads, 20, 200, 0.5);
  ring(head, E.merge, 14, 160, 0.45);
  // In the hold, each band of light that reaches the head sends a soft ring.
  for (let k = 0; ; k++) {
    const at = WORDS.cool + 0.88 + 1.1 * k;
    if (at > DURATION) break;
    const p = progress(t, at, at + 0.6);
    if (p > 0 && p < 1) out.push({ ...head, r: lerp(20, 150, outCubic(p)), a: 0.55 * (1 - p) });
  }
  return out;
};

// ——— the film ———

/** The soul's own recent path, for its tail (pure: sampled from earlier times). */
const tailOf = (t: number, mid: NailShape): Vec[] => {
  const pts: Vec[] = [];
  for (let k = 0; k <= 12; k++) {
    const tk = t - k / FPS;
    if (tk < 0) break;
    const s = soulPos(tk, mid);
    if (!s) break;
    pts.push(s);
  }
  return pts;
};

export const film = (t: number): Scene => {
  const board = boardAtT(t);
  // The middle nail first: the camera, the soul and the hammer read its head.
  const midBase: Nail = nailAt(board, 1, 0);
  const midPlain = nailShape(midBase);
  const camera = cameraAt(t, midPlain);
  const tear = tearState(t, camera.zoom);
  const drawState = (n: number) => {
    const d = E.nailDraw.find((q) => q.n === n)!;
    return {
      draw: t < d.up ? 0 : progress(t, d.up, d.top),
      headPop: outCubic(progress(t, d.top - 0.03, d.top + 0.14)) * (1 + 0.25 * Math.sin(Math.PI * progress(t, d.top - 0.03, d.top + 0.2))),
    };
  };
  const drawing = t < 1.7;
  const nails: Nail[] = [0, 1, 2].map((n) => {
    const base = nailAt(board, n, n === 1 ? 0 : bendAt(n, t));
    const dr = drawing ? drawState(n) : {};
    if (n === 1)
      return {
        ...base,
        ...dr,
        heat: midHeat(t),
        headHeat: midHeadHeat(t),
        ...inside(t, camera.zoom),
      };
    return { ...base, ...dr, heat: sideHeat(n, t), headHeat: sideHeadHeat(n, t) };
  });
  const hammer = hammerAt(t, board, midPlain);
  const soul = soulPos(t, midPlain);
  const grow = t < E.threads ? null : (smooth(progress(t, E.threads, E.wingsDone)) + progress(t, E.threads, E.wingsDone)) / 2;
  const beat = 0.055 * Math.sin(TAU * 0.45 * (t - E.wingsDone)) * smooth(progress(t, E.wingsDone, E.wingsDone + 1));
  const node = v(midPlain.tip.x, midPlain.tip.y - 6);
  return {
    camera,
    board,
    nails,
    hammer,
    soul: soul ? { ...soul, tail: tailOf(t, midPlain) } : null,
    tear: tear && tear.alpha > 0.01 ? tear : null,
    wings: grow,
    wingBeat: beat,
    leads: leadsAt(t, midPlain),
    rings: ringsAt(t, midPlain),
    line1: line1At(t),
    finale: t >= WORDS.dive ? { t, from: toScreen(cameraAt(WORDS.dive, midPlain), node) } : null,
  };
};

/** Deterministic flicker for the gathering rays. */
export const flicker = (t: number, k: number) => hash01(Math.floor(t * 30) * 17 + k * 131);

export { alongNail };
