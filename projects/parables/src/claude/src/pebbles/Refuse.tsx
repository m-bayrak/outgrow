// SHOT 8 (5.6–6.3 s, 0.7 s at 60 fps): "Refuse: Dad's jailed."
// The picture is Codex's plate A0, concept A without her hand (references/images/
// pebbles-shot-08-a0-plate.png), extended past its own frame edge by scripts/prep-plate.py
// (public/f8/plate0.png), scaled and lowered so the father's head clears our frame's top edge.
// Her hand and sleeve are a separate layer (public/f8/png/pebbles-f8-hand.png, keyed by
// prep-layers.py) that slides in from the lower left and reaches for the plum bag.
// The cut lands with a small jolt; the camera pushes in and drifts from the father toward the
// bag and her reaching hand; one more bead of sweat runs off the father's face. Caption in code.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Caption } from "./draw";
import { Floating } from "./RulesWink";

const PLATE = { s: 0.88, x: 65, y: 150 };
const SLEEVE = "#b41433"; // behind the plate: the king's sleeve at the right edge
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** A bead of sweat, in the concept's own white-drop style (plate coordinates). */
const Drop: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 -16 C 5 -7, 10 0, 10 7 C 10 13, 5 16, 0 16 C -5 16, -10 13, -10 7 C -10 0, -5 -7, 0 -16 Z"
    fill="#f4f1ea"
    stroke={C.ink}
    strokeWidth={2}
  />
);

export const Refuse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = 1 + 0.04 * Math.exp(-t * 14);
  const push = interpolate(t, [0, 0.7], [1, 1.07], { ...cl, easing: Easing.inOut(Easing.quad) });
  // the push's centre drifts from the father toward the bag and her hand
  const ox = interpolate(t, [0, 0.7], [470, 600], { ...cl, easing: Easing.inOut(Easing.quad) });
  const oy = interpolate(t, [0, 0.7], [800, 1000], { ...cl, easing: Easing.inOut(Easing.quad) });
  const cam: React.CSSProperties = { position: "absolute", inset: 0, transform: `scale(${jolt * push})`, transformOrigin: `${ox}px ${oy}px`, backgroundColor: SLEEVE };
  // one more bead of sweat swells at his cheek, then runs down
  const swell = interpolate(t, [0.08, 0.2], [0, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  const run = interpolate(t, [0.28, 0.7], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
  // her hand reaches in from the lower left, already on its way at the cut, and stops short of the bag
  const reach = interpolate(t, [0, 0.42], [0.35, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const settle = Math.sin(interpolate(t, [0.42, 0.62], [0, Math.PI], cl)) * 4;
  const hx = -260 * (1 - reach) + 40 + settle;
  const hy = 300 * (1 - reach) - 20 - settle * 0.5;
  const scene = (
    <div style={cam}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${PLATE.x}px, ${PLATE.y}px) scale(${PLATE.s})` }}>
        <Img src={staticFile("f8/plate0.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
        <Img src={staticFile("f8/png/pebbles-f8-hand.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, translate: `${hx}px ${hy}px`, rotate: `${6 * (1 - reach)}deg`, transformOrigin: "0px 1920px" }} />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {swell > 0 && <Drop x={388} y={505 + 140 * run} s={swell} />}
        </svg>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 3.0} scene={scene} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <Caption
          y={56}
          lines={[
            ["REFUSE:", 132],
            ["DAD'S JAILED.", 104],
          ]}
        />
      </svg>
    </AbsoluteFill>
  );
};
