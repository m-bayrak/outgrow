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
