"""Layers for batches 1 and 2 of "The pot above the fire" (shots 1-4) into public/pot (git-ignored). Run from src/claude:

  uv run -q --with pillow --with numpy --with scipy python scripts/prep-pot-b1.py

s1.png, night.png, s3.png, s4.png  the full-bleed plates, as they are
s3-offer.png, s3-back.png  shot 3 with the king's arm drawn in: the coin offered, then taken back
s5, s6, s8a, s8a-before.png  batch 2 (lamp, nod, dinner): their own frames drawn in, scaled out of ours in code; s8b.png the rope, full bleed
s1b.png    the father looking up (shot 1b); it has its own frame drawn in, scaled out of ours in code
canopy.png the night canopy, to lay over the moon
dawn.png   the dawn plate; its blurred canopy top (above the night plate's canopy) painted with its own sky
fingers.png  the king's fingers of shot 1, over the coin
coin.png   the coin, keyed off its green ground
palm.png, fist.png  the king's open right palm with the coin and his fist, keyed off the clean poses sheet
"""

import os

import numpy as np
from PIL import Image
from scipy import ndimage as nd

R, D = "../../references/images/", "public/pot/"
os.makedirs(D, exist_ok=True)
def opened(p):
    """a picture at 1080 x 1920: cheaper generations come at 941 x 1672 and are scaled up (Lanczos, 1.15x)"""
    im = Image.open(R + p).convert("RGB")
    if abs(im.size[0] / im.size[1] - 9 / 16) < 0.01 and im.size != (1080, 1920):
        im = im.resize((1080, 1920), Image.LANCZOS)
    return im


load = lambda p: np.asarray(opened(p)).astype(float)
save = lambda a, p: Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(D + p)

for src, dst in [("pot-shot-01-plate.png", "s1.png"), ("pot-shot-02-night-plate.png", "night.png"), ("pot-shot-03-plate.png", "s3.png"), ("pot-shot-04-plate.png", "s4.png"), ("pot-shot-01b-a-father-up.png", "s1b.png"), ("pot-shot-03-offer-1.png", "s3-offer.png"), ("pot-shot-03-back-1.png", "s3-back.png"), ("pot-shot-05-lamp-2.png", "s5.png"), ("pot-shot-05-globe.png", "s5g.png"), ("pot-shot-06-nod.png", "s6.png"), ("pot-shot-08a-dinner.png", "s8a.png"), ("pot-shot-08a-dinner-before-3.png", "s8a-before.png"), ("pot-shot-09b-aim.png", "s9b.png"), ("pot-shot-09c-slap.png", "s9c.png"), ("pot-shot-10-glasses.png", "s10.png"), ("pot-shot-10-before-2.png", "s10-before.png"), ("pot-shot-11-too-far.png", "s11.png"), ("pot-shot-12-punch.png", "s12.png"), ("pot-shot-13-spoon.png", "s13.png"), ("pot-shot-13b-pays.png", "s13b.png"), ("pot-shot-11-before.png", "s11-before.png"), ("pot-shot-11-insert-lake.png", "s11-lake.png"), ("pot-shot-08b-rope-2.png", "s8b.png")]:
    opened(src).save(D + dst)

# dawn: its canopy top is a blurred smear. Put the night plate's crisp canopy over it (the two line up),
# and above the canopy take each row's colour from the clean sky on the right
night = load("pot-shot-02-night-plate.png")
dawn = load("pot-shot-02-dawn-plate.png")
H, W = dawn.shape[:2]
Y, X = np.mgrid[0:H, 0:W]
zone = (X < 760) & (Y < 760)
cano = zone & (night[..., 0] > night[..., 1] + 60) & (night[..., 0] > 110)
cano = nd.binary_closing(cano, iterations=2)
top = np.where(cano.any(1))[0].min()
sky = np.repeat(dawn[:, 900:1060].mean(1, keepdims=True), W, 1)
out = dawn.copy()
above = zone & ~cano & (Y < np.where(cano.any(0), np.argmax(cano, 0), 0)[None, :].repeat(H, 0))
above |= (X < 760) & (Y < top)
f = (np.clip((760 - X) / 120, 0, 1) * above)[..., None]
out = out * (1 - f) + sky * f
out[cano] = night[cano]
a = nd.gaussian_filter(cano.astype(float), 1)[..., None]
out = out * (1 - a) + night * a * cano[..., None] + out * a * (~cano)[..., None]
save(out, "dawn.png")
# the night canopy alone, laid over the moon
save(np.dstack([night, nd.gaussian_filter(cano.astype(float), 0.7) * 255]), "canopy.png")
print("canopy top", top)


