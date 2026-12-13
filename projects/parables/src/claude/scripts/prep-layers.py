"""Prepare generated layers for Remotion: key the green, measure, fix.

Usage: python prep-layers.py <dir>
  <dir>/raw/*.png  layers on #00ff00 (backgrounds without green are copied as they are)
  <dir>/png/*.png  written: keyed layers (ffmpeg chromakey=0x00ff00:0.30:0.04, no despill,
                   which would turn the lemon ring orange)
  <dir>/png/*-front.png   for layers listed in FRONT: the part in front of the mouth
  <dir>/png/*-inside.png  for layers listed in INSIDE: the see-through areas enclosed by
                   the outlines (keyed pixels not reachable from the image border), white;
                   the code tints them
Prints each layer's size and the bounding box of its visible pixels, for the code.
Needs Pillow and numpy.
"""

import subprocess
import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

INSIDE = {"pebbles-f2-show-container", "pebbles-f2-court-container"}
# the drum's plum stand and crank vanish on the plum game-show set: darken them
DARKEN = {"pebbles-f2-show-container": 0.45}


def bag_front(im: np.ndarray) -> np.ndarray:
    """The velvet bag below the top of its pink front rim (the last pink run in a column)."""
    r, g, b, a = (im[..., i].astype(int) for i in range(4))
    pink = (a > 128) & (r > 190) & (g < 130) & (b > 90)
    h, w = a.shape
    front = np.ones((h, w), bool)
    for x in range(w):
        ys = np.nonzero(pink[:, x])[0]
        if len(ys) == 0:
            continue
        gaps = np.nonzero(np.diff(ys) > 1)[0]
        top = ys[gaps[-1] + 1] if len(gaps) else ys[0]
        front[:top, x] = False
    return front


def envelope_front(im: np.ndarray) -> np.ndarray:
    """The envelope's front panel and its fold lines, below the line where the flap
    opens (y 565): everything there but the darker brown inside."""
    front = (im[..., 3] > 128) & (im[..., 0].astype(int) >= 200)
    front[:565] = False
    return front


# The part of an opaque container in front of its mouth: drawn again over the pebbles,
# so they fall in, not behind.
FRONT = {"pebbles-f2-palace-container": bag_front, "pebbles-f2-office-container": envelope_front}


def key(src: Path, dst: Path) -> None:
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-i", str(src), "-vf",
         "chromakey=0x00ff00:0.30:0.04,format=rgba", str(dst)],
        check=True,
    )


def enclosed(alpha: np.ndarray) -> np.ndarray:
    """Transparent pixels that the border cannot reach through transparent pixels."""
    h, w = alpha.shape
    clear = alpha < 16
    seen = np.zeros_like(clear)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if clear[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if clear[y, x] and not seen[y, x]:
                seen[y, x] = True
                q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and clear[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True
                q.append((ny, nx))
    return clear & ~seen


def main(root: Path) -> None:
    out = root / "png"
    out.mkdir(exist_ok=True)
    for src in sorted((root / "raw").glob("*.png")):
        name = src.stem
        dst = out / src.name
        if name.endswith("-bg"):
            Image.open(src).convert("RGB").save(dst)
        else:
            key(src, dst)
        im = np.array(Image.open(dst).convert("RGBA"))
        if name in DARKEN:
            r, g, b = (im[..., i].astype(int) for i in range(3))
            plum = (im[..., 3] > 16) & (r > g + 40) & (b > g) & (r < 200)
            im[plum, :3] = (im[plum, :3] * DARKEN[name]).astype(np.uint8)
            Image.fromarray(im).save(dst)
        if name in FRONT:
            front = FRONT[name](im)
            part = im.copy()
            part[~front] = 0
            Image.fromarray(part).save(out / f"{name}-front.png")
        if name in INSIDE:
            m = enclosed(im[..., 3])
            tint = np.zeros_like(im)
            tint[m] = (255, 255, 255, 255)
            Image.fromarray(tint).save(out / f"{name}-inside.png")
        ys, xs = np.nonzero(im[..., 3] > 16)
        h, w = im.shape[:2]
        print(f'  "{name}": {{ size: [{w}, {h}], box: [{xs.min()}, {ys.min()}, {xs.max() + 1}, {ys.max() + 1}] }},')


if __name__ == "__main__":
    main(Path(sys.argv[1]))
