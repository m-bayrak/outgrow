// SHOT 15 (12.0–13.2 s, 1.2 s at 60 fps): the game show, "BLACK." The king holds up the last pebble: it is black.
// Plates from Codex, extended past their frames by scripts/prep-plate.py (public/f15, git-ignored):
//   A  (study f15a, references/images/pebbles-shot-15-a-palm.png)   → a.png: the pebble on his huge palm under the spotlight.
//   C  (study f15c, references/images/pebbles-shot-15-c-close.png)  → c.png: his face, mouth open to protest.
//   C1 (study f15c1, references/images/pebbles-shot-15-c1-gulp.png) → c1.png: the same picture, mouth shut (aligned with C
//      outside the face, so only the face is swapped, through a feathered ellipse).
// A, 0–0.5 s: jolt, push into the pebble, the spotlight pulses on it. C, 0.5–1.2 s: he protests, swallows it at 0.78 s
// (the face swaps inside a feathered ellipse, the picture bumps), a bead of sweat pops. Caption in code: BLACK.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fontFamily } from "./draw";
import { Floating, Sweat } from "./RulesWink";

export const SHOW_FRAMES = 72;
const CUT = 0.5; // s, A → C
const GULP = 0.78; // s, the mouth shuts
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const full: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
// each plate scaled so its own frame fills ours (frame boxes from prep-plate.py)
const FIT = { a: { s: 1.102, x: -53, y: -154 }, c: { s: 1.03, x: -16, y: -87 } };
const PEBBLE = { x: 452, y: 1338 }; // in plate A
const FACE = { x: 430, y: 960, rx: 330, ry: 300 }; // in plate C
const TEMPLE = { x: 250, y: 900 }; // in plate C

const Fit: React.FC<{ f: { s: number; x: number; y: number }; children: React.ReactNode }> = ({ f, children }) => (
  <div style={{ ...full, transformOrigin: "0 0", transform: `translate(${f.x}px, ${f.y}px) scale(${f.s})` }}>{children}</div>
);

const ShotA: React.FC<{ u: number }> = ({ u }) => {
  const jolt = 1 + 0.04 * Math.exp(-u * 16);
  const push = interpolate(u, [0, CUT], [1, 1.07], cl);
  const pulse = 0.35 + 0.25 * Math.max(0, Math.sin(u * 14));
  const o = { x: PEBBLE.x * FIT.a.s + FIT.a.x, y: PEBBLE.y * FIT.a.s + FIT.a.y };
  return (
    <div style={{ ...full, transformOrigin: `${o.x}px ${o.y}px`, transform: `scale(${jolt * push})` }}>
      <Fit f={FIT.a}>
        <Img src={staticFile("f15/a.png")} style={full} />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="spot15">
              <stop offset={0} stopColor="#ffd27a" stopOpacity={pulse} />
              <stop offset={1} stopColor="#ffd27a" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={PEBBLE.x} cy={PEBBLE.y - 6} rx={150} ry={95} fill="url(#spot15)" style={{ mixBlendMode: "screen" }} />
        </svg>
      </Fit>
    </div>
  );
};

const ShotC: React.FC<{ u: number }> = ({ u }) => {
  const g = u - (GULP - CUT); // time since the gulp
  const jolt = 1 + 0.035 * Math.exp(-u * 16);
  const push = interpolate(u, [0, 0.7], [1, 1.05], cl);
  // the gulp: the whole picture gives one small bump (scaling the face alone doubles the edges of its mask)
  const bump = g >= 0 ? 0.03 * Math.exp(-g * 12) * Math.cos(g * 28) : 0;
  const shut = g >= 0; // a hard swap on the bump: a crossfade shows two faces
  const sweat = interpolate(g, [0.1, 0.2], [0, 1.4], { ...cl, easing: Easing.out(Easing.back(2)) });
  const sweatY = interpolate(g, [0.2, 0.42], [0, 20], cl);
  const o = { x: FACE.x * FIT.c.s + FIT.c.x, y: FACE.y * FIT.c.s + FIT.c.y };
  const mask = `radial-gradient(ellipse ${FACE.rx}px ${FACE.ry}px at ${FACE.x}px ${FACE.y}px, #000 78%, transparent 100%)`;
  const face: React.CSSProperties = {
    ...full,
    WebkitMaskImage: mask,
    maskImage: mask,
  };
  return (
    <div style={{ ...full, transformOrigin: `${o.x}px ${o.y}px`, transform: `scale(${jolt * push * (1 + bump)})` }}>
      <Fit f={FIT.c}>
        <Img src={staticFile("f15/c.png")} style={full} />
        <div style={face}>
          <Img src={staticFile("f15/c.png")} style={full} />
          {shut && <Img src={staticFile("f15/c1.png")} style={full} />}
        </div>
        {sweat > 0 && <Sweat x={TEMPLE.x} y={TEMPLE.y + sweatY} s={sweat} />}
      </Fit>
    </div>
  );
};

export const Show: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const size = 230;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 7} scene={t < CUT ? <ShotA u={t} /> : <ShotC u={t - CUT} />} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={56} y={60 + size * 0.78} fontFamily={fontFamily} fontWeight={800} fontSize={size} letterSpacing={-size * 0.025} fill={C.white}>
          BLACK.
        </text>
      </svg>
    </AbsoluteFill>
  );
};
