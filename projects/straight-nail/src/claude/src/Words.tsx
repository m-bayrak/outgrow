// Two voices. Line 1 is the standard model: small white caps, centred under
// the board, its second half stamped by the hit. The finale is ours: huge
// Inter Tight 800, left-aligned, only the verb "Draw" in orange.

import { loadFont } from "@remotion/google-fonts/InterTight";
import { measureText } from "@remotion/layout-utils";
import { useEffect, useMemo, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { W } from "./curves";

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
const F_LINES: { text: string; orange?: [number, number] }[] = [
  { text: "Don't bend." },
  { text: "Draw your own", orange: [0, 4] },
  { text: "picture." },
];
const F_TRACK = "-0.02em";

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
          text: text.slice(0, i).replace(/ /g, " "),
          fontFamily,
          fontSize: size,
          fontWeight: weight,
          letterSpacing: track,
        }).width
      : 0,
  );

const gauss = (d: number, s: number) => Math.exp(-(d * d) / (2 * s * s));

/** Line 1. `wave` is the radius of the hit's wave running out from the centre. */
export const Line1: React.FC<{ a: number; b: number; wave: number }> = ({
  a,
  b,
  wave,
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
  if (!lay) return null;
  return (
    <g fill={WHITE} style={{ fontFamily, fontWeight: 600, whiteSpace: "pre" }}>
      {L1.map((text, n) => {
        const show = n ? b : a;
        if (show <= 0) return null;
        const { size, w, x0 } = lay[n];
        return [...text].map((c, i) => {
          const cx = x0 + (w[i] + w[i + 1]) / 2;
          const d = Math.abs(cx - W / 2);
          const lift = n === 1 && wave > 0 ? -9 * gauss(d - wave, 80) : 0;
          return (
            <text
              key={`${n}-${i}`}
              x={x0 + w[i]}
              y={L1_Y[n] + lift}
              fontSize={size}
              opacity={show}
            >
              {c}
            </text>
          );
        });
      })}
    </g>
  );
};

export const Finale: React.FC = () => {
  const ready = useFont();
  if (!ready) return null;
  return (
    <g
      style={{
        fontFamily,
        fontWeight: 800,
        fontSize: F_SIZE,
        letterSpacing: F_TRACK,
        whiteSpace: "pre",
      }}
    >
      {F_LINES.map((l, n) => (
        <text key={n} x={F_X} y={F_Y[n]} fill={WHITE}>
          {l.orange ? (
            <>
              <tspan fill={ORANGE}>{l.text.slice(...l.orange)}</tspan>
              {l.text.slice(l.orange[1])}
            </>
          ) : (
            l.text
          )}
        </text>
      ))}
    </g>
  );
};
