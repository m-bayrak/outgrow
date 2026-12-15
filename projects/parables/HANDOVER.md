# Handover · parables · 2026-12-14 · claude · claude/parables-concept-frames-3ca41e (after SHOT 5)

## Now
- The pebbles parable is made shot by shot. Each shot is staged in code from Codex plates. SHOT 1–4 are approved as half-size drafts; SHOT 5, 7–12 stills are approved; `Shots2to16` (SHOT 2 → 13, 15, 16; 15.2 s) is the latest draft, approved. SHOT 14 is set aside; SHOT 17 (courtroom) follows at 16.2 s.
- Timeline: SHOT 3 now lasts 0.8 s, so everything after it is 0.3 s later than in BRIEF (SHOT 4 = 2.6–4.3 s).
- Inserts: only SHOT 5 (X-ray, 0.8 s, 4.3–5.1 s) plus SHOT 7 B (her view, 0.5 s, 5.1–5.6 s); SHOT 6 dropped; SHOT 8 at 5.6 s (BRIEF decisions).
- Not pushed; nothing is on `main` yet. Keep working on this branch.

## Approved
- Style F, elongated editorial (`s1f`); frame 0 = B, over her shoulder (`f1b1`).
- SHOT 2, the era burst: side view with the fixed hand (`f2a2`), a card stack, one continuous pebble fall (`q3`).
- SHOT 3, red dimension: the bag from above drawn in code (`q9`), the strike (`q10`), held 0.8 s.
- SHOT 4: built from frame 0's layers (`q16`). Medium shot A: the king presents the bag and winks; close-up B: he freezes, a sweat bead appears, the bag droops. Text on black above the frame.
- SHOT 5, X-ray: concept A (`f5a`) used as the picture itself, split into layers; stills `q17`.
- SHOT 12, lost: a 0.5 s insert after the turn (9.4–9.9 s, BRIEF decision); clean plate of 12B (`f12b0`) and her hand cut out of 12B (`scripts/prep-hand12.py`): the hand searches, "?" pops; stills `q25`.
- SHOT 10, macro: concept 10A as the plate (`f10a`), push-in; stills `q22`.
- SHOT 11, the turn: Codex's clean plate of 11A (`f11a0`), fall and impact in code, caption SHE DROPPED HERS.; stills `q23`. 11C (`f11c`) is kept for SHOT 12.
- SHOT 16, red "one of each": drawn in code (`Pair.tsx`), two contour islands, the soul strikes the empty one and a white outline appears; 3.0 s (BRIEF); stills `q32`.
- SHOT 15, game show: Codex plates A (palm, `f15a`), C (`f15c`) and C1 (mouth shut, `f15c1`, aligned with C); the face swaps inside a feathered ellipse, the picture bumps, sweat; stills `q31`.
- SHOT 13, office: cloud Codex plates A1/B1 (`f13a1`, `f13b1`) cut into layers by `scripts/prep-office13.py`; arm jab, colleagues lean, steam, sweat on B; stills `q30`.
- SHOT 9, attention: her hand and the field traced from Codex's pinch plate (`f9b2`), the bag is Codex's own SVG (`f9d`, `scripts/prep-bag9.py` → `bagLines.ts`), her hand carries the soul in, the field's pebbles pour out of the bag, one continuous camera move; stills `q28`. Concept C (`f9c`, two places in the bag) is kept for the 12.4 s beat.
- SHOT 8, refuse: Codex's plate A0 (concept A `f8a` without her hand) plus her hand as a separate reaching layer; stills `q20`.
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
- `src/claude/src/pebbles/Macro.tsx`, `Turn.tsx`, `Lost.tsx`: SHOT 10, 11 and 12 (`public/f10`, `public/f11`, `public/f12`, git-ignored, made with `scripts/prep-plate.py` from `pebbles-shot-10-a-macro-side.png`, `pebbles-shot-11-a0-ground-clean.png` and `pebbles-shot-12-b-zoom.png`).
- `src/claude/src/pebbles/Attention.tsx`, `attentionLines.ts`, `scripts/prep-vector9.py`: SHOT 9 (`public/f9`, git-ignored, from `references/images/pebbles-shot-09-b0-attention-hand-variant.png`).
- `src/claude/src/pebbles/Refuse.tsx`: SHOT 8; `public/f8` (git-ignored) = `plate0.png` from `prep-plate.py` on `references/images/pebbles-shot-08-a0-plate.png` + the hand from `prep-layers.py public/f8`.
- `src/claude/scripts/prep-layers.py`: keys the #00ff00 plates. Run it with `uv run -q --with pillow --with numpy python scripts/prep-layers.py public/<dir>`. The keyed plates sit in `public/f0`–`f4`, which is git-ignored.

