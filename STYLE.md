# Style

The shared visual and motion language of this studio. Every new piece follows it unless its `BRIEF.md` records a deliberate exception and the reason.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Ground | `#000000` | Always pure black. No gradients, no vignettes. |
| Line | `#ffffff` | Linework and secondary text. |
| Accent | `#ff6a00` | The protagonist, its energy, and key words. One accent only. |

No blue, gold, grey fills or decorative colour, even when a reference uses them. Take a reference's motion, never its palette.

## Line

- Lines are precise, smooth and **unbroken**. A form may stretch, pinch, spiral or fold, but a line never tears or gets replaced by another.
- Families of ~20–30 parallel contours read better than single strokes; density carries the mood.
- Stroke ≈ 2.4 px at 1080 px width, constant on screen regardless of camera zoom.
- Shapes morph point by point (every contour sampled at the same parameter in every shape), so one set of lines travels through the whole film.

## The protagonist

- An orange point: a soul, an energy, a seed. It is always the most important thing on screen and never overfills it.
- It pulses, grows as it gains strength, stretches along its velocity, and leaves a tail whose length and opacity follow its speed (long, short, translucent or none).
- It may shed thin orange energy lines when it gathers itself.
- On a strike it throws **sparks**: 5–8 short orange dashes that fly off on arcs, each with a small tail, cool to white and fade within ~0.4 s. Sparks are brief and small; the soul stays the one orange point that matters.

## Interaction vocabulary

| Moment | Treatment |
| --- | --- |
| Gathering | Anticipation: the point pulls back, squashes, short orange rays flicker. |
| Impact | The lines resist elastically and recoil. Where it touches, white turns orange and that colour travels along the line. A sound-wave pulse rolls out through every line, bending each line as it passes and flashing it orange for a moment (the lines never break). Sparks fly off the soul. |
| Breakthrough | Orange floods outward through the system, then drains back to white. |
| Release | The lines stop resisting and follow the protagonist. |
| Trace | A fine orange line left behind a flight; it may stay on screen as part of the final frame. |

## Motion

- **Hypnotic, never idle.** No stretch longer than ~1 s without a new event. Something always evolves.
- Rhythm per action: anticipation → impact → elastic overshoot → settle. Strikes accelerate as the film builds.
- Change shape at the peak of a movement, where the eye cannot catch the cut; avoid slow linear morphs.
- Hold the final read at least 1 s.

## Opening and ending

Learned from the first published shorts (YouTube Shorts, December 2026): viewers decide in the first second, and they leave as soon as the film reads as finished.

- **Frame 0 is already action.** No build-up: lines do not slide in, the scene is not assembled on screen. Open mid-movement on a scene that is already there, with the protagonist doing something (the hammer already raised, the spark already striking).
- **Frame 0 moves at once.** Sparks from a strike are already in flight and a wave is already rolling through the lines on the first frame, so something visibly changes within the first 0.3 s. The soul is large and bright enough to be the first thing the eye finds, and the scene fills the frame: no large empty area at the start.
- **End within 3 s of the final words.** Hold the final read 2–3 s, then cut, so the platform loops straight back to the start. No call-to-action screen ("meaning in the comments", "follow for more") and no epilogue after the message; a question for viewers goes in the pinned comment, not in the film.

## Camera

- The camera is attracted to the protagonist: it chases a smoothed average of its recent positions, never glued to it and never drifting on its own.
- Crash punch (zoom in ~6 frames) and a fast-decaying shake are reserved for the 2–3 decisive moments of a film; smaller beats only nudge.
- Lean (slight rotation) during a fight; level out and pull back to reveal a finished form.

## Typography

- Inter Tight, weight 800, set tight and large, left-aligned.
- Verbs (the action) in orange, everything else in white.
- Words arrive through the protagonist's motion: an **impact** bursts a word out of a landing point; a **glide** writes a phrase letter by letter behind the moving spark, letters glowing orange and cooling to white. A spark may come to rest as a full stop.
- English only on screen.

## Format

- Vertical 1080 × 1920, 60 fps, 12–20 s for shorts. Frame 0 is already action and the film ends within 3 s of its final words (see *Opening and ending*).
- No audio unless a brief asks for it. When there is sound (Outgrow 06 on): effects only, no music, synthesized in code and deterministic, every cue tied to a timeline event. Soft, close and tactile, like ASMR — fingertip knocks, fine crackle, breath and rustle, glass bells, kalimba, pencil on paper, drops — never heavy low hits or harsh noise. Master to about −14 LUFS with true peaks under −1 dBFS; the film must still work muted.
- Every frame is a pure function of its frame number: no `Math.random`, no clock. Seeded hashes only.
