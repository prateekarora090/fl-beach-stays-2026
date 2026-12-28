// Landing page for the activities section. See research/activities.md.
export const CHECKED = "Boat and pool checked Sun Dec 27, 2026, 5 to 7 pm ET. New Year’s Eve checked that night until 1 am."
export const HERO = {
 "eyebrow": "Mango Key · Mon Dec 28 to Fri Jan 1",
 "title": "Three things to do this week",
 "lede": "A boat day from the marina down the road, a pool day, and six ways to spend New Year’s Eve. Each price says who it covers, and every “on sale” was read on the seller’s own page on Sunday Dec 27.",
 "photo": {
  "src": "photos/yacht/hero-intracoastal.webp",
  "alt": "Yachts docked behind homes on the Intracoastal Waterway in Fort Lauderdale",
  "credit": "Jessie Eastland, CC BY-SA 3.0, Wikimedia Commons",
  "href": "https://commons.wikimedia.org/wiki/File:Intracoastal_Waterway_Ft._Lauderdale.jpg"
 },
 "points": [
  "Boat: $469 for 2 hours with a captain, all ten, tip extra",
  "Marriott: no pool day pass. Nearby pools $35 to $45 an adult",
  "New Year’s Eve: all ten can reach Miami by train. Afrojack plays free there; deadmau5 is 19 minutes from the house"
 ]
}
export const CARDS = [
 {
  "href": "yacht/",
  "tag": "On the water",
  "title": "A boat day",
  "big": "$469",
  "small": "2 hours · all ten · 40 ft yacht with captain, tip extra",
  "line": "110 boat trips and rentals read; 29 board at Bahia Mar, 17 minutes on foot. You can drive one: the law needs no driver’s licence, but most rental desks want boating experience and two want a licence.",
  "go": "See the boats and the route",
  "photo": {
   "src": "photos/yacht/hero-bahia-mar.webp",
   "alt": "Yachts at Bahia Mar with the ocean behind",
   "credit": "Bahia Mar Yachting Center"
  }
 },
 {
  "href": "marriott/",
  "tag": "Pool day",
  "title": "The Marriott, and the pools that let you in",
  "big": "$35 to $45",
  "small": "per adult at three nearby hotels · $337 to $433 for nine adults with tax · baby welcome",
  "line": "The Marriott sells no pool day pass: hotel guests and club members only. A spa treatment, about $195, is the one way in, with four times open Wednesday.",
  "go": "See who gets in where",
  "photo": {
   "src": "photos/marriott/pool-from-above.webp",
   "alt": "The Marriott Harbor Beach lagoon pool from above",
   "credit": "Marriott Harbor Beach"
  }
 },
 {
  "href": "nye/",
  "tag": "Thu Dec 31",
  "title": "New Year’s Eve, six ways",
  "big": "Free to $550",
  "small": "a head for the midnight part · six whole nights",
  "line": "All ten of us can reach Miami by train, where Afrojack and Sean Paul play free in the park by the station. Or stay near the house: a private boat through the holiday lights, then deadmau5. 28 named acts, and dinner for ten compared in both cities.",
  "go": "See the six nights",
  "photo": {
   "src": "photos/nye2/bayfront-fireworks.webp",
   "alt": "Fireworks over the palms at Bayfront Park in Miami",
   "credit": "The Countdown Miami"
  }
 }
]
export const WEEK = {
 "title": "Where each could sit in the week",
 "line": "Dashed blocks are openings that were on sale when read, not a plan. Tuesday has the calmest water; every day tops out between 71 and 75 degrees.",
 "lanes": {
  "start": 8,
  "end": 26,
  "legend": [
   "work",
   "calm",
   "event",
   "party",
   "travel"
  ],
  "rows": [
   {
    "who": "Mon 28",
    "sub": "71°, windy early",
    "blocks": [
     {
      "from": 9,
      "to": 17,
      "kind": "work",
      "label": "Work day for some"
     },
     {
      "from": 19,
      "to": 21,
      "kind": "maybe",
      "label": "Yacht 7 pm"
     }
    ]
   },
   {
    "who": "Tue 29",
    "sub": "72°, calmest water",
    "blocks": [
     {
      "from": 9,
      "to": 12.4,
      "kind": "work",
      "label": "Work for some"
     },
     {
      "from": 12.5,
      "to": 14,
      "kind": "maybe",
      "label": "Jungle Queen"
     },
     {
      "from": 14.1,
      "to": 16.4,
      "kind": "work",
      "label": "Work"
     },
     {
      "from": 16.5,
      "to": 18.5,
      "kind": "maybe",
      "label": "Sunset sail"
     }
    ]
   },
   {
    "who": "Wed 30",
    "sub": "74°",
    "blocks": [
     {
      "from": 10,
      "to": 16.4,
      "kind": "calm",
      "label": "Pool day, or spa at the Marriott"
     },
     {
      "from": 16.5,
      "to": 18.5,
      "kind": "maybe",
      "label": "Yacht 4:30"
     },
     {
      "from": 19,
      "to": 21,
      "kind": "maybe",
      "label": "Yacht 7 pm"
     }
    ]
   },
   {
    "who": "Thu 31",
    "sub": "75°, NYE",
    "blocks": [
     {
      "from": 9,
      "to": 11,
      "kind": "maybe",
      "label": "Yacht 9:00"
     },
     {
      "from": 11.5,
      "to": 13.5,
      "kind": "maybe",
      "label": "Yacht 11:30"
     },
     {
      "from": 17.5,
      "to": 22,
      "kind": "event",
      "label": "Everyone together"
     },
     {
      "from": 22,
      "to": 26,
      "kind": "party",
      "label": "Five of us stay out"
     }
    ]
   },
   {
    "who": "Fri 1",
    "sub": "75°",
    "blocks": [
     {
      "from": 10.5,
      "to": 12.9,
      "kind": "travel",
      "label": "12:54 flight"
     },
     {
      "from": 13,
      "to": 16.4,
      "kind": "calm",
      "label": "Beach for those staying"
     },
     {
      "from": 16.5,
      "to": 18.5,
      "kind": "maybe",
      "label": "Yacht 4:30"
     }
    ]
   }
  ]
 },
 "notes": [
  "<b>Weather, from the National Weather Service on Dec 27:</b> highs 71 Mon, 72 Tue, 74 Wed, 75 Thu and Fri; nights 54 to 64. A small-craft advisory runs to Monday morning. Thursday night carries a 20 to 30% chance of a shower."
 ]
}
export const FACTS = {
 "title": "Good to know before opening any of them",
 "items": [
  {
   "q": "Everything is a short walk",
   "a": "Pier Sixty-Six 9 minutes, the Marriott 10, the Wreck Bar 12, Marina Village and the boats 17: all one straight line along Seabreeze Blvd."
  },
  {
   "q": "Nothing is booked or held",
   "a": "No payments, no holds, no messages to anyone. Each card links to the exact page it was read on, so booking is one click from there."
  },
  {
   "q": "Already sold out when read",
   "a": "Pier Sixty-Six day passes on all five days, the Water Taxi lights cruise, the W and Riverside Hotel parties, and the Pier Top party at Pier Sixty-Six. The midnight fireworks cruise from Bahia Mar is waitlist only."
  },
  {
   "q": "How much was read",
   "a": "110 boat trips and rentals, 63 hotels for day passes on each of the five days, 323 New Year’s Eve parties, shows and boats, and 313 restaurants with a table for ten online, nearly all on a dated calendar, checkout or ticket page."
  }
 ]
}
