import { Composition } from "remotion";
import { Frame0Brief, Frame0Concept } from "./pebbles/Frame0";

const still = { durationInFrames: 60, fps: 60, width: 1080, height: 1920 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Frame0Concept" component={Frame0Concept} {...still} />
    <Composition id="Frame0Brief" component={Frame0Brief} {...still} />
  </>
);
