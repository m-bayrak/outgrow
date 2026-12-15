// SHOT 13 (9.9–12.0 s, 2.1 s at 60 fps): the office, "Show us the one left." The first era cut.
// Two plates from cloud Codex's first takes, extended past their frames by scripts/prep-plate.py (public/f13, git-ignored):
//   A1 (study f13a1, references/images/pebbles-shot-13-a-office-eye-level-initial.png) → public/f13/a.png: the fixed
//      composition, repeated across eras in SHOT 14: the girl points at the envelope, the boss behind, the colleagues lean in.
//   B1 (study f13b1, references/images/pebbles-shot-13-b-office-from-above-initial.png) → public/f13/b.png: the close beat,
//      her pointing hand and the envelope big, the boss's grin behind.
// A holds 1.2 s with a jolt and a slow push toward her fingertip, then cuts to B on "one left", which pushes in again.
// Caption in code: SHOW US THE ONE LEFT.

import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fontFamily } from "./draw";
import { Floating } from "./RulesWink";

export const OFFICE_FRAMES = 126;
const CUT = 1.2; // s, A → B
const TIP_A = { x: 470, y: 1300 }; // her fingertip above the envelope (plate A)
const TIP_B = { x: 470, y: 1390 }; // her fingertip in plate B
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Plate: React.FC<{ src: string; scale: number; origin: { x: number; y: number } }> = ({ src, scale, origin }) => (
  <div style={{ position: "absolute", inset: 0, transform: `scale(${scale})`, transformOrigin: `${origin.x}px ${origin.y}px` }}>
    <Img src={staticFile(src)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
  </div>
);

export const Office: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const b = t >= CUT;
  const u = b ? t - CUT : t; // time since the last cut
  const jolt = 1 + 0.035 * Math.exp(-u * 16);
  const push = b ? interpolate(u, [0, 0.9], [1, 1.05], cl) : interpolate(u, [0, CUT], [1, 1.06], cl);
  const scene = b ? <Plate src="f13/b.png" scale={jolt * push} origin={TIP_B} /> : <Plate src="f13/a.png" scale={jolt * push} origin={TIP_A} />;
  const size = 132;
  const line = (i: number) => 56 + size * 0.78 + i * size * 1.05;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 6} scene={scene} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {["SHOW US THE", "ONE LEFT."].map((s, i) => (
          <text key={s} x={64} y={line(i)} fontFamily={fontFamily} fontWeight={800} fontSize={size} letterSpacing={-size * 0.025} fill={C.white}>
            {s}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
