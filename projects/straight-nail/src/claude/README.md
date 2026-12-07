# Straight Nail — Claude lineage

Compositions: `StraightNail` (the film with sound, 27 s at 60 fps; every frame is `film(frame / 60)`) and `NailFrames` (the six approved key frames; frame n shows still n + 1).

All geometry is in reference units: the 941 px wide concept frames (`../../references/images/`), scaled to 1080 × 1920 by the SVG viewBox. Strokes are 2.4 output px whatever the camera does (`non-scaling-stroke`).

| File | Role |
| --- | --- |
| `src/board.ts` | The board: horizontal contour lines, sags and waves with orange heat |
| `src/nail.ts` | A nail: a bundle of lines along a centreline that bows by a smooth curvature bump; ringed head |
| `src/hammer.ts` | The hammer in local coordinates: ringed face, head lines that split into two claw prongs, handle that can taper into the spark |
| `src/wings.ts` | The finale wings: nested arcs from the nail head; the outermost are the orange threads |
| `src/scene.ts` | The six key frames as parameters |
| `src/timeline.ts` | The film as a pure function of time: event times (`E`), spark paths, hits, the dive inside the nail, camera (chase, punches, zoom about an anchor) |
| `src/Words.tsx` | Line 1 (revealed, stamped, sinking) and the finale words: the burst of "Don't bend." and the spark that writes the rest (`WORDS` times) |
| `src/wordTimes.ts` | The finale's event times (`WORDS`), in plain TS so the sound score can read them |
| `src/Stage.tsx` | Drawing and camera; `StraightNail` plays `public/straight-nail-sfx.wav` |
| `audio/` | The sound (version 02): `dsp.ts` voices, `master.ts` room, loudness and limiter, `score.ts` every cue timed from `E` / `WORDS`, `render.mjs` the CLI |

Sound: `node audio/render.mjs` rewrites `public/straight-nail-sfx.wav` (run it after any timing change; deterministic, about −14 LUFS); `node audio/render.mjs --map` prints the sound map; `node audio/render.mjs out/x.wav hits,impact` renders only those cue groups.

`pnpm install`, `pnpm dev`, `pnpm lint`; `scripts/stills.sh [1 … 6]` renders stills and `out/sheet.png`.

Half-resolution draft:

```bash
npx remotion render src/index.ts StraightNail out/draft.mp4 --scale=0.5 --crf=20
```
