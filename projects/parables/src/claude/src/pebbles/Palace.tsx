// SHOT 18 (19.0–22.4 s, 3.4 s at 60 fps): back in the palace, "Debt forgiven. / Wedding cancelled."
// Plates from Codex: A2 and B2 (studies f18a2, f18b2) and their empty rooms (pebbles-shot-18-{a0-room-1,b0-room-2}.png),
// cut into layers by scripts/prep-palace18.py (public/f18, git-ignored).
// A, 0–1.8 s: the debt note flies in whole, tears at 0.5 s, the halves part and drift at us; the father jumps with the empty
// purse (his hands break out over the top of the frame), the courtiers bob. B, 1.8–3.4 s: the ring rolls over the floor to
// the king and wobbles to a stop, its two highlights running round the band; the king huffs; the girl walks out right.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Girl, STRIDE } from "./Girl18";
import { C, fontFamily } from "./draw";
import { Floating } from "./RulesWink";

export const PALACE_FRAMES = 204;
const CUT = 1.8; // s, A → B
const TEAR = 0.5; // s, the note tears and he jumps
const ROLL = 1.05; // s after the cut, the ring reaches the king
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const full: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
const FIT = { a: { s: 1.04, x: -18, y: -33 }, b: { s: 1.06, x: -27, y: -83 } };
type Fit = { s: number; x: number; y: number };
const at = (f: Fit, x: number, y: number) => `${x * f.s + f.x}px ${y * f.s + f.y}px`;
const fit = (f: Fit): React.CSSProperties => ({ ...full, transformOrigin: "0 0", transform: `translate(${f.x}px, ${f.y}px) scale(${f.s})` });
const Layer: React.FC<{ name: string; o?: string; t?: string }> = ({ name, o, t }) => (
  <Img src={staticFile(`f18/${name}.png`)} style={{ ...full, transformOrigin: o, transform: t }} />
);

const camA = (u: number): React.CSSProperties => {
  const jolt = 1 + 0.04 * Math.exp(-u * 16) + (u >= TEAR ? 0.02 * Math.exp(-(u - TEAR) * 14) : 0);
  const push = interpolate(u, [0, CUT], [1, 1.045], cl);
  return { ...full, transformOrigin: at(FIT.a, 620, 1000), transform: `scale(${(jolt * push).toFixed(5)})` };
};

const Father: React.FC<{ u: number }> = ({ u }) => {
  // he crouches, then jumps on the tear and twice more, lower each time
  const crouch = interpolate(u, [TEAR - 0.22, TEAR - 0.04], [0, 1], { ...cl, easing: Easing.inOut(Easing.quad) });
  const j = u - TEAR;
  const hops: [number, number, number][] = [
    [0, 0.46, 74],
    [0.5, 0.36, 46],
    [0.9, 0.3, 30],
  ];
  let y = 0;
  let squash = j < 0 ? 0.06 * crouch : 0;
  for (const [s, d, h] of hops) {
    const k = (j - s) / d;
    if (k >= 0 && k <= 1) y = -h * 4 * k * (1 - k);
    if (k > 1 && j < s + d + 0.12) squash = 0.04 * Math.sin(((j - s - d) / 0.12) * Math.PI);
  }
  const sway = j >= 0 ? 2.2 * Math.sin(j * 9) : 0.6 * Math.sin(u * 8);
  return <Layer name="a-father" o="800px 1608px" t={`translateY(${y.toFixed(2)}px) rotate(${sway.toFixed(3)}deg) scale(${(1 + squash * 0.5).toFixed(4)}, ${(1 - squash).toFixed(4)})`} />;
};

