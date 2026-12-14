---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["q11","q12","q13","q14"]
---

# Pebbles SHOT 4 — the king's open palm (one layer)

SHOT 4 (2.3–4.0 s, the rules and the wink) is built from frame 0's layers (`src/claude/public/f0/png`: bg, king-body, king-head, king-head-wink, bag, girl), staged after Codex's concepts A1 (`pebbles-shot-04-a1-medium.png`, study `f4a1`) and B (`pebbles-shot-04-b-close.png`, study `f4b`). The bag stays on the palace table as in frame 0. The king opens his empty right palm over it, showing the courtiers a "fair game". The girl's gaze falls on that palm. The one missing piece is this palm. The COMMON block is the one from `2026-12-11-pebbles-frame0-layers-codex.md`.

How to run it:

1. Attach, in this order:
   - B1: `references/images/pebbles-shot-01-b1-over-shoulder.png`;
   - the direction F sheet: `references/images/pebbles-sheet-01b-f-editorial.png`;
   - frame 0's hand layer: `src/claude/public/f0/png/hand.png`, the master for the sleeve, the ring and the scale;
   - A1: `references/images/pebbles-shot-04-a1-medium.png`, for the gesture.
2. Paste the COMMON block and the LAYER line. One image.
3. Save it as `pebbles-f4-palm.png` and send the path. If the hand has a wrong number of fingers or no thumb, ask for a fix in one line instead of starting again.

## Prompt

```text
Recreate ONE element as a SEPARATE LAYER for animation. Input image1 B1 is authoritative for the character design and colours; image2 direction F is authoritative for complete design and hidden construction; image3 (hand.png) is the MASTER for the sleeve, the cuff, the skin colour, the ring and the scale; image4 (A1) shows the gesture. Same direction F elongated editorial drawing, flat colour slightly off-register, thin dark accent lines. Do not copy any text or floating frame. Draw the element COMPLETE AND UNCROPPED with a comfortable 10-12% clear margin around every outer edge. No scene/composite; SINGLE ISOLATED ELEMENT ONLY.
Background must be PERFECTLY FLAT PURE CHROMA GREEN #00ff00 filling every pixel outside the element, no gradient, vignette, texture, floor or cast shadow. NO green anywhere INSIDE the element, no green spill, no other objects, no text, no frame, no watermark. Do not use transparency: solid green PNG. Crisp clean edges, flat nonphotoreal illustration, no 3D or photoreal finish, no paper texture, no heavy cartoon outlines. Keep palette: crimson #c8102e, ring flat lemon yellow #f2c230 (not metallic gold), darkest ink #1a1020. All characters clearly adult.

LAYER palm. SQUARE 1:1, 2048 x 2048. ONLY the king's RIGHT FOREARM in the SAME crimson sleeve as image3 (same sleeve width, same plain cuff edge, same colour), plus his RIGHT HAND OPEN AND PALM UP, EMPTY, in a showman's presenting gesture, as in image4 A1: "look, nothing in my hand, a fair game". The sleeve enters from the LEFT edge area (draw it complete, its open end cut straight, inside the margin); the forearm runs to the right and slightly down; the hand is level, palm facing UP and a little toward the viewer, so the whole inside of the palm is visible. ANATOMY, exactly: one THUMB and FOUR fingers, five digits in total. The thumb sticks out from the base of the palm on the FAR side (the top edge of the hand in this view), clearly separate, pointing up and to the right. The four fingers are long, slim, straight and slightly spread, pointing to the RIGHT, their tips curling up very slightly; index finger nearest the thumb, little finger at the near (bottom) edge. The heavy broad flat lemon #f2c230 ring with two small white bars, the SAME ring as image3, sits on the RING FINGER (the one next to the little finger), just above its base. A few thin dark accent lines for the palm creases and finger joints, as in image3. The hand is at the same scale as image3's hand. NO pebble, NO bag, NO other hand, no torso, no head, no motion lines. Pure #00ff00 background with margin.
```

## Take 2

The first palm (two takes) has the thumb on the far, upper edge. Seen from the front, that is a LEFT hand, so on the king's right arm it reads as twisted. Flipping it top to bottom in code puts the thumb on the near side, but the thumb then hangs down like a hook (stills test, not kept). This take spells out the geometry. Attach the same four images, then the first palm (`pebbles-f4-palm.png`) as image5, marked as the wrong example. Paste the COMMON block above (its first paragraphs, up to the LAYER line), then this LAYER line. Save the result as `pebbles-f4-palm-2.png`.

