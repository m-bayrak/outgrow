---
date: 2026-12-13
author: claude
tool: Codex or ChatGPT image generation
used_for: ["f2a2"]
---

# The pebbles parable — SHOT 2, the era burst, as separate layers

The owner chose concept A, the side view, for the era burst; its hand was then redrawn with correct anatomy (`references/images/pebbles-shot-02-a2-hand-fix.png`, study `f2a2`), which is the reference here (1.0–1.8 s): the same ringed hand drops the two black pebbles into a container in four eras, cut on the gesture. As for frame 0, each era is generated as separate layers on green and put together and animated in code. The pebbles are frame 0's (`pebbles-f0-layer-pebble.png`); the floating frames and the card motion are drawn in code. The COMMON block is the one from `2026-12-11-pebbles-frame0-layers.md`, with the reference changed from B1 to A2.

How to run:
1. Attach A2 (`pebbles-shot-02-a2-hand-fix.png`) and the direction F sheet (`pebbles-sheet-01b-f-editorial.png`) to every request; paste the COMMON block and one layer. One image per layer.
2. Make the palace hand first. For the office, game-show and courtroom hands, also attach the finished palace hand: the hand must be the same in all four, only the sleeve changes, or the match cut jumps.
3. Save as `pebbles-f2-<era>-<layer>.png` (`<era>`: palace, office, show, court; `<layer>`: bg, hand, container), all twelve in one folder, and send the folder path.

## Prompt

```text
COMMON (for every layer)
Recreate ONE element of the attached concept image A2 (a 2 x 2 grid: top left PALACE, top right OFFICE, bottom left GAME SHOW, bottom right COURTROOM) as a separate layer for animation. Use only the panel of the era named in the layer. Match it exactly: the same drawing manner (direction F, elongated editorial, flat colour slightly off-register, one flat darker shadow per colour, thin dark accent lines), the same design, colours, proportions, angle and pose. Draw the element COMPLETE and UNCROPPED, even the parts that A2 hides behind other things or the frame edge, with some margin around it. Background: perfectly flat pure green #00ff00 filling the whole image, no shadow on it, no floor, no other objects, no text, no frame. Do not use green anywhere in the element. Where a head joins a body: the body layer has a wide, dark collar opening; the head layer has a short neck clearly narrower than that opening, so the dark inside of the collar stays visible around the neck.

HAND (the same in all four eras; only the sleeve changes)
The king's RIGHT hand seen from its back, palm down, entering from the upper right and reaching down-left, exactly as in A2: the broad back of the hand, a row of four knuckles, four slim jointed fingers slightly spread and bent down-left, as if they have just let two pebbles go; a short thumb below the palm near the wrist, on the side nearest the viewer; the heavy broad flat lemon #f2c230 ring with two small white bars on the RING FINGER (second from the little finger), just above its knuckle. Exactly four fingers and one thumb. No pebbles in the hand. The forearm runs up and to the right; draw it long, its sleeve cut by the right edge of the image. Square image 2048 x 2048, the hand in the left half and centre.

LAYER palace-hand — "pebbles-f2-palace-hand.png": the HAND, in the wide crimson #c8102e cloak sleeve of the palace panel, with its darker plum inner fold.
LAYER office-hand — "pebbles-f2-office-hand.png": the HAND, identical to the attached palace hand, in a crimson suit sleeve with a neat cream shirt cuff, as in the office panel.
LAYER show-hand — "pebbles-f2-show-hand.png": the HAND, identical to the attached palace hand, in a crimson tuxedo sleeve with a cream shirt cuff and a small dark cufflink, as in the game-show panel.
LAYER court-hand — "pebbles-f2-court-hand.png": the HAND, identical to the attached palace hand, in a wide crimson robe sleeve with deep folds, as in the courtroom panel.

CONTAINERS (seen from the same slightly-above side view as in A2, the open mouth facing up at the top of the object; empty, no pebbles inside or around it; square image 1536 x 1536, the container centred, about two thirds of the image width)
LAYER palace-container — "pebbles-f2-palace-container.png": the small dark plum #4a1f3d velvet drawstring bag, open, its pink ruffled rim, cords and two tassels, as in the palace panel.
LAYER office-container — "pebbles-f2-office-container.png": the plain cream #f6ead2 paper envelope standing open, its flap up and its darker inside visible, no writing; without the desk.
LAYER show-container — "pebbles-f2-show-container.png": the small transparent lottery drum on its dark stand, with the crank and the open hatch on top, as in the game-show panel. Show the clear plastic only by its pale cream outlines, edges and white highlight strokes: the see-through areas are the pure green background (a light tint is added in code).
LAYER court-container — "pebbles-f2-court-container.png": the clear plastic evidence bag, its top open, the red seal strip below the opening, no printing. As with the drum: pale cream outlines, folds and white highlight strokes only; the see-through areas are the pure green background.

BACKGROUNDS (the set of each panel without hand, sleeve, pebbles or container; fill the whole image edge to edge, no green, no floating frame, no black; vertical 1440 x 2560, a little wider and taller than the panel's view so the camera can move; keep the area where the container stands, the lower middle, plain)
LAYER palace-bg — "pebbles-f2-palace-bg.png": the teal #0f5b5c wall with the cream arch and column on the left, sand stairs on the right, the sand #e9c98f floor.
LAYER office-bg — "pebbles-f2-office-bg.png": the pale olive #b9b98a wall and the top of a dark wood desk across the lower part, on which the envelope will stand.
LAYER show-bg — "pebbles-f2-show-bg.png": the plum backdrop with the flat yellow arcs of round white bulbs at the top left and the right, a plain plum floor.
LAYER court-bg — "pebbles-f2-court-bg.png": the cream wall and the dark wood #5a3220 panelled bench across the middle, a dark wood surface below, on which the evidence bag will stand.
```

## How it was run (2026-12-13)

The owner ran the layers one by one in Codex, in this order: the four hands, the four containers, the four backgrounds. Changes from the prompt above, kept here so the next shot can start from them:

- Hands: the office, game-show and courtroom requests also carried the finished palace hand as an attachment, with this line before the LAYER line: "The attached pebbles-f2-palace-hand.png is the MASTER: copy its hand exactly — the same fingers, thumb, ring, pose, size and position in the image, the same wrist line and the same image size. Change ONLY the sleeve." The three hands matched the palace hand almost to the pixel.
- Courtroom hand, three takes: the first had a cream shirt cuff (like the office and the show), the second went back to the palace sleeve; the third, kept, asked for "a wide crimson robe sleeve with 3–4 deep vertical pleats from the shoulder to the edge of the sleeve, darker shadows between them, no cuff, no cream shirt".
- Palace bag: the frame-0 bag layer was attached as well, and the bag asked to be the same bag, empty.
- Drum and evidence bag: "Every see-through area is the pure green #00ff00 background, NOT filled with any tint"; both key cleanly.
- Backgrounds: the office and show floors came out low (desk top at ~77 %, floor at ~84 % of the height) and are moved up in code. The courtroom background added a LAYOUT line ("the top edge of the bench at about 45 % of the height; the front edge of the wood surface at about 62 %; every shape runs off the image edges or ends on another shape — nothing stops in mid-air; keep the middle third plain") and came out right; use such a line for every later background.
