"""Turn a Codex concept with its own floating frame into a full-canvas plate for our frame.

Usage (from src/claude):
  uv run -q --with pillow --with numpy --with scipy python scripts/prep-plate.py <concept.png> <out.png>

The concept's frame (the biggest non-black region, pulled in past its white edge) is kept;
everything outside it (black ground, white edge) is filled with the nearest pixel inside,
so our own FRAME polygon can crop the plate anywhere without showing the concept's edge.
"""

import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd

img = np.asarray(Image.open(sys.argv[1]).convert("RGB"))
lab, _ = nd.label(img.astype(int).sum(2) > 90)
big = np.argmax(np.bincount(lab.ravel())[1:]) + 1
inside = nd.binary_erosion(nd.binary_fill_holes(lab == big), iterations=18)
_, (iy, ix) = nd.distance_transform_edt(~inside, return_indices=True)
Image.fromarray(img[iy, ix]).save(sys.argv[2])
ys, xs = np.nonzero(inside)
print("frame box", xs.min(), ys.min(), xs.max(), ys.max())
