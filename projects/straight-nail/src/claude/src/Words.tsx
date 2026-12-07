// Two voices. Line 1 is the standard model: small white caps, centred under
// the board, its second half stamped by the hit. The finale is ours: huge
// Inter Tight 800, left-aligned, only the verb "Draw" in orange. "Don't bend."
// bursts out of the spark's landing point; the spark then writes "Draw your
// own picture." and comes to rest as its full stop.

import { loadFont } from "@remotion/google-fonts/InterTight";
import { measureText } from "@remotion/layout-utils";
import { useEffect, useMemo, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { PX, W, spline, toPath, v } from "./curves";
import {
  type Vec,
  clamp,
  dampedSettle,
  hash01,
  inCubic,
  lerp,
  outBack,
  outCubic,
  progress,
  smooth,
} from "./math";

const { fontFamily, waitUntilDone } = loadFont("normal", {
  weights: ["600", "800"],
  subsets: ["latin"],
});

const ORANGE = "#ff6a00";
const WHITE = "#ffffff";

// Line 1, in reference units (941 wide).
const L1 = ["THE MORE HONEST YOU ARE,", "THE MORE PAIN YOU GET."];
const L1_TRACK = 0.14; // em
const L1_MAX = 44; // ≈ 50 px on the 1080 frame
const L1_FIT = 800; // widest line at most this wide
const L1_Y = [1206, 1260];

// Finale.
const F_SIZE = 90;
const F_X = 76;
const F_Y = [1068, 1152, 1236];
const F_TEXT = ["Don't bend.", "Draw your own", "picture"];
const F_TRACK = "-0.02em";
const DOT = 0.075 * F_SIZE; // the full stop's radius
const MID = 0.34 * F_SIZE; // from the baseline up to the middle of the x-height

/** When the finale's events happen (film seconds). */
export const WORDS = {
  dive: 21.35,
  land: 21.65,
  hop: 22.25,
  line2: 22.5,
  end2: 23.25,
  line3: 23.45,
  end3: 23.95,
  stop: 24.2,
  cool: 24.8,
};
const T = WORDS;

const useFont = () => {
  const [handle] = useState(() => delayRender("Loading Inter Tight"));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    waitUntilDone().then(() => {
      setReady(true);
      continueRender(handle);
    });
  }, [handle]);
  return ready;
};

const prefixWidths = (text: string, size: number, weight: number, track: string) =>
  Array.from({ length: text.length + 1 }, (_, i) =>
    i
      ? measureText({
          text: text.slice(0, i).replace(/ /g, " "),
          fontFamily,
          fontSize: size,
          fontWeight: weight,
          letterSpacing: track,
        }).width
      : 0,
  );

const gauss = (d: number, s: number) => Math.exp(-(d * d) / (2 * s * s));

/**
 * Line 1. `a` reveals the first half left to right, `b` stamps the second
 * half, `wave` is the radius of the hit's wave running out from the centre,
 * `out` lets the letters sink and fade.
 */
export const Line1: React.FC<{ a: number; b: number; wave: number; out?: number }> = ({
  a,
  b,
  wave,
  out = 0,
}) => {
  const ready = useFont();
  const lay = useMemo(() => {
    if (!ready) return null;
    const track = `${L1_TRACK}em`;
    const raw = Math.max(
      ...L1.map((t) => prefixWidths(t, L1_MAX, 600, track)[t.length]),
    );
    const size = Math.min(L1_MAX, (L1_MAX * L1_FIT) / raw);
    return L1.map((t) => {
      const w = prefixWidths(t, size, 600, track);
      // Tracking adds space after the last letter too; centre on the ink.
      const total = w[t.length] - size * L1_TRACK;
      return { size, w, x0: W / 2 - total / 2 };
    });
  }, [ready]);
  if (!lay || out >= 1) return null;
  return (
    <g fill={WHITE} style={{ fontFamily, fontWeight: 600, whiteSpace: "pre" }}>
      {L1.map((text, n) => {
        const { size, w, x0 } = lay[n];
        const count = text.length;
        return [...text].map((c, i) => {
          // First half: letters appear left to right. Second: all at once, stamped.
          const show = n
            ? clamp(b)
            : clamp((a * (count + 6) - i) / 6);
          if (show <= 0) return null;
          const cx = x0 + (w[i] + w[i + 1]) / 2;
          const d = Math.abs(cx - W / 2);
          const lift = n === 1 && wave > 0 ? -9 * gauss(d - wave, 80) : 0;
          const stamp = n === 1 ? 1 + 0.35 * (1 - outCubic(clamp(b))) : 1;
          const sink = out * out * (40 + 50 * hash01(i * 7 + n * 101));
          const cy = L1_Y[n] - size * 0.35;
          return (
            <text
              key={`${n}-${i}`}
              x={x0 + w[i]}
              y={L1_Y[n] + lift + sink}
              fontSize={size}
              opacity={show * (1 - out)}
              transform={
                stamp !== 1
                  ? `translate(${W / 2} ${cy}) scale(${stamp}) translate(${-W / 2} ${-cy})`
                  : undefined
              }
            >
              {c}
            </text>
          );
        });
      })}
    </g>
  );
};

