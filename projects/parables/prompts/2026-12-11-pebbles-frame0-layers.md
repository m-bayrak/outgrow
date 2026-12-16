---
date: 2026-12-11
author: claude
tool: Codex or ChatGPT image generation
used_for: []
---

# The pebbles parable — frame 0 as separate layers

After the frame-0 quality test the owner judged the hand-coded SVG characters unprofessional next to the generated concepts. To compare two ways of building the earthly world from generated images (1: animate the raster layers in Remotion; 2: vectorise the same layers and animate the SVG), frame 0 is generated again as separate layers, matching concept B1 (`references/images/pebbles-shot-01-b1-over-shoulder.png`). Use the COMMON block for the layers of every later shot too. The line about the neck and the collar was added after the first run (2026-12-13), at the owner's request.

How to run: attach B1 and the direction F sheet (`pebbles-sheet-01b-f-editorial.png`) to every request, paste the COMMON block and one layer. One image per layer. Save as `pebbles-f0-layer-<name>.png` (names below) and send the folder path.

## Prompt

```text
COMMON (for every layer)
Recreate ONE element of the attached frame-0 image (B1) as a separate layer for animation. Match B1 exactly: the same drawing manner (direction F, elongated editorial, flat colour slightly off-register, thin dark accent lines), the same character design, colours, proportions, angle and pose. Draw the element COMPLETE and UNCROPPED, even the parts that B1 hides behind other things or the frame edge, with some margin around it. Background: perfectly flat pure green #00ff00 filling the whole image, no shadow on it, no floor, no other objects, no text, no frame. Do not use green anywhere in the element. Vertical 9:16 unless stated. Where a head joins a body: the body layer has a wide, dark collar opening; the head layer has a short neck clearly narrower than that opening, so the dark inside of the collar stays visible around the neck.

LAYER bg — "pebbles-f0-layer-bg.png": the palace interior of B1 without any characters, bag or table: teal arches, cream columns, sand stairs, a cream table top. Fill the whole 9:16 image edge to edge (no green), a little wider than B1's view so the camera can move.

LAYER king-body — "pebbles-f0-layer-king-body.png": the king's huge sloping crimson pear-shaped body and cloak, WITHOUT head and WITHOUT the right forearm and hand; the neck opening visible at the top. Full body down to the hem.

LAYER king-head — "pebbles-f0-layer-king-head.png": the king's small head with the oversized three-pointed lemon crown, smug smile, eyes narrowed looking down at the bag, as in B1. Square image.

LAYER king-head-wink — "pebbles-f0-layer-king-head-wink.png": the same head, same angle and size, winking at the viewer: one eye shut, a big grin. Square image.

LAYER hand — "pebbles-f0-layer-hand.png": the king's right forearm in its crimson sleeve and his hand with the heavy lemon ring, palm down, fingers open as if it has just let a pebble go, as in B1. Square image.

LAYER girl — "pebbles-f0-layer-girl.png": the girl from B1, head, shoulders and upper body in her orange dress, the long dark braid over her front shoulder, eyes looking down to the right at a falling pebble, calm and sharp. Complete down to the waist.

LAYER bag — "pebbles-f0-layer-bag.png": the plum velvet drawstring bag of B1, open, its pink rim ruffled, one black pebble visible inside, cords and tassels. Square image.

LAYER pebble — "pebbles-f0-layer-pebble.png": one black pebble as in B1: smooth, slightly flattened, matte black #111111 with one small white highlight. Square image, the pebble about one third of the image width.
```
