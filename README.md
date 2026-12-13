# South Florida Beach Stays 2026 (Dec 26 – Jan 1 + Flex Dec 25 – Jan 3)

Interactive family trip planner & live availability/arbitrage tracker for **9 adults + 1 infant (1 year old)** across **Fort Lauderdale, Lauderdale-by-the-Sea, Hollywood Beach, Sunny Isles & Surfside, and Miami Beach**.

**Live Site (GitHub Pages):** `https://prateekarora090.github.io/fl-beach-stays-2026/`

## Beach week photo guide

The [map of all ten stays](https://prateekarora090.github.io/fl-beach-stays-2026/family/#map) links each pin to its neighborhood and food stops. [Top picks](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays) starts with five houses and a connected duplex. [Four two-unit alternatives](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays/pairs) and the [63 historical records](https://prateekarora090.github.io/fl-beach-stays-2026/family/#rankings/bw6/original) are separate comparisons.

The [welcome page](https://prateekarora090.github.io/fl-beach-stays-2026/family/) opens the family guide. Use [top picks](https://prateekarora090.github.io/fl-beach-stays-2026/family/#stays) or the [ballot](https://prateekarora090.github.io/fl-beach-stays-2026/family/#vote) for a direct link. Sharing and tallying votes is manual in the family chat. No ballot, roster or family media is stored in the public project.

[Browse the stays](https://prateekarora090.github.io/fl-beach-stays-2026/family/) · [Rank all five measures](https://prateekarora090.github.io/fl-beach-stays-2026/family/#rankings) · [Two Vrbo finds and Broadwalk](https://prateekarora090.github.io/fl-beach-stays-2026/family/#compare/surfside-house,bungalow,bw6) · [Compare photos](https://prateekarora090.github.io/fl-beach-stays-2026/family/#compare/bw6,villa-del-sol,alexander) · [Search evidence](https://prateekarora090.github.io/fl-beach-stays-2026/family/#research) · [Maintainer guide](FAMILY_GUIDE.md)

The separate reader lives in `public/family/`. It covers ten layouts, two references, 385 gallery images, named food walks and dated price evidence. The linked chart ranks price, interior space, togetherness, food on foot and beach access. It keeps the 63 older options in a separate view. Hover to trace the five marks with a connecting line, or tap to keep one stay selected. Research includes a searchable full-party Vrbo table for the four core coastal areas across five date windows. Its 366 priced appearances have 60 distinct listing titles. The 858 appearances from the earlier four-bedroom search overlap those results. Read [FAMILY_GUIDE.md](FAMILY_GUIDE.md) before updating stays or deploying. Keep `family/` in the Pages tree. The existing Python build and offline export do not generate this route.

**Dec 12 decision criteria** use a roughly $25,000 group ceiling including taxes and mandatory fees. Prefer a single home near the sand and independent meals. The primary area is Fort Lauderdale through Miami. Longer-drive Gulf options are labeled separately. The current five windows allow one day on either end of Dec 26–Jan 1 with six or seven nights. Older work below covers wider price and date ranges.

## Family Requirements & Core Preferences
- **Party:** 9 adults + 1 infant (just turned 1 year old) — ideally **4+ bedrooms**.
- **Dates:** Primary `Dec 26, 2026 – Jan 1, 2027` (6 nights), flexible **±1 day on both ends & 6–7 nights** (`Dec 25 – Jan 3`, including Sat–Sat `Dec 26 – Jan 2`).
- **Location:** Directly on the beach (or quiet 1–2 min walk without crossing A1A / Intracoastal bridges) from **Lauderdale-by-the-Sea / Fort Lauderdale → Hollywood → Sunny Isles & Surfside → Miami Beach**.
- **Walkable Food & Cafes (Critical — 4/5 Priority Weight):** Must be able to walk right outside for morning coffee, bakeries, casual lunches/dinners, and groceries without piling 10 people + a car seat into cars.
- **San Diego Beach-House Vibe:** Some adults are working remotely during the stay while family hangs out seamlessly between the house/unit and the sand (easy baby naps, stroller access, workspace/WFH privacy, safe pool/water setup).
- **Togetherness:** Strongly prefer **1 roof** (house) or **≤2 units in the same building** (like W Fort Lauderdale Residences); avoid splitting into 3–5 separate hotel rooms with no shared living/kitchen unless used as a resort fallback.
- **Budget:** Group target roughly **\$10k–\$27k all-in** (6–7 nights).

## Repository Structure
- `public/` — Full deployable static web application with **5 top-level tabs** (`Family Shortlist`, `Best Resorts & Condos`, `One-Roof Houses`, `W Rescue & Holds`, and `Full Explorer & Map`), single-source-of-truth in-place categorized photo modal, floating return-to-guide pill (`index.html`, `styles.css`, `app.js`, `editorial.js`, `vendor/maplibre-gl.*`, `data/site_data.json`, and all **467 verified local WebP photos** in `public/photos/`).
- `editorial_content.py` — Curated editorial definitions (paths, refundable holds, pros/photo-verified catches with direct photo indices, baby-safety matrix, exhaustive W Fort Lauderdale playbook, and visual arbitrage cards) referencing `DATA.options` without duplicating photos or data.
- `data/ref/` — Structured baseline dataset extracted from `fl-beach-stays-2026.pplx.app` (`options.json` [49 stays], `food_pois.json` [1,200 POIs], `beach_polygons.json` [35 sand polygons], `notes.json`).
- `data/new_gem_photos.json` — Local WebP photo metadata for the live Dec 12 gems + newly profiled The Palms Hotel & Spa.
- `fetch_new_photos.py` — Downloads & converts new property photo URLs into local full-res (1040px `.webp`) + thumbnail (400px `_t.webp`) pairs.
- `build_master_data.py` — Merges baseline 49 stays + Dec 12 live status/arbitrage updates + new live gems + `EDITORIAL` guides into `public/data/site_data.json`.
- `build_shareable.py` — Generates a single offline-shareable HTML bundle (`shareable/fl-beach-stays-2026-complete.html`, all WebP thumbnails base64-inlined).
- `HANDOFF.md` — Exact list of bot-gated URLs & local-browser arbitrage checks (including Marriott.com W `Deluxe 2BR Residential` lead!) for a non-remote conversation to run next.

## Quick Local Run & Rebuild
```bash
# 1. After adding new live finds / photo URLs:
python3 fetch_new_photos.py
python3 build_master_data.py
python3 build_shareable.py

# 2. Preview locally:
python3 -m http.server 8765 --directory public
```
