import { Composition } from "remotion";
import { Theseus } from "./Stage";
import { DURATION, FPS } from "./scene";
import { Plato } from "./plato/Plato";
import { DURATION as PLATO_DURATION, FPS as PLATO_FPS } from "./plato/timeline";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Theseus"
      component={Theseus}
      durationInFrames={Math.round(DURATION * FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="PlatoCave"
      component={Plato}
      durationInFrames={Math.round(PLATO_DURATION * PLATO_FPS)}
      fps={PLATO_FPS}
      width={1080}
      height={1920}
    />
  </>
);
