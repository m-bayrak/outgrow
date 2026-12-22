# Handover · parables · 2026-12-22 · claude · cmy/parables-02-rough-251caa

## Now
- Version `01` "The Pebbles" is published. Version `02`, **The pot above the fire**: the picture is whole, 22.0 s, `PotDraft`, half-resolution draft v4 (`src/claude/out/b1/PotFilm-half-v4.mp4`). The voice is still the Kokoro placeholder, there are no sound effects.
- The owner has seen v4 and moves on to the final voice; no further notes on the picture so far. Nothing is pushed, no PR: the owner decides when.

## Approved
- Two cuts: SUBSCRIBE (YouTube, universal) and FOLLOW (Instagram: voice "Meanwhile, follow.", caption FOLLOW / A NEW STORY EVERY WEEK). The switch is made together with the final voice (owner, 2026-12-22).
- The final voice is one ElevenLabs take of one narrator, made by the owner, cut by us (BRIEF, 2026-12-16).
- Sound is ASMR only: close, real materials; no whistles, slides, pops, gulps or wordless voices.
- Framed look, captions above the frame (white line, orange line); the turn is full screen on red.
- No final line: the film ends on the coin and loops into frame 0.

## Files
- `src/claude/src/pot/film.ts`: shot lengths (`SHOTS`, `AT`) and voice cues (`LINES`, `c07` / `c07f`). The clock of the film.
- `src/claude/src/pot/Batch1.tsx`: the whole film. `Call` holds AIM / SLAP; the SUBSCRIBE caption and the filter `l.cut !== "follow"` near the end are hard-coded. `src/Root.tsx`: `PotDraft`.
- `src/claude/src/pot/Turn2.tsx`: the red turn. `src/claude/scripts/prep-pot-b1.py`: all picture layers.
- `tools/lines-02.json`, `tools/voice-over.py` (placeholder), `tools/cut-voice.py` (one take into lines).
- `prompts/2026-12-16-pebbles-voice-elevenlabs.md`: how the voice of 01 was ordered. `src/claude/audio/`: the mix of 01.
- `ideas/2026-12-21-pot-script-v4.md`: the script (its times are older than `film.ts`).

## How
- In `src/claude/`: `pnpm -s lint`; `npx remotion bundle src/index.ts --out-dir=build`; `npx remotion render build PotDraft out/b1/x.mp4 --scale=0.5 --codec=h264 --crf=20` (about 25 s, `--frames=a-b` for a part); still: `npx remotion still build PotDraft out/b1/x.png --frame=N --scale=0.5`.
- Layers: `uv run -q --with pillow --with numpy --with scipy python scripts/prep-pot-b1.py`.

## Next
1. The text and settings for the owner's ElevenLabs take (all lines, both "subscribe" and "follow").
2. Cut it, fit `LINES` and the cuts to it; the paw lands on the word in each version (placeholder: "subscribe" 1.56 s, "follow" 1.26 s for the whole line).
3. The FOLLOW switch as a prop and a second composition. 4. ASMR sound and the mix. 5. Full renders of both cuts. Publishing only on the owner's word.

## Traps
- c04 lasts 1.63 s in a 1.5 s shot: it starts 0.05 s early and c05 0.12 s late. Check overlaps after every change of length.
- `public/pot/`, `public/voice/`, `out/`, `build/` are git-ignored: they exist only in this worktree.
- zsh does not split `$VAR` in loops. The agent cannot hear: measure, say so, let the owner listen.
- To the owner: Ukrainian, short; Codex tasks as one ready message with the full repo path; saved prompts say `<repo>`.
- Do not push `claude/parables-concept-frames-3ca41e` (local paths in its history); run `scripts/check-branch.sh` before any push.