const Note: React.FC<{ u: number }> = ({ u }) => {
  // one sheet flying in, then two halves thrown apart past their drawn places
  const come = interpolate(u, [0, 0.36], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const strain = u < TEAR ? Math.sin(u * 70) * interpolate(u, [0.34, TEAR], [0, 2.4], cl) : 0;
  const p = interpolate(u, [TEAR, TEAR + 0.4], [0, 1], { ...cl, easing: Easing.out(Easing.back(1.6)) });
  const drift = interpolate(u, [TEAR, CUT], [0, 1], cl);
  const inY = (1 - come) * 560;
  const inR = (1 - come) * 14;
  const s = (1 + 0.1 * drift + (u >= TEAR ? 0.08 * Math.exp(-(u - TEAR) * 10) : 0)).toFixed(4);
  const join = { l: { x: 96, y: -26 }, r: { x: -42, y: 28 } }; // where the halves meet
  const float = Math.sin(u * 5) * 6 * drift;
  return (
    <div style={{ ...full, transformOrigin: "330px 1380px", transform: `translateY(${inY.toFixed(2)}px) rotate(${(inR + strain * 0.4).toFixed(3)}deg)` }}>
      <Layer name="a-right" o="540px 1340px" t={`translate(${(join.r.x * (1 - p) + 10 * drift).toFixed(2)}px, ${(join.r.y * (1 - p) - float - 14 * drift).toFixed(2)}px) rotate(${(5 * p + 5 * drift).toFixed(3)}deg) scale(${s})`} />
      <Layer name="a-left" o="205px 1420px" t={`translate(${(join.l.x * (1 - p) + 26 * p + 6 * drift).toFixed(2)}px, ${(join.l.y * (1 - p) + float).toFixed(2)}px) rotate(${(-5 * p - 4 * drift).toFixed(3)}deg) scale(${s})`} />
    </div>
  );
};

const ShotA: React.FC<{ u: number }> = ({ u }) => {
  const clap = u >= TEAR ? 0.012 * Math.abs(Math.sin((u - TEAR) * 13)) : 0; // only up: the room holds them at rest
  return (
    <div style={camA(u)}>
      <div style={fit(FIT.a)}>
        <Layer name="a-room" />
        <Layer name="a-court" o="240px 1078px" t={`scaleY(${(1 + clap).toFixed(5)})`} />
        <Father u={u} />
        <Note u={u} />
      </div>
    </div>
  );
};

/** The father alone, for the part of him above the frame. */
const FatherOver: React.FC<{ u: number }> = ({ u }) => (
  <div style={camA(u)}>
    <div style={fit(FIT.a)}>
      <Father u={u} />
    </div>
  </div>
);

// the ring's highlights run round the band: places on its outer face, with the turn of the pair there
// (k = 1: on top, as drawn; past it they slip over the far edge)
const BAND = { k: [0, 0.2, 0.45, 0.72, 1, 1.3], x: [215, 152, 160, 198, 270, 352], y: [1672, 1560, 1440, 1360, 1302, 1262], r: [92, 74, 46, 22, 0, -14], s: [0.1, 0.75, 0.95, 1, 1, 0.1] };
const Highlights: React.FC<{ k: number }> = ({ k }) => {
  const v = (a: number[]) => interpolate(k, BAND.k, a, cl);
  const mask = `url(${staticFile("f18/b-ringmask.png")})`;
  return (
    <div style={{ ...full, WebkitMaskImage: mask, maskImage: mask, WebkitMaskSize: "1080px 1920px", maskSize: "1080px 1920px" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <g transform={`translate(${v(BAND.x).toFixed(2)} ${v(BAND.y).toFixed(2)}) rotate(${(-v(BAND.r)).toFixed(2)}) scale(${v(BAND.s).toFixed(3)})`}>
          <path d="M-6 -49 L21 -40 L-34 30 L-65 20 Z M41 -32 L68 -19 L18 47 L-13 36 Z" fill={C.white} />
        </g>
      </svg>
    </div>
  );
};

const GIRL_S = 0.936; // the walk sheet on the plate
const GIRL_X = -150; // where she starts, from her place on the plate
const STEP = 0.74; // s, one step
const ShotB: React.FC<{ u: number }> = ({ u }) => {
  const jolt = 1 + 0.035 * Math.exp(-u * 16);
  const push = interpolate(u, [0, 1.6], [1, 1.12], { ...cl, easing: Easing.inOut(Easing.quad) });
  // the ring: from the near corner to the king's feet, shrinking; then it wobbles and stands
  const p = interpolate(u, [0, ROLL], [0, 1], { ...cl, easing: Easing.out(Easing.quad) });
  const g = u - ROLL;
  const rx = interpolate(p, [0, 1], [-70, 150]);
  const ry = interpolate(p, [0, 1], [90, -196]);
  const rs = interpolate(p, [0, 1], [1.12, 0.74]);
  const lean = g < 0 ? 3 * Math.sin(u * 8) : 7 * Math.exp(-g * 5) * Math.cos(g * 24);
  const hop = g < 0 ? 0 : -16 * Math.exp(-g * 8) * Math.abs(Math.sin(g * 16));
  const turn = 2.62 * p; // rounds of the band; it stops with the pair on top, as drawn
  const hk = (turn % 1) / 0.62; // the far side of the band hides them for the rest of a round
  const ring = `translate(${rx.toFixed(2)}px, ${ry.toFixed(2)}px) scale(${rs.toFixed(4)})`;
  // the king huffs: up only, the room holds him at rest
  const huff = 0.006 * (1 + Math.sin(u * 6)) + (g > 0 ? 0.035 * Math.exp(-g * 6) * Math.abs(Math.sin(g * 12)) : 0);
  // the girl crosses in front of the king's hem and walks out: the ground goes by at the pace of her steps
  const k = 1.1 + (u / STEP) * 4;
  const w = GIRL_X + ((k - 1.1) / 4) * STRIDE * GIRL_S;
  return (
    <div style={{ ...full, transformOrigin: at(FIT.b, 400, 1130), transform: `scale(${(jolt * push).toFixed(5)})` }}>
      <div style={fit(FIT.b)}>
        <Layer name="b-room" />
        <Layer name="b-king" o="370px 1194px" t={`scaleY(${(1 + huff).toFixed(5)})`} />
        <div style={{ ...full, transform: `translateX(${w.toFixed(2)}px)` }}>
          <div style={{ ...full, transform: "translateX(4px)" }}>
            <Layer name="b-shade" />
          </div>
          <div style={{ position: "absolute", left: 626, top: 495, width: 450, height: 960, transformOrigin: "0 0", transform: `scale(${GIRL_S})` }}>
            <Girl k={k} />
          </div>
        </div>
        <div style={{ ...full, transformOrigin: "245px 1700px", transform: ring }}>
          <Layer name="b-ringshade" />
          <div style={{ ...full, transformOrigin: "245px 1700px", transform: `translateY(${hop.toFixed(2)}px) rotate(${lean.toFixed(3)}deg)` }}>
            <Layer name="b-ring" />
            {(p >= 1 || hk <= 1.3) && <Highlights k={p >= 1 ? 1 : hk} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Palace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const size = 88;
  const lines = t < CUT ? ["DEBT FORGIVEN."] : ["DEBT FORGIVEN.", "WEDDING CANCELLED."];
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating
        overClip="polygon(0 0, 1080px 0, 1030px 363px, 40px 423px)" // 3 px into the frame, so no seam shows on the purse
        t={t + 11} scene={t < CUT ? <ShotA u={t} /> : <ShotB u={t - CUT} />} over={t < CUT ? <FatherOver u={t} /> : undefined} />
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
