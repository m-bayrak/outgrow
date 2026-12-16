---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f8a","f8b"]
---

# Pebbles SHOT 8 — "Refuse: Dad's jailed.", concepts A and B

SHOT 8 is a key shot, ~0.7 s at 5.6–6.3 s, after her view of the king (SHOT 7) and before the red dimension (SHOT 9). Spec: "SHOT 8" in `2026-12-11-pebbles-concept-frames.md`. As in SHOT 5 and 7, the concept may become the picture itself, so this message asks for no text (the caption is set in code) and for a frame that fits ours; frame 0's bag is the master, and the father's sand purse is named apart from it. Sent to Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make 2 concept images for SHOT 8 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it.

References, in this order:
1. projects/parables/references/images/pebbles-shot-01-b1-over-shoulder.png — frame 0: the palace (teal wall, cream arches), the style, the floating frame, the girl's orange clothes and braid.
2. projects/parables/references/images/pebbles-shot-07-b0-her-view-clean.png — SHOT 7, the shot just before this one: the king's ringed hand on the plum bag, his fist, her orange sleeve at the lower left.
3. projects/parables/src/claude/public/f0/png/bag.png — MASTER for the KING'S PLUM VELVET DRAWSTRING BAG (pink rim, drawstring, two tassels).
4. projects/parables/references/images/pebbles-sheet-01b-f-editorial.png — the drawing manner (direction F) and the FATHER: very tall, thin, stooped, sand-coloured tunic, a huge EMPTY SAND-COLOURED PURSE. Two bags in this shot, never mixed up: the father holds HIS SAND PURSE, open and empty; the girl reaches for the KING'S PLUM BAG.

The shot, earthly world, the palace, inside the floating frame: two palace guards in plain crimson-and-cream uniforms (no faces in detail, simple, a little comic, not menacing) cross their long spears in an X in front of the tall thin father, who holds his huge empty sand purse open and sweats (drops as in the sheet's "father sweating"). In the foreground, close to the lens and enlarged by the wide-angle look, the girl's orange hand with her orange sleeve is ALREADY reaching for the king's plum bag (from reference 3), which hangs from the king's crimson sleeve and ringed hand entering from the right edge (lemon ring on the ring finger). She does not hesitate: fingers open, calm, sure.

Floating frame: as in frame 0, black around it with the thin white contour line, its TOP EDGE at about 19–22% of the canvas height (about 370–420 px) and its bottom at about 95%; tilted 1–3 degrees. Leave the black area above the frame EMPTY: NO TEXT AT ALL anywhere (the caption is added later in code).

Composition: the father's face and the spear X read on a phone thumbnail; the bag and her hand big. Keep the right 12% strip free of faces and the bag; her hand may enter through the lower-left corner. Keep a clear margin so no key element touches the canvas edge.

Make 2 separate images, one per alternative, vertical 9:16, 1080 x 1920:
  A — the father in the centre, the guards' spears forming an X over his chest; her hand enters from the lower left, reaching up toward the plum bag at the right.
  B — her hand and the plum bag large in the foreground, sharp; the father and the guards small behind, flatter and paler (soft, as if out of focus), the spear X still readable.

Before saving, check: the father holds the SAND purse, the girl reaches for the PLUM bag; the king's ring on the ring finger; no text anywhere; the frame's top edge at about 20% of the height. Save as projects/parables/references/images/pebbles-shot-08-a-father-centre.png and pebbles-shot-08-b-hand-foreground.png and tell me the full paths.
```

## Her hand as a layer

Owner on `q19`: her hand should visibly reach, so it is split from the picture. Codex makes two images from concept A: the plate without her hand and sleeve, and the hand with the sleeve alone on green, both in A's exact canvas position so they line up. Sent to Codex as one message:

```text
Two edits of projects/parables/references/images/pebbles-shot-08-a-father-centre.png in the repo <repo>, for animation. Both stay 1080 x 1920 and keep A's exact framing, so they line up with A pixel for pixel.

1. CLEAN PLATE: the same image with the girl's orange sleeve and her reaching hand (the lower-left foreground) REMOVED. Fill what was behind them as it would be: the sand floor, the father's legs and feet, the lower-left corner of the floating frame with its black ground and thin white edge. Change NOTHING else: the father, the guards, the spears, both bags, the king's hand and ring, the palace, the frame, all exactly as in A. Save as projects/parables/references/images/pebbles-shot-08-a0-plate.png.

2. HAND LAYER: ONLY the girl's orange sleeve and her reaching hand, exactly as drawn in A (same shape, pose, colours, size and position on the canvas), COMPLETE: draw the parts of the sleeve that A's frame edge and canvas edge cut off, continuing about 250 px further down and to the left so it can slide in from outside. Everything else flat pure #00ff00 (no shadow, no floor, no frame, no other objects). Save as projects/parables/src/claude/public/f8/raw/pebbles-f8-hand.png (create the folder).

Before saving, check: in 1 nothing but the hand and sleeve has changed; in 2 the hand sits exactly where it is in A. Tell me the full paths.
```
