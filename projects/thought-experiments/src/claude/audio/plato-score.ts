// The sound score of Plato's Cave. Every cue reads its time from the film's own
// timeline (src/plato/timeline.ts), so if a cut moves, its sound moves with it.
//
// Close, soft and tactile, in A. Cave air under everything, a fine crackle
// under the warm shots and none under the cold blueprint; fingertip knocks
// for the soul's strikes, small metal clinks for the chain, pencil strokes for
// the measuring rays and tally marks, near silence before the turn, glass bells
// when the rays meet in the soul, a kalimba climbing with the soul up its chain,
// and kalimba and glass for the words.

import { CLIMB_STRIKES, PLAN_BOUNCES, SHOTS, T, TRAP_STRIKES, WALL_STRIKES } from "../src/plato/timeline";
import { Bus, SR, clamp, crackle, db, knock, midi, modal, noise, rng, scratch, shape, svf, tine, warmTone } from "./dsp";

export type Cue = { t: number; event: string; sound: string };
export type Score = { dry: Bus; send: Bus; cues: Cue[] };

const N = { A3: 57, E4: 64, A4: 69, B4: 71, Cs5: 73, D5: 74, E5: 76, Fs5: 78, A5: 81, B5: 83, Cs6: 85, E6: 88 };
const CLIMB = [N.A4, N.B4, N.Cs5, N.E5, N.Fs5, N.A5];
const WARM = new Set(["wall", "macro", "inside", "squeeze", "sigSoul", "climb", "horizon"]);

const norm = (x: Float64Array) => {
  let p = 0;
  for (let i = 0; i < x.length; i++) p = Math.max(p, Math.abs(x[i]));
  if (p > 0) for (let i = 0; i < x.length; i++) x[i] /= p;
  return x;
};

/** Is time t inside a warm shot? Smoothed over 60 ms so the crackle never clicks at a cut. */
const warmth = (t: number) => {
  let w = 0;
  for (const s of SHOTS) {
    if (!WARM.has(s.id)) continue;
    const a = clamp((t - s.from) / 0.06 + 0.5, 0, 1);
    const b = clamp((s.to - t) / 0.06 + 0.5, 0, 1);
    w = Math.max(w, Math.min(a, b));
  }
  return w;
};

