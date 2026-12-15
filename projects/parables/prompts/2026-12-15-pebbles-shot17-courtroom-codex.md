---
date: 2026-12-15
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f17a1","f17a2","f17b1","f17b2"]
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

## The edits: no father, a mixed jury, the king before he sinks

The owner chose A1, then B1, without the father: his big pale purse pulls the eye from the king and can be taken for the king's bag of pebbles; he returns in SHOT 18. B1's jurors all share one face. The sinking needs a second state of B1 with the head up, aligned with the first. Two variants of each edit; every B1 variant gets its own head-up state. Sent to the local Codex as one message:

```text
Edit two SHOT 17 images in the repo <repo>: 6 images in total. These are EDITS of existing pictures, not new compositions. In every one keep the frame, the camera, the sizes and positions, the colours and the flat drawing manner exactly as they are, except for the changes listed; 1080 x 1920; no text anywhere.

EDIT 1 — source: projects/parables/references/images/pebbles-shot-17-a1-jury.png
Remove the father and his pale cloth purse completely. Behind them continue the cream wall, the dark wood panel and the bench. Put nobody and nothing in their place. The king, the girl and the jury stay exactly as they are.
Make 2 variants: pebbles-shot-17-a1-clean-1.png and pebbles-shot-17-a1-clean-2.png.

EDIT 2 — source: projects/parables/references/images/pebbles-shot-17-b1-collar.png
a) Remove the father and his pale cloth purse completely; continue the dark wood wall and the bench behind them.
b) The six jurors now all have the same face, and it is the girl's face. Make them six clearly different adults, men and women, of different ages, with different hair and head shapes (for example a bald man, a man with a moustache, an older woman with short hair), none of them with a braid or a face like the girl's. Same seats, same sizes, same plum and teal clothes. All of them look at the king, curious and amused, not stern.
c) The king's pupils point up and to the right, at the jury.
The king's head, collar, robe and crown, and the girl, stay exactly as they are.
Make 2 variants: pebbles-shot-17-b1-clean-1.png and pebbles-shot-17-b1-clean-2.png.

EDIT 3 — source: each result of EDIT 2, after it is finished
The same picture a moment BEFORE the king sinks into his robe. Change ONLY the king's head: it is raised straight up out of the collar, so his whole face shows down to the chin: the long nose, the mouth shut in a small worried wavy line, the neat combed hair. Take his face from projects/parables/references/images/pebbles-shot-15-c1-gulp.png. Keep the head the same size and the same tilt as in the source; it only moves up. The front edge of the collar stays in exactly the same place and covers his neck. Pupils to the jury. The raised head must not cover any juror's face or the girl's. No sweat drops. Everything else stays as it is, pixel for pixel where you can.
Make 1 for each: pebbles-shot-17-b1-up-1.png (from b1-clean-1) and pebbles-shot-17-b1-up-2.png (from b1-clean-2).

Save all six in projects/parables/references/images/ and tell me the full paths. Do not overwrite the source images.
```
