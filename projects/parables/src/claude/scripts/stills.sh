#!/usr/bin/env bash
# Render frame 0 of each named composition into out/stills/<comp>.png.
# Usage: scripts/stills.sh Comp1 [Comp2 ...]
set -euo pipefail
cd "$(dirname "$0")/.."
npx remotion bundle src/index.ts --out-dir=build --log=error >/dev/null
mkdir -p out/stills
for c in "$@"; do
  npx remotion still build "$c" "out/stills/$c.png" --frame="${FRAME:-0}" --log=error
  echo "out/stills/$c.png"
done
