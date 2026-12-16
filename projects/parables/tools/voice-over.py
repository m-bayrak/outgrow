import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
import os
d = os.path.expanduser("~/tools/kokoro/")
k = Kokoro(d + "kokoro-v1.0.onnx", d + "voices-v1.0.bin")
out, speed = sys.argv[1], float(sys.argv[2])
lines = [
 ("a01", "Both black. She noticed.", 0.6),
 ("a02", "Pick white: debt forgiven. Black: marry the king.", 0.3),
 ("a03", "Refuse: Dad's jailed.", 0.4),
 ("a04", "She picked one. And dropped it.", 0.5),
 ("a05", "\"Show us the one left.\"", 0.6),
 ("a06", "Black.", 0.5),
 ("a07", "He'd promised one of each.", 0.3),
 ("a08", "So hers was white.", 0.6),
 ("a09", "Unless His Majesty fancied confessing.", 0.4),
 ("a10", "Debt forgiven.", 0.3),
 ("a11", "Wedding cancelled.", 0.6),
 ("a12", "He fixed the game.", 0.3),
 ("a13", "She changed the question.", 0.0),
]
t, parts, sr, rows = 0.0, [], 24000, []
for i, text, gap in lines:
    a, sr = k.create(text, voice="bm_george", speed=speed, lang="en-gb")
    sf.write(f"{out}/{i}.wav", a, sr)
    dur = len(a) / sr
    rows.append({"id": i, "start": round(t, 2), "dur": round(dur, 2), "text": text})
    parts += [a, np.zeros(int(gap * sr), dtype=a.dtype)]
    t += dur + gap
sf.write(f"{out}/narration.wav", np.concatenate(parts), sr)
json.dump(rows, open(f"{out}/timing.json", "w"), indent=1)
for r in rows: print(f'{r["start"]:6.2f}  {r["dur"]:5.2f}  {r["text"]}')
print("total", round(t, 2))
