// Flat, slightly off-register shapes for the earthly world of the pebbles parable
// (direction F, "elongated editorial"). Every piece is drawn in its own local
// coordinates and placed with a transform, so shots can restage them freely.

import { loadFont } from "@remotion/google-fonts/InterTight";
import React from "react";

export const { fontFamily, waitUntilDone } = loadFont("normal", {
  weights: ["800"],
  subsets: ["latin"],
});

export const C = {
  orange: "#ff6a00",
  orangeShade: "#d65200",
  crimson: "#c8102e",
  crimsonShade: "#93091f",
  lemon: "#f2c230",
  lemonShade: "#cf9a17",
  teal: "#0f5b5c",
  tealShade: "#0b4647",
  sand: "#e9c98f",
  sandShade: "#cfa968",
  cream: "#f6ead2",
  plum: "#4a1f3d",
  plumShade: "#33122a",
  plumRim: "#9b4a7a",
  ink: "#1a1020",
  hair: "#2b1622",
  skin: "#f4c7a1",
  skinShade: "#df9f78",
  pebble: "#111111",
  white: "#ffffff",
};

const INK = 4;
const ink = {
  fill: "none",
  stroke: C.ink,
  strokeWidth: INK,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type Place = { x: number; y: number; s?: number; r?: number; flip?: boolean };
const T = ({ x, y, s = 1, r = 0, flip }: Place) =>
  `translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`;

/** A smooth river pebble: matte black with one small highlight. */
export const Pebble: React.FC<Place & { white?: boolean }> = ({ white, ...p }) => (
  <g transform={T(p)}>
    <ellipse cx={0} cy={0} rx={30} ry={21} fill={white ? "#f4f1ea" : C.pebble} />
    {white ? (
      <ellipse cx={4} cy={8} rx={22} ry={8} fill="#ddd6c8" />
    ) : (
      <ellipse cx={-9} cy={-8} rx={10} ry={3.5} fill={C.white} transform="rotate(-12 -9 -8)" />
    )}
  </g>
);

/** Two short speed marks above a falling object. */
export const FallMarks: React.FC<Place> = (p) => (
  <g transform={T(p)} stroke={C.ink} strokeWidth={5} strokeLinecap="round">
    <line x1={-8} y1={-70} x2={-8} y2={-38} />
    <line x1={8} y1={-80} x2={8} y2={-44} />
  </g>
);

/** The velvet drawstring bag; origin at the centre of its open mouth. */
export const Bag: React.FC<Place & { inside?: boolean }> = ({ inside = true, ...p }) => (
  <g transform={T(p)}>
    {/* cords and tassels behind the body */}
    <path d="M -95 40 C -170 90 -175 190 -150 250" {...ink} stroke={C.plumRim} strokeWidth={6} />
    <path d="M 95 40 C 170 90 178 180 158 240" {...ink} stroke={C.plumRim} strokeWidth={6} />
    <path d="M -163 245 L -137 245 L -128 300 L -172 300 Z" fill={C.plumShade} />
    <path d="M 145 236 L 171 236 L 180 292 L 136 292 Z" fill={C.plumShade} />
    {/* body */}
    <path d="M -100 30 C -210 110 -215 270 -110 300 L 110 300 C 215 270 210 110 100 30 Z" fill={C.plum} />
    <path d="M 40 40 C 120 90 150 200 110 300 L 150 285 C 205 240 200 110 100 30 Z" fill={C.plumShade} />
    <path d="M -40 70 C -60 150 -55 230 -30 290" {...ink} stroke={C.plumShade} strokeWidth={7} />
    <path d="M 10 60 C 20 150 15 220 30 295" {...ink} stroke={C.plumShade} strokeWidth={6} />
    {/* gathered neck */}
    <path d="M -112 4 L -96 44 L 96 44 L 112 4 Z" fill={C.plumShade} />
    {/* open mouth with a ruffled rim */}
    <ellipse cx={0} cy={0} rx={116} ry={34} fill="#2a0f22" />
    {inside && <Pebble x={18} y={10} s={0.95} r={-6} />}
    <path
      d="M -118 0 C -110 -30 -80 -38 -60 -28 C -40 -44 -10 -44 8 -32 C 30 -46 62 -42 78 -30 C 98 -38 120 -24 118 0"
      {...ink}
      stroke={C.plumRim}
      strokeWidth={8}
    />
    <path d="M -116 4 C -70 40 70 40 116 4" {...ink} stroke={C.plumRim} strokeWidth={8} />
  </g>
);

/** The king's hand seen from above, fingers hanging down: it has just let a pebble go.
 * Origin at the wrist; the fingers point toward local (-1, +1). */
export const KingHand: React.FC<Place> = (p) => {
  const fingers: [number, number, number, number][] = [
    // knuckle x, y, angle (deg from +x), length
    [-112, -40, 122, 205],
    [-128, -6, 117, 228],
    [-134, 30, 112, 214],
    [-126, 64, 106, 176],
  ];
  return (
    <g transform={T(p)}>
      {/* sleeve and cuff */}
      <path d="M 40 -130 L 420 -260 L 420 200 L 40 110 Z" fill={C.crimson} />
      <path d="M 40 60 L 420 160 L 420 200 L 40 110 Z" fill={C.crimsonShade} />
      <path d="M 20 -100 L 70 -120 L 75 120 L 25 100 Z" fill={C.crimsonShade} />
      {/* back of the hand */}
      <path d="M 30 -80 C -30 -96 -100 -78 -140 -46 L -146 78 C -100 100 -30 92 30 76 Z" fill={C.skin} />
      <path d="M -40 70 C -80 92 -120 96 -146 78 L -145 56 C -110 74 -80 74 -40 70 Z" fill={C.skinShade} />
      {fingers.map(([kx, ky, a, len], i) => {
        const r = (a * Math.PI) / 180;
        const mx = kx + Math.cos(r) * len * 0.55 - 14;
        const my = ky + Math.sin(r) * len * 0.55;
        const tx = kx + Math.cos(r) * len;
        const ty = ky + Math.sin(r) * len;
        return (
          <g key={i}>
            <path
              d={`M ${kx} ${ky} Q ${mx} ${my} ${tx} ${ty}`}
              fill="none"
              stroke={C.skin}
              strokeWidth={34 - i * 2}
              strokeLinecap="round"
            />
            <path
              d={`M ${kx + 16} ${ky + 6} Q ${mx + 14} ${my + 4} ${tx + 10} ${ty - 6}`}
              {...ink}
              strokeWidth={3}
              opacity={0.55}
            />
          </g>
        );
      })}
      {/* thumb */}
      <path d="M -20 60 Q -50 120 -92 150" fill="none" stroke={C.skinShade} strokeWidth={34} strokeLinecap="round" />
      {/* the heavy ring on the ring finger */}
      <g transform="translate(-176 92) rotate(22)">
        <rect x={-36} y={-26} width={72} height={52} rx={14} fill={C.lemon} />
        <rect x={-36} y={8} width={72} height={18} rx={9} fill={C.lemonShade} />
        <rect x={-22} y={-16} width={10} height={20} rx={5} fill={C.cream} />
        <rect x={-6} y={-16} width={10} height={20} rx={5} fill={C.cream} />
      </g>
    </g>
  );
};

/** The king's small, smug head with the oversized crown; origin at the face centre. */
export const KingHead: React.FC<Place & { crown?: boolean }> = ({ crown = true, ...p }) => (
  <g transform={T(p)}>
    <path d="M -10 80 L 40 80 L 50 150 L -20 150 Z" fill={C.skinShade} />
    <path d="M -58 -72 L 58 -78 C 74 -20 70 42 42 86 L 4 108 C -34 98 -62 52 -64 0 Z" fill={C.skin} />
    <path d="M 58 -78 C 74 -20 70 42 42 86 L 4 108 L 30 60 C 46 20 48 -30 40 -76 Z" fill={C.skinShade} />
    {/* brows, narrowed eyes looking down-left at the girl, nose, smirk */}
    <path d="M -46 -30 L -10 -20" {...ink} strokeWidth={7} />
    <path d="M 14 -22 L 50 -36" {...ink} strokeWidth={7} />
    <path d="M -42 -6 Q -28 -12 -12 -4" {...ink} />
    <circle cx={-34} cy={-3} r={5.5} fill={C.ink} />
    <path d="M 16 -6 Q 32 -14 46 -8" {...ink} />
    <circle cx={22} cy={-4} r={5.5} fill={C.ink} />
    <path d="M 4 -8 L -10 30 L 6 34" {...ink} />
    <path d="M -30 56 Q 4 76 44 42" {...ink} strokeWidth={5} />
    <path d="M 36 48 L 46 38" {...ink} strokeWidth={5} />
    {crown && (
      <g>
        <path d="M -82 -60 L -112 -290 L -34 -140 L 4 -340 L 42 -140 L 132 -280 L 86 -60 Z" fill={C.lemon} />
        <path d="M 4 -340 L 42 -140 L 132 -280 L 86 -60 L 30 -60 Z" fill={C.lemonShade} opacity={0.55} />
        <path d="M -86 -92 L 90 -92 L 86 -56 L -82 -56 Z" fill={C.lemonShade} />
      </g>
    )}
  </g>
);

/** The king's huge sloping pear body (cloak), as a backdrop shape; origin at the neck. */
export const KingBody: React.FC<Place> = (p) => (
  <g transform={T(p)}>
    <path d="M -40 0 C -260 40 -560 500 -620 1300 L 700 1300 C 640 600 420 60 60 0 Z" fill={C.crimson} />
    <path d="M -40 0 C -260 40 -560 500 -620 1300 L -420 1300 C -380 700 -220 200 -40 0 Z" fill={C.crimsonShade} />
  </g>
);

/** The girl, head and shoulders in three-quarter view facing right; origin at the face centre.
 * `look` moves her pupils: [dx, dy] in −1…1. */
export const Girl: React.FC<Place & { look?: [number, number] }> = ({ look = [0.6, 0.7], ...p }) => {
  const [lx, ly] = look;
  const braid = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    return { x: -20 + 70 * t + (i % 2 ? 13 : -13), y: 150 + 520 * t, r: 34 - 10 * t };
  });
  return (
    <g transform={T(p)}>
      {/* shoulders and dress */}
      <path d="M -6 150 C -140 170 -290 240 -320 460 L -340 900 L 360 900 L 330 420 C 300 250 150 165 50 150 Z" fill={C.orange} />
      <path d="M 50 150 C 150 165 300 250 330 420 L 360 900 L 250 900 L 230 450 C 210 300 140 200 50 150 Z" fill={C.orangeShade} />
      {/* hair mass behind */}
      <path d="M -100 -30 C -120 -160 40 -190 96 -100 C 112 -60 100 -10 80 10 L -50 140 C -100 100 -110 40 -100 -30 Z" fill={C.hair} />
      {/* neck */}
      <path d="M -26 80 L 40 80 L 44 175 L -20 175 Z" fill={C.skinShade} />
      {/* face, profile edge on the right with a pointed nose */}
      <path d="M -58 -92 C 0 -130 84 -108 92 -46 L 100 6 L 118 30 L 98 40 C 98 74 80 106 44 120 C 2 132 -40 104 -60 62 Z" fill={C.skin} />
      <path d="M -60 62 C -40 104 2 132 44 120 L 20 112 C -10 108 -40 90 -60 40 Z" fill={C.skinShade} />
      {/* fringe */}
      <path d="M -74 -54 C -48 -136 66 -138 96 -70 C 44 -102 -8 -92 -44 -30 Z" fill={C.hair} />
      {/* brow set, eye narrowed toward the pebble */}
      <path d="M 22 -44 L 84 -26" {...ink} strokeWidth={7} />
      <path d="M 30 -6 Q 54 -22 82 -4 Q 56 12 30 -6 Z" fill={C.cream} />
      <circle cx={58 + 14 * lx} cy={-5 + 6 * ly} r={8} fill={C.ink} />
      <path d="M 28 -6 Q 54 -24 84 -4" {...ink} strokeWidth={5} />
      {/* mouth: closed, composed */}
      <path d="M 56 80 L 80 76" {...ink} strokeWidth={4} />
      {/* braid over the front shoulder */}
      {braid.map((b, i) => (
        <ellipse key={i} cx={b.x} cy={b.y} rx={b.r} ry={b.r * 1.25} fill={C.hair} transform={`rotate(${i % 2 ? 24 : -24} ${b.x} ${b.y})`} />
      ))}
      {braid.map((b, i) => (
        <path key={`l${i}`} d={`M ${b.x - b.r * 0.6} ${b.y - 4} Q ${b.x} ${b.y + 10} ${b.x + b.r * 0.6} ${b.y - 4}`} fill="none" stroke="#45273a" strokeWidth={3} />
      ))}
    </g>
  );
};

