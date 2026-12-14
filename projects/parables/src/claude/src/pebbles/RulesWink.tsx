// SHOT 4 (2.3–4.0 s, 1.7 s at 60 fps): the rules and the wink.
// Built from frame 0's layers (public/f0/png) plus the king's open palm (public/f4/png),
// staged after Codex's concepts A1 (medium shot) and B (close-up).
// A, 0–0.8 s: the king opens his empty palm over the bag for the courtiers and winks at us;
// the girl's gaze runs to the palm as a dotted line; a fast push toward his face.
// B, 0.8–1.7 s: cut to the close-up; he freezes mid-wink, a bead of sweat, the bag sighs and droops.

import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Caption } from "./draw";
import { ABOVE, COLLAR_FRONT, FRAME, HEAD, L, type Layer, Put, clip, outer } from "./Frame0Layers";

// The king's right hand from frame 0, its wrist turned halfway to show the empty palm (Codex's edit
// of frame 0's hand layer: same arm, sleeve and image frame, so it swaps in place of frame 0's hand).
const PALM: Layer = { file: "pebbles-f4-palm-4", size: [2048, 2048], box: [54, 584, 1914, 1487] };
// Frame 0's hand placement (x 300, y 770, w 640 for its box), 120 px lower, as the image frame
// shared by both hand layers: image left, top and scale.
const HAND_A = { left: 282.2, top: 693.4, s: 0.3367 };
const at = (l: Layer, f: { left: number; top: number; s: number }) => ({
  x: f.left + l.box[0] * f.s,
  y: f.top + l.box[1] * f.s,
  w: (l.box[2] - l.box[0]) * f.s,
});
const CUT = 0.8; // seconds: A → B
const ease = Easing.inOut(Easing.cubic);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** The king, as placed in frame 0 (canvas coordinates of frame 0). */
const King: React.FC<{ wink: boolean; headTurn: number; sweat: number; sweatY: number }> = ({ wink, headTurn, sweat, sweatY }) => {
  const head = (
    <Put kind="png" l={wink ? L.wink : L.head} x={HEAD.x} y={HEAD.y} w={HEAD.w} origin={[0.3, 0.98]} style={{ transform: `rotate(${headTurn}deg)` }} />
  );
  return (
    <>
      <Put kind="png" l={L.body} x={250} y={690} w={850} />
      <div style={{ position: "absolute", inset: 0, clipPath: clip(COLLAR_FRONT) }}>{head}</div>
      {sweat > 0 && <Sweat x={760} y={600 + sweatY} s={sweat} />}
    </>
  );
};

/** A bead of sweat: a cream-white drop with a thin ink edge. */
const Sweat: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -22 C 6 -10, 13 0, 13 9 C 13 17, 7 22, 0 22 C -7 22, -13 17, -13 9 C -13 0, -6 -10, 0 -22 Z" fill="#f4f1ea" stroke={C.ink} strokeWidth={2.5} />
      <path d="M-6 6 C -6 12, -3 15, 1 16" fill="none" stroke="#bfe0e6" strokeWidth={3} strokeLinecap="round" />
    </g>
  </svg>
);

/** The girl's gaze: a small white dotted line from her eye to the palm, drawn up to `p`. */
const Gaze: React.FC<{ from: [number, number]; to: [number, number]; p: number; w?: number }> = ({ from, to, p, w = 6 }) => {
  if (p <= 0) return null;
  const x = from[0] + (to[0] - from[0]) * p;
  const y = from[1] + (to[1] - from[1]) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <line x1={from[0]} y1={from[1]} x2={x} y2={y} stroke={C.white} strokeWidth={w} strokeLinecap="round" strokeDasharray={`0.1 ${w * 2.6}`} />
    </svg>
  );
};

const Floating: React.FC<{ t: number; scene: React.ReactNode; over?: React.ReactNode }> = ({ t, scene, over }) => (
  <div style={{ position: "absolute", inset: 0, transform: `rotate(${Math.sin(t * 1.7) * 0.35}deg)`, transformOrigin: "540px 1100px" }}>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <polygon points={outer(FRAME, 14)} fill="none" stroke={C.white} strokeWidth={4} />
    </svg>
    <div style={{ position: "absolute", inset: 0, clipPath: clip(FRAME) }}>{scene}</div>
    {over && <div style={{ position: "absolute", inset: 0, clipPath: clip(ABOVE) }}>{over}</div>}
  </div>
);

