"""Cut the SHOT 17 plates into layers (public/f17, git-ignored). Run from src/claude:

  P="uv run -q --with pillow --with numpy --with scipy python"; R=../../references/images/pebbles-shot-17
  $P scripts/prep-plate.py $R-a1-clean-1.png public/f17/a.png
  $P scripts/prep-plate.py $R-b1-clean-1.png public/f17/b.png
  $P scripts/prep-plate.py $R-b1-up-1.png public/f17/b-up.png
  $P scripts/prep-court17.py

a-back.png     the wall, the king (head raised, from b-up.png) and the girl, continued down behind the bench
a-front.png    the bench and the jury
b-bg.png       the courtroom without the king's head
b-head-up.png  the head above the collar (from b-up.png), continued down behind the collar
b-head.png     the sunken head, no sweat, empty eyes, continued down behind the collar
b-eyes.png     the mask of the eye whites (the pupils are drawn in code)
b-robe.png     the robe, collar and crown, over the head
"""

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.spatial import ConvexHull

D = "public/f17/"
load = lambda n: np.asarray(Image.open(D + n).convert("RGB")).copy()
H, W = 1920, 1080
Y, X = np.mgrid[0:H, 0:W]


def poly(pts):
    im = Image.new("L", (W, H), 0)
    ImageDraw.Draw(im).polygon([tuple(p) for p in pts], fill=255)
    return np.asarray(im) > 0


def hull(m):
    p = np.argwhere(m)[:, ::-1]
    return poly(p[ConvexHull(p).vertices])


def biggest(m):
    lab, _ = nd.label(m)
    return lab == np.argmax(np.bincount(lab.ravel())[1:]) + 1


def nearest(img, bad):
    _, (iy, ix) = nd.distance_transform_edt(bad, return_indices=True)
    return img[iy, ix]


def save(img, m, name, soft=0.8):
    a = np.clip(nd.gaussian_filter(m.astype(float), soft) * 255, 0, 255).astype(np.uint8)
    Image.fromarray(np.dstack([img, a])).save(D + name)


# --- A: the bench and the jury in front, the rest behind
a = load("a.png")
# the bench's top edge, measured
LINE = [(0, 1168), (36, 1168), (60, 1164), (130, 1155), (200, 1147), (270, 1140), (340, 1134), (410, 1127), (480, 1121), (550, 1115), (620, 1109), (690, 1104), (760, 1099), (830, 1095), (900, 1091), (970, 1086), (1040, 1083), (1080, 1083)]
line = np.interp(np.arange(W), [p[0] for p in LINE], [p[1] for p in LINE])
save(a, Y >= line[None, :], "a-front.png")
back = a.copy()
for x in range(W):
    y = int(line[x]) - 4
    back[y:, x] = back[y, x]

# --- B
b, up = load("b.png"), load("b-up.png")


def robe_mask(img):
    r, g, bl = (img[..., i].astype(int) for i in range(3))
    red = (r > 45) & (g < 32) & (r - g > 35) & (Y > 1070)
    m = biggest(nd.binary_closing(red, iterations=2))
    m = nd.binary_fill_holes(m | (Y > 1890) & (X > 20) & (X < 1060))
    return nd.binary_opening(m, iterations=3)


robe = robe_mask(b)


def head_mask(img, top, hand):
    r, g, bl = (img[..., i].astype(int) for i in range(3))
    skin = (r > 215) & (g > 130) & (bl < 190) & (r - bl > 60)
    skin &= (Y > top) & (Y < 1110) & (X > 195) & (X < 630) & ~robe
    if hand:  # the girl's hand touches the raised head
        skin &= ~((X < 256) & (Y < 945))
    return nd.binary_erosion(hull(biggest(nd.binary_opening(skin, iterations=1))), iterations=1)


def extend(img, m, down, lift=7):
    """Continue the head straight down behind the collar."""
    out, mm = img.copy(), m.copy()
    for x in range(W):
        ys = np.nonzero(m[:, x])[0]
        if len(ys) and ys[-1] > 1040:
            y = ys[-1] - lift
            out[y : y + down, x] = img[y, x]
            mm[y : y + down, x] = True
    return out, mm


hu, hd = head_mask(up, 800, True), head_mask(b, 915, False)
print("up", np.argwhere(hu).min(0), np.argwhere(hu).max(0), "down", np.argwhere(hd).min(0), np.argwhere(hd).max(0))
head_up = extend(up, hu, 60)
save(*head_up, "b-head-up.png")

# A is the moment before he sinks too: its sunken head gives way to the raised one, scaled down, behind the collar
COLLAR = [(430, 820), (446, 822), (500, 828), (540, 830.5), (615, 832)]
edge = np.interp(np.arange(W), [p[0] for p in COLLAR], [p[1] for p in COLLAR])
above = Y < edge[None, :] - 0.5
old = above & (X > 432) & (X < 613) & (Y > 745)
back[old] = np.broadcast_to(back[:, 424:425], back.shape)[old]
S = 0.415
small = Image.fromarray(np.dstack([head_up[0], (head_up[1] * 255).astype(np.uint8)]))
small = small.resize((round(W * S), round(H * S)), Image.LANCZOS)
sheet = Image.new("RGBA", (W, H))
sheet.paste(small, (round(522 - 398.5 * S), round(834 - 1091 * S)))
sa = np.asarray(sheet)
alpha = (sa[..., 3:] / 255) * np.clip(edge[None, :] - Y, 0, 1)[..., None]
Image.fromarray((back * (1 - alpha) + sa[..., :3] * alpha).astype(np.uint8)).save(D + "a-back.png")

# the room behind the head: each column continued down from above it, so the panels stay upright
hole = nd.binary_dilation(hd, iterations=7) & ~robe
bg = b.copy()
for x in range(W):
    ys = np.nonzero(hole[:, x])[0]
    if len(ys):
        bg[ys, x] = b[ys[0] - 1, x]
Image.fromarray(bg).save(D + "b-bg.png")
save(b, robe, "b-robe.png")

# the sunken head: sweat and pupils out
h = b.copy()
sweat = (X > 258) & (X < 303) & (Y > 1008) & (Y < 1072)
h[sweat] = nearest(b, sweat)[sweat]
white = (b.min(2) > 205) & (Y > 1020) & (Y < 1092)
eyes = np.zeros((H, W), bool)
for (x0, x1), (px, py) in (((340, 452), (430, 1051)), ((500, 585), (564, 1049))):
    e = white & (X > x0) & (X < x1)
    pupil = (X - px) ** 2 + (Y - py) ** 2 < 11**2
    e = nd.binary_fill_holes(nd.binary_opening(hull(biggest(e) | pupil)))
    eyes |= e
h[eyes] = (244, 238, 230)
save(*extend(h, hd, 130, 4), "b-head.png")
save(np.full_like(b, 255), eyes, "b-eyes.png")
