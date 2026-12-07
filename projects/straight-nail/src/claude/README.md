# Straight Nail — Claude lineage

Composition: `NailFrames` (key frames; frame n shows still n + 1). The film itself comes at the draft stage.

All geometry is in reference units: the 941 px wide concept frames (`../../references/images/`), scaled to 1080 × 1920 by the SVG viewBox. Strokes are 2.4 output px whatever the camera does (`non-scaling-stroke`).

| File | Role |
| --- | --- |
| `src/board.ts` | The board: horizontal contour lines, sags and waves with orange heat |
| `src/nail.ts` | A nail: a bundle of lines along a centreline that bows by a smooth curvature bump; ringed head |
| `src/hammer.ts` | The hammer in local coordinates: ringed face, head lines that split into two claw prongs, handle that can taper into the spark |
| `src/wings.ts` | The finale wings: nested arcs from the nail head; the outermost are the orange threads |
| `src/scene.ts` | The six key frames as parameters |
| `src/Words.tsx` | Line 1 (small white caps) and the finale words |
| `src/Stage.tsx` | Drawing and camera |

`pnpm install`, `pnpm dev`, `pnpm lint`; `scripts/stills.sh [1 … 6]` renders stills and `out/sheet.png`.
