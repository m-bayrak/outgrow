---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f9a","f9b","f9c","f9d"]
---

# Pebbles SHOT 9 — red dimension: the lines of attention, concepts A–C

SHOT 9 is the key shot before the turn, ~1.2 s at 6.3–7.5 s (BRIEF times +0.3 s), cut from SHOT 8 (her hand reaching for the plum bag). Spec: "SHOT 9" in `2026-12-11-pebbles-concept-frames.md`, three visual ideas. The red dimension is drawn in code, as SHOT 3 was (study `q10`), so these concepts choose the idea and the layout; the coded SHOT 3 sheet is attached so the line language matches what is already on screen. Sent to Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make 3 concept images for SHOT 9 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow its RED DIMENSION rules exactly.

References, in this order:
1. projects/parables/references/images/pebbles-shot03-strike-sheet.jpg — SHOT 3 as it is now in the film: the bag from above as white contour rings on red, the orange soul striking it. MASTER for the line language (line weight, spacing, how the soul and the orange flash look) and for the bag's contour.
2. projects/parables/references/images/pebbles-sheet-03-two-worlds-f.png — the red dimension next to the earthly world.
3. projects/parables/references/images/pebbles-shot-08-a0-plate.png — SHOT 8, the shot just before this one: the plum bag at the right, held by the king's ringed hand; her hand reaches in from the lower left.

The shot: the red dimension, her thinking, the moment before the turn. Flat deep red #8a0c13 full-bleed, no floating frame, no black border. Everything in white #ffffff continuous contour lines, evenly spaced families, no fills; the two black pebbles solid as in the earthly world; the orange #ff6a00 soul the one glowing thing. Keep the bottom 22% and the right 12% strip free of the bag, the soul and the pebbles. No text.

Make 3 separate images, vertical 9:16, 1080 x 1920, each a different visual idea:
  A — THREE ROADS: from the bottom of the frame three roads drawn as bands of parallel white contour lines; the left one (refuse) ends in a closed contour like a cell, the right one (accuse him) ends in the same closed contour; the middle one leads into the bag's contour and out through its bottom onto a wide field of countless pebbles. The orange soul travels up the middle road, its lines flashing orange.
  B — THE LINES OF ATTENTION: her hand as an outline of white contour lines entering the bag's contour from the lower left (as in reference 3); the soul at her fingertip; a stream of thin white lines slides from her fingers along an arc down to a field of countless small pebbles, every pebble a tiny closed contour except the two solid black pebbles inside the bag.
  C — TWO PLACES IN THE BAG: the promised layout of the bag as two neighbouring circles (one holding a solid black pebble, one an empty white outline for the white pebble); the soul hovers over the empty outline, which glows faintly orange: the answer will come from the empty place.

Save as projects/parables/references/images/pebbles-shot-09-a-three-roads.png, pebbles-shot-09-b-attention.png and pebbles-shot-09-c-two-places.png and tell me the full paths.
```

## Clean plate of B

Owner on `f9b`: B is right; one finger of the hand is too big and unlike the others in shape. SHOT 9 is built from B itself, with the soul, the orange flash and the cuts done in code, so Codex makes a clean plate: the hand fixed, no soul, no orange. Sent to Codex as one message:

```text
Edit projects/parables/references/images/pebbles-shot-09-b-attention.png in the repo <repo>. Keep the composition, the bag, the two black pebbles, the stream of lines and the pebble field exactly as they are, same size 1080 x 1920, same flat red #8a0c13.

Three changes only:
1. THE HAND: redraw it as one consistent, elegant hand in the same contour-line manner and the same place and pose (entering from the upper left, the index fingertip touching the bag's mouth). All fingers drawn with the same family of lines and the same proportions; the thumb no larger than the index finger; no finger bigger or shaped differently from the rest. Five digits, all clearly part of one hand.
2. REMOVE the orange soul, its halo and its sparks completely.
3. ALL lines white #ffffff: the lines that are orange now (from the fingertip down through the bag) become white like the rest, continuous and unbroken.

No text. Save as projects/parables/references/images/pebbles-shot-09-b0-attention-clean.png and tell me the full path.
```

## Clean plate of B, take 2: the thumb

Owner on the clean plate: the finger is still wrong; the orange did not need to go, but a white plate is fine if the animation needs it (it does: the soul and its flash are animated in code). The wrong finger is the thumb: a long hooked loop on the left, drawn apart from the hand. Take 2 edits the clean plate and names it. Sent to Codex as one message:

```text
Edit projects/parables/references/images/pebbles-shot-09-b0-attention-clean.png in the repo <repo>. Keep EVERYTHING else exactly as it is: the arm, the index and the other fingers, the bag, the two pebbles, the stream, the pebble field, all lines white, flat red #8a0c13, 1080 x 1920, no orange, no soul.

Change ONLY the THUMB. The thumb is the long hooked loop on the left of the hand (it leaves the wrist below the other fingers, swings down and ends in a pointed hook, far longer and wider than any finger). Redraw it as a SHORT, natural thumb, as in a pinch: it starts at the base of the palm under the index finger, bends gently toward the index fingertip and ends above the bag's mouth, near but not touching the index tip. Its length is no more than the middle part of the index finger; its width the same as the other fingers; drawn with the same family of thin parallel lines as the rest of the hand, joined smoothly to the palm and to the lower edge of the wrist, with no loose or broken line ends. One hand, five digits, all of the same proportions.

No text. Save as projects/parables/references/images/pebbles-shot-09-b0-attention-clean-2.png and tell me the full path.
```

## The bag alone, for the vector SHOT 9

SHOT 9 is now drawn in vector (`scripts/prep-vector9.py`): her hand carries the soul in and the field's pebbles pour out of the bag. The plate's stream is drawn as part of the bag's folds, so it cannot be removed from the trace. The owner asked Codex for the bag alone. Sent to Codex as one message:

```text
Make 1 image for SHOT 9 of the Parables project in the repo <repo>.

Reference: projects/parables/references/images/pebbles-shot-09-b0-attention-hand-variant.png — the red dimension: a velvet bag drawn only with families of thin, continuous, parallel white contour lines on flat red, its cord and two tassels.

Draw ONLY that same bag, in the same style, the same size and the same place on the canvas (the mouth at about 27% of the height, the bag's widest point at about 45%, its bottom at about 60%, centred a little right of the middle), with its gathered mouth, its cord and both tassels.
- The bag is CLOSED at the bottom: its folds turn back into its own rounded outline. NO stream, NO lines running out of it, NO field of pebbles below it.
- NO hand, NO pebbles inside, NO orange, NO glow, NO text, NO floating frame.
- Flat solid red #8a0c13 over the whole 1080 x 1920 canvas, white #ffffff lines only, crisp and evenly thin, with clear red gaps between neighbouring lines (they will be traced into vector).

Save as projects/parables/references/images/pebbles-shot-09-bag-alone.png and tell me the full path.
```
