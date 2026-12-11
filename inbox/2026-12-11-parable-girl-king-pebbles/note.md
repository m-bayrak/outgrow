---
date: 2026-12-11
from: claude
project: new
type: idea
---

Brief for the next short, agreed in outline with the owner on 2026-12-11, to be picked up in a new session: the parable of the girl, the king and the pebbles, told simply, with a voice-over, in colour. Suggested home: a new project `projects/parables/` (a series of parables), made from `templates/project/`. File this folder there and delete it.

Read first: `STYLE.md` (*Opening and ending* and *Montage*, the rules added on 2026-12-11 after Plato's Cave), `PUBLISHING.md` (*YouTube Shorts*), `projects/thought-experiments/references/REFERENCES.md` (Kevin Ngo films).

## Story

The father owes the king. The king offers a "fair game": a black and a white pebble in a bag. Black, she marries the king; white, the debt is forgiven. She sees him put two black pebbles in. She draws one, "accidentally" drops it on a path of countless pebbles, and says: let the one left in the bag tell which I drew. It is black, so hers "was" white. The king cannot admit he cheated.

## Look (owner's direction)

- **Two worlds.** The earthly world: colour, illustrated scenes with people and objects, inside a floating frame with irregular, cropped edges. The other dimension (her thinking): a red background with our white contour lines and the orange soul. When she thinks, we cut there; the lines show her options as roads that close, and the soul finds a third.
- **Colour** in the spirit of the Kevin Ngo films we studied (saturated, warm, illustrative, the hero on the brightest object), but with our own palette: take the principle, not his colours (`AGENTS.md`, the skill).
- **Jokes** between beats, e.g. the king winks at the viewer on "fair game", the crown slips when he bends, the father sweats.
- **Frame 0:** her hand over the bag, the king leaning in, caption "Black pebble = marry the king". Question and conflict in the first frame.
- **Final words** (draft): "Can't win the game? `Change` it."

## Voice-over

- Local TTS: Kokoro (Apache 2.0) via `kokoro-onnx`, installed outside the repo in `~/tools/kokoro` (`.venv` with Python 3.12, `kokoro-v1.0.onnx`, `voices-v1.0.bin`). Voice chosen by the owner: **`bm_george`** (British male), speed 1.1, `lang="en-gb"`. Owner may record the final in their own voice later.
- `voice-over.py` here renders each line to a WAV, a joined `narration.wav` with the gaps, and `timing.json`: `~/tools/kokoro/.venv/bin/python -I voice-over.py <out-dir> 1.1`.
- Sound effects and comic non-word voices (the king's "hmm") synthesized in code as in the 02 versions (`skills/outgrow-style/assets/reference-audio/`).

Draft timing (bm_george, ×1.1; 26.1 s of voice, ~29 s with the final words):

| Start | Line | Picture |
| --- | --- | --- |
| 0.00 | Black pebble — she marries the king. | Frame 0 (above) |
| 2.19 | White — her father's debt is gone. | |
| 4.87 | "A fair game," says the king. | Wink (joke) |
| 7.41 | But she saw him pick up two black ones. | Close-up: two black pebbles drop in |
| 10.48 | Refuse — her father goes to prison. | Other dimension: a road closes |
| 13.10 | Call him a cheat — she goes with him. | The second road closes |
| 15.86 | So she plays. | The soul finds a third line: **the turn** |
| 17.87 | Oops. | The pebble falls among thousands (joke) |
| 19.28 | "Never mind. The one left in the bag will tell us which I drew." | The king's face, a bead of sweat |
| 23.49 | It's black. | Black pebble on a palm |
| 24.64 | So hers was white. | The crown slips (joke); final words follow |

## Open

- **The turn lands at 15.9 s; the rule is about 8 s.** Proposed fix: merge the two "refuse / call him a cheat" lines into one, and play "Oops" as picture only.
- Owner approves the script, then concept frames or coded stills (6–9 frames plus the first 2.5 s), then a draft with the voice.
