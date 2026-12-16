// The sound score of the pebbles. Every cue reads its time from src/pebbles/film.ts.
//
// Close, small and dry, with a cartoon's wit: stone on stone for the pebbles, cloth for the bag, glass and kalimba for
// the soul, paper, a rolling ring, and the king's wordless mumbling (a pulse through vowel formants, no recording).
// Nothing sounds in the half second before the pebble hits the cobbles. The film loops: the pebble's falling whistle
// starts in the last half second and lands after the cut back to frame 0, and tails past the end fold onto the start.

import { AT, DURATION, EV } from "../src/pebbles/film";
import { Bus, SR, clamp, crackle, db, drop, knock, midi, modal, noise, rng, scratch, shape, svf, tine } from "./dsp";

export type Cue = { t: number; event: string; sound: string };
const TAIL = 2.5; // s rendered past the end, folded onto the start by render.mjs
const N = { D4: 62, A4: 69, B4: 71, Cs5: 73, D5: 74, E5: 76, Fs5: 78, A5: 81, D6: 86, Fs6: 90 };

const norm = (x: Float64Array) => {
  let p = 0;
  for (const v of x) p = Math.max(p, Math.abs(v));
  return p > 0 ? x.map((v) => v / p) : x;
};
const hump = (t: number, d: number) => Math.sin(Math.PI * clamp(t / d, 0, 1));

/** A wordless voice: a glottal pulse at `f0(t)` and a little breath through three formants. */
const mumble = (seconds: number, f0: (t: number) => number, formants: (t: number) => [number, number, number], env: (t: number) => number, breath: number, seed: number) => {
  const n = Math.round(seconds * SR);
  const src = new Float64Array(n);
  const air = noise(seconds, seed);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    ph = (ph + f0(i / SR) / SR) % 1;
    src[i] = Math.pow(1 - ph, 3) - 0.25 + breath * air[i];
  }
  const out = new Float64Array(n);
  [1, 0.5, 0.22].forEach((a, k) => {
    const y = svf(src, (i) => formants(i / SR)[k], 7, "band");
    for (let i = 0; i < n; i++) out[i] += a * y[i];
  });
  return norm(shape(out, env));
};

