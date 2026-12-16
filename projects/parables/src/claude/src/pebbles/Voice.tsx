// The voice over the whole piece: one file per line, public/voice/aNN.wav (git-ignored; `at` is film time in seconds).
// The owner's ElevenLabs take, public/voice/raw/tom-1.mp3, cut by tools/cut-voice.py. Without it, the Kokoro placeholder:
//   ~/tools/kokoro/.venv/bin/python -I ../../tools/voice-over.py public/voice 1.1

import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";

export const LINES: { id: string; at: number; text: string }[] = [
  { id: "a01", at: 0.02, text: "Both black. She noticed." },
  { id: "a02", at: 2.33, text: "Pick white: debt forgiven. Black: marry the king." }, // leads its caption (2.6)
  { id: "a03", at: 5.88, text: "Refuse: Dad's jailed." }, // leads its caption (6.3)
  { id: "a04", at: 7.76, text: "She picked one. And dropped it." }, // "dropped" on the impact, 9.1
  { id: "a05", at: 10.7, text: "Show us the one left." },
  { id: "a06", at: 12.78, text: "Black." },
  { id: "a07", at: 13.38, text: "He'd promised one of each." }, // starts over the game show
  { id: "a08", at: 15.02, text: "So hers was white." },
  { id: "a09", at: 16.96, text: "Unless His Majesty fancied confessing." },
  { id: "a10", at: 19.85, text: "Debt forgiven." },
  { id: "a11", at: 21.52, text: "Wedding cancelled." },
  { id: "a12", at: 23.1, text: "He fixed the game." },
  { id: "a13", at: 24.45, text: "She changed the question." }, // "changed" on the soul's strike, 25.1
];

export const Voice: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {LINES.map((l) => (
        <Sequence key={l.id} name={l.text} from={Math.round(l.at * fps)} layout="none">
          <Audio src={staticFile(`voice/${l.id}.wav`)} />
        </Sequence>
      ))}
    </>
  );
};