/** A: medium shot. */
const ShotA: React.FC<{ t: number }> = ({ t }) => {
  // the palm swings open over the bag
  const open = interpolate(t, [0, 0.3], [0, 1], { ...cl, easing: Easing.out(Easing.back(1.6)) });
  const palmStyle: React.CSSProperties = { transform: `translate(0px, ${-14 * (1 - open)}px) rotate(${6 * (1 - open)}deg)` };
  // at first the hand is still as it was after the drop (frame 0's layer), then it turns over
  const turned = t >= 0.1;
  // the head looks at the bag, then turns to us and winks
  const wink = t >= 0.42;
  const turn = wink ? -3 * Math.exp(-(t - 0.42) * 12) : Math.sin(t * 3) * 0.8;
  // the girl's gaze runs to the palm
  const gaze = interpolate(t, [0.5, 0.68], [0, 1], { ...cl, easing: Easing.out(Easing.quad) });
  // camera: a slow push, then a fast push toward his face just before the cut
  const slow = interpolate(t, [0, 0.7], [0.92, 0.97], cl);
  const whip = interpolate(t, [0.7, CUT], [0, 1], { ...cl, easing: Easing.in(Easing.cubic) });
  const cam: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    transform: `scale(${slow * (1 + whip * 0.55)})`,
    transformOrigin: `${interpolate(whip, [0, 1], [580, 760])}px ${interpolate(whip, [0, 1], [1050, 600])}px`,
  };
  const scene = (
    <div style={cam}>
      <Put kind="png" l={L.bg} x={-140} y={-250} w={1360} />
      <King wink={wink} headTurn={turn} sweat={0} sweatY={0} />
      <Put kind="png" l={L.bag} x={410} y={1230} w={440} origin={[0.5, 1]} />
      {turned ? (
        <Put kind="png" dir="f4" l={PALM} {...at(PALM, HAND_A)} origin={[0.05, 0.3]} style={palmStyle} />
      ) : (
        <Put kind="png" l={L.hand} {...at(L.hand, HAND_A)} origin={[0.05, 0.3]} />
      )}
      <Put kind="png" l={L.girl} x={-30} y={720} w={480} origin={[0.5, 0.9]} />
      <Gaze from={[418, 1004]} to={[630, 1030]} p={gaze} />
    </div>
  );
  const over = (
    <div style={cam}>
      <Put kind="png" l={wink ? L.wink : L.head} x={HEAD.x} y={HEAD.y} w={HEAD.w} origin={[0.3, 0.98]} style={{ transform: `rotate(${turn}deg)` }} />
    </div>
  );
  return <Floating t={t} scene={scene} over={over} />;
};

/** B: close-up; the king frozen mid-wink. Frame 0's king scaled up by S and moved left. */
const S = 1.765;
const KING_B = { tx: 457 - HEAD.x * S, ty: 280 - HEAD.y * S };
const ShotB: React.FC<{ t: number }> = ({ t }) => {
  const u = t - CUT;
  // the cut lands with a small jolt that settles
  const jolt = 1 + 0.05 * Math.exp(-u * 14);
  // the bead of sweat pops out at 0.15 s and creeps down
  const sweat = interpolate(u, [0.15, 0.27], [0, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  const sweatY = interpolate(u, [0.27, 0.9], [0, 22], cl);
  // the bag sighs: a short breath in, then a long droop
  const inhale = interpolate(u, [0.2, 0.34], [0, 1], { ...cl, easing: ease });
  const droop = interpolate(u, [0.34, 0.75], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const bagStyle: React.CSSProperties = {
    transform: `rotate(${4 * droop}deg) scale(${1 - 0.02 * inhale + 0.08 * droop}, ${1 + 0.04 * inhale - 0.16 * droop})`,
  };
  const cam: React.CSSProperties = { position: "absolute", inset: 0, transform: `scale(${jolt})`, transformOrigin: "600px 700px" };
  const king = (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${KING_B.tx}px, ${KING_B.ty}px) scale(${S})` }}>
      <King wink headTurn={0} sweat={sweat} sweatY={sweatY} />
    </div>
  );
  const scene = (
    <div style={cam}>
      <Put kind="png" l={L.bg} x={-560} y={-760} w={2200} />
      <Put kind="png" l={L.girl} x={40} y={692} w={300} />
      {king}
      <Put kind="png" dir="f4" l={PALM} {...at(PALM, { left: -105, top: 680, s: 0.5 })} />
      <Put kind="png" l={L.bag} x={480} y={1330} w={340} origin={[0.5, 1]} style={bagStyle} />
      <Gaze from={[326, 872]} to={[420, 1180]} p={1} w={5} />
    </div>
  );
  // the crown breaks out over the top edge of the frame
  const over = (
    <div style={cam}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${KING_B.tx}px, ${KING_B.ty}px) scale(${S})` }}>
        <Put kind="png" l={L.wink} x={HEAD.x} y={HEAD.y} w={HEAD.w} origin={[0.3, 0.98]} />
      </div>
    </div>
  );
  return <Floating t={t} scene={scene} over={over} />;
};

export const RulesWink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {t < CUT ? <ShotA t={t} /> : <ShotB t={t} />}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <Caption
          y={56}
          lines={[
            ["WHITE: DEBT FORGIVEN.", 84],
            ["BLACK: MARRY THE KING.", 84],
          ]}
        />
      </svg>
    </AbsoluteFill>
  );
};
