# Handover · parables · 2026-12-16 · claude · claude/parables-concept-frames-3ca41e (voice and sound on the film)

## Now
- Shot by shot, staged in code from Codex plates (or drawn in code in the red dimension). The film is finished and approved: version `01` (composition `FilmSound`), SHOT 14 set aside.
- Timeline vs the BRIEF beats table: +0.3 s (SHOT 3 is 0.8 s), +0.5 s (SHOT 12 insert), −1.2 s (SHOT 16 is 3.0 s). SHOT 6 dropped, SHOT 14 set aside; the era cuts stay.
- Published branch: `claude/parables-01-pebbles`. Do not push `claude/parables-concept-frames-3ca41e` (local paths in its history).

## Approved (stills / study ids)
- Style F (`s1f`), frame 0 (`f1b1`); SHOT 2 `q3`, 3 `q9`/`q10`, 4 `q16`, 5 `q17`, 7B `q18`, 8 `q20`, 9 `q28`, 10 `q22`, 11 `q23`, 12 `q25`, 13 `q30`, 15 `q31`, 16 `q32`, 17 `q33`, 18 `q34`, 18 B walk `q36`, 19 `q35`.
- Figurative characters come from generated images, never hand-coded SVG; the red dimension is vector code. The ring is on the ring finger.
- Codex concept messages ask for 2 variants of each option (owner).

## Files
- `BRIEF.md` (beats, Decisions), `LOG.md`; `prompts/2026-12-11-pebbles-concept-frames.md`: SHARED STYLE + every shot spec.
- Message pattern: local Codex `prompts/2026-12-15-pebbles-shot15-game-show-codex.md`; cloud Codex `prompts/2026-12-14-pebbles-shot13-office-codex.md`, *Cloud version*.
- `src/claude/src/Root.tsx`: one composition per shot plus the chained drafts (`Shots2to18` = `Shots2to17` 1080 + `Palace` 204 frames).
- `src/claude/src/pebbles/`: `Office.tsx` (layers cut from plates: `scripts/prep-office13.py`), `Show.tsx` (two aligned plates, face swap), `Court.tsx` (head, robe and eyes as layers: `scripts/prep-court17.py`), `Palace.tsx` (`scripts/prep-palace18.py`), `Pair.tsx` (contours by marching squares, soul strike), `RedBag.tsx` (line recipes), `RulesWink.tsx` (`Floating`, `Sweat`), `Frame0Layers.tsx` (`FRAME`, `ABOVE`, pebble).
- `src/claude/scripts/prep-plate.py`: extends a Codex plate past its own frame. `public/f*/` is git-ignored: rerun the prep scripts after a fresh checkout (sources named at the top of each shot's .tsx).

## How
- In `src/claude/`: `npx remotion bundle src/index.ts --out-dir=build`, `pnpm lint`; stills `npx remotion still build <Comp> out/x.png --frame=N`; draft `npx remotion render build <Comp> out/x.mp4 --scale=0.5 --codec=h264 --crf=20`; check cuts with an ffmpeg tile strip.
- Studies: `project.json` → `node scripts/encode-studies.mjs` → `node scripts/build-site-data.mjs` (it also checks prompt files).

## Next
- The whole piece: composition `Film` (1680 frames, 28.0 s: SHOT 1 60 + `Shots2to19` 1548 with SHOT 4 held 42 frames longer (`HOLD`) + SHOT 20 loop 30). From 4.3 s on, film time = the time in the chained drafts + 1.0 + 0.7 s. The era cuts stay; frame 0's caption holds over the era burst.
- Voice: the owner's ElevenLabs take 1 ("Tom - Dramatic Storyteller"), local only: `public/voice/raw/tom-1.mp3` (git-ignored; take 2 beside it is slower). `tools/cut-voice.py` cuts it into `public/voice/a01–a13.wav`; cues in `src/pebbles/voiceLines.ts`; approved by the owner.
- Sound: `audio/score.ts` (cues from `src/pebbles/film.ts`), `node audio/render.mjs` writes the effects and the mastered mix `public/voice/film-mix.wav` (both git-ignored), `--map` lists the cues. Rerun it after any timing change, then bundle. Composition `FilmSound`; approved by the owner.
- Version `01` "The Pebbles" is in `project.json` and `docs/media/parables/01-claude-pebbles.mp4`; the owner approved the film. Master local: `out/pebbles-master.mp4`.
- Next: the PR from `claude/parables-01-pebbles` waits for the owner; after the merge, the master to a GitHub Release `parables-01` when asked.

## Traps
- SHEET 2 (four eras) has wrong details that Codex copies: for the palace use `s4d` instead (heights in BRIEF 2026-12-15).
- Codex plates start their frame at ~25% of the height: scale the plate so its frame fills ours; extending smears the top (SHOT 15).
- Codex rarely keeps an edit aligned; when it does (C1), swap only the changed region, hard cut, no crossfade; never scale a feathered layer alone (doubled edges).
- Two plates of one gag must start in the same state (SHOT 17 A showed the king already sunk: his head was replaced).
- Cutting a layer from a plate: include its whole edge (a fingertip left behind showed in SHOT 13 B); place effects (steam) from measured points.
- Literal numbers in a prompt ("envelope at 55%") can wreck the composition; first takes were often better.
- Cloud Codex works from `main`: paste the style in, the owner attaches references, it pushes to `codex/...`; take files with `git checkout origin/<branch> -- <paths>`. Local Codex may add its own prompt file: fix it to the site format.
- Hands: palm to viewer, fingers right, thumb up = LEFT hand; edit an existing hand rather than ask for a new pose.
- Raster zoom past ~1.3 is soft; a still hold reads dead (keep a push or something breathing).
- Feedback to the owner in text first; images by PNG path; no `/Users/...` in saved prompts.
