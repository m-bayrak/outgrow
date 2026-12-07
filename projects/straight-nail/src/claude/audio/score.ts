// The sound score of Straight Nail. Every cue reads its time from the film's
// own constants (E in timeline.ts, WORDS in wordTimes.ts, the nails' places in
// scene.ts), so if the picture moves, the sound moves with it.
//
// The tone is the one the owner approved for Outgrow 06: close, soft and
// tactile, like ASMR, all in D. Pencil on paper while the spark draws, fingertip
// knocks with fine crackle for the hits, a wooden creak as the side nails bow,
// water drops for the tear, glass bells for the light, breath for the dive,
// kalimba for the threads and wings. No heavy lows, no torn noise, no hard hits.

import { E } from "../src/timeline";
import { WORDS } from "../src/wordTimes";
import { LEFT_X, MID_X, RIGHT_X } from "../src/scene";
import { WING_LINES, THREADS } from "../src/wings";
import { progress, smooth } from "../src/math";
import {
  Bus,
  SR,
  clamp,
  crackle,
  db,
  drop,
  knock,
  midi,
  modal,
  noise,
  onePole,
  rng,
  scratch,
  shape,
  svf,
  tine,
} from "./dsp";

export type Cue = { t: number; event: string; sound: string };
export type Score = { dry: Bus; send: Bus; cues: Cue[] };

/** Pitches, all in D major. */
const N = { D4: 62, E4: 64, Fs4: 66, A4: 69, B4: 71, D5: 74, E5: 76, Fs5: 78, A5: 81, B5: 83, D6: 86 };

/** Pan from a world x (reference units, 941 wide, the straight nail at the centre). */
const worldPan = (x: number) => clamp(((x - MID_X) / MID_X) * 0.7, -0.75, 0.75);

const LINE1A = "THE MORE HONEST YOU ARE,";
const F_LINES = ["Draw your own", "picture"];

/** Scale a signal so its peak is 1: gains then mean the same for every voice. */
const norm = (x: Float64Array) => {
  let p = 0;
  for (let i = 0; i < x.length; i++) p = Math.max(p, Math.abs(x[i]));
  if (p > 0) for (let i = 0; i < x.length; i++) x[i] /= p;
  return x;
};

/** First time in [a, b] at which f(t) reaches y (f rising). */
const firstReach = (f: (t: number) => number, y: number, a: number, b: number) => {
  for (let t = a; t <= b; t += 0.001) if (f(t) >= y) return t;
  return b;
};

