// SHOT 3 (1.8–2.3 s): a 0.5 s contrast cut into the red dimension, built from
// Codex's clean plate of concept B (public/f3/pebbles-f3-bag-plate.png; the bag
// from above in white lines, without soul, orange or pebbles; prompt in
// prompts/2026-12-14-pebbles-shot03-plate.md). The plate is scaled down so the
// tassels stay clear of the phone's right-edge buttons. Everything that moves is
// code: the plate is resampled per pixel into a canvas, so the soul's press dents
// the lines and a ripple bends them (displacement), and the white lines turn
// orange where the strike and the ripple pass (tint by line coverage). The soul,
// its sparks and the two pebbles (frame 0's drawing) are drawn on top.
// (Earlier takes drew the bag as coded rings, studies q4 and q5.)

import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

type Vec = { x: number; y: number };
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const inCubic = (x: number) => Math.pow(clamp(x), 3);
/** Seeded hash in [0, 1). */
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const RED: [number, number, number] = [0x8a, 0x0c, 0x13];
const ORANGE_RGB: [number, number, number] = [0xff, 0x6a, 0x00];
const ORANGE = "#ff6a00";

// The plate and where it sits: its bag (x 0–1438, y 560–1944 of 1440 × 2560)
// lands at x 58–942, y 551–1402 of the 1080 × 1920 frame.
const PLATE = { file: "f3/pebbles-f3-bag-plate.png", w: 1440, h: 2560 };
const K = 0.615;
const O: Vec = { x: 58, y: 207 };
const fromPlate = (x: number, y: number): Vec => ({ x: O.x + x * K, y: O.y + y * K });

// The pebbles side by side in the empty middle of the rings, as in concept B.
const PEB: Vec[] = [fromPlate(582, 1262), fromPlate(812, 1318)];
const PEB_ROT = [-14, -9];
const PEB_W = 143;
const PEB_IMG = { file: "f0/png/pebble.png", size: [1024, 1024], box: [354, 399, 669, 627] } as const;

// The strike: the soul hits the rim at the upper left, as in concept B.
const STRIKE_T = -0.05; // a moment before the cut, so frame 0 is already action
const HIT = fromPlate(138, 930);
const HIT_DIR = { x: -0.86, y: -0.51 }; // outward from the bag at the hit
const IN_DIR = { x: -HIT_DIR.x, y: -HIT_DIR.y };
const soulPos = (t: number): Vec => {
  const dt = t - STRIKE_T;
  if (dt < 0) {
    const k = clamp(-dt / 0.25);
    return { x: HIT.x + HIT_DIR.x * 520 * inCubic(k), y: HIT.y + HIT_DIR.y * 520 * inCubic(k) - 120 * inCubic(k) };
  }
  // a press into the rim, then a small recoil
  const depth = 34 * outCubic(dt / 0.08) * (1 - 0.5 * outCubic((dt - 0.08) / 0.3));
  return { x: HIT.x + IN_DIR.x * depth, y: HIT.y + IN_DIR.y * depth };
};
// The dent the soul's body makes: lines pushed inward, never crossing
// (the slope of the push stays well under 1).
const DENT_SIGMA = 105;
const dentAmp = (t: number) => {
  const dt = t - STRIKE_T;
  return dt <= 0 ? 0 : 52 * outCubic(dt / 0.06) * (1 - 0.55 * outCubic((dt - 0.08) / 0.35));
};
// The ripple: a ring rolling inward from the hit, bending and tinting the lines.
const WAVE_SPEED = 1500;
const WAVE_AMP = 13;
const WAVE_SIGMA = 50;
const TINT_SIGMA = 85;

// Camera: a shake at the cut, a slight push-in that keeps the tassels in frame.
const C: Vec = { x: 540, y: 1000 };
const camera = (t: number) => {
  const zoom = 1 + 0.03 * outCubic(t / 0.5);
  const sh = 9 * Math.exp(-Math.max(0, t - STRIKE_T) / 0.05);
  return { zoom, shake: { x: sh * Math.sin(t * 190), y: sh * Math.cos(t * 150) } };
};

