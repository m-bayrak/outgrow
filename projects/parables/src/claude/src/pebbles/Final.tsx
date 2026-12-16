// SHOT 19 (4.4 s at 60 fps, from 23.1 s of the film; timed to the voice): the final words.
// "He fixed the game." — SHOT 16's pair of islands again, now as the king set it up: a black pebble in each.
// "She changed the question." — the soul strikes the right island on "changed" (Pair.tsx's strike, shifted in time): its
// pebble flashes and becomes the white outline; then the soul flies down and comes to rest as the full stop.
// `ground`: "red" (the red dimension) or "black".

import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { fontFamily } from "./draw";
import { L, LINE_W, LINES, ORANGE, OUTLINE, PEB_IMG, PEB_W, R, RED, STRIKE, type Vec, WHITE, clamp, f1, orangeRuns, outCubic, path, shape, soulPos, sparks } from "./Pair";

export const FINAL_FRAMES = 264;
const SHE = 1.37; // s, "She"
const HIT = 2.0; // the strike, "changed"
const ASK = 2.35; // "the question"
const STOP = 2.9; // the soul lands as the full stop
const S = 0.86; // the pair on the canvas
const C0: Vec = { x: 540, y: 520 };
const toCanvas = (p: Vec): Vec => ({ x: C0.x + (p.x - 540) * S, y: C0.y + (p.y - 1150) * S });

const SIZE = 150;
const LEAD = SIZE * 1.02;
const TOP = 1030;
const base = (i: number) => TOP + i * LEAD;
const DOT: Vec = { x: 928, y: base(3) - 15 };

const Pebble: React.FC<{ c: Vec; s: number; rim: boolean }> = ({ c, s, rim }) => {
  const [x0, y0, x1, y1] = PEB_IMG.box;
  const k = (PEB_W / (x1 - x0)) * S * s;
  return (
    <Img
      src={staticFile(PEB_IMG.file)}
      style={{
        position: "absolute",
        width: PEB_IMG.size * k,
        height: PEB_IMG.size * k,
        left: c.x - ((x0 + x1) / 2) * k,
        top: c.y - ((y0 + y1) / 2) * k,
        transformOrigin: `${((x0 + x1) / 2) * k}px ${((y0 + y1) / 2) * k}px`,
        transform: "rotate(-10deg)",
        filter: rim ? "drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 1.5px #fff)" : undefined,
      }}
    />
  );
};

