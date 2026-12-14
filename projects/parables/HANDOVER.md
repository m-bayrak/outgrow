# Handover · parables · 2026-12-14 · claude · claude/parables-concept-frames-3ca41e

## Now
- Making the pebbles parable shot by shot, each in code from Codex plates. SHOT 1–3 are done at draft stage.
- SHOT 4 (2.6–4.3 s, 1.7 s; SHOT 3 now 0.8 s): stills `q16` and the half-size draft `Shots234` (= `Shots23` + `RulesWink`, 3.3 s, local `src/claude/out/shots234-draft.mp4`) approved. SHOT 4 is done.

## Approved
- Style F, elongated editorial (`s1f`); frame 0 = B, over her shoulder (`f1b1`).
- SHOT 2 era burst: side view with the fixed hand (`f2a2`), card stack, one continuous pebble fall (`q3`).
- SHOT 3 red dimension: the bag from above drawn in code (`q9`), the strike (`q10`); the `Shots23` draft approved.
- SHOT 4: A → B. Medium shot A (~0.8 s): the king presents the bag and winks. Then a push or cut to close-up B: he notices the girl's gaze, freezes mid-wink, a sweat bead appears, the bag droops. Text on black above the frame, left, white: "WHITE: DEBT FORGIVEN." / "BLACK: MARRY THE KING."
- Figurative characters come from generated images, never hand-coded SVG.

- SHOT 4 is built from frame 0's layers only (the palm layers in `public/f4` were tried and dropped); Codex concepts `f4a1`, `f4b` give the staging. In the concepts the bag is the father's sand purse by mistake; the king's bag is plum.

## Files
- `prompts/2026-12-11-pebbles-concept-frames.md`: the SHARED STYLE block and every shot spec (SHOT 4 section).
- `references/images/pebbles-sheet-02-four-eras-f.png`, `pebbles-shot-01-b1-over-shoulder.png`: references for Codex.
- `src/claude/src/Root.tsx`: compositions; `Shots23` = EraBurst + RedBag (48 + 48 frames); `Shots234` adds RulesWink.
- `src/claude/src/pebbles/EraBurst.tsx`: how Codex plates, the floating frame and the pebbles are staged.
- `src/claude/src/pebbles/RedBag.tsx`, `bagOutline.ts`: SHOT 3.
- `src/claude/scripts/prep-layers.py`: keys the plates (`uv run --with pillow --with numpy python scripts/prep-layers.py public/f4`); `public/f0`, `f2`, `f3`, `f4` hold them (git-ignored).
- `src/claude/src/pebbles/RulesWink.tsx`: SHOT 4; reuses `Put`, `L`, `FRAME`, `HEAD` exported from `Frame0Layers.tsx`.

## How
- In `src/claude/`: `npx remotion bundle src/index.ts --out-dir=build`.
- Stills: `npx remotion still build <Comp> out/x.png --frame=N`, or `scripts/stills.sh [seconds …]` → `out/sheet.png`.
- Draft: `npx remotion render build <Comp> out/x.mp4 --scale=0.5 --codec=h264 --crf=20` (local, not committed).
- Studies: `project.json` → `node scripts/encode-studies.mjs` → `node scripts/build-site-data.mjs`.

## Next
- SHOT 5 (the brief's 5.3 s row, "Refuse: Dad's jailed.", now ~4.3 s on): Codex concepts first, then stills, then a draft joined after `Shots234`.

## Traps
- Ask Codex for margins: plates that touch the canvas edge get cut (SHOT 3's tassel).
- Check hand anatomy, not only consistency (SHOT 2's hand). A palm-up right hand reaching across the body has its thumb on the near (lower) edge; Codex drew a left hand twice: check handedness (palm toward us, fingers pointing right, thumb up = LEFT hand); a mirror in code fixes it, but the gesture's direction flips too. Hands turn only partly (owner). Best route for a new hand pose: ask Codex to EDIT an existing hand layer (same arm and image frame), then swap it in place; mirroring moves the arm to the other shoulder. The ring is on the ring finger (BRIEF).
- Keep the right 12% strip and the bottom 22% free of key elements.
- Scrub `/Users/...` paths from saved prompts.
