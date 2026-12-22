// "The pot above the fire", batch 1: shots 1-4 (0-7.0 s) built from the generated plates (public/pot, made by
// scripts/prep-pot-b1.py). Two looks from the same plates: full bleed, and inside version 01's floating frame.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Floating } from "../pebbles/RulesWink";
import { AT, Cut, LINES, POT_FRAMES } from "./film";
import { Caption, clamp, ease, easeOut, lerp, span } from "./sketch";
import { TurnScene2 } from "./Turn2";

export const B1_FRAMES = Math.round(AT.lamp * 60);
/** The whole film, 0-22.0 s. */
export const DRAFT_FRAMES = POT_FRAMES;
const pic = (f: string) => staticFile(`pot/${f}`);

const Plate: React.FC<{ src: string; o?: number }> = ({ src, o = 1 }) => (
  <Img src={pic(src)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o }} />
);

/** Seeded snow over the whole film: a pure function of film time. */
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
type Hole = { x: number; y: number; r: number };
const Snow: React.FC<{ t: number; n?: number; hole?: Hole }> = ({ t, n = 70, hole }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    {Array.from({ length: n }, (_, i) => {
      const r = 2 + hash(i) * 4.5;
      const v = 40 + r * 18;
      const y = ((((hash(i + 50) * 2100 + t * v) % 2100) + 2100) % 2100) - 90; // t may be negative: the loop
      const x = hash(i + 100) * 1080 + Math.sin(t * (0.6 + hash(i + 7)) + i) * 24;
      if (hole && Math.hypot(x - hole.x, y - hole.y) < hole.r) return null;
      return <circle key={i} cx={x} cy={y} r={r} fill="#f6ead2" opacity={0.35 + hash(i + 3) * 0.45} />;
    })}
  </svg>
);

// SHOT 1: the coin between the king's thumb and index finger
const COIN = { x: 548, y: 802, d: 220 };
const PUSH = (t: number) => 1 + 0.05 * ease(span(t, 2.0, 2.9));
// shot 1 is cut in three: 0-1.0 s close on the coin, 1.0-2.0 s the father looking up (the second hook),
// 2.0-2.9 s the wide view, where the coin swells into the moon
const CLOSE = 1.0;
const FATHER = 2.0;
const PromiseShot: React.FC<{ t: number }> = ({ t }) => {
  const swell = easeOut(span(t, 2.55, 2.9));
  const glint = span(t, 0.25, 0.85);
  if (t >= CLOSE && t < FATHER) {
    const u = t - CLOSE;
    // its own drawn frame sits inside ours: scaled out by 1.16
    return (
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1.16 + 0.04 * u})`, transformOrigin: "540px 1080px" }}>
        <Plate src="s1b.png" />
      </div>
    );
  }
  const cam = t < CLOSE ? 1.5 + 0.06 * t : PUSH(t);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${cam})`, transformOrigin: `${COIN.x}px ${COIN.y}px` }}>
      <Plate src="s1.png" />
      <div
        style={{
          position: "absolute",
          left: COIN.x - COIN.d,
          top: COIN.y - COIN.d,
          width: COIN.d * 2,
          height: COIN.d * 2,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,214,90,0.55) 0%, rgba(255,214,90,0.18) 35%, rgba(255,214,90,0) 70%)",
          opacity: 0.55 + 0.25 * Math.sin(t * 5) ** 2 + 0.5 * swell,
        }}
      />
      <div style={{ position: "absolute", left: COIN.x - COIN.d / 2, top: COIN.y - COIN.d / 2, width: COIN.d, height: COIN.d, transform: `scale(${1 + 0.12 * swell})`, borderRadius: "50%", overflow: "hidden" }}>
        <Img src={pic("coin.png")} style={{ width: "100%", height: "100%" }} />
        {/* a glint runs across the face */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent ${lerp(-30, 110, glint)}%, rgba(255,255,255,0.75) ${lerp(-22, 118, glint)}%, transparent ${lerp(-14, 126, glint)}%)` }} />
      </div>
      <Img src={pic("fingers.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
    </div>
  );
};

// SHOT 2: the coin becomes the moon, it crosses the sky, the night turns to dawn
const Dawn: React.FC<{ t: number }> = ({ t }) => {
  const d0 = COIN.d * PUSH(2.9) * 1.12;
  const k = ease(span(t, 0, 1.0));
  const x = lerp(COIN.x, 820, k);
  const y = lerp(COIN.y, 1090, k * k);
  const d = lerp(d0, 150, k);
  const day = ease(span(t, 0.3, 0.8));
  const crown = 1 - span(t, 0, 0.22);
  return (
    <>
      <Plate src="night.png" />
      <Plate src="dawn.png" o={day} />
      <div
        style={{
          position: "absolute",
          left: x - d / 2,
          top: y - d / 2,
          width: d,
          height: d,
          borderRadius: "50%",
          background: "#f6ead2",
          boxShadow: `0 0 ${60 * (1 - day)}px rgba(246,234,210,${0.6 * (1 - day)})`,
          opacity: 1 - 0.55 * day,
        }}
      />
      <Img src={pic("coin.png")} style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, opacity: crown }} />
      <Img src={pic("canopy.png")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
    </>
  );
};

// SHOT 3: the king holds the coin out over the father's empty hand, then takes it back (two drawn states)
const Refusal: React.FC<{ t: number }> = ({ t }) => {
  const swap = t >= 0.72 ? 1 : 0; // a hard swap: a crossfade shows two arms
  const jolt = Math.exp(-Math.max(0, t - 0.72) * 14) * (t > 0.72 ? 1 : 0);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${1.02 + 0.04 * span(t, 0, 1.3) + 0.015 * jolt})`, transformOrigin: "540px 1250px" }}>
      <Plate src="s3-offer.png" />
      <Plate src="s3-back.png" o={swap} />
    </div>
  );
};