```text
LAYER palm (take 2). SQUARE 1:1, 2048 x 2048. ONLY the king's RIGHT FOREARM in the SAME crimson sleeve as image3, plus his RIGHT HAND, OPEN AND EMPTY, PALM UP, in a showman's presenting gesture ("look, nothing in my hand, a fair game"). GEOMETRY, exactly: the king faces the viewer; his right arm reaches from his right shoulder across the front of his body toward the right of the image and a little toward the viewer. The sleeve enters from the LEFT, the forearm runs to the right, the hand is level with its palm turned UP and tilted toward the viewer, so we see the whole inside of the palm, slightly from above. Because it is a RIGHT hand turned palm up and pointing right, the THUMB is on the NEAR side: the LOWER edge of the hand in the image. The thumb lies flat and relaxed alongside the palm, pointing to the right and slightly down-forward, its tip at about the middle of the index finger; it must NOT hang down or curl like a hook, and NOT stick up from the upper edge. The four fingers are long, slim, straight and slightly spread, pointing right, tips curling up a little; the INDEX finger is next to the thumb (lowest finger), the LITTLE finger is along the UPPER (far) edge. Wide-angle look: the fingertips slightly larger than the wrist. The heavy broad flat lemon #f2c230 ring with two small white bars, the SAME ring as image3, sits on the RING FINGER: the second finger counting down from the upper edge (next to the little finger), just above its base. Five digits in total. Image5 is a WRONG example: its thumb is on the upper edge, which makes it a left hand; do not copy that. A few thin dark accent lines for palm creases and finger joints, as in image3. NO pebble, NO bag, NO other hand, no torso, no head, no motion lines. Pure #00ff00 background with a 10-12% margin.
```

## Take 3

Owner on take 2 (study `q12`): nobody turns a hand that far; the palm lies flat as if strained. A natural "see, it's empty" gesture turns the hand only partly. Attach the same four images, then take 2 (`pebbles-f4-palm-2.png`) as image5, marked as turned too far. Paste the COMMON block (up to the LAYER line), then this LAYER line. Save the result as `pebbles-f4-palm-3.png`.

```text
LAYER palm (take 3). SQUARE 1:1, 2048 x 2048. ONLY the king's RIGHT FOREARM in the SAME crimson sleeve as image3, plus his RIGHT HAND, OPEN AND EMPTY, in a relaxed, natural showman's gesture toward the courtiers on the right: "see, nothing in my hand". The sleeve enters from the LEFT, the forearm runs to the right and a little toward the viewer. The hand is turned only PARTLY over, about HALFWAY between palm-down and palm-up (40-60 degrees), the way a real wrist turns without effort: we see the inside of the palm at a slant, foreshortened, together with part of the side of the hand; it is NOT flat and NOT turned fully face up. Image5 is turned TOO FAR, strained and flat: do not copy that. The fingers are relaxed and slightly fanned, gently curved, each a little more curled than the one before toward the little finger, as in an easy, elegant open-hand gesture; the thumb is relaxed, slightly apart from the hand, its tip pointing forward and to the right. It must read clearly as a RIGHT hand: correct anatomy, one thumb and four fingers, no twisted wrist. The heavy broad flat lemon #f2c230 ring with two small white bars, the SAME ring as image3, sits on the RING FINGER (next to the little finger), just above its base, and stays visible. A few thin dark accent lines for creases and joints, as in image3. NO pebble, NO bag, NO other hand, no torso, no head, no motion lines. Pure #00ff00 background with a 10-12% margin.
```

## Take 4

Owner on `q13`: mirrored in code, take 3 became a right hand on the king's LEFT side (the sleeve came out to the right of his head), and it did not look like frame 0's hand at all. Take 4 is an edit of frame 0's hand layer itself, so the arm, sleeve, scale and attachment stay those of frame 0 and only the wrist turns. Sent to Codex as one message:

