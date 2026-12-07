// The six key frames as scene states. The draft will blend the same
// parameters over time; nothing here depends on anything but the frame.

import { type Vec, clamp } from "./math";
import { H } from "./curves";
import { type Board, type Sag, type Wave, boardTopY } from "./board";
import { type HammerPose, handleEnd } from "./hammer";
import { type Nail, type NailShape, alongNail, nailShape } from "./nail";

export const FRAMES = 6;

export type Camera = { x: number; y: number; zoom: number };
export type Soul = Vec & { r: number };
export type Scene = {
  camera: Camera;
  board: Board;
  nails: Nail[];
  hammer: HammerPose | null;
  soul: Soul | null;
  /** The tear on the middle nail: where its drop hangs (0 = head) and its size. */
  tear: { d: number; r: number } | null;
  /** 0..1 how far the wings are drawn; null = none. */
  wings: number | null;
  /** Line 1: how much of each half is on screen, and the wave in 1b. */
  line1: { a: number; b: number; wave: number } | null;
  finale: boolean;
};

const LEFT_X = 193;
const MID_X = 470;
const RIGHT_X = 747;
const SIDE_LEN = 283;
const MID_LEN = 325;
const BOW = 1.9;

const calm: Camera = { x: 941 / 2, y: H / 2, zoom: 1 };

const nails = (board: Board, left: number, right: number, mid: Partial<Nail> = {}): Nail[] => [
  { x: LEFT_X, base: boardTopY(board, LEFT_X), len: SIDE_LEN, bend: left },
  { x: MID_X, base: boardTopY(board, MID_X), len: MID_LEN, bend: 0, ...mid },
  { x: RIGHT_X, base: boardTopY(board, RIGHT_X), len: SIDE_LEN, bend: right },
];

/** A hammer resting its face on a nail head; `lean` turns it with the nail. */
const onHead = (s: NailShape, lean: number, scale: number, gap = 4): HammerPose => {
  const a = s.tipAngle * lean;
  const lift = 30 * scale + gap;
  return {
    x: s.tip.x + Math.sin(a) * lift,
    y: s.tip.y - Math.cos(a) * lift,
    rot: (a * 180) / Math.PI,
    scale,
    taper: 0,
    length: 470,
    halfWidth: 40,
  };
};

const sag = (x: number, amp: number, heat = 0, sigma = 60): Sag => ({ x, amp, heat, sigma });
const wave = (x: number, r: number, amp: number, heat: number): Wave => ({ x, r, amp, heat });
const gauss = (d: number, s: number) => Math.exp(-(d * d) / (2 * s * s));

const headOf = (n: Nail[], i: number) => nailShape(n[i]);

const still1 = (): Scene => {
  const board: Board = { sags: [], waves: [] };
  const hammer: HammerPose = {
    x: 185,
    y: 680,
    rot: 0,
    scale: 1,
    taper: 1,
    length: 628,
    halfWidth: 58,
  };
  const end = handleEnd(hammer);
  return {
    camera: calm,
    board,
    nails: nails(board, 0, 0),
    hammer,
    soul: { ...end, r: 12 },
    tear: null,
    wings: null,
    line1: null,
    finale: false,
  };
};

const still2 = (): Scene => {
  const board: Board = {
    sags: [sag(LEFT_X, 9, 0.7, 50)],
    waves: [wave(LEFT_X, 170, 10, 0.85)],
  };
  const n = nails(board, 0, 0);
  n[0] = { ...n[0], bend: 1.05, heat: (d) => 0.95 * gauss(d - 0.5, 0.16) + 0.4 * gauss(d - 1, 0.1) };
  const left = nailShape(n[0]);
  const mid = headOf(n, 1);
  return {
    camera: calm,
    board,
    nails: n,
    hammer: onHead(left, 0.25, 0.82),
    soul: { x: mid.tip.x, y: mid.tip.y - 17, r: 11 },
    tear: null,
    wings: null,
    line1: null,
    finale: false,
  };
};

const still3 = (): Scene => {
  const board: Board = { sags: [sag(LEFT_X, 4), sag(RIGHT_X, 4)], waves: [] };
  return {
    camera: calm,
    board,
    nails: nails(board, BOW, -BOW),
    hammer: { x: MID_X, y: 572, rot: -6, scale: 0.82, taper: 0, length: 470, halfWidth: 40 },
    soul: null,
    tear: { d: 0.2, r: 15 },
    wings: null,
    line1: { a: 1, b: 0, wave: 0 },
    finale: false,
  };
};

const still4 = (): Scene => {
  const board: Board = {
    sags: [sag(LEFT_X, 4), sag(RIGHT_X, 4), sag(MID_X, 16, 1, 70)],
    waves: [wave(MID_X, 250, 11, 0.95)],
  };
  // Light runs down from the head as a pulse; brightest where the tear was.
  const pulse = (d: number) =>
    (0.62 + 0.38 * gauss(d - 0.2, 0.1)) * clamp((0.92 - d) / 0.18);
  const n = nails(board, BOW, -BOW, { heat: pulse, headHeat: 1 });
  const mid = headOf(n, 1);
  return {
    camera: { x: MID_X, y: 905, zoom: 1.04 },
    board,
    nails: n,
    hammer: onHead(mid, 0, 0.82, 6),
    soul: null,
    tear: null,
    wings: null,
    line1: { a: 1, b: 1, wave: 250 },
    finale: false,
  };
};

const still5 = (): Scene => {
  const board: Board = {
    sags: [sag(LEFT_X, 4), sag(RIGHT_X, 4), sag(MID_X, 7, 0.25, 70)],
    waves: [],
  };
  const n = nails(board, BOW, -BOW, { heat: () => 0.75, headHeat: 0.6 });
  return {
    camera: { x: MID_X, y: 860, zoom: 0.86 },
    board,
    nails: n,
    hammer: null,
    soul: null,
    tear: null,
    wings: 0.45,
    line1: null,
    finale: false,
  };
};

const still6 = (): Scene => {
  const board: Board = {
    sags: [sag(LEFT_X, 4), sag(RIGHT_X, 4), sag(MID_X, 7, 0, 70)],
    waves: [],
  };
  const n = nails(board, BOW, -BOW, { heat: () => 0.9 });
  return {
    camera: { x: MID_X, y: 1040, zoom: 0.7 },
    board,
    nails: n,
    hammer: null,
    soul: null,
    tear: null,
    wings: 1,
    line1: null,
    finale: true,
  };
};

const STILLS = [still1, still2, still3, still4, still5, still6];

export const scene = (frame: number): Scene =>
  STILLS[Math.max(0, Math.min(FRAMES - 1, frame))]();

export { alongNail };
