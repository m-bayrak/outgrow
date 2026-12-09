# Straight Nail — work log

Append-only. Every agent adds an entry when it finishes a piece of work (format in `AGENTS.md`). Read the latest entries before starting.

## 2026-12-07 · claude · claude/straight-nail
- Set up the project from `inbox/2026-12-07-straight-nail/` (brief agreed with the owner earlier that day): `BRIEF.md` with story, words, art direction, planned beats and seven decisions; seven Codex concept frames in `references/images/` with rows in `REFERENCES.md`; the source illustration listed as external, not stored.
- The frames are studies `f1a`–`f7` in `project.json` (group "Concept frames"); web copies in `docs/media/straight-nail/studies/`, site data rebuilt. The site does not link a project without versions yet, so they appear only once version 01 exists.
- The Codex prompts behind the frames were not in the inbox note, so `prompts/` is empty. Inbox folder removed.
- Open: the source link; then 6 stills in code as one contact sheet (both line-1 frames and the finale with words), one revision round.

## 2026-12-07 · claude · claude/straight-nail-stills
- New Remotion project `src/claude/` (1080 × 1920, 60 fps): composition `NailFrames` with six coded key frames — (1) spark drawing board, nails and hammer, handle converging into the spark; (2) left nail bowing, contact colour on the bend, wave through the board, spark on the middle nail; (3) freeze: symmetric bows, hammer raised, the tear, line 1a; (4) impact "light, not cracks": pulse down the nail from the visible head, board sag and orange wave, line 1b with a ripple; (5) threads fanning from the nail head, white lines following, hammer gone; (6) wings on the orange nail stem with `Don't bend.` / `Draw your own` / `picture.` (only Draw orange).
- `scripts/stills.sh` renders the frames and `out/sheet.png`; the sheet is in `references/images/claude-stills-01-sheet.jpg`. Deterministic (same checksum on re-render), `pnpm lint` clean.
- Choices to confirm: line 1 is ~50 px, not 64–70 px (at that size "THE MORE HONEST YOU ARE," does not fit the width) and sits at 72–75.5 % of the height, at the edge of the bottom safe zone; finale words at 59–75 %, so the camera pulls back to 0.7 and the wings stop at ~8 % from the top.
- Fonts load from Google Fonts at render time; a first render may time out on a slow connection, just rerun.
- Open: the owner's one round of revisions on the sheet, then the half-resolution draft.
- Owner approved how the finale words arrive (spark strike for "Don't bend.", spark writing "Draw your own picture." and resting as the full stop); recorded in the BRIEF decisions.
- Owner approved the stills sheet as it is (no revisions); next stage: the half-resolution motion draft.

## 2026-12-07 · claude · claude/straight-nail-draft
- Motion draft: composition `StraightNail` (27 s, 60 fps) in `src/claude/`, every frame `film(frame / 60)` from the new `src/timeline.ts`; it passes through the six approved key frames (`NailFrames` still renders them unchanged). Half-res renders are `out/draft-01.mp4` (first pass) and `out/draft-02.mp4` (shown to the owner); not committed.
- Beats: spark draws board, nails, hammer (0–2.5 s); four accelerating hits bow the side nails (2.9–5.65 s); freeze with tear, line 1a, a second bow of the bent nails, wind-up (7–10 s); impact with crash punch, light down the nail, line 1b stamped (10.05 s); hammer trembles, is thrown spinning out of frame, line 1 sinks away (11.5–12.9 s); camera dives into the nail (zoom ≈ 22, fine inner lines fade in), the drop strikes a waist of lines twice and breaks through on the third, orange floods the nail (13–16 s); pull out, threads and wings (16–20.6 s); the two thread sparks merge on the head, dive down the stem and burst "Don't bend.", then write "Draw your own picture." and park as the full stop (21.1–24.8 s); breathing hold with light climbing the stem (to 27 s).
- Code: `nail.ts` gains draw-in, head pop, inner lines, pinch and lens; `board.ts` draw-in; `hammer.ts` pose helpers (`lerpPose`, `swing`, `hammerPoint`) and draw-in; `wings.ts` wingbeat and `wingTip`; `Words.tsx` line 1 reveal/stamp/sink and the finale burst plus writing spark. `pnpm lint` clean; the same frame renders to the same checksum.
- Self-review fixed the dead stretches in the freeze, after the impact, before the dive and in the final hold.
- Open: the owner's round of revisions. Known edges: the impact punch briefly lifts the hammer top out of the frame; inside the nail the lines fill the whole frame, the drop and waist stay above the bottom safe zone; the wind-up touches ~7 % from the top.
- Owner approved the draft with no revisions. Final rendered at 1080 × 1920, 60 fps, crf 18 (master in `src/claude/out/final-01.mp4`, not committed); web copy and poster (26 s) in `docs/media/straight-nail/01-claude-straight-nail.{mp4,jpg}`; version `01` added to `project.json`, site data rebuilt, README row updated, decision recorded in BRIEF.
- Open: the master as a GitHub Release when the owner asks; sound if wanted; push and PR when the owner asks.

