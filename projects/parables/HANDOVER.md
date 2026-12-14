# Handover · parables · 2026-12-14 · claude · claude/parables-concept-frames-3ca41e

## Now
- The pebbles parable is made shot by shot. Each shot is staged in code from Codex plates. SHOT 1–4 are approved as half-size drafts; `Shots234` (SHOT 2 → 4, 3.3 s) is the latest.
- Timeline: SHOT 3 now lasts 0.8 s, so everything after it is 0.3 s later than in BRIEF (SHOT 4 = 2.6–4.3 s).
- Next is SHOT 5, the X-ray insert of the bag (spec: `prompts/2026-12-11-pebbles-concept-frames.md`, "SHOT 5"). It starts at ~4.3 s. No concepts exist for it yet.
- Not pushed; nothing is on `main` yet. Keep working on this branch.

## Approved
- Style F, elongated editorial (`s1f`); frame 0 = B, over her shoulder (`f1b1`).
- SHOT 2, the era burst: side view with the fixed hand (`f2a2`), a card stack, one continuous pebble fall (`q3`).
- SHOT 3, red dimension: the bag from above drawn in code (`q9`), the strike (`q10`), held 0.8 s.
- SHOT 4: built from frame 0's layers (`q16`). Medium shot A: the king presents the bag and winks; close-up B: he freezes, a sweat bead appears, the bag droops. Text on black above the frame.
- Figurative characters come from generated images, never hand-coded SVG. The ring is on the ring finger (BRIEF).

## Files
- `BRIEF.md`: the beats table and the Decisions table.
- `prompts/2026-12-11-pebbles-concept-frames.md`: the SHARED STYLE block and every shot spec (SHOT 5–8 next).
- `references/images/pebbles-sheet-02-four-eras-f.png`, `pebbles-shot-01-b1-over-shoulder.png`: the style references to attach for Codex.
- `src/claude/src/Root.tsx`: compositions. `Shots23` = EraBurst + RedBag (48 + 48 frames); `Shots234` adds RulesWink (102 frames).
- `src/claude/src/pebbles/Frame0Layers.tsx`: frame 0's layers, plus the exports `Put`, `L`, `FRAME`, `ABOVE`, `HEAD` that later shots reuse.
- `src/claude/src/pebbles/RulesWink.tsx`: SHOT 4, the pattern for a shot built from existing layers (floating frame, caption, camera).
- `src/claude/src/pebbles/RedBag.tsx`, `bagOutline.ts`: SHOT 3, the red-dimension line drawing.
- `src/claude/scripts/prep-layers.py`: keys the #00ff00 plates. Run it with `uv run -q --with pillow --with numpy python scripts/prep-layers.py public/<dir>`. The keyed plates sit in `public/f0`–`f4`, which is git-ignored.

## How
- In `src/claude/`: `npx remotion bundle src/index.ts --out-dir=build`, then `pnpm lint`.
- Stills: `npx remotion still build <Comp> out/x.png --frame=N`, or `scripts/stills.sh [seconds …]` → `out/sheet.png`. Check frames at ~110 px too.
- Draft: `npx remotion render build <Comp> out/x.mp4 --scale=0.5 --codec=h264 --crf=20` (local, not committed). Check the cuts with an ffmpeg tile strip.
- Studies: `project.json` → `node scripts/encode-studies.mjs` → `node scripts/build-site-data.mjs`.

## Next
- Ask the owner first: do the inserts SHOT 5–7 (X-ray, king's view, her view) stay, and how long is each? SHOT 8, "Refuse: Dad's jailed.", follows them.
- Then, for SHOT 5: write one ready-to-paste message for Codex (concepts A and B from the spec), save the prompt, and turn the images into studies. Then coded stills (6–9 frames on a contact sheet). After approval, a half-size draft joined after `Shots234`.

## Traps
- Codex swaps props: in SHOT 4's concepts the plum bag became the father's sand purse. Name the king's plum bag and attach frame 0.
- Hands: palm toward the viewer, fingers pointing right, thumb up = a LEFT hand. Mirroring changes the hand and moves the arm to the other shoulder. Hands turn only partly (owner). For a new pose, ask Codex to EDIT the existing hand layer.
- Ask Codex for margins: plates that touch the canvas edge get cut. Keep the right 12% strip and the bottom 22% free of key elements.
- A still hold reads as dead; keep a slow push-in or something breathing.
- Give the owner feedback in text first, before acting on a critique. Ask for images by PNG path. Scrub `/Users/...` paths from saved prompts (the SHOT 4 palm prompt still has some).