const layout = () =>
  F_TEXT.map((t) => prefixWidths(t, F_SIZE, 800, F_TRACK));
type Layout = ReturnType<typeof layout>;

/** Where the spark lands: the middle of "Don't bend.". */
const landing = (L: Layout): Vec =>
  v(F_X + L[0][L[0].length - 1] / 2, F_Y[0] - MID);
const lineStart = (n: number) => v(F_X - 10, F_Y[n] - MID);
const lineEnd = (L: Layout, n: number) =>
  v(F_X + L[n][L[n].length - 1] + 12, F_Y[n] - MID);
const dotAt = (L: Layout) =>
  v(F_X + L[2][L[2].length - 1] + DOT + 2, F_Y[2] - DOT);

const bob = (x: number) => Math.sin(x / 24) * 7;

/** The spark in screen units, from its dive down the stem to the full stop. */
const sparkAt = (t: number, L: Layout, from: Vec): Vec => {
  const land = landing(L);
  if (t <= T.land) {
    const u = inCubic(progress(t, T.dive, T.land));
    return spline(
      [
        from,
        v(from.x, from.y + 228),
        v(from.x, from.y + 300),
        v(lerp(from.x, land.x, 0.6), land.y - 60),
        land,
      ],
      u,
    );
  }
  if (t <= T.hop) {
    // Hovers where it struck, with a small rebound.
    const s = dampedSettle(t - T.land, 2.2, 5);
    return v(land.x, land.y - 26 * Math.abs(s));
  }
  const s2 = lineStart(1);
  if (t <= T.line2) {
    const u = smooth(progress(t, T.hop, T.line2));
    return v(lerp(land.x, s2.x, u), lerp(land.y, s2.y, u) - Math.sin(Math.PI * u) * 90);
  }
  const e2 = lineEnd(L, 1);
  if (t <= T.end2) {
    const x = lerp(s2.x, e2.x, progress(t, T.line2, T.end2));
    return v(x, s2.y + bob(x - s2.x));
  }
  const a = v(e2.x, s2.y + bob(e2.x - s2.x));
  const s3 = lineStart(2);
  if (t <= T.line3)
    return spline(
      [a, v(e2.x + 30, (a.y + s3.y) / 2), v(F_X + 120, s3.y - 36), s3],
      smooth(progress(t, T.end2, T.line3)),
    );
  const e3 = lineEnd(L, 2);
  if (t <= T.end3) {
    const x = lerp(s3.x, e3.x, progress(t, T.line3, T.end3));
    return v(x, s3.y + bob(x - s3.x));
  }
  const b = v(e3.x, s3.y + bob(e3.x - s3.x));
  const dot = dotAt(L);
  const u = progress(t, T.end3, T.stop);
  return v(lerp(b.x, dot.x, smooth(u)), lerp(b.y, dot.y, u * u) - Math.sin(Math.PI * u) * 30);
};

const hot = (cool: number) =>
  `rgb(255, ${Math.round(lerp(106, 255, cool))}, ${Math.round(lerp(0, 255, cool))})`;

