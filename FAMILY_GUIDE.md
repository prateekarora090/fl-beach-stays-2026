# Beach week maintainer guide

[Reader](https://prateekarora090.github.io/fl-beach-stays-2026/family/) · [Rankings](https://prateekarora090.github.io/fl-beach-stays-2026/family/#rankings) · [New Vrbo finds](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays/new) · [Side by side](https://prateekarora090.github.io/fl-beach-stays-2026/family/#compare/bw6,villa-del-sol) · [Research](https://prateekarora090.github.io/fl-beach-stays-2026/family/#research) · [Statewide brief (Issue #3)](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3)

## Scope and handoff

This is a separate static corner of the site. Keep the original planner, imported records and research history. The family wants time together and independent access to the sand, coffee and meals. **The reference stay in San Diego ("porch-on-the-beach" ideal)** had an indoor-outdoor dining patio right off the living room that felt part of the beach itself — plugged straight into the lively hustle & bustle of the beach community so parents, working adults, and the 1-year-old could hang out effortlessly without organizing outings. Always distinguish true sand/boardwalk-front homes from 1–2 min walks behind a parking lot or road. A house beats an equivalent set of apartments. Two kitchens in one building are worth showing. Separate addresses and three or more rooms (e.g., 3×1BR splits) stay out of the shortlist. Verify a real gathering space and the ninth adult's bed.

The family is nine adults and one infant. Four couples plus another adult is an assumption. The target is roughly $25,000 in total, including tax and mandatory fees ($10k–$18k makes group buy-in much easier). Price Dec 26, 2026 to Jan 1, 2027 first. Shift either end by one day, keeping six or seven nights. The resulting five windows, in file order, are Dec 25–31, Dec 25–Jan 1, Dec 26–Jan 1, Dec 26–Jan 2 and Dec 27–Jan 2. Keep New Year's Eve explicit.

**Dec 13 Statewide Expansion ([Issue #3](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3)):** Fort Lauderdale through Miami was the initial seed area, **but location is now explicitly relaxed statewide across warm Florida** — the neighborhood does not matter as long as a safe, walkable beach town delivers the 5 core requirements (especially direct-on-sand indoor-outdoor living + walkable cafes/restaurants + strong value). Target zones include Pinellas barrier islands (Pass-a-Grille, Treasure Island, Madeira Beach / John's Pass, Indian Rocks, Clearwater), Anna Maria / Lido / Siesta Key / Venice, SWFL (Naples / Bonita / Fort Myers Beach), Palm Beach / Delray / Deerfield, Hollywood Broadwalk / LBTS, and Vero / Cocoa / New Smyrna Flagler Ave. Always note nearest airport & late-Dec avg temperatures transparently. [Travelmath estimates 36 minutes city to city](https://www.travelmath.com/driving-time/from/Fort%2BLauderdale%2C%2BFL/to/Miami%2C%2BFL) for FLL–Miami; [Anna Maria Island](https://www.rome2rio.com/s/Anna-Maria-Island/Miami) and [Siesta Key](https://www.rome2rio.com/s/Siesta-Key/Miami) sit ~4–4½ hours from Miami (closest airports SRQ/TPA). Gulf price observations include Airbnb, SkyRun and a Vrbo checkout for both halves of a connected duplex.

## How the site works

Serve the **public** directory, then go to [the guide](http://localhost:8765/family/).

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory public
```

- `public/family/index.html`, `guide.js` and `guide.css` handle the reader, routes, gallery and comparison. Local browser storage remembers the selected homes. Use `#stay/<id>`, `#compare/id1,id2,id3` and `#research` for shareable links.
- `public/family/stays.js` holds editorial choices and **specific layouts**. The Alexander entry means apartments 1415 and 1515 on Vrbo only. An ID shared with the original planner is a building or home reference. Never copy the price or refund deadline onto a different layout. A status keeps a reference or unverified listing out of the family shortlist.
- `public/family/data/quotes.json` separates observed checkout totals, estimated pairs from Booking.com, and Vrbo combinations priced separately with each unit's actual party. The default observation date is Dec 12 ET. A quote’s own `checked_local_date` takes precedence. Preserve observation dates, URLs, cancellation terms, guest split and confidence. Archive previous observations before replacing. The price shown for The Alexander uses the high resort-fee estimate. Lyfe is a historical direct estimate. The app makes no reservation requests.
- `public/family/data/photos.json` references full and thumbnail WebP pairs in `public/family/photos/<folder>/` by numeric source index. Gaps are intentional. The Roami and Alexander galleries label the individual listing and remove byte-identical copies of shared photos. Additional screened listings use `screened-photos.json`. Existing galleries reuse `public/data/site_data.json` and `public/photos/`. Keep the listing credits and URLs. Use real listing photos only. Verify the gallery numbers for the hero collage and the comparison rows (area, common room, dining, beds, outside). A null means no photo of that subject.
- `research.js` contains the map, regional evidence, listing index and adjustable scoring table. MapLibre uses the original vendor files and OpenFreeMap. Example area labels sit near the target communities. The highlighted rectangle is the selected Vrbo viewport when explicit bounds were recorded. Destination searches may extend beyond it.
- Baseline audit on Dec 12 found the 49 original IDs, 403 photos, 1,200 food pins, 35 beach polygons and seven notes sections in the GitHub data. There were 63 options at that point. These counts describe data records. The planner can change independently. Original card names and prices can refer to older dates and different room combinations.

## Research photo comparison

The top of Research combines the pending homes, the detached-room note and two existing benchmarks. Keep one entry per layout. In `photo-review.js`, match six credited photo IDs in order for outside, beach approach, living room, sleeping, dining and a home-specific detail. Label the beach shot precisely if it only shows the shoreline or exterior. The full galleries still use the original photo records.

The date selector uses the saved check-in and checkout. The optional **Beach + food** filter looks for a single rental directly on the beach, four mapped food stops within 800 m and at least two sampled Indian delivery results. These cutoffs are a browsing aid and do not control eligibility or placement. Show missing delivery checks as unknown. DoorDash menu samples and open Uber Eats results have different coverage, so keep platform labels and avoid a common numeric score. Check exact holiday service separately.

### Walks and the Dec 13 Miami check

Research’s `#research/upgrade` filter keeps one unit, direct beach access, New Year’s Eve, four or more food stops within 800 m and a total up to $15,000. This includes less expensive alternatives on purpose. Read the child, sleeping and delivery caveats. `#research/miami` opens the area check below the Hollywood photos.

`data/miami-room-check.json` records the Booking.com search for the full group. Each row gives the search center index, the five search totals in date order and the largest unit returned on each date checked. A group price can include multiple rooms. The location filters also returned inland houses. Check dated units, the map and the final price separately. Keep checkout and tracking URLs out of public files. [Cocoa Beach’s Taft property](https://www.seasunproperties.com/property-details.php?slug=oceanfront-cocoa-beach-home) was checked separately. The multi-house listing had a conflicting availability calendar and no rooms returned for the dates tested. It is outside the Miami counts.

The Dec 13 update uses the same five verified Gulf Place venues for Great Expectations and Gritz, each routed from its own listing pin. See the linked restaurant addresses in the home records. Recheck the [winter closures](https://whilein.app/guides/30a-winter-open-seasonal-closed/), [Goatfeathers](https://www.goatfeathersseafood.com/) and [Vue closure notice](https://www.santarosaclub.com/files/Vue%20on%2030a%20Closure%20Notice%20-%20September%202026.pdf) before restoring any older names. `tools/family_walks.py` retains the changes on regeneration. The 400 m and 800 m counts come from the same active walk records.

## Register a researched house

Start with [the registration checklist and approval rules](HOUSE_REGISTRATION.md). Use a stable ID across every source for the same layout. Any agent may research a property. A new house with no placement remains in Research. Keep unapproved split plans and proposed repricing of existing stays in the research workspace. The owner must explicitly approve all Stays additions and edits, named Top Picks and any separate-unit exceptions.

## Shortlist and map

[approvals.js](public/family/approvals.js) sets the stable order. [shortlist.js](public/family/shortlist.js) controls membership and filters. The twenty approved main stays include the connected duplex and the shorter Happy Ours quote. The Top Picks are The Broadwalk House, Villa Del Sol, Mango Key, Middle River Estate and Surfside Cove. Keep the former Hollywood Broadwalk Pool Villa links and votes mapped to `bw6` through `identity.js`. Four split plans stay in `#stays/pairs`. Preserve former direct links by routing them to the matching section. Keep the W and Galt records archived. The original 63 records are a separate snapshot.

The [Map tab](https://prateekarora090.github.io/fl-beach-stays-2026/family/#map) plots the twenty approved main origins from `walks.json`. `explore.js` separates overlapping labels in screen space. Select a number or photo to see the neighborhood at `#map/<id>`. In Rankings the active map is above the chart at window widths up to 1,000 pixels. Check the phone layout and a 706 × 647 window, including pin selection, hover and the return to all stays. Update the module query in `index.html` and changed imports together on release. Returning tabs can offer a refresh without interrupting an open ballot.

## Welcome and voting

The family landing page lives at `/family/` and `#home`. `#stays` and `#stays/picks` open the five Top Picks. `#stays/all` opens Stay together. `#stays/second` shows five Panhandle homes and a separate link to Hendrick Key with its open canal warning. The illustrated header, featured stays, search summary and ballot are in `welcome.js`, `welcome.css` and `shore.svg`. The original planner remains available at the repository site root.

On Dec 13, the owner explicitly approved hardcoding the 10-person family roster (including Myra’s Tiny Traveler Corner) with `iam<name>` self-identification and up to 5 votes per person in `public/family/votes.js` for this temporary trip site. Private messages and children’s photos/videos remain strictly excluded. Votes persist locally in `localStorage`, appear live across Vote, Stays, Detail, Compare and Home, and sync across phones via timestamped URL fragments (`?votes=...`) or pasting family chat vote messages into the merge box. Test self-identification, the 5-vote cap, Myra’s corner, URL vote merging, and mobile layout after changing the voting code or property IDs.

## Five measures in the reader

Use `#rankings` or pin a selection such as `#rankings/bungalow/connected`. Choose a group to recalculate ranks. The original planner has its own snapshot. Five-, six- and seven-night homes appear together on non-price measures. Split plans remain in Two units. Chart marks support pointer preview, keyboard focus, click and tap. The table below sorts by each measure. Photo cards, comparisons and detail pages always use the full shortlist as their reference group.

Maintain the area and beach observations and sources in `rankings.js` alongside each new stay. Price ranks compare tax-inclusive quotes for the selected duration, initially six nights. Per-night mode compares lengths. A single comparable quote remains unranked. The tax filter keeps dated quotes including tax. Space sums the layout's interior area. Together ranks one home above a connected duplex, then separate units. Food counts the ten-minute samples in walks.json. Beach uses the longer time when sources disagree. Unknowns receive no rank. Ties share a position and the next position skips the tied entries. These ranks remain independent of the seven adjustable editorial scores.

The value and rank are equally prominent in each metric. Keep descriptive text for hover, focus and tap in `meaning()`. The rankings map follows preview and pin, using `walks.json` origins, the original planner coordinates for archived options, and OpenFreeMap with MapLibre. `locator.js` and `locator.css` handle the nearby and coast views, expanded map and explanations. All pin locations are approximate.

The connecting lines and inline values live in `trace.js`. The chart uses actual rendered marker centres, including offset ties. Hover or focus should change the trace without changing the URL. Click or tap should pin the option and update its link. Leaving a mark restores the pin. When one value is missing, a faint dotted segment passes over that row without drawing a marker. Recheck after changing the window width and with the original planner.

## Full-party search without a bedroom minimum

The full-party section of [Research](https://prateekarora090.github.io/fl-beach-stays-2026/family/#research) shows the follow-up search. The December 12 Fort Lauderdale barrier, Hollywood/Hallandale, Sunny Isles/Surfside and Miami Beach views each cover the five windows for nine adults plus a one-year-old. No bedroom minimum, price cap or required beach tag. The four maps account for 71, 74, 86 and 135 priced observations, 366 overall. There are 60 distinct exact titles. They include hotel bundles and homes away from the beach. Repeated units, overlapping maps and duplicate advertisements prevent a unique property count. The sample gives no guarantee about missing listings. No universal nine-adult-only or ten-adult-only search was made.

The Pompano–Delray extension adds 23 appearances separately. Key Biscayne had a human verification interruption. Its five earlier searches with a four-bedroom minimum remain in the older ledger only. Do not combine counts with the older pass. Do not infer direct sand access from a beach tag, or occupancy permission for an infant from an adults-only result.

Rebuild `shoreline.json` with `node tools/family-shoreline.mjs` from the repository root. The builder reads the five full-party columns of `vrbo-second-north.json`, three new `vrbo-audit-*.json` files, and screening notes from the earlier coverage data. It keeps observed prices distinct from estimates and leaves mixed-currency northern rates blank. Only links captured for a search are offered for replay. `audit.js` renders the clickable date table, searchable title list and limitations. The independent Fort Lauderdale destination check for Dec 26–Jan 1 showed zero “On the beach” records and one “Oceanfront” result, the three studios in listing 4003034, $12,632 including fees. This cross-check does not add to the counts.

## Evidence and reproducibility

`public/family/data/vrbo-*.json` are dated research inputs. Treat them as observations. The main pass used the public Vrbo map, 9 adults plus a child aged 1, four or more bedrooms, across eight overlapping views and all five windows. No beachfront or budget filter was needed for the main screen. Search links retain the dates, party, bedroom count, and destination or bounds. Navigate normally, use the map and inspect every priced page, including results below the initial screen. Record sold-out fillers separately and preserve ambiguous, duplicate and rejected leads.

| Source | Priced appearances across all dates | Scope |
|---|---:|---|
| north | 313 | Fort Lauderdale Beach destination, including spillover |
| barrier | 49 | Narrower Fort Lauderdale barrier-island check across five windows |
| extension | 200 | Deerfield Beach Pier destination with spillover |
| outer | 18 | Northern coastal rectangle through Delray |
| central | 64 | Dania, Hollywood, Hallandale and overlap |
| south | 214 | Three rectangles around Miami Beach, Sunny Isles and Key Biscayne |

The sum of 858 is a count of **appearances**. The 49 barrier and 18 outer appearances were also in the regional searches. Multiple ads, overlapping maps, approximate pins and changing inventory make a universal unique-home count unreliable. IDs 3003845 and 4901775 appear to advertise the same Broadwalk house. A separate central main-date buffer returned 20 additional inland hits. The Miami-area two-bedroom search checked 288 priced pins across seven pages for five adults and the infant on the main dates. Partners for four adults were tested selectively. Do not infer that a missing pin was sold out. No claim of universal coverage applies to two-unit combinations, different minimum stays, the Gulf or hidden inventory.

The four `vrbo-second-*.json` files describe follow-ups outside the main count, including relaxed room filters, partial-party discovery, manager calendars and two Siesta Key windows. Keep them separate from the 858 appearances. Surf Side (4535771) was previously screened out by bedroom count. A full-party checkout priced the home for Dec 27–Jan 2. Check the deposit or waiver and refund deadline. Beachside Bungalow (20279484ha) covers both connected halves for Dec 26–Jan 2 and was nonrefundable. Keep the seven-night quote separate from six-night totals. The two galleries use 36 and 51 images respectively.

A separate W pass in `vrbo-w.json` ran all five date windows for both 5 adults plus infant and 4 adults with a 2+ bedroom minimum on a close-up Central Beach map. None of the nine titles in 56 priced observations could be confirmed as a W residence. This does not establish a sellout across all channels.

The northern title files use five-character counts by window. Search cards are fee-inclusive where stated. Pin prices are rounded nightly rates. Never treat these as after-tax totals. The combined index merges exact listing URLs, preserves prices from complementary dates and leaves truly missing prices empty. The original ledgers remain authoritative for each viewport.

```sh
python3 tools/family_coverage.py
node tools/family-shoreline.mjs
node tools/check-release.mjs
node --check public/family/guide.js
node --check public/family/rankings.js
node --check public/family/trace.js
node --check public/family/audit.js
node --check public/family/research.js
```

Run with Python 3 and Node 22+. The coverage builder validates observed counts and writes `coverage.json`. The Node checks cover layouts, image files, scores, fee arithmetic, dates, guests and geographic latitude overlap. Recheck geographic coverage on the actual shoreline after changing bounds. For a new search date, save a dated copy of the old inputs and update totals, geography, links and any affected copy in the reader.

## Walk and scoring methodology

`data/walks.json` inside the family folder is a derived [OpenStreetMap](https://www.openstreetmap.org/copyright) database under ODbL, © OpenStreetMap contributors. `tools/family_walks.py` accepts a directory of small public OSM map JSON extracts named `guide-<area>map.json`. Area keys are in the script. Use the OSM API 0.6 map format or a compatible local extract extending at least 1 km around the pin. The December check used eleven neighborhood extracts, with two Siesta stays sharing one. Server operation needs no GIS service. For deliberate local refreshes run `python3 tools/family_walks.py /path/to/extracts`.

Street-network distances include short connectors from approximate home and venue points. Dijkstra uses road and path segments and excludes explicit private access where known. Estimates use 80 metres per minute. Stairs, missing sidewalks, gates, wait times and holiday openings need human verification. Named restaurant, café, bakery, fast food and coffee points form a sample within 800 m. The Broadwalk adds three café pins from the original planner. The Alexander has sparse OSM coverage, so shows the hotel's own two on-site options. Beach estimates are separate host, listing or original planner observations. Review actual public entrances, major roads, parking areas, elevators and the sand approach.

The Dec 13 statewide extension uses approximate Vrbo map pins. Each new OSM extract covers ±0.0115° longitude and ±0.0105° latitude, with the listing number as the area key. For a targeted refresh supply only the research IDs after the directory, e.g. `python3 tools/family_walks.py /path/to/extracts stargazer whale-rested`. The matching restaurant or tourism websites cited in each detail record supplement missing OSM labels. In Miramar these are the coffee shop at 1708 Scenic Gulf Drive, Pascalli at 1688 and Whale’s Tail at 1373. In Daytona they include Venn Bar at 1901 South Atlantic, Daytona Diner at 2043 and two businesses at The Shores Resort at 2637. Both resort venues use the same mapped building footprint. The standalone address node at 2637 snapped to a disconnected segment. Confirm visitor access and the entrance. In Seacrest an empty sample means unknown and the nearest documented café is timed separately.

Default weights are beach 25, together 25, food 20, price 10, condition and reviews 10, infant setup 5 and remote work 5. Ratings are editorial on a ten-point scale. Multiply each rating by its weight, sum, divide by total weight and multiply by ten for family fit. Restaurant variety and road crossings matter more than raw point counts. Penalize missing bed information, over-budget prices and uncertain fees. Unverified or unavailable homes never rank with the active group.

## Deployment

Run `node tools/check-release.mjs` on the reviewed branch. The [GitHub Actions workflow](.github/workflows/family-guide.yml) checks PRs and automatically publishes the public tree after merge. Check for concurrent edits before merging, then verify the deployed tree, Pages build and live links. A change to approval records requires the human owner to label the PR. Never apply that label yourself.

For a manual deployment only if automation is unavailable, follow the full parity procedure below.

After merging, fetch both branches again. Compare the starting Pages tree with the previous public tree and reconcile any concurrent updates. Copy only reviewed changes to the Pages checkout. Commit locally and run `node tools/check-release.mjs /path/to/pages-checkout` from the clean merged source checkout. This checks the complete trees for equality. Push without force, wait for the matching Pages build and verify live links. Update versions on the index, imported modules and changed JSON together.

The home page links to the chart and comparison, and uses thumbnails from surf and bungalow. Update its count and links if the shortlist evolves. Keep the full `public/family/` subtree on main and `family/` on the Pages branch. The existing build scripts do not generate it. Do not prune this folder during another agent's deployment. The separate single-file export still covers the original planner only. Fetch the latest Pages tip first, copy the guide and the navigation changes in index.html and styles.css, inspect the staged paths, and push a fast-forward update. Never force push over a simultaneous deployment. Test the live guide, one gallery, comparison and research view. Store no personal messages, session credentials or private checkout links in public artifacts.

### Walking and Miami access · Dec 13

The owner approved location-only annotations on all 13 Stays and the four Two units cards on Dec 13. The photo comparison, individual pages, Compare and selected map caption use the same notes. No change to prices, placement, photos, ratings or Top Picks. Keep the earlier mapped samples intact, including empty samples and multiple venues at one address.

For each layout add a short label, local source, walk note and optional `lively` flag in `public/family/neighborhoods.js`. A lively walk means a destination with shops, music or a cluster of independent places to eat within about ten minutes, based on the local source and the route evidence. A single café with a music schedule or a handful of drive-throughs is insufficient. This is an editorial filter in Research. It does not predict winter crowds, step-free access, holiday service or delivery.

The Miami link opens a driving route from the approximate pin to Downtown Miami. Keep regional drive estimates from the guide. For closer properties the estimates use light-traffic area references with extra allowance for the beach roads. See [Hollywood Beach](https://www.rome2rio.com/s/Margaritaville-Hollywood-Beach-Resort/Downtown-Miami-Historic-District), [Hallandale](https://www.rome2rio.com/s/Hallandale-Beach/Downtown-Miami), [Sunny Isles](https://www.rome2rio.com/s/Sunny-Isles-Beach/Downtown-Miami), [Miami Beach](https://www.rome2rio.com/s/Miami-Beach/Downtown-Miami), [Mid-Beach](https://www.rome2rio.com/s/Mid-Beach/Downtown-Miami) and [Fort Lauderdale](https://www.rome2rio.com/s/Fort-Lauderdale/Downtown-Miami). Recheck live traffic and holiday closures before setting out.

### Indian delivery and pool labels · Dec 13

The owner explicitly approved surfacing the already-calculated Indian restaurant delivery counts and pool status as color-coded emoji chips across Stays, Two units, Research, Detail, Compare, Rankings, Map and Home without changing prices, placements, photos, ratings or Top Picks.

- `public/family/data/delivery.json` consolidates the live Dec 13 guest-mode Uber Eats Delivery checks for 42 stays (combining the 20 earlier local checks, the 14 statewide additions, 5 same-building/same-block landmark shares within 277 m, and 2 live gap checks covering Tang-O-Mar/Gulf Pines and Blue Mountain Beach), alongside the 6 DoorDash-checked Research homes in `public/family/food-check.js` (48 of 48 layouts covered). Hovering or tapping any `🍛` chip, Walk & delivery metric, or Food & deliv. ranking cell opens the restaurant list popover (`public/family/delivery.js` + `public/family/locator.js`). Color thresholds on Uber Eats counts: green (`4+`), yellow (`3`), red (`≤ 2`).
- `public/family/pools.js` stores verified pool/swim-spa status for all 48 layouts independently of `stays.js` so approved SHA-256 fingerprints stay intact: green for private pools / splash pools, yellow for shared/community pools, swim spas or unfenced-pool safety flags, and red for no pool.
