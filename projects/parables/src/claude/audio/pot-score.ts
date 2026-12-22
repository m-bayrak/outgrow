// The sound score of "The pot above the fire". Every cue reads its time from src/pot/film.ts.
//
// ASMR: each thing sounds as its own material does close to the ear — a paw on wax, wire on clay, rope, cloth, chalk,
// ice water, a small fire, a gold coin in a wet palm. No whistles, pops, gulps or voices. Nothing sounds in the last
// quarter second before the coin lands. The coin's ring after the toss runs through the loop's seam into frame 0.
// Each group starts from its own seed: a change in one leaves the approved sound of the others as it is.

import { AT, BEAT, POT_FRAMES } from "../src/pot/film";
import { Bus, SR, adEnv, clamp, crackle, db, knock, modal, noise, onePole, rng, scratch, shape, svf } from "./dsp";

export type Cue = { t: number; event: string; sound: string };
export const DURATION = POT_FRAMES / 60;
const TAIL = 2.5; // s rendered past the end, folded onto the start

const norm = (x: Float64Array) => {
  let p = 0;
  for (const v of x) p = Math.max(p, Math.abs(v));
  return p > 0 ? x.map((v) => v / p) : x;
};
const hump = (t: number, d: number) => Math.sin(Math.PI * clamp(t / d, 0, 1));
/** 0 → 1 → 0 with soft edges of `a` and `b` seconds, for beds. */
const gate = (t: number, d: number, a: number, b: number) => clamp(t / a, 0, 1) * clamp((d - t) / b, 0, 1);

