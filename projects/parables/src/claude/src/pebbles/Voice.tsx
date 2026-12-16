// The voice over the whole piece: one file per line, public/voice/aNN.wav (git-ignored). Now the Kokoro placeholder:
//   ~/tools/kokoro/.venv/bin/python -I ../../tools/voice-over.py public/voice 1.1
// The owner's recording replaces the files under the same names; `at` is film time in seconds.

import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";

export const LINES: { id: string; at: number; text: string }[] = [
  { id: "a01", at: 0.05, text: "Both black. She noticed." },
  { id: "a02", at: 2.2, text: "Pick white: debt forgiven. Black: marry the king." }, // leads its caption (2.6)
  { id: "a03", at: 5.3, text: "Refuse: Dad's jailed." }, // leads its caption (5.6)
  { id: "a04", at: 7.14, text: "She picked one. And dropped it." }, // "dropped" on the impact, 8.4
  { id: "a05", at: 10.0, text: "Show us the one left." },
  { id: "a06", at: 12.05, text: "Black." },
  { id: "a07", at: 12.72, text: "He'd promised one of each." }, // starts over the game show, else it runs into the next line
  { id: "a08", at: 14.6, text: "So hers was white." },
  { id: "a09", at: 16.3, text: "Unless His Majesty fancied confessing." },
  { id: "a10", at: 19.15, text: "Debt forgiven." },
  { id: "a11", at: 20.85, text: "Wedding cancelled." },
  { id: "a12", at: 22.4, text: "He fixed the game." },
  { id: "a13", at: 23.82, text: "She changed the question." }, // "changed" on the soul's strike, 24.1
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
