// Quality test, frame 0: the same drawing kit staged twice.
// Frame0Concept follows the chosen concept frames (B1 composition and gaze,
// B2's wide-angle hand); Frame0Brief is staged from the brief's words alone.

import React from "react";
import { AbsoluteFill } from "remotion";
import {
  Bag,
  C,
  Caption,
  FallMarks,
  FloatingFrame,
  Girl,
  KingBody,
  KingHand,
  KingHead,
  PalaceWall,
  Pebble,
  type Poly,
} from "./draw";

const FRAME: Poly = [
  [40, 410],
  [1030, 350],
  [1052, 980],
  [1020, 1790],
  [70, 1830],
  [24, 1080],
];

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      {children}
    </svg>
  </AbsoluteFill>
);

export const Frame0Concept: React.FC = () => (
  <Svg>
    <Caption
      y={56}
      lines={[
        ["BOTH BLACK.", 132],
        ["HOW DOES SHE WIN?", 82],
      ]}
    />
    <FloatingFrame
      id="f0c"
      poly={FRAME}
      over={<KingHead x={770} y={640} s={1.0} r={-4} />}
    >
      <PalaceWall />
      <KingBody x={770} y={735} />
      <Girl x={215} y={960} s={1.12} r={10} look={[1, 1]} />
      <ellipse cx={640} cy={1490} rx={420} ry={66} fill={C.sandShade} />
      <Bag x={640} y={1200} s={0.92} />
      <Pebble x={636} y={1080} s={1.15} r={-14} />
      <FallMarks x={636} y={1080} />
      <KingHand x={940} y={720} s={1.45} r={6} />
    </FloatingFrame>
  </Svg>
);

export const Frame0Brief: React.FC = () => (
  <Svg>
    <Caption
      y={92}
      lines={[
        ["BOTH BLACK.", 104],
        ["HOW DOES SHE WIN?", 104],
      ]}
    />
    <FloatingFrame id="f0b" poly={FRAME}>
      <PalaceWall />
      <ellipse cx={560} cy={1450} rx={480} ry={80} fill={C.sandShade} />
      <Bag x={560} y={1180} s={0.95} />
      <Pebble x={548} y={1060} s={1.1} r={-14} />
      <FallMarks x={548} y={1060} />
      <KingHand x={880} y={700} s={1.2} r={8} />
      <Girl x={170} y={1300} s={1.0} look={[0.9, -0.6]} />
    </FloatingFrame>
  </Svg>
);
