---
date: 2026-12-11
author: claude
tool: ChatGPT image generation
used_for: ["s3","f4a1","f4a2","f4b"]
---

# The pebbles parable — concept frame prompts

Concept frames for the first parable (script and beats in `BRIEF.md`), written by Claude for the owner to run in ChatGPT. The owner wants many frames and alternatives, and wants to test whether concept frames raise the quality of the coded film (see *Next* in `BRIEF.md`).

How to run them:

1. **Sheet first.** Paste the SHARED STYLE block (under *Prompt*) together with SHEET 1 and get its three style alternatives. Choose one style. Then run SHEET 2 (eras) and SHEET 3 (props and the two worlds) in that style, attaching the chosen SHEET 1 image. Done so far: SHEET 1 and SHEET 1b; the owner chose direction F (study `s1f`), and the SHARED STYLE block now names it.
2. **Every later shot:** attach the chosen sheets as reference images, paste the SHARED STYLE block and one shot. Each shot asks for 2–3 alternatives; ask for them as separate images, one per message if ChatGPT merges them.
3. **Frame or no frame (open question).** The owner is not yet sure the floating frame helps. For SHOT 1, SHOT 2 and SHOT 11, after the alternatives, ask for one more image of the best alternative with this line added: "FULL-BLEED VARIANT: no floating frame and no black border; the scene fills the whole 9:16 canvas edge to edge; any caption sits on a dark ink #1a1020 band across the top 18% of the canvas." Name it `…-fullbleed.png`. Compare the pairs at thumbnail size.
4. Save the results as PNG and send their paths (chat attachments are recompressed). File names: `pebbles-sheet-01-a-<word>.png`, `pebbles-shot-01-b-<word>.png`, and so on.

Shot numbers follow the film's order. *Key* shots carry the story; *insert* shots are the contrast cuts (≤1 s each, their times are suggestions); *match* shots are the same composition in all four eras. Add the study ids to `used_for` once images are chosen.

## Prompt

```text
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
```

## Sheets (run these first)

### SHEET 1 — style and characters (3 style alternatives)

```text
Using the SHARED STYLE above, make a landscape character and style sheet, 3:2, on a flat cream #f6ead2 background, with small neat black section labels. Make it THREE TIMES as three separate images, one per art-style alternative, keeping the characters, palette and proportions identical and changing only the drawing manner:
  A — flat paper-cut: hard-edged flat shapes like cut coloured paper, a single darker shadow shape per colour, no outlines.
  B — bold graphic line: flat colour with a confident dark ink outline #1a1020 of even weight, like a modern editorial illustration.
  C — soft rounded: flat colour with gently rounded, chunky forms and one soft blurred shadow tone, like a modern motion-graphics explainer.
Sections of the sheet, left to right:
1. LINEUP at the same scale against a height line: the girl, the king, the father, two palace witnesses (courtiers). Palace costumes. Front view, full body.
2. TURNAROUNDS of the girl and the king: front, three-quarter, profile, back.
3. EXPRESSIONS, heads only. The girl: focused, noticing (eyes narrowed, sideways glance), quiet half-smile, innocent "oops". The king: smug, winking at the viewer, frozen mid-wink, mouth open about to deny, swallowing the words, crown slid down over his eyes. The father: sweating, hopeful, relieved.
4. HANDS: the king's hand with the heavy ring, palm up, two black pebbles on it; the girl's hand: reaching into a bag, closed fingers, open fingers letting a pebble fall.
5. PALETTE SWATCHES with their hex codes: #ff6a00, #c8102e, #f2c230, #0f5b5c, #e9c98f, #f6ead2, #4a1f3d, #1a1020, #8a0c13, #111111, #f4f1ea.
6. THUMBNAIL TEST: the three main characters as tiny silhouettes (as on a phone feed), each still recognisable from its one trait: the braid and orange, the pear body and crown, the tall thin figure with the empty purse.
```

### SHEET 1b — four genuinely different directions

