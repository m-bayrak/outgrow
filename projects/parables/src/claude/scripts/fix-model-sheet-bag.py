"""Model sheet 2: the cords and tassels of the king's bag from pink to plum, as in frame 0. Run from src/claude:
uv run -q --with pillow --with numpy --with scipy python scripts/fix-model-sheet-bag.py
"""

import numpy as np
from PIL import Image
from scipy import ndimage as nd

R = "../../references/images/pebbles-model-sheet-palace-2"
im = np.asarray(Image.open(R + ".png").convert("RGB")).astype(float)
H, W, _ = im.shape
Y, X = np.mgrid[0:H, 0:W]
r, g = im[..., 0], im[..., 1]
sides = (Y > 824) & (Y < 980) & (X > 474) & (X < 696) & ((X < 548) | (X > 622))  # below the pink rim
pink = sides & (r > 150) & (r - g > 60)
pink = nd.binary_dilation(pink, iterations=2) & sides & (r >= 125) & (r - g > 18)
tassel = sides & (Y > 942) & ((X < 510) | (X > 652))
specks = tassel & (r < 160) & (r - g > 25) & ~pink  # the edges of the dark gaps
bg = im[880:884, 478:482].reshape(-1, 3).mean(0)
plum = np.array([87, 24.5, 53.5])  # measured on frame 0's cord
t = np.clip((bg[1] - g) / (bg[1] - 75), 0, 1)[..., None]  # ink over the paper, so the edges stay soft
out = im.copy()
out[pink] = (bg * (1 - t) + plum * t)[pink]
out[specks] = plum * 0.7
Image.fromarray(out.astype(np.uint8)).save(R + "-fixed.png")
