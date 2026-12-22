// The mix of "The pot above the fire": effects from pot-score.ts with the voice, one file per cut.
//   node audio/render-pot.mjs [subscribe|follow]  → public/voice/pot-mix-<cut>.wav (mastered) and out/pot-sfx-<cut>.wav
//   node audio/render-pot.mjs --map               → the sound map as a Markdown table
// The wind of the first shot is a recording (link in references/REFERENCES.md), cut from public/voice/raw/ with
//   ffmpeg -ss 13.4 -t 3.4 -i 380379__cribbler__soft-wind-ambience.wav -af "volume=20dB,aresample=48000" -ac 2 -c:a pcm_s16le public/voice/wind.wav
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
const { LINES } = await import("../src/pot/film.ts");
const { buildScore, DURATION } = await import("./pot-score.ts");
const { reverb, master, wav, integratedLoudness, peak } = await import("./master.ts");
const { Bus, SR, db } = await import("./dsp.ts");

const args = process.argv.slice(2);
const TARGET = -14;
const CEILING = -2.5; // sample peak; leaves room for inter-sample peaks and AAC encoding
const SFX = 7; // dB, all effects against the voice
const WET = db(-6);
const DUCK = 5; // dB the effects step back while the voice speaks

if (args[0] === "--map") {
  console.log("| Time (s) | Event | Sound |\n| ---: | --- | --- |");
  for (const c of buildScore().cues) console.log(`| ${c.t.toFixed(2)} | ${c.event} | ${c.sound} |`);
  process.exit(0);
}

/** The effects with their room; what rings past the end is folded onto the start, so the loop has no seam. */
const effects = () => {
  const { dry, send } = buildScore(undefined, { wind: readStereo("wind") });
  dry.add(reverb(send, { size: 0.82, damp: 0.4, predelay: 0.015 }), WET);
  const out = new Bus(DURATION);
  for (const c of ["L", "R"]) for (let i = 0; i < dry.length; i++) out[c][i % out.length] += dry[c][i];
  return out;
};

/** A 16-bit PCM WAV at 48 kHz, its samples as they lie in the file. */
const readPcm = (id, channels) => {
  const b = readFileSync(resolve(root, `public/voice/${id}.wav`));
  let o = 12;
  let fmt;
  while (o < b.length) {
    const size = b.readUInt32LE(o + 4);
    const name = b.toString("latin1", o, o + 4);
    if (name === "fmt ") fmt = [b.readUInt16LE(o + 10), b.readUInt32LE(o + 12), b.readUInt16LE(o + 22)];
    if (name === "data") {
      if (`${fmt}` !== `${channels},${SR},16`) throw new Error(`${id}.wav: expected ${channels} channel(s), 48 kHz 16-bit, got ${fmt}`);
      return Float64Array.from({ length: size >> 1 }, (_, i) => b.readInt16LE(o + 8 + 2 * i) / 32768);
    }
    o += 8 + size + (size & 1);
  }
  throw new Error(`${id}.wav: no data`);
};

const readVoice = (id) => readPcm(id, 1);
const readStereo = (id) => {
  const x = readPcm(id, 2);
  return { L: x.filter((_, i) => i % 2 === 0), R: x.filter((_, i) => i % 2 === 1) };
};

const voice = new Bus(DURATION);
const cut = args[0] ?? "subscribe";
for (const l of LINES.filter((l) => !l.cut || l.cut === cut)) voice.addMono(l.at, readVoice(l.id), Math.SQRT2);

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

const sfx = duck(effects());
const save = (path, bus) => {
  const out = resolve(root, path);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, wav(bus));
  console.log(`${path}  ${integratedLoudness(bus).toFixed(1)} LUFS, peak ${peak(bus).toFixed(1)} dBFS`);
};
save(`out/pot-sfx-${cut}.wav`, sfx);
const mix = new Bus(DURATION);
mix.add(voice);
mix.add(sfx);
master(mix, TARGET, CEILING);
save(`public/voice/pot-mix-${cut}.wav`, mix);