Added after the first run of SHEET 1 (`references/images/pebbles-sheet-01-*.png`): Codex drew A first and used it as the reference for B and C, so the three came out as one design in three finishes. The owner asked for alternatives that really differ. Run each direction **in a new chat, with no reference image attached** (not the earlier sheets), with the SHARED STYLE block; ignore its line about attached sheets.

```text
Using the SHARED STYLE above, but WITHOUT any reference image (ignore the line about attached sheets; design the characters from scratch), make a landscape character and style sheet, 3:2, on flat cream #f6ead2, small neat black section labels. Make FOUR separate images, one per DIRECTION below. Each direction is a different design, not a different finish of the same design: change the shape language, the proportions, the faces, how colour is applied and how the characters are built. Keep only what must stay: the palette and hex codes, the girl's orange and long braid, the king's crimson, pear body and oversized three-pointed crown, the father's height and huge EMPTY purse, the black and white pebbles. Do not reuse a medieval storybook look in all four.

  D — GEOMETRIC PRIMITIVES: every character built from a few pure shapes like a modern poster: the king a large crimson pear or egg with a tiny circle head and a giant three-triangle crown; the girl a tall orange triangle or trapezoid with a circle head and the braid as a long chain of small dark circles over her shoulder; the father a very tall thin rectangle, a tiny head, and the purse a huge open half-circle. Faces: two dots and two short eyebrow strokes. Hard edges, no shading at all.
  E — SHADOW-PUPPET THEATRE: characters as flat solid silhouettes, as in a folk shadow-puppet play, with jointed limbs and visible pivot dots at the joints, very few interior cut-out details (an eye hole, a pattern of holes in the cloak, the crown points); coloured like translucent coloured screens lit from behind, a warm glow at the edges. The silhouette must carry everything: profile views dominate.
  F — ELONGATED EDITORIAL: tall, stylised, long-limbed figures with small heads, bold diagonal poses, like a mid-century modern editorial illustration: limited flat colour laid slightly off-register over shapes, simple line accents only for the features, lots of negative space. The king is still pear-shaped, but exaggerated: a tiny head on a huge sloping body.
  G — BIG HEADS AND HANDS, FOR CLOSE-UPS: a design made for close shots on a phone: large heads (about one third of the body), very large expressive hands, chunky simple bodies; big readable eye shapes with clear pupils and strong eyebrows; the king's ring the size of his eye; the girl's braid thick and bright against her orange. Still clearly adult, not babyish.

Sections of each sheet, left to right:
1. LINEUP at the same scale against a height line: the girl, the king, the father, two palace witnesses. Front or the direction's natural view, full body.
2. THE GIRL AND THE KING in three-quarter view and in profile.
3. EXPRESSIONS, heads only, each clearly different from the others: the girl noticing (sideways glance), the girl's quiet half-smile; the king winking at the viewer (one eye shut, big grin), the king FROZEN mid-wink (one eye shut, mouth a flat stuck line, sweat drop), the king swallowing his words (cheeks puffed, gulp), the crown slipped over his eyes; the father sweating.
4. PROPS: the king's palm with the heavy ring and two black pebbles; the plum velvet drawstring bag; the father's huge EMPTY purse, open, upside down, nothing in it (a purse, not a basket); the black and white pebbles.
5. FRAME 0 TEST: one small vertical 9:16 panel in this direction: the king's ringed palm dropping the second black pebble into the bag, the girl's eyes following it, inside an irregular cut-paper floating frame on black, the caption on the black above it: BOTH BLACK. HOW DOES SHE WIN?
6. THUMBNAIL TEST: the frame 0 panel repeated very small, as on a phone feed, plus the three main characters as tiny silhouettes.
The girl's long braid must be visible in front view (over her shoulder, contrasting with her dress).
```

### SHEET 2 — the four eras (in direction F)

The owner chose direction F (`references/images/pebbles-sheet-01b-f-editorial.png`); attach it. E (shadow puppets) is kept in reserve for a later parable. First run: `references/images/pebbles-sheet-02-four-eras-f.png` (study `s2`), approved by the owner with one fix: without the crown the king's head looked cut off at the top. The prompt below now asks for a complete head; for a re-run, attach `s2` too and ask to change only the king's head in the office, game show and courtroom rows.

