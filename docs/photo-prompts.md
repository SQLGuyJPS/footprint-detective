# Photo Prompts

Paste-ready prompts for the image generator, one per photo slot. The site shows a placeholder SVG for each slot until a real photo is added.

## How to swap in a photo

1. Generate the image. **Square, 1080×1080**, saved as **JPG**, under about 400 KB if possible.
2. Name it after its slot, for example `post-02-new-house.jpg`.
3. Put it in `site/assets/photos/`, next to the matching `.svg`.
4. Reload the page. The JPG replaces the placeholder automatically, with no code changes.

To go back to the placeholder, delete or rename the JPG.

## Ground rules for every image

- **Made-up people only.** Don't upload photos of real teens (including youth group members) as references, and don't ask for a lookalike of anyone real.
- Keep **the same teen across all photos**: a 15-year-old boy with short wavy brown hair and a friendly grin. If your generator supports a "character reference" or "consistent character" feature, use the avatar image as the reference for the rest.
- Make it look like a **casual phone photo**, not a studio shot: natural light, slightly imperfect framing.
- **Check the text in every image.** Generators often misspell signs and jersey letters. The clue text must be exact (table below). If it comes out wrong, fix it in an image editor, or tell Claude which slot needs an HTML text overlay.
- No real brand logos, real school names, or real state IDs.

| Slot | Text that must be readable and exact |
|---|---|
| post-02-new-house | Street sign `LARKSPUR LN`; mailbox `1127` |
| post-05-hoodie | `HARLOW SPRINGS HAWKS` and/or `HSHS` |
| post-06-permit | Card heading `LEARNER PERMIT`; `DOB 03/14/2011` (address can be partly hidden by a thumb) |
| post-07-rink | Building sign `FROSTLINE ICE ARENA` |
| post-08-jersey | Nameplate `WHITAKER` and number `44` on the back |
| post-04-biscuit | Bandana or tag `BISCUIT` (optional; the caption already names him) |

## Prompts

### avatar

> Casual smartphone selfie of a friendly 15-year-old boy with short wavy brown hair, smiling, wearing a plain green hoodie, outdoors in soft daylight, face centered, square crop, realistic photo, not a real person.

### post-01-birthday

> Overhead smartphone photo of a homemade chocolate birthday cake on a kitchen table with lit candles shaped like the number "15", balloons and paper plates around it, warm indoor lighting, festive and casual, square crop, realistic photo.

### post-02-new-house

> Smartphone photo of a happy 15-year-old boy with short wavy brown hair giving a thumbs up on the front lawn of a modest two-story suburban house with a moving truck in the driveway. On the corner behind him is a green street sign that clearly reads "LARKSPUR LN". A black mailbox by the curb shows the house number "1127" in large white numbers. Sunny summer afternoon, square crop, realistic photo.

### post-03-lake-trip

> Smartphone photo of a packed family SUV in a suburban driveway with the rear hatch open, filled with coolers, duffel bags, fishing rods and life jackets, a golden retriever sitting next to it looking sad, early morning summer light, square crop, realistic photo.

### post-04-biscuit

> Smartphone photo of a happy golden retriever wearing a blue bandana with the name "BISCUIT" printed on it, sitting on a living room rug with a party hat and a dog bone, warm natural light, square crop, realistic photo.

### post-05-hoodie

> Mirror selfie of a 15-year-old boy with short wavy brown hair in a bedroom, holding a phone, wearing a green and gold hoodie printed with "HARLOW SPRINGS HAWKS" and a hawk mascot, backpack on one shoulder, morning light, first day of school vibe, square crop, realistic photo.

### post-06-permit

> Close-up smartphone photo of a teenager's hand holding a newly issued driver learner permit card. The card is a simple, generic, made-up design (no real state name, seal, or barcode) with the heading "LEARNER PERMIT", a small photo of a smiling teen boy, and "DOB 03/14/2011" clearly visible. The thumb partly covers the address line. Car steering wheel blurred in the background, square crop, realistic photo.

### post-07-rink

> Smartphone photo taken at dusk outside the entrance of a community ice rink building with a lit sign reading "FROSTLINE ICE ARENA", a hockey equipment bag and two hockey sticks leaning on a bench in the foreground, parking lot lights, square crop, realistic photo.

### post-08-jersey

> Smartphone photo of a teen ice hockey player seen from behind, skating on an indoor rink after a game, arms raised in celebration, wearing a green and gold jersey with the name "WHITAKER" and the number "44" large on the back, helmet on, teammates and boards blurred in the background, arena lighting, square crop, realistic photo.
