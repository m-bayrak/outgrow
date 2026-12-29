---
date: 2026-12-21
author: claude
tool: Codex image generation (built-in image_gen, run by the owner)
used_for: ["l1", "c1", "d4", "h1", "h2"]
---

# The pot above the fire — batch 2, shots 5, 6 and 8 (7.0–13.3 s)

The second batch of script 4 (`ideas/2026-12-21-pot-script-v4.md`): the lamp up close, the court's nod, the dinner and the climb up the rope. Shot 7, the turn, is drawn in code (`src/claude/src/pot/Turn.tsx`). One image per shot (the owner's rule from 2026-12-21); a fix or another angle is asked for per image afterwards. The floating frame is drawn into the pictures, as in batch 1 (the owner chose the framed look). Sent to a fresh Codex chat as one message, with the repo path written out (shown here as `<repo>`).

## Prompt

```text
Make 4 images for "The pot above the fire" in the repo <repo>: ONE image per shot, no variants. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it: the EARTHLY WORLD, inside the floating frame.

References, in this order. Where they disagree, the earlier one wins:
1. projects/parables/references/images/pot-poses-sheet-clean.png: the poses of the king (seated with napkin and spoon), the girl (lifting the lid, on the ladder) and the tiny fire under the hanging pot.
2. projects/parables/references/images/pebbles-model-sheet-palace-3.png: the cast canon: faces, clothes, colours, heights (the girl a head taller than the king without his crown), the two courtiers.
3. projects/parables/references/images/pot-props-sheet-clean-b.png: the pot, its rope, the lid, the table, the lamp on its post, the palace cat.
4. projects/parables/references/images/pot-shot-04-plate.png and pebbles-shot-01-b1-over-shoulder.png: the night lake, and the palace manner (dark teal wall #0f5b5c, cream columns and arches, sand floor).

The story of these seconds (the narrator): "So the lamp kept him warm. His daughter invited the king to dinner." A very serious comedy: nobody jokes on screen.

EVERY IMAGE: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height and its bottom at about 95%; the black area above the frame EMPTY (captions go there in code). NO TEXT anywhere, no letters or numbers. Keep faces and key props out of the right 12% strip and the bottom 22%. Big simple shapes that read at phone-thumbnail size. No motion lines, no snow, no steam.

SHOT 5 — THE LAMP (7.0–8.8 s). Close on the lamp on its post on the far shore at night: a small iron lantern with a warm flame, a long ICICLE hanging from its handle, frost on the glass. Next to it the palace cat sits upright and holds its front paws up to the lamp, warming them, eyes half closed. The frozen lake and the low reeds behind, a few cream stars. The lamp in the upper middle of the frame; leave calm sky above and to the left of it (a seal is stamped there in code).
Save as pot-shot-05-lamp.png.

SHOT 6 — THE COURT NODS (8.8–9.4 s). Inside the palace at night, low camera near the floor. In front, large and close, the girl in her orange dress stands still and straight, seen from slightly below, calm, hands at her sides, one braid. Behind her, smaller, the seated king on his chair, and around him the two courtiers bowing their heads deeply towards him, in agreement. Teal wall, cream columns, warm candle light.
Save as pot-shot-06-nod.png.

SHOT 8A — THE DINNER (11.0–12.2 s). The palace dining room. The king sits at a small round table with a crimson cloth, a big white napkin tucked under his chin, a spoon held upright in his fist, eager and smug. The girl beside the table solemnly lifts a silver dome lid off his plate: the plate is EMPTY and shining white. Her face calm, no smile. The ring on the RING FINGER of the king's RIGHT hand.
Save as pot-shot-08a-dinner.png.

SHOT 8B — THE ROPE (12.2–13.3 s). A very tall palace room seen straight on, a single vertical composition for a camera that climbs: at the very bottom of the frame a TINY fire of a few sticks on the floor, its warm glow small; from it a very long thin rope goes straight UP the whole height of the frame to the clay pot (with its teal band) hanging just under the ceiling at the very top. Between them a long empty run of teal wall with a few cream columns, to show the absurd distance. Nobody in the picture.
Save as pot-shot-08b-rope.png.

Check before you save: the pot, lid, table, lamp and cat look as on the props sheet; the king's ring on the ring finger of his right hand; every hand has five fingers; the plate in 8A is empty; no text anywhere.

Save all four in projects/parables/references/images/ and tell me the full paths.
```

## Retake of shot 5

Shots 6, 8A and 8B were taken as they came. Shot 5 put the lamp on the palace shore (canopy, columns, steps), while shot 4 shows it across the lake on the far shore. Sent to Codex as one message:

```text
Redo one image of "The pot above the fire" in the repo <repo>: projects/parables/references/images/pot-shot-05-lamp.png. Keep its manner, the floating frame, the lantern, the snow on its roof, the flame and the grey cat warming its paws exactly as they are. Change only the place: the lamp stands on the FAR shore of the frozen lake, as in pot-shot-04-plate.png (the tiny lamp and cat on the horizon there): a low snowy bank with dark reeds, the frozen lake with flat ice floes in front, the night sky with a few cream stars. NO palace: no canopy, no columns, no steps, no arches. The icicle hangs from the lantern's handle and reads as ICE: white-blue, tapering to a sharp point, with a drip at the tip, not a glass rod. No text.

Save as projects/parables/references/images/pot-shot-05-lamp-2.png and tell me the full path. Do not overwrite the original.
```

## Retake of shot 8B

In the draft the pot and the fire of 8B sit against its own drawn frame: scaled out of ours, the fire is cut at the bottom and the pot touches the top. Remade full bleed, with both well inside the area our frame shows. Sent to Codex as one message:

```text
Redo one image of "The pot above the fire" in the repo <repo>: projects/parables/references/images/pot-shot-08b-rope.png. Keep its manner, colours, the cream columns and arches, the teal wall, the clay pot with its teal band and the tiny fire exactly as they are drawn. Change:
- FULL BLEED: no floating frame, no white line, no black border; the picture fills the whole 1080 x 1920 canvas.
- The pot hangs on a long thin rope from the ceiling, its bottom at about 24% of the height (about 460 px from the top). The tiny fire of a few sticks sits on the floor at about 88% of the height (about 1690 px), directly under the pot, its small warm glow on the floor. Both well inside the canvas, nothing cropped.
- Between them a long empty run of teal wall: the absurd distance is the picture.
Nobody in the picture. No text.

Save as projects/parables/references/images/pot-shot-08b-rope-2.png and tell me the full path. Do not overwrite the original.
```
