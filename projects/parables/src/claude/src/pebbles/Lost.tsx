// SHOT 12 (9.4–9.9 s, 0.5 s at 60 fps): the plan from above, an insert after the turn. "Gone among the others."
// Built from concept 12B (study f12b): Codex's clean plate of the path (references/images/pebbles-shot-12-b0-zoom-clean.png,
// extended past its frame by scripts/prep-plate.py → public/f12/clean.png) and her hand and sleeve cut out of 12B by colour
// (scripts/prep-hand12.py → public/f12/hand.png). Her open hand searches: it hovers over three black pebbles in turn,
// cannot tell which one is hers, pulls back; a "?" pops.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fontFamily } from "./draw";
import { Floating } from "./RulesWink";

const WRIST = { x: 400, y: 640 }; // the hand turns around her wrist
// the hand's offset (dx, dy, rotation) at each beat: rest, over three black pebbles, then the pull-back
const KEYS = [0, 0.1, 0.2, 0.3, 0.42];
const DX = [0, -170, 90, -40, -60];
const DY = [0, -60, -20, 90, -50];
const ROT = [0, 6, -4, 2, 8];
const QUERY = { x: 640, y: 1230 };
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);

export const Lost: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const k = (v: number[]) => interpolate(t, KEYS, v, { ...cl, easing: ease });
  const dx = k(DX);
  const dy = k(DY);
  const rot = k(ROT);
  // a small dip at each hover, as if the fingers almost take it
  const dip = 1 - 0.03 * Math.max(0, Math.sin(((t - 0.05) / 0.1) * Math.PI * 2)) * (t < 0.33 ? 1 : 0);
  const q = interpolate(t, [0.36, 0.46], [0, 1], { ...cl, easing: Easing.out(Easing.back(2.2)) });
  // camera: a jolt on the cut and a slow push into the patch
  const jolt = 1 + 0.04 * Math.exp(-t * 18);
  const push = interpolate(t, [0, 0.5], [1, 1.05], cl);
  const cam: React.CSSProperties = { position: "absolute", inset: 0, transform: `scale(${jolt * push})`, transformOrigin: `${QUERY.x}px ${QUERY.y}px` };
  const hand: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    transformOrigin: `${WRIST.x}px ${WRIST.y}px`,
    transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${dip})`,
  };
  const scene = (
    <div style={cam}>
      <Img src={staticFile("f12/clean.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
      <div style={hand}>
        <Img src={staticFile("f12/hand.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
        {/* the sleeve continues off the top-left, over its cut edge, so the edge never shows */}
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <polygon points="70,470 432,430 440,-300 -400,-300 -400,480" fill="#fd6001" />
        </svg>
      </div>
      {q > 0 && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(${QUERY.x} ${QUERY.y}) scale(${q})`}>
            <text x={0} y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={240} fill={C.white} stroke={C.ink} strokeWidth={10} paintOrder="stroke">
              ?
            </text>
          </g>
        </svg>
      )}
    </div>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 5} scene={scene} />
    </AbsoluteFill>
  );
};
