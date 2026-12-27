// New Year's Eve from Mango Key. Assembled by research/activities builders; see research/activities.md.
export const CHECKED = "Checked Sun Dec 27, 2026, 5 to 7 pm ET."
export const HERO = {
 "eyebrow": "Thu Dec 31 · everyone early, five stay out",
 "title": "New Year’s Eve in two parts",
 "lede": "Everyone together until 7:30 to 8:40 pm, depending on the night. The parents take the baby home. Five stay out to midnight and get back. Four complete nights; each step says whether it was free, on sale or not read.",
 "photo": {
  "src": "../photos/nye/downtown-countdown-1.webp",
  "alt": "Red fireworks above the crowd at the Downtown Countdown",
  "credit": "City of Fort Lauderdale, Dec 31 2024",
  "href": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown",
  "cap": "Midnight at the Downtown Countdown, 2024"
 },
 "plansTitle": "Four complete nights, hour by hour",
 "plansLine": "Each lane is one group. Teal is the main event, orange is food, purple is the midnight party, grey is getting somewhere.",
 "eventsLine": "148 options from Fort Lauderdale to Miami Beach: 104 seen on sale for Dec 31, 15 free or walk-in, 19 sold out, 4 with nothing on that night, 6 that take bookings by phone or by request only.",
 "points": [
  "A · Marina night, walk home: $173 each for the five",
  "B · Free Downtown Countdown, kids countdown at 7 pm",
  "C · Miami by train, 1:00 am train back: $26 each in fares",
  "D · Private yacht at midnight: $1,700 for the boat, 1 left"
 ]
}
export const PLANS = [
 {
  "id": "marina",
  "letter": "A",
  "tag": "Walk home",
  "short": "Marina night",
  "photo": {
   "src": "../photos/nye/sea-rocket-private-lights-2.webp",
   "alt": "Passengers seated, city lights beyond",
   "credit": "Sea Rocket",
   "href": "https://searocket.com/fort-lauderdale/sea-rocket-new-years-fireworks-cruise/"
  },
  "title": "Stay on the island: lights boat, food hall, party on the dock",
  "line": "Everything happens at Bahia Mar: 17 minutes on foot to the food hall and The Shorely, a few minutes more to the boat docks. Nobody needs a car at any point, and the five walk home after midnight.",
  "big": "$173",
  "small": "each for the five, open bar 9 pm to 1 am · early part about $52 an adult",
  "card": "A private holiday-lights boat for all ten at 6, dinner at the food hall, then The Last Sail party on the same dock. Walk home.",
  "kpis": [
   {
    "label": "Early, all ten",
    "value": "$469 for the boat",
    "sub": "about $52 per adult, plus at least 15% gratuity · dinner $13 to $20 a plate"
   },
   {
    "label": "Late, the five",
    "value": "$173 each",
    "sub": "The Last Sail, premium open bar"
   },
   {
    "label": "Getting home",
    "value": "17 min walk",
    "sub": "straight down Seabreeze Blvd, both times"
   },
   {
    "label": "On sale when read",
    "value": "Boat and party, yes",
    "sub": "boat at 6:00, 7:15 and 8:30 · party tickets, 6 per order · the food hall takes no bookings"
   }
  ],
  "lanes": {
   "start": 15,
   "end": 26,
   "legend": [
    "travel",
    "eat",
    "event",
    "party",
    "home"
   ],
   "rows": [
    {
     "who": "Everyone",
     "sub": "9 adults + baby",
     "blocks": [
      {
       "from": 16.75,
       "to": 17.1,
       "kind": "travel",
       "label": "Walk"
      },
      {
       "from": 17.1,
       "to": 17.9,
       "kind": "eat",
       "label": "Drinks"
      },
      {
       "from": 18,
       "to": 19,
       "kind": "event",
       "label": "Boat"
      },
      {
       "from": 19.15,
       "to": 20.35,
       "kind": "eat",
       "label": "Dinner"
      }
     ]
    },
    {
     "who": "Parents + baby",
     "blocks": [
      {
       "from": 20.4,
       "to": 20.75,
       "kind": "travel",
       "label": "Walk"
      },
      {
       "from": 20.75,
       "to": 26,
       "kind": "home",
       "label": "Home about 8:45"
      }
     ]
    },
    {
     "who": "The five",
     "blocks": [
      {
       "from": 20.4,
       "to": 21,
       "kind": "eat",
       "label": "Bar"
      },
      {
       "from": 21,
       "to": 25,
       "kind": "party",
       "label": "The Last Sail, open bar to 1 am"
      },
      {
       "from": 25,
       "to": 25.35,
       "kind": "travel",
       "label": "Walk"
      }
     ]
    }
   ]
  },
  "note": {
   "kind": "ok",
   "html": "<b>Three swaps for the late part, all a walk from home:</b> Midnight & Mermaids at the Wreck Bar (9 pm seating, $183.85 all in, mushroom and truffle risotto for the vegetarians, 12 minutes from the house); dinner at 3030 Ocean in the Marriott (10 minutes from the house, $145 for five courses, tables for five from 7:45 to 9:30 pm, music at the bar to midnight, but no vegetarian course on the set menu); or the private yacht in plan D."
  },
  "steps": [
   {
    "t": "4:45 pm",
    "who": "all",
    "title": "Walk or scooter to Marina Village",
    "line": "Turn north on Seabreeze Blvd and stay on it: 0.77 mi. The sidewalk was not checked for the scooters; by car it is 3 minutes."
   },
   {
    "t": "6:00 pm",
    "who": "all",
    "photo": {
     "src": "../photos/nye/sea-rocket-private-lights-1.webp",
     "alt": "Full boat facing holiday-lit homes",
     "credit": "Sea Rocket",
     "href": "https://searocket.com/fort-lauderdale/sea-rocket-new-years-fireworks-cruise/"
    },
    "title": "A private holiday-lights boat for the family",
    "line": "One hour on the New River and the Intracoastal past the decorated mansions. The whole boat for up to 12, with a captain. Bring your own drinks. The photo is from the operator’s shared cruise; the private boat itself is not pictured. Scooter users would need to walk a few steps to board; where scooters can be left is not stated.",
    "chips": [
     {
      "status": "sale",
      "text": "On sale: 6:00, 7:15 and 8:30 pm"
     },
     {
      "text": "$399.99 boat, about $469 with fuel charge, tax and fee",
      "ic": "cash"
     },
     {
      "text": "At least 15% gratuity charged on the day",
      "kind": "warn"
     },
     {
      "text": "Final sale",
      "kind": "warn"
     },
     {
      "text": "The operator takes no scooters on board",
      "kind": "warn",
      "ic": "wheel"
     }
    ],
    "link": {
     "label": "Booking calendar",
     "url": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/672743/availability/1964959374/book/?full-items=yes"
    }
   },
   {
    "t": "7:15 pm",
    "who": "all",
    "photo": {
     "src": "../photos/yacht/village-1.webp",
     "alt": "Mainland Bar crowd under palm trees",
     "credit": "Marina Village",
     "href": "https://marinavillageftl.com/happenings-1/",
     "cap": "Mainland Bar"
    },
    "title": "Dinner at the food hall",
    "line": "Eight kiosks and shared tables beside the yachts, no booking. Vegetarian: mushroom truffle Detroit pizza $18, veggie or vegan bowl $17, bean and cheese burrito $12.95, veggie roll $10, veggie sub $14.",
    "chips": [
     {
      "text": "Open to midnight on Thursdays",
      "kind": "good",
      "ic": "clock"
     },
     {
      "text": "Kiosks may close before the bar",
      "kind": "warn"
     }
    ]
   },
   {
    "t": "8:30 pm",
    "who": "home",
    "cls": "split",
    "title": "Parents and the baby head back",
    "line": "17 minutes on foot or 3 by car ($8 to $13 on a normal evening). Fares are still normal before 8 pm going by other cities’ New Year data, and close to it at 8:30."
   },
   {
    "t": "9:00 pm",
    "who": "five",
    "photo": {
     "src": "../photos/yacht/village-4.webp",
     "alt": "The Shorely ferry lounge from the front",
     "credit": "Marina Village",
     "href": "https://marinavillageftl.com/",
     "cap": "The Shorely, 21+"
    },
    "title": "The Last Sail at The Shorely",
    "line": "The bar on the same dock. Doors at 8, premium open bar from 9 pm to 1 am, DJ, runs to 2 am. 21 and over.",
    "chips": [
     {
      "status": "sale",
      "text": "On sale, $173.23 each all in"
     },
     {
      "text": "No refunds",
      "kind": "warn"
     }
    ],
    "link": {
     "label": "Tickets on Eventbrite",
     "url": "https://www.eventbrite.com/e/the-last-sail-new-years-eve-2027-the-shorely-at-marina-village-tickets-2005305556902"
    }
   },
   {
    "t": "Midnight",
    "who": "five",
    "cls": "mid",
    "title": "Countdown on the dock",
    "line": "The city’s own midnight moment, the anchor drop, is downtown, four miles away. Here it is the bar’s countdown among the yachts."
   },
   {
    "t": "1:00 am",
    "who": "five",
    "title": "Walk home",
    "line": "17 minutes down Seabreeze Blvd. No bridge and no train on the way."
   }
  ],
  "sources": [
   {
    "label": "Sea Rocket private lights cruise calendar",
    "url": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/672743/availability/1964959374/book/?full-items=yes"
   },
   {
    "label": "The Last Sail tickets",
    "url": "https://www.eventbrite.com/e/the-last-sail-new-years-eve-2027-the-shorely-at-marina-village-tickets-2005305556902"
   },
   {
    "label": "Marina Village hours and kiosks",
    "url": "https://marinavillageftl.com/location/marina-village/"
   },
   {
    "label": "Midnight & Mermaids tickets",
    "url": "https://www.eventbrite.com/e/midnight-mermaids-new-years-eve-celebration-tickets-2006336538596"
   }
  ]
 },
 {
  "id": "downtown",
  "letter": "B",
  "tag": "Free",
  "short": "Downtown Countdown",
  "photo": {
   "src": "../photos/nye/downtown-countdown-2.webp",
   "alt": "The lighted anchor above the stage and the crowd on SW 2nd Street",
   "credit": "City of Fort Lauderdale, Dec 31 2024",
   "href": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown",
   "cap": "The anchor above the stage, 2024"
  },
  "title": "The free street party: kids countdown at 7, anchor drop at midnight",
  "line": "The city closes SW 2nd Street for bounce houses, a kids countdown at 7 pm, live country music and a lighted anchor that drops at midnight. No ticket.",
  "big": "Free",
  "small": "rides about $14 to $22 a car each way · dinner extra",
  "card": "Family zone and kids countdown downtown, the parents ride home at 7:30, the five stay for the music and the anchor drop.",
  "kpis": [
   {
    "label": "Cost",
    "value": "Free entry",
    "sub": "food and drink sold on site"
   },
   {
    "label": "Getting there",
    "value": "9 min ride",
    "sub": "3.8 mi, two cars for ten"
   },
   {
    "label": "Home after midnight",
    "value": "9 min ride",
    "sub": "no train, too far to walk; expect about double fares"
   },
   {
    "label": "On sale when read",
    "value": "No ticket needed",
    "sub": "city page read 5:50 pm · dinner table for ten read 6:29 pm"
   }
  ],
  "lanes": {
   "start": 15,
   "end": 26,
   "legend": [
    "travel",
    "eat",
    "event",
    "party",
    "home"
   ],
   "rows": [
    {
     "who": "Everyone",
     "sub": "9 adults + baby",
     "blocks": [
      {
       "from": 16.2,
       "to": 16.45,
       "kind": "travel",
       "label": "Ride"
      },
      {
       "from": 16.5,
       "to": 17.4,
       "kind": "event",
       "label": "Kids zone"
      },
      {
       "from": 17.5,
       "to": 18.8,
       "kind": "eat",
       "label": "Dinner"
      },
      {
       "from": 18.85,
       "to": 19.3,
       "kind": "event",
       "label": "7 pm"
      }
     ]
    },
    {
     "who": "Parents + baby",
     "blocks": [
      {
       "from": 19.4,
       "to": 19.8,
       "kind": "travel",
       "label": "Ride"
      },
      {
       "from": 19.8,
       "to": 26,
       "kind": "home",
       "label": "Home by 8"
      }
     ]
    },
    {
     "who": "The five",
     "blocks": [
      {
       "from": 19.4,
       "to": 21.5,
       "kind": "eat",
       "label": "Riverfront bars"
      },
      {
       "from": 21.5,
       "to": 24.3,
       "kind": "party",
       "label": "Music and the anchor drop"
      },
      {
       "from": 24.4,
       "to": 24.9,
       "kind": "travel",
       "label": "Ride"
      }
     ]
    }
   ]
  },
  "note": {
   "kind": "alert",
   "html": "<b>What is not settled:</b> the city promises the anchor, not fireworks, though its own photos from 2024 show them. No ride pickup point is published, and SW 2nd Street stays closed to cars until 9 am on Jan 1. <b>Reported last year:</b> five adults were shot outside a bar in this district on Dec 28, 2025, three days before the event, and the city raised its police presence for the night (Local 10, NBC6, CBS Miami)."
  },
  "steps": [
   {
    "t": "4:15 pm",
    "who": "all",
    "title": "Two cars downtown",
    "line": "Ask for Broward Blvd at SW 5th Ave. SW 2nd Street is closed to cars from SW 5th to SW 1st Ave from 7 am; Broward Blvd, the main road to the north, stays open.",
    "chips": [
     {
      "text": "$14 to $22 a car on a normal evening (estimate)",
      "ic": "car"
     },
     {
      "text": "Scooters: whether they fit in a standard ride is unknown",
      "kind": "warn",
      "ic": "wheel"
     }
    ]
   },
   {
    "t": "4:30 pm",
    "who": "all",
    "photo": {
     "src": "../photos/nye/downtown-countdown-2.webp",
     "alt": "The lighted anchor above the stage and the crowd on SW 2nd Street",
     "credit": "City of Fort Lauderdale, Dec 31 2024",
     "href": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown",
     "cap": "The anchor above the stage, 2024"
    },
    "title": "Family zone opens",
    "line": "Bounce houses, inflatables, face painting, games, contests and a DJ. Flat closed streets, fine for the stroller.",
    "chips": [
     {
      "status": "free",
      "text": "Free, all ages"
     },
     {
      "text": "Family activities to 8:30 pm",
      "ic": "baby",
      "kind": "good"
     }
    ],
    "link": {
     "label": "City of Fort Lauderdale page",
     "url": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown"
    }
   },
   {
    "t": "5:30 pm",
    "who": "all",
    "title": "Early dinner downtown",
    "line": "The House on the River, on the Riverwalk a short walk from the festival, had a table for all ten at 5:00, 5:15, 5:45 and 6:00 pm, on the riverside patio or indoors. Its $69 three-course sunset menu has a pear pasta for the vegetarians (about $88 with tax and tip; the shared starter lists prosciutto). Food is also sold at the festival.",
    "chips": [
     {
      "status": "sale",
      "text": "Table for ten on offer, read 6:29 pm"
     },
     {
      "text": "$69 set menu, vegetarian main named",
      "ic": "leaf",
      "kind": "good"
     }
    ],
    "link": {
     "label": "OpenTable, ten people at 5:30 pm",
     "url": "https://www.opentable.com/r/the-house-on-the-river-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
    }
   },
   {
    "t": "7:00 pm",
    "who": "all",
    "title": "Kids countdown",
    "line": "A full countdown five hours early, made for small children."
   },
   {
    "t": "7:30 pm",
    "who": "home",
    "cls": "split",
    "title": "Parents and the baby ride home",
    "line": "Walk north to Broward Blvd for the pickup. 9 minutes without traffic, at normal evening fares."
   },
   {
    "t": "8:00 pm",
    "who": "five",
    "title": "The block fills up",
    "line": "Live music from 5:30 pm; Ry Rivers and his band headline. The Wharf, an open-air riverfront bar at 20 W Las Olas Blvd, sells $23.47 entry before 10 pm for anyone wanting a base with seats. For a seat all evening instead, The House on the River’s $129 four-course dinner with a midnight toast had tables for five at 9:15 and 9:30 pm.",
    "chips": [
     {
      "status": "sale",
      "text": "The Wharf: on sale, $23.47"
     },
     {
      "text": "21+ after sundown there",
      "kind": "warn"
     }
    ]
   },
   {
    "t": "Midnight",
    "who": "five",
    "cls": "mid",
    "photo": {
     "src": "../photos/nye/downtown-countdown-1.webp",
     "alt": "Red fireworks above the crowd at the Downtown Countdown",
     "credit": "City of Fort Lauderdale, Dec 31 2024",
     "href": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown",
     "cap": "Midnight at the Downtown Countdown, 2024"
    },
    "title": "The anchor drops",
    "line": "A lighted anchor comes down over the stage as the street counts down. The event runs to 1 am."
   },
   {
    "t": "12:30 am",
    "who": "five",
    "title": "Ride home",
    "line": "From Broward Blvd, 9 minutes once moving. The normal fare is $14 to $22 (estimate); the New Year trip data found, from New York, ran at about double at 1 am."
   }
  ],
  "sources": [
   {
    "label": "City of Fort Lauderdale: Downtown Countdown",
    "url": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown",
    "note": "read 5:50 pm"
   },
   {
    "label": "Road closures as reported by FTL Review",
    "url": "https://ftlreview.com/city/fort-lauderdale-new-years-eve-downtown-countdown-road-closures-2026/"
   },
   {
    "label": "The House on the River sunset dinner",
    "url": "https://www.opentable.com/r/the-house-on-the-river-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
   },
   {
    "label": "The Wharf: Captain’s Ball tickets",
    "url": "https://www.eventbrite.com/e/captains-ball-new-years-eve-2027-tickets-2003779858497"
   }
  ]
 },
 {
  "id": "miami",
  "letter": "C",
  "tag": "By train",
  "short": "Miami, Bayfront Park",
  "photo": {
   "src": "../photos/nye/mia-bayfront-countdown-1.webp",
   "alt": "Aerial of Bayfront Park and skyline",
   "credit": "Bayfront Park",
   "href": "https://www.bayfrontparkmiami.com/"
  },
  "title": "Miami by train: the bay by day, dinner in Brickell, fireworks at midnight",
  "line": "A 38 minute train each way. Everyone gets the afternoon in downtown Miami, the parents and the baby take the 7:45 pm train home, and the five stay for the free Bayfront Park countdown before the 1:00 am train.",
  "big": "$26",
  "small": "each in train fares, both ways ($13.23 each way) · the countdown is free",
  "card": "Train at 1:43, the wheel at Bayside, dinner for ten at 5, parents home on the 7:45, the five at Bayfront Park until the 1:00 am train.",
  "kpis": [
   {
    "label": "Trains",
    "value": "$13.23 each way",
    "sub": "SMART fare with fee, per adult · infant fare not shown before checkout"
   },
   {
    "label": "Getting there",
    "value": "1:43 pm train",
    "sub": "arrives 2:21 pm · 9 min ride to the station first"
   },
   {
    "label": "Home after midnight",
    "value": "1:00 am train",
    "sub": "Fort Lauderdale 1:33, home about 1:55 · the only Brightline after 11 pm"
   },
   {
    "label": "On sale when read",
    "value": "Trains and dinner, yes",
    "sub": "the 1:00 am for five read at 5:50 pm · the wheel’s Dec 31 tickets were not read"
   }
  ],
  "lanes": {
   "start": 13,
   "end": 26,
   "legend": [
    "travel",
    "eat",
    "event",
    "party",
    "home"
   ],
   "rows": [
    {
     "who": "Everyone",
     "sub": "9 adults + baby",
     "blocks": [
      {
       "from": 13.25,
       "to": 13.6,
       "kind": "travel",
       "label": "Ride"
      },
      {
       "from": 13.72,
       "to": 14.35,
       "kind": "travel",
       "label": "Train"
      },
      {
       "from": 14.6,
       "to": 16.6,
       "kind": "event",
       "label": "Bayside + wheel"
      },
      {
       "from": 16.65,
       "to": 16.95,
       "kind": "travel",
       "label": "Mover"
      },
      {
       "from": 17,
       "to": 19,
       "kind": "eat",
       "label": "Dinner at Motek"
      },
      {
       "from": 19.1,
       "to": 19.6,
       "kind": "travel",
       "label": "Station"
      }
     ]
    },
    {
     "who": "Parents + baby",
     "blocks": [
      {
       "from": 19.75,
       "to": 20.3,
       "kind": "travel",
       "label": "7:45 train"
      },
      {
       "from": 20.35,
       "to": 20.65,
       "kind": "travel",
       "label": "Ride"
      },
      {
       "from": 20.7,
       "to": 26,
       "kind": "home",
       "label": "Home about 8:40"
      }
     ]
    },
    {
     "who": "The five",
     "blocks": [
      {
       "from": 19.1,
       "to": 19.6,
       "kind": "travel",
       "label": "Mover"
      },
      {
       "from": 19.75,
       "to": 24.2,
       "kind": "party",
       "label": "Bayfront Park countdown"
      },
      {
       "from": 24.25,
       "to": 24.9,
       "kind": "travel",
       "label": "Walk"
      },
      {
       "from": 25,
       "to": 25.55,
       "kind": "travel",
       "label": "1:00 train"
      },
      {
       "from": 25.6,
       "to": 25.9,
       "kind": "travel",
       "label": "Ride"
      }
     ]
    }
   ]
  },
  "note": {
   "kind": "alert",
   "html": "<b>If the 1:00 am train is missed:</b> the next Brightline is 5:45 am. Tri-Rail runs one late train from the same station at 1:05 am to a different Fort Lauderdale station (about 2:00 am). An UberXL averages $66 on a normal day; New York’s New Year rate would make it about $139, and a Miami operator says 2 to 4 times, so up to about $264. The live fare was not read. A six-seat Suburban was quoted at $297 for three hours from 11 pm, tip included."
  },
  "steps": [
   {
    "t": "1:15 pm",
    "who": "all",
    "title": "Two cars to the Brightline station",
    "line": "101 NW 2nd Ave, 3.8 mi, 9 minutes.",
    "chips": [
     {
      "text": "Scooters: whether they fit in a standard ride is unknown",
      "kind": "warn",
      "ic": "wheel"
     }
    ]
   },
   {
    "t": "1:43 pm",
    "who": "all",
    "title": "Train to Miami",
    "line": "Arrives MiamiCentral at 2:21 pm. $12.75 plus a $0.48 fee each: $119.07 for the nine adults. SMART wheelchair spaces were on sale on the trains used here. Brightline allows mobility-device batteries on board; no size limit for four-wheel scooters was found.",
    "chips": [
     {
      "status": "sale",
      "text": "On sale for 9 adults + infant"
     },
     {
      "text": "3:18 to 6:15 pm trains cost $23.43 with fee",
      "kind": "warn"
     }
    ],
    "link": {
     "label": "Brightline, Dec 31 southbound",
     "url": "https://www.gobrightline.com/booking?from=FBT&to=EKW&adults=9&infants=1&start_date=2026-12-31&trip=0"
    }
   },
   {
    "t": "2:40 pm",
    "who": "all",
    "photo": {
     "src": "../photos/nye/day-skyviews-1.webp",
     "alt": "Wheel and skyline at sunset",
     "credit": "Skyviews Miami",
     "href": "https://skyviewsmiami.com/"
    },
    "title": "Bayside and the Skyviews wheel",
    "line": "Free Metromover to the bay, or a 14 minute walk. Shops on the water and an observation wheel with enclosed gondolas, open 1 to 9:30 pm on Thursdays.",
    "chips": [
     {
      "text": "Wheel price and Dec 31 stock not shown",
      "kind": "warn"
     },
     {
      "text": "Indoor swap: Frost Science, 10 to 5, from $29.95",
      "ic": "ticket"
     }
    ]
   },
   {
    "t": "5:00 pm",
    "who": "all",
    "photo": {
     "src": "../photos/nye/mia-motek-brickell-1.webp",
     "alt": "Motek interior with arches and bar",
     "credit": "Motek",
     "href": "https://motek.com/brickell/"
    },
    "title": "Dinner for ten at Motek, Brickell",
    "line": "Israeli-Mediterranean on level 4 of Brickell City Centre. Vegetarian: eggplant dumplings with labneh, artichoke and goat cheese pita, mushroom hummus, $12 to $24 a dish, 20% service added.",
    "chips": [
     {
      "status": "sale",
      "text": "Tables for ten at 5:00 to 6:00"
     }
    ],
    "link": {
     "label": "Motek on OpenTable",
     "url": "https://www.opentable.com/r/motek-brickell-miami"
    }
   },
   {
    "t": "7:45 pm",
    "who": "home",
    "cls": "split",
    "title": "Parents and the baby take the train home",
    "line": "Fort Lauderdale at 8:18 pm, home about 8:40. $52.92 for the four adults. The 8:45 pm is the same price if dinner runs long.",
    "chips": [
     {
      "status": "sale",
      "text": "7:45, 8:45 and 9:45 pm on sale"
     }
    ]
   },
   {
    "t": "7:45 pm",
    "who": "five",
    "photo": {
     "src": "../photos/nye/mia-bayfront-countdown-2.webp",
     "alt": "2027 line-up poster over the park",
     "credit": "Bayfront Park",
     "href": "https://www.bayfrontparkmiami.com/"
    },
    "title": "Into Bayfront Park",
    "line": "Free, first come, first served. Afrojack, Sean Paul, Mario, Oscar D’León and Wilfrido Vargas on stage; food trucks; no folding chairs. Doors opened at 5.",
    "chips": [
     {
      "status": "free",
      "text": "Free entry"
     },
     {
      "text": "VIP open bar from $99, 21+",
      "ic": "ticket"
     }
    ],
    "link": {
     "label": "The Countdown Miami",
     "url": "https://thecountdownmiami.com/2027/"
    }
   },
   {
    "t": "Midnight",
    "who": "five",
    "cls": "mid",
    "photo": {
     "src": "../photos/nye/mia-bayfront-countdown-1.webp",
     "alt": "Aerial of Bayfront Park and skyline",
     "credit": "Bayfront Park",
     "href": "https://www.bayfrontparkmiami.com/"
    },
    "title": "The Big Orange and fireworks over the bay",
    "line": "Miami’s orange climbs the hotel next door and the fireworks go up over Biscayne Bay."
   },
   {
    "t": "12:15 am",
    "who": "five",
    "title": "Walk to the station",
    "line": "0.8 mi, 17 to 18 minutes through the crowd, or the free Metromover, which runs to 2 am. Boarding closes at 12:55 and a missed train forfeits the ticket."
   },
   {
    "t": "1:00 am",
    "who": "five",
    "title": "The last train",
    "line": "Brightline 5190, Fort Lauderdale at 1:33 am, then a 9 to 11 minute ride. $13.23 each.",
    "chips": [
     {
      "status": "sale",
      "text": "On sale for five, read 5:50 pm"
     },
     {
      "text": "Next train 5:45 am",
      "kind": "warn"
     }
    ],
    "link": {
     "label": "Brightline, 1:00 am northbound",
     "url": "https://www.gobrightline.com/booking?from=EKW&to=FBT&adults=5&start_date=2027-01-01&trip=0"
    }
   }
  ],
  "sources": [
   {
    "label": "Brightline booking, Miami to Fort Lauderdale, Jan 1",
    "url": "https://www.gobrightline.com/booking?from=EKW&to=FBT&adults=5&start_date=2027-01-01&trip=0",
    "note": "read 5:50 pm"
   },
   {
    "label": "Brightline booking, Dec 31 southbound",
    "url": "https://www.gobrightline.com/booking?from=FBT&to=EKW&adults=9&infants=1&start_date=2026-12-31&trip=0"
   },
   {
    "label": "The Countdown Miami at Bayfront Park",
    "url": "https://thecountdownmiami.com/2027/"
   },
   {
    "label": "Tri-Rail New Year late train",
    "url": "https://www.tri-rail.com/pages/view/happy-new-year"
   },
   {
    "label": "Miami Supreme Limo quote page",
    "url": "https://miamisupremelimo.com/fort-lauderdale-to-miami-car-service/"
   }
  ]
 },
 {
  "id": "yacht",
  "letter": "D",
  "tag": "On the water",
  "short": "Midnight on a yacht",
  "photo": {
   "src": "../photos/yacht/bruschi-40-bahia-mar-1.webp",
   "alt": "40 ft Sea Ray from the side, skyline behind",
   "credit": "Viator",
   "href": "https://www.viator.com/tours/Fort-Lauderdale/8-Person-Boat-Rental-Gas-included-be-your-own-captain-Price-per-boat/d660-169162P5"
  },
  "title": "A private yacht at midnight, from the marina you can walk to",
  "line": "The 40 ft yacht at Bahia Mar sells one New Year’s Eve charter: 9:30 pm to 1:30 am for up to 12, captain aboard, bring your own food and drink. One was left when read.",
  "big": "$1,700",
  "small": "boat $1,300 + captain $400, tip extra · $340 each for five",
  "card": "A lights cruise and dinner at the marina with everyone, then the five board a private 40 ft yacht from 9:30 pm to 1:30 am.",
  "kpis": [
   {
    "label": "Late, the five",
    "value": "$1,700 + tip",
    "sub": "40 ft yacht for up to 12 · $340 each for five"
   },
   {
    "label": "Early, all ten",
    "value": "about $33 each",
    "sub": "shared lights cruise: about $328 for all ten with fuel charge, tax and fees (estimate), plus 15% gratuity"
   },
   {
    "label": "Getting home",
    "value": "17 to 20 min walk",
    "sub": "the yacht returns to Bahia Mar at 1:30 am"
   },
   {
    "label": "On sale when read",
    "value": "1 left",
    "sub": "read 5:47 pm · final sale, the refund window has passed"
   }
  ],
  "lanes": {
   "start": 15,
   "end": 26,
   "legend": [
    "travel",
    "eat",
    "event",
    "party",
    "home"
   ],
   "rows": [
    {
     "who": "Everyone",
     "sub": "9 adults + baby",
     "blocks": [
      {
       "from": 17.4,
       "to": 17.75,
       "kind": "travel",
       "label": "Walk"
      },
      {
       "from": 18.25,
       "to": 19.25,
       "kind": "event",
       "label": "Cruise"
      },
      {
       "from": 19.35,
       "to": 20.55,
       "kind": "eat",
       "label": "Dinner"
      }
     ]
    },
    {
     "who": "Parents + baby",
     "blocks": [
      {
       "from": 20.65,
       "to": 21,
       "kind": "travel",
       "label": "Walk"
      },
      {
       "from": 21,
       "to": 26,
       "kind": "home",
       "label": "Home about 9"
      }
     ]
    },
    {
     "who": "The five",
     "blocks": [
      {
       "from": 20.65,
       "to": 21.4,
       "kind": "eat",
       "label": "Bar"
      },
      {
       "from": 21.5,
       "to": 25.5,
       "kind": "party",
       "label": "Private yacht, 9:30 pm to 1:30 am"
      },
      {
       "from": 25.5,
       "to": 25.85,
       "kind": "travel",
       "label": "Walk"
      }
     ]
    }
   ]
  },
  "note": {
   "kind": "alert",
   "html": "<b>Read before paying:</b> the booking calendar says 9:30 pm to 1:30 am while the page text says 9 pm to 1 am. The same boat’s 9:30 pm start showed as taken on Viator that evening, so only the operator’s own calendar had it. The calendar lists a group size of 10 to 12 and one price for the boat, whatever the head count. The captain is $100 an hour on top, the price “may change at checkout”, and the yacht is not wheelchair accessible. The operator says fireworks start at midnight off the downtown waterfront; the city lists only the anchor drop. <b>Cheaper boats across midnight, also on sale when read:</b> a private 10:30 pm to 12:30 am slot from a dock 2.7 miles away at $450 or $650 before tax, fees and captain (Baymingo), and this operator’s 37 ft yacht for up to 10 at $1,100 plus captain (stock not read)."
  },
  "steps": [
   {
    "t": "5:25 pm",
    "who": "all",
    "title": "Walk or scooter to Marina Village",
    "line": "0.77 mi up Seabreeze Blvd, 17 minutes. The cruise asks you to be at C-Dock 25 minutes early."
   },
   {
    "t": "6:15 pm",
    "who": "all",
    "photo": {
     "src": "../photos/nye/sea-rocket-lights-1.webp",
     "alt": "Red and blue lit Sea Rocket boat, night",
     "credit": "Sea Rocket",
     "href": "https://searocket.com/fort-lauderdale/sea-rocket-new-years-fireworks-cruise/"
    },
    "title": "Holiday-lights cruise",
    "line": "A shared one-hour cruise past the decorated mansions. Guests need to manage a few steps; scooters stay on the dock.",
    "chips": [
     {
      "status": "sale",
      "text": "On sale: 5, 6:15, 7:30, 8:45 and 10 pm"
     },
     {
      "text": "$29.99 adult, $24.99 for 65+, $4.99 infant, plus tax and fees",
      "ic": "cash"
     },
     {
      "text": "No wheelchairs or scooters aboard",
      "kind": "warn",
      "ic": "wheel"
     }
    ],
    "link": {
     "label": "Booking calendar",
     "url": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/598844/calendar/2026/12/?full-items=yes"
    }
   },
   {
    "t": "7:20 pm",
    "who": "all",
    "photo": {
     "src": "../photos/yacht/village-2.webp",
     "alt": "Bahia Mar yachts from above, ocean behind",
     "credit": "Bahia Mar Yachting Center",
     "href": "https://bahiamaryachtingcenter.com/",
     "cap": "The yachts next door"
    },
    "title": "Dinner at the food hall",
    "line": "Eight kiosks, shared tables, no booking. Vegetarian plates from $10 to $18."
   },
   {
    "t": "8:40 pm",
    "who": "home",
    "cls": "split",
    "title": "Parents and the baby head back",
    "line": "17 minutes on foot or 3 by car."
   },
   {
    "t": "9:15 pm",
    "who": "five",
    "photo": {
     "src": "../photos/yacht/bruschi-40-bahia-mar-1.webp",
     "alt": "40 ft Sea Ray from the side, skyline behind",
     "credit": "Viator",
     "href": "https://www.viator.com/tours/Fort-Lauderdale/8-Person-Boat-Rental-Gas-included-be-your-own-captain-Price-per-boat/d660-169162P5"
    },
    "title": "Meet the captain outside Dock B",
    "line": "The lead guest signs the charter agreement. Fuel, a restroom, a cooler, ice and water are on board; food and drinks are yours to bring.",
    "chips": [
     {
      "status": "few",
      "text": "1 left: Thu Dec 31, 9:30 pm, from $1,300"
     },
     {
      "text": "Captain $100 an hour, plus gratuity",
      "ic": "cash"
     },
     {
      "text": "Final sale",
      "kind": "warn"
     }
    ],
    "link": {
     "label": "The operator’s New Year’s Eve page",
     "url": "https://bruschiboatrental.com/boats/new-years-eve-tours-on-yachts-37-to-40-ft-2/"
    }
   },
   {
    "t": "Midnight",
    "who": "five",
    "cls": "mid",
    "photo": {
     "src": "../photos/yacht/bruschi-40-bahia-mar-1.webp",
     "alt": "40 ft Sea Ray from the side, skyline behind",
     "credit": "Viator",
     "href": "https://www.viator.com/tours/Fort-Lauderdale/8-Person-Boat-Rental-Gas-included-be-your-own-captain-Price-per-boat/d660-169162P5"
    },
    "title": "Midnight on the water",
    "line": "Four hours aboard. The operator’s page names the downtown waterfront as the midnight spot; the city lists an anchor drop there, not fireworks."
   },
   {
    "t": "1:30 am",
    "who": "five",
    "title": "Back at Bahia Mar",
    "line": "17 to 20 minutes home on foot, or a 3 minute ride."
   }
  ],
  "sources": [
   {
    "label": "Bruschi Boat Rental: New Year’s Eve yachts, Fort Lauderdale",
    "url": "https://bruschiboatrental.com/boats/new-years-eve-tours-on-yachts-37-to-40-ft-2/",
    "note": "calendar read 5:47 pm"
   },
   {
    "label": "The same 40 ft yacht on Viator",
    "url": "https://www.viator.com/tours/Fort-Lauderdale/8-Person-Boat-Rental-Gas-included-be-your-own-captain-Price-per-boat/d660-169162P5",
    "note": "5.0 from 573 reviews"
   },
   {
    "label": "Sea Rocket holiday lights cruise",
    "url": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/598844/availability/1964947263/book/?full-items=yes"
   }
  ]
 }
]
export const EVENTS = [
 {
  "id": "midnight-mermaids",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Dinner and mermaid show",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Both seatings on sale",
  "name": "Midnight & Mermaids at the Wreck Bar",
  "price": "$183.85",
  "priceNote": "Per person with fees, tax and 18% gratuity. Three-course menu and show. No refunds.",
  "time": "Seating 1: 7 pm dinner, show 8 to 9 pm. Seating 2: 9 pm dinner, show 10 to 11 pm. Lobby DJ and countdown to 1 am",
  "place": "B Ocean Resort, The Wreck Bar, 12 min walk (0.6 mi)",
  "age": "21+, ID checked",
  "veg": "Wild Mushroom & Truffle Risotto",
  "book": "https://www.eventbrite.com/e/midnight-mermaids-new-years-eve-celebration-tickets-2006336538596",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "12 min walk, or 2 min ride before traffic",
  "access": "",
  "good": "A 12 min walk home down Seabreeze Blvd, with a named vegetarian risotto on the menu.",
  "catch": "21+ on both seatings, so the baby cannot come. Tickets are not refundable.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/midnight-mermaids-1.webp",
    "alt": "Wreck Bar room, portholes behind bar",
    "credit": "B Ocean Resort",
    "href": "https://www.boceanresort.com/dining/the-wreck-bar/"
   },
   {
    "src": "../photos/nye/midnight-mermaids-2.webp",
    "alt": "Pink-tail mermaid event poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/midnight-mermaids-new-years-eve-celebration-tickets-2006336538596"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/midnight-mermaids-new-years-eve-celebration-tickets-2006336538596"
   },
   {
    "label": "B Ocean Resort",
    "url": "https://www.boceanresort.com/dining/the-wreck-bar/"
   }
  ]
 },
 {
  "id": "3030-ocean",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Five-course dinner, music at the bar to midnight",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for five: 7:45 to 9:30 pm",
  "name": "3030 Ocean at Marriott Harbor Beach",
  "price": "$145",
  "priceNote": "Per adult: five courses and a glass of bubbles. Tax and gratuity extra. Parties of up to 8.",
  "time": "Dinner 6 to 10 pm, then live music at the bar until the midnight countdown",
  "place": "3030 Ocean, Marriott Harbor Beach, 10 min walk (0.5 mi)",
  "age": "Age rule not stated",
  "veg": "The set menu lists no vegetarian course",
  "book": "https://www.opentable.com/r/3030-ocean-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:33 pm",
  "photos": [
   {
    "src": "../photos/marriott/3030-ocean.webp",
    "alt": "The 3030 Ocean dining room",
    "credit": "Marriott Harbor Beach",
    "href": "https://www.marriott.com/en-us/hotels/fllsb-fort-lauderdale-marriott-harbor-beach-resort-and-spa/photos/"
   }
  ],
  "bookLabel": "OpenTable",
  "home": "10 min walk",
  "access": "",
  "good": "A seated New Year’s Eve 10 minutes on foot from the house, with the bar counting down to midnight.",
  "catch": "Every course on the set menu has seafood or meat (scallop, Iberico ham, pancetta salad, short rib and prawn), and it takes parties of up to 8, not all ten.",
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/3030-ocean-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00"
   }
  ]
 },
 {
  "tier": "card",
  "where": "fll",
  "free": false,
  "baby": false,
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "read": "read Sun Dec 27, 6:43 pm",
  "photos": [
   {
    "src": "../photos/nye/p66-garni-1.webp",
    "alt": "Garni restaurant at Pier Sixty-Six",
    "credit": "OpenTable listing",
    "href": "https://www.opentable.com/r/garni-fort-lauderdale"
   }
  ],
  "id": "p66-garni",
  "kind": "dinner",
  "kindLabel": "Hotel family buffet",
  "early": true,
  "late": false,
  "name": "Garni New Year’s Eve buffet at Pier Sixty-Six",
  "status": "sale",
  "statusLabel": "Tables for five: 5:00 to 6:00 pm",
  "price": "$115",
  "priceNote": "Per adult, $70 per child, buffet 5 to 9 pm. Tax and gratuity not read.",
  "time": "5 to 9 pm; for five OpenTable offered 5:00, 5:15, 5:30, 5:45 and 6:00 pm",
  "place": "Garni, Pier Sixty-Six Resort, 9 min walk (0.4 mi)",
  "home": "9 min walk",
  "access": "",
  "good": "A 9 minute walk from the house, at family hours, with children priced separately.",
  "catch": "OpenTable says a party of ten is too large to book online, so it would be two tables of five, and side-by-side tables were not confirmed.",
  "book": "https://www.opentable.com/r/garni-fort-lauderdale?covers=5&dateTime=2026-12-31T17%3A30%3A00",
  "bookLabel": "OpenTable",
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/garni-fort-lauderdale?covers=5&dateTime=2026-12-31T17%3A30%3A00"
   },
   {
    "label": "Pier Sixty-Six",
    "url": "https://piersixtysix.com/holiday-season"
   }
  ]
 },
 {
  "tier": "card",
  "where": "fll",
  "free": false,
  "baby": false,
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "read": "read Sun Dec 27, 6:43 pm",
  "photos": [
   {
    "src": "../photos/nye/p66-calusso-1.webp",
    "alt": "Calusso restaurant at Pier Sixty-Six",
    "credit": "OpenTable listing",
    "href": "https://www.opentable.com/r/calusso-fort-lauderdale"
   }
  ],
  "id": "p66-calusso",
  "kind": "dinner",
  "kindLabel": "Five-course dinner, party to midnight",
  "early": false,
  "late": true,
  "name": "Calusso at Pier Sixty-Six",
  "status": "sale",
  "statusLabel": "For five: 5:45, 6:00, 10:15 or 10:30 pm",
  "price": "$375",
  "priceNote": "Per person, prepaid, second seating: five courses, then champagne, live music and a dance floor through midnight. The first seating is $250.",
  "time": "First seating 5:45 or 6:00 pm, second seating 10:15 or 10:30 pm",
  "place": "Calusso, Pier Sixty-Six Resort, 9 min walk (0.4 mi)",
  "home": "9 min walk",
  "access": "",
  "good": "A seated midnight with music and dancing, a 9 minute walk from the house.",
  "catch": "$375 each for the seating that runs through midnight, the menu was not read, and nothing showed for a table of ten.",
  "book": "https://www.opentable.com/r/calusso-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "bookLabel": "OpenTable",
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/calusso-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00"
   }
  ]
 },
 {
  "id": "shorely-last-sail",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Marina party, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, 6 tickets per order",
  "name": "The Last Sail at The Shorely",
  "price": "$173.23",
  "priceNote": "Per person with fees and gratuity, premium open bar 9 pm to 1 am. Tables $400 for 3 to $2,500 for 8. A free RSVP tier exists. No refunds.",
  "time": "Doors 8 pm, open bar 9 pm to 1 am, ends 2 am",
  "place": "The Shorely at Marina Village (Bahia Mar), 17 min walk (0.8 mi)",
  "age": "21+",
  "veg": "Drinks package only; food hall next door",
  "book": "https://www.eventbrite.com/e/the-last-sail-new-years-eve-2027-the-shorely-at-marina-village-tickets-2005305556902",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "17 min walk, or 2 min ride before traffic",
  "access": "",
  "good": "At the marina a 17 min walk from the house, so the five can walk home.",
  "catch": "21+. A related listing for the same night says free RSVPs alone do not secure entry.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/yacht/village-4.webp",
    "alt": "The Shorely ferry lounge from the front",
    "credit": "Marina Village",
    "href": "https://marinavillageftl.com/",
    "cap": "The Shorely, 21+"
   },
   {
    "src": "../photos/nye/shorely-last-sail-2.webp",
    "alt": "The Last Sail event poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/the-last-sail-new-years-eve-2027-the-shorely-at-marina-village-tickets-2005305556902"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/the-last-sail-new-years-eve-2027-the-shorely-at-marina-village-tickets-2005305556902"
   },
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/spence-new-years-eve-2027-at-the-shorely-tickets-2006433436420"
   },
   {
    "label": "Marina Village",
    "url": "https://marinavillageftl.com/"
   }
  ]
 },
 {
  "id": "sea-rocket-lights",
  "tier": "card",
  "where": "fll",
  "kind": "cruise",
  "kindLabel": "Shared holiday lights cruise",
  "early": true,
  "late": true,
  "free": false,
  "baby": true,
  "status": "sale",
  "statusLabel": "All five sailings on sale",
  "name": "Sea Rocket Holiday Lights Cruise",
  "price": "$29.99 adult",
  "priceNote": "One hour, per seat, 6:15 pm prices: general $29.99, bench $34.99, bow $39.99, 65+ $24.99, child $19.99, infant $4.99. Taxes and fees extra.",
  "time": "Sails 5, 6:15, 7:30, 8:45 and 10 pm, one hour each. Arrive 25 min early",
  "place": "Sea Rocket, C-Dock at Bahia Mar, 17 to 23 min walk",
  "age": "All ages",
  "veg": "",
  "book": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/598844/availability/1964947263/book/?full-items=yes",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "17 to 23 min walk, or 3 min ride before traffic",
  "access": "No wheelchairs or scooters aboard. Crew help guests who can walk a short distance. Restroom aboard.",
  "good": "Leaves from Bahia Mar, a 17 to 23 min walk, and has a $4.99 infant ticket.",
  "catch": "No wheelchairs or mobility scooters aboard; guests must be able to transfer and walk a short distance.",
  "bookLabel": "FareHarbor",
  "photos": [
   {
    "src": "../photos/nye/sea-rocket-lights-1.webp",
    "alt": "Red and blue lit Sea Rocket boat, night",
    "credit": "Sea Rocket",
    "href": "https://searocket.com/fort-lauderdale/sea-rocket-new-years-fireworks-cruise/"
   },
   {
    "src": "../photos/nye/sea-rocket-lights-2.webp",
    "alt": "Full boat facing holiday-lit homes",
    "credit": "Sea Rocket",
    "href": "https://searocket.com/fort-lauderdale/sea-rocket-new-years-fireworks-cruise/"
   }
  ],
  "sources": [
   {
    "label": "FareHarbor",
    "url": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/598844/availability/1964947263/book/?full-items=yes"
   },
   {
    "label": "FareHarbor",
    "url": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/691348/availability/1946821689/book/?full-items=yes"
   }
  ]
 },
 {
  "id": "sea-rocket-private-lights",
  "tier": "card",
  "where": "fll",
  "kind": "cruise",
  "kindLabel": "Private holiday lights cruise",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "All three sailings on sale",
  "name": "Sea Rocket private lights cruise for 12",
  "price": "$399.99 for the boat",
  "priceNote": "Whole boat, up to 12 passengers, one hour. About $40 each for ten. Tax, fees and tip extra.",
  "time": "Sails 6, 7:15 and 8:30 pm, one hour each",
  "place": "Sea Rocket at Bahia Mar, 17 to 23 min walk",
  "age": "Age rule not stated for this boat",
  "veg": "",
  "book": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/672743/availability/1964959374/book/?full-items=yes",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "17 to 23 min walk, or 3 min ride before traffic",
  "access": "Not stated for this boat",
  "good": "One booking covers the whole family on a private boat for up to 12.",
  "catch": "Scooter access on this boat is not stated; the operator's larger boat does not take them.",
  "bookLabel": "FareHarbor",
  "photos": [
   {
    "src": "../photos/nye/sea-rocket-private-lights-1.webp",
    "alt": "Full boat facing holiday-lit homes",
    "credit": "Sea Rocket",
    "href": "https://searocket.com/fort-lauderdale/sea-rocket-new-years-fireworks-cruise/"
   },
   {
    "src": "../photos/nye/sea-rocket-private-lights-2.webp",
    "alt": "Passengers seated, city lights beyond",
    "credit": "Sea Rocket",
    "href": "https://searocket.com/fort-lauderdale/sea-rocket-new-years-fireworks-cruise/"
   }
  ],
  "sources": [
   {
    "label": "FareHarbor",
    "url": "https://fareharbor.com/embeds/book/searocketftlauderdale/items/672743/availability/1964959374/book/?full-items=yes"
   }
  ]
 },
 {
  "id": "jungle-queen",
  "tier": "card",
  "where": "fll",
  "kind": "cruise",
  "kindLabel": "Dinner and show cruise",
  "early": true,
  "late": false,
  "free": false,
  "baby": true,
  "status": "sale",
  "statusLabel": "On sale, up to 20 seats selectable",
  "name": "Jungle Queen: Holidays at Tropical Isle",
  "price": "$84.95 adult",
  "priceNote": "Dinner, island show and cruise. Ages 3 to 12 $59.95. Infant price not shown. Tax and fees extra.",
  "time": "6 to 10 pm",
  "place": "Jungle Queen Riverboat, Bahia Mar, 17 to 23 min walk",
  "age": "All ages; infants 0 to 2 have their own ticket",
  "veg": "No vegetarian main seen",
  "book": "https://fareharbor.com/embeds/book/junglequeen/items/751143/availability/-22445851/book/?full-items=yes",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Family riverboat from Bahia Mar, a 17 to 23 min walk, with seats for all ten on sale.",
  "catch": "Advertised menu is ribs, chicken and fries, with no vegetarian main seen, and it ends at 10 pm.",
  "bookLabel": "FareHarbor",
  "photos": [
   {
    "src": "../photos/nye/jungle-queen-1.webp",
    "alt": "White Jungle Queen riverboat at dusk",
    "credit": "Jungle Queen",
    "href": "https://junglequeen.com/"
   },
   {
    "src": "../photos/nye/jungle-queen-2.webp",
    "alt": "Kids clapping at the island show",
    "credit": "Jungle Queen",
    "href": "https://junglequeen.com/"
   }
  ],
  "sources": [
   {
    "label": "FareHarbor",
    "url": "https://fareharbor.com/embeds/book/junglequeen/items/751143/availability/-22445851/book/?full-items=yes"
   },
   {
    "label": "Jungle Queen",
    "url": "https://junglequeen.com/"
   }
  ]
 },
 {
  "id": "sunset-rooftop",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Early rooftop event",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale; 10 at once not tested",
  "name": "Sunset Celebration at Seabreeze Rooftop",
  "price": "$49",
  "priceNote": "Per adult: six food offerings, welcome cocktail and sunset toast. Free cancellation until 11:59 pm the day before.",
  "time": "5 to 9 pm",
  "place": "Courtyard by Marriott Oceanside, 25 min walk (1.2 mi)",
  "age": "21+",
  "veg": "No vegetarian main seen",
  "book": "https://www.resortpass.com/experiences/event-3242293?date=2026-12-31",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "25 min walk, or 5 min ride before traffic",
  "access": "",
  "good": "$49 with food, a 25 min walk from the house, and free to cancel until the day before.",
  "catch": "21+ only, so not for the baby, and it ends at 9 pm.",
  "bookLabel": "ResortPass",
  "photos": [],
  "sources": [
   {
    "label": "ResortPass",
    "url": "https://www.resortpass.com/experiences/event-3242293?date=2026-12-31"
   },
   {
    "label": "Discover FTL Beach",
    "url": "https://discoverftlbeach.com/event/new-years-eve-sunset-celebration/"
   }
  ]
 },
 {
  "id": "burlock-coast",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Farm-to-table restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Burlock Coast at The Ritz-Carlton",
  "price": "not shown",
  "priceNote": "Sold as \"New Year's Eve 2026/7\". Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Burlock Coast, The Ritz-Carlton, 31 min walk (1.4 mi)",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/burlock-coast",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "On the beach road, 1.4 miles from the house, with three early table times for ten.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/burlock-coast"
   }
  ]
 },
 {
  "id": "lona",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Mexican buffet party",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 5:30 and 5:45 pm, 2 times left",
  "name": "New Year's Eve at Lona",
  "price": "$149",
  "priceNote": "Per person: buffet, welcome cocktail and unlimited margaritas. Tax and service extra. Child price not shown.",
  "time": "Buffet 5 to 11 pm, party to 1 am, toast at midnight",
  "place": "Lona Cocina Tequileria, The Westin, 1.8 mi, 5 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "No vegetarian main seen",
  "book": "https://www.opentable.com/booking/experiences-availability?rid=166426&restref=166426&experienceId=874680",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "38 min walk, or 5 min ride before traffic",
  "access": "",
  "good": "One ticket runs from the 5 pm buffet to the midnight toast, with tables for ten on sale.",
  "catch": "The buffet is tacos and carving stations, with no vegetarian main seen.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/lona-1.webp",
    "alt": "Collage: patio, DJ, tacos, margaritas",
    "credit": "Discover FTL Beach",
    "href": "https://discoverftlbeach.com/event/new-years-eve-at-lona/"
   }
  ],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/booking/experiences-availability?rid=166426&restref=166426&experienceId=874680"
   },
   {
    "label": "Discover FTL Beach",
    "url": "https://discoverftlbeach.com/event/new-years-eve-at-lona/"
   }
  ]
 },
 {
  "id": "conrad-gatsby",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Hotel party, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Every ticket type on sale",
  "name": "Gatsby's NYE Soiree at the Conrad",
  "price": "$289 adult",
  "priceNote": "Open bar, food stations, reserved seat. Ages 13 to 20 $149, 6 to 12 $99, under 5 free. 20% operations charge and 7% tax are extra. Not refundable.",
  "time": "8 pm to 1 am, fireworks and champagne at midnight",
  "place": "Conrad Fort Lauderdale Beach, 2.0 mi, 6 min ride before traffic",
  "age": "All ages; under 5 free with a ticket",
  "veg": "No vegetarian main seen; menu not published",
  "book": "https://events.ticketleap.com/tickets/conrad-fort-lauderdale-beach/gatsbys-nye-soiree-2026-conrad-fort-lauderdale-beach",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "45 min walk, or 6 min ride before traffic",
  "access": "",
  "good": "Hotel promises midnight fireworks seen from its 6th-floor ocean deck, with a reserved seat.",
  "catch": "20% charge and 7% tax come on top of $289, and tickets can no longer be refunded.",
  "bookLabel": "Ticketleap",
  "photos": [
   {
    "src": "../photos/nye/conrad-gatsby-1.webp",
    "alt": "Couple popping champagne, confetti",
    "credit": "Discover FTL Beach",
    "href": "https://discoverftlbeach.com/event/gatsbys-nye-soiree-2026-at-conrad/"
   }
  ],
  "sources": [
   {
    "label": "Ticketleap",
    "url": "https://events.ticketleap.com/tickets/conrad-fort-lauderdale-beach/gatsbys-nye-soiree-2026-conrad-fort-lauderdale-beach"
   },
   {
    "label": "Discover FTL Beach",
    "url": "https://discoverftlbeach.com/event/gatsbys-nye-soiree-2026-at-conrad/"
   }
  ]
 },
 {
  "id": "atlantic-sky-bar",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Rooftop dinner, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Dinner Under the Stars at SKY Bar",
  "price": "$217.31",
  "priceNote": "Per person with fees, 7% tax and 20% gratuity: four-course dinner and open bar. The refund cut-off has passed.",
  "time": "Open bar 8:30 pm to midnight, dinner 9 pm, ends 12:30 am",
  "place": "SKY Bar, The Atlantic Hotel & Spa (5th floor pool deck), 2.0 mi, 6 min ride before traffic",
  "age": "Under 18 with a guardian",
  "veg": "Vegetarian entree offered, dish not named",
  "book": "https://www.eventbrite.com/e/new-years-eve-2027-celebration-dinner-under-the-stars-oceanfront-tickets-2006626967276",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "45 min walk, or 6 min ride before traffic",
  "access": "5th floor pool deck; moves indoors in poor weather",
  "good": "All-in price covers dinner and open bar, and a vegetarian entree can be requested at checkout.",
  "catch": "The vegetarian dish is not named, and refunds closed 7 days before.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/atlantic-sky-bar-1.webp",
    "alt": "Midnight dinner event poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/new-years-eve-2027-celebration-dinner-under-the-stars-oceanfront-tickets-2006626967276"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/new-years-eve-2027-celebration-dinner-under-the-stars-oceanfront-tickets-2006626967276"
   }
  ]
 },
 {
  "id": "escape-rooftop",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Rooftop party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Escape Rooftop at Kimpton Shorebreak",
  "price": "$64.78",
  "priceNote": "Per person with fees, entry only. Open bar 8 pm to midnight $173.23. Rooftop VIP $230.33.",
  "time": "6 pm to midnight, open bar from 8 pm",
  "place": "Kimpton Shorebreak Fort Lauderdale, 2.1 mi, 6 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/celebrate-new-years-eve-at-escape-rooftop-tickets-2003750976109",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "45 min walk, or 6 min ride before traffic",
  "access": "",
  "good": "Rooftop near the beach with entry at $64.78 and three ticket levels on sale.",
  "catch": "The listing ends at midnight, and drinks cost extra on the entry ticket.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/escape-rooftop-1.webp",
    "alt": "Champagne bottle and sparklers poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/celebrate-new-years-eve-at-escape-rooftop-tickets-2003750976109"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/celebrate-new-years-eve-at-escape-rooftop-tickets-2003750976109"
   }
  ]
 },
 {
  "id": "kapow",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Restaurant party, open bar",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "First 50 tickets on sale",
  "name": "Sake & Silk at Kapow",
  "price": "$87.61",
  "priceNote": "Per person with fees, open bar, first 50 tickets. Next price $110.45, then $133.28 on the day.",
  "time": "Dinner bookings until 9 pm, party 10 pm to 2 am",
  "place": "Kapow Fort Lauderdale, 3.0 mi, 7 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/sake-silk-new-years-eve-2026-at-kapow-fort-lauderdale-tickets-2007658213762",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "7 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Open bar party to 2 am at $87.61, 3 miles from the house.",
  "catch": "The low price covers only the first 50 tickets.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/kapow-1.webp",
    "alt": "Dark silk event poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/sake-silk-new-years-eve-2026-at-kapow-fort-lauderdale-tickets-2007658213762"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/sake-silk-new-years-eve-2026-at-kapow-fort-lauderdale-tickets-2007658213762"
   }
  ]
 },
 {
  "id": "babies-ballers",
  "tier": "card",
  "where": "fll",
  "kind": "family",
  "kindLabel": "Family party, early countdown",
  "early": true,
  "late": false,
  "free": false,
  "baby": true,
  "status": "sale",
  "statusLabel": "$25 deposits on sale; 10 at once not tested",
  "name": "Babies & Ballers at Tarpon River Brewing",
  "price": "$75 adult",
  "priceNote": "Per person with buffet: age 14 and up $75, ages 3 to 13 $25, under 3 free. Gratuity added. $25 deposit for every guest, babies included, comes off the bill.",
  "time": "5 to 9 pm, balloon drop at 8 pm",
  "place": "Tarpon River Brewing (restored Snyder Stables), 3.3 mi, 8 min ride before traffic",
  "age": "All ages",
  "veg": "No vegetarian main seen. Sides: Caesar salad, warm potato salad, green beans; kids' mac and cheese",
  "book": "https://products.spothopperapp.com/checkout?spotId=100330&externalProductId=3760536",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "Scooter access not stated",
  "good": "Made for babies: under 3 free, assigned seats, buffet and an 8 pm balloon drop.",
  "catch": "The buffet names no vegetarian main for adults, only sides, salad and kids' mac and cheese.",
  "bookLabel": "Reserve with deposit",
  "photos": [
   {
    "src": "../photos/nye/babies-ballers-1.webp",
    "alt": "Babies in party hats, balloons, event poster",
    "credit": "Tarpon River Brewing",
    "href": "https://tarponriverbrewing.com/events"
   },
   {
    "src": "../photos/nye/babies-ballers-2.webp",
    "alt": "Brewery building exterior, former stables",
    "credit": "Tarpon River Brewing",
    "href": "https://tarponriverbrewing.com/"
   }
  ],
  "sources": [
   {
    "label": "Tarpon River Brewing checkout",
    "url": "https://products.spothopperapp.com/checkout?spotId=100330&externalProductId=3760536"
   },
   {
    "label": "Tarpon River Brewing",
    "url": "https://tarponriverbrewing.com/events"
   }
  ]
 },
 {
  "id": "carrie-b",
  "tier": "card",
  "where": "fll",
  "kind": "cruise",
  "kindLabel": "Holiday lights cruise",
  "early": true,
  "late": false,
  "free": false,
  "baby": true,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Carrie B Christmas Ship lights cruise",
  "price": "$34.95 adult",
  "priceNote": "Cruise only. Ages 3 to 12 $17.95. Price for 2 and under not shown.",
  "time": "7 to 9:10 pm",
  "place": "Carrie B Cruises, 3.5 mi, 8 min ride before traffic",
  "age": "Ages 2 and under have their own ticket",
  "veg": "Snacks only: popcorn and pretzels",
  "book": "https://fareharbor.com/embeds/book/carriebcruises/items/509344/availability/2007630914/book/?full-items=yes",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "Air-conditioned first deck. Scooter rule not stated.",
  "good": "Air-conditioned first deck, and a ticket type for ages 2 and under.",
  "catch": "Snacks only, and it ends at 9:10 pm, late for the baby.",
  "bookLabel": "FareHarbor",
  "photos": [],
  "sources": [
   {
    "label": "FareHarbor",
    "url": "https://fareharbor.com/embeds/book/carriebcruises/items/509344/availability/2007630914/book/?full-items=yes"
   },
   {
    "label": "Carrie B",
    "url": "https://carriebcruises.com/"
   }
  ]
 },
 {
  "id": "american-social",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Free-entry themed party",
  "early": true,
  "late": true,
  "free": true,
  "baby": true,
  "status": "free",
  "statusLabel": "Free entry open; $110.45 open bar on sale",
  "name": "Now Showing: The World Premiere at American Social",
  "price": "Free",
  "priceNote": "Free general admission. Open bar ticket $110.45 with fees. Food extra.",
  "time": "Doors 6 pm, last dinner seating 9:30 pm, ends 2 am, countdown on every screen",
  "place": "American Social Las Olas, 3.6 mi, 8 min ride before traffic",
  "age": "21+ after 11 pm",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/now-showing-the-world-premiere-nye-at-american-social-ftl-tickets-2004881718189",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "8 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Free to enter from 6 pm on Las Olas, with a countdown on every screen.",
  "catch": "Entry is not guaranteed once full, and it is 21+ after 11 pm.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/american-social-1.webp",
    "alt": "Marquee-light event poster, Now Showing",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/now-showing-the-world-premiere-nye-at-american-social-ftl-tickets-2004881718189"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/now-showing-the-world-premiere-nye-at-american-social-ftl-tickets-2004881718189"
   }
  ]
 },
 {
  "id": "santorini",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Greek riverfront restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Santorini by Georgios, sunset dinner",
  "price": "not shown",
  "priceNote": "Sold as \"Sunset NYE Dinner on the River\". Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Santorini by Georgios, 3.8 mi, 9 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/santorini-by-georgios-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "On the downtown riverfront, with three early table times for ten.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/santorini-by-georgios-fort-lauderdale"
   }
  ]
 },
 {
  "id": "wharf-captains-ball",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Open-air riverfront party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "The Captain's Ball at The Wharf",
  "price": "$23.47",
  "priceNote": "Per person with fees, arriving before 10 pm. Any-time entry $41.07. High-top table for 2 to 4 $553.75. Drinks and food extra.",
  "time": "Doors 8 pm. End time not shown",
  "place": "The Wharf Fort Lauderdale, 3.8 mi, 9 min ride before traffic",
  "age": "21+ after sundown",
  "veg": "Food trucks include The Piefather pizza; dishes not read",
  "book": "https://www.eventbrite.com/e/captains-ball-new-years-eve-2027-tickets-2003779858497",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Entry is $23.47 before 10 pm, at an open-air spot on the river.",
  "catch": "21+ after sundown, a large crowd, and drinks are extra.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/wharf-captains-ball-1.webp",
    "alt": "Packed dance floor under the tent",
    "credit": "The Wharf",
    "href": "https://wharfftl.com/"
   },
   {
    "src": "../photos/nye/wharf-captains-ball-2.webp",
    "alt": "Four friends in captain hats",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/captains-ball-new-years-eve-2027-tickets-2003779858497"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/captains-ball-new-years-eve-2027-tickets-2003779858497"
   },
   {
    "label": "The Wharf",
    "url": "https://wharfftl.com/"
   }
  ]
 },
 {
  "id": "rooftop-1wlo",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Rooftop party, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "The Midnight Mission at Rooftop @1WLO",
  "price": "$170.39",
  "priceNote": "Per person with fees, open bar 9 pm to midnight. Food sold separately.",
  "time": "Doors 9 pm, countdown at midnight. End time not shown",
  "place": "Rooftop @1WLO, 3.8 mi, 9 min ride before traffic",
  "age": "21+",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/new-years-eve-2026-general-admission-open-bar-tickets-2006344183462",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "7th floor; standing room",
  "good": "Open bar for three hours on a 7th-floor downtown rooftop.",
  "catch": "Standing room only; tables and food cost extra.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/rooftop-1wlo-1.webp",
    "alt": "007-style gold event poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/new-years-eve-2026-general-admission-open-bar-tickets-2006344183462"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/new-years-eve-2026-general-admission-open-bar-tickets-2006344183462"
   },
   {
    "label": "Rooftop @1WLO",
    "url": "https://rooftop1wlo.com/"
   }
  ]
 },
 {
  "id": "jays-gatsby",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Supper club dinner, party",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 5:30 and 5:45 pm, 2 times left",
  "name": "Great Gatsby New Year's Eve at Jay's",
  "price": "from $125",
  "priceNote": "Early dinner from $125 per person. Late dinner with party $195. Party entry at the door from $100.",
  "time": "Early dinner 5:30 pm, late dinner 9 pm, party 10:30 pm to 1 am",
  "place": "Jay's, restored historic church in Flagler Village, 3.8 mi, 9 min ride before traffic",
  "age": "Party 21+; dinner age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/jays-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Early dinner tables for ten were on sale, and the same venue runs a midnight party.",
  "catch": "Party is 21+, online party tickets have closed, and door entry is not guaranteed.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/a-great-gatsby-new-years-eve-at-jays-fort-lauderdale-tickets-2004967318221"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/jays-fort-lauderdale"
   },
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   }
  ]
 },
 {
  "id": "revolution-live",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Club party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Revolution Live, America's Backyard and Stache",
  "price": "$30.52",
  "priceNote": "Per person with fees, entry only. With open bar 9 pm to midnight $41.93. Table for 6 $572.86.",
  "time": "Doors 9 pm, balloon drop and toast at midnight. End time not shown",
  "place": "Revolution Live, 3.8 mi, 9 min ride before traffic",
  "age": "21+",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/new-years-eve-2026-at-revolution-livestache-nye-tickets-2004961257092",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Open bar ticket is $41.93, and it sits next to the downtown countdown.",
  "catch": "21+, and it is beside the road closures for the street festival.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/revolution-live-1.webp",
    "alt": "Purple NYE 2027 event poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/new-years-eve-2026-at-revolution-livestache-nye-tickets-2004961257092"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/new-years-eve-2026-at-revolution-livestache-nye-tickets-2004961257092"
   }
  ]
 },
 {
  "id": "no-mans-land",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Cocktail lounge, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Gilded Age of Cocktails at No Man's Land",
  "price": "$75",
  "priceNote": "Per person all-in, open cocktail bar until 12:15 am. Table for six $802.15.",
  "time": "8 pm to 2 am",
  "place": "No Man's Land, 666 N Federal Hwy (measured to a nearby venue), 3.8 mi, 9 min ride before traffic",
  "age": "21+",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/gilded-age-of-cocktails-new-years-eve-at-no-mans-land-tickets-2005782670963",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Open cocktail bar for over four hours at $75 all-in.",
  "catch": "21+, and no food was described.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/no-mans-land-1.webp",
    "alt": "Dark gilded bar, event poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/gilded-age-of-cocktails-new-years-eve-at-no-mans-land-tickets-2005782670963"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/gilded-age-of-cocktails-new-years-eve-at-no-mans-land-tickets-2005782670963"
   }
  ]
 },
 {
  "id": "downtown-countdown",
  "tier": "card",
  "where": "fll",
  "kind": "public",
  "kindLabel": "Free street party",
  "early": true,
  "late": true,
  "free": true,
  "baby": true,
  "status": "free",
  "statusLabel": "Free entry, no ticket",
  "name": "Downtown Countdown with anchor drop",
  "price": "Free",
  "priceNote": "Free entry, no ticket. Food and alcohol sold on site.",
  "time": "4:30 pm to 1 am. Family activities 4:30 to 8:30 pm, kids countdown 7 pm, live music from 5:30 pm, anchor drop at midnight",
  "place": "Downtown Fort Lauderdale street festival, 3.9 mi, 9 min ride before traffic",
  "age": "All ages",
  "veg": "Food vendors not listed by the city",
  "book": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown",
  "read": "read 5:50 pm Sun",
  "home": "9 min ride before traffic. Cars cannot enter SW 2nd St from SW 5th to SW 1st Ave; Broward Blvd to the north stays open",
  "access": "Flat closed streets, stroller friendly. No scooter notice found.",
  "good": "Kids countdown at 7 pm suits the baby, and the same street has the midnight anchor drop for the five.",
  "catch": "Very crowded near midnight, and SW 2nd St stays closed to cars until 9 am Jan 1.",
  "bookLabel": "Open the city’s page",
  "photos": [
   {
    "src": "../photos/nye/downtown-countdown-2.webp",
    "alt": "The lighted anchor above the stage and the crowd on SW 2nd Street",
    "credit": "City of Fort Lauderdale, Dec 31 2024",
    "href": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown",
    "cap": "The anchor above the stage, 2024"
   },
   {
    "src": "../photos/nye/downtown-countdown-1.webp",
    "alt": "Red fireworks above the crowd at the Downtown Countdown",
    "credit": "City of Fort Lauderdale, Dec 31 2024",
    "href": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown",
    "cap": "Midnight at the Downtown Countdown, 2024"
   }
  ],
  "sources": [
   {
    "label": "City of Fort Lauderdale Parks",
    "url": "https://www.parks.fortlauderdale.gov/home/showpublisheddocument/491/639317301705270000"
   },
   {
    "label": "City of Fort Lauderdale Parks",
    "url": "https://www.parks.fortlauderdale.gov/special-events/special-events/downtown-countdown"
   },
   {
    "label": "WeekendBroward",
    "url": "https://weekendbroward.com/events/new-years-eve-celebration-downtown-fort-lauderdale/"
   },
   {
    "label": "Daily Fort Lauderdale",
    "url": "https://dailyfortlauderdale.com/around-town/fort-lauderdale-new-years-eve-2026-downtown-countdown/"
   }
  ]
 },
 {
  "id": "hollywood-bandshell",
  "tier": "card",
  "where": "fll",
  "kind": "public",
  "kindLabel": "Free live music",
  "early": false,
  "late": true,
  "free": true,
  "baby": false,
  "status": "free",
  "statusLabel": "Presumed free by the guide",
  "name": "Apache Dragon at Hollywood Beach Bandshell",
  "price": "Free",
  "priceNote": "The events guide presumes free where it shows no price.",
  "time": "Band at 9:30 pm. End time not shown",
  "place": "Hollywood Beach Bandshell, 10.0 mi, 22 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://weekendbroward.com/events/new-years-eve-celebration-downtown-fort-lauderdale/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "22 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Live band outdoors on the Hollywood Beach Broadwalk.",
  "catch": "10 miles away, and no midnight fireworks were found announced for Hollywood Beach.",
  "bookLabel": "WeekendBroward",
  "photos": [],
  "sources": [
   {
    "label": "WeekendBroward",
    "url": "https://weekendbroward.com/events/new-years-eve-celebration-downtown-fort-lauderdale/"
   }
  ]
 },
 {
  "id": "gulfstream-lights",
  "tier": "card",
  "where": "fll",
  "kind": "public",
  "kindLabel": "Free light show",
  "early": true,
  "late": false,
  "free": true,
  "baby": true,
  "status": "free",
  "statusLabel": "Free, no ticket",
  "name": "Symphony in Lights at Gulfstream Park",
  "price": "Free",
  "priceNote": "Free, no ticket.",
  "time": "6 to 11 pm, a 10-minute show every hour on the hour. Dec 31 is the final night",
  "place": "Gulfstream Park Village, 11.0 mi, 24 min ride before traffic",
  "age": "All ages",
  "veg": "",
  "book": "https://www.kennybrancorealestate.com/blog/-things-to-do-broward-county-december-25-2026-january-2-2027/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Ten-minute shows on the hour from 6 pm fit around the baby's bedtime.",
  "catch": "11 miles from the house, and nothing is planned there for midnight.",
  "bookLabel": "Kenny Branco guide",
  "photos": [],
  "sources": [
   {
    "label": "Kenny Branco guide",
    "url": "https://www.kennybrancorealestate.com/blog/-things-to-do-broward-county-december-25-2026-january-2-2027/"
   }
  ]
 },
 {
  "id": "plantation-walk",
  "tier": "card",
  "where": "fll",
  "kind": "public",
  "kindLabel": "Free street party",
  "early": false,
  "late": true,
  "free": true,
  "baby": false,
  "status": "free",
  "statusLabel": "Free RSVP open",
  "name": "Rocking New Year 2027 at Plantation Walk",
  "price": "Free",
  "priceNote": "Free RSVP ticket on Eventbrite. Food and drinks not described.",
  "time": "8 pm to 1 am, countdown and confetti at midnight. Separate kids party 11:30 am to 1 pm",
  "place": "Plantation Walk, 13.1 mi, 22 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.eventbrite.com/e/rocking-new-year-2027-street-party-at-plantation-walk-free-admission-tickets-2000456842266",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "22 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Free party with a DJ, street performers and a midnight confetti countdown.",
  "catch": "13.1 miles from the house, a 22 min ride each way before traffic.",
  "bookLabel": "Eventbrite",
  "photos": [],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/rocking-new-year-2027-street-party-at-plantation-walk-free-admission-tickets-2000456842266"
   },
   {
    "label": "Kenny Branco guide",
    "url": "https://www.kennybrancorealestate.com/blog/-things-to-do-broward-county-december-25-2026-january-2-2027/"
   }
  ]
 },
 {
  "id": "bollywood",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Bollywood party, Indian dinner",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Bollywood Red & White Affair",
  "price": "$133.28",
  "priceNote": "Per adult with fees: Indian dinner, appetizers and unlimited drinks. Age 13 and under $87.61. Free parking. No refunds.",
  "time": "9 pm to 1:30 am, countdown at midnight",
  "place": "Chateau Mar Golf Resort, 13.4 mi, 25 min ride before traffic",
  "age": "All ages",
  "veg": "Vegetarian Indian dinner offered; dishes not named",
  "book": "https://www.eventbrite.com/e/bollywood-red-and-white-affair-new-years-eve-2027-tickets-2004250802102",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": [
   {
    "src": "../photos/nye/bollywood-1.webp",
    "alt": "Bollywood Red and White poster, wide",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/bollywood-red-and-white-affair-new-years-eve-2027-tickets-2004250802102"
   },
   {
    "src": "../photos/nye/bollywood-2.webp",
    "alt": "Bollywood event poster, tall",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/bollywood-red-and-white-affair-new-years-eve-2027-tickets-2004250802102"
   }
  ],
  "good": "All ages, with a vegetarian and non-vegetarian Indian dinner and unlimited drinks in the ticket.",
  "catch": "13.4 miles from the house, about a 25 minute ride each way, and it runs to 1:30 am."
 },
 {
  "id": "casa-playa",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Latin American restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Casa Playa Sunset Dinner",
  "price": "not shown",
  "priceNote": "Sold as \"2026 NYE Sunset Dinner\". Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Central Beach, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/casa-playa-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Three early table times for all ten in the Central Beach area.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/casa-playa-fort-lauderdale"
   }
  ]
 },
 {
  "id": "beach-house",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Seafood restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Beach House Las Olas",
  "price": "not shown",
  "priceNote": "New Year price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Central Beach, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/beach-house-las-olas-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Three early table times for all ten in the Central Beach area.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/beach-house-las-olas-fort-lauderdale"
   }
  ]
 },
 {
  "id": "reef-76",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Caribbean restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Reef 76 Kitchen & Bar",
  "price": "not shown",
  "priceNote": "New Year price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Harbordale, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/reef-76-kitchen-and-bar-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Three early table times for all ten at a Caribbean restaurant.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/reef-76-kitchen-and-bar-fort-lauderdale"
   }
  ]
 },
 {
  "id": "the-ave",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Free restaurant party",
  "early": true,
  "late": true,
  "free": true,
  "baby": false,
  "status": "free",
  "statusLabel": "Free ticket open",
  "name": "New Year's Eve at The Ave",
  "price": "Free",
  "priceNote": "No cover. Food and drinks extra.",
  "time": "3 pm to 1 am, live music from 8 pm, champagne toast at midnight",
  "place": "1231 S Andrews Ave, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "No vegetarian main seen",
  "book": "https://www.eventbrite.com/e/new-years-eve-at-the-ave-restaurant-tiki-bar-and-wine-garden-tickets-2007873606006",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "Ride home, distance not measured",
  "access": "",
  "good": "No cover, and open from 3 pm to 1 am, so it covers both halves of the evening.",
  "catch": "No vegetarian main listed, only sides such as corn casserole and asparagus.",
  "bookLabel": "Eventbrite",
  "photos": [],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/new-years-eve-at-the-ave-restaurant-tiki-bar-and-wine-garden-tickets-2007873606006"
   }
  ]
 },
 {
  "id": "patio",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Pizza bar party",
  "early": false,
  "late": true,
  "free": true,
  "baby": false,
  "status": "free",
  "statusLabel": "Free standing entry; $300 tables on sale",
  "name": "New Year's Eve at Patio Bar & Pizza",
  "price": "Free standing",
  "priceNote": "Free standing entry. Table for up to 4 $300, including $250 food and drink credit.",
  "time": "7 pm to 1 am, champagne toast at midnight",
  "place": "901 Progresso Dr, Fort Lauderdale, distance not measured",
  "age": "21+",
  "veg": "Brick-oven pizza; dishes not read",
  "book": "https://www.eventbrite.com/e/new-years-eve-2027-at-patio-tickets-2006176999410",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "Ride home, distance not measured",
  "access": "",
  "good": "Free entry at a brick-oven pizza bar, open past midnight.",
  "catch": "21+, tables hold four, and free entry is standing room only.",
  "bookLabel": "Eventbrite",
  "photos": [],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/new-years-eve-2027-at-patio-tickets-2006176999410"
   }
  ]
 },
 {
  "id": "rest-north-italia",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Italian restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "North Italia",
  "price": "not shown",
  "priceNote": "Tagged \"Head North for the New Year\". Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Victoria Park, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/north-italia-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 5:15, 5:30 and 5:45 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/north-italia-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-e41",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Peruvian restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "E41 Las Olas / Embarcadero 41",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Downtown, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/embarcadero-41-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 5:15, 5:30 and 5:45 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/embarcadero-41-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-del-friscos",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Steakhouse restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Del Frisco's Grille",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Downtown, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/del-friscos-grille-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 5:15, 5:30 and 5:45 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/del-friscos-grille-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-it-italy",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Italian restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 4, 5:30 and 7 pm",
  "name": "IT! ITALY",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 4, 5:30 and 7 pm",
  "place": "Downtown, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/it-italy-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 4, 5:30 and 7 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/it-italy-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-yot",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Waterfront American restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "YOT Bar & Kitchen",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "River Oaks, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/yot-bar-and-kitchen-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 5:15, 5:30 and 5:45 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/yot-bar-and-kitchen-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-cafe-ibiza",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Mediterranean restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Cafe Ibiza",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Central Beach, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/cafe-ibiza-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 5:15, 5:30 and 5:45 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/cafe-ibiza-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-tap-42",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Gastropub restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Tap 42",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Poinciana Park, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/tap-42-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 5:15, 5:30 and 5:45 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/tap-42-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-el-tiesto",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Contemporary Latin restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "El Tiesto Cafe",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Sailboat Bend, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/el-tiesto-cafe-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 5:15, 5:30 and 5:45 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/el-tiesto-cafe-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-fogo",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Brazilian steakhouse",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 5:15 and 5:30 pm, 2 times left",
  "name": "Fogo de Chao",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 5:15 and 5:30 pm",
  "place": "Downtown, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/fogo-de-chao-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "All ten can sit together, with online tables at 5:15 and 5:30 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/fogo-de-chao-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-sixty-vines",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "American wine bar",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 5 pm, 1 time left",
  "name": "Sixty Vines Las Olas",
  "price": "not shown",
  "priceNote": "New Year's Special. Price not read.",
  "time": "Table for 10 at 5 pm only",
  "place": "Colee Hammock, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/sixty-vines-las-olas-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "One table time for all ten was still open online, at 5 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/sixty-vines-las-olas-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-el-camino",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Mexican restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 5 pm, 1 time left",
  "name": "El Camino",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Table for 10 at 5 pm only",
  "place": "Las Olas, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/el-camino-mexican-soul-food-mezcal-and-tequila-bar-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "One table time for all ten was still open online, at 5 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/el-camino-mexican-soul-food-mezcal-and-tequila-bar-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-yolo",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Contemporary American restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 4:30 pm, 1 time left",
  "name": "YOLO Restaurant",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Table for 10 at 4:30 pm only",
  "place": "Las Olas, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/yolo-restaurant",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "One table time for all ten was still open online, at 4:30 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/yolo-restaurant"
   }
  ]
 },
 {
  "id": "rest-naia",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Mediterranean restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 4:30 pm, 1 time left",
  "name": "Naia",
  "price": "not shown",
  "priceNote": "New Year's Eve menu. Price not read.",
  "time": "Table for 10 at 4:30 pm only",
  "place": "Colee Hammock, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/naia-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "One table time for all ten was still open online, at 4:30 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/naia-fort-lauderdale"
   }
  ]
 },
 {
  "id": "rest-earls",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "American restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 4:30 pm, 1 time left",
  "name": "Earls Kitchen + Bar",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Table for 10 at 4:30 pm only",
  "place": "Las Olas, Fort Lauderdale, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/earls-kitchen-and-bar-las-olas-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "One table time for all ten was still open online, at 4:30 pm.",
  "catch": "Price, menu and vegetarian mains were not read.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable search",
    "url": "https://www.opentable.com/s?dateTime=2026-12-31T17%3A30%3A00&covers=10&latitude=26.1190&longitude=-80.1250&metroId=3481"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/earls-kitchen-and-bar-las-olas-fort-lauderdale"
   }
  ]
 },
 {
  "id": "miramar",
  "tier": "card",
  "where": "fll",
  "kind": "public",
  "kindLabel": "Free park fireworks",
  "early": true,
  "late": true,
  "free": true,
  "baby": true,
  "status": "free",
  "statusLabel": "Free RSVP open",
  "name": "Miramar Countdown to 2027",
  "price": "Free",
  "priceNote": "Free RSVP ticket. Parking $10 per car, prepaid.",
  "time": "Kids ball drop 3 to 6 pm (gates 2 pm). Evening 10 pm to midnight (gates 8 pm), fireworks at midnight",
  "place": "Miramar Regional Park baseball field, 28.3 mi, 38 min ride before traffic",
  "age": "Children welcome 3 to 6 pm",
  "veg": "",
  "book": "https://www.eventbrite.com/e/miramar-new-years-eve-for-the-children-ball-drop-tickets-2000182612036",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "38 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Has both a children's ball drop in the afternoon and city fireworks at midnight.",
  "catch": "28.3 miles from the house, a 38 min ride each way before traffic.",
  "bookLabel": "Eventbrite",
  "photos": [],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/miramar-new-years-eve-for-the-children-ball-drop-tickets-2000182612036"
   },
   {
    "label": "Kenny Branco guide",
    "url": "https://www.kennybrancorealestate.com/blog/-things-to-do-broward-county-december-25-2026-january-2-2027/"
   }
  ]
 },
 {
  "id": "florida-restaurant-b-ocean",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Hotel a la carte dinner",
  "early": true,
  "late": false,
  "free": false,
  "baby": true,
  "status": "unknown",
  "statusLabel": "Phone only: (954) 564-1000",
  "name": "The Florida Restaurant at B Ocean",
  "price": "not shown",
  "priceNote": "A la carte with New Year specials. Prices not shown.",
  "time": "5 to 10 pm, regular menu plus New Year specials",
  "place": "B Ocean Resort, 1140 Seabreeze Blvd, 12 min walk (0.6 mi)",
  "age": "No age limit stated",
  "veg": "Menu not read",
  "book": "https://www.boceanresort.com/the-holidays-at-b-ocean-resort/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "",
  "access": "",
  "good": "A 12 min walk from the house, serving a la carte from 5 pm.",
  "catch": "No online booking. The posted dinner menu has a wild mushroom pizza starter but no vegetarian main.",
  "bookLabel": "B Ocean Resort",
  "photos": [],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/midnight-mermaids-new-years-eve-celebration-tickets-2006336538596"
   },
   {
    "label": "B Ocean Resort",
    "url": "https://www.boceanresort.com/dining/the-wreck-bar/"
   },
   {
    "label": "B Ocean Resort",
    "url": "https://www.boceanresort.com/the-holidays-at-b-ocean-resort/"
   }
  ]
 },
 {
  "id": "elbo-room",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Beach bar, no cover",
  "early": false,
  "late": true,
  "free": true,
  "baby": false,
  "status": "walkin",
  "statusLabel": "No cover, walk in",
  "name": "Elbo Room with Mechanical Hearts",
  "price": "No cover",
  "priceNote": "No cover charge. Drinks extra.",
  "time": "Band 9 pm to midnight",
  "place": "Elbo Room, 28 min walk (1.3 mi)",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://realestate954.com/new-years-eve-2027-fort-lauderdale-wilton-manors-oakland-park/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "28 min walk, or 4 min ride before traffic",
  "access": "",
  "good": "No cover, on the beach corner of Las Olas, and a 28 min walk home.",
  "catch": "It is a bar; food and age rule were not shown.",
  "bookLabel": "RealEstate954 guide",
  "photos": [
   {
    "src": "../photos/nye/elbo-room-1.webp",
    "alt": "Green-and-white corner bar with crowd",
    "credit": "Elbo Room",
    "href": "https://www.elboroom.com/"
   }
  ],
  "sources": [
   {
    "label": "RealEstate954 guide",
    "url": "https://realestate954.com/new-years-eve-2027-fort-lauderdale-wilton-manors-oakland-park/"
   },
   {
    "label": "Elbo Room",
    "url": "https://www.elboroom.com/"
   }
  ]
 },
 {
  "id": "boatyard",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Waterfront restaurant",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "One slot left for five: 10:00 pm gala seating",
  "name": "Boatyard New Year's Eve",
  "price": "$150",
  "priceNote": "Per person, four-course menu from 9 pm. A la carte prices before that not read.",
  "time": "A la carte 11:30 am to 8:30 pm, four courses 9 pm to midnight",
  "place": "Boatyard, 32 min walk (1.5 mi)",
  "age": "Age rule not stated",
  "veg": "Smoked Cauliflower with saffron crema and pine nuts",
  "book": "https://www.opentable.com/boatyard?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:35 pm",
  "home": "32 min walk, or 6 min ride before traffic",
  "access": "",
  "good": "Late menu names a vegetarian main and runs to midnight.",
  "catch": "One time was left for five, at 10:00 pm. For all ten the only table was 3:15 pm.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/boatyard-1.webp",
    "alt": "Dining room with globe chandeliers",
    "credit": "Boatyard",
    "href": "https://boatyard.restaurant/new-years-menu/"
   }
  ],
  "sources": [
   {
    "label": "Boatyard",
    "url": "https://boatyard.restaurant/new-years-menu/"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/boatyard?covers=5&dateTime=2026-12-31T21%3A00%3A00"
   }
  ]
 },
 {
  "id": "takato",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Restaurant party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "unknown",
  "statusLabel": "Online booking refuses five; phone (954) 414-5160",
  "name": "Takato Black & White Affair",
  "price": "$400",
  "priceNote": "Per person, prepaid on OpenTable: food and drink, a bluefin tuna carving station, champagne toast.",
  "time": "From 8 pm, toast at midnight",
  "place": "Takato, Conrad Fort Lauderdale Beach, 2.0 mi, 6 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "No vegetarian main seen",
  "book": "https://www.opentable.com/r/takato-restaurant-fort-lauderdale?covers=5&dateTime=2026-12-31T20%3A00%3A00",
  "read": "read Sun Dec 27, 6:38 pm",
  "home": "45 min walk, or 6 min ride before traffic",
  "access": "",
  "good": "Food, DJ and midnight toast in one place on the beach, a 6 min ride home.",
  "catch": "OpenTable says a party of five is too large to book online, and the food named is a tuna carving station.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "Resident magazine",
    "url": "https://resident.com/events/2026/12/22/new-years-eve-dining-miami-beach-fort-lauderdale"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/takato-restaurant-fort-lauderdale?covers=5&dateTime=2026-12-31T20%3A00%3A00"
   }
  ]
 },
 {
  "id": "four-seasons-countdown",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Hotel pool-deck party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale for five: 10 pm, $95 each",
  "name": "Four Seasons New Year's Coastal Countdown",
  "price": "$95",
  "priceNote": "Per person, prepaid: entry, a midnight champagne toast and dessert bites. Drinks are paid at the bar.",
  "time": "From 10 pm on the ocean pool deck, countdown at midnight",
  "place": "Four Seasons, Ocean Pool Deck, 2.0 mi, 5 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/fort-lauderdale-special-events-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:40 pm",
  "home": "42 min walk, or 5 min ride before traffic",
  "access": "",
  "good": "A $95 ticket with the midnight toast included, on the hotel’s ocean pool deck 2 miles from the house.",
  "catch": "Drinks are extra at the bar, the only time offered was 10 pm, and the food is dessert bites.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/four-seasons-countdown-1.webp",
    "alt": "Dessert from the Four Seasons special-events listing",
    "credit": "OpenTable listing",
    "href": "https://www.opentable.com/r/fort-lauderdale-special-events-fort-lauderdale"
   }
  ],
  "sources": [
   {
    "label": "Four Seasons",
    "url": "https://www.fourseasons.com/fortlauderdale/seasonal/new-year/"
   },
   {
    "label": "Discover FTL Beach",
    "url": "https://discoverftlbeach.com/event/new-years-eve-at-evelyns/"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/fort-lauderdale-special-events-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00"
   }
  ]
 },
 {
  "id": "house-river-sunset",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Early riverfront dinner",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for ten: 5:00, 5:15, 5:45 or 6:00 pm",
  "name": "Sunset Dinner at The House on the River",
  "price": "$69",
  "priceNote": "Per person, three courses. About $88 with 7% tax and 20% gratuity. Drinks extra.",
  "time": "Seatings 4 to 7 pm",
  "place": "The House on the River, 3.6 mi, 9 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Pear Pasta Purses with vegetables and sage brown butter",
  "book": "https://www.opentable.com/r/the-house-on-the-river-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00",
  "read": "read Sun Dec 27, 6:29 pm",
  "home": "",
  "access": "",
  "good": "A table for all ten was on offer at four times, the menu names a vegetarian main, and the downtown countdown is a short walk along the river.",
  "catch": "The shared burrata starter lists prosciutto. Seating is the riverside patio or indoors, chosen at booking.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/house-river-sunset-1.webp",
    "alt": "White house, striped patio umbrellas",
    "credit": "The House on the River",
    "href": "https://thehouseontheriver.com/new-year-2027"
   },
   {
    "src": "../photos/nye/house-river-sunset-2.webp",
    "alt": "Lantern-lit outdoor dinner at night",
    "credit": "The House on the River",
    "href": "https://thehouseontheriver.com/"
   }
  ],
  "sources": [
   {
    "label": "The House on the River",
    "url": "https://thehouseontheriver.com/new-year-2027"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/the-house-on-the-river-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
   }
  ]
 },
 {
  "id": "house-river-countdown",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Late riverfront dinner",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for five: 9:15 or 9:30 pm",
  "name": "Dinner & Countdown at The House on the River",
  "price": "$129",
  "priceNote": "Per person, four courses. About $164 with 7% tax and 20% gratuity. Drinks extra.",
  "time": "Seating from 8:30 pm, champagne toast at midnight",
  "place": "The House on the River, 3.6 mi, 9 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Money Bag Pasta Purses with pear, cheese, portobello and broccolini",
  "book": "https://www.opentable.com/r/the-house-on-the-river-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:30 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "A seat for the whole evening beside the downtown countdown, with a named vegetarian main and a midnight toast.",
  "catch": "Alcohol, 7% tax and a 20% service fee are extra, so about $164 each before drinks.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/house-river-countdown-1.webp",
    "alt": "White house, striped patio umbrellas",
    "credit": "The House on the River",
    "href": "https://thehouseontheriver.com/new-year-2027"
   },
   {
    "src": "../photos/nye/house-river-countdown-2.webp",
    "alt": "Lantern-lit outdoor dinner at night",
    "credit": "The House on the River",
    "href": "https://thehouseontheriver.com/"
   }
  ],
  "sources": [
   {
    "label": "The House on the River",
    "url": "https://thehouseontheriver.com/new-year-2027"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/the-house-on-the-river-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00"
   }
  ]
 },
 {
  "id": "catch-cut-dinner",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Las Olas set menu",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "For five: 4:30 or 4:45 pm; parties up to 8",
  "name": "Catch & Cut New Year's Eve Dinner",
  "price": "$149",
  "priceNote": "Per person, three courses. Tax and gratuity extra.",
  "time": "Dinner 4 to 10 pm",
  "place": "Catch & Cut, 3.7 mi, 9 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "No vegetarian main seen",
  "book": "https://www.opentable.com/r/catch-and-cut-fort-lauderdale?covers=5&dateTime=2026-12-31T17%3A00%3A00",
  "read": "read Sun Dec 27, 6:30 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Seatings run from 4 to 10 pm, so it fits either half of the evening.",
  "catch": "No vegetarian main, the set dinner takes parties of 1 to 8, and the rooftop party is a separate $149 ticket.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/catch-cut-dinner-1.webp",
    "alt": "White main dining room, booths",
    "credit": "Catch & Cut",
    "href": "https://catchandcut.com/happenings/"
   },
   {
    "src": "../photos/nye/catch-cut-dinner-2.webp",
    "alt": "2027 written in sparklers, champagne",
    "credit": "Catch & Cut",
    "href": "https://catchandcut.com/happenings/"
   }
  ],
  "sources": [
   {
    "label": "Catch & Cut",
    "url": "https://catchandcut.com/happenings/"
   },
   {
    "label": "Catch & Cut",
    "url": "https://catchandcut.com/menu/new-years-eve"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/catch-and-cut-fort-lauderdale?covers=5&dateTime=2026-12-31T17%3A00%3A00"
   }
  ]
 },
 {
  "id": "catch-cut-rooftop",
  "tier": "card",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Rooftop party, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale for five, 9:30 pm, prepaid",
  "name": "Catch & Cut Rooftop Party",
  "price": "$149",
  "priceNote": "Per person, prepaid: three-hour premium open bar, passed bites, midnight champagne toast. Tax and gratuity extra.",
  "time": "9:30 pm to 1 am, 70s and 80s music, toast at midnight",
  "place": "Catch & Cut rooftop, 3.7 mi, 9 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/catch-and-cut-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A30%3A00",
  "read": "read Sun Dec 27, 6:30 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Open bar, passed bites and a 70s and 80s DJ on Las Olas.",
  "catch": "Passed bites only, with no menu shown, so vegetarian food is unknown. Prepaid.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/catch-cut-rooftop-1.webp",
    "alt": "2027 written in sparklers, champagne",
    "credit": "Catch & Cut",
    "href": "https://catchandcut.com/happenings/"
   }
  ],
  "sources": [
   {
    "label": "Catch & Cut",
    "url": "https://catchandcut.com/happenings/"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/catch-and-cut-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A30%3A00"
   }
  ]
 },
 {
  "id": "grahame-lesh",
  "tier": "card",
  "where": "fll",
  "kind": "show",
  "kindLabel": "Grateful Dead tribute concert",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale from $94.60",
  "name": "Grahame Lesh & Friends at The Parker",
  "price": "from $94.60",
  "priceNote": "Per ticket on Ticketmaster; most rows $106.50 to $118.40. Fees not read.",
  "time": "9 pm at The Parker, doors at 8",
  "place": "The Parker, 707 NE 8th St (measured to a nearby venue), 3.8 mi, 9 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.ticketmaster.com/grahame-lesh-friends-featuring-the-wolfpack-ft-lauderdale-florida-12-31-2026/event/0D006506C0B0796D",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "9 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "Concert starting at 9 pm, 3.8 miles from the house.",
  "catch": "The seat list was read for two tickets, so five seats together were not confirmed.",
  "bookLabel": "Ticketmaster",
  "photos": [],
  "sources": [
   {
    "label": "SoFlo Slingshot",
    "url": "https://www.sofloslingshot.com/new-years-eve-fort-lauderdale"
   },
   {
    "label": "Ticketmaster",
    "url": "https://www.ticketmaster.com/grahame-lesh-friends-featuring-the-wolfpack-ft-lauderdale-florida-12-31-2026/event/0D006506C0B0796D"
   }
  ]
 },
 {
  "id": "mods-noon",
  "tier": "card",
  "where": "fll",
  "kind": "family",
  "kindLabel": "Daytime museum countdown",
  "early": true,
  "late": false,
  "free": false,
  "baby": true,
  "status": "sale",
  "statusLabel": "Dec 31 admission on sale, adult $29.50",
  "name": "Noon Year's Eve at the Museum of Discovery and Science",
  "price": "$29.50 adult",
  "priceNote": "Child 1 to 12 $24, 65 and over $27.50, infant free. Includes the exhibits and one IMAX documentary.",
  "time": "10 am to 5 pm, ball drop at noon",
  "place": "Museum of Discovery and Science, 3.9 mi, 9 min ride before traffic",
  "age": "All ages",
  "veg": "",
  "book": "https://mods.org/event/2026noon-years-eve/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "",
  "access": "",
  "good": "All-ages ball drop for children at the museum on the downtown riverfront.",
  "catch": "It is over at noon and the museum closes at 5 pm, so it is a morning outing, not part of the evening. No refunds.",
  "bookLabel": "Museum of Discovery and Science",
  "photos": [
   {
    "src": "../photos/nye/mods-noon-1.webp",
    "alt": "Noon Year's Eve event graphic",
    "credit": "Museum of Discovery and Science",
    "href": "https://mods.org/event/2026noon-years-eve/"
   }
  ],
  "sources": [
   {
    "label": "Museum of Discovery and Science",
    "url": "https://mods.org/event/2026noon-years-eve/"
   }
  ]
 },
 {
  "id": "shooters",
  "tier": "card",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Intracoastal dinner party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "No online availability for five",
  "name": "Shooters Waterfront New Year's Eve",
  "price": "$199",
  "priceNote": "Per person at a table, $150 at the bar, prepaid, parties of 1 to 6. Tax and service extra.",
  "time": "8 pm to 1 am",
  "place": "Shooters Waterfront, 4.7 mi, 13 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Creamy Parmesan Pesto Vegetable Fettuccine",
  "book": "https://www.opentable.com/shooters-waterfront?covers=5&dateTime=2026-12-31T20%3A00%3A00",
  "read": "read Sun Dec 27, 6:37 pm",
  "home": "13 min ride before New Year traffic; no published ride pickup point found",
  "access": "",
  "good": "On the Intracoastal with a named vegetarian pasta, DJ and samba dancers.",
  "catch": "OpenTable showed nothing for five, table or bar, within 3.5 hours of 8 pm. Groups of six or more are told to phone 954-566-2855.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/shooters-1.webp",
    "alt": "Yachts docked at the restaurant, aerial",
    "credit": "Shooters Waterfront",
    "href": "https://www.shooterswaterfront.com/events-fort-lauderdale/new-years-eve"
   }
  ],
  "sources": [
   {
    "label": "Shooters Waterfront",
    "url": "https://www.shooterswaterfront.com/events-fort-lauderdale/new-years-eve"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/shooters-waterfront?covers=5&dateTime=2026-12-31T20%3A00%3A00"
   }
  ]
 },
 {
  "id": "mia-pier5-nye",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Free-entry waterfront party",
  "early": true,
  "late": true,
  "free": true,
  "baby": true,
  "status": "free",
  "statusLabel": "Free RSVP offered",
  "name": "Cruising Into 2027 at Pier 5, Bayside",
  "price": "Free",
  "priceNote": "Free RSVP. Tables, food and drinks extra.",
  "time": "Dec 31 night; exact hours not shown",
  "place": "Bayside Marketplace, 401 Biscayne Blvd, 4 min ride from MiamiCentral station before traffic (1.0 mi), or 14 min walk",
  "age": "All ages by day; nightlife in the evening",
  "veg": "Menu not read",
  "book": "https://www.pier5.com/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "1:00 am Brightline from MiamiCentral ($12.75 plus $0.48 fee each), arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "Bayside is level and paved.",
  "good": "Free entry on the bay, a 14 min walk from the train station.",
  "catch": "Hours are not published, and evenings are described as a nightlife scene.",
  "bookLabel": "Pier 5",
  "photos": [
   {
    "src": "../photos/nye/mia-pier5-nye-1.webp",
    "alt": "Pier 5 New Year's Eve event poster",
    "credit": "Pier 5",
    "href": "https://www.pier5.com/"
   }
  ],
  "sources": [
   {
    "label": "Pier 5",
    "url": "https://www.pier5.com/"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-thriller-nye",
  "tier": "card",
  "where": "mia",
  "kind": "cruise",
  "kindLabel": "Fireworks speedboat",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "10 pm boat on sale",
  "name": "Thriller speedboat fireworks viewing",
  "price": "$93 adult",
  "priceNote": "Per person, fireworks viewing only. Ages 3 to 11 $73.",
  "time": "10 pm to 1 am",
  "place": "Bayside Marketplace, 401 Biscayne Blvd, 4 min ride from MiamiCentral station before traffic (1.0 mi), or 14 min walk",
  "age": "Ages 3 and up priced",
  "veg": "",
  "book": "https://fareharbor.com/embeds/book/thrillermiami/items/2422/availability/-122491954/book/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "Ends at or after the last train at 1:00 am. About 28 mi by car, 44 min without traffic",
  "access": "High-speed boat",
  "good": "Three hours on the water for the fireworks at $93, a 14 min walk from the station.",
  "catch": "It returns at 1 am, just as the last train leaves.",
  "bookLabel": "FareHarbor",
  "photos": [
   {
    "src": "../photos/nye/mia-thriller-nye-1.webp",
    "alt": "Three speedboats before skyline",
    "credit": "FareHarbor",
    "href": "https://fareharbor.com/embeds/book/thrillermiami/items/2422/"
   },
   {
    "src": "../photos/nye/mia-thriller-nye-2.webp",
    "alt": "Yellow speedboat throwing spray",
    "credit": "FareHarbor",
    "href": "https://fareharbor.com/embeds/book/thrillermiami/items/2422/"
   }
  ],
  "sources": [
   {
    "label": "FareHarbor",
    "url": "https://fareharbor.com/embeds/book/thrillermiami/items/2422/availability/-122491954/book/"
   },
   {
    "label": "FareHarbor",
    "url": "https://fareharbor.com/embeds/book/thrillermiami/items/2422/"
   }
  ]
 },
 {
  "id": "mia-attractions4us",
  "tier": "card",
  "where": "mia",
  "kind": "cruise",
  "kindLabel": "Pontoon fireworks cruise",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Pontoon fireworks cruise from Bayside",
  "price": "$229.18",
  "priceNote": "Per person with a champagne toast. Bar extra, no food.",
  "time": "Leaves 10 or 11 pm, back as late as 2 am. Check-in 60 min early",
  "place": "Water Taxi Miami dock, 401 Biscayne Blvd, 4 min ride from MiamiCentral station before traffic (1.0 mi), or 14 min walk",
  "age": "All ages; 21+ to drink",
  "veg": "No food",
  "book": "https://www.eventbrite.com/e/miami-new-years-eve-fireworks-cruise-from-bayside-marketplace-tickets-2007018884511",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "May end after the last train at 1:00 am. About 28 mi by car, 44 min without traffic",
  "access": "Not wheelchair or stroller accessible",
  "good": "Fireworks from a pontoon boat, leaving a 14 min walk from the station.",
  "catch": "No bathroom on board, no food, and it may return after the last train.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/mia-attractions4us-1.webp",
    "alt": "Fireworks over lit boats at night",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/miami-new-years-eve-fireworks-cruise-from-bayside-marketplace-tickets-2007018884511"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/miami-new-years-eve-fireworks-cruise-from-bayside-marketplace-tickets-2007018884511"
   }
  ]
 },
 {
  "id": "mia-great-gatsby",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Costume ball",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, final price level; VIP 90% sold",
  "name": "The Great Gatsby Party at duPont Building",
  "price": "$229",
  "priceNote": "Per person plus sales tax, with bubbly 9 pm to midnight. VIP $329. Tables $2,000 to $8,000.",
  "time": "9 pm start. End time not shown",
  "place": "169 E Flagler St, 2 min ride from MiamiCentral station before traffic (0.7 mi), or 14 min walk",
  "age": "21+",
  "veg": "",
  "book": "https://greatgatsbyparty.com/miami/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "1:00 am Brightline from MiamiCentral ($12.75 plus $0.48 fee each), arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "A 14 min walk from the train station, with bubbly included until midnight.",
  "catch": "$229 before sales tax, and the end time is not shown.",
  "bookLabel": "Great Gatsby Party",
  "photos": [
   {
    "src": "../photos/nye/mia-great-gatsby-1.webp",
    "alt": "Gatsby party performers banner",
    "credit": "Great Gatsby Party",
    "href": "https://greatgatsbyparty.com/miami/"
   }
  ],
  "sources": [
   {
    "label": "Great Gatsby Party",
    "url": "https://greatgatsbyparty.com/miami/"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-bayfront-countdown",
  "tier": "card",
  "where": "mia",
  "kind": "public",
  "kindLabel": "Free countdown and fireworks",
  "early": true,
  "late": true,
  "free": true,
  "baby": true,
  "status": "free",
  "statusLabel": "Free entry; free RSVP and VIP offered",
  "name": "The Countdown Miami at Bayfront Park",
  "price": "Free",
  "priceNote": "Free general admission. VIP open bar from $99, viewing deck from $299, both 21+. Under-21 VIP add-on from $49.99.",
  "time": "Doors 5 pm, Big Orange rise and bay fireworks at midnight",
  "place": "301 Biscayne Blvd, Miami 33132, 4 min ride from MiamiCentral station before traffic (1.1 mi), or 18 min walk",
  "age": "All ages; VIP areas 21+",
  "veg": "Food trucks; dishes not listed",
  "book": "https://thecountdownmiami.com/2027/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "1:00 am Brightline from MiamiCentral ($12.75 plus $0.48 fee each), arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train. Free Metromover runs to 2 am",
  "access": "ADA ramps, restrooms and a drop-off zone near Chopin Plaza. Mix of paving, grass and uneven ground.",
  "good": "Free fireworks and live acts an 18 min walk from the train home, with strollers allowed.",
  "catch": "First come, first served, with uneven ground and no folding chairs.",
  "bookLabel": "The Countdown Miami",
  "photos": [
   {
    "src": "../photos/nye/mia-bayfront-countdown-1.webp",
    "alt": "Aerial of Bayfront Park and skyline",
    "credit": "Bayfront Park",
    "href": "https://www.bayfrontparkmiami.com/"
   },
   {
    "src": "../photos/nye/mia-bayfront-countdown-2.webp",
    "alt": "2027 line-up poster over the park",
    "credit": "Bayfront Park",
    "href": "https://www.bayfrontparkmiami.com/"
   }
  ],
  "sources": [
   {
    "label": "The Countdown Miami",
    "url": "https://thecountdownmiami.com/2027/"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "label": "Bayfront Park",
    "url": "https://www.bayfrontparkmiami.com/"
   },
   {
    "label": "What's On Miami",
    "url": "https://whatsonmiami.com/new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-motek-brickell",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Mediterranean restaurant",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5 to 6 pm, for 5 at 8:30 to 9:30",
  "name": "Motek Brickell",
  "price": "A la carte",
  "priceNote": "Vegetarian dishes $12 to $24 each. 20% service added. No New Year set menu seen.",
  "time": "For 10: 5, 5:15, 5:30, 5:45 and 6 pm. For 5: 8:30 to 9:30 pm. Regular closing 11 pm",
  "place": "Brickell City Centre level 4, 701 S Miami Ave, 4 min ride from MiamiCentral station before traffic (1.3 mi), or 21 min walk",
  "age": "Age rule not stated",
  "veg": "Eggplant dumplings with labneh, artichoke and goat cheese oven pita, French oven pita, mushroom hummus",
  "book": "https://www.opentable.com/r/motek-brickell-miami",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "4 min ride to MiamiCentral for the 1:00 am Brightline, arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "Level 4 of a modern mall; restaurant detail not read",
  "good": "Five early times for all ten and many vegetarian dishes, a 4 min ride from the train.",
  "catch": "No vegetarian dish is in the Plates section; they are pitas, mezze and sides.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/mia-motek-brickell-1.webp",
    "alt": "Motek interior with arches and bar",
    "credit": "Motek",
    "href": "https://motek.com/brickell/"
   },
   {
    "src": "../photos/nye/mia-motek-brickell-2.webp",
    "alt": "Friends sharing mezze by water",
    "credit": "Motek",
    "href": "https://motek.com/brickell/"
   }
  ],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/motek-brickell-miami"
   },
   {
    "label": "Motek",
    "url": "https://motek.com/brickell/"
   },
   {
    "label": "Motek",
    "url": "https://motek.com/Menus/Motek_Dinner_Menu_FL.pdf"
   }
  ]
 },
 {
  "id": "mia-casa-neos",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Riverside set-menu dinner",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 6 pm. For 5: 6:45 and 7:15 pm",
  "name": "Casa Neos on the Miami River",
  "price": "$150 indoor",
  "priceNote": "First seating per person, $175 outdoor. Second seating $390. 22% charge added for 6 or more. Not refundable.",
  "time": "First seating 6 to 7 pm, second 9:30 to 10:30 pm",
  "place": "40 SW North River Dr, 3 min ride from MiamiCentral station before traffic (1.0 mi), or 26 min walk",
  "age": "Age rule not stated",
  "veg": "Red Kuri Squash Risotto with wild mushrooms and hazelnut",
  "book": "https://casa-neos.com/new-years-eve",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Has its own New Year vegetarian menu, a 3 min ride from the train station.",
  "catch": "Only 6 pm was open for ten, late tables were not showing, and bookings are not refundable.",
  "bookLabel": "Casa Neos",
  "photos": [
   {
    "src": "../photos/nye/mia-casa-neos-1.webp",
    "alt": "Riverside restaurant glowing at dusk",
    "credit": "Casa Neos",
    "href": "https://casa-neos.com/new-years-eve"
   },
   {
    "src": "../photos/nye/mia-casa-neos-2.webp",
    "alt": "Candlelit dining room, Casa Neos on the Miami River",
    "credit": "Casa Neos",
    "href": "https://casa-neos.com/new-years-eve"
   }
  ],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/casa-neos-miami"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "label": "Casa Neos",
    "url": "https://casa-neos.com/new-years-eve"
   },
   {
    "label": "Riviera Dining Group menu",
    "url": "https://publications.rivieradininggroup.com/view/857513298/2/"
   },
   {
    "label": "What's On Miami",
    "url": "https://whatsonmiami.com/new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-amazonico",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Dinner and rooftop party",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 10: 6 pm only. For 5: 9 and 9:15 pm",
  "name": "Amazonico Reveillon, Brickell",
  "price": "$160 early",
  "priceNote": "Early set menu per person with Champagne. Late dinner from $275. Rooftop party from $150.",
  "time": "For 10: 6 pm. For 5: 7, 9 and 9:15 pm. Rooftop party from 10 pm",
  "place": "Brickell, 5 min ride from MiamiCentral station before traffic (1.5 mi), or 30 min walk",
  "age": "Age rule not stated",
  "veg": "No vegetarian main seen",
  "book": "https://www.opentable.com/r/amazonico-miami",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "5 min ride to MiamiCentral for the 1:00 am Brightline, arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "Early dinner for ten and a rooftop party for the five in the same place.",
  "catch": "Only one early time for ten was left, and vegetarian mains were not confirmed.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/mia-amazonico-1.webp",
    "alt": "White-feathered dancers and NYE dishes",
    "credit": "The Miami Guide",
    "href": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "src": "../photos/nye/mia-amazonico-2.webp",
    "alt": "Rainforest-style bar interior, Amazónico",
    "credit": "The Miami Guide",
    "href": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/amazonico-miami"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-rishtedar",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Indian restaurant",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For 5: 7:45 pm only. Ten not taken online",
  "name": "Rishtedar, Wynwood",
  "price": "$22 to $26",
  "priceNote": "Price per vegetarian main, a la carte. A press article lists 20% off on Dec 31.",
  "time": "For 5: 7:45 pm in the evening. Closes 10 pm on regular Thursdays",
  "place": "232 NW 24th St, 5 min ride from MiamiCentral station before traffic (1.8 mi)",
  "age": "Age rule not stated",
  "veg": "Malai Kofta, Kadai Paneer Tikka Masala, Lahsuni Saag Paneer, Dal Makhani, Dal Tadka, Bhindi Masala",
  "book": "https://www.opentable.com/r/rishtedar-miami",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "5 min ride to MiamiCentral for the 1:00 am Brightline, arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "Twelve vegetarian mains, with live entertainment on the night.",
  "catch": "Does not take ten online, and 7:45 pm was the only evening time for five.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/mia-rishtedar-1.webp",
    "alt": "Colourful gilded dining room",
    "credit": "Resident magazine",
    "href": "https://resident.com/food-and-drink/2026/12/18/rishtedar-wynwood-christmas-new-years-eve-miami"
   },
   {
    "src": "../photos/nye/mia-rishtedar-2.webp",
    "alt": "Kadai paneer tikka masala",
    "credit": "Rishtedar",
    "href": "https://www.rishtedar.com/menu/"
   }
  ],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/rishtedar-miami"
   },
   {
    "label": "Resident magazine",
    "url": "https://resident.com/food-and-drink/2026/12/18/rishtedar-wynwood-christmas-new-years-eve-miami"
   },
   {
    "label": "Rishtedar",
    "url": "https://www.rishtedar.com/menu/"
   },
   {
    "label": "Rishtedar",
    "url": "https://www.rishtedar.com/"
   }
  ]
 },
 {
  "id": "mia-ghee-wynwood",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Indian restaurant",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 5 at 8:30 to 9:30",
  "name": "Ghee Indian Kitchen, Wynwood",
  "price": "$75 set menu",
  "priceNote": "Regular 13-dish set menu per person, undated price. No New Year menu found.",
  "time": "For 5: 8:30, 8:45, 9, 9:15 and 9:30 pm",
  "place": "63 NW 24th St, 5 min ride from MiamiCentral station before traffic (1.7 mi)",
  "age": "Age rule not stated",
  "veg": "Zucchini kofta named; full menu not read",
  "book": "https://www.opentable.com/r/ghee-wynwood-miami",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "5 min ride to MiamiCentral for the 1:00 am Brightline, arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "Five late table times for the five at an Indian restaurant.",
  "catch": "Does not take ten online, and the full vegetarian list was not read.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/mia-ghee-wynwood-1.webp",
    "alt": "Thali of curries on patterned table",
    "credit": "Greater Miami visitor bureau",
    "href": "https://www.miamiandbeaches.com/l/eat-and-drink/ghee-indian-kitchen-wynwood/22395"
   },
   {
    "src": "../photos/nye/mia-ghee-wynwood-2.webp",
    "alt": "Warm low-lit dining room",
    "credit": "Greater Miami visitor bureau",
    "href": "https://www.miamiandbeaches.com/l/eat-and-drink/ghee-indian-kitchen-wynwood/22395"
   }
  ],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/ghee-wynwood-miami"
   },
   {
    "label": "Greater Miami visitor bureau",
    "url": "https://www.miamiandbeaches.com/l/eat-and-drink/ghee-indian-kitchen-wynwood/22395"
   }
  ]
 },
 {
  "id": "mia-jajaja",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Plant-based Mexican restaurant",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 5 at 8:45 to 9:30",
  "name": "Jajaja Mexicana, Wynwood",
  "price": "A la carte",
  "priceNote": "Prices not read.",
  "time": "For 5: 6, 6:15, 8:45, 9 and 9:30 pm",
  "place": "Wynwood, 5 min ride from MiamiCentral station before traffic (1.7 mi)",
  "age": "Age rule not stated",
  "veg": "Everything is plant-based; vegan birria tacos named",
  "book": "https://www.opentable.com/r/jajaja-mexicana-wynwood-miami",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "5 min ride to MiamiCentral for the 1:00 am Brightline, arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "The whole menu is plant-based, with late tables for five open.",
  "catch": "Parties over 8 are not taken online, so it does not fit all ten.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/jajaja-mexicana-wynwood-miami"
   }
  ]
 },
 {
  "id": "mia-ball-chain",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Free-entry salsa party",
  "early": true,
  "late": true,
  "free": true,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Ball & Chain New Year's Eve, Little Havana",
  "price": "Free",
  "priceNote": "Free with RSVP. Open bar $100. Food extra.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm. Party 8 pm to 2 am",
  "place": "1513 SW 8th St, 7 min ride from MiamiCentral station before traffic (2.6 mi)",
  "age": "Age rule not stated",
  "veg": "Vegetarian Cuban Taco; Veggie Wrap with quinoa",
  "book": "https://www.opentable.com/r/ball-and-chain-miami",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "7 min ride to MiamiCentral for the 1:00 am Brightline, arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "Street level with a patio",
  "good": "Took ten people for early dinner, then live salsa and aerialists for the five.",
  "catch": "It is in Little Havana, a 7 min ride from the station, and no midnight fireworks are listed.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/mia-ball-chain-1.webp",
    "alt": "Neon Ball & Chain sign at night",
    "credit": "Ball & Chain",
    "href": "https://ballandchainmiami.com/"
   },
   {
    "src": "../photos/nye/mia-ball-chain-2.webp",
    "alt": "Garden patio in daylight",
    "credit": "Ball & Chain",
    "href": "https://ballandchainmiami.com/"
   }
  ],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/ball-and-chain-miami"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "label": "Ball & Chain",
    "url": "https://ballandchainmiami.com/"
   }
  ]
 },
 {
  "id": "mia-amara",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Bayfront dinner",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:30 to 6 pm",
  "name": "Amara at Paraiso",
  "price": "$50 listed",
  "priceNote": "Listed at $50 per person for three courses; not clear whether that is the full price or a deposit.",
  "time": "For 10: 5:30, 5:45 and 6 pm. DJ from 6 pm",
  "place": "Edgewater, on Biscayne Bay, 7 min ride from MiamiCentral station before traffic (2.5 mi)",
  "age": "Age rule not stated",
  "veg": "Mushroom agnolotti",
  "book": "https://www.opentable.com/r/amara-at-paraiso-miami-2",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "Main dining room or open-air terrace",
  "good": "Bayfront tables for ten at three early times, with a vegetarian main on the menu.",
  "catch": "It is unclear whether $50 is the full price or only a deposit.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/mia-amara-1.webp",
    "alt": "Bayside terrace with palms and towers",
    "credit": "OpenTable",
    "href": "https://www.opentable.com/r/amara-at-paraiso-miami-2"
   },
   {
    "src": "../photos/nye/mia-amara-2.webp",
    "alt": "Sharing dishes at the table",
    "credit": "OpenTable",
    "href": "https://www.opentable.com/r/amara-at-paraiso-miami-2"
   }
  ],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/amara-at-paraiso-miami-2"
   }
  ]
 },
 {
  "id": "mia-ocean-drive-fireworks",
  "tier": "card",
  "where": "mia",
  "kind": "public",
  "kindLabel": "Free beach fireworks",
  "early": false,
  "late": true,
  "free": true,
  "baby": false,
  "status": "free",
  "statusLabel": "Free, no ticket",
  "name": "Ocean Drive fireworks at Lummus Park",
  "price": "Free",
  "priceNote": "Free, no ticket.",
  "time": "Fireworks from 11:59 pm",
  "place": "Lummus Park beachfront, Ocean Drive, Miami Beach, 11 min ride from MiamiCentral station before traffic (5.4 mi)",
  "age": "All ages",
  "veg": "",
  "book": "https://www.miamibeachfl.gov/celebrate-the-holidays-in-miami-beach/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "Ocean Drive and the beachwalk are paved; the beach is sand.",
  "good": "City fireworks over South Beach, beside the paved beachwalk and Ocean Drive.",
  "catch": "No coolers, glass or alcohol on the beach, and the train home is a causeway ride away.",
  "bookLabel": "City of Miami Beach",
  "photos": [
   {
    "src": "../photos/nye/mia-ocean-drive-fireworks-1.webp",
    "alt": "Fireworks above palms and South Beach crowd",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/miamis-hottest-nye-celebration-at-mangos-south-beach-turn-up-2027-tickets-2004832958347"
   }
  ],
  "sources": [
   {
    "label": "City of Miami Beach",
    "url": "https://www.miamibeachfl.gov/celebrate-the-holidays-in-miami-beach/"
   },
   {
    "label": "What's On Miami",
    "url": "https://whatsonmiami.com/new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-upside-moxy",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Rooftop fireworks party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Upside Rooftop at Moxy South Beach",
  "price": "from $87.61",
  "priceNote": "Per person with a champagne toast. Tables up to $1,372.09. Open bar not listed.",
  "time": "8 pm to 1 am",
  "place": "South Beach, 11 min ride from MiamiCentral station before traffic (5.2 mi)",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.eventbrite.com/e/new-years-eve-fireworks-viewing-party-at-the-upside-tickets-2005304174768",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Rooftop fireworks viewing in South Beach from $87.61.",
  "catch": "Drinks beyond the toast are not listed as included.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/mia-upside-moxy-1.webp",
    "alt": "Rooftop tables with fireworks, event banner",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/new-years-eve-fireworks-viewing-party-at-the-upside-tickets-2005304174768"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/new-years-eve-fireworks-viewing-party-at-the-upside-tickets-2005304174768"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-regatta-grove",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Waterfront party, own fireworks",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Regatta Grove, Coconut Grove",
  "price": "from $41.07",
  "priceNote": "Per person with one glass of sparkling wine. Food and other drinks extra.",
  "time": "Doors 8 pm, fireworks at midnight",
  "place": "3415 Pan American Dr, 11 min ride from MiamiCentral station before traffic (5.3 mi)",
  "age": "21+",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/nye-2027-celebration-fireworks-show-at-regatta-grove-tickets-2004658465434",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "11 min ride to MiamiCentral for the 1:00 am Brightline, arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "Has its own midnight fireworks show, from $41.07.",
  "catch": "An 11 min ride to the station before traffic, with the last train at 1:00 am.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/mia-regatta-grove-1.webp",
    "alt": "New Year's Eve event poster",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/nye-2027-celebration-fireworks-show-at-regatta-grove-tickets-2004658465434"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/nye-2027-celebration-fireworks-show-at-regatta-grove-tickets-2004658465434"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-mangos",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Show and club night",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Mango's Tropical Cafe",
  "price": "$54.13 to $76.54",
  "priceNote": "Per person with live show and DJs. Drinks not listed as included.",
  "time": "8 pm to 5 am",
  "place": "900 Ocean Drive, 11 min ride from MiamiCentral station before traffic (5.4 mi)",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/miamis-hottest-nye-celebration-at-mangos-south-beach-turn-up-2027-tickets-2004832958347",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Live show on Ocean Drive, near the city beach fireworks.",
  "catch": "Drinks are not listed as included, and it is a causeway ride from the train.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/mia-mangos-1.webp",
    "alt": "Fireworks above palms and crowd",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/miamis-hottest-nye-celebration-at-mangos-south-beach-turn-up-2027-tickets-2004832958347"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/miamis-hottest-nye-celebration-at-mangos-south-beach-turn-up-2027-tickets-2004832958347"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-queen",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Theatrical party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale from $87.61",
  "name": "The Crimson Ball at Queen",
  "price": "$87.61 to $110.45",
  "priceNote": "Entry per person with one glass of bubbles. Five-course dinner $295 per a guide.",
  "time": "6 pm to 2:30 am",
  "place": "550 Washington Ave, 11 min ride from MiamiCentral station before traffic (5.2 mi)",
  "age": "21+ on the ticket page",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/queen-miami-beach-new-years-eve-2027-the-crimson-ball-tickets-2004739109643",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Aerialists, musicians and DJs from 6 pm to 2:30 am.",
  "catch": "Entry includes only one glass of bubbles.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/mia-queen-1.webp",
    "alt": "Crimson Ball feathered artwork",
    "credit": "DICE",
    "href": "https://dice.fm/event/2olmg7-crimson-ball-queen-nye-27-31st-dec-queen-miami-beach-miami-beach-tickets"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/queen-miami-beach-new-years-eve-2027-the-crimson-ball-tickets-2004739109643"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-zaytinya",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Mezze set-menu dinner",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 5 at 8, 9 and 9:30",
  "name": "Zaytinya, South Beach",
  "price": "$255",
  "priceNote": "Per person, prepaid: six courses, welcome cocktail and cava toast. 20% service charge added.",
  "time": "For 5: 8, 9 and 9:30 pm",
  "place": "1 Lincoln Rd, Miami Beach, 13 min ride from MiamiCentral station before traffic (6.0 mi)",
  "age": "Age rule not stated",
  "veg": "Smoked mushroom kapnista and Brussels afelia named; vegetarian set menu not confirmed",
  "book": "https://www.opentable.com/r/zaytinya-south-beach-miami-beach",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Three evening table times for five, with a six-course shared menu.",
  "catch": "A vegetarian version of the New Year menu was not confirmed, and it had nothing for ten.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/mia-zaytinya-1.webp",
    "alt": "Leafy covered terrace tables",
    "credit": "Zaytinya",
    "href": "https://www.zaytinya.com/location/south-beach/"
   },
   {
    "src": "../photos/nye/mia-zaytinya-2.webp",
    "alt": "Mezze spread with wine",
    "credit": "Zaytinya",
    "href": "https://www.zaytinya.com/location/south-beach/"
   }
  ],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/zaytinya-south-beach-miami-beach"
   }
  ]
 },
 {
  "id": "mia-royal-palm",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Hotel party, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "A Royal New Year's Eve at Royal Palm",
  "price": "$250.88",
  "priceNote": "Per person with open bar and bites.",
  "time": "9 pm to 1 am",
  "place": "1545 Collins Ave, 13 min ride from MiamiCentral station before traffic (5.7 mi)",
  "age": "21+",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/a-royal-new-years-eve-tickets-2005469831251",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Open bar and bites with a view of the beach fireworks.",
  "catch": "$250.88 each, and it is across the causeway from the train.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/mia-royal-palm-1.webp",
    "alt": "Champagne toast event banner",
    "credit": "Eventbrite",
    "href": "https://www.eventbrite.com/e/a-royal-new-years-eve-tickets-2005469831251"
   }
  ],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/a-royal-new-years-eve-tickets-2005469831251"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-fontainebleau-family",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "All-ages hotel party",
  "early": true,
  "late": true,
  "free": false,
  "baby": true,
  "status": "sale",
  "statusLabel": "On sale; stock by ticket type not read",
  "name": "Fontainebleau Family New Year's Eve",
  "price": "$253.91 to $500.90",
  "priceNote": "Per ticket, with buffet dinner and kids' activity rooms. Under 5 free and open bar for 21+, per a guide.",
  "time": "7 pm to 1 am. Buffet 7 to 9 pm or 9:30 to 11:30 pm",
  "place": "Coastal Convention Center, 4360 Collins Ave, Miami Beach, 14 min ride from MiamiCentral station before traffic (8.0 mi)",
  "age": "All ages",
  "veg": "Menu not read",
  "book": "https://www.universe.com/events/fontainebleau-presents-new-years-eve-2027-family-experience-tickets-JV62BY",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "One of the few parties that takes all ages, with kids' rooms and under 5 free.",
  "catch": "In Miami Beach, 8 miles from the train, and the buffet menu was not published.",
  "bookLabel": "Universe",
  "photos": [
   {
    "src": "../photos/nye/mia-fontainebleau-family-1.webp",
    "alt": "Fireworks over palm-lined Miami party",
    "credit": "The Miami Guide",
    "href": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ],
  "sources": [
   {
    "label": "Universe",
    "url": "https://www.universe.com/events/fontainebleau-presents-new-years-eve-2027-family-experience-tickets-JV62BY"
   },
   {
    "label": "Fontainebleau",
    "url": "https://www.fontainebleau.com/nye-family-experience/"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-oh-mexico",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Mexican restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "OH! Mexico, Lincoln Road",
  "price": "A la carte",
  "priceNote": "Prices not read.",
  "time": "For 10: 5:15, 5:30 and 5:45 pm",
  "place": "Lincoln Road, South Beach, 14 min ride from MiamiCentral station before traffic (5.8 mi)",
  "age": "Age rule not stated",
  "veg": "Cauliflower al Pastor Tacos; Potato Flautas",
  "book": "https://www.opentable.com/r/oh-mexico-lincoln-road-miami-beach",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "On a pedestrian street",
  "good": "Early tables for ten on a pedestrian street, with two vegetarian dishes named.",
  "catch": "It is in South Beach, a 14 min ride from the train before traffic.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/oh-mexico-lincoln-road-miami-beach"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com"
   }
  ]
 },
 {
  "id": "mia-andaz-reveillon",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Brazilian pool-deck party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale; lounge for 8 sold out",
  "name": "Reveillon at Andaz Miami Beach",
  "price": "$110",
  "priceNote": "Per person, general admission. Ages 6 to 12 $55. Lounge for 4 $888.",
  "time": "9 pm to 2 am",
  "place": "Andaz Miami Beach pool decks, 14 min ride from MiamiCentral station before traffic (8.0 mi)",
  "age": "Child ticket for ages 6 to 12 with a guardian",
  "veg": "",
  "book": "https://tickets.heycities.com/events/reveilloneden",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Brazilian music on the pool decks, with a $110 entry ticket on sale.",
  "catch": "What the ticket includes beyond music was not shown, and it is 8 miles from the train.",
  "bookLabel": "HeyCities tickets",
  "photos": [],
  "sources": [
   {
    "label": "HeyCities tickets",
    "url": "https://tickets.heycities.com/events/reveilloneden"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-david-guetta",
  "tier": "card",
  "where": "mia",
  "kind": "show",
  "kindLabel": "Hotel concert",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale; stock by ticket type not read",
  "name": "David Guetta at Fontainebleau",
  "price": "$253.91 to $933.14",
  "priceNote": "Per ticket. Open bar with general admission, per a guide.",
  "time": "9 pm to 2 am",
  "place": "Sparkle Theatre, 4441 Collins Ave, 14 min ride from MiamiCentral station before traffic (8.0 mi)",
  "age": "21+",
  "veg": "",
  "book": "https://www.universe.com/events/fontainebleau-presents-david-guetta-new-years-eve-2027-tickets-HDYJNF",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Headline DJ with open bar on the general ticket, per a guide.",
  "catch": "From $253.91, and 8 miles from the train.",
  "bookLabel": "Universe",
  "photos": [],
  "sources": [
   {
    "label": "Universe",
    "url": "https://www.universe.com/events/fontainebleau-presents-david-guetta-new-years-eve-2027-tickets-HDYJNF"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-orchestra-miami",
  "tier": "card",
  "where": "mia",
  "kind": "public",
  "kindLabel": "Free beach concert, fireworks",
  "early": false,
  "late": true,
  "free": true,
  "baby": false,
  "status": "free",
  "statusLabel": "Free on the sand; seats sold separately",
  "name": "Orchestra Miami and AfroBeta at Collins Park",
  "price": "Free",
  "priceNote": "Free on the sand. Priority seat $65, or $75 at the door. VIP $150 with wine bar and snacks, under 21 $100.",
  "time": "String quartet 8 to 9:15 pm, orchestra 10 pm, fireworks at midnight",
  "place": "On the sand, 21st-22nd St, Miami Beach, 15 min ride from MiamiCentral station before traffic (6.5 mi)",
  "age": "All ages; organizer suggests 8 and up",
  "veg": "",
  "book": "https://www.orchestramiami.org/new-years-eve-2026",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "On sand. Free chairs for disabled guests, limited seats for elderly guests.",
  "good": "Free orchestra on the beach with fireworks launched right behind the stage.",
  "catch": "It is on sand, hard for mobility scooters, and the first music starts at 8 pm.",
  "bookLabel": "Orchestra Miami",
  "photos": [
   {
    "src": "../photos/nye/mia-orchestra-miami-1.webp",
    "alt": "Orchestra Miami NYE 2026 event banner",
    "credit": "Orchestra Miami",
    "href": "https://www.orchestramiami.org/new-years-eve-2026"
   },
   {
    "src": "../photos/nye/mia-orchestra-miami-2.webp",
    "alt": "Fireworks bursting in night sky",
    "credit": "Orchestra Miami",
    "href": "https://www.orchestramiami.org/new-years-eve-2026"
   }
  ],
  "sources": [
   {
    "label": "Orchestra Miami",
    "url": "https://www.orchestramiami.org/new-years-eve-2026"
   },
   {
    "label": "City of Miami Beach",
    "url": "https://www.miamibeachfl.gov/celebrate-the-holidays-in-miami-beach/"
   }
  ]
 },
 {
  "id": "mia-bar-tulios",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Mexican restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for 10 at 5:15, 5:30 and 5:45 pm",
  "name": "Bar Tulio's",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "For 10: 5:15, 5:30 and 5:45 pm",
  "place": "Wynwood, minutes from MiamiCentral not measured",
  "age": "Age rule not stated",
  "veg": "Portobello mushroom tacos; vegetarian rice bowl",
  "book": "",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Had a table for all ten at 5:15, 5:30 and 5:45 pm.",
  "catch": "Prices were not read.",
  "bookLabel": "Search on OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com"
   }
  ]
 },
 {
  "id": "mia-sexy-fish",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Restaurant table for ten",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "Table for 10 at 5 pm only",
  "name": "Sexy Fish",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "For 10: 5 pm",
  "place": "Brickell, minutes from MiamiCentral not measured",
  "age": "Age rule not stated",
  "veg": "Vegetarian mains not confirmed",
  "book": "",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Had a table for all ten at 5 pm.",
  "catch": "Vegetarian mains and price were not confirmed.",
  "bookLabel": "Search on OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com"
   }
  ]
 },
 {
  "id": "mia-la-canita",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Restaurant, New Year menu",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for 10 at 5, 5:30 and 8 pm",
  "name": "La Canita at Bayside",
  "price": "not shown",
  "priceNote": "NYE 2027 menu listed. Price not read.",
  "time": "For 10: 5, 5:30 and 8 pm",
  "place": "Bayside Marketplace, minutes from MiamiCentral not measured",
  "age": "Age rule not stated",
  "veg": "Vegetarian mains not confirmed",
  "book": "",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Had a table for all ten at 5, 5:30 and 8 pm.",
  "catch": "Vegetarian mains and price were not confirmed.",
  "bookLabel": "Search on OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com"
   }
  ]
 },
 {
  "id": "mia-sawa",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Restaurant table for ten",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for 10 at 5:15 to 5:45 pm",
  "name": "Sawa",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "For 10: 5:15 to 5:45 pm",
  "place": "Coral Gables, minutes from MiamiCentral not measured",
  "age": "Age rule not stated",
  "veg": "Vegetable sushi roll; no main named",
  "book": "",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Had a table for all ten at 5:15 to 5:45 pm.",
  "catch": "Prices were not read.",
  "bookLabel": "Search on OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com"
   }
  ]
 },
 {
  "id": "mia-bulla",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Gastrobar table for ten",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for 10 at 5:15 to 5:45 pm",
  "name": "Bulla Gastrobar",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "For 10: 5:15 to 5:45 pm",
  "place": "Coral Gables, minutes from MiamiCentral not measured",
  "age": "Age rule not stated",
  "veg": "Vegetarian mains not confirmed",
  "book": "",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Had a table for all ten at 5:15 to 5:45 pm.",
  "catch": "Vegetarian mains and price were not confirmed.",
  "bookLabel": "Search on OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com"
   }
  ]
 },
 {
  "id": "mia-pamplemousse",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Restaurant table for ten",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for 10 at 5:15 to 5:45 pm",
  "name": "Pamplemousse on the Bay",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "For 10: 5:15 to 5:45 pm",
  "place": "South Beach, minutes from MiamiCentral not measured",
  "age": "Age rule not stated",
  "veg": "Vegetarian mains not confirmed",
  "book": "",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "home": "",
  "access": "",
  "good": "Had a table for all ten at 5:15 to 5:45 pm.",
  "catch": "Vegetarian mains and price were not confirmed.",
  "bookLabel": "Search on OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com"
   }
  ]
 },
 {
  "id": "mia-e11even",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "24-hour nightclub",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, $326.49 with open bar",
  "name": "T.I. and Wiz Khalifa at E11EVEN",
  "price": "$326.49",
  "priceNote": "Per person with fees; open bar 9 to 11 pm. The only ticket tier offered.",
  "time": "Doors 8 pm, open bar 9 to 11 pm",
  "place": "29 NE 11th St, 2 min ride from MiamiCentral station before traffic (0.7 mi), or 11 min walk",
  "age": "21+",
  "veg": "",
  "book": "https://spkeasy.com/event/EVE-BZUB3W",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "1:00 am Brightline from MiamiCentral ($12.75 plus $0.48 fee each), arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "An 11 min walk from the train station.",
  "catch": "All sales are final, entry is guaranteed only before 1 am, and the group must arrive together with matching IDs.",
  "bookLabel": "Speakeasy tickets",
  "photos": [
   {
    "src": "../photos/nye/mia-e11even-1.webp",
    "alt": "T.I. NYE event poster",
    "credit": "E11EVEN",
    "href": "https://11miami.com/events/nye-2027-2026-12-31"
   }
  ],
  "sources": [
   {
    "label": "E11EVEN",
    "url": "https://11miami.com/events/nye-2027-2026-12-31"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "label": "Speakeasy tickets",
    "url": "https://spkeasy.com/event/EVE-BZUB3W"
   }
  ]
 },
 {
  "id": "mia-club-space",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Overnight dance club",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Sold out across midnight, waitlist only",
  "name": "Club Space: Dennis Cruz, DJ Harvey, Martinez Brothers",
  "price": "from $48.01",
  "priceNote": "Every ticket that covers midnight is waitlist only. The one tier on sale admits after 10 am on Jan 1, $80.",
  "time": "11 pm to 6 pm Jan 1",
  "place": "34 NE 11th St, 2 min ride from MiamiCentral station before traffic (0.7 mi), or 11 min walk",
  "age": "21+",
  "veg": "",
  "book": "https://www.clubspace.com/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "1:00 am Brightline from MiamiCentral ($12.75 plus $0.48 fee each), arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "An 11 min walk from the train station, open through the next day.",
  "catch": "The $48.01 price still shows on the event page, but that ticket is waitlist only.",
  "bookLabel": "Club Space",
  "photos": [],
  "sources": [
   {
    "label": "Club Space",
    "url": "https://www.clubspace.com/"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-south-beach-lady",
  "tier": "card",
  "where": "mia",
  "kind": "cruise",
  "kindLabel": "Fireworks party boat",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "Few left, $368.57",
  "name": "South Beach Lady fireworks party",
  "price": "$368.57",
  "priceNote": "Per person with fee: open bar, buffet and party favors. Five came to $1,842.85. Cheaper tiers are sold out.",
  "time": "Boarding from 9:15 pm; back between 1 and 2 am",
  "place": "Bayside, Miamarina Pier 1, 4 min ride from MiamiCentral station before traffic (1.0 mi), or 14 min walk",
  "age": "21+",
  "veg": "Menu not read",
  "book": "https://www.eventbrite.com/e/miami-vip-new-years-eve-under-the-fireworks-yacht-party-2027-tickets-1980725806206",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "Ends at or after the last train at 1:00 am. About 28 mi by car, 44 min without traffic",
  "access": "",
  "good": "Buffet, open bar and four decks on one ticket.",
  "catch": "No refunds, 21 and over, and the sources disagree on the dock and on the return time, which is after the last train either way.",
  "bookLabel": "Eventbrite",
  "photos": [],
  "sources": [
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/new-years-eve-2027-party-boat-fireworks-event-tickets-2004831074713"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/miami-vip-new-years-eve-under-the-fireworks-yacht-party-2027-tickets-1980725806206"
   }
  ]
 },
 {
  "id": "mia-toro-toro",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Dinner with fireworks terrace",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "No online tables for five",
  "name": "Toro Toro and Bayfront Terrace",
  "price": "$175 to $395",
  "priceNote": "Per person, prepaid: five courses, shared Moet, terrace fireworks view. One seating, 7 to 9 pm.",
  "time": "Dinner 7 to 9 pm, fireworks at midnight",
  "place": "100 Chopin Plaza, 4 min ride from MiamiCentral station before traffic (1.1 mi), or 22 min walk",
  "age": "Age rule not stated",
  "veg": "No vegetarian main seen",
  "book": "https://www.opentable.com/toro-toro?covers=5&dateTime=2026-12-31T19%3A00%3A00",
  "read": "read Sun Dec 27, 6:32 pm",
  "home": "1:00 am Brightline from MiamiCentral ($12.75 plus $0.48 fee each), arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "Terrace view of the bay fireworks, a 4 min ride from the train station.",
  "catch": "OpenTable showed no online availability for five within 3.5 hours of 7 pm.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/toro-toro?covers=5&dateTime=2026-12-31T19%3A00%3A00"
   }
  ]
 },
 {
  "id": "mia-seafair",
  "tier": "card",
  "where": "mia",
  "kind": "cruise",
  "kindLabel": "Megayacht dinner, fireworks",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, $628.11",
  "name": "Seafair megayacht New Year cruise",
  "price": "$628.11",
  "priceNote": "Per adult with fee and tax, food and drinks included. Five came to $3,140.55.",
  "time": "Boarding 8:45 pm, 9 pm to 1:30 am",
  "place": "South Dock, Chopin Plaza, 4 min ride from MiamiCentral station before traffic (1.1 mi), or 22 min walk",
  "age": "All ages, children welcome",
  "veg": "Fiocchetti pasta with pear and cheese",
  "book": "https://www.seafairyachts.com/new-years-eve-miami",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "End time not posted. Last train leaves MiamiCentral at 1:00 am",
  "access": "",
  "good": "Children are welcome, and a vegetarian pasta is named among the food stations.",
  "catch": "No refunds, and it docks at 1:30 am, after the last train at 1:00 am.",
  "bookLabel": "Seafair",
  "photos": [
   {
    "src": "../photos/nye/mia-seafair-1.webp",
    "alt": "Megayacht seen from above at night",
    "credit": "Seafair",
    "href": "https://www.seafairyachts.com/new-years-eve-miami"
   }
  ],
  "sources": [
   {
    "label": "Seafair",
    "url": "https://www.seafairyachts.com/new-years-eve-miami"
   }
  ]
 },
 {
  "id": "mia-epic-rooftop",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Hotel rooftop DJ party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, anytime entry $72.74",
  "name": "Chus & Ceballos at EPIC rooftop",
  "price": "$72.74",
  "priceNote": "Per person, entry only. With open bar 8:30 to 11:30 pm it is $146.58. Five came to $363.70.",
  "time": "Doors 8 pm",
  "place": "Kimpton EPIC, 270 Biscayne Blvd Way, 16th floor, 3 min ride from MiamiCentral station before traffic (1.1 mi), or 22 min walk",
  "age": "21+",
  "veg": "",
  "book": "https://dice.fm/event/aabavx-epic-nye-27-31st-dec-kimpton-epic-hotel-miami-tickets",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "1:00 am Brightline from MiamiCentral ($12.75 plus $0.48 fee each), arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "16th-floor downtown rooftop, a 3 min ride from the station.",
  "catch": "The advertised $48.49 ticket admits only after midnight. 21 and over.",
  "bookLabel": "DICE",
  "photos": [
   {
    "src": "../photos/nye/mia-epic-rooftop-1.webp",
    "alt": "Chus & Ceballos event poster",
    "credit": "DICE",
    "href": "https://dice.fm/event/aabavx-epic-nye-27-31st-dec-kimpton-epic-hotel-miami-tickets"
   }
  ],
  "sources": [
   {
    "label": "DICE",
    "url": "https://dice.fm/event/aabavx-epic-nye-27-31st-dec-kimpton-epic-hotel-miami-tickets"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-w-miami",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Rooftop party, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, $183.24 each for five",
  "name": "NYElectric at W Miami",
  "price": "$183.24",
  "priceNote": "Per person in the group-of-five tier, with fee and a four-hour open bar. Five came to $916.20. Single tickets $196.38.",
  "time": "9 pm to 1:30 am, open bar to 1 am",
  "place": "485 Brickell Ave, 15th floor, 5 min ride from MiamiCentral station before traffic (1.3 mi), or 24 min walk",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/2027-w-hotel-vip-miami-new-years-eve-party-tickets-1985431976488",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "5 min ride to MiamiCentral for the 1:00 am Brightline, arrives 1:33 am, then 11 min ride. Next Brightline 5:45 am; Tri-Rail has one 1:05 am train",
  "access": "",
  "good": "Four-hour open bar on a 15th floor with bay views, 5 min from the station.",
  "catch": "No refunds, 21 and over. The cheaper tiers were marked to end within hours; the next tier is $225.54.",
  "bookLabel": "Eventbrite",
  "photos": [
   {
    "src": "../photos/nye/mia-w-miami-1.webp",
    "alt": "NYElectric 2027 event banner",
    "credit": "VIP Nightlife",
    "href": "https://vipnightlife.com/events/2027-w-hotel-miami-new-years-eve-party/"
   }
  ],
  "sources": [
   {
    "label": "VIP Nightlife",
    "url": "https://vipnightlife.com/events/2027-w-hotel-miami-new-years-eve-party/"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "label": "Eventbrite",
    "url": "https://www.eventbrite.com/e/2027-w-hotel-vip-miami-new-years-eve-party-tickets-1985431976488"
   }
  ]
 },
 {
  "id": "mia-aqua-party-boat",
  "tier": "card",
  "where": "mia",
  "kind": "cruise",
  "kindLabel": "Fireworks party boat",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Both sailings full",
  "name": "Aqua Party Boat fireworks cruise",
  "price": "$179 adult",
  "priceNote": "Per person with a welcome drink. Ages 13 to 20 $159, under 13 $149. 18% gratuity and fees extra.",
  "time": "10:30 pm to 1:30 am, or 11 pm to 2 am",
  "place": "Venetian Marina, Pier 3, 1635 N Bayshore Dr, 4 min ride from MiamiCentral station before traffic (1.5 mi), or 30 min walk",
  "age": "Children allowed",
  "veg": "",
  "book": "https://aquapartyboat.com/offers/new-years-eve/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "Ends at or after the last train at 1:00 am. About 28 mi by car, 44 min without traffic",
  "access": "",
  "good": "Two midnight sailings are advertised, with the fireworks seen from the bay.",
  "catch": "The booking page showed 0 open on both Dec 31 sailings: call or waitlist only.",
  "bookLabel": "Aqua Party Boat",
  "photos": [
   {
    "src": "../photos/nye/mia-aqua-party-boat-1.webp",
    "alt": "Party boat lit before night skyline",
    "credit": "Aqua Party Boat",
    "href": "https://aquapartyboat.com/offers/new-years-eve/"
   },
   {
    "src": "../photos/nye/mia-aqua-party-boat-2.webp",
    "alt": "Boat with fireworks over skyline",
    "credit": "Aqua Party Boat",
    "href": "https://aquapartyboat.com/offers/new-years-eve/"
   }
  ],
  "sources": [
   {
    "label": "Aqua Party Boat",
    "url": "https://aquapartyboat.com/offers/new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-m2-devault",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Nightclub party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, $53.37",
  "name": "Devault at M2",
  "price": "$53.37",
  "priceNote": "Per person, entry only. Five came to $266.85.",
  "time": "Doors 9 pm, music to 5 am",
  "place": "1235 Washington Ave, 11 min ride from MiamiCentral station before traffic (5.2 mi)",
  "age": "21+",
  "veg": "",
  "book": "https://dice.fm/event/bvlw8k-devault-m2-nightclub-new-years-eve-31st-dec-m2-miami-miami-beach-tickets",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Entry was priced at $53.37 on DICE.",
  "catch": "In Miami Beach, 21 and over, with no refund inside 24 hours.",
  "bookLabel": "DICE",
  "photos": [
   {
    "src": "../photos/nye/mia-m2-devault-1.webp",
    "alt": "Devault event poster, M2",
    "credit": "DICE",
    "href": "https://dice.fm/event/bvlw8k-devault-m2-nightclub-new-years-eve-31st-dec-m2-miami-miami-beach-tickets"
   }
  ],
  "sources": [
   {
    "label": "DICE",
    "url": "https://dice.fm/event/bvlw8k-devault-m2-nightclub-new-years-eve-31st-dec-m2-miami-miami-beach-tickets"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-mila",
  "tier": "card",
  "where": "mia",
  "kind": "dinner",
  "kindLabel": "Izakaya-style set menu",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "For five: 6:30 or 6:45 pm, first seating",
  "name": "MILA, Miami Beach",
  "price": "$250 indoor",
  "priceNote": "Per person indoors, $300 outdoors, prepaid, parties of 2 to 10.",
  "time": "First seating: 6:30 or 6:45 pm for five",
  "place": "1636 Meridian Ave, Miami Beach, 14 min ride from MiamiCentral station before traffic (5.8 mi)",
  "age": "Age rule not stated",
  "veg": "Wild mushroom hot pot with truffle, vegetable nigiri, cauliflower tempura",
  "book": "https://www.opentable.com/r/mila-miami-restaurant-miami-2?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:46 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Has its own New Year vegetarian menu of seven dishes.",
  "catch": "Only first-seating times showed for five, and it is across the causeway from the train.",
  "bookLabel": "OpenTable",
  "photos": [
   {
    "src": "../photos/nye/mia-mila-1.webp",
    "alt": "Calm wood-toned dining room",
    "credit": "MILA",
    "href": "https://mila-miami.com/new-years-eve"
   },
   {
    "src": "../photos/nye/mia-mila-2.webp",
    "alt": "Fire performer spelling 2027",
    "credit": "MILA",
    "href": "https://mila-miami.com/new-years-eve"
   }
  ],
  "sources": [
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   },
   {
    "label": "MILA",
    "url": "https://mila-miami.com/new-years-eve"
   },
   {
    "label": "Riviera Dining Group menu",
    "url": "https://publications.rivieradininggroup.com/view/856847081/2/"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/mila-miami-restaurant-miami-2?covers=5&dateTime=2026-12-31T21%3A00%3A00"
   }
  ]
 },
 {
  "id": "mia-do-not-sit",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Small dance club",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, $90.93",
  "name": "Do Not Sit On The Furniture: Shai T",
  "price": "$90.93",
  "priceNote": "Per person. The $62.82 before-midnight ticket is waitlist only. Five came to $454.65.",
  "time": "Doors 10 pm",
  "place": "423 16th St, Miami Beach, 14 min ride from MiamiCentral station before traffic (5.8 mi)",
  "age": "21+",
  "veg": "",
  "book": "https://dice.fm/event/g5vakb-do-not-sit-on-nye-ft-shai-t-31st-dec-do-not-sit-on-the-furniture-miami-beach-tickets",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "Champagne toast and balloon drop at $62.82.",
  "catch": "In Miami Beach, 21 and over. The advertised $62.82 ticket is gone.",
  "bookLabel": "DICE",
  "photos": [
   {
    "src": "../photos/nye/mia-do-not-sit-1.webp",
    "alt": "Shai T event poster",
    "credit": "DICE",
    "href": "https://dice.fm/event/g5vakb-do-not-sit-on-nye-ft-shai-t-31st-dec-do-not-sit-on-the-furniture-miami-beach-tickets"
   }
  ],
  "sources": [
   {
    "label": "DICE",
    "url": "https://dice.fm/event/g5vakb-do-not-sit-on-nye-ft-shai-t-31st-dec-do-not-sit-on-the-furniture-miami-beach-tickets"
   },
   {
    "label": "The Miami Guide",
    "url": "https://themiamiguide.com/miami-new-years-eve/"
   }
  ]
 },
 {
  "id": "mia-batch",
  "tier": "card",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Pub open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale for five: $50 entry, $70 with a table",
  "name": "Batch Gastropub, Brickell",
  "price": "$50",
  "priceNote": "Per person, prepaid: entry and open bar 9 pm to midnight, gratuity on the open bar included. $70 each adds a table for 2 to 8.",
  "time": "Open bar 9 pm to midnight, tables from 8 pm",
  "place": "30 SW 12th St, Brickell, minutes from MiamiCentral not measured",
  "age": "21+",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/batch-gastropub-miami?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:33 pm",
  "home": "Brickell to MiamiCentral for the 1:00 am Brightline; ride time not measured",
  "access": "",
  "good": "Three-hour open bar for $50, gratuity included.",
  "catch": "A bar party with no food menu shown. Brickell is a Metromover ride from the train station.",
  "bookLabel": "OpenTable",
  "photos": [],
  "sources": [
   {
    "label": "What's On Miami",
    "url": "https://whatsonmiami.com/new-years-eve/"
   },
   {
    "label": "OpenTable",
    "url": "https://www.opentable.com/r/batch-gastropub-miami?covers=5&dateTime=2026-12-31T21%3A00%3A00"
   }
  ]
 },
 {
  "id": "mia-christmas-wonderland",
  "tier": "card",
  "where": "mia",
  "kind": "family",
  "kindLabel": "Fair with early fireworks",
  "early": true,
  "late": false,
  "free": false,
  "baby": true,
  "status": "sale",
  "statusLabel": "On sale: 3 for $79 on Thursdays",
  "name": "Christmas Wonderland: New Year's at Nine",
  "price": "$26.33",
  "priceNote": "Per person in the Thursday three-pack ($79), plus taxes and fees. Otherwise $39.99, age 12 and under $29.99, 3 and under free.",
  "time": "Family countdown and fireworks at 9 pm",
  "place": "Tropical Park, 7900 SW 40th St, 21 min ride from MiamiCentral station before traffic (10.5 mi)",
  "age": "All ages; 3 and under free",
  "veg": "",
  "book": "https://miamiwonderland.com/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "",
  "access": "Rules ban \"bikes or scooters\"; mobility scooters not mentioned. Free trolley.",
  "good": "Has a countdown with fireworks at 9 pm, and the baby is free.",
  "catch": "No refunds or re-entry, the Thursday deal stops selling at 5 pm that day, and the rules ban scooters without mentioning mobility scooters.",
  "bookLabel": "Christmas Wonderland",
  "photos": [
   {
    "src": "../photos/nye/mia-christmas-wonderland-1.webp",
    "alt": "Giant lit observation wheel at dusk",
    "credit": "Christmas Wonderland",
    "href": "https://miamiwonderland.com/"
   },
   {
    "src": "../photos/nye/mia-christmas-wonderland-2.webp",
    "alt": "Carnival midway lit at night",
    "credit": "Christmas Wonderland",
    "href": "https://miamiwonderland.com/"
   }
  ],
  "sources": [
   {
    "label": "What's On Miami",
    "url": "https://whatsonmiami.com/new-years-eve/"
   },
   {
    "label": "Christmas Wonderland",
    "url": "https://miamiwonderland.com/"
   }
  ]
 },
 {
  "id": "mia-lettuce-bandshell",
  "tier": "card",
  "where": "mia",
  "kind": "show",
  "kindLabel": "Live concert, two sets",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, standing ticket $69.71",
  "name": "Lettuce at the Miami Beach Bandshell",
  "price": "$69.71",
  "priceNote": "Per person with fees. Limit of 6 per buyer.",
  "time": "Doors 8 pm, show 9:30 pm, ends 12:30 am",
  "place": "7275 Collins Ave, 22 min ride from MiamiCentral station before traffic (10.8 mi)",
  "age": "All ages",
  "veg": "",
  "book": "https://www.eventim.us/event/lettuce/698649",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "home": "About 30 mi by car (measured from 44th St, Miami Beach), 46 min without traffic. Causeway traffic makes the 1:00 am train uncertain",
  "access": "",
  "good": "All-ages concert with two sets for $64.18.",
  "catch": "Standing only: accessible seating and tables are not available. No refunds.",
  "bookLabel": "Eventim",
  "photos": [],
  "sources": [
   {
    "label": "What's On Miami",
    "url": "https://whatsonmiami.com/new-years-eve/"
   },
   {
    "label": "Miami Beach Bandshell",
    "url": "https://www.miamibeachbandshell.com/"
   },
   {
    "label": "Eventim",
    "url": "https://www.eventim.us/event/lettuce/698649"
   }
  ]
 }
]
export const ROWS = [
 {
  "id": "lucky-fish",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Free beach bar party",
  "early": true,
  "late": true,
  "free": true,
  "baby": false,
  "status": "free",
  "statusLabel": "Free admission",
  "name": "Cheers to 2027 at Lucky Fish",
  "price": "Free",
  "priceNote": "Free admission. Food and drinks extra.",
  "time": "Live music 5 to 8 pm and 9 pm to 12:15 am, midnight toast, closes 1 am",
  "place": "Lucky Fish Beach Bar + Grill, 7.5 mi, 16 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.visitlauderdale.com/blog/stories/post/where-to-ring-in-the-new-year-in-greater-fort-lauderdale/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "rest-cucina-moderna",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Italian restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Tables for 10 at 5:15 to 5:45",
  "name": "Cucina Moderna",
  "price": "not shown",
  "priceNote": "Price not read.",
  "time": "Tables for 10 at 5:15, 5:30 and 5:45 pm",
  "place": "Fort Lauderdale, neighborhood not recorded, distance not measured",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/cucina-moderna-fort-lauderdale",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "john-oliver",
  "tier": "row",
  "where": "fll",
  "kind": "show",
  "kindLabel": "Stand-up comedy show",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Resale seats on sale",
  "name": "John Oliver at Broward Center",
  "price": "from $121",
  "priceNote": "Per seat on resale, fees included. Box office price not read.",
  "time": "6 pm",
  "place": "Au-Rene Theater, Broward Center, 4.0 mi, 10 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.browardcenter.org/events/detail/john-oliver-2026",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "sound-bath",
  "tier": "row",
  "where": "fll",
  "kind": "show",
  "kindLabel": "Sound bath",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "New Year's Eve Sound Healing at Le Sound Temple",
  "price": "$39.64",
  "priceNote": "One person with a mat, fees included. Two people $64.78. Mattress for one $52.22. Alcohol-free.",
  "time": "Doors 7 pm, 7:30 to 9 pm",
  "place": "Le Sound Temple, distance not measured",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.eventbrite.com/e/new-years-eve-sound-healing--tickets-2006892604805",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "entice",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Casino nightclub",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "New Year's Eve at Entice Nightclub",
  "price": "$36.22",
  "priceNote": "Per person with fees, entry only. VIP table $872.",
  "time": "9 pm to 4 am",
  "place": "Entice Nightclub, Seminole Hard Rock, 9.7 mi, 20 min ride before traffic",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/new-years-eve-at-entice-nightclub-hard-rock-hollywood-casino-tickets-2005975678253",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "revelry",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Decades dance party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Unreserved passes on sale; dining seats sold out",
  "name": "Revelry Rewind, Pompano Beach",
  "price": "$110.45",
  "priceNote": "Per person with fees, open bar 9 pm to midnight, unreserved seating.",
  "time": "8 pm to 1 am",
  "place": "Revelry, 9.2 mi, 23 min ride before traffic",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/new-years-eve-in-pompano-beach-is-officially-a-revelry-rewind-tickets-2004150734798",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "pier6",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Rooftop masquerade party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Rooftop Masquerade at Pier 6",
  "price": "$116.15",
  "priceNote": "Per person with fees. Late-night entry $59.06.",
  "time": "7:30 pm to 1 am",
  "place": "Pier 6 Rooftop, 9.2 mi, 23 min ride before traffic",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/new-years-eve-rooftop-party-masquerade-ball-tickets-2002577446049",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "sunset-club",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Rooftop party, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale; early price sold out",
  "name": "Rooftop party at Sunset Club, Hollywood",
  "price": "$138.98",
  "priceNote": "Per person with fees and service charge, open bar 9 pm to midnight. Table for 4 $687.04, for 6 $1,029.56.",
  "time": "Doors 8 pm, ends 1 am",
  "place": "Sunset Club, Costa Hollywood Beach Resort, 10.0 mi, 22 min ride before traffic",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/rooftop-new-years-eve-party-at-sunset-club-tickets-2006135710915",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "topgolf",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Golf bay party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale",
  "name": "Topgolf Pompano Beach New Year bay",
  "price": "$343.35 per bay",
  "priceNote": "One bay for up to 6 people with fees, $68.67 each for five. No refunds now.",
  "time": "9 pm to 1 am",
  "place": "Topgolf Pompano Beach, 12.9 mi, 25 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "No vegetarian main seen",
  "book": "https://www.eventbrite.com/e/topgolf-pompano-beach-new-years-eve-2027-tickets-2005426622011",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "daer",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Nightclub concert",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale from a promoter",
  "name": "deadmau5 and Wiz Khalifa at DAER",
  "price": "$194.92",
  "priceNote": "Per person with fees, open bar 9 pm to midnight. Sold by a promoter, not the casino box office.",
  "time": "Doors 9 pm, ends 4 am",
  "place": "DAER Nightclub and Dayclub, Seminole Hard Rock, 9.7 mi, 20 min ride before traffic",
  "age": "Nightclub; age rule not stated",
  "veg": "",
  "book": "https://www.eventbrite.com/e/deadmau5-and-wiz-khalifa-new-years-eve-daer-nightclub-and-dayclub-tickets-2007688950697",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "molokai-bar",
  "tier": "row",
  "where": "fll",
  "kind": "show",
  "kindLabel": "Live jazz bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "walkin",
  "statusLabel": "No reservation needed",
  "name": "Molokai Bar at the Mai-Kai",
  "price": "not shown",
  "priceNote": "No price shown. No reservation needed.",
  "time": "Jazz 9 pm to 12:30 am",
  "place": "Molokai Bar, 3599 N Federal Hwy, 6.7 mi, 16 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://maikai.com/event/new-years-eve-in-paradise-2026/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "bar-betty",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Speakeasy party, open bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Sold out on OpenTable",
  "name": "Bar Betty New Year's Eve",
  "price": "$199",
  "priceNote": "Per person, prepaid: open bar and passed bites, 9 pm to midnight.",
  "time": "9 pm to midnight",
  "place": "Bar Betty above Sunness Supper Club, distance not measured",
  "age": "Age rule not stated",
  "veg": "Beet and goat cheese toast, squash arancini, mushroom flatbread",
  "book": "https://www.opentable.com/r/sunness-supper-club-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:42 pm",
  "photos": []
 },
 {
  "id": "bombay-cafe",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Indian restaurant",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "unknown",
  "statusLabel": "Request form takes ten at 5:30 pm; not confirmed",
  "name": "Bombay Cafe, Oakland Park",
  "price": "$14.95 to $16.95",
  "priceNote": "Price per vegetarian main, a la carte.",
  "time": "Open 11 am to 9:30 pm on Dec 31",
  "place": "Bombay Cafe, Oakland Park, 6.7 mi, 16 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Dal Makhani, Paneer Makhani, Mattar Paneer, Palak Paneer, Malai Kofta, Surti Dal",
  "book": "https://bombaycafefl.com/reservations",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "bombay-darbar",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Indian restaurant",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "unknown",
  "statusLabel": "Phone only: (954) 990-7222",
  "name": "Bombay Darbar Las Olas",
  "price": "not shown",
  "priceNote": "Menu prices not read.",
  "time": "Dec 31 hours not posted",
  "place": "Bombay Darbar, 2.7 mi, 7 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Indian menu; dishes not read",
  "book": "https://bombaydarbar.com/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "daniels",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Steakhouse set menu",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for five: 8:45 to 10:15 pm",
  "name": "Daniel's, A Florida Steakhouse",
  "price": "$270",
  "priceNote": "Per person plus tax at the late seating on Resy. The 4:30 to 6 pm seating is $189 plus tax.",
  "time": "Early seating 4:30 to 6 pm, late seating 8:45 to 10:15 pm",
  "place": "Daniel's, distance not measured",
  "age": "Age rule not stated",
  "veg": "Truffle pasta main at both seatings",
  "book": "https://resy.com/cities/fort-lauderdale-fl/venues/daniels-a-florida-steak-house/events/new-years-eve-2-nd-seating-2026-12-31-8?date=2026-12-31&seats=5",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "diplomat",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Beach resort dinners",
  "early": true,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "Table for five: 6:00, 6:15, 9:00 or 9:15 pm",
  "name": "Diplomat Prime and Playa at The Diplomat",
  "price": "$235",
  "priceNote": "Per person, four courses at Diplomat Prime, parties of 1 to 6. Playa’s beach party showed no evening tables.",
  "time": "Diplomat Prime seatings at 6 and 9 pm",
  "place": "The Diplomat Beach Resort, 11.3 mi, 24 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/diplomat-prime-diplomat-resort-and-spa-hollywood?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:47 pm",
  "photos": []
 },
 {
  "id": "lbts",
  "tier": "row",
  "where": "fll",
  "kind": "public",
  "kindLabel": "Town event search",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "closed",
  "statusLabel": "No town event on the Dec 31 calendar",
  "name": "Lauderdale-by-the-Sea town countdown",
  "price": "not shown",
  "priceNote": "No town-run New Year event was found.",
  "time": "The town calendar lists nothing for Dec 31",
  "place": "Town of Lauderdale-by-the-Sea, distance not measured",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.lauderdalebythesea-fl.gov/calendar.aspx?view=list&year=2026&month=12&day=31",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "mai-kai-early",
  "tier": "row",
  "where": "fll",
  "kind": "show",
  "kindLabel": "Polynesian dinner show",
  "early": true,
  "late": false,
  "free": false,
  "baby": true,
  "status": "unknown",
  "statusLabel": "Phone only: 954-563-3272",
  "name": "Mai-Kai 6 pm seating",
  "price": "not shown",
  "priceNote": "6 pm seating on the regular menu, mains $24 to $95, plus a show charge. Infants under 3 without a seat are free.",
  "time": "6 pm seating",
  "place": "The Mai-Kai, 6.7 mi, 16 min ride before traffic",
  "age": "Children welcome",
  "veg": "Menu not read",
  "book": "https://maikai.com/event/new-years-eve-in-paradise-2026/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "margaritaville",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Resort buffet and party",
  "early": true,
  "late": true,
  "free": false,
  "baby": true,
  "status": "sold",
  "statusLabel": "No online availability for five",
  "name": "Margaritaville New Year's Eve Party & Buffet",
  "price": "$95",
  "priceNote": "Per person, prepaid buffet and party, with an early family seating and a later one.",
  "time": "6 pm to 1 am",
  "place": "Margaritaville Hollywood Beach Resort, 10.0 mi, 22 min ride before traffic",
  "age": "Family seating offered",
  "veg": "No vegetarian main seen",
  "book": "https://www.opentable.com/r/margaritaville-restaurant-hollywood?covers=5&dateTime=2026-12-31T18%3A00%3A00",
  "read": "read Sun Dec 27, 6:44 pm",
  "photos": []
 },
 {
  "id": "musette",
  "tier": "row",
  "where": "fll",
  "kind": "cruise",
  "kindLabel": "Yacht party cruise",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Waitlist only, no tickets offered",
  "name": "Musette yacht New Year party",
  "price": "not shown",
  "priceNote": "No current price. The older $199 figure came from a reseller page that is gone.",
  "time": "Boarding 8 pm, sails 9 pm to 1 am",
  "place": "Dock not confirmed, distance not measured",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.newyears.com/e/musette-yacht-ft-lauderdale",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "evelyns",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Tasting menu",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "No online tables left on Dec 31",
  "name": "New Year's Eve at Evelyn's",
  "price": "$100 to $345",
  "priceNote": "Per person, tasting menu, parties of up to 6.",
  "time": "Dec 31 only; the next open table was Fri Jan 1",
  "place": "Evelyn's, Four Seasons, 2.0 mi, 5 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/evelyns-four-seasons-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:34 pm",
  "photos": [],
  "bookLabel": "OpenTable"
 },
 {
  "id": "maass",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Five-course menu",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For five: 4:00 pm only",
  "name": "New Year's Eve at MAASS",
  "price": "$195",
  "priceNote": "Per person, five courses, parties of 1 to 8. Tax and gratuity not stated.",
  "time": "The one table offered for five was 4:00 pm",
  "place": "MAASS, Four Seasons, 2.0 mi, 5 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "Menu not read",
  "book": "https://www.opentable.com/r/maass-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00",
  "read": "read Sun Dec 27, 6:46 pm",
  "photos": []
 },
 {
  "id": "mai-kai-late",
  "tier": "row",
  "where": "fll",
  "kind": "show",
  "kindLabel": "Dinner show and party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "unknown",
  "statusLabel": "Phone only: 954-563-3272",
  "name": "New Year's Eve in Paradise at the Mai-Kai",
  "price": "$175 adult",
  "priceNote": "Per adult, child $65: three-course dinner, show, midnight toast and DJ. Tax and gratuity extra.",
  "time": "9 pm seating, balloon drop at midnight",
  "place": "The Mai-Kai, 6.7 mi, 16 min ride before traffic",
  "age": "Children welcome",
  "veg": "Menu listed as coming soon",
  "book": "https://maikai.com/event/new-years-eve-in-paradise-2026/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "oceanic",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Oceanfront dinner, rooftop party",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "No evening dinner tables on Resy",
  "name": "Oceanic four-course dinner and rooftop party",
  "price": "$95",
  "priceNote": "Per person for the four-course dinner with the rooftop party. The rooftop party alone is $35 plus tax, sold one ticket at a time.",
  "time": "7 pm to 1 am",
  "place": "Oceanic, 9.2 mi, 23 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "No vegetarian main seen",
  "book": "https://resy.com/cities/pompano-beach-fl/venues/oceanic-pompano?date=2026-12-31&seats=5",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "pompano-pier",
  "tier": "row",
  "where": "fll",
  "kind": "public",
  "kindLabel": "Unconfirmed pier fireworks",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "closed",
  "statusLabel": "No city fireworks announced (as of Dec 24)",
  "name": "Pompano Beach pier fireworks",
  "price": "not shown",
  "priceNote": "Any public show would be free; none is confirmed for 2026.",
  "time": "No 2026 notice. A guide naming midnight fireworks dates from last season",
  "place": "Pompano Beach Fisherman's Village, 9.2 mi, 23 min ride before traffic",
  "age": "All ages",
  "veg": "",
  "book": "https://pompanobeachdaily.com/new-years-eve/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "riva-marriott",
  "tier": "row",
  "where": "fll",
  "kind": "dinner",
  "kindLabel": "Hotel family buffet",
  "early": true,
  "late": false,
  "free": false,
  "baby": false,
  "status": "few",
  "statusLabel": "For five: 8:30 pm only; none for eight",
  "name": "Riva buffet at Marriott Harbor Beach",
  "price": "$79",
  "priceNote": "Per person: buffet with sushi and carving stations, 5 to 9 pm, parties of 1 to 8.",
  "time": "5 to 9 pm",
  "place": "Riva, Fort Lauderdale Marriott Harbor Beach Resort, 10 min walk (0.5 mi)",
  "age": "Family-friendly per the hotel",
  "veg": "Not listed: the stations named are sushi, poke, tenderloin and roast pork",
  "book": "https://www.opentable.com/r/riva-marriott-harbor-beach-resort-and-spa-fort-lauderdale?covers=5&dateTime=2026-12-31T17%3A30%3A00",
  "read": "read Sun Dec 27, 6:41 pm",
  "photos": []
 },
 {
  "id": "four-seasons-kids",
  "tier": "row",
  "where": "fll",
  "kind": "family",
  "kindLabel": "Kids hotel party",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, $100 a child, ages 4 to 12",
  "name": "Sea You in 2027: Four Seasons kids' party",
  "price": "$100",
  "priceNote": "Per child: supervised party, dinner, desserts, crafts and games. For potty-trained children aged 4 to 12, so not for the baby.",
  "time": "5 to 8 pm",
  "place": "Four Seasons Hotel Fort Lauderdale, 2.0 mi, 5 min ride before traffic",
  "age": "Minimum age and access for non-guests not stated",
  "veg": "",
  "book": "https://www.fourseasons.com/fortlauderdale/experiences/facilities-and-services/kids-new-year-s-eve-party/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "sparrow",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Rooftop bar",
  "early": false,
  "late": true,
  "free": false,
  "baby": false,
  "status": "sale",
  "statusLabel": "On sale, standing ticket $206.08",
  "name": "Midnight in Gold at Sparrow Rooftop",
  "price": "$206.08",
  "priceNote": "With tax and fees: open bar 9 pm to midnight and a toast. Five came to $1,030.40. Table seats are $372.63 each.",
  "time": "9 pm to 2 am",
  "place": "The Dalmar, 25th floor, 3.8 mi, 9 min ride before traffic",
  "age": "21 and over",
  "veg": "",
  "book": "https://www.eventbrite.com/e/sparrow-rooftop-ft-lauderdale-midnight-in-gold-new-year-celebration-2027-tickets-2005604829033",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "caprice",
  "tier": "row",
  "where": "fll",
  "kind": "cruise",
  "kindLabel": "Yacht party cruise",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "closed",
  "statusLabel": "No 2026 sailing; the last was Dec 31, 2025",
  "name": "Speakeasy cruise on the Caprice yacht",
  "price": "not shown",
  "priceNote": "The only page found is for Dec 31 2025.",
  "time": "8:30 pm on last season's page",
  "place": "Caprice Yacht, distance not measured",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://www.eventbrite.com/e/speakeasy-fort-lauderdale-new-years-eve-party-cruise-2026-tickets-1142357966429",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "harats-by-the-sea",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Free Latin party",
  "early": false,
  "late": false,
  "free": true,
  "baby": false,
  "status": "sold",
  "statusLabel": "Free RSVPs all taken",
  "name": "Harat's by the Sea Latin party",
  "price": "Free",
  "priceNote": "Free RSVP ticket, all taken.",
  "time": "9 pm to 1 am",
  "place": "Harat's by the Sea, Lauderdale-by-the-Sea, distance not measured",
  "age": "18+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/new-years-eve-latin-party-dj-katha-tickets-2004813600447",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "riverside-hotel",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Hotel terrace party",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Sold out",
  "name": "Riverside Hotel Countdown Extravaganza",
  "price": "$178.95",
  "priceNote": "Per person with fees, sold out.",
  "time": "8 pm to midnight",
  "place": "Skyline Terrace, Riverside Hotel, 3.5 mi, 8 min ride before traffic",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/new-years-eve-2027-count-down-extravaganza-tickets-1999043856989",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "sea-rocket-fireworks",
  "tier": "row",
  "where": "fll",
  "kind": "cruise",
  "kindLabel": "Midnight fireworks cruise",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Waitlist only",
  "name": "Sea Rocket New Year's Fireworks Cruise",
  "price": "$54.99 general",
  "priceNote": "Per seat: general $54.99, middle $69.99, bow $74.99. The booking tool showed $76.99 to $104.99.",
  "time": "11:15 pm to 12:30 am, fireworks at midnight from the ocean",
  "place": "Sea Rocket, C-Dock at Bahia Mar, 17 to 23 min walk",
  "age": "All ages; under 18 with a parent",
  "veg": "",
  "book": "https://searocket.com/fort-lauderdale/sea-rocket-new-years-fireworks-cruise/",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "ibis-sky",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "29th-floor rooftop party",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Sold out",
  "name": "Soiree in the Sky at Ibis Sky Lounge",
  "price": "$199",
  "priceNote": "Per person, sold out. Open bar ticket $320, sold out.",
  "time": "9 pm to 1 am",
  "place": "Ibis Sky Lounge, Omni Fort Lauderdale, 32 min walk (1.5 mi)",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/soiree-in-the-sky-new-years-eve-at-ibis-sky-lounge-tickets-1967712800957",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "w-living-room",
  "tier": "row",
  "where": "fll",
  "kind": "party",
  "kindLabel": "Hotel disco party",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Admission and tables sold out",
  "name": "Studio 27 at the W",
  "price": "$69.34",
  "priceNote": "General admission per person with fees, sold out. All table types are sold out too.",
  "time": "9 pm to 2 am, champagne toast at midnight",
  "place": "Living Room Bar & Terrace, W Fort Lauderdale, 1.9 mi, 5 min ride before traffic",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/new-years-eve-2027-living-room-at-w-fort-lauderdale-tickets-2004018188348",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "water-taxi-lights",
  "tier": "row",
  "where": "fll",
  "kind": "cruise",
  "kindLabel": "Holiday lights cruise",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Sold out for Dec 31",
  "name": "Water Taxi Holiday Lights Cruise",
  "price": "$49 adult",
  "priceNote": "Per person, 1.5 hours. Ages 4 to 11 $25, under 3 free.",
  "time": "6:30 and 8:30 pm",
  "place": "Water Taxi Stop 1, Stranahan House / Riverside Hotel, 3.1 mi, 7 min ride before traffic",
  "age": "All ages",
  "veg": "",
  "book": "https://secure.rocket-rez.com/RocketWeb2/9684de8da51b9216/schedule/5/1",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "hard-rock-live",
  "tier": "row",
  "where": "fll",
  "kind": "show",
  "kindLabel": "Concert venue",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "closed",
  "statusLabel": "No Dec 31 show listed",
  "name": "Hard Rock Live",
  "price": "not shown",
  "priceNote": "No Dec 31 show listed.",
  "time": "Nothing listed for Dec 31. Maroon 5 plays Dec 28 and 29",
  "place": "Hard Rock Live, Seminole Hard Rock, 9.7 mi, 20 min ride before traffic",
  "age": "Age rule not stated",
  "veg": "",
  "book": "https://casino.hardrock.com/hollywood/entertainment",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "mia-island-queen",
  "tier": "row",
  "where": "mia",
  "kind": "cruise",
  "kindLabel": "Fireworks cruise",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "No 2026 sailing listed; dinner cruise sold out",
  "name": "Island Queen New Year cruise",
  "price": "not shown",
  "priceNote": "The page still shows last season: $175 with open bar.",
  "time": "Last season 10:30 pm to 12:45 am",
  "place": "Bayside Marketplace, 4 min ride from MiamiCentral station before traffic (1.0 mi), or 14 min walk",
  "age": "Family friendly",
  "veg": "",
  "book": "https://islandqueencruises.com/cruises/iq-il-ml-firework-nye-cruise/",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": []
 },
 {
  "id": "mia-biltmore",
  "tier": "row",
  "where": "mia",
  "kind": "party",
  "kindLabel": "Dessert party, fireworks",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Sold out",
  "name": "Biltmore Dessert Soiree & Fireworks",
  "price": "$275",
  "priceNote": "Per person with desserts and open bar, before it sold out.",
  "time": "10 pm to 1 am",
  "place": "1200 Anastasia Ave, Coral Gables, 15 min ride from MiamiCentral station before traffic (7.7 mi)",
  "age": "21+",
  "veg": "",
  "book": "https://www.eventbrite.com/e/the-biltmore-new-years-eve-dessert-soiree-fireworks-tickets-1995488423592",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "id": "mia-dom-dolla",
  "tier": "row",
  "where": "mia",
  "kind": "show",
  "kindLabel": "Warehouse concert",
  "early": false,
  "late": false,
  "free": false,
  "baby": false,
  "status": "sold",
  "statusLabel": "Sold out; a few VIP tables remain",
  "name": "Dom Dolla at Factory Town",
  "price": "not shown",
  "priceNote": "Tickets sold out. VIP tables only, price not shown.",
  "time": "9 pm to 6 am",
  "place": "4800 NW 37th Ave, 11 min ride from MiamiCentral station before traffic (6.0 mi)",
  "age": "18+; VIP 21+",
  "veg": "",
  "book": "https://dice.fm/event/8v33lv-dom-dolla-presents-good-fortune-31st-dec-factory-town-miami-tickets",
  "read": "read Sun Dec 27, 5 to 6 pm",
  "photos": []
 },
 {
  "tier": "row",
  "where": "fll",
  "free": false,
  "baby": false,
  "age": "Age rule not stated",
  "veg": "",
  "read": "read Sun Dec 27, 6:43 pm",
  "photos": [],
  "id": "p66-pier-top",
  "kind": "party",
  "kindLabel": "Rotating rooftop lounge party",
  "early": false,
  "late": true,
  "name": "Studio 66 at Pier Top, Pier Sixty-Six",
  "status": "sold",
  "statusLabel": "Sold out on OpenTable",
  "price": "$150 to $350",
  "priceNote": "Per person, prepaid.",
  "time": "From 9 pm",
  "place": "Pier Top, Pier Sixty-Six Resort, 9 min walk (0.4 mi)",
  "book": "https://www.opentable.com/r/pier-top-fort-lauderdale?covers=5&dateTime=2026-12-31T21%3A00%3A00"
 },
 {
  "tier": "row",
  "where": "fll",
  "free": false,
  "baby": false,
  "age": "Age rule not stated",
  "veg": "A tuna and nigiri night",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": [],
  "id": "p66-tuna",
  "kind": "party",
  "kindLabel": "Bluefin tuna cutting night",
  "early": false,
  "late": true,
  "name": "Tuna cutting night at Sushi by Bou, Pier Sixty-Six",
  "status": "sale",
  "statusLabel": "On sale: $189.75, or $250 with open bar",
  "price": "$189.75",
  "priceNote": "Per person with fee. $250 with open bar. Five tickets together were not tested.",
  "time": "10 pm to 12:30 am",
  "place": "Sushi by Bou, Pier Sixty-Six Resort, 9 min walk (0.4 mi)",
  "book": "https://www.simpletix.com/e/new-year-s-eve-tuna-cutting-pier-sixty-six-tickets-301297"
 },
 {
  "tier": "row",
  "where": "fll",
  "free": true,
  "baby": false,
  "age": "18 and over",
  "veg": "",
  "read": "read Sun Dec 27, 6:30 to 7 pm",
  "photos": [],
  "id": "harats-latin",
  "kind": "party",
  "kindLabel": "Latin dance night",
  "early": false,
  "late": true,
  "name": "Latin Thursdays at Harat’s by the Sea",
  "status": "sale",
  "statusLabel": "Free RSVP open; table $173.23",
  "price": "Free",
  "priceNote": "Free RSVP with a group class and a drink ticket. A reserved table is $173.23 with fees and tax.",
  "time": "9 pm to 1 am",
  "place": "100 Commercial Blvd, Lauderdale-by-the-Sea, about 6 mi north",
  "book": "https://www.eventbrite.com/e/latin-thursdays-at-harats-by-the-sea-tickets-2003363287522"
 }
]
export const MIAMI_DAY = {
 "title": "Miami by day, if you take the train down",
 "line": "What is open on Dec 31 within a short ride or Metromover hop of the station, and what is shut. Three of the usual suggestions are closed that day.",
 "items": [
  {
   "id": "superblue",
   "name": "Superblue Miami",
   "line": "Indoor rooms of light and mirrors. Under 3 is free, and the building is ADA-compliant for scooters.",
   "facts": [
    [
     "clock",
     "Entry every 20 min, 10 am to 3 pm on Dec 31"
    ],
    [
     "cash",
     "$34 adult, $29 for 65+, under 3 free"
    ],
    [
     "train",
     "7 min ride from MiamiCentral"
    ],
    [
     "wheel",
     "Indoor and ADA-compliant"
    ],
    [
     "ticket",
     "All Dec 31 times on sale"
    ]
   ],
   "status": "sale",
   "url": "https://tickets.superblue.com/en/miami/tickets/immersive-art-experience-miami-superblue",
   "urlLabel": "Superblue tickets",
   "read": "read 5:22 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-superblue-1.webp",
     "alt": "teamLab digital waterfall room",
     "credit": "Superblue",
     "href": "https://www.superblue.com/miami/"
    },
    {
     "src": "../photos/nye/day-superblue-2.webp",
     "alt": "Es Devlin mirrored maze from above",
     "credit": "Superblue",
     "href": "https://www.superblue.com/miami/"
    }
   ]
  },
  {
   "id": "wynwood-walls",
   "name": "Wynwood Walls",
   "line": "Open-air murals and sculptures. Wide accessible paths, and the baby is free.",
   "facts": [
    [
     "clock",
     "10:30 am to 6:30 pm Thursdays, no Dec 31 notice"
    ],
    [
     "cash",
     "$12 adult, $10 for 65+, 12 and under free"
    ],
    [
     "train",
     "4 min ride from MiamiCentral"
    ],
    [
     "wheel",
     "Wide, wheelchair-accessible spaces and seating"
    ],
    [
     "ticket",
     "Dec 31 ticket calendar not read"
    ]
   ],
   "status": "unknown",
   "url": "https://thewynwoodwalls.com/admissions",
   "urlLabel": "Wynwood Walls",
   "read": "read 5:12 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-wynwood-walls-1.webp",
     "alt": "Family posing by graffiti wall",
     "credit": "Wynwood Walls",
     "href": "https://thewynwoodwalls.com/"
    },
    {
     "src": "../photos/nye/day-wynwood-walls-2.webp",
     "alt": "El Mac and Retna mural",
     "credit": "Wynwood Walls",
     "href": "https://thewynwoodwalls.com/"
    }
   ]
  },
  {
   "id": "luminosa",
   "name": "Luminosa lantern walk at Jungle Island",
   "line": "Evening walk among giant lit lanterns. ADA compliant, and under 4 needs no ticket.",
   "facts": [
    [
     "clock",
     "Entry every half hour, 5:30 to 9 pm on Dec 31"
    ],
    [
     "cash",
     "$30.90 each for 6 or more; $28.90 for 65+; under 4 not ticketed"
    ],
    [
     "train",
     "8 min ride from MiamiCentral"
    ],
    [
     "wheel",
     "ADA compliant"
    ],
    [
     "ticket",
     "All eight Dec 31 times on sale"
    ]
   ],
   "status": "sale",
   "url": "https://feverup.com/m/788189",
   "urlLabel": "Fever",
   "read": "read 5:26 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-luminosa-1.webp",
     "alt": "Giant glowing jellyfish lanterns",
     "credit": "Fever",
     "href": "https://feverup.com/m/788189"
    },
    {
     "src": "../photos/nye/day-luminosa-2.webp",
     "alt": "Lighthouse and lantern figures",
     "credit": "Fever",
     "href": "https://feverup.com/m/788189"
    }
   ]
  },
  {
   "id": "noon-years-eve",
   "name": "Noon Year's Eve at Miami Children's Museum",
   "line": "Balloon drop at noon for small children. A 1-year-old needs a paid ticket.",
   "facts": [
    [
     "clock",
     "10 am to 2 pm, balloon drop at noon"
    ],
    [
     "cash",
     "$33.85 each online, under 12 months free"
    ],
    [
     "train",
     "5 min ride from MiamiCentral"
    ],
    [
     "ticket",
     "On sale for Dec 31"
    ]
   ],
   "status": "sale",
   "url": "https://www.eventbrite.com/e/miami-childrens-museum-noon-years-eve-celebration-tickets-2005658815508",
   "urlLabel": "Eventbrite",
   "read": "read 5:11 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-noon-years-eve-1.webp",
     "alt": "Noon Year's Eve event banner",
     "credit": "Eventbrite",
     "href": "https://www.eventbrite.com/e/miami-childrens-museum-noon-years-eve-celebration-tickets-2005658815508"
    }
   ]
  },
  {
   "id": "frost-science",
   "name": "Frost Science Museum",
   "line": "Aquarium and planetarium indoors. The baby is free, and the Metromover stops at Museum Park.",
   "facts": [
    [
     "clock",
     "10 am to 5 pm on Dec 31"
    ],
    [
     "cash",
     "From $29.95 adult, 3 and under free"
    ],
    [
     "train",
     "3 min ride or 18 min walk from MiamiCentral"
    ],
    [
     "baby",
     "Bags over 14 x 12 in are stored"
    ],
    [
     "ticket",
     "Dec 31 ticket stock not read"
    ]
   ],
   "status": "unknown",
   "url": "https://www.frostscience.org/plan-your-day/",
   "urlLabel": "Frost Science",
   "read": "read 5:22 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-frost-science-1.webp",
     "alt": "Museum building lit at night",
     "credit": "Frost Science",
     "href": "https://www.frostscience.org/holiday-happenings/"
    }
   ]
  },
  {
   "id": "vizcaya",
   "name": "Vizcaya Museum & Gardens",
   "line": "Bayfront estate and gardens. Uneven stone paths and steps make it hard for scooters and strollers.",
   "facts": [
    [
     "clock",
     "9:30 am to 4:30 pm on Dec 31"
    ],
    [
     "cash",
     "$32 adult, 5 and under free"
    ],
    [
     "train",
     "8 min ride from MiamiCentral, or Metrorail"
    ],
    [
     "alert",
     "Uneven paths, steps and restoration work"
    ],
    [
     "ticket",
     "Dec 31 ticket stock not read"
    ]
   ],
   "status": "unknown",
   "url": "https://vizcaya.org/visit/hours-and-admission/",
   "urlLabel": "Vizcaya",
   "read": "read 5:24 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-vizcaya-1.webp",
     "alt": "Period music room with piano",
     "credit": "Vizcaya",
     "href": "https://vizcaya.org/"
    }
   ]
  },
  {
   "id": "jungle-island-day",
   "name": "Jungle Island by day",
   "line": "Animal park with a playground and treewalk. Open to all ages.",
   "facts": [
    [
     "clock",
     "9:30 am to 5 pm daily, last entry 4 pm"
    ],
    [
     "cash",
     "$34.95 for 10 and up, $24.95 ages 3 to 9"
    ],
    [
     "train",
     "8 min ride from MiamiCentral"
    ],
    [
     "wheel",
     "Wheelchair details not read"
    ],
    [
     "ticket",
     "Dec 31 ticket stock not read"
    ]
   ],
   "status": "unknown",
   "url": "https://www.jungleisland.com/general-admission/",
   "urlLabel": "Jungle Island",
   "read": "read 5:24 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-jungle-island-day-1.webp",
     "alt": "Lantern display inside Jungle Island",
     "credit": "Greater Miami visitor bureau",
     "href": "https://www.miamiandbeaches.com/event/luminosa-miami-reimagined-in-lights/18839"
    }
   ]
  },
  {
   "id": "skyviews",
   "name": "Skyviews Miami wheel at Bayside",
   "line": "Observation wheel with enclosed gondolas over the bay. Scooter boarding rules were not found.",
   "facts": [
    [
     "clock",
     "1 to 9:30 pm Thursdays, no Dec 31 notice"
    ],
    [
     "cash",
     "Price not shown"
    ],
    [
     "train",
     "4 min ride or 14 min walk from MiamiCentral"
    ],
    [
     "ticket",
     "Dec 31 ticket stock not read"
    ]
   ],
   "status": "unknown",
   "url": "https://skyviewsmiami.com/tickets/",
   "urlLabel": "Skyviews Miami",
   "read": "read 5:23 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-skyviews-1.webp",
     "alt": "Wheel and skyline at sunset",
     "credit": "Skyviews Miami",
     "href": "https://skyviewsmiami.com/"
    },
    {
     "src": "../photos/nye/day-skyviews-2.webp",
     "alt": "Couple inside a gondola",
     "credit": "Skyviews Miami",
     "href": "https://skyviewsmiami.com/"
    }
   ]
  },
  {
   "id": "thriller-day",
   "name": "Thriller speedboat tour",
   "line": "Fast 45-minute boat tour from Bayside. No fare is listed for a 1-year-old, so it suits the younger adults.",
   "facts": [
    [
     "clock",
     "13 departures on Dec 31, 10:30 am to 5 pm"
    ],
    [
     "cash",
     "Daytime price not shown"
    ],
    [
     "walk",
     "14 min walk from MiamiCentral"
    ],
    [
     "alert",
     "High-speed boat; access details not read"
    ],
    [
     "ticket",
     "All 13 departures bookable"
    ]
   ],
   "status": "sale",
   "url": "https://fareharbor.com/embeds/book/thrillermiami/items/2422/",
   "urlLabel": "FareHarbor",
   "read": "read 5:19 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-thriller-day-1.webp",
     "alt": "Three speedboats before skyline",
     "credit": "FareHarbor",
     "href": "https://fareharbor.com/embeds/book/thrillermiami/items/2422/"
    },
    {
     "src": "../photos/nye/day-thriller-day-2.webp",
     "alt": "Green Thriller boat off Fisher Island",
     "credit": "FareHarbor",
     "href": "https://fareharbor.com/embeds/book/thrillermiami/items/2422/"
    }
   ]
  },
  {
   "id": "metromover-loop",
   "name": "Metromover downtown loop",
   "line": "Free elevated train with views of downtown, Brickell and the bay. All ages.",
   "facts": [
    [
     "clock",
     "Runs until 2 am on Dec 31"
    ],
    [
     "cash",
     "Free"
    ],
    [
     "train",
     "Connects at MiamiCentral"
    ],
    [
     "wheel",
     "County posts elevator status"
    ],
    [
     "ticket",
     "No ticket"
    ]
   ],
   "status": "free",
   "url": "https://www.miamidade.gov/global/transportation/home.page",
   "urlLabel": "Miami-Dade County",
   "read": "read 5:14 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-metromover-loop-1.webp",
     "alt": "Metromover car gliding between towers",
     "credit": "Wikimedia Commons",
     "href": "https://commons.wikimedia.org/wiki/File:Miami-Dade_Metromover.jpg"
    },
    {
     "src": "../photos/nye/day-metromover-loop-2.webp",
     "alt": "Two-car Metromover train, Metromover downtown loop",
     "credit": "Wikimedia Commons",
     "href": "https://commons.wikimedia.org/wiki/File:Metromover_double-unit_train_Omni_2012-04.jpg"
    }
   ]
  },
  {
   "id": "little-havana",
   "name": "Little Havana, Calle Ocho and Domino Park",
   "line": "Street walk past murals, coffee windows and domino players, on paved sidewalks.",
   "facts": [
    [
     "clock",
     "Open street; Domino Park hours not read"
    ],
    [
     "cash",
     "Free"
    ],
    [
     "train",
     "7 min ride from MiamiCentral"
    ],
    [
     "wheel",
     "Paved sidewalks"
    ],
    [
     "ticket",
     "No ticket"
    ]
   ],
   "status": "free",
   "url": "https://ballandchainmiami.com/",
   "urlLabel": "Ball & Chain",
   "read": "read 5:05 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-little-havana-1.webp",
     "alt": "Domino Park corner on Calle Ocho",
     "credit": "Wikimedia Commons",
     "href": "https://commons.wikimedia.org/wiki/File:LittleHavanOct06CalleOchoDominoClub.jpg"
    },
    {
     "src": "../photos/nye/day-little-havana-2.webp",
     "alt": "Calle Ocho sidewalk and park",
     "credit": "Wikimedia Commons",
     "href": "https://commons.wikimedia.org/wiki/File:Little_Havana_Domino_Club_Park_Calle_Ocho.JPG"
    }
   ]
  },
  {
   "id": "paradox",
   "name": "Paradox Museum",
   "line": "Indoor optical illusions in Wynwood, all ages. Scooter access was not found.",
   "facts": [
    [
     "clock",
     "Dec 31 hours not found"
    ],
    [
     "cash",
     "From $26 adult, $21 child"
    ],
    [
     "train",
     "4 min ride from MiamiCentral"
    ],
    [
     "ticket",
     "Dec 31 ticket stock not read"
    ]
   ],
   "status": "unknown",
   "url": "https://www.paradoxmuseummiami.com/",
   "urlLabel": "Paradox Museum",
   "read": "read 5:14 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-paradox-1.webp",
     "alt": "Visitor in spinning illusion tunnel",
     "credit": "Paradox Museum",
     "href": "https://www.paradoxmuseummiami.com/"
    }
   ]
  },
  {
   "id": "nightgarden",
   "name": "NightGarden at Fairchild",
   "line": "Lit garden paths in the evening, all ages. It is 10.7 miles from the train station.",
   "facts": [
    [
     "clock",
     "6 to 11:30 pm on Dec 31"
    ],
    [
     "cash",
     "Price not shown"
    ],
    [
     "train",
     "25 min ride from MiamiCentral"
    ],
    [
     "wheel",
     "Access details not read"
    ],
    [
     "leaf",
     "Outdoors, rain or shine"
    ]
   ],
   "status": "unknown",
   "url": "https://fairchildgarden.org/nightgarden/",
   "urlLabel": "Fairchild Garden",
   "read": "read 5:16 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-nightgarden-1.webp",
     "alt": "Lit garden avenue at night",
     "credit": "Fairchild Garden",
     "href": "https://fairchildgarden.org/nightgarden/"
    },
    {
     "src": "../photos/nye/day-nightgarden-2.webp",
     "alt": "Families under coloured lights",
     "credit": "Fairchild Garden",
     "href": "https://fairchildgarden.org/nightgarden/"
    }
   ]
  },
  {
   "id": "nights-of-lights",
   "name": "Nights of Lights at Fair Expo Center",
   "line": "Holiday lights with a tram ride, so less walking. It is 14.9 miles from the train station.",
   "facts": [
    [
     "clock",
     "6 to 11 pm; Dec 31 is the final night"
    ],
    [
     "cash",
     "Adult price not shown; site says 65+ and kids free"
    ],
    [
     "train",
     "25 min ride from MiamiCentral"
    ],
    [
     "wheel",
     "Tram ride included"
    ],
    [
     "ticket",
     "Dec 31 ticket stock not read"
    ]
   ],
   "status": "unknown",
   "url": "https://nightsoflightsmiami.com/",
   "urlLabel": "Nights of Lights",
   "read": "read 5:14 pm Sun",
   "photos": [
    {
     "src": "../photos/nye/day-nights-of-lights-1.webp",
     "alt": "Giant lit snowman display",
     "credit": "Nights of Lights",
     "href": "https://nightsoflightsmiami.com/"
    },
    {
     "src": "../photos/nye/day-nights-of-lights-2.webp",
     "alt": "JOY sign in lights",
     "credit": "Nights of Lights",
     "href": "https://nightsoflightsmiami.com/"
    }
   ]
  },
  {
   "id": "pamm",
   "name": "Perez Art Museum Miami",
   "line": "Art museum on the bay. Its page lists Thursdays as closed, so it is shut on Dec 31.",
   "facts": [
    [
     "alert",
     "Closed Thursdays, so closed Dec 31"
    ],
    [
     "cash",
     "$18 adult, $14 senior on open days"
    ],
    [
     "train",
     "3 min ride or 18 min walk from MiamiCentral"
    ]
   ],
   "status": "closed",
   "url": "https://www.pamm.org/en/visit/",
   "urlLabel": "Perez Art Museum",
   "read": "read 5:14 pm Sun",
   "photos": []
  },
  {
   "id": "zoo-lights",
   "name": "Zoo Lights at Zoo Miami",
   "line": "Holiday lights at the zoo. The last night is Wed Dec 30, so it is not running on Dec 31.",
   "facts": [
    [
     "alert",
     "Not running on Dec 31"
    ],
    [
     "clock",
     "6:30 to 10 pm on Dec 26 to 30"
    ],
    [
     "pin",
     "Minutes from MiamiCentral not measured"
    ]
   ],
   "status": "closed",
   "url": "https://www.zoomiami.org/zoo-lights",
   "urlLabel": "Zoo Miami",
   "read": "read 5:12 pm Sun",
   "photos": []
  },
  {
   "id": "seaquarium",
   "name": "Miami Seaquarium",
   "line": "Permanently closed since Oct 12 2025, so it is not an option.",
   "facts": [
    [
     "alert",
     "Permanently closed since Oct 12 2025"
    ],
    [
     "pin",
     "Virginia Key"
    ],
    [
     "ticket",
     "No tickets sold"
    ]
   ],
   "status": "closed",
   "url": "https://www.timeout.com/miami/news/this-popular-miami-aquarium-has-officially-closed-after-70-years-of-charm-and-controversy-101525",
   "urlLabel": "Time Out",
   "read": "read 5:22 pm Sun",
   "photos": []
  }
 ]
}
export const HOME_WAYS = {
 "title": "Getting home after midnight, from each place",
 "line": "The Water Taxi stops at 10 pm and nobody is driving, so it comes down to feet, one train and rides. The house is 1611 Seabreeze Blvd.",
 "heads": [
  "On foot",
  "By car",
  "By train",
  "What can go wrong"
 ],
 "rows": [
  {
   "from": "Marina Village, Bahia Mar",
   "sub": "plans A and D",
   "cells": [
    "<b>17 min</b> from the food hall and The Shorely; up to 23 min from the farthest docks",
    "3 min, $8 to $13 on a normal night",
    "none needed",
    "No bridge on the way. No closure notice was found for Seabreeze Blvd"
   ]
  },
  {
   "from": "Wreck Bar, B Ocean",
   "sub": "the mermaid dinner",
   "cells": [
    "<b>12 min</b>",
    "2 min",
    "none needed",
    "No bridge on the way"
   ]
  },
  {
   "from": "Pier Sixty-Six",
   "sub": "hotel restaurants and bars",
   "cells": [
    "<b>9 min</b>, no drawbridge on the way",
    "2 min",
    "none needed",
    "No bridge on the way"
   ]
  },
  {
   "from": "Fort Lauderdale Beach hotels",
   "sub": "Conrad, Atlantic, Kimpton, W",
   "cells": [
    "45 min from the Conrad, 28 min from Las Olas at A1A",
    "6 min, $8 to $13 normally",
    "none",
    "Beach-road traffic at midnight; fares about double going by other cities’ data"
   ]
  },
  {
   "from": "Downtown Countdown",
   "sub": "plan B, SW 2nd St",
   "cells": [
    "Too far: 3.8 mi",
    "<b>9 min</b>, $14 to $22 normally, about double after midnight",
    "none",
    "No published pickup point; SW 2nd St is closed to cars, Broward Blvd is open"
   ]
  },
  {
   "from": "Bayfront Park, Miami",
   "sub": "plan C",
   "cells": [
    "17 to 18 min to the station",
    "UberXL averages $66 on a normal day; New York’s New Year rate would make it about $139, a Miami operator says up to 4 times. A reserved Suburban was quoted at $297 for 3 hours",
    "<b>Brightline 1:00 am</b>, $13.23, then a 9 to 11 min ride. Tri-Rail 1:05 am as backup",
    "It is the only train after 11 pm. Boarding closes 12:55; next train 5:45 am"
   ]
  },
  {
   "from": "Miami Beach",
   "sub": "Ocean Drive, Fontainebleau",
   "cells": [
    "no",
    "UberX averages $63 for 29 mi on a normal night",
    "11 to 15 min drive to the station before causeway crowds",
    "Midnight on the beach makes the 1:00 am train a gamble"
   ]
  }
 ],
 "notes": [
  "<b>The baby’s rides:</b> the train needs no car seat. Uber’s car-seat option is offered in Miami but not in Fort Lauderdale, so any car here needs the family’s own seat.",
  "<b>Friday’s 12:54 pm flight:</b> the airport is 4.6 mi, 15 to 25 minutes. Leaving the house at 10:30 am gives two hours there. Plan C has the five home at about 1:55 am.",
  "<b>Reported last year:</b> a 17-year-old was fatally shot outside Beach Place on the beach strip at about 11:30 pm on Dec 31, 2025, and five adults were shot outside a bar in the downtown countdown district on Dec 28, 2025 (NBC6, CBS Miami, Local 10, WSVN). The city raised its police presence for the night.",
  "<b>Weather for the night:</b> high 75 to 76 with a 30% chance of a shower during the day; 62 overnight with a 20% chance before 1 am; north-east wind 10 to 14 mph (National Weather Service, read Dec 27)."
 ]
}
export const COVERAGE = {
 "searchedLine": "148 New Year’s Eve options, 149 restaurants with a table for ten, and 17 Miami daytime stops, each opened on its own ticket or booking page",
 "searched": [
  "<b>Fort Lauderdale and Broward</b>: 96 options. The city’s Downtown Countdown page, Eventbrite, Tixr, DICE and venue ticket pages for parties, FareHarbor calendars for six cruise operators, hotel New Year pages, and the first page of OpenTable results for tables of ten at 5 to 6:30 pm.",
  "<b>Miami and Miami Beach</b>: 48 options and 17 daytime stops. The Countdown Miami and Bayfront Park pages, City of Miami Beach, 10 Eventbrite, 5 DICE and 2 Universe ticket pages, Fever and Superblue calendars, OpenTable for ten early and five late, restaurant menus for vegetarian mains.",
  "<b>Getting there and back</b>: Brightline’s booking pages for every train on Dec 31 (read by a researcher) and the 1:00 am on Jan 1 (read by a researcher and read again at 5:50 pm), Tri-Rail, the county’s Metromover notice, Water Taxi hours, Uber’s route averages, two car services with online quotes for the date.",
  "<b>What people say</b>: 30 findings from local news, Tripadvisor forums and Reddit threads as shown in Google’s index.",
  "<b>Read a second time, with times</b>: the city page (5:50 pm), Brightline 1:00 am for five (5:50 pm), the New Year’s Eve yacht calendar (5:47 pm).",
  "<b>Second round, 6:29 to 7 pm</b>: every option that had no dated read was opened again on the seller’s own ticket or booking page. OpenTable, which had started refusing pages, loaded again: eight options were read there, plus all 149 restaurants it lists with a table for ten at about 5:30 pm (three result pages)."
 ],
 "notLine": "no restaurant or venue was phoned; the gaps are listed here",
 "not": [
  "Reddit pages themselves: the browser extension refuses that site, so only the snippets Google shows were read.",
  "Whether Fort Lauderdale will have fireworks at midnight: the city lists the anchor drop only. Two boat operators, the Conrad and the Four Seasons advertise fireworks, and NBC6 reported a beach show last year.",
  "Official ride pickup points and a 2026 road-closure map for downtown Miami: none was found.",
  "Live New Year’s Eve fares in the Uber and Lyft apps: they need a signed-in phone. The fares here are normal-night averages and other cities’ surge data.",
  "6 options have no online answer for Dec 31 because they take bookings by phone or by request only. Each says so in its status, with the number. Nobody was phoned.",
  "Two events the readers came across were not opened: a masquerade party at Pier 6 Rooftop in Pompano Beach, and whether a party of ten can sit together at Garni, where OpenTable takes at most a table of five online.",
  "Late tables for five were read at the eight OpenTable restaurants named in the cards, not across every restaurant.",
  "Menus at the 149 restaurants in the dinner-for-ten table: only the cuisine is shown."
 ]
}
export const TABLES = {
 "title": "A table for all ten, late afternoon on Dec 31",
 "line": "Every restaurant OpenTable lists with a table for ten on Thu Dec 31 within about two and a half hours of 5:30 pm: 149 places, nearest the house first, with the times it offered. Read between 6:37 and 6:42 pm on Sun Dec 27. Miles are straight lines from the house. Menus were not opened for these, so the cuisine is the only clue for the vegetarians.",
 "near": 3,
 "rows": [
  {
   "name": "Saltbreeze",
   "cuisine": "Latin American",
   "area": "Harbor Beach",
   "mi": 0.3,
   "times": "4:15 pm",
   "special": "",
   "rating": "4.7 (3)",
   "url": "https://www.opentable.com/r/saltbreeze-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Sotogrande",
   "cuisine": "Mediterranean",
   "area": "Harbor Beach",
   "mi": 0.3,
   "times": "2:45 pm",
   "special": "",
   "rating": "4.7 (430)",
   "url": "https://www.opentable.com/r/sotogrande-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "The Wreck Bar",
   "cuisine": "Seafood",
   "area": "Las Olas Isles",
   "mi": 0.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.1 (5)",
   "url": "https://www.opentable.com/r/the-wreck-bar-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Reef 76 Kitchen & Bar",
   "cuisine": "Caribbean",
   "area": "Harbordale",
   "mi": 0.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (28)",
   "url": "https://www.opentable.com/r/reef-76-kitchen-and-bar-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Boatyard",
   "cuisine": "Seafood",
   "area": "Harbordale",
   "mi": 1.0,
   "times": "3:15 pm",
   "special": "",
   "rating": "4.6 (7,476)",
   "url": "https://www.opentable.com/boatyard?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Riviera",
   "cuisine": "American",
   "area": "Central Beach",
   "mi": 1.0,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "Disco Inferno: New Year's Eve at Riviera",
   "rating": "3.3 (3)",
   "url": "https://www.opentable.com/restaurant/profile/1548754?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Beach House Las Olas",
   "cuisine": "Seafood",
   "area": "Central Beach",
   "mi": 1.2,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (69)",
   "url": "https://www.opentable.com/r/beach-house-las-olas-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Chima Steakhouse - Fort Lauderdale",
   "cuisine": "Steakhouse",
   "area": "Las Olas Isles",
   "mi": 1.2,
   "times": "4:00 pm",
   "special": "",
   "rating": "4.7 (6,365)",
   "url": "https://www.opentable.com/chima-brazilian-steakhouse-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Cafe Ibiza",
   "cuisine": "Mediterranean",
   "area": "Central Beach",
   "mi": 1.3,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.9 (307)",
   "url": "https://www.opentable.com/r/cafe-ibiza-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Lulu's Bait Shack",
   "cuisine": "Grill",
   "area": "Central Beach",
   "mi": 1.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.1 (30)",
   "url": "https://www.opentable.com/r/lulus-bait-shack-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Señor Frog's Fort Lauderdale",
   "cuisine": "Mexican",
   "area": "Central Beach",
   "mi": 1.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.9 (73)",
   "url": "https://www.opentable.com/r/senor-frogs-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Bistro Mezzaluna",
   "cuisine": "Italian",
   "area": "Harbordale",
   "mi": 1.5,
   "times": "4:30 pm",
   "special": "",
   "rating": "4.8 (1,951)",
   "url": "https://www.opentable.com/bistro-mezzaluna?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Burlock Coast",
   "cuisine": "Farm-to-table",
   "area": "Central Beach",
   "mi": 1.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "New Year's Eve 2026/7",
   "rating": "4.3 (1,780)",
   "url": "https://www.opentable.com/burlock-coast?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Casablanca Café",
   "cuisine": "American",
   "area": "Central Beach",
   "mi": 1.6,
   "times": "3:00 pm",
   "special": "",
   "rating": "4.6 (62)",
   "url": "https://www.opentable.com/r/casablanca-cafe-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "KUBO Asian fusion and bar",
   "cuisine": "Asian",
   "area": "Harbordale",
   "mi": 1.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.6 (19)",
   "url": "https://www.opentable.com/r/kubo-asian-fusion-and-bar-southeast-17th-street-fort-lauderdale-fl-usa-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Lona Cocina Tequileria",
   "cuisine": "Mexican",
   "area": "Central Beach",
   "mi": 1.7,
   "times": "5:30, 5:45 pm",
   "special": "New Year's Eve at Lona",
   "rating": "3.8 (3,493)",
   "url": "https://www.opentable.com/r/lona-cocina-tequileria-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Casa Playa - Fort Lauderdale",
   "cuisine": "Latin American",
   "area": "Central Beach",
   "mi": 1.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "2026 NYE Sunset Dinner",
   "rating": "4.7 (147)",
   "url": "https://www.opentable.com/r/casa-playa-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Earls Kitchen + Bar - Las Olas - Fort Lauderdale",
   "cuisine": "American",
   "area": "Colee Hammock",
   "mi": 1.8,
   "times": "4:45 pm",
   "special": "",
   "rating": "4.7 (1,305)",
   "url": "https://www.opentable.com/r/earls-kitchen-and-bar-las-olas-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "El Camino Mexican Soul Food - Mezcal & Tequila Bar - Fort Lauderdale",
   "cuisine": "Mexican",
   "area": "Colee Hammock",
   "mi": 1.9,
   "times": "5:00 pm",
   "special": "",
   "rating": "5 (929)",
   "url": "https://www.opentable.com/r/el-camino-mexican-soul-food-mezcal-and-tequila-bar-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Naia",
   "cuisine": "Mediterranean",
   "area": "Colee Hammock",
   "mi": 1.9,
   "times": "4:30 pm",
   "special": "New Years Eve",
   "rating": "4.5 (168)",
   "url": "https://www.opentable.com/r/naia-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "S3 Restaurant",
   "cuisine": "Contemporary American",
   "area": "Central Beach",
   "mi": 1.9,
   "times": "3:15 pm",
   "special": "",
   "rating": "4.8 (5,110)",
   "url": "https://www.opentable.com/s3-restaurant?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Sixty Vines - Las Olas",
   "cuisine": "American",
   "area": "Colee Hammock",
   "mi": 1.9,
   "times": "5:00 pm",
   "special": "New Year's Special",
   "rating": "4.6 (574)",
   "url": "https://www.opentable.com/r/sixty-vines-las-olas-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Tommy Bahama Marlin Bar - Fort Lauderdale",
   "cuisine": "American",
   "area": "Colee Hammock",
   "mi": 2.0,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.2 (21)",
   "url": "https://www.opentable.com/r/tommy-bahama-marlin-bar-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Vitolo",
   "cuisine": "Italian",
   "area": "Central Beach",
   "mi": 2.0,
   "times": "2:45 pm",
   "special": "",
   "rating": "4.7 (1,567)",
   "url": "https://www.opentable.com/r/vitolo-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Del Frisco’s Grille - Fort Lauderdale",
   "cuisine": "Steakhouse",
   "area": "Downtown",
   "mi": 2.1,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (2,331)",
   "url": "https://www.opentable.com/r/del-friscos-grille-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "IT! ITALY",
   "cuisine": "Italian",
   "area": "Downtown",
   "mi": 2.1,
   "times": "4:00, 5:30, 7:00 pm",
   "special": "",
   "rating": "4.1 (623)",
   "url": "https://www.opentable.com/r/it-italy-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Tap 42 - Fort Lauderdale",
   "cuisine": "Gastro Pub",
   "area": "Poinciana Park",
   "mi": 2.1,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (496)",
   "url": "https://www.opentable.com/r/tap-42-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Timpano Las Olas",
   "cuisine": "Italian",
   "area": "Downtown",
   "mi": 2.1,
   "times": "3:45 pm",
   "special": "",
   "rating": "4.6 (3,758)",
   "url": "https://www.opentable.com/r/timpano-las-olas-fort-launderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Wild Thyme Oceanside Eatery",
   "cuisine": "American",
   "area": "Central Beach",
   "mi": 2.1,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "New Year's Eve Early Seating",
   "rating": "4.4 (1,752)",
   "url": "https://www.opentable.com/r/wild-thyme-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "E41 Las Olas / Embarcadero 41",
   "cuisine": "Peruvian",
   "area": "Downtown",
   "mi": 2.2,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (124)",
   "url": "https://www.opentable.com/r/embarcadero-41-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Fleming's Steakhouse - Fort Lauderdale",
   "cuisine": "Steakhouse",
   "area": "Downtown",
   "mi": 2.2,
   "times": "4:30 pm",
   "special": "",
   "rating": "4.8 (691)",
   "url": "https://www.opentable.com/r/flemings-steakhouse-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Morton's The Steakhouse - Ft. Lauderdale",
   "cuisine": "Steakhouse",
   "area": "Downtown",
   "mi": 2.2,
   "times": "4:00 pm",
   "special": "",
   "rating": "4.5 (2,690)",
   "url": "https://www.opentable.com/r/mortons-the-steakhouse-ft-lauderdale-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "O Lounge",
   "cuisine": "Bar / Lounge / Bottle Service",
   "area": "Downtown",
   "mi": 2.2,
   "times": "8:00 pm",
   "special": "NYE AT THE O-LOUNGE | Table reservations INDOOR",
   "rating": "4.1 (18)",
   "url": "https://www.opentable.com/r/o-lounge-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Worthwyld",
   "cuisine": "Contemporary American",
   "area": "Downtown",
   "mi": 2.2,
   "times": "3:00 pm",
   "special": "",
   "rating": "5 (1)",
   "url": "https://www.opentable.com/r/worthwyld-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "YOLO Restaurant",
   "cuisine": "Contemporary American",
   "area": "Downtown",
   "mi": 2.2,
   "times": "4:30 pm",
   "special": "",
   "rating": "4.7 (6,475)",
   "url": "https://www.opentable.com/r/yolo-restaurant?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Eddie V's - Fort Lauderdale",
   "cuisine": "Seafood",
   "area": "Downtown",
   "mi": 2.3,
   "times": "4:15 pm",
   "special": "",
   "rating": "4.9 (3,920)",
   "url": "https://www.opentable.com/r/eddie-vs-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Fogo de Chão - Fort Lauderdale",
   "cuisine": "Steakhouse",
   "area": "Downtown",
   "mi": 2.3,
   "times": "5:15, 5:30 pm",
   "special": "",
   "rating": "4.3 (1,528)",
   "url": "https://www.opentable.com/r/fogo-de-chao-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "El Taquito Grill- Ft. Lauderdale",
   "cuisine": "Mexican",
   "area": "Central Beach",
   "mi": 2.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.3 (9)",
   "url": "https://www.opentable.com/r/el-taquito-grill-ft-lauderdale-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Michelle's on the beach - Fort Lauderdale",
   "cuisine": "Seafood",
   "area": "Central Beach",
   "mi": 2.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "5 (4)",
   "url": "https://www.opentable.com/restaurant/profile/1571914?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Santorini by Georgios - Fort Lauderdale",
   "cuisine": "Greek",
   "area": "Downtown",
   "mi": 2.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "Sunset NYE Dinner on the River",
   "rating": "4.4 (510)",
   "url": "https://www.opentable.com/r/santorini-by-georgios-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "The Capital Grille - Ft. Lauderdale",
   "cuisine": "Steakhouse",
   "area": "Coral Ridge",
   "mi": 2.4,
   "times": "3:30 pm",
   "special": "",
   "rating": "4.8 (5,550)",
   "url": "https://www.opentable.com/the-capital-grille-ft-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Wood & Waata",
   "cuisine": "Caribbean",
   "area": "Central Beach",
   "mi": 2.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "2.9 (7)",
   "url": "https://www.opentable.com/r/wood-and-waata-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "IL Mulino",
   "cuisine": "Italian",
   "area": "Victoria Park",
   "mi": 2.5,
   "times": "3:45 pm",
   "special": "",
   "rating": "4.8 (1,773)",
   "url": "https://www.opentable.com/r/il-mulino-fort-lauderdale-2?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Lasso Gaucho Brazilian Steakhouse",
   "cuisine": "Brazilian Steakhouse",
   "area": "Coral Ridge",
   "mi": 2.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "5 (610)",
   "url": "https://www.opentable.com/r/lasso-gaucho-brazilian-steakhouse-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Steelpan - Sonesta Fort Lauderdale",
   "cuisine": "Caribbean",
   "area": "Central Beach",
   "mi": 2.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.2 (140)",
   "url": "https://www.opentable.com/r/steelpan-sonesta-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "El Tiesto Cafe Fort Lauderdale",
   "cuisine": "Contemporary Latin",
   "area": "Sailboat Bend",
   "mi": 2.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.3 (85)",
   "url": "https://www.opentable.com/r/el-tiesto-cafe-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Jay's",
   "cuisine": "Steakhouse",
   "area": "Flagler Village",
   "mi": 2.6,
   "times": "5:30, 5:45 pm",
   "special": "NYE Early Dinner · Parlor Room",
   "rating": "3.8 (585)",
   "url": "https://www.opentable.com/r/jays-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "North Italia - Fort Lauderdale",
   "cuisine": "Italian",
   "area": "Victoria Park",
   "mi": 2.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "Head North for the New Year",
   "rating": "4.5 (419)",
   "url": "https://www.opentable.com/r/north-italia-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "The House on the River",
   "cuisine": "American",
   "area": "Sailboat Bend",
   "mi": 2.6,
   "times": "5:15, 5:45 pm",
   "special": "New Years Eve Sunset Dinner",
   "rating": "4.7 (1,670)",
   "url": "https://www.opentable.com/r/the-house-on-the-river-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Cafe Vico Ristorante",
   "cuisine": "Italian",
   "area": "Lake Ridge",
   "mi": 2.7,
   "times": "5:00 pm",
   "special": "",
   "rating": "4.7 (3,160)",
   "url": "https://www.opentable.com/cafe-vico-ristorante?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Cucina Moderna - Fort Lauderdale",
   "cuisine": "Italian",
   "area": "Lauderdale Manors",
   "mi": 2.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (69)",
   "url": "https://www.opentable.com/r/cucina-moderna-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "J. Mark's Restaurant - Fort Lauderdale",
   "cuisine": "Contemporary American",
   "area": "Lake Ridge",
   "mi": 2.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4 (18)",
   "url": "https://www.opentable.com/r/j-marks-restaurant-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "YOT Bar & Kitchen",
   "cuisine": "American",
   "area": "River Oaks",
   "mi": 3.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (1,528)",
   "url": "https://www.opentable.com/r/yot-bar-and-kitchen-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Rendezvous",
   "cuisine": "Seafood",
   "area": "River Oaks",
   "mi": 3.9,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.6 (452)",
   "url": "https://www.opentable.com/r/rendezvous-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Ruth's Chris Steak House - Ft. Lauderdale",
   "cuisine": "Steakhouse",
   "area": "Coral Ridge",
   "mi": 3.9,
   "times": "4:00 pm",
   "special": "",
   "rating": "4.7 (2,776)",
   "url": "https://www.opentable.com/r/ruths-chris-steak-house-ft-lauderdale-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Cooper's Hawk Winery & Restaurant - Dania Beach, FL",
   "cuisine": "American",
   "area": "Dania Beach",
   "mi": 4.6,
   "times": "4:00 pm",
   "special": "",
   "rating": "4.6 (4,326)",
   "url": "https://www.opentable.com/r/coopers-hawk-winery-and-restaurant-dania-beach-fl-dania-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Firebirds Wood Fired Grill - Dania Beach",
   "cuisine": "American",
   "area": "Dania Beach",
   "mi": 4.6,
   "times": "5:15 pm",
   "special": "",
   "rating": "4.4 (2,079)",
   "url": "https://www.opentable.com/r/firebirds-wood-fired-grill-dania-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Patrizia's - Fort Lauderdale",
   "cuisine": "Italian",
   "area": "Galt Mile",
   "mi": 4.6,
   "times": "4:30 pm",
   "special": "",
   "rating": "4.6 (823)",
   "url": "https://www.opentable.com/r/patrizias-fort-lauderdale-1?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Rodizio Grill Brazilian Steakhouse Fort Lauderdale",
   "cuisine": "Brazilian Steakhouse",
   "area": "Dania Beach",
   "mi": 4.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "New Year's Eve Rodizio Grill Fort Lauderdale.",
   "rating": "4.4 (124)",
   "url": "https://www.opentable.com/r/rodizio-grill-brazilian-steakhouse-fort-lauderdale-dania-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Tommy Bahama Marlin Bar - Dania Beach",
   "cuisine": "American",
   "area": "Dania Beach",
   "mi": 4.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (6)",
   "url": "https://www.opentable.com/r/tommy-bahama-marlin-bar-dania-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Funky Buddha Brewery",
   "cuisine": "Brewery",
   "area": "Oakland Park",
   "mi": 5.2,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.3 (145)",
   "url": "https://www.opentable.com/r/funky-buddha-brewery-oakland-park?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Eatapas",
   "cuisine": "Tapas / Small Plates",
   "area": "Oakland Park",
   "mi": 5.3,
   "times": "4:00, 6:00 pm",
   "special": "",
   "rating": "4.6 (1,439)",
   "url": "https://www.opentable.com/r/eatapas-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Dave & Buster's - Hollywood",
   "cuisine": "American",
   "area": "Hollywood",
   "mi": 5.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.6 (165)",
   "url": "https://www.opentable.com/r/dave-and-busters-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Señor Frog's Hollywood Beach",
   "cuisine": "Mexican",
   "area": "Hollywood",
   "mi": 5.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.9 (21)",
   "url": "https://www.opentable.com/r/senor-frogs-hollywood-beach-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "5 o'Clock Somewhere Bar and Grill",
   "cuisine": "American",
   "area": "Hollywood",
   "mi": 5.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (11)",
   "url": "https://www.opentable.com/r/5-oclock-somewhere-bar-and-grill-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Margaritaville Restaurant",
   "cuisine": "American",
   "area": "Hollywood",
   "mi": 5.8,
   "times": "3:00 pm",
   "special": "",
   "rating": "4.1 (61)",
   "url": "https://www.opentable.com/r/margaritaville-restaurant-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Federal Spa & Restaurant",
   "cuisine": "Mediterranean",
   "area": "Hollywood",
   "mi": 5.9,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "5 (43)",
   "url": "https://www.opentable.com/r/sr-federal-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "American Tapas Bar",
   "cuisine": "American",
   "area": "Lauderdale by the Sea",
   "mi": 6.0,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (449)",
   "url": "https://www.opentable.com/r/american-tapas-bar-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Benihana - Fort Lauderdale, FL",
   "cuisine": "Japanese",
   "area": "Lauderdale by the Sea",
   "mi": 6.0,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.2 (3,687)",
   "url": "https://www.opentable.com/benihana-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "NapulEATan Food - Italian Pizza Fort Lauderdale",
   "cuisine": "Italian",
   "area": "Landings",
   "mi": 6.0,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "",
   "url": "https://www.opentable.com/r/napuleatan-food-italian-pizza-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Kan’s Thai Kitchen",
   "cuisine": "Thai",
   "area": "Lauderdale by the Sea",
   "mi": 6.1,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.9 (62)",
   "url": "https://www.opentable.com/r/kans-thai-kitchen-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Taco Beach Shack",
   "cuisine": "Mexican",
   "area": "Hollywood",
   "mi": 6.1,
   "times": "5:15, 5:30, 6:00 pm",
   "special": "",
   "rating": "4 (65)",
   "url": "https://www.opentable.com/r/taco-beach-shack-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Elvis Italian Grille",
   "cuisine": "Italian",
   "area": "Dania Beach",
   "mi": 6.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.6 (115)",
   "url": "https://www.opentable.com/r/elvis-italian-grille-dania-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "C.L.A.S.S. Soiree Steakhouse",
   "cuisine": "Steakhouse",
   "area": "Hollywood",
   "mi": 6.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.9 (444)",
   "url": "https://www.opentable.com/r/class-soiree-steakhouse-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "THE GOODFELLAS",
   "cuisine": "Italian",
   "area": "Hollywood",
   "mi": 6.6,
   "times": "4:00, 8:30 pm",
   "special": "",
   "rating": "4.6 (16)",
   "url": "https://www.opentable.com/r/the-goodfellas-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Beka",
   "cuisine": "Georgian",
   "area": "Hollywood",
   "mi": 6.7,
   "times": "4:30 pm",
   "special": "",
   "rating": "4.7 (16)",
   "url": "https://www.opentable.com/r/beka-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Krakatoa Indonesian Cuisine",
   "cuisine": "Indonesian",
   "area": "Hollywood",
   "mi": 6.7,
   "times": "6:00 pm",
   "special": "",
   "rating": "4.8 (538)",
   "url": "https://www.opentable.com/r/krakatoa-indonesian-cuisine-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Thanks to Harrison",
   "cuisine": "European",
   "area": "Hollywood",
   "mi": 6.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (75)",
   "url": "https://www.opentable.com/r/thanks-to-harrison-miami?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Red Lobster - Fort Lauderdale",
   "cuisine": "Seafood",
   "area": "Imperial Point",
   "mi": 6.9,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.8 (29)",
   "url": "https://www.opentable.com/r/red-lobster-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Mario's Catalina Restaurant",
   "cuisine": "Cuban",
   "area": "Coral Ridge",
   "mi": 7.1,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.6 (97)",
   "url": "https://www.opentable.com/r/marios-catalina-restaurant-fort-lauderdale-2?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Hard Rock Cafe - Hollywood FL",
   "cuisine": "American",
   "area": "Hollywood",
   "mi": 7.3,
   "times": "2:45 pm",
   "special": "",
   "rating": "4.4 (765)",
   "url": "https://www.opentable.com/hard-rock-cafe-hollywood?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Brewfish Bar & Grill",
   "cuisine": "American",
   "area": "Pompano Beach",
   "mi": 7.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.1 (7)",
   "url": "https://www.opentable.com/r/brewfish-bar-and-grill-pompano-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "RGS Steakhouse",
   "cuisine": "Steakhouse",
   "area": "Pompano Beach",
   "mi": 7.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4 (186)",
   "url": "https://www.opentable.com/r/rgs-steakhouse-pompano-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "7 Spices Mediterranean Restaurant & Cafe",
   "cuisine": "Mediterranean",
   "area": "Hallandale Beach",
   "mi": 7.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.9 (118)",
   "url": "https://www.opentable.com/r/7-spices-mediterranean-restaurant-and-cafe-hallandale-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Gioia Italy - Italian Restaurant",
   "cuisine": "Italian",
   "area": "Hallandale Beach",
   "mi": 7.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (53)",
   "url": "https://www.opentable.com/r/gioia-italy-italian-restaurant-hallandale-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "The Wagyu House by Meat N' Bone",
   "cuisine": "Steakhouse",
   "area": "Hallandale Beach",
   "mi": 7.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (43)",
   "url": "https://www.opentable.com/r/the-wagyu-house-by-meat-n-bone-hallandale-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "ETARU Hallandale",
   "cuisine": "Japanese",
   "area": "Hallandale Beach",
   "mi": 8.0,
   "times": "5:00, 5:30, 6:00 pm",
   "special": "",
   "rating": "4.9 (644)",
   "url": "https://www.opentable.com/r/etaru-hallandale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Patrizia's Waterfront",
   "cuisine": "Italian",
   "area": "Hallandale Beach",
   "mi": 8.5,
   "times": "4:30 pm",
   "special": "",
   "rating": "4.6 (136)",
   "url": "https://www.opentable.com/r/patrizias-waterfront-hallandale-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Alma - Kosher Chef Steakhouse, Bar and Events",
   "cuisine": "Kosher",
   "area": "Hallandale Beach",
   "mi": 8.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.3 (204)",
   "url": "https://www.opentable.com/r/alma-kosher-chef-steakhouse-bar-and-events-hallandale-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Tap 42 - Davie",
   "cuisine": "American",
   "area": "Davie",
   "mi": 8.7,
   "times": "5:15, 5:45 pm",
   "special": "",
   "rating": "4.7 (715)",
   "url": "https://www.opentable.com/r/tap-42-davie?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Tierra",
   "cuisine": "Mexican",
   "area": "Davie",
   "mi": 8.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "New Years Eve Afternoon",
   "rating": "4.5 (83)",
   "url": "https://www.opentable.com/r/tierra-davie?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Otoro Sushi + Asian Kitchen",
   "cuisine": "Sushi",
   "area": "Plantation",
   "mi": 8.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (124)",
   "url": "https://www.opentable.com/r/otoro-sushi-and-asian-kitchen-plantation?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Red Lobster - Plantation",
   "cuisine": "Seafood",
   "area": "Plantation",
   "mi": 8.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.5 (35)",
   "url": "https://www.opentable.com/r/red-lobster-plantation?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Sticky Rice",
   "cuisine": "Asian",
   "area": "Plantation",
   "mi": 8.8,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "",
   "url": "https://www.opentable.com/r/sticky-rice-plantation?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Ten Palms Restaurant",
   "cuisine": "American",
   "area": "Hallandale Beach",
   "mi": 8.8,
   "times": "3:00 pm",
   "special": "",
   "rating": "4.5 (1,018)",
   "url": "https://www.opentable.com/r/ten-palms-restaurant-hallandle-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Brio Italian Grille - Plantation - Broward Mall",
   "cuisine": "Italian",
   "area": "Plantation",
   "mi": 8.9,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4 (1,873)",
   "url": "https://www.opentable.com/r/brio-italian-grille-plantation-broward-mall-plantation?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Texas de Brazil - Hallandale",
   "cuisine": "Steakhouse",
   "area": "Hallandale Beach",
   "mi": 8.9,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "New Year’s Eve & New Year’s Day",
   "rating": "4.4 (2,268)",
   "url": "https://www.opentable.com/texas-de-brazil-hallandale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Aromas Del Peru - Pompano Beach",
   "cuisine": "Peruvian",
   "area": "Pompano Beach",
   "mi": 9.0,
   "times": "5:15 pm",
   "special": "",
   "rating": "4.9 (349)",
   "url": "https://www.opentable.com/r/aromas-del-peru-pompano-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Buca di Beppo - Davie FL",
   "cuisine": "Italian",
   "area": "Davie",
   "mi": 9.0,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.3 (744)",
   "url": "https://www.opentable.com/r/buca-di-beppo-davie?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "La Vie Mediterranean Restaurant",
   "cuisine": "Mediterranean",
   "area": "Pompano Beach",
   "mi": 9.2,
   "times": "4:15 pm",
   "special": "",
   "rating": "4.6 (1,858)",
   "url": "https://www.opentable.com/r/la-vie-mediterranean-restaurant-pompano-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "RA Steak & Sushi - Plantation, FL",
   "cuisine": "Japanese",
   "area": "Plantation",
   "mi": 9.3,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (234)",
   "url": "https://www.opentable.com/r/ra-steak-and-sushi-plantation-fl-plantation?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Taste Lounge & Grill",
   "cuisine": "American",
   "area": "Plantation",
   "mi": 9.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.8 (161)",
   "url": "https://www.opentable.com/r/taste-plantation?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Japan Inn Plantation",
   "cuisine": "Japanese",
   "area": "Plantation",
   "mi": 9.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (118)",
   "url": "https://www.opentable.com/r/japan-inn-plantation?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Capriccio Ristorante - Pembroke Pines",
   "cuisine": "Italian",
   "area": "Pembroke Pines",
   "mi": 10.0,
   "times": "4:30 pm",
   "special": "",
   "rating": "4.8 (3,187)",
   "url": "https://www.opentable.com/capriccio-ristorante-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Seaside Grill",
   "cuisine": "Seafood",
   "area": "Pompano Beach",
   "mi": 10.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.3 (1,566)",
   "url": "https://www.opentable.com/seaside-grill?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Red Lobster - Pembroke Pines",
   "cuisine": "Seafood",
   "area": "Pembroke Pines",
   "mi": 10.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.2 (24)",
   "url": "https://www.opentable.com/r/red-lobster-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "J. Mark's Restaurant-Pompano",
   "cuisine": "Steakhouse",
   "area": "Pompano Beach",
   "mi": 10.8,
   "times": "3:30 pm",
   "special": "",
   "rating": "4.4 (9)",
   "url": "https://www.opentable.com/r/j-marks-restaurant-pompano-pompano-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Pepe's Cantina - Pompano Beach",
   "cuisine": "Mexican",
   "area": "Lighthouse Point",
   "mi": 11.0,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.9 (4)",
   "url": "https://www.opentable.com/r/pepes-cantina-pompano-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Palace Indian Restaurant",
   "cuisine": "Indian",
   "area": "Davie",
   "mi": 11.9,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.8 (2)",
   "url": "https://www.opentable.com/r/palace-indian-restaurant-davie?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Cooper's Hawk Winery & Restaurant - Pembroke Pines, FL",
   "cuisine": "American",
   "area": "Pembroke Pines",
   "mi": 12.6,
   "times": "5:00 pm",
   "special": "",
   "rating": "4.7 (6,412)",
   "url": "https://www.opentable.com/r/coopers-hawk-winery-and-restaurant-pembroke-pines-fl-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Sosta Ristorante",
   "cuisine": "Italian",
   "area": "Pembroke Pines",
   "mi": 13.0,
   "times": "3:45 pm",
   "special": "",
   "rating": "4.1 (13)",
   "url": "https://www.opentable.com/r/sosta-ristorante-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "The Knife - Coral Springs",
   "cuisine": "Argentinean",
   "area": "Coral Springs",
   "mi": 13.0,
   "times": "3:30, 6:30 pm",
   "special": "",
   "rating": "4.1 (73)",
   "url": "https://www.opentable.com/r/the-knife-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Melting Pot - Cooper City",
   "cuisine": "Fondue",
   "area": "Cooper City",
   "mi": 13.1,
   "times": "7:45 pm",
   "special": "New Years Big Ultimate Set Menu $70 per preson",
   "rating": "4.7 (961)",
   "url": "https://www.opentable.com/r/melting-pot-cooper-city?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Picanha Brazil Steakhouse",
   "cuisine": "Brazilian Steakhouse",
   "area": "Margate",
   "mi": 13.1,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (6)",
   "url": "https://www.opentable.com/r/picanha-brazil-steakhouse-margate?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Seasons 52 - Sawgrass",
   "cuisine": "American",
   "area": "Sunrise",
   "mi": 13.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.8 (2,586)",
   "url": "https://www.opentable.com/r/seasons-52-sawgrass-sunrise?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Cooper's Hawk Winery & Restaurant - Coconut Creek, FL",
   "cuisine": "American",
   "area": "Coconut Creek",
   "mi": 13.5,
   "times": "4:45 pm",
   "special": "",
   "rating": "4.7 (9,042)",
   "url": "https://www.opentable.com/r/coopers-hawk-winery-and-restaurant-coconut-creek-fl-coconut-creek?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "BJ's Restaurant & Brewhouse - Coral Springs",
   "cuisine": "American",
   "area": "Coral Springs",
   "mi": 13.6,
   "times": "5:00, 5:30, 6:00 pm",
   "special": "",
   "rating": "4.4 (276)",
   "url": "https://www.opentable.com/r/bjs-restaurant-and-brewhouse-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Benihana - Coral Springs, FL",
   "cuisine": "Japanese",
   "area": "Coral Springs",
   "mi": 13.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (2,366)",
   "url": "https://www.opentable.com/benihana-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Rainforest Cafe - Sawgrass Mills (Ft. Lauderdale)",
   "cuisine": "American",
   "area": "Sunrise",
   "mi": 13.6,
   "times": "5:15 pm",
   "special": "",
   "rating": "4 (573)",
   "url": "https://www.opentable.com/r/rainforest-cafe-sawgrass-mills-fort-lauderdale-sunrise?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Texas de Brazil - Sawgrass",
   "cuisine": "Steakhouse",
   "area": "Sunrise",
   "mi": 13.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "New Year’s Eve & New Year’s Day",
   "rating": "4.5 (2,137)",
   "url": "https://www.opentable.com/r/texas-de-brazil-sawgrass-sunrise?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "E41 - Embarcadero 41 Sunrise",
   "cuisine": "Peruvian",
   "area": "Sunrise",
   "mi": 13.8,
   "times": "3:30 pm",
   "special": "",
   "rating": "4.5 (9)",
   "url": "https://www.opentable.com/r/embarcadero-41-sunrise?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "BJ's Restaurant & Brewhouse - Pembroke Pines",
   "cuisine": "American",
   "area": "Pembroke Pines",
   "mi": 14.0,
   "times": "5:00, 5:30, 6:00 pm",
   "special": "",
   "rating": "4.6 (159)",
   "url": "https://www.opentable.com/r/bjs-restaurant-and-brewhouse-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Luigi di Roma",
   "cuisine": "Italian",
   "area": "Deerfield Beach",
   "mi": 14.2,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.8 (2,605)",
   "url": "https://www.opentable.com/r/luigi-di-roma-deerfield-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Cucina Moderna Miramar",
   "cuisine": "Italian",
   "area": "Miramar",
   "mi": 14.3,
   "times": "5:15, 5:30 pm",
   "special": "",
   "rating": "4.6 (173)",
   "url": "https://www.opentable.com/r/cucina-moderna-miramar?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Veranda Kitchen and Bar",
   "cuisine": "Vietnamese",
   "area": "Coral Springs",
   "mi": 14.3,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (48)",
   "url": "https://www.opentable.com/r/veranda-kitchen-and-bar-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "E41 Embarcadero 41 - Coral Springs",
   "cuisine": "Peruvian",
   "area": "Coral Springs",
   "mi": 14.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "",
   "url": "https://www.opentable.com/r/e41-embarcadero-41-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Tap 42 -Coral Springs",
   "cuisine": "American",
   "area": "Coral Springs",
   "mi": 14.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (530)",
   "url": "https://www.opentable.com/r/tap-42-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Adega Gaucha Deerfield Beach",
   "cuisine": "Brazilian Steakhouse",
   "area": "Deerfield Beach",
   "mi": 14.7,
   "times": "5:00 pm",
   "special": "New Year's Eve & New Year's Day at Adega Gaucha",
   "rating": "4.8 (417)",
   "url": "https://www.opentable.com/r/adega-gaucha-deerfield-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Patrizia's - Deerfield Beach",
   "cuisine": "Italian",
   "area": "Deerfield Beach",
   "mi": 14.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (629)",
   "url": "https://www.opentable.com/r/patrizias-deerfield-beach?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "The Cook and The Cork",
   "cuisine": "Contemporary American",
   "area": "Coral Springs",
   "mi": 14.9,
   "times": "8:00 pm",
   "special": "New Year's Eve Five Course Celebration",
   "rating": "4.9 (1,292)",
   "url": "https://www.opentable.com/r/the-cook-and-the-cork-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Eddie & Vinny's Coastal Italian - Coral Springs",
   "cuisine": "Italian",
   "area": "Coral Springs",
   "mi": 15.1,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.8 (601)",
   "url": "https://www.opentable.com/r/eddie-and-vinnys-coastal-italian-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Melting Pot - Coral Springs",
   "cuisine": "Fondue",
   "area": "Coral Springs",
   "mi": 15.1,
   "times": "5:15, 6:45 pm",
   "special": "",
   "rating": "4.6 (801)",
   "url": "https://www.opentable.com/r/melting-pot-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Firebirds Wood Fired Grill - Pembroke Pines",
   "cuisine": "American",
   "area": "Pembroke Pines",
   "mi": 15.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (1,764)",
   "url": "https://www.opentable.com/r/firebirds-wood-fired-grill-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "RA Steak & Sushi - Pembroke Pines, FL",
   "cuisine": "Japanese",
   "area": "Pembroke Pines",
   "mi": 15.5,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.5 (943)",
   "url": "https://www.opentable.com/r/ra-steak-and-sushi-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Agave Bandido",
   "cuisine": "Mexican",
   "area": "Pembroke Pines",
   "mi": 15.6,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.3 (112)",
   "url": "https://www.opentable.com/r/agave-bandido-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Brio Italian Grille - Pembroke Pines - The Shops at Pembroke Gardens",
   "cuisine": "Italian",
   "area": "Pembroke Pines",
   "mi": 15.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4 (1,458)",
   "url": "https://www.opentable.com/r/brio-italian-grille-pembroke-pines-the-shops-at-pembroke-gardens-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Havana 1957 - Pembroke Pines",
   "cuisine": "Cuban",
   "area": "Pembroke Pines",
   "mi": 15.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (807)",
   "url": "https://www.opentable.com/havana-1957-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Level TwentyNine",
   "cuisine": "Peruvian",
   "area": "Pembroke Pines",
   "mi": 15.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.2 (500)",
   "url": "https://www.opentable.com/r/level-twentynine-pembroke-pines?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "La Rural Argentine Steakhouse",
   "cuisine": "Argentinean",
   "area": "Weston",
   "mi": 16.2,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (92)",
   "url": "https://www.opentable.com/r/la-rural-argentine-steakhouse-weston?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Adrian Fish Market & Restaurant - Pembroke Pines",
   "cuisine": "Seafood",
   "area": "Pembroke Pines",
   "mi": 16.3,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.6 (47)",
   "url": "https://www.opentable.com/r/adrian-fish-market-and-restaurant-southwest-ranches?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Rio Grande Churrascaria",
   "cuisine": "Brazilian Steakhouse",
   "area": "Southwest Ranches",
   "mi": 16.3,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.8 (33)",
   "url": "https://www.opentable.com/r/rio-grande-churrascaria-southwest-ranches?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Japan Inn Weston",
   "cuisine": "Japanese",
   "area": "Weston",
   "mi": 16.7,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (221)",
   "url": "https://www.opentable.com/r/japan-inn-weston?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Negroni Weston",
   "cuisine": "International",
   "area": "Weston",
   "mi": 16.8,
   "times": "6:00 pm",
   "special": "New Year's Eve Dinner",
   "rating": "4.3 (393)",
   "url": "https://www.opentable.com/r/negroni-weston?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "El Club de la Milanesa Weston",
   "cuisine": "Argentinean",
   "area": "Weston",
   "mi": 16.9,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.2 (12)",
   "url": "https://www.opentable.com/r/el-club-de-la-milanesa-weston?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Tarantella Ristorante & Pizzeria",
   "cuisine": "Italian",
   "area": "Weston",
   "mi": 16.9,
   "times": "5:15, 5:30 pm",
   "special": "",
   "rating": "4.9 (862)",
   "url": "https://www.opentable.com/tarantella-ristorante-and-pizzeria?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Benihana - Miramar, FL",
   "cuisine": "Japanese",
   "area": "Miramar",
   "mi": 17.4,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "3.9 (3,407)",
   "url": "https://www.opentable.com/benihana-miramar?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Ember & Vine",
   "cuisine": "Global, International",
   "area": "Coral Springs",
   "mi": 17.5,
   "times": "4:30 pm",
   "special": "",
   "rating": "4.6 (107)",
   "url": "https://www.opentable.com/r/ember-and-vine-coral-springs?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Lazy Dog Restaurant & Bar - Boca Raton",
   "cuisine": "American",
   "area": "Parkland",
   "mi": 19.1,
   "times": "5:15, 5:30, 5:45 pm",
   "special": "",
   "rating": "4.4 (326)",
   "url": "https://www.opentable.com/r/lazy-dog-restaurant-and-bar-boca-raton?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  },
  {
   "name": "Prosecco22 Ristorante Italiano - Pembroke Pines",
   "cuisine": "Italian",
   "area": "Pembroke Pines",
   "mi": 19.3,
   "times": "5:30, 5:45 pm",
   "special": "",
   "rating": "4.7 (324)",
   "url": "https://www.opentable.com/r/prosecco22-ristorante-italiano-pembroke-pines-fort-lauderdale?covers=10&dateTime=2026-12-31T17%3A30%3A00"
  }
 ]
}
