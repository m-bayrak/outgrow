// Plato's Cave as a montage: a list of shots with cuts. Every shot draws a
// pure function of the global time t (seconds), so world events (strikes,
// waves) carry across cuts between shots of the same world.

export const FPS = 60;
export const DURATION = 25;

export type ShotId =
  | "wall" // 1: prisoner's view, the giant shadow of two links
  | "macro" // 2: the soul against the shadow's edge
  | "profile" // 3, 7, 8, 9, 10a: the blueprint from the side
  | "inside" // 4a: from inside the link
  | "squeeze" // 4b: the link pinches round the soul
  | "plan" // 5: top-down plan
  | "sigSoul" // 6: the soul makes its move
  | "sigWall" // 6: the shadow repeats it
  | "above" // 10b: the slack chain from above
  | "arches" // 11: up through the arches
  | "horizon"; // 12–14: horizon, words, push-in

export type Shot = { id: ShotId; n: string; from: number; to: number; cam?: number };

const cuts: [ShotId, string, number, number?][] = [
  ["wall", "1", 0],
  ["macro", "2", 1.0],
  ["profile", "3", 1.75],
  ["inside", "4a", 2.6],
  ["squeeze", "4b", 3.4],
  ["plan", "5", 4.5],
  // 6: signature, soul ↔ wall, 0.5–0.75 s cuts.
  ["sigSoul", "6", 6.5],
  ["sigWall", "6", 7.1],
  ["sigSoul", "6", 7.7],
  ["sigWall", "6", 8.3],
  ["sigSoul", "6", 8.85],
  ["sigWall", "6", 9.15],
  // 7: source, cuts 0.6 → 0.3 s. `cam` picks the framing inside the profile world.
  ["profile", "7", 9.5, 1],
  ["profile", "7", 10.1, 2],
  ["profile", "7", 10.6, 3],
  ["profile", "7", 11.05, 4],
  ["profile", "7", 11.4, 1],
  ["profile", "7", 11.65, 5],
  ["profile", "8", 11.8, 6],
  ["profile", "9", 12.3],
  ["profile", "10a", 13.0],
  ["above", "10b", 14.5],
  // 11: a cut per strike, accelerating.
  ["arches", "11", 16.0, 0],
  ["arches", "11", 17.1, 1],
  ["arches", "11", 18.0, 2],
  ["arches", "11", 18.7, 3],
  ["arches", "11", 19.25, 4],
  ["arches", "11", 19.65, 5],
  ["horizon", "12", 20.0],
  ["horizon", "13", 21.5],
  ["horizon", "14", 24.5],
];

export const SHOTS: Shot[] = cuts.map(([id, n, from, cam], i) => ({
  id,
  n,
  from,
  to: i + 1 < cuts.length ? cuts[i + 1][2] : DURATION,
  cam,
}));

export const shotAt = (t: number): Shot => {
  for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].from) return SHOTS[i];
  return SHOTS[0];
};

/** Key moments. */
export const T = {
  where: 1.0,
  fire: 1.75,
  snap: 3.4, // the link snaps tight
  knock: 3.55, // its wave knocks the hook off
  sig: 6.5,
  freeze: 8.85,
  trace: 9.5,
  hush: 11.8,
  turn: 12.3,
  near: 13.0,
  slack: 14.5,
  out: 16.0,
  sunrise: 20.0,
  strike: 21.5, // the soul's trace strikes WHERE'S
  you: 21.9,
  line2: 22.6,
  push: 24.5,
};

/** Strikes in the wall world (prisoner's view and macro). The first is before frame 0. */
export const WALL_STRIKES = [-0.22, 0.5, 1.12, 1.55];
/** Strikes inside the trap (4a, 4b). */
export const TRAP_STRIKES = [2.62, 3.05, 3.4, 3.95];
/** Bounces in the plan view (5). */
export const PLAN_BOUNCES = [4.5, 4.85, 5.15, 5.45, 5.72, 5.98, 6.22, 6.44];
/** Arches struck on the way out (11). */
export const ARCH_STRIKES = [16.55, 17.5, 18.35, 18.95, 19.45, 19.82];
