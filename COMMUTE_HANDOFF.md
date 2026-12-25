# Getting around Mango Key

**Booked base** — Mango Key in Harbor Beach, Fort Lauderdale. Use `TRIP_META` at the top of [commute-data.js](public/commute/data/commute-data.js) for the confirmed street address, dates, check-in and party. The [lodging search](HANDOFF.md), its flexible dates and the Broadwalk comparison are historical.

**What matters** — People should be able to get coffee, reach a public beach, have a meal, pick up groceries or take a short break on the water while others work or stay home. For each trip, ask who can go independently, what changes with a stroller or mobility aid, and how they get back. A quick solo ride and a trip with the whole group answer different questions.

## Four live pages

| Page | Current behavior | Where to edit |
| --- | --- | --- |
| [Dynamic trip report](https://prateekarora090.github.io/fl-beach-stays-2026/commute/report/) | Start here. Choose destination, party and date. Check both directions and compare 16 sets of offers. | [Report](public/commute/report/), [shared destinations](public/commute-map/places.js), [schedule and offer data](public/commute/data/), [evidence](research/p0/) |
| [Transport and water guide](https://prateekarora090.github.io/fl-beach-stays-2026/commute/) | 22 options. Search, filters, two static maps, vendors, scenarios, photo viewer and a separate poll. | [Data](public/commute/data/commute-data.js), [rendering](public/commute/commute.js), [navigation](public/commute/index.html), [styles](public/commute/commute.css), [voting](public/commute/votes.js), [images](public/commute/photos/) |
| [Route map](https://prateekarora090.github.io/fl-beach-stays-2026/commute-map/) | 20 destinations. Walk, ADA scooter, e-bike / e-trike and pedal bike. Filter stops, select routes and view 12 road photos on 10 segments. Water Taxi filters stops only. | [Map](public/commute-map/index.html) with [shared route data](public/commute-map/places.js). Keep these two files together. Routes are precomputed. |
| [Vendor comparison](https://prateekarora090.github.io/fl-beach-stays-2026/commute/vendors/) | Search, filter by mode, status and evidence, share a single offer or compare up to three. | [Offer files](public/commute/data/vendors/), [UI and mode IDs](public/commute/vendors/), [schema, review process and open work](COMMUTE_RESEARCH.md) |

The guide's “Open Full-Res Map” links open images. Neither those images nor the guide text automatically pick up route changes. Keep the original planner at `/` and approved lodging guide at `/family/` separate.

## Current decisions and questions

- For an independent beach trip, plan around `beach_south` (public entrance, estimated 12 minutes walking, 15–18 with a stroller) or `beach_park` (facilities). [Club rules](https://harborbeachsurfclub.com/become-a-member/) restrict unrelated renters. Arrival at the gate does not establish entry.
- Keep the Pier Sixty-Six entrance, dining and F5 dock separate. The guide now uses 7–8, 9–12 and 12 minutes on foot respectively. The 15-minute Marriott estimate ends at the lobby. [P1 visitor access and equipment](https://prateekarora090.github.io/fl-beach-stays-2026/commute/vendors/?offer=bouyah-marriott) are unresolved.
- The [FDOT inventory](research/p0/road.md) lists 35 mph across the drawbridge and 30 on Seabreeze. Permission for a specific low-speed vehicle remains open. Check posted limits on every segment in both directions and the rental agreement. Review walking or dismounting on the bridge separately from the on-road cycling estimate.
- Mango Key has no house dock. A listing for a slip or another house grants no access. Compare hourly outings separately from rental delivery, insured storage, independent entry and permission to dock during a trip.
- Start new research with the [priority queue and evidence rules](COMMUTE_RESEARCH.md). Dated pricing belongs in the registry. The older guide and ledgers contain leads, estimates and claims still awaiting review.

## Editing the guide

- **Start with `OPTIONS`.** A stable `id` connects a card, its `#opt-<id>` link and votes. `section` controls placement. `categories` drives filters independently of the license badge. The non-driver filter includes chauffeured rides. Distinguish passengers, operators and renters, and separate statutes, local restrictions, vendor policies and personal comfort.
- **Follow the relevant section.** `LEGAL_BASELINE` holds the guide's legal summaries. `#land-nolicense` compares standing and seated scooters, step-through, bench and cargo e-bikes, surreys, trikes and mobility scooters. `#licensed-fleet` covers the golf cart, Moke, minivan and chauffeured Sprinter. Check `LSV_CHECKLIST` as well as the route table. `#transit-rides` covers walking, Water Taxi, LauderGO, bus, captained rides, rail, rideshare and delivery.
- **Watercraft.** `#water-group` compares Switch, pontoons and jet cars. `#jetski-docks` covers personal watercraft, port mechanics, the vendor and dock ledgers, and the trip matrix. `MAPS.water` separates the Marriott ocean pickup (P1), marina cluster (P2) and northern Intracoastal options (P3). Vendor suggestions and outreach templates are leads and drafts. Preserve negative findings and label quote-only items.
- **Check for repeated claims.** Search the option, map captions, `SCENARIO_SHOWDOWN`, `HOUSE_COMPARISON`, budgets, drafts and hardcoded comparison tables in `commute.js`. The two PNG maps do not regenerate. Keep `ALL_PHOTOS`, files, captions, display counts and the gallery check in sync.
- **Votes.** Seven picks per person in this poll. Browser storage and manually shared links carry votes. Keep the `beach-commute-` keys isolated from the house poll. Self-identification provides no privacy. Use synthetic test data.

## Editing the map

- `PLACES` supplies the visible destinations. Join each `id` to `GEO.routes[id]` and `GEO.ends[id]`. Coordinates are SVG units. Keep category buttons, counts, `QUICK_IDS`, pill positions and the default selection valid. Extra geometry can exist without a visible stop.
- `COLORS` distinguishes Pier Sixty-Six, the northern beach strip, Holiday Drive and the western drawbridge corridor. `renderCorridors` draws the overview. `GEO.bikeInfra` distinguishes painted lanes, shared or missing segments and pedestrian-shared walkways. Preserve the distinction between a painted lane and physical separation.
- `getPrimaryRoutePath` selects the Beach Park road loop for bikes and e-bikes. Other modes can share geometry. `renderActiveRoute` draws a separate alternative only for the applicable mode when `sepAlt.routePath` exists. Compare the highlighted route with the table and inspector. Check both the hover preview and click-through modal for road photo changes.

## Working across agents

1. Start from current `main` or the specific branch shared for unfinished work. Check [open PRs](https://github.com/prateekarora090/fl-beach-stays-2026/pulls) and local changes. Use a task branch or separate worktree. For parallel edits to the same data file, identify the option or stop IDs in the PR and merge by ID. Avoid reformatting the whole file.
2. Record the source URL, date checked, exact endpoint or model, assumptions, and what is still an estimate or requires confirmation. Keep evidence in the repo or PR. Prior chats, laptop files and the reports named in code comments may be unavailable in a fresh checkout. Keep private messages, reservation documents, new personal details and real vote links out of this public repo.
3. From the root use Node 22. Run `node tools/check-commute.mjs`, `node tools/check-commute-map.mjs`, `node tools/check-commute-report.mjs` or `node tools/check-commute-vendors.mjs` for focused checks. **`node tools/check-release.mjs` runs all four and the lodging checks.** No install, Python data build, remote API or personal account is needed. The checks cover code and consistency. Recheck time-sensitive facts with primary sources.
4. [Preview all four pages locally](README.md). For UI changes test narrow and wide views. Check a non-driver filter, search, open a photo, toggle modes, select public beach and Publix, filter Water Taxi and reset. Check that pin, highlighted route, detail and table agree. Follow a mode into vendors, open evidence, compare two offers, reload the link and reset.
5. In the PR summarize changed IDs, sources, tests and remaining questions. Update this handoff when decisions or entry points change. Follow [AGENTS.md](AGENTS.md) for Stays protections. [Actions](.github/workflows/family-guide.yml) verifies PRs and publishes the complete `public/` tree on successful pushes to `main`. Never edit Pages directly. To check a single-branch clone, fetch explicitly and compare the two tree IDs after publication.

```sh
git fetch origin main:refs/remotes/origin/main gh-pages:refs/remotes/origin/gh-pages
git rev-parse origin/main:public 'origin/gh-pages^{tree}'
```
