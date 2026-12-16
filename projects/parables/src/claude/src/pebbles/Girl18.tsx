// The girl of SHOT 18 B walking out, true to the ground: a planted foot never slides.
// Codex's sheet A2 gives four phases of one step (contact, weight, passing, reach). The skirt and its fold are traced
// from it and flow from phase to phase (girlWalk.ts); the boots follow one path, half a cycle apart; the head, the braid
// and the arms are cut from phase 1 (public/f18/w-*.png). Coordinates: the sheet's pixels, ground at y = 937.

import React from "react";
import { Img, staticFile } from "remotion";
import { ANKLE, BOOT, DRESS, DRESS_SHADE, FOLD, HEEL, PLUM, SKIRT, TOE } from "./girlWalk";

const GROUND = 937;
export const STRIDE = 300; // the ground covered by one step
const D = Math.PI / 180;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const crom = (a: number, b: number, c: number, d: number, t: number) => b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));

type P = [number, number][];
/** The outline at phase k (0..4, cyclic), eased through the four drawn ones. */
const flow = (keys: P[], k: number): P => {
  const i = Math.floor(k);
  const t = k - i;
  const [a, b, c, d] = [-1, 0, 1, 2].map((o) => keys[mod(i + o, 4)]);
  return b.map((_, j) => [crom(a[j][0], b[j][0], c[j][0], d[j][0], t), crom(a[j][1], b[j][1], c[j][1], d[j][1], t)]);
};
const toPath = (p: P) => p.map(([x, y], j) => `${j ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join("") + "Z";

type Foot = { x: number; y: number; r: number };
const rot = (v: { x: number; y: number }, r: number) => ({ x: v.x * Math.cos(r * D) - v.y * Math.sin(r * D), y: v.x * Math.sin(r * D) + v.y * Math.cos(r * D) });
const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.min(1, Math.max(0, t));
/** One foot over its cycle of 8 phases (two steps): on the ground 0 to 4.5, in the air 4.5 to 8. */
const OFF = 4.5;
const planted = (q: number): Foot => {
  const flat = 365 - TOE.x - ((q - 1) * STRIDE) / 4; // where the ankle is over the flat foot
  if (q < 1) {
    // rolls down over the heel
    const r = -24 * (1 - q) * (1 - q * 0.4);
    const h = rot(HEEL, r);
    return { x: flat + HEEL.x - h.x, y: GROUND - h.y, r };
  }
  // the heel comes up over the toe
  const u = Math.max(0, (q - 2.3) / (OFF - 2.3));
  const r = 48 * u * u;
  const h = rot(TOE, r);
  return { x: flat + TOE.x - h.x, y: GROUND - h.y, r };
};
const foot = (q8: number): Foot => {
  const q = mod(q8, 8);
  if (q <= OFF) return planted(q);
  const u = (q - OFF) / (8 - OFF);
  const a = planted(OFF);
  const b = planted(0);
  const e = u * u * (3 - 2 * u);
  const arc = Math.sin(Math.PI * u);
  return { x: lerp(a.x, b.x, 0.45 * u + 0.55 * e), y: lerp(a.y, b.y, e) - 4 * arc - 46 * Math.sin(Math.PI * Math.pow(u, 1.6)), r: lerp(a.r, b.r, e) + 14 * Math.sin(Math.PI * Math.min(1, u * 2.2)) * (1 - u) };
};
const BOOT_D = toPath(BOOT);
const Boot: React.FC<Foot> = ({ x, y, r }) => (
  <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)})`}>
    <path d="M-13 4 L-12 -95 L12 -95 L13 4 Z" fill={ANKLE} transform={`rotate(${(-r * 0.75).toFixed(2)})`} />
    <path d={BOOT_D} fill={PLUM} />
    <path d="M-15 3 L-14 -26 L14 -26 L14 3 Z" fill={PLUM} />
  </g>
);

