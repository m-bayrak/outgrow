// The sound score of Ship of Theseus. Every cue reads its time from the film's
// own constants (STRIKES and T in scene.ts), so if the picture moves, the sound
// moves with it.
//
// Same tone as Straight Nail 02: close, soft and tactile, all in D. A soft
// wash of sea under everything; the hull creaks in the ship's own rhythm (two
// short, one long), which is the sound of "the same ship". Fingertip knocks
// and a climbing kalimba for the planks, a fine thread-pull for each stitch,
// crackle and rising glass for the breakthrough, cloth for the jib, wooden
// ticks for the railing, near silence for the doubt, and the rhythm coming
// back (creaks and kalimba) for the recognition.

import { STRIKES, T } from "../src/scene";
import {
  Bus,
  SR,
  clamp,
  crackle,
  db,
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

const N = { D4: 62, E4: 64, Fs4: 66, A4: 69, B4: 71, D5: 74, E5: 76, Fs5: 78, A5: 81, B5: 83, D6: 86 };
const CLIMB = [N.D4, N.E4, N.Fs4, N.A4, N.B4, N.D5, N.E5, N.Fs5, N.A5, N.B5];
/** The rocking rhythm inside its 2.4 s cycle: two short swings, one long. */
const BEATS = [0, 0.45, 0.9];
const CYCLE = 2.4;

const norm = (x: Float64Array) => {
  let p = 0;
  for (let i = 0; i < x.length; i++) p = Math.max(p, Math.abs(x[i]));
  if (p > 0) for (let i = 0; i < x.length; i++) x[i] /= p;
  return x;
};

export const buildScore = (duration: number, only?: (event: string) => boolean): Score => {
  const dry = new Bus(duration);
  const send = new Bus(duration);
  const cues: Cue[] = [];
  let seed = 500;
  const want = (event: string) => !only || only(event);
  const cue = (t: number, event: string, sound: string) => cues.push({ t, event, sound });

  const put = (t: number, sig: Float64Array, gainDb: number, pan: number, wet: number) => {
    dry.addMono(t, sig, db(gainDb), pan);
    send.addMono(t, sig, db(gainDb) * wet, pan);
  };
  const putStereo = (t: number, s: { L: Float64Array; R: Float64Array }, gainDb: number, wet: number) => {
    dry.addStereo(t, s.L, s.R, db(gainDb));
    send.addStereo(t, s.L, s.R, db(gainDb) * wet);
  };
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

  /** Soft air: two decorrelated band-passed noises with a moving centre and pan. */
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

  /** A slow, uneven flutter in about 0.1 … 1 (seeded), for cloth. */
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

  /** A soft wooden creak: stick-slip pulses through two narrow wooden resonances. */
  const creak = (seconds: number, rate0: number, rate1: number, tone: number) => {
    const n = Math.round(seconds * SR);
    const pulses = new Float64Array(n);
    const r = rng(seed++);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const u = i / n;
      ph += ((rate0 + (rate1 - rate0) * u) * (1 + 0.15 * r())) / SR;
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

  /** A fingertip knock with a pinch of crackle. */
  const tap = (t: number, f: number, gain: number, pan: number, crackleDensity = 1000, t60 = 0.13) => {
    put(t, norm(knock({ f, t60, seed: seed++ })), gain, pan, 0.12);
    putStereo(
      t,
      crackle({ seconds: 0.4, density: (x) => crackleDensity * Math.exp(-x / 0.06), seed: seed++, width: 0.5, tone: 2800 }),
      gain - 6,
      0.1,
    );
  };

  /** The hull creaks on each swing of the rocking, from `from` to `to`, cycles counted from `origin`. */
  const rocking = (origin: number, from: number, to: number, gain: number) => {
    let first = -1;
    for (let k = 0; origin + k * CYCLE < to; k++)
      BEATS.forEach((b, j) => {
        const t = origin + k * CYCLE + b;
        if (t < from || t >= to) return;
        if (first < 0) first = t;
        const long = j === 2;
        put(t, creak(long ? 0.55 : 0.28, long ? 26 : 34, long ? 14 : 22, long ? 520 : 640), gain + (long ? 0 : -2), j === 1 ? 0.25 : -0.25, 0.25);
      });
    return first;
  };

  // ———————————————————————————————— the sea, under everything
  if (want("sea")) {
    air(
      0,
      duration,
      (t) => (0.55 + 0.45 * Math.sin((2 * Math.PI * t) / 3.1)) * Math.min(1, (duration - t) / 0.3),
      (t) => 520 + 160 * Math.sin((2 * Math.PI * t) / 4.3),
      -31,
      (t) => 0.3 * Math.sin((2 * Math.PI * t) / 6.2),
      0.7,
      0.35,
    );
    cue(0, "The ship sails on a swell", "a soft, slow wash of sea under the whole film");
  }

  // ———————————————————————————————— the rhythm of the ship
  if (want("rock")) {
    rocking(0, 0, T.taut, -24);
    cue(0, "The ship rocks: two short swings, one long", "soft hull creaks in the same rhythm");
  }

  // ———————————————————————————————— planks renewed, the thread stitched
  if (want("planks")) {
    STRIKES.forEach((s, i) => {
      const t = Math.max(0, s);
      tap(t, 230 + 22 * i, -15 + 0.3 * i, 0, 900 + 120 * i);
      kal(t + 0.01, CLIMB[i], -27 + 0.4 * i, 0.15 * Math.sin(i * 1.3), 1.1);
      // the thread pulled through the new plank: a tiny drawn stroke
      put(t + 0.06, norm(onePole(scratch({ seconds: 0.07, seed: seed++, tone: 4200 }), 7000)), -26, 0, 0.1);
      // the plank settles: a short creak as it straightens
      put(t + 0.05, creak(0.16, 60, 30, 760 + 25 * i), -27, -0.1, 0.2);
    });
    cue(0, "The soul strikes the planks one by one (10 strikes, faster and faster)", "a fingertip knock with fine crackle, a kalimba note climbing the D major scale, a thread-pull stroke, a short creak");
  }

  // ———————————————————————————————— the hook is knocked off
  if (want("hook")) {
    air(2.3, 0.6, (t) => Math.sin(Math.PI * clamp(t / 0.6, 0, 1)) ** 1.5, (t) => 900 + 2200 * t, -27, (t) => -0.3 + 0.4 * t, 1.2, 0.2);
    cue(2.3, "The wave knocks the hook text off", "a short rising breath of air");
  }

  // ———————————————————————————————— lines pull taut, the breakthrough, growth
  if (want("break")) {
    const taut = T.flood - T.taut;
    put(T.taut, creak(taut + 0.05, 20, 70, 600), -22, 0, 0.2);
    putStereo(T.taut, crackle({ seconds: taut, density: (x) => 40 + 600 * (x / taut) ** 2, seed: seed++, width: 0.8, tone: 3400 }), -27, 0.15);
    cue(T.taut, "The lines pull taut", "a tightening creak and a thickening fine crackle");

    tap(T.flood, 260, -13, 0, 2200, 0.18);
    air(T.flood - 0.05, 0.9, (t) => Math.exp(-t / 0.35) * Math.min(1, t / 0.05), (t) => 2400 - 1400 * t, -24, () => 0, 0.8, 0.4);
    [N.D5, N.Fs5, N.A5, N.D6].forEach((m, k) => glass(T.flood + 0.06 + 0.11 * k, m, -24 - k, (k - 1.5) * 0.25, 2.4));
    cue(T.flood, "Breakthrough: orange floods, the ship grows", "a knock with a burst of crackle, a breath out, four rising glass bells");

    // the hull stretches: a long low creak while it grows
    put(T.flood + 0.1, creak(T.grown - T.flood, 18, 9, 420), -23, 0, 0.25);
    // the jib unfolds: cloth
    const jib0 = T.flood + 0.3;
    const jibLen = T.grown + 0.1 - jib0;
    const fl = flutterOf(14);
    air(jib0, jibLen + 0.2, (t) => Math.sin(Math.PI * clamp(t / (jibLen + 0.2), 0, 1)) * fl(t), (t) => 1800 + 900 * (t / jibLen), -25, () => 0.45, 1.3, 0.2);
    // the railing rises: six small wooden ticks at the stern
    for (let k = 0; k < 6; k++)
      put(T.flood + 0.5 + 0.08 * k, norm(knock({ f: 820 + 40 * k, t60: 0.03, seed: seed++ })), -24, -0.45, 0.15);
    cue(T.flood + 0.1, "The hull grows; the jib unfolds; the railing rises", "a long low creak, a rustle of cloth on the right, six small wooden ticks on the left");
  }

  // ———————————————————————————————— doubt
  if (want("doubt")) {
    glass(T.doubt + 0.05, N.A4, -30, 0, 1.6);
    cue(T.doubt, "Doubt: the soul does not recognise the ship", "near silence: the sea and one quiet low glass note");
  }

  // ———————————————————————————————— recognition: the rhythm returns
  if (want("know")) {
    rocking(T.know, T.know, duration - 0.3, -23);
    BEATS.forEach((b, j) => kal(T.know + b, [N.D5, N.D5, N.A4][j], -22, 0, j === 2 ? 2 : 1));
    cue(T.know, "Recognition: the ship rocks in its old rhythm", "the hull creaks return in the same rhythm; kalimba plays it: short, short, long");
    air(T.pan, 1.6, (t) => Math.sin(Math.PI * clamp(t / 1.6, 0, 1)), (t) => 700 + 300 * t, -31, () => 0, 0.8, 0.3);
    cue(T.pan, "The camera pulls back", "a soft breath");
  }

  // ———————————————————————————————— the words
  if (want("words")) {
    tap(T.word1, 300, -16, -0.2, 800);
    kal(T.word1 + 0.01, N.Fs5, -22, -0.2, 1.4);
    cue(T.word1, "\"Every plank changed.\" lands", "a knock and a kalimba note");
    glass(T.word2, N.D6, -22, 0.1, 2.6);
    kal(T.word2 + 0.02, N.D5, -21, 0, 2.2);
    cue(T.word2, "\"The thread didn't.\" lands; the thread flares", "a glass bell over a low kalimba D");
  }

  return { dry, send, cues };
};