```text
Using the SHARED STYLE above and the attached direction F sheet (keep its drawing manner, faces and proportions exactly; the girl's braid visible in front of her clothes; the father's purse a soft cloth pouch, never a basket), make a landscape sheet, 3:2, on flat cream #f6ead2, a grid of 4 rows (eras) by 5 columns, each row labelled at the left in small black text: PALACE, OFFICE, GAME SHOW, COURTROOM.
Columns: the girl, the king, the father, the witnesses, and THE CONTAINER the pebbles go into.
- PALACE: girl in a simple orange dress; king in a crimson cloak with the big crown; father in a patched tunic with a huge empty purse; two courtiers; a small dark velvet drawstring bag.
- OFFICE: girl in an orange suit; king as the boss in a crimson suit, a crown logo on his tie, a tiny crown pin, no crown on his head and his head complete (rounded skull, neat hair, not cut flat on top); father as a clerk holding an empty open wallet; two colleagues with coffee cups; a plain cream paper envelope on a desk.
- GAME SHOW: girl as a contestant in an orange jumpsuit with a round badge; king as the host in a crimson tuxedo, microphone with a crown-shaped head; father in the front row of the audience holding an empty purse; a studio audience of simple plum and slate figures; a small transparent lottery drum on a stand.
- COURTROOM: girl in an orange coat at the bench; king as the plaintiff in a crimson robe, a crown embroidered on his chest; father as the defendant, empty purse in his lap; a jury of simple figures in two rows; a clear plastic evidence bag with a seal strip.
Below the grid, one row: the three pebbles (two black, one white) at real size next to each container, identical in every era.
The same character must be instantly recognisable across its column: only the surface changes.
```

### SHEET 3 — props and the two worlds

```text
Using the SHARED STYLE above and the attached sheets, make a landscape sheet, 3:2, split into two halves.
LEFT HALF, the earthly world: one palace scene (the girl, the king and the bag; no text) shown inside the FLOATING FRAME on pure black: irregular, slightly tilted, cropped straight-cut edges, the king's crown breaking out over the top edge, a thin white contour line outside the frame's edge. Under it, three small variants of the frame edge: A clean scissor cuts with 5–6 straight edges; B torn-paper edge; C a frame made of two overlapping cut cards. Small black labels A, B, C.
RIGHT HALF, the red dimension: the flat deep red ground #8a0c13; the bag drawn only as a closed family of about 20 white contour lines, like a topographic island; inside it two solid black pebbles as dark points; the girl's hand outline in white contour lines reaching toward it, the orange soul glowing at her fingertip, a few orange sparks, the lines near it flashing orange and rippling.
Between the halves, a thin vertical white line. No other text.
```

## Shots

### SHOT 1 — 0.0 s, frame 0, the hook (key; the thumbnail)

```text
Using the SHARED STYLE above and the attached sheets: the earthly world, the palace, inside the floating frame. This is the thumbnail of the film: it must read on a phone at a glance. Who is in trouble and why: the girl sees that the king has put TWO black pebbles in the bag.
Action already under way: the king's huge hand with the heavy ring, palm tilted, has just let go of two black pebbles; the second black pebble is in the air directly above the open mouth of the small velvet bag, falling straight into it (never beside it or past it), a short vertical motion trail behind it; the first is already visible inside the bag. The girl's eyes follow the falling pebble: a sharp sideways glance, eyebrows set, she has noticed. The girl's orange is the brightest thing in the frame.
On the black ground above the floating frame, at about 6–18% of the height, left-aligned, huge, two lines and no other text:
BOTH BLACK.
HOW DOES SHE WIN?
Make 3 separate images:
  A — CLOSE THREE-PART: the king's hand and ring large in the upper right, cropped by the frame edge; the bag in the centre at about 50% of the height; the girl's face and shoulder large in the lower left at about 55–75%, her eyes on the pebble. The king's smug face only partly visible, cropped at the top.
  B — LOW ANGLE OVER HER SHOULDER: we look past the girl's orange shoulder and braid (foreground, left, cropped) up at the king's pear body and crown looming (background, cropped); between them, sharp and large at the centre, his palm with the falling black pebble and the bag.
  C — EXTREME CLOSE-UP: the frame filled by the king's palm, the ring, the two black pebbles and the bag mouth, very large; the girl's face reflected small in the polished ring's stone, eyes narrowed. Bold and graphic.
```