// The plate's line coverage (from its green channel), loaded once.
let plateCov: Uint8ClampedArray | null = null;
let plateLoad: Promise<void> | null = null;
const loadPlate = () =>
  (plateLoad ??= new Promise<void>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = PLATE.w;
      c.height = PLATE.h;
      const g = c.getContext("2d")!;
      g.drawImage(img, 0, 0);
      const rgba = g.getImageData(0, 0, PLATE.w, PLATE.h).data;
      const cov = new Uint8ClampedArray(PLATE.w * PLATE.h);
      // the plate's ground has green ≈ 2, its lines 255
      for (let i = 0; i < cov.length; i++) cov[i] = clamp((rgba[i * 4 + 1] - 6) / 240) * 255;
      plateCov = cov;
      resolve();
    };
    img.onerror = reject;
    img.src = staticFile(PLATE.file);
  }));

/** Bilinear line coverage of the plate at plate coordinates, 0–1. */
const coverage = (cov: Uint8ClampedArray, x: number, y: number) => {
  if (x < 0 || y < 0 || x >= PLATE.w - 1 || y >= PLATE.h - 1) return 0;
  const x0 = x | 0;
  const y0 = y | 0;
  const fx = x - x0;
  const fy = y - y0;
  const i = y0 * PLATE.w + x0;
  const top = cov[i] + (cov[i + 1] - cov[i]) * fx;
  const bot = cov[i + PLATE.w] + (cov[i + PLATE.w + 1] - cov[i + PLATE.w]) * fx;
  return (top + (bot - top) * fy) / 255;
};

const drawFrame = (canvas: HTMLCanvasElement, t: number) => {
  const cov = plateCov!;
  const W = canvas.width;
  const H = canvas.height;
  const g = canvas.getContext("2d")!;
  const out = g.createImageData(W, H);
  const px = out.data;
  const cam = camera(t);
  const soul = soulPos(t);
  const dt = t - STRIKE_T;
  const dent = dentAmp(t);
  const front = WAVE_SPEED * Math.max(0, dt);
  const decay = Math.exp(-Math.max(0, dt) * 1.6);
  const flashDecay = Math.exp(-Math.max(0, dt) * 2.2);
  const inv = 1 / cam.zoom;
  const invK = 1 / K;
  for (let y = 0; y < H; y++) {
    const qy0 = C.y + (y - C.y - cam.shake.y) * inv;
    for (let x = 0; x < W; x++) {
      let qx = C.x + (x - C.x - cam.shake.x) * inv;
      let qy = qy0;
      let orange = 0;
      if (dt > 0) {
        // the dent around the soul's body
        const sx = qx - soul.x;
        const sy = qy - soul.y;
        const s2 = sx * sx + sy * sy;
        if (s2 < 9 * DENT_SIGMA * DENT_SIGMA) {
          const k = Math.exp(-s2 / (DENT_SIGMA * DENT_SIGMA));
          qx -= IN_DIR.x * dent * k;
          qy -= IN_DIR.y * dent * k;
        }
        // the ripple rolling inward, and the flash at the contact
        const hx = qx - HIT.x;
        const hy = qy - HIT.y;
        const d = Math.sqrt(hx * hx + hy * hy) || 1;
        const off = d - front;
        if (Math.abs(off) < 3 * TINT_SIGMA) {
          const e = Math.exp(-(off * off) / (WAVE_SIGMA * WAVE_SIGMA)) * decay;
          qx -= (hx / d) * WAVE_AMP * e;
          qy -= (hy / d) * WAVE_AMP * e;
          orange = Math.exp(-(off * off) / (TINT_SIGMA * TINT_SIGMA)) * decay * 1.25;
        }
        if (d < 520) orange = Math.max(orange, Math.exp(-(d * d) / (230 * 230)) * flashDecay * 1.3);
      }
      const a = coverage(cov, (qx - O.x) * invK, (qy - O.y) * invK);
      const o = clamp(orange);
      const j = (y * W + x) * 4;
      // flat red ground; the lines white, turning orange
      px[j] = RED[0] + (lerp(255, ORANGE_RGB[0], o) - RED[0]) * a;
      px[j + 1] = RED[1] + (lerp(255, ORANGE_RGB[1], o) - RED[1]) * a;
      px[j + 2] = RED[2] + (lerp(255, ORANGE_RGB[2], o) - RED[2]) * a;
      px[j + 3] = 255;
    }
  }
  g.putImageData(out, 0, 0);
};

