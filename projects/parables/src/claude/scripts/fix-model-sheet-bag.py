"""Model sheet 3: sheet 2 with the king's bag of sheet 1 in place of its own. Run from src/claude:
uv run -q --with pillow --with numpy python scripts/fix-model-sheet-bag.py
"""

import numpy as np
from PIL import Image

R = "../../references/images/pebbles-model-sheet-palace-"
one = np.asarray(Image.open(R + "1.png").convert("RGB")).astype(float)
two = np.asarray(Image.open(R + "2.png").convert("RGB")).astype(float)
S = 1.1
x0, y0, x1, y1 = 474, 804, 672, 980  # the bag on sheet 1
a, b, c, d = 472, 776, 697, 984  # the bag on sheet 2
size = (round((x1 - x0) * S), round((y1 - y0) * S))
cut = np.asarray(Image.fromarray(one[y0:y1, x0:x1].astype(np.uint8)).resize(size, Image.LANCZOS)).astype(float)
paper1 = np.median(cut[:6].reshape(-1, 3), 0)
paper2 = np.median(two[b : b + 5, a:c].reshape(-1, 3), 0)
two[b:d, a:c] = paper2
# as ink on paper: the paper around the bag turns into sheet 2's own, its edges stay as drawn
ink = np.clip(cut / paper1, 0, 1)
ink[np.abs(cut - paper1).max(2) < 9] = 1
X, Y = 584 - size[0] // 2, 984 - size[1]
two[Y : Y + size[1], X : X + size[0]] = paper2 * ink
Image.fromarray(two.round().astype(np.uint8)).save(R + "3.png")
