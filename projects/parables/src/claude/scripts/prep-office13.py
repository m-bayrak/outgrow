"""Cut SHOT 13's moving layers out of the office plates (public/f13/a.png, b.png from prep-plate.py).

Usage (from src/claude):
  uv run -q --with pillow --with numpy --with scipy python scripts/prep-office13.py

For each plate it writes, in public/f13/:
  <p>-bg.png          the plate with the layers removed: every cut pixel filled with the nearest kept pixel
  <p>-colleagues.png  the two colleagues (RGBA)
  <p>-arm.png         her pointing arm and hand (RGBA)
and out/s13/<p>-masks.png to check the cuts.

A layer = the pixels inside a rough polygon that are not the wall (wall-coloured pixels connected to the polygon's
outside) and not the king's crimson; holes are filled, so cups and creases stay in the layer.
"""

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

D = "public/f13"

# rough polygons in plate coordinates (1080 x 1920)
POLY = {
    "a": {
        "colleagues": [(728, 700), (790, 610), (1080, 600), (1080, 1390), (860, 1390), (835, 1120), (760, 930)],
        "arm": [(232, 965), (300, 935), (360, 1040), (430, 1170), (480, 1300), (470, 1330), (430, 1320), (390, 1290), (330, 1170), (240, 1060)],
    },
    "b": {
        "colleagues": [(735, 560), (800, 480), (1080, 450), (1080, 1180), (1010, 1180), (960, 1010), (880, 900), (840, 820)],
        "arm": [(120, 1050), (330, 1040), (360, 1150), (440, 1290), (492, 1335), (500, 1385), (480, 1400), (420, 1400), (320, 1360), (150, 1330), (120, 1200)],
    },
}


def poly_mask(pts):
    m = Image.new("L", (1080, 1920), 0)
    ImageDraw.Draw(m).polygon(pts, fill=255)
    return np.asarray(m) > 0


def hsv(img):
    f = img.astype(float) / 255
    mx, mn = f.max(2), f.min(2)
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    return s, mx


def layer(img, pts, skin_only=False):
    inside = poly_mask(pts)
    r, g, b = [img[..., i].astype(int) for i in range(3)]
    s, v = hsv(img)
    crimson = (r > 120) & (g < 60) & (b < 80) & (r - b > 70)
    if skin_only:
        # her hand and orange sleeve: skin, orange, and the dark creases between them
        warm = (r > 180) & (r - b > 60)
        m = inside & warm & ~crimson
        m = nd.binary_closing(m, iterations=4)
    else:
        wallish = (s < 0.42) & (v > 0.55) & (r >= b)
        lab, _ = nd.label(wallish)
        ring = nd.binary_dilation(inside, iterations=3) & ~inside
        outside_ids = np.unique(lab[ring & wallish])
        wall = np.isin(lab, outside_ids[outside_ids > 0])
        m = inside & ~wall & ~crimson
        m = nd.binary_opening(m, iterations=2)
    m = nd.binary_fill_holes(m)
    lab, n = nd.label(m)
    if n > 1:  # keep the big pieces only
        sizes = nd.sum(m, lab, range(1, n + 1))
        m = np.isin(lab, [i + 1 for i, z in enumerate(sizes) if z > 4000])
    return m


def rgba(img, m):
    a = nd.gaussian_filter(nd.binary_dilation(m, iterations=1).astype(float), 0.8)
    return Image.fromarray(np.dstack([img, (np.clip(a, 0, 1) * 255).astype(np.uint8)]))


for p, polys in POLY.items():
    img = np.asarray(Image.open(f"{D}/{p}.png").convert("RGB"))
    col = layer(img, polys["colleagues"])
    arm = layer(img, polys["arm"], skin_only=True)
    rgba(img, col).save(f"{D}/{p}-colleagues.png")
    rgba(img, arm).save(f"{D}/{p}-arm.png")
    cut = nd.binary_dilation(col | arm, iterations=4)
    _, (iy, ix) = nd.distance_transform_edt(cut, return_indices=True)
    Image.fromarray(img[iy, ix]).save(f"{D}/{p}-bg.png")
    chk = img.copy()
    chk[col] = (chk[col] * 0.4 + np.array([0, 255, 255]) * 0.6).astype(np.uint8)
    chk[arm] = (chk[arm] * 0.4 + np.array([0, 255, 0]) * 0.6).astype(np.uint8)
    Image.fromarray(chk).crop((0, 350, 1080, 1500)).resize((540, 575)).save(f"out/s13/{p}-masks.png")
    print(p, "colleagues", int(col.sum()), "arm", int(arm.sum()))
