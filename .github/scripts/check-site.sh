#!/usr/bin/env bash
# Pre-publish safety check for site/ (the only folder that gets deployed).
# Fails if answers, external requests, or data collection could ship to teams.
# Run locally from the repo root: bash .github/scripts/check-site.sh
set -euo pipefail

SITE="site"
fail=0
problem() { echo "FAIL: $*"; fail=$((fail + 1)); }
ok() { echo "ok:   $*"; }

[ -d "$SITE" ] || { echo "FAIL: no $SITE/ folder (run from the repo root)"; exit 1; }

# 1. Facilitator material must never be inside site/.
leaked=$(find "$SITE" \( -iname 'answer-key*' -o -iname 'worksheet*' -o -iname 'clues.js' -o -path '*facilitator*' \) -print)
if [ -n "$leaked" ]; then problem "facilitator files inside $SITE/:"$'\n'"$leaked"; else ok "no facilitator files in $SITE/"; fi

# 2. No answer-key content in site text files (code, data, markup, SVG).
answers=$(grep -rniE 'FOOTPRINT_CLUES|misuse|maiden name|identity theft|security question|burglar|predator' "$SITE" || true)
if [ -n "$answers" ]; then problem "answer-key wording in $SITE/:"$'\n'"$answers"; else ok "no answer-key wording in $SITE/"; fi

# 3. Every HTML page keeps the noindex tag and the fictional-site notice.
before=$fail
while IFS= read -r page; do
  grep -q '<meta name="robots" content="noindex, nofollow">' "$page" || problem "$page is missing the robots noindex meta tag"
  grep -q 'Snapgram is a fictional site made for the Footprint Detective workshop' "$page" || problem "$page is missing the fictional-site notice"
done < <(find "$SITE" -name '*.html')
if [ "$fail" -eq "$before" ]; then ok "noindex tag and notice on every HTML page"; fi

# 4. robots.txt disallows everything.
if grep -qx 'Disallow: /' "$SITE/robots.txt" 2>/dev/null; then ok "robots.txt disallows all"; else problem "$SITE/robots.txt must contain 'Disallow: /'"; fi

# 5. No external URLs. The SVG namespace (xmlns) is an identifier, not a request.
external=$(grep -rnoE '(https?:)?//[A-Za-z0-9.-]+\.[A-Za-z]{2,}[^"'"'"' )<>]*' "$SITE" \
  --include='*.html' --include='*.js' --include='*.css' --include='*.svg' \
  | grep -v 'www.w3.org/2000/svg' | grep -v 'www.w3.org/1999/xlink' || true)
if [ -n "$external" ]; then problem "external URLs in $SITE/:"$'\n'"$external"; else ok "no external URLs"; fi

# 6. No fetch, modules, storage, cookies, forms, or beacons (also keeps file:// working).
apis=$(grep -rnE 'fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|document\.cookie|<form|type="module"|^\s*import |\bimport\(' "$SITE" \
  --include='*.html' --include='*.js' || true)
if [ -n "$apis" ]; then problem "network, module, storage or form use in $SITE/:"$'\n'"$apis"; else ok "no fetch, modules, storage, cookies or forms"; fi

# 7. Every photo slot has its placeholder SVG.
before=$fail
for slot in avatar post-01-birthday post-02-new-house post-03-lake-trip post-04-biscuit \
            post-05-hoodie post-06-permit post-07-rink post-08-jersey; do
  [ -f "$SITE/assets/photos/$slot.svg" ] || problem "missing placeholder $SITE/assets/photos/$slot.svg"
done
if [ "$fail" -eq "$before" ]; then ok "all 9 placeholder SVGs present"; fi

# 8. Real photos should stay small for church Wi-Fi (warning only).
while IFS= read -r jpg; do
  size=$(wc -c < "$jpg")
  if [ "$size" -gt 409600 ]; then echo "warn: $jpg is $((size / 1024)) KB (aim for under 400 KB)"; fi
done < <(find "$SITE/assets/photos" -iname '*.jpg')

if [ "$fail" -ne 0 ]; then echo "Site check FAILED. Nothing was published."; exit 1; fi
echo "Site check passed."
