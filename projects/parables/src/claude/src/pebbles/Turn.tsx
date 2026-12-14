// SHOT 11 (7.8–9.4 s, 1.6 s at 60 fps): THE TURN. "She dropped hers."
// The picture is Codex's clean plate of concept 11A (references/images/pebbles-shot-11-a0-ground-clean.png,
// study f11a), extended past its own frame by scripts/prep-plate.py (public/f11/plate.png), lowered so
// her raised hand clears our frame. Frame 0's pebble falls from under her open hand toward the camera
// and lands on the path with a meteor-sized, comic impact: a flash, a shockwave ring, dust, the
// neighbouring pebbles jumping, the camera shaking. Then it lies there, one dark pebble among many.
// Caption in code: SHE DROPPED HERS., DROPPED in orange.

import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, fontFamily } from "./draw";
import { L, Put } from "./Frame0Layers";
import { Floating } from "./RulesWink";

const PLATE = { s: 0.94, x: 32, y: 95 };
const FROM = { x: 560, y: 650 }; // under her open hand (plate coordinates)
const HIT = { x: 600, y: 1560 }; // the impact point on the path
const T_HIT = 0.6;
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// neighbouring pebbles thrown up by the impact: offset, size, colour, launch speed (seeded, fixed)
const JUMPERS = [
  { dx: -190, w: 70, c: "#8a6a58", vx: -260, vy: -620 },
  { dx: -110, w: 52, c: "#efe3c8", vx: -150, vy: -820 },
  { dx: -40, w: 44, c: "#5a3e36", vx: -60, vy: -940 },
  { dx: 70, w: 58, c: "#c9a98a", vx: 120, vy: -860 },
  { dx: 150, w: 64, c: "#3d2b2b", vx: 230, vy: -700 },
  { dx: 230, w: 48, c: "#efe3c8", vx: 320, vy: -520 },
];

const Impact: React.FC<{ u: number; front?: boolean }> = ({ u, front }) => {
  // u: seconds since the impact
  const flash = Math.exp(-u * 14);
  const ring = Easing.out(Easing.cubic)(Math.min(1, u / 0.45));
  const ringFade = interpolate(u, [0.2, 0.6], [1, 0], cl);
  const dust = Easing.out(Easing.quad)(Math.min(1, u / 0.35));
  const dustFade = interpolate(u, [0.35, 0.8], [1, 0], { ...cl, easing: Easing.in(Easing.quad) });
  if (front)
    return (
      <g>
        {JUMPERS.map((j, i) => {
          const tt = Math.min(u, 0.75);
          const x = HIT.x + j.dx + j.vx * tt;
          const y = HIT.y + 10 + j.vy * tt + 0.5 * 2600 * tt * tt;
          if (y > HIT.y + 60) return null;
          return <ellipse key={i} cx={x} cy={y} rx={j.w / 2} ry={j.w / 3} fill={j.c} stroke={C.ink} strokeWidth={2} transform={`rotate(${tt * 400 * (i % 2 ? 1 : -1)} ${x} ${y})`} />;
        })}
      </g>
    );
  return (
    <g>
      {/* the flash: a cream starburst */}
      {flash > 0.02 && (
        <g transform={`translate(${HIT.x} ${HIT.y}) scale(${0.6 + 0.8 * (1 - flash)})`} opacity={flash}>
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2 + 0.2;
            const r = i % 2 ? 220 : 340;
            return <polygon key={i} points={`${Math.cos(a - 0.12) * 40},${Math.sin(a - 0.12) * 22} ${Math.cos(a) * r},${Math.sin(a) * r * 0.55} ${Math.cos(a + 0.12) * 40},${Math.sin(a + 0.12) * 22}`} fill="#fff4de" />;
          })}
        </g>
      )}
      {/* the shockwave: a flattened ring running out along the path */}
      {ringFade > 0 && (
        <>
          <ellipse cx={HIT.x} cy={HIT.y + 20} rx={60 + 520 * ring} ry={18 + 120 * ring} fill="none" stroke="#fff4de" strokeWidth={10 * ringFade} opacity={ringFade} />
          <ellipse cx={HIT.x} cy={HIT.y + 20} rx={40 + 330 * ring} ry={12 + 76 * ring} fill="none" stroke="#fff4de" strokeWidth={6 * ringFade} opacity={ringFade * 0.8} />
        </>
      )}
      {/* dust: soft cream puffs */}
      {dustFade > 0 &&
        [-1, -0.45, 0.2, 0.8, 1.2].map((k, i) => (
          <circle key={i} cx={HIT.x + k * 170 * dust} cy={HIT.y - 40 - 70 * dust * (1 - Math.abs(k) * 0.4)} r={(40 + 55 * dust) * dustFade} fill={i % 2 ? "#f1dcb4" : "#e6c999"} />
        ))}
    </g>
  );
};

export const Turn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // the fall: from under her hand toward the camera, accelerating, growing with perspective
  const f = interpolate(t, [0.05, T_HIT], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
  const px = FROM.x + (HIT.x - FROM.x) * f;
  const py = FROM.y + (HIT.y - FROM.y) * f;
  const pw = 50 + 110 * f * f;
  const landed = t >= T_HIT;
  const u = t - T_HIT;
  const squash = landed ? 1 + 0.12 * Math.exp(-u * 18) : 1;
  // the camera: a slow push toward the path, a shake at the impact
  const push = interpolate(t, [0, 1.6], [1, 1.08], cl);
  const shake = landed ? Math.exp(-u * 9) * 14 : 0;
  const sx = shake * Math.sin(u * 90);
  const sy = shake * Math.cos(u * 70);
  const cam: React.CSSProperties = { position: "absolute", inset: 0, transform: `translate(${sx}px, ${sy}px) scale(${push})`, transformOrigin: "560px 1300px" };
  const scene = (
    <div style={cam}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${PLATE.x}px, ${PLATE.y}px) scale(${PLATE.s})` }}>
        <Img src={staticFile("f11/plate.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
        {!landed && (
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            {/* motion marks above the falling pebble */}
            {f > 0.15 &&
              [-1, 0, 1].map((k) => (
                <line key={k} x1={px + k * pw * 0.22} y1={py - pw * 0.6} x2={px + k * pw * 0.22} y2={py - pw * (0.6 + 0.9 * f)} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
              ))}
          </svg>
        )}
        {landed && (
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Impact u={u} />
          </svg>
        )}
        <Put kind="png" l={L.pebble} x={px - pw / 2} y={py - (pw * 0.72) / 2 + (landed ? pw * 0.1 : 0)} w={pw} origin={[0.5, 1]} style={{ transform: `rotate(${landed ? 0 : -25 + 30 * f}deg) scale(${squash}, ${1 / squash})` }} />
        {landed && (
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Impact u={u} front />
          </svg>
        )}
      </div>
    </div>
  );
  const size = 132;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Floating t={t + 4.5} scene={scene} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <text x={64} y={56 + size * 0.78} fontFamily={fontFamily} fontWeight={800} fontSize={size} letterSpacing={-size * 0.025} fill={C.white}>
          SHE <tspan fill={C.orange}>DROPPED</tspan>
        </text>
        <text x={64} y={56 + size * 0.78 + size * 1.05} fontFamily={fontFamily} fontWeight={800} fontSize={size} letterSpacing={-size * 0.025} fill={C.white}>
          HERS.
        </text>
      </svg>
    </AbsoluteFill>
  );
};
