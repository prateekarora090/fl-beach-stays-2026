// Landing page for the activities section. See research/activities.md.
export const CHECKED = "Pool day checked Sun Dec 27, 2026. Boat day and New Year’s Eve checked again Mon Dec 28, 10:40 pm, to Tue Dec 29, 1:00 am ET."
export const HERO = {
 "eyebrow": "Mango Key · Tue Dec 29 to Fri Jan 1",
 "title": "Three things to do this week",
 "lede": "A boat day from the marina down the road, a pool day, and New Year’s Eve: Watr in Miami by day, Fort Lauderdale by night. Each price says who it covers.",
 "photo": {
  "src": "photos/yacht/hero-intracoastal.webp",
  "alt": "Yachts docked behind homes on the Intracoastal Waterway in Fort Lauderdale",
  "credit": "Jessie Eastland, CC BY-SA 3.0, Wikimedia Commons",
  "href": "https://commons.wikimedia.org/wiki/File:Intracoastal_Waterway_Ft._Lauderdale.jpg"
 },
 "points": [
  "Boat: boats do go out on the ocean, and Tuesday Dec 29 has the lowest waves. For all ten that day: the reef boat at 10 am or 2 pm, $554; the open speedboat at 1 pm, about $301 with its tip; the sailing catamaran, $1,007, at noon (book by 11 am; no other bookings yet, and it needs a minimum number to sail) or 4:30 pm (book by 3:30 pm). Bring a baby life jacket for the catamaran",
  "Marriott: no pool day pass. Nearby pools $35 to $45 an adult",
  "New Year’s Eve: Watr at 6 pm cannot be booked for ten online (five places left, $275 a head). Its booking page offers lunch tables, though Google has it opening at 6 pm that day. The train is 38 minutes, and a two hour private cruise from across the street from Watr is $587 with a tip, before the booking site’s fee"
 ]
}
export const CARDS = [
 {
  "href": "yacht/",
  "tag": "On the water",
  "title": "A boat day, on the ocean or the waterway",
  "big": "From $301",
  "small": "all ten on the ocean on Tuesday: the open speedboat about $301 with its tip, the reef boat $554, the sailing catamaran $1,007 · a private yacht on the waterway is $469 for 2 hours for all ten, tip extra",
  "line": "Boats do go out on the ocean, and Tuesday has the lowest waves: about 2 ft near the beach, against 2 to 3 ft on Wednesday and 3 to 4 on Thursday. Of 187 boat trips read, 105 go out or will if asked. Of the boats you drive yourselves, one rental company allows the ocean on a flat day; six forbid it and the others do not say.",
  "go": "See the ocean boats and the map",
  "photo": {
   "src": "photos/ocean/spirit-2.webp",
   "alt": "The catamaran Spirit of Lauderdale under sail on open water, from above",
   "credit": "Tropical Sailing"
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
  "title": "New Year’s Eve: Watr, then Fort Lauderdale",
  "big": "About 1 h 45",
  "small": "from the house to Watr: a car, a 38 minute train at $13 to $23 an adult, and another car · a private cruise in Miami, 2 hours for $587 with a tip, before the booking site’s fee · a private boat from here to Miami: about $1,540 to $2,960 before the booking site’s fee, for the eight hour hire it needs, 3 to 4 hours one way, and no owner has yet agreed to leave us there",
  "line": "Watr at 6 pm cannot be booked for ten online: five places were left at $275 a head, and no vegetarian dish is printed. Its booking page offers lunch tables, which would have everyone home by 3:45, but Google says it opens at 6 pm that day, so confirm with Watr before buying train tickets. Back in Fort Lauderdale: about five minutes of fireworks downtown at midnight, in the city’s contract but not on its flyer, a mentalist, a Shah Rukh Khan film, two Bollywood dinners and deadmau5. 176 options, each with its drive from the house.",
  "go": "See the day and the night",
  "photo": {
   "src": "photos/nye3/watr-terrace-day.webp",
   "alt": "The Watr terrace by day: wooden tables under an open pergola, the sea behind",
   "credit": "1 Hotel South Beach"
  }
 }
]
export const WEEK = {
 "title": "Where each could sit in the week",
 "line": "Dashed blocks are openings that were on sale when read, not a plan. Tuesday has the lowest waves on the ocean and is also the coolest day: a high of 67. Wednesday to Friday reach 71 to 73.",
 "lanes": {
  "start": 8,
  "end": 26,
  "legend": [
   "work",
   "calm",
   "travel",
   "event",
   "party"
  ],
  "rows": [
   {
    "who": "Tue 29",
    "sub": "67°, waves about 2 ft",
    "blocks": [
     {
      "from": 9,
      "to": 11.9,
      "kind": "work",
      "label": "Work for some"
     },
     {
      "from": 12,
      "to": 15.5,
      "kind": "maybe",
      "label": "Ocean sail and swim, noon"
     },
     {
      "from": 16.5,
      "to": 18.5,
      "kind": "maybe",
      "label": "Ocean sunset sail"
     }
    ]
   },
   {
    "who": "Tue 29",
    "sub": "other ocean trips",
    "blocks": [
     {
      "from": 10,
      "to": 12,
      "kind": "maybe",
      "label": "Reef boat 10 am"
     },
     {
      "from": 13,
      "to": 14,
      "kind": "maybe",
      "label": "Speedboat 1"
     },
     {
      "from": 14,
      "to": 16,
      "kind": "maybe",
      "label": "Reef boat 2 pm"
     }
    ]
   },
   {
    "who": "Wed 30",
    "sub": "71°, waves 2 to 3 ft",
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
      "from": 19.5,
      "to": 21.2,
      "kind": "maybe",
      "label": "Snowshow 7:30"
     }
    ]
   },
   {
    "who": "Thu 31",
    "sub": "if lunch at Watr",
    "blocks": [
     {
      "from": 10,
      "to": 12,
      "kind": "travel",
      "label": "To Miami"
     },
     {
      "from": 12,
      "to": 13.6,
      "kind": "maybe",
      "label": "Lunch at Watr, if open"
     },
     {
      "from": 13.6,
      "to": 15.75,
      "kind": "travel",
      "label": "Home"
     },
     {
      "from": 18,
      "to": 22,
      "kind": "event",
      "label": "Fort Lauderdale: show or countdown"
     },
     {
      "from": 22,
      "to": 26,
      "kind": "party",
      "label": "The party"
     }
    ]
   },
   {
    "who": "Thu 31",
    "sub": "if the 6 pm dinner",
    "blocks": [
     {
      "from": 15.6,
      "to": 17.5,
      "kind": "travel",
      "label": "To Miami"
     },
     {
      "from": 18,
      "to": 20,
      "kind": "maybe",
      "label": "Dinner at Watr"
     },
     {
      "from": 20,
      "to": 21.4,
      "kind": "travel",
      "label": "Train back"
     },
     {
      "from": 21.5,
      "to": 26,
      "kind": "party",
      "label": "Fort Lauderdale: countdown or party"
     }
    ]
   },
   {
    "who": "Fri 1",
    "sub": "73°",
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
     }
    ]
   }
  ],
  "labels": {
   "event": "together",
   "party": "the party",
   "maybe": "was on sale when read"
  }
 },
 "notes": [
  "<b>Weather, from the National Weather Service on Mon Dec 28:</b> highs 67 Tue, 71 Wed, 72 Thu, 73 Fri; nights 57 to 64. Wind on the water: 12 to 17 mph on Tuesday and Friday, 17 to 23 mph with gusts near 29 on Wednesday and Thursday. Ocean waves in open water 2 to 4 ft Tue, 4 to 6 Wed, 5 to 7 Thu; near the beach about 2, 2 to 3 and 3 to 4. A slight chance of a shower Wednesday night and early Thursday; Thursday night is mostly clear."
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
   "a": "Pier Sixty-Six day passes on every day, the Water Taxi lights cruise, and the parties at the W, the Conrad, the Riverside Hotel, the Omni and the 1WLO rooftop tables. The midnight fireworks cruise from Bahia Mar is waitlist only."
  },
  {
   "q": "How much was read",
   "a": "187 boat trips and rentals, 63 hotels for day passes on each of the five days, 1151 boats and other ways to Miami listed one by one, 176 Fort Lauderdale options for New Year’s Eve read on Monday night and 166 Miami ones read on Sunday, nearly all on a dated calendar, checkout or ticket page."
  }
 ]
}
