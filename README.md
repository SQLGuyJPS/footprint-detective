# footprint-detective

This repo is for the PATHS Technology Session 2 activity, "Footprint Detective". It contains the code for a fake social media website and user profile that illustrates how much information a bad actor can glean from social media and why it's important to limit how much you share.

Everything in this project is fictional: the platform ("Snapgram"), the teen (`@mase.whitaker44`), his town, school, and rink.

## Quick start

- **Offline:** open `site/index.html` in any browser. You can copy the `site/` folder to a USB stick or laptop.
- **Local server:** `cd site && python3 -m http.server 8000`, then visit http://localhost:8000.
- **Facilitator printouts:** open `facilitator/answer-key.html` and `facilitator/worksheet.html` and print them.

## Swapping in real photos

Save each AI-generated photo as `site/assets/photos/<slot>.jpg` (for example `post-02-new-house.jpg`). It replaces the placeholder automatically. See [docs/photo-prompts.md](docs/photo-prompts.md) for slot names and generator prompts.

## Docs

- [docs/SPEC.md](docs/SPEC.md): project spec, persona, posts, and clue catalog
- [docs/photo-prompts.md](docs/photo-prompts.md): image generator prompts and photo swap steps
- [CLAUDE.md](CLAUDE.md): working rules for this repo

> Status: phases 1-5 are built (profile site, post detail view, placeholder art, answer key, worksheet) and verified. Next: the GitHub Pages workflow and offline zip (phase 6).
