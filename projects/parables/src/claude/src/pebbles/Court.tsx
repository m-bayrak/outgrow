// SHOT 17 (16.2–19.0 s, 2.8 s at 60 fps): the courtroom, "Unless His Majesty fancied confessing."
// Plates from Codex, extended by scripts/prep-plate.py and cut into layers by scripts/prep-court17.py (public/f17, git-ignored):
//   A   (references/images/pebbles-shot-17-a1-clean-1.png): the jury from behind, the king behind the bench
//       (his head raised here too, taken from Up, so he sinks only once).
//   B   (pebbles-shot-17-b1-clean-1.png): close on the king, sunk into his collar up to the eyes.
//   Up  (pebbles-shot-17-b1-up-1.png): the same picture with his head up; only the head is taken from it.
// A, 0–1.0 s: a push over the jury's heads toward him (the bench and the jury are a nearer layer). B, 1.0–2.8 s: his head is
// up, a small stretch, then at 1.6 s it drops into the collar; the face swaps as it lands, the robe gives a bounce, sweat pops,
// the eyes dart from the jury to the girl and back.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fontFamily } from "./draw";
import { Floating, Sweat } from "./RulesWink";

export const COURT_FRAMES = 168;
const CUT = 1.0; // s, A → B
const SINK = 0.6; // s after the cut, the head starts to drop
const FALL = 0.2; // s, how long it falls
const DROP = 110; // px in plate B between the two heads
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const full: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
// each plate scaled so its own frame fills ours (frame boxes from prep-plate.py)
const FIT = { a: { s: 1.07, x: -37, y: -154 }, b: { s: 1.13, x: -66, y: -219 } };
type Fit = { s: number; x: number; y: number };
const at = (f: Fit, x: number, y: number) => `${x * f.s + f.x}px ${y * f.s + f.y}px`;
const fit = (f: Fit): React.CSSProperties => ({ ...full, transformOrigin: "0 0", transform: `translate(${f.x}px, ${f.y}px) scale(${f.s})` });
const layer = (name: string) => staticFile(`f17/${name}.png`);

const ShotA: React.FC<{ u: number }> = ({ u }) => {
  const jolt = 1 + 0.04 * Math.exp(-u * 16);
  const p = interpolate(u, [0, CUT], [0, 1], cl);
  const eyes = at(FIT.a, 520, 810);
  const cam = (k: number): React.CSSProperties => ({ ...full, transformOrigin: eyes, transform: `scale(${(jolt * (1 + k * p)).toFixed(5)})` });
  return (
    <>
      <div style={cam(0.07)}>
        <div style={fit(FIT.a)}>
          <Img src={layer("a-back")} style={full} />
        </div>
      </div>
      <div style={cam(0.11)}>
        <div style={fit(FIT.a)}>
          <Img src={layer("a-front")} style={full} />
        </div>
      </div>
    </>
  );
};

// the pupils in plate B: at the jury (up right, as drawn), and how far they slide toward the girl (left)
const PUPILS = [
  { x: 430, y: 1051, r: 12.5, slide: -50 },
  { x: 564, y: 1049, r: 12, slide: -36 },
];

const ShotB: React.FC<{ u: number }> = ({ u }) => {
  const g = u - SINK; // time since the head starts to drop
  const land = g - FALL;
  const jolt = 1 + 0.035 * Math.exp(-u * 16);
  const push = interpolate(u, [0, 1.8], [1, 1.06], cl);
  // he stretches up a touch, then drops
  const stretch = -10 * Math.sin(interpolate(g, [-0.16, 0], [0, 1], cl) * (Math.PI / 2)) * (g < 0 ? 1 : 0);
  const fall = interpolate(g, [0, FALL], [-10, DROP], { ...cl, easing: Easing.in(Easing.quad) });
  const y = g < 0 ? stretch + 2 * Math.sin(u * 9) : fall; // before: he trembles
  const sunk = land >= 0; // the face swaps as he lands, on the bounce
  const settle = 6 + 8 * Math.exp(-land * 9) * Math.abs(Math.sin(land * 22)); // 6: the cut edge stays under the collar
  // the robe takes the hit: it puffs up and settles, never below its own place
  const puff = land >= 0 ? 0.035 * Math.exp(-land * 8) * Math.abs(Math.cos(land * 17)) : 0;
  const sweat = (d: number) => interpolate(land, [d, d + 0.1], [0, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  const creep = interpolate(land, [0.3, 1], [0, 12], cl);
  // the eyes: jury → girl → jury
  const look = interpolate(land, [0.28, 0.34, 0.6, 0.66], [0, 1, 1, 0], cl);
  const mask = `url(${layer("b-eyes")})`;
  return (
    <div style={{ ...full, transformOrigin: at(FIT.b, 420, 1010), transform: `scale(${(jolt * push).toFixed(5)})` }}>
      <div style={fit(FIT.b)}>
        <Img src={layer("b-bg")} style={full} />
        {!sunk && <Img src={layer("b-head-up")} style={{ ...full, transform: `translateY(${y.toFixed(2)}px)` }} />}
        {sunk && (
          <div style={{ ...full, transform: `translateY(${settle.toFixed(2)}px)` }}>
            <Img src={layer("b-head")} style={full} />
            <div style={{ ...full, WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: "1080px 1920px", maskSize: "1080px 1920px" }}>
              <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
                {PUPILS.map((p) => (
                  <circle key={p.x} cx={p.x + p.slide * look} cy={p.y + 5 * look} r={p.r} fill="#120c10" />
                ))}
              </svg>
            </div>
            {[
              { x: 292, y: 1022, s: 0.85, d: 0.08 },
              { x: 268, y: 1046, s: 0.75, d: 0.16 },
              { x: 296, y: 1058, s: 0.7, d: 0.24 },
            ].map((w) => (
              <Sweat key={w.d} x={w.x} y={w.y + creep} s={w.s * sweat(w.d)} />
            ))}
          </div>
        )}
        <Img src={layer("b-robe")} style={{ ...full, transformOrigin: "420px 1813px", transform: `scaleY(${(1 + puff).toFixed(5)})` }} />
      </div>
    </div>
  );
};

export const Court: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const size = 90;
  const lines = t < CUT ? ["UNLESS HIS MAJESTY"] : ["UNLESS HIS MAJESTY", "FANCIED CONFESSING."];
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 9} scene={t < CUT ? <ShotA u={t} /> : <ShotB u={t - CUT} />} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {lines.map((l, i) => (
          <text key={l} x={56} y={60 + size * (0.78 + i * 1.02)} fontFamily={fontFamily} fontWeight={800} fontSize={size} letterSpacing={-size * 0.025} fill={C.white}>
            {l}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
