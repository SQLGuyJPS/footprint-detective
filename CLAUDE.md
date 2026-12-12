# CLAUDE.md

Guidance for Claude (and anyone else) working in this repo.

## What this is

**Footprint Detective**: a fictional social media profile ("Snapgram", user `@mase.whitaker44`) used in a teen cyber-safety workshop at a church. Teams look through the profile, list every personal detail they can find, then discuss how a scammer or predator could misuse each one.

**The full spec is in `docs/SPEC.md`. Read it before making changes.** The persona, the posts, and the clue catalog (C1–C14) are defined there and are the source of truth for content.

## Hard rules

1. **Everything is fictional.** No real people, real teens' photos, real schools, real businesses, or real addresses tied to the persona.
2. **No real platform branding.** Snapgram's logo, colors, and icons are original. Don't copy logos, colors, icons, or layout details that identify Instagram, Snapchat, TikTok, or any other real app (no Snapchat yellow or ghost, no Instagram gradient or camera glyph).
3. **No external requests.** No CDNs, web fonts, analytics, embeds, or third-party scripts. Use system fonts and inline SVG.
4. **No data collection.** No forms, cookies, or storing user input. Like/follow buttons may toggle visually only.
5. **Must run from `file://`.** No build step. No `fetch()` of local files and no ES module imports: load data as `<script src="data/....js">` files that set a `window.` global.
6. **Answers stay out of `site/`.** Only `site/` is deployed. Clue explanations and the answer key live in `facilitator/`. Don't put misuse explanations in site markup, comments, or data.
7. **The fake learner's permit** must be an obviously made-up design: no real state name, seal, layout, or barcode.
8. **Keep it age-appropriate.** Predator risks are named plainly but never graphically.
9. **Every page keeps the fictional-site notice** and `<meta name="robots" content="noindex, nofollow">`.

## Layout

```
site/                     # What teams see. The ONLY folder that gets deployed.
  index.html              # Profile page (grid + post detail view)
  css/                    # Stylesheets
  js/                     # Vanilla JS (no modules)
  data/profile.js         # Persona, posts, comments: window.FOOTPRINT
  assets/photos/          # <slot>.svg placeholders; <slot>.jpg real photos (override)
  assets/icons/           # Inline-able SVG icons, logo
  robots.txt              # Disallow all
facilitator/              # Not deployed. Printable facilitator materials.
  answer-key.html
  worksheet.html
  data/clues.js           # Clue catalog + misuse + fixes: window.FOOTPRINT_CLUES
.github/
  workflows/pages.yml     # Checks site/, deploys it to GitHub Pages, builds the offline zip
  scripts/                # check-site.sh (pre-publish safety check), build-offline-zip.sh
docs/
  SPEC.md                 # Project spec (source of truth)
  photo-prompts.md        # Image generator prompts + photo swap steps
```

## Conventions

- Plain HTML, CSS, and ES2017+ vanilla JS. No frameworks or dependencies.
- CSS: custom properties for the theme (`--hf-accent`, and so on), mobile-first media queries, and a `@media print` block on the facilitator pages.
- Photo slots are named `avatar` and `post-NN-<slug>` (see the table in the spec). Pages load `<slot>.jpg` and fall back to `<slot>.svg` on error. Keep that behavior so the workshop lead can swap photos without editing code.
- Post IDs are 1–8 in date order (1 is the oldest). The grid shows newest first.
- Clue IDs (`C1`…`C14`) are shared between `docs/SPEC.md` and `facilitator/data/clues.js`. When content changes, update both and check that each clue can still be found on the rendered page.
- Captions should sound like a real 15-year-old: lowercase, emoji, "lol". Keep it clean.
- Keep clues subtle. Don't put exact dates or clock times in captions ("heading out sunday", not "gone july 12-19"; "tuesday night", not "6pm"). Readers should work them out from post dates and context.
- No stranger or grooming comments on the site. That topic is covered in the facilitator's debrief.

## Running and checking

- Quick look: open `site/index.html` in a browser.
- Local server: `cd site && python3 -m http.server 8000`, then open http://localhost:8000.
- Before calling UI work done, check it both from `file://` and over HTTP, at 390 px, 768 px, 1280 px, and 1920 px widths. Playwright and Chromium are available in the cloud dev environment for screenshots.
- Make sure the network panel shows no requests leaving the site.
- Run `bash .github/scripts/check-site.sh` before pushing. The deploy workflow runs the same check and refuses to publish if it fails.

## Scope reminders

In scope now: the profile site, 8 posts, placeholder SVGs, the answer key, and the worksheet.
Later and optional, **don't build unless asked**: reveal mode, the "after" locked-down profile.
