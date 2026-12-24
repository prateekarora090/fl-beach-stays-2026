// Comprehensive structured data for Fort Lauderdale / Mango Key commute & water options.
// Source parity: compiled directly from the family mobility & water research reports
// (all 42 verified photos/maps, Florida 2026 statutes, live vendor & dock ledger, and
// starting-point vendor suggestions placed cleanly at the end of each option).
//
// Future agents: update or expand `vendorSuggestions` freely — they are starting-point
// leads only, NOT claimed to be the only or best providers.

export const TRIP_META = {
  houseName: 'Mango Key',
  address: '1611 Seabreeze Blvd, Harbor Beach, Fort Lauderdale, FL 33316',
  dates: 'Dec 26, 2026 – Jan 2, 2027 (7 nights)',
  checkInOut: 'Check-in Sat Dec 26 at 4:00 PM · Check-out Sat Jan 2 at 10:00 AM',
  party: '9 adults + 1 baby (age 1)',
  comparisonHouse: 'The Broadwalk House (320 Polk St, Hollywood Beach, FL 33019)',
  totalPhotos: 42,
  verifiedNote:
    'All 42 verified photos and custom OSRM/ESRI Fort Lauderdale maps included. Objective separation between directly verified online facts vs. quote-only items to confirm. Laws checked against 2026 Florida Statutes.'
}

export const LEGAL_BASELINE = [
  {
    id: 'nyc-permit',
    question: "NYC Learner's Permit before Dec 26?",
    status: 'bad',
    badge: 'Skip it',
    statute: 'Fla. Stat. § 316.2122',
    summary:
      "Skip rushing for an NYC learner's permit before Dec 26. Florida prohibits solo driving on out-of-state learner's permits (requires a 21+ licensed driver in the front passenger seat + daylight only under 3 months), strictly forbids learner's permits on street-legal golf carts / LSVs (Fla. Stat. § 316.2122), and rental agencies never insure permit holders."
  },
  {
    id: 'foreign-license',
    question: "Foreign driver's license (India / UK / CA / EU)?",
    status: 'good',
    badge: 'Legal in FL',
    statute: 'Fla. Stat. § 322.04',
    summary:
      "Legal in Florida (Fla. Stat. § 322.04) for both regular cars and street-legal LSV golf carts with NO International Driving Permit (IDP) required. Carry your physical unexpired foreign license plus your passport — and still confirm in writing that the specific rental company's insurer accepts foreign licenses."
  },
  {
    id: 'ebikes-scooters',
    question: 'E-bikes, 3-wheel e-trikes & ≤20 mph scooters?',
    status: 'good',
    badge: 'Zero license',
    statute: 'Fla. Stat. § 316.20655 · § 316.003(48) · § 316.2128',
    summary:
      'ZERO driver’s license, registration, or insurance required for Class 1/2/3 e-bikes & 3-wheel adult e-trikes (≤750W, functional pedals, § 316.20655) and for standing OR seated electric scooters (≤20 mph, ≤3 wheels, § 316.003(48) & § 316.2128). Helmets are legally mandatory under age 16 (§ 316.2065, 16 C.F.R. 1203).'
  },
  {
    id: 'ada-mobility',
    question: 'ADA 3-wheel & 4-wheel electric mobility scooters?',
    status: 'good',
    badge: 'Pedestrian legal',
    statute: 'ADA / Pedestrian Rights',
    summary:
      'Zero driver’s license required — legally treated as pedestrians under ADA law. That gives them a major superpower: 100% legal on EVERY sidewalk (Pier Sixty-Six, Marriott, Harbor Beach, Las Olas Blvd sidewalks, malls, and hotel lobbies) where e-bikes and e-trikes must dismount.'
  },
  {
    id: 'boating-jetski',
    question: 'Jet Skis, Sea-Doo Switch & Self-Drive Boats?',
    status: 'good',
    badge: 'No driver’s license · $10–$13 quiz',
    statute: 'Fla. Stat. § 327.395',
    summary:
      'ZERO driver’s license required (Fla. Stat. § 327.395). Bring a valid Passport or NY State Non-Driver ID (18+ to rent; some boat marinas require 22+). Anyone born on or after January 1, 1988 just takes the quick 15–30 minute online Florida Temporary Boater Safety quiz (~$10–$12.99 at boat-ed.com/florida/rental/, valid 90 days, unlimited exam attempts — save PDF + screenshot to your phone before flying down).'
  },
  {
    id: 'sunset-ban',
    question: 'Florida Jet Ski Sunset Ban (Late December)?',
    status: 'bad',
    badge: 'Off water by ~6:06 PM',
    statute: 'Fla. Stat. § 327.39(3)',
    summary:
      'Personal Watercraft (Jet Skis) are strictly illegal between 30 minutes after sunset and 30 minutes before sunrise — EVEN IF equipped with lights. In late December in Fort Lauderdale: sunrise ~7:06 AM (legal at ~6:36 AM) · sunset ~5:36 PM (must be off the water by ~6:06 PM). Zero evening rides or dinner commutes on a Jet Ski.'
  },
  {
    id: 'lsv-rules',
    question: 'Street-Legal Golf Carts (LSVs) & Baby Car-Seat Law?',
    status: 'warn',
    badge: 'Full license + car seat required',
    statute: 'Fla. Stat. § 316.2122 · § 316.613',
    summary:
      'Street-legal golf carts are titled, plated Low-Speed Vehicles (LSVs) treated like regular cars: full driver’s license required (usually 21+/25+ + personal auto insurance), ≤35 mph posted roads only, full Florida DUI & open-container laws, must park in normal full-sized car parking spots (never sidewalks/grass/sand), and NO lap riding — ages 0–3 MUST be buckled into a federally approved rear-facing car seat (§ 316.613).'
  },
  {
    id: 'red-lines',
    question: 'No-License Red Lines (What You CANNOT Use)',
    status: 'bad',
    badge: 'Do NOT assume license-free',
    statute: 'Fla. Stat. § 322.03 · § 316.212',
    summary:
      '1) 49cc gas mopeds / Vespa scooters REQUIRE a valid Class E driver’s license in Florida (§ 322.03) — NOT license-free. 2) Traditional non-LSV golf-course carts (§ 316.212) are NOT legal on Harbor Beach / Fort Lauderdale Beach / A1A streets. 3) Broward B-cycle public bikeshare is permanently closed — do not plan around city bike docks.'
  }
]

export const MAPS = {
  land: {
    id: 'map-ebike-routes',
    title: 'Map 1: Real Fort Lauderdale Street Routes From Mango Key (1611 Seabreeze Blvd)',
    src: 'photos/map_ebike_routes_mango_key.png',
    caption:
      'Real OSRM street geometries on ESRI World Street Map leaving Mango Key (Blue Star), plotting all 3 distinct beach areas (B1, B2, B3), restaurant/bar hubs (1–6), and exact Red No-Go barriers (✕).',
    routes: [
      { pin: 'B1', destination: 'Beach 1: Harbor Beach Private Beach', vibe: 'Quiet, exclusive sand', time: '3 min', zone: 'GREEN', zoneClass: 'good', rule: 'Ride quiet residential Harbor Beach streets; lock at Surf Club gate & walk onto sand.' },
      { pin: '1', destination: 'Pier Sixty-Six Marina', vibe: '4 waterfront restaurants, cafés, Water Taxi F5, Fun E Ride bikes', time: '4 min', zone: 'GREEN', zoneClass: 'good', rule: 'Flat, super easy hop west along Harbor Beach edge.' },
      { pin: '2', destination: 'Harbor Beach Marriott', vibe: 'Starbucks, 3 restaurants, Ocean Jet Skis P1', time: '4 min', zone: 'GREEN', zoneClass: 'good', rule: 'Quiet residential ride up Holiday Dr / Seabreeze.' },
      { pin: '3', destination: 'Bahia Mar', vibe: 'Marina Village Food Hall, bars, EcoBoats, Water Taxi F6', time: '7 min', zone: 'GREEN', zoneClass: 'good', rule: 'Straight north in the Seabreeze / A1A bike lane.' },
      { pin: 'B2', destination: 'Beach 2: Fort Lauderdale Main Beach / Las Olas Oceanside', vibe: 'Lively bars, cafés, Beach Place', time: '12 min', zone: 'GREEN lane / RED sidewalk', zoneClass: 'warn', rule: 'Stay in A1A roadway bike lane. Lock up & walk — NO motorized riding on the red wave-wall beach sidewalk or sand!' },
      { pin: 'B3', destination: 'Beach 3: Hugh Taylor Birch State Park', vibe: '1.7-mi shady coastal loop + Park & Ocean beach bar', time: '18–20 min', zone: 'GREEN', zoneClass: 'good', rule: 'Hidden gem! State Park explicitly allows Class 1 & 3 e-bikes on the paved park loop (unlike city parks).' },
      { pin: '4', destination: 'The Galleria Mall', vibe: 'A/C shopping, Capital Grille, Seasons 52', time: '~16 min', zone: 'YELLOW', zoneClass: 'warn', rule: 'Cross Sunrise Blvd bridge cautiously (or take a 10-min Uber / Water Taxi F8).' },
      { pin: '5 → 6', destination: 'Las Olas Isles → Downtown Las Olas & Bombay Darbar', vibe: '40+ bars, restaurants, galleries, Indian dining', time: '12–18 min', zone: 'YELLOW', zoneClass: 'warn', rule: 'Use south sidewalk slowly across Las Olas Bridge → cruise mansion isles → green protected bike lanes SE 15th–11th Ave → dismount & walk on crowded downtown sidewalks!' },
      { pin: '✕', destination: 'SE 17th St Causeway Drawbridge → Publix / Whole Foods', vibe: 'Grocery / wine runs', time: 'Skip biking', zone: 'RED', zoneClass: 'bad', rule: 'High-speed 45 mph cruise-port truck drawbridge — take a 4-min Uber ($9–$12) or Instacart instead!' },
      { pin: '✕', destination: 'Port Everglades (South of Harbor Beach)', vibe: 'Cruise & cargo seaport', time: 'Blocked', zone: 'RED', zoneClass: 'bad', rule: 'Restricted federal cruise/cargo seaport — dead-end south of the house.' }
    ]
  },
  water: {
    id: 'map-jetski-waterways',
    title: 'Map 2: Real Fort Lauderdale Jet Ski Pickups, Speed Zones & Dock-and-Dine Restaurants',
    src: 'photos/map_jetski_waterways_mango_key.png',
    caption:
      'Real waterway map from Mango Key showing P1 (Marriott Atlantic Ocean), P2 (17th St Marina Hub / Bahia Mar), P3 (GalleryONE / George English Park calm Intracoastal + open-throttle north), 5-mph No-Wake yacht canals, and Dock-and-Dine restaurants (15th St Fisheries, Coconuts, Shooters).',
    pickups: [
      {
        pin: 'P1',
        spot: 'Harbor Beach Marriott Beach (BouYah / Aloha Watersports · 3030 Holiday Dr)',
        distance: '9-min walk (713 m) or 4-min e-bike',
        waterType: 'Atlantic Ocean (designated offshore orange box)',
        price: '~$130–$160/hr',
        details: 'Fastest access — literally walk down in swim trunks! Open-ocean wave-jumping inside a designated offshore riding box. Cannot enter the Intracoastal canals or dock at restaurants. Weather-dependent if Atlantic surf is choppy.'
      },
      {
        pin: 'P2',
        spot: '17th St Marina Hub (1700–1881 SE 17th St) & Bahia Mar',
        distance: '4–5 min Uber ($9–$12) · Bahia Mar = 16-min walk',
        waterType: 'Intracoastal Waterway & New River',
        price: 'Varies (tours / boats / Water Taxi)',
        details: 'Launch point for Intracoastal guided Jet Ski tours, self-drive boats, EcoBoats captained electric boats, and Water Taxi F4.'
      },
      {
        pin: 'P3',
        spot: 'GalleryONE (Jet Ski FL · 2670 E Sunrise Blvd) & George English Park (Blue Moon)',
        distance: '10-min Uber ($14–$18) or Water Taxi F8',
        waterType: 'Calm Protected Intracoastal + Open-Throttle North!',
        price: '$125/hr (+$15–$20 fuel, +$10 2nd rider, $300 deposit)',
        details: '#1 best overall hourly Jet Ski pickup! Calm, protected water (works even when the ocean is rough!), sits right where the slow yacht canal meets the fast 2.5-mile open-throttle corridor heading north toward Shooters.'
      }
    ],
    travelTimes: [
      { dest: 'Lake Sylvia', time: '5–10 min', note: '5-mph slow residential yacht basin right beside Harbor Beach.' },
      { dest: 'Whiskey Creek / Mizell-Eula Johnson State Park', time: '10–15 min south', note: 'South past Port Everglades — natural beach shoreline!' },
      { dest: 'Fort Lauderdale / LBTS Sandbars', time: '20–30 min north', note: 'Popular calm-water sandbar hangout north up the Intracoastal.' },
      { dest: 'Hillsboro Inlet', time: '45–60 min each way', note: 'Scenic northern lighthouse / inlet run.' },
      { dest: 'Haulover Sandbar (Miami)', time: '1–1.5 hrs each way', note: 'Usually outside standard hourly rental geofence zones.' }
    ],
    fuelDock: 'Nearest Non-Ethanol Marine Fuel Dock: Lauderdale Marina (1900 SE 15th St) — 365-ft fuel dock carrying 90-octane non-ethanol marine gas.'
  }
}

