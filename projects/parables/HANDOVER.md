# Handover · parables · 2026-12-15 · claude · claude/parables-concept-frames-3ca41e (after SHOT 18)

## Now
- Shot by shot, staged in code from Codex plates (or drawn in code in the red dimension). Latest approved draft: `Shots2to18` (SHOT 2 → 13, 15–18; 21.4 s; frame 0 / SHOT 1 is not in it). Now: SHOT 19, the final words, at 22.4 s.
- Timeline vs the BRIEF beats table: +0.3 s (SHOT 3 is 0.8 s), +0.5 s (SHOT 12 insert), −1.2 s (SHOT 16 is 3.0 s). SHOT 6 dropped, SHOT 14 set aside; the owner doubts the era cuts in this form: decide on the whole piece.
- Not pushed; nothing on `main`. Keep working on this branch.

## Approved (stills / study ids)
- Style F (`s1f`), frame 0 (`f1b1`); SHOT 2 `q3`, 3 `q9`/`q10`, 4 `q16`, 5 `q17`, 7B `q18`, 8 `q20`, 9 `q28`, 10 `q22`, 11 `q23`, 12 `q25`, 13 `q30`, 15 `q31`, 16 `q32`, 17 `q33`, 18 `q34`.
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
- SHOT 19, the final words (`Final.tsx`, 216 frames, 22.4–26.0 s): stills `q35` wait for the owner, red (`Final`) or black (`FinalBlack`) ground. Then the draft `Shots2to19` (1284 + 216 = 1500 frames, 25.0 s).
- After that: the girl's walk in SHOT 18 B. The owner asked for a more realistic one, after the final words: one Codex sheet with 4–6 step phases of her skirt and legs only; head, torso, arms and braid stay from B2 and move in code (~12 poses per second).
- Then the whole piece: add frame 0, decide on the era cuts and the loop (SHOT 20).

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
