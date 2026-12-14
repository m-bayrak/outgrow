---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f5a","f5b"]
---

# Pebbles SHOT 5 — X-ray of the bag, concepts A and B

SHOT 5 is the one insert kept between SHOT 4 and SHOT 8 (owner, 2026-12-14): an X-ray of the king's bag, 0.8 s, at 4.3–5.1 s. It cuts in from SHOT 4's close-up (the king's ringed hand hanging over the plum bag, fingers in its mouth). The spec is "SHOT 5" in `2026-12-11-pebbles-concept-frames.md`; this message adds frame 0's layers as masters, so the bag and the hand stay the ones already on screen (in SHOT 4's concepts Codex swapped the plum bag for the father's sand purse). Sent to Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make 2 concept images for SHOT 5 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it.

References, in this order:
1. projects/parables/references/images/pebbles-shot-01-b1-over-shoulder.png — frame 0: the scene, the style, the floating frame and the caption on black.
2. projects/parables/references/images/pebbles-shot04-rules-wink-sheet-f.jpg — SHOT 4, the shot just before this one; its last panels (the close-up: the king's ringed hand hanging over the plum bag) are what SHOT 5 cuts from.
3. projects/parables/src/claude/public/f0/png/bag.png — MASTER for the bag: the KING'S PLUM VELVET DRAWSTRING BAG with the pink rim, the drawstring and two tassels. Not the father's sand purse, not any other bag.
4. projects/parables/src/claude/public/f0/png/hand.png — MASTER for the king's RIGHT hand: crimson sleeve, the lemon ring with two white bars on the RING FINGER (the finger next to the little finger).
5. projects/parables/references/images/pebbles-sheet-01b-f-editorial.png — the drawing manner (direction F).

The shot: an X-ray insert, a contrast cut. The SAME plum bag seen as if X-rayed, drawn like a plate in a scientific atlas. Inside the earthly floating frame (as in frame 0, black around it, the thin white contour line outside its edge), but the whole picture inside the frame is a deep plum #4a1f3d diagnostic image: the bag's cloth turned see-through, drawn only with fine, clean, continuous cream #f6ead2 lines (its outline, the pink rim as a double line, the folds of the cloth as a few clean curves, the drawstring and both tassels). Inside it, unmistakably, the TWO BLACK PEBBLES, identical, exactly as in frame 0 (matte #111111 flattened ovals with one small white highlight each), solid and opaque: the only dark, solid things in the picture. A thin cream dimension line with small end ticks beside the pebbles, and one small blank cream label tag on a thread (no writing on it). Above the bag's mouth, the king's ringed right hand from reference 4, cropped by the frame's top edge, fingers just lifting out of the mouth; the hand also as cream X-ray lines on plum, but the lemon ring stays flat solid #f2c230 (the one bright colour). No people, no faces, no background scene.

Caption on the black ground ABOVE the floating frame, left-aligned, Inter Tight ExtraBold, white, exactly: 2 × BLACK
Make it about the size of frame 0's caption (reference 1).

Composition: the bag and the pebbles big and central, about 30–75% of the image height; the pebbles must read on a phone thumbnail. Keep the bottom 22% and the right 12% strip free of the pebbles, the hand and the caption. Keep a clear margin so nothing important touches the canvas edge.

Make 2 separate images, one per alternative, vertical 9:16, 1080 x 1920:
  A — FRONT CUTAWAY: the bag seen from the front as in frame 0, its front cloth as see-through lines; the two pebbles one above the other at the bottom of the bag, touching; the dimension line runs vertically beside them.
  B — TOP-DOWN CUTAWAY: looking straight down into the open mouth; the rim as a cream ring, the folds as radiating lines; the two pebbles side by side at the centre inside a thin cream circular reticle (a circle with four short ticks); the hand enters from the upper left.

Before saving, check: it is the plum bag with the pink rim and two tassels from reference 3; exactly two pebbles, identical, black; the ring on the ring finger of a right hand; the caption spelled exactly "2 × BLACK". Save as projects/parables/references/images/pebbles-shot-05-a-front-xray.png and pebbles-shot-05-b-top-xray.png and tell me the full paths.
```
