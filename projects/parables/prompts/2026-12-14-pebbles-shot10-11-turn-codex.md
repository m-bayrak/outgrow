---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f10a","f10b","f11a","f11b","f11c","f11a0"]
---

# Pebbles SHOT 10 and 11 — the pebble macro and the turn, concepts

SHOT 10 (pebble macro, insert, ~0.3 s at 7.5–7.8 s) and SHOT 11 (the turn, "She dropped hers.", ~1.6 s at 7.8–9.4 s; BRIEF times +0.3 s) follow the red-dimension SHOT 9, whose lines end on a field of countless pebbles. Specs: "SHOT 10" and "SHOT 11" in `2026-12-11-pebbles-concept-frames.md`. As in SHOT 5–8, the concept may become the picture itself, so the message asks for no text (the caption is set in code, DROPPED in orange) and a frame that fits ours; frame 0's layers are the masters for the girl and the pebble. Sent to Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make 5 concept images for SHOT 10 and SHOT 11 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it (earthly world).

References, in this order:
1. projects/parables/references/images/pebbles-shot-01-b1-over-shoulder.png — frame 0: the palace, the style, the floating frame, the girl.
2. projects/parables/src/claude/public/f0/png/girl.png — MASTER for the girl: her face, long dark braid, orange clothes.
3. projects/parables/src/claude/public/f0/png/pebble.png — MASTER for the black pebble: matte #111111 flattened oval, one small white highlight.
4. projects/parables/references/images/pebbles-shot-08-a0-plate.png — SHOT 8: the palace floor, the guards, the father, the king's crimson sleeve and ringed hand, his PLUM bag (never the father's sand purse).
5. projects/parables/references/images/pebbles-shot-09-b0-attention-hand-variant.png — SHOT 9, just before: her thinking ends on a field of countless pebbles; the palace path now must be that field in the earthly world.

Every image: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height (about 370–420 px), its bottom at about 95%; the black area above the frame EMPTY. NO TEXT anywhere (captions are added in code). Keep the right 12% strip free of faces and the key pebble. Keep clear margins: no key element touches the canvas edge.

SHOT 10 — extreme macro: ONE black pebble (reference 3) held between the girl's closed fingertips, filling most of the frame; the warm orange of her sleeve glowing at the edge; the fingertips just starting to open.
  10A — side view, the pebble at the centre, a thin crack of light between the opening fingers.
  10B — from below, the pebble huge against a dark teal palace ceiling.

SHOT 11 — THE TURN: one calm, deliberate move. The girl lets the black pebble fall onto a palace path covered with countless pebbles (mixed grey-brown, cream and dark), where it will be lost. She is calm, eyes on the king, not on the pebble. The tiny pebble lands with a meteor-sized, comic impact: a shockwave ring in the path, a little burst of dust, neighbouring pebbles jumping.
  11A — GROUND LEVEL: the camera on the path, the falling pebble large and close above the impact, the girl tall behind it (reference 2), her open hand at the top.
  11B — SIDE VIEW, ONE MOTION: a single sweeping motion trail from the plum bag (upper left) through her closed fingers to the impact point (lower right); the king at the right edge, eyes wide.
  11C — TOP-DOWN: from directly above, the path of countless pebbles fills the frame, the impact shockwave rings at the centre, the girl's orange shoulder and hand at the top edge.

Save as projects/parables/references/images/pebbles-shot-10-a-macro-side.png, pebbles-shot-10-b-macro-below.png, pebbles-shot-11-a-ground.png, pebbles-shot-11-b-one-motion.png and pebbles-shot-11-c-top-down.png and tell me the full paths.
```

## Clean plate of 11A

Owner chose 10A and 11A. The fall and the impact of 11A are animated in code (frame 0's pebble falls, a shockwave, the neighbours jump), so Codex makes a clean plate of 11A. Sent to Codex as one message:

```text
Edit projects/parables/references/images/pebbles-shot-11-a-ground.png in the repo <repo>. Keep the composition, the girl, her open hand, the king, the guards, the palace, the floating frame and the path EXACTLY as they are, 1080 x 1920, no text.

Remove ONLY the moment of impact: the big falling black pebble, its motion marks above it, the starburst / burst of dust, the dark glow around it and the pebbles flying in the air. Fill that area as the plain, calm path of countless mixed pebbles (grey-brown, cream and dark, as on the rest of the path) running into the distance, with the palace and the king's crimson robe behind, as they would be if nothing had fallen yet. No black pebble that stands out anywhere.

Save as projects/parables/references/images/pebbles-shot-11-a0-ground-clean.png and tell me the full path.
```
