// SHOT 13 (9.9–12.0 s, 2.1 s at 60 fps): the office, "Show us the one left." The first era cut.
// Two plates from cloud Codex's first takes, extended past their frames by scripts/prep-plate.py (public/f13, git-ignored):
//   A1 (study f13a1, references/images/pebbles-shot-13-a-office-eye-level-initial.png) → public/f13/a.png: the fixed
//      composition, repeated across eras in SHOT 14: the girl points at the envelope, the boss behind, the colleagues lean in.
//   B1 (study f13b1, references/images/pebbles-shot-13-b-office-from-above-initial.png) → public/f13/b.png: the close beat,
//      her pointing hand and the envelope big, the boss's grin behind.
// scripts/prep-office13.py cuts each plate into bg + colleagues + arm (public/f13/<p>-*.png).
// A, 0–1.2 s: her arm jabs toward the envelope on "show", the colleagues lean in, steam rises from their cups; slow push.
// B, 1.2–2.1 s: cut on "one left": her finger taps twice, the colleagues lean closer, a bead of sweat pops on the boss.
// Caption in code: SHOW US THE ONE LEFT.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fontFamily } from "./draw";
import { Floating, Sweat } from "./RulesWink";

export const OFFICE_FRAMES = 126;
const CUT = 1.2; // s, A → B
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const full: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };

type Pt = { x: number; y: number };
const SHOTS = {
  a: { tip: { x: 470, y: 1300 }, shoulder: { x: 250, y: 960 }, lean: { x: 1000, y: 1390 }, cups: [{ x: 872, y: 962 }, { x: 996, y: 896 }], desk: 1392 },
  b: { tip: { x: 470, y: 1390 }, shoulder: { x: 200, y: 1045 }, lean: { x: 1030, y: 1180 }, cups: [{ x: 884, y: 712 }, { x: 1015, y: 702 }], desk: 0 },
};

/** A layer of the plate, transformed around a point. */
const Layer: React.FC<{ src: string; origin: Pt; transform: string; children?: React.ReactNode }> = ({ src, origin, transform, children }) => (
  <div style={{ position: "absolute", inset: 0, transformOrigin: `${origin.x}px ${origin.y}px`, transform }}>
    <Img src={staticFile(src)} style={full} />
    {children}
  </div>
);

/** Two wisps of steam over a cup, rising and swaying. `fade` (B): they start at the coffee and fade in from it. */
const Steam: React.FC<{ at: Pt; t: number; fade?: boolean }> = ({ at, t, fade }) => {
  const y0 = at.y - (fade ? 4 : 14);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {fade && (
        <defs>
          <linearGradient id={`steam-${at.x}`} gradientUnits="userSpaceOnUse" x1={0} y1={y0} x2={0} y2={y0 - 80}>
            <stop offset={0} stopColor="#f6ead2" stopOpacity={0} />
            <stop offset={0.35} stopColor="#f6ead2" stopOpacity={1} />
            <stop offset={1} stopColor="#f6ead2" stopOpacity={0.6} />
          </linearGradient>
        </defs>
      )}
      {[-12, 12].map((dx, i) => {
        const ph = t * 5 + i * 1.7;
        const d = Array.from({ length: 9 }, (_, k) => `${(at.x + dx + Math.sin(ph + k * 0.6) * 8).toFixed(1)},${y0 - k * 10}`).join(" L ");
        return (
          <path
            key={i}
            d={`M ${d}`}
            fill="none"
            stroke={fade ? `url(#steam-${at.x})` : "#f6ead2"}
            strokeOpacity={0.75 - 0.15 * Math.sin(ph)}
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
};

const Scene: React.FC<{ p: "a" | "b"; u: number }> = ({ p, u }) => {
  const s = SHOTS[p];
  const jolt = 1 + 0.035 * Math.exp(-u * 16);
  const push = p === "a" ? interpolate(u, [0, CUT], [1, 1.06], cl) : interpolate(u, [0, 0.9], [1, 1.05], cl);
  // her arm: a jab toward the envelope (A, on "show"), two taps (B, on "one" and "left")
  const jab = (at: number, k: number) => k * Math.exp(-Math.pow((u - at) / 0.07, 2));
  const reach = p === "a" ? jab(0.28, 0.05) + 0.012 * interpolate(u, [0.28, 0.6], [0, 1], cl) : jab(0.12, 0.045) + jab(0.42, 0.035);
  // the colleagues lean in (rotate around their feet) and keep leaning
  const lean = p === "a" ? interpolate(u, [0.05, 0.9], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) }) : 1 + interpolate(u, [0, 0.8], [0, 0.6], { ...cl, easing: Easing.out(Easing.quad) });
  const sweat = p === "b" ? interpolate(u, [0.3, 0.42], [0, 1.15], { ...cl, easing: Easing.out(Easing.back(2)) }) : 0;
  const sweatY = p === "b" ? interpolate(u, [0.42, 0.9], [0, 18], cl) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${jolt * push})`, transformOrigin: `${s.tip.x}px ${s.tip.y}px` }}>
      <Img src={staticFile(`f13/${p}-bg.png`)} style={full} />
      {sweat > 0 && <Sweat x={562} y={700 + sweatY} s={sweat} />}
      <Layer src={`f13/${p}-colleagues.png`} origin={s.lean} transform={`translate(${-10 * lean}px, ${4 * lean}px) rotate(${-2.2 * lean}deg)`}>
        {s.cups.map((c, i) => (
          <Steam key={i} at={c} t={u + i * 0.4} fade={p === "b"} />
        ))}
      </Layer>
      {/* the desk in front of the colleagues (A): the plate's own pixels below the desk top */}
      {s.desk > 0 && <Img src={staticFile(`f13/${p}.png`)} style={{ ...full, clipPath: `inset(${s.desk}px 0 0 0)` }} />}
      <Layer src={`f13/${p}-arm.png`} origin={s.shoulder} transform={`scale(${1 + reach})`} />
    </div>
  );
};

export const Office: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const b = t >= CUT;
  const size = 132;
  const line = (i: number) => 56 + size * 0.78 + i * size * 1.05;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 6} scene={<Scene p={b ? "b" : "a"} u={b ? t - CUT : t} />} />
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
