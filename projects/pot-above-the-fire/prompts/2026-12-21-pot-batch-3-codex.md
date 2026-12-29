---
date: 2026-12-21
author: claude
tool: Codex image generation (built-in image_gen, run by the owner)
used_for: ["a1", "g2", "f2", "q1"]
---

# The pot above the fire — batch 3, shots 9–12 (13.3–19.8 s)

The third batch of script 4: the call, the glasses, "The fire's too far away!" and the punch line. One image per shot. All FULL BLEED (no drawn frame): the floating frame is drawn in code, so a picture can be lifted or pushed without its own frame showing (learned on 8B). Shots 9 and 12 are edits of `pot-shot-08b-rope-2.png`, so the room, the pot and the fire stay where the audience saw them. 941 x 1672 (cheaper); scaled up in the layer prep. Sent to a fresh Codex chat as one message, with the repo path written out (shown here as `<repo>`).

## Prompt

```text
Make 4 images for "The pot above the fire" in the repo <repo>, folder projects/parables/references/images/: ONE image per shot, no variants, each 941 x 1672 (9:16). Follow the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt"), the earthly world.

References, in this order. Where they disagree, the earlier one wins:
1. pot-shot-08b-rope-2.png: the room, the pot on its rope under the ceiling, the tiny fire on the floor.
2. pot-poses-sheet-clean.png: the poses (the girl on the ladder, the furious king with the spoon, the girl raising one finger).
3. pebbles-model-sheet-palace-3.png: the cast canon (faces, clothes, colours, heights).
4. pot-shot-08a-dinner.png: the dining room and the king with napkin and spoon.

EVERY IMAGE: FULL BLEED, no floating frame, no white line, no black border. NO TEXT anywhere, no letters or numbers. Keep the top 20% calm (a caption is laid there in code). Keep faces out of the right 12% strip. Big simple shapes. The ring on the RING FINGER of the king's RIGHT hand; five fingers on every hand.

SHOT 9 — THE CALL (13.3–14.9 s). EDIT of pot-shot-08b-rope-2.png: everything stays exactly in place. Add only: the palace cat curled up asleep right next to the tiny fire, warming itself; and on the left column, at mid height, a blank cream parchment notice with a crimson wax seal, nailed to the column, EMPTY (words are added in code).
Save as pot-shot-09-call.png.

SHOT 10 — THE GLASSES (14.9–15.9 s). Close, under the ceiling: the clay pot with its teal band hanging on its rope; the girl in her orange dress at the top of a tall wooden ladder carefully hooks a pair of small round wire glasses onto the front of the pot, so that the pot looks DOWN, the way the father looked at the lamp. Her face calm and serious.
Save as pot-shot-10-glasses.png.

SHOT 11 — TOO FAR (15.9–17.7 s). The dining room, low camera: the king has jumped up from his chair, napkin still under his chin, furious, mouth open shouting, jabbing his spoon UP and to the right (towards the pot far above, out of the picture). The table with the empty plate in front of him. Nobody else.
Save as pot-shot-11-too-far.png.

SHOT 12 — THE PUNCH LINE (17.7–19.8 s). EDIT of pot-shot-08b-rope-2.png: the room, the pot, the rope and the tiny fire stay exactly in place. Add only: the small round glasses on the pot (as in shot 10), and the girl standing at the lower left beside the column, full figure, calm, no smile, raising ONE index finger. Keep the long empty run of wall between the pot and the fire EMPTY (the words go there in code).
Save as pot-shot-12-punch.png.

Check before you save: no frame or border, no text; the pot, the glasses and the fire as described; the king's ring on the ring finger of his right hand; the girl a head taller than the king without his crown.

Tell me the full paths.
```
