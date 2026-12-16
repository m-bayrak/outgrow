// SHOT 2, the era burst (1.0–1.8 s): the king's hand drops the two black pebbles
// into a container in four eras, cut on the gesture. Each era is a floating-frame
// card that lands on the last one. Built from generated layers (public/f2/png/,
// made by scripts/prep-layers.py) after concept A2
// (references/images/pebbles-shot-02-a2-hand-fix.png); the pebble is frame 0's.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Caption, type Poly } from "./draw";

type Box = [number, number, number, number]; // visible pixels in the source image
type Layer = { file: string; size: [number, number]; box: Box };
const f2 = (file: string, size: [number, number], box: Box): Layer => ({ file: `f2/png/pebbles-f2-${file}.png`, size, box });

const ERAS = ["palace", "office", "show", "court"] as const;
type Era = (typeof ERAS)[number];

// Measured by prep-layers.py.
const CONTAINER: Record<Era, Layer> = {
  palace: f2("palace-container", [1536, 1536], [112, 233, 1420, 1307]),
  office: f2("office-container", [1536, 1536], [284, 376, 1249, 1100]),
  show: f2("show-container", [1536, 1536], [265, 375, 1363, 1157]),
  court: f2("court-container", [1536, 1536], [274, 186, 1262, 1349]),
};
const PEBBLE: Layer = { file: "f0/png/pebble.png", size: [1024, 1024], box: [354, 399, 669, 627] };

// The scene is laid out on a 1080 × 1920 canvas, as one panel of A2.
const MOUTH_Y = 1150; // top of every container: the match-cut anchor
const CONTAINER_W: Record<Era, number> = { palace: 640, office: 660, show: 700, court: 470 };
// The four hands share one drawing at the same place in their images (the palace
// hand was the master), so they are placed by image coordinates: the ring lands here.
const RING_IN_IMAGE: [number, number] = [551, 933];
const RING_AT: [number, number] = [410, 590];
const HAND_SCALE = 0.56;
// Backgrounds (1440 × 2560) at 0.8. The office desk came out low, so that set sits
// higher. The game-show bulb arc on the right stops in mid-air at y 1590 of its
// image: the stage floor is raised to meet it (FLOOR).
const BG_SCALE = 0.8;
const BG_Y: Record<Era, number> = { palace: 0, office: -40, show: 0, court: 0 };
const FLOOR: Partial<Record<Era, { y: number; fill: string }>> = { show: { y: 1590 * BG_SCALE, fill: "#8a335c" } };
const INSIDE_TINT: Partial<Record<Era, string>> = { show: "pebbles-f2-show-container-inside", court: "pebbles-f2-court-container-inside" };

/** Draw a layer so that its visible box lands at (x, y) with width w. */
const Put: React.FC<{ l: Layer; x: number; y: number; w: number; src?: string; style?: React.CSSProperties }> = ({ l, x, y, w, src, style }) => {
  const [x0, y0, x1] = l.box;
  const s = w / (x1 - x0);
  return (
    <Img
      src={staticFile(src ?? l.file)}
      style={{ position: "absolute", left: x - x0 * s, top: y - y0 * s, width: l.size[0] * s, height: l.size[1] * s, ...style }}
    />
  );
};

// The pebbles fall once through the whole burst (top-left y of the first pebble):
// the lower one drops into the lottery drum, the upper one into the evidence bag.
const FALL_FROM = 905;
const FALL_BY = 335;
const GAP = 170; // the second pebble below the first
const PEB_W = 140;
const PEB_C = 50; // a pebble's centre below its top
const fallY = (t: number) => FALL_FROM + FALL_BY * Easing.in(Easing.quad)(Math.min(t / 0.8, 1));
/** When a pebble whose top sits `below` the first pebble's has its centre at y. */
const crossAt = (y: number, below: number) => 0.8 * Math.sqrt(Math.max(0, (y - below - PEB_C - FALL_FROM) / FALL_BY));