### SHOT 2 — 1.0–1.8 s, the burst of eras (match; second hook)

```text
Using the SHARED STYLE above and the attached sheets (especially SHEET 2): the same gesture in four eras, as four shots of a fast match-cut burst. Make one image: a 2 x 2 grid of four vertical 9:16 panels, each in its own floating frame on black, with the IDENTICAL camera angle, scale and composition, so that cutting between them reads as one continuous gesture changing its surface. In every panel the same two black pebbles (identical) drop from a crimson-sleeved hand with the heavy ring into a container at the centre, at the same height in the panel:
  top left PALACE — the velvet bag; top right OFFICE — a cream envelope on a desk, the hand in a crimson suit cuff; bottom left GAME SHOW — the small transparent lottery drum, the hand in a crimson tuxedo cuff; bottom right COURTROOM — a clear evidence bag with a seal strip, the hand in a crimson robe sleeve.
No text, no people other than the hand.
Make 3 separate grid images, one per composition:
  A — SIDE VIEW: the hand enters from the upper right, the container sits at the centre, the pebbles mid-fall between them.
  B — TOP-DOWN: looking straight down into the open container, the two black pebbles falling toward the viewer's eye, the hand at the top edge.
  C — MACRO: the two pebbles large in mid-air filling the centre, only the rim of the container at the bottom and the ring at the top, cropped.
  D — STACK OF CARDS: one vertical 9:16 image instead of a grid: the four eras as four floating-frame cards dropped one on top of another on the black ground, each slightly rotated and offset, the newest (courtroom) on top and complete, the edges of the palace, office and game-show cards showing beneath it; the same gesture and composition on every card, so the edges that show line up.
```

### SHOT 3 — 1.8–2.3 s, red dimension: the bag as a closed contour (key; contrast cut)

Rewritten on 2026-12-13 after the era burst was built: it is a 0.5 s cut from the last era card (the courtroom: two black pebbles inside the evidence bag, near the middle of the screen, a little below centre) into the red dimension, then back to the palace. The right half of SHEET 3 is the main reference. Attach SHEET 3 (`pebbles-sheet-03-two-worlds-f.png`) and the coded era-burst sheet (`pebbles-shot02-burst-coded-sheet.jpg`, its last frames show where the pebbles are at the cut).

```text
Using the SHARED STYLE above and the attached sheets: the red dimension, as on the right half of SHEET 3. A vertical 9:16 image, full-bleed, no floating frame, no black border. The flat deep red ground #8a0c13 fills the whole canvas. The palace's velvet drawstring bag drawn ONLY as a closed family of about 20 thin, evenly spaced, unbroken white #ffffff contour lines, like a topographic island, with its gathered neck, the drawstring and two tassels also in white lines; no fills, no shading. Inside it the same two solid black pebbles as in the earthly world (flattened ovals, matte #111111, one small white highlight each), side by side, at the centre of the canvas a little below the middle (about 55–65% of the height), large enough to read on a phone. The bag fills the middle of the frame, about 25–80% of the height; keep the bottom 20% free of key elements. The orange soul #ff6a00, a bright point with a soft halo and short sparks, strikes the bag at its mouth from outside: where it touches, the nearest lines flash orange and a ripple runs through the contour lines inward toward the pebbles; the lines bend but never break. No hand, no people, no text.
Make 3 separate images:
  A — CUT ON THE PEBBLES: the bag seen from the side as on SHEET 3, the pebbles at exactly the spot described above; the soul hits the top of the mouth, the ripple runs down through the lines toward the pebbles.
  B — FROM ABOVE: looking down into the open bag: the mouth as a tight topographic island of closed rings around the two pebbles at its centre, the drawstring a knot of tight lines at one side; the soul presses on the outermost ring at the left.
  C — CLOSE: so near that only the lower part of the bag shows: the curved contour lines fill the frame and wrap around the two pebbles, large; the soul enters from the top edge, its ripple bending the lines above the pebbles.
```

