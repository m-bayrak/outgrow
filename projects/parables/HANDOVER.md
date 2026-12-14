# Handover · parables · 2026-12-14 · claude · claude/parables-concept-frames-3ca41e (after SHOT 5)

## Now
- The pebbles parable is made shot by shot. Each shot is staged in code from Codex plates. SHOT 1–4 are approved as half-size drafts; SHOT 5 and 7 are approved; `Shots23457` (SHOT 2 → 7, 4.6 s) is the latest draft, waiting for the owner's review.
- Timeline: SHOT 3 now lasts 0.8 s, so everything after it is 0.3 s later than in BRIEF (SHOT 4 = 2.6–4.3 s).
- Inserts: only SHOT 5 (X-ray, 0.8 s, 4.3–5.1 s) plus ONE point-of-view insert (SHOT 6 or 7, 0.5 s, not chosen yet) before SHOT 8 at 5.6 s (BRIEF decision).
- Not pushed; nothing is on `main` yet. Keep working on this branch.

## Approved
- Style F, elongated editorial (`s1f`); frame 0 = B, over her shoulder (`f1b1`).
- SHOT 2, the era burst: side view with the fixed hand (`f2a2`), a card stack, one continuous pebble fall (`q3`).
- SHOT 3, red dimension: the bag from above drawn in code (`q9`), the strike (`q10`), held 0.8 s.
- SHOT 4: built from frame 0's layers (`q16`). Medium shot A: the king presents the bag and winks; close-up B: he freezes, a sweat bead appears, the bag droops. Text on black above the frame.
- SHOT 5, X-ray: concept A (`f5a`) used as the picture itself, split into layers; stills `q17`.
- SHOT 7 B, her view: plate B0 (`f7b0`) with B1's notes drawn in code; stills `q18`. The bulges stay as Codex drew them (owner). SHOT 6 dropped.
- Figurative characters come from generated images, never hand-coded SVG. The ring is on the ring finger (BRIEF).

## Files
- `BRIEF.md`: the beats table and the Decisions table.
- `prompts/2026-12-11-pebbles-concept-frames.md`: the SHARED STYLE block and every shot spec (SHOT 5–8 next).
- `references/images/pebbles-sheet-02-four-eras-f.png`, `pebbles-shot-01-b1-over-shoulder.png`: the style references to attach for Codex.
- `src/claude/src/Root.tsx`: compositions. `Shots23` = EraBurst + RedBag (48 + 48 frames); `Shots234` adds RulesWink (102 frames).
- `src/claude/src/pebbles/Frame0Layers.tsx`: frame 0's layers, plus the exports `Put`, `L`, `FRAME`, `ABOVE`, `HEAD` that later shots reuse.
- `src/claude/src/pebbles/RulesWink.tsx`: SHOT 4, the pattern for a shot built from existing layers (floating frame, caption, camera).
- `src/claude/src/pebbles/RedBag.tsx`, `bagOutline.ts`: SHOT 3, the red-dimension line drawing.
- `src/claude/src/pebbles/XRay.tsx`, `scripts/prep-xray.py`: SHOT 5 and the script that splits concept A into `public/f5` (git-ignored; rerun it after a fresh checkout).
- `src/claude/src/pebbles/HerView.tsx`, `scripts/prep-plate.py`: SHOT 7 and the script that extends a concept past its own frame (`public/f7`, git-ignored; rerun after a fresh checkout).
- `src/claude/scripts/prep-layers.py`: keys the #00ff00 plates. Run it with `uv run -q --with pillow --with numpy python scripts/prep-layers.py public/<dir>`. The keyed plates sit in `public/f0`–`f4`, which is git-ignored.

## How
- In `src/claude/`: `npx remotion bundle src/index.ts --out-dir=build`, then `pnpm lint`.
- Stills: `npx remotion still build <Comp> out/x.png --frame=N`, or `scripts/stills.sh [seconds …]` → `out/sheet.png`. Check frames at ~110 px too.
- Draft: `npx remotion render build <Comp> out/x.mp4 --scale=0.5 --codec=h264 --crf=20` (local, not committed). Check the cuts with an ffmpeg tile strip.
- Studies: `project.json` → `node scripts/encode-studies.mjs` → `node scripts/build-site-data.mjs`.

## Next
- The owner's review of the `Shots23457` draft.
- Then SHOT 8, "Refuse: Dad's jailed." (5.6 s; spec in `prompts/2026-12-11-pebbles-concept-frames.md`): Codex message (attach frame 0's layers as masters; name the king's plum bag) → studies → stills → draft after `Shots23457`.

## Traps
- Codex swaps props: in SHOT 4's concepts the plum bag became the father's sand purse. Name the king's plum bag and attach frame 0.
- Hands: palm toward the viewer, fingers pointing right, thumb up = a LEFT hand. Mirroring changes the hand and moves the arm to the other shoulder. Hands turn only partly (owner). For a new pose, ask Codex to EDIT the existing hand layer.
- Ask Codex for margins: plates that touch the canvas edge get cut. Keep the right 12% strip and the bottom 22% free of key elements.
- A still hold reads as dead; keep a slow push-in or something breathing.
- Give the owner feedback in text first, before acting on a critique. Ask for images by PNG path. Scrub `/Users/...` paths from saved prompts (the SHOT 4 palm prompt still has some).
