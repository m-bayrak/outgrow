import { Audio, Composition, Folder, Sequence, Series, staticFile } from "remotion";
import { Frame0Brief, Frame0Concept } from "./pebbles/Frame0";
import { Frame0Layers, LOOP_FRAMES } from "./pebbles/Frame0Layers";
import { FILM_FRAMES } from "./pebbles/film";
import { EraBurst } from "./pebbles/EraBurst";
import { RedBag } from "./pebbles/RedBag";
import { RulesWink } from "./pebbles/RulesWink";
import { XRay } from "./pebbles/XRay";
import { Final, FINAL_FRAMES } from "./pebbles/Final";
import { HerView } from "./pebbles/HerView";
import { Refuse } from "./pebbles/Refuse";
import { Attention } from "./pebbles/Attention";
import { Macro } from "./pebbles/Macro";
import { Turn } from "./pebbles/Turn";
import { Lost } from "./pebbles/Lost";
import { Office } from "./pebbles/Office";
import { Show } from "./pebbles/Show";
import { Court, COURT_FRAMES } from "./pebbles/Court";
import { Palace, PALACE_FRAMES } from "./pebbles/Palace";
import { Voice } from "./pebbles/Voice";
import { Pair } from "./pebbles/Pair";
import { PotTurn } from "./pot/Turn";
import { PotAnimatic } from "./pot/Animatic";
import { B1_FRAMES, DRAFT_FRAMES, PotBatch1 } from "./pot/Batch1";
import { POT_FRAMES } from "./pot/film";

// SHOT 2 (0.8 s) cut into SHOT 3 (0.5 s): the draft for timing the cut.
const Shots23: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={48}>
      <EraBurst />
    </Series.Sequence>
    <Series.Sequence durationInFrames={48}>
      <RedBag />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → SHOT 3 → SHOT 4 (1.7 s): the draft for timing SHOT 4 after the red cut.
const Shots234: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={96}>
      <Shots23 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={102}>
      <RulesWink />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → SHOT 5 (3.3 s + 0.8 s): the draft for timing the X-ray insert after the close-up.
const Shots2345: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={198}>
      <Shots234 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={48}>
      <XRay />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → SHOT 7 (4.1 s + 0.5 s): the draft for timing her view after the X-ray (SHOT 6 is dropped).
const Shots23457: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={246}>
      <Shots2345 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={30}>
      <HerView />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → SHOT 8 (4.6 s + 0.7 s): the draft for timing "Refuse: Dad's jailed." after her view.
const Shots234578: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={276}>
      <Shots23457 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={42}>
      <Refuse />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → SHOT 9 (5.3 s + 1.2 s): the draft for timing the lines of attention after "Refuse".
const Shots2345789: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={318}>
      <Shots234578 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={72}>
      <Attention />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → SHOT 11 (6.5 s + 0.3 s + 1.6 s): the draft for timing the macro and the turn.
const Shots2to11: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={390}>
      <Shots2345789 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={18}>
      <Macro />
    </Series.Sequence>
    <Series.Sequence durationInFrames={96}>
      <Turn />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → SHOT 12 (8.4 s + 0.5 s): the draft for timing the plan from above after the turn.
const Shots2to12: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={504}>
      <Shots2to11 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={30}>
      <Lost />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → 13: adds the office (126 frames, 9.9–12.0 s).
const Shots2to13: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={534}>
      <Shots2to12 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={126}>
      <Office />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → 15: adds the game show (72 frames, 12.0–13.2 s). SHOT 14 is set aside.
const Shots2to15: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={660}>
      <Shots2to13 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={72}>
      <Show />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → 16: adds the red dimension "one of each" (180 frames, 13.2–16.2 s).
const Shots2to16: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={732}>
      <Shots2to15 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={180}>
      <Pair />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → 17: adds the courtroom (168 frames, 16.2–19.0 s).
const Shots2to17: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={912}>
      <Shots2to16 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={COURT_FRAMES}>
      <Court />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → 18: adds the palace (204 frames, 19.0–22.4 s).
const Shots2to18: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={912 + COURT_FRAMES}>
      <Shots2to17 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={PALACE_FRAMES}>
      <Palace />
    </Series.Sequence>
  </Series>
);

