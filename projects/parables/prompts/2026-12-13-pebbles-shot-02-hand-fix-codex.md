---
date: 2026-12-13
author: codex
tool: Codex image generation (built-in image_gen)
used_for: ["f2a2"]
---

# Pebbles SHOT 2 — Codex's prompts for the hand fix on A

The owner saw that the hand in concept A (`pebbles-shot-02-a-side-view.png`) had wrong anatomy: fingers fanning out of the back of the hand with no knuckles, no thumb, the ring on the knuckle. Claude wrote a targeted correction (in the session, not stored); Codex expanded it into the two edits below. Result: `references/images/pebbles-shot-02-a2-hand-fix.png`.

## Prompt

```text
Built-in image_gen

Edit this existing vertical 2x2 illustration in place. ONLY replace the four malformed peach hands and their rings with ONE newly designed anatomically correct adult RIGHT hand copied identically four times at the same wrist anchors. Preserve entire rest of source, including exact layout, black outer negative space, angled white contours, sleeves and cuffs, environments, two black falling stones and motion strokes per panel, all containers and colours. No text. Do NOT keep existing malformed fingers. Completely redraw hand anatomy WITHIN each original hand region.
The forearm arrives from upper right. Show the BACK of the hand, palm down. Broad uninterrupted plane of back of hand extending leftwards from cuff, relaxed wrist. Four distinct angular knuckles form a gently diagonal row LEFT of the palm. FOUR slim parallel, slightly spread, gracefully bent fingers all reaching DOWN-LEFT from that row, each with two visible articulations, knuckle then proximal finger segment then two angled bends and tapered tip. The fingertips follow a natural staggered arc. NO fingers pointing back toward sleeve. A separate SHORT THUMB projects below the palm ON THE LOWER RIGHT near the wrist, bent inward toward falling pebbles, clearly separated by a web from the long index. Exactly FIVE tips total. Across the image from far/upper left to near/lower right: short little finger, RING FINGER wearing a band, longest middle finger, index finger, then short opposing thumb rooted back by wrist. Ring belongs to SECOND finger counting from little-finger edge, NOT thumb/index, NOT on knuckle or palm. Show narrow skin gap between knuckle and ring. Wide lemon yellow #f2c230 ring wraps around the proximal segment of that one finger just distal to its base knuckle, with two small white accents. Keep B1/F elongated editorial flat-colour geometry and thin dark angular line accents. No realistic nails or rendering. This is the moment after releasing the stones. Reuse EXACT SAME corrected hand drawing, size, finger spread, band placement, position relative to airborne stones in every panel. Keep every other element locked. Vertical 9:16.

Final ring edit using the corrected hand and original grid
The FIRST image is the target to edit. SECOND image is reference for the yellow ring ONLY. On the first image redraw the yellow jewelry on all four hands as a slightly wider lemon-yellow band bearing a pair of distinctive parallel white bars like the second image's band. Both bright white stripes should be clearly separated, like a small white pause-button symbol made of two equal white rectangles side by side, on each yellow ring. Keep the rings on the SAME ring fingers as in the FIRST picture, with same 4 fingers and thumb and exactly the first image's pose. Preserve everything else from image 1 including all the surrounding artwork, four panels, black stones, costumes and backgrounds. No lettering.
```
