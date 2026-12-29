# Handover · parables · 2026-12-29 · claude · cmy/parables-02-rough-251caa

## Now
- Version `01` "The Pebbles" is published. Version `02`, **The pot above the fire**, is finished: 22.0 s, final voice, sound, two full renders in `src/claude/out/final/` (git-ignored). The owner approved the picture, the voice and the sound.
- Version 02 is in `project.json` and `docs/` (SUBSCRIBE cut), committed on this branch. Not pushed, no PR: waits for the owner's word.

## Approved
- Two cuts: `PotFilm` (SUBSCRIBE, YouTube and universal) and `PotFilmFollow` (FOLLOW, Instagram).
- The voice: one ElevenLabs take, "Tom - Dramatic Storyteller", take A.
- The sound: ASMR, synthesized, plus one recorded wind (CC0, link in `references/REFERENCES.md`). Glint: two crystal edges. The coin in the palm stays as it is.

## Files
- `src/claude/src/pot/film.ts`: the clock (`SHOTS`, `AT`, `BEAT`, `LINES`), read by the picture and the sound.
- `src/claude/src/pot/Batch1.tsx`: the whole film; props `cut`, `sound`. `src/Root.tsx`: the compositions.
- `src/claude/audio/pot-score.ts`: the sounds, one group per shot, each with its own seed. `audio/render-pot.mjs`: the mix.
- `tools/cut-voice.py` with `tools/cuts-02.json`: the take into lines.

## How
- In `src/claude/`: `node audio/render-pot.mjs subscribe`, `… follow` (mixes), `--map` (list of sounds); `npx remotion bundle src/index.ts --out-dir=build`; `npx remotion render build PotFilm out/final/x.mp4 --codec=h264 --crf=18`.
- A change of sound only: put the new mix under an existing render with ffmpeg, no new render of the picture.

## Next
1. On the owner's word: a branch `claude/parables-02-pot` with the local path in `fa230c8` cut out of the history (as for 01), `scripts/check-branch.sh`, push, PR; then the master as a release `parables-02`, if asked.
2. For Instagram: closed captions on; Meta's voice translation refuses videos with sound effects.

## Traps
- Noise reads as a rustle to the owner: robes, air, water. Keep it low and rare, or use a real recording. Rising ticks, ringing clay and rope creaks can sound cartoonish.
- Notes on a sample are not approval: do only them, then ask before going on. When a note is unclear, name the times and ask.
- `public/pot/`, `public/voice/`, `out/`, `build/` are git-ignored: they exist only in this worktree.
- The agent cannot hear: measure, say so, let the owner listen. To the owner: Ukrainian, short.
- Do not push this branch as it is: `fa230c8` holds a local path. Do not push `claude/parables-concept-frames-3ca41e` (local paths in its history).