/** Palace back wall: teal arch openings in a cream wall, sand stairs at the right. */
export const PalaceWall: React.FC<{ y0?: number }> = ({ y0 = 0 }) => (
  <g transform={`translate(0 ${y0})`}>
    <rect x={0} y={0} width={1080} height={1920} fill={C.cream} />
    <path d="M 70 1400 L 70 620 A 170 170 0 0 1 410 620 L 410 1400 Z" fill={C.teal} />
    <path d="M 660 1400 L 660 620 A 170 170 0 0 1 1000 620 L 1000 1400 Z" fill={C.teal} />
    <path d="M 70 620 A 170 170 0 0 1 240 450 L 240 480 A 140 140 0 0 0 100 620 Z" fill={C.tealShade} />
    <rect x={470} y={520} width={130} height={880} fill={C.sand} />
    <rect x={450} y={500} width={170} height={40} fill={C.sandShade} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={760 + i * 50} y={1180 - i * 60} width={400} height={60} fill={i % 2 ? C.sand : C.sandShade} />
    ))}
    <rect x={0} y={1400} width={1080} height={600} fill={C.sand} />
  </g>
);

export type Poly = [number, number][];

/** A floating, cut-paper frame: the scene is clipped to an irregular polygon,
 * a thin white contour runs just outside its edge. */