// SHOT 2 → 19: adds the final words (264 frames).
const Shots2to19: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={912 + COURT_FRAMES + PALACE_FRAMES}>
      <Shots2to18 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={FINAL_FRAMES}>
      <Final />
    </Series.Sequence>
  </Series>
);

// The whole piece: SHOT 1 (1.0 s) → 19, then SHOT 20, the half second before frame 0, so the restart is one movement.
const BODY = 912 + COURT_FRAMES + PALACE_FRAMES + FINAL_FRAMES;
// SHOT 4 runs HOLD frames longer than in the chained drafts: the spoken rules need the time.
const TO_WINK = 198; // the end of SHOT 4 in Shots2to19
const HOLD = 42;
const Film: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={60}>
      <Frame0Layers kind="png" />
    </Series.Sequence>
    <Series.Sequence durationInFrames={TO_WINK}>
      <Shots2to19 />
    </Series.Sequence>
    <Series.Sequence durationInFrames={HOLD}>
      <Sequence from={-102} layout="none">
        <RulesWink />
      </Sequence>
    </Series.Sequence>
    <Series.Sequence durationInFrames={BODY - TO_WINK}>
      <Sequence from={-TO_WINK} layout="none">
        <Shots2to19 />
      </Sequence>
    </Series.Sequence>
    <Series.Sequence durationInFrames={LOOP_FRAMES}>
      <Frame0Layers kind="png" before />
    </Series.Sequence>
  </Series>
);

// film.ts times the sound; it must count the same frames as the cut
if (FILM_FRAMES !== 60 + BODY + HOLD + LOOP_FRAMES) throw new Error(`film.ts: ${FILM_FRAMES} frames, the cut has ${60 + BODY + HOLD + LOOP_FRAMES}`);

/** The film with its mastered mix, voice + effects, from `node audio/render.mjs`. */
const FilmSound: React.FC = () => (
  <>
    <Film />
    <Audio src={staticFile("voice/film-mix.wav")} />
  </>
);

const FilmVoice: React.FC = () => (
  <>
    <Film />
    <Voice />
  </>
);