def keyed(a, bg, lo, hi):
    """alpha from the distance to the ground colour, one object kept, cropped to it"""
    d = np.sqrt(((a - bg) ** 2).sum(-1))
    al = np.clip((d - lo) / (hi - lo), 0, 1)
    lab, n = nd.label(al > 0.5)
    big = np.argmax(nd.sum(al > 0.5, lab, range(1, n + 1))) + 1
    keep = nd.binary_fill_holes(nd.binary_dilation(lab == big, iterations=3))
    al = np.maximum(al * keep, nd.binary_erosion(keep, iterations=4))
    ys, xs = np.where(al > 0.02)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    rgba = np.dstack([a, al * 255])[y0:y1, x0:x1]
    return rgba, (int(x0), int(y0), int(x1), int(y1))


# the king's thumb and index finger, laid over the coin so it sits between them
s1 = load("pot-shot-01-plate.png")
Y1, X1 = np.mgrid[0:1920, 0:1080]
skin = (s1[..., 0] > 150) & (s1[..., 1] > 90) & (s1[..., 0] - s1[..., 2] > 50) & (X1 > 380) & (X1 < 760) & (Y1 > 600) & (Y1 < 1000)
skin = nd.binary_opening(skin, iterations=1)
save(np.dstack([s1, nd.gaussian_filter(skin.astype(float), 0.8) * 255]), "fingers.png")

coin = load("pot-shot-01-coin.png")
c, box = keyed(coin, np.array([0, 255, 0.0]), 90, 160)
# despill: no green fringe
c[..., 1] = np.minimum(c[..., 1], (c[..., 0] + c[..., 2]) / 2 + 60)
save(c, "coin.png")
print("coin", box)

sheet = load("pot-poses-sheet-clean.png")
bg = sheet[20:60, 20:60].reshape(-1, 3).mean(0)
for name, (x0, y0, x1, y1) in {"palm": (0, 585, 275, 775), "fist": (15, 785, 225, 990)}.items():
    h, b = keyed(sheet[y0:y1, x0:x1], bg, 14, 34)
    save(h, name + ".png")
    print(name, h.shape[1], h.shape[0], b)

# SHOT 11: the two lanterns and the spoon as their own layers over a plate with them painted out
s11 = load("pot-shot-11-too-far.png")
Y, X = np.mgrid[0:1920, 0:1080]
teal = s11[440:500, 580:620].reshape(-1, 3).mean(0)
dist = np.sqrt(((s11 - teal) ** 2).sum(-1))
plate = s11.copy()
cut = np.zeros((1920, 1080), bool)
cream = (s11[..., 0] > 200) & (s11[..., 1] > 175) & (s11[..., 2] > 130)
red = (s11[..., 0] > 120) & (s11[..., 1] < 70)
for name, (x0, y0, x1, y1), seed in [("s11-lamp1", (470, 402, 580, 645), (525, 580)), ("s11-lamp2", (615, 402, 720, 675), (667, 615))]:
    box = (X >= x0) & (X < x1) & (Y >= y0) & (Y < y1)
    lab, _ = nd.label((dist > 28) & ~cream & ~red & box)
    m = lab == lab[seed[1], seed[0]]
    m = nd.binary_fill_holes(nd.binary_closing(nd.binary_dilation(m, iterations=2), iterations=8)) & box
    save(np.dstack([s11, nd.gaussian_filter(m.astype(float), 0.7) * 255]), name + ".png")
    cut |= nd.binary_dilation(m, iterations=3) & (Y >= 400)
gold = (s11[..., 0] > 190) & (s11[..., 1] > 120) & (s11[..., 2] < 80) & (X > 760) & (X < 890) & (Y > 520) & (Y < 652)
lab, _ = nd.label(gold)
gold = lab == lab[575, 850]
gold = nd.binary_fill_holes(nd.binary_closing(nd.binary_dilation(gold, iterations=2), iterations=6)) & (Y < 652)
save(np.dstack([s11, nd.gaussian_filter(gold.astype(float), 0.7) * 255]), "s11-spoon.png")
cut |= nd.binary_dilation(gold, iterations=3) & (Y < 645)
# paint the cut-outs with the nearest untouched pixel, then soften the patch
idx = nd.distance_transform_edt(cut, return_distances=False, return_indices=True)
filled = s11[idx[0], idx[1]]
soft = np.dstack([nd.gaussian_filter(filled[..., k], 3) for k in range(3)])
plate[cut] = soft[cut]
save(plate, "s11-plate.png")
print("s11 layers", int(cut.sum()))

