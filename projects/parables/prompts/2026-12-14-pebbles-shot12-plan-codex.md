---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f12a","f12b","f12b0"]
---

# Pebbles SHOT 12 — the plan from above, concepts

SHOT 12 is a 0.5 s insert after the turn (9.4–9.9 s; the office moves to 9.9 s). Spec: "SHOT 12" in `2026-12-11-pebbles-concept-frames.md`. As before, the concept may become the picture itself: no text, a frame that fits ours. The dotted fall path, the reticle and the question mark are drawn in code, so Codex leaves them out and keeps the landing place clear. Sent to Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make 2 concept images for SHOT 12 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it (earthly world).

References, in this order:
1. projects/parables/references/images/pebbles-shot-11-a0-ground-clean.png — SHOT 11, just before: the girl in orange, the king in crimson with a gold crown, the two guards, the palace, the path of countless mixed pebbles (grey-brown, cream and dark).
2. projects/parables/references/images/pebbles-shot-11-c-top-down.png — the same path seen from above: its pebble texture and colours.
3. projects/parables/src/claude/public/f0/png/pebble.png — the black pebble: matte #111111 flattened oval, one small white highlight.

Every image: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height (about 370–420 px), its bottom at about 95%; the black area above the frame EMPTY. NO TEXT anywhere. NO dotted lines, NO reticle, NO arrows, NO question marks: these are added in code. Keep clear margins: no key element touches the canvas edge.

SHOT 12 — a top-down plan of the palace yard, like a map, flat and graphic. The girl (orange, her dark braid visible) and the king (crimson, gold crown) seen from directly above as simple shapes, the two guards at the side. Between them the wide path of countless pebbles as a textured band, many of them dark: the black pebble she dropped is somewhere among them and impossible to tell apart.
  A — square-on map, clean: the girl at the upper left with one hand stretched over the path, the king at the right, the path running diagonally across the middle; a calm area of the path at about 55% of the height, centre, where the pebble landed (no marker).
  B — the landing place zoomed in: the path fills the whole frame, dozens of mixed pebbles, several of them black and alike, the edge of her orange sleeve and her open hand at the top edge.

Save as projects/parables/references/images/pebbles-shot-12-a-plan.png and pebbles-shot-12-b-zoom.png and tell me the full paths.
```

## Clean plate of B

The owner chose B, then asked that her hand search the pebbles instead of a reticle. The hand and the sleeve are cut out of B by colour as a layer; Codex makes the path without them. Sent to Codex as one message:

```text
Edit projects/parables/references/images/pebbles-shot-12-b-zoom.png in the repo <repo>. Keep the floating frame, the camera, the pebble sizes, colours and style EXACTLY as they are, 1080 x 1920, no text.

Remove ONLY her orange sleeve and her open hand. Fill the whole area they covered with the same path of countless mixed pebbles (grey-brown, cream, dark), continuing the pebbles around it, so the whole frame is pebbles from edge to edge. Keep every black pebble that is visible now where it is, and add two or three more black pebbles, alike, in the area that was under the hand. No hand, no fingers, no shadow of a hand.

Save as projects/parables/references/images/pebbles-shot-12-b0-zoom-clean.png and tell me the full path.
```
