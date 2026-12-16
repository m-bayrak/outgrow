"""Cut the SHOT 18 plates into layers (public/f18, git-ignored). Run from src/claude:

  P="uv run -q --with pillow --with numpy --with scipy python"; R=../../references/images/pebbles-shot-18
  $P scripts/prep-plate.py $R-a0-room-1.png public/f18/a-room.png
  $P scripts/prep-plate.py $R-b0-room-2.png public/f18/b-room.png
  $P scripts/prep-palace18.py

Each figure is the difference between the drawn plate and its empty room.
a-court.png   the two courtiers (from the room)
a-father.png  the father with the purse
a-left.png, a-right.png  the halves of the note
b-king.png    the king (from the room)
b-girl.png    the girl without her braid, b-braid.png the braid, b-shade.png her shadow
b-ring.png    the ring without its highlights, b-ringmask.png its mask, b-ringshade.png its shadow
"""

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

R, D = "../../references/images/pebbles-shot-18-", "public/f18/"
load = lambda p: np.asarray(Image.open(p).convert("RGB")).astype(float)
H, W = 1920, 1080
Y, X = np.mgrid[0:H, 0:W]


def poly(*pts):
    im = Image.new("L", (W, H), 0)
    ImageDraw.Draw(im).polygon(list(pts), fill=255)
    return np.asarray(im) > 0


def box(x0, y0, x1, y1):
    return (X >= x0) & (X < x1) & (Y >= y0) & (Y < y1)


def biggest(m, n=1):
    lab, _ = nd.label(m)
    c = np.bincount(lab.ravel())
    c[0] = 0
    return np.isin(lab, np.argsort(c)[-n:])


def near(img, *cols, d=40):
    return np.min([np.abs(img - np.array(c)).max(2) for c in cols], axis=0) < d


def clean(m, n=1, k=2):
    """Drop the thin leftovers of shifted edges, keep the n biggest parts with their fine tips."""
    core = biggest(nd.binary_opening(m, iterations=k), n)
    return nd.binary_dilation(core, iterations=k + 3) & m


def save(img, m, name):
    """The edge takes the colour of the figure just inside it, so no room colour rims the layer."""
    core = nd.binary_erosion(m, iterations=2)
    _, (iy, ix) = nd.distance_transform_edt(~core, return_indices=True)
    d2 = nd.distance_transform_edt(~core)
    rgb = np.where(((~core) & (d2 < 6))[..., None], img[iy, ix], img)
    a = np.clip(nd.gaussian_filter(m.astype(float), 0.7) * 255, 0, 255)
    Image.fromarray(np.dstack([rgb, a]).astype(np.uint8)).save(D + name)


# --- A
a, ar = load(R + "a2-debt.png"), load(R + "a0-room-1.png")
diff = nd.gaussian_filter(np.abs(a - ar).max(2), 0.6)
robe = poly((735, 800), (790, 782), (850, 790), (852, 880), (907, 1135), (941, 1297), (880, 1315), (800, 1321), (720, 1316), (669, 1303), (707, 930), (700, 900))
f = (diff > 45) & box(550, 380, 965, 1620) & ~((X < 668) & (Y > 1000) & (Y < 1570))
f = biggest(nd.binary_closing(f | robe, iterations=2))
hole = nd.binary_fill_holes(f) & ~f
lab, n = nd.label(hole)  # fill pinholes, keep the gaps between the arms
for i in range(1, n + 1):
    if (lab == i).sum() < 900:
        f |= lab == i
f &= ~(near(a, (2, 85, 87), d=24) & (Y < 874))  # the wall between the cords and the arms; below are his patches
f &= ~(box(540, 905, 716, 950) & ~robe)  # the horizon line
save(a, clean(f), "a-father.png")
for name, b in (("a-left.png", box(50, 1165, 360, 1675)), ("a-right.png", box(395, 1090, 675, 1595))):
    m = nd.binary_fill_holes(nd.binary_closing((diff > 26) & b & ~robe, iterations=2))
    save(a, biggest(nd.binary_opening(m, iterations=1)), name)

