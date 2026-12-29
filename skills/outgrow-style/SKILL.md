---
name: outgrow-style
description: Make motion pieces in the owner's Outgrow style — vertical 1080×1920 shorts drawn in code (Remotion) on pure black, with families of continuous white contour lines and one orange "soul" that strikes, breaks out and transforms them, optionally ending in bold Inter Tight words. Use this skill whenever this owner asks for a new animation, short, reel, motion graphic, title or text ending, keyframes or stills, or wants to extend, speed up or revise an existing piece — and whenever they mention Outgrow, the soul, the shell, rings, wings, contour lines, hypnotic shorts, or "our style" / "як ми робили", even if they don't name the style. Also covers the working process with the owner (options first, stills, draft, final, approvals, branches) and the reusable code recipes.
---

# Outgrow style

A way of making short, hypnotic motion pieces, and a way of working with the owner on them. It grew out of the Outgrow project (an orange soul outgrowing a shell of white rings, ending in "Break the shape. Keep becoming."). Use it for that project and for any new piece that should feel like it.

## The look in one breath

Pure black ground. White linework in dense families of parallel, **unbroken** contours. One orange protagonist that is alive: it gathers, strikes, stretches, leaves a tail, makes lines flash orange and ripple like sound. Shapes evolve without pause and change at the peak of a movement. The camera is attracted to the protagonist. Words, if any, are huge Inter Tight 800, verbs in orange, and they arrive through the protagonist's motion.

Read [`references/style.md`](references/style.md) before designing anything. In the Outgrow repository, its root `STYLE.md` is the authoritative copy; if the two differ, follow `STYLE.md`.

## Working with the owner

The owner writes in Ukrainian and thinks visually. They supply references (images, videos with exact seconds they like) and decide; you propose, build and check.

1. **Restate and offer options before building.** Describe how you understood the request (story beats, what moves, what the frame ends on), then give 2–3 concrete options for the open choices with your recommendation first, and ask only what changes what you build. Answer in Ukrainian; keep everything on screen and in the repo in English.
2. **Stills first.** Render 6–9 key frames (one per beat) into one contact sheet and show it. Shape is cheap to fix here and expensive later.
3. **Motion draft.** Half-resolution video. Review it yourself as frame strips before showing it (see Checking your work).
4. **Final.** 1080×1920, 60 fps, `--codec=h264 --crf=18`.
5. Wait for an explicit go-ahead between stages. Never commit, push, open a PR or merge unless the owner says so in that message; branch per task, and in the studio repo follow its `AGENTS.md` (branch prefixes, `LOG.md`, publishing versions and studies).

**A film of many shots, or with a voice, goes in another order** (learned on Parables 01, where the voice came last and moved the shots, and the whole film was first seen at the end):

1. **Script, temporary voice, rough film.** The spoken text and captions, a placeholder voice, and every shot as a simple sketch at its real length. The owner watches the whole film in this form. Settle here the length, the turn (by about 8 s), doubtful ideas and the loop.
2. **Clean model sheet** of the cast and props, before any shot. Include the hands in the poses the film needs.
3. **Shots in batches of 3–4.** One message to the image generator asks for ONE image per shot (even when a whole batch is wanted at once to see the plan); then, per image, a correction or a second take from another angle. Variants only for a single picture that needs a choice (frame 0, a hard shot), never across a batch: variants come out alike, take long and cost many tokens (Parables 02). Clean plates and moving layers are asked for once a shot is picked. Every image request states a hard limit: at most 2 generations per frame, discarded attempts included; if the second is still wrong, stop and change the approach (text in `projects/parables/ideas/2026-12-29-conclusions-after-the-pot.md`).
4. **One approval per batch, in motion**, joined to the film so far. Show stills separately only for a shot that is hard or unclear.
5. **The final voice before the final timing.** One take, cut by line; then fit the cuts to it, then the sound effects, then the full render.

**Two tries, then change the approach.** If a detail (a hand, an outline) is still wrong after two takes, do not order a third: reuse an approved drawing, crop it out, hide it or simplify the action, and tell the owner which. Six takes of one palm on Parables 01 ended with the hand we already had.

**Agree on the shape before coding it.** When a concept image reads well, measure and follow it; do not draw your own version first.

Before showing generated people, check the hands yourself: left or right, where the arm attaches, number and length of fingers, the thumb, the ring's finger.

