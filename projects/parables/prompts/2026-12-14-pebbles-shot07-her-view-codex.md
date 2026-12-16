---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f7b1","f7b0"]
---

# Pebbles SHOT 7 — her view of him, concept B (hands and bag)

SHOT 7 is the one point-of-view insert kept (owner, 2026-12-14): 0.5 s at 5.1–5.6 s, after the X-ray (SHOT 5) and before "Refuse: Dad's jailed." (SHOT 8). Variant B of the spec ("SHOT 7" in `2026-12-11-pebbles-concept-frames.md`): the king's hands and the bag only, as she sees them, with annotation lines. The annotations will be drawn and animated in code, so the message asks for each picture twice: with the annotations (the concept) and without them (the clean plate). Frame 0's layers are the masters, as in SHOT 5. Sent to Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make concept images for SHOT 7 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it.

References, in this order:
1. projects/parables/references/images/pebbles-shot-01-b1-over-shoulder.png — frame 0: the scene, the style, the floating frame.
2. projects/parables/references/images/pebbles-shot-05-a-front-xray.png — SHOT 5, the shot just before this one (the X-ray of the bag); SHOT 7 comes back to the earthly world.
3. projects/parables/src/claude/public/f0/png/bag.png — MASTER for the bag: the KING'S PLUM VELVET DRAWSTRING BAG with the pink rim, the drawstring and two tassels. Not the father's sand purse, not any other bag.
4. projects/parables/src/claude/public/f0/png/hand.png — MASTER for the king's RIGHT hand: crimson sleeve, the lemon ring with two white bars on the RING FINGER (the finger next to the little finger).
5. projects/parables/references/images/pebbles-sheet-01b-f-editorial.png — the drawing manner (direction F).

The shot: the girl's point of view, sharp and level, like a plate in a scientific atlas. Earthly world, inside the floating frame (as in frame 0: black around it, the thin white contour line outside its edge). A close, perfectly centred, symmetrical view of the king's body from chest to waist: his huge crimson robe filling the frame behind, and in front of it, centred, the plum bag from reference 3 held at his belly. His RIGHT hand from reference 4 (ring on the ring finger) rests on top of the bag's mouth; his LEFT hand, below, is a tight closed fist, as if hiding something. On the bag's velvet, two small round pebble-shaped bulges side by side. No face, no head, no crown: cropped at the chest. Plain flat background, deep teal #0f5b5c, visible at the sides. Her own orange #ff6a00 sleeve and the end of her dark braid enter from the lower left edge, cropped, small; they are not the subject.
Annotations (concept only): 4 thin straight cream #f6ead2 lines with a small dot at the end on the detail and tiny unreadable tick marks at the outer end, pointing at: the closed fist, the ring, the bag's mouth, the two bulges. No letters or words anywhere.

Composition: the bag and the hands big and central, about 30–72% of the image height; they must read on a phone thumbnail. Keep the bottom 22% and the right 12% strip free of the bag, the hands and the annotations. Keep a clear margin so the bag, the hands and the tassels never touch the canvas edge. No text, no caption.

Make 2 separate images, vertical 9:16, 1080 x 1920, IDENTICAL except for the annotations:
  B1 — with the 4 annotation lines.
  B0 — the same picture with NO annotation lines (a clean plate; everything else pixel for pixel the same).

Before saving, check: the plum bag with the pink rim and two tassels from reference 3; the ring on the ring finger of his right hand; the left hand a closed fist; two bulges; no face, no text. Save as projects/parables/references/images/pebbles-shot-07-b1-her-view.png and pebbles-shot-07-b0-her-view-clean.png and tell me the full paths.
```