## 2026-12-07 · claude · claude/straight-nail-sound
- Sound for the film: `src/claude/audio/` (`dsp.ts`, `master.ts`, `render.mjs` from the skill's reference audio; new `score.ts`), rendered to `src/claude/public/straight-nail-sfx.wav` and played by `StraightNail` with `<Html5Audio>`. Effects only, all in D, every cue timed from `E` (timeline.ts) and `WORDS`; `WORDS` moved to `src/wordTimes.ts` so Node can import it (`Words.tsx` re-exports it). `node audio/render.mjs --map` prints the sound map.
- Cues: glass note at the spark's birth; short pencil strokes for board, nails and hammer, a wooden tick as each head pops; swish, fingertip knock with crackle and a soft creak for each of the four hits; drops for the tear; quiet pencil for line 1a; the decisive knock and two glass bells following the light down; thickening crackle as the hammer trembles; a spinning rustle falling in pitch to the right as it is thrown; a breath into the dive, muffled knocks at the waist; a thin shell cracking, a breath out and rising glass bells at the breakthrough; kalimba rising for threads and wings; knock, bell and kalimba for "Don't bend.", pencil letters, a glass full stop; a quiet kalimba note as the light band reaches the head.
- Checks: −14.0 LUFS integrated, true peak −1.5 dBFS in the WAV and −2.1 in the web copy; two renders identical byte for byte; audio of the rendered mp4 cross-correlates with the WAV at 0 ms. Limiter takes up to ~5 dB on the impact and the breakthrough only.
- Owner review: five clips, then the full half-res draft. One revision: the opening's long pencil lines sounded like hiss, so lines are now quick short strokes (lesson added to `skills/outgrow-style/references/lessons.md`).
- Published version 02 "With sound" (parent 01): master `src/claude/out/final-02.mp4` (not committed), web copy and poster `docs/media/straight-nail/02-claude-with-sound.{mp4,jpg}`, `project.json`, site data, README row, BRIEF decision.
- Open: masters of 01 and 02 as GitHub Releases when the owner asks; push and PR when the owner asks.

## 2026-12-07 · claude · claude/straight-nail-masters
- Masters of versions 01 and 02 attached to GitHub Releases `straight-nail-01` (tag on ca9293b, silent) and `straight-nail-02` (tag on 3c1d9b7, with sound); `master` links added to both versions in `project.json`, site data rebuilt.

## 2026-12-08 · claude · claude/opening-ending-rules
- From the owner's YouTube Shorts report (first 13 h of three shorts, incl. this film): Straight Nail held viewers best (73 % average view) but lost the most in the first second (36 % stayed to watch), where lines slide in for ~2 s; Break the Shape lost viewers on its call-to-action tail. Two rules agreed with the owner and added to `STYLE.md` (*Opening and ending*), `skills/outgrow-style/SKILL.md`, its `references/style.md` and `references/recipes.md` (Pacing): frame 0 is already action; end within 3 s of the final words, no call-to-action screen.
- Open: apply both rules to the next piece; re-check the numbers at 7 days, the 13-hour sample is small.

## 2026-12-09 · claude · claude/linkedin-notes
- Recorded the owner's LinkedIn results (Straight Nail: 1,033 impressions in 5 h) and the rules taken from them in the root `PUBLISHING.md`: post formula, hashtags, cover, timing and cadence.
- Open: re-check Straight Nail impressions at 72 h (2026-12-12); next post planned for Tuesday 2026-12-15.
