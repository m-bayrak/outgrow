// Frame 0 built from generated layers (public/f0/<kind>/), the first 2 s in motion.
// kind "png": the keyed raster layers; kind "svg": the same layers traced to vector.
// Each layer is placed by the bounding box of its visible pixels, so png and svg
// line up exactly.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Caption, type Poly } from "./draw";

export type Box = [number, number, number, number]; // x0, y0, x1, y1 of the visible pixels in the source image
export type Layer = { file: string; size: [number, number]; box: Box };

export const L: Record<string, Layer> = {
  bg: { file: "bg", size: [2160, 3840], box: [0, 0, 2160, 3840] },
  body: { file: "king-body", size: [1152, 2048], box: [62, 367, 1091, 1879] },
  head: { file: "king-head", size: [2048, 2048], box: [419, 67, 1859, 1976] },
  wink: { file: "king-head-wink", size: [2048, 2048], box: [419, 66, 1859, 1975] },
  hand: { file: "hand", size: [2048, 2048], box: [53, 584, 1954, 1715] },
  girl: { file: "girl", size: [1152, 2048], box: [189, 153, 916, 1951] },
  bag: { file: "bag", size: [1536, 1536], box: [112, 233, 1419, 1308] },
  pebble: { file: "pebble", size: [1024, 1024], box: [354, 399, 669, 627] },
};

/** Draw a layer so that its visible box lands at (x, y) with width w. */
export const Put: React.FC<{
  kind: string;
  dir?: string; // folder under public/, frame 0's layers by default
  l: Layer;
  x: number;
  y: number;
  w: number;
  style?: React.CSSProperties;
  origin?: [number, number]; // transform origin in 0…1 of the visible box
}> = ({ kind, dir = "f0", l, x, y, w, style, origin = [0.5, 0.5] }) => {
  const [x0, y0, x1, y1] = l.box;
  const s = w / (x1 - x0);
  const ox = (x0 + (x1 - x0) * origin[0]) * s;
  const oy = (y0 + (y1 - y0) * origin[1]) * s;
  return (
    <Img
      src={staticFile(`${dir}/${kind}/${l.file}.${kind}`)}
      style={{
        position: "absolute",
        left: x - x0 * s,
        top: y - y0 * s,
        width: l.size[0] * s,
        height: l.size[1] * s,
        transformOrigin: `${ox}px ${oy}px`,
        ...style,
      }}
    />
  );
};

export const FRAME: Poly = [
  [40, 420],
  [1030, 360],
  [1052, 980],
  [1020, 1790],
  [70, 1830],
  [24, 1080],
];
export const ABOVE: Poly = [
  [0, 0],
  [1080, 0],
  [1030, 360],
  [40, 420],
];
// The king's head: its neck centred in the dark collar of the body layer, the neck's
// cut end below the collar's front edge (measured from the body layer, in canvas px).
export const HEAD = { x: 713, y: 333, w: 340 };
export const COLLAR_FRONT: Poly = [
  [0, 0],
  [1080, 0],
  [1080, 751],
  [873, 751],
  [853, 751],
  [833, 748],
  [813, 743],
  [794, 735],
  [774, 723],
  [754, 708],
  [0, 708],
];
const pts = (p: Poly) => p.map((q) => q.join(",")).join(" ");
export const clip = (p: Poly) => `polygon(${p.map(([x, y]) => `${x}px ${y}px`).join(",")})`;
export const outer = (p: Poly, d: number) => {
  const cx = p.reduce((a, q) => a + q[0], 0) / p.length;
  const cy = p.reduce((a, q) => a + q[1], 0) / p.length;
  return pts(p.map(([x, y]) => [x + ((x - cx) / Math.hypot(x - cx, y - cy)) * d, y + ((y - cy) / Math.hypot(x - cx, y - cy)) * d]));
};

/** SHOT 20, the loop: the half second before frame 0 (`before`), no caption; its next frame would be frame 0. */
export const LOOP_FRAMES = 30;

