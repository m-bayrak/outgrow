// The shots of the rough film as plain sketches: shapes, angles and timing only. Each takes t, seconds into the shot.

import React from "react";
import { AbsoluteFill } from "remotion";
import { Caption, Cat, clamp, ease, easeOut, Figure, Fire, Glasses, K, Lamp, lerp, lerpP, ln, MAN, P, POT, poly, Slate, Soul, span } from "./sketch";

type S = { t: number };
const NIGHT = "#061226";
const PALACE = "#160c12";

const Svg: React.FC<{ children: React.ReactNode; bg: string }> = ({ children, bg }) => (
  <AbsoluteFill style={{ backgroundColor: bg }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {children}
    </svg>
  </AbsoluteFill>
);

const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Falling snow, a pure function of time. */
const Snow: React.FC<{ t: number; n?: number; seed?: number }> = ({ t, n = 60, seed = 0 }) => (
  <g fill={K.white}>
    {Array.from({ length: n }, (_, i) => {
      const x = hash(i + seed) * 1080 + 30 * Math.sin(t * 1.3 + i);
      const y = ((hash(i + seed + 99) * 1920 + t * (90 + 60 * hash(i + 7))) % 1960) - 20;
      return <circle key={i} cx={x} cy={y} r={2 + 3 * hash(i + 3)} opacity={0.6} />;
    })}
  </g>
);

const Water: React.FC<{ t: number; y0: number; y1: number; gap?: number; o?: number }> = ({ t, y0, y1, gap = 34, o = 0.55 }) => (
  <g>
    {Array.from({ length: Math.floor((y1 - y0) / gap) }, (_, i) => {
      const y = y0 + i * gap;
      const pts: P[] = Array.from({ length: 30 }, (_, k) => [-20 + k * 40, y + 6 * Math.sin(k * 0.7 + i * 1.7 + t * 2.4)]);
      return <path key={i} d={poly(pts)} fill="none" stroke={K.white} strokeWidth={3} opacity={o * (1 - i * 0.025)} />;
    })}
  </g>
);

const at = (p: P, s: number, pts: P[]) => pts.map(([x, y]) => [p[0] + x * s, p[1] + y * s] as P);

/** The father in the lake, close: head and shoulders, icicles in the beard, his palm up out of the water. */
const Father: React.FC<{ t: number; palm: P }> = ({ t, palm }) => {
  const A: P = [400, 1300];
  const s = 2.7;
  return (
    <g>
      <path d={poly(at(A, s, MAN), true)} {...ln} fill={NIGHT} strokeWidth={6} />
      <circle cx={A[0] - 40} cy={A[1] - 410} r={9} fill={K.white} />
      <circle cx={A[0] + 40} cy={A[1] - 410} r={9} fill={K.white} />
      {[-50, -25, 0, 25, 50].map((dx, i) => (
        <path key={i} d={`M${A[0] + dx - 8} ${A[1] - 330} L${A[0] + dx} ${A[1] - 270 + 8 * Math.sin(i * 2)} L${A[0] + dx + 8} ${A[1] - 330}`} {...ln} strokeWidth={3} />
      ))}
      {/* the arm out of the water and the open palm */}
      <path d={`M${palm[0] - 40} 1330 Q${palm[0] - 50} ${palm[1] + 160} ${palm[0] - 10} ${palm[1] + 30}`} {...ln} strokeWidth={34} stroke={K.white} />
      <path d={`M${palm[0] - 40} 1330 Q${palm[0] - 50} ${palm[1] + 160} ${palm[0] - 10} ${palm[1] + 30}`} {...ln} strokeWidth={24} stroke={NIGHT} />
      <ellipse cx={palm[0]} cy={palm[1] + 22} rx={70} ry={22} {...ln} fill={NIGHT} />
      {[-48, -24, 0, 24].map((dx, i) => (
        <line key={i} x1={palm[0] + dx} y1={palm[1] + 14} x2={palm[0] + dx - 4} y2={palm[1] - 18 + Math.abs(dx) * 0.3} {...ln} strokeWidth={8} />
      ))}
      {/* drips off the wet hand */}
      {[0, 1, 2].map((i) => {
        const k = (t * 1.6 + i / 3) % 1;
        return <circle key={i} cx={palm[0] - 60 + i * 50} cy={palm[1] + 40 + k * 200} r={4} fill={K.white} opacity={1 - k} />;
      })}
      <Water t={t} y0={1300} y1={1920} />
    </g>
  );
};

const Coin: React.FC<{ p: P; spin?: number }> = ({ p, spin = 0 }) => (
  <ellipse cx={p[0]} cy={p[1]} rx={34 * Math.max(0.2, Math.abs(Math.cos(spin)))} ry={34} fill="#f2c230" stroke={K.white} strokeWidth={4} />
);

/** The king's sleeve and fingers reaching in from the upper right to a point. */
const Snatch: React.FC<{ p: P }> = ({ p }) => (
  <g>
    <path d={`M1200 ${p[1] - 520} L${p[0] + 70} ${p[1] - 60}`} stroke={K.white} strokeWidth={150} strokeLinecap="round" />
    <path d={`M1200 ${p[1] - 520} L${p[0] + 70} ${p[1] - 60}`} stroke={K.crimson} strokeWidth={140} strokeLinecap="round" />
    {[-30, 0, 30].map((d, i) => (
      <line key={i} x1={p[0] + 50} y1={p[1] - 40 + d * 0.3} x2={p[0] + d * 0.6} y2={p[1] + 18} {...ln} strokeWidth={22} />
    ))}
    <circle cx={p[0] + 40} cy={p[1] - 20} r={16} fill="#f2c230" stroke={K.white} strokeWidth={3} />
  </g>
);

const PALM: P = [790, 1060];
const COIN0: P = [790, 990];

// 0.0 · Frame 0: the coin is snatched back out of his palm; the question is on screen from the first frame.
export const Frame0: React.FC<S> = ({ t }) => {
  const k = ease(span(t, 0, 0.45));
  const c = lerpP(COIN0, [1180, 420], k);
  return (
    <Svg bg={NIGHT}>
      <Father t={t} palm={PALM} />
      <g opacity={1 - span(t, 0.4, 0.5)}>
        <Snatch p={[c[0], c[1] + 4]} />
        <Coin p={c} />
      </g>
      <Snow t={t} />
    </Svg>
  );
};
export const Frame0Text: React.FC<S> = () => <Caption text="His crime? *Being warm.*" y={210} size={104} />;

// 2.0 · From straight above: his head and shoulders never move; the moon shadow sweeps round like a sundial hand.
export const Sundial: React.FC<S> = ({ t }) => {
  const k = t / 1.9;
  const bg = `rgb(${lerp(8, 150, k * k)}, ${lerp(20, 80, k * k)}, ${lerp(60, 70, k * k)})`;
  const a = lerp(150, 400, ease(k));
  const C: P = [540, 1000];
  const ice = span(t, 0.3, 1.5);
  const sh = (d: number): P => [C[0] + Math.cos((a * Math.PI) / 180) * d, C[1] + Math.sin((a * Math.PI) / 180) * d];
  const side = (d: number, w: number): P => [sh(d)[0] - Math.sin((a * Math.PI) / 180) * w, sh(d)[1] + Math.cos((a * Math.PI) / 180) * w];
  return (
    <Svg bg={bg}>
      {Array.from({ length: 16 }, (_, i) => {
        const r = 150 + i * 60 + (1 - ice) * ((t * 50) % 60);
        const fr = clamp(ice * 16 - i);
        const pts: P[] = Array.from({ length: 73 }, (_, j) => {
          const th = (j / 72) * Math.PI * 2;
          const jag = fr * (j % 2 ? 8 : -8);
          return [C[0] + (r + jag) * Math.cos(th), C[1] + (r + jag) * Math.sin(th)];
        });
        return <path key={i} d={poly(pts, true)} fill="none" stroke={K.white} strokeWidth={3} opacity={0.5 + 0.3 * fr} />;
      })}
      <path d={poly([side(40, -95), side(760, -40), side(760, 40), side(40, 95)], true)} fill="#000" opacity={0.45} />
      <ellipse cx={C[0]} cy={C[1]} rx={170} ry={85} {...ln} fill={NIGHT} strokeWidth={6} />
      <circle cx={C[0]} cy={C[1]} r={70} {...ln} fill={NIGHT} strokeWidth={6} />
      <circle cx={C[0] + 160} cy={C[1] - 40} r={26} {...ln} />
      <Coin p={[C[0] + 160, C[1] - 40]} />
    </Svg>
  );
};

// 3.9 · The king's huge ringed finger points at a tiny light on the far shore.
export const Finger: React.FC<S> = ({ t }) => {
  const k = easeOut(span(t, 0, 0.35));
  const tip: P = lerpP([520, 1440], [700, 1230], k);
  return (
    <Svg bg={NIGHT}>
      <line x1={0} y1={1150} x2={1080} y2={1150} {...ln} strokeWidth={3} opacity={0.6} />
      <Water t={t} y0={1170} y1={1920} gap={40} o={0.35} />
      <circle cx={930} cy={1128} r={24} fill={K.orange} opacity={0.3} />
      <circle cx={930} cy={1128} r={6} fill={K.orange} />
      <path d={`M-200 2100 L${tip[0] - 380} ${tip[1] + 260}`} stroke={K.white} strokeWidth={420} strokeLinecap="round" />
      <path d={`M-200 2100 L${tip[0] - 380} ${tip[1] + 260}`} stroke={K.crimson} strokeWidth={410} strokeLinecap="round" />
      <ellipse cx={tip[0] - 300} cy={tip[1] + 200} rx={150} ry={110} {...ln} fill={NIGHT} strokeWidth={6} transform={`rotate(-35 ${tip[0] - 300} ${tip[1] + 200})`} />
      <path d={`M${tip[0] - 240} ${tip[1] + 140} L${tip[0]} ${tip[1]}`} stroke={K.white} strokeWidth={64} strokeLinecap="round" />
      <path d={`M${tip[0] - 240} ${tip[1] + 140} L${tip[0]} ${tip[1]}`} stroke={NIGHT} strokeWidth={54} strokeLinecap="round" />
      <ellipse cx={tip[0] - 150} cy={tip[1] + 88} rx={22} ry={40} fill="#f2c230" stroke={K.white} strokeWidth={4} transform={`rotate(-30 ${tip[0] - 150} ${tip[1] + 88})`} />
      <Snow t={t + 4} n={30} />
    </Svg>
  );
};

// 5.6 · The lamp up close, an icicle hanging from its own handle.
export const LampClose: React.FC<S> = ({ t }) => {
  const drip = (t * 1.3) % 1;
  return (
    <Svg bg={NIGHT}>
      <g transform="translate(540 1500) scale(3.2) translate(-540 -1500)">
        <Lamp x={540} y={1500} post={120} />
        <path d="M512 1296 Q540 1268 568 1296" {...ln} strokeWidth={2.5} />
        <path d="M562 1290 L566 1328 L570 1290 Z" fill={K.white} />
        <circle cx={566} cy={1332 + drip * 40} r={1.6} fill={K.white} opacity={1 - drip} />
      </g>
      <Snow t={t + 8} n={40} />
    </Svg>
  );
};

/** From low down: the girl in front, forty courtiers behind; `nod` is a wave position 0..1 or a frozen tilt. */
const Crowd: React.FC<{ wave: number; freeze?: number }> = ({ wave, freeze }) => {
  // Seen from low down: tall bodies lean in towards a vanishing point above the frame; small heads high up.
  const rows = [
    { n: 20, top: 300, dx: 0 },
    { n: 20, top: 470, dx: 28 },
  ];
  return (
    <g>
      {rows.map((r, ri) =>
        Array.from({ length: r.n }, (_, i) => {
          const x = -20 + r.dx + (i * 1120) / (r.n - 1);
          const xt = lerp(x, 540, 0.3);
          const tilt = freeze !== undefined ? freeze : Math.max(0, Math.sin(clamp((wave * 1.5 - x / 1080) * 2.4) * Math.PI));
          const hy = r.top - 40 + tilt * 46;
          return (
            <g key={`${ri}-${i}`}>
              <path d={poly([[x - 44, 1960], [x + 44, 1960], [xt + 22, r.top], [xt - 22, r.top]], true)} {...ln} fill={PALACE} strokeWidth={4} />
              <ellipse cx={xt + tilt * 8} cy={hy} rx={30} ry={34 - tilt * 6} {...ln} fill={PALACE} strokeWidth={4} />
              {tilt < 0.3 ? (
                <g opacity={1 - tilt / 0.3}>
                  <circle cx={xt - 10} cy={hy + 4} r={4} fill={K.white} />
                  <circle cx={xt + 10} cy={hy + 4} r={4} fill={K.white} />
                </g>
              ) : (
                <path d={`M${xt - 24} ${hy - 10} Q${xt} ${hy - 30} ${xt + 24} ${hy - 10}`} {...ln} strokeWidth={3} />
              )}
            </g>
          );
        }),
      )}
      <Figure x={540} y={2350} h={1450} w={0.3} fill={K.orange} />
      <circle cx={520} cy={1012} r={8} fill={K.black} />
      <circle cx={560} cy={1012} r={8} fill={K.black} />
    </g>
  );
};

// 6.6 · The nod runs through the forty from left to right; for a moment hers is the only face in view.
export const Nod: React.FC<S> = ({ t }) => (
  <Svg bg={PALACE}>
    <Crowd wave={t / 0.8} />
  </Svg>
);

// 17.1 · The same framing: the forty begin to nod for the king and freeze halfway.
export const Freeze: React.FC<S> = ({ t }) => (
  <Svg bg={PALACE}>
    <Crowd wave={0} freeze={0.45 * easeOut(span(t, 0, 0.12))} />
  </Svg>
);

const PotAt: React.FC<{ x: number; y: number; s: number; glasses?: boolean; rope?: boolean; bg?: string }> = ({ x, y, s, glasses, rope = true, bg = PALACE }) => (
  <g>
    {rope ? <line x1={x} y1={-100} x2={x} y2={y - 182 * s} {...ln} strokeWidth={4} /> : null}
    <path d={poly(at([x, y], s, POT), true)} {...ln} fill={bg} strokeWidth={5} />
    {glasses ? <Glasses x={x} y={y - 40 * s} s={s * 0.9} /> : null}
  </g>
);

// 9.0 · Palace: from the tiny fire the camera climbs the king (shoes, belt, spoon, chin, crown), empty wall, the pot.
export const Climb: React.FC<S> = ({ t }) => {
  const cam = -3650 * ease(span(t, 0.1, 1.75));
  const capO = span(t, 1.55, 1.75);
  return (
    <AbsoluteFill style={{ backgroundColor: PALACE }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={`translate(0 ${-cam})`}>
          {Array.from({ length: 40 }, (_, i) => (
            <line key={i} x1={0} y1={1900 - i * 160} x2={1080} y2={1900 - i * 160} stroke={K.white} strokeWidth={2} opacity={0.12} />
          ))}
          <Figure x={720} y={1800} h={3300} w={0.21} crown fill={PALACE} arm={150} />
          {/* belt, shoes and the spoon he already holds */}
          <line x1={470} y1={300} x2={970} y2={300} {...ln} strokeWidth={14} />
          <ellipse cx={610} cy={1790} rx={90} ry={30} {...ln} fill={PALACE} />
          <ellipse cx={830} cy={1790} rx={90} ry={30} {...ln} fill={PALACE} />
          <line x1={490} y1={-450} x2={490} y2={-800} {...ln} strokeWidth={10} />
          <ellipse cx={490} cy={-830} rx={36} ry={50} {...ln} fill={PALACE} />
          <Fire x={330} y={1800} t={t} s={0.6} />
          <Figure x={160} y={1800} h={420} fill={K.orange} />
          <Cat x={440} y={1800} s={0.9} />
          <PotAt x={540} y={-2950} s={1.4} />
        </g>
      </svg>
      <Caption text="Cooking time: *400 years*" y={1520} size={80} o={capO} />
    </AbsoluteFill>
  );
};

// 11.2 · Macro inside the pot: one dry grain; a speck of dust lands on it; a huge lens slides in over it.
export const Rice: React.FC<S> = ({ t }) => {
  const dust = lerpP([620, 200], [560, 920], easeOut(span(t, 0.05, 0.35)));
  const lens = lerp(-700, 540, ease(span(t, 0.4, 0.8)));
  return (
    <Svg bg="#120c0a">
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M-100 ${1500 + i * 120} Q540 ${1250 + i * 120} 1180 ${1500 + i * 120}`} fill="none" stroke={K.white} strokeWidth={3} opacity={0.25} />
      ))}
      <ellipse cx={540} cy={1000} rx={250} ry={105} fill="#efe6d2" stroke={K.white} strokeWidth={6} transform="rotate(-18 540 1000)" />
      <path d="M380 1010 Q520 940 690 930" fill="none" stroke="#b9ab90" strokeWidth={6} />
      <circle cx={dust[0]} cy={dust[1]} r={7} fill="#6b5b4b" />
      <circle cx={lens} cy={1000} r={470} fill={K.white} opacity={0.08} />
      <circle cx={lens} cy={1000} r={470} fill="none" stroke={K.white} strokeWidth={22} />
    </Svg>
  );
};

// 12.0 · She gravely puts small round glasses on the pot, facing the fire, and straightens one arm with a finger.
export const GlassesOn: React.FC<S> = ({ t }) => {
  const k = ease(span(t, 0, 0.7));
  const g = lerpP([540, 1000], [540, 1150], k);
  const s = lerp(9, 2.4, k);
  const fix = span(t, 0.9, 1.15);
  return (
    <Svg bg={PALACE}>
      <line x1={540} y1={-50} x2={540} y2={760} {...ln} strokeWidth={5} />
      <path d={poly(at([540, 1240], 2.9, POT), true)} {...ln} fill={PALACE} strokeWidth={6} />
      <circle cx={540} cy={1900} r={60} fill={K.orange} opacity={0.35} />
      <circle cx={540} cy={1900} r={14} fill={K.orange} />
      <g transform={`rotate(${8 * (1 - k)} ${g[0]} ${g[1]})`}>
        <Glasses x={g[0]} y={g[1]} s={s} />
      </g>
      <line x1={-40} y1={1500} x2={300} y2={1500} stroke={K.orange} strokeWidth={90} strokeLinecap="round" />
      <line x1={300 + fix * 10} y1={1500} x2={lerp(380, 520, fix) - 40 * (1 - k)} y2={lerp(1340, 1170, fix)} {...ln} strokeWidth={26} />
    </Svg>
  );
};

// 13.4 · The king points at the gap, furious; the cat moves closer to the fire.
export const KingPoints: React.FC<S> = ({ t }) => {
  const shake = 6 * Math.sin(t * 40) * span(t, 0.1, 0.3);
  const cat = lerp(250, 410, ease(span(t, 0.3, 1.3)));
  return (
    <Svg bg={PALACE}>
      <PotAt x={540} y={420} s={1} glasses />
      <Fire x={540} y={1780} t={t} s={0.7} />
      <Figure x={860} y={2050} h={1650} w={0.36} crown fill={PALACE} arm={200 + shake} head={-8} />
      <Figure x={180} y={1800} h={430} fill={K.orange} />
      <Cat x={cat} y={1800} s={0.8} />
    </Svg>
  );
};

// 15.0 · The punch line, the screenshot frame: the pot in its glasses, the small fire, the words in the gap.
export const Punch: React.FC<S> = ({ t }) => (
  <AbsoluteFill style={{ backgroundColor: PALACE }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <PotAt x={540} y={520} s={1.5} glasses />
      <Fire x={540} y={1700} t={t} s={0.9} />
      <g transform="rotate(-12 1000 2300)">
        <Figure x={1000} y={2300} h={1300} w={0.36} crown fill={PALACE} head={-20} />
      </g>
      <Figure x={150} y={1760} h={460} fill={K.orange} />
      <Cat x={420} y={1760} s={0.8} />
    </svg>
    <Caption text="Oh." y={640} size={130} o={span(t, 0.25, 0.3)} />
    <Caption text="Distance *matters?*" y={790} size={130} o={span(t, 0.6, 0.65)} />
  </AbsoluteFill>
);

// 17.5 · The coin falls into the same wet palm on "served"; it bounces and is still in the air at the loop.
export const CoinBack: React.FC<S> = ({ t }) => {
  const LAND = 1.65;
  const fall = span(t, LAND - 0.45, LAND);
  const up = Math.max(0, t - LAND);
  const p: P =
    t < LAND
      ? [PALM[0], lerp(-80, PALM[1] - 30, fall * fall)]
      : [PALM[0], PALM[1] - 30 - (897 * up - 1000 * up * up)]; // high at 0.45 s, back at frame 0's height at the loop
  return (
    <Svg bg={NIGHT}>
      <Father t={t + 2} palm={PALM} />
      {t > LAND - 0.45 ? <Coin p={[p[0], Math.min(p[1], PALM[1] - 30)]} spin={t * 9} /> : null}
      <Snow t={t + 12} />
    </Svg>
  );
};
export const CoinText: React.FC<S> = ({ t }) => (
  <>
    <Caption text="The king made the rule." y={200} size={92} o={span(t, 0.1, 0.15)} />
    <Caption text="She *served* it." y={400} size={92} o={span(t, 1.4, 1.45)} />
  </>
);

// THE TURN lives in Turn.tsx; Soul and Slate are re-exported for Film.tsx.
export { Slate, Soul };