const Piece: React.FC<{ name: string; o?: string; r?: number }> = ({ name, o = "0 0", r = 0 }) => (
  <Img src={staticFile(`f18/${name}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 450, height: 600, transformOrigin: o, transform: `rotate(${r.toFixed(3)}deg)` }} />
);
const Vector: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={450} height={960} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

/** `k`: phases walked, 4 to a step. */
export const Girl: React.FC<{ k: number }> = ({ k }) => {
  const outline = flow(SKIRT, k);
  const skirt = toPath(outline);
  const [wl] = outline[0];
  const [wr] = outline[outline.length - 1];
  // the fold runs on past the hem, where the skirt's own edge cuts it
  const f = flow(FOLD, k);
  const n = f.length / 2;
  const fold = toPath([...f.slice(0, n), [f[n - 1][0] - 4, f[n - 1][1] + 40], [f[n][0] - 12, f[n][1] + 40], ...f.slice(n)]);
  const s = (Math.PI * k) / 4; // one turn = two steps
  const up = -5 * (1 - Math.cos(2 * s)); // highest as the legs pass
  // the arms, as on the sheet: apart on the contact, by her sides as the legs pass; one leads on every other step
  const close = (1 - Math.cos(2 * s - 0.25)) / 2;
  const lead = Math.sin(s + 0.6);
  const armF = 9 * close + 2.5 * lead;
  const armB = -8 * close + 3 * lead;
  const tuck = Math.max(0, armF) * 0.8; // the shade under the arm hides as it closes
  const braid = 4.5 * Math.sin(2 * s - 1.1) + 1.5 * Math.sin(s);
  const sway = 0.7 * Math.sin(2 * s + 0.4);
  return (
    <>
      <Vector>
        <Boot {...foot(k + 4)} />
        <Boot {...foot(k)} />
      </Vector>
      <div style={{ position: "absolute", left: 0, top: 0, width: 450, height: 960, transformOrigin: "215px 440px", transform: `translateY(${up.toFixed(2)}px)` }}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: "215px 430px", transform: `rotate(${sway.toFixed(3)}deg)` }}>
          <Piece name="w-head" o="218px 195px" r={-0.8 * sway} />
        </div>
        <Vector>
          <defs>
            <clipPath id="skirt18">
              <path d={skirt} />
            </clipPath>
          </defs>
          <path d={skirt} fill={DRESS} />
          <path d={`M${wl + 2} 430 H${wr - 2} V450 H${wl + 2} Z`} fill={DRESS} />
          <path d={fold} fill={DRESS_SHADE} stroke={DRESS_SHADE} strokeWidth={1.5} clipPath="url(#skirt18)" />
          <g transform={`rotate(${sway.toFixed(3)} 215 430)`}>
            <path d={`M186 214 L207 197 L237 207 L260 222 L257 300 L251 352 L252 378 Q258 408 ${wr.toFixed(2)} 441 L${wl.toFixed(2)} 441 Q171 420 184 400 Q200 378 211 351 L204 332 L178 300 L172 235 Z`} fill={DRESS} />
            <path d={`M${232.5 + tuck} ${251 + tuck} L${234 + tuck} 296 L${236 + tuck} 345 L251 378 L251.5 352 L262 300 Z`} fill={DRESS_SHADE} />
          </g>
        </Vector>
        <div style={{ position: "absolute", inset: 0, transformOrigin: "215px 430px", transform: `rotate(${sway.toFixed(3)}deg)` }}>
          <Piece name="w-armfront" o="246px 238px" r={armF} />
          <Piece name="w-armback" o="184px 236px" r={armB} />
          <Vector>
            <path d="M167 226 L187 213 L205 222 L202 285 L176 300 Z" fill={DRESS} transform={`rotate(${(armB * 0.5).toFixed(3)} 184 236)`} />
          </Vector>
          <Piece name="w-braid" o="200px 168px" r={braid} />
        </div>
      </div>
    </>
  );
};
