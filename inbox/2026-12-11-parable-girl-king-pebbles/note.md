---
date: 2026-12-11
from: claude
project: new
type: idea
---

Brief for the next short, agreed with the owner on 2026-12-11, to be picked up in a new session: the parable of the girl, the king and the pebbles, told simply, with a voice-over, in colour, across four eras. Suggested home: a new project `projects/parables/` (a series of parables), made from `templates/project/`. File this folder there (`ideation-prompt.md` goes to `prompts/`) and delete it. The decisions below go into the new project's BRIEF.

Read first: `STYLE.md` (*Opening and ending* and *Montage*, with the rules added on 2026-12-11 after Plato's Cave), `PUBLISHING.md` (*YouTube Shorts*), `projects/thought-experiments/references/REFERENCES.md` (Kevin Ngo films: contrast cuts, bursts of short shots).

## Story

The father owes the king. The king **publicly, before witnesses**, promises one black and one white pebble in a bag: black, she marries him; white, the debt is forgiven; refuse, her father goes to jail. She sees him put in two black ones. She draws one and, in one continuous, deliberate move (bag → closed fingers → path), lets it fall among countless pebbles. "Show us the one left." It is black; he promised one of each, so hers was white. He cannot deny it without confessing. The witnesses are required: without them the ending does not hold.

## Look

- **Two worlds.** The earthly world: warm, saturated, illustrated colour scenes inside a floating frame with irregular, cropped, slightly moving edges. The other dimension (her thinking): a deep red background with our white contour lines and the orange soul. Our own palette; take Kevin Ngo's principles (saturated, the hero on the brightest object, contrast cuts), not his colours.
- **Four eras: palace, office, TV game show, courtroom.** Everything is the same, only the surface changes. Rules: the pebbles never change (the anchor); an era changes only on a match cut with the same composition and gesture; each character keeps one trait across eras. Setup and turn (0–7.5 s) stay in the palace; eras alternate from ~9 s, one line per era; the end returns to the palace for the loop.
- **Contrast inserts** (≤1 s each): macro of a black pebble; top-down plan of the yard with the dotted fall path; X-ray cross-section of the bag; the king's wide-angle view of her and hers of him.
- **Characters** (from the GPT answer): the girl, clearly adult, orange clothes (links her to the soul), a long braid; the king, small head, big pear-shaped body, crimson cloak, an oversized three-pointed crown (a crown logo on the tie in the office); the father, tall and thin, holding a huge empty purse. Witnesses: two courtiers (in other eras: colleagues, studio audience, jury).

## Hook

- **Frame 0** (palace): the girl between the king's huge ring and his palm with two black pebbles; the second pebble is already rolling into the bag and her eyes follow it. Caption: **"BOTH BLACK. HOW DOES SHE WIN?"**
- **Second hook, 1.0–1.8 s: burst of eras**, four shots of ~0.2 s, the same gesture: two black pebbles drop into the bag (palace), an envelope on a desk (office), a lottery drum (game show), an evidence bag (courtroom). Back to the palace.

## Script

Voice: Kokoro `bm_george`, speed 1.1 (placeholder; see Voice-over). Times measured from the render.

| Time | Voice | Picture |
| --- | --- | --- |
| 0.0 | Both black. She noticed. | Frame 0 (above) |
| 1.0–1.8 | — | Burst of eras |
| 1.8 | — | Red dimension: the bag as a closed contour with two dark points |
| 2.3 | White: debt forgiven. Black: marry the king. | Captions one at a time next to the action. The king winks at us, sees she is looking at his palm, freezes. The bag "sighs" as it fills. |
| 5.3 | Refuse: Dad's jailed. | Guards by the father. She already reaches for the bag. |
| 6–7 | — | Red dimension: the lines of attention slide from her fingers to the bag, led by the soul. Cuts speed up 6.2 → 6.8 → 7.2 s. |
| **7.5** | She dropped hers. | **The turn.** One move: bag → closed fingers → path. A tiny pebble lands with a meteor-sized boom. |
| 9.1 | "Show us the one left." | Office: she points at the envelope. Witnesses lean in. |
| 11.2 | Black. | Game show: the drum gives up a black pebble. The king opens his mouth, sees the witnesses, closes it. |
| 12.4 | He'd promised one of each. | Red dimension: the promised pair; the empty place becomes a white outline. |
| 14.6 | So hers was white. | |
| 16.6 | Unless His Majesty fancied confessing. | Courtroom: the jury looks at him; the crown slides over his eyes. |
| 19.8 | Debt forgiven. Wedding cancelled. | Palace: the debt note torn up, the ring goes back to the king. |
| 22–25 | — | **Final words:** "He fixed the game. / She **changed** the question." ("changed" in orange), held ~2.5 s. |
| end | — | **Loop:** the king's hand picks up two black pebbles, as in frame 0. |

## Voice-over

- Placeholder: local Kokoro (Apache 2.0) via `kokoro-onnx`, installed outside the repo in `~/tools/kokoro` (`.venv` with Python 3.12, `kokoro-v1.0.onnx`, `voices-v1.0.bin`). `voice-over.py` here renders each line, a joined `narration.wav` with the gaps and `timing.json`: `~/tools/kokoro/.venv/bin/python -I voice-over.py <out-dir> 1.1`.
- **Final voice:** the owner records it in a third-party service with accents, **after the motion draft is approved** (text and pace fixed), before the final render: one WAV per line, dry, pace close to Kokoro (±10 % is fine). Check that the service plan allows commercial use.
- Sound effects and comic non-word voices synthesized in code as in the 02 versions (`skills/outgrow-style/assets/reference-audio/`).

## Next

Stills: 6–9 key frames on one sheet (frame 0, the era burst, red dimension at 6–7 s, the turn, two era beats, the final words) plus a check of the first 2.5 s; then a motion draft with the Kokoro voice.

Later parables for the series (from the GPT answer): Birbal's well (sold the well, not the water), paying for the smell of soup with the sound of coins, the tiger, the Brahmin and the jackal.
