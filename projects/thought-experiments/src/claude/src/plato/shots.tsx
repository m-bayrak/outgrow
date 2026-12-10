// Shot dispatcher: each cut draws its world through its own camera, plus the words.

import React from "react";
import { outCubic, progress } from "../math";
import { Above, Arches, HookPhrase, Inside, Plan, Squeeze } from "./close";
import { Word, fontFamily } from "./draw";
import { Horizon } from "./horizon";
import { ProfileWorld, profileCam, profileState } from "./profile";
import type { Shot } from "./timeline";
import { T } from "./timeline";
import { SOUL_REST, WallWorld, macroCam, sig, wallCam } from "./wall";

const HOOK_X = 64;

const grow = (t: number, t0: number, x: number, y: number) => {
  const k = outCubic(progress(t, t0, t0 + 0.25));
  return `translate(${x} ${y}) scale(${0.92 + 0.08 * k}) translate(${-x} ${-y})`;
};

export const renderShot = (shot: Shot, t: number): React.ReactNode => {
  switch (shot.id) {
    case "wall":
      return (
        <>
          <WallWorld t={t} cam={wallCam(t)} parts={[{ a: { x: 130, y: 292 }, b: { x: 880, y: 292 }, r: 92 }]} />
          <Word x={HOOK_X} y={340} size={124}>
            PLATO’S CAVE
          </Word>
        </>
      );
    case "macro":
      return (
        <>
          <WallWorld t={t} cam={macroCam(t)} density={2} hotR={80} parts={[{ a: { x: 150, y: 330 }, b: { x: 860, y: 330 }, r: 120 }]} />
          <Word x={HOOK_X} y={400} size={196} transform={grow(t, T.where, HOOK_X, 400)}>
            WHERE’S
          </Word>
        </>
      );
    case "profile": {
      const st = profileState(t);
      return (
        <>
          <ProfileWorld t={t} cam={profileCam(t, shot.cam)} st={st} />
          {shot.n === "3" ? (
            <Word x={HOOK_X} y={330} size={168} transform={grow(t, T.fire, HOOK_X, 330)}>
              THE FIRE?
            </Word>
          ) : null}
        </>
      );
    }
    case "inside":
      return (
        <>
          <Inside t={t} />
          <HookPhrase t={t} font={fontFamily} />
        </>
      );
    case "squeeze":
      return (
        <>
          <Squeeze t={t} />
          <HookPhrase t={t} font={fontFamily} />
        </>
      );
    case "plan":
      return <Plan t={t} />;
    case "sigSoul":
      return (
        <WallWorld
          t={t}
          cam={{ c: { x: SOUL_REST.x + 40 + sig(t) * 0.3, y: SOUL_REST.y - 30 }, zoom: 1.6 }}
          soulTrace={shot.from - 0.05}
          hotR={110}
          density={1.5}
        />
      );
    case "sigWall":
      return <WallWorld t={t} cam={{ c: { x: 780, y: 940 }, zoom: 0.8 }} soul={false} shadowTrace />;
    case "above":
      return <Above t={t} />;
    case "arches":
      return <Arches t={t} which={shot.cam ?? 0} />;
    case "horizon":
      return <Horizon t={t} />;
    default:
      return null;
  }
};
