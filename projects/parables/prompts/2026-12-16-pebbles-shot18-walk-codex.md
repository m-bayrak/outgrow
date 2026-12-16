---
date: 2026-12-16
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f18w1", "f18w2", "f18w3", "f18w4"]
---

# Pebbles SHOT 18 B — the girl's walk, step phases

In the approved draft the girl of SHOT 18 B is one cut-out that slides out of the frame; the owner asked for a more realistic walk. These sheets give four phases of one step. Her long skirt hides the legs and both shoes look alike, so one step repeats for either foot: 1 → 2 → 3 → 4 → 1. Only the skirt, legs and shoes are used; her head, torso and braid stay from B2 and move in code. Sent to the local Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make walk-cycle sheets of one character for the Parables project in the repo <repo>: 2 options, 2 variants of each (4 images).

References, in this order:
1. projects/parables/references/images/pebbles-shot-18-b2-ring.png — THE GIRL walking out on the right. Copy her exactly: proportions, the long plain orange dress, its one darker orange fold, the plum ankle boots with a small heel, the drawing manner (flat shapes, sharp edges, no outline, no gradients), the view (from the side, walking to the RIGHT).
2. projects/parables/references/images/pebbles-model-sheet-palace-3.png — the same girl on the model sheet.

Every image: horizontal 3:2, 1536 x 1024. Background one flat colour, sand #f1ca96, with nothing on it: no floor line, no shadows, no room, no frame, no king, no ring. NO TEXT, no numbers, no arrows.

Show FOUR phases of ONE step, side by side from left to right, with clear empty space between them, all at exactly the same size and standing on the same invisible ground line:
  1. CONTACT — as in the reference: legs far apart, the front foot lands on its heel with the toe up, the back foot is on its toe with the heel up. The skirt is spread widest, its hem trailing to the back (left).
  2. WEIGHT — the front foot is now flat and carries her, the front knee pushes softly into the skirt; the back foot has just left the ground, toe pointing down. The hem still trails behind.
  3. PASSING — she stands on one straight leg, its foot flat under her body; the other foot swings past it just above the ground. The skirt is at its narrowest and hangs almost straight, the hem swinging forward.
  4. REACH — the standing foot rises onto its toe behind her; the other leg swings forward, its shoe lifted in front of the hem. The skirt opens again, its front edge pushed to the right.
It must read as one calm, confident step: from 1 to 4 only the skirt, the legs and the shoes change. The waist is the same width in all four and sits at the same height, a touch higher in phase 3. The dark fold stays on the same side and changes shape gently from phase to phase. The hem stays at ankle height: shoes and a little ankle show, never a whole leg.

  A — the WHOLE girl four times, head to shoes, about 85% of the image height. Head, face, hair bun, single braid and torso identical in all four; the arms swing gently.
  B — ONLY HER LOWER HALF four times: the dress from the waist down, the legs and the shoes, larger, about 80% of the image height. Cut straight across at the waist; nothing above it: no arms, no hands, no braid.

Make 2 variants of each. Before saving, check: exactly four figures; all walk to the right; each has exactly two feet; no two phases look the same; nothing overlaps or touches its neighbour or the image edge.

Save as projects/parables/references/images/pebbles-shot-18-walk-a1.png, pebbles-shot-18-walk-a2.png, pebbles-shot-18-walk-b1.png and pebbles-shot-18-walk-b2.png and tell me the full paths. Do not overwrite the source images.
```
