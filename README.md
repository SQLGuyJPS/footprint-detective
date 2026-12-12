# footprint-detective

This repo is for the PATHS Technology Session 2 activity, "Footprint Detective". It contains the code for a fake social media website and user profile that illustrates how much information a bad actor can glean from social media and why it's important to limit how much you share.

Everything in this project is fictional: the platform ("Snapgram"), the teen (`@mase.whitaker44`), his town, school, and rink.

## Quick start

- **Offline:** open `site/index.html` in any browser. You can copy the `site/` folder to a USB stick or laptop, or use the offline zip (see Publishing).
- **Local server:** `cd site && python3 -m http.server 8000`, then visit http://localhost:8000.
- **Facilitator printouts:** open `facilitator/answer-key.html` and `facilitator/worksheet.html` and print them.

## Swapping in real photos

Save each AI-generated photo as `site/assets/photos/<slot>.jpg` (for example `post-02-new-house.jpg`). It replaces the placeholder automatically. See [docs/photo-prompts.md](docs/photo-prompts.md) for slot names and generator prompts.

## Publishing (GitHub Pages and offline zip)

Only `site/` is ever published. `facilitator/` and `docs/` stay in the repo.

- **One-time setup:** in the repo's Settings > Pages > Build and deployment, set Source to **GitHub Actions**.
- **Deploy:** every push to `main` runs [.github/workflows/pages.yml](.github/workflows/pages.yml). It checks `site/` first (no answers, no external requests, noindex tag and notice on every page), then deploys it to https://sqlguyjps.github.io/footprint-detective/. To redeploy without a change, open the Actions tab, pick "Publish site", and choose Run workflow on `main`.
- **Offline zip:** every run also builds `footprint-detective-offline.zip` (the site plus a START-HERE note). Download it from the run's Artifacts section in the Actions tab (kept 30 days). For a permanent download link, push a version tag, and the zip is attached to a GitHub Release:

  ```bash
  git tag v1.0 && git push origin v1.0
  ```

- **Check before you push:** run the same safety check locally with `bash .github/scripts/check-site.sh`, and build the zip with `bash .github/scripts/build-offline-zip.sh dist`.

The repo is public, so the site address is public too. It is kept out of search engines (noindex tag and `robots.txt`), but anyone with the link can open it.

## Docs

- [docs/SPEC.md](docs/SPEC.md): project spec, persona, posts, and clue catalog
- [docs/photo-prompts.md](docs/photo-prompts.md): image generator prompts and photo swap steps
- [CLAUDE.md](CLAUDE.md): working rules for this repo

> Status: phases 1-6 are built (profile site, post detail view, placeholder art, answer key, worksheet, Pages workflow and offline zip). Next: swap in the AI photos (phase 7).
