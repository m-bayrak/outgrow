# Parables — work log

Append-only. Every agent adds an entry when it finishes a piece of work (format in `AGENTS.md`). Read the latest entries before starting.

## 2026-12-11 · claude · claude/parables-concept-frames-3ca41e
- New project `projects/parables/` from `templates/project/`, filed from `inbox/2026-12-11-parable-girl-king-pebbles/` (folder deleted): `BRIEF.md` (story, two worlds, four eras, characters, hook, beats, voice-over, decisions agreed with the owner on 2026-12-11), `project.json`, README row, site data rebuilt (no versions yet, so the site does not list it).
- `ideation-prompt.md` → `prompts/2026-12-11-pebbles-ideation.md`; `voice-over.py` → `tools/voice-over.py` (run line in `BRIEF.md`); later parables → `ideas/2026-12-11-next-parables.md`.
- Concept-frame prompts for ChatGPT: `prompts/2026-12-11-pebbles-concept-frames.md`: a shared style block (two worlds, floating frame, red dimension, palette with hex codes, characters), three sheets to run first (style and characters in three drawing manners; the four eras; props and the two worlds), 20 shots in film order with 2–3 alternatives each (key shots, contrast inserts, match-cut grids across eras), and an optional 20-panel storyboard.
- Open: the owner runs the sheets, then the shots, and sends PNG paths. Then the quality test: for frame 0, the era burst and the turn, a coded still built from the chosen concept against one built without it (thumbnail test: characters and era readable within half a second).
- Character sheets from the owner (generated in Codex): SHEET 1 A–C (one design in three finishes) and SHEET 1b D–G (four independent directions); images in `references/images/`, Codex's prompts in `prompts/`, studies `s1a`–`s1g` in `project.json` (web copies in `docs/media/parables/studies/`).
- Owner chose direction F (elongated editorial); E (shadow puppets) kept in reserve. Wide-angle close shots added at the owner's request. SHARED STYLE, SHEET 2 and shot 1 (the pebble falls straight into the bag) updated; BRIEF decisions.
- SHEET 2 (four eras, direction F) from the owner, study `s2`, approved; crown motifs outside the palace stay. Fix noted by the owner: the uncrowned king's head looks cut off on top; SHARED STYLE and SHEET 2 now ask for a complete head. Open: the courtroom gag "crown over his eyes" needs a crown or a new gag.
- Courtroom gag changed with the owner: the king sinks into his collar up to the eyes (BRIEF beats and decision, SHOT 17, storyboard).
- SHEET 3 (props and the two worlds) from the owner, study `s3` (proposed): the red dimension half is the coding reference for that world; the girl's dreamy look at the king must not recur. Frame-edge variant to choose (A clean cuts, B torn, C two cards).
- With the owner: floating frame variant A (clean cuts); card stack (variant C) to try for the era burst (SHOT 2 alternative D); the red dimension can also carry feelings, forebodings, reflection or contrast (SHARED STYLE, BRIEF decisions).
- Floating frame is an open question for the owner: SHOT 1, 2 and 11 also get a full-bleed variant to compare (prompts, step 3).
- SHOT 1 (frame 0) concepts from the owner: six images (A–C, two takes), studies `f1a1`–`f1c2`; frame 0 keeps the floating frame (owner). Claude's pick B1 (`f1b1`), with the wide-angle hand of B2.
