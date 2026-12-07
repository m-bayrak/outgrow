import { useMemo } from "react";
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { H, toPath, W } from "./curves";
import { type Vec, clamp, lerp } from "./math";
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
import { film, flicker } from "./timeline";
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
const Lit: React.FC<{ pts: Vec[]; heat?: number[]; alpha?: number }> = ({
  pts,
  heat,
  alpha = 1,
}) =>
  pts.length < 2 ? null : (
  <g opacity={alpha < 1 ? alpha : undefined}>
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
  </g>
);

/** The hot parts of lines, for the halo. */
const hotParts = (lines: { pts: Vec[]; heat: number[]; alpha?: number }[]) =>
  lines.flatMap((l) =>
    hotRuns(l.heat).map((r) => ({
      pts: l.pts.slice(r.from, r.to + 1),
      a: (r.level / 6) * (l.alpha ?? 1),
    })),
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
  if (s.headPop <= 0.01) return null;
  const rings = [1, 0.8, 0.6, 0.4, 0.2];
  return (
    <g transform={`translate(${s.tip.x} ${s.tip.y}) rotate(${deg}) scale(${s.headPop})`}>
      {heat > 0.02 ? (
        <ellipse cx={0} cy={-5} rx={HEAD_RX * 1.5} ry={ry * 2.2} fill="url(#glow)" opacity={heat} />
      ) : null}
      {/* A black disc hides the shaft behind the head. */}
      <ellipse cx={0} cy={-5} rx={HEAD_RX} ry={ry} fill="#000" />
      <ellipse cx={0} cy={-1} rx={HEAD_RX} ry={ry} stroke={WHITE} {...lineProps} />
      {rings.map((f, k) => (
        <ellipse key={k} cx={0} cy={-6} rx={HEAD_RX * f} ry={ry * f} stroke={WHITE} {...lineProps} />
      ))}
      {heat > 0.02
        ? rings.slice(1).map((f, k) => (
            <ellipse
              key={k}
              cx={0}
              cy={-6}
              rx={HEAD_RX * f}
              ry={ry * f}
              stroke={ORANGE}
              strokeOpacity={clamp(heat * 1.4)}
              {...lineProps}
            />
          ))
        : null}
    </g>
  );
};

const slice = (l: Vec[], f: number) => l.slice(0, Math.max(0, Math.round(clamp(f) * (l.length - 1))) + 1);

