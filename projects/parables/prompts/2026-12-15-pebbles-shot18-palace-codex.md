---
date: 2026-12-15
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f18a1", "f18a2", "f18b1", "f18b2", "f18c1", "f18c2"]
---

# Pebbles SHOT 18 — the palace, "Debt forgiven. Wedding cancelled.", concepts

SHOT 18 follows the courtroom at 19.0 s (about 3 s), before the final words. Spec: "SHOT 18" in `2026-12-11-pebbles-concept-frames.md`. That spec put four gags into one frame; here they are split by the two lines of the caption: A carries "Debt forgiven." (the torn note, the father), B "Wedding cancelled." (the ring, the sulking king, the girl leaving). C keeps the wide version of the spec to compare. The cast comes from the clean palace model sheet (study `s4b`), the first shot made from it. The flying and rolling things are kept clear of the figures so they can be cut into layers. Sent to the local Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make concept images for SHOT 18 of the Parables project in the repo <repo>: 3 options, 2 variants of each (6 images). Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it (earthly world).

References, in this order:
1. projects/parables/references/images/pebbles-model-sheet-palace-2.png — THE CAST AND PROPS. Every face, costume, height and prop comes from here: the girl, the king (grinning and sulking), the father (worried and relieved), the two courtiers, the father's sand purse, the debt note whole and torn. Keep the heights: the father is the tallest, the girl is a head taller than the king without his crown.
2. projects/parables/references/images/pebbles-shot-01-b1-over-shoulder.png — the manner of the finished film: sharp angular shapes, the king's hand (angular, NO fingernails), his RING (a thick plain yellow band with two small white highlights, not a signet), the floating frame and the palace: dark teal wall #0f5b5c, cream columns and arches, steps.
3. projects/parables/references/images/pebbles-shot-08-a-father-centre.png — the same palace room with its sand floor, and the father in it.
Do NOT use pebbles-sheet-02-four-eras-f.png.

Every image: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height (about 370–420 px), its bottom at about 95%; the black area above the frame EMPTY. NO TEXT anywhere: no caption, no letters or numbers; the note carries plain lines instead of writing. Keep clear margins: no key element touches the canvas edge; keep faces out of the right 12% strip and the bottom 22%.

The story: the king has lost. The debt is cancelled, and so is the wedding. Light, comic, relieved; nobody is cruel.

  A — "Debt forgiven." Close and wide-angle: the two halves of the torn debt note fly toward us, large in the foreground, tilted apart, the crimson seal split between them. Between and behind them the father, full of relief, long arms straight up, holds his empty sand purse over his head by its bottom, like a flag. The two courtiers, small behind him, clap. No king, no girl.
  B — "Wedding cancelled." Low camera at floor level: the heavy ring, huge in the foreground, rolls on its edge across the sand floor toward the king. The king in the middle distance, crown slightly tilted, arms folded, sulks and looks at the ring. On the other side the girl walks away toward the edge of the frame, her back half turned, braid swinging, a half-smile over her shoulder. No father.
  C — everything in one wide frame, for comparison: the note's two halves in the air, the father with the purse over his head, the ring rolling to the sulking king, the girl walking out. Clear groups with space between them, one strong diagonal.

The note halves and the ring must not touch or overlap any figure: they will be cut out and animated. Plain floor or wall behind them. No motion lines, no confetti, no sweat.

Make 2 variants of each, each a different take on the composition. Before saving, check: the ring in B is a ring lying on nobody's hand; the girl has one braid; the king's crown has three points; every hand has five fingers; the father's purse is sand-coloured, not plum.

Save as projects/parables/references/images/pebbles-shot-18-a1-debt.png, pebbles-shot-18-a2-debt.png, pebbles-shot-18-b1-ring.png, pebbles-shot-18-b2-ring.png, pebbles-shot-18-c1-wide.png and pebbles-shot-18-c2-wide.png and tell me the full paths.
```

## The clean plates

The owner chose A2, then B2, and asked for the father and the torn contract to stay in the story longer, since most frames hold only the king and the girl. So A2 gets more time, and in B2 the father with his purse and a half of the note appear behind the king and the girl. They are cut out of A2 in code, so no new drawing of them is needed; what is missing is the rooms without the moving figures. Sent to the local Codex as one message:

```text
Make clean background plates from two SHOT 18 images in the repo <repo>: 4 images in total. These are EDITS of existing pictures: only remove things. Everything that stays must remain in exactly the same place, size, shape and colour, pixel for pixel where you can; 1080 x 1920; the same frame; no text.

EDIT 1 — source: projects/parables/references/images/pebbles-shot-18-a2-debt.png
Remove the father completely (his hands, arms, the sand purse with its cords and tassels, head, robe, legs, shoes) and both halves of the torn note with the seal. Continue the palace behind them: the teal wall, the arches, the column on the right, the steps, the horizon line, the flat sand floor. No shadows left on the floor. The two clapping courtiers stay exactly as they are.
Make 2 variants: pebbles-shot-18-a0-room-1.png and pebbles-shot-18-a0-room-2.png.

EDIT 2 — source: projects/parables/references/images/pebbles-shot-18-b2-ring.png
Remove the girl completely and her shadow, and the big ring and its shadow. Continue the palace behind her: the teal wall, the arches and columns, the steps, the horizon line, the flat sand floor. The king stays exactly as he is.
Make 2 variants: pebbles-shot-18-b0-room-1.png and pebbles-shot-18-b0-room-2.png.

Put nobody and nothing in the empty places. Save all four in projects/parables/references/images/ and tell me the full paths. Do not overwrite the source images.
```
