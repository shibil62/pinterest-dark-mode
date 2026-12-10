#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(grep -oP '"version":\s*"\K[^"]+' src/manifest.json)
mkdir -p dist
OUT="dist/pinterest-dark-mode-v${VERSION}.zip"
rm -f "$OUT"
(cd src && zip -qr "../$OUT" . -x "*.DS_Store")
echo "Created $OUT"
