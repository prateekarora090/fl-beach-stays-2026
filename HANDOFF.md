# Local / Non-Remote Conversation Handoff (Bot-Gated OTA & Arbitrage Queue)

This file lists the exact websites and URLs that blocked our remote sandbox browser with CAPTCHAs / WAF challenges on **Dec 12, 2026** (never bypassed), so a local/non-remote browser session can verify them directly and register any lower cross-platform prices or newly uncovered beachfront gems.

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

### D. Direct Brand Portals Blocked by Akamai / WAF
1. **Hilton.com (`Conrad Fort Lauderdale Beach`):** Re-check Hilton Honors member rate for `2 × 2BR Oceanfront Residences` (was `\$26,154` on Dec 7 with Dec 12 11:59 PM deadline; Booking.com jumped to ~`\$33.6k` on Dec 12, while Booking.com `2BR + 1BR` is ~`\$25,279` free cancel Dec 24).
2. **Marriott.com (`W Fort Lauderdale` & `Marriott Homes & Villas`):** Check Marriott Bonvoy member rates for W `2BR Residential Suites` and `https://homes-and-villas.marriott.com/en/vacation-rentals/united-states/florida/lauderdalebythesea` (and Fort Lauderdale / Hollywood / Miami Beach).
3. **By The Sea Realty (`bythesearealty.com`):** Cloudflare-gated; check for additional LBTS oceanfront 4–5BR listings.
4. **Fontainebleau (`be.synxis.com?Hotel=12476`) & Solé Miami (`be.synxis.com?hotel=76620`):** Direct Synxis engines WAF-blocked in remote sandbox.

## 2. How to Update the Site After Local Checks
1. Add any new verified property's photo URLs to `fetch_new_photos.py` and run `python3 fetch_new_photos.py`.
2. Add/update its entry and arbitrage rows in `build_master_data.py` and run `python3 build_master_data.py`.
3. Run `python3 build_shareable.py` to refresh the offline single-file HTML.
4. Commit & push `main`, then sync `public/` to `gh-pages` so the live GitHub Pages site updates automatically.