# SHOT 5: the fire-bird's two wings as layers over the globe picture with them painted out, so that they can beat
g = load("pot-shot-05-globe.png")
Y, X = np.mgrid[0:1920, 0:1080]
fire = (g[..., 0] > 205) & (g[..., 0] - g[..., 2] > 95) & (Y > 876) & (Y < 921)
hole = np.zeros((1920, 1080), bool)
for name, x0, x1 in [("s5g-wing-l", 624, 660), ("s5g-wing-r", 674, 711)]:
    lab, n = nd.label(fire & (X >= x0) & (X < x1))
    m = lab == np.argmax(nd.sum(lab > 0, lab, range(1, n + 1))) + 1
    m = nd.binary_dilation(nd.binary_fill_holes(m), iterations=1) & (X >= x0) & (X < x1)
    save(np.dstack([g, nd.gaussian_filter(m.astype(float), 0.6) * 255]), name + ".png")
    hole |= nd.binary_dilation(m, iterations=2) & (X >= x0) & (X < x1)
glass = np.median(g[890:900, 655:660].reshape(-1, 3), axis=0)
base = g.copy()
base[hole] = glass
save(base, "s5g-plate.png")
print("s5 wings", int(hole.sum()), glass)

# SHOT 10: the pot (from the "before" picture, no hands over it), the glasses and the girl's hands as layers, so that
# the pot can sway on its rope when the glasses land
bf, af = load("pot-shot-10-before-2.png"), load("pot-shot-10-glasses.png")
wall = np.median(bf[740:900, 760:840].reshape(-1, 3), axis=0)
box = (X > 470) & (X < 722) & (Y > 62) & (Y < 712) & ~((X < 502) & (Y < 443)) & ~((X < 494) & (Y < 466)) & ~((X < 484) & (bf[..., 0] - bf[..., 2] > 170))
lab, _ = nd.label((np.sqrt(((bf - wall) ** 2).sum(-1)) > 30) & box)
pot = nd.binary_fill_holes(lab == lab[640, 594])
save(np.dstack([bf, nd.gaussian_filter(pot.astype(float), 0.7) * 255]), "s10-pot.png")
new = (np.abs(af - bf).max(-1) > 42) & nd.binary_dilation(pot, iterations=3)
dark = (af.sum(-1) < 400) & (af[..., 0] > af[..., 1] + 12) & (X > 498) & (X < 700) & (Y > 495) & (Y < 600)
dark &= ~((X < 524) & (Y < 535))
specs = nd.binary_dilation(dark, iterations=1)
hook = (X > 496) & (X < 510) & (Y > 503) & (Y < 520) & (np.abs(af - bf).max(-1) > 40)
specs |= hook
save(np.dstack([af, nd.gaussian_filter(specs.astype(float), 0.6) * 255]), "s10-specs.png")
# the hands have the colour of the clay, so their outlines are traced by hand (tenths of a grid at 425, 450)
from PIL import ImageDraw
UPPER = [(0, 37.5), (10, 28.5), (31, 10), (54, 11), (64, 20), (66, 30), (64, 33), (55, 35), (49, 37), (39, 38.5), (30, 43), (22, 46), (16, 46), (11, 52), (13, 56), (0, 72)]
LOWER = [(0, 116), (45, 100), (53, 97), (64, 78), (73, 68.5), (85, 66), (97, 63), (96.5, 74), (93, 75), (93, 84), (90, 87), (85, 90), (83, 93), (87, 97), (80, 104), (70, 110), (62, 114), (54, 119), (54, 125), (25, 139), (0, 139)]
draw = Image.new("L", (1080, 1920), 0)
for p in (UPPER, LOWER):
    ImageDraw.Draw(draw).polygon([(425 + x, 450 + y) for x, y in p], fill=255)
hands = np.asarray(draw) > 0
save(np.dstack([af, nd.gaussian_filter(hands.astype(float), 0.6) * 255]), "s10-hands.png")
bare = af.copy()
rope = (X > 493) & (X < 720) & (Y > 380) & (Y < 480)  # stray pixels beside the knots
bare[(nd.binary_dilation(pot | specs, iterations=4) | rope) & (Y > 60) & (X > 470)] = wall
save(bare, "s10-plate.png")
print("s10 pot", int(pot.sum()), "specs", int(specs.sum()), "hands", int(hands.sum()))