// SHOT 4: a dotted line from the father's eye to the tiny lamp across the lake
const EYE: [number, number] = [446, 1004];
const LAMP: [number, number] = [828, 742];
const Watched: React.FC<{ t: number }> = ({ t }) => {
  const draw = span(t, 0.25, 1.15);
  const len = Math.hypot(LAMP[0] - EYE[0], LAMP[1] - EYE[1]);
  const gap = 26;
  const n = Math.floor(len / gap);
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.05 * ease(span(t, 0, 1.8))})`, transformOrigin: `${LAMP[0]}px ${LAMP[1]}px` }}>
      <Plate src="s4.png" />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={LAMP[0]} cy={LAMP[1]} r={40 + 10 * pulse} fill="#ffd27a" opacity={0.18 + 0.12 * pulse * draw} />
        {Array.from({ length: n }, (_, i) => {
          const u = (i + 1) / n;
          if (u > draw) return null;
          const pop = clamp((draw - u) * 12);
          return <circle key={i} cx={lerp(EYE[0], LAMP[0], u)} cy={lerp(EYE[1], LAMP[1], u)} r={7 * pop} fill="#f6ead2" />;
        })}
      </svg>
    </div>
  );
};

// Batch 2. Its pictures have their own floating frame drawn in: scaled out of ours by 1.16.
const Framed: React.FC<{ src: string; s?: number; ox?: number; oy?: number; base?: number }> = ({ src, s = 1, ox = 540, oy = 1080, base = 1.16 }) => (
  <div style={{ position: "absolute", inset: 0, transform: `scale(${base * s})`, transformOrigin: `${ox}px ${oy}px` }}>
    <Plate src={src} />
  </div>
);

// SHOT 5: the lamp on the far shore; the camera pushes in; the caption CHARGE: BEING WARM from its first frame
// the warmth: the flame flickers, the glow breathes, ripples of heat drift from the glass to the cat's paws
const GLASS: [number, number] = [667, 928];
const PAWS: [number, number] = [608, 1003];
const Warmth: React.FC<{ t: number }> = ({ t }) => {
  const fl = 1 + 0.12 * Math.sin(t * 19) + 0.07 * Math.sin(t * 31 + 1);
  const breathe = 0.5 + 0.5 * Math.sin(t * 6);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <radialGradient id="warm">
          <stop offset="0%" stopColor="#ffd27a" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#ffd27a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={GLASS[0]} cy={GLASS[1]} r={95 + 14 * breathe} fill="url(#warm)" />
      <path
        d={`M ${GLASS[0] - 11} ${GLASS[1] + 16} Q ${GLASS[0] - 13} ${GLASS[1] - 2} ${GLASS[0] + 2 * Math.sin(t * 11)} ${GLASS[1] - 26 * fl} Q ${GLASS[0] + 13} ${GLASS[1] - 2} ${GLASS[0] + 11} ${GLASS[1] + 16} Z`}
        fill="#ffb02e"
        opacity={0.85}
      />
      {Array.from({ length: 4 }, (_, i) => {
        const p = (t * 0.9 + i / 4) % 1; // each ripple drifts from the glass to the paws
        const x = lerp(GLASS[0] - 30, PAWS[0] + 10, p);
        const y = lerp(GLASS[1] + 6, PAWS[1] - 14, p);
        const a = Math.sin(Math.PI * p);
        return (
          <path
            key={i}
            d={`M ${x} ${y - 16} q -6 5 0 10 q 6 5 0 10 q -6 5 0 10`}
            fill="none"
            stroke="#ffd27a"
            strokeWidth={2.6}
            strokeLinecap="round"
            opacity={0.8 * a}
          />
        );
      })}
    </svg>
  );
};
// SHOT 5, the turn of the picture: a snow globe inside out. The flame flares into a fire-bird and a glass globe grows
// out of the lantern; behind its edge the winter picture becomes the summer one (s5g). It stops at the water's edge:
// the warmth is real, but it is sealed and small.
const GLOBE = { x: 577, y: 971, r: 235, from: 0.4, to: 1.05 };
const globeAt = (t: number) => {
  const p = easeOut(span(t, GLOBE.from, GLOBE.to));
  return { p, x: lerp(GLASS[0], GLOBE.x, p), y: lerp(GLASS[1], GLOBE.y, p), r: GLOBE.r * p };
};
const LAMP_O: [number, number] = [660, 930];
const lampZoom = (t: number) => 1.16 * (1 + 0.62 * ease(span(t, 0, 1.6)));
/** The globe on the screen, so that the snow of the film stays outside it. */
const globeOnScreen = (t: number) => {
  const g = globeAt(t);
  const z = lampZoom(t);
  return { x: LAMP_O[0] + (g.x - LAMP_O[0]) * z, y: LAMP_O[1] + (g.y - LAMP_O[1]) * z, r: g.r * z };
};
const Globe: React.FC<{ t: number }> = ({ t }) => {
  if (t < GLOBE.from) return null;
  const { p, x, y, r } = globeAt(t);
  const done = span(t, GLOBE.to - 0.03, GLOBE.to + 0.1); // the painted rim takes over from the drawn one
  const flare = Math.sin(Math.PI * span(t, GLOBE.from - 0.08, GLOBE.from + 0.34));
  const beat = 0.8 + 0.2 * Math.cos((t - GLOBE.from) * 15); // the wings
  const wing = (src: string, px: number) => (
    <div style={{ position: "absolute", inset: 0, transform: `scaleX(${beat})`, transformOrigin: `${px}px 905px` }}>
      <Plate src={src} />
    </div>
  );
  return (
    <>
      <div style={{ position: "absolute", inset: 0, clipPath: `circle(${r + 26 * done}px at ${x}px ${y}px)` }}>
        <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 0 780px 0)" }}>
          <Plate src="s5g-plate.png" />
          {wing("s5g-wing-l.png", 660)}
          {wing("s5g-wing-r.png", 674)}
        </div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="summer" gradientUnits="userSpaceOnUse" cx={GLASS[0]} cy={GLASS[1]} r={250}>
            <stop offset="0%" stopColor="#ffc24d" stopOpacity={0.16} />
            <stop offset="55%" stopColor="#ffb02e" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#ffb02e" stopOpacity={0.05} />
          </radialGradient>
          <radialGradient id="flare">
            <stop offset="0%" stopColor="#fff3cf" stopOpacity={1} />
            <stop offset="45%" stopColor="#ffb02e" stopOpacity={0.7} />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity={0} />
          </radialGradient>
          <clipPath id="air">
            <circle cx={x} cy={y} r={Math.max(0, r - 5)} />
          </clipPath>
          <clipPath id="ground">
            <rect x={0} y={0} width={1080} height={1134} />
          </clipPath>
        </defs>
        <g clipPath="url(#ground)">
          <g clipPath="url(#air)">
            <rect x={300} y={700} width={560} height={450} fill="url(#summer)" opacity={0.85 + 0.15 * Math.sin(t * 9)} />
            {Array.from({ length: 11 }, (_, i) => {
              const a = hash(i + 400) * 6.283 + t * (1.1 + hash(i + 420) * 0.9);
              const d = 70 + hash(i + 440) * 135;
              return (
                <ellipse
                  key={i}
                  rx={6}
                  ry={3.4}
                  fill={i % 3 ? "#e23a2e" : "#fff0cf"}
                  opacity={0.95 * p}
                  transform={`translate(${GLOBE.x + d * Math.cos(a)} ${GLOBE.y - 20 + d * 0.8 * Math.sin(a)}) rotate(${t * 260 + i * 57})`}
                />
              );
            })}
          </g>
          <circle cx={x} cy={y} r={r} fill="none" stroke="#fdf6e6" strokeWidth={5} opacity={1 - done} />
        </g>
        <circle cx={GLASS[0]} cy={GLASS[1] - 6} r={40 + 95 * flare} fill="url(#flare)" opacity={flare} />
      </svg>
    </>
  );
};
const Lamp: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", inset: 0, transform: `scale(${lampZoom(t)})`, transformOrigin: `${LAMP_O[0]}px ${LAMP_O[1]}px` }}>
    <Plate src="s5.png" />
    {t < GLOBE.to && <Warmth t={t} />}
    <Globe t={t} />
  </div>
);

// SHOT 6: the court nods; a short push on the girl
const Nod: React.FC<{ t: number }> = ({ t }) => <Framed src="s6.png" s={1 + 0.06 * span(t, 0, 0.6)} ox={340} oy={900} />;

// SHOT 8B: the pot far above the tiny fire; the fire flickers, sparks die long before the pot
const FIRE = { x: 539, y: 1790 }; // in plate px (the plate is lifted 100 px)
const Flames: React.FC<{ t: number }> = ({ t }) => {
  const f = (k: number) => 1 + 0.18 * Math.sin(t * (17 + k * 5) + k) + 0.1 * Math.sin(t * (29 + k * 3) + 2 * k);
  const tongue = (h: number, w: number, k: number, c: string) => {
    const hh = h * f(k);
    const sway = 6 * Math.sin(t * (9 + k) + k);
    return <path d={`M ${-w} 0 Q ${-w} ${-hh * 0.45} ${sway} ${-hh} Q ${w} ${-hh * 0.45} ${w} 0 Z`} fill={c} />;
  };
  return (
    <g transform={`translate(${FIRE.x} ${FIRE.y + 30})`}>
      <ellipse cx={0} cy={4} rx={110 * (0.9 + 0.1 * f(4))} ry={20} fill="#ffb347" opacity={0.28} />
      {tongue(78, 22, 0, "#ff6a00")}
      {tongue(56, 15, 1, "#ffb02e")}
      {tongue(30, 8, 2, "#fff1a8")}
    </g>
  );
};
const Sparks: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 14 }, (_, i) => {
      const life = 0.9 + hash(i + 300) * 0.8;
      const p = (t / life + hash(i + 200)) % 1;
      const top = 260 + hash(i + 400) * 420; // never higher than ~700 px above the fire
      const y = FIRE.y - p * top;
      const x = FIRE.x + (hash(i + 500) - 0.5) * 40 + Math.sin(t * 4 + i) * 14 * p;
      return <circle key={i} cx={x} cy={y} r={6 * (1 - p) + 2} fill="#ffb02e" opacity={(1 - p) * 0.9} />;
    })}
  </g>
);
const Room: React.FC<{ u: number; src?: string; at?: number; children?: React.ReactNode }> = ({ u, src = "s8b.png", at = AT.dinner + 1.2, children }) => {
  // the shot is short: the whole distance at once, no camera move but a slight push
  const sc = 1 + 0.03 * span(u, 0, 1.1);
  const fy = 1100;
  const t = at + u;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${sc})`, transformOrigin: `540px ${fy}px` }}>
      <div style={{ position: "absolute", left: -200, top: 1730, width: 1480, height: 1400, background: "#eab16e" }} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-100px)" }}>
        <Plate src={src} />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <Sparks t={t} />
          <Flames t={t} />
        </svg>
        {children}
      </div>
    </div>
  );
};

