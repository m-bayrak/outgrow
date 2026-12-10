// SVG drawing primitives for Plato's Cave. Everything arrives in screen space,
// so stroke widths stay constant whatever the camera does.

import { loadFont } from "@remotion/google-fonts/InterTight";
import React from "react";
import { type Vec, TAU, clamp } from "../math";
import type { Spark } from "./geom";

export const { fontFamily, waitUntilDone } = loadFont("normal", {
  weights: ["800"],
  subsets: ["latin"],
});

export const ORANGE = "#ff6a00";
export const STROKE = 2.4;
export const lineProps = {
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** SVG path through points; a step longer than `gap` lifts the pen (a line passing under a shadow). */
export const d = (p: Vec[], close = false, gap = Infinity) =>
  p
    .map((q, i) => {
      const jump = i > 0 && Math.hypot(q.x - p[i - 1].x, q.y - p[i - 1].y) > gap;
      return `${i && !jump ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
    })
    .join("") + (close ? "Z" : "");

/** White → orange. */
export const tint = (h: number) => {
  const k = clamp(h);
  return `rgb(255 ${Math.round(255 - 149 * k)} ${Math.round(255 - 255 * k)})`;
};

export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="glow">
      <stop offset="0" stopColor={ORANGE} stopOpacity={0.85} />
      <stop offset="0.3" stopColor={ORANGE} stopOpacity={0.32} />
      <stop offset="1" stopColor={ORANGE} stopOpacity={0} />
    </radialGradient>
    <radialGradient id="core">
      <stop offset="0" stopColor="#fff4e0" />
      <stop offset="0.45" stopColor="#ffb070" />
      <stop offset="1" stopColor={ORANGE} />
    </radialGradient>
    <filter id="halo" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation={5} />
    </filter>
  </defs>
);

/** A line split into runs of equal quantised heat; hot runs get a soft halo. */
export const Lit: React.FC<{
  pts: Vec[];
  heat?: number[];
  width?: number;
  opacity?: number;
  dash?: string;
  gap?: number;
}> = ({ pts, heat, width = STROKE, opacity = 1, dash, gap = Infinity }) => {
  if (!heat || heat.every((h) => h < 0.06))
    return (
      <path d={d(pts, false, gap)} stroke="#fff" strokeWidth={width} strokeOpacity={opacity} strokeDasharray={dash} {...lineProps} />
    );
  const runs: { from: number; to: number; level: number }[] = [];
  for (let i = 1; i < pts.length; i++) {
    const level = Math.round(clamp((heat[i - 1] + heat[i]) / 2) * 8);
    const last = runs[runs.length - 1];
    if (last && last.level === level) last.to = i;
    else runs.push({ from: i - 1, to: i, level });
  }
  return (
    <>
      {runs.map((r, k) => {
        const seg = d(pts.slice(r.from, r.to + 1), false, gap);
        const c = tint(r.level / 8);
        return (
          <React.Fragment key={k}>
            {r.level >= 4 ? (
              <path d={seg} stroke={ORANGE} strokeWidth={width * 3.2} strokeOpacity={0.35 * opacity} filter="url(#halo)" {...lineProps} />
            ) : null}
            <path d={seg} stroke={c} strokeWidth={width * (1 + 0.15 * (r.level / 8))} strokeOpacity={opacity} strokeDasharray={dash} {...lineProps} />
          </React.Fragment>
        );
      })}
    </>
  );
};

/**
 * The soul: glowing body stretched along its velocity, a tail through its own
 * recent positions (newest first), optional gathering rays.
 */
export const Soul: React.FC<{
  p: Vec;
  r: number;
  vel?: Vec;
  tail?: Vec[];
  charge?: number;
  t: number;
  glow?: number;
}> = ({ p, r, vel = { x: 0, y: 0 }, tail = [], charge = 0, t, glow = 1 }) => {
  const sp = Math.hypot(vel.x, vel.y) / Math.max(1, r / 30);
  const stretch = 1 + Math.min(0.45, sp / 2400);
  const ang = (Math.atan2(vel.y, vel.x) * 180) / Math.PI;
  const pulse = 1 + 0.08 * Math.sin(TAU * 1.6 * t) + 0.2 * charge;
  const R = r * pulse;
  // Tail: a tapering polygon through past positions.
  let tailPath: string | null = null;
  if (tail.length > 2) {
    const left: Vec[] = [];
    const right: Vec[] = [];
    const pts = [p, ...tail];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const l = Math.hypot(dx, dy) || 1;
      const w = R * 0.55 * Math.pow(1 - i / pts.length, 1.4);
      left.push({ x: pts[i].x - (dy / l) * w, y: pts[i].y + (dx / l) * w });
      right.push({ x: pts[i].x + (dy / l) * w, y: pts[i].y - (dx / l) * w });
    }
    tailPath = d([...left, ...right.reverse()], true);
  }
  return (
    <g>
      <circle cx={p.x} cy={p.y} r={R * 6 * glow} fill="url(#glow)" />
      {tailPath ? <path d={tailPath} fill={ORANGE} fillOpacity={0.75} /> : null}
      {charge > 0.02
        ? Array.from({ length: 9 }, (_, k) => {
            const a = (k / 9) * TAU + 0.3 * Math.sin(t * 23 + k * 1.7);
            const l = R * (1 + 1.8 * charge * (0.6 + 0.4 * Math.sin(t * 31 + k)));
            const r0 = R * 1.6;
            return (
              <path
                key={k}
                d={`M${p.x + Math.cos(a) * r0} ${p.y + Math.sin(a) * r0}L${p.x + Math.cos(a) * (r0 + l)} ${p.y + Math.sin(a) * (r0 + l)}`}
                stroke={ORANGE}
                strokeWidth={1.6}
                strokeOpacity={charge}
                {...lineProps}
              />
            );
          })
        : null}
      <ellipse
        cx={p.x}
        cy={p.y}
        rx={R * stretch}
        ry={R / Math.sqrt(stretch)}
        fill="url(#core)"
        transform={`rotate(${ang} ${p.x} ${p.y})`}
      />
    </g>
  );
};

export const Sparks: React.FC<{ sparks: Spark[]; width?: number }> = ({ sparks, width = 3 }) => (
  <>
    {sparks.map((s, k) =>
      s.alpha <= 0 ? null : (
        <path
          key={k}
          d={`M${s.a.x.toFixed(1)} ${s.a.y.toFixed(1)}L${s.b.x.toFixed(1)} ${s.b.y.toFixed(1)}`}
          stroke={tint(s.heat)}
          strokeWidth={width}
          strokeOpacity={s.alpha}
          {...lineProps}
        />
      ),
    )}
  </>
);

/** Big hook / final type. */
export const Word: React.FC<{
  x: number;
  y: number;
  size: number;
  children: React.ReactNode;
  fill?: string;
  opacity?: number;
  transform?: string;
}> = ({ x, y, size, children, fill = "#fff", opacity = 1, transform }) => (
  <text
    x={x}
    y={y}
    fill={fill}
    fontFamily={fontFamily}
    fontWeight={800}
    fontSize={size}
    letterSpacing="-0.025em"
    opacity={opacity}
    transform={transform}
  >
    {children}
  </text>
);

/** Small instrument label (dimensions, reticle). */
export const Label: React.FC<{ x: number; y: number; size?: number; children: React.ReactNode; fill?: string; anchor?: "start" | "middle" | "end" }> = ({
  x,
  y,
  size = 34,
  children,
  fill = "#fff",
  anchor = "start",
}) => (
  <text x={x} y={y} fill={fill} fontFamily={fontFamily} fontWeight={800} fontSize={size} textAnchor={anchor}>
    {children}
  </text>
);
