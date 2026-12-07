# Straight Nail — work log

Append-only. Every agent adds an entry when it finishes a piece of work (format in `AGENTS.md`). Read the latest entries before starting.

## 2026-12-07 · claude · claude/straight-nail
- Set up the project from `inbox/2026-12-07-straight-nail/` (brief agreed with the owner earlier that day): `BRIEF.md` with story, words, art direction, planned beats and seven decisions; seven Codex concept frames in `references/images/` with rows in `REFERENCES.md`; the source illustration listed as external, not stored.
- The frames are studies `f1a`–`f7` in `project.json` (group "Concept frames"); web copies in `docs/media/straight-nail/studies/`, site data rebuilt. The site does not link a project without versions yet, so they appear only once version 01 exists.
- The Codex prompts behind the frames were not in the inbox note, so `prompts/` is empty. Inbox folder removed.
- Open: the source link; then 6 stills in code as one contact sheet (both line-1 frames and the finale with words), one revision round.

## 2026-12-07 · claude · claude/straight-nail-stills
- New Remotion project `src/claude/` (1080 × 1920, 60 fps): composition `NailFrames` with six coded key frames — (1) spark drawing board, nails and hammer, handle converging into the spark; (2) left nail bowing, contact colour on the bend, wave through the board, spark on the middle nail; (3) freeze: symmetric bows, hammer raised, the tear, line 1a; (4) impact "light, not cracks": pulse down the nail from the visible head, board sag and orange wave, line 1b with a ripple; (5) threads fanning from the nail head, white lines following, hammer gone; (6) wings on the orange nail stem with `Don't bend.` / `Draw your own` / `picture.` (only Draw orange).
- `scripts/stills.sh` renders the frames and `out/sheet.png`; the sheet is in `references/images/claude-stills-01-sheet.jpg`. Deterministic (same checksum on re-render), `pnpm lint` clean.
- Choices to confirm: line 1 is ~50 px, not 64–70 px (at that size "THE MORE HONEST YOU ARE," does not fit the width) and sits at 72–75.5 % of the height, at the edge of the bottom safe zone; finale words at 59–75 %, so the camera pulls back to 0.7 and the wings stop at ~8 % from the top.
- Fonts load from Google Fonts at render time; a first render may time out on a slow connection, just rerun.
- Open: the owner's one round of revisions on the sheet, then the half-resolution draft.
- Owner approved how the finale words arrive (spark strike for "Don't bend.", spark writing "Draw your own picture." and resting as the full stop); recorded in the BRIEF decisions.
- Owner approved the stills sheet as it is (no revisions); next stage: the half-resolution motion draft.
