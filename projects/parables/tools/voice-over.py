# Kokoro placeholder voice: one wav per line, plus narration.wav and timing.json.
# Usage: voice-over.py <lines.json> <out-dir> <speed>
# lines.json: [{"id", "text", "gap" (s of silence after), "voice" (optional, default bm_george)}]
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
d = os.path.expanduser("~/tools/kokoro/")
k = Kokoro(d + "kokoro-v1.0.onnx", d + "voices-v1.0.bin")
lines, out, speed = json.load(open(sys.argv[1])), sys.argv[2], float(sys.argv[3])
os.makedirs(out, exist_ok=True)
t, parts, sr, rows = 0.0, [], 24000, []
for l in lines:
    a, sr = k.create(l["text"], voice=l.get("voice", "bm_george"), speed=speed, lang="en-gb")
    on = np.flatnonzero(np.abs(a) > 0.01)  # trim Kokoro's own silence, keep 40 ms either side
    a = a[max(0, on[0] - int(0.04 * sr)): on[-1] + int(0.04 * sr)]
    sf.write(f'{out}/{l["id"]}.wav', a, sr)
    dur = len(a) / sr
    rows.append({"id": l["id"], "start": round(t, 2), "dur": round(dur, 2), "text": l["text"]})
    parts += [a, np.zeros(int(l["gap"] * sr), dtype=a.dtype)]
    t += dur + l["gap"]
sf.write(f"{out}/narration.wav", np.concatenate(parts), sr)
json.dump(rows, open(f"{out}/timing.json", "w"), indent=1)
for r in rows: print(f'{r["start"]:6.2f}  {r["dur"]:5.2f}  {r["text"]}')
print("total", round(t, 2))