### SHOT 4 — 2.3–4.0 s, the rules and the wink (key; comic)

```text
Using the SHARED STYLE above and the attached sheets: the earthly world, the palace, in the floating frame. The king holds the bag up before the two courtiers, presenting the "fair game"; he turns and WINKS at the viewer — and in the same instant notices that the girl is looking straight at his palm. He freezes mid-wink, one eye shut, smile stuck, a single bead of sweat. The bag droops in his hand as if sighing.
On the black ground above the frame, left-aligned, large, two lines, exactly:
WHITE: DEBT FORGIVEN.
BLACK: MARRY THE KING.
all in white; no other text.
Make 2 separate images:
  A — medium shot: the king centre, facing us, the girl at the left edge, cropped, her gaze on his palm drawn as a tiny white dotted line.
  B — close-up of the king's face filling the frame in the frozen wink, the girl tiny and sharp in the background between his crown points.
```

### SHOT 5 — 3.5 s, X-ray of the bag (insert)

```text
Using the SHARED STYLE above and the attached sheets: a cross-section of the velvet bag as if X-rayed, drawn as a scientific diagram: the bag's cloth in a cutaway, its folds as clean lines, a thin white dimension line and a small white label tag. Inside, unmistakably, the two black pebbles, identical. Above the bag, the king's ringed fingers closing the drawstring. Inside the earthly floating frame, but the bag area in a deep plum #4a1f3d diagnostic tint with fine cream lines.
Text, small white on the black ground at the top left, exactly: 2 × BLACK
Make 2 separate images:
  A — front cutaway, the pebbles stacked one above the other.
  B — top-down cutaway, a circular reticle around the two pebbles.
```

### SHOT 6 — 4.4 s, the king's view of her (insert)

```text
Using the SHARED STYLE above and the attached sheets: the king's point of view, a wide-angle fisheye: the girl in the centre, small and calm, the room bending around her; at the edges of the image, cropped and huge, the king's own crimson belly, his ringed hand and the brim of his crown. Her eyes look straight into the lens. In the earthly floating frame; the frame itself slightly round like a lens. No text.
Make 2 separate images:
  A — she stands, hands folded, half-smile.
  B — her hand is already moving toward the bag, which hangs huge in the foreground.
```

### SHOT 7 — 5.0 s, her view of him (insert)

```text
Using the SHARED STYLE above and the attached sheets: the girl's point of view, sharp and level: a symmetrical front portrait of the king like a plate in a scientific atlas, with small cream annotation lines pointing at the details she notices: his closed fist, the bag, a pebble-shaped bulge, the sweat bead. Her own orange sleeve and braid enter from the lower left edge. In the earthly floating frame. No text except, if needed, tiny unreadable tick marks on the annotation lines.
Make 2 separate images:
  A — full figure, perfectly centred, plain teal background.
  B — close: his hands and the bag only, centred, with the annotations.
```

### SHOT 8 — 5.3 s, "Refuse: Dad's jailed." (key)

```text
Using the SHARED STYLE above and the attached sheets: the palace, in the floating frame. Two guards in plain crimson-and-cream uniforms with long spears cross them in front of the tall thin father, who holds his huge empty purse open, sweating. In the foreground, cropped, the girl's orange hand is already reaching for the bag: she does not hesitate.
On the black ground above the frame, left-aligned, large, exactly: REFUSE: DAD'S JAILED.
Make 2 separate images:
  A — the father centre, guards' spears forming an X over him, the girl's hand entering from the lower left.
  B — the girl's hand and the bag large in the foreground, sharp; the father and the guards small behind, soft.
```

### SHOT 9 — 6.0–7.2 s, red dimension: the lines of attention (key)

