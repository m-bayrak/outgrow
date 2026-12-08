import { Composition } from "remotion";
import { Theseus } from "./Stage";
import { DURATION, FPS } from "./scene";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Theseus"
    component={Theseus}
    durationInFrames={Math.round(DURATION * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
