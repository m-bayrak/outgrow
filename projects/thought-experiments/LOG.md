# Thought Experiments — work log

Append-only. Every agent adds an entry when it finishes a piece of work (format in `AGENTS.md`). Read the latest entries before starting.

## 2026-12-08 · claude · claude/thought-experiments-brief-8e87d0
- New project from `templates/project/`: `BRIEF.md` (series concept, art direction, decisions), `project.json`, `references/REFERENCES.md` (external philosophy video, observation only), README row.
- Series script `SCRIPT.md` and four ideas in `ideas/`: Ship of Theseus (first), Plato's Cave, Sisyphus, Buridan's Donkey; each with frame-0 hook, beats with timings and three final-words options. Sorites heap left in the backlog.
- No code, no renders. `docs/data/projects.json` not rebuilt (no versions yet).
- Open: the owner picks the idea and final words for the stills stage.
- Owner chose Ship of Theseus with "Every plank **changed**. / The thread didn't." (BRIEF decision, idea status in progress). Next: stills, after the owner's go-ahead.
- Ship of Theseus beats revised with the owner (`SCRIPT.md`, BRIEF decision, idea file): plank renewal (worn wavy → smooth taut), shared "two short, one long" rhythm of ship and wings, a beat of doubt, taut lines before the breakthrough. Next: concept-frame prompts for GPT or coded stills, on the owner's go-ahead.
- Concept-frame prompts for ChatGPT (frame 0, breakthrough, final): `prompts/2026-12-08-ship-of-theseus-concept-frames.md`; `used_for` to be filled once images are chosen.
- Concept frame 1 (hook) from the owner: `references/images/frame-01-hook.png`, row in `REFERENCES.md` with fixes for code.
- Ship of Theseus climax changed with the owner: the renewed ship grows instead of opening into wings (`SCRIPT.md`, BRIEF decision, idea file); prompts for concept frames 2 and 3 rewritten.
- Concept frame 2 (breakthrough, the ship grows): `references/images/frame-02-growth.png`, row in `REFERENCES.md`.
- Growth rules for Ship of Theseus agreed (smaller ship at frame 0, camera still while it grows, unchanged bow/sail/rhythm, new jib at the bow): `SCRIPT.md`, BRIEF decision; frame 3 prompt now includes the jib.
- Concept frame 3 (final): `references/images/frame-03-final.png`. Visible thread agreed: orange stitches through every renewed plank join into one line to the soul and flare with "The thread didn't."; no wake (`SCRIPT.md`, BRIEF decision). All three concept frames in; next: coded stills on the owner's go-ahead.
- Stills stage: Remotion project `src/claude/` (`ship.ts` geometry, `scene.ts` timeline as a pure function of time, `Stage.tsx` drawing and words; `scripts/stills.sh [seconds…]`). Eight key frames in `references/images/claude-stills-01-sheet.jpg`. Open for the owner: ship size at frame 0 (leaves the lower third empty), the thread's meander, the jib bunched while it unfolds.
- Owner: the jib merged with the main sail. Jib moved to its own triangle between the main leech and the bow (head on a forestay, clew on the deck), main sail narrower; sheet `references/images/claude-stills-02-sheet.jpg`.
- Owner: the jib looked like a cheap plain triangle. Redone as cloth: 18 bellied lines hung from the main sail's leech and gathered at the bow, fine knots and a sheet (`ship.ts`, thin rigging lines in `Stage.tsx`); sheet `references/images/claude-stills-03-sheet.jpg`.
- Owner: add the stern railing from the concept frames to the grown ship. It rises out of the deck with the growth (`ship.ts` `rail`, `scene.ts`); SCRIPT, BRIEF and REFERENCES updated; sheet `references/images/claude-stills-04-sheet.jpg`.
- Owner: the railing was too plain. Redone after the concept frame: rounded tube, sloped and overhanging the stern, paired posts closer toward the stern, rounded stern corner (`ship.ts`); sheet `references/images/claude-stills-05-sheet.jpg`.
- Motion draft (half-res, 13 s, not committed: `src/claude/out/draft.mp4`). Reviewed as frame strips; added a camera push-in while planks are renewed (2.6–6.3 s, ×1.16), held still while the ship grows, pulled back with the pan (8.5–10 s); a small nudge on every strike.
- Published version 01 "Ship of Theseus" (parent null): master `src/claude/out/final-01.mp4` (1080 × 1920, 60 fps, 13 s, crf 18, not committed), web copy and poster `docs/media/thought-experiments/01-claude-ship-of-theseus.{mp4,jpg}` (poster at 12 s), `project.json`, site data, README row. Same frame rendered twice: identical checksums.
- Open: sound (as in Straight Nail 02) if the owner wants it; master as a GitHub Release when asked; push and PR when asked; next ideas in `SCRIPT.md` (Plato's Cave, Sisyphus, Buridan's Donkey).
- Codex's branch `codex/theseus-publication-notes` (dc452d7) opened a parallel `ship-of-theseus` project. With the owner: not merged. Its publication plan (window, cadence, metrics, description, pinned comment) moved to `ideas/2026-12-08-ship-of-theseus-publication.md` (author codex; older-film details marked) with Claude's additions (title naming the paradox, hashtags); its early brief kept as `ideas/2026-12-08-codex-ship-of-theseus-early-notes.md` (status dropped). BRIEF decision added. Codex's branch left untouched.
- Master of version 01 attached to GitHub Release `thought-experiments-01` (tag on 17a7cc7, silent); `master` link added in `project.json`, site data rebuilt.
- Sound (owner's request): `src/claude/audio/` (`dsp.ts`, `master.ts`, `render.mjs` from Straight Nail; new `score.ts`), rendered to `src/claude/public/theseus-sfx.wav` and played by `Theseus` with `<Html5Audio>`. Effects only, all in D, every cue timed from `STRIKES` and `T` in `scene.ts`; `node audio/render.mjs --map` prints the sound map. Ideas: a sea wash under everything; hull creaks in the ship's rhythm (two short, one long), silent during the doubt and back at the recognition with a kalimba playing the same rhythm; a knock, a climbing kalimba note and a thread-pull per plank; tightening creak and crackle before the breakthrough, rising glass bells at it; cloth for the jib, wooden ticks for the railing; knock and bell for the words.
- Checks: −14.1 LUFS integrated; two renders identical byte for byte. Half-res draft with sound `src/claude/out/draft-sound.mp4` (not committed) for the owner's review.
- Published version 02 "With sound" (parent 01): master `src/claude/out/final-02.mp4` in GitHub Release `thought-experiments-02` (tag on ae26172), web copy and poster `docs/media/thought-experiments/02-claude-with-sound.{mp4,jpg}` (−14.2 LUFS, peak −2.1 dBFS), `project.json`, site data, README row.

## 2026-12-09 · claude · claude/hook-sparks-wave
- Owner shared early YouTube analytics for Ship of Theseus 02 (numbers kept out of the repo): more swipes than usual at the start, high completion for those who stayed. Frames 0–1.5 s were nearly still, with a dim soul and an empty lower half.
- Decision with the owner: frame 0 moves at once, with sparks flying off the soul and a wave rolling through the lines. Added to `STYLE.md` (protagonist, impact, *Opening and ending*), the `outgrow-style` skill (`SKILL.md`, `references/style.md`, a spark recipe with untuned starting values in `references/recipes.md`), the series `BRIEF.md` (story step 1, decision row) and `SCRIPT.md` (series frame 0, Plato's Cave frame 0).
- Open: tune the sparks in code with the next piece (Plato's Cave stills); recheck Ship of Theseus 02 at 48 h and 7 days.

## 2026-12-09 · claude · claude/plato-cave-plan
- Owner chose Plato's Cave as the next short, built with all rules so far (moving frame 0, hook text, ASMR sound); voice-over deferred to a separate later test. Both decisions in `BRIEF.md`. Our reading differs from Plato's on purpose: the light is the soul's own, so the shadows are its own fears.
- Open for the owner (planned for 2026-12-10): pick the final words (recommended "`Turn` around. / The light is you."), then stills, 6–9 frames on a sheet plus a separate check of the first 2.5 s; confirm in the stills that "the shadows copy the soul" reads before the turn.
- Later tests, one at a time: voice-over; a parable (the clever girl and the king); a "made with Claude" breakdown of our own pieces with prompts in the comments.

## 2026-12-10 · claude · claude/owner-analysis-2d266f
- Analysis with the owner of why the shorts plateau (numbers kept out of the repo). All four shorts: fewer than half of viewers stayed at the start; Straight Nail moved from frame 0 but opened near-black and kept the fewest; Outgrow (full-frame rings) kept the most; the object-in-trouble films held the viewers who stayed, the abstract ones lost them mid-film. Every short was one unbroken shot (0 cuts by scene detection).
- Studied six code-drawn films by Kevin Ngo on X frame by frame, with cut and loudness measurements on the ones the owner downloaded (files kept outside the repo). Links and time ranges in `references/REFERENCES.md`.
- Rules added: `STYLE.md` (thumbnail test, strongest image at frame 0, second hook at 1.5–2 s, loop through an object, new *Montage* section, word-per-cut hook phrase, near-silence before the decisive hit, up to ~30 s), mirrored in `skills/outgrow-style/` (`SKILL.md`, `references/style.md`); `PUBLISHING.md` (new *YouTube Shorts* and *X* sections). Decision row in `BRIEF.md`.
- Next: Plato's Cave stills built as a montage (shot list with lengths, frame 0 = fire and a large shadow, hook phrase one word per cut, lines measuring the shadows); compare its first-19-hour "stayed" share with the four earlier shorts.

## 2026-12-10 · claude · claude/busy-benz-902ffe
- Plato's Cave script redone for the montage model after the owner's analysis (PR #30): ideation request `prompts/2026-12-10-plato-cave-ideation.md`, run by the owner in ChatGPT and Gemini; synthesis chosen by the owner. `SCRIPT.md` section 2 is now a 14-shot list (~25 s): giant shadow of one chain link at frame 0, the small ring revealed at 1.75 s, the shadow repeating the soul's signature move, measuring rays converging in the soul, the shadow shrinking as the soul nears the ring, out over the horizon, loop by a push-in on the slack link. Hook "PLATO'S CAVE / WHERE'S / THE / FIRE?", final words "~~WHERE'S~~ YOU'RE THE FIRE. / Every shadow **proves** it." Two BRIEF decisions; idea file in progress.
- Concept-frame prompts for ChatGPT, one per shot (14) plus an optional storyboard sheet, at the owner's request: `prompts/2026-12-10-plato-cave-concept-frames.md`.
- Storyboard from the owner: `references/images/plato-cave-storyboard-01.png`, row in `REFERENCES.md` with fixes; prompts for shots 3, 9, 10 and 13 sharpened after it.
- Second storyboard variant: `references/images/plato-cave-storyboard-02.png` (the first renamed `-01`); 02 is the main reference (row in `REFERENCES.md`).
- Shot 1 from the owner: `references/images/plato-cave-shot-01-hook.png`, row in `REFERENCES.md`.
- With the owner: frame 0 carries only the name "PLATO'S CAVE"; "WHERE'S" moves to shot 2 and "THE FIRE?" to shot 3 (`SCRIPT.md`, BRIEF decision, prompts).
- Shot 3 from the owner: `references/images/plato-cave-shot-03-second-hook.png`, row in `REFERENCES.md`.
- Shot 4 from the owner, three alternatives: `plato-cave-shot-04-c-inside.png` and `-a-squeezed.png` chosen as the two halves of the shot (`SCRIPT.md` updated), `-b-diagonal.png` not taken; rows in `REFERENCES.md`.
- Shot 9 from the owner, three alternatives: `plato-cave-shot-09-a-profile.png` chosen (same framing as shot 3, so the turn answers the second hook; `SCRIPT.md` updated), the scale of `-b-monumental` taken, `-c-from-wall` not taken; rows in `REFERENCES.md`.
- Open: shot 13 (final words) next as PNG paths; then coded stills on the owner's go-ahead.