```text
Using the SHARED STYLE above and the attached sheets: the red dimension, her thinking, the moment before the turn. Make 3 separate images, each a different visual idea:
  A — THREE ROADS: from the bottom of the frame three roads drawn as bands of parallel white contour lines; the left one (refuse) ends in a closed contour like a cell, the right one (accuse him) ends in the same closed contour; the middle one leads into the bag's contour and out through its bottom onto a wide field of countless pebbles. The orange soul travels up the middle road, its lines flashing orange.
  B — THE FRAME OF ATTENTION: the girl's hand as an outline of white contour lines entering the bag's closed contour; the soul at her fingertip; a stream of thin white lines slides from her fingers along an arc down to a field of countless small pebbles at the bottom of the frame, every pebble a tiny closed contour except the two solid black pebbles.
  C — TWO PLACES IN THE BAG: the promised layout of the bag as two neighbouring circles (one marked by a black pebble, one empty white outline for the white pebble); the soul hovers over the empty white outline, which glows faintly orange: the answer will come from the empty place.
No text.
```

### SHOT 10 — 7.3 s, pebble macro (insert)

```text
Using the SHARED STYLE above and the attached sheets: an extreme macro of ONE black pebble held between the girl's closed fingertips, filling most of the frame: matte black, one small white highlight, the warm orange of her sleeve glowing at the edge; the fingertips just starting to open. In the floating frame. No text.
Make 2 separate images:
  A — side view, the pebble at the centre, a thin crack of light between the opening fingers.
  B — from below, the pebble huge against a dark teal ceiling, the path of pebbles reflected faintly in it.
```

### SHOT 11 — 7.5 s, the turn: she drops it (key)

```text
Using the SHARED STYLE above and the attached sheets: THE TURN. One continuous, deliberate movement from the bag, through closed fingers, to the path: the girl lets the black pebble fall onto a palace path covered with countless pebbles (mixed grey-brown, cream and dark), where it will be lost. She is calm, eyes on the king, not on the pebble. The tiny pebble lands with a meteor-sized impact: a comic shockwave ring in the path, a little burst of dust, neighbouring pebbles jumping.
On the black ground above the frame, left-aligned, large, exactly: SHE DROPPED HERS.  — the word DROPPED in orange #ff6a00, the rest white.
Make 3 separate images:
  A — GROUND LEVEL: the camera on the path, the falling pebble large and close above the impact, the girl's figure tall behind it, her open hand at the top.
  B — SIDE VIEW, ONE MOTION: a single sweeping motion trail from the bag (upper left) through her closed fingers to the impact point (lower right), the whole gesture visible in one frame, the king at the right edge, eyes wide.
  C — TOP-DOWN: from directly above, the path of countless pebbles fills the frame, the impact shockwave rings at the centre, the girl's orange shoulder and hand at the top edge.
```

### SHOT 12 — 8.2 s, top-down plan with the fall path (insert)

```text
Using the SHARED STYLE above and the attached sheets: a top-down plan of the palace yard, like a map: the path of countless pebbles as a textured band, the girl (orange) and the king (crimson, crown) seen from above as simple shapes, the two courtiers at the side. A thin white dotted line traces the pebble's fall path from her hand to its landing place, ending in a small white target reticle with a question mark: it is gone among the others. In the floating frame. No text.
Make 2 separate images:
  A — square-on map, clean and graphic, the dotted path short and precise.
  B — the reticle zoomed in: a circular magnifier over the landing point shows dozens of pebbles and no way to tell which one.
```

### SHOT 13 — 9.1 s, office: "Show us the one left." (match, key)

```text
Using the SHARED STYLE above and the attached sheets: the OFFICE era, in the floating frame. The girl, in her orange suit, calmly points at the cream envelope on the boss's desk; the king as the boss, crimson suit, crown logo on his tie, behind the desk; the two colleagues lean in, curious, coffee cups in hand. Composition (keep it fixed, it will be repeated in other eras): the girl at the left third standing, pointing; the container at the centre at about 55% of the height; the king behind it at the right; the witnesses at the right edge, cropped.
On the black ground above the frame, left-aligned, large, exactly: "SHOW US THE ONE LEFT."
Make 2 separate images:
  A — eye-level medium-wide, as described.
  B — slightly from above, the desk and envelope larger in the foreground.
```

