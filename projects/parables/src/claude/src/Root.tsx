import { Composition } from "remotion";
import { Frame0Brief, Frame0Concept } from "./pebbles/Frame0";
import { Frame0Layers } from "./pebbles/Frame0Layers";
import { EraBurst } from "./pebbles/EraBurst";
import { RedBag } from "./pebbles/RedBag";

const still = { durationInFrames: 60, fps: 60, width: 1080, height: 1920 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Frame0Concept" component={Frame0Concept} {...still} />
    <Composition id="Frame0Brief" component={Frame0Brief} {...still} />
    <Composition id="Frame0Png" component={Frame0Layers} defaultProps={{ kind: "png" as const }} {...{ ...still, durationInFrames: 120 }} />
    <Composition id="Frame0Svg" component={Frame0Layers} defaultProps={{ kind: "svg" as const }} {...{ ...still, durationInFrames: 120 }} />
    <Composition id="EraBurst" component={EraBurst} {...{ ...still, durationInFrames: 60 }} />
    <Composition id="EraBurstCuts" component={EraBurst} defaultProps={{ stack: false }} {...{ ...still, durationInFrames: 60 }} />
    <Composition id="RedBag" component={RedBag} {...{ ...still, durationInFrames: 30 }} />
  </>
);