export const buildScore = (only?: (group: string) => boolean) => {
  const dry = new Bus(DURATION + TAIL);
  const send = new Bus(DURATION + TAIL);
  const cues: Cue[] = [];
  let seed = 4100;
  const want = (g: string) => !only || only(g);
  const cue = (t: number, event: string, sound: string) => cues.push({ t, event, sound });

  const put = (t: number, sig: Float64Array, gain: number, pan = 0, wet = 0.15) => {
    dry.addMono(t, sig, db(gain), pan);
    send.addMono(t, sig, db(gain) * wet, pan);
  };
  const air = (t: number, d: number, fc: (t: number) => number, gain: number, pan = 0, q = 1, env = (u: number) => hump(u, d) ** 2) =>
    put(t, norm(shape(svf(noise(d, seed++), (i) => fc(i / SR), q, "band"), env)), gain, pan, 0.2);
  const grains = (t: number, d: number, density: (t: number) => number, gain: number, tone: number) => {
    const s = crackle({ seconds: d, density, seed: seed++, tone, width: 0.6 });
    dry.addStereo(t, s.L, s.R, db(gain));
    send.addStereo(t, s.L, s.R, db(gain) * 0.12);
  };
  /** Pebble on pebble: a short, dense, inharmonic click. */
  const stone = (t: number, f: number, gain: number, pan = 0, t60 = 0.07) =>
    put(
      t,
      norm(
        modal(
          [
            { f, a: 1, t60 },
            { f: f * 1.53, a: 0.7, t60: t60 * 0.8 },
            { f: f * 2.41, a: 0.45, t60: t60 * 0.5 },
            { f: f * 3.9, a: 0.25, t60: t60 * 0.3 },
          ],
          0.0006,
          seed++,
        ),
      ),
      gain,
      pan,
      0.15,
    );
  const wood = (t: number, f: number, gain: number, pan = 0, t60 = 0.12) => put(t, norm(knock({ f, t60, seed: seed++ })), gain, pan, 0.12);
  const kal = (t: number, m: number, gain: number, pan = 0, t60 = 1.2) => put(t, norm(tine({ freq: midi(m), t60, seed: seed++ })), gain, pan, 0.4);
  const bell = (t: number, f: number, gain: number, pan = 0, t60 = 1.4) =>
    put(
      t,
      norm(
        modal(
          [
            { f, a: 1, t60 },
            { f: f * 2.32, a: 0.4, t60: t60 * 0.6 },
            { f: f * 4.25, a: 0.18, t60: t60 * 0.3 },
          ],
          0.0015,
          seed++,
        ),
      ),
      gain,
      pan,
      0.45,
    );
  const blip = (t: number, f0: number, f1: number, gain: number, pan = 0, t60 = 0.09) => put(t, norm(drop({ f0, f1, t60 })), gain, pan, 0.25);
  const paper = (t: number, d: number, tone: number, gain: number, pan = 0) => put(t, norm(scratch({ seconds: d, seed: seed++, tone })), gain, pan, 0.08);
  /** A sine that glides: the cartoon whistle. */
  const glide = (t: number, d: number, f: (t: number) => number, env: (t: number) => number, gain: number, pan = 0) => {
    const x = new Float64Array(Math.round(d * SR));
    let ph = 0;
    for (let i = 0; i < x.length; i++) {
      ph += (2 * Math.PI * f(i / SR)) / SR;
      x[i] = (Math.sin(ph) + 0.12 * Math.sin(2 * ph)) * env(i / SR);
    }
    put(t, x, gain, pan, 0.3);
  };
  /** The soul strikes lines: a fingertip, a glassy chord and sparks. */
  const soul = (t: number, gain: number, notes: number[], pan = 0) => {
    wood(t, 260, gain, pan, 0.14);
    notes.forEach((m, k) => bell(t + 0.012 + 0.045 * k, midi(m), gain - 7 - k, pan + (k - 1) * 0.25, 1.5));
    grains(t, 0.5, (u) => 900 * Math.exp(-u / 0.09), gain - 4, 4200);
  };

  if (want("loop")) {
    // one whistle across the seam: the tail past DURATION folds onto frame 0
    const d = 0.5 + EV.land1;
    glide(DURATION - 0.5, d, (t) => 1500 - 850 * (t / d) ** 1.6, (t) => Math.min(1, t / 0.2) * Math.min(1, (d - t) / 0.03), -25, 0.1);
    cue(DURATION - 0.5, "The king lets a second pebble go; frame 0 catches it falling", "a soft falling whistle that runs through the loop's seam");
    stone(EV.land1, 1500, -11, 0.1);
    stone(EV.land1 + 0.055, 1830, -18, 0.15, 0.05);
    air(EV.land1, 0.22, () => 900, -24, 0.1);
    cue(EV.land1, "It lands on the first one", "stone on stone, twice, in cloth");
    // two low "heh"s, the king pleased with himself
    [0, 0.15].forEach((s, k) =>
      put(
        AT.loop + 0.1 + s,
        mumble(0.12, (t) => 128 - 14 * k - 130 * t, () => [520, 1250, 2400], (t) => hump(t, 0.12) ** 0.8, 0.5, seed++),
        -19,
        0.25,
        0.15,
      ),
    );
    cue(AT.loop + 0.1, "The king is at it again", "two small chuckles, no words");
  }

  if (want("rules")) {
    EV.cards.forEach((s, k) => {
      paper(s, 0.06, 2600 + 300 * k, -19, (k % 2 ? 1 : -1) * 0.3);
      wood(s + 0.02, 330 + 45 * k, -20, (k % 2 ? 1 : -1) * 0.2, 0.06);
      stone(s + 0.1, 1350 + 160 * k, -20, 0.1);
    });
    cue(EV.cards[0], "The four eras slap down like cards", "card on table and a pebble click, four times, stepping up");
    soul(AT.red, -15, [N.D5, N.A5], -0.35);
    cue(AT.red, "The soul strikes the bag's lines", "a fingertip, two glass bells and sparks");
    bell(EV.wink, midi(N.Fs6), -24, 0.35, 0.9);
    cue(EV.wink, "The king winks", "one tiny bell");
    air(EV.whip - 0.14, 0.24, (t) => 500 + 9000 * t, -24);
    cue(EV.whip, "Whip to his face", "a quick breath of air");
    const [s0, s1] = EV.scan;
    glide(s0, s1 - s0 + 0.08, (t) => 700 + 2600 * t, (t) => hump(t, s1 - s0 + 0.08), -27);
    [0, 0.05].forEach((d, k) => stone(s0 + 0.13 + d, 1500 - 150 * k, -19));
    paper(EV.dim, 0.16, 4200, -23, 0.3);
    cue(s0, "The X-ray scans the bag", "a thin rising tone, two stone clicks as it finds them, a pencil for the dimension line");
    [0, 1, 2, 3].forEach((k) => blip(AT.her + 0.04 + 0.06 * k, 700 + 130 * k, 1100 + 190 * k, -22, k % 2 ? 0.35 : -0.35, 0.05));
    cue(AT.her + 0.04, "What she noticed: four notes pop up", "four small pops, climbing");
    wood(AT.refuse, 190, -16, 0, 0.2);
    wood(AT.refuse + 0.015, 1180, -22, 0.1, 0.08);
    blip(AT.refuse + 0.3, 900, 520, -23, -0.1);
    cue(AT.refuse, "Two spears cross before her father", "wood on wood; a drop of sweat");
  }

  if (want("bag")) {
    air(AT.attention, 0.4, (t) => 1500 + 1500 * t, -27, -0.2);
    const run = [N.A4, N.D5, N.E5, N.Fs5];
    run.forEach((m, k) => kal(EV.soulLet + k * 0.085, m, -23 + k, -0.2 + 0.12 * k, 0.6));
    cue(EV.soulLet, "The soul runs down through the bag", "four quick kalimba notes");
    grains(EV.soulDown - 0.04, 0.5, (t) => 120 * hump(t, 0.5), -15, 1900);
    cue(EV.soulDown, "The pebbles pour out", "a small scatter of stones");
    blip(AT.macro, 420, 300, -18, 0, 0.07);
    cue(AT.macro, "The pebble between her fingertips", "one round drop, then nothing until the hit");
  }

  if (want("hit")) {
    const t = EV.hit;
    stone(t, 760, -5, 0, 0.16);
    stone(t + 0.004, 1480, -8, 0.05, 0.09);
    wood(t, 150, -9, 0, 0.16);
    [0.1, 0.17, 0.22, 0.26].forEach((d, k) => stone(t + d, 1250 + 210 * k, -13 - 3 * k, 0.15 * (k % 2 ? 1 : -1), 0.05));
    grains(t + 0.02, 0.8, (u) => 420 * Math.exp(-u / 0.16), -9, 1700);
    cue(t, "The pebble hits the cobbles", "half a second of nothing, then stone on stone, four bounces and a spray of small pebbles");
    EV.search.forEach((s, k) => stone(s, 1100 + 170 * ((k * 2) % 3), -19, (k % 2 ? 1 : -1) * 0.35, 0.05));
    cue(EV.search[0], "A hand turns the cobbles over", "four quick stone clicks");
    put(EV.which, mumble(0.34, (u) => 118 + 95 * (u / 0.34) ** 2, () => [300, 1000, 2200], (u) => hump(u, 0.34) ** 0.6, 0.06, seed++), -17, 0.1, 0.15);
    cue(EV.which, "Which one was hers?", "the king's puzzled \"hm?\"");
  }

  if (want("proof")) {
    paper(AT.office, 0.08, 2400, -23);
    paper(EV.point - 0.03, 0.09, 3200, -19, -0.2);
    EV.taps.forEach((s) => wood(s, 300, -16, -0.2, 0.08));
    blip(EV.officeSweat, 1150, 640, -19, 0.1);
    cue(EV.point, "She taps the envelope; the boss sweats", "paper, two fingertip taps and a falling drop");
    grains(AT.show, 0.55, (t) => 700 * hump(t, 0.55), -19, 2300);
    bell(AT.show, midi(N.D5), -20, -0.2, 0.7);
    bell(AT.show + 0.07, midi(N.A5), -21, 0.2, 0.7);
    cue(AT.show, "The game show: a black pebble on the glove", "two show bells and a patter of small claps");
    blip(EV.gulp, 190, 330, -13, 0, 0.11);
    blip(EV.gulp + 0.1, 330, 210, -17, 0, 0.08);
    cue(EV.gulp, "The host shuts his mouth", "a gulp");
    stone(AT.pair, 1300, -17, -0.3);
    soul(EV.pairStrike, -13, [N.A4, N.D5, N.Fs5], 0.3);
    cue(EV.pairStrike, "The soul strikes the empty island: hers was white", "a fingertip, three glass bells and sparks");
  }

  if (want("court")) {
    wood(AT.court, 210, -15, 0.1, 0.18);
    wood(EV.jury, 250, -18, -0.1, 0.12);
    cue(AT.court, "The court", "a soft gavel; a second one on the cut to his face");
    glide(EV.sink, 0.34, (t) => 620 - 900 * t, (t) => hump(t, 0.34) ** 0.7, -24);
    air(EV.sink + 0.16, 0.14, () => 700, -23);
    cue(EV.sink, "His head sinks into the collar", "a short slide down, then cloth");
  }

  if (want("palace")) {
    paper(EV.note, 0.2, 2200, -21, -0.3);
    grains(EV.tear - 0.02, 0.28, (t) => 2600 * Math.exp(-t / 0.12), -7, 3400);
    paper(EV.tear, 0.22, 2900, -13, -0.25);
    cue(EV.tear, "The debt note tears", "paper tearing");
    const claps = rng(seed++);
    for (let s = EV.tear + 0.1; s < AT.palace + 1.8; s += 0.07 + 0.03 * claps()) wood(s, 900 + 250 * claps(), -27 + 2 * claps(), -0.6 + 0.2 * claps(), 0.035);
    put(
      EV.tear + 0.62,
      mumble(0.5, (u) => (u < 0.17 ? 250 + 500 * u : 400 - 130 * (u - 0.17)), (u) => [u < 0.17 ? 340 : 440, 850, 2300], (u) => (u < 0.17 ? hump(u, 0.18) : hump(u - 0.17, 0.33) ** 0.6), 0.08, seed++),
      -20,
      0.35,
      0.3,
    );
    EV.hops.forEach((s, k) => wood(s, 170, -18 - 2 * k, 0.35, 0.09));
    cue(EV.tear + 0.1, "Her father jumps, the court claps", "small claps, soft landings and a wordless \"woo-hoo\"");
    // the ring: a metal roll whose ticks slow down, then a spin settling
    for (let k = 0, s = EV.roll; s < EV.rest - 0.05; k++) {
      bell(s, 1850 + 120 * (k % 3), -27 + 2 * hump(s - EV.roll, 1.05), -0.35 + 0.3 * ((s - EV.roll) / 1.05), 0.16);
      s += 0.05 + 0.05 * ((s - EV.roll) / 1.05) ** 2;
    }
    for (let k = 0, s = EV.rest; k < 6; k++) {
      bell(s, 2150 - 60 * k, -17 - 2.2 * k, 0, 0.3);
      s += 0.13 * 0.8 ** k;
    }
    EV.heels.forEach((s) => wood(s, 520, -21, 0.45, 0.05));
    cue(EV.roll, "The ring rolls back to the king; she walks out", "a thin metal roll, a clink settling faster and faster, her heels");
  }

  if (want("final")) {
    EV.taps2.forEach((s, k) => stone(s, 1300 + 120 * k, -16, k ? 0.3 : -0.3));
    cue(EV.taps2[0], "Two black pebbles", "two stone taps");
    soul(EV.strike, -10, [N.D5, N.Fs5, N.A5], 0.3);
    cue(EV.strike, "\"changed\": the soul strikes one out", "the strike again, brighter");
    kal(EV.stop, N.D5, -13, 0.3, 1.5);
    bell(EV.stop, midi(N.D6), -19, 0.3, 1.6);
    cue(EV.stop, "The soul lands as the full stop", "one kalimba note and a bell, left to ring");
  }
  cues.sort((a, b) => a.t - b.t);
  return { dry, send, cues };
};
