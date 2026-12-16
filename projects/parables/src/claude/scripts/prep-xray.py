"""SHOT 5: split Codex's X-ray concept A into layers for animation.

Usage (from src/claude):
  uv run -q --with pillow --with numpy --with scipy python scripts/prep-xray.py \
      ../../references/images/pebbles-shot-05-a-front-xray.png public/f5

Writes full-canvas (1080 x 1920) images, all in the concept's own coordinates:
  plate.png    the plum ground and the bag's lines; everything outside the concept's
               floating frame (black, white edge, caption) painted plum
  hand.png     the king's hand and ring (RGBA)
  pebbles.png  the two pebbles (RGBA)
  dim.png      the dimension line, the thread and the tag (RGBA)
Each layer is lifted out of the plate, and its place in the plate is painted plum.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
img = np.asarray(Image.open(src).convert("RGB")).astype(float)
H, W, _ = img.shape
P = np.array([78.0, 24.0, 52.0])  # the plum ground
CREAM = np.array([249.0, 235.0, 212.0])
d = np.linalg.norm(img - P, axis=2)

# the concept's floating frame: the biggest non-black region (the frame with its white edge),
# holes filled, pulled in past the white edge
lab, _ = nd.label(img.sum(2) > 90)
big = np.argmax(np.bincount(lab.ravel())[1:]) + 1
inside = nd.binary_erosion(nd.binary_fill_holes(lab == big), iterations=18)

ink = inside & (d > 30)
lab, n = nd.label(ink, structure=np.ones((3, 3)))
objs = nd.find_objects(lab)
dark = img.sum(2) < 150
groups = {"hand": [], "pebbles": [], "dim": []}
for i, sl in enumerate(objs, 1):
    y0, y1, x0, x1 = sl[0].start, sl[0].stop, sl[1].start, sl[1].stop
    comp = lab[sl] == i
    area = comp.sum()
    if area < 30:
        continue
    if y0 < 640:
        g = "hand"
    elif (dark[sl] & comp).sum() > 2000:
        g = "pebbles"
    elif x0 >= 590 and y0 >= 1080 and y1 <= 1480 and x1 <= 860:
        g = "dim"
    else:
        g = None
    print(f"comp {i:3d} area {area:7d} box x{x0}-{x1} y{y0}-{y1} -> {g}")
    if g:
        groups[g].append(i)

alpha_line = np.clip(d / np.linalg.norm(CREAM - P), 0, 1)
plate = img.copy()
plate[~inside] = P
for g, ids in groups.items():
    m = np.isin(lab, ids)
    if g == "pebbles":
        m = nd.binary_fill_holes(m)
    m = nd.binary_dilation(m, iterations=2) & inside
    a = np.maximum(alpha_line, d > 120) * m  # solid colours (the ring, the tag) stay opaque
    if g == "pebbles":
        a = np.maximum(a, nd.binary_erosion(m, iterations=2) * 1.0)
    safe = np.maximum(a, 1e-3)[..., None]
    col = np.clip(P + (img - P) / safe, 0, 255)
    rgba = np.dstack([col, a * 255]).astype(np.uint8)
    Image.fromarray(rgba, "RGBA").save(out / f"{g}.png")
    plate[m] = P
    ys, xs = np.nonzero(m)
    print(g, "box", xs.min(), ys.min(), xs.max(), ys.max())
Image.fromarray(plate.astype(np.uint8)).save(out / "plate.png")
ys, xs = np.nonzero(inside)
print("frame box", xs.min(), ys.min(), xs.max(), ys.max())
