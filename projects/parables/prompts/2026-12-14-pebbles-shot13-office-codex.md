---
date: 2026-12-14
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f13a1","f13a","f13b1","f13b"]
---

# Pebbles SHOT 13 — the office, "Show us the one left.", concepts

SHOT 13 opens the era cuts at 9.9 s, right after SHOT 12. Spec: "SHOT 13" in `2026-12-11-pebbles-concept-frames.md`; SHOT 14 repeats its composition in all four eras, so this one fixes the layout. As before, the concept may become the picture itself: no text (the caption is set in code), a frame that fits ours. Sent to Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make 2 concept images for SHOT 13 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it (earthly world).

References, in this order:
1. projects/parables/references/images/pebbles-sheet-02-four-eras-f.png — the OFFICE row is the cast and props: the girl in her orange suit with the long dark braid in front; the king as the boss, tiny head with neat hair (no crown on his head), huge pear-shaped body in a crimson suit, a small yellow crown logo on his dark tie, the heavy ring on his right hand; the two colleagues (one plum, one teal) holding coffee cups; the cream envelope on a dark wood desk.
2. projects/parables/references/images/pebbles-shot-04-a1-medium.png — the drawing manner, the faces, the floating frame and the camera grammar (the girl cropped at the left, the king in the middle, witnesses at the right). Do NOT copy its palace set or caption.
3. projects/parables/src/claude/public/f2/raw/pebbles-f2-office-container.png — the envelope's shape and colours.

Every image: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height (about 370–420 px), its bottom at about 95%; the black area above the frame EMPTY. NO TEXT anywhere: no caption, no letters on the envelope, no signs, no screens with writing. Keep clear margins: no key element touches the canvas edge; keep faces and the envelope out of the right 12% strip and the bottom 22%.

SHOT 13 — the OFFICE: "Show us the one left." A boss's office, flat cream walls and pale olive #b9b98a, a window band or a simple shelf at most; generous empty space. The king as the boss sits or stands behind his dark wood desk, smug but uneasy, eyes on the envelope. The cream envelope lies on the desk, closed flap up, holding the last pebble (nothing visible inside). The girl, in her orange suit, stands and calmly points at the envelope with her arm straight out, index finger extended, the other fingers curled; her face calm, eyes on the king. The two colleagues lean in from the right, curious, coffee cups in hand, cropped by the frame's right edge.
Composition (fixed; it will be repeated in the other eras): the girl at the LEFT THIRD, standing, pointing to the right; the envelope at the CENTRE at about 55% of the height; the king BEHIND it, right of centre; the colleagues at the RIGHT edge, cropped. Her pointing hand and the envelope must not overlap other shapes: a clear gap of wall or desk between her fingertip and the envelope.
  A — eye level, medium-wide, as described: all four figures readable from the waist up, the desk edge across the lower part of the frame.
  B — slightly from above, wide-angle: the desk and the envelope larger in the foreground, the girl's pointing hand big and close at the left, the king's tiny head and big body behind the desk, the colleagues leaning in at the right edge.

Save as projects/parables/references/images/pebbles-shot-13-a-office-eye-level.png and pebbles-shot-13-b-office-from-above.png and tell me the full paths.
```

## Cloud version

For Codex in the cloud (it works from `main`, where the parables files are not yet): the SHARED STYLE pasted in, the three references attached to the task by the owner (`references/images/pebbles-sheet-02-four-eras-f.png`, `references/images/pebbles-shot-04-a1-medium.png`, `src/claude/public/f2/raw/pebbles-f2-office-container.png`), the PNGs pushed to a `codex/shot13-office` branch to be taken by file. Sent as one message:

```text
Make 2 concept images for SHOT 13 of the Parables project (repo m-bayrak/outgrow). The project's references are NOT on main yet: use the 3 images attached to this task and the style below. Do not look for them in the repo.

Attached references, in this order:
1. Sheet "FOUR ERAS" — the OFFICE row is the cast and props: the girl in her orange suit with the long dark braid in front; the king as the boss, tiny head with neat hair (no crown on his head), huge pear-shaped body in a crimson suit, a small yellow crown logo on his dark tie, the heavy ring on his right hand; the two colleagues (one plum, one teal) holding coffee cups; the cream envelope on a dark wood desk.
2. SHOT 4 (palace, the king winks) — the drawing manner, the faces, the floating frame and the camera grammar (the girl cropped at the left, the king in the middle, witnesses at the right). Do NOT copy its palace set or its caption.
3. The envelope on green — its shape and colours.

SHARED STYLE (use for every image; the attached character and style sheets are the reference for every character, costume, prop and colour — keep them exactly)

FORMAT. Vertical 9:16 frame, 1080 x 1920, unless the prompt asks for a sheet. Keep the bottom 22% and a 12% strip on the right edge free of faces, captions and key props (phone interface covers them). The image must read as a picture when scaled down to a phone thumbnail: one clear subject, big simple shapes, strong value contrast.

TWO WORLDS. Every frame is one of two worlds, never a blend.

