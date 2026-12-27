# Florida family trip · Mango Key

**Mango Key in Harbor Beach, Fort Lauderdale is booked.** The current question is how people can get to the beach, coffee, meals, errands and the water independently, especially without a driver's license.

| Start here | What it covers | Source |
| --- | --- | --- |
| [This week: boat day, Marriott, New Year's Eve](https://prateekarora090.github.io/fl-beach-stays-2026/activities/) | Boats from Bahia Mar with a route map, who gets into the Marriott and the day passes nearby, and four New Year's Eve nights with the way home | [Data](public/activities/data/) · [What was read](research/activities.md) |
| [Getting around Mango Key](https://prateekarora090.github.io/fl-beach-stays-2026/commute/) | Start with the three answers on non-driver trips, cycling to the beach and jet skis. Expand for options and votes | [Answers](public/commute/answers.js) · [Verification](research/three-answers.md) |
| [Round trips from Mango Key](https://prateekarora090.github.io/fl-beach-stays-2026/commute/report/) | Choose who is going, where and when. Compare both legs, seasonal bus service and dated vendor alternatives | [Report](public/commute/report/) · [Independent review](research/p0/review.md) |
| [Interactive commute map](https://prateekarora090.github.io/fl-beach-stays-2026/commute-map/) | Compare walking, mobility scooters, e-bikes / trikes and pedal bikes. Inspect crossings and road photos | [Map and route data](public/commute-map/index.html) |
| [Transport vendors](https://prateekarora090.github.io/fl-beach-stays-2026/commute/vendors/) | Compare up to three offers, check price evidence, tradeoffs, restrictions and dates | [JSON registry](public/commute/data/vendors/) · [Review process and open work](COMMUTE_RESEARCH.md) |
| [Family lodging guide](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stay/mango-key) | Booked home profile, past comparisons and research | [Maintainer guide](FAMILY_GUIDE.md) |

**Continuing from a new laptop, cloud session or another agent?** Read [AGENTS.md](AGENTS.md), the [commute handoff](COMMUTE_HANDOFF.md) and the [research queue](COMMUTE_RESEARCH.md). Start from current `main`. The four commute pages run without an install or rebuild.

```sh
node tools/check-release.mjs                  # Node 22, same command as CI
python3 -m http.server 8765 --bind 127.0.0.1 --directory public
```

Open [the trip report](http://127.0.0.1:8765/commute/report/), [the local guide](http://127.0.0.1:8765/commute/), [map](http://127.0.0.1:8765/commute-map/) and [vendor comparison](http://127.0.0.1:8765/commute/vendors/). Serve over HTTP so the registry can load its JSON files.

## Earlier lodging search

The dates, budgets, criteria and build steps below document the original search. Use the [current trip record](public/commute/data/commute-data.js) for logistics.

Interactive family trip planner & live availability/arbitrage tracker for **9 adults + 1 infant (1 year old)** — originally seeded across **Fort Lauderdale to Miami Beach**, now expanded to **any safe, walkable warm-Florida beach town** (see **[Issue #3](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3)**).

**Live Site (GitHub Pages):** `https://prateekarora090.github.io/fl-beach-stays-2026/` · **Family Guide:** `https://prateekarora090.github.io/fl-beach-stays-2026/family/`

### Beach week photo guide

**For agents** — Read [AGENTS.md](AGENTS.md) and [the registration and approval checklist](HOUSE_REGISTRATION.md) before editing. Anyone may record a lead. Changes to Stays, named Top Picks and exceptions for separate units need explicit owner approval. Run `node tools/check-release.mjs` before merging.

[Stays](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays) opens the five Top Picks in order — The Broadwalk House, Villa Del Sol, Mango Key, Middle River Estate and Surfside Cove. The [second tier](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays/second) includes five Panhandle homes and a separate Hendrick Key reference. [Stay together](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays/all) and the [map](https://prateekarora090.github.io/fl-beach-stays-2026/family/#map) cover the same twenty stays. [Two units](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays/pairs) contains the four separate plans and W comparison. [Compare Happy Ours and Villa Del Sol](https://prateekarora090.github.io/fl-beach-stays-2026/family/#compare/villa-del-sol,happy-ours) to see how a shorter quote is labeled.

The [welcome page](https://prateekarora090.github.io/fl-beach-stays-2026/family/) opens the family guide. Use [top picks](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays/picks) or the [ballot](https://prateekarora090.github.io/fl-beach-stays-2026/family/#vote) for a direct link. The roster is in the public source. Votes are stored locally and shared manually. Keep real vote links out of the repository.

[Browse the stays](https://prateekarora090.github.io/fl-beach-stays-2026/family/) · [Rank all five measures](https://prateekarora090.github.io/fl-beach-stays-2026/family/#rankings) · [Two Vrbo finds and Broadwalk](https://prateekarora090.github.io/fl-beach-stays-2026/family/#compare/surfside-house,bungalow,bw6) · [Compare photos](https://prateekarora090.github.io/fl-beach-stays-2026/family/#compare/bw6,villa-del-sol) · [Search evidence](https://prateekarora090.github.io/fl-beach-stays-2026/family/#research) · [Maintainer guide](FAMILY_GUIDE.md) · [Statewide brief (Issue #3)](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3)

The separate reader lives in `public/family/`. It covers seven main stays, four separate-unit plans, two archived layouts, 428 gallery images, named food walks and dated price evidence. The linked chart ranks price, interior space, togetherness, food on foot and beach access. It keeps the 63 older options in a separate view. Hover to trace the five marks with a connecting line, or tap to keep one stay selected. Research includes a searchable full-party Vrbo table for the four core coastal areas across five date windows. Its 366 priced appearances have 60 distinct listing titles. The 858 appearances from the earlier four-bedroom search overlap those results. Read [FAMILY_GUIDE.md](FAMILY_GUIDE.md) before updating stays or deploying. Keep `family/` in the Pages tree. The existing Python build and offline export do not generate this route.

**Dec 12–13 decision criteria** use a roughly $25,000 group ceiling including taxes and mandatory fees (with $10k–$18k much easier for group buy-in). Prefer a single home directly on the sand/boardwalk with independent walkable meals. Originally focused on Fort Lauderdale through Miami, **location is now relaxed statewide across warm Florida** (see **[Issue #3](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3)**) as long as the 5 core requirements are met; always note nearest airport and late-Dec temperatures transparently. The current five windows allow one day on either end of Dec 26–Jan 1 with six or seven nights.

### Original requirements and preferences ([Issue #3](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3))
- **Party:** 9 adults + 1 infant (just turned 1 year old) — ideally **4+ bedrooms**.
- **Dates:** Primary `Dec 26, 2026 – Jan 1, 2027` (6 nights), flexible **±1 day on both ends & 6–7 nights** (`Dec 25 – Jan 3`, including Sat–Sat `Dec 26 – Jan 2`).
- **Location — RELAXED STATEWIDE FLORIDA SCOPE ([Issue #3](https://github.com/prateekarora090/fl-beach-stays-2026/issues/3)):** Specific neighborhood/coast does **not** matter — the **5 core requirements** matter! Open to **any safe, walkable warm-Florida beach town** (Pinellas barrier islands like Pass-a-Grille / Treasure Island / Madeira Beach / Indian Rocks / Clearwater, Anna Maria / Lido / Siesta Key / Venice, SWFL Naples / Bonita / Fort Myers Beach, Palm Beach / Delray / Deerfield / Vero / New Smyrna Flagler Ave, plus FLL–Miami). Always note nearest airport & late-Dec avg temperatures transparently.
- **The "San Diego Porch-on-the-Beach" Ideal (CRITICAL):** Strongly prefer **DIRECTLY ON THE BEACH / BOARDWALK-FRONT** with an indoor-outdoor porch/patio dining setup off the living room plugged straight into the lively hustle & bustle of the beach community — so family, WFH adults, and a 1-year-old feel part of the beach world right from the house without coordinating expeditions or staring at a parking lot.
- **Walkable Food & Cafes (Critical — 4/5 Priority Weight):** Must be able to walk right outside for morning coffee, bakeries, casual lunches/dinners, and groceries without piling 10 people + a car seat into cars.
- **Togetherness (STRICT — NO 1BR Splits!):** Strongly prefer **1 roof** (house) or **≤2 units with real multi-BR layouts** (like `2 × 2BR`). **Never split across 3+ separate 1BR units** with sofa beds just to save money.
- **Budget:** Group target roughly **$10k–$27k all-in** (6–7 nights) — **$10k–$18k** makes family buy-in dramatically easier!

### Original planner and lodging files
- `public/` — Full deployable static web application with **5 top-level tabs** (`Family Shortlist`, `Best Resorts & Condos`, `One-Roof Houses`, `W Rescue & Holds`, and `Full Explorer & Map`), single-source-of-truth in-place categorized photo modal, floating return-to-guide pill (`index.html`, `styles.css`, `app.js`, `editorial.js`, `vendor/maplibre-gl.*`, `data/site_data.json`, and all **467 verified local WebP photos** in `public/photos/`).
- `editorial_content.py` — Curated editorial definitions (paths, refundable holds, pros/photo-verified catches with direct photo indices, baby-safety matrix, exhaustive W Fort Lauderdale playbook, and visual arbitrage cards) referencing `DATA.options` without duplicating photos or data.
- `data/ref/` — Structured baseline dataset extracted from `fl-beach-stays-2026.pplx.app` (`options.json` [49 stays], `food_pois.json` [1,200 POIs], `beach_polygons.json` [35 sand polygons], `notes.json`).
- `data/new_gem_photos.json` — Local WebP photo metadata for the live Dec 12 gems + newly profiled The Palms Hotel & Spa.
- `fetch_new_photos.py` — Downloads & converts new property photo URLs into local full-res (1040px `.webp`) + thumbnail (400px `_t.webp`) pairs.
- `build_master_data.py` — Merges baseline 49 stays + Dec 12 live status/arbitrage updates + new live gems + `EDITORIAL` guides into `public/data/site_data.json`.
- `build_shareable.py` — Generates a single offline-shareable HTML bundle (`shareable/fl-beach-stays-2026-complete.html`, all WebP thumbnails base64-inlined).
- [HANDOFF.md](HANDOFF.md) records the lodging search, blocked URLs and past price checks.

### Original planner rebuild only
```bash
# 1. After adding new live finds / photo URLs:
python3 fetch_new_photos.py
python3 build_master_data.py
python3 build_shareable.py

# 2. Preview locally:
python3 -m http.server 8765 --directory public
```
