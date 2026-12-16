// SHOT 7 (5.1–5.6 s, 0.5 s at 60 fps): her view of him, a point-of-view insert.
// The picture is Codex's clean plate B0 (references/images/pebbles-shot-07-b0-her-view-clean.png,
// study f7b0), extended past its own frame edge by scripts/prep-plate.py (public/f7/plate.png).
// The annotation lines of concept B1 (study f7b1) are drawn here, one after another, as her eye
// lands on each detail: the ring, the bag's mouth, the two bulges, the fist. A small jolt lands
// the cut; the camera creeps in on the bag.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Floating } from "./RulesWink";

const CREAM = "#f6ead2";
const INK = "#1a1020";
// B0's frame sits higher than ours: the plate (and the notes, in B0's coordinates) scaled and lowered
// so the ring clears our frame's top edge; crimson behind covers the thin gap at the right corner.
const PLATE = { s: 0.92, x: 43, y: 140 };
const ROBE = "#aa0f2b";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Each note: the dot on the detail, the outer end with its ticks, and when it starts (s).
const NOTES: { dot: [number, number]; end: [number, number]; at: number }[] = [
  { dot: [405, 455], end: [150, 560], at: 0.04 }, // the ring
  { dot: [797, 588], end: [926, 458], at: 0.1 }, // the bag's mouth
  { dot: [538, 1082], end: [100, 1022], at: 0.16 }, // the two bulges
  { dot: [707, 1373], end: [928, 1488], at: 0.22 }, // the fist
];

const Note: React.FC<{ t: number; dot: [number, number]; end: [number, number]; at: number }> = ({ t, dot, end, at }) => {
  const pop = interpolate(t, [at, at + 0.06], [0, 1], { ...cl, easing: Easing.out(Easing.back(3)) });
  const run = interpolate(t, [at + 0.02, at + 0.12], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const ticks = interpolate(t, [at + 0.1, at + 0.14], [0, 1], cl);
  if (pop <= 0) return null;
  const x = dot[0] + (end[0] - dot[0]) * run;
  const y = dot[1] + (end[1] - dot[1]) * run;
  const ux = (end[0] - dot[0]) / Math.hypot(end[0] - dot[0], end[1] - dot[1]);
  const uy = (end[1] - dot[1]) / Math.hypot(end[0] - dot[0], end[1] - dot[1]);
  return (
    <g>
      {/* a thin ink edge keeps the cream line readable over the skin */}
      <line x1={dot[0]} y1={dot[1]} x2={x} y2={y} stroke={INK} strokeWidth={7} strokeLinecap="round" strokeOpacity={0.55} />
      <circle cx={dot[0]} cy={dot[1]} r={10 * pop} fill={INK} fillOpacity={0.55} />
      <line x1={dot[0]} y1={dot[1]} x2={x} y2={y} stroke={CREAM} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={dot[0]} cy={dot[1]} r={7.5 * pop} fill={CREAM} />
      {ticks > 0 &&
        [0, 1, 2].map((i) => {
          // three short marks just past the outer end, across nothing: like an atlas plate's index
          const bx = end[0] + ux * 16 + (i - 1) * 9;
          const by = end[1] + uy * 16;
          return <line key={i} x1={bx} y1={by - 9 * ticks} x2={bx} y2={by + 9 * ticks} stroke={CREAM} strokeWidth={2.6} strokeLinecap="round" />;
        })}
    </g>
  );
};

export const HerView: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // the cut lands with a small jolt, then the camera creeps in on the bag
  const jolt = 1 + 0.035 * Math.exp(-t * 16);
  const creep = interpolate(t, [0, 0.5], [1, 1.04], cl);
  const cam: React.CSSProperties = { position: "absolute", inset: 0, transform: `scale(${jolt * creep})`, transformOrigin: "540px 900px" };
  const scene = (
    <div style={{ ...cam, backgroundColor: ROBE }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${PLATE.x}px, ${PLATE.y}px) scale(${PLATE.s})` }}>
        <Img src={staticFile("f7/plate.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {NOTES.map((n, i) => (
            <Note key={i} t={t} {...n} />
          ))}
        </svg>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 2.5} scene={scene} />
    </AbsoluteFill>
  );
};
