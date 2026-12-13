#!/bin/sh
# Copy a kart-engine checkout into this repo's engine/ folder.
# Usage: tools/sync-engine.sh [path-to-kart-engine]   (default: ../kart-engine)
set -e
SRC="${1:-../kart-engine}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
rm -rf "$HERE/engine"
mkdir -p "$HERE/engine"
cp -R "$SRC/src" "$SRC/vendor" "$SRC/VERSION" "$HERE/engine/"
echo "Synced engine $(cat "$HERE/engine/VERSION") from $SRC"
