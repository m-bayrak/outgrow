// SHOT 5 (4.3–5.1 s, 0.8 s at 60 fps): the X-ray of the bag, a contrast insert.
// Built from Codex's concept A (references/images/pebbles-shot-05-a-front-xray.png, study f5a),
// split into layers by scripts/prep-xray.py (public/f5, in the concept's own coordinates):
// the plate (plum ground and the bag's lines), the hand, the pebbles, the dimension line and tag.
// 0–0.22 s: a scan line sweeps down the frame and reveals the X-ray; the pebbles blink as it
// passes them. 0.24–0.44 s: the dimension line draws down beside them. The hand keeps lifting,
// as at the end of SHOT 4; the camera pushes in toward the pebbles the whole time.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Caption } from "./draw";
import { Floating } from "./RulesWink";

const PLUM = "#4e1834";
const CREAM = "#f9ebd4";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// The concept's coordinates → the canvas: the bag scaled to fit our frame, its pebbles above the bottom strip.
const BAG = { s: 0.94, x: 30, y: 112 };
// The hand is placed on its own, larger, so its cut lines run past our frame's edges.
const HAND = { s: 1.04, x: -40, y: 160 };
const SCAN = [0.0, 0.22]; // seconds: the scan line from the frame's top to its bottom
const TOP = 800; // the cut lands with the hand already showing, never on a blank frame
const BOTTOM = 1840;

const Layer: React.FC<{ f: string; at: { s: number; x: number; y: number }; style?: React.CSSProperties }> = ({ f, at, style }) => (
  <Img
    src={staticFile(`f5/${f}.png`)}
    style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${at.x}px, ${at.y}px) scale(${at.s})`, ...style }}
  />
);

export const XRay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const scanY = interpolate(t, SCAN, [TOP, BOTTOM], { ...cl, easing: Easing.inOut(Easing.quad) });
  const scanOn = t < SCAN[1] + 0.05;
  // the pebbles' centre on the canvas; they blink as the scan passes
  const pebY = 1305 * BAG.s + BAG.y;
  const pebX = 473 * BAG.s + BAG.x;
  const blink = interpolate(scanY - pebY, [-80, 0, 260], [0, 1, 0], cl);
  const pebScale = 1 + 0.07 * blink;
  // the dimension line draws down, then the tag hangs on
  const dim = interpolate(t, [0.24, 0.44], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const dimTop = 1131 * BAG.s + BAG.y;
  const dimBot = 1443 * BAG.s + BAG.y;
  const dimY = dimTop - 10 + (dimBot - dimTop + 20) * dim;
  // the hand keeps lifting, as at the end of SHOT 4
  const lift = interpolate(t, [0, 0.8], [0, 1], { ...cl, easing: Easing.out(Easing.quad) });
  // camera: a steady push toward the pebbles
  const push = interpolate(t, [0, 0.8], [1, 1.09], cl);
  const cam: React.CSSProperties = { position: "absolute", inset: 0, transform: `scale(${push})`, transformOrigin: `${pebX}px ${pebY}px` };
  const reveal = `inset(0 0 ${1920 - scanY}px 0)`;

  const scene = (
    <AbsoluteFill style={{ backgroundColor: PLUM }}>
      <div style={cam}>
        <div style={{ position: "absolute", inset: 0, clipPath: reveal }}>
          <Layer f="plate" at={BAG} />
          <Layer f="dim" at={BAG} style={{ clipPath: `inset(0 0 ${Math.max(0, 1920 - (dimY - BAG.y) / BAG.s)}px 0)` }} />
          <Layer f="hand" at={HAND} style={{ translate: `${-6 * lift}px ${-28 * lift}px`, rotate: `${-2 * lift}deg` }} />
        </div>
        <div style={{ position: "absolute", inset: 0, clipPath: reveal, transformOrigin: `${pebX}px ${pebY}px`, transform: `scale(${pebScale})` }}>
          <Layer f="pebbles" at={BAG} />
        </div>
      </div>
      {scanOn && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="scanGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={CREAM} stopOpacity={0} />
              <stop offset="1" stopColor={CREAM} stopOpacity={0.35} />
            </linearGradient>
          </defs>
          <rect x={0} y={scanY - 140} width={1080} height={140} fill="url(#scanGlow)" />
          <rect x={0} y={scanY - 3} width={1080} height={6} fill={CREAM} />
        </svg>
      )}
    </AbsoluteFill>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 1.7} scene={scene} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <Caption y={56} lines={[["2 × BLACK", 132]]} />
      </svg>
    </AbsoluteFill>
  );
};
