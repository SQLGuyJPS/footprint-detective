#!/usr/bin/env bash
# Build the offline copy of the site: site/ plus a START-HERE note, zipped.
# Only site/ goes in; facilitator material never does.
# Usage (from the repo root): bash .github/scripts/build-offline-zip.sh [output-dir]
set -euo pipefail

OUT_DIR="${1:-dist}"
NAME="footprint-detective"
ZIP="footprint-detective-offline.zip"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT

mkdir -p "$OUT_DIR"
OUT_DIR="$(cd "$OUT_DIR" && pwd)"

cp -R site "$STAGE/$NAME"
find "$STAGE/$NAME" \( -name '.gitkeep' -o -name '.DS_Store' -o -name 'Thumbs.db' \) -delete

VERSION="${GITHUB_REF_NAME:-local}"
COMMIT="$(git rev-parse --short HEAD 2>/dev/null || echo unknown)"

cat > "$STAGE/$NAME/START-HERE.txt" <<EOF
FOOTPRINT DETECTIVE: offline copy of the Snapgram profile
Version: $VERSION (commit $COMMIT)

Snapgram is a fictional site made for the Footprint Detective workshop.
Mason and everything on it are made up.

HOW TO OPEN IT
1. Unzip this file first. (Windows: right-click, then "Extract All".
   Mac: double-click the zip.) Opening the page from inside the zip
   without extracting it may not show the photos.
2. Open the "$NAME" folder and double-click index.html.
   It opens in your web browser (Chrome, Edge, Safari, or Firefox).
3. No internet is needed. Nothing is sent anywhere.

TIPS
- To show one post on the projector, add #post-3 (any number 1-8)
  to the end of the address in the browser's address bar.
- To swap in a real photo, save it in assets/photos/ with the same
  name as the placeholder but ending in .jpg (for example
  post-02-new-house.jpg). It replaces the placeholder automatically.
- You can copy this whole folder to a USB stick or another laptop.

Facilitator materials (answer key and worksheet) are not in this zip.
Print them from the facilitator folder of the project before the session.
EOF

rm -f "$OUT_DIR/$ZIP"
(cd "$STAGE" && zip -q -r -X "$OUT_DIR/$ZIP" "$NAME")
echo "Built $OUT_DIR/$ZIP ($(wc -c < "$OUT_DIR/$ZIP") bytes)"