// Sparks from the strike: seeded, a pure function of time since the strike.
const sparks = (t: number) => {
  const dt = t - STRIKE_T;
  if (dt <= 0 || dt > 0.45) return [];
  const base = Math.atan2(HIT_DIR.y, HIT_DIR.x);
  return Array.from({ length: 10 }, (_, k) => {
    const a = base + (hash(k + 1) - 0.5) * 2.4;
    const v = 900 + 600 * hash(k + 11);
    const travel = (v / 4) * (1 - Math.exp(-4 * dt));
    const x = HIT.x + Math.cos(a) * travel;
    const y = HIT.y + Math.sin(a) * travel + 300 * dt * dt;
    const len = 26 + 20 * hash(k + 21);
    return { x1: x, y1: y, x2: x - Math.cos(a) * len, y2: y - Math.sin(a) * len, o: clamp(1 - dt / 0.4) };
  });
};

export const RedBag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(plateCov !== null);
  const [handle] = useState(() => (plateCov ? null : delayRender("Loading the SHOT 3 plate")));

  useLayoutEffect(() => {
    if (ready) return;
    loadPlate().then(() => setReady(true));
  }, [ready]);

  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    drawFrame(ref.current, t);
    if (handle !== null) continueRender(handle);
  }, [ready, t, handle]);

  const cam = camera(t);
  // the same camera as the canvas: screen = C + zoom · (scene − C) + shake
  const camT = `translate(${C.x + cam.shake.x}px, ${C.y + cam.shake.y}px) scale(${cam.zoom}) translate(${-C.x}px, ${-C.y}px)`;
  const soul = soulPos(t);
  const sp = sparks(t);
  // the pebbles rattle when the ripple reaches them
  const rattle = PEB.map((p, k) => {
    const d = Math.hypot(p.x - HIT.x, p.y - HIT.y);
    const dt = t - STRIKE_T - d / WAVE_SPEED;
    if (dt <= 0) return { x: 0, y: 0, r: 0 };
    const s = Math.exp(-dt * 10) * Math.sin(dt * 60 + k);
    return { x: ((p.x - HIT.x) / d) * 9 * s, y: ((p.y - HIT.y) / d) * 9 * s, r: 5 * s };
  });
  const [x0, y0, x1, y1] = PEB_IMG.box;
  const ps = PEB_W / (x1 - x0);

  return (
    <AbsoluteFill style={{ backgroundColor: `rgb(${RED.join(",")})` }}>
      <canvas ref={ref} width={width} height={height} style={{ position: "absolute", inset: 0 }} />
      <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform: camT }}>
        {PEB.map((p, k) => (
          <Img
            key={k}
            src={staticFile(PEB_IMG.file)}
            style={{
              position: "absolute",
              left: p.x + rattle[k].x - ((x0 + x1) / 2) * ps,
              top: p.y + rattle[k].y - ((y0 + y1) / 2) * ps,
              width: PEB_IMG.size[0] * ps,
              height: PEB_IMG.size[1] * ps,
              transform: `rotate(${PEB_ROT[k] + rattle[k].r}deg)`,
            }}
          />
        ))}
        <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>
          {sp.map((s, k) => (
            <line key={k} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={ORANGE} strokeWidth={4} strokeLinecap="round" opacity={s.o} />
          ))}
          <g transform={`translate(${soul.x.toFixed(1)} ${soul.y.toFixed(1)})`}>
            <circle r={80} fill={ORANGE} opacity={0.55} filter="url(#glow)" />
            <circle r={24} fill={ORANGE} />
            <circle r={9} fill="#fff3e6" />
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};
