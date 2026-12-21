---
date: 2026-12-21
author: claude
tool: Codex image generation (built-in image_gen, run by the owner)
used_for: []
---

# The pot above the fire — batch 1, plates and layers

From the picks 1B, 2A, 2B, 3B, 4A (Codex's proposal, Claude agrees): every picture extended to the full canvas, so the floating frame becomes a choice made in code, plus the parts that move as separate states. The king's hand in both shot 3 concepts is wrong (the owner): the back of the hand shows while the coin lies on its palm. It is not drawn again; the plate loses the hand, and the open palm and the closed fist of the clean poses sheet (bottom left) are laid in code. The moon is drawn in code, so the coin can grow into it wherever it stands. Sent to the same Codex chat as one message, with the repo path written out (shown here as `<repo>`).

## Prompt

```text
Make the clean plates and moving parts for shots 1–4 of "The pot above the fire" in the repo <repo>, from the picks 1B, 2A, 2B, 3B, 4A. These are EDITS of the existing pictures in projects/parables/references/images/: everything that stays must keep exactly its place, size, shape and colour.

FULL BLEED, for every image below: remove the floating frame, the white contour line and the black border, and CONTINUE the picture out to the full 1080 x 1920 canvas on all sides: more sky above, more water and shore below and at the sides, in the same manner and colours. Nothing that was inside the frame moves or changes size. No new characters or props in the extended areas; keep the top 20% calm (sky). NO TEXT, no snow.

SHOT 1, from pot-shot-01-b-promise-fingers.png:
- pot-shot-01-plate.png: the full-bleed picture, but the king's fingers pinch EMPTY air: no coin. Fill where the coin was with the sky behind it.
- pot-shot-01-coin.png: the coin alone, exactly as it is in the picture (same size, same crown), centred on a flat pure green #00ff00 background, 1080 x 1080, no glow, no shadow.

SHOT 2, from pot-shot-02-a-night.png and pot-shot-02-b-dawn.png:
- pot-shot-02-night-plate.png and pot-shot-02-dawn-plate.png: both full bleed, WITHOUT the moon (sky continues where it was). The father, the steps, the column and the ice stay exactly in the same place in both; the two must line up when laid one over the other.

SHOT 3, from pot-shot-03-b-refusal-close.png:
- pot-shot-03-plate.png: full bleed, with the king's right HAND, his forearm and the coin REMOVED completely: his crimson robe and the sky continue where they were. The king's face, crown, smile, robe and left side, the steps, the father's reaching hand and the water stay exactly as they are. Nothing is added in place of the hand: the hand is put back later in code from the poses sheet.

SHOT 4, from pot-shot-04-a-lamp-long.png:
- pot-shot-04-plate.png: full bleed, unchanged otherwise (the tiny lamp and the cat stay).

Check before you save: no frame, border or white line anywhere; nothing that was inside the frame moved; the coin is flat lemon yellow with the three-pointed crown; the king's hand and the coin are gone from the shot 3 plate; the night and dawn plates line up; no text.

Save all files in projects/parables/references/images/ and tell me the full paths. Do not overwrite the source images.
```
