# This week from Mango Key: boat day, Marriott, New Year's Eve

Boat day and Marriott day were checked Sunday Dec 27, 2026, about 5:00 to 7:00 pm Eastern, in two rounds. New Year's Eve was rebuilt from new research the same night, 9:45 pm to midnight. On Monday Dec 28, 10:40 pm, to Tuesday Dec 29, 12:40 am, a third round answered the family's feedback: ocean boats, Watr, every private boat to Miami and the Fort Lauderdale night (see the last section). Nothing was booked, held or paid for, and nobody was phoned or messaged. Each card on the pages links to the page it was read on.

| Page | What it answers | Data |
| --- | --- | --- |
| [This week](https://prateekarora090.github.io/fl-beach-stays-2026/activities/) | The three activities at a glance and where each could sit in the week | [hub.js](../public/activities/data/hub.js) |
| [Boat day](https://prateekarora090.github.io/fl-beach-stays-2026/activities/yacht/) | Which boats go out on the ocean and on which day, captained boats, boats the family can drive, ticketed cruises, a map of what a trip from Bahia Mar passes on the waterway and on the ocean, who may drive, Marina Village | [yacht.js](../public/activities/data/yacht.js) |
| [Marriott day](https://prateekarora090.github.io/fl-beach-stays-2026/activities/marriott/) | Who is let into the Marriott Harbor Beach, the spa route, and every hotel day pass nearby for Dec 28 to Jan 1 | [marriott.js](../public/activities/data/marriott.js) |
| [New Year's Eve](https://prateekarora090.github.io/fl-beach-stays-2026/activities/nye/) | Part 1, Miami by day: Watr on Dec 31, four ways to do the day hour by hour, and every way to get ten people there (train, a private boat on the Miami side, a private boat from Fort Lauderdale, car). Part 2: every Fort Lauderdale option for the night with its drive from the house. Part 3, folded: the Miami night from the earlier version | [nye.js](../public/activities/data/nye.js) |

## How to edit

The pages run without a build. Each page script in `public/activities/<page>/` renders one data module in `public/activities/data/`; [ui.js](../public/activities/ui.js) holds the shared photo strips, day chips, hour lanes and photo viewer, and [activities.css](../public/activities/activities.css) the styles. Change facts in the data modules. Keep a `read` time and a source link on anything dated. Run `node tools/check-activities.mjs` (also part of `node tools/check-release.mjs`): it checks that every photo exists, links are https, day keys and statuses are valid, and no placeholder text is left.

Availability words: `open`, `few`, `sold`, `closed` (no departure that day) and `unknown` (no dated read). An option that could not be read stays `unknown`; it is never dropped or shown as unavailable. New Year's Eve options use `sale`, `few`, `sold`, `free`, `walkin`, `closed` (nothing on that night) and `unknown` (phone or request only).

## What was read

- **Boats.** 116 listings merged into 110 boats and cruises. Boatsetter (85 listings opened, 35 kept with a price and calendar for all five days), Viator, Airbnb Experiences, GetMyBoat, Sailo page 1, thirteen FareHarbor operators (285 date reads), Lauderdale Charters, Baymingo, EcoBoats, Water Taxi, Cruisin' Tikis, Las Olas Boat and Paddle, Sun Boat Rentals, 100 Pro Boats, Boat Experts. The lead read the Viator page and the operator's own site for the 40 ft yacht at Bahia Mar, including its New Year's Eve calendar (one charter left at 5:47 pm). In the second round the six boats with no dated read were opened again: a 24 ft pontoon the group can drive could be booked on the spot for ten on all five days, and it became a card.
- **Sights and rules.** Route lines come from the waterway centrelines in the map tiles; minutes assume 5 knots. Florida Statutes 327.395 and 327.54, the wildlife commission's temporary certificate page, the speed-zone rules, NOAA tides for station 8722956 and the Weather Service forecast of Dec 27.
- **Marriott.** ResortPass for 63 hotels on each of five days (315 pages read by the lead; a researcher read 30 of them separately, with matching results). The resort's guest portal: its cabana booking form asks for a hotel confirmation number and states "Must be a Registered Hotel Guest or Harbor Beach Club Member to Book" (read 5:33 pm). The spa's booking calendar: four 50 minute massage times open on Dec 30 (read about 5:36 pm).
- **New Year's Eve.** 153 options merged into 144, then 148 after the second round split one resort into its four events and added one found on the way: city pages, Eventbrite, Tixr, DICE, Universe, Fever, FareHarbor, hotel pages, OpenTable for tables of ten early and five late. Brightline's booking pages for every train on Dec 31 and the 1:00 am on Jan 1 (read by a researcher and again by the lead at 5:50 pm), Tri-Rail, Miami-Dade's Metromover notice, Water Taxi hours, Uber route averages, two car services with online quotes.

## Second round, 6:29 to 6:50 pm

The first round left 46 New Year's Eve options and 6 boats with no dated read, and OpenTable had begun answering "Access Denied". All of them were opened again.

- **OpenTable** loaded again at 6:29 pm. The lead read 20 restaurant and event pages there for a party of five late or ten early, plus all three result pages for a party of ten at 5:30 pm on Dec 31: 149 restaurants, each with the times it offered. They are in `TABLES` in [nye.js](../public/activities/data/nye.js), nearest the house first.
- **Everything else** was read by four background readers on the sellers' own ticket or booking pages (Eventbrite, DICE, Resy, Ticketmaster, SimpleTix, FareHarbor, Rocket-Rez, Boatsetter and venue sites), each going as far as the step before personal details.
- **Result:** 104 of 148 New Year's Eve options were on sale when read, 15 are free or walk-in, 19 sold out, 4 have nothing on that night, and 6 take bookings by phone or by request only.

## What was not

- No operator, restaurant or hotel was contacted. Whether a captain lets a guest steer, whether the Harbor Beach Club still offers a one-day trial, and the dated price of a spa treatment are therefore open.
- Six New Year's Eve options take bookings by phone or by request only, so they have no online answer. Fourteen boats are sold by enquiry, quote or phone only.
- Menus at the 149 restaurants in the table-for-ten list were not opened; only the cuisine is shown. Whether ten can sit together at Garni, where OpenTable takes at most five online, is not confirmed.
- Reddit pages could not be opened by the browser extension; only Google's snippets of them were read.
- Sailo beyond page 1, Viator beyond page 1, Click&Boat, Feeling Yachty, Greetwell private yachts, BoatBooker and the Four Seasons yacht page were not read.
- Researchers' minute-level read times were not reliable, so the pages show "read Sun Dec 27, 5 to 6 pm" for their reads and exact times only for the lead's own.
- Whether Fort Lauderdale will have fireworks at midnight: the city lists the anchor drop only.

## New Year's Eve rebuilt, Dec 27, 9:45 pm to midnight

The first New Year's Eve page led with prices and logistics, used its own shorthand and sent the parents home before 9 pm. It was replaced. The new page starts from the family's own words: all ten go out together, the parents take the baby home after 10 pm, five stay out for midnight, and Miami is wanted if the baby can get there without a long car ride.

How the page is put together:

- `ACTS`: every party, show or countdown that names its performers (28). `NIGHTS`: six whole nights. Each step has a time, who is there (`all`, `home` for the parents and the baby, `out` for the five who stay out) and, where it needs a ticket or a table, what was offered when checked with a link. The steps must run everyone, then home, then out; the check enforces it.
- `DINNER`: restaurants whose menu for the night was read and has at least two meat-free main dishes are cards; every other table for ten is a row. `ROUTES`: train, private yacht, car. `ALL`: the 387 other parties, shows, boats and countdowns, folded.
- The data module is generated by `build_nye2.py` in the research folder (not in this repository). Edit facts there or in `data/nye.js` directly.

What was read:

- **Ten background readers**, each starting from nothing and none given the first page's list: Miami DJs and clubs, other Miami parties and shows, Fort Lauderdale music, Fort Lauderdale public events, things for all ages, transit, a boat to Miami, dinner in each city, and local advice.
- **Trains.** Brightline's booking page for Dec 31 and Jan 1, for ten going down, four adults and a baby coming back, and five after midnight. Read by the lead at 9:57 pm and again at 11:05 pm: every train was offered each time.
- **Dinner.** OpenTable's full result lists for a party of ten near 7:15 pm (293 restaurants in Miami-Dade, 134 in Broward), 97 restaurant pages, and the menus of the 70 nearest the Miami station and the house. Then 267 Miami and 80 Fort Lauderdale restaurants on Resy, Tock, SevenRooms, Toast and their own sites. The four Indian restaurants take ten by phone only; each showed two tables of five online.
- **Boat to Miami.** No scheduled boat exists (the Fort Lauderdale Water Taxi stops at Hollywood). 42 private boats with a captain were read; 23 could be booked online for Dec 31, five of those name Miami, one leaves from Fort Lauderdale. Also the Miami marinas' rules, 33 CFR 165.779 (15 knots on the bay from 9 pm to 2 am that night), the drawbridge schedule and the marine forecast issued Dec 27.
- **Re-read by the lead between 11:05 and 11:30 pm:** the trains, the four dinner tables used in the nights, the private lights boat (6:00, 7:15 and 8:30 pm all open), the 55 ft yacht (Dec 31, 8 hours, $2,050, start times from 8:00 am), FISHER and deadmau5 tickets, and two drive times on Google Maps.

What was not:

- Nobody was phoned or messaged. Open because of that: whether the yacht's owner will drop the group in Miami and take the boat home empty, tables for ten at the four Indian restaurants, and the Mai-Kai, which books only by phone.
- The booking site's own fee on the yacht shows only at checkout, which was not opened.
- Set times for the Bayfront Park acts and New Year's Eve road closures for downtown Miami were not published.
- Menus were read for about 170 restaurants; the other tables for ten are listed without a menu.
- Sailo's boat list (868 boats) would not open one by one. Reddit could not be opened; only Google's snippets of it were read.
- Two price checks by readers started a short hold timer by accident (a hotel party on Tock and the lights boat). Both were left at once with nothing entered.

## Round 3, Mon Dec 28, 10:40 pm, to Tue Dec 29, 12:40 am: the ocean, Watr, a boat to Miami, the Fort Lauderdale night

The family's feedback on Dec 28: one of them strongly prefers the open ocean to the sheltered waterway and the map showed only the waterway; they want Watr in Miami by day and to be back in Fort Lauderdale for the night; they asked for every private boat to Miami that costs much less than the $3,000 yacht; and they want the Fort Lauderdale options (fireworks, a show for the parents, Bollywood, a party) made clear and kept apart from Miami. Nothing was removed from either page.

How the pages changed:

- **Boat day.** `OCEAN` holds a table of what all ten can board on Tuesday Dec 29, the sea forecast day by day, the short answers and two folds (what people say, and 21 companies that stay inside). The day boxes now run Tuesday to Friday. Every boat and row carries `ocean`: `yes` (the trip is on the ocean), `ask` (on request, if the sea allows), `no` (sold as a waterway trip or ruled out in writing) or empty (the seller does not say). The filter "Goes out on the ocean" shows `yes` and `ask`. Ocean routes and nine ocean sights were added to the map (`area: 'ocean'`).
- **New Year's Eve.** `PLAN` is the top of the page: `watr` (the restaurant on Dec 31), `dayNotes`, `dayPlans` (four ways to do the day, each a lane and timed steps with a booking status) and `ways` (a comparison, two open answers, one train table, then folded groups of cards with one-line tables under them; long tables are drawn when their fold is opened). `FLL` is the Fort Lauderdale night: what each Watr plan leaves of the evening, taking the baby home and coming back, a clock of the named options, filters (minutes from the house, a baby can come, with a seat, still on after 9:30 pm, free), cards and one-line rows. The earlier Miami acts, nights and dinner are folded at the bottom, with their stale lines corrected by `build_nye3.py`.
- The data modules are generated in the research folder by `build_nye2.py`, `build_nye3.py`, `apply_ocean.py`, `apply_round3.py` and `finish_photos.py`, in that order. Edit facts there or in the data modules directly.

What was read:

- **Readers.** 21 background readers in two groups (8 on the Fort Lauderdale night, 13 on boats, the ocean and Watr), each starting from nothing and none given a list of answers.
- **Ocean.** 68 private boats and charter companies that state or imply an ocean trip, 21 that stay inside, 22 trips sold by the seat, and the ocean wording of all 110 boats already on the page (about 250 pages). National Weather Service coastal waters forecast for zone AMZ651 issued Mon Dec 28, 2:56 pm (unchanged when read again at 12:17 am Tue), the point forecast off the beach, and a wave buoy off Hollywood.
- **Read again by the lead, Tue Dec 29, 12:20 am:** seats left on every sailing of the catamaran, the ocean speedboat, the reef boat and the fishing boats from Tuesday to Friday, from FareHarbor's public calendar data. They matched Monday's 11 pm read.
- **Watr.** About 35 pages of the hotel and the restaurant, its SevenRooms page for parties of 2 to 11 on Dec 31, both menus, and reviews. Event and booking pages read again by the lead at 11:29 pm.
- **Private boats from Fort Lauderdale to Miami.** Boatsetter from Fort Lauderdale and Dania Beach (138 listings opened) and from Hollywood to North Bay Village (93), GetMyBoat from Fort Lauderdale to North Miami Beach (235), and the own sites of 62 charter companies. No listing offers a one-way trip in writing. Prices were put on one sum: the owner's price for the hours, the captain if separate, fuel as stated and a 15% tip, before the booking site's own fee.
- **Private boats on the Miami side.** 1,537 boats for ten on Boatsetter and GetMyBoat in Miami and Miami Beach searched, 900 listings opened, 7 Viator pages, 52 company sites. Several companies board at 2400 Collins Ave, 381 feet from the 1 Hotel. Read again by the lead at 12:10 am: Boatsetter listing lxvgrkv with Dec 31 set (Instant Book, 2 hours $510, 10 guests), 1 Life Boat Rental's questions page, Miami Boat Tours, WaveX, and the walk on Google Maps.
- **Route and landing.** The waterway chart, drawbridge schedules (33 CFR 117), state speed zones, 20 docks and marinas, and the Miami Beach code. Two readers disagreed on the charter cut-off, so the lead read sections 82-72 and 66-116 in the code: all commercial vessel activity is barred at public marinas from 7 pm to 7 am, and commercial vessels may not leave a private marina after 7 pm.
- **Trains.** Brightline for nine adults and a baby on Dec 31, all 18 trains each way, read by the lead at 11:49 pm and again, with the fare of every train, at about 12:40 am. The morning trains to Miami are $22.95 before the fee; only the 10:42 am, 12:18 and 1:43 pm are $12.75.
- **Fort Lauderdale night.** All 157 entries from Sunday read again one by one (144 still on, 7 not, 6 unclear), fireworks on the pages of 23 cities and the casinos, 26 seated shows, and every Bollywood or Indian event within about 45 minutes. Drive minutes are from the public OSRM router, checked against four Google Maps reads.
- **Other booking sites.** Sailo (195 boats for ten between Boca Raton and Haulover, all read), Anchor, YachtLife, Samboat, Viator, Isle Blue, Sea Lux and six smaller sites: 314 listings kept and 144 more set aside as dearer, too small or too short. None offers a one-way trip. Every listing opened is on the page, either in a list or in a "set aside" list with the reason.
- **What people say.** 35 forum threads and pages on the boat run to Miami, 10 on going out on the ocean, 43 on New Year's Eve in Fort Lauderdale, and Tripadvisor reviews of Watr.
- **Read again by the lead around 12:50 am on Tuesday:** five private yachts on Boatsetter with Tue Dec 29 set (all could be booked online), West Marine's store page (2401 S Andrews Ave, open 8 am to 8 pm on Tuesday) for a baby life jacket, and Sea Rocket's private fireworks page.
- **Cold reads.** Four fresh readers, then three, then two, each given only the family's words and the text of the pages, none given the research. The first round raised 23 blockers and the second 5; the fixes are in the pages (what the Watr choice leaves of the evening, taking the baby home and coming back, a Tuesday table of ocean trips, one train table, a round-trip warning on every Fort Lauderdale boat).

What was not:

- Nobody was phoned or messaged. Open because of that: whether any owner will leave the group in Miami Beach and at what price, whether a Miami Beach dock will take the boat, the Dec 31 date at three of the four boat companies by the hotel, whether Watr serves lunch on Dec 31 and a vegetarian set dinner, whether the Lauderhill party admits a one-year-old, and the Mai-Kai.
- Boatsetter's own fee shows only at checkout, which was not opened. On GetMyBoat in Miami 390 of 1,027 boats were priced for Dec 31; the rest were searched by their wording only.
- No captain was asked at what wave height he stays inside. 46 of the boats on the page say nothing either way about the ocean. Sailo and SamBoat were read on their first pages only.
- Reddit: "Claude cannot access this site". Yelp: "You have been blocked". Ticketmaster seat counts sit behind an "Accept & Continue" box that was not accepted. OpenTable was not opened this round, so twelve hotel and restaurant parties were not read again.
- Accidents: three Sea Rocket booking pages started a ten-minute hold when a ticket count was chosen to read the fees; each was left at once with nothing entered and the seats showed as free again. Chrome saved a few flyer images to the Downloads folder when two readers opened image links; they were moved out.

Photo sources are in [activities-photos.md](activities-photos.md).

## Round 4: brunch in Miami around a 5:00 pm dinner (Wed Dec 30, 2026, 11:15 pm to midnight ET)

The plan for Thursday Dec 31 changed: no boat. The family holds a 5:00 pm table at Bombay Darbar, 1521 E Las Olas Blvd, Fort Lauderdale, and wants brunch in South Beach before it.

- **Trains (Brightline booking page, nine adults and an infant, read 11:18 pm):** to Miami 8:38, 9:17 and 9:43 am at $22.95 plus a 48 cent fee; the 10:42 am is sold out for ten. Back at 1:00, 2:05 and 2:45 pm at $12.75 plus the fee. Nothing leaves Miami between 2:45 and 4:45 pm, so 2:45 (arrives 3:18) is the last train that makes a 5:00 dinner.
- **Tables (OpenTable, ten people, 11:00 am, sorted by distance from South Beach):** 175 results. The 74 on Miami Beach and the 26 nearest across the bay were opened one by one in Chrome and their posted menus read; all 100 showed a time for ten. The other 75 (Brickell, Wynwood, Coral Gables and beyond) were listed and not opened.
- **Resy, ten people, 11:00 am, "South Beach":** 46 results, four with a table: Abbalé, Avalon by Day (both also on OpenTable), Oliver's Bistro and La Côte.
- **Vegetarian dishes:** 44 of the 74 post a menu on OpenTable. For the 30 that do not, plus the two Resy-only places, the restaurant's own site was tried: 19 read, 13 not. A dish is counted when its name and description name no meat, fish or seafood; eggs are counted in. Ambiguous names (tacos, enchiladas, burrito with no filling given, Caesar, Benedict, anything with dashi) are left out.
- **Watr (SevenRooms, read 11:27 pm):** lunch for five as lounge seating only, 11:00 am to 1:30 pm; nothing for ten.
- **Near the table:** Dec 31 hours for 13 places from their own sites or the city's. Ocean Drive is car free from 5 Street to 14 Place, Dec 24 to Jan 18 (city release of Dec 23).
- **Not done:** places with no online booking, other booking sites, whether a restaurant seats a baby at a table for ten. Nobody was contacted; nothing is booked or held.
- **Build:** `apply_brunch.py` in the research folder, run after `apply_round3.py` and before `finish_photos.py`. It adds the `BRUNCH` block to `data/nye.js`, rewrites the hero and the hub line, and folds the Monday plans (Watr for dinner, the boats) under "Earlier plans".

## Round 5: tonight, close by (Thu Dec 31, 2026, 8:55 to 10:30 am ET)

The family chose Orange Blossom at 12:30 for brunch and asked for a short page that makes going out after the 5:00 pm dinner easy: what is a short walk from the table (Bombay Darbar, 1521 E Las Olas Blvd) and from the house, by minutes.

- **Trains (Brightline, nine adults and an infant, read 8:54 am):** to Miami 9:17 and 9:43 am, the 10:42 sold out (also for five), 12:18 pm arrives 12:56. Back 1:00, 2:05, 2:45 pm, then 4:45.
- **Five lists read today** by five readers and then five checkers who re-opened the sources: around the house (36 entries), the beach at Las Olas (24), Las Olas from the table (22), downtown (32), rides, roads, weather and news (31). 79 confirmed, 52 corrected, 14 added by the checkers.
- **Read in Chrome:** 29 Google Maps legs (walking and driving) from the house and the table; Google's hours for today for the ice cream and gelato shops and the Elbo Room; the booking calendars of the lights boat, the Christmas ship and the Water Taxi lights cruise; the city's Downtown Countdown page; the free shuttle's page and zone map; B Ocean's holiday page; Pier Top on OpenTable.
- **Corrections from two cold readers before publishing:** the B Ocean lobby party may be for ticket holders (21 and over on the ticket page); usual hours are labelled as usual hours; American Social's free list closes at 6 pm; the children's drop downtown is at 7 o'clock, when dinner ends; the public beach is a 26 minute walk from the house because the way onto the sand is past Bahia Mar; Gelato & Co closes at 7 pm tonight.
- **Not done:** nobody was phoned; places with no page of their own; pavements and lighting on the ground.
- **Build:** `apply_tonight.py` in the research folder, after `apply_brunch.py` and before `finish_photos.py`. New page `public/activities/tonight/`, data `public/activities/data/tonight.js`.

## Round 6: tonight, by car (Thu Dec 31, 2026, 4:10 to 5:00 pm ET)

The owner's reaction to the morning page: fewer options than he wanted, "especially if we're willing to drive", and nothing that stood out. The morning lists had covered only the beach strip, Las Olas and downtown, so everything further than about ten minutes by car was unread for tonight.

- **Seven lists read from 4:10 pm**, each by one reader and then re-opened by a second: four by kind (fireworks and lights across 27 towns, shows with seats, things to do, local editors and ticket sites) and three by area (south, north, west), from Boca Raton to Aventura and west to Weston. 289 entries, 141 different things. Second readers: 126 confirmed, 84 corrected, 33 added, 7 sold out, 2 cancelled, 37 seen on a listing site only.
- **Public celebrations found town by town:** Fort Lauderdale's Downtown Countdown, Miramar's fireworks, the Plantation Walk street party; Bal Harbour's fireworks are for residents and hotel guests. Flamingo Gardens' lights ended Dec 30.
- **Read in Chrome this afternoon:** CBS Miami's 3:46 pm report quoting the city on fireworks over the river at midnight downtown; the deadmau5 ticket page ($182.57); the comedy club; the Mai-Kai; Symphony in Lights; Miramar's page; AMC Coral Ridge showtimes; the City of Hollywood calendar; Google's New Year's Eve hours for Jaxson's and Lucky Fish; 37 Google Maps drives from the dinner table and the house (4:17 to 4:32 pm).
- **Boat seats by FareHarbor at 4:18 pm:** the lights boat has 7:30 pm (76) and 10:00 pm (69); the 8:45 pm sailing is no longer listed; the private boat has only 8:30 pm.
- **Sites that refused to open:** Reddit (the browser extension would not open it; five thread titles read through Google), Dania Pointe's events page, Lucky Fish's own site, several city sites (403), Ticketmaster and SeatGeek pages.
- **Page:** the Tonight page gains a "By car" section: 17 cards by minutes from the dinner table (4 to 39), a county map, and the remaining finds as one line each in five folded lists by area. The box of things to do before dinner became things to do from the table.
- **Not done:** nobody was phoned; lanes, bays and seats left for ten were not counted; whether the lights park admits a hired car is not stated on its pages.
- **Build:** `apply_car.py` in the research folder, after `apply_tonight.py` and before `finish_photos.py`.
