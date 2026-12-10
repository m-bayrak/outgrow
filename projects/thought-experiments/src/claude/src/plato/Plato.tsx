import { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Html5Audio, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { Defs, waitUntilDone } from "./draw";
import { renderShot } from "./shots";
import { FPS, shotAt } from "./timeline";

const waitForFont = () => waitUntilDone();

const useFont = (wait: () => Promise<unknown>) => {
  const [handle] = useState(() => delayRender("Loading Inter Tight"));
  useEffect(() => {
    wait().then(() => continueRender(handle));
  }, [handle, wait]);
};

export const Plato: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFont(waitForFont);
  const content = useMemo(() => renderShot(shotAt(t), t), [t]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <Defs />
        {content}
      </svg>
      {/* Effects only, synthesized by `FILM=plato node audio/render.mjs` from the same timeline. */}
      <Html5Audio src={staticFile("plato-sfx.wav")} />
    </AbsoluteFill>
  );
};