```text
Edit one image layer for the Parables project in the repo /Users/owner/code/outgrow/.claude/worktrees/parables-concept-frames-3ca41e.

Base image to EDIT (not to redraw from scratch): projects/parables/src/claude/public/f0/png/hand.png (its background is transparent; put the result on flat #00ff00). It is the king's RIGHT forearm and hand from frame 0: crimson sleeve entering from the upper left, back of the hand up, fingers hanging down after dropping a pebble, the lemon ring with two white bars.

Change ONLY the wrist and hand pose. Keep everything else as close as possible to the base: the same sleeve, cuff, forearm, its angle and position in the image, the same skin colour, drawing style, line weight, finger shape and proportions, the same ring, the same image size (2048 x 2048), on a flat #00ff00 background.

New pose: the king turns his hand to show it is EMPTY, a relaxed "see, nothing in my hand" gesture. The wrist rotates only about HALFWAY toward palm-up (40-60 degrees), the way a real wrist turns without effort: we now see the inside of the palm at a slant, foreshortened, plus part of the thumb side. Fingers relaxed and slightly fanned, gently curved, pointing down and to the right as in the base. It is still his RIGHT hand on the same arm: as the palm turns toward us, the THUMB comes round on the side nearest the viewer (the lower edge of the hand), relaxed, not hanging like a hook and not sticking up. One thumb, four fingers. The ring stays on the RING FINGER (the finger next to the little finger), just above its base, and stays visible. No pebble, no bag, no other objects, no text.

Reference only (do not copy their hands): projects/parables/references/images/pebbles-shot-01-b1-over-shoulder.png for the scene, projects/parables/references/images/pebbles-sheet-01b-f-editorial.png for the style.

Before saving, check against the base image: same arm and sleeve in the same place; it reads as a RIGHT hand; the palm is half turned, not flat; ring on the ring finger. Save as pebbles-f4-palm-4.png and tell me the full path.
```

## Take 5

Owner on `q14`: the hand is still turned too far open; the ring sits on the index finger. Sent to Codex as one message:

```text
Edit projects/parables/src/claude/public/f4/raw/pebbles-f4-palm-4.png in the repo /Users/owner/code/outgrow/.claude/worktrees/parables-concept-frames-3ca41e. Use projects/parables/src/claude/public/f0/png/hand.png (frame 0, back of the hand up) as the other end of the movement.

Two changes only:
1. Turn the hand LESS: the wrist rotates only about a third of the way from frame 0's pose toward palm-up (about 25-35 degrees), halfway between hand.png and pebbles-f4-palm-4.png. We see mostly the thumb side and the edge of the hand, with just a slanted glimpse into the palm; the palm is NOT spread open toward us. Fingers relaxed, gently curved, pointing down and to the right as in both images. It stays his RIGHT hand on the same arm, thumb on the side nearest the viewer, relaxed.
2. The ring sits on the RING FINGER: the second finger counting from the little finger (the third finger away from the thumb), just above its base; the same lemon ring with two white bars, visible.

Keep everything else as in pebbles-f4-palm-4.png: the same sleeve, cuff, forearm, angle and position in the image, skin colour, drawing style and line weight, size 2048 x 2048, flat #00ff00 background. One thumb, four fingers. Save as pebbles-f4-palm-5.png and tell me the full path.
```

## Take 6

Take 5 (`pebbles-f4-palm-5.png`, an edit of take 4) lost the index finger, left a ghost patch where it was, and turned barely less. Edits on edits pile up damage, so take 6 starts again from frame 0's clean hand, with one change only. Sent to Codex as one message:

```text
Edit one image layer in the repo /Users/owner/code/outgrow/.claude/worktrees/parables-concept-frames-3ca41e.

Base image to EDIT: projects/parables/src/claude/public/f0/png/hand.png (frame 0's hand; transparent background, put the result on flat #00ff00). It is the king's RIGHT forearm and hand: crimson sleeve from the upper left, back of the hand up, fingers hanging down and to the right, the lemon ring with two white bars on the finger next to the little finger.

ONE change only: the wrist turns a little toward palm-up, only about a QUARTER TO A THIRD of the way (20-30 degrees), as if he casually tilts his hand to show it is empty. We now see the back of the hand at an angle, the thumb side and the edge of the hand, with only a narrow slanted glimpse of the palm near the fingers. The palm is NOT open toward us. Fingers relaxed and gently curved, pointing down and to the right as in the base. The thumb, on the side nearest the viewer, becomes visible below the hand, relaxed.

Keep everything else as in the base: the same sleeve, cuff, forearm, its angle and position in the image, skin colour, drawing style and line weight, the ring on the SAME finger as in the base (next to the little finger), size 2048 x 2048.

For comparison only, NOT to edit: projects/parables/src/claude/public/f4/raw/pebbles-f4-palm-4.png is turned TOO FAR open; the new hand sits between the base and that image, much closer to the base.

Before saving, check: one thumb and FOUR fingers, all complete; no ghost shapes, smears or extra patches; it is the same arm and sleeve in the same place as the base; the ring is on the finger next to the little finger. Save as pebbles-f4-palm-6.png and tell me the full path.
```