### SHOT 14 — the reveal composition across four eras (match)

```text
Using the SHARED STYLE above and the attached sheets (especially SHEET 2): one image, a 2 x 2 grid of four vertical 9:16 panels, each in its own floating frame on black, with the IDENTICAL composition of SHOT 13 (the girl at the left third pointing, the container at the centre at about 55% of the height, the king behind it at the right, the witnesses at the right edge), so that cutting between eras reads as one continuous scene:
  PALACE — the velvet bag on a small table, two courtiers; OFFICE — the envelope on the desk, two colleagues; GAME SHOW — the lottery drum on its stand under bulbs, the studio audience; COURTROOM — the evidence bag on the bench, the jury.
In every panel the king's hand reaches out reluctantly to take the last pebble out. No text.
Make 2 separate grid images:
  A — eye-level medium-wide.
  B — closer: only the girl's pointing hand, the container and the king's face.
```

### SHOT 15 — 11.2 s, game show: "Black." and the swallowed denial (key; comic)

```text
Using the SHARED STYLE above and the attached sheets: the GAME SHOW era, in the floating frame. The small transparent lottery drum has just given up one BLACK pebble, which sits on the host's crimson-gloved palm under a spotlight. The king as the host, crimson tuxedo, crown-shaped microphone: his mouth is open to protest; his eyes slide toward the studio audience, who are all watching; he closes his mouth and swallows the words (a visible gulp). The girl in her orange jumpsuit stands calmly at her podium.
On the black ground above the frame, left-aligned, huge, exactly: BLACK.
Make 3 separate images:
  A — the pebble on his palm large in the foreground, the king's frozen face behind it, the audience as a row of eyes.
  B — wide stage: spotlight cone, the drum, the king, the girl at her podium, the audience in silhouette.
  C — close-up of the king's face mid-gulp, a bead of sweat, the black pebble reflected in his eyes.
```

### SHOT 16 — 12.4–14.6 s, red dimension: one of each (key)

```text
Using the SHARED STYLE above and the attached sheets: the red dimension, the logic of the ending. The promised pair as two neighbouring closed contour islands: in the left one, the one black pebble that was left (solid black, exactly as in the earthly world); the right one is empty, and its outline is just turning into a bright white outline of a pebble — the missing one must have been white. The orange soul strikes the right outline: sparks, the lines flash orange and ripple.
On the red ground, left-aligned, large, white, exactly two lines:
HE PROMISED ONE OF EACH.
SO HERS WAS WHITE.
— the word WHITE in orange #ff6a00.
Make 2 separate images:
  A — the two islands side by side at the centre, text above.
  B — a scale: a balance beam of white contour lines, the black pebble on one pan, the white outline on the other, balanced, the soul at the pivot; text above.
```

### SHOT 17 — 16.6 s, courtroom: he sinks into his collar (key; comic)

```text
Using the SHARED STYLE above and the attached sheets: the COURTROOM era, in the floating frame. The jury, in two rows, all turn their heads to look at the king, the plaintiff in a crimson robe; the girl in her orange coat stands calmly at the bench; the father, the defendant, peeks out from behind his empty purse. The king, with no crown on his head (a crown embroidered on his chest), slowly sinks down into his high crimson robe like a turtle into its shell, until the collar covers his face up to the eyes; only his complete small head's eyes and neat hair show above it, darting toward the jury, as if he wants to disappear.
On the black ground above the frame, left-aligned, large, exactly two lines:
UNLESS HIS MAJESTY
FANCIED CONFESSING.
Make 2 separate images:
  A — the jury in the foreground from behind, all heads turned toward the king in the middle distance.
  B — close-up of the king sunk into his collar up to the eyes, the embroidered crown on his chest large in the foreground (wide-angle), the jury's eyes small behind him.
```

### SHOT 18 — 19.8 s, palace: debt forgiven, wedding cancelled (key)

