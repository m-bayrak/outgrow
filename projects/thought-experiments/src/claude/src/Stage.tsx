import { loadFont } from "@remotion/google-fonts/InterTight";
import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Html5Audio, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { type Vec, TAU, clamp, lerp } from "./math";
import { type Scene, FPS, scene } from "./scene";
import { hullOutline, shipLines } from "./ship";

const { fontFamily, waitUntilDone } = loadFont("normal", {
  weights: ["800"],
  subsets: ["latin"],
});

const ORANGE = "#ff6a00";
const STROKE = 2.4;
const line = {
  fill: "none",
  strokeWidth: STROKE,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const path = (p: Vec[]) =>
  p.map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join("");

/** White → orange. */
const tint = (h: number) => {
  const k = clamp(h);
  return `rgb(255 ${Math.round(255 - 149 * k)} ${Math.round(255 - 255 * k)})`;
};

/** A line split into runs of equal quantised heat, each drawn in its tint. */
const Lit: React.FC<{ pts: Vec[]; heat: number[]; width?: number }> = ({
  pts,
  heat,
  width = STROKE,
}) => {
  const runs: { from: number; to: number; level: number }[] = [];
  for (let i = 1; i < pts.length; i++) {
    const level = Math.round(clamp((heat[i - 1] + heat[i]) / 2) * 8);
    const last = runs[runs.length - 1];
    if (last && last.level === level) last.to = i;
    else runs.push({ from: i - 1, to: i, level });
  }
  return (
    <>
      {runs.map((r, k) => (
        <path key={k} d={path(pts.slice(r.from, r.to + 1))} stroke={tint(r.level / 8)} {...line} strokeWidth={width} />
      ))}
    </>
  );
};

const Sea: React.FC<{ t: number }> = ({ t }) => (
  <>
    {Array.from({ length: 10 }, (_, i) => {
      const pts = Array.from({ length: 80 }, (_, j) => {
        const x = -40 + j * 15;
        const y =
          1228 +
          i * 13 +
          (5 - i * 0.3) * Math.sin(x / 150 - t * 1.6 + i * 0.5) +
          2 * Math.sin(x / 61 + t * 2.3 + i);
        return { x, y };
      });
      return <path key={i} d={path(pts)} stroke="#fff" {...line} />;
    })}
  </>
);

const Soul: React.FC<{ s: Scene }> = ({ s }) => {
  const { p, r, alpha, charge } = s.soul;
  return (
    <g opacity={alpha}>
      <circle cx={p.x} cy={p.y} r={r * 5} fill="url(#glow)" />
      {charge > 0.02
        ? Array.from({ length: 9 }, (_, k) => {
            const a = (k / 9) * TAU + 0.3 * Math.sin(s.t * 23 + k * 1.7);
            const len = r * (1 + 1.8 * charge * (0.6 + 0.4 * Math.sin(s.t * 31 + k)));
            const r0 = r * 1.6;
            return (
              <path
                key={k}
                d={`M${p.x + Math.cos(a) * r0} ${p.y + Math.sin(a) * r0}L${p.x + Math.cos(a) * (r0 + len)} ${p.y + Math.sin(a) * (r0 + len)}`}
                stroke={ORANGE}
                {...line}
                strokeWidth={1.4}
                strokeOpacity={charge}
              />
            );
          })
        : null}
      <circle cx={p.x} cy={p.y} r={r} fill={ORANGE} />
    </g>
  );
};

const Hook: React.FC<{ s: Scene }> = ({ s }) => {
  const rows = [
    { text: "SHIP OF THESEUS", size: 116, y: 268 },
    { text: "Replace every plank.", size: 64, y: 366 },
    { text: "Is it still the same ship?", size: 64, y: 440 },
  ];
  return (
    <>
      {rows.map((r, k) => {
        const f = s.hook[k];
        if (f >= 1) return null;
        const dy = s.hookShake * (1 - k * 0.2) - f * f * 420;
        return (
          <text
            key={k}
            x={72}
            y={r.y + dy}
            fill="#fff"
            fontFamily={fontFamily}
            fontWeight={800}
            fontSize={r.size}
            letterSpacing="-0.02em"
            opacity={1 - f}
            transform={f > 0 ? `rotate(${-6 * f} 72 ${r.y})` : undefined}
          >
            {r.text}
          </text>
        );
      })}
    </>
  );
};

const Words: React.FC<{ s: Scene }> = ({ s }) => {
  const rows = [
    { y: 1250, a: s.words[0], parts: [["Every plank ", "#fff"], ["changed.", ORANGE]] },
    { y: 1362, a: s.words[1], parts: [["The thread didn't.", "#fff"]] },
  ];
  return (
    <>
      {rows.map((r, k) =>
        r.a <= 0 ? null : (
          <text
            key={k}
            x={72}
            y={r.y}
            fontFamily={fontFamily}
            fontWeight={800}
            fontSize={96}
            letterSpacing="-0.02em"
            opacity={r.a}
            transform={`translate(72 ${r.y}) scale(${lerp(0.9, 1, r.a)}) translate(-72 ${-r.y})`}
          >
            {r.parts.map(([w, c], j) => (
              <tspan key={j} fill={c}>
                {w}
              </tspan>
            ))}
          </text>
        ),
      )}
    </>
  );
};

const Stage: React.FC<{ s: Scene }> = ({ s }) => {
  const lines = useMemo(() => shipLines(s.pose), [s.pose]);
  const outline = useMemo(() => hullOutline(s.pose), [s.pose]);
  const { dy, zoom } = s.cam;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <defs>
          <radialGradient id="glow">
            <stop offset="0" stopColor={ORANGE} stopOpacity={0.75} />
            <stop offset="0.35" stopColor={ORANGE} stopOpacity={0.28} />
            <stop offset="1" stopColor={ORANGE} stopOpacity={0} />
          </radialGradient>
          <filter id="halo" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={6} />
          </filter>
        </defs>
        <g transform={`translate(540 ${960 + dy}) scale(${zoom}) translate(-540 -960)`}>
          <Sea t={s.t} />
          <path d={path(outline) + "Z"} fill="#000" />
          {lines.map((l, k) => (
            <Lit
              key={k}
              pts={l.pts}
              heat={l.pts.map((q) => s.heat(l.kind, l.idx, q))}
              width={l.thin ? 1.3 : STROKE}
            />
          ))}
          {s.flare > 0.02 ? (
            <path
              d={path(s.thread)}
              stroke={ORANGE}
              {...line}
              strokeWidth={14}
              strokeOpacity={0.8 * s.flare}
              filter="url(#halo)"
            />
          ) : null}
          <path d={path(s.thread)} stroke={ORANGE} {...line} strokeWidth={3.2 + 2 * s.flare} />
          <Soul s={s} />
        </g>
        <Hook s={s} />
        <Words s={s} />
      </svg>
    </AbsoluteFill>
  );
};

const useFont = () => {
  const [handle] = useState(() => delayRender("Loading Inter Tight"));
  useEffect(() => {
    waitUntilDone().then(() => continueRender(handle));
  }, [handle]);
};

export const Theseus: React.FC = () => {
  useFont();
  const frame = useCurrentFrame();
  const s = useMemo(() => scene(frame / FPS), [frame]);
  return (
    <>
      <Stage s={s} />
      {/* Effects only, synthesized by audio/render.mjs from the same timeline. */}
      <Html5Audio src={staticFile("theseus-sfx.wav")} />
    </>
  );
};