export const FloatingFrame: React.FC<{ id: string; poly: Poly; children: React.ReactNode; over?: React.ReactNode }> = ({
  id,
  poly,
  children,
  over,
}) => {
  const cx = poly.reduce((a, q) => a + q[0], 0) / poly.length;
  const cy = poly.reduce((a, q) => a + q[1], 0) / poly.length;
  const pts = poly.map((q) => q.join(",")).join(" ");
  const outer = poly
    .map(([x, y]) => {
      const dx = x - cx;
      const dy = y - cy;
      const l = Math.hypot(dx, dy);
      return `${x + (dx / l) * 14},${y + (dy / l) * 14}`;
    })
    .join(" ");
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <polygon points={pts} />
        </clipPath>
      </defs>
      <polygon points={outer} fill="none" stroke={C.white} strokeWidth={4} strokeLinejoin="miter" />
      <g clipPath={`url(#${id})`}>{children}</g>
      {over}
    </g>
  );
};

/** Caption on the black above the frame: a large first line, a smaller second. */
export const Caption: React.FC<{ lines: [string, number][]; x?: number; y: number }> = ({ lines, x = 64, y }) => {
  let yy = y;
  return (
    <g>
      {lines.map(([t, size], i) => {
        yy += i === 0 ? size * 0.78 : size * 1.05;
        return (
          <text key={i} x={x} y={yy} fill={C.white} fontFamily={fontFamily} fontWeight={800} fontSize={size} letterSpacing={-size * 0.025}>
            {t}
          </text>
        );
      })}
    </g>
  );
};
