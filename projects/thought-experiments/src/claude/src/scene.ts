// The whole short as a pure function of time (seconds).

import {
  type Vec,
  TAU,
  clamp,
  dampedSettle,
  inOutCubic,
  keyed,
  lerp,
  mix,
  outBack,
  outCubic,
  progress,
  smooth,
} from "./math";
import { type Pose, PLANKS, plankPt } from "./ship";

export const FPS = 60;
export const DURATION = 13;

/** Strikes: strike n renews plank n (0 = keel). The first is just before frame 0. */
export const STRIKES = [-0.12, 1.0, 2.3, 3.2, 3.9, 4.5, 5.0, 5.4, 5.75, 6.05];
const STITCHED = STRIKES.length; // planks renewed one by one; the flood renews the rest
const HEART = STITCHED + 0.5; // where the soul settles, in plank units

export const T = {
  taut: 6.3, // lines pull taut
  flood: 6.6, // breakthrough: orange floods, the ship grows
  grown: 7.5,
  doubt: 7.6,
  know: 8.4, // recognition: the old rhythm returns
  pan: 8.5,
  word1: 10.2,
  word2: 10.8,
};

const WATER = { x: 540, y: 1220 }; // world
const GROWN = 1.37;

/** Rocking in the ship's own rhythm: two short swings, one long. Degrees. */
const rhythm = (t: number) => {
  const p = ((t % 2.4) + 2.4) % 2.4;
  const seg = (a: number, b: number, amp: number) =>
    amp * Math.sin((TAU * (p - a)) / (b - a));
  if (p < 0.45) return seg(0, 0.45, 1.3);
  if (p < 0.9) return seg(0.45, 0.9, 1.3);
  return seg(0.9, 2.4, 2.6);
};

const stitchU = (i: number) => 0.03 + 0.13 * Math.sin(i * 0.85);

export type Soul = { p: Vec; r: number; alpha: number; charge: number };

export type Scene = {
  t: number;
  pose: Pose;
  soul: Soul;
  thread: Vec[];
  flare: number;
  /** Orange 0…1 at a world point on line `kind/idx` (planks get the travelling flash). */
  heat: (kind: string, idx: number, q: Vec) => number;
  cam: { dy: number; zoom: number };
  hook: number[]; // per hook line: 0 in place … 1 knocked off
  hookShake: number;
  words: [number, number]; // 0 … 1 arrival of each line
};

