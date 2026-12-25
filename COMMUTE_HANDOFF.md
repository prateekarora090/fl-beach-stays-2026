# Getting around Mango Key

**Booked base** — Mango Key in Harbor Beach, Fort Lauderdale. Use `TRIP_META` at the top of [commute-data.js](public/commute/data/commute-data.js) for the confirmed street address, dates, check-in and party. The [lodging search](HANDOFF.md), its flexible dates and the Broadwalk comparison are historical.

**What matters** — People should be able to get coffee, reach a public beach, have a meal, pick up groceries or take a short break on the water while others work or stay home. For each trip, ask who can go independently, what changes with a stroller or mobility aid, and how they get back. A quick solo ride and a trip with the whole group answer different questions.

## Four live pages

| Page | Current behavior | Where to edit |
| --- | --- | --- |
| [Three answers](https://prateekarora090.github.io/fl-beach-stays-2026/commute/) | Start here. Getting around, the beach ride and jet skis. Expand for evidence, 22 modes, photos and the separate vote. | [Answers](public/commute/answers.js), [evidence and corrections](research/three-answers.md), [mode notes](public/commute/commute.js), [styles](public/commute/commute.css) |
| [Trip planner](https://prateekarora090.github.io/fl-beach-stays-2026/commute/report/) | Choose destination, party and date. Check both directions and open one of 17 comparisons. | [Report](public/commute/report/), [destinations](public/commute-map/places.js), [schedules and offers](public/commute/data/), [initial research](research/p0/) |
| [Route map](https://prateekarora090.github.io/fl-beach-stays-2026/commute-map/) | 21 destinations. Walk, ADA scooter, e-bike / e-trike and pedal bike. Filter stops, select routes and view 12 historical road photos on 10 segments. Water Taxi filters stops only. | [Map](public/commute-map/index.html) with [shared route data](public/commute-map/places.js). Keep these two files together. Routes are precomputed. |
| [Vendor comparison](https://prateekarora090.github.io/fl-beach-stays-2026/commute/vendors/) | Search, filter by mode, status and evidence, share a single offer or compare up to three. | [Offer files](public/commute/data/vendors/), [UI and mode IDs](public/commute/vendors/), [schema, review process and open work](COMMUTE_RESEARCH.md) |

The archived PNGs and old estimates in `commute-data.js` predate the route corrections. Use the current map, registry and [source notes](research/three-answers.md) for decisions. Keep the original planner at `/` and approved lodging guide at `/family/` separate.

## Current decisions and questions

- `holiday_beach` is the public access at Holiday Drive (FL2150, roughly 0.6 mi). `beach_south` is the park entrance and `beach_park` is for facilities. The Surf Club is private. Seabreeze has designated bike lanes both ways by the house. Shared markings start around Harbor Drive beyond Holiday. Walk for the family outing.
- Distinguish Pier Sixty-Six entrance, Elate and Water Taxi F5. The Marriott forms showed no jet-ski availability. GalleryONE has dated checkout evidence for the 2.5-mile Intracoastal riding area. [See the checks](research/three-answers.md#what-the-jet-ski-checks-found). No reservation or hold.
- The [FDOT inventory](research/p0/road.md) lists 35 mph across the drawbridge and 30 on Seabreeze. Permission for a specific low-speed vehicle remains open. Check posted limits on every segment in both directions and the rental agreement. Review walking or dismounting on the bridge separately from the on-road cycling estimate.
- Mango Key has no house dock. A listing for a slip or another house grants no access. Compare hourly outings separately from rental delivery, insured storage, independent entry and permission to dock during a trip.
- Start new research with the [priority queue and evidence rules](COMMUTE_RESEARCH.md). Dated pricing belongs in the registry. The older guide and ledgers contain leads, estimates and claims still awaiting review.

## Editing the guide

- Keep the three answers short. Use `#transit-rides`, `#land-nolicense` and `#jetski-docks`. Put additional detail behind disclosures or in the linked research. Update prices, dated checks and limits in the registry first, then sync the guide, map and report.
- `OPTIONS` supplies stable IDs, photos, filter categories and voting links. `notes` and `carFree` in [commute.js](public/commute/commute.js) supply the current short summaries and passenger filter. Keep all 42 images and `#opt-<id>` links accessible. Preserve previous observations in the registry.
- Distinguish the road lane, sidewalk, median, path and water-side rail. Identify exactly where any separation starts and stops, in both directions. A provider address alone cannot establish a launch. A checkout is evidence of observed inventory only.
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
