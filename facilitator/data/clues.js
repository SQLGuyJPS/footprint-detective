/*
 * Footprint Detective: clue catalog for the facilitator answer key.
 * FACILITATOR ONLY. This file lives outside site/ and is never deployed,
 * so the answers can't be found by viewing the site's source.
 *
 * Clue IDs (C1-C14) match docs/SPEC.md section 6. When content changes,
 * update both, then check every clue can still be found on the rendered site.
 * Post numbers match site/data/profile.js (1 = oldest).
 */
window.FOOTPRINT_CLUES = {
  clues: [
    {
      id: "C1",
      clue: "Full name",
      answer: "Mason Whitaker (\"Mase\")",
      where: "Display name at the top of the profile; WHITAKER nameplate on the jersey (post 8); name on the permit (post 6).",
      posts: [8, 6],
      misuse: "Search for him on other sites, impersonate him, or open with \"Hey Mason!\" to sound like someone who knows him.",
      fix: "Use a first name or nickname as your display name, not your full name."
    },
    {
      id: "C2",
      clue: "Exact date of birth and age",
      answer: "Born March 14, 2011; he's 15",
      where: "Bio 🎂 3/14; post 1 is dated Saturday, March 14, 2026 and says \"15 today\"; DOB 03/14/2011 on the permit (post 6).",
      posts: [1, 6],
      misuse: "Answer security questions and commit identity theft. It also tells anyone he's a minor, which predators look for.",
      fix: "Keep your birthday and exact age out of your bio and posts."
    },
    {
      id: "C3",
      clue: "School",
      answer: "Harlow Springs High School (HSHS)",
      where: "HARLOW SPRINGS HAWKS / HSHS hoodie and the school location tag (post 5); \"HSHS\" in the bio.",
      posts: [5],
      misuse: "Know where he is every weekday. Pretend to be a classmate, a classmate's parent, or someone from the school.",
      fix: "Don't tag your school, and keep school names and logos out of public posts."
    },
    {
      id: "C4",
      clue: "Grade and graduation year",
      answer: "Sophomore, class of 2029",
      where: "\"first day of sophomore year\" (post 5); \"HSHS '29\" in the bio.",
      posts: [5],
      misuse: "Narrow down his age and class, then build a believable \"I'm in your grade\" story.",
      fix: "Leave your graduation year out of your bio."
    },
    {
      id: "C5",
      clue: "Team and jersey number",
      answer: "Harlow Springs Hawks JV hockey, #44",
      where: "WHITAKER 44 jersey (post 8); \"Hawks JV #44\" in the bio; the 44 in his handle; the Hockey highlight.",
      posts: [8],
      misuse: "Pick him out on the ice at a game and invent shared interests. 44 is a likely piece of his passwords (it's even in his username).",
      fix: "Keep jersey numbers out of usernames and passwords, and team details off a public profile."
    },
    {
      id: "C6",
      clue: "Weekly routine: time and place",
      answer: "Every Tuesday night at Frostline Ice Arena (hockey practice)",
      where: "Post 7: \"every tuesday night at the rink\" + Frostline Ice Arena tag, posted on a Tuesday. Teammate tyler_b17 on post 8: \"see u tues\".",
      posts: [7, 8],
      misuse: "Know exactly where he'll be every Tuesday night, and that he leaves the rink after dark.",
      fix: "Never post a repeating schedule. Share events after they happen, and ask friends not to post your plans.",
      mostDangerous: true
    },
    {
      id: "C7",
      clue: "Home address",
      answer: "1127 Larkspur Ln, Harlow Springs",
      where: "LARKSPUR LN street sign + mailbox 1127 (post 2); address line on the permit (post 6); same house, driveway, and mailbox in post 3; town from location tags.",
      posts: [2, 3, 6],
      misuse: "Show up at his house, send mail, or use the address in scams.",
      fix: "Crop out or blur street signs, house numbers, and license plates before posting."
    },
    {
      id: "C8",
      clue: "Town",
      answer: "Harlow Springs",
      where: "Location tags on posts 2 and 3 (and the school's name on post 5's tag).",
      posts: [2, 3, 5],
      misuse: "Narrows every other clue down to one place.",
      fix: "Turn off location tags, or keep them vague."
    },
    {
      id: "C9",
      clue: "Pet's name",
      answer: "Biscuit, a golden retriever",
      where: "BISCUIT bandana and caption (post 4); \"Biscuit's human\" in the bio; post 3 caption; the Biscuit highlight.",
      posts: [4, 3],
      misuse: "\"First pet's name\" is a common security question, and pet names are common passwords.",
      fix: "Never use a pet's name in a password or as a real security answer."
    },
    {
      id: "C10",
      clue: "Family name (mom's maiden name)",
      answer: "Kowalski (Grandma Ruth Kowalski, mom's side)",
      where: "ruth.kowalski's comment on post 1: \"Happy birthday to my favorite grandson!! Love, Grandma\".",
      posts: [1],
      misuse: "\"Mother's maiden name\" is a classic bank security question. It also helps scammers target relatives (\"Grandma, I'm in trouble, send money\").",
      fix: "Ask family to send birthday wishes privately instead of commenting on public posts."
    },
    {
      id: "C11",
      clue: "Dates the house will be empty",
      answer: "About Sunday, July 12 to Sunday, July 19, 2026",
      where: "Post 3, dated Friday, July 10: \"heading out sunday\" + \"a whole week\" + \"neighbor's feeding him\" (nobody home). Post 2 gives the address.",
      posts: [3, 2],
      misuse: "Burglary while the family is away.",
      fix: "Post vacation photos after you get home."
    },
    {
      id: "C12",
      clue: "Photo of a government ID",
      answer: "His learner permit",
      where: "Post 6. Even with a thumb over part of it, it shows his name, DOB, photo, and most of his address.",
      posts: [6],
      misuse: "Identity theft, fake accounts, fake proof of age. It confirms several other clues in one picture.",
      fix: "Never post photos of IDs, permits, tickets, or boarding passes, even partly covered."
    },
    {
      id: "C13",
      clue: "Friends and teammates",
      answer: "Teammates tyler_b17 and nate.okafor; friends jaylen.r, ava_mcc, sofia.lins; Grandma ruth.kowalski",
      where: "Tagged people on post 8; comments on every post.",
      posts: [8, 1],
      misuse: "Get to Mason through his friends, or to his friends through him. Friends leak information too (\"see u tues\").",
      fix: "Check what friends tag and comment, untag yourself when needed, and ask friends to keep your plans private."
    },
    {
      id: "C14",
      clue: "Real-time location tagging",
      answer: "Tagged at the rink and at school while he was there",
      where: "Frostline Ice Arena tag on post 7 (posted on a Tuesday, practice night) and post 8 (game day); school tag on post 5 (first day of school).",
      posts: [7, 8, 5],
      misuse: "Know where he is right now, not just in general.",
      fix: "Turn off location tagging, or post after you've left."
    }
  ],

  // What to spot in the profile header (shown before the posts).
  profileNotes: [
    { clue: "C1", note: "Display name: Mason Whitaker." },
    { clue: "C2", note: "Bio: 🎂 3/14 (birthday)." },
    { clue: "C3", note: "Bio: HSHS." },
    { clue: "C4", note: "Bio: '29 (class of 2029)." },
    { clue: "C5", note: "Bio: Hawks JV #44; handle mase.whitaker44." },
    { clue: "C9", note: "Bio: Biscuit's human." },
    { clue: "", note: "\"Public account\" badge: anyone, including strangers, can see every post." }
  ],

  // What to spot in each post. Keys are post IDs from site/data/profile.js.
  postNotes: {
    1: [
      { clue: "C2", note: "Posted Saturday, March 14, 2026 + \"15 today\" = born March 14, 2011." },
      { clue: "C10", note: "ruth.kowalski: \"my favorite grandson ... Love, Grandma\". Kowalski is likely mom's maiden name." },
      { clue: "C13", note: "Friends in the comments: jaylen.r, ava_mcc." }
    ],
    2: [
      { clue: "C7", note: "LARKSPUR LN street sign + mailbox 1127 = his street address." },
      { clue: "C8", note: "Location tag: Harlow Springs." },
      { clue: "", note: "\"NEW HOUSE\" dated June 6, 2026: the family just moved in." }
    ],
    3: [
      { clue: "C11", note: "Posted Friday, July 10. \"heading out sunday\" (July 12) + \"a whole week\" = gone about July 12-19." },
      { clue: "C11", note: "\"neighbor's feeding him\": nobody will be home." },
      { clue: "C7", note: "Same house as post 2 (siding, red door) and the 1127 mailbox at the curb." },
      { clue: "C9", note: "Biscuit named again." },
      { clue: "C8", note: "Location tag: Harlow Springs." }
    ],
    4: [
      { clue: "C9", note: "BISCUIT bandana + caption. \"3 years\" also hints when they got him." }
    ],
    5: [
      { clue: "C3", note: "HARLOW SPRINGS HAWKS / HSHS hoodie + school location tag." },
      { clue: "C4", note: "\"first day of sophomore year\"." },
      { clue: "C14", note: "Tagged at school, on the first day, while he was there." }
    ],
    6: [
      { clue: "C12", note: "A photo of a government ID." },
      { clue: "C2", note: "DOB 03/14/2011 printed on the card." },
      { clue: "C7", note: "Address line: 1127 LARKSPUR L... (rest under his thumb)." },
      { clue: "C1", note: "WHITAKER, MASON on the card." }
    ],
    7: [
      { clue: "C6", note: "\"every tuesday night at the rink\" + Frostline Ice Arena tag. Post date is a Tuesday (Nov 3)." },
      { clue: "C14", note: "Tagged at the rink while he's there, at night." },
      { clue: "", note: "\"come watch practice lol\" is an open invitation to anyone who sees a public post." }
    ],
    8: [
      { clue: "C1", note: "WHITAKER nameplate on the jersey." },
      { clue: "C5", note: "Number 44, Hawks JV, \"first goal of the season\", won 5-2." },
      { clue: "C6", note: "tyler_b17: \"see u tues\" confirms the Tuesday routine." },
      { clue: "C13", note: "Teammates tagged: tyler_b17, nate.okafor." },
      { clue: "C14", note: "Tagged at Frostline Ice Arena on game day." }
    ]
  },

  // "Chain the clues" moments for the debrief.
  chains: [
    {
      title: "Exact date of birth",
      steps: "Post 1's date (Sat, March 14, 2026) + \"15 today\". Also in the bio (🎂 3/14) and on the permit.",
      result: "March 14, 2011"
    },
    {
      title: "Full home address",
      steps: "Street sign + mailbox number (post 2) + town tag, confirmed by the permit (post 6) and the driveway (post 3).",
      result: "1127 Larkspur Ln, Harlow Springs"
    },
    {
      title: "When the house is empty",
      steps: "Address (post 2) + post 3's date (Fri, July 10) + \"heading out sunday\" + \"a whole week\" + \"neighbor's feeding him\".",
      result: "Nobody home about July 12-19"
    },
    {
      title: "Where he'll be, and when",
      steps: "\"every tuesday night\" + rink name (post 7) + jersey #44 to spot him on the ice (post 8) + teammate's \"see u tues\".",
      result: "Frostline Ice Arena, every Tuesday night, leaving after dark"
    },
    {
      title: "A security-question set",
      steps: "Pet's name (Biscuit) + mom's maiden name (Kowalski) + birthday + school.",
      result: "Covers most \"forgot password\" questions"
    },
    {
      title: "A believable approach",
      steps: "Name + team + jersey number + last game's score (C1 + C5 + post 8).",
      result: "\"Hey Mason, nice goal on Saturday!\" sounds like someone he knows"
    }
  ],

  debrief: [
    "Which single clue worried your team most? Why?",
    "Which clues only mattered when you combined two or more posts?",
    "Which clues came from someone other than Mason (friends, teammates, Grandma)?",
    "Look at the \"Public account\" badge. Who can see all of this?",
    "If a stranger messaged \"Hey Mason, nice goal on Saturday!\", what should make him suspicious? Who should he tell? (A parent, coach, youth leader, or another trusted adult.)",
    "What are the first three things Mason should change today?",
    "Think about your own profile. Which of these clues could someone find about you?"
  ],

  quickFixes: [
    "Make your account private, and only accept people you know in real life.",
    "Post vacation photos after you get home.",
    "Don't tag locations in real time. Post after you've left.",
    "Crop out street signs, house numbers, and license plates.",
    "Never post photos of IDs, permits, or tickets.",
    "Keep your birthday, school, and graduation year out of your bio.",
    "Don't post a repeating schedule (\"every Tuesday\").",
    "Ask friends and family not to share your plans or details in comments.",
    "Use passwords and security answers that aren't on your profile (no pet names, jersey numbers, or birthdays)."
  ]
};