## How
- In `src/claude/`: `npx remotion bundle src/index.ts --out-dir=build`, then `pnpm lint`.
- Stills: `npx remotion still build <Comp> out/x.png --frame=N`, or `scripts/stills.sh [seconds …]` → `out/sheet.png`. Check frames at ~110 px too.
- Draft: `npx remotion render build <Comp> out/x.mp4 --scale=0.5 --codec=h264 --crf=20` (local, not committed). Check the cuts with an ffmpeg tile strip.
- Studies: `project.json` → `node scripts/encode-studies.mjs` → `node scripts/build-site-data.mjs`.

## Next
- SHOT 13 (office, 9.9–12.0 s): `Office.tsx` from cloud Codex plates A1/B1 (`f13a1`, `f13b1`; `public/f13` via prep-plate then `scripts/prep-office13.py` for the layers, git-ignored), stills `q30`; draft `Shots2to13` (534 + 126 frames, 11.0 s) approved. SHOT 15 (game show, 12.0–13.2 s): `Show.tsx` from Codex plates A, C, C1 (`f15a`, `f15c`, `f15c1`; `public/f15` via prep-plate, git-ignored; each plate scaled so its frame fills ours), stills `q31`; draft `Shots2to15` (660 + 72 frames, 12.2 s) approved. SHOT 14 set aside. SHOT 16 (red, 13.2–16.2 s, BRIEF decision): `Pair.tsx`, all code (contour islands by marching squares), stills `q32`; draft `Shots2to16` (732 + 180 frames, 15.2 s) approved. Next: SHOT 17 (courtroom, 16.2 s). Open question (owner): whether era cuts work in this form at all; decide when the whole piece is watchable. A1's composition is the master for SHOT 14.

## Traps
- SHEET 2 (four eras) is a rough sheet with wrong details, and Codex copies them into shots: make a clean, corrected model sheet before the next shots that lean on it (BRIEF decision 2026-12-15).
- Codex cannot keep an edit pixel-aligned with its source: when a layer is split off, take the edited plate as the new base rather than A.
- Codex swaps props: in SHOT 4's concepts the plum bag became the father's sand purse. Name the king's plum bag and attach frame 0.
- Hands: palm toward the viewer, fingers pointing right, thumb up = a LEFT hand. Mirroring changes the hand and moves the arm to the other shoulder. Hands turn only partly (owner). For a new pose, ask Codex to EDIT the existing hand layer.
- Ask Codex for margins: plates that touch the canvas edge get cut. Keep the right 12% strip and the bottom 22% free of key elements.
- A still hold reads as dead; keep a slow push-in or something breathing.
- Zooming a raster plate past ~1.3 looks soft and cropped (SHOT 9 at 2x). For red-dimension line art, go vector: trace with `prep-vector9.py` or ask Codex for an SVG of stroked lines (it wrote a clean one for the bag, `f9d`).
- Cloud Codex works from `main` (this branch is not pushed): paste the style in, the owner attaches the references, it pushes PNGs to a `codex/...` branch (SHOT 13 message, *Cloud version*). Literal numbers in a prompt ("envelope at 55%") can wreck its composition; its first takes were better.
- Codex in the cloud saves to its own sandbox (`/workspace/...`); ask it to push files to a `codex/...` branch of m-bayrak/outgrow, then take them by file (`git checkout origin/<branch> -- <paths>`).
- Give the owner feedback in text first, before acting on a critique. Ask for images by PNG path. Scrub `/Users/...` paths from saved prompts (the SHOT 4 palm prompt still has some).