# SHOT 10B: the look down through the lens: the room without the wire, the wire alone, and the lens as a mask
ln = load("pot-shot-10b-lenses-2.png")
wall = np.median(ln[100:300, 400:700].reshape(-1, 3), axis=0)
wire = (ln.sum(-1) < 330) & (ln[..., 0] > ln[..., 1] + 14) & ((X - 540) ** 2 + (Y - 1090) ** 2 > 200**2)
wire = nd.binary_closing(nd.binary_dilation(wire, iterations=2), iterations=3)
inside = nd.binary_fill_holes(wire)
lab, _ = nd.label(inside & ~wire)
inside = nd.binary_dilation(lab == lab[1300, 540], iterations=8)
save(np.dstack([ln, nd.gaussian_filter(wire.astype(float), 0.7) * 255]), "s10b-wire.png")
save(np.dstack([np.full_like(ln, 255), nd.gaussian_filter(inside.astype(float), 0.7) * 255]), "s10b-mask.png")
gone = nd.binary_dilation(wire, iterations=4)
idx = nd.distance_transform_edt(gone, return_distances=False, return_indices=True)
room = ln[idx[0], idx[1]]
# the generated picture has a faint darker square round the fire: level the wall there
sq = (np.sqrt(((room - wall) ** 2).sum(-1)) < 34) & (np.abs(X - 540) < 190) & (np.abs(Y - 1090) < 170)
room[sq] = np.median(room[1290:1330, 480:600].reshape(-1, 3), axis=0)
save(room, "s10b-room.png")
print("s10b lens", int(inside.sum()), "wire", int(wire.sum()))

# SHOT 14: the father's palm keyed off the green, and the empty night of frame 0 (no hand, no king) to stand behind it
p = load("pot-shot-14-palm-2.png")
other = np.maximum(p[..., 0], p[..., 2])
al = 1 - np.clip((p[..., 1] - other - 12) / 110, 0, 1)
p[..., 1] = np.minimum(p[..., 1], other + 4)
save(np.dstack([p, al * 255]), "palm14.png")
H = 1252  # the horizon in shot 1
night = load("pot-shot-02-night-plate.png")
col = np.zeros((1920, 3))
col[:H] = np.median(s1[:H, 270:340], axis=1)
col[:420] = np.median(s1[:420, 200:700], axis=1)
col[H:] = np.median(night[1217:1217 + 1920 - H, 700:760], axis=1) if 1217 + 1920 - H <= 1920 else np.median(night[1920 - (1920 - H):, 700:760], axis=1)
col[H:H + 12] = col[H + 12]  # not the white line of the horizon
sm = np.vstack([nd.gaussian_filter1d(col[:H], 25, axis=0, mode="nearest"), nd.gaussian_filter1d(col[H:], 40, axis=0, mode="nearest")])
empty = np.repeat(sm[:, None, :], 1080, axis=1)
strip = s1[H - 34:H + 3, 408:498]
tiles = np.concatenate([strip, strip[:, ::-1]] * 7, axis=1)[:, :1080]
empty[H - 34:H + 3] = tiles
save(empty, "s14-night.png")
print("s14", al.mean())

# SHOT 12A: the girl's raised hand and sleeve as a layer over the picture with them painted out
g = load("pot-shot-12a-girl.png")
wall = np.median(g[600:760, 60:300].reshape(-1, 3), axis=0)
lab, _ = nd.label((np.sqrt(((g - wall) ** 2).sum(-1)) > 34) & (X < 300))
hand = nd.binary_fill_holes(lab == lab[1000, 194])
save(np.dstack([g, nd.gaussian_filter(nd.binary_dilation(hand, iterations=1).astype(float), 0.7) * 255]), "s12a-hand.png")
gone = nd.binary_dilation(hand, iterations=5)
idx = nd.distance_transform_edt(gone, return_distances=False, return_indices=True)
near = g[idx[0], idx[1]]
fill = np.dstack([nd.gaussian_filter(near[..., k], 9) for k in range(3)])
fill[np.sqrt(((fill - wall) ** 2).sum(-1)) > 30] = wall
g[gone] = fill[gone]
save(g, "s12a-plate.png")
print("s12a hand", int(hand.sum()))

# SHOT 9: the spider on its thread as a layer, painted out of the plate
w = load("pot-shot-09-wait-4.png")
near = (X > 866) & (X < 948) & (Y > 70) & (Y < 622)
spider = near & (w.sum(-1) < 150)
save(np.dstack([w, nd.gaussian_filter(nd.binary_dilation(spider, iterations=1).astype(float), 0.7) * 255]), "s9-spider.png")
gone = nd.binary_dilation(spider, iterations=5)
idx = nd.distance_transform_edt(gone, return_distances=False, return_indices=True)
near = w[idx[0], idx[1]]
w[gone] = np.dstack([nd.gaussian_filter(near[..., k], 5) for k in range(3)])[gone]
save(w, "s9-wait.png")
print("s9 spider", int(spider.sum()))