// SHOT 9: the call as part of the waiting. "Meanwhile": the king has been waiting for ages, a spider comes down.
// "subscribe": the cat aims and slaps the wax seal like a button; the caption lands with the slap.
const AIM = 0.75;
const SLAP = 0.95;
const SEAL: [number, number] = [781, 1117];
const Call: React.FC<{ t: number }> = ({ t }) => {
  if (t < AIM) {
    const drop = lerp(-260, 70, easeOut(span(t, 0, 0.6))) + 9 * Math.sin(t * 16) * Math.exp(-t * 2);
    return (
      <div style={{ position: "absolute", inset: 0, transform: `translateY(-75px) scale(${1.01 + 0.05 * ease(span(t, 0, AIM))})`, transformOrigin: "330px 850px" }}>
        <Plate src="s9-wait.png" />
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${drop}px) rotate(${0.8 * Math.sin(t * 7)}deg)`, transformOrigin: "906px 0px" }}>
          <Plate src="s9-spider.png" />
        </div>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 22 }, (_, i) => (
            // dust hanging in the air
            <circle key={i} cx={80 + 900 * hash(i + 700) + 14 * Math.sin(t * 2 + i)} cy={430 + 900 * hash(i + 730) + 26 * t * (0.5 + hash(i + 760))} r={2 + 3 * hash(i + 790)} fill="#f3dcae" opacity={0.25 + 0.3 * hash(i + 810)} />
          ))}
        </svg>
      </div>
    );
  }
  const u = t - SLAP + 1e-6; // the caption and the blow on the same frame
  const hit = u >= 0;
  const jolt = hit ? Math.exp(-u * 13) : 0;
  const back = hit ? 0 : ease(span(t, AIM, SLAP)); // a breath in before the blow
  const ring = easeOut(span(u, 0, 0.32));
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${14 * jolt * Math.sin(u * 80) - 8 * back}px, ${75 + 10 * jolt * Math.cos(u * 95)}px) scale(${1.02 + 0.015 * back + 0.05 * jolt})`, transformOrigin: `${SEAL[0]}px ${SEAL[1]}px` }}>
      <Plate src={hit ? "s9c.png" : "s9b.png"} />
      {hit && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={SEAL[0]} cy={SEAL[1]} r={lerp(140, 330, ring)} fill="none" stroke="#ff6a00" strokeWidth={lerp(26, 2, ring)} opacity={1 - ring} />
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * 6.283 + 0.2;
            const r0 = lerp(160, 300 + 60 * hash(i + 850), ring);
            return <line key={i} x1={SEAL[0] + Math.cos(a) * r0} y1={SEAL[1] + Math.sin(a) * r0} x2={SEAL[0] + Math.cos(a) * (r0 + 46 * (1 - ring))} y2={SEAL[1] + Math.sin(a) * (r0 + 46 * (1 - ring))} stroke="#ff6a00" strokeWidth={9} strokeLinecap="round" opacity={ring < 1 ? 1 : 0} />;
          })}
        </svg>
      )}
    </div>
  );
};