export const Finale: React.FC<{ t: number; from: Vec }> = ({ t, from }) => {
  const ready = useFont();
  const L = useMemo(() => (ready ? layout() : null), [ready]);
  if (!L || t < T.dive) return null;

  const land = landing(L);
  const style = {
    fontFamily,
    fontWeight: 800,
    fontSize: F_SIZE,
    letterSpacing: F_TRACK,
    whiteSpace: "pre" as const,
  };

  // "Don't bend." bursts out of the landing point, centre letters first.
  const first = F_TEXT[0];
  const centre = (first.length - 1) / 2;
  const breath = 1 + 0.06 * dampedSettle(t - T.land - 0.3, 1.4, 3.2);
  const burst =
    t >= T.land ? (
      <g
        style={style}
        transform={`translate(${land.x} ${land.y}) scale(${breath}) translate(${-land.x} ${-land.y})`}
      >
        {[...first].map((c, i) => {
          const start = T.land + 0.018 * Math.abs(i - centre);
          const p = progress(t, start, start + 0.42);
          if (p <= 0 || c === " ") return null;
          const e = outBack(p, 2.2);
          const cx = F_X + (L[0][i] + L[0][i + 1]) / 2;
          const cy = F_Y[0] - MID;
          const ox = (land.x - cx) * (1 - e);
          const oy = (land.y - cy) * (1 - e);
          const sc = lerp(0.15, 1, Math.min(1.2, e));
          const cool = smooth(progress(t, start + 0.45, start + 1.1));
          return (
            <text
              key={i}
              x={F_X + L[0][i]}
              y={F_Y[0]}
              fill={hot(cool)}
              transform={`translate(${ox + cx} ${oy + cy}) scale(${sc}) translate(${-cx} ${-cy})`}
            >
              {c}
            </text>
          );
        })}
      </g>
    ) : null;
  const ringP = progress(t, T.land, T.land + 0.55);
  const ring =
    ringP > 0 && ringP < 1 ? (
      <circle
        cx={land.x}
        cy={land.y}
        r={lerp(26, 290, outCubic(ringP))}
        fill="none"
        stroke={ORANGE}
        strokeWidth={lerp(4, 1.5, ringP) * PX}
        strokeOpacity={1 - ringP}
      />
    ) : null;

  // "Draw your own picture." written behind the spark.
  const written = [1, 2].map((n) => {
    const [a, b] = n === 1 ? [T.line2, T.end2] : [T.line3, T.end3];
    if (t < a) return null;
    const w = L[n];
    const total = w[w.length - 1];
    return (
      <text key={n} x={F_X} y={F_Y[n]} style={style}>
        {[...F_TEXT[n]].map((c, i) => {
          const born = lerp(a, b, (w[i] + w[i + 1]) / 2 / (total + 22));
          const on = progress(t, born, born + 0.07);
          const cool = smooth(progress(t, born + 0.12, born + 0.75));
          const keep = n === 1 && i < 4; // "Draw"
          return (
            <tspan key={i} fill={keep ? ORANGE : hot(cool)} fillOpacity={on}>
              {c}
            </tspan>
          );
        })}
      </text>
    );
  });

  // The spark itself, with a short trail; it ends as the full stop.
  const p = sparkAt(t, L, from);
  const parked = progress(t, T.end3, T.stop);
  const cool = smooth(progress(t, T.stop, T.cool));
  const trail = Array.from({ length: 25 }, (_, k) =>
    sparkAt(Math.max(T.dive, t - k / 240), L, from),
  );
  const landed = progress(t, T.land, T.land + 0.12);
  const squash = t > T.land && t < T.hop ? 1 + 0.5 * Math.max(0, dampedSettle(t - T.land, 2.2, 5)) : 1;
  const r = lerp(lerp(9, 7.5, landed), DOT, outCubic(parked));
  const glow = (1 - parked * 0.7) * (1 - cool);
  return (
    <g>
      {ring}
      {burst}
      {written}
      {trail.slice(1).map((q, k) => (
        <path
          key={k}
          d={toPath([trail[k], q])}
          stroke={ORANGE}
          strokeLinecap="round"
          strokeWidth={lerp(6, 1.5, k / 24) * PX}
          strokeOpacity={0.8 * Math.pow(1 - k / 24, 1.5) * (1 - parked)}
        />
      ))}
      {glow > 0.01 ? (
        <circle cx={p.x} cy={p.y} r={r * 4} fill="url(#glow)" opacity={glow} />
      ) : null}
      <ellipse
        cx={p.x}
        cy={p.y + (r * (1 - 1 / squash)) / 2}
        rx={r * squash}
        ry={r / squash}
        fill={hot(cool)}
      />
    </g>
  );
};
