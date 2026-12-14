---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: []
---

# Pebbles SHOT 13 — the office, "Show us the one left.", concepts

SHOT 13 opens the era cuts at 9.9 s, right after SHOT 12. Spec: "SHOT 13" in `2026-12-11-pebbles-concept-frames.md`; SHOT 14 repeats its composition in all four eras, so this one fixes the layout. As before, the concept may become the picture itself: no text (the caption is set in code), a frame that fits ours. Sent to Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make 2 concept images for SHOT 13 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it (earthly world).

References, in this order:
1. projects/parables/references/images/pebbles-sheet-02-four-eras-f.png — the OFFICE row is the cast and props: the girl in her orange suit with the long dark braid in front; the king as the boss, tiny head with neat hair (no crown on his head), huge pear-shaped body in a crimson suit, a small yellow crown logo on his dark tie, the heavy ring on his right hand; the two colleagues (one plum, one teal) holding coffee cups; the cream envelope on a dark wood desk.
2. projects/parables/references/images/pebbles-shot-04-a1-medium.png — the drawing manner, the faces, the floating frame and the camera grammar (the girl cropped at the left, the king in the middle, witnesses at the right). Do NOT copy its palace set or caption.
3. projects/parables/src/claude/public/f2/raw/pebbles-f2-office-container.png — the envelope's shape and colours.

Every image: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height (about 370–420 px), its bottom at about 95%; the black area above the frame EMPTY. NO TEXT anywhere: no caption, no letters on the envelope, no signs, no screens with writing. Keep clear margins: no key element touches the canvas edge; keep faces and the envelope out of the right 12% strip and the bottom 22%.

SHOT 13 — the OFFICE: "Show us the one left." A boss's office, flat cream walls and pale olive #b9b98a, a window band or a simple shelf at most; generous empty space. The king as the boss sits or stands behind his dark wood desk, smug but uneasy, eyes on the envelope. The cream envelope lies on the desk, closed flap up, holding the last pebble (nothing visible inside). The girl, in her orange suit, stands and calmly points at the envelope with her arm straight out, index finger extended, the other fingers curled; her face calm, eyes on the king. The two colleagues lean in from the right, curious, coffee cups in hand, cropped by the frame's right edge.
Composition (fixed; it will be repeated in the other eras): the girl at the LEFT THIRD, standing, pointing to the right; the envelope at the CENTRE at about 55% of the height; the king BEHIND it, right of centre; the colleagues at the RIGHT edge, cropped. Her pointing hand and the envelope must not overlap other shapes: a clear gap of wall or desk between her fingertip and the envelope.
  A — eye level, medium-wide, as described: all four figures readable from the waist up, the desk edge across the lower part of the frame.
  B — slightly from above, wide-angle: the desk and the envelope larger in the foreground, the girl's pointing hand big and close at the left, the king's tiny head and big body behind the desk, the colleagues leaning in at the right edge.

Save as projects/parables/references/images/pebbles-shot-13-a-office-eye-level.png and pebbles-shot-13-b-office-from-above.png and tell me the full paths.
```
