// The film's clock: where each shot starts (s), for the sound. Frames as in Root.tsx; events inside a shot are read
// from the shot's own .tsx, named beside each. If a cut or an event moves there, move it here.

const F = { shot1: 60, burst: 48, red: 48, wink: 144, xray: 48, her: 30, refuse: 42, attention: 72, macro: 18, turn: 96, lost: 30, office: 126, show: 72, pair: 180, court: 168, palace: 204, final: 264, loop: 30 };
type Shot = keyof typeof F;
export const AT = {} as Record<Shot, number>;
let n = 0;
for (const k of Object.keys(F) as Shot[]) {
  AT[k] = n / 60;
  n += F[k];
}
export const FILM_FRAMES = n;
export const DURATION = n / 60;

export const EV = {
  land1: AT.shot1 + 0.32, // Frame0Layers: the second pebble lands on the first
  cards: [0, 1, 2, 3].map((i) => AT.burst + i * 0.2), // EraBurst ERA_S
  wink: AT.wink + 0.42, // RulesWink
  whip: AT.wink + 0.8, // RulesWink CUT
  scan: [AT.xray, AT.xray + 0.22], // XRay SCAN
  dim: AT.xray + 0.24,
  her: [AT.her + 0.04, AT.her + 0.2], // HerView
  soulLet: AT.attention + 0.42, // Attention T_LET
  soulIn: AT.attention + 0.58,
  soulDown: AT.attention + 0.74,
  soulLand: AT.attention + 1.06,
  fall: AT.turn + 0.05,
  hit: AT.turn + 0.6, // Turn T_HIT
  search: [0.05, 0.12, 0.2, 0.29].map((d) => AT.lost + d),
  which: AT.lost + 0.36,
  point: AT.office + 0.28, // Office
  taps: [AT.office + 1.32, AT.office + 1.62],
  officeSweat: AT.office + 1.52,
  roar: AT.show + 0.5, // Show CUT
  gulp: AT.show + 0.78,
  pairStrike: AT.pair + 1.6, // Pair STRIKE
  jury: AT.court + 1.0, // Court CUT
  sink: AT.court + 1.6, // SINK after the cut
  note: AT.palace,
  tear: AT.palace + 0.5, // Palace TEAR
  hops: [0.46, 0.86, 1.2].map((d) => AT.palace + 0.5 + d), // the father's landings
  roll: AT.palace + 1.8,
  rest: AT.palace + 1.8 + 1.05, // the ring reaches the king
  heels: [0.536, 1.276].map((d) => AT.palace + 1.8 + d), // the girl's heels land (Palace STEP)
  taps2: [0, 0.12].map((d) => AT.final + d), // Final: the two pebbles tap down
  strike: AT.final + 2.0, // Final HIT
  stop: AT.final + 2.9, // Final STOP
};