export const buildScore = (duration: number, only?: (event: string) => boolean): Score => {
  const dry = new Bus(duration);
  const send = new Bus(duration);
  const cues: Cue[] = [];
  let seed = 300;
  const want = (event: string) => !only || only(event);
  const cue = (t: number, event: string, sound: string) => cues.push({ t, event, sound });

  /** Place a mono sound: `wet` of it also goes to the room. */
  const put = (t: number, sig: Float64Array, gainDb: number, pan: number, wet: number) => {
    dry.addMono(t, sig, db(gainDb), pan);
    send.addMono(t, sig, db(gainDb) * wet, pan);
  };
  const putStereo = (t: number, s: { L: Float64Array; R: Float64Array }, gainDb: number, wet: number) => {
    dry.addStereo(t, s.L, s.R, db(gainDb));
    send.addStereo(t, s.L, s.R, db(gainDb) * wet);
  };
  /** A glass bell: inharmonic partials, quiet and long. */
  const glass = (t: number, m: number, gain: number, pan: number, t60 = 2.2) => {
    const g = modal(
      [
        { f: midi(m), a: 1, t60 },
        { f: midi(m) * 2.32, a: 0.45, t60: t60 * 0.6 },
        { f: midi(m) * 4.25, a: 0.2, t60: t60 * 0.35 },
        { f: midi(m) * 6.63, a: 0.08, t60: t60 * 0.2 },
      ],
      0.002,
      seed++,
    );
    put(t, norm(g), gain, pan, 0.5);
  };
  const kal = (t: number, m: number, gain: number, pan: number, t60 = 1.6) =>
    put(t, norm(tine({ freq: midi(m), t60, seed: seed++ })), gain, pan, 0.4);

  /** Soft air: two decorrelated band-passed noises, shaped, with a moving centre and pan. */
  const air = (
    t0: number,
    seconds: number,
    env: (t: number) => number,
    fc: (t: number) => number,
    gain: number,
    pan: (t: number) => number,
    q = 0.9,
    wet = 0.3,
  ) => {
    const n = Math.round(seconds * SR);
    const sides = [0, 1].map((side) => shape(svf(noise(seconds, seed++ + side * 7), (i) => fc(i / SR), q, "band"), env));
    const l = new Float64Array(n);
    const r = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const p = clamp(pan(i / SR), -1, 1);
      const m = (sides[0][i] + sides[1][i]) * 0.5;
      const s = (sides[0][i] - sides[1][i]) * 0.5;
      l[i] = (m + s) * (1 - Math.max(0, p));
      r[i] = (m - s) * (1 + Math.min(0, p));
    }
    dry.addStereo(t0, l, r, db(gain));
    send.addStereo(t0, l, r, db(gain) * wet);
  };

  /** A slow, uneven flutter in 0.1 … 1 (seeded), for rustles. */
  const flutterOf = (rate: number) => {
    const r = rng(seed++);
    const pts = Array.from({ length: 64 }, () => r());
    return (t: number) => {
      const x = t * rate;
      const i = Math.floor(x);
      const f = x - i;
      const a = pts[i % 64];
      const b = pts[(i + 1) % 64];
      return 0.55 + 0.45 * (a + (b - a) * f * f * (3 - 2 * f));
    };
  };

  /** A pencil line on paper whose length is the stroke's own; pan follows the spark. */
  /**
   * The spark drawing a line: short pencil strokes in a quick hatching rhythm,
   * panned with the spark. Never one long stroke: held band noise reads as hiss
   * (the owner heard it in the first sketch, as in The Visitor).
   */
  const pencil = (t0: number, seconds: number, gain: number, pan: (t: number) => number, tone = 3000) => {
    const r = rng(seed++);
    const count = Math.max(2, Math.round(seconds * 11));
    for (let k = 0; k < count; k++) {
      const u = (k + 0.5 + 0.25 * r()) / count;
      const len = 0.04 + 0.025 * Math.abs(r());
      const x = onePole(scratch({ seconds: len, seed: seed++, tone: tone + 400 * r() }), 6000);
      put(t0 + u * seconds - len / 2, norm(x), gain - 2.5 * Math.abs(r()), pan(u * seconds), 0.15);
    }
  };

  /** One written letter: a short pencil stroke. */
  const letter = (t: number, gain: number, pan: number, k: number) =>
    put(
      t,
      norm(onePole(scratch({ seconds: 0.045 + 0.025 * Math.abs(Math.sin(k * 1.9)), seed: seed++, tone: 3000 + 500 * Math.sin(k * 2.7) }), 7500)),
      gain - 2 * Math.abs(Math.sin(k * 1.7)),
      pan,
      0.15,
    );

  /**
   * A soft wooden creak: stick-slip pulses through two narrow wooden
   * resonances, slowing as the wood gives. Quiet, close, never a groan.
   */
  const creak = (seconds: number, rate0: number, rate1: number, tone: number) => {
    const n = Math.round(seconds * SR);
    const pulses = new Float64Array(n);
    const r = rng(seed++);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const u = i / n;
      ph += (rate0 + (rate1 - rate0) * u) * (1 + 0.15 * r()) / SR;
      if (ph >= 1) {
        ph -= 1;
        pulses[i] = 0.6 + 0.4 * Math.abs(r());
      }
    }
    const a = svf(pulses, (i) => tone * (1 - 0.08 * (i / n)), 9, "band");
    const b = svf(pulses, tone * 2.37, 6, "band");
    const out = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const u = i / n;
      out[i] = (a[i] + 0.45 * b[i]) * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 0.8);
    }
    return norm(onePole(out, 3500));
  };

  /** A word or a strike lands: a fingertip knock, a pinch of crackle. */
  const tap = (t: number, f: number, gain: number, pan: number, crackleDensity = 1200, t60 = 0.14) => {
    put(t, norm(knock({ f, t60, seed: seed++ })), gain, pan, 0.12);
    putStereo(
      t,
      crackle({ seconds: 0.45, density: (x) => crackleDensity * Math.exp(-x / 0.07), seed: seed++, width: 0.5, tone: 2700 }),
      gain - 5,
      0.1,
    );
  };

  // ———————————————————————————————— the spark draws the standard model
  if (want("draw")) {
    glass(0.02, N.A5, -24, -0.55, 0.9);
    cue(0.02, "A spark is born on the left of the board", "one small high glass note");
    // the board: one long pencil line left to right, following the spark
    const boardX = (t: number) => {
      const u = progress(t, 0, E.boardEnd);
      return 40 + 860 * (u * (1.4 - 0.4 * u));
    };
    pencil(0.04, E.boardEnd - 0.02, -20, (t) => worldPan(boardX(t + 0.04)), 3200);
    cue(0.04, "The board is drawn", "quick short pencil strokes, panned with the spark");
    // the nails: a stroke up each shaft, and a small tick as the head pops
    E.nailDraw.forEach((d, k) => {
      const x = [LEFT_X, MID_X, RIGHT_X][d.n];
      pencil(d.up, d.top - d.up, -21, () => worldPan(x), 3700 + 200 * k);
      put(d.top + 0.02, norm(knock({ f: 760 + 60 * k, t60: 0.035, seed: seed++ })), -18, worldPan(x), 0.15);
      kal(d.top + 0.03, [N.D5, N.Fs5, N.A5][k], -31, worldPan(x), 0.9);
    });
    cue(E.nailDraw[0].up, "Three nails are drawn (right, middle, left)", "short pencil strokes up each shaft; a small wooden tick (and the faintest kalimba) as each head pops");
    // the hammer: the face's ring, the head, the long handle
    pencil(E.face[0], E.face[1] - E.face[0] + 0.02, -21, (t) => -0.5 + 0.15 * Math.sin(Math.PI * 2 * (t / 0.16)), 3000);
    pencil(E.head[0], 2.35 - E.head[0], -22, (t) => -0.45 + 0.25 * (t / 0.47), 3500);
    pencil(E.handle[0], E.handle[1] - E.handle[0], -20, (t) => -0.2 + 0.5 * (t / 0.36), 3300);
    cue(E.face[0], "The hammer is drawn: face, head, handle", "short pencil strokes for each part; the handle's lines converge into the spark");
    // the spark leaves the hammer and perches on the middle nail
    air(E.leave, E.perch - E.leave + 0.05, (t) => Math.sin(Math.PI * clamp(t / 0.4, 0, 1)), (t) => 1400 + 1200 * t, -30, (t) => 0.3 - 0.8 * t, 1.6, 0.2);
    kal(E.perch, N.D5, -25, 0, 1.2);
    cue(E.perch, "The spark perches on the straight nail", "a breath of air, one soft kalimba note");
  }

  // ———————————————————————————————— four accelerating hits
  if (want("hits")) {
    const strike = [0.18, 0.16, 0.14, 0.12];
    E.hits.forEach((h, k) => {
      const x = h.n === 0 ? LEFT_X : RIGHT_X;
      const pan = worldPan(x);
      // the hammer's swing: a short soft swish
      const sw = strike[k] + 0.08;
      air(h.t - sw, sw + 0.02, (t) => Math.pow(clamp(t / sw, 0, 1), 2), (t) => 700 + 1400 * clamp(t / sw, 0, 1), -27, () => pan * 0.6, 1.1, 0.2);
      // the hit: a fingertip knock, the fine crackle of the head
      tap(h.t, 175 + 12 * k, -16 + k * 0.5, pan * 0.7, 1100 + 200 * k);
      // the nail bows: a soft wooden creak while it gives
      put(h.t + 0.03, creak(0.5 - 0.04 * k, 55, 32, 620 - 30 * k), k % 2 === 0 ? -19 : -21, pan, 0.2);
      cue(h.t, `Hit ${k + 1} (${h.n === 0 ? "left" : "right"} nail)`, "a quick swish, a fingertip knock with fine crackle, a soft wooden creak as the nail bows");
    });
  }

  if (want("hits")) {
    // the hammer lifts over the straight nail and hangs there (timeline.ts: hitHammer → FREEZE)
    const a = E.hits[3].t + 0.22;
    const d = E.above - a + 0.15;
    air(a, d, (t) => Math.sin(Math.PI * clamp(t / d, 0, 1)) ** 2, (t) => 600 + 700 * (t / d), -29, (t) => 0.4 - 0.4 * (t / d), 1.2, 0.3);
    cue(a, "The hammer rises over the straight nail", "a slow, soft lift of air");
  }

  // ———————————————————————————————— the freeze: the tear, line 1a, the bow
  if (want("tear")) {
    put(E.tear + 0.35, drop({ f0: 520, f1: 1100, t60: 0.07 }), -24, 0, 0.35);
    cue(E.tear + 0.35, "The spark runs into the nail as a tear", "a tiny water drop as it forms");
    put(E.drip + 0.12, drop({ f0: 300, f1: 880, t60: 0.11 }), -15, 0, 0.4);
    cue(E.drip + 0.12, "The tear drips", "a soft round water drop");
  }
  if (want("line1")) {
    const count = LINE1A.length;
    const span = E.line1a[1] - E.line1a[0];
    [...LINE1A].forEach((c, i) => {
      if (c === " ") return;
      const t = E.line1a[0] + (span * i) / (count + 6);
      letter(t, -27, clamp((i / count - 0.5) * 0.8, -0.5, 0.5), i);
    });
    cue(E.line1a[0], `"${LINE1A}" appears`, "a very quiet pencil stroke per letter");
  }
  if (want("hits")) {
    put(E.nod + 0.02, creak(0.5, 45, 30, 560), -25, worldPan(LEFT_X), 0.2);
    put(E.nod + 0.05, creak(0.5, 47, 31, 600), -25, worldPan(RIGHT_X), 0.2);
    cue(E.nod, "Both bent nails bow once more", "two quiet creaks, left and right");
  }

  // ———————————————————————————————— the impact: light, not cracks
  if (want("impact")) {
    const s0 = E.impact - 0.16;
    air(E.windup, s0 - E.windup, (t) => Math.pow(t / (s0 - E.windup), 1.8), (t) => 400 + 900 * (t / (s0 - E.windup)), -24, () => 0, 0.7, 0.15);
    air(s0 - 0.04, 0.2, (t) => Math.pow(clamp(t / 0.2, 0, 1), 2), (t) => 800 + 2000 * clamp(t / 0.2, 0, 1), -23, () => 0, 1.1, 0.2);
    cue(E.windup, "The hammer winds up and swings", "a held breath in, a swish");
    // the decisive knock, the line stamped with it
    tap(E.impact, 150, -14, 0, 2400, 0.24);
    // light runs down the nail: two glass bells, the second as it reaches the board
    glass(E.impact + 0.01, N.A5, -18, 0, 3);
    glass(E.impact + 0.32, N.D5, -17, 0, 3.2);
    kal(E.impact + 0.33, N.D4, -22, 0, 2);
    cue(E.impact, "Impact: the nail does not bend; light runs down it; line 1b is stamped", "the decisive fingertip knock with crackle, then two glass bells (A–D) following the light down");
    glass(E.echo, N.Fs5, -28, 0.2, 1.6);
    cue(E.echo, "Echo wave through the board", "a faint glass note");
    // energy builds under the hammer: a fine crackle that thickens, a tremble
    const b = E.throw - E.build;
    putStereo(E.build, crackle({ seconds: b, density: (t) => 40 + 900 * Math.pow(t / b, 2), seed: seed++, width: 0.6, tone: 3600 }), -17, 0.15);
    air(E.build, b, (t) => Math.pow(t / b, 2) * (0.7 + 0.3 * Math.sin(2 * Math.PI * 9 * t)), (t) => 900 + 1200 * (t / b), -27, () => 0, 3, 0.2);
    cue(E.build, "Light rises back up; the hammer trembles", "a fine crackle that thickens, a trembling air");
  }

  // ———————————————————————————————— the hammer is thrown away
  if (want("throw")) {
    const s = E.gone - E.throw + 0.5;
    const fl = flutterOf(8);
    // a rustle that spins, rises to the right and fades with a falling pitch, like a Doppler pass
    air(
      E.throw,
      s,
      (t) => Math.min(1, t / 0.04) * Math.exp(-t / 0.45) * fl(t),
      (t) => 700 + 2300 * Math.exp(-t / 0.5) * (0.85 + 0.15 * fl(t + 0.2)),
      -13,
      (t) => clamp(0.1 + 0.85 * (t / (E.gone - E.throw)), -1, 0.95),
      0.8,
      0.3,
    );
    glass(E.throw, N.E5, -27, 0, 1.4);
    cue(E.throw, "The hammer is thrown away, spinning, out of frame", "a spinning rustle that falls in pitch and fades to the right (Doppler-like), a faint glass note");
    put(E.reform[0] + 0.4, drop({ f0: 480, f1: 1000, t60: 0.07 }), -25, 0, 0.35);
    cue(E.reform[0] + 0.4, "The tear forms again", "a tiny drop");
  }

  // ———————————————————————————————— the dive into the nail
  if (want("dive")) {
    const d = E.dive[1] - E.dive[0] + 0.3;
    air(E.dive[0], d, (t) => Math.pow(t / d, 1.6) * (t < d - 0.06 ? 1 : (d - t) / 0.06), (t) => 380 + 1000 * (t / d), -15, () => 0, 0.7, 0.15);
    cue(E.dive[0], "The camera dives into the nail", "a slow close breath in");
    E.strikes.forEach((s, k) => {
      air(s - 0.37, 0.37, (t) => Math.sin(Math.PI * clamp(t / 0.37, 0, 1)) ** 2, (t) => 500 + 500 * t, -30, () => 0, 1, 0.1);
      put(s, norm(onePole(knock({ f: 165 + 10 * k, t60: 0.2, seed: seed++ }), 650)), -15 + k, 0, 0.12);
      putStereo(s, crackle({ seconds: 0.35, density: (x) => 500 * Math.exp(-x / 0.06), seed: seed++, width: 0.4, tone: 1900 }), -21, 0.1);
      cue(s, `The drop strikes the waist (${k + 1})`, "a muffled knock, a faint crackle in the lines");
    });
  }

  // ———————————————————————————————— the breakthrough
  if (want("break")) {
    const bt = E.breakT;
    air(bt - 0.45, 0.45, (t) => Math.pow(t / 0.45, 2), (t) => 500 + 900 * t, -26, () => 0, 0.8, 0.1);
    putStereo(bt, crackle({ seconds: 1.3, density: (x) => 4200 * Math.exp(-x / 0.11) + 50 * Math.exp(-x / 0.6), seed: seed++, width: 1, tone: 2900 }), -18, 0.2);
    put(bt, norm(knock({ f: 140, t60: 0.26, seed: seed++ })), -19, 0, 0.1);
    air(bt + 0.03, 1.6, (t) => Math.min(1, t / 0.05) * Math.exp(-t / 0.45), (t) => 1400 - 700 * Math.min(1, t / 1.2), -14, () => 0, 0.6, 0.3);
    [N.D5, N.Fs5, N.A5, N.D6].forEach((m, k) => glass(bt + 0.04 + 0.11 * k, m, -21 - 1.2 * k, (k % 2 ? 1 : -1) * (0.15 + 0.1 * k), 3));
    cue(bt, "Breakthrough: orange floods the nail", "a thin shell cracking close to the ear, a breath out, glass bells rising D–F♯–A–D");
    // the flood reaches the board: a soft brush both ways
    air(E.flood, 1.1, (t) => Math.min(1, t / 0.06) * Math.exp(-t / 0.3), (t) => 700 + 800 * Math.exp(-t / 0.4), -24, (t) => 0.5 * Math.sin(t * 9), 0.6, 0.3);
    cue(E.flood, "The flood reaches the board", "a soft brush stroke");
    // pulling out: a slow exhale of air
    const p = E.pullOut[1] - E.pullOut[0];
    air(E.pullOut[0], p + 0.2, (t) => Math.sin(Math.PI * clamp(t / (p + 0.2), 0, 1)), (t) => 1600 - 800 * (t / p), -28, () => 0, 1.2, 0.3);
  }

  // ———————————————————————————————— threads and wings
  if (want("wings")) {
    // wings.ts: grow = (smooth(u) + u) / 2; a white line j starts when grow·1.3 − 0.12 − 0.35·j/(n−1) > 0
    const grow = (t: number) => {
      const u = progress(t, E.threads, E.wingsDone);
      return (smooth(u) + u) / 2;
    };
    kal(E.threads, N.D4, -18, -0.2, 2.2);
    kal(E.threads + 0.06, N.A4, -19, 0.2, 2.2);
    glass(E.threads + 0.02, N.D6, -29, 0, 1.6);
    cue(E.threads, "Orange threads rise from the nail head", "two kalimba notes (D–A) and a faint glass shimmer");
    const notes = [N.E4, N.Fs4, N.A4, N.B4, N.D5, N.E5, N.Fs5, N.A5];
    const white = WING_LINES - THREADS;
    notes.forEach((m, k) => {
      const j = THREADS + Math.round((k * (white - 1)) / (notes.length - 1));
      const s = j / (WING_LINES - 1);
      const t = firstReach(grow, (0.12 + 0.35 * s) / 1.3, E.threads, E.wingsDone);
      kal(t, m, -20 - 0.4 * k, (k % 2 ? 1 : -1) * (0.2 + 0.05 * k), 1.8);
    });
    cue(firstReach(grow, 0.12 / 1.3, E.threads, E.wingsDone), "White lines follow the threads, inner first", "kalimba notes rising through D major, one for every few lines, alternating sides");
    // the threads reach the wing tips
    const tip = firstReach(grow, 1 / 1.2, E.threads, E.wingsDone);
    [N.D5, N.A5].forEach((m, k) => kal(tip + 0.05 * k, m, -23, (k ? 1 : -1) * 0.6, 2.4));
    cue(tip, "The threads reach the wing tips", "two high kalimba notes, wide left and right");
    // feathers: a soft rustle while the wings grow and beat
    const r0 = E.threads + 0.4;
    const rs = WORDS.dive - r0;
    const fl = flutterOf(5);
    air(r0, rs, (t) => Math.sin(Math.PI * clamp(t / rs, 0, 1)) ** 1.5 * fl(t), (t) => 2200 * (0.8 + 0.3 * fl(t + 0.3)), -26, (t) => 0.3 * Math.sin(t * 2.1), 0.8, 0.25);
    cue(r0, "The wings unfold and breathe", "a soft feather rustle");
  }

  // ———————————————————————————————— the finale words
  if (want("words")) {
    glass(E.merge, N.A5, -24, 0, 1.4);
    cue(E.merge, "The two thread sparks merge on the head", "a small glass note");
    air(E.merge, WORDS.dive - E.merge, (t) => Math.pow(t / (WORDS.dive - E.merge), 2), (t) => 600 + 1500 * t, -26, () => 0, 1, 0.1);
    air(WORDS.dive, WORDS.land - WORDS.dive + 0.02, (t) => Math.sin(Math.PI * clamp(t / 0.32, 0, 1)), (t) => 2400 - 3000 * t, -22, () => -0.1, 1.1, 0.2);
    cue(WORDS.dive, "The spark dives down the stem", "a short gathering breath, a rush of air down");
    // "Don't bend." bursts: a soft knock with a bell
    tap(WORDS.land, 200, -15, -0.25, 1800, 0.16);
    glass(WORDS.land + 0.01, N.D5, -17, -0.2, 2.6);
    kal(WORDS.land + 0.02, N.A4, -19, 0.2, 2);
    cue(WORDS.land, '"Don\'t bend." bursts out', "a soft fingertip knock, a glass bell and a kalimba note (D–A), a pinch of crackle");
    air(WORDS.hop, WORDS.line2 - WORDS.hop, (t) => Math.sin(Math.PI * clamp(t / (WORDS.line2 - WORDS.hop), 0, 1)), (t) => 1800, -31, () => -0.3, 1.5, 0.1);
    // "Draw your own picture." written by the spark, letter by letter
    ([
      [WORDS.line2, WORDS.end2, F_LINES[0]],
      [WORDS.line3, WORDS.end3, F_LINES[1]],
    ] as const).forEach(([a, b, text], n) => {
      [...text].forEach((c, i) => {
        if (c === " ") return;
        const f = ((i + 0.5) / text.length) * 0.96;
        letter(a + f * (b - a), -19, -0.5 + f * (n ? 0.7 : 1.1), i + 11 * n);
      });
      cue(a, `"${text}" is written`, "a pencil stroke per letter");
    });
    glass(WORDS.stop, N.D6, -20, 0.1, 2.4);
    kal(WORDS.stop + 0.01, N.D5, -23, 0.1, 2.4);
    cue(WORDS.stop, "The spark parks as the full stop", "a clear glass note");
  }

  // ———————————————————————————————— the hold: light climbs the stem
  if (want("hold")) {
    // timeline.ts: a band starts at the board every 1.1 s from WORDS.cool and reaches the head 0.88 s later
    const notes = [N.A4, N.D5, N.Fs5];
    for (let k = 0; ; k++) {
      const at = WORDS.cool + 0.88 + 1.1 * k;
      if (at > duration - 0.3) break;
      kal(at, notes[k % 3], -23 - 2 * k, 0, 1.8);
      cue(at, "A band of light reaches the nail head", "a quiet kalimba note");
    }
  }

  cues.sort((a, b) => a.t - b.t);
  return { dry, send, cues };
};