```text
Using the SHARED STYLE above and the attached sheets: back in the PALACE, in the floating frame. The debt note is torn in two, its halves flying; the father, relieved, holds his empty purse up like a flag; the heavy ring rolls back across the floor toward the king, who sulks; the girl walks away out of the frame's edge, braid swinging, half-smile. The courtiers clap.
On the black ground above the frame, left-aligned, large, exactly two lines:
DEBT FORGIVEN.
WEDDING CANCELLED.
Make 2 separate images:
  A — wide, all four elements in one frame.
  B — close on the torn note in the foreground, the girl leaving in the background, sharp.
```

### SHOT 19 — 22–25 s, final words (key)

```text
Using the SHARED STYLE above and the attached sheets: the final words of the film, held for about 2.5 s.
Exactly two lines of huge text, left-aligned, Inter Tight ExtraBold:
line 1: He fixed the game.
line 2: She changed the question.
— the word "changed" in orange #ff6a00, everything else white.
Make 3 separate images:
  A — on pure black: the text at about 40–65% of the height; above it, small, the last black pebble on the path, a tiny white outline of a pebble beside it.
  B — on the red dimension ground #8a0c13: the text at about 45–70%; above it, the orange soul resting like a full stop after a curved white line that ends at the word "changed".
  C — on pure black: the text over the floating frame's edge, the girl's orange braid and shoulder cropped at the frame's right edge, walking away.
```

### SHOT 20 — end, the loop (key)

```text
Using the SHARED STYLE above and the attached sheets: the last frame before the film loops back to frame 0. The PALACE, in the floating frame. The king's ringed hand picks up two black pebbles from a dish again, as if starting the next game; composition, scale and the position of the hand, ring, pebbles and bag match SHOT 1 (the chosen alternative), so that cutting back to the start reads as one continuous image. The girl is not yet in the frame, or only her orange shoulder at the edge. No text.
Make 2 separate images:
  A — matching SHOT 1 alternative A.
  B — matching SHOT 1 alternative B.
```

## Storyboard (optional, one image)

```text
Using the SHARED STYLE above and the attached sheets, make one vertical storyboard sheet: a grid of 20 small vertical 9:16 panels in reading order (5 columns, 4 rows), thin white frames, the panel number and time in small white text under each, on pure black. Earthly panels show the floating frame; red-dimension panels fill with flat deep red #8a0c13 and white contour lines. Panels in order:
1 (0 s) the king's ringed palm drops the second black pebble into the bag, the girl's eyes follow it, caption "BOTH BLACK. HOW DOES SHE WIN?";
2 (1.0 s) the same drop gesture in four eras: bag, envelope, lottery drum, evidence bag;
3 (1.8 s) red: the bag as a closed contour with two black pebbles, the soul at its edge;
4 (2.3 s) the king winks at us and freezes, the girl watching his palm;
5 (3.5 s) X-ray of the bag: two black pebbles;
6 (4.4 s) the king's fisheye view of her;
7 (5.0 s) her atlas-like view of him;
8 (5.3 s) guards cross spears before the father, her hand already reaching;
9 (6.2 s) red: the lines of attention from her fingers to the path, led by the soul;
10 (7.3 s) macro: the pebble between her fingertips;
11 (7.5 s) the turn: the pebble hits the path with a meteor-sized boom, "SHE DROPPED HERS.";
12 (8.2 s) top-down plan, dotted fall path, reticle;
13 (9.1 s) office: she points at the envelope, colleagues lean in;
14 (10 s) the same composition in the palace, game show and courtroom;
15 (11.2 s) game show: a black pebble, the host swallows his words, "BLACK.";
16 (12.4 s) red: one black, one white outline, "SO HERS WAS WHITE.";
17 (16.6 s) courtroom: the jury stares, the king sinks into his collar up to the eyes;
18 (19.8 s) palace: the debt note torn, the ring rolls back;
19 (22 s) "He fixed the game. / She changed the question." with "changed" orange;
20 (25 s) the king's hand picks up two black pebbles, as in panel 1.
Make the red-dimension panels (3, 9, 16) and the inserts (5, 6, 7, 10, 12) visibly different from the bright earthly story panels, so the alternation reads at a glance.
```
