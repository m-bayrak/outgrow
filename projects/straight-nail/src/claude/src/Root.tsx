import { Composition } from "remotion";
import { FRAMES } from "./scene";
import { NailFrames, StraightNail } from "./Stage";
import { DURATION, FPS } from "./timeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* The film: every frame is a pure function of time. */}
      <Composition
        id="StraightNail"
        component={StraightNail}
        durationInFrames={DURATION * FPS}
        fps={FPS}
        width={1080}
        height={1920}
      />
      {/* Key frames only: frame n shows still n + 1. */}
      <Composition
        id="NailFrames"
        component={NailFrames}
        durationInFrames={FRAMES}
        fps={60}
        width={1080}
        height={1920}
      />
    </>
  );
};
