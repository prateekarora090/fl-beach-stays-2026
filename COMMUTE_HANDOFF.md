# Getting around Mango Key

**Booked base** — Mango Key in Harbor Beach, Fort Lauderdale. Use `TRIP_META` at the top of [commute-data.js](public/commute/data/commute-data.js) for the confirmed street address, dates, check-in and party. The [lodging search](HANDOFF.md), its flexible dates and the Broadwalk comparison are historical.

**What matters** — People should be able to get coffee, reach a public beach, have a meal, pick up groceries or take a short break on the water while others work or stay home. For each trip, ask who can go independently, what changes with a stroller or mobility aid, and how they get back. A quick solo ride and a trip with the whole group answer different questions.

## Two live pages

| Page | Current behavior | Where to edit |
| --- | --- | --- |
| [Transport and water guide](https://prateekarora090.github.io/fl-beach-stays-2026/commute/) | 22 options. Search, filters, two static maps, vendors, scenarios, photo viewer and a separate poll. | [Data](public/commute/data/commute-data.js), [rendering](public/commute/commute.js), [navigation](public/commute/index.html), [styles](public/commute/commute.css), [voting](public/commute/votes.js), [images](public/commute/photos/) |
| [Walk & Bike map](https://prateekarora090.github.io/fl-beach-stays-2026/commute-map/) | 20 destinations. Walk and Bike modes, category filters, zoom, quick picks, selectable pins, route details and table. Water Taxi filters **stops**. It does not route boats. | [One standalone HTML file](public/commute-map/index.html) with inline data, SVG, CSS and JavaScript. No map service or routing engine runs in the browser. |

The [original guide notes](https://github.com/prateekarora090/fl-beach-stays-2026/blob/f8d8f05/COMMUTE_HANDOFF.md) predate the [interactive map](https://github.com/prateekarora090/fl-beach-stays-2026/commit/b783455). The map links back to the guide. The guide's “Open Full-Res Map” links open images. These pages do **not** share a destination dataset. The original planner at `/` and the approved lodging guide at `/family/` are separate.

## Open questions from the Dec 24 review

| Area | Evidence and decision still needed |
| --- | --- |
| Beach access | The guide's B1 row, walking card and scenario text imply independent access to the private Surf Club. [Club rules](https://harborbeachsurfclub.com/become-a-member/) require unrelated renters to be accompanied by a member in good standing. Plan independent trips around `beach_south` (public entrance) and `beach_park` (playground and facilities). The map estimates 12 min walking to the entrance, 15–18 with a stroller. Keep the endpoints separate. |
| Coffee and boats | `pier66_main` (7–8 min on foot), `pier66_dining` (9–12) and `pelican_wt5` (12) are different endpoints. The guide quotes 8–9 min to F5. It also gives a shorter walk to Marriott than the map's 15 min to the lobby. Match the entrance, dock or pickup before reconciling times. |
| Bike routes and golf carts | The map estimates 9 min biking to `publix` while the guide discourages riding across the drawbridge. The guide itself quotes **45 and 35 mph** in `MAPS.land.routes` and `LSV_SPEED_ROUTES`. Verify posted limits segment by segment before drawing conclusions about low-speed vehicle access. Record return direction, crossings, lane gaps and operator restrictions separately from travel time. |
| Jet skis and docks | Mango Key has no house dock. Earlier leads include [Seabreeze Key](https://www.airbnb.com/rooms/1097976296731851293) and [Lago Key](https://www.airbnb.com/rooms/888281013678453081). Independent access, delivery, overnight storage, lift compatibility, insurance, price and holiday availability remain unconfirmed. Treat hourly outings, weekly storage and docking for lunch separately. |
| Future modes | A bike trace alone does not establish permission for e-bikes, scooters, mobility devices or carts. Before adding a mode, record its actual constraints and fallback. A shared destination record keyed by place ID could eliminate duplicate walk times when the map expands. |

## Editing the guide

- **Start with `OPTIONS`.** A stable `id` connects a card, its `#opt-<id>` link and votes. `section` controls placement. `categories` drives filters independently of the license badge. The non-driver filter includes chauffeured rides. Distinguish passengers, operators and renters, and separate statutes, local restrictions, vendor policies and personal comfort.
- **Follow the relevant section.** `LEGAL_BASELINE` holds the guide's legal summaries. `#land-nolicense` compares standing and seated scooters, step-through, bench and cargo e-bikes, surreys, trikes and mobility scooters. `#licensed-fleet` covers the golf cart, Moke, minivan and chauffeured Sprinter. Check `LSV_CHECKLIST` as well as the route table. `#transit-rides` covers walking, Water Taxi, LauderGO, bus, captained rides, rail, rideshare and delivery.
- **Watercraft.** `#water-group` compares Switch, pontoons and jet cars. `#jetski-docks` covers personal watercraft, port mechanics, the vendor and dock ledgers, and the trip matrix. `MAPS.water` separates the Marriott ocean pickup (P1), marina cluster (P2) and northern Intracoastal options (P3). Vendor suggestions and outreach templates are leads and drafts. Preserve negative findings and label quote-only items.
- **Check for repeated claims.** Search the option, map captions, `SCENARIO_SHOWDOWN`, `HOUSE_COMPARISON`, budgets, drafts and hardcoded comparison tables in `commute.js`. The two PNG maps do not regenerate. Keep `ALL_PHOTOS`, files, captions, display counts and the gallery check in sync.
- **Votes.** Seven picks per person in this poll. Browser storage and manually shared links carry votes. Keep the `beach-commute-` keys isolated from the house poll. Self-identification provides no privacy. Use synthetic test data.

## Editing the map

- `PLACES` supplies the visible destinations. Join each `id` to `GEO.routes[id]` and `GEO.ends[id]`. Coordinates are SVG units. Keep category buttons, counts, `QUICK_IDS`, pill positions and the default selection valid. Extra geometry can exist without a visible stop.
- `COLORS` distinguishes Pier Sixty-Six, the northern beach strip, Holiday Drive and the western drawbridge corridor. `renderCorridors` draws the overview. `GEO.bikeInfra` distinguishes painted lanes, shared or missing segments and pedestrian-shared walkways. Preserve the distinction between a painted lane and physical separation.
- `renderActiveRoute` uses the **same base path** in both modes. `sepAlt` can supply an alternative time and description while reusing the base geometry. Only a distinct alternate path gets a second trace. Compare the highlighted route with the table and inspector before claiming a different path.

## Working across agents

1. Start from current `main` or the specific branch shared for unfinished work. Check [open PRs](https://github.com/prateekarora090/fl-beach-stays-2026/pulls) and local changes. Use a task branch or separate worktree. For parallel edits to the same data file, identify the option or stop IDs in the PR and merge by ID. Avoid reformatting the whole file.
2. Record the source URL, date checked, exact endpoint or model, assumptions, and what is still an estimate or requires confirmation. Keep evidence in the repo or PR. Prior chats, laptop files and the reports named in code comments may be unavailable in a fresh checkout. Keep private messages, reservation documents, new personal details and real vote links out of this public repo.
3. From the root use Node 22. Run `node tools/check-commute.mjs` or `node tools/check-commute-map.mjs` for focused checks. **`node tools/check-release.mjs` runs both and the lodging checks.** No package install, Python data build, remote API or personal account is needed for these tests. They check code and consistency. Recheck time-sensitive facts with primary sources.
4. [Preview both pages locally](README.md). For UI changes test narrow and wide views. Check a non-driver filter and search, open a photo, toggle Walk/Bike, select public beach and Publix, filter Water Taxi and reset. Check that the pin, highlighted route, detail and table agree.
5. In the PR summarize changed IDs, sources, tests and remaining questions. Update this handoff when decisions or entry points change. Follow [AGENTS.md](AGENTS.md) for Stays protections. [Actions](.github/workflows/family-guide.yml) verifies PRs and publishes the complete `public/` tree on successful pushes to `main`. Never edit Pages directly. To check a single-branch clone, fetch explicitly and compare the two tree IDs after publication.

```sh
git fetch origin main:refs/remotes/origin/main gh-pages:refs/remotes/origin/gh-pages
git rev-parse origin/main:public 'origin/gh-pages^{tree}'
```
