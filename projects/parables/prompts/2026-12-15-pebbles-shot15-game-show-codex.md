---
date: 2026-12-15
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["f15a","f15b","f15c","f15c1","f15c2"]
---

# Pebbles SHOT 15 — the game show, "BLACK.", concepts

SHOT 15 follows the office at 12.0 s and lasts about 1.2 s (to 13.2 s, where the red dimension "one of each" begins). Spec: "SHOT 15" in `2026-12-11-pebbles-concept-frames.md`. SHOT 14 (the reveal across eras) is set aside until the whole piece can be watched. As before, the concept may become the picture itself: no text (the caption is set in code), a frame that fits ours; the gulp and the sweat are animated in code, so the king's mouth is drawn open. Sent to the local Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make 3 concept images for SHOT 15 of the Parables project in the repo <repo>. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow it (earthly world).

References, in this order:
1. projects/parables/references/images/pebbles-sheet-02-four-eras-f.png — the GAME SHOW row is the cast and props: the girl in her orange jumpsuit with a contestant badge and the long dark braid in front; the king as the host, tiny head with neat hair (no crown on his head), huge pear-shaped body in a crimson tuxedo with a bow tie, a crown-shaped lemon-yellow microphone, the heavy ring on his right hand; the studio audience in plum and teal; the small transparent lottery drum on its plum stand.
2. projects/parables/references/images/pebbles-shot-13-a-office-eye-level-initial.png — the shot just before (the office): match its drawing manner, faces, colours and the king's face exactly.
3. projects/parables/src/claude/public/f0/png/pebble.png — THE black pebble: matte #111111 flattened oval, one small white highlight. The pebble in this shot must look exactly like it, small (a fingertip in size).
4. projects/parables/src/claude/public/f2/raw/pebbles-f2-show-container.png — the lottery drum's shape.

Every image: vertical 9:16, 1080 x 1920, inside the floating frame (black around it, the thin white contour line), the frame's TOP EDGE at about 19–22% of the height (about 370–420 px), its bottom at about 95%; the black area above the frame EMPTY. NO TEXT anywhere: no caption, no letters or numbers on the set, the drum, the podium or the badge, no screens with writing. Keep clear margins: no key element touches the canvas edge; keep faces and the pebble out of the right 12% strip and the bottom 22%.

SHOT 15 — the GAME SHOW: "BLACK." A TV studio, plum #4a1f3d and bulb yellow: a row of round light bulbs, one warm spotlight cone; flat shapes, generous dark space. The lottery drum has just given up ONE BLACK pebble; it lies on the king's open crimson-gloved palm (the ring visible on the glove) under the spotlight. The king as the host: his mouth OPEN to protest, his eyes sliding sideways toward the studio audience, who all stare back at him. Smug turned uneasy, comic, never menacing. The girl in her orange jumpsuit stands calmly at her contestant podium, eyes on him.
  A — the pebble on his palm large and close in the foreground (wide-angle), the king's face behind it, his eyes sliding to the audience, the audience as a row of watching eyes along one side.
  B — wide stage: the spotlight cone, the drum on its stand, the king with the pebble on his palm, the girl at her podium at the left, the audience in silhouette along the bottom.
  C — close-up of the king's face, mouth open, eyes sliding sideways, the black pebble on his palm just in the lower part of the frame.

Save as projects/parables/references/images/pebbles-shot-15-a-palm.png, pebbles-shot-15-b-wide-stage.png and pebbles-shot-15-c-close.png and tell me the full paths.
```

## The gulp: C with the mouth shut

The owner chose A then C: A carries "BLACK." (the pebble in the spotlight), C the swallowed denial. The gulp needs C with the mouth shut; the cut between the two states hides a small misalignment, and the edited plate becomes the base. Two variants, as the owner now asks. Sent to the local Codex as one message:

```text
Edit projects/parables/references/images/pebbles-shot-15-c-close.png in the repo <repo>. Keep EVERYTHING else exactly as it is: the frame, the camera, the king's head size and position, his body, the gloved hand with the black pebble and the ring, the microphone, the girl, the drum, the audience, the colours and the drawing manner; 1080 x 1920, no text.

Change ONLY the king's mouth and eyes: he has just swallowed the protest. Mouth SHUT tight in a wobbly flat line, cheeks a little puffed, eyes still sliding sideways toward the audience, eyebrows raised in alarm; the throat above the bow tie shows a small gulp bump. Comic, uneasy, not angry. No sweat (it is added in code).

Make 2 variants:
  1 — mouth a tight wavy line, cheeks puffed.
  2 — lips pressed together and pulled to one side, a nervous half-grimace.

Save as projects/parables/references/images/pebbles-shot-15-c1-gulp.png and pebbles-shot-15-c2-gulp.png and tell me the full paths.
```