// Opaque containers are drawn again over the pebbles from their front edge down
// (the *-front.png made by prep-layers.py), so the pebbles fall in, not behind.
const FRONT: Partial<Record<Era, string>> = { palace: "pebbles-f2-palace-container-front", office: "pebbles-f2-office-container-front" };
// The containers react when a pebble passes their mouth (scene y): a bag sags, the
// drum wobbles on its stand.
const ENTRY_Y: Record<Era, number> = { palace: 1300, office: 1280, show: 1230, court: 1215 };
const REACT: Record<Era, "sag" | "wobble"> = { palace: "sag", office: "sag", show: "wobble", court: "sag" };

const Scene: React.FC<{ era: Era; t: number }> = ({ era, t }) => {
  const y1 = fallY(t);
  const y2 = y1 + GAP;
  const lift = interpolate(t, [0, 0.8], [0, -18], { extrapolateRight: "clamp" });
  const c = CONTAINER[era];
  const cw = CONTAINER_W[era];
  const cx = 540 - cw / 2;
  const ch = ((c.box[3] - c.box[1]) * cw) / (c.box[2] - c.box[0]);
  const tint = INSIDE_TINT[era];
  const front = FRONT[era];
  // reaction: a damped spring from the moment a pebble passes the mouth
  const hits = [crossAt(ENTRY_Y[era], GAP), crossAt(ENTRY_Y[era], 0)].filter((h) => t >= h && h >= ERAS.indexOf(era) * 0.2);
  const spring = hits.reduce((a, h) => a + Math.exp(-(t - h) * 9) * Math.sin((t - h) * 34), 0);
  const react: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    transformOrigin: `540px ${MOUTH_Y + ch}px`,
    transform: REACT[era] === "wobble" ? `rotate(${spring * 2.2}deg)` : `scale(${1 + spring * 0.035}, ${1 - spring * 0.05})`,
  };
  const pebbles = (
    <>
      <Put l={PEBBLE} x={540 - PEB_W / 2} y={y1} w={PEB_W} style={{ transform: "rotate(-12deg)" }} />
      <Put l={PEBBLE} x={540 - PEB_W / 2 + 6} y={y2} w={PEB_W} style={{ transform: "rotate(-8deg)" }} />
    </>
  );
  return (
    <>
      <Img
        src={staticFile(`f2/png/pebbles-f2-${era}-bg.png`)}
        style={{ position: "absolute", left: (1080 - 1440 * BG_SCALE) / 2, top: BG_Y[era], width: 1440 * BG_SCALE, height: 2560 * BG_SCALE }}
      />
      {FLOOR[era] && (
        <div style={{ position: "absolute", left: 0, right: 0, top: FLOOR[era].y, bottom: 0, background: FLOOR[era].fill }} />
      )}
      {/* motion ticks above the first pebble */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {[-14, 0, 14].map((dx, i) => (
          <line key={dx} x1={540 + dx} y1={y1 - 70 - i * 6} x2={540 + dx} y2={y1 - 30 - (i % 2) * 8} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
        ))}
      </svg>
      {front ? (
        <>
          <div style={react}>
            <Put l={c} x={cx} y={MOUTH_Y} w={cw} />
          </div>
          {pebbles}
          <div style={react}>
            <Put l={c} x={cx} y={MOUTH_Y} w={cw} src={`f2/png/${front}.png`} />
          </div>
        </>
      ) : (
        <>
          {/* clear plastic: the pebbles show through it */}
          {pebbles}
          <div style={react}>
            {tint && <Put l={c} x={cx} y={MOUTH_Y} w={cw} src={`f2/png/${tint}.png`} style={{ opacity: 0.16 }} />}
            <Put l={c} x={cx} y={MOUTH_Y} w={cw} />
          </div>
        </>
      )}
      <Img
        src={staticFile(`f2/png/pebbles-f2-${era}-hand.png`)}
        style={{
          position: "absolute",
          left: RING_AT[0] - RING_IN_IMAGE[0] * HAND_SCALE,
          top: RING_AT[1] - RING_IN_IMAGE[1] * HAND_SCALE + lift,
          width: 2048 * HAND_SCALE,
          height: 2048 * HAND_SCALE,
        }}
      />
    </>
  );
};

