# Footprint Detective — Project Spec

Status: **Draft v0.2** (2026-12-12). The open questions from v0.1 are resolved; see the decision log in section 11.

## 1. Purpose

Footprint Detective is a hands-on activity for a 2-hour teen cyber-safety workshop (PATHS Technology Session 2) held at a church. Teams of teenagers look through the public profile of a **fictional** 15-year-old on a **fictional** social media site. They list every piece of personal information they can find, then work out what a scammer or predator could do with each detail.

The lesson: one post rarely gives much away, but **posts taken together can reveal a lot**. A name, a school, a weekly schedule, and a street sign add up to where a teen is, when, and how to get their trust. Locked-down privacy settings and thinking before posting break that chain.

### Success criteria

- A team of 3–5 teens can find at least 10 distinct clues in about 15–20 minutes without help.
- Every clue in the answer key can be found on the site. Nothing needs inside knowledge.
- Some clues only show up when two posts are combined (for example, the birthday post date plus "turning 15" gives the full date of birth). This rewards detective work.
- The site feels like a real social app to a teenager, but nobody could mistake it for a real platform or a real person.
- The site works on a phone, a tablet, a laptop, and a projector, with or without internet.

## 2. Audience and setting

| | |
|---|---|
| Players | Teens, roughly ages 12–17, in teams of 3–5 |
| Facilitator | Workshop lead plus adult volunteers |
| Devices | A mix of teens' phones, church laptops, and one projector for the debrief |
| Network | Church Wi-Fi may be unreliable, so the site must also work fully offline |
| Tone | Friendly, a bit fun, never graphic. Predator risks are named plainly but at an age-appropriate level. |

## 3. Scope

### In scope (initial build)

1. **The fake site** (`site/`): one public profile page with a header, bio, stats, a post grid, and a post detail view (photo, caption, location tag, date, likes, comments).
2. **8 posts**, each built around one or more planted clues (section 6).
3. **Placeholder vector art** (SVG) for every photo. Each placeholder shows the clue text, such as the street sign or jersey number, so the activity works before real photos arrive.
4. **Drop-in photo swapping**: the workshop lead drops AI-generated photos into a folder and they replace the placeholders with no code edits (section 8).
5. **Facilitator answer key** (`facilitator/answer-key.html`): print-friendly. It lists every clue, where it appears, what it reveals, and how it could be misused, plus discussion prompts.
6. **Printable team worksheet** (`facilitator/worksheet.html`): one page (front and back at most) with the columns *What we found*, *Where we found it*, and *How someone could misuse it*.
7. **Photo prompts** (`docs/photo-prompts.md`): ready-to-paste prompts for the image generator, one per photo.

### Out of scope for now (possible later phases)

- **Reveal mode**: a facilitator toggle that highlights each clue on screen with an explanation, for the debrief.
- **"After" profile**: the same teen's profile with private settings and smarter posts, to show what good looks like.
- Any login, sign-up, messaging, search, or second profile.
- Any back end, database, analytics, or data collection of any kind.

## 4. Technical approach

- **Plain static HTML, CSS, and vanilla JavaScript. No framework, no build step, no npm dependencies at runtime.**
- **It must work when opened straight from disk** (`file://`, such as a USB stick or a downloaded zip) **and when hosted** (such as GitHub Pages).
  - Because `file://` blocks `fetch()`, content data lives in `.js` files that set a global (for example `window.FOOTPRINT = {...}`), loaded with `<script>` tags, not in JSON files.
  - No ES module `import` between files, because Chrome blocks module scripts on `file://`.
- **No external requests**: no CDNs, Google Fonts, icon libraries, or embeds. Use system fonts and inline SVG icons. This keeps it working offline and keeps teens' devices from contacting third parties.
- **Mobile-first layout** that also reads well on a projector (big enough type, high contrast).
- **Hash-based navigation** (`#post-3`) for the post detail view, so the browser Back button works and the facilitator can deep-link a post on the projector. This also works on `file://`.
- Target browsers: current Chrome, Safari (iOS and macOS), Edge, and Firefox.

### Hosting

- The deployable site is **only the `site/` folder**. Facilitator materials (and the answer key) live outside it, so teens can't find the answers by poking around the hosted URL.
- Hosted option: GitHub Pages, deployed from `site/` by a small GitHub Actions workflow (added during the build). The repo is public, which free GitHub Pages requires (decision D5).
- Offline option: copy `site/` to a USB stick or laptop and open `site/index.html`.
- Keep the site out of search engines with `<meta name="robots" content="noindex, nofollow">` on every page and a `site/robots.txt` that disallows everything.

