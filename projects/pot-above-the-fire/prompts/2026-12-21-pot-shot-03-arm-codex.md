---
date: 2026-12-21
author: claude
tool: Codex image generation (built-in image_gen, run by the owner)
used_for: ["k2", "k3"]
---

# The pot above the fire — shot 3, the king's arm drawn into the plate

In the batch 1 draft the poses sheet's palm was laid over the hand-less plate of shot 3 in code; the owner: it reads as a detached hand flying on its own. Codex draws the whole arm into the plate instead, in two states for the motion (offered, taken back). The open palm of the poses sheet is the reference for the hand's shape. Sent to the local Codex as one message, with the repo path written out (shown here as `<repo>`).

## Prompt

```text
Edit one picture of "The pot above the fire" in the repo <repo>, folder projects/parables/references/images/: draw the king's right arm into pot-shot-03-plate.png (the refusal shot, full bleed, his hand removed). 2 states x 2 variants = 4 images. These are EDITS: everything except the new arm keeps exactly its place, size, shape and colour: the king's face, crown, smile and robe, the steps, the father's reaching hand, the icicles, the water. No text, no snow.

References: projects/parables/references/images/pot-poses-sheet-clean.png (bottom left: the king's open right palm with the coin: copy this hand's shape, colour and ring) and pebbles-shot-01-b1-over-shoulder.png (how the king's hand is drawn: broad, fleshy, angular, no fingernails).

THE ARM: it comes out of the front of his crimson robe, in a crimson sleeve with a cream cuff, and reaches DOWN and forward towards the father's open hand. The sleeve must clearly grow out of the robe: no gap, no cut end, the arm attached to his body. His RIGHT hand: five fingers, the thumb on the side towards us, the heavy yellow ring on the RING FINGER (fourth from the thumb), plainly visible.

STATE A — OFFERED: the palm open and facing up, the gold coin (flat lemon yellow #f2c230 with the three-pointed crown) lying flat in the middle of the palm, held just above the father's fingers, a small empty gap between the two hands. Save as pot-shot-03-offer-1.png and pot-shot-03-offer-2.png.
STATE B — TAKEN BACK: the same arm drawn back up towards his chest, the hand closed into a loose fist round the coin (the coin hidden), the ring still on the ring finger; the father's hand unchanged, still open and empty. Save as pot-shot-03-back-1.png and pot-shot-03-back-2.png.
Make offer-1 and back-1 as a pair (the same sleeve, the same angle) and offer-2 and back-2 as another pair, each pair a different take on the arm.

Check before you save: the arm is attached to the robe; five fingers; the ring on the ring finger of the right hand; the coin in A only; nothing else in the picture moved.

Tell me the full paths. Do not overwrite the source images.
```
