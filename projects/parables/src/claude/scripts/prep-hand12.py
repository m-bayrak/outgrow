# SHOT 12: cut her hand and sleeve out of concept 12B by their flat colours (skin, orange, the dark cuff)
# into public/f12/hand.png, and extend Codex's clean plate past its frame into public/f12/clean.png.
# usage: uv run --with pillow --with numpy --with scipy python scripts/prep-hand12.py <12b.png> <out-hand.png>
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

a = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(int)
d = lambda c: np.abs(a - c).sum(2)
core = (d([253, 173, 116]) < 30) | (d([253, 96, 1]) < 40) | (d([100, 35, 10]) < 45)
core[:, 840:] = False
core[1200:] = False
l, n = nd.label(core)
sz = nd.sum(core, l, range(1, n + 1))
keep = np.isin(l, [i + 1 for i, s in enumerate(sz) if s > 20000])
h, hn = nd.label(~keep)
hs = nd.sum(~keep, h, range(1, hn + 1))
for i, s in enumerate(hs):
    if s < 6000:
        keep[h == i + 1] = True
m = nd.binary_dilation(keep, iterations=2)
alpha = nd.gaussian_filter(m.astype(float), 0.7)
Image.fromarray(np.dstack([a, (alpha * 255).astype(int)]).astype(np.uint8)).save(sys.argv[2])
ys, xs = np.nonzero(m)
print("hand box", xs.min(), ys.min(), xs.max(), ys.max())