export const Final: React.FC<{ ground?: "red" | "black" }> = ({ ground = "red" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const tp = t - HIT + STRIKE; // Pair's clock
  const d = t - HIT;
  const lines = LINES.map((l) => {
    const pts = shape(l, tp);
    return { d: path(pts), runs: orangeRuns(pts) };
  });
  const draw = outCubic((d - 0.1) / 0.35);
  // the two black pebbles tap down one after the other; the right one is struck out
  const tap = (s: number) => 1 + 0.35 * (1 - outCubic((t - s) / 0.16));
  const gone = 1 - outCubic(d / 0.14);
  // the soul: in with the strike, then down to the end of the line
  const leave = HIT + 0.32;
  const go = clamp((t - leave) / (STOP - leave));
  const e = go * go * (3 - 2 * go);
  const from = toCanvas(soulPos(leave - HIT + STRIKE));
  const struck = toCanvas(soulPos(tp));
  const soul: Vec = t < leave ? struck : { x: from.x + (DOT.x - from.x) * e + 70 * Math.sin(Math.PI * e), y: from.y + (DOT.y - from.y) * e * e };
  const soulOn = t > HIT - 0.22;
  const rest = outCubic((t - STOP) / 0.2);
  const land = t > STOP ? Math.exp(-(t - STOP) * 9) * Math.cos((t - STOP) * 26) : 0;
  // camera: a jolt on the cut, a shake on the strike, then a slow push that never stops
  const jolt = 1 + 0.03 * Math.exp(-t * 14);
  const push = 1 + 0.022 * clamp(t / 4.4);
  const sh = d > 0 ? 9 * Math.exp(-d / 0.06) : 0;
  const cam = `translate(${f1(sh * Math.sin(t * 190))}px, ${f1(sh * Math.cos(t * 150))}px) scale(${(jolt * push).toFixed(5)})`;
  const pair = `translate(${C0.x} ${C0.y}) scale(${S}) translate(-540 -1150)`;
  const burst = 1 + 0.14 * Math.exp(-Math.max(0, d) * 14);
  const word = (i: number, children: React.ReactNode) => (
    <text x={60} y={base(i)} fontFamily={fontFamily} fontWeight={800} fontSize={SIZE} letterSpacing={-SIZE * 0.03} fill={WHITE}>
      {children}
    </text>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: ground === "red" ? RED : "#000" }}>
      <div style={{ position: "absolute", inset: 0, transformOrigin: "540px 960px", transform: cam }}>
        <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
          <defs>
            <filter id="soft19" filterUnits="userSpaceOnUse" x={-200} y={-200} width={1480} height={2320}>
              <feGaussianBlur stdDeviation="3" />
            </filter>
            <radialGradient id="halo19">
              <stop offset={0} stopColor={ORANGE} stopOpacity={0.8} />
              <stop offset={1} stopColor={ORANGE} stopOpacity={0} />
            </radialGradient>
          </defs>
          <g transform={pair} fill="none" strokeLinejoin="round" strokeLinecap="round">
            <g stroke={WHITE} strokeWidth={LINE_W}>
              {lines.map((l, i) => (
                <path key={i} d={l.d} />
              ))}
            </g>
            {lines.map((l, i) => l.runs.map((r, j) => <path key={`h${i}-${j}`} d={r.d} stroke={ORANGE} strokeWidth={LINE_W * 4} opacity={r.level * 0.4} filter="url(#soft19)" />))}
            {lines.map((l, i) => l.runs.map((r, j) => <path key={`o${i}-${j}`} d={r.d} stroke={ORANGE} strokeWidth={LINE_W * 1.15} opacity={r.level} />))}
            {draw > 0 && (
              <>
                <path d={OUTLINE} stroke={ORANGE} strokeWidth={LINE_W * 5} opacity={0.35 * draw * (1 - outCubic((d - 0.5) / 0.8))} filter="url(#soft19)" />
                <path d={OUTLINE} stroke={WHITE} strokeWidth={LINE_W * 2} pathLength={1} strokeDasharray={`${draw} 1`} />
              </>
            )}
            {sparks(tp).map((s, k) => (
              <line key={k} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={ORANGE} strokeWidth={4} opacity={s.o} />
            ))}
          </g>
        </svg>
        <Pebble c={toCanvas(L)} s={tap(0)} rim={ground === "black"} />
        {gone > 0 && t > 0.1 && <Pebble c={toCanvas(R)} s={tap(0.12) * (d > 0 ? gone : 1)} rim={ground === "black"} />}
        <svg width={1080} height={1920} style={{ position: "absolute", overflow: "visible" }}>
          {word(0, "He fixed")}
          {word(1, "the game.")}
          {t >= SHE && word(2, "She")}
          {d >= 0 && (
            <g transform={`translate(${60 + SIZE * 1.93} ${base(2)}) scale(${burst.toFixed(4)})`}>
              <text fontFamily={fontFamily} fontWeight={800} fontSize={SIZE} letterSpacing={-SIZE * 0.03} fill={ORANGE}>
                changed
              </text>
            </g>
          )}
          {t >= ASK && word(3, "the question")}
          {soulOn && (
            <g transform={`translate(${f1(soul.x)} ${f1(soul.y)})`}>
              <circle r={70 * (1 - 0.35 * rest)} fill="url(#halo19)" opacity={1 - 0.45 * rest} />
              <ellipse rx={15 + 1.5 * rest + 5 * land} ry={15 + 1.5 * rest - 5 * land} fill={ORANGE} />
              <circle r={6 * (1 - rest)} fill="#ffd2a8" />
            </g>
          )}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
