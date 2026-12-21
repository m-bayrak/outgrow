// "The pot above the fire", batch 1: shots 1-4 (0-7.0 s) built from the generated plates (public/pot, made by
// scripts/prep-pot-b1.py). Two looks from the same plates: full bleed, and inside version 01's floating frame.
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Floating } from "../pebbles/RulesWink";
import { AT, LINES } from "./film";
import { Caption, K, clamp, ease, easeOut, lerp, span } from "./sketch";
import { TurnScene } from "./Turn";
import { fontFamily } from "../pebbles/draw";

export const B1_FRAMES = Math.round(AT.lamp * 60);
/** The film so far: batches 1 and 2, 0-13.3 s. */
export const DRAFT_FRAMES = Math.round(AT.call * 60);
const pic = (f: string) => staticFile(`pot/${f}`);

const Plate: React.FC<{ src: string; o?: number }> = ({ src, o = 1 }) => (
  <Img src={pic(src)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o }} />
);

/** Seeded snow over the whole film: a pure function of film time. */
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const Snow: React.FC<{ t: number; n?: number }> = ({ t, n = 70 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    {Array.from({ length: n }, (_, i) => {
      const r = 2 + hash(i) * 4.5;
      const v = 40 + r * 18;
      const y = ((hash(i + 50) * 2100 + t * v) % 2100) - 90;
      const x = hash(i + 100) * 1080 + Math.sin(t * (0.6 + hash(i + 7)) + i) * 24;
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

// SHOT 5: the lamp on the far shore; the camera pushes in, a seal stamps on "warm"
const Seal: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0) return null;
  const land = easeOut(span(t, 0, 0.12));
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: 500,
        width: 600,
        padding: "22px 0",
        border: `9px solid ${K.crimson}`,
        borderRadius: 14,
        color: K.crimson,
        fontFamily,
        fontWeight: 800,
        fontSize: 64,
        lineHeight: 1.05,
        textAlign: "center",
        transform: `rotate(-8deg) scale(${lerp(1.7, 1, land)})`,
        opacity: land,
        background: "rgba(246,234,210,0.9)",
      }}
    >
      CHARGE:
      <br />
      BEING WARM
    </div>
  );
};
const Lamp: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Framed src="s5.png" s={1 + 0.7 * ease(span(t, 0, 1.8))} ox={660} oy={930} />
    <Seal t={t - 1.5} />
  </>
);

// SHOT 6: the court nods; a short push on the girl
const Nod: React.FC<{ t: number }> = ({ t }) => <Framed src="s6.png" s={1 + 0.06 * span(t, 0, 0.6)} ox={340} oy={900} />;

// SHOT 8B: the camera climbs from the tiny fire to the pot and pulls back; the fire flickers, sparks die long before the pot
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
const Rope: React.FC<{ u: number }> = ({ u }) => {
  const climb = ease(span(u, 0.05, 0.6));
  const pull = ease(span(u, 0.5, 1.05));
  const fy = lerp(FIRE.y - 100, 520, climb); // the camera's focus, on screen
  const sc = lerp(1.45, 1, pull);
  const t = AT.dinner + 1.2 + u;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${(lerp(1480, 1000, climb) - fy) * (1 - pull)}px) scale(${sc})`, transformOrigin: `540px ${fy}px` }}>
      <div style={{ position: "absolute", left: -200, top: 1730, width: 1480, height: 1400, background: "#eab16e" }} />
      <div style={{ position: "absolute", inset: 0, transform: "translateY(-100px)" }}>
        <Plate src="s8b.png" />
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <Sparks t={t} />
          <Flames t={t} />
        </svg>
      </div>
    </div>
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
    <Rope u={t - 1.2} />
  );

const Shots: React.FC<{ f: number }> = ({ f }) => {
  const t = f / 60;
  if (t < AT.dawn) return <PromiseShot t={t} />;
  if (t < AT.refusal) return <Dawn t={t - AT.dawn} />;
  if (t < AT.watched) return <Refusal t={t - AT.refusal} />;
  if (t < AT.lamp) return <Watched t={t - AT.watched} />;
  if (t < AT.nod) return <Lamp t={t - AT.lamp} />;
  if (t < AT.turn) return <Nod t={t - AT.nod} />;
  return <Dinner t={t - AT.dinner} />;
};

export const PotBatch1: React.FC<{ framed: boolean }> = ({ framed }) => {
  const f = useCurrentFrame();
  const t = f / 60;
  const scene = (
    <AbsoluteFill style={{ background: "#0b2a2e" }}>
      <Shots f={f} />
      {t < AT.nod && <Snow t={t} />}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {t >= AT.turn && t < AT.dinner ? <TurnScene t={t - AT.turn} /> : framed ? <Floating t={t} scene={scene} /> : scene}
      {t < AT.dawn && (
        <>
          <Caption text="ONE NIGHT." y={120} size={104} />
          <Caption text="*ONE COIN.*" y={228} size={104} />
        </>
      )}
      {t >= AT.dinner + 1.5 && (
        <>
          <Caption text="COOKING TIME:" y={120} size={104} />
          <Caption text="*400 YEARS*" y={228} size={104} />
        </>
      )}
      {LINES.filter((l) => l.at < AT.call && !l.cut).map((l) => (
        <Sequence key={l.id} from={Math.round(l.at * 60)} layout="none">
          <Audio src={staticFile(`voice/${l.id}.wav`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
