# Handover · parables · 2026-12-21 · claude · claude/parables-02-rough

## Now
- Version `01` "The Pebbles" is published; its results and lessons are in `PUBLISHING.md`.
- Next film: **The pot above the fire**, version `02`. Script version 4 (`ideas/2026-12-21-pot-script-v4.md`) is agreed; its timing animatic with a one-narrator placeholder voice (`PotAnimatic`, `PotAnimaticFollow`, 22.0 s) waits for the owner. The earthly shots come from generated images, as in 01; only the red turn is coded.
- The owner likes the story. The cast of The Pebbles (king, father, girl) is Claude's proposal; the owner was told the work goes on with it unless they object.

## Approved
- From version 01: style F, the clean model sheet `s4d` as the canon for cast and heights (king 100, girl 125, father 140), red dimension in code, figures from generated images.
- Sound is ASMR only, no cartoon effects (BRIEF, 2026-12-16). Series name "The Thread Within", `@the.thread.within`.

## Lessons from the numbers (`PUBLISHING.md`, *The Pebbles on Instagram and YouTube*)
- Change only the ending: the final line lands on the resolution, ~0.3–0.5 s, then loop into frame 0 (a test against STYLE's 2–3 s hold).
- Viewers leave at 2–6 s (before the turn) and at the rice once the joke is guessed: keep both short and check them first.
- One fact per shot, one new device per episode (here: the lake turns 90°). No call to follow inside the film.
- The series words, banner and pinned post are done (`ideas/2026-12-18-reasons-to-follow.md`); the cat and the hidden next object belong in the film.

## Files
- `ideas/2026-12-18-pot-above-the-fire.md`: shot plan, geometry of the turn, screenshot frame, post texts, risks. The main file.
- `ideas/2026-12-18-conclusions-after-pebbles.md`: the owner's conclusions (one fact, one shot; one new device per episode).
- `ideas/2026-12-18-reasons-to-follow.md`: what ties the films into a series (proposed: numbered absurd objects, the cat, the hidden next object).
- `skills/outgrow-style/SKILL.md` (*A film of many shots*) and `references/libraries.md`.
- `src/claude/src/pebbles/Pair.tsx` (contours, soul strike), `RedBag.tsx` (line recipes), `film.ts` and `voiceLines.ts` (how time and voice are kept).
- `src/claude/src/pot/`: `film.ts` (shots, lengths, voice cues of version 4), `Animatic.tsx` (cards under the voice, both cuts), `Turn.tsx` (the turn), `sketch.tsx` (shapes).
- `tools/voice-over.py` + `tools/lines-02.json`: Kokoro placeholder voice; `tools/cut-voice.py`: cuts one final take into lines.

## How
- In `src/claude/`: `npx remotion bundle src/index.ts --out-dir=build`, `pnpm lint`; still `npx remotion still build <Comp> out/x.png --frame=N`; draft `npx remotion render build <Comp> out/x.mp4 --scale=0.5 --codec=h264 --crf=20`.
- Placeholder voice (from `src/claude/`): `~/tools/kokoro/.venv/bin/python -I ../../tools/voice-over.py ../../tools/lines-02.json public/voice 1.1`.
- Animatic: `npx remotion render build PotAnimatic out/v4/pot-v4-animatic-subscribe-half.mp4 --scale=0.5 --codec=h264 --crf=20` (and `PotAnimaticFollow`).

## Next
1. Shots in batches of 3–4 from the canon sheets (`pot-props-sheet-clean-b.png`, `pot-poses-sheet-clean.png`, cast `s4d`), first batch 0–7 s (promise, moon and dawn, refusal, the watched lamp): the zone where viewers leave.
2. The king's coin-lift hand: open palm or regenerated in the shot request (BRIEF 2026-12-21).
3. Open: the hidden object of the next parable in the climb.

## Traps
- Codex copies every wrong detail of a sheet: clean it first. Two takes of a detail, then change the approach.
- Codex plates start their frame at about 25 % of the height: scale the plate, do not extend it.
- `public/f*/` and `public/voice/` are git-ignored: rerun the prep scripts after a fresh checkout.
- A raster zoom past about 1.3 is soft; a still hold reads dead (keep something breathing).
- Do not push `claude/parables-concept-frames-3ca41e` (local paths in its history). No local user paths in saved prompts.
- To the owner: text in Ukrainian first, images by PNG path, Codex tasks as one ready message.
