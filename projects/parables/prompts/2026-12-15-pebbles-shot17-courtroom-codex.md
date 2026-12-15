---
date: 2026-12-15
author: claude
tool: Codex image generation (built-in image_gen)
used_for: []
---

# Pebbles SHOT 17 — the courtroom, "Unless His Majesty fancied confessing.", concepts

SHOT 17 follows the red dimension at 16.2 s (about 2.5–3 s). Spec: "SHOT 17" in `2026-12-11-pebbles-concept-frames.md`. As before, the concept may become the picture itself: no text (the caption is set in code), a frame that fits ours, 2 variants of each option (owner). The sinking into the collar is animated in code later, from a second, aligned state of the chosen image. Sent to the local Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make concept images for SHOT 17 of the Parables project in the repo <repo>: 2 options, 2 variants of each (4 images). Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it (earthly world).

References, in this order:
1. projects/parables/references/images/pebbles-sheet-02-four-eras-f.png — the COURTROOM row is the cast and props: the girl in her orange coat with the long dark braid in front; the king in a crimson robe with a lemon-yellow crown embroidered on his chest and NO crown on his head; the father, tall, thin, stooped, worried, with his huge EMPTY cloth purse; the jury in plum and teal; dark wood #5a3220 and cream.
2. projects/parables/references/images/pebbles-shot-15-c-close.png — the shot just before (the game show): match its drawing manner, colours and the king's face exactly (small rounded head, neat combed hair, arched brows, long nose).
3. projects/parables/references/images/pebbles-shot-13-a-office-eye-level-initial.png — the girl's face and the witnesses' faces.

Every image: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height (about 370–420 px), its bottom at about 95%; the black area above the frame EMPTY. NO TEXT anywhere: no caption, no letters or numbers on the bench, the walls or papers. Keep clear margins: no key element touches the canvas edge; keep faces out of the right 12% strip and the bottom 22%.

SHOT 17 — the COURTROOM: "Unless His Majesty fancied confessing." A courtroom in dark wood and cream, flat shapes, generous space. The king, the plaintiff, in a huge crimson robe with a HIGH stiff collar, a crown embroidered on his chest, has sunk down into the robe like a turtle into its shell: the collar covers his face up to the eyes; only his eyes and neat hair show above it, darting toward the jury, as if he wants to disappear. The jury, in two rows, all turn their heads to look at him. The girl in her orange coat stands calmly at the bench, eyes on him. The father, the defendant, peeks out from behind his empty purse. Comic, never menacing.
  A — the jury in the foreground, seen from behind (backs of heads and shoulders, large, wide-angle), all heads turned toward the king in the middle distance; the girl and the father smaller beside him.
  B — close-up of the king sunk into his collar up to the eyes, the embroidered crown on his chest large in the foreground (wide-angle), the jury's eyes small behind him.
Make 2 variants of A (A1, A2) and 2 variants of B (B1, B2), each a different take.

Save as projects/parables/references/images/pebbles-shot-17-a1-jury.png, pebbles-shot-17-a2-jury.png, pebbles-shot-17-b1-collar.png and pebbles-shot-17-b2-collar.png and tell me the full paths.
```
