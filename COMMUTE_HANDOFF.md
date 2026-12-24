# Mango Key Commute & Water Guide — Repo Handoff

Now that **Mango Key (`1611 Seabreeze Blvd, Harbor Beach, Fort Lauderdale, FL 33316`)** is booked for **Dec 26, 2026 – Jan 2, 2027** (9 adults + 1 baby, age 1), all commute, land-mobility, watercraft, dock, and local transit research lives in a dedicated companion web guide inside this repository:

- **Live Public Website:** `https://prateekarora090.github.io/fl-beach-stays-2026/commute/`
- **Entry Point:** `public/commute/index.html`
- **Structured Data (Machine-Readable ES Module):** `public/commute/data/commute-data.js`
- **Family Voting Module:** `public/commute/votes.js` (reuses the owner-approved 10-person roster & `iam<name>` self-ID under isolated `localStorage` keys `beach-commute-votes-v1` / `beach-commute-voter-v1`)
- **All 42 Verified Photos & Custom Maps:** `public/commute/photos/`
- **Automated Parity & Integrity Check:** `node tools/check-commute.mjs`

## Zero Impact on House-Guide Locks
- `public/commute/` is completely decoupled from `public/family/` and never modifies `public/family/approvals.js`, `tools/approved-stays.json`, or any approved Stays files.
- `.github/workflows/family-guide.yml` continues to verify `node tools/check-release.mjs` on every PR/push and automatically publishes `HEAD:public` to `gh-pages` (publishing both `/family/` and `/commute/`).

## What Is Documented in `public/commute/data/commute-data.js`
1. **Legal Baseline (2026 Florida Statutes):** NYC learner’s permit (`§ 316.2122`), foreign licenses (`§ 322.04`, no IDP), zero-license e-bikes/e-trikes (`§ 316.20655`) & standing/seated ≤20 mph scooters (`§ 316.003(48)`, `§ 316.2128`), ADA sidewalk mobility scooters, zero-license boating/Jet Ski quiz (`§ 327.395`), strict Florida Jet Ski sunset ban (`§ 327.39(3)`, ~6:06 PM late Dec), LSV speed/parking/DUI/baby car-seat laws (`§ 316.2122`, `§ 316.613`), and red lines (49cc mopeds `§ 322.03`, traditional golf carts `§ 316.212`, Broward B-cycle closed).
2. **Part 1 — Group Watercraft (5 photos):** `Sea-Doo Switch` (13-ft 4–5 pax & 21-ft 7–9 pax dry with Jet Ski handlebars), `Self-Drive Pontoons / Tritoons` (6–12 pax dry), and `2- & 4-Seater Jet Cars`.
3. **Part 2 — Real Fort Lauderdale Street Map (`Map 1`) + All 8 License-Free Land Tiers (18 photos + Map 1):** Kick scooters, seated ≤20 mph scooters, moped-style fat-tire e-bikes (1- & 2-seater `RadRunner Plus` near Pier 66), step-through e-bikes, long-tail cargo e-bikes, 3+ rider options (Hollywood Broadwalk 4-wheel canopy Surreys + Mango Key trio combos), 3-wheel adult electric trikes (Pedego/Lectric/Big Cat), and ADA 3- & 4-wheel electric mobility scooters (with the Ultra Light 200-lb vs. Lightweight trunk-fit stock catch + free Sebastian St beach wheelchairs).
4. **Parts 3 & 4 — Standard Jet Skis, Waterway Map (`Map 2`), Floating Ports Visual Explainer & Pure Objective Evidence Ledger (9 photos + Map 2):** All 5 PWC classes (7 photos), `P1`/`P2`/`P3` pickups, water travel times, nearest non-ethanol fuel dock (`Lauderdale Marina`), Q1–Q4 logistics & commute matrix, Floating Port/Lift mechanics (2 photos), and the raw evidence audit of 15+ local PWC vendors + 9 dock/marina platforms (`DockSkipper`, `Dockshare`, `PierShare`, `YachtNSlip`, `FoxStays`, `Dockwa`, `DockLocators`, `BoatSlipsFtLauderdale`, `Craigslist`, plus `Latitude Key Concierge`).
5. **Part 5 — Licensed-Driver & Chauffeur Fleet (8 photos):** 6-passenger street-legal golf cart (LSV), 4-passenger Blue Moke, 7-passenger Toyota Sienna Minivan (`$1,000/wk`), and 13-passenger VIP Chauffeur Mercedes Sprinter (`$295` 1st hr / `$250` extra hr), plus verified posted LSV speed limits around Mango Key, parking rules, and a 5-question checklist.
6. **Part 6 — Walking, Free & Public Transit, Rides & Baby Car-Seat Plan:** Pure walking, Fort Lauderdale Water Taxi (`F5` Pier Sixty-Six), FREE `LauderGO! Micro Mover` (`Ride Circuit`), FREE `Beach Link` & `Seabreeze Tram`, `BCT Route 40` (`$2`), `EcoBoats` (Bahia Mar), `Brightline` + Miami public `Waymo`, `Uber Family Profile`, Fort Lauderdale’s no-Uber-Car-Seat warning (*Cosco Scenera Next*, `Kidmoto`, `iLimo`), and house delivery (`Instacart`, `Uber Eats` / `DoorDash`).
7. **Part 7 — Scenario Showdown, Mango Key vs. Broadwalk Snapshot & Optional Starting-Point Vendor Leads:** Note that every vendor listed at the bottom of each option card is explicitly framed as a starting-point suggestion (not guaranteed to be the best or only vendor, nor requiring phone calls) so future agents can independently compare, update, or replace vendors.

## Open Follow-Up Ideas for Future Conversations
- **Interactive Dynamic Route Map:** Build an interactive MapLibre GL map (reusing `public/vendor/maplibre-gl.*` already in this repo!) toggling per-mode reachability layers (Walking, ADA Mobility Scooter sidewalks, E-Bike/E-Trike Green/Yellow/Red routes, LSV ≤35 mph road network, Water Taxi stops, and Jet Ski/Boat waterways) from `1611 Seabreeze Blvd` to neighborhood restaurants, beaches, and attractions.
- **Independent Vendor Price & Online-Booking Expansion:** Search additional Fort Lauderdale online-bookable vendors for mobility scooters, e-bikes/e-trikes, golf carts, Sea-Doo Switch, and private docks to expand beyond the starting-point leads in `commute-data.js`.