wall, cream, sand = np.median(ar[700:800, 560:660].reshape(-1, 3), 0), np.median(ar[650:750, 415:455].reshape(-1, 3), 0), np.median(ar[1300:1400, 300:600].reshape(-1, 3), 0)
print("a", wall, cream, sand)
c = ~near(ar, wall, d=26) & ~near(ar, cream, d=24) & ~(near(ar, sand, d=26) & (Y > 928)) & box(80, 600, 402, 1082)
c = nd.binary_fill_holes(clean(c, 2)) & ~(near(ar, cream, d=14) & box(130, 780, 160, 830))
save(ar, c, "a-court.png")

# --- B
b, br = load(R + "b2-ring.png"), load(R + "b0-room-2.png")
diff = nd.gaussian_filter(np.abs(b - br).max(2), 0.6)
shade = (b.max(2) < 150) & (np.ptp(b, axis=2) < 60)
g = (diff > 40) & box(590, 540, 1030, 1385) & ~box(0, 0, 705, 1120) & ~box(0, 0, 637, 1385)  # the column's shifted edge
gs = g & shade & (Y > 1338) & (np.abs(b - np.array([96, 78, 62])).max(2) < 34)
girl = biggest(nd.binary_closing(g & ~nd.binary_dilation(gs, iterations=1), iterations=2), 3)
small = nd.binary_fill_holes(girl) & ~girl
lab, n = nd.label(small)
for i in range(1, n + 1):
    if (lab == i).sum() < 700:
        girl |= lab == i
hand = poly((966, 972), (986, 960), (1012, 982), (1020, 1012), (1015, 1049), (985, 1046), (976, 1012))
girl = clean((girl | hand) & ~(near(b, (1, 79, 85), d=26)), 3)
sh = poly((592, 1374), (700, 1363), (880, 1343), (982, 1343), (850, 1358), (720, 1372), (640, 1376))
Image.fromarray(np.dstack([np.full((H, W, 3), (104, 84, 68)), nd.gaussian_filter(sh * 255.0, 0.7)]).astype(np.uint8)).save(D + "b-shade.png")
dark = (b.max(2) < 92) & (b[..., 0] > b[..., 1])
braid = biggest(nd.binary_opening(dark & box(785, 668, 866, 912), iterations=1))
braid = nd.binary_dilation(braid, iterations=1)
# under the braid: the dress, or the gap beside the arm
g2 = girl.copy()
ring = nd.binary_dilation(braid, iterations=4)
_, (iy, ix) = nd.distance_transform_edt(ring | ~(girl | ~ring), return_indices=True)
dress = b.copy()
dress[ring] = b[iy, ix][ring]
dress[ring & (Y > 700)] = (255, 112, 0)
g2[ring] = girl[iy, ix][ring]
save(dress, g2, "b-girl.png")
save(b, braid, "b-braid.png")

yel = (b[..., 0] > 150) & (b[..., 2] < 70) & box(70, 1215, 470, 1710)
r = biggest(nd.binary_closing(yel, iterations=2))
hl = poly((262, 1244), (350, 1278), (293, 1362), (192, 1328))
r |= hl
rb = b.copy()
flat = np.median(b[1290:1310, 180:200].reshape(-1, 3), 0)
rb[hl] = flat
save(rb, r, "b-ring.png")
Image.fromarray(np.dstack([np.full((H, W, 3), 255), r * 255]).astype(np.uint8)).save(D + "b-ringmask.png")
rs = poly((97, 1706), (200, 1690), (330, 1668), (480, 1663), (560, 1668), (430, 1683), (300, 1703), (180, 1712))
Image.fromarray(np.dstack([np.full((H, W, 3), (104, 84, 68)), nd.gaussian_filter(rs * 255.0, 0.7)]).astype(np.uint8)).save(D + "b-ringshade.png")

wall, cream, sand = np.median(br[700:800, 230:330].reshape(-1, 3), 0), np.median(br[700:900, 615:650].reshape(-1, 3), 0), np.median(br[1400:1500, 300:600].reshape(-1, 3), 0)
print("b", wall, cream, sand, flat)
k = ~near(br, wall, d=30) & ~near(br, cream, d=28) & ~(near(br, sand, d=28) & (Y > 1106)) & box(118, 630, 625, 1196)
save(br, nd.binary_fill_holes(clean(k)), "b-king.png")
