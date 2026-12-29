"""Cut one ElevenLabs take into the lines of a film.

The take is one file with a pause after each line. Inside a line the pauses are tightened to fit the cut; a line may be
sped up a little (pitch kept). Levels are evened out over the whole take first. Needs ffmpeg.
Run from src/claude: uv run --with numpy --with soundfile python ../../tools/cut-voice.py public/voice/raw/tom-1.mp3 public/voice
Film 02 has its cuts in a file, given last: ... public/voice/raw/pot-tom-a.mp3 public/voice ../../tools/cuts-02.json
"""
import json
import subprocess
import sys

import numpy as np
import soundfile as sf

src, out = sys.argv[1], sys.argv[2]
SR = 48000
# line: (tempo, [(start, end, pause after)]), seconds in the take "Tom - Dramatic Storyteller", 2026-12-16, take 1
LINES = {
    "a01": (1.05, [(0.06, 1.11, 0.14), (1.63, 2.61, 0)]),
    "a02": (1.07, [(3.76, 4.51, 0.06), (4.75, 5.62, 0.20), (6.13, 6.69, 0.06), (6.97, 7.92, 0)]),
    "a03": (1.05, [(8.80, 9.56, 0.08), (10.02, 10.90, 0)]),
    "a04": (1.0, [(11.84, 12.52, 0.05), (13.03, 13.42, 0.06), (13.50, 14.11, 0)]),
    "a05": (1.0, [(15.00, 16.05, 0)]),
    "a06": (1.0, [(16.94, 17.37, 0)]),
    "a07": (1.0, [(18.26, 19.71, 0)]),
    "a08": (1.0, [(20.32, 21.97, 0)]),
    "a09": (1.0, [(22.98, 24.79, 0.16), (25.03, 25.62, 0)]),
    "a10": (1.0, [(26.80, 27.71, 0)]),
    "a11": (1.0, [(28.12, 29.39, 0)]),
    "a12": (1.0, [(30.15, 31.29, 0)]),
    "a13": (1.0, [(31.96, 33.55, 0)]),
}
if len(sys.argv) > 3:
    LINES = json.load(open(sys.argv[3]))
PAD = 0.03  # s kept on each side of a piece, faded

level = f"{out}/raw/_level.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-ac", "1", "-af", "highpass=f=70,acompressor=threshold=-30dB:ratio=3:attack=8:release=160:makeup=2,loudnorm=I=-16:TP=-2:LRA=7", "-ar", str(SR), level], check=True)
a, _ = sf.read(level)
for name, (tempo, pieces) in LINES.items():
    parts = []
    for s, e, gap in pieces:
        i, j = max(0, int((s - PAD) * SR)), min(len(a), int((e + PAD) * SR))
        p = a[i:j].copy()
        f = int(PAD * SR)
        p[:f] *= np.linspace(0, 1, f)
        p[-f:] *= np.linspace(1, 0, f)
        parts += [p, np.zeros(int(gap * SR))]
    y = np.concatenate(parts)
    path = f"{out}/{name}.wav"
    if tempo == 1.0:
        sf.write(path, y, SR)
    else:
        sf.write(f"{out}/raw/_t.wav", y, SR)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{out}/raw/_t.wav", "-af", f"atempo={tempo}", "-ar", str(SR), path], check=True)
    d = sf.info(path).duration
    r = sf.read(path)[0]
    print(f"{name} {d:.2f} s  rms {20 * np.log10(np.sqrt((r**2).mean())):.1f} dB  peak {20 * np.log10(np.abs(r).max()):.1f} dB")
