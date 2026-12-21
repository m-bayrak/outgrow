// The clock of the rough film "The pot above the fire": shot lengths in frames (60 fps) and the voice cues.
// Placeholder voice: Kokoro at speed 1.2, public/voice/bNN.wav (git-ignored), made by
//   ~/tools/kokoro/.venv/bin/python -I ../../tools/voice-over.py ../../tools/lines-02.json public/voice 1.2

export const F = {
  frame0: 120, // 0.0  the man in the lake, the coin snatched; HIS CRIME? BEING WARM.
  sundial: 114, // 2.0  from straight above: the shadow sweeps round him
  finger: 102, // 3.9  the king's finger points at the tiny lamp
  lamp: 60, // 5.6  the lamp up close, an icicle on its handle
  nod: 48, // 6.6  from low: the girl, forty courtiers nodding
  turn: 96, // 7.4  the red dimension turns the lake by 90°
  climb: 132, // 9.0  from the tiny fire up the king to the pot; COOKING TIME: 400 YEARS
  rice: 48, // 11.2 macro: one grain, a speck of dust, the lens slides in
  glasses: 84, // 12.0 she puts the glasses on the pot
  king: 96, // 13.4 the king points at the gap; the cat moves closer
  punch: 126, // 15.0 the screenshot frame: OH. DISTANCE MATTERS?
  freeze: 24, // 17.1 the courtiers freeze halfway through the nod
  coin: 150, // 17.5 the coin falls into the palm, the last words, the bounce that loops into frame 0
};
export type Shot = keyof typeof F;
export const AT = {} as Record<Shot, number>;
let n = 0;
for (const k of Object.keys(F) as Shot[]) {
  AT[k] = n / 60;
  n += F[k];
}
export const POT_FRAMES = n;

export const LINES: { id: string; at: number; text: string }[] = [
  { id: "b01", at: 0.0, text: "This man was accused of being warm." },
  { id: "b02", at: 2.3, text: "All night in ice, for one coin." },
  { id: "b03", at: 4.0, text: "You saw a lamp. It warmed you." }, // the king
  { id: "b04", at: 5.75, text: "The lamp had no idea." }, // runs into the nod
  { id: "b05", at: 7.5, text: "His daughter found this extremely useful." }, // over the turn, into the climb
  { id: "b06", at: 9.95, text: "She made the king lunch." },
  { id: "b07", at: 11.3, text: "The rice remained unconvinced." }, // over the rice and the glasses
  { id: "b08", at: 13.5, text: "It's too far from the fire!" }, // the king
  { id: "b09", at: 15.25, text: "Oh. Distance matters?" }, // the girl; still for 0.6 s after
  { id: "b10", at: 17.6, text: "The king made the rule. She served it." }, // "She served it." from 18.9
];
