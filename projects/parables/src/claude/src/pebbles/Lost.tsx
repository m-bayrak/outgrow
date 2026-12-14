// SHOT 12 (9.4–9.9 s, 0.5 s at 60 fps): the plan from above, an insert after the turn. "Gone among the others."
// The picture is Codex's concept 12B (references/images/pebbles-shot-12-b-zoom.png, study f12b), extended past
// its own frame by scripts/prep-plate.py (public/f12/plate.png): her open hand over the path, several black
// pebbles alike. A white reticle hops from one black pebble to another, finds nothing, and a "?" pops.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fontFamily } from "./draw";
import { Floating } from "./RulesWink";

// black pebbles in the plate, in the order the reticle tries them
const HOPS: [number, number][] = [
  [569, 1225],
  [924, 1037],
  [424, 1472],
  [787, 1400],
];
const HOP = 0.07; // seconds per hop
const QUERY = { x: 640, y: 1290 }; // the "?" lands between the candidates
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Reticle: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g transform={`translate(${x} ${y})`} opacity={o} fill="none" stroke={C.white} strokeLinecap="round">
    <circle r={r} strokeWidth={6} />
    {[0, 90, 180, 270].map((a) => (
      <line key={a} x1={r - 18} y1={0} x2={r + 26} y2={0} strokeWidth={6} transform={`rotate(${a})`} />
    ))}
    <circle r={5} fill={C.white} stroke="none" />
  </g>
);

export const Lost: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // the reticle: snaps to each candidate in turn, a quick slide between them
  const k = Math.min(HOPS.length - 1, Math.floor(t / HOP));
  const into = Math.min(1, (t - k * HOP) / 0.035);
  const prev = HOPS[Math.max(0, k - 1)];
  const cur = HOPS[k];
  const e = k === 0 ? 1 : Easing.out(Easing.cubic)(into);
  const rx = prev[0] + (cur[0] - prev[0]) * e;
  const ry = prev[1] + (cur[1] - prev[1]) * e;
  const snap = 1 + 0.35 * Math.exp(-(t - k * HOP) * 40);
  const searchEnd = HOPS.length * HOP;
  // then it gives up: it widens over the whole patch and fades, the "?" pops in its place
  const give = interpolate(t, [searchEnd, searchEnd + 0.12], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const x = rx + (QUERY.x - rx) * give;
  const y = ry + (QUERY.y - ry) * give;
  const r = (86 + 230 * give) * snap;
  const ro = interpolate(t, [0, 0.03, searchEnd + 0.06, searchEnd + 0.16], [0, 1, 1, 0.35], cl);
  const q = interpolate(t, [searchEnd + 0.04, searchEnd + 0.14], [0, 1], { ...cl, easing: Easing.out(Easing.back(2.2)) });
  // camera: a jolt on the cut and a slow push into the patch
  const jolt = 1 + 0.04 * Math.exp(-t * 18);
  const push = interpolate(t, [0, 0.5], [1, 1.06], cl);
  const cam: React.CSSProperties = { position: "absolute", inset: 0, transform: `scale(${jolt * push})`, transformOrigin: `${QUERY.x}px ${QUERY.y}px` };
  const scene = (
    <div style={cam}>
      <Img src={staticFile("f12/plate.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <Reticle x={x} y={y} r={r} o={ro} />
        {q > 0 && (
          <g transform={`translate(${QUERY.x} ${QUERY.y}) scale(${q})`}>
            <text x={0} y={70} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={240} fill={C.white} stroke={C.ink} strokeWidth={10} paintOrder="stroke">
              ?
            </text>
          </g>
        )}
      </svg>
    </div>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 5} scene={scene} />
    </AbsoluteFill>
  );
};