When characters or props come from generated images, an approved cast/props sheet is first cleaned up: list its wrong details, have them edited, and use the one clean model sheet as the reference for every shot (image models copy the sheet's mistakes into every shot).

When a reference is a still the owner made (a target frame), match it closely: derive positions from it (see "Landing on a target frame" in the recipes). When it is a video by someone else, take the motion idea, never its palette, branding or frames.

## Building a piece

Start from the reference implementation in [`assets/reference-src/`](assets/reference-src/) (the Outgrow Claude version): copy it into a new Remotion project and reshape it rather than starting blank. What each file does and the tuned numbers are in [`references/recipes.md`](references/recipes.md); read the section you need:

| Need | Recipe |
| --- | --- |
| Lines that morph between shapes without breaking | Contour field |
| The protagonist: size, stretch, tail, glow, rays, sparks | Soul |
| Strikes, orange contact colour, sound waves, breakthrough | Impacts and waves |
| A camera that chases, punches, leans and reveals | Camera |
| A flight along a curve into a designed final frame | Flight and target frame |
| Words that burst in or are written by a spark | Typography |
| Timing that never goes dead | Pacing |
| Synthesized sound effects tied to the timeline (when a brief asks) | Sound — code in [`assets/reference-audio/`](assets/reference-audio/) |

Before hand-writing geometry (contours from a field, path morphs, noise, physics, shape cutting), check [`references/libraries.md`](references/libraries.md): which open libraries suit us, for what, and which to leave out. None is required.

These structural rules come from how the published shorts performed, and they shape the story beats before any code is written:

- **Frame 0 is already action.** Do not open on lines sliding in or a scene assembling itself; start mid-movement on a built scene. If the story needs the drawing-in, show it later or as a fast flashback, never as the first two seconds.
- **Frame 0 moves at once.** On the first frame sparks from a strike are already flying and a wave is already rolling through the lines; the soul is large and bright, and the scene fills the frame. Ship of Theseus 02 opened on a near-still ship with a dim soul and an empty lower half, and more viewers than usual swiped away.
- **The thumbnail test.** Frame 0 is the strongest image of the film and reads at phone-feed size: the subject fills the frame. Straight Nail moved from frame 0 but opened on a near-black frame with a tiny point, and lost the most viewers at the start.
- **Frame 0 reads on its own, with the question.** A recognisable subject in trouble plus the question in plain words; a lone title over an abstract shape (Plato's Cave) kept the fewest viewers. The turn lands by about 8 s.
- **A film is a montage of shots.** A new point of view every 1–3 s, no shot over 5–6 s, cuts faster towards the climax, a second hook (a cut to another scale or world) at 1.5–2 s. Our first four shorts were each one unbroken shot. See *Montage* in `references/style.md` for the angle vocabulary and lines used as an instrument (trajectories, reticles, vectors, tally marks).
- **Hook phrase word by word, one word per cut**, accelerating, pulling back on the last word; the same phrase returns changed at the end.
- **End within 3 s of the final words.** Hold the final read 2–3 s and cut so the short loops, ideally through an object that returns from the first frame. No call-to-action screen or epilogue; the question for viewers lives in the pinned comment.

When you propose beats or stills, say what frame 0 shows, list the shots with their lengths, and say when the last word lands relative to the end.

Keep every frame a pure function of its frame number: no `Math.random`, no clock, no state carried between frames. Seeded hashes only. This is what makes Studio scrubbing, stills and renders agree.

## Checking your work

Look before you show. Each check below caught real problems in Outgrow.

- **Stills:** `scripts/stills.sh [seconds…]` (run from the Remotion project, `COMP=<CompositionId>` if it is not `Outgrow`) renders frames and `out/sheet.png`. Read the sheet.
- **Motion strips:** render a half-res draft, then `scripts/strip.sh draft.mp4 <from> <to> <count> out.png` tiles evenly spaced frames from one stretch of time. Look for dead stretches, lopsided morphs, tails that read as worms.
- **Compare with the target** frame side by side; move the camera, not the art, to match framing.
- **Determinism:** render the same frame twice and compare checksums.
- **`pnpm lint`** (eslint + tsc) clean.

Known traps and their fixes are in [`references/lessons.md`](references/lessons.md). Skim it before the stills stage.

## Delivering

- Show stills as one contact sheet and drafts as a video file; say in one line what changed since the last look.
- Start a narrated film's sound from Parables 01: `projects/parables/tools/cut-voice.py` (one take into lines), `projects/parables/src/claude/audio/` (the mix: effects that step back under the voice, mastering, seamless loop). Do not reuse its whistles, slides, pops, gulp and mumbled voices: they came out cartoonish, and the sound must be ASMR (`STYLE.md`, *Format*). You cannot hear the result: check levels and times by measurement, say so, and let the owner listen.
- Before pushing a branch in the studio repo, run `scripts/check-branch.sh`.
- In the studio repo, a published step is a new numbered video in `docs/media/<project>/` plus an entry in `project.json`; process stills become studies; prompts go in `prompts/`. `AGENTS.md` has the exact steps.
