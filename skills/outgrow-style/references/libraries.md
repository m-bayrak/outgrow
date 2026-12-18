# Open libraries for geometry and motion

None of them is required: every piece up to Parables 01 was made with Remotion and our own code. Researched on 2026-12-18 and **not yet tried in a piece**; when one is used, replace its line here with what it was really like.

## Rules

- Install a library with the first shot that needs it, not in advance, and only in that project.
- Remotion packages: `npx remotion add <pkg>`, so the version matches the project's other Remotion packages.
- Every frame stays a pure function of its frame number. A library that runs its own clock or keeps state between frames must be driven by the frame or computed in advance.
- Check the licence and the last update before adding anything that is not listed here.
- Libraries serve lines, transitions and the red dimension. Figurative characters still come from generated images.

## First choice

| Library | Use it for | Notes |
| --- | --- | --- |
| [`@remotion/paths`](https://www.remotion.dev/docs/paths) | Drawing a line on, moving the soul along a contour (point and tangent at a length), cutting a path, morphing between similar paths | Functions on SVG path strings |
| [`@remotion/noise`](https://www.remotion.dev/docs/noise) | Breathing and trembling lines, drift, texture | Seeded, so it is deterministic; use a fixed seed and the frame as one dimension |
| [`d3-contour`](https://github.com/d3/d3-contour) (ISC) | Families of contour lines around any shape, from a grid of values | Replaces the hand-written marching squares in Parables 01 (`Pair.tsx`). Compute the grid once when the field is still; resample the loops for smooth lines |

## For one particular shot

| Library | Use it for | Notes |
| --- | --- | --- |
| [`flubber`](https://github.com/veltman/flubber) (MIT) | Morphing between very different shapes (a pebble into a crown) | No updates since 2022 |
| [`matter-js`](https://github.com/liabru/matter-js) (MIT) | Falling, colliding, piling objects | Remotion does not render frames in order: simulate the whole shot once with a fixed step, store the positions, read them by frame |
| [`paper.js`](https://github.com/paperjs/paper.js) (MIT) | Uniting, cutting and intersecting complex shapes | Use for geometry, not for drawing |
| [VTracer](https://github.com/visioncortex/vtracer) (MIT) | Tracing a raster plate into vector shapes | A preparation tool, outside the render; may shorten the `prep-*.py` work |
| [`@remotion/three`](https://www.remotion.dev/docs/three) | Real 3D, a camera around an object | Only when a 2D camera cannot do it; drive it with `useCurrentFrame()`, not `useFrame()` |

## Not now

- **GSAP**: capable and has an [official Remotion integration](https://www.remotion.dev/docs/third-party), but we already animate by frame, and it has its own licence rather than a standard open one.
- **Lottie, Rive**: for animation authored in After Effects or Rive, which we do not use.
- **Clipper2**: often recommended for offsetting outlines, but its [repository](https://github.com/AngusJohnson/Clipper2) is archived.

More to browse: [awesome-creative-coding](https://github.com/terkelg/awesome-creative-coding).