// SHOT 10: the girl holds the glasses, then a hard swap: they are on the pot, and it sways on its rope.
// SHOT 10B: the pot's own look down through the lens: it finds its focus, and the tiny fire falls away from us.
const ON = 0.37;
const LOOK = 0.75;
const Glasses: React.FC<{ t: number }> = ({ t }) => {
  if (t >= LOOK) return <Look u={t - LOOK} />;
  const u = t - ON;
  const sway = 1.7 * Math.exp(-u * 4) * Math.sin(u * 17);
  const g = span(u, 0.04, 0.24);
  return (
    // framed closer than the picture, and lower, so that the frame does not cut the girl's head
    <div style={{ position: "absolute", inset: 0, transform: `translate(60px, 400px) scale(${1.4 + 0.1 * ease(span(t, 0, LOOK))})`, transformOrigin: "480px 500px" }}>
      {u < 0 ? (
        <Plate src="s10-before.png" />
      ) : (
        <>
          <Plate src="s10-plate.png" />
          <Swing src="s10-pot.png" px={584} py={56} deg={sway} />
          <Swing src="s10-specs.png" px={584} py={56} deg={sway} />
          <Plate src="s10-hands.png" />
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            <g transform={`translate(${lerp(545, 650, g)} 562) scale(${Math.sin(Math.PI * g) * 1.1})`}>
              <path d="M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6 Z" fill="#fffaf0" />
            </g>
          </svg>
        </>
      )}
    </div>
  );
};
const Look: React.FC<{ u: number }> = ({ u }) => {
  const focus = easeOut(span(u, 0.02, 0.2));
  const away = lerp(1.5, 1, easeOut(span(u, 0, 0.45))); // the floor drops away inside a still wire
  const mask = `url(${pic("s10b-mask.png")})`;
  const fl = 1 + 0.18 * Math.sin(u * 40);
  const room = (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${away})`, transformOrigin: "540px 1090px" }}>
      <Plate src="s10b-room.png" />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="far">
            <stop offset="0%" stopColor="#ffb02e" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#ffb02e" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={540} cy={1086} r={70 * fl} fill="url(#far)" opacity={0.45} />
        <g transform={`translate(540 1098) scale(1.15 ${1.25 * fl})`}>
          <path d="M -13 0 C -20 -14 -7 -20 -3 -40 C 5 -30 8 -26 9 -19 L 13 -24 C 20 -10 15 -3 11 0 Z" fill="#ff5a00" />
          <path d="M -7 0 C -10 -9 -2 -13 0 -23 C 7 -14 10 -5 6 0 Z" fill="#ffe08a" />
        </g>
      </svg>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, transform: `rotate(${2.2 * Math.exp(-u * 4) * Math.sin(u * 13 + 1)}deg)`, transformOrigin: "540px 300px" }}>
      <div style={{ position: "absolute", inset: -40, filter: "blur(13px) brightness(0.72)" }}>
        <div style={{ position: "absolute", left: 40, top: 40, width: 1080, height: 1920 }}>{room}</div>
      </div>
      <div style={{ position: "absolute", inset: 0, maskImage: mask, WebkitMaskImage: mask, maskSize: "1080px 1920px" }}>
        <div style={{ position: "absolute", inset: 0, filter: `blur(${16 * (1 - focus)}px)` }}>{room}</div>
      </div>
      <Plate src="s10b-wire.png" />
    </div>
  );
};

// SHOT 11: the king rises (s11-before), and on "too far" a hard swap to the shout with a jolt; the lanterns
// swing from the shout and the spoon trembles with rage. Lanterns and spoon are cut out of s11 (prep-pot-b1.py).
const SHOUT = 0.4;
const LAKE = 0.95; // the insert: the king in the father's icy lake, his own logic turned on him (0.65 s)
const HAS_BEFORE = true;
const Swing: React.FC<{ src: string; px: number; py: number; deg: number }> = ({ src, px, py, deg }) => (
  <div style={{ position: "absolute", inset: 0, transform: `rotate(${deg}deg)`, transformOrigin: `${px}px ${py}px` }}>
    <Plate src={src} />
  </div>
);
const TooFar: React.FC<{ t: number }> = ({ t }) => {
  const u = t - SHOUT;
  const shout = u >= 0;
  const shake = shout ? Math.exp(-u * 6) : 0;
  const dx = 9 * shake * Math.sin(t * 70);
  const dy = 6 * shake * Math.cos(t * 83);
  const sw = (a: number, ph: number) => (shout ? a * Math.exp(-u * 1.6) * Math.sin(u * 8 + ph) : 0);
  const rage = shout ? 2.2 * Math.sin(u * 47) + 1.2 * Math.sin(u * 71 + 1) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${dx}px, ${dy}px) scale(${1.03 + 0.06 * ease(span(t, 0, 1.6))})`, transformOrigin: "700px 640px" }}>
      {t >= LAKE ? (
        <div style={{ position: "absolute", inset: 0, transform: `translate(${3 * Math.sin(t * 90)}px, 0) scale(${1 + 0.04 * span(t, LAKE, 1.6)})`, transformOrigin: "700px 640px" }}>
          <Plate src="s11-lake.png" />
        </div>
      ) : !shout && HAS_BEFORE ? (
        <Plate src="s11-before.png" />
      ) : (
        <>
          <Plate src="s11-plate.png" />
          <Swing src="s11-lamp1.png" px={525} py={402} deg={sw(9, 0)} />
          <Swing src="s11-lamp2.png" px={667} py={402} deg={sw(-7, 0.6)} />
          <Swing src="s11-spoon.png" px={792} py={648} deg={rage} />
        </>
      )}
    </div>
  );
};

