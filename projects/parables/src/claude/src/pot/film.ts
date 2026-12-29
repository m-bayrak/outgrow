// The clock of "The pot above the fire", script version 4 (ideas/2026-12-21-pot-script-v4.md):
// shot lengths in frames (60 fps) and the voice cues. The voice: one ElevenLabs take, cut into public/voice/cNN.wav
// (git-ignored) from src/claude/ by
//   uv run --with numpy --with soundfile python ../../tools/cut-voice.py public/voice/raw/pot-tom-a.mp3 public/voice ../../tools/cuts-02.json

export type Cut = "subscribe" | "follow";

export const SHOTS = [
  { key: "promise", f: 174, pic: "The king on the shore lifts a gold coin; the camera drops to the father alone in the icy lake; the coin grows into the moon", cap: "ONE NIGHT. *ONE COIN.*" },
  { key: "dawn", f: 60, pic: "The moon crosses the sky; dawn; the father still stands, frost in his beard" },
  { key: "refusal", f: 78, pic: "The king holds out the coin, stops, calmly puts it back" },
  { key: "watched", f: 90, pic: "A dotted line from the father's eyes to a tiny lamp across the lake" },
  { key: "lamp", f: 108, pic: "The lamp up close, an icicle on its handle; a seal stamps over it", cap: "CHARGE: *BEING WARM*", capAt: 1.5 },
  { key: "nod", f: 36, pic: "From low: the daughter still in front; the court nods for the king" },
  { key: "turn", f: 96, pic: "THE TURN" },
  { key: "dinner", f: 138, pic: "The king at the table, napkin, spoon; she lifts the lid: an empty plate. Then up a long rope from a tiny fire to the pot", cap: "COOKING TIME: *400 YEARS*", capAt: 1.5 },
  { key: "call", f: 96, pic: "A palace notice by the pot; the cat settles by the fire", cap: "CALL" },
  { key: "glasses", f: 72, pic: "She puts small round glasses on the pot: it watches the fire as the father watched the lamp" },
  { key: "tooFar", f: 96, pic: "The king stands up and jabs his spoon at the gap" },
  { key: "punch", f: 144, pic: "Screenshot frame: pot in glasses, small fire, the words in the gap; she raises one finger, no smile", cap: "OH. DISTANCE *MATTERS?*", capAt: 0.1 },
  { key: "spoon", f: 54, pic: "The king looks at his spoon, lowers it, takes out the coin; the court freezes mid-nod" },
  { key: "coin", f: 78, pic: "The coin falls into the same wet palm, a clink; it rests, then bounces into the loop" },
] as const;

export const AT: Record<string, number> = {};
let n = 0;
for (const s of SHOTS) {
  AT[s.key] = n / 60;
  n += s.f;
}
export const POT_FRAMES = n;

// moments inside the shots, in seconds from the start of their shot; the picture and the sound both read them
export const BEAT = {
  BACK: 0.72, // refusal: the king takes the coin back
  LID: 0.5, // dinner: the lid goes up
  AIM: 0.75, // call: the cat takes aim
  SLAP: 0.95, // call: the paw on the seal
  ON: 0.37, // glasses: on the pot
  LOOK: 0.75, // glasses: the pot's look down through the lens
  SHOUT: 0.4, // tooFar: the king shouts
  LAKE: 0.95, // tooFar: the insert, the king in the father's icy lake, his own logic turned on him (0.65 s)
  OH: 0.65, // punch: "Oh." ends, the hall with the measure
  SAME: 1.43, // punch: the lake with the same measure
  PAYS: 0.45, // spoon: the king takes out the coin
  LAND: 0.24, // coin: into the palm
  TOSS: 0.92, // coin: up again, into frame 0
};

// `at` in film seconds. c07 / c07f are the call of the two cuts.
export const LINES: { id: string; at: number; text: string; cut?: Cut }[] = [
  { id: "c01", at: 0.05, text: "The king promised gold for one night in ice." },
  { id: "c02", at: AT.dawn + 0.1, text: "He did." },
  { id: "c03", at: AT.refusal + 0.1, text: "The king didn't." },
  { id: "c04", at: AT.watched - 0.05, text: "He'd watched a distant lamp." },
  { id: "c05", at: AT.lamp + 0.12, text: "So the lamp kept him warm." }, // the seal lands on "warm"
  { id: "c06", at: AT.turn + 0.1, text: "His daughter invited the king to dinner." }, // runs into the dinner
  { id: "c07", at: AT.call + 0.1, text: "Meanwhile, subscribe.", cut: "subscribe" },
  { id: "c07f", at: AT.call + 0.1, text: "Meanwhile, follow.", cut: "follow" },
  { id: "c08", at: AT.tooFar - 0.5, text: "The fire's too far away!" }, // "The fire's" over the lens, "far away!" on the shout
  { id: "c09", at: AT.punch + 0.1, text: "Oh. Distance matters?" }, // then 0.6 s still
];