export const buildScore = (duration: number, only?: (event: string) => boolean): Score => {
  const dry = new Bus(duration);
  const send = new Bus(duration);
  const cues: Cue[] = [];
  let seed = 900;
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
  const glass = (t: number, m: number, gain: number, pan: number, t60 = 2.2) =>
    put(
      t,
      norm(
        modal(
          [
            { f: midi(m), a: 1, t60 },
            { f: midi(m) * 2.32, a: 0.45, t60: t60 * 0.6 },
            { f: midi(m) * 4.25, a: 0.2, t60: t60 * 0.35 },
            { f: midi(m) * 6.63, a: 0.08, t60: t60 * 0.2 },
          ],
          0.002,
          seed++,
        ),
      ),
      gain,
      pan,
      0.5,
    );
  const kal = (t: number, m: number, gain: number, pan: number, t60 = 1.6) =>
    put(t, norm(tine({ freq: midi(m), t60, seed: seed++ })), gain, pan, 0.4);
  /** A small chain link touching another: bright, inharmonic, short. */
  const clink = (t: number, f: number, gain: number, pan: number) =>
    put(
      t,
      norm(
        modal(
          [
            { f, a: 1, t60: 0.22 },
            { f: f * 2.76, a: 0.5, t60: 0.12 },
            { f: f * 5.4, a: 0.25, t60: 0.06 },
            { f: f * 8.93, a: 0.1, t60: 0.03 },
          ],
          0.0008,
          seed++,
        ),
      ),
      gain,
      pan,
      0.3,
    );
  /** A fingertip knock with a pinch of crackle. */
  const tap = (t: number, f: number, gain: number, pan: number, density = 1000, t60 = 0.12) => {
    put(t, norm(knock({ f, t60, seed: seed++ })), gain, pan, 0.12);
    putStereo(t, crackle({ seconds: 0.4, density: (x) => density * Math.exp(-x / 0.06), seed: seed++, width: 0.5, tone: 2800 }), gain - 6, 0.1);
  };
  /** A short pencil stroke on paper (40–65 ms). */
  const pencil = (t: number, gain: number, pan: number, tone = 3800) =>
    put(t, norm(scratch({ seconds: 0.04 + 0.025 * ((rng(seed)() + 1) / 2), seed: seed++, tone })), gain, pan, 0.08);
  /** Soft air: band-passed noise with a moving centre. */
  const air = (t0: number, seconds: number, env: (t: number) => number, fc: (t: number) => number, gain: number, pan = 0, q = 0.9, wet = 0.3) => {
    const x = shape(svf(noise(seconds, seed++), (i) => fc(i / SR), q, "band"), env);
    put(t0, x, gain, pan, wet);
  };

  // ———————————————————————————————— the cave, under everything
  if (want("cave")) {
    air(
      0,
      duration,
      (t) => (0.6 + 0.4 * Math.sin((2 * Math.PI * t) / 5.3)) * (1 - 0.85 * clamp((t - T.hush) / 0.12, 0, 1) * clamp((T.turn - t) / 0.05, 0, 1)),
      (t) => 260 + 70 * Math.sin((2 * Math.PI * t) / 7.1),
      -32,
      0,
      0.6,
      0.5,
    );
    putStereo(0, crackle({ seconds: duration, density: (t) => 70 * warmth(t) * (t > T.hush && t < T.turn ? 0 : 1), seed: seed++, width: 0.9, tone: 3000 }), -31, 0.2);
    cue(0, "The cave; the warm shots", "low cave air under the whole film; a fine crackle under every warm shot, none under the blueprint");
  }

  // ———————————————————————————————— frame 0 and the hook
  if (want("hook")) {
    WALL_STRIKES.forEach((s, k) => {
      tap(s, 240 + 18 * k, -14, -0.1, 1400);
      glass(s + 0.01, [N.E5, N.E5, N.Cs5, N.A4][k], -30, 0.2, 0.9);
    });
    cue(0, "The soul strikes the shadow's edge (the first strike is already ringing at frame 0)", "a fingertip knock with a burst of crackle and a faint glass ring, four times");
    kal(T.where, N.E4, -22, -0.1, 1.2);
    cue(T.where, "WHERE'S", "a low kalimba note");
    pencil(T.fire, -22, -0.3);
    pencil(T.fire + 0.07, -24, 0.1);
    kal(T.fire + 0.01, N.A4, -22, 0, 1.4);
    cue(T.fire, "THE FIRE? on the cut to the blueprint", "two pencil strokes and a kalimba A");
  }

  // ———————————————————————————————— the trap
  if (want("trap")) {
    TRAP_STRIKES.forEach((s, k) => tap(s, 270 + 20 * k, -16, k % 2 ? 0.25 : -0.25, 900));
    [0, 0.03, 0.07].forEach((d, k) => clink(T.snap + d, 1900 + 260 * k, -18 - 2 * k, (k - 1) * 0.3));
    air(T.knock, 0.55, (t) => Math.sin(Math.PI * clamp(t / 0.55, 0, 1)) ** 1.5, (t) => 900 + 2600 * t, -27, 0.1, 1.2, 0.2);
    cue(T.snap, "The link snaps tight round the soul; the hook is knocked off", "chain clinks, then a short rising breath of air");
  }

  // ———————————————————————————————— the plan: bounces and tally marks
  if (want("plan")) {
    PLAN_BOUNCES.forEach((s, k) => {
      tap(s, 320 + 14 * k, -19, Math.sin(k * 2.399) * 0.5, 600, 0.08);
      pencil(s + 0.03, -25, 0.35, 4200);
    });
    cue(PLAN_BOUNCES[0], "The soul bounces inside its ring; tally marks count the strikes", "small knocks, each with a pencil tick");
  }

  // ———————————————————————————————— the signature move
  if (want("sig")) {
    [6.55, 7.72].forEach((s) => {
      air(s, 0.5, (t) => Math.sin(Math.PI * clamp(t / 0.5, 0, 1)), (t) => 1400 - 700 * t, -26, -0.4, 1.4, 0.2);
      // the shadow repeats it: the same gesture, lower and darker
      air(s + 0.55, 0.5, (t) => Math.sin(Math.PI * clamp(t / 0.5, 0, 1)), (t) => 700 - 350 * t, -25, 0.4, 1.4, 0.35);
    });
    kal(T.freeze, N.B4, -27, 0, 0.5);
    cue(6.55, "Short left, long right; the shadow repeats it; both freeze", "a swish of air, then the same swish lower and darker; a muted kalimba tick at the freeze");
  }

  // ———————————————————————————————— measuring rays traced back
  if (want("rays")) {
    const r = rng(seed++);
    for (let t = T.trace; t < T.hush; t += 0.075 + 0.03 * ((r() + 1) / 2)) pencil(t, -27 + 3 * ((t - T.trace) / (T.hush - T.trace)), r() * 0.4, 3600 + 600 * r());
    cue(T.trace, "The measuring rays are traced back from the shadow", "quick short pencil strokes, about 11 a second, getting closer");
    cue(T.hush, "The ray tips stop a hair from the light", "near silence: the cave air drops away, no crackle");
  }

  // ———————————————————————————————— the turn
  if (want("turn")) {
    tap(T.turn, 220, -12, 0, 1800, 0.2);
    [N.A5, N.Cs6, N.E6].forEach((m, k) => glass(T.turn + 0.02 + 0.07 * k, m, -21 - k, (k - 1) * 0.3, 2.6));
    air(T.turn, 1.0, (t) => Math.exp(-t / 0.4) * Math.min(1, t / 0.04), (t) => 3000 - 1800 * t, -24, 0, 0.8, 0.4);
    put(T.turn, norm(warmTone({ freq: midi(N.A3), seconds: 2.6, seed: seed++ })).map((v, i) => v * Math.min(1, i / (0.2 * SR)) * Math.exp(-i / (1.2 * SR))), -26, 0, 0.4);
    cue(T.turn, "The rays meet in the soul; it turns", "a knock, three glass bells, a breath of light and a warm low A");
    [N.E5, N.Cs5, N.B4, N.A4].forEach((m, k) => kal(T.near + 0.2 + 0.3 * k, m, -25, 0.1, 1.1));
    cue(T.near, "The soul nears the link; the shadow shrinks", "four kalimba notes stepping down");
  }

  // ———————————————————————————————— the chain goes slack
  if (want("slack")) {
    for (let k = 0; k < 7; k++) clink(T.slack + 0.06 + 0.07 * k, 2300 - 90 * k, -20 - 1.2 * k, 0.4 - 0.12 * k);
    cue(T.slack, "The chain sags, unbroken", "small clinks running up the chain");
  }

  // ———————————————————————————————— the climb out
  if (want("climb")) {
    CLIMB_STRIKES.forEach((s, k) => {
      clink(s, 2000 + 120 * k, -18, k % 2 ? 0.3 : -0.3);
      kal(s + 0.005, CLIMB[k], -24 + 0.5 * k, 0, 1.0);
    });
    air(T.out, T.climbEnd - T.out + 0.2, (t) => Math.min(1, t / 1.5) ** 2, (t) => 500 + 900 * t, -29, 0, 0.8, 0.3);
    cue(T.out, "The soul climbs its own chain, link after link, faster", "a clink and a kalimba note per link, climbing A major; rising air");
  }

  // ———————————————————————————————— the horizon and the words
  if (want("words")) {
    glass(T.sunrise + 0.05, N.E5, -26, 0.25, 3);
    cue(T.sunrise, "The soul rises over the horizon", "one long, soft glass note");
    pencil(T.strike, -18, -0.3, 3000);
    pencil(T.strike + 0.12, -20, 0.1, 3000);
    cue(T.strike, "The soul's trace strikes through WHERE'S", "a firm pencil strike");
    tap(T.you, 300, -16, -0.2, 800);
    kal(T.you + 0.01, N.Cs5, -21, -0.2, 1.4);
    kal(T.you + 0.15, N.E5, -22, 0, 1.4);
    cue(T.you, "YOU'RE THE FIRE.", "a knock and two kalimba notes");
    tap(T.line2, 320, -18, 0.1, 600);
    glass(T.line2 + 0.18, N.A5, -20, 0.1, 2.8);
    kal(T.line2 + 0.19, N.A4, -21, 0, 2.2);
    cue(T.line2, "Every shadow proves it.", "a knock, then a glass bell over a kalimba A on \"proves\"");
    air(T.push, duration - T.push, (t) => Math.min(1, t / 0.4) ** 2, (t) => 600 + 2400 * t, -26, 0, 0.9, 0.2);
    cue(T.push, "The push into the slack link; the cut back to frame 0", "a short rising breath into the loop");
  }

  return { dry, send, cues };
};
