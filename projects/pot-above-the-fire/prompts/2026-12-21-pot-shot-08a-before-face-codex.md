---
date: 2026-12-21
author: claude
tool: Codex image generation (built-in image_gen, run by the owner)
used_for: ["d2"]
---

# The pot above the fire — shot 8A, the eager king's face on model

`pot-shot-08a-dinner-before.png` (the lid still closed) gave the king a round-eyed, open-mouthed cartoon face, off the model sheet. Only the face is redone; the owner keeps the two states as they are, without a frozen face after the lid. Sent to Codex as one message, with the repo path written out (shown here as `<repo>`).

## Prompt

```text
Edit one image of "The pot above the fire" in the repo <repo>: projects/parables/references/images/pot-shot-08a-dinner-before.png. Change ONLY the king's face; everything else stays exactly as it is (same place, size and colour: the crown, the spoon and his hand, the napkin, his body, the girl, the closed lid, the table, the room, the frame).

His face must match the king in projects/parables/references/images/pot-shot-08a-dinner.png and pebbles-model-sheet-palace-3.png: the same ANGULAR face shape, narrow eyes under heavy brows, the sharp nose, the wide smug grin with the teeth showing. Make it EAGER: eyebrows raised, eyes bright and fixed on the closed lid, the grin a little wider and greedier. NOT round cartoon eyes, NOT an open round mouth.

No text. Save as projects/parables/references/images/pot-shot-08a-dinner-before-2.png and tell me the full path. Do not overwrite the original.
```

## The napkin

The face came out on model (`pot-shot-08a-dinner-before-2.png`), but the owner found the napkin's geometry broken: it starts beside the chin instead of under it, its top edge is cut, and the neck ends in a square cut. Sent to Codex as one message:

```text
Edit one image of "The pot above the fire" in the repo <repo>: projects/parables/references/images/pot-shot-08a-dinner-before-2.png. Fix ONLY the king's napkin and neck; everything else stays exactly as it is (his face, crown, spoon and hand, body, the girl, the closed lid, the table, the room, the frame).

The napkin must be drawn exactly like the one in projects/parables/references/images/pot-shot-08a-dinner.png: a big cream napkin tucked in under his CHIN, centred under his face, its two folded points hanging down over his chest, the folds clean and symmetrical. The face sits directly on the napkin: no square cut neck, no gap, nothing of the napkin beside the chin.

No text. Save as projects/parables/references/images/pot-shot-08a-dinner-before-3.png and tell me the full path. Do not overwrite the original.
```