export const Frame0Layers: React.FC<{ kind: "png" | "svg"; zoom?: number; before?: boolean }> = ({ kind, zoom, before }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame - (before ? LOOP_FRAMES : 0)) / fps;

  // camera: slow push-in toward the bag
  const cam = zoom ?? interpolate(t, [0, 2], [1, 1.07], { extrapolateRight: "clamp" });
  const camStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    transform: `scale(${cam})`,
    transformOrigin: zoom ? "420px 1000px" : "600px 1150px",
  };
  // the pebble is already falling at frame 0 and drops into the bag at 0.32 s
  // (let go 0.8 s earlier, behind the fingers, which the loop shows)
  const pebY = Math.min(1190, 905 + 0.5 * 457 * Math.pow(t + 0.797, 2));
  const landed = t >= 0.32;
  // the bag "sighs": a squash on landing, then a slow settle
  const sq = landed ? Math.exp(-(t - 0.32) * 5) * Math.sin((t - 0.32) * 14) : 0;
  const bagStyle: React.CSSProperties = { transform: `scale(${1 + sq * 0.04}, ${1 - sq * 0.06})` };
  // the hand lifts away after letting go
  const lift = interpolate(t, [0.1, 1.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const handStyle: React.CSSProperties = { transform: `translate(${-14 * lift}px, ${-46 * lift}px) rotate(${-4 * lift}deg)` };
  // the king winks at us at 1.25–1.75 s; a small smug bob of the head
  const winking = t >= 1.25 && t < 1.75;
  const headStyle: React.CSSProperties = { transform: `rotate(${Math.sin(t * 3) * 0.8}deg)` };
  // the girl's slow intake of breath
  const girlStyle: React.CSSProperties = { transform: `rotate(${interpolate(t, [0, 2], [0, 1.2])}deg)` };
  // the floating frame drifts a little
  const drift = Math.sin(t * 1.7) * 0.35;

  const scene = (
    <div style={camStyle}>
      <Put kind={kind} l={L.bg} x={0} y={0} w={1080} />
      <Put kind={kind} l={L.body} x={250} y={690} w={850} />
      {/* the head sits in the dark collar: drawn over the body, its neck cut by the collar's front edge */}
      <div style={{ position: "absolute", inset: 0, clipPath: clip(COLLAR_FRONT) }}>
        <Put kind={kind} l={winking ? L.wink : L.head} x={HEAD.x} y={HEAD.y} w={HEAD.w} origin={[0.3, 0.98]} style={headStyle} />
      </div>
      {t < 0 && <Put kind={kind} l={L.pebble} x={590} y={pebY - 24} w={70} style={{ transform: "rotate(-14deg)" }} />}
      <Put kind={kind} l={L.hand} x={300} y={770} w={640} origin={[0.05, 0.3]} style={handStyle} />
      <Put kind={kind} l={L.girl} x={-30} y={720} w={480} origin={[0.5, 0.9]} style={girlStyle} />
      {landed && <Put kind={kind} l={L.pebble} x={590} y={pebY - 24} w={70} />}
      <Put kind={kind} l={L.bag} x={410} y={1140} w={440} origin={[0.5, 1]} style={bagStyle} />
      {!landed && t >= 0 && <Put kind={kind} l={L.pebble} x={590} y={pebY - 24} w={70} style={{ transform: "rotate(-14deg)" }} />}
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <div style={{ position: "absolute", inset: 0, transform: `rotate(${drift}deg)`, transformOrigin: "540px 1100px" }}>
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <polygon points={outer(FRAME, 14)} fill="none" stroke={C.white} strokeWidth={4} />
        </svg>
        <div style={{ position: "absolute", inset: 0, clipPath: clip(FRAME) }}>{scene}</div>
        {/* the crown breaks out over the top edge of the frame */}
        <div style={{ position: "absolute", inset: 0, clipPath: clip(ABOVE) }}>
          <div style={camStyle}>
            <Put kind={kind} l={winking ? L.wink : L.head} x={HEAD.x} y={HEAD.y} w={HEAD.w} origin={[0.3, 0.98]} style={headStyle} />
          </div>
        </div>
      </div>
      {!before && (
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <Caption
            y={56}
            lines={[
              ["BOTH BLACK.", 132],
              ["HOW DOES SHE WIN?", 82],
            ]}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};