const still = { durationInFrames: 60, fps: 60, width: 1080, height: 1920 };

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Pot">
      <Composition id="PotAnimatic" component={PotAnimatic} defaultProps={{ cut: "subscribe" as const }} {...{ ...still, durationInFrames: POT_FRAMES }} />
      <Composition id="PotAnimaticFollow" component={PotAnimatic} defaultProps={{ cut: "follow" as const }} {...{ ...still, durationInFrames: POT_FRAMES }} />
      <Composition id="PotB1Full" component={PotBatch1} defaultProps={{ framed: false }} {...{ ...still, durationInFrames: B1_FRAMES }} />
      <Composition id="PotB1Framed" component={PotBatch1} defaultProps={{ framed: true }} {...{ ...still, durationInFrames: B1_FRAMES }} />
      <Composition id="PotDraft" component={PotBatch1} defaultProps={{ framed: true, cut: "subscribe" as const }} {...{ ...still, durationInFrames: DRAFT_FRAMES }} />
      <Composition id="PotDraftFollow" component={PotBatch1} defaultProps={{ framed: true, cut: "follow" as const }} {...{ ...still, durationInFrames: DRAFT_FRAMES }} />
      <Composition id="PotFilm" component={PotBatch1} defaultProps={{ framed: true, sound: true, cut: "subscribe" as const }} {...{ ...still, durationInFrames: DRAFT_FRAMES }} />
      <Composition id="PotFilmFollow" component={PotBatch1} defaultProps={{ framed: true, sound: true, cut: "follow" as const }} {...{ ...still, durationInFrames: DRAFT_FRAMES }} />
      <Composition id="PotTurn" component={PotTurn} {...{ ...still, durationInFrames: 150 }} />
    </Folder>
    <Composition id="Frame0Concept" component={Frame0Concept} {...still} />
    <Composition id="Frame0Brief" component={Frame0Brief} {...still} />
    <Composition id="Frame0Png" component={Frame0Layers} defaultProps={{ kind: "png" as const }} {...{ ...still, durationInFrames: 120 }} />
    <Composition id="Frame0Svg" component={Frame0Layers} defaultProps={{ kind: "svg" as const }} {...{ ...still, durationInFrames: 120 }} />
    <Composition id="EraBurst" component={EraBurst} {...{ ...still, durationInFrames: 60 }} />
    <Composition id="EraBurstCuts" component={EraBurst} defaultProps={{ stack: false }} {...{ ...still, durationInFrames: 60 }} />
    <Composition id="Shots23" component={Shots23} {...{ ...still, durationInFrames: 96 }} />
    <Composition id="RedBagStill" component={RedBag} defaultProps={{ still: true }} {...{ ...still, durationInFrames: 1 }} />
    <Composition id="RedBag" component={RedBag} {...{ ...still, durationInFrames: 48 }} />
    <Composition id="Shots234" component={Shots234} {...{ ...still, durationInFrames: 198 }} />
    <Composition id="Shots2345" component={Shots2345} {...{ ...still, durationInFrames: 246 }} />
    <Composition id="Shots23457" component={Shots23457} {...{ ...still, durationInFrames: 276 }} />
    <Composition id="Shots234578" component={Shots234578} {...{ ...still, durationInFrames: 318 }} />
    <Composition id="Shots2345789" component={Shots2345789} {...{ ...still, durationInFrames: 390 }} />
    <Composition id="Shots2to11" component={Shots2to11} {...{ ...still, durationInFrames: 504 }} />
    <Composition id="Shots2to12" component={Shots2to12} {...{ ...still, durationInFrames: 534 }} />
    <Composition id="FilmSound" component={FilmSound} {...{ ...still, durationInFrames: 60 + BODY + HOLD + LOOP_FRAMES }} />
    <Composition id="FilmVoice" component={FilmVoice} {...{ ...still, durationInFrames: 60 + BODY + HOLD + LOOP_FRAMES }} />
    <Composition id="Film" component={Film} {...{ ...still, durationInFrames: 60 + BODY + HOLD + LOOP_FRAMES }} />
    <Composition id="Shots2to19" component={Shots2to19} {...{ ...still, durationInFrames: 912 + COURT_FRAMES + PALACE_FRAMES + FINAL_FRAMES }} />
    <Composition id="Shots2to18" component={Shots2to18} {...{ ...still, durationInFrames: 912 + COURT_FRAMES + PALACE_FRAMES }} />
    <Composition id="Shots2to17" component={Shots2to17} {...{ ...still, durationInFrames: 912 + COURT_FRAMES }} />
    <Composition id="Shots2to16" component={Shots2to16} {...{ ...still, durationInFrames: 912 }} />
    <Composition id="Shots2to15" component={Shots2to15} {...{ ...still, durationInFrames: 732 }} />
    <Composition id="Shots2to13" component={Shots2to13} {...{ ...still, durationInFrames: 660 }} />
    <Composition id="Final" component={Final} defaultProps={{ ground: "red" as const }} {...{ ...still, durationInFrames: FINAL_FRAMES }} />
    <Composition id="FinalBlack" component={Final} defaultProps={{ ground: "black" as const }} {...{ ...still, durationInFrames: FINAL_FRAMES }} />
    <Composition id="Palace" component={Palace} {...{ ...still, durationInFrames: PALACE_FRAMES }} />
    <Composition id="Court" component={Court} {...{ ...still, durationInFrames: COURT_FRAMES }} />
    <Composition id="Pair" component={Pair} {...{ ...still, durationInFrames: 180 }} />
    <Composition id="Show" component={Show} {...{ ...still, durationInFrames: 72 }} />
    <Composition id="Office" component={Office} {...{ ...still, durationInFrames: 126 }} />
    <Composition id="Lost" component={Lost} {...{ ...still, durationInFrames: 30 }} />
    <Composition id="Turn" component={Turn} {...{ ...still, durationInFrames: 96 }} />
    <Composition id="Macro" component={Macro} {...{ ...still, durationInFrames: 18 }} />
    <Composition id="Attention" component={Attention} {...{ ...still, durationInFrames: 72 }} />
    <Composition id="Refuse" component={Refuse} {...{ ...still, durationInFrames: 42 }} />
    <Composition id="HerView" component={HerView} {...{ ...still, durationInFrames: 30 }} />
    <Composition id="XRay" component={XRay} {...{ ...still, durationInFrames: 48 }} />
    <Composition id="RulesWink" component={RulesWink} {...{ ...still, durationInFrames: 144 }} />
  </>
);
