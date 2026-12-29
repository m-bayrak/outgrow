---
date: 2026-12-21
author: claude
tool: Codex image generation (built-in image_gen, run by the owner)
used_for: ["02"]
---

# The pot above the fire — clean cast poses sheet

Claude's review of the two poses sheets (`pot-poses-sheet-1.png`, `-2.png`): the hands hold up in both (five fingers, the ring on the right hand, the spoon's crown hidden in the fist). Sheet 2 is the base: the king's free hand rests on the table, the ladder shows the tiny fire far below, the coin carries the crown. Fixes: heights, the glasses looking down, one finger on the glasses, the ring moved from the little finger to the ring finger (the owner caught it), the coin's crown everywhere. Sent to the same Codex chat as one message, with the repo path written out (shown here as `<repo>`).

## Prompt

```text
Make the CLEAN cast poses sheet for "The pot above the fire" in the repo <repo>. Start from projects/parables/references/images/pot-poses-sheet-2.png and EDIT it: keep its layout, manner, colours, faces and every pose not named below exactly as they are. One image.

Fix:
1. HEIGHTS. In the top row the girl must be clearly taller than the king: the king 100 to the top of his bare head (without the crown), the girl 125, a full head taller. Make her taller (longer legs and dress, the same small head); do not shrink the king and do not enlarge her head. Check against projects/parables/references/images/pebbles-model-sheet-palace-3.png.
2. THE GLASSES ON THE POT, in the ladder pose and in the close-up: tilted DOWN, as if the pot were looking at the tiny fire far below: the lenses sit a little lower on the belly and are seen slightly from above (a little narrower top to bottom), the arms run up to hook over the teal band. No face on the pot.
3. THE CLOSE-UP OF THE GIRL'S HAND on the glasses: ONE index finger, straight, gently pushes one arm of the glasses into place; the thumb and the other fingers are curled away and do not touch the glasses. Five fingers; her orange sleeve.
4. THE RING. In the open palm holding the coin (bottom left) the ring is on the LITTLE finger: move it to the RING FINGER, the fourth finger counting from the thumb, next to the little finger. Check EVERY drawing of the king's hand (lifting the coin, the open palm, the closing fist, the spoon at the table, the spoon raised in anger, the spoon he looks at) and wherever the ring sits on another finger, move it to the ring finger of his RIGHT hand. The ring is fully visible, never on the little finger, never on the middle finger.
5. THE COIN carries the three-pointed crown in every drawing where its face shows, as in projects/parables/references/images/pot-props-sheet-clean-b.png (if that file is not there, use <local folder>/pot-props-balanced-cat.png).

Check before you save: the girl is a head taller than the king's bare head; the glasses on the pot look down; one finger only on the glasses; the ring is on the right hand's ring finger in every drawing of the king; every hand has five fingers; no text anywhere; nothing cropped.

Save as projects/parables/references/images/pot-poses-sheet-clean.png and tell me the full path.
```
