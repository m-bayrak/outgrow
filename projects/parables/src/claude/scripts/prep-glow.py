"""Red-dimension plate → its lines as an orange layer, for a travelling orange flash.

Usage (from src/claude):
  uv run -q --with pillow --with numpy python scripts/prep-glow.py <plate.png> <out-dir>
Writes <out-dir>/plate.png (a copy) and <out-dir>/glow.png: flat orange #ff6a00 whose alpha is
how white each pixel is (the red ground and the black pebbles stay transparent).
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image

src, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
img = np.asarray(Image.open(src).convert("RGB")).astype(float)
Image.fromarray(img.astype(np.uint8)).save(out / "plate.png")
# white lines have high green and blue; the red ground and black pebbles do not
w = np.clip((img[..., 1:].min(axis=2) - 40) / (235 - 40), 0, 1)
rgba = np.zeros((*w.shape, 4), np.uint8)
rgba[..., 0], rgba[..., 1], rgba[..., 2] = 255, 106, 0
rgba[..., 3] = (w * 255).astype(np.uint8)
Image.fromarray(rgba, "RGBA").save(out / "glow.png")
print("red ground", img[1800, 900])
