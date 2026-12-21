// The rough film of "The pot above the fire": every shot as a sketch at its real length, under the placeholder voice.

import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { AT, F, LINES, Shot } from "./film";
import { Climb, CoinBack, CoinText, Finger, Frame0, Frame0Text, Freeze, GlassesOn, KingPoints, LampClose, Nod, Punch, Rice, Slate, Sundial } from "./Shots";
import { TurnScene } from "./Turn";

const SHOTS: Record<Shot, { C: React.FC<{ t: number }>; T?: React.FC<{ t: number }>; note: string }> = {
  frame0: { C: Frame0, T: Frame0Text, note: "frame 0 · the coin snatched" },
  sundial: { C: Sundial, note: "from above · sundial" },
  finger: { C: Finger, note: "the king's finger · the lamp" },
  lamp: { C: LampClose, note: "the lamp had no idea" },
  nod: { C: Nod, note: "from low · the nod" },
  turn: { C: ({ t }) => <TurnScene t={t} />, note: "THE TURN · red dimension" },
  climb: { C: Climb, note: "the climb · fire to pot" },
  rice: { C: Rice, note: "macro · the rice" },
  glasses: { C: GlassesOn, note: "the glasses" },
  king: { C: KingPoints, note: "too far from the fire!" },
  punch: { C: Punch, note: "punch line · screenshot frame" },
  freeze: { C: Freeze, note: "the nod freezes" },
  coin: { C: CoinBack, T: CoinText, note: "the coin · last words · loop" },
};

const ShotAt: React.FC<{ k: Shot; n: number; slate: boolean }> = ({ k, n, slate }) => {
  const t = useCurrentFrame() / 60;
  const { C, T, note } = SHOTS[k];
  return (
    <AbsoluteFill>
      <C t={t} />
      {T ? <T t={t} /> : null}
      {slate ? <Slate n={`${String(n + 1).padStart(2, "0")} · ${AT[k].toFixed(1)} s`} note={note} /> : null}
    </AbsoluteFill>
  );
};

export const PotFilm: React.FC<{ slate?: boolean; voice?: boolean }> = ({ slate = true, voice = true }) => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    {(Object.keys(F) as Shot[]).map((k, i) => (
      <Sequence key={k} name={k} from={Math.round(AT[k] * 60)} durationInFrames={F[k]}>
        <ShotAt k={k} n={i} slate={slate} />
      </Sequence>
    ))}
    {voice
      ? LINES.map((l) => (
          <Sequence key={l.id} name={l.text} from={Math.round(l.at * 60)} layout="none">
            <Audio src={staticFile(`voice/${l.id}.wav`)} />
          </Sequence>
        ))
      : null}
  </AbsoluteFill>
);
