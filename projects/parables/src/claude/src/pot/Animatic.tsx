// A timing animatic of script version 4: one card per shot at its real length under the placeholder voice, with
// the captions as they will read; the turn is the coded rough animation. Not the picture: the shots come from
// generated images, as in version 01.

import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { fontFamily } from "../pebbles/draw";
import { AT, Cut, LINES, SHOTS } from "./film";
import { Caption, K, span } from "./sketch";
import { TurnScene } from "./Turn";

const Card: React.FC<{ i: number; cut: Cut }> = ({ i, cut }) => {
  const t = useCurrentFrame() / 60;
  const s = SHOTS[i];
  const cap = "cap" in s ? (s.cap === "CALL" ? (cut === "follow" ? "FOLLOW · *A new story every week*" : "SUBSCRIBE · *A new story every week*") : s.cap) : null;
  const capAt = "capAt" in s ? s.capAt : 0;
  if (s.key === "turn") return <TurnScene t={t} />;
  return (
    <AbsoluteFill style={{ backgroundColor: i % 2 ? "#0b0b10" : "#101018" }}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1180, fontFamily, fontSize: 40, lineHeight: 1.3, color: "rgba(255,255,255,0.55)", textAlign: "center" }}>
        <div style={{ fontSize: 30, marginBottom: 18, color: "rgba(255,255,255,0.35)" }}>
          {String(i + 1).padStart(2, "0")} · {AT[s.key].toFixed(1)} s · {s.key}
        </div>
        {s.pic}
      </div>
      {cap ? <Caption text={cap} y={cap.startsWith("SUBSCRIBE") || cap.startsWith("FOLLOW") ? 700 : 420} size={cap.length > 26 ? 76 : 100} o={span(t, capAt, capAt + 0.05)} /> : null}
    </AbsoluteFill>
  );
};

/** The voice line playing at film time t, as a small subtitle, so the timing can be judged without sound. */
const Sub: React.FC<{ cut: Cut }> = ({ cut }) => {
  const t = useCurrentFrame() / 60;
  const l = [...LINES].reverse().find((x) => (!x.cut || x.cut === cut) && x.at <= t && t < x.at + 0.3 + x.text.length * 0.062);
  return l ? (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1700, fontFamily, fontSize: 36, color: K.orange, textAlign: "center", opacity: 0.85 }}>{l.text}</div>
  ) : null;
};

export const PotAnimatic: React.FC<{ cut?: Cut }> = ({ cut = "subscribe" }) => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    {SHOTS.map((s, i) => (
      <Sequence key={s.key} name={s.key} from={Math.round(AT[s.key] * 60)} durationInFrames={s.f}>
        <Card i={i} cut={cut} />
      </Sequence>
    ))}
    <Sub cut={cut} />
    {LINES.filter((l) => !l.cut || l.cut === cut).map((l) => (
      <Sequence key={l.id} name={l.text} from={Math.round(l.at * 60)} layout="none">
        <Audio src={staticFile(`voice/${l.id}.wav`)} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
