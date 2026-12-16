// SHOT 10 (7.5–7.8 s, 0.3 s at 60 fps): the pebble macro, an insert before the turn.
// The picture is Codex's concept 10A (references/images/pebbles-shot-10-a-macro-side.png, study
// f10a), extended past its own frame edge by scripts/prep-plate.py (public/f10/plate.png).
// A short jolt lands the cut; the camera pushes hard into the pebble between her fingertips.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Floating } from "./RulesWink";

const PEBBLE = { x: 507, y: 1018 }; // the pebble's centre in the plate
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Macro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = 1 + 0.05 * Math.exp(-t * 18);
  const push = interpolate(t, [0, 0.3], [1.02, 1.14], { ...cl, easing: Easing.in(Easing.quad) });
  const cam: React.CSSProperties = { position: "absolute", inset: 0, transform: `scale(${jolt * push})`, transformOrigin: `${PEBBLE.x}px ${PEBBLE.y}px` };
  const scene = (
    <div style={cam}>
      <Img src={staticFile("f10/plate.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
    </div>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 4.2} scene={scene} />
    </AbsoluteFill>
  );
};
