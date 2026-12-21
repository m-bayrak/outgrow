# Parables — brief

A series of old parables of wit, one per short: someone small beats a rigged game or a stronger opponent by changing the question. The first is the parable of the girl, the king and the pebbles. Agreed with the owner on 2026-12-11 (filed from `inbox/2026-12-11-parable-girl-king-pebbles/`; the raw ideation request is in `prompts/2026-12-11-pebbles-ideation.md`).

Read first: [`STYLE.md`](../../STYLE.md) (*Opening and ending* and *Montage*, with the rules added on 2026-12-11 after Plato's Cave), [`PUBLISHING.md`](../../PUBLISHING.md) (*YouTube Shorts*), [`projects/thought-experiments/references/REFERENCES.md`](../thought-experiments/references/REFERENCES.md) (Kevin Ngo films: contrast cuts, bursts of short shots).

## Core statement

**He fixed the game. She changed the question.**

## Story

The father owes the king. The king **publicly, before witnesses**, promises one black and one white pebble in a bag: black, she marries him; white, the debt is forgiven; refuse, her father goes to jail. She sees him put in two black ones. She draws one and, in one continuous, deliberate move (bag → closed fingers → path), lets it fall among countless pebbles. "Show us the one left." It is black; he promised one of each, so hers was white. He cannot deny it without confessing. The witnesses are required: without them the ending does not hold.

## Art direction

Follows [`STYLE.md`](../../STYLE.md) for montage, opening, ending, typography and format. Deliberate exceptions, agreed with the owner because Plato's Cave showed that an abstract frame 0 loses viewers and a story with people needs to read at once:

- **Colour and two worlds.** The earthly world: warm, saturated, illustrated colour scenes inside a floating frame with irregular, cropped, slightly moving edges. The other dimension (her thinking): a deep red background with our white contour lines and the orange soul (`#ff6a00`). Our own palette; take Kevin Ngo's principles (saturated, the hero on the brightest object, contrast cuts), not his colours.
- **Voice-over** in English plus captions, so it works muted.
- **Four eras: palace, office, TV game show, courtroom.** Everything is the same, only the surface changes. Rules: the pebbles never change (the anchor); an era changes only on a match cut with the same composition and gesture; each character keeps one trait across eras. Setup and turn (0–7.5 s) stay in the palace; eras alternate from ~9 s, one line per era; the end returns to the palace for the loop.
- **Contrast inserts** (≤1 s each): macro of a black pebble; top-down plan of the yard with the dotted fall path; X-ray cross-section of the bag; the king's wide-angle view of her and hers of him.
- **Comic beats** never mock the girl: she is the smart one and the hero. The king's frozen wink, the swallowed denial, the king sinking into his collar; the bag "sighs" as it fills; a tiny pebble lands with a meteor-sized boom.

### Characters

Each reads at thumbnail size from one trait, the same in every era. The trait column is agreed; the era costumes are Claude's proposal, to be settled by the character sheet.

| Character | Trait | Palace | Office | Game show | Courtroom |
| --- | --- | --- | --- | --- | --- |
| The girl (hero) | clearly adult, orange clothes (links her to the soul), a long braid | orange dress | orange suit | orange jumpsuit, contestant badge | orange coat, standing at the bench |
| The king | small head, big pear-shaped body, crimson, an oversized three-pointed crown | crimson cloak, crown | crimson suit, crown logo on the tie | host in a crimson tux, crown-shaped mic | judge in crimson robe, crown on the gavel stand |
| The father | tall and thin, a huge empty purse | ragged tunic | clerk with an empty wallet | contestant's dad in the audience | defendant |
| Witnesses | two figures, always watching | courtiers | colleagues | studio audience | jury |

## Hook

- **Frame 0** (palace): the girl between the king's huge ring and his palm with two black pebbles; the second pebble is already rolling into the bag and her eyes follow it. Caption: **"BOTH BLACK. HOW DOES SHE WIN?"**
- **Second hook, 1.0–1.8 s: burst of eras**, four shots of ~0.2 s, the same gesture: two black pebbles drop into the bag (palace), an envelope on a desk (office), a lottery drum (game show), an evidence bag (courtroom). Back to the palace.

## Beats

Voice: Kokoro `bm_george`, speed 1.1 (placeholder; see *Voice-over*). Times measured from the render.

| Time | Voice | Picture |
| --- | --- | --- |
| 0.0 | Both black. She noticed. | Frame 0 (above) |
| 1.0–1.8 | — | Burst of eras |
| 1.8 | — | Red dimension: the bag as a closed contour with two dark points |
| 2.3 | Pick white: debt forgiven. Black: marry the king. | Captions one at a time next to the action. The king winks at us, sees she is looking at his palm, freezes. The bag "sighs" as it fills. |
| 5.3 | Refuse: Dad's jailed. | Guards by the father. She already reaches for the bag. |
| 6–7 | — | Red dimension: the lines of attention slide from her fingers to the bag, led by the soul. Cuts speed up 6.2 → 6.8 → 7.2 s. |
| **7.5** | She picked one. And dropped it. | **The turn.** One move: bag → closed fingers → path. A tiny pebble lands with a meteor-sized boom. |
| 9.1 | "Show us the one left." | Office: she points at the envelope. Witnesses lean in. |
| 11.2 | Black. | Game show: the drum gives up a black pebble. The king opens his mouth, sees the witnesses, closes it. |
| 12.4 | He'd promised one of each. | Red dimension: the promised pair; the empty place becomes a white outline. |
| 14.6 | So hers was white. | |
| 16.6 | Unless His Majesty fancied confessing. | Courtroom: the jury looks at him; he sinks into his crimson collar up to the eyes. |
| 19.8 | Debt forgiven. Wedding cancelled. | Palace: the debt note torn up, the ring goes back to the king. |
| 22–25 | — | **Final words:** "He fixed the game. / She **changed** the question." ("changed" in orange), held ~2.5 s. |
| end | — | **Loop:** the king's hand picks up two black pebbles, as in frame 0. |

## Voice-over

- Placeholder: local Kokoro (Apache 2.0) via `kokoro-onnx`, installed outside the repo in `~/tools/kokoro` (`.venv` with Python 3.12, `kokoro-v1.0.onnx`, `voices-v1.0.bin`). [`tools/voice-over.py`](./tools/voice-over.py) renders each line, a joined `narration.wav` with the gaps and `timing.json`: `~/tools/kokoro/.venv/bin/python -I projects/parables/tools/voice-over.py <out-dir> 1.1`.
- **Final voice:** the owner records it in a third-party service with accents, **after the motion draft is approved** (text and pace fixed), before the final render: one WAV per line, dry, pace close to Kokoro (±10 % is fine). Check that the service plan allows commercial use.
- Sound effects synthesized in code, ASMR and not cartoon from the second parable on (no comic non-word voices), as in the 02 versions (`skills/outgrow-style/assets/reference-audio/`).

## Next

Concept frames from ChatGPT (`prompts/2026-12-11-pebbles-concept-frames.md`), a character and style sheet first. Then a quality test: for frame 0, the era burst and the turn, a coded still built from the chosen concept against one built without it. Then stills: 6–9 key frames on one sheet plus a check of the first 2.5 s; then a motion draft with the Kokoro voice.

## Decisions

Newest last. Add a row when a direction is settled with the owner.

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-11 | First parable: the girl, the king and the pebbles, told simply with an English voice-over. | After Plato's Cave: simpler, clearer, one story a viewer can retell. |
| 2026-12-11 | Colour, two worlds: illustrated earthly scenes in a floating cropped frame; a red dimension with white contour lines and the orange soul for her thinking. | A recognisable person in trouble at frame 0; the soul keeps the studio's signature. |
| 2026-12-11 | The king's promise is public, before witnesses. | Without witnesses the ending does not hold. |
| 2026-12-11 | Four eras (palace, office, game show, courtroom) alternating by match cuts; the pebbles never change. | Shows the parable is timeless; a match cut is a strong, readable change of shot. |
| 2026-12-11 | Frame 0 caption "BOTH BLACK. HOW DOES SHE WIN?"; the era burst is the second hook at 1.0–1.8 s; the turn at 7.5 s. | STYLE rules after Plato's Cave: the question at frame 0, the turn by ~8 s. |
| 2026-12-11 | Final words "He fixed the game. / She changed the question.", "changed" in orange; loop to the king's hand with two black pebbles. | Two short lines, one verb; loop through an object. |
| 2026-12-11 | Kokoro `bm_george` ×1.1 as the placeholder voice; the owner records the final voice after the motion draft is approved. | Timing can be built now; the final voice needs fixed text and pace. |
| 2026-12-11 | Concept frames before coded stills, starting with a character and style sheet; test on three shots whether they improve the coded result. | The owner wants to test whether concept frames raise quality. |
| 2026-12-11 | Drawing manner: direction F, elongated editorial (`references/images/pebbles-sheet-01b-f-editorial.png`, study `s1f`); E, shadow-puppet theatre (`s1e`), kept in reserve for a later parable. | The owner liked F most: the most adult girl, a comic king. E is the most distinctive look and the easiest to animate as jointed puppets. |
| 2026-12-11 | Close shots use a wide-angle look: the hand, bag or pebble nearest the lens strongly enlarged. | The owner liked the enlarged reaching hand in the sheets; it gives depth and drama to small gestures. |
| 2026-12-11 | Outside the palace the king wears crown motifs, not a crown (SHEET 2, `s2`); in the courtroom he sinks into his collar up to the eyes instead of the crown sliding over them. | Approved with SHEET 2; the gag keeps the same "I want to disappear" in front of the witnesses. |
| 2026-12-11 | Floating frame, if we keep it (the owner is not sure; SHOT 1, 2 and 11 are also made full-bleed to compare): clean scissor cuts (variant A in SHEET 3, `s3`); earthly shots play inside it, the red dimension fills the screen without it. Two cards stacked (variant C) to be tried for the burst of eras (SHOT 2, alternative D). | A matches the flat F manner and is the simplest in code; a new card landing on the last one is a natural cut between eras. |
| 2026-12-11 | The red dimension is not only her reasoning: it can carry a feeling, a foreboding, a reflection, or simply a contrast cut. | The owner's addition: our line language is the inner world as a whole. |
| 2026-12-11 | Frame 0 keeps the floating frame, with the caption on the black above it. | The owner's choice after the first frame-0 concepts. |
| 2026-12-11 | The earthly world is built from generated layers (characters, props, background on green), placed and animated in code; hand-drawn SVG characters are dropped. Raster layers are the base; layers traced to vector are allowed shot by shot (fine tracing keeps details such as pupils, with slight fringes visible only on big zooms). The red dimension stays drawn in code. | Frame-0 tests (`q1`, `q2`): coded characters looked unprofessional; the generated layers match the concept, and the owner finds both raster and vector usable. |
| 2026-12-13 | A head sits inside the dark collar with the dark inside visible around a short, narrower neck; layer prompts ask for this. Frame 0 keeps the current fit (no dark visible) for now. | The owner: the visible dark collar looks better. |
| 2026-12-13 | The era burst (SHOT 2) is built from concept A, the side view (`references/images/pebbles-shot-02-a-side-view.png`, study `f2a`), as generated layers: per era a background, the king's hand in its era sleeve and the container; the pebbles are frame 0's. The floating frames and any card motion are drawn in code. | The owner's choice: A reads at thumbnail size and its hand has the right geometry (the close take `f2c0` does not). |
| 2026-12-14 | SHOT 3, the cut into the red dimension, uses concept B, from above (`references/images/pebbles-shot-03-b-from-above.png`, study `f3b`): the open bag as a topographic island of rings around the two pebbles, with the soul pressing on the outer ring. | The owner's choice. In code: make it read as a bag at thumbnail size (gathered folds at the rim, the drawstring knot), keep the tassels out of the right-edge strip, place the pebbles as SHOT 2 leaves them. |
| 2026-12-14 | The SHOT 3 bag is drawn in code after concept B (study `q9`, approved). Its shape comes from Codex's clean plate (`scripts/bag-outline.py`): 15 even rings in the gathered mouth with a bold rim, and a narrower round bottom under it. The knot is rope: cords through three coils, down to two tassels inside the frame. Generated plates are used as shape references, not as the picture. | Codex's plate read best, but its lines merged and a tassel was cut. Coded lines stay continuous and can be animated one by one. The owner judged the bottom by its width: it must be narrower than the mouth to read as the bottom. |
| 2026-12-14 | SHOT 4 (the rules and the wink) is built from frame 0's layers plus one new layer, the king's open palm, staged after concepts A1 and B (studies `f4a1`, `f4b`). The king's ring sits on the RING FINGER of his right hand in every shot from here on; SHOT 2's hand, with the ring on the little finger, is a known mismatch left as it is. | Frame 0's layers keep the king, the plum bag and the girl identical across the cut (Codex's concepts swapped the bag for the father's sand purse), and cost one generation instead of ten. Frame 0, the most-seen image, has the ring on the ring finger; in SHOT 2's 0.8 s nobody sees which finger it is. |
| 2026-12-14 | SHOT 4 drops the turned-over palm: the king's hand stays frame 0's (the one that just dropped the pebble), lifting from the bag with a casual twist; the girl looks at that hand. | Six Codex takes of a half-turned palm came out either as a left hand, turned too far, or with missing fingers and smudges. The story needs her to notice the hand that dropped the pebble, not its open palm, and frame 0's hand matches exactly. |
| 2026-12-14 | SHOT 3 lasts 0.8 s (48 frames, was 0.5 s); everything after it moves 0.3 s later (SHOT 4 now 2.6–4.3 s). The push-in runs the whole shot and the soul keeps pulsing at the rim after the strike. | The owner: the line-art bag on red is the key image and needs time to read; at 0.5 s only the strike registered. |
| 2026-12-14 | Of the inserts SHOT 5–7 only the X-ray of the bag (SHOT 5) stays as specified, 0.8 s (4.3–5.1 s); the remaining 0.5 s before SHOT 8 (5.6 s) go to one of the two point-of-view inserts (SHOT 6 or 7, to be chosen). | The owner's choice: 1.3 s is too short for three inserts; the X-ray reads best, two POV shots of 0.4 s each would not read. |
| 2026-12-14 | The point-of-view insert is SHOT 7, variant B: her atlas view of the king's hands and the bag, with annotation lines drawn in code (0.5 s, 5.1–5.6 s). SHOT 6 is dropped. | The owner's choice on Claude's advice: she is the hero and the insert leads into her move in SHOT 8; a close, centred plate reads in 0.5 s where a full figure or a fisheye would not. |
| 2026-12-14 | SHOT 12 (plan from above) is a 0.5 s insert after the turn, 9.4–9.9 s; the office (SHOT 13) moves to 9.9 s and the piece grows by 0.5 s. New Codex concepts A and B; the dotted path, the reticle and "?" are drawn in code. | The turn already fills 7.8–9.4 s; the owner chose to add time rather than shorten the turn. |
| 2026-12-15 | Once the sheet that plans all characters and props is approved, its wrong details are edited and one clean model sheet is made before shots are generated from it. For Parables: a corrected model sheet in place of SHEET 2 before the next shots that lean on it. | The owner: Codex copies whatever details the sheet has, wrong ones too, into every shot made from it. |
| 2026-12-15 | SHOT 16 (red dimension, "one of each" / "so hers was white") lasts 3.0 s, 13.2–16.2 s, not the 4.2 s of the beats table; the courtroom moves to 16.2 s. Option A (two contour islands), drawn wholly in code; no Codex concept. | One static idea does not hold 4.2 s; the red-dimension line art is cleanest as vector code (SHOT 3, SHOT 9). Can grow back if the voice needs it. |
| 2026-12-15 | SHOT 17 (courtroom) is A1 (the jury from behind, ~1 s), then B1 (the king sinks into his collar, ~1.8 s), without the father. | His big pale purse pulls the eye from the king and can be taken for the bag of pebbles; he returns in SHOT 18, where the empty purse has a job. |
| 2026-12-15 | The canon for the palace cast and props is the clean model sheet 3 (`s4d`: sheet 2 with the king's bag of sheet 1), not SHEET 2. Heights: king's bare head 100, girl 125, father 140, courtiers 112 and 118. The king's hand and ring still follow frame 0. | The owner: the girl and the father looked short; SHEET 2 squeezed every figure into an equal cell. |
| 2026-12-15 | SHOT 18 is A2 ("Debt forgiven.": the father and the torn note, ~1.8 s), then B2 ("Wedding cancelled.": the ring, the king, the girl leaving, ~1.6 s); 19.0–22.4 s, the final words start at 22.4 s. | One gag per line of the caption; all four in one frame (C) are too crowded for three seconds. |
| 2026-12-15 | SHOT 19, the final words, is on the red ground, over SHOT 16's pair of islands: on "changed" the soul turns one black pebble into a white outline and lands as the full stop. 22.4–26.0 s. | Explanations live on red throughout the film, and the black pebbles, which carry the point, vanish on black. |
| 2026-12-16 | The era cuts stay (office, game show, courtroom). | On the whole piece they read: the burst at 1.0 s has introduced all four eras, and the girl's orange and the king's crimson and crown carry through. |
| 2026-12-16 | Frame 0's caption holds over the era burst, 0–1.8 s; the cards are trimmed at the top to clear it. | Seven words and the film's hook need more than 1.0 s. |
| 2026-12-16 | The film loops through SHOT 20: after the final words, the half second before frame 0 (the king lets the second pebble go again), no caption. 26.5 s in all. | The restart reads as one movement; the film still ends within 3 s of its final words. |
| 2026-12-16 | Voice line 2 is "Pick white: debt forgiven. Black: marry the king."; its caption stays as it was. | Nothing else says that she has to draw a pebble. |
| 2026-12-16 | Voice line 4 is "She picked one. And dropped it." instead of "She dropped hers."; caption SHE DROPPED IT. | "Hers" pointed at nothing yet, and "dropped" alone sounded like an accident. "So hers was white." keeps its "hers". |
| 2026-12-16 | The final words are spoken too (lines 12 and 13); SHOT 19 is 4.1 s, 22.4–26.5 s, and the film 27.0 s. | Owner. Spoken, "He fixed the game." needs 1.15 s plus a breath before "She changed"; "changed" falls on the soul's strike. |
| 2026-12-16 | The final voice is an ElevenLabs take recorded in one piece and cut by us, not one file per line. | One take keeps tone and level even; short lines made alone sound like another person. |
| 2026-12-16 | SHOT 4 is 0.7 s longer (2.4 s) and SHOT 19 is 4.4 s; the film is 28.0 s. | The recorded rules and final words are longer than the placeholder; without it the first four lines had no breath between them. |
| 2026-12-16 | The loop stays: half a second of the palace after the final words. The falling whistle runs across its seam. | Owner. The king starts the trick again; the sound hides the restart too. |
| 2026-12-16 | The king's and the father's wordless sounds ("hm?", "woo-hoo", a chuckle) sit only where the narrator is silent. | Under the voice they blur the words. |
| 2026-12-16 | The site cover of version 01 is frame 0, not the final words. | It shows the trouble and asks the question without giving the answer away (`PUBLISHING.md`). |
| 2026-12-16 | From the next parable on the sound is ASMR only: close, real materials; no cartoon whistles, slides, pops, gulps or wordless voices. | Owner, after version 01: some of its sounds were cartoonish. |
| 2026-12-21 | Version 02 carries a short voiced call in the middle: after the climb, under COOKING TIME: 400 YEARS, a palace notice "SUBSCRIBE · New story every week" and the line "Meanwhile, subscribe." (~1 s). Two renders: SUBSCRIBE for YouTube and as the universal cut, FOLLOW ("Meanwhile, follow.") for Instagram. | Owner. The 400-year wait gives the call a reason inside the story, where retention holds; on Instagram Subscribe means a paid subscription. Judged by the results. |
| 2026-12-21 | Version 02 ends without a final line: the coin falls into the palm with a clink, then the loop. | Owner. Viewers leave once the story is resolved; the action itself shows the payment. Paired final lines (he / she) return in later parables. |
| 2026-12-21 | The clean poses sheet (`references/images/pot-poses-sheet-clean.png`, Codex) is the canon for the poses of version 02, except the king lifting the coin between two fingers (top row, third): its hand is wrong after three takes. The sheet is taken as it is. The promise shot either uses the sheet's open right palm with the coin (bottom left), raised, or regenerates that one hand inside the shot's own request; decided with the first batch of shots. | Two takes, then change the approach. An open palm with the coin reads as an offer, and one hand drawing serves both shots. |
| 2026-12-21 | Shot 3 (the refusal) uses the plate of concept 3B without the king's hand; the hand is the open palm with the coin and the closed fist from the clean poses sheet (bottom left), laid in code, entering with its crimson cuff. | Owner: the king's hand is wrong in both refusal concepts. The sheet's two hands are already right, and they make the close in motion. |
| 2026-12-21 | Version 02 keeps the floating frame (composition `PotB1Framed`). | The owner's choice after the full-bleed and framed drafts of batch 1. |
