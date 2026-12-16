---
date: 2026-12-15
author: claude
tool: Codex image generation (built-in image_gen)
used_for: ["s4a","s4b"]
---

# Pebbles — clean model sheet, palace

SHEET 2 (four eras) is a rough plan with wrong details that Codex copies into shots (BRIEF decision 2026-12-15). Before SHOT 18 (back in the palace, the whole cast in one frame) the owner asked for a clean model sheet. It covers the palace only: the last shot that needs the cast. The canon is the approved shots, not SHEET 2: frame 0 for the king, the bag and the girl's face, SHOT 8 for the father. Two variants. Sent to the local Codex as one message, with the repo path written out (shown here as `<repo>`):

## Prompt

```text
Make ONE clean model sheet for the Parables project in the repo <repo>, in 2 variants (2 images). It will be the only reference for the cast and props of the next shots, so every detail must be right and consistent. Read the SHARED STYLE block in projects/parables/prompts/2026-12-11-pebbles-concept-frames.md (the first ```text block under "## Prompt") and follow its drawing manner, proportions and palette; ignore its floating frame and caption rules, this is a sheet.

References, in this order. Where they disagree, the earlier one wins:
1. projects/parables/references/images/pebbles-shot-01-b1-over-shoulder.png — the canon for the KING (head, crown, grin, hand, ring), the GIRL's face and braid, the PLUM BAG and the PEBBLES.
2. projects/parables/references/images/pebbles-shot-08-a-father-centre.png — the canon for the FATHER (face, hair, tunic, purse, shoes) and the palace room.
3. projects/parables/references/images/pebbles-shot-13-a-office-eye-level-initial.png — the girl's whole figure and the two witnesses' faces (their office clothes and cups are NOT wanted).
4. projects/parables/references/images/pebbles-sheet-02-four-eras-f.png — ONLY the PALACE row, only for the cut of the palace clothes. It is a rough sheet: do not copy its faces, hands or props.

FORMAT: horizontal, 1536 x 1024, plain flat cream background #f6ead2, no grid, no frame, no scenery. NO TEXT, no letters, no numbers, no labels anywhere. Everything is complete: nothing cropped, nothing overlapping, clear space around each item. All figures stand on one line at their true relative height.

TOP ROW — five full figures, left to right:
1. THE GIRL: clearly adult, tall, calm, a half-smile; floor-length ORANGE dress #ff6a00; dark hair gathered at the back, ONE long dark braid over her shoulder to the waist. No jewellery.
2. THE KING: huge pear-shaped body in a plain crimson cloak #c8102e, very small head, long nose, arched brows, sly grin; an oversized flat lemon-yellow crown with THREE points, sitting on his head. His RIGHT hand rests on his chest with the heavy yellow ring on the RING FINGER, on the finger and not on the wrist. Five fingers on each hand.
3. THE FATHER: very tall, very thin, stooped, long pointed nose, short white hair; long sand tunic with a few teal patches, dark narrow legs and pointed shoes. Worried, kind. He holds his own PURSE open and upside down: it is empty.
4. COURTIER ONE: a woman of about fifty, short grey hair, plum palace gown.
5. COURTIER TWO: a young man, dark curly hair, teal palace coat. The two courtiers have clearly different faces, and neither looks like the girl.

BOTTOM ROW — details, larger, left to right:
1. The king's head and crown, three-quarter view: the sly grin.
2. The same head, the same size: sulking, mouth pulled down, crown slightly tilted.
3. The father's head: relieved, a small happy smile, eyebrows up.
4. THE KING'S BAG: plum velvet, pink rim, drawstrings with two tassels. It belongs only to the king.
5. THE FATHER'S PURSE: large, limp, sand-coloured coarse cloth, dark inside, thin cords, empty. It must be impossible to mistake for the king's bag: another colour, another shape, no pink rim.
6. THE RING alone: a thick plain yellow band with a flat square top and two small white highlights.
7. Two pebbles, one black and one white, the same size and shape.
8. THE DEBT NOTE: a tall sheet of cream parchment with a few plain horizontal lines instead of writing and a crimson wax seal with a small crown; beside it the SAME note torn in two halves whose torn edges match.

Flat colours, clean edges, one flat shadow tone per colour, no gradients, no texture, no sweat or tears. Check before you save: the king's crown has three points, the ring is on the ring finger, every hand has five fingers, the girl has one braid, the two bags are clearly different, there is no text.

Make 2 variants: the same content, two independent takes.
Save as projects/parables/references/images/pebbles-model-sheet-palace-1.png and pebbles-model-sheet-palace-2.png and tell me the full paths.
```

## The heights

The owner: the girl and the father look short on the sheet. SHEET 2 fitted every figure into an equal cell, so all came out the same height; "true relative height" alone gave Codex no measure. Sent to the same Codex chat as an addition:

```text
A correction to the palace model sheet (pebbles-model-sheet-palace-1.png and -2.png). The girl and the father must be clearly TALL. If the two images are already made, edit both and change only the figures named here; if not, make them with this correction from the start.

Relative heights, all standing on the same floor line. Take the king from the floor to the top of his bare head, without the crown, as 100:
- THE KING: 100 to the top of his head, about 130 with the crown. Wide and low: his size is in his width.
- THE GIRL: 125. She is a full head taller than the king. Long legs under the dress, long neck, small head: her head is about one ninth of her height.
- THE FATHER: 140, measured as he stands, already stooped. He is the tallest of all, taller than the tip of the crown. Very long thin legs, long neck, small head, narrow shoulders.
- COURTIER ONE, the woman: 112. COURTIER TWO, the young man: 118.

Do not squeeze the figures to the same height and do not enlarge their heads. Make room by giving the top row about 65% of the sheet's height and making the details in the bottom row smaller. Nothing is cropped. Everything else stays as requested.

Save under the same names (these two files are drafts, you may replace them) and tell me the full paths.
```