export const scene = (t: number): Scene => {
  // Growth and the rocking.
  const g = outBack(progress(t, T.flood, T.grown), 1.2);
  const still = 1 - smooth(progress(t, T.doubt - 0.2, T.doubt)) + smooth(progress(t, T.know, T.know + 0.3));
  const rockT = t < T.know ? t : t - T.know; // the rhythm restarts from its first beat
  const rot = rhythm(rockT) * clamp(still) * (1 - 0.7 * smooth(progress(t, T.taut, T.flood)));
  const taut =
    smooth(progress(t, T.taut, T.flood)) * (1 - smooth(progress(t, T.flood + 0.2, T.flood + 0.7)));

  const renewFlood = smooth(progress(t, T.flood, T.flood + 0.5));
  const worn: number[] = [];
  const bend: number[] = [];
  const tilt: number[] = [];
  for (let i = 0; i < PLANKS; i++) {
    const own = i < STITCHED ? progress(t, STRIKES[i], STRIKES[i] + 0.15) : renewFlood;
    worn.push(1 - own);
    let b = 0;
    STRIKES.forEach((s, n) => {
      b += dampedSettle(t - s, 2.6, 5) * 9 * Math.exp(-Math.abs(i - n) / 3);
    });
    bend.push(b);
    tilt.push(i < STITCHED ? own * 0.45 * (i / (STITCHED - 1)) * 10 * 0.4 : 0);
  }

  const pose: Pose = {
    x: WATER.x,
    y: WATER.y + 3 * Math.sin(TAU * (rockT / 2.4)) * clamp(still),
    scale: lerp(1, GROWN, g),
    mast: lerp(1, 1.06, g),
    rot,
    worn,
    bend,
    tilt,
    taut,
    jib: smooth(progress(t, T.flood + 0.3, T.grown + 0.1)),
    rail: outBack(progress(t, T.flood + 0.45, T.grown + 0.15), 1.6),
  };

  // Stitches and the soul climbing from plank to plank.
  const stitch = (i: number) => plankPt(pose, i, stitchU(i));
  const heart = (() => {
    const a = plankPt(pose, Math.floor(HEART), 0.03);
    const b = plankPt(pose, Math.ceil(HEART), 0.03);
    return mix(a, b, HEART % 1);
  })();
  let n = 0;
  while (n + 1 < STITCHED && STRIKES[n + 1] <= t) n++;
  let p: Vec;
  let charge = 0;
  if (n + 1 < STITCHED) {
    const a = STRIKES[n];
    const b = STRIKES[n + 1];
    const f = progress(t, a, b);
    // Rise half way after the hit, gather, then strike the next plank.
    const up = { x: 0, y: -6 * pose.scale };
    const from = stitch(n);
    const to = stitch(n + 1);
    const rise = outCubic(clamp(f / 0.35));
    const strike = Math.pow(clamp((f - 0.7) / 0.3), 2.2);
    const base = mix(from, mix(from, to, 0.45), rise);
    p = mix(base, to, strike);
    p = { x: p.x + up.x, y: p.y + up.y * (1 - strike) };
    charge = smooth(progress(f, 0.4, 0.75)) * (1 - strike);
  } else {
    p = mix(stitch(STITCHED - 1), heart, inOutCubic(progress(t, STRIKES[STITCHED - 1] + 0.1, T.taut)));
    charge = smooth(progress(t, T.taut, T.flood)) * (1 - smooth(progress(t, T.flood, T.flood + 0.15)));
  }

  const doubt = smooth(progress(t, T.doubt, T.doubt + 0.4)) * (1 - smooth(progress(t, T.know, T.know + 0.5)));
  const r = lerp(9, 12, smooth(progress(t, T.flood, T.grown))) * (1 - 0.35 * doubt);
  const soul: Soul = { p, r, alpha: 1 - 0.4 * doubt, charge };

  const thread: Vec[] = [];
  for (let i = 0; i < STITCHED && STRIKES[i] <= t; i++) thread.push(stitch(i));
  thread.push(p);

  // Heat: the travelling flash on a freshly struck plank, then the flood.
  const floodFront = outCubic(progress(t, T.flood, T.flood + 0.55)) * 1100;
  const floodLevel = 1 - smooth(progress(t, T.flood + 0.5, T.grown + 0.3));
  const heat = (kind: string, idx: number, q: Vec) => {
    let h = 0;
    if (kind === "plank" && idx < STITCHED) {
      const age = t - STRIKES[idx];
      if (age >= 0 && age < 1.2) {
        const dx = Math.abs(q.x - stitch(idx).x);
        const front = age * 1500;
        h = Math.exp(-2.6 * age) * clamp(1 - (dx - front) / 50);
      }
    }
    if (floodLevel > 0 && floodFront > 0) {
      const d = Math.hypot(q.x - p.x, q.y - p.y);
      h = Math.max(h, floodLevel * clamp((floodFront - d) / 260) * clamp(1 - d / 1150));
    }
    return h;
  };

  const flare = Math.exp(-1.6 * Math.max(0, t - T.word2)) * (t >= T.word2 ? 1 : 0);

  return {
    t,
    pose,
    soul,
    thread,
    flare,
    heat,
    cam: {
      dy: keyed([{ t: T.pan, v: 0 }, { t: T.pan + 1.5, v: -200 }], t),
      // Push in while the planks are renewed, hold still while the ship
      // grows, pull back with the pan. Each strike nudges; the flood punches.
      zoom:
        keyed(
          [
            { t: 2.6, v: 1 },
            { t: T.taut, v: 1.16 },
            { t: T.pan, v: 1.16 },
            { t: T.pan + 1.5, v: 1 },
          ],
          t,
        ) +
        STRIKES.reduce((z, s) => z + (t >= s ? 0.008 * Math.exp(-9 * (t - s)) : 0), 0) +
        0.025 * Math.exp(-5 * Math.max(0, t - T.flood)) * (t >= T.flood ? 1 : 0),
    },
    hook: [0, 1, 2].map((l) => inOutCubic(progress(t, 2.35 + 0.07 * l, 2.85 + 0.07 * l))),
    hookShake: dampedSettle(t - 2.3, 5, 7) * 7,
    words: [
      outCubic(progress(t, T.word1, T.word1 + 0.3)),
      outCubic(progress(t, T.word2, T.word2 + 0.3)),
    ],
  };
};