// SHOT 12: the punch line in three. "Oh.": the girl raises one finger. "Distance": a measure is drawn from the fire to
// the pot. "matters?": the same measure swings over the lake and lies between the father and the lamp.
const OH = 0.65;
const SAME = 1.43;
const PunchLine: React.FC<{ a: [number, number]; b: [number, number]; w?: number }> = ({ a, b, w = 1 }) => {
  const len = Math.max(1, Math.hypot(b[0] - a[0], b[1] - a[1]));
  const nx = -(b[1] - a[1]) / len;
  const ny = (b[0] - a[0]) / len;
  const tick = (u: number, h: number, sw: number, k: string) => {
    const x = lerp(a[0], b[0], u);
    const y = lerp(a[1], b[1], u);
    return <line key={k} x1={x - nx * h} y1={y - ny * h} x2={x + nx * h} y2={y + ny * h} strokeWidth={sw} />;
  };
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <g stroke="#ffffff" strokeLinecap="round">
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={9} />
        {tick(0, 36 * w, 9, "a")}
        {tick(1, 36 * w, 9, "b")}
        {Array.from({ length: 9 }, (_, i) => tick((i + 1) / 10, (i === 4 ? 22 : 13) * w, 5, `t${i}`))}
      </g>
    </svg>
  );
};
const Oh: React.FC<{ t: number }> = ({ t }) => {
  const p = span(t, 0.06, 0.26);
  const over = t > 0.26 ? -34 * Math.exp(-(t - 0.26) * 14) * Math.sin((t - 0.26) * 26) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(12px, 100px) scale(${1.02 + 0.03 * ease(span(t, 0, OH))})`, transformOrigin: "540px 960px" }}>
      <Plate src="s12a-plate.png" />
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${1050 * (1 - easeOut(p)) + over}px)` }}>
        <Plate src="s12a-hand.png" />
      </div>
    </div>
  );
};
// the lake of shot 4, closer: a point of its picture on the screen
const LAKE_Z = (t: number) => 1.35 + 0.05 * ease(span(t, SAME, 2.4));
const onLake = (p: [number, number], t: number): [number, number] => [400 + (p[0] - EYE[0]) * LAKE_Z(t), 1170 + (p[1] - EYE[1]) * LAKE_Z(t)];
const Punch: React.FC<{ t: number }> = ({ t }) => {
  if (t < OH) return <Oh t={t} />;
  const u = Math.min(t, SAME) - OH;
  const sc = 1 + 0.03 * span(u, 0, 1.1); // as in Room
  const roomY = (y: number) => 1100 + (y - 100 - 1100) * sc;
  const up = easeOut(span(t, OH + 0.06, OH + 0.52));
  const fire: [number, number] = [540, roomY(1735)];
  const pot: [number, number] = [540, roomY(lerp(1735, 690, up))];
  if (t < SAME)
    return (
      <>
        <Room u={u} src="s12.png" at={AT.punch + OH} />
        {up > 0 && <PunchLine a={fire} b={pot} w={clamp(up * 3)} />}
      </>
    );
  const v = t - SAME;
  const k = ease(span(v, 0.02, 0.3));
  const turnTo = (from: [number, number], to: [number, number]): [number, number] => [lerp(from[0], to[0], k), lerp(from[1], to[1], k)];
  const lamp = onLake(LAMP, t);
  const pulse = Math.exp(-Math.max(0, v - 0.3) * 5) * (v > 0.3 ? 1 : 0); // the lamp answers when the measure touches it
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${400 - EYE[0]}px, ${1170 - EYE[1]}px) scale(${LAKE_Z(t)})`, transformOrigin: `${EYE[0]}px ${EYE[1]}px` }}>
        <Plate src="s4.png" />
      </div>
      <Snow t={AT.punch + t} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={lamp[0]} cy={lamp[1]} r={70 + 60 * pulse} fill="#ffd27a" opacity={0.12 + 0.3 * pulse} />
      </svg>
      <PunchLine a={turnTo(fire, onLake([EYE[0] + 22, EYE[1] - 15], t))} b={turnTo(pot, onLake([LAMP[0] - 26, LAMP[1] + 18], t))} />
    </>
  );
};

// SHOT 8A: the lid still closed, the king eager; at 0.5 s it flies up: an empty plate, a glint runs across it
const PLATE = { x: 500, y: 1352, w: 260, h: 44 };
const Lid: React.FC<{ t: number }> = ({ t }) => {
  const open = t >= 0.5;
  const u = t - 0.5;
  const jolt = open ? 0.02 * Math.exp(-u * 12) : 0;
  const glint = span(u, 0.1, 0.5);
  const push = open ? 1.02 + 0.07 * easeOut(span(u, 0, 0.7)) : 1 + 0.02 * span(t, 0, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${1.16 * (push + jolt)})`, transformOrigin: `${PLATE.x}px ${PLATE.y - 120}px` }}>
      <Plate src={open ? "s8a.png" : "s8a-before.png"} />
      {open && (
        // a sparkle pops on the rim of the empty plate ("ding")
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(${PLATE.x + 95} ${PLATE.y - 14}) scale(${Math.sin(Math.PI * glint) * 1.7}) rotate(${glint * 40})`}>
            <circle r={26} fill="#fff6d8" opacity={0.35} />
            <path d="M0 -46 L9 -9 L46 0 L9 9 L0 46 L-9 9 L-46 0 L-9 -9 Z" fill="#fffaf0" />
          </g>
        </svg>
      )}
    </div>
  );
};

// SHOT 8: the empty plate, then the pot far above the tiny fire
const Dinner: React.FC<{ t: number }> = ({ t }) =>
  t < 1.2 ? (
    <Lid t={t} />
  ) : (
    <Room u={t - 1.2} />
  );

// SHOT 13: the king looks at his own spoon and understands; a hard swap, and he pays, looking away
const PAYS = 0.45;
const CANDLES: [number, number][] = [[320, 680], [352, 650], [382, 680], [700, 690], [732, 650], [766, 680]];
const Spoon: React.FC<{ t: number }> = ({ t }) => {
  const u = t - PAYS;
  const pays = u >= 0;
  const z = pays ? 1.03 + 0.03 * easeOut(span(u, 0, 0.45)) + 0.025 * Math.exp(-u * 14) : 1 + 0.05 * ease(span(t, 0, PAYS));
  const g = span(u, 0.1, 0.38);
  return (
    // 80 px lower than drawn, so that the frame does not cut the crown
    <div style={{ position: "absolute", inset: 0, transform: `translateY(80px) scale(${z})`, transformOrigin: pays ? "650px 1080px" : "500px 900px" }}>
      <Plate src={pays ? "s13b.png" : "s13.png"} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {CANDLES.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={30 + 9 * Math.sin(t * (17 + i * 2.3) + i * 2)} fill="#ffb02e" opacity={0.16 + 0.07 * Math.sin(t * (23 + i) + i)} />
        ))}
        {pays && (
          <g transform={`translate(${lerp(600, 705, g)} ${lerp(1040, 1012, g)}) scale(${Math.sin(Math.PI * g) * 1.5})`}>
            <path d="M0 -34 L6 -6 L34 0 L6 6 L0 34 L-6 6 L-34 0 L-6 -6 Z" fill="#fffaf0" />
          </g>
        )}
      </svg>
    </div>
  );
};

// SHOT 14: the coin falls into the father's wet palm, rests, and is tossed up to the very place where frame 0 holds
// it: same size, same night, same snow, so the film closes on the coin.
const LAND = 0.24;
const TOSS = 0.92;
const LAST = 77 / 60; // the last frame of the shot
const PALM = { x: 640, y: 1392, d: 215, flat: 0.62 };
const Paid: React.FC<{ t: number }> = ({ t }) => {
  const hop = t > LAND ? 52 * Math.abs(Math.sin((t - LAND) * 17)) * Math.exp(-(t - LAND) * 9) : 0;
  const up = easeOut(span(t, TOSS, LAST));
  const fall = span(t, 0, LAND);
  let x = PALM.x;
  let y = PALM.y - hop;
  let d = PALM.d;
  let sq = PALM.flat;
  let rot = -8;
  if (t < LAND) {
    y = lerp(330, PALM.y, fall * fall);
    sq = 0.2 + 0.8 * Math.abs(Math.cos(fall * 5.1 + 0.4));
    d = 235;
    rot = -8 - 24 * (1 - fall);
  } else if (t >= TOSS) {
    x = lerp(PALM.x, COIN.x, up);
    y = lerp(PALM.y, COIN.y, up);
    d = lerp(PALM.d, COIN.d * 1.5, up);
    // two half turns on the way, ending flat to us as in frame 0
    sq = Math.max(0.12, Math.abs(Math.cos(Math.PI * 2 * (1 - up))) * lerp(PALM.flat, 1, span(up, 0, 0.5)));
    rot = -8 * (1 - up);
  }
  const dip = t > LAND ? 20 * Math.exp(-(t - LAND) * 9) * Math.cos((t - LAND) * 24) : 0; // the hand gives under the coin
  const flick = -46 * Math.sin(Math.PI * span(t, TOSS - 0.1, TOSS + 0.1));
  const wind = 18 * Math.sin(Math.PI * span(t, TOSS - 0.24, TOSS - 0.08));
  const away = 1500 * span(t, TOSS + 0.08, LAST - 0.02) ** 2;
  const hand = dip + flick + wind + away;
  const held = t >= LAND && t < TOSS;
  const glint = span(t, 0.42, 0.74);
  const thick = 13 * (1 - sq);
  const splash = t - LAND;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transform: "scale(1.5)", transformOrigin: `${COIN.x}px ${COIN.y}px` }}>
        <Plate src="s14-night.png" />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {[[326, 1025], [295, 518], [130, 662]].map(([a, b], i) => (
            <path key={i} transform={`translate(${a} ${b})`} d="M0 -13 L2.5 -2.5 L13 0 L2.5 2.5 L0 13 L-2.5 2.5 L-13 0 L-2.5 -2.5 Z" fill="#f6ead2" />
          ))}
        </svg>
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${hand}px)` }}>
        <Plate src="palm14.png" />
        {held && (
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            <ellipse cx={PALM.x + 5} cy={PALM.y + 20} rx={PALM.d * 0.52} ry={PALM.d * 0.5 * PALM.flat} fill="#7a2f1c" opacity={0.4 * Math.exp(-hop / 25)} />
          </svg>
        )}
      </div>
      {splash > 0 && splash < 0.5 && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          {Array.from({ length: 12 }, (_, i) => {
            const a = Math.PI * (1.08 + 0.84 * hash(i + 600));
            const v = 420 + 420 * hash(i + 620);
            const px = PALM.x + Math.cos(a) * (90 + v * splash);
            const py = PALM.y + Math.sin(a) * (40 + v * splash) + 1500 * splash * splash;
            return <circle key={i} cx={px} cy={py} r={5 + 6 * hash(i + 640)} fill="#cfe9f2" opacity={1 - span(splash, 0.28, 0.5)} />;
          })}
        </svg>
      )}
      <div
        style={{
          position: "absolute",
          left: x - COIN.d * 1.5,
          top: y - COIN.d * 1.5,
          width: COIN.d * 3,
          height: COIN.d * 3,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,214,90,0.55) 0%, rgba(255,214,90,0.18) 35%, rgba(255,214,90,0) 70%)",
          opacity: 0.55 * up,
        }}
      />
      <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2 + (held ? hand : 0), width: d, height: d, transform: `rotate(${rot}deg) scaleY(${sq})` }}>
        {/* the edge of the coin, then its face */}
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#b9820c", transform: `translateY(${thick / sq}px)` }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden" }}>
          <Img src={pic("coin.png")} style={{ width: "100%", height: "100%" }} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent ${lerp(-30, 110, glint)}%, rgba(255,255,255,0.75) ${lerp(-22, 118, glint)}%, transparent ${lerp(-14, 126, glint)}%)` }} />
        </div>
      </div>
    </>
  );
};

const Shots: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 60;
  if (t < AT.dawn) return <PromiseShot t={t} />;
  if (t < AT.refusal) return <Dawn t={t - AT.dawn} />;
  if (t < AT.watched) return <Refusal t={t - AT.refusal} />;
  if (t < AT.lamp) return <Watched t={t - AT.watched} />;
  if (t < AT.nod) return <Lamp t={t - AT.lamp} />;
  if (t < AT.turn) return <Nod t={t - AT.nod} />;
  if (t < AT.call) return <Dinner t={t - AT.dinner} />;
  if (t < AT.glasses) return <Call t={t - AT.call} />;
  if (t < AT.tooFar) return <Glasses t={t - AT.glasses} />;
  if (t < AT.punch) return <TooFar t={t - AT.tooFar} />;
  if (t < AT.spoon) return <Punch t={t - AT.punch} />;
  if (t < AT.coin) return <Spoon t={t - AT.spoon} />;
  return <Paid t={t - AT.coin} />;
};

export const PotBatch1: React.FC<{ framed: boolean; cut?: Cut }> = ({ framed, cut = "subscribe" }) => {
  const f = useCurrentFrame();
  const t = f / 60;
  const scene = (
    <AbsoluteFill style={{ background: "#0b2a2e" }}>
      <Shots f={f} />
      {t >= AT.coin && <Snow t={t - POT_FRAMES / 60} />}
      {t < AT.nod && <Snow t={t} hole={t >= AT.lamp ? globeOnScreen(t - AT.lamp) : undefined} />}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {t >= AT.turn && t < AT.dinner ? <TurnScene2 t={t - AT.turn} /> : framed ? <Floating t={t} scene={scene} /> : scene}
      {t < AT.dawn && (
        <>
          <Caption text="ONE NIGHT." y={120} size={104} />
          <Caption text="*ONE COIN.*" y={228} size={104} />
        </>
      )}
      {t >= AT.lamp && t < AT.nod && (
        <>
          <Caption text="CHARGE:" y={120} size={104} />
          <Caption text="*BEING WARM*" y={228} size={104} />
        </>
      )}
      {t >= AT.call + SLAP && t < AT.glasses + ON && ( // stays over the first pose of the next shot, to be read
        <>
          <Caption text={cut === "follow" ? "FOLLOW" : "SUBSCRIBE"} y={120} size={104} />
          <Caption text="*A NEW STORY EVERY WEEK*" y={240} size={58} />
        </>
      )}
      {t >= AT.punch + 0.1 && t < AT.spoon && (
        <>
          <Caption text="OH. DISTANCE" y={120} size={104} />
          <Caption text="*MATTERS?*" y={228} size={104} />
        </>
      )}
      {t >= AT.dinner + 1.5 && t < AT.call && (
        <>
          <Caption text="COOKING TIME:" y={120} size={104} />
          <Caption text="*400 YEARS*" y={228} size={104} />
        </>
      )}
      {LINES.filter((l) => !l.cut || l.cut === cut).map((l) => (
        <Sequence key={l.id} from={Math.round(l.at * 60)} layout="none">
          <Audio src={staticFile(`voice/${l.id}.wav`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