export const buildScore = (only?: (group: string) => boolean, water = "a") => {
  const dry = new Bus(DURATION + TAIL);
  const send = new Bus(DURATION + TAIL);
  const cues: Cue[] = [];
  let seed = 7300;
  const want = (g: string) => !only || only(g);
  const cue = (t: number, event: string, sound: string) => cues.push({ t, event, sound });

  const put = (t: number, sig: Float64Array, gain: number, pan = 0, wet = 0.12) => {
    dry.addMono(t, sig, db(gain), pan);
    send.addMono(t, sig, db(gain) * wet, pan);
  };
  const grains = (t: number, d: number, density: (t: number) => number, gain: number, tone: number, width = 0.5) => {
    const s = crackle({ seconds: d, density, seed: seed++, tone, width });
    dry.addStereo(t, s.L, s.R, db(gain));
    send.addStereo(t, s.L, s.R, db(gain) * 0.1);
  };

  // ---------------------------------------------------------------- materials

  /** Heavy cloth moving: soft low-mid noise in a few uneven folds. */
  const cloth = (t: number, d: number, gain: number, pan = 0, tone = 900) => {
    const r = rng(seed++);
    const folds = Array.from({ length: 5 }, () => [((r() + 1) / 2) * d * 0.7, 0.25 * d + 0.12 * d * r(), 0.5 + 0.5 * Math.abs(r())]);
    const x = svf(onePole(noise(d, seed++), 3200), tone, 0.6, "band");
    put(t, norm(shape(x, (u) => folds.reduce((s, [a, w, g]) => s + g * hump(u - a, w) ** 2 * (u > a ? 1 : 0), 0) * gate(u, d, 0.03, 0.06))), gain, pan);
  };
  /** A soft pad of flesh or fur: a short, dull thump without a tone. */
  const pad = (t: number, f: number, gain: number, pan = 0, t60 = 0.09) => {
    const x = knock({ f, t60, seed: seed++ });
    const skin = svf(noise(0.06, seed++), 1100, 0.6, "low");
    for (let i = 0; i < Math.min(x.length, skin.length); i++) x[i] += 1.1 * skin[i] * adEnv(i, 0.002, 0.05);
    put(t, norm(onePole(x, 2600)), gain, pan);
  };
  /** Fired clay touched by something small. */
  const clay = (t: number, f: number, gain: number, pan = 0, t60 = 0.13) =>
    put(t, norm(modal([{ f, a: 1, t60 }, { f: f * 1.62, a: 0.6, t60: t60 * 0.7 }, { f: f * 2.75, a: 0.3, t60: t60 * 0.4 }, { f: f * 4.3, a: 0.12, t60: t60 * 0.2 }], 0.0008, seed++)), gain, pan);
  /** Thin wire: a dry, tiny tick. */
  const wire = (t: number, f: number, gain: number, pan = 0, t60 = 0.06) =>
    put(t, norm(modal([{ f, a: 1, t60 }, { f: f * 1.47, a: 0.5, t60: t60 * 0.7 }, { f: f * 2.09, a: 0.3, t60: t60 * 0.4 }], 0.0006, seed++)), gain, pan);
  /** Rope or iron under load: stick-slip, small clicks whose rate follows the pull. */
  const creak = (t: number, d: number, rate: (u: number) => number, tone: number, gain: number, pan = 0) => {
    const x = new Float64Array(Math.round(d * SR));
    const r = rng(seed++);
    for (let u = 0.005; u < d; u += (1 + 0.25 * r()) / Math.max(12, rate(u))) x[Math.min(x.length - 1, Math.round(u * SR))] = 0.7 + 0.3 * r();
    const a = svf(x, tone, 5, "band");
    const b = svf(x, tone * 2.3, 6, "band");
    put(t, norm(shape(a.map((v, i) => v + 0.4 * b[i]), (u) => hump(u, d) ** 0.8)), gain, pan);
  };
  /** Gold: the modes of a free disc, each a close pair, so the ring shimmers. `held` is how much a hand mutes it. */
  const coin = (t: number, gain: number, t60: number, pan = 0, spin = 0) => {
    const f = 2650;
    const modes: [number, number, number][] = [[1, 1, 1], [1.73, 0.45, 0.7], [2.33, 0.5, 0.6], [3.9, 0.16, 0.35]];
    const x = modal(modes.flatMap(([k, a, q]) => [{ f: f * k, a, t60: t60 * q }, { f: f * k * 1.0031, a: a * 0.7, t60: t60 * q * 0.9 }]), 0.0012, seed++);
    if (spin) for (let i = 0; i < x.length; i++) x[i] *= 0.62 + 0.38 * Math.cos((2 * Math.PI * spin * i) / SR); // it turns in the air
    put(t, norm(x), gain, pan, 0.3);
  };
  /** The light on the gold: the edges of two crystal glasses barely touching (the owner's choice of three). */
  const glint = (t: number, gain: number, pan = 0) =>
    put(t, norm(modal([{ f: 3136, a: 1, t60: 0.7 }, { f: 3151, a: 0.7, t60: 0.6 }, { f: 7230, a: 0.25, t60: 0.3 }], 0.004, seed++)), gain, pan, 0.5);
  /** A wet fingertip on the rim of a glass: it swells and goes, no strike. */
  const rim = (t: number, d: number, f: number, gain: number, pan = 0) => {
    const x = modal([{ f, a: 1, t60: 12 }, { f: f * 1.003, a: 0.8, t60: 12 }, { f: f * 2.09, a: 0.2, t60: 12 }], 0.001, seed++).slice(0, Math.round(d * SR));
    put(t, norm(shape(x, (u) => Math.sin(Math.PI * (u / d) ** 0.8) ** 2)), gain, pan, 0.4);
  };
  /** Water moved by a body: a breath of low noise, then fine wet grains. */
  const slosh = (t: number, d: number, gain: number, pan = 0) => {
    const x = svf(noise(d, seed++), (i) => 420 + 520 * hump(i / SR, d), 0.8, "band");
    put(t, norm(shape(x, (u) => (u / d) ** 0.6 * (1 - u / d) ** 1.3)), gain, pan, 0.2);
    grains(t + 0.05, d, (u) => 260 * hump(u, d), gain + 4, 1500, 0.7);
  };
  /** The cold lake, three takes for the owner to choose from; `d` is one wave. Nothing above ~1 kHz, where water turns into a rustle. */
  const wave = (t: number, d: number, gain: number, pan = 0) => {
    const swell = (u: number) => (u < 0.35 * d ? Math.sin((Math.PI / 2) * (u / (0.35 * d))) ** 2 : Math.cos((Math.PI / 2) * clamp((u - 0.35 * d) / (0.65 * d), 0, 1)) ** 2);
    const dark = (fc: number) => onePole(onePole(onePole(svf(noise(d, seed++), 140, 0.7, "high"), fc), fc), fc);
    [-0.35, 0.35].forEach((w) => {
      if (water === "a") {
        // one deep, slow swell against the body
        put(t, norm(shape(dark(420), swell)), gain, pan + w, 0.25);
      } else if (water === "b") {
        // the same water moved by a hand under the surface: the swell trembles, a few low round bubbles
        const x = shape(dark(520), (u) => swell(u) * (0.55 + 0.45 * Math.sin(2 * Math.PI * (5 + 3 * w) * u + 9 * w) ** 2));
        put(t, norm(x), gain, pan + w, 0.25);
        const r = rng(seed++);
        for (let k = 0; k < 4; k++) {
          const f = 330 + 150 * r();
          put(t + d * (0.45 + 0.35 * r()), norm(shape(Float64Array.from({ length: Math.round(0.14 * SR) }, (_, i) => Math.sin((2 * Math.PI * f * i * (1 + 0.04 * (i / (0.14 * SR)))) / SR)), (u) => hump(u, 0.14) ** 2 * Math.exp(-u * 14))), gain - 9, pan + 1.5 * w, 0.3);
        }
      } else {
        // water running under ice: a few narrow wandering tones in place of a hiss
        const x = new Float64Array(Math.round(d * SR));
        [310, 455, 640, 870].forEach((f, k) => {
          const y = svf(noise(d, seed++), (i) => f * (1 + 0.16 * Math.sin((i / SR) * (7 + 2.3 * k) + 2 * k + 5 * w)), 14, "band");
          for (let i = 0; i < x.length; i++) x[i] += (y[i] / (1 + 0.5 * k)) * (0.5 + 0.5 * Math.sin((i / SR) * (11 + 3 * k) + k));
        });
        put(t, norm(shape(x, swell)), gain, pan + w, 0.35);
      }
    });
  };
  /** Ice under strain: one tick and a thin tail. */
  const ice = (t: number, f: number, gain: number, pan = 0) =>
    put(t, norm(modal([{ f, a: 1, t60: 0.1 }, { f: f * 1.38, a: 0.6, t60: 0.07 }, { f: f * 2.2, a: 0.4, t60: 0.05 }], 0.0005, seed++)), gain, pan, 0.4);

  // ---------------------------------------------------------------- beds

  /** The lake at night: thin winter air and the water at the edge. */
  const lake = (t: number, d: number, gain: number, a = 0.06, b = 0.06) => {
    [-0.5, 0.5].forEach((pan, k) => {
      const wind = svf(onePole(noise(d, seed++), 1400), (i) => 380 + 90 * Math.sin((i / SR) * 1.9 + k), 0.7, "band");
      put(t, norm(shape(wind, (u) => gate(u, d, a, b))), gain, pan, 0.1);
      const lap = svf(noise(d, seed++), 760, 0.7, "band");
      put(t, norm(shape(lap, (u) => (0.25 + 0.75 * Math.sin(u * 3.3 + 1.7 * k) ** 4) * gate(u, d, a, b))), gain - 3, pan, 0.1);
    });
    grains(t, d, (u) => 34 * gate(u, d, a, b), gain + 5, 1300, 0.8);
  };
  /** A small wood fire, `near` 0…1: a soft low breath and dry snaps. */
  const fire = (t: number, d: number, gain: number, near = 1, a = 0.05, b = 0.05) => {
    const breath = onePole(noise(d, seed++), 260);
    put(t, norm(shape(breath, (u) => (0.7 + 0.3 * Math.sin(u * 9) * Math.sin(u * 5.3)) * gate(u, d, a, b))), gain + 1, 0, 0.05);
    grains(t, d, (u) => (26 + 30 * Math.sin(u * 4.1) ** 6) * gate(u, d, a, b), gain + 15, 1500 + 1500 * near, 0.35);
    grains(t, d, (u) => 7 * gate(u, d, a, b), gain + 18, 900, 0.3);
  };

  if (want("promise")) {
    seed = 9000;
    const t = AT.promise;
    // no noise here: under the first words it was heard as a rustle (owner). The water stays low and dark.
    wave(t + 0.05, 0.95, -23, 0.15);
    wave(t + 0.9, 1.15, -19, -0.05);
    wave(t + 1.95, 1.0, -23, 0.15);
    cue(t + 0.1, "The night lake", "cold water lapping in three small waves, the middle one round the father");
    seed = 9005;
    glint(t + 0.42, -25, 0.05);
    cue(t + 0.42, "The coin in the king's fingers glints", "two crystal edges touching");
    seed = 9008;
    [1.32, 1.78, 1.86].forEach((d, k) => ice(t + d, 2150 + 330 * k, -27 - k, 0.45 - 0.5 * k));
    cue(t + 1.32, "The father in the lake", "ice ticking, three times");
    rim(t + 2.4, 0.95, 1047, -30);
    cue(t + 2.4, "The coin becomes the moon", "a wet fingertip on the rim of a glass");
  }

  if (want("dawn")) {
    seed = 9100;
    const t = AT.dawn;
    lake(t, AT.refusal - t + 0.05, -33, 0.6, 0.1);
    [0.52, 0.6, 0.71, 0.76, 0.88].forEach((d, k) => ice(t + d, 3100 + 270 * ((k * 2) % 5), -28 - (k % 2) * 3, 0.15 * (k % 2 ? 1 : -1)));
    cue(t + 0.52, "Dawn; he still stands", "frost letting go, five fine ticks");
  }

  if (want("refusal")) {
    seed = 9200;
    const t = AT.refusal;
    lake(t, AT.watched - t + 0.05, -34, 0.05, 0.1);
    cloth(t, 0.35, -25, 0.1, 750);
    const s = t + BEAT.BACK;
    cloth(s - 0.02, 0.32, -18, 0.15, 850);
    pad(s + 0.03, 210, -17, 0.15, 0.06);
    coin(s + 0.035, -26, 0.07, 0.15);
    cue(s, "The king takes the coin back", "a heavy sleeve, gold closed in a fist");
  }

  if (want("watched")) {
    seed = 9300;
    const t = AT.watched;
    lake(t, AT.lamp - t + 0.05, -30, 0.05, 0.1);
    for (let k = 0; k < 17; k++) wire(t + 0.25 + (0.9 * (k + 1)) / 17, 2300 + 140 * ((k * 5) % 7), -31 - (k % 3), -0.3 + 0.045 * k, 0.03);
    cue(t + 0.25, "A dotted line from his eye to the lamp", "a fingernail along a string of beads");
  }

  if (want("lamp")) {
    seed = 9400;
    const t = AT.lamp;
    lake(t, AT.nod - t, -36, 0.05, 0.05);
    fire(t, AT.nod - t, -30, 1, 0.1, 0.05);
    cue(t, "The lamp up close", "a wick burning near the ear");
    rim(t + 0.4, 1.0, 1319, -24, 0.05);
    cue(t + 0.4, "Summer grows round the lamp in a glass globe", "a wet fingertip on the rim, a little higher");
    [0.44, 0.84, 1.26].forEach((d, k) => cloth(t + d, 0.2, -25 - 2 * k, 0.1, 480));
    cue(t + 0.44, "The fire-bird's wings", "three soft feather strokes");
  }

  if (want("nod")) {
    seed = 9500;
    const t = AT.nod;
    fire(t, AT.turn - t, -33, 0.3);
    [0.04, 0.14, 0.23].forEach((d, k) => cloth(t + d, 0.24, -21 - k, 0.5 - 0.35 * k, 800 + 160 * k));
    cue(t + 0.04, "The court nods", "three robes, one after another");
  }

  if (want("turn")) {
    seed = 9600;
    const t = AT.turn;
    put(t, norm(scratch({ seconds: 0.4, seed: seed++, tone: 2600 })), -23, -0.1);
    cue(t, "A line turns the picture into a drawing", "chalk across a board");
    wire(t + 0.6, 880, -20, 0, 0.35);
    cue(t + 0.6, "His gaze pulls taut", "one thread plucked with a fingernail");
    creak(t + 0.64, 0.56, (u) => 30 + 55 * hump(u, 0.56), 460, -18);
    cue(t + 0.64, "The drawing turns by a quarter", "a rope taking a weight");
    clay(t + 1.24, 540, -19, 0, 0.14);
    fire(t + 1.15, 0.47, -26, 0.8, 0.25, 0.05);
    cue(t + 1.24, "He becomes the pot, the lamp a fire", "one knuckle on clay, the fire comes up");
  }

  if (want("dinner")) {
    seed = 9700;
    const t = AT.dinner;
    fire(t, 1.22, -32, 0.3);
    const s = t + BEAT.LID;
    put(s, norm(modal([{ f: 1180, a: 1, t60: 0.5 }, { f: 1187, a: 0.6, t60: 0.45 }, { f: 2890, a: 0.35, t60: 0.25 }, { f: 4720, a: 0.12, t60: 0.12 }], 0.003, seed++)), -20, 0.15, 0.3);
    cloth(s, 0.22, -25, 0.3, 1300);
    cue(s, "She lifts the lid", "its rim leaving the porcelain, a thin sleeve");
    clay(s + 0.26, 2350, -21, 0, 0.2);
    cue(s + 0.26, "An empty plate", "a fingernail on porcelain");
    fire(t + 1.2, AT.call - t - 1.18, -26, 0.8);
    creak(t + 1.42, 0.55, (u) => 24 + 18 * hump(u, 0.55), 430, -25);
    cue(t + 1.2, "The pot far above the tiny fire", "the fire below, the rope creaks once");
  }

  if (want("call")) {
    seed = 7300;
    const t = AT.call;
    fire(t, 1.6, -30, 0.4, 0.05, 0.1);
    cloth(t + 0.05, 0.5, -30, -0.2, 700);
    grains(t, 0.62, (u) => 60 * (1 - u / 0.62), -20, 4200, 0.4);
    wire(t + 0.6, 3900, -36, 0.4, 0.03);
    cue(t, "The king waits in cobwebs; the spider comes down", "a far fire, his robe, dry silk threads");
    cloth(t + BEAT.AIM, 0.2, -27, 0.1, 1500);
    cue(t + BEAT.AIM, "The cat takes aim", "a brush of fur");
    const s = t + BEAT.SLAP;
    pad(s, 165, -5, 0.2);
    grains(s + 0.004, 0.16, (u) => 1500 * Math.exp(-u / 0.035), -9, 1500, 0.3);
    put(s + 0.012, norm(scratch({ seconds: 0.3, seed: seed++, tone: 1900 })), -20, 0.25);
    cue(s, "The paw on the wax seal", "a soft pad, wax giving way, the sheet rustling on its pin");
  }

  if (want("glasses")) {
    seed = 7313;
    const t = AT.glasses;
    fire(t, BEAT.LOOK + 0.05, -32, 0.3); // the room goes on between the shots
    [0.06, 0.15, 0.24].forEach((d, k) => wire(t + d, 3300 + 420 * k, -29, -0.1 + 0.1 * k));
    cue(t + 0.06, "The glasses in her hands", "thin wire, three ticks");
    const s = t + BEAT.ON;
    clay(s, 540, -13, 0.05);
    wire(s + 0.006, 3700, -20, 0.05, 0.09);
    clay(s + 0.075, 610, -22, 0.1, 0.08);
    creak(s + 0.08, 0.3, (u) => 46 + 40 * hump(u, 0.3), 520, -21, 0.1);
    cue(s, "The glasses land on the pot; it sways", "wire on clay, then the rope creaks");
    fire(t + BEAT.LOOK, 0.47, -26, 0.5, 0.12, 0.05);
    cue(t + BEAT.LOOK, "The look down at the tiny fire", "the fire comes into hearing, small and far");
  }

  if (want("shout")) {
    seed = 7326;
    const t = AT.tooFar;
    fire(t, BEAT.LAKE + 0.02, -32, 0.3);
    cloth(t, 0.4, -17, 0, 650);
    creak(t + 0.1, 0.24, () => 85, 340, -23, -0.2);
    cue(t, "The king rises", "a heavy robe, a chair leg on stone");
    const s = t + BEAT.SHOUT;
    pad(s, 120, -10, 0.1, 0.12);
    [0, 0.05, 0.09].forEach((d, k) => clay(s + 0.012 + d, 1450 + 90 * k, -20 - 4 * k, 0.05, 0.16));
    creak(s + 0.12, 0.4, (u) => 40 + 22 * Math.sin(u * 8), 1250, -27, -0.3);
    cue(s, "The fist on the table; the lanterns swing", "a dull hit on cloth, the plate ticking, iron rings");
    const l = t + BEAT.LAKE;
    lake(l, 0.67, -23, 0.02, 0.05);
    slosh(l, 0.6, -17, -0.1);
    [0.16, 0.33, 0.39].forEach((d, k) => ice(l + d, 2300 + 380 * k, -24 - k, 0.4 - 0.4 * k));
    cue(l, "The king in the icy lake", "water closing round him, ice ticking");
  }

  if (want("punch")) {
    seed = 7348;
    const t = AT.punch;
    fire(t, 0.67, -32, 0.3);
    cloth(t + 0.06, 0.22, -24, -0.1, 1300);
    cue(t + 0.06, "She raises one finger", "a thin sleeve");
    const h = t + BEAT.OH;
    fire(h, BEAT.SAME - BEAT.OH + 0.02, -24, 1);
    const chalk = scratch({ seconds: 0.46, seed: seed++, tone: 3000 });
    put(h + 0.06, norm(chalk), -21);
    for (let k = 1; k < 10; k++) wire(h + 0.06 + 0.46 * (1 - Math.sqrt(1 - k / 10)), 1900 + 90 * k, -31, 0, 0.025);
    cue(h + 0.06, "The measure from the fire to the pot", "chalk drawn upwards past its marks, the fire below");
    const l = t + BEAT.SAME;
    lake(l, AT.spoon - l + 0.05, -40, 0.05, 0.3); // barely there: louder it was heard as a rustle after the words (owner)
    put(l + 0.02, norm(scratch({ seconds: 0.28, seed: seed++, tone: 2300 })), -24, 0.1);
    wire(l + 0.3, 2450, -22, 0.4, 0.35);
    cue(l + 0.02, "The same measure over the lake touches the lamp", "a shorter chalk stroke, a fingernail on the lantern's glass");
  }

  if (want("coin")) {
    seed = 7373;
    const t = AT.spoon;
    fire(t, 0.72, -42, 0.3, 0.05, 0.3); // no robes here: the glint comes out of the quiet (owner)
    const p = t + BEAT.PAYS;
    seed = 7380;
    glint(p + 0.184, -21, 0.15);
    cue(p, "He takes out the coin, looking away; it glints", "two crystal edges touching, out of the quiet");
    const c = AT.coin;
    const s = c + BEAT.LAND;
    cue(c, "The coin falls", "nothing, a quarter of a second");
    seed = 7382;
    pad(s, 190, -11, 0.1, 0.07);
    coin(s, -10, 0.55, 0.1);
    [1, 2].forEach((k) => coin(s + (k * Math.PI) / 17, -19 - 6 * k, 0.22, 0.12));
    cue(s, "It lands in the wet palm", "skin, a gold ring half muted by the hand, two small touches");
    // no spray and no water here: under the ring they were heard as a rustle (owner). The night air comes back late.
    lake(s + 0.45, DURATION - s - 0.15, -39, 0.6, 0.3);
    const u = c + BEAT.TOSS;
    pad(u - 0.01, 260, -22, 0.1, 0.04);
    coin(u, -13, 1.5, 0.05, 6.5);
    cue(u, "The thumb sends it up into frame 0", "a fingernail on gold; the ring turns in the air and runs through the loop's seam");
  }
  cues.sort((a, b) => a.t - b.t);
  return { dry, send, cues };
};
