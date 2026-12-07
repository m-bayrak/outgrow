import { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { H, toPath, W } from "./curves";
import { type Vec, clamp } from "./math";
import { boardLines } from "./board";
import {
  FACE_RX,
  FACE_RY,
  FACE_TOP,
  type HammerPose,
  faceBands,
  faceRings,
  handle,
  headLines,
} from "./hammer";
import { HEAD_RX, type NailShape, alongNail, nailShape } from "./nail";
import { type Scene, type Soul, scene } from "./scene";
import { wings } from "./wings";
import { Finale, Line1 } from "./Words";

const ORANGE = "#ff6a00";
const WHITE = "#ffffff";
/** Stroke in output pixels: constant on screen whatever the camera does. */
const STROKE = 2.4;

const lineProps = {
  fill: "none",
  strokeWidth: STROKE,
  vectorEffect: "non-scaling-stroke" as const,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type Run = { from: number; to: number; level: number };

/** Split a heat profile into runs of constant quantised intensity (6 levels). */
const hotRuns = (heat: number[]): Run[] => {
  const runs: Run[] = [];
  let cur: Run | null = null;
  for (let i = 0; i < heat.length; i++) {
    const level = Math.round(clamp(heat[i]) * 6);
    if (cur && level === cur.level) cur.to = i;
    else {
      if (cur && cur.level > 0) runs.push(cur);
      cur = { from: Math.max(0, i - 1), to: i, level };
    }
  }
  if (cur && cur.level > 0) runs.push(cur);
  return runs;
};

/** A white line with orange runs on top where it is hot. */
const Lit: React.FC<{ pts: Vec[]; heat?: number[] }> = ({ pts, heat }) => (
  <>
    <path d={toPath(pts)} stroke={WHITE} {...lineProps} />
    {(heat ? hotRuns(heat) : []).map((r, k) => (
      <path
        key={k}
        d={toPath(pts.slice(r.from, r.to + 1))}
        stroke={ORANGE}
        strokeOpacity={r.level / 6}
        {...lineProps}
        strokeLinecap="butt"
      />
    ))}
  </>
);

/** The hot parts of lines, for the halo. */
const hotParts = (lines: { pts: Vec[]; heat: number[] }[]) =>
  lines.flatMap((l) =>
    hotRuns(l.heat).map((r) => ({ pts: l.pts.slice(r.from, r.to + 1), a: r.level / 6 })),
  );

/** Soft orange halo behind hot lines. */
const Halo: React.FC<{ paths: { pts: Vec[]; a: number }[]; width: number }> = ({
  paths,
  width,
}) => (
  <g filter="url(#halo)">
    {paths.map((p, k) =>
      p.a > 0.02 ? (
        <path
          key={k}
          d={toPath(p.pts)}
          stroke={ORANGE}
          strokeOpacity={p.a * 0.35}
          {...lineProps}
          strokeWidth={width}
        />
      ) : null,
    )}
  </g>
);

const NailHead: React.FC<{ s: NailShape; heat: number }> = ({ s, heat }) => {
  const deg = (s.tipAngle * 180) / Math.PI;
  const ry = s.headRy;
  const stroke = heat > 0.02 ? ORANGE : WHITE;
  return (
    <g transform={`translate(${s.tip.x} ${s.tip.y}) rotate(${deg})`}>
      {heat > 0.02 ? (
        <ellipse cx={0} cy={-5} rx={HEAD_RX * 1.5} ry={ry * 2.2} fill="url(#glow)" opacity={heat} />
      ) : null}
      {/* A black disc hides the shaft behind the head. */}
      <ellipse cx={0} cy={-5} rx={HEAD_RX} ry={ry} fill="#000" />
      <ellipse cx={0} cy={-1} rx={HEAD_RX} ry={ry} stroke={WHITE} {...lineProps} />
      {[1, 0.8, 0.6, 0.4, 0.2].map((f, k) => (
        <ellipse
          key={k}
          cx={0}
          cy={-6}
          rx={HEAD_RX * f}
          ry={ry * f}
          stroke={k === 0 ? WHITE : stroke}
          strokeOpacity={k === 0 ? 1 : 1}
          {...lineProps}
        />
      ))}
    </g>
  );
};

const Hammer: React.FC<{ p: HammerPose }> = ({ p }) => {
  const h = useMemo(() => handle(p.length, p.halfWidth, p.taper), [p]);
  const L = headLines[0];
  const R = headLines[headLines.length - 1];
  const silhouette = [...L, ...[...R].reverse()];
  return (
    <g
      transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${p.scale})`}
      opacity={p.opacity ?? 1}
    >
      {/* Black underlay so the hammer hides what is behind it. */}
      <path d={toPath(silhouette) + "Z"} fill="#000" />
      <rect x={-FACE_RX} y={FACE_TOP} width={FACE_RX * 2} height={-FACE_TOP} fill="#000" />
      <ellipse cx={0} cy={0} rx={FACE_RX} ry={FACE_RY} fill="#000" />
      {headLines.map((l, k) => (
        <path key={k} d={toPath(l)} stroke={WHITE} {...lineProps} />
      ))}
      <path d={`M${-FACE_RX} ${FACE_TOP}V0M${FACE_RX} ${FACE_TOP}V0`} stroke={WHITE} {...lineProps} />
      {faceBands.map((b, k) => (
        <path
          key={k}
          d={`M${-FACE_RX} ${b.cy}A${FACE_RX} ${FACE_RY} 0 0 0 ${FACE_RX} ${b.cy}`}
          stroke={WHITE}
          {...lineProps}
        />
      ))}
      {faceRings.map((f, k) => (
        <ellipse key={k} cx={0} cy={0} rx={FACE_RX * f} ry={FACE_RY * f} stroke={WHITE} {...lineProps} />
      ))}
      <path d={toPath(h.outline) + "Z"} fill="#000" />
      {h.lines.map((l, k) => (
        <path key={k} d={toPath(l)} stroke={WHITE} {...lineProps} />
      ))}
      {h.wraps.map((l, k) => (
        <path key={k} d={toPath(l)} stroke={WHITE} {...lineProps} />
      ))}
    </g>
  );
};

const SoulDot: React.FC<{ s: Soul }> = ({ s }) => (
  <>
    <circle cx={s.x} cy={s.y} r={s.r * 4.2} fill="url(#glow)" />
    <circle cx={s.x} cy={s.y} r={s.r} fill={ORANGE} />
  </>
);

/** The soul as a drop hanging from a thin orange line under the head. */
const Tear: React.FC<{ nail: NailShape; d: number; r: number }> = ({ nail, d, r }) => {
  const c = alongNail(nail, d);
  const top = alongNail(nail, 0.015);
  const k = r;
  const drop = `M0 ${-2.4 * k}C${0.2 * k} ${-1.6 * k} ${k} ${-0.95 * k} ${k} 0A${k} ${k} 0 0 1 ${-k} 0C${-k} ${-0.95 * k} ${-0.2 * k} ${-1.6 * k} 0 ${-2.4 * k}Z`;
  return (
    <g>
      <circle cx={c.x} cy={c.y} r={r * 4.5} fill="url(#glow)" />
      <path d={`M${top.x} ${top.y}L${c.x} ${c.y - 2 * k}`} stroke={ORANGE} {...lineProps} strokeWidth={3.2} />
      <path d={drop} transform={`translate(${c.x} ${c.y})`} fill={ORANGE} />
    </g>
  );
};

const Stage: React.FC<{ s: Scene }> = ({ s }) => {
  const board = useMemo(() => boardLines(s.board), [s.board]);
  const nails = useMemo(() => s.nails.map(nailShape), [s.nails]);
  const wingLines = useMemo(
    () => (s.wings === null ? [] : wings({ x: nails[1].tip.x, y: nails[1].tip.y - 6 }, s.wings)),
    [s.wings, nails],
  );
  const leads = s.wings !== null && s.wings < 1 ? wingLines.slice(0, 2) : [];
  const cam = s.camera;
  const hot = hotParts([...board, ...nails.flatMap((n) => n.shaft)]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%">
        <defs>
          <radialGradient id="glow">
            <stop offset="0" stopColor={ORANGE} stopOpacity={0.75} />
            <stop offset="0.35" stopColor={ORANGE} stopOpacity={0.3} />
            <stop offset="1" stopColor={ORANGE} stopOpacity={0} />
          </radialGradient>
          <filter id="halo" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={7} />
          </filter>
        </defs>
        <g transform={`translate(${W / 2} ${H / 2}) scale(${cam.zoom}) translate(${-cam.x} ${-cam.y})`}>
          <Halo paths={hot} width={10} />
          {board.map((l, k) => (
            <Lit key={k} pts={l.pts} heat={l.heat} />
          ))}
          {nails.map((n, i) => (
            <g key={i}>
              {n.shaft.map((l, k) => (
                <Lit key={k} pts={l.pts} heat={l.heat} />
              ))}
              <NailHead s={n} heat={s.nails[i].headHeat ?? 0} />
            </g>
          ))}
          {wingLines.length ? (
            <>
              <Halo paths={hotParts(wingLines)} width={9} />
              {wingLines.map((l, k) => (
                <Lit key={k} pts={l.pts} heat={l.heat} />
              ))}
              {leads.map((l, k) => (
                <SoulDot key={k} s={{ ...l.pts[l.pts.length - 1], r: 6 }} />
              ))}
            </>
          ) : null}
          {s.hammer ? <Hammer p={s.hammer} /> : null}
          {s.tear ? <Tear nail={nails[1]} d={s.tear.d} r={s.tear.r} /> : null}
          {s.soul ? <SoulDot s={s.soul} /> : null}
        </g>
        {s.line1 ? <Line1 {...s.line1} /> : null}
        {s.finale ? <Finale /> : null}
      </svg>
    </AbsoluteFill>
  );
};

/** Key frames only: frame n shows still n + 1. */
export const NailFrames: React.FC = () => {
  const frame = useCurrentFrame();
  const s = useMemo(() => scene(frame), [frame]);
  return <Stage s={s} />;
};
