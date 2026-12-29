---
date: 2026-12-22
author: claude
tool: Codex image generation (built-in image_gen, run by the owner)
used_for: ["g1", "g3"]
---

# The pot above the fire — shot 10, the glasses go on, and the look through the lenses

The glasses shot (14.9–15.9 s) is almost still. It becomes two: the girl puts the glasses on (0.55 s, a hard swap from a "before" pose to the present picture), then the pot's own look down through the lenses at the tiny fire (0.45 s), which leads into "The fire's too far away!". Sent with the repo path written out (shown here as `<repo>`).

## Prompt

```text
Make 2 images for "The pot above the fire" in the repo <repo>, folder projects/parables/references/images/. One image each, no variants. FULL BLEED, no frame, no border, NO TEXT. Follow the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt"), the earthly world.

References: pot-shot-10-glasses.png (the girl on the ladder, the pot, the glasses), pot-shot-08b-rope-2.png (the whole room: the pot under the ceiling, the tiny fire on the floor far below), pebbles-model-sheet-palace-3.png (the cast).

IMAGE 1 — BEFORE THE GLASSES GO ON. An EDIT of pot-shot-10-glasses.png, delivered at 1080 x 1920 (the base is 941 x 1672, the same 9:16 picture, only scaled up). In the video it is swapped hard with that picture, so everything stays EXACTLY in place: the room, the rope, the pot, the ladder, the girl's body, dress, braid and head. Change only this:
- the pot is bare: no glasses on it, just the clay and the teal band;
- the girl holds the glasses in front of her, between her face and the pot, about to put them on: both hands hold them by the ends of the wire arms, arms half bent. The glasses are the same small dark plum wire pair with two oval lenses, open, turned towards us enough to read clearly against the dark teal wall, not overlapping the pot, her face or her dress;
- her eyes look at the pot, calm and serious, mouth closed.
Five fingers on each hand, both hands correctly attached to the arms.
Save as pot-shot-10-before.png.

IMAGE 2 — THROUGH THE POT'S GLASSES. A new picture, 1080 x 1920. We are the pot: hanging under the ceiling, looking STRAIGHT DOWN through the glasses at the floor far, far below. On screen for 0.45 s, so ONE clear idea: how terribly far away the fire is.
- The room seen from above as a deep shaft: the teal walls and the cream columns rush down in strong perspective and converge on a tiny sandy floor in the middle of the picture. The rope is not visible.
- In the very centre of that floor, at about (540, 1090), the FIRE: tiny, a small orange flame on crossed logs with a small warm glow. It is the only bright warm spot.
- The glasses in front of us, very close and big: ONE large oval lens in dark plum wire, centred on the fire, filling most of the width (from about x = 110 to x = 970, y = 700 to y = 1480). At its left the short wire bridge and only the edge of the second lens, cut off by the picture's left side, so it is clear that these are glasses.
- Everything is drawn sharp, inside and outside the lens: I blur the outside in code. The lens glass is clear, with one thin curved highlight at its upper right.
- No people, no cat, no hands, no pot. Keep the top 20% calm.
Save as pot-shot-10b-lenses.png.

Tell me both full paths.
```