const Hammer: React.FC<{ p: HammerPose }> = ({ p }) => {
  const h = useMemo(() => handle(p.length, p.halfWidth, p.taper), [p.length, p.halfWidth, p.taper]);
  const L = headLines[0];
  const R = headLines[headLines.length - 1];
  const silhouette = [...L, ...[...R].reverse()];
  const face = p.draw?.face ?? 1;
  const head = p.draw?.head ?? 1;
  const rings = Math.round(face * faceRings.length);
  const bands = Math.round(face * faceBands.length);
  return (
    <g
      transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${p.scale})`}
      opacity={p.opacity ?? 1}
    >
      {/* Black underlay so the hammer hides what is behind it. */}
      {head > 0.9 ? <path d={toPath(silhouette) + "Z"} fill="#000" /> : null}
      {face > 0.9 ? (
        <>
          <rect x={-FACE_RX} y={FACE_TOP} width={FACE_RX * 2} height={-FACE_TOP} fill="#000" />
          <ellipse cx={0} cy={0} rx={FACE_RX} ry={FACE_RY} fill="#000" />
        </>
      ) : null}
      {head > 0
        ? headLines.map((l, k) => (
            <path key={k} d={toPath(slice(l, head))} stroke={WHITE} {...lineProps} />
          ))
        : null}
      {face > 0.5 ? (
        <path
          d={`M${-FACE_RX} ${FACE_TOP * (face - 0.5) * 2}V0M${FACE_RX} ${FACE_TOP * (face - 0.5) * 2}V0`}
          stroke={WHITE}
          {...lineProps}
        />
      ) : null}
      {faceBands.slice(faceBands.length - bands).map((b, k) => (
        <path
          key={k}
          d={`M${-FACE_RX} ${b.cy}A${FACE_RX} ${FACE_RY} 0 0 0 ${FACE_RX} ${b.cy}`}
          stroke={WHITE}
          {...lineProps}
        />
      ))}
      {faceRings.slice(0, rings).map((f, k) => (
        <ellipse key={k} cx={0} cy={0} rx={FACE_RX * f} ry={FACE_RY * f} stroke={WHITE} {...lineProps} />
      ))}
      {p.length > 12 ? (
        <>
          <path d={toPath(h.outline) + "Z"} fill="#000" />
          {h.lines.map((l, k) => (
            <path key={k} d={toPath(l)} stroke={WHITE} {...lineProps} />
          ))}
          {p.length > 140
            ? h.wraps.map((l, k) => <path key={k} d={toPath(l)} stroke={WHITE} {...lineProps} />)
            : null}
        </>
      ) : null}
    </g>
  );
};

/** The soul: glow, a tapering tail along its own path, gathering rays, the body. */
const SoulDot: React.FC<{ s: Soul; t?: number }> = ({ s, t = 0 }) => {
  const tail = s.tail ?? [];
  const n = tail.length - 1;
  const charge = s.charge ?? 0;
  return (
    <>
      <circle cx={s.x} cy={s.y} r={s.r * 4.2} fill="url(#glow)" />
      {tail.slice(1).map((q, k) => (
        <path
          key={k}
          d={toPath([tail[k], q])}
          stroke={ORANGE}
          strokeLinecap="round"
          fill="none"
          strokeWidth={s.r * 0.8 * Math.pow(1 - k / n, 1.4)}
          strokeOpacity={0.85}
        />
      ))}
      {charge > 0.02
        ? Array.from({ length: 9 }, (_, k) => {
            const a = (k / 9) * Math.PI * 2 + flicker(t, k) * 0.5;
            const len = s.r * (1.2 + 2.2 * charge * flicker(t, k + 20));
            const r0 = s.r * 1.5;
            return (
              <path
                key={`ray${k}`}
                d={`M${s.x + Math.cos(a) * r0} ${s.y + Math.sin(a) * r0}L${s.x + Math.cos(a) * (r0 + len)} ${s.y + Math.sin(a) * (r0 + len)}`}
                stroke={ORANGE}
                {...lineProps}
                strokeWidth={1.4}
                strokeOpacity={charge}
              />
            );
          })
        : null}
      <circle cx={s.x} cy={s.y} r={s.r} fill={ORANGE} />
    </>
  );
};

/** The soul as a drop hanging from a thin orange line under the head. */
const Tear: React.FC<{
  nail: NailShape;
  d: number;
  r: number;
  morph?: number;
  alpha?: number;
}> = ({ nail, d, r, morph = 1, alpha = 1 }) => {
  const c = alongNail(nail, Math.max(0, d));
  const off = d < 0 ? d * 325 : 0; // above the head
  const top = alongNail(nail, 0.015);
  const k = r;
  const tipY = -lerp(1, 2.4, morph) * k;
  const drop = `M0 ${tipY}C${0.2 * k} ${tipY * 0.67} ${k} ${-0.95 * k} ${k} 0A${k} ${k} 0 0 1 ${-k} 0C${-k} ${-0.95 * k} ${-0.2 * k} ${tipY * 0.67} 0 ${tipY}Z`;
  const cy = c.y + off;
  return (
    <g opacity={alpha}>
      <circle cx={c.x} cy={cy} r={r * 4.5} fill="url(#glow)" />
      {d > 0.03 ? (
        <path
          d={`M${top.x} ${top.y}L${c.x} ${cy + tipY * 0.9}`}
          stroke={ORANGE}
          {...lineProps}
          strokeWidth={3.2}
          strokeOpacity={morph}
        />
      ) : null}
      <path d={drop} transform={`translate(${c.x} ${cy})`} fill={ORANGE} />
    </g>
  );
};

const Stage: React.FC<{ s: Scene; t?: number }> = ({ s, t = 0 }) => {
  const board = useMemo(() => boardLines(s.board), [s.board]);
  const nails = useMemo(() => s.nails.map(nailShape), [s.nails]);
  const node = { x: nails[1].tip.x, y: nails[1].tip.y - 6 };
  const wingLines = useMemo(
    () => (s.wings === null ? [] : wings(node, s.wings, 1, s.wingBeat ?? 0)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [s.wings, s.wingBeat, node.x, node.y],
  );
  const leads: Soul[] =
    s.leads ??
    (s.wings !== null && s.wings < 1
      ? wingLines.slice(0, 2).map((l) => ({ ...l.pts[l.pts.length - 1], r: 6 }))
      : []);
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
        <g
          transform={`translate(${W / 2 + (cam.shakeX ?? 0)} ${H / 2 + (cam.shakeY ?? 0)}) rotate(${cam.rot ?? 0}) scale(${cam.zoom}) translate(${-cam.x} ${-cam.y})`}
        >
          <Halo paths={hot} width={10} />
          {board.map((l, k) => (
            <Lit key={k} pts={l.pts} heat={l.heat} />
          ))}
          {nails.map((n, i) => (
            <g key={i}>
              {n.shaft.map((l, k) => (
                <Lit key={k} pts={l.pts} heat={l.heat} alpha={l.alpha} />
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
            </>
          ) : null}
          {leads.map((l, k) => (
            <SoulDot key={k} s={l} />
          ))}
          {(s.rings ?? []).map((r, k) => (
            <circle
              key={k}
              cx={r.x}
              cy={r.y}
              r={r.r}
              stroke={ORANGE}
              strokeOpacity={r.a}
              {...lineProps}
              strokeWidth={lerp(1.2, 3.5, r.a)}
            />
          ))}
          {s.hammer ? <Hammer p={s.hammer} /> : null}
          {s.tear ? <Tear nail={nails[1]} {...s.tear} /> : null}
          {s.soul ? <SoulDot s={s.soul} t={t} /> : null}
        </g>
        {s.line1 ? <Line1 {...s.line1} /> : null}
        {s.finale ? <Finale {...s.finale} /> : null}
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

/** The film: every frame is film(frame / fps). */
export const StraightNail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const s = useMemo(() => film(t), [t]);
  return (
    <>
      <Stage s={s} t={t} />
      {/* Effects only, synthesized by audio/render.mjs from the same timeline. */}
      <Html5Audio src={staticFile("straight-nail-sfx.wav")} />
    </>
  );
};
