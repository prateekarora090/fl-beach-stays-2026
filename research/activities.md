# This week from Mango Key: boat day, Marriott, New Year's Eve

Boat day and Marriott day were checked Sunday Dec 27, 2026, about 5:00 to 7:00 pm Eastern, in two rounds. New Year's Eve was rebuilt from new research the same night, 9:45 pm to midnight (see the last section). Nothing was booked, held or paid for, and nobody was phoned or messaged. Each card on the pages links to the page it was read on.

| Page | What it answers | Data |
| --- | --- | --- |
| [This week](https://prateekarora090.github.io/fl-beach-stays-2026/activities/) | The three activities at a glance and where each could sit in the week | [hub.js](../public/activities/data/hub.js) |
| [Boat day](https://prateekarora090.github.io/fl-beach-stays-2026/activities/yacht/) | Captained boats, boats the family can drive, ticketed cruises, a map of what a trip from Bahia Mar passes, who may drive, Marina Village | [yacht.js](../public/activities/data/yacht.js) |
| [Marriott day](https://prateekarora090.github.io/fl-beach-stays-2026/activities/marriott/) | Who is let into the Marriott Harbor Beach, the spa route, and every hotel day pass nearby for Dec 28 to Jan 1 | [marriott.js](../public/activities/data/marriott.js) |
| [New Year's Eve](https://prateekarora090.github.io/fl-beach-stays-2026/activities/nye/) | Who is playing in Miami and near the house, six whole nights hour by hour, dinner for ten in both cities, and how ten people with a baby reach Miami (train, private yacht or car) | [nye.js](../public/activities/data/nye.js) |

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

Photo sources are in [activities-photos.md](activities-photos.md).