(1) THE EARTHLY WORLD. A warm, saturated, flat illustrated scene: bold simple shapes, clean edges, one soft shadow tone per colour, no texture noise, no photorealism, no 3D render look, no gradients except a soft glow where stated. Drawing manner: ELONGATED EDITORIAL (the chosen direction F, see the attached sheet): tall, stylised, long-limbed figures with small heads and bold diagonal poses, like a mid-century modern editorial illustration; flat colour laid slightly off-register over the shapes; simple line accents only for the features; generous negative space.
CAMERA: close shots use a WIDE-ANGLE look: what is nearest the lens is strongly enlarged by perspective (a hand reaching for the bag, the king's ringed palm, a pebble), the rest of the scene recedes fast behind it, as if shot with a wide lens close up. Use it for every shot where a hand, the bag or a pebble is in the foreground. The scene sits inside a FLOATING FRAME: an irregular, slightly tilted window (1–3 degrees) with cropped, uneven straight-cut edges, as if cut from paper with a few quick scissor strokes (5–6 clean straight edges; never torn), covering about 80–90% of the canvas. Characters and props are cropped by its edges like a film still; one element may break out over the edge for emphasis. Around the floating frame is pure flat black #000000, with one thin white contour line (#ffffff) following the frame's edge a few pixels outside it.

(2) THE RED DIMENSION (the inner world: her thinking, and also a feeling, a foreboding, a reflection, or a sharp contrast cut against the bright earthly scenes). A flat deep red ground #8a0c13 filling the whole canvas, no gradient, no vignette, no texture, no floating frame. Everything in it is drawn with families of thin, precise, continuous white contour lines (#ffffff, about 2.4 px at 1080 px width), 15–30 parallel lines per form, evenly spaced like a topographic map; smooth, unbroken, never sketchy, no fills, no shading. The one glowing element is THE SOUL: a bright orange point #ff6a00 with a soft halo, short orange sparks flying off it; where it touches lines they flash orange and a ripple bends them (the lines never break). Hands, the bag and paths appear here only as white contour lines. The PEBBLES are the one exception: they look exactly as in the earthly world.

PALETTE (our own; keep it).
- The girl's orange #ff6a00 (the same orange as the soul): always the brightest, most saturated colour in the earthly world.
- The king's crimson #c8102e; his crown flat lemon yellow #f2c230 (flat colour, not metallic, no gold shine).
- Sets: deep teal #0f5b5c, sand #e9c98f, cream #f6ead2, plum #4a1f3d; darkest ink #1a1020 (never pure grey).
- Each era leans on one set colour: palace teal and sand; office cream and pale olive #b9b98a; TV game show plum and bulb yellow; courtroom dark wood #5a3220 and cream.
- THE PEBBLES never change in any era or world: smooth, slightly flattened river pebbles, small (a fingertip in size). Black pebbles matte #111111 with one small white highlight; the white pebble cream-white #f4f1ea with a faint shadow.

CHARACTERS (keep the one trait of each in every era).
- THE GIRL, the hero: a clearly adult young woman (about 25), calm and clever, never scared, never mocked. Orange clothes in every era; a long dark braid over one shoulder, visible in front of her orange clothes. Tall, slim, upright.
- THE KING: a tiny head on a huge sloping pear-shaped body; crimson clothes in every era; an oversized three-pointed lemon-yellow crown in the palace (in other eras a crown motif instead, and then his head is complete: a small rounded skull with neat hair, never cut flat on top where the crown would sit); a heavy ring on his right hand. Comic, smug, a little pompous; not monstrous.
- THE FATHER: very tall and thin, stooped, worried; carries a huge EMPTY purse (a soft cloth pouch with drawstrings, never a basket; or an empty wallet) hanging open.
- WITNESSES: two figures who always watch, muted plum and slate clothes: two courtiers in the palace, two colleagues in the office, a studio audience in the game show, a jury in the courtroom.

TEXT. Only when a prompt gives exact words. Inter Tight ExtraBold (800), tight letter spacing, left-aligned, English, spelled exactly as given, white #ffffff, set on the black ground outside the floating frame (or on the red ground in the red dimension), large, never over a face. One word may be orange #ff6a00 when the prompt says so. No other text, signs, logos, letters or watermarks anywhere.

NEVER: real people, celebrities, existing cartoon characters, brand logos, a copy of any existing artist's or studio's style; blue skies, gold metallic shine, grey fills; cute childlike proportions for the girl; romance or menace between the king and the girl (the threat is a forced marriage; keep it comic and dignified).

Every image: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height (about 370–420 px), its bottom at about 95%; the black area above the frame EMPTY. NO TEXT anywhere: no caption, no letters on the envelope, no signs, no screens with writing. Keep clear margins: no key element touches the canvas edge; keep faces and the envelope out of the right 12% strip and the bottom 22%.

SHOT 13 — the OFFICE: "Show us the one left." A boss's office, flat cream walls and pale olive #b9b98a, a window band or a simple shelf at most; generous empty space. The king as the boss sits or stands behind his dark wood desk, smug but uneasy, eyes on the envelope. The cream envelope lies on the desk, closed flap up, holding the last pebble (nothing visible inside). The girl, in her orange suit, stands and calmly points at the envelope with her arm straight out, index finger extended, the other fingers curled; her face calm, eyes on the king. The two colleagues lean in from the right, curious, coffee cups in hand, cropped by the frame's right edge.
Composition (fixed; it will be repeated in the other eras): the girl at the LEFT THIRD, standing, pointing to the right; the envelope at the CENTRE at about 55% of the height; the king BEHIND it, right of centre; the colleagues at the RIGHT edge, cropped. Her pointing hand and the envelope must not overlap other shapes: a clear gap of wall or desk between her fingertip and the envelope.
  A — eye level, medium-wide, as described: all four figures readable from the waist up, the desk edge across the lower part of the frame.
  B — slightly from above, wide-angle: the desk and the envelope larger in the foreground, the girl's pointing hand big and close at the left, the king's tiny head and big body behind the desk, the colleagues leaning in at the right edge.

Deliver: create the branch codex/shot13-office from main, add ONLY the two PNGs, 1080 x 1920, as
projects/parables/references/images/pebbles-shot-13-a-office-eye-level.png
projects/parables/references/images/pebbles-shot-13-b-office-from-above.png
commit them, push the branch to origin and tell me the branch name. Change no other file.
```
