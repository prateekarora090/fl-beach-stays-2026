# Local / Non-Remote Conversation Handoff (Bot-Gated OTA & Arbitrage Queue)

**Before adding a house**, read [AGENTS.md](AGENTS.md) and [house registration](HOUSE_REGISTRATION.md). Research can proceed independently. Stays edits need explicit approval. Only Broadwalk, Villa Del Sol and Gritz Carlton are Top Picks. Southern Exposure is a Candidate. Beachside Bungalow is the approved connected duplex. Other split plans stay in Two units unless separately authorized. Run `node tools/check-release.mjs` before merging.

This file lists the exact websites and URLs that blocked our remote sandbox browser with CAPTCHAs / WAF challenges on **Dec 12–13, 2026** (never bypassed), plus the active search brief so any local or remote session can pick up seamlessly.

## Dec 13 exhaustive zero-cap Florida Vrbo + Airbnb corridor sweep

Completed tight-zoom, zero-cap sweeps across **both Vrbo and Airbnb** (all 3 core windows: `Dec 26–Jan 1`, `Dec 26–Jan 2` Sat–Sat, `Dec 27–Jan 2`, `4+ BR`, `9 adults + 1 infant`) covering Pinellas, Manatee/Sarasota, SWFL, Southeast/Palm Beach/Treasure/Space Coast/Volusia/Northeast Atlantic, Destin/Crystal/Miramar, West/East 30A (incl. untagged Gulf Place, Seaside/WaterColor, Rosemary/Alys/Seacrest), Pensacola Beach and PCB Pier Park. See `public/family/data/statewide-vrbo-airbnb-sweep.json` and `public/family/data/delivery-statewide-additions.json`.

- **10 new Research candidates registered (Awaiting review — `approvals.js` untouched):** `great-expectations` (Vrbo 144888, $11,396.40 7nt Sat–Sat right next to Gritz Carlton, 7 OSM stops within 500 m), `dune-allen-4kings` (Airbnb 45013458, $6,654.33 7nt Sat–Sat, 4 Gulf-front Kings, saves ~$3,500+ vs Vrbo 4574616), `the-brookie` (Vrbo 9787745ha, $6,495.76 6nt, 4 Kings + 4-Queen room + elevator + splash pool), `dunes-101` (Vrbo 1105942, $4,538.67 6nt, 9.8/53 rev — $4,481 cheaper than Dunes 205 in the same building), `sea-turtle-cottage` (Vrbo 5465275, $13,426.90 6nt, 10/10 across 14 rev, 4 Kings), `winston-224` (Vrbo 2707907, $13,835.01 + $1,000 dep, 7 Rosemary OSM stops; past 4/10 & 6/10 review warnings), `quiet-tide` (Airbnb 1605053788144705918, $11,965.17 6nt direct Atlantic lawn + 12-seat patio + 7 open Indian Uber Eats), `grand-pelican` (Airbnb 1421089690721766842, $12,461.17 Dec 27–Jan 2, 2nd-row aerial, 6 open Indian Uber Eats incl. 14–20 min local Jax Beach), `astral-weeks` (Airbnb 1267419447600237016, $12,264 7nt Melbourne Beach; major 30-day min / koi pond / no-essentials flags), and `turquoise-turtle` (Airbnb 18999287, $8,278.88 6nt New Smyrna 2 stacked villas via Common Foyer).
- **Major arbitrage added to Research `rendon-house`:** Confirmed Airbnb `1339708075630437374` is the exact same Daytona Beach Shores house (*Sea + Slate Estate*) as Vrbo `4552566` at **$7,368.75 all-in** (vs $11,981.50 Vrbo — **$4,612.75 savings** + 24h free cancel!).
- **Independent review catches on PR #6 Stays (flagged for owner review — no approved Stays altered):** `sea-winds-9` (Vrbo 4028573) has multiple 2025–Sep 2026 4/10 & 6/10 reviews warning of dangerous/rotting decks, holes in flooring under carpet, hot water running out after ~15 min and cleanliness issues; `dunes-205` (9665114ha) has zero reviews since Oct 2023 (one citing broken sliding-door lock) and costs $4,481 more than `dunes-101` in the same building; `gritz-carlton` elevator carries an extra fee + $75/day pool heat; `esmeralda` has a strict 2-car parking cap and no smoke/CO detectors reported.
- **Chrome DevTools Vrbo follow-up completed (zero bot blocks):** Connected directly to local Chrome via `chrome-devtools-mcp --autoConnect` and completed all remaining Vrbo-only audits + exact Vrbo twin checkouts: registered `kokomo-30a` (Vrbo 1416884, $5,674.94 6nt standalone Gulf-front 30A 5BR/4BA, 1K+6Q, private boardwalk, 4 porches, 3 OSM stops), `le-fortune` (Vrbo 20217459ha, $6,238.54 6nt Instant Book sister townhouse ~24 m west of The Brookie w/ elevator, splash pool, sunset dining porch, 4 OSM stops, 4 Indian UE), `el-dorado-clearwater` (Vrbo 291228, $6,726.55 7nt Sat–Sat warm ~72°F North Clearwater Beach 3,300 ft² 5BR w/ heated pool, partial refund before Dec 19, 10 Indian UE incl. pure-veg Kamat Vegetarian), and `modern-oceana` (Vrbo 1286128, $7,165.41 7nt Sat–Sat warm ~72°F Treasure Island 2 joined beachfront units, 0 rev, 5 Indian UE). Also verified exact all-in Vrbo twin checkout totals proving Airbnb savings: `dune-allen-4kings` ($3,449.47 savings vs $10,103.80 Vrbo 4574616), `quiet-tide` ($2,984.74 savings vs $14,949.91 Vrbo 5080002), and `grand-pelican` ($4,954.19 savings vs $17,415.36 Vrbo 20092779ha). Fort Myers Beach *Island Girl* (`Airbnb 1666146436660085999`) remains excluded ($27,321.29 over budget + shared half-duplex).