// One card: an irregular scissor-cut window, the scene scaled into it.
const CARD: Poly = [
  [85, 366], // the top clears the caption, on the most tilted card too
  [1006, 334],
  [1024, 880],
  [994, 1702],
  [112, 1736],
  [62, 1010],
];
const SCENE_SCALE = 0.9;
const CARD_C: [number, number] = [543, 997];
// Each card's resting offset and tilt, so the edges of the cards beneath show.
const REST: Record<Era, { dx: number; dy: number; r: number }> = {
  palace: { dx: -16, dy: -14, r: -2.2 },
  office: { dx: 18, dy: -8, r: 1.7 },
  show: { dx: -12, dy: 12, r: -1.1 },
  court: { dx: 4, dy: 4, r: 0.8 },
};
const pts = (p: Poly) => p.map((q) => q.join(",")).join(" ");
const clip = (p: Poly) => `polygon(${p.map(([x, y]) => `${x}px ${y}px`).join(",")})`;
const outer = (p: Poly, d: number) => {
  const cx = p.reduce((a, q) => a + q[0], 0) / p.length;
  const cy = p.reduce((a, q) => a + q[1], 0) / p.length;
  return pts(p.map(([x, y]) => [x + ((x - cx) / Math.hypot(x - cx, y - cy)) * d, y + ((y - cy) / Math.hypot(x - cx, y - cy)) * d]));
};

const ERA_S = 0.2; // each era on screen
const LAND_S = 0.07; // a card's drop onto the pile

export const EraBurst: React.FC<{ stack?: boolean }> = ({ stack = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shown = ERAS.filter((_, i) => t >= i * ERA_S);
  const cards = stack ? shown : shown.slice(-1);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {cards.map((era) => {
        const i = ERAS.indexOf(era);
        const k = interpolate(t - i * ERA_S, [0, LAND_S], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
        const rest = REST[era];
        const s = interpolate(k, [0, 1], [1.14, 1]); // with the 95 px down, the card lands from its top edge, under the caption
        const style: React.CSSProperties = {
          position: "absolute",
          inset: 0,
          transformOrigin: `${CARD_C[0]}px ${CARD_C[1]}px`,
          transform: `translate(${rest.dx}px, ${rest.dy + (1 - k) * 95}px) rotate(${rest.r + (1 - k) * 2.5}deg) scale(${s})`,
          opacity: i === 0 ? 1 : interpolate(k, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }), // the first card cuts in: no black frame after SHOT 1
        };
        return (
          <div key={era} style={style}>
            <svg width={1080} height={1920} style={{ position: "absolute" }}>
              <polygon points={pts(CARD)} fill="#000" stroke="#000" strokeWidth={28} />
              <polygon points={outer(CARD, 14)} fill="none" stroke={C.white} strokeWidth={4} />
            </svg>
            <div style={{ position: "absolute", inset: 0, clipPath: clip(CARD) }}>
              <div
                style={{
                  position: "absolute",
                  width: 1080,
                  height: 1920,
                  left: CARD_C[0] - 540,
                  top: CARD_C[1] - 960,
                  transformOrigin: "540px 960px",
                  transform: `scale(${SCENE_SCALE})`,
                }}
              >
                <Scene era={era} t={t} />
              </div>
            </div>
          </div>
        );
      })}
      {/* frame 0's question stays up, in its place, over the burst: 1.8 s to read it */}
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <Caption
          y={56}
          lines={[
            ["BOTH BLACK.", 132],
            ["HOW DOES SHE WIN?", 82],
          ]}
        />
      </svg>
    </AbsoluteFill>
  );
};
