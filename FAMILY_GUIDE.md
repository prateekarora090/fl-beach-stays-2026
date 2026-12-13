# Beach week maintainer guide

[Reader](https://prateekarora090.github.io/fl-beach-stays-2026/family/) · [Rankings](https://prateekarora090.github.io/fl-beach-stays-2026/family/#rankings) · [New Vrbo finds](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays/new) · [Side by side](https://prateekarora090.github.io/fl-beach-stays-2026/family/#compare/bw6,villa-del-sol,alexander) · [Research](https://prateekarora090.github.io/fl-beach-stays-2026/family/#research) · [Statewide brief (Issue #3)](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3)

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

## Register a researched house

The family guide uses files in Git. There is no web form or database. Use one stable ID per home and layout, even when the manager and Vrbo both list it. The family guide is separate from the original 63 records. Leave the original snapshot and historical search counts intact.

Use [Happy Ours](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stay/happy-ours) as the example for a priced home outside the shortlist. [Compare it with Villa Del Sol](https://prateekarora090.github.io/fl-beach-stays-2026/family/#compare/villa-del-sol,happy-ours) to see the result.

1. **Register the layout.** Check for duplicate names, IDs and addresses. Add a record to `public/family/stays.js` with a short `status` explaining the exclusion, such as `5 nights only`. Add `compareWith` pointing to the ID of a shortlisted home for a featured research card, a link from that home, and a five-measure comparison without a rank. A reference with only `status` goes in Near misses. Both remain outside Top picks, the ranked map and the ballot.
2. **Record the tradeoffs.** Include the sleeping plan for all nine adults, space for the baby, stairs, meals, work, beach path, food and review evidence, seven scores and source links. Spell out the checkout date and whether it includes New Year’s Eve. Separate advertised capacity and a successful quote from confirmed permitted occupancy. Include travel and weather context for a new region.
3. **Save each quote.** In `public/family/data/quotes.json` use the same ID for every channel. Preserve the guest mix, check date, URL, stay dates, actual nights, mandatory fees, tax, cancellation terms and the checkout stage. For a featured research alternative set `research_only` to `true`. The six- and seven-night windows remain unchanged. The first Dec 26 quote, or the first available quote otherwise, sets the displayed total. Keep the stay’s price and dates consistent with it.
4. **Attach the evidence.** Save full and thumbnail WebP pairs in `public/family/photos/<folder>/` with credited captions and categories in `data/photos.json` under the family directory. Set `folder`, `photoCredit`, `hero` and the five `compare` photo IDs in the stay. Add the area and origin to `tools/family_walks.py`, rebuild the walks using the extracts described below and check the named routes. Set the sourced size, estimate flag and beach minutes in `rankings.js`. Leave unknown size blank.
5. **Check and publish.** Run `node tools/check-family.mjs`, refresh changed asset versions in the guide and test `#research`, `#stay/<id>`, the gallery, map and `#compare/<shortlist-id>,<id>` on desktop and phone. Confirm exclusion from voting and rankings. Publish the guide using the deployment instructions below, then verify the same links on Pages.

To promote a home, confirm an eligible quote and group layout, archive older prices, remove the research flags and `compareWith`, and update highlights, filters, counts and tests. A price for five nights never fills a six-night slot.

## Shortlist and map

Use `shortlist.js` for the stay filters, landing page carousel and map. An item with a status is a reference. Top picks include all five whole homes and the connected duplex. The four separate pairs stay on the same page below and have their own `#stays/pairs` filter. `#stays/all` shows all ten full cards. Keep the main list ordered with whole properties first and maintain the short summaries in `highlights`. The original planner's 63 records remain a separate historical comparison.

The [Map tab](https://prateekarora090.github.io/fl-beach-stays-2026/family/#map) plots all ten approximate origins from `walks.json`. `explore.js` separates overlapping labels in screen space. Select a number or photo to see the neighborhood at `#map/<id>`. In Rankings the active map is above the chart at window widths up to 1,000 pixels. Check the phone layout and a 706 × 647 window, including pin selection, hover and the return to all stays. Update the module query in `index.html` and changed imports together on release. Returning tabs can offer a refresh without interrupting an open ballot.

## Welcome and voting

The family landing page lives at `/family/` and `#home`. `#stays` remains the direct top picks link. The illustrated header, featured stays, search summary and ballot are in `welcome.js`, `welcome.css` and `shore.svg`. The original planner remains available at the repository site root.

The generic ballot accepts a first name. An optional invitation fragment, such as `#home?crew=Alex,Lee&baby=Tiny`, sets a local roster while that page stays open. The fragment is visible to anyone who receives the link. Reopen it after refreshing or opening a new tab. Never check real names, invitations, private family photos, video links or votes into this public repo. Votes are copied or shared at the visitor’s request, with an optional second line for the smallest traveler. To count replies, paste the vote lines into the local tally in chronological order. Keep the latest choice per name. No shared database or automatic delivery. Test card-to-ballot selection, the landing page carousel and mobile layout after changing the roster code or property IDs.

## Five measures in the reader

Use `#rankings` or pin a selection such as `#rankings/bungalow/connected`. Choose a group to recalculate ranks. The original planner has its own snapshot. The ten current choices exclude the original W pair, the unconfirmed Galt house and the five-night Happy Ours quote. Chart marks support pointer preview, keyboard focus, click and tap. The table below sorts by each measure. Photo cards, comparisons and detail pages always use the full shortlist as their reference group.

Maintain the area and beach observations and sources in `rankings.js` alongside each new stay. Price ranks the group total for the displayed dates, including estimates marked with ~. The tax filter keeps checkout quotes. Space sums the layout's interior area. Together ranks one home above a connected duplex, then separate units. Food counts the ten-minute samples in walks.json. Beach uses the longer time when sources disagree. Unknowns receive no rank. Ties share a position and the next position skips the tied entries. These ranks remain independent of the seven adjustable editorial scores.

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
node tools/check-family.mjs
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

Default weights are beach 25, together 25, food 20, price 10, condition and reviews 10, infant setup 5 and remote work 5. Ratings are editorial on a ten-point scale. Multiply each rating by its weight, sum, divide by total weight and multiply by ten for family fit. Restaurant variety and road crossings matter more than raw point counts. Penalize missing bed information, over-budget prices and uncertain fees. Unverified or unavailable homes never rank with the active group.

## Deployment

The home page links to the chart and comparison, and uses thumbnails from surf and bungalow. Update its count and links if the shortlist evolves. Keep the full `public/family/` subtree on main and `family/` on the Pages branch. The existing build scripts do not generate it. Do not prune this folder during another agent's deployment. The separate single-file export still covers the original planner only. Fetch the latest Pages tip first, copy the guide and the navigation changes in index.html and styles.css, inspect the staged paths, and push a fast-forward update. Never force push over a simultaneous deployment. Test the live guide, one gallery, comparison and research view. Store no personal messages, session credentials or private checkout links in public artifacts.
