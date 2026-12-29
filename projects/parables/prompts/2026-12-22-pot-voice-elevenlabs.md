---
date: 2026-12-22
author: claude
tool: ElevenLabs Eleven v3 (run by the owner)
used_for: ["02"]
---

# The pot above the fire — the narrator's text with delivery tags

The final voice of version 02: one narrator, one take, a flat chronicle tone; quotes are read by the same voice, without acting. Both calls ("subscribe" for YouTube, "follow" for Instagram) are in the same take, so that the two cuts sound alike. The take is cut into lines by `tools/cut-voice.py`; the pauses between lines and inside line 9 are set in the cut.

Settings: Eleven v3; the voice of film 01, "Tom - Dramatic Storyteller"; stability Natural, or Robust if it acts too much; speed 1.0 if the control is there. Two or three takes; no music or effects; the best quality the plan can download.

Lengths from `src/claude/src/pot/film.ts`. "Room" is the time until the next line (for the calls, the glasses line; for line 9, 0.3 s before the spoon shot).

| Line | Starts, s | Target, s | Room, s | Must hit |
| --- | --- | --- | --- | --- |
| 1 The king promised gold… | 0.05 | 2.7 | 2.95 | |
| 2 He did. | 3.0 | 0.7 | 1.0 | |
| 3 The king didn't. | 4.0 | 1.0 | 1.15 | |
| 4 He'd watched a distant lamp. | 5.15 | 1.5 | 1.67 | |
| 5 So the lamp kept him warm. | 6.82 | 1.7 | 2.38 | |
| 6 His daughter invited… | 9.2 | 2.6 | 3.9 | |
| 7 Meanwhile, subscribe. | 13.1 | 1.5 | 2.2 | the slap on "subscribe" (now 13.95) |
| 7f Meanwhile, follow. | 13.1 | 1.3 | 2.2 | the slap on "follow" |
| 8 The fire's too far away! | 15.3 | 1.7 | 2.2 | "far away" on the shout (16.2) |
| 9 Oh. Distance matters? | 17.5 | 1.5 spoken, about 1.9 with the pauses | 2.0 | "Distance" on the hall (18.05), "matters" on the lake (18.83) |

## Prompt

```text
[flat, matter-of-fact] The king promised gold for one night in ice.
[long pause]
[flat] He did.
[long pause]
[deadpan] The king didn't.
[long pause]
[matter-of-fact] He'd watched a distant lamp.
[long pause]
[deadpan] So the lamp kept him warm.
[long pause]
[calm] His daughter invited the king to dinner.
[long pause]
[flat] Meanwhile, subscribe.
[long pause]
[flat] Meanwhile, follow.
[long pause]
[dry, slightly annoyed] The fire's too far away!
[long pause]
[calm, innocent] Oh. [short pause] Distance... matters?
```