## Dec 13 statewide Vrbo follow-up

The [Research page](https://prateekarora090.github.io/fl-beach-stays-2026/family/#research) has the current search brief. Keep [issue #3](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3) open for the remaining search. Geography is flexible. Test the view from a chair at the outdoor table beside the living room. Can someone stay home during a nap or call, watch people on the sand and rejoin the group without arranging an outing? Check the path from that table, the number of seats, any road or parking lot, sightlines over dunes, the actual stair count and the expected level of beach activity in winter. Preserve all five measures and check occupancy, neighborhood and child safety separately. A quoted price or positive review cannot settle those questions.

- All five standard windows for nine adults and one child. [Search evidence](public/family/data/vrbo-statewide.json) includes 32 statewide pages with “On the beach” and 4+ bedrooms, ten peninsula pages with “On the beach” and ten with “Oceanfront” across all bedroom counts. Reached the last visible page in each run. Some labels end in “300+”. The last numbered positions add to 2,159. Including extra cards gave 2,180 appearances across 493 listing paths. Duplicates and out-of-state spillover remain. The separate unfiltered Indian Rocks–Madeira pass returned 174 priced map pins across the five windows. Do not add these to prior audits.
- Review all seven photo records. Whale Rested (3161605, unrelated to 3841404) and Stargazer (2067611) are separate layouts at Delos. Little House (2086017) is a third nearby layout. Check bunk sizes, road crossings, gates and charges. Confirm noise and winter foot traffic. For The Double Jack (3846255), the manager’s marked house and patio are compelling but the Alys place marker is much closer than the documented café walk. Verify food access.
- The Daytona house (4552566) has a view from near beach level, a gym as room five and a winter kitchen closure. Verify access to both businesses at The Shores. Ocean Vistas 502 (4100539) has an upper balcony, twins and a rollaway. In New Smyrna (1260094), check the dune sightline, twin and futons. Check traffic and barrier access for all Volusia homes.
- Further leads include Beach Place 111 (9513467ha, checkout failed twice), Cliffview (1416856) and the Port St. Joe screened porch (791252). A Perfect View (2140691) by Pier Park showed $4,318 for Dec 26–Jan 1 on a Vrbo card checked Dec 13, tax unverified. Its fourth bedroom is in a separate cottage across the carport, outside the indoor connection and two multi-bedroom layouts in the brief. Keep that lead here. The boardwalk in 3206891 leads to the beach in Cape San Blas. It does not establish a lively public promenade.
- Search gaps include smaller Panhandle homes, listings missing beach tags, unfiltered local maps beyond Indian Rocks–Madeira and the previous southeast audit, and alternate channels. A search card does not establish eligibility. Only the seven new records reached a checkout or request preview with a verified total. Nothing submitted. Keep all seven pending owner review. If a new east-central home is approved later, revisit the old Stays and Rankings geographic filters that treat a Miami drive as Gulf or its absence as near Miami.

## Earlier Discovery Brief (Dec 13 — Statewide Warm Florida · "San Diego Porch-on-the-Beach")
See **[GitHub Issue #3](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3)** for the full 6-zone Florida research plan and checklist:
- **Location scope is RELAXED statewide across warm Florida:** Neighborhood/coast does **not** matter — the **5 core requirements** matter (Beach/porch + Walkable cafes & dining + Safe neighborhood + Bedrooms/togetherness + Dates/price flexibility). Target zones include **Pinellas barrier islands** (Pass-a-Grille, St. Pete Beach, Treasure Island, Madeira Beach / John's Pass, Indian Rocks Beach, Clearwater Beach), **Anna Maria / Lido / Siesta Key / Venice**, **SWFL** (Naples, Bonita Beach, Fort Myers Beach, Sanibel), **Palm Beach / Delray / Deerfield**, **Hollywood Broadwalk / LBTS**, and **Vero / Cocoa / New Smyrna Flagler Ave**. Always report nearest airport & late-Dec avg temps transparently.
- **The "San Diego Porch-on-the-Beach" Standard:** Prioritize homes **DIRECTLY ON THE BEACH or BOARDWALK-FRONT** where the dining patio/porch off the living room feels part of the beach itself — plugged straight into the lively hustle & bustle of the beach community so family, WFH adults, and a 1-year-old can hang out effortlessly right on the property. Explicitly distinguish **true sand/boardwalk-front** from **behind a parking lot or across a road** (e.g., `Villa Del Sol` sits 2 houses back behind The Sandbar's parking lot).
- **Strict Anti-1BR-Split Rule:** Only **1 roof (whole house)** or **≤2 units with real multi-BR layouts** (`2×2BR`, `3BR+2BR`, joined duplex). Never split across 3+ separate 1BR units.
- **Anna Maria Island Municipal VRC Permit Law & 4 Bot-Blocked Local Agencies (Dec 13):**
  - Check occupancy for the specific home. Anna Maria Life listed an eight-person maximum at `Bikini’s & Martini’s` ($21,466 for seven nights) and `Villa Marianne` ($12,905). Villa Del Sol and Happy Ours both returned quotes for nine adults and a child. Verify permitted occupancy with each manager before booking.
  - **4 AMI direct agencies hit anti-bot/Cloudflare gates in the remote sandbox (check locally on Vrbo/direct):** `annamaria.com`, `islandreal.com`, `amilocals.com`, `beachhouseami.com`.
  - **2 OTAs still red-flagged everywhere (see [Issue #1](https://github.com/prateekarora090/fl-beach-stays-2026/issues/1)):** `TripAdvisor / FlipKey` (DataDome HTTP 403), `Priceline` (PerimeterX HTTP 403).

## Dec 12 local browser follow-up

Use [the house registration checklist](HOUSE_REGISTRATION.md) to stage an alternative for review. Happy Ours (Vrbo 5157395) is approved as the seventh main stay for five nights ending Dec 31. Keep its quotes out of the standard five windows.

Read [the family guide handoff](FAMILY_GUIDE.md) and [Vrbo evidence](https://prateekarora090.github.io/fl-beach-stays-2026/family/#research) before repeating the earlier queue. Vrbo was accessible in the local browser. Eight overlapping map views across five windows produced 858 full-party priced appearances. The newer no-minimum search for the full party has 20 core area/date checks, 366 appearances and 60 distinct titles. Do not add overlapping searches. The northern extension is separate. The Key Biscayne extension hit a verification screen. See the three vrbo-audit-*.json files and the first five columns of vrbo-second-north.json. The family reader compares ten layouts across five measures. The four vrbo-second-*.json logs are supplemental. The reader now includes the Surf Side whole house and Beachside Bungalow connected duplex with full-party checkout prices. Preserve the Rankings link in the main header and the separate family/ directory on gh-pages. Save new observations by date, listing ID, party and room plan. Exclude personal messages and session data.

- The Broadwalk house had a Dec 26–Jan 1 Airbnb checkout of $26,203.12 including tax, plus a separate $500 security deposit. Vrbo 3003845 and 4901775 look like one property. Verify final tax before comparing.
- Original W 709 and 602 blocked Dec 27–29. A sponsored hotel feed is insufficient evidence of two available two-bedroom units. Do not promote the three-unit substitute as the same plan.
- Recheck both apartments as a set for Roami 20181042ha + 20181037ha and The Alexander 4022328 + 4002099. Record total, placement, visitor rules, infant, refundability and the ninth adult's bed before upgrading their confidence.
- Villa Del Sol is a Gulf alternative. Reconfirm the manager's written refund terms, stair and spa barriers, and adult use of the lower bunk. No messages, holds or payments were sent.
- For the next pass, extend the two-bedroom pairing search to the other dates, price potential partners separately and recheck new cancellations. Distinguish map coverage from confirmed availability.

The rest of this file preserves the earlier remote session and its historical prices.

## 1. Exact Bot-Gated URLs to Check Locally

### A. Vrbo (`vrbo.com` — blocked by "Bot or Not?" HTTP 429 in remote sandbox)
Check across **Dec 26–Jan 1 (6 nts)**, **Dec 26–Jan 2 (7 nts Sat–Sat)**, **Dec 25–Jan 1**, and **Dec 27–Jan 2** for `9 adults + 1 infant (1 yo)`:
1. **6BR by the Broadwalk (`320 Polk St`, Hollywood):** `https://www.vrbo.com/3003845` (compare all-in total vs Dec 12 Airbnb `\$23,695` pre-tax 6nt / `\$26,761` pre-tax 7nt).
2. **Villa Paradiso (`1799 N Fort Lauderdale Beach Blvd`, 6BR/6.5BA):** `https://www.vrbo.com/4830176ha` (was only open Dec 31–Jan 2 on Dec 7 — check if any cancellation opened Dec 25–Jan 2!).
3. **Lauderdale-by-the-Sea 8BR/5BA Heated Pool (stroll to beach & village restaurants):** `https://www.vrbo.com/2759758`
4. **By The Sea Vacation Villas Aquabella 5BR/4BA:** `https://www.vrbo.com/9721321ha`
5. **By The Sea Vacation Villas 4BR Pool Near Beach:** `https://www.vrbo.com/4811103ha`
6. **Fontainebleau Sorrento & Tresor ON-SAND Private 2BR Suites (Mid-Beach):**
   - `https://www.vrbo.com/1211399` (Sorrento 2BR Ocean View)
   - `https://www.vrbo.com/1212116` (Tresor 36th Fl 2BR/3BA)
   - `https://www.vrbo.com/1378268` (Tresor 16th Fl Corner 2BR)
7. **W Fort Lauderdale Private 2BR Residences on Vrbo:** Search `"W Fort Lauderdale" OR "401 N Fort Lauderdale Beach Blvd"` 2BR condos (e.g. `https://www.vrbo.com/3386100` and sibling listings) to see if a 2nd W 2BR exists on Vrbo to pair with Airbnb Unit A (`1643612657924138214`)!
8. **Luxury Beachwalk Villa (`4525311ha`):** `https://www.vrbo.com/4525311ha` (already known 11 min over drawbridge, confirm status).

### B. Expedia (`expedia.com` — blocked by "Show us your human side" HTTP 429)
1. **Lyfe Resort & Residences (`4111 S Ocean Dr`, ON SAND):**
   - `https://www.expedia.com/Miami-Hotels-HB-Miami-Vacation-Rentals.h19015588.Hotel-Information`
   - `https://www.expedia.com/Miami-Hotels-Luxury-2BR-Condo-At-Hyde-Resort.h94719191.Hotel-Information`
   *(Compare against Agoda's live `\$13,273` + ~`\$480` resort fees with free cancel before Dec 19!)*
2. **Seacoast Suites (`5101 Collins Ave`, ON SAND):** Compare Expedia 2×2BR all-in vs Agoda `\$10,352` & Direct `\$10,733`.
3. **The Alexander (`5225 Collins Ave`, ON SAND):** Compare Expedia 2BR condo rates vs Agoda `#516 + #618` (`\$12,570` pre-tax base).
4. **Carillon Miami (`6801 Collins Ave`, ON SAND):** Check Dec 26–Jan 1 and Dec 27–Jan 2 vs Direct `\$19.5k–\$23.4k`.
5. **W Fort Lauderdale (`401 N FLL Beach Blvd`):** Check if Expedia/Hotels.com has 2BR Residential Suites or lower 1BR Residential rates than Airbnb/Booking.com.

### C. TripAdvisor (`tripadvisor.com` — blocked by DataDome HTTP 403)
1. Cross-check **TripAdvisor Vacation Rentals / FlipKey** for:
   - W Fort Lauderdale private 2BR residences
   - Lyfe / Hyde Resort `4111 S Ocean Dr` 2BR condos
   - Lauderdale-by-the-Sea, Hollywood Beach Broadwalk, and Surfside 4–6BR houses (Dec 26–Jan 1 & Dec 26–Jan 2)
2. Cross-check **TripAdvisor Hotel Metasearch** for price arbitrage on: `Lyfe Resort`, `Seacoast Suites`, `Carillon Miami`, `Conrad FLL`, `Marriott Harbor Beach`, `Margaritaville Hollywood`, `The Palms`, `Hollywood Beach Marriott`, `Solé Miami`.

### D. Direct Brand Portals & Meta-OTAs Blocked by Akamai / Cloudflare / PerimeterX
1. **TOP PRIORITY — Marriott.com (`W Fort Lauderdale` 2BR Residential Suite!):** On Dec 12, Google Hotels' sponsored Marriott Official Site feed showed **`Deluxe, 2 Bedroom Residential Suite`** at **`$909/nt` (2g) / `$959/nt` (3g) / `$1,004/nt` (`Free cancellation until Dec 27`)**, even though Booking.com and Agoda showed 0 2BRs! Check `marriott.com` locally (or call W Fort Lauderdale directly at `(954) 414-8200`) to see if **1 or 2 hotel-managed 2BR Residential Suites** can be booked directly with Marriott free cancellation + WET East Pool! Also check `https://homes-and-villas.marriott.com/en/vacation-rentals/united-states/florida/lauderdalebythesea` (and Fort Lauderdale / Hollywood / Miami Beach).
2. **W Residences 18th Fl 2BR (`$495/nt` Google Travel VR feed — Cloudflare-gated):** Check `https://www.vrbo.com/pdp/lo/134865001`, `e-domizil.de`, and `hometogo.com` for *"W Residences 18th Flr | Ocean + Int Coastal Views"* (Bluepillow showed booked, so confirm whether e-domizil/Vrbo still has real inventory).
3. **Hilton.com (`Conrad Fort Lauderdale Beach`):** Re-check Hilton Honors member rate for `2 × 2BR Oceanfront Residences` (Booking.com live Dec 12: `2BR Oceanfront + 1BR Residence` = ~`\$26,878` all-in w/ `$0` down & Free Cancel Dec 24; Agoda has a `1,496 sq ft` 2BR Intra/Ocean at `$2,285/nt`, Free Cancel Dec 24).
4. **Whimstay (`whimstay.com` — HTTP 403) & Priceline (`priceline.com` — PerimeterX HTTP 403):** Whimstay indexes HomeStakes W Residences 2BRs (though Booking.com showed HomeStakes 805/2108/2302/604 booked); Priceline showed `$874/nt` on Google Hotels for W 4-adult rooms.
5. **By The Sea Realty (`bythesearealty.com`):** Cloudflare-gated; check for additional LBTS oceanfront 4–5BR listings.
6. **Fontainebleau (`be.synxis.com?Hotel=12476`) & Solé Miami (`be.synxis.com?hotel=76620`):** Direct Synxis engines WAF-blocked in remote sandbox.

## 2. How to Update the Site After Local Checks
1. Add any new verified property's photo URLs to `fetch_new_photos.py` and run `python3 fetch_new_photos.py`.
2. Add/update its entry, arbitrage rows, and editorial card in `build_master_data.py` / `editorial_content.py` and run `python3 build_master_data.py`.
3. Run `python3 build_shareable.py` to refresh the offline single-file HTML.
4. Commit & push `main`, then sync `public/` to `gh-pages` so the live GitHub Pages site updates automatically.

## 3. Dec 13, 2026 — Lively City-Proximate & Walkable Beach-Village Vrbo Sweep ($10k–$26.5k)
- Completed a 100%-capture live Chrome Vrbo sweep (zero bot blocks) across 12 lively city-proximate and walkable beach-village hubs (30 search pages across Dec 26–Jan 1, Dec 26–Jan 2, and Dec 27–Jan 2, `adults=9`, `children=1_1`, `4+ BR`): Miami Beach, Hollywood Beach, Fort Lauderdale, Delray/Palm Beach, Pinellas, Sarasota/AMI, Naples/FMB, Jax/Neptune, NSB/Daytona, Seaside, Rosemary/Inlet Beach, and Gulf Place.
- **Registered 6 newly audited lively contenders into Research** (all verified at live Vrbo checkout with exact tax, full WebP galleries, OSM 800 m street-network walks, and live Uber Eats checks):
  1. `hollywood-broadwalk-pool` (`vrbo/3003845`, **$26,519.78** all-in + $500 refundable deposit, 6BR/4BA, 2,992 ft², private heated pool + hot tub + game room, half block to Hollywood Beach Broadwalk, 21 OSM walks, 20 open Indian UE, ~77°F, 15 min FLL / 35 min MIA).
  2. `toast-to-the-coast` (`vrbo/5360356`, **$20,626.34** all-in, 5,239 ft², 5 King en-suites + bunk room, direct Gulf-front boardwalk + private oceanfront pool, 2 OSM stops inside 800 m / Rosemary Square ~10–12 min, 2 open + 2 later Indian UE; 0 reviews, elevator restricted).
  3. `winston-at-rosemary` (`vrbo/5057410`, **$12,480.97** all-in, 3,131 ft², 6 King suites across main house + carriage house, private pool + putting green, 9.6/10 across 5 rev, 10 Rosemary OSM stops, 2–5 min walk to sand, 2 open + 2 later Indian UE).
  4. `white-haven-rosemary` (`vrbo/4997772`, **$14,010.12** all-in, partial refund by Dec 19, 3,002 ft², 6BR/6BA under one roof, 10 Rosemary OSM stops; aerial confirms inland ~5 min walk in Pinecrest, NOT beachfront despite listing title; spiral stair + small outdoor space).
  5. `feeling-good-seaside` (`vrbo/1561103`, **$13,504.46** all-in, 3,772 ft², 8 en-suite BRs inside main house, 23 Seaside Town Center walks all within 5 min, 3 min to private Seaside beach; **0 Indian Uber Eats**, $280/day optional Seaside pool pass).
  6. `selah-seaside` (`vrbo/4504082`, **$16,112.70** all-in, 3,224 ft², 3 main Kings + carriage Queen + 4 daybeds, private covered pool + Gulf-view tower, 23 Seaside walks within 5 min, 2 min to sand; **0 Indian Uber Eats**, 2-car max).
- **Notable non-registered market reality:** Miami Beach / South Beach / Sunny Isles had zero single-roof 4+BR beachfront homes under $26.5k for NYE week ($36k–$113k); Fort Lauderdale *Mango Key* (`vrbo/5434660`, $18,451.93 for 7 nts, 5BR + heated pool, 7.4/10) sits an 11-min inland walk from the beach.

## 4. Dec 13, 2026 — Fort Lauderdale & Hollywood Waterfront (Intracoastal / Las Olas) Sweep
- Swept both **Vrbo** and **Airbnb** across Fort Lauderdale's walkable waterfront corridors (Las Olas Isles / Seven Isles / Victoria Park / Coral Ridge / LBTS / Hollywood North Lake) across `Dec 26–Jan 1`, `Dec 26–Jan 2`, and `Dec 27–Jan 2` (zero bot blocks).
- Verified live Fort Lauderdale / Las Olas Uber Eats (`600 Isle of Palms Dr`): **23 open Indian restaurants** (led by *Bombay DARBAR* right on Las Olas Blvd, *The Indian Harbor*, *Moksha*, *Bombay Cafe*, *Golden Chariot*, *Arun's*) + **295 vegetarian-filter results**.
- **Registered 5 distinct Fort Lauderdale / Hollywood waterfront contenders into Research** (all under $25k all-in with cent-exact checkout quotes and cross-platform arbitrage checks):
  1. `seven-isles-8br` — **$18,896.50** on Vrbo (`4069383`, saves **$1,309** vs Airbnb `50624136` $20,205.53): 7,100 ft², 8BR/9BA, elevator, heated saltwater pool, 360° rooftop terrace, 100-ft dock, 14-seat dining, 4.95★ (41 rev), ~10 min walk to FLL Beach & Las Olas.
  2. `saltaire-key` — **$19,504.83** on Vrbo (`3156541`, saves **$568** vs Airbnb `47710123` $20,073.09) for **7 nights** (`Dec 26–Jan 2`): 5.0★/28 rev Coral Ridge waterfront 4-suite compound (6BR/6BA split across 4 exterior suites around heated pool & dock, 8 min drive to beach).
  3. `hollywood-north-lake-7br` — **$24,744.97** on Airbnb (`48733369`, saves **$1,824** vs Vrbo `2256764` $26,568.90): 7BR/5.5BA (5K + four Queens), **fenced** heated pool + dock, 12-seat dining, 4.82★ (108 rev), 7–10 min walk to Hollywood Broadwalk.
  4. `luna-seven-isles` — **$21,731.03** on Airbnb (`826618785075634791`): gated Seven Isles waterfront, heated pool + hot tub + outdoor kitchen + billiards, **3 OSM walks inside 800 m** & 8 min walk to FLL Beach (BR2–4 use convertible XL twins).
  5. `all-glass-las-olas` — **$20,745.67** (6 nts, `1263884833572462317`) or **$22,033.87** (7 nts, `1729634358343037172`), same all-glass Seven Isles waterfront pavilion with **Free Cancellation before Dec 25** (0 listing reviews yet).
- **Red-flag budget exclusion:** `airbnb/1630079786752239874` ($6,832 pre-tax, Coral Ridge) had a guest review reporting active bugs, roaches, and black mold + 2 mi drive to beach.



## Dec 13 · Vrbo in Chrome, Miami coast

[Photo comparison](https://prateekarora090.github.io/fl-beach-stays-2026/family/?v=south1#research/vrbo) · Research only. Retain the $25k total ceiling. The goal is to see beach activity while sitting outside the living room and walk to a choice of restaurants. Verify four private couple rooms, adult nine, child safety and Indian and vegetarian delivery.

- Broadwalk House, Vrbo 3003845, is the Airbnb house already on Stays. The pictures of the pool and dining area, coordinates and the recorded cross-listing agree. Count it once. Keep the six-night overage. The new five-night Dec 27–Jan 1 quote retains New Year’s Eve but the pool faces away from the beach.
- 2581017 was in the older screening notes. It surfaced under Near the beach. The prior review raises serious unresolved condition and child-safety questions. 1025702 was a search result with no mapped food walk. It is a distant, quiet alternative. Neither clears the walk and beach brief. Their photos are in the screened gallery, separate from eligible candidates.
- See public/family/vrbo-coast.js for four checkout previews, date windows, menu checks and map counts. Search totals overlap. The main tight map covered 25.755 to 26.055, west edge −80.154 and east −80.085. The wider Miami pass covered 25.72789 to 26.12533 with west edge −80.15431. The southeast filter passes covered 25.49975 to 26.77416 with west edge −80.84265. Retain sold-out listings as watch items, especially 1 Hotel 1720. Check for cancellations. Do not treat the sweep as a guarantee of all inventory.
- DoorDash queries for Indian and vegetarian food used approximate listing pins on Dec 13. Only the named menus were checked. No exact address, holiday availability or checkout confirmed. Use the same 800 m network method for future walks. Coordinates and OpenStreetMap extracts are in public/family/data/vrbo-coast-walks.json.
