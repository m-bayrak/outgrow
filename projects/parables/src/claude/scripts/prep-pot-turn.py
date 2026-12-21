"""Line drawings for THE TURN, traced from the generated pictures, into src/pot/turn-lines.json (committed: small, and the composition imports it).
Run from src/claude after prep-pot-b1.py:

  uv run -q --with pillow --with numpy --with scipy --with scikit-image python scripts/prep-pot-turn.py

Each figure: `outer` (one closed outline, for the morph) and `inner` (the colour boundaries inside, as open lines),
in the source picture's px:
father  from s4.png (shot 4, the father in the lake)
lamp    from s5.png (shot 5, the lamp with the cat), no outer
pot     from s8b.png (shot 8B, the pot under the ceiling)
"""

import json

import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.cluster.vq import kmeans2
from skimage.measure import approximate_polygon, find_contours

D = "public/pot/"
load = lambda n: np.asarray(Image.open(D + n).convert("RGB")).astype(float)


def biggest(m):
    lab, n = nd.label(m)
    if n == 0:
        return m
    c = nd.sum(m, lab, range(1, n + 1))
    return lab == (np.argmax(c) + 1)


def lines(mask, x0, y0, tol=1.2, min_len=40):
    out = []
    h, w = mask.shape
    for c in find_contours(nd.gaussian_filter(mask.astype(float), 1.2), 0.5):
        edge = (c[:, 0] < 3) | (c[:, 0] > h - 4) | (c[:, 1] < 3) | (c[:, 1] > w - 4)
        if edge.mean() > 0.4:  # the crop's own border
            continue
        c = approximate_polygon(c, tol)
        if len(c) < 3:
            continue
        if np.sum(np.hypot(*np.diff(c, axis=0).T)) < min_len:
            continue
        out.append([[round(float(p[1]) + x0, 1), round(float(p[0]) + y0, 1)] for p in c])
    return out


def figure(img, box, fg, k, outer=True, min_len=40):
    x0, y0, x1, y1 = box
    a = img[y0:y1, x0:x1]
    m = fg(a)
    m = nd.binary_fill_holes(nd.binary_closing(m, iterations=2))
    res = {}
    if outer:
        m = biggest(m)
        o = max(lines(m, x0, y0, tol=1.5), key=len)
        res["outer"] = o
    # inner lines: the boundaries between the figure's own colours
    px = a[m]
    np.random.seed(3)
    _, lab = kmeans2(px, k, minit="++", seed=3)
    L = np.full(m.shape, -1)
    L[m] = lab
    inner = []
    for i in range(k):
        mi = nd.binary_opening(L == i, iterations=1)
        for ln in lines(mi, x0, y0, min_len=min_len):
            inner.append(ln)
    res["inner"] = inner
    return res


s4, s5, s8b = load("s4.png"), load("s5.png"), load("s8b.png")
sky5 = s5[300:340, 100:140].reshape(-1, 3).mean(0)
out = {
    "father": figure(s4, (100, 820, 760, 1560), lambda a: a[..., 0] > 110, 5),
    "lamp": figure(s5, (470, 790, 780, 1128), lambda a: np.sqrt(((a - sky5) ** 2).sum(-1)) > 45, 4, outer=False, min_len=24),
    "pot": figure(s8b, (420, 500, 680, 700), lambda a: (a[..., 0] > 150) & (a[..., 0] - a[..., 2] > 40), 3, min_len=24),
}
json.dump(out, open("src/pot/turn-lines.json", "w"))
for k, v in out.items():
    print(k, len(v.get("outer", [])), len(v["inner"]), sum(len(l) for l in v["inner"]))
