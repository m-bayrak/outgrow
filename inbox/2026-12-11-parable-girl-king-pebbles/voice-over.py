import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
import os
d = os.path.expanduser("~/tools/kokoro/")
k = Kokoro(d + "kokoro-v1.0.onnx", d + "voices-v1.0.bin")
out, speed = sys.argv[1], float(sys.argv[2])
lines = [
 ("l01", "Black pebble — she marries the king.", 0.25),
 ("l02", "White — her father's debt is gone.", 0.5),
 ("l03", "\"A fair game,\" says the king.", 0.6),
 ("l04", "But she saw him pick up two black ones.", 0.7),
 ("l05", "Refuse — her father goes to prison.", 0.3),
 ("l06", "Call him a cheat — she goes with him.", 0.6),
 ("l07", "So she plays.", 0.9),
 ("l08", "Oops.", 0.8),
 ("l09", "\"Never mind. The one left in the bag will tell us which I drew.\"", 0.6),
 ("l10", "It's black.", 0.3),
 ("l11", "So hers was white.", 0.0),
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
