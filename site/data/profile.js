/*
 * Snapgram profile data for @mase.whitaker44.
 * Everything here is fictional and made for the Footprint Detective workshop.
 *
 * Loaded with a plain <script> tag (no fetch, no modules) so the page also
 * works when opened straight from disk.
 *
 * Post IDs are 1-8 in date order (1 is the oldest). The grid shows newest first.
 * Each post's `photo` is a slot name: the page tries assets/photos/<slot>.jpg
 * first and falls back to assets/photos/<slot>.svg.
 */
window.FOOTPRINT = {
  platform: "Snapgram",

  profile: {
    displayName: "Mason Whitaker",
    handle: "mase.whitaker44",
    photo: "avatar",
    isPublic: true,
    bio: "Mase 🏒 | Hawks JV #44 | HSHS '29 | Biscuit's human 🐶 | 🎂 3/14",
    followers: 812,
    following: 640,
    // Decorative highlight circles; `photo` picks the image shown in the ring.
    highlights: [
      { label: "Hockey 🏒", photo: "post-08-jersey" },
      { label: "Biscuit 🐶", photo: "post-04-biscuit" },
      { label: "Lake '26", photo: "post-03-lake-trip" }
    ]
  },

  posts: [
    {
      id: 1,
      photo: "post-01-birthday",
      alt: "A chocolate birthday cake with lit number 1 and 5 candles",
      date: "2026-03-14",
      caption: "15 today 🎂 thanks for all the bday wishes!!",
      location: "",
      likes: 143,
      tagged: [],
      comments: [
        { user: "ruth.kowalski", text: "Happy birthday to my favorite grandson!! Love, Grandma 💕" },
        { user: "jaylen.r", text: "hbd mase 🎉🎉" },
        { user: "ava_mcc", text: "15 😳 ur so old lol" }
      ]
    },
    {
      id: 2,
      photo: "post-02-new-house",
      alt: "Mason giving a thumbs up in front of a house, with a street sign and a mailbox at the curb",
      date: "2026-06-06",
      caption: "NEW HOUSE!!! finally my own room 🏠🙌",
      location: "Harlow Springs",
      likes: 167,
      tagged: [],
      comments: [
        { user: "nate.okafor", text: "yooo thats huge" },
        { user: "sofia.lins", text: "biscuit is gonna love that yard 🥺" },
        { user: "jaylen.r", text: "game night at urs when" }
      ]
    },
    {
      id: 3,
      photo: "post-03-lake-trip",
      alt: "A packed SUV in a driveway with coolers and fishing rods, and a golden retriever sitting beside it",
      date: "2026-07-10",
      caption: "LAKE WEEK 🎣 heading out sunday!! a whole week of no wifi lol. biscuit's in charge of the house (neighbor's feeding him)",
      location: "Harlow Springs",
      likes: 121,
      tagged: [],
      comments: [
        { user: "ava_mcc", text: "jealous 😭" },
        { user: "nate.okafor", text: "bring me back a fish" },
        { user: "sofia.lins", text: "poor biscuit 🥺" }
      ]
    },
    {
      id: 4,
      photo: "post-04-biscuit",
      alt: "A golden retriever in a party hat and a blue bandana that says BISCUIT",
      date: "2026-07-24",
      caption: "happy gotcha day to the goodest boy, Biscuit 🐶 3 years!!",
      location: "",
      likes: 204,
      tagged: [],
      comments: [
        { user: "sofia.lins", text: "biscuit!!! 😭" },
        { user: "jaylen.r", text: "goodest boy fr" },
        { user: "ava_mcc", text: "the hat 😂😂" }
      ]
    },
    {
      id: 5,
      photo: "post-05-hoodie",
      alt: "Mirror selfie of Mason in a green and gold Harlow Springs Hawks hoodie",
      date: "2026-08-19",
      caption: "first day of sophomore year 😤",
      location: "Harlow Springs High School",
      likes: 158,
      tagged: [],
      comments: [
        { user: "nate.okafor", text: "W fit" },
        { user: "ava_mcc", text: "summer went by way too fast 😩" }
      ]
    },
    {
      id: 6,
      photo: "post-06-permit",
      alt: "Mason's hand holding his new learner permit card, thumb over part of it",
      date: "2026-09-26",
      caption: "officially legal to drive!! (with mom in the car 😅)",
      location: "",
      likes: 176,
      tagged: [],
      comments: [
        { user: "jaylen.r", text: "everyone stay off the sidewalks 😂" },
        { user: "sofia.lins", text: "congrats!!! 🚗" },
        { user: "tyler_b17", text: "u can drive me to practice now" }
      ]
    },
    {
      id: 7,
      photo: "post-07-rink",
      alt: "The entrance of the Frostline Ice Arena at night, with a hockey bag and sticks on a bench",
      date: "2026-11-03",
      caption: "every tuesday night at the rink 🏒 come watch practice lol",
      location: "Frostline Ice Arena",
      likes: 98,
      tagged: [],
      comments: [
        { user: "tyler_b17", text: "grind never stops 😤" },
        { user: "ava_mcc", text: "maybe i will 👀" }
      ]
    },
    {
      id: 8,
      photo: "post-08-jersey",
      alt: "Mason from behind on the ice with his arms up, wearing a green and gold jersey that says WHITAKER 44",
      date: "2026-11-21",
      caption: "JV W 5-2!! first goal of the season 🚨🏒",
      location: "Frostline Ice Arena",
      likes: 231,
      tagged: ["tyler_b17", "nate.okafor"],
      comments: [
        { user: "tyler_b17", text: "sick goal bro, see u tues" },
        { user: "jaylen.r", text: "W" },
        { user: "nate.okafor", text: "🚨🚨🚨" }
      ]
    }
  ]
};
