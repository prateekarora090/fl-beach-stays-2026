// Marriott Harbor Beach: who gets in, and the day passes nearby. Built by research/activities (see research/activities.md).
export const CHECKED = "Checked Sun Dec 27, 2026, between 5:05 and 6:05 pm ET."
export const HERO = {
 "eyebrow": "Marriott Harbor Beach · 10 minute walk from the house",
 "title": "The Marriott sells no pool day pass. Here is what gets you in.",
 "lede": "Its lagoon pool, cabanas and beach chairs are for hotel guests and club members only. A spa treatment is the one ticket a visitor can buy there, and three hotels a short walk or ride away sell real pool-and-beach passes for Wednesday.",
 "photo": {
  "src": "../photos/marriott/pool-from-above.webp",
  "alt": "The Marriott lagoon pool seen from above",
  "credit": "Marriott Harbor Beach",
  "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
  "cap": "Lagoon pool, 8,000 sq ft, heated"
 },
 "points": [
  "Pool, cabanas and beach chairs: hotel guests and club members only",
  "The one way in: a spa treatment, about $195, four times open Wed Dec 30",
  "Real pool passes nearby: $35 to $45 an adult, baby welcome"
 ]
}
export const WAYS = [
 {
  "href": "#spa",
  "tag": "At the Marriott",
  "title": "A spa day for the adults",
  "big": "about $195",
  "small": "per adult, before a 20% gratuity · 4 massage times open Wed Dec 30",
  "line": "One treatment unlocks the adults-only spa pool, steam, sauna, whirlpools and the gym from 10 am to 6 pm. Not the lagoon pool or the beach chairs, and no baby.",
  "go": "What the spa day includes",
  "photo": {
   "src": "../photos/marriott/spa-pool.webp",
   "alt": "The adults-only spa pool ringed by palms",
   "credit": "Marriott Harbor Beach",
   "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
   "cap": "Adults-only spa pool"
  }
 },
 {
  "href": "#others",
  "tag": "Nearby instead",
  "title": "A pool day for all ten",
  "big": "$35 to $45",
  "small": "per adult, Wed Dec 30 · all ten · baby welcome",
  "line": "Bahia Mar (17 min walk), Hotel Maren and Courtyard Oceanside sell pool passes with beach access. Hotel Maren adds a gym and wifi for the people working.",
  "go": "Compare every pass nearby",
  "photo": {
   "src": "../photos/others/hotel-maren-pool.webp",
   "alt": "The fifth-floor pool at Hotel Maren facing the ocean",
   "credit": "ResortPass listing",
   "href": "https://www.resortpass.com/hotels/hotel-maren-fort-lauderdale-beach?date=2026-12-30",
   "cap": "Hotel Maren pool, fifth floor"
  }
 },
 {
  "href": "#night",
  "tag": "The full resort",
  "title": "Check in for one night",
  "big": "from $681",
  "small": "one room, night of Wed Dec 30, before tax",
  "line": "Only a registered guest gets the lagoon pool, the private beach and the $95 cabanas. Access covers the people in that room.",
  "go": "What a room buys",
  "photo": {
   "src": "../photos/marriott/beach-from-above.webp",
   "alt": "The resort and its quarter mile of beach from the air",
   "credit": "Marriott Harbor Beach",
   "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
   "cap": "Quarter mile of private beach"
  }
 }
]
export const PROOF = {
 "title": "How we know it is guests only",
 "html": "The resort’s own booking page for a $95 deck cabana asks for a <b>hotel confirmation number</b> and says <b>“Must be a Registered Hotel Guest or Harbor Beach Club Member to Book.”</b> ResortPass, which sells day passes for 63 hotels around Fort Lauderdale, lists only four spa treatments here and no pool pass. The beach chairs, the spa day pass, the courts and the kayaks each say hotel guests only. A Tripadvisor reviewer wrote in Nov 2023 that five visitors were sold $25 guest passes at the pool desk, then told a club member had to be with them, refused chairs and asked to leave about an hour later.",
 "photo": {
  "src": "../photos/marriott/proof-guest-only.webp",
  "alt": "The Marriott booking form asking for a hotel confirmation number, with the line: Must be a Registered Hotel Guest or Harbor Beach Club Member to Book",
  "credit": "screenshot of harborbeach.ipoolside.com, Dec 27, 5:33 pm",
  "href": "https://harborbeach.ipoolside.com/seating/deckside-cabana",
  "cap": "The booking form, read Sun Dec 27 at 5:33 pm"
 },
 "links": [
  {
   "label": "The resort’s cabana page",
   "url": "https://harborbeach.ipoolside.com/seating/deckside-cabana"
  },
  {
   "label": "ResortPass page for the Marriott",
   "url": "https://www.resortpass.com/hotels/fort-lauderdale-marriott-harbor-beach-resort-spa?date=2026-12-30"
  },
  {
   "label": "The Nov 2023 review",
   "url": "https://www.tripadvisor.com/ShowUserReviews-g34227-d84476-r927466256-Fort_Lauderdale_Marriott_Harbor_Beach_Resort_Spa-Fort_Lauderdale_Broward_County_Flo.html"
  }
 ]
}
export const GETS = [
 {
  "state": "no",
  "ic": "pool",
  "name": "Lagoon pool",
  "mark": "Hotel guests only",
  "line": "8,000 sq ft, heated, 8 am to 9 pm."
 },
 {
  "state": "no",
  "ic": "umbrella",
  "name": "Beach chairs and cabanas",
  "mark": "Hotel guests only",
  "line": "Deck cabana $95, dunes cabana $225, beach chair from $35."
 },
 {
  "state": "no",
  "ic": "ball",
  "name": "Courts, kayaks, kids club",
  "mark": "Hotel guests only",
  "line": "6 pickleball and 2 tennis courts; kayaks and paddleboards on the beach."
 },
 {
  "state": "pay",
  "ic": "spa",
  "name": "Adults-only spa pool",
  "mark": "With a spa treatment",
  "line": "Heated, quiet, 10 am to 6 pm. Ages 18 and up."
 },
 {
  "state": "pay",
  "ic": "shower",
  "name": "Steam, sauna, whirlpools",
  "mark": "With a spa treatment",
  "line": "Lockers, robes, showers, tea and light snacks."
 },
 {
  "state": "pay",
  "ic": "gym",
  "name": "Fitness centre",
  "mark": "With a spa treatment",
  "line": "10 am to 6 pm with a spa treatment; open 24 hours to hotel guests."
 },
 {
  "state": "pay",
  "ic": "park",
  "name": "Parking",
  "mark": "$5 an hour",
  "line": "$59 a day. Free valet comes only with ResortPass spa bookings, which have no stock this week. It is a 10 minute walk."
 },
 {
  "state": "yes",
  "ic": "food",
  "name": "Restaurants and bars",
  "mark": "Open to anyone",
  "line": "Sea Level on the sand, 3030 Ocean for dinner, Riva for breakfast."
 },
 {
  "state": "yes",
  "ic": "laptop",
  "name": "Lobby and Starbucks",
  "mark": "Open to anyone",
  "line": "Sofas facing the ocean. Starbucks 6 am to 4 pm. No visitor wifi is confirmed."
 },
 {
  "state": "yes",
  "ic": "wave",
  "name": "The sand itself",
  "mark": "Public shoreline",
  "line": "Florida’s beaches are public seaward of the mean high-water line. The chairs and the service are the hotel’s."
 }
]
export const AMENITIES = [
 {
  "id": "spa",
  "name": "The Spa and its pool",
  "line": "22,000 sq ft. This is the part a visitor can buy into: any treatment gives the whole day, 10 am to 6 pm.",
  "photos": [
   {
    "src": "../photos/marriott/spa-pool.webp",
    "alt": "The adults-only spa pool ringed by palms",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Adults-only spa pool"
   },
   {
    "src": "../photos/marriott/spa-pool-edge.webp",
    "alt": "Two guests at the edge of the spa pool",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Spa pool"
   },
   {
    "src": "../photos/marriott/spa-hot-tub.webp",
    "alt": "The whirlpool at the spa",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Spa whirlpool"
   },
   {
    "src": "../photos/marriott/spa-lounge.webp",
    "alt": "Quiet seating in the spa relaxation lounge",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Relaxation lounge"
   },
   {
    "src": "../photos/marriott/spa-couples-room.webp",
    "alt": "A couples massage room",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Treatment room"
   }
  ],
  "badge": {
   "text": "With a spa treatment",
   "kind": "warn",
   "ic": "spa"
  },
  "facts": [
   [
    "clock",
    "Dec 30 times for a 50 minute massage: 11:00, 12:00, 2:00 and 3:00"
   ],
   [
    "people",
    "The online cart takes up to 4 people; larger groups are booked by phone, 954-765-3032"
   ],
   [
    "alert",
    "Ages 18 and up. Spa-pool food service runs Fri to Sun only"
   ]
  ]
 },
 {
  "id": "gym",
  "name": "Fitness centre",
  "line": "Treadmills, ellipticals, bikes, rowers, free weights, a spin studio and a movement studio.",
  "photos": [
   {
    "src": "../photos/marriott/gym.webp",
    "alt": "The fitness centre with treadmills and weight machines",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Fitness centre, open 24 hours"
   },
   {
    "src": "../photos/marriott/spin-studio.webp",
    "alt": "The spin studio",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Spin studio"
   },
   {
    "src": "../photos/marriott/yoga-terrace.webp",
    "alt": "Yoga on a terrace facing the ocean",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Wellness classes"
   }
  ],
  "badge": {
   "text": "With a spa treatment",
   "kind": "warn",
   "ic": "gym"
  },
  "facts": [
   [
    "clock",
    "10 am to 6 pm with a spa treatment; 24 hours for hotel guests"
   ],
   [
    "id",
    "No gym-only pass is sold"
   ]
  ]
 },
 {
  "id": "pool",
  "name": "Lagoon pool",
  "line": "The big free-form pool with palms and rocks, a lift and a sloped entry. This week it is nearly full: for Dec 30 one of 40 reserved loungers was left.",
  "photos": [
   {
    "src": "../photos/marriott/pool-from-above.webp",
    "alt": "The Marriott lagoon pool seen from above",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Lagoon pool, 8,000 sq ft, heated"
   },
   {
    "src": "../photos/marriott/pool-loungers.webp",
    "alt": "Rows of loungers beside the lagoon pool",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Pool loungers"
   },
   {
    "src": "../photos/marriott/pool-sunset.webp",
    "alt": "The lagoon pool at sunset",
    "credit": "Marriott Harbor Beach",
    "href": "https://harborbeach.ipoolside.com/",
    "cap": "Lagoon pool at sunset"
   },
   {
    "src": "../photos/marriott/splash-pad.webp",
    "alt": "Kids splash pad with water sprays",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Kids splash pad"
   }
  ],
  "badge": {
   "text": "Hotel guests only",
   "kind": "bad",
   "ic": "pool"
  },
  "facts": [
   [
    "clock",
    "8 am to 9 pm, heated"
   ],
   [
    "baby",
    "Zero-depth splash pad for small children beside it"
   ]
  ]
 },
 {
  "id": "beach",
  "name": "The private beach",
  "line": "A quarter mile of sand, the largest private hotel beach in South Florida by the hotel’s account, with food and drink service.",
  "photos": [
   {
    "src": "../photos/marriott/beach-from-above.webp",
    "alt": "The resort and its quarter mile of beach from the air",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Quarter mile of private beach"
   },
   {
    "src": "../photos/marriott/beach-family.webp",
    "alt": "A family walking on the resort beach",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "The beach"
   },
   {
    "src": "../photos/marriott/sand-bar.webp",
    "alt": "The thatched Loggerhead beach bar",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Loggerhead Sand Bar"
   }
  ],
  "badge": {
   "text": "Chairs: hotel guests only",
   "kind": "bad",
   "ic": "umbrella"
  },
  "facts": [
   [
    "cash",
    "Beach chair from $35, daybed from $300"
   ],
   [
    "wave",
    "Kayaks and paddleboards 10 am to 5 pm, guests only"
   ]
  ]
 },
 {
  "id": "cabanas",
  "name": "Cabanas",
  "line": "Deck cabanas sit between the pool and the beach beside Sea Level: shower, wet bar, two chairs, two loungers, six waters.",
  "photos": [
   {
    "src": "../photos/marriott/cabanas.webp",
    "alt": "Thatched cabanas in the garden",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Cabanas"
   },
   {
    "src": "../photos/marriott/dunes-cabana.webp",
    "alt": "A Dunes cabana with two loungers",
    "credit": "Marriott Harbor Beach",
    "href": "https://harborbeach.ipoolside.com/",
    "cap": "Dunes cabana"
   }
  ],
  "badge": {
   "text": "Hotel guests only",
   "kind": "bad",
   "ic": "umbrella"
  },
  "facts": [
   [
    "cash",
    "Deck cabana $95 (10 open for Dec 30), dunes cabana $225"
   ],
   [
    "clock",
    "8 am to 5 pm, check in at the towel booth by 10 am"
   ]
  ]
 },
 {
  "id": "food",
  "name": "Restaurants, bars, coffee",
  "line": "No pass needed to eat here. Sea Level is open-air on the sand; 3030 Ocean is the dinner room; Starbucks is in the lobby.",
  "photos": [
   {
    "src": "../photos/marriott/sea-level.webp",
    "alt": "Sea Level restaurant tables with the ocean behind",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Sea Level, on the sand"
   },
   {
    "src": "../photos/marriott/sea-level-inside.webp",
    "alt": "Sea Level dining room",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Sea Level"
   },
   {
    "src": "../photos/marriott/3030-ocean.webp",
    "alt": "The 3030 Ocean dining room",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "3030 Ocean"
   },
   {
    "src": "../photos/marriott/starbucks.webp",
    "alt": "The Starbucks counter in the lobby",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Starbucks in the lobby"
   }
  ],
  "badge": {
   "text": "Open to anyone",
   "kind": "good",
   "ic": "food"
  },
  "facts": [
   [
    "clock",
    "Sea Level opens at 11 am; its Wednesday closing is 6 pm on marriott.com and 10 pm on the resort’s own portal. Starbucks 6 am to 4 pm; 3030 Ocean 6 to 10 pm"
   ],
   [
    "leaf",
    "3030 Ocean lists a vegetarian main; Sea Level’s menu did not load, so its vegetarian mains are unknown"
   ]
  ]
 },
 {
  "id": "courts",
  "name": "Courts, fire pits, kids club",
  "line": "Six pickleball courts, two tennis courts, a basketball court, lawn games, fire pits on the ocean terrace and a kids game room.",
  "photos": [
   {
    "src": "../photos/marriott/pickleball.webp",
    "alt": "Blue pickleball courts",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Six pickleball courts"
   },
   {
    "src": "../photos/marriott/fire-pit.webp",
    "alt": "Friends around a fire pit on the terrace",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Fire pits"
   },
   {
    "src": "../photos/marriott/kids-club.webp",
    "alt": "The kids club game room",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Kids Surf Club"
   }
  ],
  "badge": {
   "text": "Hotel guests only",
   "kind": "bad",
   "ic": "ball"
  },
  "facts": [
   [
    "id",
    "The hotel’s rule for the courts: “No guests allowed, must be a hotel guest”"
   ],
   [
    "baby",
    "The kids club is for resort guests; fire-pit access for visitors is not stated"
   ]
  ]
 },
 {
  "id": "lobby",
  "name": "Lobby and lounge",
  "line": "Sofas and low tables facing the ocean, next to the Starbucks. The realistic laptop spot for anyone not in the spa.",
  "photos": [
   {
    "src": "../photos/marriott/lobby.webp",
    "alt": "Lobby sofas facing the ocean",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Lobby"
   },
   {
    "src": "../photos/marriott/lounge.webp",
    "alt": "Lounge sofa and tables by the ocean windows",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/",
    "cap": "Lobby lounge"
   }
  ],
  "badge": {
   "text": "Open to anyone",
   "kind": "good",
   "ic": "laptop"
  },
  "facts": [
   [
    "wifi",
    "No visitor wifi is confirmed; a Dec 21 guest review says the internet did not work for them"
   ],
   [
    "music",
    "Live music from 5 pm at Sea Level and 6 pm in the lounge"
   ]
  ]
 }
]
export const SPA = {
 "title": "The spa day, exactly",
 "line": "Book any treatment at The Spa at Marriott Harbor Beach and the whole spa is yours from 10 am to 6 pm that day. The resort’s wording: “the spa features a fitness center, gender-specific locker rooms with steam rooms, saunas, and whirlpools, as well as an adults-only pool.”",
 "days": {
  "12-28": [
   "few",
   "2 slots"
  ],
  "12-29": [
   "sold",
   "none"
  ],
  "12-30": [
   "open",
   "4 slots"
  ],
  "12-31": [
   "open",
   "4 slots"
  ],
  "01-01": [
   "few",
   "2 slots"
  ]
 },
 "daysNote": "Open start times for one 50 minute massage, read on the spa’s own booking calendar at about 5:36 pm. Wed Dec 30: 11:00, 12:00, 2:00 and 3:00.",
 "rows": [
  {
   "what": "50 minute Coastal Holiday Escape massage",
   "note": "price in the spa’s own cart before a date is chosen; the dated price shows at the last checkout step",
   "price": "$195"
  },
  {
   "what": "50 minute Harbor Beach Classic massage",
   "note": "ResortPass price. ResortPass has no stock Dec 28 to Jan 1 and the spa’s own price for it was not read",
   "price": "$185"
  },
  {
   "what": "50 minute Harbor Beach Signature facial",
   "note": "ResortPass price; no ResortPass stock this week",
   "price": "$175"
  },
  {
   "what": "80 minute Classic massage",
   "note": "ResortPass price; no ResortPass stock this week",
   "price": "$250"
  },
  {
   "what": "Four adults, one 50 minute massage each",
   "note": "at $195. ResortPass states a 20% gratuity for this spa, which would make it about $936. Tax not shown",
   "price": "about $780"
  }
 ],
 "points": [
  "Adults 18 and over only, so the baby and whoever minds the baby sit this one out.",
  "The online cart takes up to four people. Larger groups are booked by phone: 954-765-3032.",
  "Changes or cancellations inside 24 hours are charged in full.",
  "It does not include the lagoon pool, the splash pad or beach chairs.",
  "The gym is yours from 10 am to 6 pm that day, like the rest of the spa."
 ],
 "book": "https://na.globalspa.marriott.com/fllsb/23564128/offering?types=1,0,4,8,16",
 "bookLabel": "Open the spa’s booking page",
 "read": "read 5:36 pm Sun"
}
export const NIGHT = {
 "title": "Checking in for a night",
 "line": "A room makes the people in it registered guests, who can use the lagoon pool and book the cabanas. The $59 daily resort package, already in the price below, adds beach chairs for two, wifi, and one hour each of courts, bikes and kayaks for two people.",
 "rows": [
  {
   "what": "Cheapest room, night of Wed Dec 30, two adults",
   "note": "partner price read through Tripadvisor at 5:26 pm; range $681 to $769; resort fee in, taxes not",
   "price": "$681"
  },
  {
   "what": "Deck cabana, Dec 30",
   "note": "10 of them open; shower, wet bar, 2 chairs, 2 loungers, 6 waters; 8 am to 5 pm",
   "price": "$95"
  },
  {
   "what": "Dunes cabana, Dec 30",
   "note": "beach-facing, with a TV",
   "price": "$225"
  },
  {
   "what": "Reserved pool lounger, Dec 30",
   "note": "only 1 of 40 left",
   "price": "$55"
  }
 ],
 "points": [
  "One room covers the people registered in that room, not all ten. Three rooms for nine adults would be about $2,050 before tax.",
  "Whether a guest arriving on Dec 30 can use the pool before check-in is not known."
 ]
}
export const FITS = {
 "title": "Three pool passes with beach access that take all ten",
 "line": "Each sold at least nine adult passes for Wed Dec 30 when read and lets infants in. Chairs on the sand cost extra. Cancel free until 11:59 pm the night before. Three more passes take all ten without beach access: Hilton Marina $35, The Dalmar $35 and GALLERYone $25, in the table further down.",
 "items": [
  {
   "name": "Bahia Mar (DoubleTree)",
   "where": "17 min walk, same building as Marina Village",
   "photos": [
    {
     "src": "../photos/others/bahia-mar-deck.webp",
     "alt": "The rooftop pool deck at Bahia Mar",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/bahia-mar?date=2026-12-30",
     "cap": "Bahia Mar pool deck"
    },
    {
     "src": "../photos/others/bahia-mar-beach.webp",
     "alt": "Bahia Mar seen from the beach",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/bahia-mar?date=2026-12-30",
     "cap": "Beach across the footbridge"
    },
    {
     "src": "../photos/others/bahia-mar-lounge.webp",
     "alt": "Loungers at the Bahia Mar pool",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/bahia-mar?date=2026-12-30"
    }
   ],
   "price": "$35",
   "priceNote": "per adult, Wed Dec 30",
   "total": "$337 for nine adults with tax · children $5",
   "days": {
    "12-28": [
     "open",
     "$35"
    ],
    "12-29": [
     "open",
     "$35"
    ],
    "12-30": [
     "open",
     "$35"
    ],
    "12-31": [
     "open",
     "$35"
    ],
    "01-01": [
     "open",
     "$35"
    ]
   },
   "lines": [
    [
     "pool",
     "Heated rooftop pool, 10 am to dusk"
    ],
    [
     "wave",
     "Key card for the beach over the footbridge; chairs and umbrellas to rent"
    ],
    [
     "food",
     "Hightide pool bar and grill, service 10 am to 5 pm"
    ],
    [
     "towel",
     "Towels and water bottles in a welcome bag"
    ],
    [
     "alert",
     "No gym and no wifi listed with the pass"
    ]
   ],
   "url": "https://www.resortpass.com/hotels/bahia-mar?date=2026-12-30",
   "hours": "Pool 10 am to dusk"
  },
  {
   "name": "Hotel Maren",
   "where": "5 min ride, 1.2 mi north on the beach road",
   "photos": [
    {
     "src": "../photos/others/hotel-maren-pool.webp",
     "alt": "The fifth-floor pool at Hotel Maren facing the ocean",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/hotel-maren-fort-lauderdale-beach?date=2026-12-30",
     "cap": "Hotel Maren pool, fifth floor"
    },
    {
     "src": "../photos/others/hotel-maren-beach.webp",
     "alt": "Hotel Maren and the public beach from the air",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/hotel-maren-fort-lauderdale-beach?date=2026-12-30",
     "cap": "Public beach in front"
    },
    {
     "src": "../photos/others/hotel-maren-yoga.webp",
     "alt": "Hotel Maren pool deck and yoga lawn",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/hotel-maren-fort-lauderdale-beach?date=2026-12-30"
    }
   ],
   "price": "$40",
   "priceNote": "per adult, Wed Dec 30",
   "total": "$385 for nine adults with tax · children $20",
   "days": {
    "12-28": [
     "open",
     "$40"
    ],
    "12-29": [
     "open",
     "$40"
    ],
    "12-30": [
     "open",
     "$40"
    ],
    "12-31": [
     "open",
     "$40"
    ],
    "01-01": [
     "open",
     "$60"
    ]
   },
   "lines": [
    [
     "pool",
     "Fifth-floor pool facing the ocean, 7 am to 7 pm"
    ],
    [
     "gym",
     "Fitness centre included, 7 am to 7 pm"
    ],
    [
     "wifi",
     "Free wifi: the one pass here that suits the people working"
    ],
    [
     "wave",
     "Public beach across the road; chairs for a fee"
    ],
    [
     "food",
     "Acqua pool bar 10 to 5, Riviera restaurant 7 am to 11 pm, 10% off"
    ],
    [
     "ticket",
     "12 passes on sale when read"
    ]
   ],
   "url": "https://www.resortpass.com/hotels/hotel-maren-fort-lauderdale-beach?date=2026-12-30",
   "hours": "Pool 7 am to 7 pm"
  },
  {
   "name": "Courtyard Oceanside",
   "where": "6 min ride, 1.3 mi north",
   "photos": [
    {
     "src": "../photos/others/courtyard-pool.webp",
     "alt": "The rooftop pool at Courtyard Oceanside",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/courtyard-oceanside-fort-lauderdale-beach?date=2026-12-30",
     "cap": "Courtyard rooftop pool"
    },
    {
     "src": "../photos/others/courtyard-beach.webp",
     "alt": "Beach chairs in front of Courtyard Oceanside",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/courtyard-oceanside-fort-lauderdale-beach?date=2026-12-30"
    },
    {
     "src": "../photos/others/courtyard-cabana.webp",
     "alt": "A pool cabana at Courtyard Oceanside",
     "credit": "ResortPass listing",
     "href": "https://www.resortpass.com/hotels/courtyard-oceanside-fort-lauderdale-beach?date=2026-12-30"
    }
   ],
   "price": "$45",
   "priceNote": "per adult, Wed Dec 30",
   "total": "$433 for nine adults with tax · children $15",
   "days": {
    "12-28": [
     "open",
     "$45"
    ],
    "12-29": [
     "open",
     "$45"
    ],
    "12-30": [
     "open",
     "$45"
    ],
    "12-31": [
     "open",
     "$45"
    ],
    "01-01": [
     "few",
     "$45 · 8 left"
    ]
   },
   "lines": [
    [
     "pool",
     "Rooftop pool, short hours: 10 am to 4 pm"
    ],
    [
     "wave",
     "Beach access; loungers and umbrellas extra"
    ],
    [
     "wifi",
     "Free wifi"
    ],
    [
     "food",
     "Seabreeze Rooftop Grill from noon"
    ],
    [
     "umbrella",
     "Pool daybed for two $75, ages 21 and up (2 left). Cabana for four $437 on Dec 30, $125 on Dec 29 and 31, plus 20% service"
    ],
    [
     "ticket",
     "10 passes on sale when read"
    ]
   ],
   "url": "https://www.resortpass.com/hotels/courtyard-oceanside-fort-lauderdale-beach?date=2026-12-30",
   "hours": "Pool 10 am to 4 pm"
  }
 ]
}
export const DAYS2 = [
 {
  "title": "Wednesday as a spa day at the Marriott",
  "line": "Works for up to four adults. Everyone else has the house pool, or joins for lunch at Sea Level on the sand. Sea Level’s menu could not be read, so what it has for the vegetarians is unknown.",
  "lanes": {
   "start": 9,
   "end": 19,
   "legend": [
    "travel",
    "calm",
    "event",
    "eat",
    "work"
   ],
   "rows": [
    {
     "who": "Spa four",
     "sub": "adults only",
     "blocks": [
      {
       "from": 9.75,
       "to": 10,
       "kind": "travel",
       "label": "Walk"
      },
      {
       "from": 10,
       "to": 11,
       "kind": "calm",
       "label": "Spa pool"
      },
      {
       "from": 11,
       "to": 13,
       "kind": "event",
       "label": "Massages at 11 and 12"
      },
      {
       "from": 13,
       "to": 14,
       "kind": "eat",
       "label": "Lunch"
      },
      {
       "from": 14,
       "to": 16,
       "kind": "event",
       "label": "Massages at 2 and 3"
      },
      {
       "from": 16,
       "to": 18,
       "kind": "calm",
       "label": "Spa pool to 6"
      },
      {
       "from": 18,
       "to": 18.25,
       "kind": "travel",
       "label": "Walk"
      }
     ]
    },
    {
     "who": "Working",
     "sub": "house wifi",
     "blocks": [
      {
       "from": 9,
       "to": 12.75,
       "kind": "work",
       "label": "Work at the house"
      },
      {
       "from": 12.75,
       "to": 13,
       "kind": "travel",
       "label": "Walk"
      },
      {
       "from": 13,
       "to": 14,
       "kind": "eat",
       "label": "Lunch"
      },
      {
       "from": 14,
       "to": 14.25,
       "kind": "travel",
       "label": "Walk"
      },
      {
       "from": 14.25,
       "to": 17.5,
       "kind": "work",
       "label": "Work at the house"
      }
     ]
    },
    {
     "who": "Parents + baby",
     "sub": "no spa under 18",
     "blocks": [
      {
       "from": 10,
       "to": 12.5,
       "kind": "calm",
       "label": "House pool, nap"
      },
      {
       "from": 12.75,
       "to": 13,
       "kind": "travel",
       "label": "Scooters"
      },
      {
       "from": 13,
       "to": 14,
       "kind": "eat",
       "label": "Lunch"
      },
      {
       "from": 14,
       "to": 15,
       "kind": "calm",
       "label": "Walk the shore"
      },
      {
       "from": 15,
       "to": 15.25,
       "kind": "travel",
       "label": "Home"
      }
     ]
    }
   ]
  }
 },
 {
  "title": "Wednesday as a pool day for all ten",
  "line": "Shown for Hotel Maren, the pass that lists wifi and a gym. For Bahia Mar swap the ride for a 17 minute walk; its pass lists no wifi.",
  "lanes": {
   "start": 9,
   "end": 19,
   "legend": [
    "travel",
    "calm",
    "eat",
    "work"
   ],
   "rows": [
    {
     "who": "Working",
     "sub": "wifi listed with pass",
     "blocks": [
      {
       "from": 9.5,
       "to": 9.75,
       "kind": "travel",
       "label": "Ride"
      },
      {
       "from": 9.75,
       "to": 12.5,
       "kind": "work",
       "label": "Laptop on the deck"
      },
      {
       "from": 12.5,
       "to": 13.5,
       "kind": "eat",
       "label": "Lunch"
      },
      {
       "from": 13.5,
       "to": 16.5,
       "kind": "work",
       "label": "Work, gym break"
      },
      {
       "from": 16.5,
       "to": 18,
       "kind": "calm",
       "label": "Pool"
      },
      {
       "from": 18,
       "to": 18.25,
       "kind": "travel",
       "label": "Ride"
      }
     ]
    },
    {
     "who": "Everyone else",
     "sub": "pool and beach",
     "blocks": [
      {
       "from": 9.5,
       "to": 9.75,
       "kind": "travel",
       "label": "Ride"
      },
      {
       "from": 9.75,
       "to": 12.5,
       "kind": "calm",
       "label": "Pool"
      },
      {
       "from": 12.5,
       "to": 13.5,
       "kind": "eat",
       "label": "Lunch"
      },
      {
       "from": 13.5,
       "to": 16,
       "kind": "calm",
       "label": "Beach across the road"
      },
      {
       "from": 16,
       "to": 18,
       "kind": "calm",
       "label": "Pool"
      },
      {
       "from": 18,
       "to": 18.25,
       "kind": "travel",
       "label": "Ride"
      }
     ]
    },
    {
     "who": "Parents + baby",
     "sub": "home by 4:15",
     "blocks": [
      {
       "from": 9.5,
       "to": 9.75,
       "kind": "travel",
       "label": "Ride"
      },
      {
       "from": 9.75,
       "to": 11.5,
       "kind": "calm",
       "label": "Pool"
      },
      {
       "from": 11.5,
       "to": 13.5,
       "kind": "eat",
       "label": "Nap, lunch"
      },
      {
       "from": 13.5,
       "to": 16,
       "kind": "calm",
       "label": "Sand"
      },
      {
       "from": 16,
       "to": 16.25,
       "kind": "travel",
       "label": "Ride"
      }
     ]
    }
   ]
  }
 }
]
export const WORK = {
 "title": "Working from there",
 "line": "For whoever is working that day, this is what was found for each place a laptop might open.",
 "points": [
  {
   "q": "Marriott lobby and Starbucks",
   "ans": "Free to sit, wifi unconfirmed",
   "kind": "warn",
   "ic": "laptop",
   "a": "Sofas and low tables facing the ocean; Starbucks is open 6 am to 4 pm. No source says visitors get wifi, and a guest review from about Dec 21 says the internet did not work during a conference stay."
  },
  {
   "q": "Inside the Marriott spa",
   "ans": "Wifi not confirmed",
   "kind": "warn",
   "ic": "alert",
   "a": "The ResortPass version of the spa products lists free wifi; the spa’s own booking page does not mention it. There is a relaxation lounge, and it is a quiet zone."
  },
  {
   "q": "Hotel Maren day pass",
   "ans": "Wifi + gym, $40",
   "kind": "good",
   "ic": "wifi",
   "a": "The only pass that takes all ten and lists both wifi and a fitness centre. Fifth-floor deck; the restaurant is open 7 am to 11 pm. Wifi strength and shade on the deck are not described."
  },
  {
   "q": "Bahia Mar day pass",
   "ans": "No wifi listed",
   "kind": "warn",
   "ic": "alert",
   "a": "$35 and walkable, but the pass does not list wifi. Marina Village downstairs has outdoor tables."
  },
  {
   "q": "The house",
   "ans": "Fastest wifi",
   "kind": "good",
   "ic": "wifi",
   "a": "The listing states 500+ Mbps and a dedicated workspace, and the Marriott is a 10 minute walk away for lunch."
  },
  {
   "q": "A real desk",
   "ans": "$50, by the airport",
   "kind": "",
   "ic": "laptop",
   "a": "Marriott Fort Lauderdale Airport sells a Work Pass with co-working space and a printer, on sale all five days, 6.1 miles by road. Closer private day rooms on sale for Dec 30: Sonesta $119, Barley House $150, Courtyard Oceanside $159."
  }
 ]
}
export const WALK = {
 "title": "Getting to the Marriott",
 "line": "Ten minutes on foot.",
 "points": [
  {
   "q": "On foot",
   "a": "About 10 minutes: north on Seabreeze Blvd, right on Holiday Drive, entrance on the right. The earlier route check on this site measured 713 to 748 m."
  },
  {
   "q": "With the mobility scooters",
   "a": "The hotel lists a step-free main entrance and accessible routes to the pool, spa, gym and restaurants. No ramp, mat or beach wheelchair was found for its sand."
  },
  {
   "q": "Where to check in",
   "a": "Spa guests check in at the spa desk. Restaurant guests walk through the lobby to Sea Level on the beach side."
  },
  {
   "q": "Parking",
   "a": "$5 an hour or $59 a day to self-park, $65 valet. Free valet comes only with ResortPass spa bookings, which have no stock this week."
  }
 ]
}
export const REVIEWS = {
 "title": "What recent visitors say",
 "line": "ResortPass buyers rate the Marriott 9.7 of 10 from 119 reviews, every one of them a spa visit. Tripadvisor has it at 4.5 of 5 from 7,037.",
 "points": [
  {
   "q": "Visitors turned away at the pool",
   "a": "Nov 2023 on Tripadvisor: five visitors were sold $25 guest passes at the pool desk, were then told a club member had to be with them, got towels but no chairs, and were asked to leave about an hour later."
  },
  {
   "q": "The spa pool is the draw",
   "a": "Dec 13: the private pool is quiet and only for spa guests; the reviewer ranks it above similar packages at other hotels nearby."
  },
  {
   "q": "All-day use, with a shower",
   "a": "Nov 17: all-day spa and adult pool, then a shower before the airport. It does not fit Friday’s 12:54 pm flight: the spa opens at 10 am."
  },
  {
   "q": "Massage pressure varies",
   "a": "Dec 21: lovely spa and indoor hot tub; the massage was lighter than the guest wanted."
  },
  {
   "q": "Internet complaints",
   "a": "About Dec 21 on marriott.com: a conference guest never got reliable internet."
  },
  {
   "q": "Small children",
   "a": "About Dec 21 on marriott.com: a family with an 18 month old found little for small children in bad weather and the kids area shut by about 3 pm."
  },
  {
   "q": "How full is it this week",
   "a": "For Dec 30 the resort’s own map showed 1 of 40 reserved pool loungers left, and pool daybeds and pool cabanas sold out."
  }
 ]
}
export const OTHERS = {
 "title": "Every day pass within reach, day by day",
 "line": "30 hotels, nearest first. Green means the pool pass was on sale that day when read; a number means that few were left. Tinted rows take nine adults and the baby on Wed Dec 30.",
 "priceHead": "Adult, Wed Dec 30",
 "rows": [
  {
   "name": "Pier Sixty-Six",
   "where": "9 min walk",
   "price": "$100",
   "priceNote": "Day Pass, per adult · rated 4.8 (235)",
   "days": {
    "12-28": "sold",
    "12-29": "sold",
    "12-30": "sold",
    "12-31": "sold",
    "01-01": "sold"
   },
   "gets": "pool",
   "miss": "not on sale Dec 30; max 1 per booking",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/pier-sixty-six?date=2026-12-30",
   "photo": {
    "src": "../photos/others/pier-sixty-six.webp",
    "alt": "Pier Sixty-Six pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/pier-sixty-six"
   },
   "infants": true,
   "max_party": 1,
   "tax": "7.000"
  },
  {
   "name": "B Ocean Resort",
   "where": "12 min walk",
   "price": "$45",
   "priceNote": "Day Pass, per adult",
   "days": {
    "12-28": "sold",
    "12-29": "sold",
    "12-30": "sold",
    "12-31": "sold",
    "01-01": "sold"
   },
   "gets": "pool, beach access, wifi",
   "miss": "not on sale Dec 30",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/b-ocean-resort?date=2026-12-30",
   "photo": {
    "src": "../photos/others/b-ocean-resort.webp",
    "alt": "B Ocean Resort pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/b-ocean-resort"
   },
   "infants": true,
   "max_party": 20,
   "tax": "7.000"
  },
  {
   "name": "Barley House",
   "where": "12 min walk",
   "price": "$50",
   "priceNote": "Day Pass, per adult · rated 5 (4)",
   "days": {
    "12-28": [
     "open",
     "$50"
    ],
    "12-29": [
     "open",
     "$50"
    ],
    "12-30": [
     "open",
     "$50"
    ],
    "12-31": [
     "open",
     "$50"
    ],
    "01-01": [
     "open",
     "$50"
    ]
   },
   "gets": "pool, wifi",
   "miss": "ResortPass marks infants as not allowed",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/barley-house?date=2026-12-30",
   "photo": {
    "src": "../photos/others/barley-house.webp",
    "alt": "Barley House pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/barley-house"
   },
   "infants": false,
   "max_party": 15,
   "tax": "7.000"
  },
  {
   "name": "Hilton Fort Lauderdale Marina",
   "where": "5 min ride (over the 17th St bridge)",
   "price": "$35",
   "priceNote": "Day Pass, per adult · rated 4.4 (141)",
   "days": {
    "12-28": [
     "open",
     "$35"
    ],
    "12-29": [
     "open",
     "$35"
    ],
    "12-30": [
     "open",
     "$35"
    ],
    "12-31": [
     "open",
     "$35"
    ],
    "01-01": [
     "open",
     "$40"
    ]
   },
   "gets": "pool, wifi",
   "miss": "",
   "ten": true,
   "url": "https://www.resortpass.com/hotels/hilton-fort-lauderdale-marina?date=2026-12-30",
   "photo": {
    "src": "../photos/others/hilton-fort-lauderdale-marina.webp",
    "alt": "Hilton Fort Lauderdale Marina pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/hilton-fort-lauderdale-marina"
   },
   "infants": true,
   "max_party": 20,
   "tax": "6.250"
  },
  {
   "name": "Bahia Mar Fort Lauderdale Beach (DoubleTree)",
   "where": "17 min walk",
   "price": "$35",
   "priceNote": "Day Pass, per adult · rated 4.3 (809)",
   "days": {
    "12-28": [
     "open",
     "$35"
    ],
    "12-29": [
     "open",
     "$35"
    ],
    "12-30": [
     "open",
     "$35"
    ],
    "12-31": [
     "open",
     "$35"
    ],
    "01-01": [
     "open",
     "$35"
    ]
   },
   "gets": "pool, beach access",
   "miss": "",
   "ten": true,
   "url": "https://www.resortpass.com/hotels/bahia-mar?date=2026-12-30",
   "photo": {
    "src": "../photos/others/bahia-mar.webp",
    "alt": "Bahia Mar Fort Lauderdale Beach pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/bahia-mar"
   },
   "infants": true,
   "max_party": 20,
   "tax": "7.000"
  },
  {
   "name": "Omni Fort Lauderdale Hotel",
   "where": "6 min ride",
   "price": "$60",
   "priceNote": "Day Pass, per adult · rated 4.6 (142)",
   "days": {
    "12-28": [
     "open",
     "$65"
    ],
    "12-29": [
     "few",
     "$60 · 8 left"
    ],
    "12-30": [
     "few",
     "$60 · 6 left"
    ],
    "12-31": [
     "open",
     "$60"
    ],
    "01-01": [
     "open",
     "$75"
    ]
   },
   "gets": "pool, wifi",
   "miss": "only 6 passes left on Dec 30; ResortPass marks infants as not allowed",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/omni-fort-lauderdale-hotel?date=2026-12-30",
   "photo": {
    "src": "../photos/others/omni-fort-lauderdale-hotel.webp",
    "alt": "Omni Fort Lauderdale Hotel pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/omni-fort-lauderdale-hotel"
   },
   "infants": false,
   "max_party": 15,
   "tax": "7.000"
  },
  {
   "name": "Hotel Maren Fort Lauderdale Beach",
   "where": "5 min ride (1.2 mi north)",
   "price": "$40",
   "priceNote": "Day Pass, per adult · rated 4.6 (29)",
   "days": {
    "12-28": [
     "open",
     "$40"
    ],
    "12-29": [
     "open",
     "$40"
    ],
    "12-30": [
     "open",
     "$40"
    ],
    "12-31": [
     "open",
     "$40"
    ],
    "01-01": [
     "open",
     "$60"
    ]
   },
   "gets": "pool, beach access, gym, wifi",
   "miss": "",
   "ten": true,
   "url": "https://www.resortpass.com/hotels/hotel-maren-fort-lauderdale-beach?date=2026-12-30",
   "photo": {
    "src": "../photos/others/hotel-maren-fort-lauderdale-beach.webp",
    "alt": "Hotel Maren Fort Lauderdale Beach pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/hotel-maren-fort-lauderdale-beach"
   },
   "infants": true,
   "max_party": 20,
   "tax": "7.000"
  },
  {
   "name": "Renaissance Fort Lauderdale Marina Hotel",
   "where": "6 min ride",
   "price": "$50",
   "priceNote": "Day Pass, per adult · rated 4.4 (33)",
   "days": {
    "12-28": [
     "open",
     "$50"
    ],
    "12-29": [
     "open",
     "$50"
    ],
    "12-30": [
     "open",
     "$50"
    ],
    "12-31": [
     "open",
     "$50"
    ],
    "01-01": [
     "open",
     "$75"
    ]
   },
   "gets": "pool, wifi",
   "miss": "adults 21+ only, no baby",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/renaissance-fort-lauderdale-marina-hotel?date=2026-12-30",
   "photo": {
    "src": "../photos/others/renaissance-fort-lauderdale-marina-hotel.webp",
    "alt": "Renaissance Fort Lauderdale Marina Hotel pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/renaissance-fort-lauderdale-marina-hotel"
   },
   "infants": false,
   "max_party": 10,
   "tax": "7.000"
  },
  {
   "name": "Courtyard by Marriott Oceanside Fort Lauderdale Beach",
   "where": "6 min ride (1.3 mi north)",
   "price": "$45",
   "priceNote": "Day Pass, per adult · rated 4.5 (240)",
   "days": {
    "12-28": [
     "open",
     "$45"
    ],
    "12-29": [
     "open",
     "$45"
    ],
    "12-30": [
     "open",
     "$45"
    ],
    "12-31": [
     "open",
     "$45"
    ],
    "01-01": [
     "few",
     "$45 · 8 left"
    ]
   },
   "gets": "pool, beach access, wifi",
   "miss": "",
   "ten": true,
   "url": "https://www.resortpass.com/hotels/courtyard-oceanside-fort-lauderdale-beach?date=2026-12-30",
   "photo": {
    "src": "../photos/others/courtyard-oceanside-fort-lauderdale-beac.webp",
    "alt": "Courtyard by Marriott Oceanside Fort Lauderdale Beach pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/courtyard-oceanside-fort-lauderdale-beach"
   },
   "infants": true,
   "max_party": 20,
   "tax": "7.000"
  },
  {
   "name": "Holiday Inn Express Ft. Lauderdale Cruise-Airport",
   "where": "1.7 mi by road, a short ride",
   "price": "$20",
   "priceNote": "Day Pass, per adult · rated 4.7 (16)",
   "days": {
    "12-28": [
     "few",
     "$149 · 2 left"
    ],
    "12-29": [
     "few",
     "$20 · 4 left"
    ],
    "12-30": [
     "few",
     "$20 · 4 left"
    ],
    "12-31": [
     "few",
     "$20 · 4 left"
    ],
    "01-01": [
     "few",
     "$20 · 4 left"
    ]
   },
   "gets": "pool, gym, wifi",
   "miss": "only 4 passes left on Dec 30; max 1 per booking",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/holiday-inn-express-ft-lauderdale-cruise-airport?date=2026-12-30",
   "photo": {
    "src": "../photos/others/holiday-inn-express-ft-lauderdale-cruise.webp",
    "alt": "Holiday Inn Express Ft. Lauderdale Cruise-Airport pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/holiday-inn-express-ft-lauderdale-cruise-airport"
   },
   "infants": true,
   "max_party": 1,
   "tax": "7.000"
  },
  {
   "name": "Embassy Suites 17th Street",
   "where": "1.9 mi by road, a short ride",
   "price": "$25",
   "priceNote": "Day Pass, per adult · rated 4.6 (78)",
   "days": {
    "12-28": "sold",
    "12-29": [
     "few",
     "$25 · 4 left"
    ],
    "12-30": [
     "few",
     "$25 · 4 left"
    ],
    "12-31": [
     "few",
     "$25 · 4 left"
    ],
    "01-01": [
     "few",
     "$65 · 1 left"
    ]
   },
   "gets": "pool, gym, wifi",
   "miss": "only 4 passes left on Dec 30",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/embassy-suites-by-hilton-fort-lauderdale-17th-street?date=2026-12-30",
   "photo": {
    "src": "../photos/others/embassy-suites-by-hilton-fort-lauderdale.webp",
    "alt": "Embassy Suites by Hilton Fort Lauderdale 17th Street pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/embassy-suites-by-hilton-fort-lauderdale-17th-street"
   },
   "infants": true,
   "max_party": 10,
   "tax": "7.000"
  },
  {
   "name": "The Ritz-Carlton, Fort Lauderdale",
   "where": "2.1 mi by road, a short ride",
   "price": "$110",
   "priceNote": "Day Pass, per adult · rated 4.7 (852)",
   "days": {
    "12-28": "sold",
    "12-29": "sold",
    "12-30": "sold",
    "12-31": "sold",
    "01-01": "sold"
   },
   "gets": "pool, wifi",
   "miss": "not on sale Dec 30",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/the-ritz-carlton-fort-lauderdale?date=2026-12-30",
   "photo": {
    "src": "../photos/others/the-ritz-carlton-fort-lauderdale.webp",
    "alt": "The Ritz-Carlton pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/the-ritz-carlton-fort-lauderdale"
   },
   "infants": true,
   "max_party": 15,
   "tax": "7.000"
  },
  {
   "name": "AC Hotel Fort Lauderdale Beach",
   "where": "2.3 mi by road, a short ride",
   "price": "$65",
   "priceNote": "Day Pass, per adult · rated 4.5 (120)",
   "days": {
    "12-28": [
     "few",
     "$65 · 6 left"
    ],
    "12-29": [
     "few",
     "$65 · 6 left"
    ],
    "12-30": [
     "few",
     "$65 · 6 left"
    ],
    "12-31": [
     "few",
     "$65 · 6 left"
    ],
    "01-01": [
     "few",
     "$65 · 6 left"
    ]
   },
   "gets": "pool, wifi",
   "miss": "only 6 passes left on Dec 30",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/ac-hotel-fort-lauderdale-beach?date=2026-12-30",
   "photo": {
    "src": "../photos/others/ac-hotel-fort-lauderdale-beach.webp",
    "alt": "AC Hotel Fort Lauderdale Beach pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/ac-hotel-fort-lauderdale-beach"
   },
   "infants": true,
   "max_party": 20,
   "tax": "7.000"
  },
  {
   "name": "Four Points by Sheraton Fort Lauderdale Airport/Cruise Port",
   "where": "2.3 mi by road, a short ride",
   "price": "$20",
   "priceNote": "Day Pass, per adult · rated 4.4 (52)",
   "days": {
    "12-28": [
     "few",
     "$20 · 1 left"
    ],
    "12-29": [
     "few",
     "$20 · 2 left"
    ],
    "12-30": [
     "few",
     "$20 · 2 left"
    ],
    "12-31": [
     "few",
     "$20 · 2 left"
    ],
    "01-01": [
     "few",
     "$20 · 2 left"
    ]
   },
   "gets": "pool, gym, wifi",
   "miss": "only 2 passes left on Dec 30; max 4 per booking",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/four-points-fort-lauderdale-airport-cruise-port?date=2026-12-30",
   "photo": {
    "src": "../photos/others/four-points-fort-lauderdale-airport-crui.webp",
    "alt": "Four Points by Sheraton Fort Lauderdale Airport/Cruise Port pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/four-points-fort-lauderdale-airport-cruise-port"
   },
   "infants": true,
   "max_party": 4,
   "tax": "7.000"
  },
  {
   "name": "The Westin Fort Lauderdale Beach Resort",
   "where": "2.5 mi by road, a short ride",
   "price": "$40",
   "priceNote": "Day Pass, per adult · rated 4.4 (814)",
   "days": {
    "12-28": [
     "open",
     "$40"
    ],
    "12-29": [
     "open",
     "$40"
    ],
    "12-30": [
     "open",
     "$40"
    ],
    "12-31": [
     "open",
     "$40"
    ],
    "01-01": "sold"
   },
   "gets": "pool, beach access, wifi",
   "miss": "adults 21+ only, no baby",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/the-westin-fort-lauderdale-beach-resort?date=2026-12-30",
   "photo": {
    "src": "../photos/others/the-westin-fort-lauderdale-beach-resort.webp",
    "alt": "The Westin Fort Lauderdale Beach Resort pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/the-westin-fort-lauderdale-beach-resort"
   },
   "infants": false,
   "max_party": 10,
   "tax": "7.000"
  },
  {
   "name": "Kimpton Shorebreak Fort Lauderdale Beach Resort",
   "where": "2.6 mi by road, a short ride",
   "price": "$50",
   "priceNote": "Day pass, per adult · rated 4.7 (127)",
   "days": {
    "12-28": [
     "few",
     "$50 · 4 left"
    ],
    "12-29": [
     "few",
     "$50 · 6 left"
    ],
    "12-30": [
     "few",
     "$50 · 6 left"
    ],
    "12-31": [
     "few",
     "$50 · 6 left"
    ],
    "01-01": [
     "few",
     "$50 · 6 left"
    ]
   },
   "gets": "pool, wifi",
   "miss": "only 6 passes left on Dec 30; adults 21+ only, no baby",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/kimpton-shorebreak-fort-lauderdale-beach-resort?date=2026-12-30",
   "photo": {
    "src": "../photos/others/kimpton-shorebreak-fort-lauderdale-beach.webp",
    "alt": "Kimpton Shorebreak Fort Lauderdale Beach Resort pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/kimpton-shorebreak-fort-lauderdale-beach-resort"
   },
   "infants": false,
   "max_party": 10,
   "tax": "7.000"
  },
  {
   "name": "W Fort Lauderdale Beach",
   "where": "2.6 mi by road, a short ride",
   "price": "$85",
   "priceNote": "WET Deck East Day Pass, per adult · rated 4.8 (78)",
   "days": {
    "12-28": [
     "few",
     "$85 · 7 left"
    ],
    "12-29": [
     "open",
     "$85"
    ],
    "12-30": [
     "open",
     "$85"
    ],
    "12-31": [
     "open",
     "$85"
    ],
    "01-01": [
     "open",
     "$85"
    ]
   },
   "gets": "pool, wifi",
   "miss": "max 1 per booking; adults 21+ only, no baby",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/w-fort-lauderdale?date=2026-12-30",
   "photo": {
    "src": "../photos/others/w-fort-lauderdale.webp",
    "alt": "W Fort Lauderdale Beach pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/w-fort-lauderdale"
   },
   "infants": false,
   "max_party": 1,
   "tax": "7.000"
  },
  {
   "name": "Beach House Fort Lauderdale",
   "where": "2.8 mi by road, a short ride",
   "price": "$50",
   "priceNote": "Day Pass, per adult · rated 4.3 (724)",
   "days": {
    "12-28": "sold",
    "12-29": "sold",
    "12-30": "sold",
    "12-31": "sold",
    "01-01": "sold"
   },
   "gets": "pool, beach access, wifi",
   "miss": "not on sale Dec 30",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/beach-house-fort-lauderdale-a-hilton-resort?date=2026-12-30",
   "photo": {
    "src": "../photos/others/beach-house-fort-lauderdale-a-hilton-res.webp",
    "alt": "Beach House Fort Lauderdale pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/beach-house-fort-lauderdale-a-hilton-resort"
   },
   "infants": true,
   "max_party": 15,
   "tax": "7.000"
  },
  {
   "name": "Conrad Fort Lauderdale Beach",
   "where": "2.8 mi by road, a short ride",
   "price": "$55",
   "priceNote": "Day Pass, per adult · rated 4.5 (180)",
   "days": {
    "12-28": [
     "open",
     "$55"
    ],
    "12-29": "sold",
    "12-30": "sold",
    "12-31": "sold",
    "01-01": "sold"
   },
   "gets": "pool, wifi",
   "miss": "not on sale Dec 30",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/conrad-fort-lauderdale-beach?date=2026-12-30",
   "photo": {
    "src": "../photos/others/conrad-fort-lauderdale-beach.webp",
    "alt": "Conrad Fort Lauderdale Beach pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/conrad-fort-lauderdale-beach"
   },
   "infants": true,
   "max_party": 15,
   "tax": "7.000"
  },
  {
   "name": "The Atlantic Hotel & Spa",
   "where": "2.9 mi by road, a short ride",
   "price": "$40",
   "priceNote": "Day Pass, per adult · rated 4.2 (228)",
   "days": {
    "12-28": [
     "few",
     "$40 · 5 left"
    ],
    "12-29": [
     "few",
     "$40 · 5 left"
    ],
    "12-30": [
     "few",
     "$40 · 5 left"
    ],
    "12-31": "sold",
    "01-01": [
     "few",
     "$50 · 5 left"
    ]
   },
   "gets": "pool",
   "miss": "only 5 passes left on Dec 30",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/the-atlantic-hotel-and-spa?date=2026-12-30",
   "photo": {
    "src": "../photos/others/the-atlantic-hotel-and-spa.webp",
    "alt": "The Atlantic Hotel & Spa pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/the-atlantic-hotel-and-spa"
   },
   "infants": true,
   "max_party": 12,
   "tax": "7.000"
  },
  {
   "name": "Hyatt Centric Las Olas Fort Lauderdale",
   "where": "3.3 mi by road, a short ride",
   "price": "$20",
   "priceNote": "Day Pass, per adult · rated 4.1 (58)",
   "days": {
    "12-28": [
     "few",
     "$61 · 1 left"
    ],
    "12-29": [
     "few",
     "$20 · 2 left"
    ],
    "12-30": [
     "few",
     "$20 · 2 left"
    ],
    "12-31": "sold",
    "01-01": [
     "few",
     "$35 · 2 left"
    ]
   },
   "gets": "pool, gym, wifi",
   "miss": "only 2 passes left on Dec 30; adults 21+ only, no baby",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/hyatt-centric-las-ols-fort-lauderdale?date=2026-12-30",
   "photo": {
    "src": "../photos/others/hyatt-centric-las-ols-fort-lauderdale.webp",
    "alt": "Hyatt Centric Las Olas Fort Lauderdale pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/hyatt-centric-las-ols-fort-lauderdale"
   },
   "infants": false,
   "max_party": 20,
   "tax": "7.000"
  },
  {
   "name": "The Dalmar, Fort Lauderdale",
   "where": "3.3 mi by road, a short ride",
   "price": "$35",
   "priceNote": "Day Pass, per adult · rated 4.6 (133)",
   "days": {
    "12-28": [
     "open",
     "$35"
    ],
    "12-29": [
     "open",
     "$35"
    ],
    "12-30": [
     "open",
     "$35"
    ],
    "12-31": [
     "open",
     "$35"
    ],
    "01-01": [
     "open",
     "$45"
    ]
   },
   "gets": "pool, wifi",
   "miss": "",
   "ten": true,
   "url": "https://www.resortpass.com/hotels/the-dalmar-fort-lauderdale?date=2026-12-30",
   "photo": {
    "src": "../photos/others/the-dalmar-fort-lauderdale.webp",
    "alt": "The Dalmar pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/the-dalmar-fort-lauderdale"
   },
   "infants": true,
   "max_party": 20,
   "tax": "7.000"
  },
  {
   "name": "GALLERYone",
   "where": "3.4 mi by road, a short ride",
   "price": "$25",
   "priceNote": "Day Pass, per adult · rated 4.3 (76)",
   "days": {
    "12-28": [
     "open",
     "$25"
    ],
    "12-29": [
     "open",
     "$25"
    ],
    "12-30": [
     "open",
     "$25"
    ],
    "12-31": [
     "open",
     "$25"
    ],
    "01-01": [
     "open",
     "$25"
    ]
   },
   "gets": "pool, wifi",
   "miss": "",
   "ten": true,
   "url": "https://www.resortpass.com/hotels/galleryone-a-doubletree-suites-by-hilton-hotel?date=2026-12-30",
   "photo": {
    "src": "../photos/others/galleryone-a-doubletree-suites-by-hilton.webp",
    "alt": "GALLERYone pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/galleryone-a-doubletree-suites-by-hilton-hotel"
   },
   "infants": true,
   "max_party": 15,
   "tax": "7.000"
  },
  {
   "name": "Sonesta Fort Lauderdale Beach",
   "where": "3.4 mi by road, a short ride",
   "price": "$30",
   "priceNote": "Day Pass, per adult · rated 4.7 (114)",
   "days": {
    "12-28": [
     "few",
     "$30 · 4 left"
    ],
    "12-29": [
     "open",
     "$30"
    ],
    "12-30": [
     "open",
     "$30"
    ],
    "12-31": [
     "open",
     "$30"
    ],
    "01-01": "sold"
   },
   "gets": "pool, beach access, gym, wifi",
   "miss": "ResortPass marks infants as not allowed",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/sonesta-fort-lauderdale-beach?date=2026-12-30",
   "photo": {
    "src": "../photos/others/sonesta-fort-lauderdale-beach.webp",
    "alt": "Sonesta Fort Lauderdale Beach pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/sonesta-fort-lauderdale-beach"
   },
   "infants": false,
   "max_party": 20,
   "tax": "7.000"
  },
  {
   "name": "Pelican Grand Beach Resort",
   "where": "5.0 mi by road, a short ride",
   "price": "$75",
   "priceNote": "Day Pass, per adult · rated 4.4 (563)",
   "days": {
    "12-28": "sold",
    "12-29": "sold",
    "12-30": "sold",
    "12-31": "sold",
    "01-01": "sold"
   },
   "gets": "pool, beach access, wifi",
   "miss": "not on sale Dec 30; max 1 per booking",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/pelican-grand-beach-resort?date=2026-12-30",
   "photo": {
    "src": "../photos/others/pelican-grand-beach-resort.webp",
    "alt": "Pelican Grand Beach Resort pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/pelican-grand-beach-resort"
   },
   "infants": true,
   "max_party": 1,
   "tax": "7.000"
  },
  {
   "name": "EVARA Beach Spa at Auberge Beach Residences",
   "where": "5.2 mi by road, a short ride",
   "price": "$150",
   "priceNote": "Vitality Spa & Beach Pass, per adult · rated 4.2 (87)",
   "days": {
    "12-28": [
     "open",
     "$150"
    ],
    "12-29": [
     "open",
     "$150"
    ],
    "12-30": [
     "open",
     "$150"
    ],
    "12-31": [
     "open",
     "$150"
    ],
    "01-01": [
     "open",
     "$185"
    ]
   },
   "gets": "beach access, wifi",
   "miss": "adults 18+ only, no baby",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/evara-beach-spa-at-auberge-beach-residences?date=2026-12-30",
   "photo": {
    "src": "../photos/others/evara-beach-spa-at-auberge-beach-residen.webp",
    "alt": "EVARA Beach Spa at Auberge Beach Residences pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/evara-beach-spa-at-auberge-beach-residences"
   },
   "infants": false,
   "max_party": 15,
   "tax": "7.000"
  },
  {
   "name": "Marriott Fort Lauderdale Airport",
   "where": "6.1 mi by road, a short ride",
   "price": "$25",
   "priceNote": "Day Pass, per adult · rated 4.4 (745)",
   "days": {
    "12-28": "sold",
    "12-29": "sold",
    "12-30": "sold",
    "12-31": "sold",
    "01-01": [
     "few",
     "$35 · 7 left"
    ]
   },
   "gets": "pool, wifi",
   "miss": "not on sale Dec 30; ResortPass marks infants as not allowed",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/marriott-fort-lauderdale-airport?date=2026-12-30",
   "photo": {
    "src": "../photos/others/marriott-fort-lauderdale-airport.webp",
    "alt": "Marriott Fort Lauderdale Airport pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/marriott-fort-lauderdale-airport"
   },
   "infants": false,
   "max_party": 10,
   "tax": "7.000"
  },
  {
   "name": "Plunge Beach Resort (Lauderdale-by-the-Sea)",
   "where": "9.0 mi by road, a short ride",
   "price": "$50",
   "priceNote": "Beach Pass, per adult · rated 4.4 (243)",
   "days": {
    "12-28": "sold",
    "12-29": "sold",
    "12-30": [
     "few",
     "$50 · 6 left"
    ],
    "12-31": [
     "few",
     "$50 · 6 left"
    ],
    "01-01": [
     "few",
     "$50 · 6 left"
    ]
   },
   "gets": "beach access, wifi",
   "miss": "only 6 passes left on Dec 30",
   "ten": false,
   "url": "https://www.resortpass.com/hotels/plunge-beach-resort?date=2026-12-30",
   "photo": {
    "src": "../photos/others/plunge-beach-resort.webp",
    "alt": "Plunge Beach Resort (Lauderdale-by-the-Sea) pool",
    "credit": "ResortPass listing",
    "href": "https://www.resortpass.com/hotels/plunge-beach-resort"
   },
   "infants": true,
   "max_party": 15,
   "tax": "7.000"
  },
  {
   "name": "Four Seasons Fort Lauderdale",
   "where": "",
   "price": "none",
   "priceNote": "",
   "days": {},
   "gets": "",
   "miss": "No day pass found on ResortPass.",
   "ten": false
  },
  {
   "name": "Lago Mar Beach Resort",
   "where": "",
   "price": "none",
   "priceNote": "",
   "days": {},
   "gets": "",
   "miss": "No day pass found on ResortPass.",
   "ten": false
  }
 ]
}
export const COVERAGE = {
 "searchedLine": "63 hotels on ResortPass for all five days, the Marriott’s own two booking systems, its spa calendar",
 "searched": [
  "<b>ResortPass</b>: every Fort Lauderdale, Hollywood and Dania Beach hotel it lists (63), each read for Dec 28, 29, 30, 31 and Jan 1: 315 pages. A researcher separately read 30 of them, with matching results.",
  "<b>The Marriott’s guest portal</b> (harborbeach.ipoolside.com): cabanas, loungers, daybeds, beach items, spa day pass, courts, kids club, the club membership page. The cabana booking form was opened to its first step and closed without entering anything.",
  "<b>The Marriott spa’s booking engine</b>: open massage times for all five days; one massage was put in the cart to read the calendar and the cart was cleared.",
  "<b>marriott.com</b> for facilities, hours, parking and recent guest reviews; Tripadvisor for the rating, room prices and two forum threads. Reddit pages would not open, so only the snippets Google shows were seen.",
  "DayPass.com lists no Florida hotel. Daycation did not load, so what it lists is unknown."
 ],
 "notLine": "no phone calls made; four things still unknown",
 "not": [
  "Whether the Harbor Beach Club sales office still gives a one-day trial pass, as a Reddit member said about three years ago. It publishes no day rate. Phone: 954-525-4000.",
  "The dated price of a massage on Dec 30: the spa shows it only at the last checkout step, which asks for personal details.",
  "Whether a guest who checks in on Dec 30 may use the pool from the morning.",
  "Whether the lobby wifi works for visitors."
 ],
 "sources": [
  {
   "label": "ResortPass: Fort Lauderdale Marriott Harbor Beach",
   "url": "https://www.resortpass.com/hotels/fort-lauderdale-marriott-harbor-beach-resort-spa?date=2026-12-30",
   "note": "read 5:24 pm"
  },
  {
   "label": "Marriott guest portal: deck cabanas",
   "url": "https://harborbeach.ipoolside.com/seating/deckside-cabana",
   "note": "booking form read 5:33 pm"
  },
  {
   "label": "The Spa at Marriott Harbor Beach: booking",
   "url": "https://na.globalspa.marriott.com/fllsb/23564128/offering?types=1,0,4,8,16",
   "note": "Dec 30 times read 5:36 pm"
  },
  {
   "label": "ResortPass: all Fort Lauderdale day passes",
   "url": "https://www.resortpass.com/s/us/fl/fort-lauderdale/hotel-day-passes?date=2026-12-30",
   "note": "read 5:26 to 5:30 pm"
  },
  {
   "label": "marriott.com: the resort",
   "url": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/overview/"
  }
 ]
}
