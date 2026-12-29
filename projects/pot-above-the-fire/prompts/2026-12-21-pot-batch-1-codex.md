---
date: 2026-12-21
author: claude
tool: Codex image generation (built-in image_gen, run by the owner)
used_for: ["p1", "p3", "n1", "n2", "w1"]
---

# The pot above the fire — batch 1, shots 1–4 (0–7 s), concepts

The first batch of shots of script 4 (`ideas/2026-12-21-pot-script-v4.md`): the promise (frame 0), the moon and the dawn, the refusal, the watched lamp. The zone where viewers left The Pebbles, so it comes first. Concepts only, two variants per shot; clean plates and moving layers are asked for once the owner picks. The king's coin hand is tried both ways in shot 1 (open palm, as on the poses sheet, and held up between two fingers, drawn inside the shot), as decided in BRIEF 2026-12-21. Sent to the local Codex as one message, with the repo path written out (shown here as `<repo>`); in the message the props sheet is given by the owner's original path, since the repo copy is on Claude's branch.

## Prompt

```text
Make concept images for the first four shots of "The pot above the fire", in the repo <repo>: 4 shots, 2 variants of each (8 images). Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it: the EARTHLY WORLD, inside the floating frame, the wide-angle look for close hands.

References, in this order. Where they disagree, the earlier one wins:
1. projects/parables/references/images/pot-poses-sheet-clean.png: the poses and hands of the king and the father in the icy lake (frost, icicles, the dark teal water with ice floes).
2. projects/parables/references/images/pebbles-model-sheet-palace-3.png: the cast canon: faces, clothes, colours, heights (the king 100 to his bare head, the father 140).
3. projects/parables/references/images/pot-props-sheet-clean-b.png: the gold coin (flat lemon yellow #f2c230 with the three-pointed crown, never metallic), the lamp on its post, the palace cat.
4. projects/parables/references/images/pebbles-shot-01-b1-over-shoulder.png: the manner of the finished film and how the king's hand and ring are drawn (angular, no fingernails, the heavy yellow ring on the RING FINGER of his RIGHT hand).

THE STORY of these 7 seconds (the narrator, over the pictures): "The king promised gold for one night in ice. He did. The king didn't. He'd watched a distant lamp." A very serious comedy: nobody jokes on screen; the king is smug and pompous, the father dignified and frozen.

THE PLACE, the same in every shot: a wide frozen lake at night, seen from the palace shore. Deep ink-teal night sky #0b2a2e with a few small cream stars (NO blue sky); dark teal water #0f5b5c with flat pale ice floes and a pale waterline; low far shore with a dark line of reeds. The palace shore in front: sand stone steps, a crimson canopy edge. Cold, still, beautiful.

EVERY IMAGE: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height and its bottom at about 95%; the black area above the frame EMPTY (the caption goes there in code). NO TEXT anywhere. Keep faces and key props out of the right 12% strip and the bottom 22%. It must read as a picture at phone-thumbnail size: one clear subject, big simple shapes. No motion lines, no snow (snow and ripples are added in code).

SHOT 1 — THE PROMISE (frame 0, the first image of the film, 0–2.9 s). Wide-angle, from just behind the king on the shore: the king's RIGHT hand, huge in the foreground in the upper part of the frame, holds up the gold coin against the night sky; his crown tip and crimson shoulder at the edge. Far below and behind, small, in the middle of the icy lake, the father stands chest-deep, looking up at the coin. The coin is the brightest thing in the frame and sits where a full moon would be (the next shot turns it into the moon).
  1A: the coin lies flat on his OPEN PALM, palm up, raised like an offer (as in the poses sheet, bottom left).
  1B: the coin held up between his THUMB and INDEX finger, the other three fingers curled into the palm, the back of the hand towards us. Draw this hand with great care: a broad, short, fleshy hand; the thumb comes from the side of the palm and opens towards the index finger; the ring on the RING FINGER (fourth from the thumb), plainly visible. Five fingers.

SHOT 2 — THE NIGHT PASSES (2.9–3.9 s). The father alone in the middle of the lake, chest-deep, seen from the shore at a distance, small and upright, frost on his hair and shoulders. Above him, in exactly the place of the coin in shot 1, a round FULL MOON, cream #f6ead2, the same size as the coin. Long empty space around him. Make this as a PAIR from the same composition: 2A night (as described) and 2B dawn (the same picture: the moon low and pale near the horizon, the sky warm sand and cream at the horizon, the ice pink-cream, the father unchanged, more frost on him). The father must be in exactly the same place and size in 2A and 2B.

SHOT 3 — THE KING DIDN'T (3.9–5.2 s). Low camera at the waterline, close: in the foreground the father's wet RIGHT hand reaches up out of the water, palm up, empty, icicles on his sleeve. Above, on the shore, the king leans down holding the coin out on his open right palm, a smug smile, and is already closing his fingers over it. His ring on the RING FINGER.
  3A: the king seen whole from below, large, the hand with the coin in the middle of the frame.
  3B: tighter: only the king's hand with the coin and his smug face above it; the father's hand below; the gap between the two hands is the centre of the picture.

SHOT 4 — HE'D WATCHED A DISTANT LAMP (5.2–7.0 s). The father in the lake, three-quarter view from behind his shoulder, large in the lower left of the frame, frost in his hair, squinting into the distance. Far away across the lake, near the horizon in the upper right, a TINY lamp on its post on the far shore: a single warm dot of light, absurdly small and far. The palace cat sits next to the lamp, a tiny silhouette, holding its paws up to it. Leave the space between his eyes and the lamp EMPTY and calm: a dotted line is drawn there in code.
  4A: a long vertical view: the lake stretches far up the frame, the lamp near the top.
  4B: a lower, wider view: the horizon low, a huge night sky, the lamp a speck on the horizon line.

Check before you save: the coin is flat lemon yellow with the three-pointed crown, in every image where it shows; the king's ring is on the RING FINGER of his RIGHT hand; every hand has five fingers and the thumb on the correct side; the father is the same man as on the sheets; the moon in shot 2 is where the coin was in shot 1; no text, no snow, nothing cropped that matters.

Save as projects/parables/references/images/pot-shot-01-a-promise-palm.png, pot-shot-01-b-promise-fingers.png, pot-shot-02-a-night.png, pot-shot-02-b-dawn.png, pot-shot-03-a-refusal-wide.png, pot-shot-03-b-refusal-close.png, pot-shot-04-a-lamp-long.png, pot-shot-04-b-lamp-wide.png and tell me the full paths.
```
