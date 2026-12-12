# South Florida Beach Stays 2026 (Dec 26 – Jan 1 + Flex Dec 25 – Jan 3)

Interactive family trip planner & live availability/arbitrage tracker for **9 adults + 1 infant (1 year old)** across **Fort Lauderdale, Lauderdale-by-the-Sea, Hollywood Beach, Sunny Isles & Surfside, and Miami Beach**.

**Live Site (GitHub Pages):** `https://prateekarora090.github.io/fl-beach-stays-2026/`

## Family Requirements & Core Preferences
- **Party:** 9 adults + 1 infant (just turned 1 year old) — ideally **4+ bedrooms**.
- **Dates:** Primary `Dec 26, 2026 – Jan 1, 2027` (6 nights), flexible **±1 day on both ends & 6–7 nights** (`Dec 25 – Jan 3`, including Sat–Sat `Dec 26 – Jan 2`).
- **Location:** Directly on the beach (or quiet 1–2 min walk without crossing A1A / Intracoastal bridges) from **Lauderdale-by-the-Sea / Fort Lauderdale → Hollywood → Sunny Isles & Surfside → Miami Beach**.
- **Walkable Food & Cafes (Critical — 4/5 Priority Weight):** Must be able to walk right outside for morning coffee, bakeries, casual lunches/dinners, and groceries without piling 10 people + a car seat into cars.
- **San Diego Beach-House Vibe:** Some adults are working remotely during the stay while family hangs out seamlessly between the house/unit and the sand (easy baby naps, stroller access, workspace/WFH privacy, safe pool/water setup).
- **Togetherness:** Strongly prefer **1 roof** (house) or **≤2 units in the same building** (like W Fort Lauderdale Residences); avoid splitting into 3–5 separate hotel rooms with no shared living/kitchen unless used as a resort fallback.
- **Budget:** Group target roughly **\$10k–\$27k all-in** (6–7 nights).

## Repository Structure
- `public/` — Full deployable static web application (`index.html`, `styles.css`, `app.js`, `vendor/maplibre-gl.*`, `data/site_data.json`, and all **461 verified local WebP photos** in `public/photos/`).
- `data/ref/` — Structured baseline dataset extracted from `fl-beach-stays-2026.pplx.app` (`options.json` [49 stays], `food_pois.json` [1,200 POIs], `beach_polygons.json` [35 sand polygons], `notes.json`).
- `data/new_gem_photos.json` — Local WebP photo metadata for the 10 live Dec 12 gems.
- `fetch_new_photos.py` — Downloads & converts new property photo URLs into local full-res (1040px `.webp`) + thumbnail (400px `_t.webp`) pairs.
- `build_master_data.py` — Merges baseline 49 stays + Dec 12 live status/arbitrage updates + new live gems into `public/data/site_data.json`.
- `build_shareable.py` — Generates a single offline-shareable HTML bundle (`shareable/fl-beach-stays-2026-complete.html`, all WebP thumbnails base64-inlined).
- `HANDOFF.md` — Exact list of bot-gated URLs & local-browser arbitrage checks for a non-remote conversation to run next.

## Quick Local Run & Rebuild
```bash
# 1. After adding new live finds / photo URLs:
python3 fetch_new_photos.py
python3 build_master_data.py
python3 build_shareable.py

# 2. Preview locally:
python3 -m http.server 8765 --directory public
```
