#!/usr/bin/env bash
# Render key frames at the given seconds and tile them into out/sheet.png.
# Usage: [COMP=PlatoCave] [COLS=4] scripts/stills.sh [seconds ...]
# COMP defaults to Theseus.
set -euo pipefail
comp=${COMP:-Theseus}
cd "$(dirname "$0")/.."
[ $# -eq 0 ] && set -- 0 2.6 4.6 6.45 6.9 7.9 9.3 11.1
npx remotion bundle src/index.ts --out-dir=build --log=error >/dev/null
rm -rf out/stills && mkdir -p out/stills
i=1
for s in "$@"; do
  f=$(python3 -c "print(round($s*60))")
  npx remotion still build "$comp" "out/stills/still-$i.png" --frame="$f" --log=error
  i=$((i + 1))
done
n=$((i - 1))
maxc=${COLS:-4}; cols=$(( n < maxc ? n : maxc )); rows=$(( (n + cols - 1) / cols ))
ffmpeg -y -loglevel error -i out/stills/still-%d.png \
  -vf "scale=405:-1,tile=${cols}x${rows}:padding=6:color=0x333333" -frames:v 1 out/sheet.png
echo "out/sheet.png"