// Every single commute / water transport option across all 6 parts.
export const OPTIONS = [
  // ===================== PART 1: WATERCRAFT (BIG JET-SKI BOATS, PONTOONS, JET CARS) =====================
  {
    id: 'seadoo-switch',
    section: 'water-group',
    partLabel: 'Part 1 · Group Watercraft',
    tierBadge: 'Big 4–9 Person Jet-Ski Boat',
    name: 'Sea-Doo Switch (13-ft Compact & 21-ft Cruise/Sport)',
    tagline: 'Jet-propelled pontoon boat steered with actual Jet Ski handlebars — ride 100% DRY in normal clothes!',
    categories: ['no-license', 'multi-person', 'water'],
    licenseLevel: 'good',
    licenseLabel: 'No Driver’s License (ID + $10–$13 online boater quiz if born ≥1988)',
    capacity: '4–5 people (13-ft Compact) · 7–9 people (21-ft Cruise/Sport)',
    legality: 'Intracoastal Waterway, sandbars & waterfront restaurant docks (many owners restrict rough open ocean). Optional licensed captain available.',
    babySafety: 'Flat modular deck with clear side panels & Bimini shade canopy; bring USCG infant life jacket for 1-year-old; dry storage for stroller/bags.',
    price: '$300–$450 (4h) · $550+ (8h) for 13-ft | $350–$500 (4h) · $600–$750+ (8h) for 21-ft | Optional captain +$150–$350',
    distanceFromMangoKey: 'Local Fort Lauderdale / Dania Beach / Hollywood marinas (~5–20 min Uber depending on exact owner slip).',
    tradeoffs: 'While Florida law requires zero driver’s license, some Boatsetter owners ask about basic boat-docking experience in tight Intracoastal currents & yacht wakes. Be upfront — adding a captain (+$150–$350/4h) removes docking stress while riding the exact same boat.',
    paragraphs: [
      'Why it feels like a giant Jet Ski: Built by Sea-Doo, it uses actual Jet Ski handlebars (thumb throttle trigger + Sea-Doo iBR brake/reverse on the left lever — NOT a boat steering wheel!) and a Sea-Doo Rotax jet engine (no exposed spinning propeller!).',
      'Why it solves every Jet Ski downside: Instead of straddling a wet saddle in swimwear, it is a flat modular deck boat with wraparound lounge couches, clip-in tables, clear side panels, Bluetooth audio, and a Bimini shade canopy — so 4 to 9 people ride completely DRY in normal clothes, bring coolers/bags, and can actually dock-and-dine at waterfront restaurants (15th Street Fisheries, Coconuts, Shooters Waterfront)!'
    ],
    photos: [
      { src: 'photos/switch_cruise_21.jpg', caption: 'Sea-Doo Switch Cruise 21-ft — Fits 7 to 9 People Dry with Jet-Ski Handlebar Steering, Couches, Table & Shade Top' },
      { src: 'photos/switch_limited_blue.jpg', caption: 'Sea-Doo Switch Cruise Limited (Harbor Blue) — Sleek Side Profile & Rear Swim Platform' },
      { src: 'photos/switch_sport_13.jpg', caption: 'Sea-Doo Switch Sport 13-ft Compact — Fits 4 to 5 People with Exact Sea-Doo Jet-Ski Console' },
      { src: 'photos/boat_pontoon_lifestyle.jpg', caption: 'Sea-Doo Switch Cruising on Calm Water — Open Deck Lifestyle View (Same $10 Boater Quiz, Stay 100% Dry!)' }
    ],
    vendorSuggestions: [
      { name: 'Boatsetter (search "Sea-Doo Switch" in Fort Lauderdale / Dania / Hollywood)', url: 'https://www.boatsetter.com/', note: 'Peer-to-peer platform; filter for "Without Captain" or add a licensed captain (+$150–$350/4h). Confirm owner’s first-timer policy.' },
      { name: 'GetMyBoat (Fort Lauderdale / Dania / Hollywood)', url: 'https://www.getmyboat.com/', note: 'Alternative peer-to-peer listing marketplace for 13-ft and 21-ft Sea-Doo Switch rentals.' },
      { name: 'Sailo', url: 'https://www.sailo.com/', note: 'Additional peer-to-peer charter & self-drive listing search.' },
      { name: 'Official FWC Temporary Boater Quiz (Boat-Ed)', url: 'https://www.boat-ed.com/florida/rental/', note: '$12.99 online quiz (valid 90 days, unlimited attempts) required for operators born on/after Jan 1, 1988.' }
    ]
  },
  {
    id: 'self-drive-pontoon',
    section: 'water-group',
    partLabel: 'Part 1 · Group Watercraft',
    tierBadge: 'Fits All 10 People Dry!',
    name: 'Self-Drive Pontoon / Tritoon Boat (21–27 ft)',
    tagline: 'The easiest way to fit all 9 adults + 1 baby together dry for dock-and-dine or sandbar afternoons.',
    categories: ['no-license', 'multi-person', 'water'],
    licenseLevel: 'good',
    licenseLabel: 'No Driver’s License (ID + $10–$13 quiz; some marinas require renter age 22+ & basic comfort)',
    capacity: '6–8 pax (21-ft) OR 10–12 pax (24–27 ft — fits ALL 10 of you!)',
    legality: 'Intracoastal Waterway, dock-and-dine restaurants (15th St Fisheries, Coconuts, Shooters), Whiskey Creek & Fort Lauderdale Sandbar.',
    babySafety: 'High wraparound pontoon rails, Bimini shade canopy, room for full stroller, cooler & diaper bag; USCG infant life vest required.',
    price: '$90–$115/hr (Rent A Boat FLL) · $350–$450 (4h, 6–8 pax) · $500–$700 (4h, 10–12 pax) · $850–$1,200 (8h)',
    distanceFromMangoKey: '4–5 min Uber ($9–$12) to 17th St Marina Hub, or 15–20 min Uber to Hollywood / Dania marinas.',
    tradeoffs: 'Standard steering wheel instead of Jet Ski handlebars and slower top speed than a PWC, but unmatched comfort and the ONLY self-drive option that carries the entire 10-person group dry in one vessel.',
    paragraphs: [
      'Need even more room than the 7–9 person Sea-Doo Switch? Standard 24–27 ft Fort Lauderdale Self-Drive Pontoons and Tritoons fit 10–12 people completely dry using the exact same zero-driver’s-license Florida Boater Safety quiz (§ 327.395)!',
      'Full boat storage for coolers, bags, and dry clothes makes this the only truly practical self-driven way to do a family waterfront "Dock-and-Dine" lunch at 15th St Fisheries, Coconuts, or Shooters Waterfront, or anchor at Whiskey Creek / Fort Lauderdale Sandbar.'
    ],
    photos: [
      { src: 'photos/boat_pontoon_lifestyle.jpg', caption: 'Dry Dock-and-Dine Alternative: Self-Drive Pontoon / Open-Deck Boat — Fits 6 to 12 People Dry with Full Storage' }
    ],
    vendorSuggestions: [
      { name: 'Rent A Boat Fort Lauderdale', url: 'https://www.rentaboatfortlauderdale.com/', note: 'Listed $90–$115/hr self-drive pontoons; verify 10–12 pax holiday availability and docking comfort requirement.' },
      { name: 'Hollywood Boat Rentals', url: 'https://www.hollywoodboatrentals.com/', note: '2–8 hr self-drive pontoons in neighboring Hollywood / Dania Intracoastal.' },
      { name: 'Boatsetter ("Without Captain") & Coastal Florida Rides', url: 'https://www.boatsetter.com/', note: 'Compare 10–12 pax tritoons; optional licensed captain available if you want zero docking stress.' }
    ]
  },
  {
    id: 'jet-car',
    section: 'water-group',
    partLabel: 'Part 1 · Group Watercraft',
    tierBadge: 'Novelty Water Toy',
    name: '2-Seater & 4-Seater Jet Cars',
    tagline: 'Supercar-shaped jet boat for photos & cruising the Fort Lauderdale Intracoastal.',
    categories: ['no-license', 'multi-person', 'water'],
    licenseLevel: 'good',
    licenseLabel: 'No Driver’s License (ID + $10–$13 online boater quiz if born ≥1988)',
    capacity: '2 adults or 4 adults (2-seater & 4-seater models)',
    legality: 'Fort Lauderdale Intracoastal riding corridors; typically guided or geofenced per operator.',
    babySafety: 'Novelty thrill craft — adults / older teens only (not suited for a 1-year-old baby); USCG life vests mandatory.',
    price: 'From $64–$150+/hr depending on operator, seat count & duration',
    distanceFromMangoKey: 'Local Fort Lauderdale Intracoastal launch points (~10–15 min Uber).',
    tradeoffs: 'Built for fun photos and Intracoastal cruising rather than all-day comfort, shade, or dry luggage/commuting.',
    paragraphs: [
      'A novelty supercar-shaped jet-propelled water craft available locally on the Fort Lauderdale Intracoastal in both 2-seater and 4-seater layouts — great for head-turning photos alongside Jet Skis.'
    ],
    photos: [
      { src: 'photos/water_jetcar_lustre.jpg', caption: 'Actual Fort Lauderdale Red Jet Car (Lustré Watersports) on the Intracoastal Next to a Jet Ski — 2-Seater & 4-Seater Models' }
    ],
    vendorSuggestions: [
      { name: 'Lustré Watersports', phone: '+1 (786) 850-6489', url: 'https://lustrewatersports.com/', note: 'Offers 2-seater and 4-seater Jet Cars on the Fort Lauderdale Intracoastal.' },
      { name: 'Rent A Boat Fort Lauderdale ("LamBOAT")', url: 'https://www.rentaboatfortlauderdale.com/', note: 'Also lists novelty Jet Car ("LamBOAT") rentals in Fort Lauderdale.' }
    ]
  },

  // ===================== PART 2: ALL 8 LICENSE-FREE LAND VEHICLE TIERS =====================
  {
    id: 'kick-scooter',
    section: 'land-nolicense',
    partLabel: 'Part 2 · License-Free Land',
    tierBadge: 'Tier 1 · Standing Kick E-Scooter',
    name: 'Standing Electric Kick Scooters (Bird / Lime / Segway Style)',
    tagline: 'App-unlock or personal standing scooters for quick, spontaneous solo hops.',
    categories: ['no-license'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (Fla. Stat. § 316.2128 · ≤20 mph)',
    capacity: '1 standing adult only',
    legality: 'Road bike lanes & streets (≤20 mph). Heavily geofenced / speed-limited near Fort Lauderdale Beach; prohibited on the red wave-wall beach sidewalk & sand.',
    babySafety: 'Solo adults only — cannot carry a baby or heavy bags; small wheels feel bumpy on uneven pavement.',
    price: 'Pay-per-minute via Bird / Lime apps (or ~$25–$45/day rental)',
    distanceFromMangoKey: 'Scattered around Las Olas / Downtown / A1A corridors (sparse inside private residential Harbor Beach).',
    tradeoffs: 'Super nimble for quick solo hops around Las Olas / Downtown, but standing-only, rough on bumpy pavement, zero bag space, and heavily geofenced/slowed near the beach.',
    paragraphs: [
      'Under Fla. Stat. § 316.2128, standing micromobility kick scooters (≤20 mph) require zero driver’s license, registration, or insurance.',
      'Best for quick spontaneous solo hops around Las Olas / Downtown — less useful as a full-week Harbor Beach vehicle because of zero cargo capacity, bumpy small tires, and strict beach geofencing.'
    ],
    photos: [
      { src: 'photos/kick_segway_max.jpg', caption: 'Segway Ninebot MAX Standing Electric Kick Scooter — Bird and Lime Style' }
    ],
    vendorSuggestions: [
      { name: 'Bird / Lime Apps', note: 'On-demand dockless pickups around Downtown / Las Olas (availability varies inside gated/quiet Harbor Beach).' },
      { name: 'Emoto Electric Vehicle Rental (3013 SE 5th St, FLL 33316)', phone: '(307) 699-7230 / (813) 285-4445', url: 'https://rideemoto.com', note: 'Local 33316 zip-code EV rental shop carrying scooters, e-bikes, and e-trikes.' }
    ]
  },
  {
    id: 'seated-scooter',
    section: 'land-nolicense',
    partLabel: 'Part 2 · License-Free Land',
    tierBadge: 'Tier 2 · Seated ≤20 MPH Scooter',
    name: 'Seated Electric Scooters (No Pedals, Deck + Baskets, ≤20 MPH)',
    tagline: 'Relaxed seated cruising without pedaling — explicitly legal in Florida with zero license if ≤20 mph!',
    categories: ['no-license'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (Fla. Stat. § 316.003(48) · ≤20 mph, ≤3 wheels)',
    capacity: '1 seated adult + front/rear cargo baskets',
    legality: 'Explicitly legal in Florida with a seat as long as max speed is ≤20 mph and ≤3 wheels. Use Harbor Beach streets & A1A roadway bike lanes — NO riding on Fort Lauderdale Beach wave-wall sidewalk or sand.',
    babySafety: 'Solo adult rider; small wheels require caution on bridge expansion joints and uneven pavement.',
    price: 'Varies by shop (~$35–$60/day when stocked)',
    distanceFromMangoKey: 'Less common at local Fort Lauderdale short-term delivery shops than step-through e-bikes; check local 33316 EV shops.',
    tradeoffs: 'Comfier than standing on a Bird/Lime with handy basket storage, but smaller wheels still feel like a mini-scooter and local Fort Lauderdale delivery inventory is much thinner than full e-bikes.',
    paragraphs: [
      'Florida law (Fla. Stat. § 316.003(48)) explicitly allows seated electric scooters with zero driver’s license as long as max speed is ≤20 mph and the vehicle has 3 or fewer wheels.',
      'Great for relaxed seated cruising on flat residential Harbor Beach streets and A1A bike lanes without pedaling, though harder to find for short-term vacation delivery than classic e-bikes or e-trikes.'
    ],
    photos: [
      { src: 'photos/seated_gyroor_scooter.jpg', caption: 'Gyroor Seated Electric Scooter with Cushioned Seat and Front/Rear Cargo Baskets' }
    ],
    vendorSuggestions: [
      { name: 'Emoto Electric Vehicle Rental (3013 SE 5th St, FLL 33316)', phone: '(307) 699-7230 / (813) 285-4445', url: 'https://rideemoto.com', note: 'Literally in Mango Key’s 33316 zip code — check if they stock seated ≤20 mph scooters alongside e-bikes & trikes.' }
    ]
  },
  {
    id: 'moped-ebike',
    section: 'land-nolicense',
    partLabel: 'Part 2 · License-Free Land',
    tierBadge: 'Tier 3 · 1- & 2-Seater Moped E-Bike',
    name: 'Moped-Style Fat-Tire E-Bikes (1-Seater & 2-Seater Bench — RadRunner Plus)',
    tagline: 'Looks like a coastal mini-motorcycle/Vespa, carries 2 adults on the RadRunner Plus bench, and needs ZERO driver’s license!',
    categories: ['no-license', 'multi-person'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (Fla. Stat. § 316.20655 · Class 2 E-Bike: pedals + ≤750W + ≤20 mph throttle)',
    capacity: '1–2 adults (RadRunner Plus has a built-in rear passenger bench + footpegs!)',
    legality: 'Legal on all Green & Yellow routes on Map 1 (Harbor Beach, Pier 66, Marriott, A1A roadway bike lane, Las Olas protected lanes). NO riding on the red wave-wall beach sidewalk, sand, or 17th St Causeway drawbridge.',
    babySafety: 'Adults / older teens; helmets strongly recommended (legally mandatory under age 16 per § 316.2065).',
    price: '~$35–$50/day multi-bike promos (Fun E Ride) up to ~$250–$425/week depending on vendor & model',
    distanceFromMangoKey: 'HUGE local bonus: Fun E Ride operates right out of Pier Sixty-Six — an 8-min walk from Mango Key — with free drop-off/pickup!',
    tradeoffs: 'Heavier to lift than standard bikes and cannot ride on crowded beach/Las Olas sidewalks (must stay in bike lane and lock up to walk). Unbeatable coastal style + 2-person seating without a license.',
    paragraphs: [
      'Under Fla. Stat. § 316.20655, because these fat-tire cruisers have functional pedals, ≤750W motors, and ≤20 mph throttles (Class 2 E-Bike), they require ZERO driver’s license — even though they look like a coastal Vespa/moped!',
      'Huge local win: Fun E Ride (funeride.com) operates right out of Pier Sixty-Six (8-minute walk from Mango Key) renting RadRunner Plus utility fat-tire e-bikes (Slide 1 — built-in rear passenger bench so you can carry a 2nd adult!) with free drop-off and pickup.'
    ],
    photos: [
      { src: 'photos/moped_radrunner_plus.jpg', caption: 'RadRunner Plus — Exact Moped-Style Fat-Tire E-Bike with Built-In Rear Passenger Bench (2 Adults!) Rented Near Pier 66' },
      { src: 'photos/moped_radrunner.jpg', caption: 'RadRunner Classic Blue — Low Step-Through Utility Fat-Tire E-Bike with Heavy Rear Deck' },
      { src: 'photos/moped_pedego_moto.jpg', caption: 'Pedego MOTO — Black Fat-Tire Moped-Style Banana-Seat E-Bike (No License Required Under FL Class 2 Law)' },
      { src: 'photos/moped_super73_s2.jpg', caption: 'Super73 S2 — Coastal Beach Cruiser Moped-Style Fat-Tire E-Bike' }
    ],
    vendorSuggestions: [
      { name: 'Fun E Ride (Pier Sixty-Six Hub — 8-min walk from Mango Key)', url: 'https://funeride.com/e-bikes/', note: 'Rents RadRunner Plus (2-seater banana bench!) & RadRover 6 Plus; beach & Riverwalk free drop-off/pickup; daily multi-bike promos ~$35–$50/day when available.' }
    ]
  },
  {
    id: 'stepthrough-ebike',
    section: 'land-nolicense',
    partLabel: 'Part 2 · License-Free Land',
    tierBadge: 'Tier 4 · Step-Through Cruiser E-Bike',
    name: 'Classic Step-Through E-Bikes (Aventon Pace / Level)',
    tagline: 'Best all-around personal ride from Mango Key — effortless 30–50 mi range for all 3 beaches, Pier 66, Bahia Mar & Birch State Park.',
    categories: ['no-license'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (Fla. Stat. § 316.20655 · Class 1/2/3 E-Bike ≤750W)',
    capacity: '1 adult per bike (rear cargo rack / basket on commuter models)',
    legality: 'Legal on all Green & Yellow routes on Map 1 — including Hugh Taylor Birch State Park’s shady 1.7-mi paved loop (Class 1 & 3 explicitly allowed!). Stay in A1A bike lane; dismount on red wave-wall beach sidewalk & crowded Las Olas sidewalks; NEVER bike 17th St Causeway drawbridge.',
    babySafety: 'Standard step-through e-bikes are solo adult rides (see Tier 5 Cargo E-Bike if mounting a certified child seat). Helmets mandatory under 16 (§ 316.2065).',
    price: '~$185–$425/week per bike (online tools often default to ~$99/day; 3-day family bundle ~$449 for up to 4 bikes; ask for custom 7-day weekly rates)',
    distanceFromMangoKey: 'Delivered charged straight to Mango Key’s driveway (1611 Seabreeze Blvd — within 3 miles of Las Olas = free delivery from select local fleets).',
    tradeoffs: 'Needs an outdoor 110V driveway outlet for overnight charging and heavy locks when parked at beach/restaurants. Handles 30–50 mi easily across all Green + Yellow routes on Map 1.',
    paragraphs: [
      'Easy step-through mounting, upright beach posture, and 30–50 mile battery range make classic Aventon step-through e-bikes the most versatile independent option for non-driving young adults at Mango Key.',
      'Reaches Harbor Beach Private Beach in 3 min, Pier Sixty-Six & Marriott in 4 min, Bahia Mar in 7 min, Main Beach (B2) in 12 min, Downtown Las Olas & Bombay Darbar in 12–18 min, and Hugh Taylor Birch State Park (B3) in 18–20 min.'
    ],
    photos: [
      { src: 'photos/ebike_ezebike_ftl.jpg', caption: 'EzeBike Fort Lauderdale Riders on Step-Through Fat-Tire Aventon E-Bikes by the Palm-Lined Beach' },
      { src: 'photos/ebike_aventon_pace.jpg', caption: 'Aventon Pace Step-Through Beach Cruiser E-Bike — Easy Mounting & Upright Posture' },
      { src: 'photos/ebike_aventon_level.jpg', caption: 'Aventon Level Step-Through Commuter E-Bike — Rear Cargo Rack, Fenders & Front Suspension' }
    ],
    vendorSuggestions: [
      { name: 'EzeBike Fort Lauderdale (Site)', phone: '(954) 698-4433', email: 'contact@ezebike.us', url: 'https://ezebike.us/fort-lauderdale-e-bike-rentals/', note: 'Free delivery & pickup within 3 mi of Las Olas (covers Mango Key!), SMITH MIPS helmets, heavy locks, phone mounts, on-call rescue van. PeekPro defaults to $99/day or $449 3-day family bundle — ask for custom 7-day weekly rate (open daily 7:30 AM–7:30 PM).' },
      { name: 'EzeBike Direct PeekPro Booking Calendar', url: 'https://book.peek.com/s/729aa2a2-65f0-4fe9-9ab9-92e8ee789b25/eB8A7', note: 'Direct online booking link for EzeBike Fort Lauderdale.' },
      { name: 'Big Cat Electric Bikes (Lauderdale-by-the-Sea)', phone: '(754) 206-3646 / Text (631) 316-2999', url: 'https://bigcatbikes.com', note: 'Verified $425/week rate (+$100 each way delivery, or negotiate multi-bike delivery).' },
      { name: 'Bike Dude Rentals (Pedal-Only Non-Electric Backup)', phone: 'Text (305) 889-4520', email: 'hello@bikeduderentals.com', url: 'https://bikeduderentals.com/', note: 'Standard beach cruisers ($125/wk) & 3-speed city bikes with baskets ($160/wk) — FREE delivery for 3+ day rentals.' }
    ]
  },
  {
    id: 'cargo-ebike',
    section: 'land-nolicense',
    partLabel: 'Part 2 · License-Free Land',
    tierBadge: 'Tier 5 · Long-Tail Cargo E-Bike',
    name: 'Long-Tail Cargo E-Bikes (Aventon Abound)',
    tagline: 'Low step-through beach-gear hauler with extended rear bench, safety rails & wheel skirts for a 2nd rider or child seat.',
    categories: ['no-license', 'multi-person'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (Fla. Stat. § 316.20655)',
    capacity: '1 driver + 1 rear passenger OR certified child seat + beach chairs/cooler/takeout',
    legality: 'Same Green & Yellow routes on Map 1 (Harbor Beach, Pier 66, A1A roadway bike lane). Dismount on crowded sidewalks; skip 17th St Causeway drawbridge.',
    babySafety: 'Can mount a certified rear child bike seat — under Fla. Stat. § 316.2065, a properly fitted helmet (16 C.F.R. 1203) is legally MANDATORY for any passenger under age 16 (and note babies must meet seat neck-strength/age minimums).',
    price: '~$250–$450/week (ask delivery e-bike fleets for cargo model availability)',
    distanceFromMangoKey: 'Delivered to Mango Key driveway by specialty e-bike outfitters (confirm stock ahead of holiday week).',
    tradeoffs: 'Longer frame than standard e-bikes (needs wider rack space to lock), but carries towels, cooler, takeout bags, or a 2nd rider with zero wobble.',
    paragraphs: [
      'Long-tail cargo e-bikes like the Aventon Abound pair a low step-through frame with an extended rear passenger bench, safety rails, and protective rear wheel skirts — carrying a 2nd rider, beach chairs, a cooler, or a certified rear child seat with zero wobble.',
      'Requires zero driver’s license under § 316.20655; mandatory helmet under age 16 per § 316.2065.'
    ],
    photos: [
      { src: 'photos/cargo_aventon_abound.jpg', caption: 'Aventon Abound Cargo E-Bike Lifestyle View with Extended Rear Passenger Bench & Safety Rails' },
      { src: 'photos/cargo_aventon_side.jpg', caption: 'Aventon Abound Cargo E-Bike Side Profile — Low Step-Through Frame & Rear Wheel Skirts' }
    ],
    vendorSuggestions: [
      { name: 'EzeBike / Local Aventon Dealers & FriendWithA', phone: '(954) 698-4433', url: 'https://ezebike.us/fort-lauderdale-e-bike-rentals/', note: 'Ask EzeBike or peer-to-peer FriendWithA if an Aventon Abound cargo model is available for Dec 26–Jan 2.' }
    ]
  },
  {
    id: 'surrey-3rider',
    section: 'land-nolicense',
    partLabel: 'Part 2 · License-Free Land',
    tierBadge: 'Tier 6 · No-License Options for 3+ Riders',
    name: 'Multi-Person Canopy Surrey Bikes (3–4 Adults + 2 Kids) & 3-Rider Mango Key Combos',
    tagline: 'BOTH ways to ride as a trio with ZERO license: iconic 4-wheel canopy Surreys on Hollywood Broadwalk OR a 3-rider Mango Key delivery combo!',
    categories: ['no-license', 'multi-person'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License',
    capacity: '3–4 adults pedaling together + 2 small kids in front basket (Surrey) OR 3 adults via 2-Seater + Solo E-Bike/Trike',
    legality: 'Surreys: 100% legal on the car-free 2.5-mile Hollywood Beach Broadwalk (NOT delivered to narrow Fort Lauderdale Beach sidewalks where bulky 4-wheel surreys are banned). Trio combos: Green/Yellow routes from Mango Key.',
    babySafety: 'Canopy Surrey front bench seats have lap straps for toddlers/kids (still supervise 1-year-old carefully); shaded roof canopy protects from sun!',
    price: 'Surreys: $25–$35 / 30 min or $35–$65 / hr (Hollywood Broadwalk) · 3-Bike Mango Key delivery bundle: ~$449 (3-day EzeBike bundle up to 4 bikes) or custom weekly quote',
    distanceFromMangoKey: 'Hollywood Broadwalk Surreys: reachable via Water Taxi Hollywood Express (F4/H2 → H1) or 20-min Uber. Trio e-bike combos: delivered right to 1611 Seabreeze Blvd!',
    tradeoffs: 'Fort Lauderdale mobile delivery fleets generally do NOT deliver bulky 4-wheel surreys to residential streets — treat the Surrey as a fun half-day Hollywood Broadwalk excursion, and use a RadRunner Plus (2-seater) + Step-Through E-Bike / E-Trike (or 3-bike bundle) for daily trio rides from Mango Key.',
    paragraphs: [
      '1. Pedaling together on ONE multi-person bike (3 to 4 adults + 2 kids in front basket): Canopy Surrey Bikes require ZERO driver’s license and are super fun — BUT Fort Lauderdale mobile delivery fleets generally do not deliver bulky 4-wheel surreys to residential streets (they are banned on narrow Fort Lauderdale Beach sidewalks). Instead, they are iconic on the car-free Hollywood Beach Broadwalk (Billy’s Rentals, Sun & Fun Cycles, Hollywood Beach Trikke: $25–$35 / 30 min or $35–$65 / hr) — reachable from Mango Key via the Water Taxi Hollywood Express or a 20-min Uber!',
      '2. Riding together from Mango Key as a trio (3 people): Pair 1 RadRunner Plus 2-Seater (Tier 3) + 1 Step-Through E-Bike or 3-Wheel E-Trike (Tier 4 or Tier 7), OR grab a 3-bike family delivery bundle from EzeBike (ezebike.us) delivered free straight to 1611 Seabreeze Blvd! (Note: Broward B-cycle public bikeshare is permanently closed.)'
    ],
    photos: [
      { src: 'photos/surrey_4seat_boardwalk.jpg', caption: '4-Wheel Multi-Person Canopy Surrey Bike on a Coastal Boardwalk — Fits 3 to 4 Adults Pedaling Together (+ Front Kid Basket), Zero License Needed' }
    ],
    vendorSuggestions: [
      { name: "Billy's Rentals / Sun & Fun Cycles / Hollywood Beach Trikke (Hollywood Broadwalk)", note: 'Walk-up 3–4 adult + 2 kid canopy Surrey bikes directly on the car-free Hollywood Beach Broadwalk ($25–$35/30m, $35–$65/hr).' },
      { name: 'EzeBike (3-to-4 Bike Family Bundle delivered to Mango Key)', phone: '(954) 698-4433', url: 'https://ezebike.us/fort-lauderdale-e-bike-rentals/', note: 'Lists $449 3-day family bundle for up to 4 e-bikes with free delivery to Harbor Beach.' },
      { name: 'Fun E Ride (Pier 66 RadRunner Plus 2-Seater)', url: 'https://funeride.com/e-bikes/', note: 'Pair a 2-seater RadRunner Plus with 1 solo e-bike or trike for effortless 3-person rides.' }
    ]
  },
  {
    id: 'electric-trike',
    section: 'land-nolicense',
    partLabel: 'Part 2 · License-Free Land',
    tierBadge: 'Tier 7 · Closest Feel to a Mini Beach Golf Cart!',
    name: '3-Wheel Adult Electric Trikes (Pedego Fat-Tire · Lectric XP · Big Cat)',
    tagline: 'Zero tipping risk, cushioned captain backrest, giant rear cargo trunk, 15–20 mph electric assist — sleek modern look, ZERO license!',
    categories: ['no-license'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (Fla. Stat. § 316.20655 · Class 2 E-Trike ≤750W)',
    capacity: '1 adult + huge rear trunk tub (Cloud of Goods also lists 2-seater electric trikes in FLL)',
    legality: 'Legal on Harbor Beach quiet streets, Pier 66, Marriott, Bahia Mar & A1A roadway bike lanes. Treated as a bicycle/e-bike (NOT an ADA sidewalk device) — must dismount on crowded sidewalks & Fort Lauderdale red wave-wall beach sidewalk.',
    babySafety: 'Zero tipping stress for riders who dislike balancing on 2 wheels; not for riding with an unrestrained baby.',
    price: '~$425/week verified (Big Cat + delivery) · check Cloud of Goods / Emoto / FriendWithA for 7-day quotes',
    distanceFromMangoKey: 'Delivered to Mango Key driveway (Emoto is in zip 33316; Big Cat delivers from Lauderdale-by-the-Sea; Cloud of Goods delivers FLL-wide).',
    tradeoffs: 'Wider wheelbase than a 2-wheel e-bike (watch tight bike racks and take turns smoothly), and still follows bike-lane rules rather than sidewalk pedestrian rules — yet delivers the closest self-driven feel to a personal beach golf cart without a driver’s license!',
    paragraphs: [
      'Closest self-driven feel to a mini beach golf cart without a driver’s license: zero tipping (3 wheels!), wide cushioned seat with backrest, massive rear trunk tub for beach gear or groceries, throttle + pedal assist up to 15–20 mph, and ZERO driver’s license under § 316.20655.',
      'As the photos of the Pedego Fat-Tire Trike and Lectric XP Trike show, modern 3-wheel electric trikes look sleek, coastal, and fun for younger adults too — not medical at all!'
    ],
    photos: [
      { src: 'photos/etrike_pedego_fat.jpg', caption: 'Pedego Fat-Tire Electric Trike — Beach Fat Tires, Captain Backrest Seat & Giant Rear Trunk Tub' },
      { src: 'photos/etrike_lectric_basket.jpg', caption: 'Lectric XP Trike — Modern Folding 3-Wheel Electric Trike with Backrest and Front/Rear Baskets' },
      { src: 'photos/etrike_lectric_side.jpg', caption: 'Younger Adults Cruising on Modern 3-Wheel Electric Trikes — Sleek Look, Zero Tipping Stress' },
      { src: 'photos/etrike_bigcat_ftl.jpg', caption: 'Big Cat Bikes Upright Beach-Cruiser Electric Trike with Giant Rear Wire Basket (Lauderdale-by-the-Sea)' }
    ],
    vendorSuggestions: [
      { name: 'Emoto Electric Vehicle Rental (3013 SE 5th St, FLL 33316)', phone: '(307) 699-7230 / (813) 285-4445', url: 'https://rideemoto.com', note: 'Same 33316 zip code as Mango Key — rents e-bikes, scooters, and 3-wheel electric trikes.' },
      { name: 'Big Cat Electric Bikes (Lauderdale-by-the-Sea)', phone: '(754) 206-3646 / Text (631) 316-2999', url: 'https://bigcatbikes.com', note: 'Verified $425/week rate on upright electric trikes (+$100 each way delivery, or negotiate 2-unit drop-off).' },
      { name: 'Cloud of Goods (FLL)', phone: '(407) 545-3103', url: 'https://www.cloudofgoods.com/ft-lauderdale-fl', note: 'Lists 2-seater electric trikes for Fort Lauderdale delivery; verify holiday stock.' },
      { name: 'Pedego & FriendWithA', note: 'Additional local/peer-to-peer avenues to check for Pedego Fat-Tire or Lectric XP Trike multi-day requests.' }
    ]
  },
  {
    id: 'ada-mobility-scooter',
    section: 'land-nolicense',
    partLabel: 'Part 2 · License-Free Land',
    tierBadge: 'Tier 8 · Best for 1–2 Older Adults',
    name: 'ADA 3-Wheel & 4-Wheel Electric Mobility Scooters (+ Free Beach Wheelchairs)',
    tagline: 'The pedestrian legal superpower: 100% legal on EVERY sidewalk, Pier 66, Marriott, Las Olas, malls & hotel lobbies!',
    categories: ['no-license', 'older-adults'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (ADA Pedestrian Classification)',
    capacity: '1 seated adult per scooter (recommend Qty 2 for your 1–2 older adults)',
    legality: '100% LEGAL ON EVERY SIDEWALK — Pier Sixty-Six, Marriott, Harbor Beach, Las Olas Blvd sidewalks, malls, and hotel lobbies where e-bikes & e-trikes must dismount! (Note: On Water Taxi, non-folding motorized scooters can only board at F4 Hilton Marina for a ~3-hr scenic loop; folding models fit in Uber XL / SUV trunks!)',
    babySafety: 'Ultra-stable 3- or 4-wheel low-speed cruising (~4–5 mph) ideal for older adults; check rider weight limit carefully before choosing Ultra Light vs. Lightweight!',
    price: '~$300–$380/week each (~$600–$760 for 2 scooters/wk) · Free balloon-tire beach wheelchairs at Sebastian St Beach (or ~$150–$225/wk delivered)',
    distanceFromMangoKey: 'Delivered straight to Mango Key’s driveway (1611 Seabreeze Blvd) — specify check-in window (Dec 26 after 4:00 PM / pickup Jan 2 by 10:00 AM, do NOT drop on Dec 25!).',
    tradeoffs: 'CRITICAL SPEC CATCH: Cloud of Goods Ultra Light (#341) has a strict 200-lb (91 kg) max weight limit, 6–8 mi range, 47.5-lb heaviest piece & smaller FLL stock (152 deliveries). Their Lightweight (#63) STILL disassembles cleanly into a car/Uber/SUV trunk (heaviest piece ~30–35 lbs), supports ~250–300 lbs with longer range, and has 5× deeper local stock (825 deliveries)! Cannot drive on soft beach sand — pair with FREE beach wheelchairs or Mobi-Mats.',
    paragraphs: [
      'The Legal Superpower: Treated as pedestrians under ADA law → 100% legal on EVERY sidewalk (Pier Sixty-Six, Marriott, Harbor Beach, Las Olas Blvd sidewalks, malls, hotel lobbies) where e-bikes and trikes must dismount!',
      'Spec comparison before booking: Ask for a folding/disassembling travel model so it fits cleanly into an Uber XL or SUV trunk. Ultra Light (#341) caps out at 200 lbs / 6–8 mi range (smaller stock), whereas Lightweight (#63) still fits in a standard car trunk with ~250–300 lb capacity, longer range, and 5× deeper Fort Lauderdale stock — book 2× Ultra Light ONLY if both riders are well under 200 lbs, otherwise book 2× Lightweight (or 1 of each!).',
      'Soft Sand Bonus: Fort Lauderdale Ocean Rescue lends balloon-tire beach wheelchairs FREE at Sebastian Street Beach (954) 828-4595 (or rent one delivered to Mango Key for ~$150–$225/wk via Cloud of Goods). Hollywood Beach Broadwalk also has roll-out Mobi-Mats and free beach wheelchairs.'
    ],
    photos: [
      { src: 'photos/scooter_lightweight.jpg', caption: 'Cloud of Goods 3-Wheel and 4-Wheel Lightweight Mobility Scooters on a Sunny Beach Boardwalk (Trunk-Disassembly, ~250–300 lb cap, 5× deeper FLL stock)' },
      { src: 'photos/scooter_ultralight.jpg', caption: 'Cloud of Goods Compact Folding Ultra Light Travel Mobility Scooters on a City Sidewalk (200-lb limit, 6–8 mi range, folds into Uber XL/SUV trunks)' }
    ],
    vendorSuggestions: [
      { name: 'Cloud of Goods — Ultra Light Compact Scooter (#341)', phone: '(407) 545-3103', url: 'https://www.cloudofgoods.com/ft-lauderdale-fl/mobility-rentals/ultra-light-mobility-scooter-341', note: '200-lb max limit, 6–8 mi range, 47.5-lb heaviest piece, 152 FLL deliveries. Add delivery note: "Deliver Dec 26 AFTER 4:00 PM (do NOT drop Dec 25) / pick up Jan 2 by 10:00 AM, include 2 chargers."' },
      { name: 'Cloud of Goods — Lightweight Trunk-Fit Scooter (#63)', phone: '(407) 545-3103', url: 'https://www.cloudofgoods.com/ft-lauderdale-fl/mobility-rentals/lightweight-mobility-scooter-63', note: 'Disassembles into standard car/Uber/SUV trunk (heaviest piece ~30–35 lbs), ~250–300 lb cap, 5× deeper local FLL stock (825 deliveries).' },
      { name: 'Cloud of Goods — All Fort Lauderdale Scooters', url: 'https://www.cloudofgoods.com/ft-lauderdale-fl/mobility-scooter-rentals', note: 'Full Fort Lauderdale mobility scooter catalog (also carries delivered beach wheelchairs ~$150–$225/wk).' },
      { name: 'Scootaround (Fort Lauderdale / Port Everglades)', phone: '(888) 441-7575', url: 'https://scootaround.com/en/fort-lauderdale', note: 'Huge Port Everglades / FLL fleet of transportable folding 3- and 4-wheel scooters (~$250–$350/wk each).' },
      { name: 'Mobility City (Broward / FLL)', phone: '(561) 867-6395 / (800) 306-0133', url: 'https://mobilitycity.com', note: 'Local South Florida white-glove home delivery & setup.' },
      { name: 'Special Needs at Sea (Port Everglades Hub)', phone: '(800) 513-4515 / (954) 585-0575', url: 'https://specialneedsatsea.com', note: 'Based right in Fort Lauderdale near Port Everglades with deep scooter inventory.' },
      { name: 'Fort Lauderdale Ocean Rescue (FREE Beach Wheelchairs)', phone: '(954) 828-4595', note: 'Free balloon-tire beach wheelchairs at Sebastian Street Beach.' }
    ]
  },

  // ===================== PART 3: STANDARD JET SKIS (ALL 7 PHOTOS) =====================
  {
    id: 'standard-jetski',
    section: 'jetski-docks',
    partLabel: 'Part 3 · Standard Jet Skis (PWCs)',
    tierBadge: 'All 5 PWC Classes · 7 Real Photos',
    name: 'Standard Jet Skis / Personal Watercraft (1–2 Adults, Ocean & Intracoastal)',
    tagline: 'Unbeatable 1–2 hr midday adrenaline rush (zero driver’s license!) — walk 9 min to ocean waves OR 10-min Uber to calm open-throttle Intracoastal.',
    categories: ['no-license', 'multi-person', 'water'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (Fla. Stat. § 327.395 · ID + $10–$13 online boater quiz if born ≥1988)',
    capacity: '1–2 adults comfortably on Standard/Luxury 3-Seaters (~350–500 lb combined; 2nd rider +$10 at Jet Ski FL; swap drivers if both pass quiz!)',
    legality: 'STRICT FLORIDA SUNSET BAN (§ 327.39(3)): Legal ~6:36 AM to ~6:06 PM in late Dec ONLY (illegal 30 min after sunset even with lights!). 5-mph No-Wake zones in South Intracoastal yacht canals; open throttle north of Sunrise Blvd (P3) or offshore ocean box (P1).',
    babySafety: 'NOT for a 1-year-old baby. Mandatory USCG life vests, swimwear, constant water spray, small waterproof glovebox only. Most hourly rentals forbid tying up unattended at restaurants.',
    price: 'Hourly: $125–$160/hr (+$15 fuel, +$10 2nd rider) · 2–3 sessions/wk = ~$300–$450 | Full-week private delivery + nearby Harbor Beach dock = ~$3,000–$5,000+ (quote-only)',
    distanceFromMangoKey: 'P1 Harbor Beach Marriott (Atlantic Ocean): 9-min walk (713 m) / 4-min e-bike! · P3 GalleryONE (Calm Intracoastal): 10-min Uber ($14–$18) or Water Taxi F8.',
    tradeoffs: 'Be crystal clear on the mental model: a Jet Ski is a thrilling 1–2 hour water-sports activity, NOT a dry dinner/bar commuter! You wear swimwear + life vest, get sprayed wet, cannot legally ride past ~6:06 PM, and hourly shops prohibit unattended restaurant docking. For full-week dock storage near Mango Key, see the Objective Dock & Vendor Ledger directly below.',
    paragraphs: [
      'All 5 PWC classes pictured below: (1) Standard 3-Seater Touring (Sea-Doo GTI 130 / Yamaha VX — #1 FLL workhorse, stable, great solo or 2-up); (2) Luxury/Performance 3-Seater (Sea-Doo GTX / Yamaha FX SVHO — widest hull, smoothest in chop, larger front dry bin); (3) Beach-Launch Ocean Skis (walk 9 min to Marriott sand!); (4) Compact Rec-Lite 2-Up (Sea-Doo Spark — playful, lighter, bouncier, minimal storage); and (5) Stand-Up Stunt Ski (Yamaha SuperJet — DO NOT rent for touring; athletic standing stunt machine with zero seat).',
      'Can you take someone else? YES — 3-seater touring skis comfortably carry 2 adults (only +$10 at Jet Ski FL), and you can even swap drivers mid-ride as long as both riders complete the $10–$12.99 online Florida Temporary Boater Safety quiz (if born 1988+).',
      'WFH / Daily Rhythm Tip: Hourly 1–2 hr sessions fit seamlessly into remote-work days (e.g., 12–2 PM lunch break or 2:30 PM wrap-up): walk 9 min to P1 or hop a 10-min Uber to P3, blast around with zero refueling/knot-tying/overnight-slip hassle, and be back showered and dry before sunset dinner!'
    ],
    photos: [
      { src: 'photos/pwc_seadoo_gti.jpg', caption: 'Standard 3-Seater Touring Rental (Sea-Doo GTI 130 / Yamaha VX Class) — #1 Fort Lauderdale Rental Workhorse' },
      { src: 'photos/pwc_seadoo_gtx_action.jpg', caption: 'REALITY CHECK: Two Adults Riding 2-Up on a Sea-Doo GTX — Mandatory Life Vests, Swimwear & Constant Water Spray' },
      { src: 'photos/pwc_waverunner_2up.jpg', caption: 'Luxury / High-Performance 3-Seater (Yamaha FX Cruiser SVHO) at Sunset — Widest Hull & Legal Sunset Curfew Reminder (~6:06 PM)' },
      { src: 'photos/jetski_ftl_1.jpg', caption: 'Actual Fort Lauderdale Intracoastal Floating Rental Dock (Jet Ski FL at GalleryONE) — 7 Skis Lined Up Ready to Ride' },
      { src: 'photos/pwc_ocean_action.jpg', caption: 'Three Personal Watercraft Pulled Up on a Beach Shoreline — Real Beach-Launch Style (like P1 Marriott)' },
      { src: 'photos/pwc_seadoo_spark.jpg', caption: 'Compact Rec-Lite 2-Up (Sea-Doo Spark) — Lighter, Bouncier, Playful Solo or 2 Light Riders, Minimal Storage' },
      { src: 'photos/pwc_yamaha_superjet.jpg', caption: 'NOT For Cruising: Stand-Up Stunt Jet Ski (Yamaha SuperJet) — Zero Seat, Standing Athletic Stunt Machine' }
    ],
    vendorSuggestions: [
      { name: 'Lustré Watersports (Advertises Daily / Weekly / Monthly Delivery)', phone: '+1 (786) 850-6489', email: 'info@lustrewatersports.com', url: 'https://lustrewatersports.com/', note: 'Quote-only weekly private residence/dock delivery + hourly guided skis from $150/hr. Confirm unsupervised riding & lift/fender rules.' },
      { name: 'Aqua Flight (Yacht Toys + PWCs + Floating Docks by the Week!)', phone: '+1 (754) 300-1964', email: 'info@aqua-flight.com', url: 'https://aqua-flight.com/fort-lauderdale-yacht-charter-toy-rentals', note: '224 SW 33rd St — rents Jet Skis AND modular floating platforms/docks for 4h / full day / whole week (quote-only). Ask if they deploy a PWC + floating port to a residential Harbor Beach slip without a yacht.' },
      { name: 'Jet Ski FL (GalleryONE Intracoastal Dock P3 + Delivery)', phone: '(954) 383-8724', url: 'https://www.jetskifl.com/jet-ski-delivery-service-in-fort-lauderdale/', note: '2670 E Sunrise Blvd: $125/hr (+$15 fuel, +$10 2nd rider, $300 dep, 2.5-mi fast zone). Delivery page: retail rate + $250/ski round-trip with instructor.' },
      { name: 'BouYah / Aloha Watersports (Harbor Beach Marriott — 9-min walk!)', note: '3030 Holiday Dr: oceanfront WaveRunners (~$130–$160/hr), kayaks, paddleboards, parasailing right off the sand.' },
      { name: 'Blue Moon Outdoor Adventures (George English Park)', note: '1101 Bayview Dr: authorized city-park vendor for guided Jet Ski tours, kayaks, paddleboards & water bikes.' },
      { name: 'Official Florida Temporary Boater Quiz (Boat-Ed)', url: 'https://www.boat-ed.com/florida/rental/', note: '$12.99 FWC-approved online quiz (valid 90 days) for any rider born on/after Jan 1, 1988.' }
    ]
  },

  // ===================== PART 5: LICENSED-DRIVER FLEET & CHAUFFEUR OPTIONS =====================
  {
    id: 'golf-cart-6seat',
    section: 'licensed-fleet',
    partLabel: 'Part 5 · Licensed-Driver Fleet',
    tierBadge: '6-Seater Street-Legal LSV',
    name: '6-Passenger Street-Legal Golf Cart (LSV)',
    tagline: 'Breezy open-air Harbor Beach, Pier 66 & A1A beach shuttle — licensed relative drives up to 5 non-drivers + beach gear!',
    categories: ['licensed', 'multi-person'],
    licenseLevel: 'bad',
    licenseLabel: 'FULL Driver’s License Required (Fla. Stat. § 316.2122 · U.S. or eligible foreign license § 322.04 · typically age 21+/25+ + auto insurance · NO learner’s permits!)',
    capacity: '6 people max (2 front + 2 mid forward-facing + 2 rear-facing bench with fold-down cargo deck)',
    legality: 'ONLY posted ≤35 mph roads (20–25 mph top speed): Harbor Beach (25 mph, ~2m), Pier 66 (~2m), B Ocean / Bahia Mar (30 mph, 2–4m), Las Olas Beach & Blvd (25–35 mph, 5–10m). Technically legal on steep 35-mph 17th St Causeway drawbridge but NOT recommended in port traffic. STRICTLY ILLEGAL on US-1/Federal Hwy (40–45 mph), I-95, FLL Airport, Miami, sidewalks, bike lanes, or beach sand. Must park in normal car spots; full Florida DUI & open-container laws apply.',
    babySafety: 'STRICT FL CAR-SEAT LAW (§ 316.613): No lap riding! Ages 0–3 MUST be in a federally approved rear-facing car seat. 6-seat golf carts typically have 2-point lap belts on Row 2 (no LATCH, open sides — NEVER install on rear-facing back bench!). Many parents push the stroller 9–11m while the cart hauls chairs, cooler & extra adults.',
    price: 'Latitude Key: $150/day × 7 = $1,050/wk (1d $195 · 2d $185/d · 3d $175/d · 4d $165/d) + tax/fees + $250 ref. deposit (non-refundable once paid) | Local third-party fleets: ~$700–$950/wk + delivery',
    distanceFromMangoKey: 'Delivered fully charged & sanitized right to Mango Key’s 6-car driveway (4:00 PM Dec 26 → 10:00 AM Jan 2). Plugs into standard 110V wall outlet overnight (~25–40 mi lithium range).',
    tradeoffs: 'Won’t fit all 10 people at once (6 max), can’t cross onto highways/Miami/airport, and requires licensed drivers — but shines as a 2-minute Harbor Beach shuttle hauling 4 beach chairs, cooler, and grandparents/adults while younger adults stroll or e-bike.',
    paragraphs: [
      'Under Fla. Stat. § 316.2122, a street-legal golf cart is a titled, plated Low-Speed Vehicle (LSV) with a 17-digit VIN, Florida license plate, headlights, brake lights, turn signals, mirrors, windshield, seatbelts, and overhead LED Bluetooth soundbar.',
      'Where it genuinely shines for 9 adults + 1 baby: (1) Zero-effort 2-minute beach shuttle — load 4 beach chairs (included at Mango Key), cooler, towels & 4–5 adults, drop at the sand in 2 min, zip back in 2 min for the rest; (2) Fun breezy Harbor Beach, Pier Sixty-Six & A1A coastal runs. Remember you can also compare full-week ($1,050) vs. 3–4 prime beach days ($525–$660) if holiday rules allow partial stays.'
    ],
    photos: [
      { src: 'photos/lk_golf_cart_2.jpg', caption: 'Latitude Key 6-Passenger Street-Legal Golf Cart (Front 3/4) — Lifted Electric LSV with Windshield, Mirrors, Headlights, Lap Belts & Shaded Canopy ($1,050/week)' },
      { src: 'photos/lk_golf_cart_3.jpg', caption: 'Latitude Key 6-Passenger Street-Legal Golf Cart (Rear 3/4) — Florida License Plate, Slow-Moving Triangle, Rear-Facing Bench / Fold-Down Deck & Overhead Bluetooth Soundbar' },
      { src: 'photos/lk_golf_card.jpg', caption: 'Latitude Key 6-Passenger Golf Cart Loaded for the Beach — Floats on Roof Rack & Beach Gear on Rear Deck' },
      { src: 'photos/lk_golf_banner.png', caption: 'Latitude Key 6-Passenger Golf Cart Panoramic Beachside View — Open-Air Coastal Cruiser Under the Palms' }
    ],
    vendorSuggestions: [
      { name: 'Latitude Key In-House Fleet (Mango Key’s Property Manager)', email: 'reservations@latitudekey.com', url: 'https://latitudekey.com/amenities/street-legal-golf-cart/', note: '$150/day entire stay ($1,050/wk + tax/fees, $250 ref. dep., non-refundable). Arrives in Mango Key’s driveway at 4:00 PM Dec 26, picked up 10:00 AM Jan 2. Confirm foreign-license acceptance & exact 2-pt vs. 3-pt seatbelts in writing.' },
      { name: 'Ocean Golf Car Rental (6500 Powerline Rd, FLL — Open 7 Days)', phone: '(954) 500-5400', url: 'https://oceangolfcarrental.com/', note: '6-passenger electric or gas ICON street-legal carts with soundbars; delivers to Fort Lauderdale / Harbor Beach.' },
      { name: 'Ocean Golf Car Rental — Direct Online FareHarbor Booking', url: 'https://fareharbor.com/embeds/book/oceangolfcarrental/?full-items=yes&flow=887242', note: 'Direct online booking calendar for Ocean Golf Car Rental.' },
      { name: 'Fort Lauderdale Golf Cart Rentals', phone: '(954) 826-0632', url: 'https://fortlauderdalegolfcartrentals.com/', note: 'Local 6-passenger street-legal electric carts (~$700–$950/wk range) with scheduled drop-off/pickup.' },
      { name: 'Street Legal Golf Cars', url: 'https://streetlegalgolfcars.com/', note: 'Star EV / multi-passenger street-legal electric fleet serving Fort Lauderdale beach corridors.' }
    ]
  },
  {
    id: 'blue-moke-4seat',
    section: 'licensed-fleet',
    partLabel: 'Part 5 · Licensed-Driver Fleet',
    tierBadge: '4-Seater Open-Air Moke LSV',
    name: 'Exclusive Blue Moke (4-Passenger Electric Beach Cruiser LSV)',
    tagline: 'Iconic open-sided electric Moke America with Bimini top & 3-point shoulder/lap seatbelts — stylish, but only 4 seats.',
    categories: ['licensed', 'multi-person'],
    licenseLevel: 'bad',
    licenseLabel: 'FULL Driver’s License Required (Fla. Stat. § 316.2122 · NO learner’s permits)',
    capacity: '4 people max (2 front + 2 rear bench)',
    legality: 'Same LSV rules as golf cart: ≤35 mph roads only (20–25 mph max), full DUI/open-container & car parking rules, NO US-1/I-95/Miami/sidewalks/sand.',
    babySafety: 'Visibly equipped with 3-point shoulder + lap belts mounted on the roll bar (easier rear-facing car-seat install than 2-point lap belts, though still open-sided with no doors).',
    price: 'Latitude Key: $200/day × 7 = $1,400/wk (1d $300 · 2d $275/d · 3d $250/d · 4d $225/d) + tax/fees + $250 ref. deposit (non-refundable)',
    distanceFromMangoKey: 'Delivered directly to Mango Key driveway at 4:00 PM Dec 26 → picked up 10:00 AM Jan 2.',
    tradeoffs: 'Honest verdict for a 10-person family: looks awesome in photos, but paying $350 MORE than the 6-seater golf cart ($1,400 vs. $1,050) to LOSE 2 seats (4 seats vs. 6) makes little practical sense for 9 adults + 1 baby.',
    paragraphs: [
      'Electric Moke America open-air cruiser featuring open sides, a Bimini shade canopy, full windshield with wipers, and 3-point shoulder/lap seatbelts on the roll bar.',
      'Same ≤35 mph local street limits as the 6-passenger golf cart, at a higher daily rate with 2 fewer seats.'
    ],
    photos: [
      { src: 'photos/lk_golf_cart_1.jpg', caption: 'Latitude Key Exclusive Blue Moke — 4-Passenger Electric Moke America with Open Sides, Bimini Canopy, Windshield Wipers & 3-Point Seatbelts ($1,400/week)' }
    ],
    vendorSuggestions: [
      { name: 'Latitude Key In-House Fleet', email: 'reservations@latitudekey.com', url: 'https://latitudekey.com/amenities/street-legal-golf-cart/', note: '$200/day entire stay ($1,400/wk) — same booking page as the 6-seater golf cart.' }
    ]
  },
  {
    id: 'minivan-7seat',
    section: 'licensed-fleet',
    partLabel: 'Part 5 · Licensed-Driver Fleet',
    tierBadge: '7–8 Seat Full Highway Car',
    name: '7-Passenger Toyota Sienna Minivan (Self-Drive)',
    tagline: '$50 CHEAPER per week than the golf cart ($1,000/wk) — with A/C, real LATCH car-seat anchors, Publix runs & full Miami/I-95 range!',
    categories: ['licensed', 'multi-person'],
    licenseLevel: 'bad',
    licenseLabel: 'FULL Driver’s License Required (Age 25+ · U.S. or eligible foreign license § 322.04)',
    capacity: '7–8 people + luggage / folded stroller / folding mobility scooters',
    legality: '100% highway-legal everywhere — 17th St Causeway to Publix/Whole Foods, FLL & MIA airports, I-95, Hollywood Broadwalk, Aventura & Miami / South Beach.',
    babySafety: 'GOLD STANDARD for a 1-year-old: enclosed A/C cabin, side airbags, and factory LATCH anchors for rock-solid rear-facing car-seat installation.',
    price: 'Latitude Key: $1,000/week special ($250/day 2-day min; $135/day after 7d) + tax/fees + $250 ref. deposit (or compare standard FLL airport car rentals)',
    distanceFromMangoKey: 'Delivered directly to Mango Key driveway (6-car parking capacity!).',
    tradeoffs: 'Less open-air "vacation golf-cart" vibe than an LSV, but dramatically more versatile for hot afternoons, rain, groceries, airport runs, folding ADA mobility scooters, and Miami day trips.',
    paragraphs: [
      'The surprisingly smart alternative to compare against the golf cart: Latitude Key’s 7-passenger Toyota Sienna Minivan is $1,000/week — $50 cheaper than the 6-seater golf cart!',
      'It fits a real rear-facing car seat safely with LATCH, has A/C for hot afternoons or rain, easily swallows folded travel mobility scooters + stroller, handles FLL airport pickups, crosses the 17th St bridge to Publix effortlessly, and drives straight to Miami / South Beach.'
    ],
    photos: [
      { src: 'photos/lk_minivan.jpg', caption: 'Latitude Key 7-Passenger Toyota Sienna Minivan ($1,000/week — $50 Cheaper Than the Golf Cart, with A/C, LATCH Car-Seat Anchors & Miami/Highway Range)' }
    ],
    vendorSuggestions: [
      { name: 'Latitude Key Minivan Add-On', email: 'reservations@latitudekey.com', url: 'https://latitudekey.com/amenities/mini-van/', note: '$1,000/week weekly special, $250 refundable deposit, min driver age 25+.' },
      { name: 'Standard FLL Airport Car Rental Agencies (Hertz / Enterprise / Avis / Turo)', note: 'Always compare FLL airport minivan/SUV weekly rates as well if driving directly from FLL.' }
    ]
  },
  {
    id: 'vip-sprinter-13seat',
    section: 'licensed-fleet',
    partLabel: 'Part 5 · Chauffeur Fleet',
    tierBadge: 'Fits ALL 10 · Zero Family Driving!',
    name: '13-Passenger VIP Chauffeur Mercedes Sprinter',
    tagline: 'Private chauffeur-driven luxury van that fits the ENTIRE 10-person family together — nobody drives, everyone enjoys drinks!',
    categories: ['no-license', 'licensed', 'multi-person', 'older-adults'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO License Needed for Any Guest (Professional Chauffeur Drives!)',
    capacity: 'Up to 13 people (fits all 9 adults + 1 baby + stroller/luggage in ONE vehicle!)',
    legality: 'Full highway & city charter — FLL / MIA airport transfers, Las Olas dinners, New Year’s Eve nights out, Miami / South Beach, or Delray (2-hr min to Delray).',
    babySafety: 'Spacious enclosed luxury leather cabin with seatbelts for car-seat installation; confirm rear-facing car-seat compatibility/availability ahead of time.',
    price: '$295 first hour + $250 per additional hour (quoted per trip)',
    distanceFromMangoKey: 'Door-to-door pickup right at Mango Key’s driveway (1611 Seabreeze Blvd).',
    tradeoffs: 'Hourly charter pricing makes it ideal for milestone nights (New Year’s Eve dinner, Miami evening out, or airport arrival/departure) rather than quick 5-minute daily errands.',
    paragraphs: [
      'When you want all 9 adults + 1 baby arriving together in style with zero designated-driver stress — especially on New Year’s Eve, Miami dinners, or group airport runs — a chauffeured 13-passenger VIP Mercedes Sprinter handles everyone in one cabin.',
      'Features leather captain seating, TV, surround sound, and door-to-door pickup right at Mango Key.'
    ],
    photos: [
      { src: 'photos/lk_sprinter.jpg', caption: 'Latitude Key 13-Passenger VIP Chauffeur Mercedes Sprinter Exterior ($295 1st hr / $250 extra hr — Fits All 10 Together!)' },
      { src: 'photos/lk_mercedes_in.jpg', caption: 'Latitude Key 13-Passenger VIP Mercedes Sprinter Luxury Cabin Interior — Leather Captain Seats, TV & Surround Sound' }
    ],
    vendorSuggestions: [
      { name: 'Latitude Key VIP Sprinter Charter', email: 'reservations@latitudekey.com', url: 'https://latitudekey.com/amenities/13-passenger-vip-mercedes/', note: '$295 first hour / $250 per additional hour; 2-hr min to Delray; covers FLL, MIA & Miami.' },
      { name: 'Local Fort Lauderdale Sprinter / Limo Services (e.g., iLimo)', note: 'Compare private Sprinter & car-seat-equipped chauffeur quotes for NYE / Miami evenings.' }
    ]
  },

  // ===================== PART 6: WALKING, FREE & PUBLIC TRANSIT, ON-DEMAND RIDES & DELIVERY =====================
  {
    id: 'walking-mango-key',
    section: 'transit-rides',
    partLabel: 'Part 6 · Car-Free & Public Transit',
    tierBadge: 'Zero-Cost Out-the-Door',
    name: 'Pure Walking From Mango Key (Harbor Beach)',
    tagline: '8 verified walkable spots within 10 minutes on flat, safe, quiet residential streets + private beach access.',
    categories: ['no-license', 'free-transit', 'older-adults'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO License Needed',
    capacity: 'All 10 people (stroller-friendly flat Harbor Beach sidewalks)',
    legality: 'Flat sidewalks & quiet residential Harbor Beach streets to private Surf Club beach gate, Pier Sixty-Six Marina, Marriott, B Ocean & Bahia Mar.',
    babySafety: 'Ideal for pushing the 1-year-old in a stroller with zero car-seat hassle.',
    price: 'FREE',
    distanceFromMangoKey: '5–6 min Private Harbor Beach · 8–9 min Pier Sixty-Six (4 restaurants + Water Taxi F5 + Fun E Ride) · 9–10 min Harbor Beach Marriott (Starbucks, 3 restaurants, Ocean Jet Skis P1) · 12 min B Ocean Resort · 16–17 min Bahia Mar.',
    tradeoffs: 'Main Fort Lauderdale Beach strip (B2) and Downtown Las Olas / Bombay Darbar are too far to walk comfortably in Florida sun — pair walking with e-bikes, Water Taxi F5, LauderGO!, or Uber.',
    paragraphs: [
      'Mango Key puts 8 verified spots within a 10-minute walk on calm, gated-feel Harbor Beach streets — including the private beach (5–6 min), Pier Sixty-Six Marina’s 4 waterfront restaurants & Water Taxi F5 (8–9 min), and Harbor Beach Marriott’s Starbucks, 3 restaurants & ocean Jet Skis (9–10 min).',
      'Stretching to 12–17 minutes reaches B Ocean Resort (Salty Siren, Wreck Bar) and Bahia Mar (Marina Village Food Hall & EcoBoats).'
    ],
    photos: [],
    vendorSuggestions: []
  },
  {
    id: 'water-taxi-f5',
    section: 'transit-rides',
    partLabel: 'Part 6 · Car-Free & Public Transit',
    tierBadge: 'Scenic Boat Hop-On / Hop-Off',
    name: 'Fort Lauderdale Water Taxi — Stop F5 Pier Sixty-Six',
    tagline: 'Board an 8–9 min walk from Mango Key for scenic Intracoastal transit to Las Olas, Beach, Galleria, Birch Park, Shooters & Hollywood Broadwalk!',
    categories: ['no-license', 'free-transit', 'multi-person', 'water', 'older-adults'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO License & ZERO Boater Quiz (Captained Public Boat!)',
    capacity: 'Fits entire 10-person group together easily!',
    legality: 'Captained hop-on/hop-off Intracoastal ferry running daily 10:00 AM – 10:00 PM every 30–45 min. Stops include F2 Las Olas, F4/H2 Hilton Marina, F5 Pier Sixty-Six, F6 Bahia Mar, F7 Beach, F8 Galleria, F9 Birch State Park, F10 Shooters, plus Hollywood Express to H1 Hollywood Broadwalk (every ~2 hrs via F4/H2).',
    babySafety: 'Kids under 5 ride FREE! Folded strollers welcome at EVERY stop. Note for older adults: non-folding motorized mobility scooters can ONLY board at Stop F4 (Hilton Marina) for a ~3-hr scenic loop.',
    price: '$32–$38 all-day hop-on/hop-off · $25 evening pass (5:00–10:00 PM) · Kids under 5 FREE',
    distanceFromMangoKey: 'Stop F5 (Pier Sixty-Six) is an 8–9 minute flat walk (678 m) from 1611 Seabreeze Blvd!',
    tradeoffs: 'Scenic leisurely pace (not a 5-minute express Uber) and stops run every 30–45 min (Hollywood Express every ~2 hrs). Doubles as a narrated "Millionaire’s Row" yacht tour AND practical waterfront restaurant transport!',
    paragraphs: [
      'Boarding right at Stop F5 (Pier Sixty-Six, 8–9 min walk / 678 m from Mango Key), the Fort Lauderdale Water Taxi runs daily 10 AM – 10 PM every 30–45 minutes — $32–$38 all-day hop-on/hop-off, $25 evening (5–10 PM), and kids under 5 FREE (folded strollers welcome at every stop!).',
      'Connects directly to Las Olas (F2), Fort Lauderdale Beach (F7), Galleria Mall (F8), Hugh Taylor Birch State Park (F9), Shooters Waterfront (F10), and the Hollywood Broadwalk (H1) via Hilton Marina (F4/H2). Important accessibility note: non-folding motorized scooters can only board at F4 Hilton Marina for a ~3-hour scenic loop.'
    ],
    photos: [],
    vendorSuggestions: [
      { name: 'Fort Lauderdale Water Taxi (Official)', url: 'https://watertaxi.com/', note: 'Buy tickets online or onboard at Stop F5 (Pier Sixty-Six); check holiday/NYE schedules.' }
    ]
  },
  {
    id: 'laudergo-transit',
    section: 'transit-rides',
    partLabel: 'Part 6 · Car-Free & Public Transit',
    tierBadge: 'FREE City Shuttles & $2 Bus',
    name: 'FREE LauderGO! Micro Mover, Beach Link, Seabreeze Tram & BCT Bus Route 40',
    tagline: 'Free open-air electric beach shuttles (like a free chauffeured golf cart!), free no-app beach trolleys & $2 ADA-accessible A/C bus.',
    categories: ['no-license', 'free-transit', 'multi-person', 'older-adults'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License (City-Funded Public Shuttles & Bus)',
    capacity: 'Micro Mover: small groups (~5–6 pax per open-air EV) · Trolleys & BCT Bus 40: full group + ADA ramp',
    legality: 'LauderGO! Micro Mover (Ride Circuit app): FREE open-air EVs around Beach, Bahia Mar, 17th St & Las Olas — Mon–Thu 8 AM–10 PM, Fri 8 AM–11 PM, Sat 10 AM–11 PM, Sun 10 AM–8 PM. Beach Link & Seabreeze Tram: FREE fixed trolleys (no app needed). BCT Bus Route 40: $2.00/ride, A/C, ADA ramp on SE 17th St / Seabreeze → Galleria Mall.',
    babySafety: 'IMPORTANT: LauderGO! Micro Mover requires a parent-provided car seat for kids <65 lbs! BCT Bus Route 40 has an ADA wheelchair/scooter ramp and A/C.',
    price: 'FREE (LauderGO! Micro Mover, Beach Link, Seabreeze Tram) · $2.00/ride (BCT Route 40) · Bonus: $2 Sun Shuttle on Hollywood Broadwalk',
    distanceFromMangoKey: 'Check exact Harbor Beach southern edge pin inside the Ride Circuit app (may pick up right at Seabreeze / Pier 66 / Marriott edge); BCT Route 40 runs right along SE 17th St / Seabreeze.',
    tradeoffs: 'Micro Mover wait times stretch during busy holiday beach hours and requires verifying exact pickup pins near Harbor Beach’s southern edge, but for zero-cost open-air beach hopping it is an awesome free perk.',
    paragraphs: [
      'LauderGO! Micro Mover (via the free Ride Circuit app) operates free open-air electric shuttles around Fort Lauderdale Beach, Bahia Mar, 17th St, and Las Olas (Mon–Thu 8 AM–10 PM, Fri 8 AM–11 PM, Sat 10 AM–11 PM, Sun 10 AM–8 PM) — literally giving non-drivers an open-air beach golf-cart ride driven by someone else for FREE! (Verify the exact Harbor Beach southern edge pin in the app; kids <65 lbs need a parent-provided car seat.)',
      'Also free with zero app needed: LauderGO! Beach Link & Seabreeze Tram fixed-route trolleys — plus Broward County Transit (BCT) Bus Route 40 ($2.00/ride, air-conditioned, full ADA ramp) running right along SE 17th St / Seabreeze Blvd straight to The Galleria Mall.'
    ],
    photos: [],
    vendorSuggestions: [
      { name: 'LauderGO! / Ride Circuit App', url: 'https://www.fortlauderdale.gov/government/departments-i-z/transportation-and-mobility/laudergo', note: 'Download the "Ride Circuit" app (iOS/Android) to hail free Micro Mover electric shuttles and view live trolley maps.' },
      { name: 'Broward County Transit (BCT Route 40)', url: 'https://www.broward.org/BCT/', note: '$2.00/ride A/C bus with ADA ramp along SE 17th St / Seabreeze Blvd.' }
    ]
  },
  {
    id: 'ecoboats-captained',
    section: 'transit-rides',
    partLabel: 'Part 6 · Car-Free & Public Transit',
    tierBadge: 'Captained Silent Electric Boat',
    name: 'EcoBoats — Captained Silent Electric Boats (Bahia Mar)',
    tagline: 'Whisper-quiet private electric boat cruises right from Bahia Mar — zero license, zero boater quiz, captain drives!',
    categories: ['no-license', 'multi-person', 'water', 'older-adults'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO License & ZERO Boater Quiz (Licensed Captain Included)',
    capacity: 'Small family / multi-guest private electric boat charters',
    legality: 'Private captained Intracoastal & New River cruising departing right from Bahia Mar Yachting Center.',
    babySafety: 'Quiet, calm electric ride with zero exhaust fumes and no driving/docking workload for the family.',
    price: 'Charter pricing by duration (check EcoBoats Bahia Mar)',
    distanceFromMangoKey: 'Bahia Mar is a 16-min walk / 7-min e-bike / 3-min ride north from Mango Key.',
    tradeoffs: 'Relaxed low-speed sightseeing & dock-and-dine boat rather than a high-speed thrill ride — ideal if you want zero boater quiz and zero docking stress.',
    paragraphs: [
      'Departing right from Bahia Mar (16-min walk or 3-min ride from Mango Key), EcoBoats offers captained silent electric boat cruises — zero driver’s license, zero boater safety quiz, and a licensed captain handles every turn and dock.'
    ],
    photos: [],
    vendorSuggestions: [
      { name: 'EcoBoats Fort Lauderdale (Bahia Mar)', note: 'Departures right out of Bahia Mar Yachting Center (801 Seabreeze Blvd).' }
    ]
  },
  {
    id: 'brightline-waymo',
    section: 'transit-rides',
    partLabel: 'Part 6 · Car-Free & Public Transit',
    tierBadge: 'Regional Rail + Miami Robotaxis',
    name: 'Brightline High-Speed Train + Miami Public Waymo Robotaxis',
    tagline: 'Skip I-95 traffic completely: 10-min Uber to Brightline FLL → 17 min to Aventura, 30 min to Downtown Miami (with public Waymo robotaxis!).',
    categories: ['no-license', 'multi-person', 'older-adults'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License',
    capacity: 'All 10 people easily on Brightline (comfortable assigned seating + stroller/wheelchair accessible); Waymo fits up to 4 riders per autonomous car in Miami',
    legality: 'Intercity rail connecting Fort Lauderdale ↔ Aventura ↔ MiamiCentral (plus Boca Raton / West Palm Beach / Orlando). Waymo driverless robotaxis operate publicly across 150+ sq mi of Miami (NOTE: Waymo does NOT operate in Fort Lauderdale yet!).',
    babySafety: 'Stroller-friendly train aisles and stations; in Miami Waymo or Ubers, bring a lightweight travel car seat for the 1-year-old.',
    price: 'Brightline FLL ↔ Miami fares vary dynamically by booking window; 10-min Uber from Mango Key to FLL Station ~$14–$18',
    distanceFromMangoKey: '10-min Uber ($14–$18) from Mango Key to Fort Lauderdale Brightline Station.',
    tradeoffs: 'Requires a short Uber to/from FLL Station, and Waymo is Miami-only for now — still far faster and less stressful than sitting in holiday I-95 traffic to Aventura or Miami!',
    paragraphs: [
      'For Aventura Mall or Miami day trips without driving on holiday I-95, take a 10-minute Uber ($14–$18) from Mango Key to Fort Lauderdale Brightline Station → 17 minutes to Aventura or 30 minutes to Downtown Miami.',
      'Bonus for non-drivers visiting Miami: Waymo driverless robotaxis now operate publicly across 150+ square miles of Miami (note: Waymo is not operating in Fort Lauderdale yet).'
    ],
    photos: [],
    vendorSuggestions: [
      { name: 'Brightline Trains', url: 'https://www.gobrightline.com/', note: 'Book Smart or Premium seats ahead for holiday week (Dec 26–Jan 2) savings.' },
      { name: 'Waymo One App (Miami Only)', url: 'https://waymo.com/', note: 'Public autonomous rides across 150+ sq mi of Miami — great pairing with Brightline MiamiCentral.' }
    ]
  },
  {
    id: 'uber-baby-delivery',
    section: 'transit-rides',
    partLabel: 'Part 6 · On-Demand Rides, Baby Safety & Delivery',
    tierBadge: '24/7 Anytime + Baby Car-Seat Plan',
    name: 'Uber Family Profile, Baby (Age 1) Car-Seat Strategy & House Delivery',
    tagline: 'Instant 4–10 min rides for every non-driver on one card, plus the exact workaround for Fort Lauderdale’s lack of Uber Car Seat & zero-commute grocery/Indian delivery.',
    categories: ['no-license', 'multi-person', 'older-adults'],
    licenseLevel: 'good',
    licenseLabel: 'ZERO Driver’s License',
    capacity: 'UberX (up to 4) · UberXL (up to 6 + folded mobility scooter/stroller) · Split into 2 UberXLs for all 10',
    legality: '24/7 door-to-door anywhere — essential for crossing the 17th St Causeway drawbridge (Publix/Whole Foods), evening dinners, nightlife, and NYE when Jet Skis are illegal and e-bikes are risky.',
    babySafety: 'CRITICAL WARNING: Fort Lauderdale does NOT reliably offer Uber Car Seat! Solution 1: Bring a 7-lb travel seat (e.g., Cosco Scenera Next, ~$60) that clicks into any Uber/Lyft/Circuit in 60 seconds. Solution 2: Pre-book Kidmoto (kidmoto.taxi) or iLimo Car Service for pre-installed rear-facing infant seats.',
    price: 'Mango Key sample fares: 4m Publix $9–$12 · 6–8m Las Olas / Bombay Darbar $12–$16 · 10m Galleria / Brightline $14–$18 · Cosco Scenera Next ~$60',
    distanceFromMangoKey: 'Door-to-door right at 1611 Seabreeze Blvd driveway.',
    tradeoffs: 'Surge pricing spikes on New Year’s Eve and peak beach afternoons — pre-book VIP Sprinter or Kidmoto/iLimo for key holiday evenings, and lean on Instacart / Uber Eats / DoorDash for zero-commute groceries and Indian food!',
    paragraphs: [
      'Uber Family Profile: Link all non-driving adults (younger adults + older adults) onto one shared payment profile so everyone can hail rides independently anytime without coordinating drivers (4m Publix $9–$12 · 6–8m Las Olas / Bombay Darbar $12–$16 · 10m Galleria / Brightline $14–$18).',
      'Baby (Age 1) Car-Seat Rule: Fort Lauderdale does NOT reliably offer Uber Car Seat — bring a 7-lb travel seat (e.g., Cosco Scenera Next, ~$60) to click into any Uber/Lyft/Circuit in 60 seconds, OR pre-book Kidmoto (kidmoto.taxi) / iLimo Car Service for pre-installed rear-facing infant seats.',
      'Zero-Commute House Delivery: Skip the busy 17th St Causeway bridge altogether for groceries and cozy nights in by ordering Instacart (Publix / Whole Foods / Total Wine) and Uber Eats / DoorDash (including top local Indian restaurants like Bombay Darbar, Moksha, and Arun’s).'
    ],
    photos: [],
    vendorSuggestions: [
      { name: 'Uber / Lyft (Uber Family Profile)', note: 'Set up one shared Uber Family Profile before arrival so non-drivers ride friction-free.' },
      { name: 'Kidmoto (Pre-Installed Car-Seat Rides)', url: 'https://kidmoto.taxi/', note: 'Pre-booked private rides with professionally installed rear-facing infant/toddler car seats (FLL/MIA & local).' },
      { name: 'iLimo Car Service', note: 'Local South Florida private car service offering pre-installed infant/toddler car seats.' },
      { name: 'Instacart · Uber Eats · DoorDash', note: 'Direct delivery to 1611 Seabreeze Blvd from Publix, Whole Foods, Total Wine, Bombay Darbar, Moksha & Arun’s.' }
    ]
  }
]

// Standard Jet Ski 5-Class Comparison Table (from no-license-mobility-guide.md)
export const JETSKI_CLASSES = [
  { slides: '1 & 4', name: 'Standard 3-Seater Touring (Yamaha VX / Sea-Doo GTI)', people: '1–2 adults comfortably (3 max / ~400 lb)', storage: 'Small waterproof glovebox (phone, wallet, sandals)', rentable: 'YES — #1 rental ($125–$160/hr)', bestFor: 'The default pick! Stable, easy for first-timers, great solo or 2-up.' },
  { slides: '2 & 3', name: 'Luxury / Performance 3-Seater (Yamaha FX / Sea-Doo GTX)', people: '2 adults luxuriously (3 max / ~500 lb)', storage: 'Larger front dry bin (towels + dry bag)', rentable: 'YES (+$25/hr upgrade at Jet Ski FL)', bestFor: 'Smoothest ride in boat wakes & chop; awesome for 2-up riding.' },
  { slides: '5', name: 'Rec-Lite Compact (Sea-Doo Spark)', people: '1 adult best (tight with 2)', storage: 'Almost none', rentable: 'Select shops', bestFor: 'Playful wave-hopping & tricks; wetter/bouncier ride.' },
  { slides: '6', name: 'Stand-Up Race Ski (Yamaha SuperJet)', people: '1 standing', storage: 'Zero', rentable: 'Rare / SKIP', bestFor: 'Exhausting athletic stunt machine — NOT for touring.' },
  { slides: '7 (Part 1)', name: 'Self-Drive Pontoon / Mini-Boat (Sea-Doo Switch / Pontoon)', people: '4–12 people dry!', storage: 'Full boat storage (coolers, bags!)', rentable: 'YES — same $10–$13 boater quiz! (~$90–$150+/hr)', bestFor: 'ONLY real way to "Dock-and-Dine" in dry clothes with family!' }
]

// Jet Ski Q1–Q4 Straight Logistics & Can vs Can't Commute Matrix (from no-license-mobility-guide.md)
export const JETSKI_QA = [
  {
    q: 'Q1: "Mango Key doesn’t have a marina dock — how bad is that?"',
    a: 'For hourly sessions, barely a downside at all — and for a 1-week trip, it is much simpler. For ocean jet skiing (P1), you walk 9 minutes straight from Mango Key’s driveway to the Marriott beach (zero car/Uber). For calm Intracoastal jet skiing (P3), a 10-minute Uber drops you right at the floating dock where staff fuel it, hand you vests, brief you, and take it back when you finish — zero refueling, zero tying knots, zero overnight theft worry. The only thing a private house dock (or rented nearby slip) unlocks is keeping a ski overnight for a full week.'
  },
  {
    q: 'Q2: "1–2 Hours, 1 Day, or Full Week (especially while WFH a few days)?"',
    a: 'For most trips, 2–3 separate 1-to-2-hour afternoon sessions (~$300–$450 total) beat a weekly rental (~$3,000–$5,000+ with slip/delivery) because: (1) Mango Key has no house dock, so overnight marina/private slips cost extra; (2) Florida’s Sunset Law (§ 327.39(3)) bans Jet Skis past ~6:06 PM in late Dec even with lights; and (3) on WFH days, wrapping up calls at 2:30 PM (or taking a 12–2 PM lunch break) to ride P1 or P3 gets you back showered before dinner! Still want to pursue a full-week Harbor Beach slip + delivered ski? Every raw vendor & dock lead is in the Objective Evidence Ledger below.'
  },
  {
    q: 'Q3: "Can I take someone else on it with me?"',
    a: 'YES! Standard 3-seater touring skis comfortably fit 2 adults (~350–450 lb combined). At Jet Ski FL (P3), adding a 2nd rider is only +$10 — and you can swap drivers mid-ride as long as both riders complete the quick 20-minute $10–$12.99 online Florida Temporary Boater Safety quiz (if born on/after Jan 1, 1988).'
  },
  {
    q: 'Q4: "What commutes or errands CAN a Jet Ski support vs. CAN’T support?"',
    a: 'Think of a Jet Ski as a thrilling 1–2 hr water-sports activity, NOT a dry restaurant/bar commuter. See the exact matrix below.'
  }
]

export const JETSKI_COMMUTE_MATRIX = [
  { activity: 'Midday / 3 PM WFH adrenaline break', works: 'YES — 10/10 AMAZING', badgeClass: 'good', why: 'Walk 9 min to P1 (ocean waves) or 10-min Uber to P3 (calm Intracoastal open-throttle blast!).' },
  { activity: 'Exploring Millionaire’s Row yachts & canals', works: 'YES (from P2 / P3)', badgeClass: 'good', why: 'Cruise at 5 mph through the cyan No-Wake canals gawking at $100M superyachts, then open the throttle north of Sunrise Blvd!' },
  { activity: 'Going out to eat / cafés / bars in dry clothes', works: 'NO', badgeClass: 'bad', why: 'Mandatory USCG life vest + swimwear + constant water spray. Most hourly rentals forbid tying up unattended at restaurants (hull-scratch/theft liability), AND Fort Lauderdale’s South Intracoastal is a 5-mph idle zone!' },
  { activity: 'Dinner / Sunset bars / Nightlife', works: 'ILLEGAL', badgeClass: 'bad', why: 'Florida Sunset Law (§ 327.39(3)) strictly bans riding past ~6:06 PM in late December — even with lights!' },
  { activity: 'Waterfront "Dock-and-Dine" (15th St Fisheries, Coconuts, Shooters)', works: 'Swap to Sea-Doo Switch, Pontoon, or Water Taxi!', badgeClass: 'warn', why: 'Use a Sea-Doo Switch or Self-Drive Pontoon (same $10–$13 quiz, stay 100% dry, bring 4–12 people!) OR Water Taxi F5 (8-min walk from Mango Key).' }
]

// Plain-English Visual Explanation of Floating Jet Ski Ports & Lifts (2 real photos)
export const FLOATING_PORTS_INFO = {
  title: 'What a "Floating Jet Ski Port / Lift" Actually Looks Like (Plain Visual Explanation)',
  explanation:
    'In Fort Lauderdale canals, tides rise and fall 2–3 feet daily and passing yachts create wakes. Leaving a Jet Ski floating tied to a bare concrete yacht seawall risks scratching the fiberglass hull ("dock rash") or getting pinned under the concrete edge. A Floating Jet Ski Port (rollers you drive onto — Photo 1) or Covered Modular Lift / Mechanical Lift (Photo 2) keeps the ski completely out of the water, protected from waves and tides.',
  photos: [
    { src: 'photos/pwc_floating_port.jpg', caption: 'Floating Jet Ski Roller Port Attached to a Residential Dock (Right Side) Next to a Pontoon Boat' },
    { src: 'photos/pwc_wavearmor_drone.jpg', caption: 'WaveArmor Modular Floating Dock with Covered Dual Jet Ski Ports (Background) & Dry Pontoon Lift' }
  ]
}

// Part 4: Pure Objective Evidence Ledger (ALL 15+ PWC Vendors & ALL 9 Dock/Marina Platforms)
export const PWC_VENDOR_LEDGER = [
  {
    vendor: 'Lustré Watersports',
    contact: '+1 (786) 850-6489 · info@lustrewatersports.com',
    url: 'https://lustrewatersports.com/',
    publishedOffer: 'Hourly Jet Skis (from $150/hr, guided), Jet Cars, Yachts, AND "Boat & Jet Ski Delivery: Daily · weekly · monthly to your private home, dock or hotel."',
    weeklyDelivery: 'YES — explicitly advertised (quote-only)',
    weeklyClass: 'good',
    toConfirm: 'Exact 7-day Dec 26–Jan 2 price; whether weekly delivery is unsupervised; whether a Jet Ski lift is required or bumpers/floating port are provided.'
  },
  {
    vendor: 'Aqua Flight (224 SW 33rd St)',
    contact: '+1 (754) 300-1964 · info@aqua-flight.com',
    url: 'https://aqua-flight.com/fort-lauderdale-yacht-charter-toy-rentals',
    publishedOffer: 'Yacht-toy rental outfitter: Jet skis / PWCs, SEABOBs, E-Foils, AND floating platforms/docks for "Four hours, a full day or the whole week."',
    weeklyDelivery: 'YES — advertised for yacht/dock charters (quote-only)',
    weeklyClass: 'good',
    toConfirm: 'Whether they deploy a PWC + floating dock to a private residential slip without a chartered yacht, and exact weekly pricing.'
  },
  {
    vendor: 'Jet Ski FL (2670 E Sunrise Blvd · GalleryONE)',
    contact: '(954) 383-8724',
    url: 'https://www.jetskifl.com/jet-ski-delivery-service-in-fort-lauderdale/',
    publishedOffer: 'GalleryONE Intracoastal dock: $125/hr (+$15 fuel, +$10 2nd rider, $300 deposit, 2.5-mi fast zone). Delivery page: standard retail rate + $250/ski round-trip delivery to waterfront Airbnbs w/ instructor.',
    weeklyDelivery: 'Unconfirmed for unattended overnight',
    weeklyClass: 'warn',
    toConfirm: 'Ask if they quote flat multi-day overnight rates or only same-day drop-off/pickup sessions (or bundle 3–4 multi-hour sessions).'
  },
  {
    vendor: 'BouYah / Aloha Watersports (Harbor Beach Marriott)',
    contact: '3030 Holiday Dr · 9-min walk (713 m) from Mango Key!',
    url: '',
    publishedOffer: 'Oceanfront WaveRunners (~$130–$160/hr), kayaks, paddleboards, parasailing right off the sand.',
    weeklyDelivery: 'No (hourly beach concession)',
    weeklyClass: 'bad',
    toConfirm: 'Daily Atlantic ocean surf conditions (windy days pause launches).'
  },
  {
    vendor: 'Blue Moon Outdoor Adventures (George English Park)',
    contact: '1101 Bayview Dr, Fort Lauderdale',
    url: '',
    publishedOffer: 'Authorized city-park vendor: guided Jet Ski tours, kayaks, paddleboards, water bikes.',
    weeklyDelivery: 'No (hourly / guided)',
    weeklyClass: 'bad',
    toConfirm: '—'
  },
  {
    vendor: 'GetMyBoat (Platform Sweep)',
    contact: 'getmyboat.com',
    url: 'https://www.getmyboat.com/',
    publishedOffer: '5 Fort Lauderdale / Broward PWC listings found ($125–$175/hr).',
    weeklyDelivery: 'No (0 multi-day — all labeled "Hourly Only")',
    weeklyClass: 'bad',
    toConfirm: '—'
  },
  {
    vendor: 'Boatsetter (Platform Sweep)',
    contact: 'boatsetter.com',
    url: 'https://www.boatsetter.com/',
    publishedOffer: '4 Broward PWC listings ($265–$275/2hr up to $475–$900/8hr). (Separately lists Sea-Doo Switches & self-drive pontoons!)',
    weeklyDelivery: 'No (is_multi_day=false; max 8 hrs)',
    weeklyClass: 'bad',
    toConfirm: '—'
  },
  {
    vendor: 'Other Local Shops Checked Directly',
    contact: 'Splash Watersports · Prime Watersports · Sun Life / Jet Skis Rental FLL · KC Jet Ski (Pompano) · Hollywood Boat Rentals (2–8 hr) · SF Jet Ski Rentals (Miami)',
    url: '',
    publishedOffer: 'Hourly / half-day / up-to-8-hr local rentals & tours.',
    weeklyDelivery: 'No published weekly PWC delivery',
    weeklyClass: 'bad',
    toConfirm: '—'
  },
  {
    vendor: 'Non-Rental / Related Local Outfits',
    contact: "Brownie's Yacht Toys (2301 S Federal Hwy) · JetBay · Just In Time Watercraft Rentals (Sebastian, FL)",
    url: '',
    publishedOffer: "Brownie's rents Seabobs, inflatable floats/docks & dive gear (not Jet Skis); JetBay is valet storage for PWC owners; Just In Time is ~2 hrs north in Sebastian, FL.",
    weeklyDelivery: 'N/A',
    weeklyClass: 'warn',
    toConfirm: '—'
  }
]

export const DOCK_PLATFORM_LEDGER = [
  {
    platform: 'DockSkipper',
    url: 'https://www.dockskipper.com/',
    closestListings: [
      { label: 'Mercedes Dr, Harbor Beach', url: 'https://www.dockskipper.com/listings/prime-deep-water-dockage-right-across-from-pier-66/', dist: '8-min walk (651 m) / 3-min e-bike' },
      { label: '2500 Lucille Dr, Harbor Beach (Dock)', url: 'https://www.dockskipper.com/listings/prime-deep-water-dockage-very-close-to-pier-66/', dist: '14-min walk (1,090 m) / 4-min e-bike' },
      { label: '2500 Lucille Dr (Private Boat Lift listing)', url: 'https://www.dockskipper.com/listings/private-boat-lift-very-close-to-pier-66/', dist: '14-min walk (1,090 m) / 4-min e-bike' },
      { label: 'Harbor Beach Isles (100-ft deep canal)', url: 'https://www.dockskipper.com/listings/100-feet-dock-deep-canal-4-houses-from-intercostal-fort-lauderdale/', dist: '18-min walk / 6-min e-bike' }
    ],
    pricing: 'Marked Short & Long Term ($1.50–$2.50/ft/day on short-term toggle; request-to-book). Note: YachtNSlip’s mirror of 2500 Lucille Dr shows a 1-month / $2,500/mo minimum on the lift listing — message host to confirm if 7 nights is accepted.',
    liftStatus: 'Lucille Dr: YES ("dual Ski Doo lift... for an additional charge"). Mercedes Dr & Isles: No (fixed concrete walls).',
    liftClass: 'good'
  },
  {
    platform: 'Dockshare',
    url: 'https://dockshare.app',
    closestListings: [
      { label: '2471 Del Lago Dr, Harbor Beach (Dockshare #1225)', url: 'https://m.dockshare.app/Dock/Details/1225', dist: '~10-min walk · $500/day, $3,000/wk (weekly bookable)' },
      { label: "Las Olas 40' Dock (Dockshare #389)", url: 'https://m.dockshare.app/Dock/Details/389', dist: '~12-min e-bike · $100/day, $500/wk (weekly bookable)' },
      { label: '18 total Dockshare listings within 2 miles (10 allow daily/weekly)', url: 'https://dockshare.app', dist: 'Harbor Beach / Las Olas / Rio Vista' }
    ],
    pricing: 'Daily / Weekly explicitly bookable on 10 of 18 close listings ($100–$500/day · $500–$3,000/wk).',
    liftStatus: '0 of 18 have a boat lift or floating PWC port (all concrete wet slips).',
    liftClass: 'bad'
  },
  {
    platform: 'PierShare',
    url: 'https://piershare.com',
    closestListings: [
      { label: 'Jet-Ski Floating Dock filter: 0 listings in Fort Lauderdale / 33316', url: 'https://piershare.com', dist: '—' },
      { label: "Closest general dock: Nir's (SE 14th St)", url: 'https://piershare.com/docks/1738693880233x767186198455648300', dist: '11-min walk (897 m)' }
    ],
    pricing: "Monthly-priced yacht docks ($601/mo quote for 12-ft ski at Nir's; others $2,098–$7,791/mo). Nir's explicitly BANS early morning & late night access.",
    liftStatus: '0 floating PWC ports in Fort Lauderdale.',
    liftClass: 'bad'
  },
  {
    platform: 'YachtNSlip',
    url: 'https://yachtnslip.com/',
    closestListings: [
      { label: '390 FLL docks indexed (aggregates DockSkipper/PierShare; includes 2500 Lucille Dr dual Ski-Doo lift)', url: 'https://yachtnslip.com/', dist: 'Harbor Beach / 33316' }
    ],
    pricing: 'Every close 33316 / Harbor Beach / lift listing shows a 1-to-3 month minimum ($1,000–$9,000/mo).',
    liftStatus: '1 (2500 Lucille Dr, 1-mo minimum listed).',
    liftClass: 'warn'
  },
  {
    platform: 'FoxStays / FLL Dock Rental',
    url: 'https://www.fortlauderdaledockrental.com/',
    closestListings: [
      { label: '0 in Harbor Beach; closest 33316 is Rio Vista (70\') + Las Olas Isles (90\'–100\')', url: 'https://www.fortlauderdaledockrental.com/', dist: 'Rio Vista / Las Olas Isles' }
    ],
    pricing: 'Short-term <28 nights allowed ($2.50/ft/night at Rio Vista; requires vessel registration & insurance).',
    liftStatus: '0 lifts (all concrete yacht slips).',
    liftClass: 'bad'
  },
  {
    platform: 'Dockwa Commercial Marinas (Live Dec 26–Jan 2 Quotes at 12 ft)',
    url: 'https://dockwa.com',
    closestListings: [
      { label: 'Bahia Mar Yachting Center', url: 'https://dockwa.com/explore/destination/2gcl53-bahia-mar-yachting-center', dist: '19-min walk / 6-min e-bike · $1,674.12 (7 nights, 30-ft min billing)' },
      { label: 'Hilton Marina / 17th St Yacht Basin', url: 'https://dockwa.com/explore/destination/d9cqjg-17th-street-yacht-basin', dist: '4–5 min Uber · $1,617.84 ($200/night winter min)' },
      { label: 'Las Olas Marina', url: 'https://dockwa.com/explore/destination/55cpe37-las-olas-marina', dist: 'North along A1A · $3,159.66' },
      { label: 'Lauderdale Marina (1900 SE 15th St) — Phone Only (954) 523-8507', url: 'https://dockwa.com/explore/destination/55clvg-lauderdale-marina', dist: '5-min Uber · Also nearest non-ethanol fuel dock!' }
    ],
    pricing: 'Instant online transient quotes at Bahia Mar, Hilton & Las Olas. Pier Sixty-Six (40–400 ft yachts), Boathouse (>75 ft only) & Harbor Beach Surf Club Marina (owners-only) are NOT available for standalone 12-ft PWCs. (Note: Snag-A-Slip returned Cloudflare 403 block.)',
    liftStatus: '0 Jet Ski drive-on ports (floating/fixed yacht slips).',
    liftClass: 'bad'
  },
  {
    platform: 'DockLocators · BoatSlipsFtLauderdale · Craigslist Broward',
    url: '',
    closestListings: [
      { label: 'DockLocators: 40 ft+ yachts, month-to-month · BoatSlipsFtLauderdale: blog only (0 listings) · Craigslist Broward: 0 short-term Harbor Beach wet slips/lifts (only dry trailer lot $250/mo)', url: '', dist: '—' }
    ],
    pricing: 'N/A',
    liftStatus: '0',
    liftClass: 'bad'
  },
  {
    platform: 'Latitude Key Concierge (Mango Key’s Own Property Manager)',
    url: 'https://latitudekey.com/',
    closestListings: [
      { label: 'Manages multiple luxury waterfront villas right inside Harbor Beach (HarbourView Key, Harbor Key, Marlin Key)', url: 'https://latitudekey.com/', dist: '2–6 min walk (if a sister home is vacant!)' }
    ],
    pricing: 'Ask directly via Airbnb chat or reservations@latitudekey.com if a vacant sister waterfront dock is open Dec 26–Jan 2!',
    liftStatus: 'Depends on sister property — worth asking first.',
    liftClass: 'warn'
  }
]

// Part 5: Verified Posted Speed Limits & LSV Routes Table + 5-Question Checklist (from latitude-key-golf-cart-guide.md)
export const LSV_SPEED_ROUTES = [
  { dest: 'Harbor Beach Marriott & Fort Lauderdale Beach (Holiday Dr / Seabreeze)', time: '~2 min', speed: '25–30 mph', verdict: 'IDEAL', cls: 'good', note: 'Flat, quiet — exact sweet spot for a golf cart.' },
  { dest: 'Pier Sixty-Six Marina (Calusso, Sotogrande, Pelican Landing, Garni Café)', time: '~2 min', speed: '25–35 mph', verdict: 'IDEAL', cls: 'good', note: 'Quick 2-minute hop.' },
  { dest: 'B Ocean Resort (Salty Siren, Wreck Bar) & Bahia Mar', time: '2–4 min', speed: '30 mph (Seabreeze Blvd)', verdict: 'GREAT', cls: 'good', note: 'Scenic coastal cruise.' },
  { dest: 'Las Olas Beach Strip (Bo’s Beach, Coconuts, S3)', time: '5–6 min', speed: '30–35 mph (A1A)', verdict: 'GOOD', cls: 'good', note: 'Expect heavier NYE beach traffic & paid parking.' },
  { dest: 'E Las Olas Blvd (Bombay DARBAR, cafés, boutiques)', time: '8–10 min', speed: '25–35 mph (Las Olas Blvd)', verdict: 'LEGAL', cls: 'warn', note: 'Legal, though busy during holiday evenings.' },
  { dest: 'SE 17th St Causeway (Publix, Boatyard, Quarterdeck)', time: '4–5 min', speed: '35 mph (steep 4-lane drawbridge)', verdict: 'NOT RECOMMENDED', cls: 'warn', note: 'Technically legal, but fast port/cruise traffic over a tall bridge feels sketchy at 22 mph — take a car/Uber instead.' },
  { dest: 'US-1 / Federal Hwy, I-95, FLL Airport, Hollywood, Miami', time: '—', speed: '40–70 mph', verdict: 'STRICTLY ILLEGAL', cls: 'bad', note: 'Illegal & out of battery range.' },
  { dest: 'Sidewalks, bike lanes, beach sand', time: '—', speed: 'Prohibited', verdict: 'STRICTLY ILLEGAL', cls: 'bad', note: 'Will be ticketed or towed.' }
]

export const LSV_CHECKLIST = [
  'Exact seatbelt type: Confirm whether the 6-passenger cart assigned to Mango Key has 2-point lap belts or 3-point belts (if buckling in a rear-facing car seat for the 1-year-old).',
  'Driver age, foreign licenses & multiple drivers: Confirm minimum driver age (21 vs. 25), written confirmation if any driver uses an eligible foreign license (§ 322.04), and confirm no extra fee to list 2–3 family drivers.',
  'All-in total with tax/fees: Confirm exact taxes & fees on top of $1,050 (full week) or $525–$660 (3–4 days), plus the $250 refundable deposit (note: Latitude Key rental is non-refundable once paid).',
  'Partial-week option on Mango Key: Confirm whether you can add it for 3–4 prime beach days on NYE week, or if holiday week requires all 7 days.',
  'Charging & lock: Confirm Mango Key’s driveway has an active outdoor 110V outlet (and room alongside e-bikes/scooters) and ask how the cart locks when parked at the beach or Pier Sixty-Six.'
]

// Part 7: Scenario Showdown Table (all 7 rows from no-license-mobility-guide.md)
export const SCENARIO_SHOWDOWN = [
  { scenario: 'Morning coffee & beach stroll (Starbucks / Pier 66 / Beach 1)', best: 'Walk (5–9m) or E-Bike / E-Trike (3–4m)', backup: 'ADA Mobility Scooter (older adults!)', whyNot: 'Too close to bother with Uber or boats.' },
  { scenario: 'Explore beaches & coastal bars solo (Bahia Mar, Main Beach B2, Birch State Park B3)', best: 'E-Bike / Moped E-Bike / E-Trike (7–20m in Green A1A bike lane!)', backup: 'FREE LauderGO! Micro Mover', whyNot: 'Jet ski can’t dock at beach bars; stay off red wave-wall sidewalk!' },
  { scenario: 'Lunch, shopping & Indian food on Las Olas (Bombay Darbar, 40+ spots)', best: 'Uber Family (6–8m, $12–$16) or Water Taxi F5 → F2', backup: 'E-Bike (15–18m Yellow route)', whyNot: 'Jet ski illegal after ~6:06 PM & you’d arrive drenched in a life vest!' },
  { scenario: 'Midday WFH thrill / adventure with a friend', best: 'Jet Ski 2-Up (P1 9m walk OR P3 10m Uber — 1–2 hrs!)', backup: 'Paddleboard / Kayak at Marriott (P1)', whyNot: 'Unbeatable rush — zero driver’s license needed!' },
  { scenario: 'Waterfront "Dock-and-Dine" lunch (15th St Fisheries, Coconuts, Shooters)', best: 'Water Taxi F5 (8m walk, hop-on/hop-off!)', backup: 'Sea-Doo Switch / Self-Drive Pontoon (4–12 pax dry!) or EcoBoats', whyNot: 'Hourly jet skis forbid unattended restaurant docking & soak your clothes!' },
  { scenario: 'Publix / Whole Foods / Total Wine run', best: 'Uber (4m, $9–$12) or Instacart delivery', backup: 'Family 6-Seater Golf Cart / Minivan (licensed driver)', whyNot: 'NEVER bike over the Red 17th St Causeway Drawbridge!' },
  { scenario: 'Nightlife / New Year’s Eve / Dinner out', best: 'Uber Family Profile (solo/small group) or VIP 13-Pax Sprinter (all 10)', backup: 'Water Taxi Evening Pass ($25, till 10 PM)', whyNot: 'Jet skis illegal past ~6:06 PM; e-bikes risky in holiday night traffic.' }
]

// Finalist Non-Driver Context Snapshot: Mango Key vs Broadwalk House (from master report Part 6)
export const HOUSE_COMPARISON = [
  { factor: 'Out-the-Door Walkability', mangoKey: '8 verified spots in 10 min (Pier 66, Marriott) + private beach (5–6m).', broadwalk: '16 verified spots in 10 min starting at 2 min (169 m) onto a 2.5-mi car-free Broadwalk.' },
  { factor: 'Multi-Person Bikes & Shuttles', mangoKey: 'Delivered e-bikes, 2-seater RadRunner Plus (8m walk), 3-wheel e-trikes, ADA sidewalk scooters + FREE LauderGO! + Water Taxi F5 (every 30–45m).', broadwalk: '3–4 Person Canopy Surrey Bikes right on the Broadwalk ($25–$65) + $2 Sun Shuttle + Mobi-Mat roll-out beach mats + H1 Water Taxi (every 2 hrs).' },
  { factor: 'Water Toys (No Driver’s License!)', mangoKey: 'Ocean Jet Skis 9m walk (Marriott), Calm Intracoastal Jet Skis 10m Uber (Jet Ski FL), Sea-Doo Switch (4–9 pax) & Self-Drive Pontoons (10–12 pax) right in FLL / Dania!', broadwalk: 'Easy access to Hollywood / Dania Beach Sea-Doo Switch, Hollywood Boat Rentals, and Broadwalk beach rentals.' },
  { factor: 'Price Gap (Booked Mango Key Savings)', mangoKey: '$17,595 Airbnb (7 nights) — saves ~$8,600 (easily funds e-bikes + ADA scooters + Sea-Doo Switch half-day + Jet Skis + Uber Family + 6-seat golf cart + NYE Sprinter, and still saves ~$4,000+!).', broadwalk: '$26,203 Airbnb (6 nights) — effortless step-out-the-door car-free walking at a steep premium.' }
]

// Optional Budget Reference & Draft Outreach Templates (from mango-key-dec26-booking-playbook.md)
export const BUDGET_ESTIMATE = [
  { item: '1. 2× Mobility Scooters (Older Adults)', setup: '2× Ultra Light or Lightweight (e.g., Cloud of Goods / Scootaround)', cost: '~$600 – $760 / wk' },
  { item: '2. 1–2× E-Bikes / E-Trikes', setup: 'EzeBike (free delivery) or Fun E Ride / Emoto / Big Cat', cost: '~$350 – $850 / wk (for 2)' },
  { item: '3. 6-Seater Street-Legal Golf Cart', setup: 'Latitude Key ($150/day × 7 + tax/fees) or local FLL backup', cost: '~$1,150 – $1,300 (+ $250 ref. dep.)' },
  { item: '4. Jet Ski + Dock (Path A: Full Week)', setup: 'Quote-only weekly PWC delivery (Lustré / Aqua Flight) + Harbor Beach slip', cost: '~$3,000 – $5,000+' },
  { item: '4. Jet Ski + Boat (Path B: Hybrid)', setup: '3× hourly Jet Ski sessions (Marriott 9m walk / Jet Ski FL) + 1× 4-hr Sea-Doo Switch (7–9 pax)', cost: '~$800 – $1,050' },
  { item: '5. Official FL Boater Safety Quiz', setup: 'Boat-Ed official 90-day FWC certificate (anyone born ≥1988)', cost: '$12.99 per rider' }
]

export const OUTREACH_TEMPLATES = [
  {
    title: 'Optional Note #1 — Latitude Key (Golf Cart + Driveway Delivery Access + Sister Harbor Beach Dock Ask)',
    recipient: 'Airbnb Reservation Chat & reservations@latitudekey.com',
    text: `Hi Latitude Key team! We're super excited to check in to Mango Key (1611 Seabreeze Blvd) this Saturday, Dec 26 – Jan 2! Three quick requests:
1. Street-Legal 6-Seater Golf Cart: Do you have a 6-passenger street-legal golf cart available for our entire stay (Dec 26 at 4 PM – Jan 2 at 10 AM at $150/day)? If yes, please send the booking link/agreement and exact driver license/insurance docs needed (and confirm 2-pt vs. 3-pt seatbelts + foreign license rules).
2. Driveway Deliveries: We are also arranging doorstep delivery for 2 compact mobility scooters and 1–2 e-bikes on Dec 26 after 4 PM — just confirming there's easy driveway/110V outlet access for overnight charging.
3. Nearby Dock / Slip Question: Do you happen to have a vacant sister waterfront property in Harbor Beach (or a neighbor/partner dock nearby) where we could rent space for 1 Jet Ski for the week of Dec 26–Jan 2?
Thanks so much!`
  },
  {
    title: 'Optional Note #2 — Mobility Scooter Delivery Window Note (Prevents Dec 25 Early Drop-Off!)',
    recipient: 'Checkout Delivery Note Box (Cloud of Goods / Scootaround / Mobility City)',
    text: `Vacation rental (Mango Key, 1611 Seabreeze Blvd, Fort Lauderdale, FL 33316) — check-in is Saturday Dec 26 at 4:00 PM and check-out is Saturday Jan 2 at 10:00 AM. Please do NOT drop off on Dec 25; deliver Dec 26 after 4:00 PM (call/text upon arrival) and pick up Jan 2 by 10:00 AM. Need 2 fully charged chargers included.`
  },
  {
    title: 'Optional Note #3 — Weekly E-Bike / E-Trike Quote Inquiry',
    recipient: 'Any local FLL e-bike/e-trike rental shop (e.g., EzeBike, Fun E Ride, Emoto, Big Cat)',
    text: `Hi! We're staying at an Airbnb at 1611 Seabreeze Blvd (Harbor Beach, 33316) from Saturday Dec 26 (4 PM check-in) to Saturday Jan 2 (10 AM checkout). Do you have 2 step-through e-bikes (or 1 e-bike + 1 3-wheel electric trike / 2-seater RadRunner Plus) available for the full 7-day week? What's your best weekly all-in rate including delivery, locks, chargers & helmets?`
  },
  {
    title: 'Optional Note #4 — Weekly Jet Ski Delivery Inquiry (Lustré / Aqua Flight / Jet Ski FL)',
    recipient: 'Weekly watercraft delivery outfitters',
    text: `Hi! We're staying in Harbor Beach, Fort Lauderdale (33316) from Dec 26 – Jan 2 and want to rent 1 Jet Ski (3-seater Yamaha/Sea-Doo) for the full week delivered to a private Harbor Beach dock/slip. (1) Do you have availability for an unsupervised 7-day rental Dec 26–Jan 2? (2) What is the total weekly cost + deposit? (3) Does the dock need a Jet Ski lift, or can you tie up with fenders / rent us a floating Jet Ski dock too? Thanks!`
  },
  {
    title: 'Optional Note #5 — Harbor Beach Private Dock / Lift Inquiry (DockSkipper Mercedes Dr & 2500 Lucille Dr)',
    recipient: 'DockSkipper / Dockshare Hosts',
    text: `Hi! We are staying right down the street in Harbor Beach (1611 Seabreeze Blvd) from Dec 26 – Jan 2 (7 nights) and are looking to dock 1 personal watercraft / Jet Ski (12 ft) for the week. Is your dock (or dual Ski-Doo lift on Lucille Dr) open for Dec 26–Jan 2, what flat weekly rate would make it worthwhile for you for holiday week, and is early morning access (~6:45 AM) okay? Happy to book & pay immediately upon confirmation.`
  }
]

// Complete flat gallery index of ALL 42 unique verified photos & maps (for "Browse All 42 Photos" lightbox)
export const ALL_PHOTOS = [
  // Maps (2)
  { src: 'photos/map_ebike_routes_mango_key.png', group: 'Maps', title: 'Map 1 · Street Routes From Mango Key', caption: MAPS.land.caption },
  { src: 'photos/map_jetski_waterways_mango_key.png', group: 'Maps', title: 'Map 2 · Jet Ski Pickups & Waterways', caption: MAPS.water.caption },
  // Part 1: Sea-Doo Switch, Pontoons & Jet Cars (5)
  { src: 'photos/switch_cruise_21.jpg', group: 'Part 1 · Group Watercraft', title: 'Sea-Doo Switch Cruise 21-ft', caption: 'Sea-Doo Switch Cruise 21-ft — Fits 7 to 9 People Dry with Jet-Ski Handlebar Steering, Couches, Table & Shade Top' },
  { src: 'photos/switch_limited_blue.jpg', group: 'Part 1 · Group Watercraft', title: 'Sea-Doo Switch Cruise Limited', caption: 'Sea-Doo Switch Cruise Limited (Harbor Blue) — Sleek Side Profile & Rear Swim Platform' },
  { src: 'photos/switch_sport_13.jpg', group: 'Part 1 · Group Watercraft', title: 'Sea-Doo Switch Sport 13-ft Compact', caption: 'Sea-Doo Switch Sport 13-ft Compact — Fits 4 to 5 People with Exact Sea-Doo Jet-Ski Console' },
  { src: 'photos/boat_pontoon_lifestyle.jpg', group: 'Part 1 · Group Watercraft', title: 'Sea-Doo Switch / Pontoon Open Deck', caption: 'Sea-Doo Switch & Self-Drive Pontoon Cruising on Calm Water — Open Deck Lifestyle View (Stay 100% Dry!)' },
  { src: 'photos/water_jetcar_lustre.jpg', group: 'Part 1 · Group Watercraft', title: 'Fort Lauderdale Red Jet Car', caption: 'Actual Fort Lauderdale Red Jet Car (Lustré Watersports) on the Intracoastal Next to a Jet Ski — 2-Seater & 4-Seater Models' },
  // Part 2: License-Free Land Vehicles (18)
  { src: 'photos/kick_segway_max.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 1 · Standing Kick Scooter', caption: 'Segway Ninebot MAX Standing Electric Kick Scooter — Bird and Lime Style' },
  { src: 'photos/seated_gyroor_scooter.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 2 · Seated ≤20 mph Scooter', caption: 'Gyroor Seated Electric Scooter with Cushioned Seat and Front/Rear Cargo Baskets' },
  { src: 'photos/moped_radrunner_plus.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 3 · RadRunner Plus (2-Seater!)', caption: 'RadRunner Plus — Exact Moped-Style Fat-Tire E-Bike with Built-In Rear Passenger Bench (2 Adults!) Rented Near Pier 66' },
  { src: 'photos/moped_radrunner.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 3 · RadRunner Classic Blue', caption: 'RadRunner Classic Blue — Low Step-Through Utility Fat-Tire E-Bike with Heavy Rear Deck' },
  { src: 'photos/moped_pedego_moto.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 3 · Pedego MOTO', caption: 'Pedego MOTO — Black Fat-Tire Moped-Style Banana-Seat E-Bike (No License Required Under FL Class 2 Law)' },
  { src: 'photos/moped_super73_s2.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 3 · Super73 S2', caption: 'Super73 S2 — Coastal Beach Cruiser Moped-Style Fat-Tire E-Bike' },
  { src: 'photos/ebike_ezebike_ftl.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 4 · EzeBike FLL Riders', caption: 'EzeBike Fort Lauderdale Riders on Step-Through Fat-Tire Aventon E-Bikes by the Palm-Lined Beach' },
  { src: 'photos/ebike_aventon_pace.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 4 · Aventon Pace Step-Through', caption: 'Aventon Pace Step-Through Beach Cruiser E-Bike — Easy Mounting & Upright Posture' },
  { src: 'photos/ebike_aventon_level.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 4 · Aventon Level Commuter', caption: 'Aventon Level Step-Through Commuter E-Bike — Rear Cargo Rack, Fenders & Front Suspension' },
  { src: 'photos/cargo_aventon_abound.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 5 · Aventon Abound Cargo', caption: 'Aventon Abound Cargo E-Bike Lifestyle View with Extended Rear Passenger Bench & Safety Rails' },
  { src: 'photos/cargo_aventon_side.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 5 · Aventon Abound Profile', caption: 'Aventon Abound Cargo E-Bike Side Profile — Low Step-Through Frame & Rear Wheel Skirts' },
  { src: 'photos/surrey_4seat_boardwalk.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 6 · 4-Wheel Canopy Surrey Bike', caption: '4-Wheel Multi-Person Canopy Surrey Bike on a Coastal Boardwalk — Fits 3 to 4 Adults Pedaling Together (+ Front Kid Basket), Zero License Needed' },
  { src: 'photos/etrike_pedego_fat.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 7 · Pedego Fat-Tire E-Trike', caption: 'Pedego Fat-Tire Electric Trike — Beach Fat Tires, Captain Backrest Seat & Giant Rear Trunk Tub' },
  { src: 'photos/etrike_lectric_basket.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 7 · Lectric XP Folding Trike', caption: 'Lectric XP Trike — Modern Folding 3-Wheel Electric Trike with Backrest and Front/Rear Baskets' },
  { src: 'photos/etrike_lectric_side.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 7 · Modern Adult E-Trikes', caption: 'Younger Adults Cruising on Modern 3-Wheel Electric Trikes — Sleek Look, Zero Tipping Stress' },
  { src: 'photos/etrike_bigcat_ftl.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 7 · Big Cat Upright E-Trike', caption: 'Big Cat Bikes Upright Beach-Cruiser Electric Trike with Giant Rear Wire Basket (Lauderdale-by-the-Sea)' },
  { src: 'photos/scooter_lightweight.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 8 · Lightweight ADA Scooters', caption: 'Cloud of Goods 3-Wheel and 4-Wheel Mobility Scooters on a Sunny Beach Boardwalk' },
  { src: 'photos/scooter_ultralight.jpg', group: 'Part 2 · License-Free Land', title: 'Tier 8 · Ultra Light Folding Scooters', caption: 'Cloud of Goods Compact Folding Travel Mobility Scooters on a City Sidewalk' },
  // Part 3: Standard Jet Skis & Floating Ports (9)
  { src: 'photos/pwc_seadoo_gti.jpg', group: 'Part 3 · Jet Skis & Lifts', title: 'Standard 3-Seater Touring (GTI/VX)', caption: 'Standard 3-Seater Touring Rental (Sea-Doo GTI 130 / Yamaha VX Class) — #1 Fort Lauderdale Rental Workhorse' },
  { src: 'photos/pwc_seadoo_gtx_action.jpg', group: 'Part 3 · Jet Skis & Lifts', title: '2-Up Action Reality Check (GTX)', caption: 'Two Adults Riding 2-Up on a Sea-Doo GTX — Shows Mandatory Life Vests, Swimwear & Constant Water Spray' },
  { src: 'photos/pwc_waverunner_2up.jpg', group: 'Part 3 · Jet Skis & Lifts', title: 'Luxury 3-Seater & Sunset Curfew', caption: 'Luxury / High-Performance 3-Seater (Yamaha FX Cruiser SVHO) at Sunset — Widest Hull & Legal Sunset Curfew Reminder (~6:06 PM)' },
  { src: 'photos/jetski_ftl_1.jpg', group: 'Part 3 · Jet Skis & Lifts', title: 'Actual FLL Floating Dock (Jet Ski FL)', caption: 'Actual Fort Lauderdale Intracoastal Floating Rental Dock (Jet Ski FL at GalleryONE) — 7 Skis Lined Up Ready to Ride' },
  { src: 'photos/pwc_ocean_action.jpg', group: 'Part 3 · Jet Skis & Lifts', title: 'Beach-Launch Ocean Jet Skis', caption: 'Three Personal Watercraft Pulled Up on a Beach Shoreline — Real Beach-Launch Style' },
  { src: 'photos/pwc_seadoo_spark.jpg', group: 'Part 3 · Jet Skis & Lifts', title: 'Compact Rec-Lite 2-Up (Spark)', caption: 'Compact Rec-Lite 2-Up (Sea-Doo Spark) — Lighter, Bouncier, Playful Solo or 2 Light Riders, Minimal Storage' },
  { src: 'photos/pwc_yamaha_superjet.jpg', group: 'Part 3 · Jet Skis & Lifts', title: 'Stand-Up Stunt Ski (Skip for Touring)', caption: 'NOT For Cruising: Stand-Up Stunt Jet Ski (Yamaha SuperJet) — Zero Seat, Standing Athletic Stunt Machine' },
  { src: 'photos/pwc_floating_port.jpg', group: 'Part 3 · Jet Skis & Lifts', title: 'Floating Jet Ski Roller Port', caption: 'Floating Jet Ski Roller Port Attached to a Residential Dock (Right Side) Next to a Pontoon Boat' },
  { src: 'photos/pwc_wavearmor_drone.jpg', group: 'Part 3 · Jet Skis & Lifts', title: 'WaveArmor Dual Covered Jet Ski Ports', caption: 'WaveArmor Modular Floating Dock with Covered Dual Jet Ski Ports (Background) & Dry Pontoon Lift' },
  // Part 5: Licensed Fleet & Chauffeur (8)
  { src: 'photos/lk_golf_cart_2.jpg', group: 'Part 5 · Licensed & Chauffeur Fleet', title: '6-Seat Street-Legal Golf Cart (Front)', caption: 'Latitude Key 6-Seater Street-Legal Golf Cart — Front & Side Profile ($1,050/week)' },
  { src: 'photos/lk_golf_cart_3.jpg', group: 'Part 5 · Licensed & Chauffeur Fleet', title: '6-Seat Street-Legal Golf Cart (Rear)', caption: 'Latitude Key 6-Seater Street-Legal Golf Cart — Rear-Facing Bench Row, Plate & Soundbar' },
  { src: 'photos/lk_golf_card.jpg', group: 'Part 5 · Licensed & Chauffeur Fleet', title: '6-Seat Golf Cart Loaded for Beach', caption: 'Latitude Key Golf Cart Loaded for the Beach — Floats on Roof Rack & Gear on Rear Deck' },
  { src: 'photos/lk_golf_banner.png', group: 'Part 5 · Licensed & Chauffeur Fleet', title: '6-Seat Golf Cart Coastal Panorama', caption: 'Latitude Key 6-Passenger Street-Legal Golf Cart Parked Beachside Under Palm Trees' },
  { src: 'photos/lk_golf_cart_1.jpg', group: 'Part 5 · Licensed & Chauffeur Fleet', title: 'Exclusive Blue Moke (4-Seater)', caption: 'Latitude Key Blue Moke 4-Seater Open-Air Beach Cruiser with 3-Point Seatbelts ($1,400/week)' },
  { src: 'photos/lk_minivan.jpg', group: 'Part 5 · Licensed & Chauffeur Fleet', title: '7-Passenger Toyota Sienna Minivan', caption: 'Latitude Key 7-Passenger Toyota Sienna Minivan ($1,000/week — $50 Cheaper Than the Golf Cart, A/C & LATCH Car Seats)' },
  { src: 'photos/lk_sprinter.jpg', group: 'Part 5 · Licensed & Chauffeur Fleet', title: '13-Pax VIP Mercedes Sprinter Exterior', caption: 'Latitude Key 13-Passenger VIP Chauffeur Mercedes Sprinter Exterior ($295 1st hr / $250 extra hr — Fits All 10!)' },
  { src: 'photos/lk_mercedes_in.jpg', group: 'Part 5 · Licensed & Chauffeur Fleet', title: '13-Pax VIP Mercedes Sprinter Interior', caption: 'Latitude Key 13-Passenger VIP Mercedes Sprinter Luxury Cabin Interior' }
]
