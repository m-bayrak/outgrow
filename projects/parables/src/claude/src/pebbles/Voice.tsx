// The voice over the whole piece: one file per line, public/voice/aNN.wav (git-ignored), at the times in voiceLines.ts.
// The owner's ElevenLabs take, public/voice/raw/tom-1.mp3, cut by tools/cut-voice.py. Without it, the Kokoro placeholder:
//   ~/tools/kokoro/.venv/bin/python -I ../../tools/voice-over.py public/voice 1.1

import React from "react";
import { Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { LINES } from "./voiceLines";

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