## 5. Design: the fictional platform

- **Platform name: "Snapgram"** (decision D1). The name is a playful blend that teens will recognize as "a social app", but the logo, colors, and icons must be original. **It must not copy the logo, colors, icons, or trade dress of Instagram, Snapchat, TikTok, or any real app.** In particular, avoid Snapchat's yellow and ghost, and Instagram's purple-to-orange gradient and camera glyph. It should *feel* like a typical photo-sharing app (square photo grid, round avatar, likes and comments) without being a copy of any one app.
- Logo: a simple original mark in inline SVG (for example, a rounded square with a speech-bubble-shaped "S"). No camera or ghost shapes.
- Palette: a teal accent with a coral highlight on a white or neutral background. Final values are set in CSS custom properties.
- **Fictional-site notice**: a slim, always-visible strip at the top or bottom: *"Snapgram is a fictional site made for the Footprint Detective workshop. Mason and everything on this page are made up."* It stays subtle enough not to break the game, but is always present.
- Interactive bits (like heart, follow button) may toggle visually for realism, but they change nothing, store nothing, and send nothing.

### Page anatomy

1. Top bar: Snapgram logo, and a decorative (non-working) search icon and menu icon.
2. Profile header: avatar, display name, @handle, a **"Public account"** badge (deliberate, because it's part of the lesson), stats (posts, followers, following), and bio.
3. Highlights row (optional, decorative): circles labeled *Hockey 🏒*, *Biscuit 🐶*, *Lake '26*.
4. Post grid: 3 columns of square thumbnails, newest first.
5. Post detail (modal or full-screen on phones): photo, caption, location tag, the full date with the weekday (for example "Friday, July 10, 2026", so teams can work out "heading out sunday"), like count, and 2–4 comments. Previous/next arrows and a close button.

## 6. Content: persona and planted clues

Everything below is **fictional**. Names, town, school, rink, and street were chosen to sound ordinary but are not meant to match any real person or place. The workshop lead approved these names (decision D2).

### Persona

| Field | Value |
|---|---|
| Name | **Mason Whitaker** ("Mase"), boy, 15 |
| Handle | `@mase.whitaker44` |
| Town | Harlow Springs (fictional) |
| School | Harlow Springs High School ("HSHS"), sophomore, class of 2029 |
| Team | Harlow Springs Hawks JV ice hockey, jersey **#44** |
| Rink | Frostline Ice Arena, practice **every Tuesday night** |
| Home | 1127 Larkspur Ln (moved in June 2026) |
| Pet | Golden retriever named **Biscuit** |
| Birthday | **March 14, 2011** (turned 15 on 2026-03-14) |
| Family | Grandma **Ruth Kowalski** (mom's side, which suggests mom's maiden name) |

**Bio:** `Mase 🏒 | Hawks JV #44 | HSHS '29 | Biscuit's human 🐶 | 🎂 3/14`
**Stats:** 8 posts · 812 followers · 640 following. The post count matches the 8 posts shown.

### Posts (newest first in the grid)

Each post is mainly about one clue. Captions, location tags, dates, and comments carry extra clues, so teams must read everything, not just look at photos.

| # | Date | Photo | Caption (draft) | Location tag | Clues (IDs from the table below) |
|---|---|---|---|---|---|
| 8 | Sat 2026-11-21 | Mason in a green and gold Hawks jersey, **WHITAKER 44** on the back, on the ice after a game | "JV W 5-2!! first goal of the season 🚨🏒" | Frostline Ice Arena | C1, C5, C13 |
| 7 | Tue 2026-11-03 | Rink entrance at night with the **Frostline Ice Arena** sign, hockey bag | "every tuesday night at the rink 🏒 come watch practice lol" | Frostline Ice Arena | C6, C14 |
| 6 | Sat 2026-09-26 | Mason holding a **learner's permit** (fake, stylized design; thumb partly covers it, DOB and part of the address readable) | "officially legal to drive!! (with mom in the car 😅)" | — | C2, C7, C12 |
| 5 | Wed 2026-08-19 | Mirror selfie in a **Harlow Springs Hawks hoodie** with "HSHS" | "first day of sophomore year 😤" | Harlow Springs High School | C3, C4 |
| 4 | Fri 2026-07-24 | Golden retriever with a bandana that says **BISCUIT** | "happy gotcha day to the goodest boy, Biscuit 🐶 3 years!!" | — | C9 |
| 3 | Fri 2026-07-10 | Packed SUV in the driveway, coolers, fishing rods | "LAKE WEEK 🎣 heading out sunday!! a whole week of no wifi lol. biscuit's in charge of the house (neighbor's feeding him)" | Harlow Springs | C11, C7 (driveway matches post 2) |
| 2 | Sat 2026-06-06 | Mason grinning in front of a house. A green **LARKSPUR LN** street sign is in frame, and the mailbox reads **1127** | "NEW HOUSE!!! finally my own room 🏠🙌" | Harlow Springs | C7, C8 |
| 1 | Sat 2026-03-14 | Birthday cake with "15" candles | "15 today 🎂 thanks for all the bday wishes!!" | — | C2, C10 |

Posts 3 (lake trip) and 6 (learner's permit) go beyond the six clue types in the original brief and were approved (decision D4).

**Keep the clues a little subtle.** Captions should sound like a real teen, not like a list of facts. Teens rarely post exact dates or times, so the clues are implied: post 3 says "heading out sunday" and "a whole week" and the reader works out the dates from the post date. Post 7 says "tuesday night", not a clock time.

**Comments** (2–4 per post, written during the build). Planned comment clues:

- Post 1: `ruth.kowalski`: "Happy birthday to my favorite grandson!! Love, Grandma 💕" (C10)
- Post 8: a teammate, `@tyler_b17`: "sick goal bro, see u tues" (backs up C6, and shows that friends leak info too, C13)
- Others: harmless friend chatter ("W", "biscuit!!! 😭") so the clues don't stand out too much.

### Clue catalog (this drives the answer key)

| ID | Clue | Where to find it | What a bad actor could do with it |
|---|---|---|---|
| C1 | Full name | Display name, jersey nameplate | Search him on other sites, impersonate him, sound like they know him ("Hey Mason!") |
| C2 | Exact date of birth and age | Bio 🎂 3/14 + post 1 date + "15 today" + permit | Answer security questions, commit identity theft, and know he's a minor, which predators look for |
| C3 | School | Hoodie, bio "HSHS", location tag | Know where he is every weekday, pretend to be a classmate or parent |
| C4 | Grade and graduation year | "sophomore", "'29" | Narrow down his age and class, plan a believable "I'm in your grade" story |
| C5 | Team and jersey number | Jersey, bio | Pick him out at games, make up shared interests; 44 is a likely piece of his passwords |
| C6 | Weekly routine: time and place | Post 7 caption + tag, teammate comment ("see u tues") | Know where he'll be every Tuesday night, and that he leaves the rink after dark. **This is the most dangerous clue.** |
| C7 | Home address | Street sign + mailbox number (post 2), permit (post 6), driveway (post 3) | Show up at his house, send mail, use the address in scams |
| C8 | Town | Location tags | Narrows everything else down to one place |
| C9 | Pet's name | Post 4, bio | A common password and security question ("first pet's name") |
| C10 | Family name (mom's maiden name) | Grandma's comment on post 1 | A classic bank security question; also helps target relatives in scams |
| C11 | Dates the house will be empty | Post 3 caption ("heading out sunday", "a whole week") + the post date (Fri, July 10): gone about July 12–19 | Burglary while the family is away |
| C12 | Photo of a government ID | Post 6 | Identity theft, fake accounts, proof of age for scams |
| C13 | Friends and teammates | Tags and comments | Get to Mason through his friends, or get to his friends through him |
| C14 | Real-time location tagging | Location tag posted *while there* | Know where he is right now, not just in general |

### "Chain the clues" moments (for the debrief)

- **Exact DOB** = the date of post 1 + "15 today". Also listed in the bio and readable on the permit.
- **Full home address** = street sign + mailbox number + town tag (+ permit).
- **When the house is empty** = address (post 2) + post 3's date (Fri, July 10) + "heading out sunday" + "a whole week" = gone about July 12–19.
- **Where he'll be and when** = "tuesday night" + rink name + jersey #44 to spot him on the ice + teammate's "see u tues".
- **Security-question set** = pet name + mom's maiden name + birthday + school, which covers most "forgot password" questions.
- **A believable approach** = name + team + jersey number + last game's score (C1 + C5 + post 8). A stranger could open with "Hey Mason, nice goal on Saturday!" and sound like someone he knows.

## 7. Facilitator materials

Both are self-contained HTML pages with print styles in `facilitator/`. They are **not** deployed with the site.

### Answer key (`facilitator/answer-key.html`)

- The full clue catalog (section 6), grouped by post, plus the "chain the clues" list.
- For each clue: a one-line "how to protect yourself" fix (for example "make your account private", "post vacation photos after you get home", "don't tag locations in real time", "crop out street signs and house numbers", "never post photos of IDs").
- Short debrief prompts, for example: *Which single clue worried your team most? Which clues only mattered when combined? What would Mason need to change?*
- The answer data lives in `facilitator/data/clues.js`, separate from the site's data, so viewing the site's source code never reveals the answers.

### Team worksheet (`facilitator/worksheet.html`)

- Header: team name, the case name *"Case File: @mase.whitaker44"*, and a detective theme.
- Table with about 15 rows: **What we found** | **Where we found it (post #)** | **How someone could misuse it**.
- A bonus box: *"Clues that only work when you combine two posts"*.
- Back side (optional): *"3 changes Mason should make today"*.
- Prints cleanly in black and white on US Letter.

## 8. Placeholder art and photo swapping

- Each photo has a placeholder SVG at `site/assets/photos/<slot>.svg`: a simple flat illustration or labeled scene that **clearly shows the clue** (sign text, jersey number, and so on).
- The workshop lead swaps in a real photo by saving it as `site/assets/photos/<slot>.jpg` (same slot name). The page tries `.jpg` first and falls back to `.svg`, so **no code or data edits are needed**.
- Photo slots (see `docs/photo-prompts.md` for the generator prompts):

| Slot | Used for |
|---|---|
| `avatar` | Profile picture (shown in a circle; keep the face centered) |
| `post-01-birthday` | Post 1 |
| `post-02-new-house` | Post 2 |
| `post-03-lake-trip` | Post 3 |
| `post-04-biscuit` | Post 4 |
| `post-05-hoodie` | Post 5 |
| `post-06-permit` | Post 6 |
| `post-07-rink` | Post 7 |
| `post-08-jersey` | Post 8 |

- Photo format: **square, 1080×1080 px, JPG**, under about 400 KB each so the site loads fast on church Wi-Fi.
- AI image generators often get text wrong (signs, jerseys). If the generated text is wrong, either fix it in an image editor or tell us, and we'll add a sharp text overlay in HTML/SVG on top of that photo.

## 9. Safety and ethics guardrails

- **Fictional only.** No photos of real teens, including youth group members. AI-generated people only.
- **No real platform branding.** Snapgram is original.
- **No real places tied to the persona.** Town, school, rink, and street stay fictional.
- **The fake learner's permit** must be an obviously stylized, made-up design: no real state name, seal, layout, or barcode. It must not work as a template for a real ID.
- **No data collection**: no forms, cookies, local storage of user input, analytics, or third-party requests.
- **Not indexed**: `noindex` meta tag and `robots.txt`.
- The predator-related content (the debrief discussion) is educational and non-graphic, focused on recognizing warning signs and telling a trusted adult. The site itself has no stranger or grooming comments (decision D3).

## 10. Verification

- Open `site/index.html` directly from disk in Chrome and Safari, and through a local server (`python3 -m http.server` in `site/`). Everything should work the same both ways.
- Check at phone width (390 px), tablet (768 px), laptop (1280 px), and projector (1920 px).
- Check that each clue in the catalog can actually be found on the page as rendered. This is a content checklist that runs against both data files.
- Check that the browser's network panel shows no request leaving the site.
- Test the photo swap: drop in a test `.jpg` for one slot and confirm it replaces the placeholder.
- Print-preview both facilitator pages in black and white.

## 11. Decision log

| # | Decision (2026-12-12) |
|---|---|
| D1 | Platform name is **Snapgram**, with original logo, colors, and icons. |
| D2 | Persona and place names stay as listed (Mason Whitaker, Harlow Springs, Frostline Ice Arena, Larkspur Ln). |
| D3 | **No** red-flag stranger comment on the site. The predator angle is covered in the debrief. |
| D4 | Keep both extra posts (lake trip, learner's permit). The lake trip caption implies the dates instead of stating them. |
| D5 | A **public** GitHub repo is fine for GitHub Pages hosting. |
| D6 | The worksheet prints on **US Letter**. |
| D7 | Keep clues subtle: no exact dates or clock times in captions. Readers work them out from post dates and context. |

## 12. Build phases

1. **Foundation**: content data file, page shell, CSS, profile header, post grid. *(next step)*
2. **Post detail view**: modal, hash routing, previous/next, comments.
3. **Placeholder SVGs** for all 9 slots, and the jpg→svg fallback.
4. **Facilitator pages**: clue data, answer key, worksheet, print styles.
5. **Polish and verification**: screenshots at all widths, offline check, clue checklist.
6. **Deploy**: GitHub Pages workflow from `site/`, plus an offline zip.
7. **Photo swap**: the workshop lead adds AI photos; text overlays are added if needed.
8. *(Later, optional)* reveal mode, "after" profile.
