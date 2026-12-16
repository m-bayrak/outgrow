// The pebbles' sound: effects from score.ts, and the film's mix with the voice.
//   node audio/render.mjs                    → public/pebbles-sfx.wav (effects alone, at mix level) and
//                                              public/voice/film-mix.wav (voice + effects, mastered; git-ignored)
//   node audio/render.mjs out/x.wav hit,loop → only those groups, no voice, at mix level
//   node audio/render.mjs --map              → the sound map as a Markdown table
// Deterministic: the same code and voice files always write the same bytes.

import { registerHooks } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// the film's sources import without extensions (bundler style); resolve them to .ts for Node
registerHooks({
  resolve(spec, ctx, next) {
    try {
      return next(spec, ctx);
    } catch (e) {
      if (spec.startsWith(".")) return next(`${spec}.ts`, ctx);
      throw e;
    }
  },
});

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { DURATION } = await import("../src/pebbles/film.ts");
const { LINES } = await import("../src/pebbles/voiceLines.ts");
const { buildScore } = await import("./score.ts");
const { reverb, master, wav, integratedLoudness, peak } = await import("./master.ts");
const { Bus, SR, db } = await import("./dsp.ts");

const args = process.argv.slice(2);
const TARGET = -14;
const CEILING = -2.5; // sample peak; leaves room for inter-sample peaks and AAC encoding
const SFX = 4; // dB, all effects against the voice
const WET = db(-6);
const DUCK = 5; // dB the effects step back while the voice speaks

if (args[0] === "--map") {
  console.log("| Time (s) | Event | Sound |\n| ---: | --- | --- |");
  for (const c of buildScore().cues) console.log(`| ${c.t.toFixed(2)} | ${c.event} | ${c.sound} |`);
  process.exit(0);
}

/** The effects with their room; what rings past the end is folded onto the start, so the loop has no seam. */
const effects = (only) => {
  const { dry, send } = buildScore(only);
  dry.add(reverb(send, { size: 0.82, damp: 0.4, predelay: 0.015 }), WET);
  const out = new Bus(DURATION);
  for (const c of ["L", "R"]) for (let i = 0; i < dry.length; i++) out[c][i % out.length] += dry[c][i];
  return out;
};

/** A 16-bit PCM mono WAV at 48 kHz. */
const readVoice = (id) => {
  const b = readFileSync(resolve(root, `public/voice/${id}.wav`));
  let o = 12;
  let fmt;
  while (o < b.length) {
    const size = b.readUInt32LE(o + 4);
    const name = b.toString("latin1", o, o + 4);
    if (name === "fmt ") fmt = [b.readUInt16LE(o + 10), b.readUInt32LE(o + 12), b.readUInt16LE(o + 22)];
    if (name === "data") {
      if (`${fmt}` !== `1,${SR},16`) throw new Error(`${id}.wav: expected mono 48 kHz 16-bit, got ${fmt}`);
      return Float64Array.from({ length: size >> 1 }, (_, i) => b.readInt16LE(o + 8 + 2 * i) / 32768);
    }
    o += 8 + size + (size & 1);
  }
  throw new Error(`${id}.wav: no data`);
};

const voice = new Bus(DURATION);
for (const l of LINES) voice.addMono(l.at, readVoice(l.id), Math.SQRT2);

/** Step the effects back under the voice: fast down, slow up. */
const duck = (sfx) => {
  const down = Math.exp(-1 / (0.02 * SR));
  const up = Math.exp(-1 / (0.18 * SR));
  let e = 0;
  for (let i = 0; i < sfx.length; i++) {
    const v = Math.min(1, Math.abs(voice.L[i]) / 0.12);
    e = v > e ? v + (e - v) * down : v + (e - v) * up;
    const g = db(SFX - DUCK * Math.min(1, e * 1.4));
    sfx.L[i] *= g;
    sfx.R[i] *= g;
  }
  return sfx;
};

const sfx = duck(effects(args[1] && ((g) => args[1].split(",").includes(g))));
const save = (path, bus) => {
  const out = resolve(root, path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, wav(bus));
  console.log(`${path}  ${integratedLoudness(bus).toFixed(1)} LUFS, peak ${peak(bus).toFixed(1)} dBFS`);
};
save(args[0] ?? "public/pebbles-sfx.wav", sfx);
if (!args[0]) {
  const mix = new Bus(DURATION);
  mix.add(voice);
  mix.add(sfx);
  master(mix, TARGET, CEILING);
  save("public/voice/film-mix.wav", mix);
}
