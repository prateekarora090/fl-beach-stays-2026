#!/usr/bin/env python3
"""
Merges all 49 baseline options from fl-beach-stays-2026.pplx.app (with full 403 photos,
captions, categories, walking routes, food counts, and Notes) + live Dec 12 updates +
10 newly verified live Dec 12 gems (with 60 downloaded photos) into public/data/site_data.json.
"""
import json
from pathlib import Path
from editorial_content import EDITORIAL

ROOT = Path(__file__).resolve().parent
REF = ROOT / "data" / "ref"
PUBLIC = ROOT / "public"

def main():
    base_opts = json.loads((REF / "options.json").read_text())
    food_pois = json.loads((REF / "food_pois.json").read_text())
    beach_polys = json.loads((REF / "beach_polygons.json").read_text())
    notes = json.loads((REF / "notes.json").read_text())
    new_photos = json.loads((ROOT / "data" / "new_gem_photos.json").read_text())

    # Visual audits & Dec 12 live status overlays for baseline stays
    VISUAL_OVERLAYS = {
        "bw6": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 13 · Open (Airbnb Beats Vrbo & Direct!)",
            "liveNote": "STILL AVAILABLE Dec 13 across all 5 flex windows. Airbnb 6 nts (Dec 26–Jan 1) = $23,695 pre-tax (~$26,775 w/ tax) | 7 nts (Dec 26–Jan 2) = $26,761 pre-tax (~$30,240 est.) — beats BOTH Vrbo ($28,141.17 all-in 6nt / $31,476.81 7nt, Non-refundable) by ~$1,237–$1,366 AND KFE Direct ($32,045 7nt) by ~$1,800!",
            "sdVibe": 8.5, "wfh": 7.0, "baby": 6.0,
            "flags": ["One Roof", "Steps to Sand (2m)", "Unfenced Pool", "Open Stairs", "Hookah Bar 27m Away", "24h Cancel"],
            "visualSummary": "Strongest San Diego togetherness match on baseline list (6 closed BRs, 2 living rooms, games room, private pool/spa, 2-min flat walk to Broadwalk/sand). Photo catches: unfenced backyard pool right off glass doors, open living-room staircase, Love Buddha hookah bar 27 m at corner, round dining table seats ~6-7, built 1954."
        },
        "w": {
            "liveStatus": "booked",
            "liveLabel": "Confirmed Booked · Marriott Direct 2BR Sold Out → See W Rescue!",
            "liveNote": "CONFIRMED UNAVAILABLE Dec 13: Units 709/602 blocked, 0/9 direct-managed private W 2BRs open, 0 on Vrbo/Expedia/Hotels.com/Whimstay, AND Marriott.com Direct 2BR Residential Suites are 100% SOLD OUT across 2–6 adults & all flex dates! HOWEVER Marriott.com Direct 3× Superior 1BR Residential (Member Linger Longer) dropped to $14,481 ALL-IN ($4,827/rm, $0 deposit, FREE CANCEL DEC 23 11:59pm, WET Deck incl.!) — see 'W Fort Lauderdale Rescued'!",
            "sdVibe": 5.5, "wfh": 8.5, "baby": 6.5,
            "flags": ["Wife's Original Pick", "Booked Dec 13", "Marriott Direct 3×1BR = $14.5k!"],
            "visualSummary": "Why your wife loved it: spotless modern navy-lacquer kitchens, floor-to-ceiling ocean glass, marble soaking tubs, sunlit WFH tables, in-unit W/D. Caveats: across 4-lane A1A, Marriott.com explicitly states cribs/rollaways NOT permitted in 1BR suites (bring Pack 'n Play), and $125/pp/day WET East surcharge applies to private Airbnb units (waived for official hotel suites!)."
        },
        "ocean": {
            "liveStatus": "partial",
            "liveLabel": "Airbnb Gone · Open Booking.com ($12.8k)",
            "liveNote": "UNAVAILABLE on Airbnb across all 5 windows Dec 12; STILL OPEN on Booking.com for Dec 26–Jan 2 (7 nts) at $12,817 (+ taxes & $2,000 bank transfer deposit, non-refundable). Confirmed 0 reviews on Booking.com — so Airbnb's single 3.0★ (1/5 cleanliness) review is the only review anywhere, and nearest cafes are 1.5–1.8 mi away.",
            "sdVibe": 9.5, "wfh": 8.0, "baby": 8.0,
            "flags": ["True San Diego Look", "No Pool Hazard", "Airbnb Booked / Booking.com Open", "3.0★ Only Review", "0 Cafes in 10m"],
            "visualSummary": "Physically looks MOST like a classic San Diego beachfront home (ocean-view sunroom straight onto dunes, 29m walkout, no unfenced pool, crib on site) — but 0 cafes within walking distance (Walk Score 23) and only 1 review anywhere (3.0★)."
        },
        "conrad": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 13 · Hilton Direct ~$21.7k (-$5.2k!) | Booking Free Dec 24",
            "liveNote": "LIVE DEC 13 HILTON DIRECT + BOOKING VERIFIED: Hilton.com Honors Sale (20% off) drops 2BR Oceanfront (5a, ~$13,702) + 1BR Residence (4a, $7,950) to ~$21,653 ALL-IN (saves ~$5,225 vs Booking!) & 2× 2BR Oceanfront to ~$27,201 ALL-IN — CATCH: Hilton Direct's 14-day free cancel expired Dec 12 for Dec 26 (Dec 27 expires Dec 13 11:59pm)! For FREE CANCELLATION, Booking.com 2BR+1BR (~$26,878, $0 down, Free Dec 24) & Agoda 1,496 sqft 2BR ($2,285/nt, Free Dec 24) remain the only flexible holds.",
            "sdVibe": 6.0, "wfh": 8.0, "baby": 6.5,
            "flags": ["Luxury Cousin to W", "Hilton Direct ~$21.7k (-$5.2k)", "Booking Free Cancel Dec 24", "Across A1A"],
            "visualSummary": "Warm cream/taupe 5-star coastal luxury 1 block north of W with waterfall kitchen islands, sunlit ocean dining alcoves, and 9.2/10 service. Across A1A; Hilton Honors Direct saves ~$5,225 (~$21.7k non-ref for Dec 26), while Booking.com (~$26.9k) keeps $0 down & free cancellation until Dec 24."
        },
        "bpA": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 12 · Dropped to $10,010 (RedWeek $5.1k!)",
            "liveNote": "LIVE PRICE DROP Dec 12: Airbnb 2x 2BR identical units (1082128443548644880 + 1082127732080051267) dropped to $5,005 EACH = $10,010 all-in for BOTH 6 nts AND 7 nts! Even wilder: RedWeek Dec 26–Jan 2 (7 nts) has 2BR ($3,077) + 1BR ($2,047) = $5,124 before tax! Still warning: facade painting closes balconies through Jan 2027.",
            "sdVibe": 3.5, "wfh": 5.0, "baby": 4.0,
            "flags": ["Price Dropped $10k", "RedWeek $5.1k (7 nts)", "Facade Construction", "Closed Balconies"],
            "visualSummary": "Dated 1990s timeshare interiors + active exterior facade painting through Jan 2027 closing balconies with daytime noise (rough for WFH calls & 1yo naps). Unbeatable price arbitrage if construction is tolerable."
        },
        "bpG": {
            "liveStatus": "recheck",
            "liveLabel": "See RedWeek $5.1k / Airbnb $10k 2x2BR",
            "liveNote": "Check RedWeek (2BR+1BR = $5,124 pre-tax Dec 26–Jan 2) or Airbnb 2x2BR ($10,010) instead of $14,709 for 3x1BR on Agoda unless you specifically want Dec 24 free cancellation.",
            "sdVibe": 3.5, "wfh": 5.0, "baby": 4.0,
            "flags": ["Free Cancel Dec 24", "Facade Construction", "Only 3BR"],
            "visualSummary": "Same BeachPlace tower with facade construction through Jan 2027; useful strictly as a refundable Dec 24 safety net."
        },
        "bwv": {
            "liveStatus": "recheck",
            "liveLabel": "Baseline · Vrbo Bot-Gated Dec 12",
            "liveNote": "Doc correction confirmed: 'Hollywood VRBO' & 'Luxury beach villa' are the exact same mainland house 11+ min over the Intracoastal drawbridge (0 cafes in 10 min).",
            "sdVibe": 6.0, "wfh": 7.0, "baby": 4.5,
            "flags": ["NOT On Beach", "Over Drawbridge (11m)", "Unfenced Pool", "Only 3 Baths", "0 Cafes in 10m"],
            "visualSummary": "Crisp white interior & nice backyard pool/BBQ, but unfenced pool + 11–15 min drawbridge stroller trek & 0 cafes in 10 min fail your beach-walkout + food-on-foot priorities."
        },
        "marg": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 13 · Expedia 2-Doubles Sold Out (4× King $19.4k)",
            "liveNote": "Live Dec 13 Expedia verified: 2-Double rooms SOLD OUT on Expedia, requiring 4 King rooms (max 3/rm) = $19,350 all-in (Free cancel Dec 23 6pm). Google Hotels 2g/nt feed: Super.com $583/nt (non-ref, excl. $56/nt+tax resort fee) vs Official $661/nt.",
            "sdVibe": 4.0, "wfh": 4.0, "baby": 6.0,
            "flags": ["On the Sand", "72 Food Spots", "No Kitchen", "Expedia 2-Doubles Sold Out", "Loud Broadwalk"],
            "visualSummary": "True roll-out-to-sand Broadwalk resort (9.4/10, 72 food places), but separate small hotel rooms with no shared living/kitchen, loud Broadwalk energy, and 2-Double rooms now sold out on Expedia (forcing 4 King rooms at $19,350)."
        },
        "harbor": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 13 · Expedia 3× Deluxe $13,388 (Dec 12 Cutoff Passed)",
            "liveNote": "Live Dec 13 Expedia verified: 3× Deluxe 2-Double Balcony rooms = $13,388 all-in (incl. $59/nt resort fee) — CATCH: Expedia's Dec 12 free-cancel cutoff passed (1st-night penalty now). Booking.com ($630/nt) still Free Cancel Dec 18; Super.com $569/nt is non-ref & excl. $59/nt resort fee.",
            "sdVibe": 4.5, "wfh": 7.0, "baby": 8.5,
            "flags": ["On the Sand", "Best Baby Resort", "WFH Room Desks", "No Kitchen", "Only 9 Food Spots"],
            "visualSummary": "Best pure hotel for a 1-year-old: private wide sand beach with zero road crossing, shaded kids' splash pad, serene grounds, and real room work desks — just split hotel rooms with no kitchen and only 9 food places within 10 min."
        },
        "casa": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 12 · Open (~$16k+)",
            "liveNote": "Still open on Google/Airbnb; sister 9BR CasaGrandeSouthBeach ($12,042 6-nt / $13,421 7-nt) also open — both are Ocean Drive NYE party units.",
            "sdVibe": 2.0, "wfh": 5.0, "baby": 3.0,
            "flags": ["NYE Party Street", "No Pool", "Tight/Dark Rooms", "265 Food Spots"],
            "visualSummary": "Do not trust raw scores alone: dark-cabinet bachelor/bachelorette apartment right on NYE Ocean Drive with glass-block walls and no pool — poor fit for a 1-year-old."
        },
        "hyde": {
            "liveStatus": "recheck",
            "liveLabel": "See On-Sand Sister Lyfe 4111 Instead!",
            "liveNote": "4010 S Ocean Dr crosses a very busy A1A highway — our Dec 12 hunt found 2x 2BR ocean-view units in its DIRECT ON-SAND sister tower (Lyfe Resort 4111 S Ocean Dr) for ~$13,753 w/ free cancel Dec 19!",
            "sdVibe": 5.0, "wfh": 9.0, "baby": 4.5,
            "flags": ["2 Joined Condos", "Best WFH Desks", "Busy A1A Highway", "Use Lyfe 4111 On Sand!"],
            "visualSummary": "Great dedicated bedroom WFH desks on one 26th floor, but crosses a very busy highway — Lyfe 4111 across the street is on the sand for less with Dec 19 free cancellation."
        },
        "wf7": {
            "liveStatus": "recheck", "liveLabel": "Baseline · 15m Over Bridge",
            "sdVibe": 5.5, "wfh": 9.0, "baby": 3.0,
            "flags": ["One Roof", "15m Over Bridge", "Unfenced Pool + Canal", "0 Food in 10m"],
            "visualSummary": "4,343 sq ft Intracoastal mansion with superb WFH space, but unfenced pool AND unfenced deep-water boat dock + 15-min bridge walk + 0 food in 10 min."
        },
        "luxvilla": {
            "liveStatus": "recheck", "liveLabel": "Baseline · 15m Over Bridge",
            "sdVibe": 5.0, "wfh": 7.0, "baby": 4.5,
            "flags": ["15m Over Bridge", "Unfenced Pool", "0 Food in 10m", "1-Month Host"],
            "visualSummary": "Modern 5BR/4BA w/ 12-seat table, but 15-min walk over bridge, 0 food in 10 min, unfenced pool, and brand-new 1-review host."
        },
        "basel": {
            "liveStatus": "recheck", "liveLabel": "Baseline · Free Cancel Dec 21",
            "sdVibe": 4.5, "wfh": 6.5, "baby": 4.5,
            "flags": ["One Roof", "Only 2 Baths", "No Pool/Laundry", "252 Food Spots"],
            "visualSummary": "Industrial South Beach 4BR loft with 252 walkable restaurants, but only 2 baths for 10 people and no pool or washer/dryer."
        },
        "mid4": {
            "liveStatus": "recheck", "liveLabel": "Baseline · Free Cancel Dec 25",
            "sdVibe": 3.0, "wfh": 4.0, "baby": 5.0,
            "flags": ["On the Sand", "Free Cancel Dec 25", "4.25★ Host", "No Kitchen"],
            "visualSummary": "4 separate generic hotel double rooms on Mid-Beach boardwalk from a 4.2-rated mega-host; Seacoast ($10.4k) gives 2x 2BR full-kitchen suites on the exact same sand!"
        },
        "fllhouse": {
            "liveStatus": "open", "liveLabel": "Live Dec 12 · Dropped to $4,253 (6nt) / $4,483 (7nt)",
            "liveNote": "LIVE PRICE DROP Dec 12 on Airbnb: $4,253 pre-tax for 6 nts (Dec 26–Jan 1) or $4,483 for 7 nts (Dec 26–Jan 2). Still 2.5 baths, 4.41★ (4.27 cleanliness), and 0 food in 10 min.",
            "sdVibe": 4.5, "wfh": 6.0, "baby": 5.5,
            "flags": ["Cheapest House ($4.3k)", "No Pool Hazard", "2.5 Baths", "0 Food in 10m"],
            "visualSummary": "Updated 1-story Harbor Beach ranch with no pool hazard, but 2.5 baths, 0 food in 10 min, and 4.27 cleanliness score."
        },
        "hbm": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 12 · Arbitrage $419/nt KAYAK",
            "liveNote": "Live Dec 12 Google Hotels arbitrage (2 guests/nt w/ fees): KAYAK & momondo $419/nt vs Official $448/nt vs Agoda/Expedia $451/nt vs Super.com $453/nt.",
            "sdVibe": 4.5, "wfh": 5.0, "baby": 7.0,
            "flags": ["On the Sand", "Quieter Broadwalk", "KAYAK $419/nt", "Only 9 Food Spots"],
            "visualSummary": "Cheapest well-reviewed on-sand hotel on quieter north Broadwalk, though tiny 312 sq ft rooms, no kitchen, and only 9 food places within 10 min."
        },
        "lt_palms": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 13 · $14,952 Hotels.com (3 rms · 1st-Nt Penalty)",
            "liveNote": "LIVE DEC 13 HOTELS.COM & EXPEDIA VERIFIED (6 official photos added!): Hotels.com 3× City 2-Double = $14,952 ALL-IN (incl. $48.01/nt resort fee) — $907 cheaper than Expedia ($15,859)! IMPORTANT CANCELLATION CATCH: NO free cancellation on Hotels.com, Expedia, Booking, or Agoda (1st-night penalty before Dec 19 4pm, non-refundable after Dec 19).",
            "sdVibe": 6.5, "wfh": 5.5, "baby": 7.5,
            "flags": ["On the Sand", "Tropical Gardens", "Hotels.com $14,952 (-$907)", "Immediate 1st-Night Penalty!", "No Kitchen"],
            "visualSummary": "Lush, family-owned boutique resort directly on Mid-Beach sand & boardwalk (3025 Collins Ave) with shaded tropical gardens, Essensia farm-to-table dining, and renovated rooms — calmer than mega-towers, though separate hotel rooms with no kitchen and strict immediate 1st-night cancellation penalty."
        },
        "lt_fontainebleau": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 13 Synxis · 0 Standard 2BRs (2× Tresor 1BR $22.3k)",
            "liveNote": "LIVE DEC 13 SYNXIS + VRBO + RESIDENCESMIAMIBEACH VERIFIED: 0/17 private multi-BRs open & standard Sorrento/Tresor 2BRs SOLD OUT on Synxis (only $30k+/rm Presidentials). 2× Tresor 1BR Oceanview Suites (1,000 sqft, 2BA, kitchen, sleeps 5) via SWEET SUITE BLEAU = $22,276.92 ALL-IN (incl. $2,400 dining credit!), ALREADY NON-REFUNDABLE (inside 30-day cutoff, 2-nt deposit due in 48h). Also note ongoing Sorrento Tower construction through Q1 2027.",
            "sdVibe": 5.5, "wfh": 6.5, "baby": 5.5,
            "flags": ["On the Sand", "2× Tresor 1BR $22.3k", "$2,400 Dining Credit", "Non-Ref (<30d)", "Sorrento Construction"],
            "visualSummary": "Iconic Mid-Beach mega-resort on the sand; standard 2BR suites are completely sold out across Synxis, Vrbo, and private managers. 2× Tresor 1BR Oceanview Suites ($22,277 w/ $2,400 dining credit) are non-refundable and Sorrento Tower has ongoing construction."
        },
        "trump": {
            "liveStatus": "limited",
            "liveLabel": "Live Dec 12 · Only 1 Room Left on Agoda",
            "liveNote": "Live Dec 12 Agoda check: down to 1 remaining 1BR unit (cannot fit 10 across 2 units)."
        },
        "lt_costa": {
            "liveStatus": "limited",
            "liveLabel": "Live Dec 12 · 2BR/3BR Sold Out (Studios Only)",
            "liveNote": "Live Dec 12 check: 2BR/3BR suites sold out for Dec 26–Jan 1; only max-2 studios left ($279/nt Google Hotels vs $463/nt Official)."
        },
        "lt_sagamore": {
            "liveStatus": "limited",
            "liveLabel": "Live Dec 12 · Bungalows Sold Out (1-King Suites Only)",
            "liveNote": "Live Dec 12 direct Synxis check: bungalows & penthouses sold out; only 1-King Suites (max 4 each = max 8 for 2 units) left ($658–$761/nt Google Hotels vs $802–$886/nt Direct)."
        },
        "lt_grandbeach": {
            "liveStatus": "limited",
            "liveLabel": "Live Dec 12 · Sold Out for 2 Suites on Agoda",
            "liveNote": "Live Dec 12: sold out for 2 suites on Agoda; Google Hotels 2-guest single room $729 Vio / $734 Official / $858 Expedia / $907 Booking."
        },
        "lt_hiltonbeach": {
            "liveStatus": "limited",
            "liveLabel": "Live Dec 12 · No 2BR/3BR Left (Jr Suites Max 2 Only)",
            "liveNote": "Live Dec 12 Booking.com check: 2BR/3BR suites sold out; only Deluxe Junior King Suites (max 2) at $3,811–$4,606 + tax."
        },
        "atlantic": {
            "liveStatus": "limited",
            "liveLabel": "Live Dec 12 · 1BR Suites Only ($4,554/unit Direct)",
            "liveNote": "Live Dec 12 direct check (atlantichotelfl.com): NO 2BR/3BR suites open; max available is 1BR Ocean View King Suite (875 sqft, max 4) at $4,554 all-in for 6 nts."
        },
    }

    for o in base_opts:
        ov = VISUAL_OVERLAYS.get(o["id"], {})
        o["liveStatus"] = ov.get("liveStatus", "unavailable" if not o.get("available") else "baseline")
        o["liveLabel"] = ov.get("liveLabel", "Unavailable Dec 7" if not o.get("available") else "Dec 7 Baseline")
        o["liveNote"] = ov.get("liveNote", "")
        o["sdVibe"] = ov.get("sdVibe")
        o["wfh"] = ov.get("wfh")
        o["baby"] = ov.get("baby")
        o["flags"] = ov.get("flags", [])
        o["visualSummary"] = ov.get("visualSummary", "")
        if o["id"] == "w":
            o["available"] = False
            o["availNote"] = "Confirmed booked Dec 12 (709 blocked Dec 26–31; 602 blocked Dec 26–29) — see 'W Fort Lauderdale Rescued' in New Dec 12 Gems!"
        elif o["id"] == "lt_palms":
            o["profiled"] = True
            o["photos"] = new_photos.get("lt_palms", [])
            o["pool"] = "shared"
            o["hotTub"] = True
            o["tier"] = "fallback"
            o["tierLabel"] = "Resort fallback (Photos added!)"
            o["links"] = [
                {"label": "Hotels.com 3 rms ($14,952 All-In)", "url": "https://www.hotels.com/ho106399/the-palms-hotel-spa-miami-beach-united-states-of-america/?chkin=2026-12-26&chkout=2027-01-01&rm1=a3:c1&rm2=a3&rm3=a3"},
                {"label": "Expedia 3 rms ($15,859 · 1st-nt penalty)", "url": "https://www.expedia.com/Miami-Hotels-The-Palms-Hotel-Spa.h4745.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a3:c1&rm2=a3&rm3=a3"},
                {"label": "Booking.com ($712/nt · 1st-nt penalty)", "url": "https://www.booking.com/hotel/us/the-palms-south-beach.html?checkin=2026-12-26&checkout=2027-01-01"}
            ]
        elif o["id"] == "lt_fontainebleau":
            o["available"] = True
            o["links"] = [
                {"label": "Fontainebleau Direct Synxis ($22,277 · 2× Tresor 1BR)", "url": "https://be.synxis.com/?Hotel=12476&Chain=10237&arrive=2026-12-26&depart=2027-01-01&adult=4&rooms=1"}
            ]
        elif o["id"] == "conrad":
            o["quotes"][0]["total"] = 21653
            o["quotes"][0]["cmp"] = 21653
            o["quotes"][0]["cmpEst"] = True
            o["quotes"][0]["label"] = "Hilton Direct Honors 2BR+1BR (Non-Ref) | Booking Free Dec 24 $26.9k"
            o["quotes"][0]["cancel"] = {"kind": "date", "label": "Booking Free Dec 24 ($26.9k) | Hilton Non-Ref ($21.7k)", "date": "2026-12-24"}
            o["quotes"][0]["note"] = "Live Dec 13 Hilton.com Honors Sale: 2BR Oceanfront (5a ~$13,702) + 1BR Residence (4a $7,950) = ~$21,653 all-in (saves ~$5,225 vs Booking; 14-day cancel expired Dec 12 for Dec 26, expires Dec 13 for Dec 27!). 2× 2BR Oceanfront = ~$27,201 Honors Sale. Refundable hold: Booking.com 2BR+1BR ~$26,878 ($0 down, Free Dec 24) or Agoda 1,496 sqft 2BR $2,285/nt (Free Dec 24)."
            o["links"].insert(0, {"label": "Hilton Direct Honors (~$21,653 · Non-Ref)", "url": "https://www.hilton.com/en/hotels/fllcici-conrad-fort-lauderdale-beach/"})
            o["links"].insert(1, {"label": "Booking.com 2BR+1BR (~$26.9k · Free Dec 24)", "url": "https://www.booking.com/hotel/us/conrad-fort-lauderdale-beach.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1"})
            o["links"].insert(2, {"label": "Agoda 1,496 sqft 2BR ($2,285/nt)", "url": "https://www.agoda.com/conrad-fortlauderdale-beach/hotel/fort-lauderdale-fl-us.html?checkIn=2026-12-26&los=6&rooms=1&adults=4"})
        elif o["id"] == "bpA":
            # Keep original quote AND add live Dec 12 price update note
            o["quotes"][0]["total"] = 10010
            o["quotes"][0]["cmp"] = 10010
            o["quotes"][0]["nightly"] = 1668
            o["quotes"][0]["perBedNight"] = 417
            o["quotes"][0]["note"] = "Dec 12 live drop: $5,005 each x 2 identical 2BRs (6 OR 7 nts); RedWeek 2BR+1BR Dec 26–Jan 2 is $5,124 before tax!"
            o["links"].insert(0, {"label": "RedWeek 2BR ($3,077 7nt)", "url": "https://www.redweek.com/posting/R1552560"})
            o["links"].insert(1, {"label": "Airbnb Live 2BR #1 ($5,005)", "url": "https://www.airbnb.com/rooms/1082128443548644880"})
            o["links"].insert(2, {"label": "Airbnb Live 2BR #2 ($5,005)", "url": "https://www.airbnb.com/rooms/1082127732080051267"})
        elif o["id"] == "ocean":
            o["links"].insert(0, {"label": "Open on Booking.com (Dec 26–Jan 2)", "url": "https://www.booking.com/hotel/us/oceanfront-private-beach-house.html?checkin=2026-12-26&checkout=2027-01-02&group_adults=9&group_children=1&age=1"})
        elif o["id"] == "bw6":
            o["quotes"][0]["note"] = "Dec 13 live: Airbnb $23,695 pre-tax (~$26,775 w/ tax) 6 nts | $26,761 pre-tax (~$30,240 w/ tax) 7 nts — BEATS BOTH Vrbo ($28,141.17 all-in 6nt / $31,476.81 7nt, Non-refundable) by ~$1,237–$1,366 AND KFE Direct ($32,045 all-in 7nt) by ~$1,800!"
            o["links"].append({"label": "Vrbo ($28,141 6nt · $31,477 7nt)", "url": "https://www.vrbo.com/3003845"})
            o["links"].append({"label": "KFE Direct ($32,045 7nt)", "url": "https://kfemanagement.holidayfuture.com/listings/376305"})

    # Construct 10 NEW LIVE DEC 12 VERIFIED GEMS matching the exact schema
    NEW_GEMS = [
        {
            "id": "lyfe4111",
            "name": "Lyfe Resort & Residences (ex-Hyde 4111) — 2× 2BR Ocean View",
            "short": "Lyfe 4111 2BR x 2 (ON SAND)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Hollywood", "area": "Hollywood, south (4111 S Ocean Dr)",
            "type": "condo", "typeLabel": "2 oceanfront condos",
            "lat": 25.98664, "lng": -80.11805,
            "pin": "Exact building (4111 S Ocean Dr — EAST side of A1A, directly ON THE SAND)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "LIVE DEC 13 WIN · $10,060 Direct | $11,588 Free Cancel Dec 21!",
            "liveNote": "DOUBLE LOCAL ARBITRAGE BOMB: (1) EXPEDIA/HOTELS.COM (h134860381, 4 left): 2× Luxury 2BR Condos = $11,588 ALL-IN (incl. resort fees & taxes) with FREE CANCEL BEFORE DEC 21 4PM (50% until Dec 23) — beats Agoda ($13,753, Dec 19) by $2,165 + 2 extra cancel days! (2) OCEAN MIAMI DIRECT (0% OTA fees, 4× 2BRs open ALL 4 windows): Residences 3611 + 3711 (1 floor apart) = $10,059.66 ALL-IN (bank) / $10,345 (card) for 6 nts OR $10,962 (bank) for 7 nts Dec 26–Jan 2 (confirm written cancel terms via WhatsApp +1-786-520-5000 before paying!). (3) VRBO pair (3362223+5572468) = ~$11,196 true all-in (Partial Dec 19). NEW CATCH: West-side pool is closed for maintenance; east oceanfront pool & jacuzzi remain open.",
            "sdVibe": 8.0, "wfh": 8.0, "baby": 8.0,
            "flags": ["ON THE SAND", "$10,060 Direct · $11,588 Free Dec 21!", "4BR / 2 Units", "Full Kitchens + W/D", "West Pool Closed (East Open)"],
            "visualSummary": "Modern luxury beachfront condo-hotel (formerly Hyde Resort & Residences, 4111 S Ocean Dr — the ON-SAND sister tower across from Hyde Beach House 4010!). Sleek floor-to-ceiling ocean glass, full kitchens, in-unit W/D, beach club service (2 chairs + umbrella incl.), zero A1A crossing for strollers/naps, and restaurants/cafes right on site & steps away. Note: West-side pool is temporarily under maintenance; east oceanfront pool & jacuzzi are open.",
            "quotes": [{
                "key": "main", "label": "Expedia Free Dec 21 ($11,588) | Ocean Miami Direct ($10,060!)", "total": 10060, "cmp": 10060, "cmpEst": False,
                "basis": "all-in ($10,060 Ocean Miami Direct bank | $11,588 Expedia Free Dec 21)", "bedrooms": 4, "units": 2, "sqft": 2400,
                "cancel": {"kind": "date", "label": "Expedia Free Dec 21 ($11.6k) | Direct confirm", "date": "2026-12-21"},
                "src": "Expedia & Ocean Miami Direct live Dec 13",
                "url": "https://www.expedia.com/Miami-Hotels-Lyfe-Resort-Residences.h134860381.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1&rm2=a5",
                "note": "BEST REFUNDABLE HOLD: Expedia/Hotels.com h134860381 = $11,588 all-in (Free Cancel Dec 21 4pm; 50% until Dec 23 4pm). LOWEST DIRECT PRICE: Ocean Miami 3611+3711 = $10,059.66 all-in bank / $10,345.18 card (6nt) or $10,962 bank (7nt Dec 26–Jan 2); 3408 (1,590 sqft w/ WFH desk & 2 doubles) + 3611 = $11,017 bank; 100% upfront <30d (confirm cancel cutoff w/ Ocean Miami). Vrbo 3362223+5572468 = ~$11,196 (Partial Dec 19). Agoda = ~$13,753 (Free Dec 19).",
                "nightly": 1677, "perBedNight": 419, "perSqft": 4.19
            }],
            "baths": 4, "sleeps": 12, "beds": ["2x 2BR/2BA Ocean View Residences (full kitchens, balconies, W/D)"], "bedCount": 6,
            "sqftStatus": "estimated (~1,200 sq ft/unit)",
            "together": {"units": 2, "label": "Two 2BR condos in one on-sand tower"},
            "living": "Two modern ocean-view living rooms, balconies & full kitchens", "kitchen": "full", "pool": "shared", "hotTub": True, "laundry": True,
            "parking": "Valet $35/day + tax", "crib": "Verify with building",
            "beach": {"cat": "sand", "catLabel": "On the sand", "catDesc": "No road to cross", "mins": 1, "walkEquiv": 1, "routedM": 45, "edgeM": 15, "crossing": "No road to cross — direct beachwalk onto Hollywood/Hallandale sand", "route": [[-80.11805, 25.98664], [-80.1176, 25.98664]]},
            "food": {"n5": 14, "n10": 32, "cafes10": 5, "cafe": {"n": "Patagonia Nahuen Cafe & Beach Cafe", "m": 180}, "grocery": {"n": "Publix (Hallandale Beach Blvd)", "m": 900}, "walkScore": 64, "walkScoreDesc": "Walkable (Terrazas on-site, ETARU, Moises Bakery, Crema Gourmet, Cafe Landwer, Padrino's)"},
            "rating": {"score": 8.4, "scale": 10, "count": 4158, "src": "Google/Agoda (Lyfe Resort)"},
            "verdict": "HOLD ON EXPEDIA ($11,588, Free Cancel Dec 21) OR BOOK OCEAN MIAMI DIRECT ($10,060 bank / $10,962 for 7 nts!): ~$3,300–$4,800 cheaper than the lost W pair, SAME 2-unit / 4BR luxury condo-hotel setup, AND directly ON THE SAND!",
            "links": [
                {"label": "Hold on Expedia ($11,588 · Free Dec 21)", "url": "https://www.expedia.com/Miami-Hotels-Lyfe-Resort-Residences.h134860381.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1&rm2=a5"},
                {"label": "Ocean Miami Direct #3611 ($4,699)", "url": "https://www.oceanmiami.com/site/stays/hbr-3611?in=2026-12-26&out=2027-01-01&guests=5"},
                {"label": "Ocean Miami Direct #3711 ($4,819)", "url": "https://www.oceanmiami.com/site/stays/hbr-3711?in=2026-12-26&out=2027-01-01&guests=5"},
                {"label": "Agoda Backup (~$13,753 · Free Dec 19)", "url": "https://www.agoda.com/zen-2-bedroom-ocean-view-best-stay/hotel/all/fort-lauderdale-fl-us.html?countryId=181&finalPriceView=2&isShowMobileAppPrice=false&cid=-1&numberOfBedrooms=&familyMode=false&adults=8&children=1&rooms=2&maxRooms=0&checkIn=2026-12-26&isCalendarCallout=false&childAges=1&numberOfGuest=0&missingChildAges=false&travellerType=3&showReviewSubmissionEntry=false&currencyCode=USD&isFreeOccSearch=false&tspTypes=17%2C6&los=6"}
            ],
            "sections": {
                "fit": "Direct upgrade over the lost W Residences: 2 ocean-view 2BR/2BA condos in one luxury beachfront tower directly ON THE SAND (east side of S Ocean Dr), zero A1A highway crossing, full kitchens, in-unit laundry, east oceanfront infinity pool & jacuzzi, beach club service, and $11,588 Free Cancel Dec 21 on Expedia (or $10,060 all-in via Ocean Miami Direct!).",
                "tradeoffs": "Two separate condos in one tower (not a single house); west-side pool is currently closed for maintenance (east oceanfront pool & jacuzzi open); Ocean Miami Direct requires 100% upfront <30d (verify written cancel policy via WhatsApp +1-786-520-5000 before paying); Expedia h134860381 has 3 reviews & policy field mislists 'no elevators' (building is a high-rise with elevators).",
                "booking": "Hold 2 units on Expedia ($11,588 all-in, Free Cancel Dec 21 4pm) right now as a zero-risk safety net, then confirm Ocean Miami Direct's written cancellation terms if you want to lock in $10,060 (6nt) or $10,962 (7nt)."
            },
            "photos": new_photos.get("lyfe4111", [])
        },
        {
            "id": "w_rescue",
            "name": "W Fort Lauderdale RESCUED — Marriott Direct $14,481 (3× 1BR · Free Dec 23!)",
            "short": "W FLL Rescued ($14.5k Marriott!)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Fort Lauderdale", "area": "Fort Lauderdale Beach (401 N FLL Beach Blvd)",
            "type": "condo", "typeLabel": "3 W kitchen suites",
            "lat": 26.128536, "lng": -80.104156,
            "pin": "Building location (401 N Fort Lauderdale Beach Blvd)",
            "pinApprox": False, "inDoc": True, "docRef": "Rescues Doc #2: W Fort Lauderdale", "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "MARRIOTT DIRECT WIN · $14,481 ($0 Down · Free Dec 23!)",
            "liveNote": "DECISIVE DEC 13 MARRIOTT.COM + EXHAUSTIVE AUDIT (35+ listings across Marriott, Airbnb, Vrbo, Booking, Expedia, Hotels.com, Agoda, Whimstay, e-domizil & 4 direct managers): (1) 2BR Residential Suites are 100% SOLD OUT across Marriott.com (2–6 guests, all flex dates), Vrbo, Expedia, Whimstay & 9/9 direct private W 2BRs (only lone Airbnb 2BR #1643612657924138214 $9,345 24h-only + inquiry-only 17th-fl Arcade unit on HomeToGo exist). (2) HUGE MARRIOTT DIRECT ARBITRAGE WIN: 3× Superior 1BR Residential Suites (Member Linger Longer, 3 rms × 3 adults) = $14,481 ALL-IN ($4,827/rm, $0 advance deposit, FREE CANCEL DEC 23 11:59PM, WET Deck Pool INCLUDED!) — SAVES ~$4,519 vs Booking.com (~$19k) & ~$3,906 vs Expedia ($18,387)! CRITICAL BABY CATCH: Marriott.com states 'cribs & rollaway beds NOT permitted' (bring travel Pack 'n Play!).",
            "sdVibe": 6.0, "wfh": 8.5, "baby": 6.0,
            "flags": ["MARRIOTT DIRECT $14,481!", "$0 Down · Free Cancel Dec 23", "WET Pool Included!", "2BRs 100% Sold Out", "No Hotel Cribs (Bring Pack 'n Play)", "43 Food · 9 Cafes"],
            "visualSummary": "Exact same iconic W Fort Lauderdale tower your wife loved (43 walkable restaurants & 9 cafes: Steak 954, El Vez, Le Marche Gourmet, SoBe Vegan). Marriott.com Direct 'Member Linger Longer' drops 3× Superior 1BR Residential Suites (804–825 sqft each, full kitchen, W/D, balcony, WET Deck pool INCLUDED!) to $14,481 ALL-IN ($4,827/rm) with $0 advance deposit & free cancel before Dec 23 11:59pm — saving ~$4,519 vs Booking.com! Note: Marriott specifies cribs/rollaways are NOT permitted (bring your own travel crib).",
            "quotes": [{
                "key": "main", "label": "Marriott Direct 3× Superior 1BR (Member Linger Longer · Free Dec 23)", "total": 14481, "cmp": 14481, "cmpEst": False,
                "basis": "all-in ($4,827/rm × 3 · $0 deposit · WET Pool incl.)", "bedrooms": 3, "units": 3, "sqft": 2412,
                "cancel": {"kind": "date", "label": "Free before Dec 23 11:59pm ($0 down)", "date": "2026-12-23"},
                "src": "Marriott.com Direct live Dec 13",
                "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/",
                "note": "Marriott.com Direct 3 rms × 3 adults (Member Linger Longer): $4,827/rm × 3 = $14,481 all-in ($0 deposit, Free cancel before Dec 23 11:59pm, $902.87 penalty after). Flexible Member: $5,857/rm ($17,571). 2 rms × 4a Linger Longer = $5,166/rm ($10,332). Beats Expedia ($18,387 Ref / $16,760 NR) and Booking.com (~$19,000). 2BR Residential Suites confirmed 100% SOLD OUT on Marriott.com!",
                "nightly": 2414, "perBedNight": 805, "perSqft": 6.00
            }],
            "baths": 3, "sleeps": 12, "beds": ["3× Superior 1BR Residential: 1 King + 1 Sofa Bed + full kitchen + W/D each (2,412 sq ft total)", "OR 1× Airbnb 2BR (King + Queen, max 6, 24h non-ref) + 1× Marriott Direct 1BR ($4,827–$5,166)"], "bedCount": 6,
            "sqftStatus": "official Marriott spec (804–825 sq ft x 3)",
            "together": {"units": 3, "label": "3 hotel-managed kitchen suites (2BRs sold out direct)"},
            "living": "3 ocean-view living rooms, full kitchens, balconies & W/D", "kitchen": "full", "pool": "shared", "hotTub": True, "laundry": True,
            "parking": "Valet $67.41/nt", "crib": "NOT permitted by hotel (bring own Pack 'n Play!)",
            "beach": {"cat": "road", "catLabel": "Across A1A (3 min)", "catDesc": "Crosswalk over A1A", "mins": 3, "walkEquiv": 3, "routedM": 239, "edgeM": 81, "crossing": "North Fort Lauderdale Beach Blvd (A1A, main road)", "route": [[-80.104156, 26.128536], [-80.1033, 26.128536]]},
            "food": {"n5": 23, "n10": 43, "cafes10": 9, "cafe": {"n": "Le Marche Gourmet Market & Starbucks", "m": 248}, "grocery": {"n": "Publix", "m": 2199}, "walkScore": 57, "walkScoreDesc": "Walkable (Steak 954, El Vez, Lona, SoBe Vegan, 9 cafes in 10 min)"},
            "rating": {"score": 8.2, "scale": 10, "count": 5065, "src": "Google / Marriott Official"},
            "verdict": "HUGE MARRIOTT DIRECT WIN: 2BRs are confirmed 100% sold out everywhere, BUT Marriott.com Direct 'Member Linger Longer' drops 3× Superior 1BR kitchen suites to $14,481 ALL-IN ($0 down, Free Cancel Dec 23 11:59pm, WET Pool incl. — $4,519 less than Booking.com!). Just bring a travel Pack 'n Play (no hotel cribs).",
            "links": [
                {"label": "Marriott Direct ($14,481 · Free Dec 23!)", "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/"},
                {"label": "Expedia 3×1BR ($18,387 Free Dec 23)", "url": "https://www.expedia.com/Fort-Lauderdale-Hotels-W-Fort-Lauderdale.h2335216.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a3:c1&rm2=a3&rm3=a3"},
                {"label": "Booking.com Hotel 1BR Res (Free Dec 23)", "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1"},
                {"label": "Airbnb Lone 2BR ($9,345 · 24h ONLY!)", "url": "https://www.airbnb.com/rooms/1643612657924138214?check_in=2026-12-26&check_out=2027-01-01&adults=6"}
            ],
            "sections": {
                "fit": "Marriott.com Direct Member Linger Longer unlocks 3× Superior 1BR Residential Suites (804–825 sqft each, full kitchens, W/D, balconies, WET Deck pool included!) for $14,481 ALL-IN ($4,827/rm) — cheaper than the lost private pair ($14,860), with $0 advance deposit & free cancellation before Dec 23 at 11:59 PM!",
                "tradeoffs": "Confirmed 0 2BR Residential Suites on Marriott.com (all guest counts 2–6 & all flex dates), Vrbo, Expedia, Hotels.com, Whimstay & 9/9 direct private managers. Marriott explicitly states cribs & rollaways are NOT permitted in 1BR suites (bring travel Pack 'n Play). Still splits across 3 units and crosses 4-lane A1A.",
                "booking": "Sign in to free Marriott Bonvoy on marriott.com and book 3 rooms × 3 adults (Superior 1BR Residential, Member Linger Longer) at $4,827/rm ($14,481 all-in, $0 today, Free Cancel Dec 23 11:59pm)."
            },
            "photos": new_photos.get("w_rescue", [])
        },
        {
            "id": "carillon",
            "name": "Carillon Miami Wellness Resort — 2BR + 1BR Oceanfront (Dec 27–Jan 2)",
            "short": "Carillon Miami (ON SAND · Flex)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Miami Beach", "area": "North/Mid-Beach (6801 Collins Ave)",
            "type": "condo", "typeLabel": "2 luxury beachfront apts",
            "lat": 25.85296, "lng": -80.12005,
            "pin": "Exact resort (6801 Collins Ave — 750 ft direct private beachfront)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "NEW GEM · Flex Dec 27–Jan 2 · Free Cancel Dec 20!",
            "liveNote": "UNLOCKED BY YOUR ±1-DAY FLEXIBILITY! Sold out Dec 26–Jan 1, OPEN Dec 27–Jan 2 (6 nts): Corner Oceanfront 2BR/2BA (1,200 sqft) + 1BR/1BA (720 sqft) = $23,437 all-in (Fifth Night Free, FREE CANCEL DEC 20) OR ~$19,528 all-in (I Prefer Member w/ City View 1BR)! Publix + top bakeries literally next door!",
            "sdVibe": 8.5, "wfh": 8.5, "baby": 9.0,
            "flags": ["ON THE SAND (750ft)", "Wife-Pleaser Luxury", "Best Baby & Food Combo", "Publix Next Door", "Flex Dec 27–Jan 2", "Free Cancel Dec 20"],
            "visualSummary": "Arguably the ULTIMATE wife + baby + WFH + walkable-food compromise in South Florida: serene 5-star oceanfront wellness resort directly on 750 ft of uncrowded sand & boardwalk (zero NYE South Beach chaos!), full chef's kitchens in both apartments, 4 pools, AND exceptional walkable cafes/bakeries/grocery right outside (The Corner Store, Publix at 6876 Collins, Cachito Coffee, Buenos Aires Bakery, Moises Bakery).",
            "quotes": [{
                "key": "main", "label": "Direct 5th Night Free (Dec 27–Jan 2)", "total": 23436.65, "cmp": 23436.65, "cmpEst": False,
                "basis": "all-in ($19.5k w/ I Prefer Member + City 1BR)", "bedrooms": 3, "units": 2, "sqft": 1920,
                "cancel": {"kind": "date", "label": "Free until Dec 20 (7 days prior)", "date": "2026-12-20"},
                "src": "Carillon Direct Synxis live Dec 12",
                "url": "https://reservations.carillonhotel.com/?chain=10237&hotel=98273&arrive=2026-12-27&depart=2027-01-02&rooms=2&adult=5&child=0&adult2=4&child2=1&currency=USD",
                "note": "Corner Oceanfront 2BR ($13,792) + Oceanview 1BR ($9,645) = $23,437 all-in (incl. taxes & $390/unit resort fee). I Prefer Member w/ City View 1BR drops total to ~$19,528 all-in!",
                "nightly": 3906, "perBedNight": 1302, "perSqft": 12.21
            }],
            "baths": 3, "sleeps": 10, "beds": ["2BR Corner Oceanfront: 1 King, 2 Queens (sleeps 5)", "1BR Luxury Apt: 1 King + sleeper (sleeps 4 + infant)"], "bedCount": 5,
            "sqftStatus": "official resort spec (1,200 + 720 sq ft)",
            "together": {"units": 2, "label": "2 luxury beachfront apartments in one resort"},
            "living": "2 ocean-view living rooms, balconies & full kitchens", "kitchen": "full", "pool": "shared", "hotTub": True, "laundry": True,
            "parking": "Valet", "crib": "Available on request",
            "beach": {"cat": "sand", "catLabel": "On the sand (750 ft)", "catDesc": "No road to cross", "mins": 1, "walkEquiv": 1, "routedM": 50, "edgeM": 15, "crossing": "No road to cross — direct onto 750 ft private beachfront & boardwalk", "route": [[-80.12005, 25.85296], [-80.1195, 25.85296]]},
            "food": {"n5": 18, "n10": 48, "cafes10": 9, "cafe": {"n": "The Corner Store, Cachito Coffee & Buenos Aires Bakery", "m": 110}, "grocery": {"n": "Publix Super Market (6876 Collins Ave)", "m": 120}, "walkScore": 84, "walkScoreDesc": "Very Walkable (Publix next door, Strand, Seaglass, Moises Bakery, Cafe Prima Pasta)"},
            "rating": {"score": 9.0, "scale": 10, "count": 1450, "src": "Google/Agoda"},
            "verdict": "CROWN JEWEL FOR WIFE + BABY + FOOD ON FOOT: Shifting by 1 day (Dec 27–Jan 2) unlocks serene 5-star beachfront luxury directly on the sand with Publix & bakeries 120 m away and free cancellation until Dec 20!",
            "links": [
                {"label": "Book Direct (Dec 27–Jan 2 · Free Cancel Dec 20)", "url": "https://reservations.carillonhotel.com/?chain=10237&hotel=98273&arrive=2026-12-27&depart=2027-01-02&rooms=2&adult=5&child=0&adult2=4&child2=1&currency=USD"}
            ],
            "sections": {
                "fit": "Shifting arrival by just 1 day (Dec 27–Jan 2) unlocks this calm, ultra-walkable on-the-sand wellness resort. Combines 5-star hotel cleanliness & service with full apartment kitchens, 750 ft of uncrowded sand, and Publix + top bakeries 2 minutes away on foot.",
                "tradeoffs": "Requires Dec 27–Jan 2 shift (2BR sold out Dec 26); 3 closed bedrooms across 2 apartments ($23.4k flexible / ~$19.5k I Prefer Member).",
                "booking": "Fifth Night Free flexible rate gives free cancellation until Dec 20, 2026 — book directly on reservations.carillonhotel.com."
            },
            "photos": new_photos.get("carillon", [])
        },
        {
            "id": "seacoast",
            "name": "Seacoast Suites by Miami Ambassadors — 2× 2BR Suites",
            "short": "Seacoast 2BR x 2 (ON SAND)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Miami Beach", "area": "Mid-Beach (5101 Collins Ave)",
            "type": "condo", "typeLabel": "2 beachfront suites",
            "lat": 25.82868, "lng": -80.12122,
            "pin": "Exact tower (5101 Collins Ave — directly ON THE SAND & boardwalk)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "EXPEDIA WIN · $9,200 ALL-IN · FREE CANCEL DEC 22 (85% After!)",
            "liveNote": "HUGE EXPEDIA / HOTELS.COM ARBITRAGE WIN (Dec 13): Booking 2 separate 1-unit searches (rm1=a4:c1 + rm1=a5) on Expedia or Hotels.com unlocks 2× Deluxe 2BR Master Suite Bay View (1,184 sqft each) for $9,200 ALL-IN ($4,600×2 incl. taxes & $274 resort fee!) with FREE CANCELLATION BEFORE DEC 22 11:59PM (AND 85% REFUND EVEN AFTER DEC 22!) — $1,152 cheaper than Agoda's NON-REFUNDABLE $10,352 & $1,533 cheaper than Direct ($10,733)! Non-Ref rate on Expedia/Hotels.com is $8,768 all-in!",
            "sdVibe": 7.5, "wfh": 7.5, "baby": 8.0,
            "flags": ["ON THE SAND", "$9,200 FREE CANCEL DEC 22!", "85% Refund Even After Dec 22!", "4BR / 4BA / 2,368 sqft", "Free Garage Parking", "Mid-Beach Cafes"],
            "visualSummary": "Spacious classic Mid-Beach oceanfront apartment-suites sitting directly on the sand & Miami Beach boardwalk. Now upgraded to our #1 ZERO-RISK HOLD via Expedia/Hotels.com: $9,200 all-in with Free Cancel before Dec 22 (85% refund even after!), 4BR/4BA, full kitchens, free garage parking, cribs/high chairs, and walkable to Bon Bouquet Cafe, Crema Gourmet, il Merkato & Cachito Bakery!",
            "quotes": [{
                "key": "main", "label": "Expedia / Hotels.com x 2 ($9,200 Free Dec 22 | $8,768 NR)", "total": 9200, "cmp": 9200, "cmpEst": False,
                "basis": "all-in (incl. taxes & $274 resort fee/unit · Free Dec 22!)", "bedrooms": 4, "units": 2, "sqft": 2368,
                "cancel": {"kind": "date", "label": "Free Dec 22 11:59pm (85% after!)", "date": "2026-12-22"},
                "src": "Expedia & Hotels.com live Dec 13 (2 separate 1-unit bookings)",
                "url": "https://www.expedia.com/Miami-Hotels-Seacoast-Suites-On-Miami-Beach.h11533605.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1",
                "note": "Multi-room search errors out — book as 2 separate 1-unit reservations (rm1=a4:c1 + rm1=a5) on Expedia or Hotels.com: $4,600×2 = $9,200 all-in (Free Cancel before Dec 22 11:59pm; 85% refund after Dec 22!). Non-Ref = $8,768 all-in. Beats Agoda ($10,352 non-ref) by $1,152 and Direct ($10,733) by $1,533!",
                "nightly": 1533, "perBedNight": 383, "perSqft": 3.89
            }],
            "baths": 4, "sleeps": 12, "beds": ["Each Deluxe 2BR Master Suite: 1 King + 2 Queens (or 3 Queens) + full kitchen (1,184 sq ft each)"], "bedCount": 6,
            "sqftStatus": "Expedia / Hotels.com spec (1,184 sq ft x 2)",
            "together": {"units": 2, "label": "2 full 2BR/2BA suites in one on-sand tower"},
            "living": "2 spacious living/dining rooms & full kitchens", "kitchen": "full", "pool": "shared", "hotTub": False, "laundry": True,
            "parking": "Complimentary garage parking!", "crib": "Cribs & high chairs available (book Partial Ocean View if Direct)",
            "beach": {"cat": "sand", "catLabel": "On the sand", "catDesc": "Direct boardwalk & beach", "mins": 1, "walkEquiv": 1, "routedM": 40, "edgeM": 15, "crossing": "No road to cross — direct onto Mid-Beach sand & boardwalk", "route": [[-80.12122, 25.82868], [-80.1206, 25.82868]]},
            "food": {"n5": 15, "n10": 42, "cafes10": 8, "cafe": {"n": "Bon Bouquet Cafe & Crema Gourmet", "m": 320}, "grocery": {"n": "Mid-Beach markets / Publix 41st St", "m": 950}, "walkScore": 78, "walkScoreDesc": "Very Walkable (Bon Bouquet, Crema Gourmet, il Merkato, Cachito Bakery, Cafe Bernie, Bar Luca)"},
            "rating": {"score": 8.0, "scale": 10, "count": 920, "src": "Expedia/Agoda/Booking"},
            "verdict": "#1 ZERO-RISK VALUE HOLD ON THE SAND: $9,200 ALL-IN on Expedia/Hotels.com with FREE CANCEL BEFORE DEC 22 (and 85% refund even after!) — 4BR/4BA, 2,368 sqft, full kitchens, free garage parking directly on Mid-Beach sand!",
            "links": [
                {"label": "Expedia Unit 1 ($4,600 · Free Dec 22)", "url": "https://www.expedia.com/Miami-Hotels-Seacoast-Suites-On-Miami-Beach.h11533605.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1"},
                {"label": "Hotels.com Unit 1 ($4,600 · Free Dec 22)", "url": "https://www.hotels.com/ho532414/seacoast-suites-on-miami-beach-miami-beach-united-states-of-america/?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1"},
                {"label": "Agoda ($10,352 · Non-Ref)", "url": "https://www.agoda.com/seacoast-by-miami-ambassadors/hotel/all/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=2&adults=8&children=1&childAges=1&finalPriceView=2"}
            ],
            "sections": {
                "fit": "Direct on-sand Mid-Beach boardwalk tower with 4 closed bedrooms, 4 bathrooms, full kitchens, complimentary garage parking, and $9,200 all-in WITH FREE CANCELLATION BEFORE DEC 22 (85% refund even after!) via Expedia/Hotels.com.",
                "tradeoffs": "Classic older Mid-Beach condo tower aesthetic (less ultra-modern than W or Carillon); Expedia/Hotels.com require booking as 2 separate 1-unit reservations (2-room search errors out); $500 refundable deposit at check-in.",
                "booking": "Book 2 separate 1-unit searches (rm1=a4:c1 + rm1=a5) on Expedia or Hotels.com selecting the +$216/unit Refundable option ($9,200 all-in, Free Cancel Dec 22 11:59pm)."
            },
            "photos": new_photos.get("seacoast", [])
        },
        {
            "id": "marlinkey",
            "name": "Marlin Key — Harbor Beach 5BR Pool House (7 nts Dec 26–Jan 2)",
            "short": "Marlin Key 5BR (7nt Direct)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Fort Lauderdale", "area": "Harbor Beach / Seabreeze Blvd",
            "type": "house", "typeLabel": "House",
            "lat": 26.10885, "lng": -80.10955,
            "pin": "Harbor Beach barrier island (east of Intracoastal, no bridge)",
            "pinApprox": True, "inDoc": True, "docRef": "Previously unverified in Claude artifact ($16,465)", "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "WHIMSTAY WIN · $13,235 ALL-IN (7 nts! -$2,205 vs Direct)",
            "liveNote": "HUGE WHIMSTAY ARBITRAGE BOMB (Dec 13): Whimstay drops Marlin Key (7 full nights Sat Dec 26 – Sat Jan 2) to $13,235 ALL-IN (incl. taxes & fees, 24h free cancel) — BEATING Latitude Key Direct ($15,440) by $2,205, Marriott H&V ($15,964) by $2,729, and Airbnb ($16,196) by $2,961! 5BR/3BA, 3,155 sqft, 5.0★ Guest Favorite (42 reviews), east of Intracoastal (no bridge!).",
            "sdVibe": 7.5, "wfh": 8.5, "baby": 6.0,
            "flags": ["One Roof", "5.0★ (42 Reviews)", "Whimstay $13,235 (-$2,205!)", "7 Nights Dec 26–Jan 2", "East of Intracoastal", "Unfenced Pool"],
            "visualSummary": "Crisp, top-rated 5.0★ single-family coastal home (3,155 sq ft, 4 kings + 1 queen, indoor pool table, heated backyard pool + spa) on Fort Lauderdale's barrier island east of the Intracoastal. Whimstay ($13,235 all-in for 7 FULL nights!) saves $13.5k–$17k vs 6BR Broadwalk! Trade-offs: ~10–15 min walk to FLL Beach & cafes, 3 bathrooms for 9 adults, unfenced pool, and 24h free cancel only.",
            "quotes": [{
                "key": "main", "label": "Whimstay (7 nts Dec 26–Jan 2 · Direct $15,440)", "total": 13235, "cmp": 13235, "cmpEst": False,
                "basis": "all-in (7 nights incl. taxes & fees)", "bedrooms": 5, "units": 1, "sqft": 3155,
                "cancel": {"kind": "24h", "label": "Free cancel 24h only (Whimstay)", "partial": None},
                "src": "Whimstay live Dec 13 (beats Direct $15,440)",
                "url": "https://www.whimstay.com/detail/walk-to-beach-heated-pool-ample-residence-marlin-key/bd6bbcbb305e17206c945003c97c6d06?check_in=2026-12-26&check_out=2027-01-02&adultsCount=9&allInPriceToggle=true",
                "note": "Whimstay = $13,235 ALL-IN ($1,690×7 + taxes/fees, 24h free cancel) — beats Latitude Key Direct ($15,440) by $2,205, Marriott H&V ($15,964, 48h grace if booked by Dec 15) by $2,729, and Airbnb ($16,196) by $2,961!",
                "nightly": 1891, "perBedNight": 378, "perSqft": 4.20
            }],
            "baths": 3, "sleeps": 14, "beds": ["4 Kings, 1 Queen (up to 10 adults)"], "bedCount": 5,
            "sqftStatus": "property manager spec (3,155 sq ft)",
            "together": {"units": 1, "label": "One home (all under one roof)"},
            "living": "Open living room, indoor pool table, heated pool & spa", "kitchen": "full", "pool": "private", "hotTub": True, "laundry": True,
            "parking": "Free driveway parking", "crib": "Confirm with Latitude Key",
            "beach": {"cat": "walk", "catLabel": "Walk (~10 min)", "catDesc": "East of Intracoastal, no bridge", "mins": 10, "walkEquiv": 10, "routedM": 750, "edgeM": 480, "crossing": "Barrier island streets + A1A beach access (no bridge)", "route": [[-80.10955, 26.10885], [-80.1055, 26.1105]]},
            "food": {"n5": 4, "n10": 18, "cafes10": 2, "cafe": {"n": "Starbucks / Bahia Mar & BeachPlace cafes", "m": 750}, "grocery": {"n": "Publix (17th St Causeway)", "m": 1900}, "walkScore": 52, "walkScoreDesc": "Walkable to waterfront restaurants & ~10-12m to BeachPlace dining"},
            "rating": {"score": 5.0, "scale": 5, "count": 42, "src": "Airbnb Guest Favorite (31 LK reviews)"},
            "verdict": "BEST PROVEN 5-STAR ONE-ROOF VALUE HOUSE: $13,235 ALL-IN on Whimstay for 7 FULL NIGHTS ($2,205 below Direct, LESS THAN HALF of 6BR Broadwalk!), 4 kings + 1 queen, east of Intracoastal!",
            "links": [
                {"label": "Book on Whimstay ($13,235 All-In!)", "url": "https://www.whimstay.com/detail/walk-to-beach-heated-pool-ample-residence-marlin-key/bd6bbcbb305e17206c945003c97c6d06?check_in=2026-12-26&check_out=2027-01-02&adultsCount=9&allInPriceToggle=true"},
                {"label": "Latitude Key Direct ($15,440)", "url": "https://latitudekey.com/rentals/MarlinKey/?checkin=2026-12-26&checkout=2027-01-02&guests=10"},
                {"label": "Marriott H&V ($15,964 · 48h grace)", "url": "https://homes-and-villas.marriott.com/en/properties/40429744-fort-lauderdale-walk-to-beach-heated-pool-ample-residence-marlin-key?start_date=2026-12-26&nights=7&number_of_guests=10&adults=9&children=1"}
            ],
            "sections": {
                "fit": "Previously unverified in your earlier research — confirmed live Dec 12 at $15,440 ALL-IN for 7 nights (Dec 26–Jan 2). True 5.0★ Guest Favorite (42 reviews) with 4 King beds + 1 Queen under one roof on the barrier island.",
                "tradeoffs": "~10-min walk to FLL Beach & BeachPlace cafes (farther than Broadwalk's 2 min); 3 baths for 9 adults; unfenced backyard pool+spa; non-refundable within 60 days.",
                "booking": "Book direct on latitudekey.com to save $756–$803 over Airbnb/Vrbo."
            },
            "photos": new_photos.get("marlinkey", [])
        },
        {
            "id": "alexander",
            "name": "The Alexander Oceanfront Condo Pair (#516 + #618)",
            "short": "Alexander 2BR x 2 (ON SAND)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Miami Beach", "area": "Mid-Beach (5225 Collins Ave)",
            "type": "condo", "typeLabel": "2 private beachfront condos",
            "lat": 25.83002, "lng": -80.12115,
            "pin": "Exact tower (5225 Collins Ave — directly ON THE SAND next to Seacoast)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "VRBO WIN · ~$12,994 All-In (-$2.5k vs Agoda!)",
            "liveNote": "LIVE DEC 13 VRBO ARBITRAGE WIN: Vrbo pair Unit #1206 ($5,912.74 all-in) + Unit #516 ($6,429.98 all-in) = $12,342.72 Vrbo checkout + ~$651 resort fees ($48/day+tax/unit) ≈ ~$12,994 TRUE ALL-IN (Non-refundable) — saves ~$2,500 vs Agoda (~$15.5k) and ~$4,860 vs Expedia ($17,855)! 6+ units open on Vrbo.",
            "sdVibe": 7.5, "wfh": 7.5, "baby": 7.5,
            "flags": ["ON THE SAND", "Vrbo ~$12,994 (-$2.5k!)", "4BR / 4BA / 2,497 sqft", "Beach Service & Pools", "Non-Refundable"],
            "visualSummary": "Larger upscale twin alternative right next door to Seacoast Suites: two renovated private 2BR/2BA condos (#1206 & #516) directly on Mid-Beach boardwalk & sand with beach service, waterfall pools, and walkable Mid-Beach cafes — Vrbo saves ~$2,500 vs Agoda and ~$4,860 vs Expedia (though non-refundable).",
            "quotes": [{
                "key": "main", "label": "Vrbo #1206 + #516 (~$12,994 true all-in)", "total": 12994, "cmp": 12994, "cmpEst": True,
                "basis": "all-in est. ($12,343 Vrbo + ~$651 resort fees)", "bedrooms": 4, "units": 2, "sqft": 2497,
                "cancel": {"kind": "none", "label": "Non-refundable (Vrbo)"},
                "src": "Vrbo live Dec 13 (beats Agoda ~$15.5k & Expedia $17,855)",
                "url": "https://www.vrbo.com/5323099?chkin=2026-12-26&chkout=2027-01-01&adults=5",
                "note": "Vrbo #1206 ($5,912.74) + #516 ($6,429.98) = $12,342.72 Vrbo all-in + $48/day+tax resort fee/unit (~$651) + $250/unit refundable deposit. Agoda ~$15.5k; Expedia $17,855.",
                "nightly": 2166, "perBedNight": 541, "perSqft": 5.20
            }],
            "baths": 4, "sleeps": 14, "beds": ["#516: 4 queens + sofa bed", "#618: 1 king, 1 double, 2 queens + sofa bed"], "bedCount": 9,
            "sqftStatus": "listed (1,098 + 1,399 sq ft)",
            "together": {"units": 2, "label": "2 condos on floors 5 & 6 in one on-sand tower"},
            "living": "2 large ocean-view living rooms, balconies & full kitchens", "kitchen": "full", "pool": "shared", "hotTub": True, "laundry": True,
            "parking": "Valet", "crib": "Verify with host",
            "beach": {"cat": "sand", "catLabel": "On the sand", "catDesc": "Direct boardwalk & beach", "mins": 1, "walkEquiv": 1, "routedM": 40, "edgeM": 15, "crossing": "No road to cross — direct onto Mid-Beach sand & boardwalk", "route": [[-80.12115, 25.83002], [-80.12055, 25.83002]]},
            "food": {"n5": 14, "n10": 40, "cafes10": 8, "cafe": {"n": "Bon Bouquet Cafe & Crema Gourmet", "m": 400}, "grocery": {"n": "Mid-Beach markets / Publix 41st", "m": 1050}, "walkScore": 76, "walkScoreDesc": "Very Walkable (Bon Bouquet, Crema Gourmet, il Merkato, Cafe Bernie, Bar Luca)"},
            "rating": {"score": 8.4, "scale": 10, "count": 480, "src": "Agoda/Google"},
            "verdict": "Strong on-sand Mid-Beach alternative if Seacoast sells out or you want extra sq ft (2,497 sq ft) and floors 5 & 6 right above the beach & pool.",
            "links": [
                {"label": "Vrbo Unit #1206 ($5,913 All-In)", "url": "https://www.vrbo.com/5323099?chkin=2026-12-26&chkout=2027-01-01&adults=5"},
                {"label": "Vrbo Unit #516 ($6,430 All-In)", "url": "https://www.vrbo.com/5597592?chkin=2026-12-26&chkout=2027-01-01&adults=5"},
                {"label": "Agoda Backup (~$15.5k)", "url": "https://www.agoda.com/chic-ocean-view-condo-beach-service-balcony-pools-gym-516/hotel/all/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=1&adults=5&finalPriceView=2"}
            ],
            "sections": {
                "fit": "2,497 sq ft across 2 private beachfront 2BR/2BA units on adjacent floors (5 & 6) directly on Mid-Beach sand with beach service, pools, and walkable cafes.",
                "tradeoffs": "Book as 2 separate Agoda listings (both show 'Our last room!'), non-refundable pay-now rate, final taxes/fees calculated at checkout."
            },
            "photos": new_photos.get("alexander", [])
        },
        {
            "id": "greekgod",
            "name": "Greek God Mansion — Baby-Safe Fenced Yard & Walk to FLL Beach",
            "short": "Greek God House 4BR (No Pool)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Fort Lauderdale", "area": "Fort Lauderdale Beach",
            "type": "house", "typeLabel": "House",
            "lat": 26.1188, "lng": -80.1088,
            "pin": "Barrier island Fort Lauderdale Beach (east of Intracoastal, ~5 min walk)",
            "pinApprox": True, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "Airbnb Free Dec 25 ($11.7k) | Whimstay $9,905 (Work-in-Progress Catch!)",
            "liveNote": "LIVE DEC 13 ARBITRAGE & CAVEAT DISCOVERY: Listed on Whimstay & Marriott H&V as 'Casa Olympus' (3,400 sqft, 4BR/5BA). Whimstay = $9,905 ALL-IN (6nt) / $10,505 (7nt) (24h cancel — saves ~$1,750 vs Airbnb ~$11,654!), while Airbnb keeps $0 due today + Free Cancel Dec 25. NEW CAVEAT: Full Whimstay/Marriott H&V listing explicitly warns the house is 'still a work in progress' with limited/themed decor & strict host rules (mandatory towel wash load, 3-hr damage report window, $150/hr late checkout).",
            "sdVibe": 7.0, "wfh": 7.5, "baby": 9.0,
            "flags": ["One Roof", "Baby-Safe Yard (No Pool!)", "Airbnb Free Cancel Dec 25", "Whimstay $9,905", "'Work in Progress' Catch"],
            "visualSummary": "Underrated baby-safe one-roof option: fenced grassy yard with covered hot tub (ZERO unfenced swimming pool drowning worry!), step-free living room, 4.5–5 baths, 61 Airbnb reviews (4.67★), $0 due today + Free cancel Dec 25 on Airbnb (or $9,905 all-in on Whimstay) — BUT full Whimstay/Marriott listing warns it is 'still a work in progress' with strict host rules.",
            "quotes": [{
                "key": "main", "label": "Whimstay $9,905 (24h) | Airbnb ~$11,654 ($0 Down · Free Dec 25)", "total": 11654, "cmp": 11654, "cmpEst": True,
                "basis": "Airbnb est. all-in ($9,905 Whimstay 6nt | $10,505 Whimstay 7nt)", "bedrooms": 4, "units": 1, "sqft": 3400,
                "cancel": {"kind": "date", "label": "Airbnb Free Dec 25 ($0 down) | Whimstay 24h", "date": "2026-12-25"},
                "src": "Airbnb & Whimstay live Dec 13",
                "url": "https://www.airbnb.com/rooms/1261895367842829565?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1",
                "note": "Airbnb: $10,313 pre-tax (~$11,654 w/ tax, $0 today, Free Cancel Dec 25). Whimstay ('Casa Olympus'): $9,905 all-in 6nt / $10,505 all-in 7nt (24h cancel). Marriott H&V: $14,881 + $1k deposit.",
                "nightly": 1942, "perBedNight": 486, "perSqft": 3.43
            }],
            "baths": 4.5, "sleeps": 16, "beds": ["King", "2 Queens", "Queen", "Queen + LR sofa bed"], "bedCount": 6,
            "sqftStatus": "not published",
            "together": {"units": 1, "label": "One home (all under one roof)"},
            "living": "Step-free living room, fenced grassy yard, covered hot tub & outdoor kitchen", "kitchen": "full", "pool": "none", "hotTub": True, "laundry": True,
            "parking": "Free driveway parking", "crib": "Verify with host",
            "beach": {"cat": "walk", "catLabel": "Walk (~5 min)", "catDesc": "Barrier island walk to FLL Beach", "mins": 5, "walkEquiv": 5, "routedM": 420, "edgeM": 300, "crossing": "Barrier island street + A1A crosswalk", "route": [[-80.1088, 26.1188], [-80.1048, 26.1188]]},
            "food": {"n5": 12, "n10": 42, "cafes10": 4, "cafe": {"n": "BeachPlace / Las Olas Beach cafes", "m": 480}, "grocery": {"n": "CVS / Publix", "m": 2500}, "walkScore": 65, "walkScoreDesc": "Walkable to Las Olas Beach & BeachPlace dining"},
            "rating": {"score": 4.67, "scale": 5, "count": 61, "src": "Airbnb"},
            "verdict": "ZERO-RISK BACKUP HOUSE HOLD RIGHT NOW: $0 due today, free cancel until Dec 25, 4BR/4.5BA under one roof, baby-safe fenced yard with NO pool hazard, 5 min to beach & cafes!",
            "links": [
                {"label": "Hold on Airbnb ($0 Today · Free Dec 25)", "url": "https://www.airbnb.com/rooms/1261895367842829565?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1"},
                {"label": "Whimstay Casa Olympus ($9,905 All-In!)", "url": "https://www.whimstay.com/detail/casa-olympus-in-fort-lauderdale-just-a-short-walk-to-the-beach/0071a57cb6138bf6dbf61095943f232c?check_in=2026-12-26&check_out=2027-01-01&adultsCount=9&allInPriceToggle=true"}
            ],
            "sections": {
                "fit": "The only proven (61 reviews) barrier-island one-roof house with 4.5 baths, a baby-safe fenced grassy yard (no open pool), 5-min walk to Fort Lauderdale Beach & cafes, AND $0 due today with free cancellation before Dec 25.",
                "tradeoffs": "4 bedrooms (9th adult uses sofa bed or shares 2-queen room); no swimming pool (hot tub only); ~5-min walk across A1A rather than direct on-sand."
            },
            "photos": new_photos.get("greekgod", [])
        },
        {
            "id": "mangokey",
            "name": "Mango Key — Harbor Beach 5BR / 4.5BA Pool House (7 nts Dec 26–Jan 2)",
            "short": "Mango Key 5BR/4.5BA (7nt)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Fort Lauderdale", "area": "Harbor Beach / Seabreeze Blvd",
            "type": "house", "typeLabel": "House",
            "lat": 26.1098, "lng": -80.1091,
            "pin": "Harbor Beach barrier island (east of Intracoastal, no bridge)",
            "pinApprox": True, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "NEW GEM · $16,669 All-In Direct (7 nts)",
            "liveNote": "Sibling house to Marlin Key with 4.5 bathrooms (vs 3 at Marlin Key)! Latitude Key Direct = $16,669 ALL-IN for 7 nights (Dec 26–Jan 2), beating Airbnb (~$17,486) & Vrbo (~$17,536) by ~$820–$867!",
            "sdVibe": 7.5, "wfh": 8.5, "baby": 5.5,
            "flags": ["One Roof", "5BR / 4.5BA", "Direct Arbitrage (-$867)", "7 Nights Dec 26–Jan 2", "Unfenced Pool"],
            "visualSummary": "2-story bright coastal sister home to Marlin Key with an extra 1.5 bathrooms (4.5 baths total!), heated pool + hot tub, open living/kitchen, east of the Intracoastal (~10-min walk to FLL Beach & dining).",
            "quotes": [{
                "key": "main", "label": "Latitude Key Direct (7 nts Dec 26–Jan 2)", "total": 16669, "cmp": 16669, "cmpEst": False,
                "basis": "all-in (7 nights)", "bedrooms": 5, "units": 1, "sqft": 3100,
                "cancel": {"kind": "none", "label": "Non-refundable (<60 days)"},
                "src": "Latitude Key Direct live Dec 12",
                "url": "https://latitudekey.com/rentals/MangoKey/?checkin=2026-12-26&checkout=2027-01-02&guests=10",
                "note": "$14,324 rent + $495 cleaning + $1,851 taxes = $16,669 all-in (saves ~$817–$867 vs Airbnb/Vrbo).",
                "nightly": 2381, "perBedNight": 476, "perSqft": 5.38
            }],
            "baths": 4.5, "sleeps": 14, "beds": ["5 bedrooms (up to 10 adults + 4 young kids)"], "bedCount": 6,
            "sqftStatus": "estimated (~3,100 sq ft)",
            "together": {"units": 1, "label": "One home (all under one roof)"},
            "living": "2-story open floor plan, heated pool & hot tub", "kitchen": "full", "pool": "private", "hotTub": True, "laundry": True,
            "parking": "Free driveway parking", "crib": "Confirm with Latitude Key",
            "beach": {"cat": "walk", "catLabel": "Walk (~10 min)", "catDesc": "East of Intracoastal, no bridge", "mins": 10, "walkEquiv": 10, "routedM": 750, "edgeM": 480, "crossing": "Barrier island streets + A1A beach access (no bridge)", "route": [[-80.1091, 26.1098], [-80.1055, 26.1108]]},
            "food": {"n5": 4, "n10": 18, "cafes10": 2, "cafe": {"n": "Starbucks / BeachPlace cafes", "m": 750}, "grocery": {"n": "Publix (17th St)", "m": 1900}, "walkScore": 52, "walkScoreDesc": "Walkable to waterfront dining & ~10m to BeachPlace"},
            "rating": {"score": 4.9, "scale": 5, "count": 20, "src": "Latitude Key"},
            "verdict": "Great upgrade over Marlin Key if you want 4.5 bathrooms for 9 adults at $16,669 all-in for 7 full nights direct.",
            "links": [
                {"label": "Book Direct on Latitude Key ($16,669 All-In)", "url": "https://latitudekey.com/rentals/MangoKey/?checkin=2026-12-26&checkout=2027-01-02&guests=10"}
            ],
            "sections": {
                "fit": "5BR/4.5BA single-family barrier-island pool home for $16,669 all-in for 7 full nights (Dec 26–Jan 2).",
                "tradeoffs": "~10-min walk to beach & cafes; 2-story stairs + unfenced pool; non-refundable within 60 days."
            },
            "photos": new_photos.get("mangokey", [])
        },
        {
            "id": "surfside5br",
            "name": "Surfside Waterfront Paradise — 5BR / 4.5BA Cove House",
            "short": "Surfside 5BR Cove House",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Sunny Isles and Surfside", "area": "Surfside (barrier island)",
            "type": "house", "typeLabel": "House",
            "lat": 25.8812, "lng": -80.1258,
            "pin": "Surfside barrier island (walkable to Harding Ave cafes & beach)",
            "pinApprox": True, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "NEW GEM · Open 6 & 7 Nts ($12.5k–$14.5k)",
            "liveNote": "Rare 5BR/4.5BA Surfside barrier-island house walkable to Harding Ave cafes/bakeries & beach ($12,500 pre-tax 6 nts / $14,500 7 nts, open all 5 flex windows). CRITICAL BABY WARNING: unfenced pool/hot tub + open bayfront seawall!",
            "sdVibe": 7.0, "wfh": 8.0, "baby": 2.5,
            "flags": ["One Roof", "Surfside Harding Ave Cafes", "CRITICAL: Unfenced Pool + Seawall!", "0 Reviews on Listing"],
            "visualSummary": "Bright 5BR/4.5BA cove-front Surfside home in an ultra-walkable village near Harding Ave bakeries & cafes, open for 6 or 7 nights — HOWEVER explicitly flags 'pool/hot tub without a gate or lock' PLUS an open bayfront seawall/dock (major 1-year-old supervision risk) and 0 reviews on this listing (host has 110 reviews across portfolio).",
            "quotes": [{
                "key": "main", "label": "Airbnb (Dec 26–Jan 1 est. w/ tax)", "total": 14125, "cmp": 14125, "cmpEst": True,
                "basis": "est. all-in ($12,500 pre-tax 6nt | $14,500 7nt)", "bedrooms": 5, "units": 1, "sqft": None,
                "cancel": {"kind": "24h", "label": "24h only (partial Dec 19)", "partial": "2026-12-19"},
                "src": "Airbnb live Dec 12",
                "url": "https://www.airbnb.com/rooms/1804821679941103283?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1",
                "note": "6 nts Dec 26–Jan 1 = $12,500 pre-tax (~$14,125 w/ tax); 7 nts = $14,500 pre-tax (~$16,385 w/ tax).",
                "nightly": 2354, "perBedNight": 471, "perSqft": None
            }],
            "baths": 4.5, "sleeps": 10, "beds": ["5 bedrooms / 6 beds / 4.5 baths"], "bedCount": 6,
            "sqftStatus": "not published",
            "together": {"units": 1, "label": "One home (all under one roof)"},
            "living": "Open waterfront living/dining + bayfront pool deck", "kitchen": "full", "pool": "private", "hotTub": True, "laundry": True,
            "parking": "Free driveway parking", "crib": "Verify with host",
            "beach": {"cat": "walk", "catLabel": "Walk (~7 min)", "catDesc": "Walk across Surfside village to sand", "mins": 7, "walkEquiv": 7, "routedM": 550, "edgeM": 420, "crossing": "Surfside streets + Collins Ave", "route": [[-80.1258, 25.8812], [-80.1215, 25.8812]]},
            "food": {"n5": 16, "n10": 45, "cafes10": 6, "cafe": {"n": "Harding Ave cafes & bakeries", "m": 320}, "grocery": {"n": "Publix Surfside (9400 Harding)", "m": 550}, "walkScore": 79, "walkScoreDesc": "Very Walkable (Harding Ave village dining, cafes, Publix & tot lot)"},
            "rating": {"score": None, "scale": 5, "count": 0, "src": "New listing (host 11 yrs / 110 reviews)"},
            "verdict": "Great Surfside village walkability & 5BR/4.5BA layout, but the unfenced pool + open seawall make it tough with a newly walking 1-year-old.",
            "links": [
                {"label": "Open on Airbnb", "url": "https://www.airbnb.com/rooms/1804821679941103283?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1"}
            ],
            "sections": {
                "fit": "Rare barrier-island 5BR/4.5BA single house in Surfside steps from Harding Ave cafes, Publix, and Surfside beach.",
                "tradeoffs": "Major 1yo water safety hazard (unfenced pool + open seawall); 0 reviews on this listing; 24h free cancel only."
            },
            "photos": new_photos.get("surfside5br", [])
        },
        {
            "id": "sole_pair",
            "name": "Solé Miami — 2× 2BR City View Suites (ON SAND · Synxis Direct!)",
            "short": "Solé 2BR x 2 (ON SAND)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Sunny Isles and Surfside", "area": "Sunny Isles Beach (17315 Collins Ave)",
            "type": "condo", "typeLabel": "2 beachfront 2BR suites",
            "lat": 25.936525, "lng": -80.120964,
            "pin": "Exact beachfront tower (17315 Collins Ave — directly ON THE SAND)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "SYNXIS DIRECT VERIFIED · 4BR Total · Free Cancel Dec 23 Opt!",
            "liveNote": "UPGRADED DEC 13 VIA DIRECT SYNXIS: Instead of Agoda's 2-BR interconnecting suites, Solé Direct Synxis has 2× Two Bedroom City View Suites (2 Kings + sleeper + kitchen each = 4 CLOSED KING BEDROOMS, ~1,816–2,010 sqft!) at ~$14,069 ALL-IN (Pay Now, non-ref) OR ~$17,162 ALL-IN (CHEERS Direct w/ 2 cocktails/day & FREE CANCEL 72H PRIOR = DEC 23, 1-nt deposit)!",
            "sdVibe": 6.5, "wfh": 6.5, "baby": 7.5,
            "flags": ["ON THE SAND", "4 Closed King BRs (Synxis!)", "Full Kitchens", "Free Cancel Dec 23 Opt", "54 Food Spots"],
            "visualSummary": "Boutique on-the-sand Sunny Isles resort directly on the beach with on-site BALEENkitchen and 54 walkable Collins Ave dining/cafe spots (Rose Cafe, Wolsen Caffe, St Tropez French Bakery). Synxis direct unlocks 2× Two Bedroom City View Suites (4 closed King bedrooms total!) at ~$14,069 Pay Now or ~$17,162 Free Cancel Dec 23.",
            "quotes": [{
                "key": "main", "label": "Synxis Direct 2× 2BR (~$14,069 NR | ~$17,162 Free Dec 23)", "total": 14069, "cmp": 14069, "cmpEst": True,
                "basis": "all-in incl. $48/nt resort fee & tax (Free Dec 23 = ~$17,162)", "bedrooms": 4, "units": 2, "sqft": 1910,
                "cancel": {"kind": "date", "label": "CHEERS Direct: Free 72h prior (Dec 23)", "date": "2026-12-23"},
                "src": "Solé Direct Synxis live Dec 13",
                "url": "https://be.synxis.com/?chain=11910&hotel=76620&arrive=2026-12-26&depart=2027-01-01&adult=4&rooms=1",
                "note": "Synxis Direct 2× 2BR City View Suite (4a + 5a, incl. $48/nt resort fee & 13% tax): Pay Now ~$14,069 all-in (non-ref) | Suite Solé Escape ~$16,133 (14-day cutoff passed) | CHEERS Direct ~$17,162 (Free Cancel 72h prior = Dec 23, 1-nt deposit).",
                "nightly": 2345, "perBedNight": 586, "perSqft": 7.37
            }],
            "baths": 4, "sleeps": 12, "beds": ["2× Two Bedroom City View Suites: 2 King beds + full sleeper sofa + kitchen each (4 King BRs total!)"], "bedCount": 6,
            "sqftStatus": "Synxis official spec (908–1,005 sq ft x 2)",
            "together": {"units": 2, "label": "2 beachfront 2BR suites in one on-sand tower"},
            "living": "2 living rooms with kitchens", "kitchen": "full", "pool": "shared", "hotTub": False, "laundry": False,
            "parking": "Valet $45/nt + tax", "crib": "Verify with resort",
            "beach": {"cat": "sand", "catLabel": "On the sand", "catDesc": "No road to cross", "mins": 1, "walkEquiv": 1, "routedM": 45, "edgeM": 15, "crossing": "No road to cross — direct onto Sunny Isles beach", "route": [[-80.120964, 25.936525], [-80.1203, 25.936525]]},
            "food": {"n5": 12, "n10": 54, "cafes10": 5, "cafe": {"n": "Wolsen Caffe & St Tropez French Bakery", "m": 240}, "grocery": {"n": "Sunny Isles markets", "m": 450}, "walkScore": 78, "walkScoreDesc": "Very Walkable (BALEENkitchen, Rose Cafe, Wolsen Caffe, St Tropez Bakery)"},
            "rating": {"score": 8.6, "scale": 10, "count": 2194, "src": "Hotels.com/Agoda"},
            "verdict": "Direct Synxis unlocked TRUE 4 closed King bedrooms directly on Sunny Isles sand (~$14,069 Pay Now or ~$17,162 Free Cancel Dec 23) with 54 walkable food spots — great backup to Seacoast & Lyfe 4111!",
            "links": [
                {"label": "Book Direct Synxis 2× 2BR (Free Dec 23 Opt)", "url": "https://be.synxis.com/?chain=11910&hotel=76620&arrive=2026-12-26&depart=2027-01-01&adult=4&rooms=1"},
                {"label": "Agoda Backup", "url": "https://www.agoda.com/sole-miami-a-noble-house-resort/hotel/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=2&adults=8&children=1&childAges=1&finalPriceView=2"}
            ],
            "sections": {
                "fit": "Two 2BR City View Suites (4 closed King bedrooms total!) directly on Sunny Isles sand with 54 walkable cafes/restaurants and a 72-hour free-cancellation direct rate ($17,162).",
                "tradeoffs": "City view (2BR Oceanfront sold out); no in-unit washer/dryer; Seacoast ($9,200 Free Dec 22) and Lyfe 4111 ($11,588 Free Dec 21 / $10,060 Direct) cost $2.5k–$5k less."
            },
            "photos": new_photos.get("sole_pair", [])
        },
        {
            "id": "roami250",
            "name": "Roami at 250 Collins — 3BR + 2BR = 5BR/4BA (South of Fifth)",
            "short": "Roami 250 Collins 5BR (SoFi)",
            "tier": "new_gem", "tierLabel": "New Local Gem",
            "region": "Miami Beach", "area": "South of Fifth (250 Collins Ave)",
            "type": "condo", "typeLabel": "2 modern condo suites",
            "lat": 25.7731, "lng": -80.1330,
            "pin": "Exact building (250 Collins Ave — calm South of Fifth, 4-min flat walk to South Pointe sand)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "NEW LOCAL GEM · 5BR/4BA · ~$10,126 Est. ($0 Resort Fee!)",
            "liveNote": "DISCOVERED VIA VACASA/CASAGO (Official Marriott H&V Partner): Same building! 3BR/2BA (King + 2 Queens + Sofa, Max 8) + 2BR/2BA (2 Queens + Sofa, Max 6) = 5 CLOSED BEDROOMS / 4 BATHS, Pack-N-Play included, rooftop pool, full kitchens, W/D, $0 RESORT FEE! Open ALL 4 windows: $8,882.80 pre-tax (~$10,126 est. w/ 14% tax, 6nt Dec 26–Jan 1) | $10,407 pre-tax (7nt Dec 26–Jan 2). CATCH: 24-hour cancellation only!",
            "sdVibe": 7.5, "wfh": 8.0, "baby": 8.0,
            "flags": ["5BR / 4BA (2 Units)", "South of Fifth Cafes!", "4-Min Flat Walk to Sand", "Pack-N-Play Incl.", "$0 Resort Fee!", "24h Cancel Only"],
            "visualSummary": "Rare 5BR/4BA twin-condo combo in Miami Beach's calmest, most family-friendly neighborhood (South of Fifth — away from Ocean Drive NYE chaos, 4-min flat walk to South Pointe Beach & South Pointe Park playground, surrounded by top cafes & bakeries), with rooftop pool, Pack-N-Play, full kitchens, W/D, and $0 resort fee for ~$10.1k est. all-in!",
            "quotes": [{
                "key": "main", "label": "Vacasa / Casago 3BR + 2BR (est. w/ tax)", "total": 10126, "cmp": 10126, "cmpEst": True,
                "basis": "est. all-in ($8,883 pre-tax 6nt | $10,407 7nt · $0 resort fee)", "bedrooms": 5, "units": 2, "sqft": None,
                "cancel": {"kind": "24h", "label": "24-hour cancel only (Vacasa)", "partial": None},
                "src": "Vacasa / Casago live Dec 13",
                "url": "https://www.vacasa.com/unit/1043106?arrival=12/26/2026&departure=01/01/2027&adults=5",
                "note": "3BR (#1043106 $4,835.90) + 2BR (#1043055 $4,046.90) = $8,882.80 pre-tax (~$10,126 est. w/ 14% tax, 6nt) | 7nt Dec 26–Jan 2 = $10,407 pre-tax (~$11,864 est.) | Dec 25–31 = $8,287 pre-tax. $0 resort fee!",
                "nightly": 1688, "perBedNight": 338, "perSqft": None
            }],
            "baths": 4, "sleeps": 14, "beds": ["3BR/2BA: 1 King + 2 Queens + Sofa (Max 8)", "2BR/2BA: 2 Queens + Sofa (Max 6) — 5BR/4BA total!"], "bedCount": 7,
            "sqftStatus": "not published",
            "together": {"units": 2, "label": "2 units (3BR + 2BR) in one boutique building"},
            "living": "2 bright modern living rooms, full kitchens, W/D & rooftop pool", "kitchen": "full", "pool": "shared", "hotTub": False, "laundry": True,
            "parking": "Paid nearby garage", "crib": "Pack-N-Play included!",
            "beach": {"cat": "walk", "catLabel": "Walk (4 min flat)", "catDesc": "0.2 mi flat walk, no drawbridge", "mins": 4, "walkEquiv": 4, "routedM": 320, "edgeM": 280, "crossing": "Quiet South of Fifth streets (no highway/bridge)", "route": [[-80.1330, 25.7731], [-80.1302, 25.7720]]},
            "food": {"n5": 35, "n10": 95, "cafes10": 14, "cafe": {"n": "Pura Vida, Joe's Take Away & SoFi Cafes", "m": 150}, "grocery": {"n": "Publix South Pointe (1045 5th St)", "m": 550}, "walkScore": 94, "walkScoreDesc": "Walker's Paradise (South of Fifth cafes, bakeries, Joe's, Pura Vida, South Pointe Park)"},
            "rating": {"score": 8.6, "scale": 10, "count": 320, "src": "Vacasa / Google (Roami 250 Collins)"},
            "verdict": "UNBEATABLE 5BR/4BA WALKABLE-CAFE VALUE: ~$10,126 est. all-in ($0 resort fee!) in calm South of Fifth, 4-min flat walk to South Pointe sand & playground, Pack-N-Play included — only catch is 24-hour cancel only.",
            "links": [
                {"label": "Vacasa 3BR Unit #1043106 ($4,836 pre-tax)", "url": "https://www.vacasa.com/unit/1043106?arrival=12/26/2026&departure=01/01/2027&adults=5"},
                {"label": "Vacasa 2BR Unit #1043055 ($4,047 pre-tax)", "url": "https://www.vacasa.com/unit/1043055?arrival=12/26/2026&departure=01/01/2027&adults=5"}
            ],
            "sections": {
                "fit": "5 closed bedrooms and 4 full baths across 2 modern apartments in the exact same South of Fifth building, with Pack-N-Play, rooftop pool, full kitchens, in-unit laundry, $0 resort fee, and arguably the best cafe/bakery/playground walkability (Walk Score 94) on the entire list.",
                "tradeoffs": "24-hour cancellation only (non-refundable after 24h); 4-min walk to sand rather than direct beachfront tower; paid parking if renting cars."
            },
            "photos": new_photos.get("roami250", [])
        },
        {
            "id": "vrbo1939329",
            "name": "Galt Ocean Mile 5BR Beach House (Vrbo #1939329 — Verify Red Flags!)",
            "short": "Galt Mile 5BR House ($6.8k Vrbo)",
            "tier": "new_gem", "tierLabel": "New Local Gem",
            "region": "Fort Lauderdale", "area": "Galt Ocean Mile / NE 30th St (Barrier Island)",
            "type": "house", "typeLabel": "House",
            "lat": 26.16508, "lng": -80.10203,
            "pin": "Barrier island east of Intracoastal (2nd row off sand, 2-min walk to beach)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "VRBO GEM · $6,781 All-In (0 Reviews · Pool Ambiguity!)",
            "liveNote": "CHEAPEST BARRIER-ISLAND 5BR HOUSE FOUND ($6,781.40 ALL-IN 6nt / $7,850.80 7nt on Vrbo!), 2-min walk (<100 yds) to sand & 6–9 min to cafes (Sushi Thai, Grateful Palate, Cafe Martorano). MUST VERIFY 3 RED FLAGS BEFORE BOOKING: (1) 0 reviews on Vrbo; (2) 2019 MLS watermarked photos; (3) NO pool listed in amenities yet Aerial Photo 1 points to a house with a backyard pool — confirm current condition & pool fence w/ host Doug Waldbueser! Non-refundable.",
            "sdVibe": 7.0, "wfh": 7.0, "baby": 4.5,
            "flags": ["One Roof", "$6,781 All-In (5BR!)", "2-Min Walk to Sand", "0 Reviews on Vrbo!", "2019 MLS Photos", "Pool Ambiguity · Non-Ref"],
            "visualSummary": "Shockingly cheap 5BR/3BA barrier-island house 2nd row off Fort Lauderdale Beach ($6,781 all-in 6nt / $7,851 7nt, 3 King masters + 2 double bunk-bed rooms, beach gear stocked), BUT carries serious due-diligence flags: 0 reviews, 2019 Coldwell Banker/Xome MLS photo watermarks, an aerial photo showing an unlisted backyard pool, upstairs stairs, no crib listed, and strictly non-refundable.",
            "quotes": [{
                "key": "main", "label": "Vrbo Exact Checkout ($6,781 6nt | $7,851 7nt)", "total": 6781.40, "cmp": 6781.40, "cmpEst": False,
                "basis": "exact all-in incl. taxes & Vrbo fees", "bedrooms": 5, "units": 1, "sqft": None,
                "cancel": {"kind": "none", "label": "Non-refundable (Vrbo)"},
                "src": "Vrbo live Dec 13",
                "url": "https://www.vrbo.com/1939329?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1",
                "note": "6nt Dec 26–Jan 1: $6,056 pre-tax + $725.40 tax = $6,781.40 all-in. 7nt Dec 26–Jan 2: $7,011 pre-tax + $839.80 tax = $7,850.80 all-in. Non-refundable + up to $300 damage hold.",
                "nightly": 1130, "perBedNight": 226, "perSqft": None
            }],
            "baths": 3, "sleeps": 14, "beds": ["3 King Masters (1 upstairs) + 2 Double Bunk-Bed Bedrooms"], "bedCount": 7,
            "sqftStatus": "not published",
            "together": {"units": 1, "label": "One barrier-island house (all under one roof)"},
            "living": "Living room, dining area, stocked kitchen for 14 + grill & beach gear", "kitchen": "full", "pool": "unknown", "hotTub": False, "laundry": True,
            "parking": "Onsite driveway parking", "crib": "None listed (bring Pack 'n Play)",
            "beach": {"cat": "walk", "catLabel": "Walk (2 min)", "catDesc": "<100 yds via public beach path", "mins": 2, "walkEquiv": 2, "routedM": 120, "edgeM": 90, "crossing": "A1A / beach access path (no drawbridge)", "route": [[-80.10203, 26.16508], [-80.1008, 26.16508]]},
            "food": {"n5": 6, "n10": 28, "cafes10": 4, "cafe": {"n": "Galt Ocean Mile cafes & Grateful Palate", "m": 550}, "grocery": {"n": "Winn-Dixie / Publix Galt Ocean", "m": 850}, "walkScore": 72, "walkScoreDesc": "Very Walkable (Sushi Thai 6m, Grateful Palate 7m, Cafe Martorano 7m, Patrizias 7m, Shooters 9m)"},
            "rating": {"score": None, "scale": 5, "count": 0, "src": "Vrbo (0 reviews!)"},
            "verdict": "INSANE PRICE ($6,781 ALL-IN 5BR BARRIER-ISLAND HOUSE!) — DO NOT BOOK BLIND: message host Doug Waldbueser first to confirm live photos, whether the aerial pool exists/is fenced, and why there are 0 reviews before committing non-refundable money.",
            "links": [
                {"label": "Inspect on Vrbo ($6,781 6nt / $7,851 7nt)", "url": "https://www.vrbo.com/1939329?chkin=2026-12-26&chkout=2027-01-01&adults=9&children=1_1"}
            ],
            "sections": {
                "fit": "Unbelievably cheap 5BR/3BA one-roof barrier-island house 2 minutes from Fort Lauderdale Beach and 6–9 minutes on foot from Galt Ocean Mile restaurants — $20k less than 6BR Broadwalk.",
                "tradeoffs": "3 major verification flags: 0 reviews on Vrbo, 2019 MLS watermarked photos, and aerial photo shows a backyard pool even though no pool is listed in amenities — plus stairs, no crib, and strictly non-refundable."
            },
            "photos": new_photos.get("vrbo1939329", [])
        },
        {
            "id": "saltaire",
            "name": "SaltAire Key — 6BR/5BA Waterfront Compound (Whimstay 7nt · Free Dec 19!)",
            "short": "SaltAire Key 6BR (Whimstay 7nt)",
            "tier": "new_gem", "tierLabel": "New Local Gem",
            "region": "Fort Lauderdale", "area": "Coral Ridge Waterfront (Mainland)",
            "type": "house", "typeLabel": "Waterfront compound",
            "lat": 26.1535, "lng": -80.1145,
            "pin": "Coral Ridge Intracoastal canal waterfront (mainland — short drive to beach)",
            "pinApprox": True, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "WHIMSTAY GEM · $16,554 All-In (7nt) · Free Cancel Dec 19!",
            "liveNote": "DISCOVERED ON WHIMSTAY (Dec 13): 6BR/5BA across 4 separated suites (12,500 sq ft compound, up to 12 adults), 7-night minimum (Dec 26–Jan 2): $16,554 ALL-IN (saves $3,938 vs Airbnb $20,492!) WITH FREE CANCELLATION UNTIL DEC 19! Trade-offs: Coral Ridge mainland (drive/Uber to beach & cafes) + unfenced pool & open canal dock hazard for a 1-year-old.",
            "sdVibe": 6.5, "wfh": 9.0, "baby": 3.5,
            "flags": ["6BR / 5BA (4 Suites)", "Whimstay -$3,938", "Free Cancel Dec 19", "7 Nights Dec 26–Jan 2", "Mainland (Drive to Beach)", "Unfenced Pool + Dock"],
            "visualSummary": "Sprawling 6BR/5BA waterfront resort compound (4 separated suites with eat-in kitchens, heated pool, cabanas, private dock, kayaks, beach gear) at $16,554 all-in for 7 nights with Free Cancel until Dec 19 — super strong for WFH & multi-family nap separation, but mainland location (requires driving to beach/cafes) and double water hazard (unfenced pool + canal dock).",
            "quotes": [{
                "key": "main", "label": "Whimstay 7 nts (Free Cancel Dec 19!)", "total": 16554, "cmp": 16554, "cmpEst": False,
                "basis": "all-in (7 nights incl. taxes & fees)", "bedrooms": 6, "units": 1, "sqft": None,
                "cancel": {"kind": "date", "label": "Free cancel by Dec 19 (Whimstay)", "date": "2026-12-19"},
                "src": "Whimstay live Dec 13 (saves $3,938 vs Airbnb)",
                "url": "https://www.whimstay.com/detail/waterfront-heated-pool-dock-access-your-own-resort-saltaire-key-resldences/2b93c800816347e4d5d66d37400f38a9?check_in=2026-12-26&check_out=2027-01-02&adultsCount=9&allInPriceToggle=true",
                "note": "7-night holiday minimum (Dec 26–Jan 2). $16,554 all-in on Whimstay vs $20,492 on Airbnb (-$3,938). Verbatim cancel: 'Cancel by Dec 19 for a refund.'",
                "nightly": 2365, "perBedNight": 394, "perSqft": None
            }],
            "baths": 5, "sleeps": 21, "beds": ["6BR / 5BA across 4 separated private suites (sleeps 12+ adults)"], "bedCount": 8,
            "sqftStatus": "12,500 sq ft lot / 4 suites",
            "together": {"units": 1, "label": "One private compound (4 separated suites)"},
            "living": "4 suite living/eat-in kitchens + heated pool, cabanas & waterfront dock", "kitchen": "full", "pool": "private", "hotTub": False, "laundry": True,
            "parking": "Driveway fits 10 cars", "crib": "Verify with host",
            "beach": {"cat": "drive", "catLabel": "Drive (~6 min)", "catDesc": "Mainland Coral Ridge — short drive over bridge", "mins": 18, "walkEquiv": 18, "routedM": 2100, "edgeM": 1600, "crossing": "Intracoastal bridge (drive/Uber recommended)", "route": [[-80.1145, 26.1535], [-80.1015, 26.1535]]},
            "food": {"n5": 2, "n10": 8, "cafes10": 1, "cafe": {"n": "Coral Ridge cafes (short drive)", "m": 950}, "grocery": {"n": "Publix Coral Ridge", "m": 1200}, "walkScore": 45, "walkScoreDesc": "Car-dependent for beach & cafes (short 5-min drive)"},
            "rating": {"score": 4.9, "scale": 5, "count": 25, "src": "Whimstay / Airbnb"},
            "verdict": "Great refundable backup compound ($16,554 all-in for 7 nts, Free Cancel Dec 19, 6BR/5BA), though mainland Coral Ridge misses your beach-walkout & walkable-cafe priorities and has an unfenced pool + canal dock.",
            "links": [
                {"label": "Hold on Whimstay ($16,554 · Free Dec 19)", "url": "https://www.whimstay.com/detail/waterfront-heated-pool-dock-access-your-own-resort-saltaire-key-resldences/2b93c800816347e4d5d66d37400f38a9?check_in=2026-12-26&check_out=2027-01-02&adultsCount=9&allInPriceToggle=true"}
            ],
            "sections": {
                "fit": "6 bedrooms, 5 baths across 4 private suites on one compound with heated pool, private dock, kayaks, and Free Cancellation until Dec 19 on Whimstay ($3,938 below Airbnb).",
                "tradeoffs": "Mainland Coral Ridge (must drive/Uber to beach & cafes — fails walkout priority) and unfenced pool + open waterfront dock hazard for a 1-year-old."
            },
            "photos": new_photos.get("saltaire", [])
        },
        {
            "id": "roami_sunny",
            "name": "Roami at Sunny Isles — 3BR + 2BR = 5BR/4BA ($7.4k Est.)",
            "short": "Roami Sunny Isles 5BR",
            "tier": "new_gem", "tierLabel": "New Local Gem",
            "region": "Sunny Isles and Surfside", "area": "Sunny Isles Beach (Collins Ave)",
            "type": "condo", "typeLabel": "2 modern condo suites",
            "lat": 25.9419, "lng": -80.1229,
            "pin": "Exact building (Sunny Isles Beach — 4-min walk to beach & Heritage Park playground)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "NEW LOCAL GEM · 5BR/4BA · ~$7,399 Est. ($0 Resort Fee)",
            "liveNote": "DISCOVERED VIA VACASA/CASAGO (Marriott H&V Partner): 3BR/2BA (#1043254 $3,658) + 2BR/2BA (#1043233 $2,890) in same Sunny Isles building = 5BR/4BA (Max 14), rooftop ocean-view pool, full kitchens, W/D, $0 resort fee! Dec 26–Jan 1 (6 nts) = $6,548 pre-tax (~$7,399 est. w/ 13% tax); also open Dec 25–31 ($6,253 pre-tax); NOT open Jan 1–2. 24-hour cancel only.",
            "sdVibe": 6.5, "wfh": 7.5, "baby": 7.5,
            "flags": ["5BR / 4BA (2 Units)", "~$7,399 Est. All-In!", "$0 Resort Fee", "Rooftop Pool", "Heritage Park 0.3 mi", "24h Cancel Only"],
            "visualSummary": "Ultra-budget modern 5BR/4BA twin-condo option in Sunny Isles (~$7,399 est. all-in, $0 resort fee) with rooftop ocean-view pool, full kitchens, in-unit laundry, 0.2 mi walk to Sunny Isles Beach & 0.3 mi to Heritage Park playground — catch: crosses Collins Ave, 24h cancel only, and 6-nt max (not open Jan 1–2).",
            "quotes": [{
                "key": "main", "label": "Vacasa / Casago 3BR + 2BR (est. w/ tax)", "total": 7399, "cmp": 7399, "cmpEst": True,
                "basis": "est. all-in ($6,548 pre-tax · $0 resort fee)", "bedrooms": 5, "units": 2, "sqft": None,
                "cancel": {"kind": "24h", "label": "24-hour cancel only (Vacasa)", "partial": None},
                "src": "Vacasa / Casago live Dec 13",
                "url": "https://www.vacasa.com/unit/1043254?arrival=12/26/2026&departure=01/01/2027&adults=5",
                "note": "3BR (#1043254 $3,658.30) + 2BR (#1043233 $2,889.70) = $6,548 pre-tax (~$7,399 est. w/ 13% tax, Dec 26–Jan 1). Gated garage $25/nt. Not open Jan 1–2.",
                "nightly": 1233, "perBedNight": 247, "perSqft": None
            }],
            "baths": 4, "sleeps": 14, "beds": ["3BR/2BA: 2 Kings + Queen + Sofa (Max 8)", "2BR/2BA: King + Queen + Sofa (Max 6) — 5BR/4BA total!"], "bedCount": 7,
            "sqftStatus": "not published",
            "together": {"units": 2, "label": "2 units (3BR + 2BR) in one Sunny Isles building"},
            "living": "2 modern living rooms, full kitchens, W/D & rooftop pool", "kitchen": "full", "pool": "shared", "hotTub": False, "laundry": True,
            "parking": "Gated garage $25/nt", "crib": "Verify with Vacasa",
            "beach": {"cat": "road", "catLabel": "Walk (4 min · Collins)", "catDesc": "0.2 mi across Collins Ave to sand", "mins": 4, "walkEquiv": 4, "routedM": 320, "edgeM": 260, "crossing": "Collins Ave crosswalk", "route": [[-80.1229, 25.9419], [-80.1205, 25.9419]]},
            "food": {"n5": 14, "n10": 48, "cafes10": 5, "cafe": {"n": "Sunny Isles Collins Ave cafes & bakeries", "m": 220}, "grocery": {"n": "Publix Sunny Isles", "m": 600}, "walkScore": 76, "walkScoreDesc": "Very Walkable (Collins Ave cafes, bakeries, Publix & Heritage Park playground)"},
            "rating": {"score": 8.4, "scale": 10, "count": 180, "src": "Vacasa / Google"},
            "verdict": "Lowest-priced modern 5BR/4BA twin condo near the beach (~$7.4k est., $0 resort fee), though Seacoast ($9,200 Free Dec 22 ON SAND) and Roami 250 Collins (~$10.1k SoFi) offer better beach access or vibe.",
            "links": [
                {"label": "Vacasa 3BR Unit #1043254 ($3,658 pre-tax)", "url": "https://www.vacasa.com/unit/1043254?arrival=12/26/2026&departure=01/01/2027&adults=5"},
                {"label": "Vacasa 2BR Unit #1043233 ($2,890 pre-tax)", "url": "https://www.vacasa.com/unit/1043233?arrival=12/26/2026&departure=01/01/2027&adults=5"}
            ],
            "sections": {
                "fit": "5 closed bedrooms and 4 baths in one Sunny Isles building with rooftop ocean-view pool, full kitchens, W/D, and Heritage Park playground 0.3 mi away for ~$7,399 est. all-in.",
                "tradeoffs": "Crosses Collins Ave to beach; 24-hour cancel only; 3BR booked Jan 1–2 (6 nights Dec 26–Jan 1 or Dec 25–31 only)."
            },
            "photos": new_photos.get("roami_sunny", [])
        },
    ]

    # Add newly verified walkable cafes/bakeries/Publix around Carillon, Seacoast/Alexander & Lyfe 4111
    EXTRA_POIS = [
        [-80.1202, 25.8531, "cafe", "The Corner Store (Carillon Market & Smoothies)"],
        [-80.1206, 25.8539, "restaurant", "Publix Super Market (6876 Collins Ave)"],
        [-80.1210, 25.8518, "cafe", "Cachito Coffee & Bakery"],
        [-80.1213, 25.8552, "cafe", "Buenos Aires Bakery & Cafe"],
        [-80.1211, 25.8524, "cafe", "Moises Bakery"],
        [-80.1214, 25.8280, "cafe", "Bon Bouquet Cafe"],
        [-80.1218, 25.8255, "cafe", "Crema Gourmet Mid-Beach"],
        [-80.1215, 25.8295, "restaurant", "Lola Restaurant & Grill"],
        [-80.1181, 25.9866, "restaurant", "Terrazas at Lyfe Hollywood (On-Site)"],
        [-80.1185, 25.9852, "restaurant", "ETARU Hallandale (Beachfront)"],
        [-80.1190, 25.9875, "cafe", "Patagonia Nahuen Cafe"],
        [-80.1195, 25.9861, "cafe", "Beach Cafe and Market"],
        [-80.1201, 25.9858, "cafe", "Cafe Landwer Hallandale"],
    ]
    food_pois_all = food_pois + EXTRA_POIS

    # Enrich Notes with Live Dec 12–13 Arbitrage Ledger & Bot-Gate Coverage Log
    notes["dec12Arbitrage"] = [
        {"stay": "W Fort Lauderdale (3× Superior 1BR Res)", "best": "Marriott Direct Member Linger Longer: $14,481 ALL-IN ($4,827/rm, $0 down, Free Dec 23 11:59pm, WET Deck incl.!)", "alt": "Expedia/Hotels.com $18,387 (Free Dec 23) | Booking.com ~$19,000 | 2BRs 100% SOLD OUT everywhere", "delta": "Save ~$3,906–$4,519! (No hotel cribs)"},
        {"stay": "Seacoast Suites (2× 2BR ON SAND)", "best": "Expedia / Hotels.com (2 separate 1-unit searches): $9,200 ALL-IN Free Cancel Dec 22 (85% refund after!) | $8,768 NR", "alt": "Agoda $10,352 (Non-Ref) | Direct $10,733", "delta": "Save $1,152 + GAIN Free Cancel Dec 22!"},
        {"stay": "Lyfe Resort 4111 (2× 2BR ON SAND)", "best": "Ocean Miami Direct (3611+3711): $10,060 bank / $10,345 card (6nt) · $10,962 (7nt) | Expedia/Hotels.com: $11,588 Free Cancel Dec 21!", "alt": "Vrbo ~$11,196 (Partial Dec 19) | Agoda ~$13,753 (Free Dec 19)", "delta": "Save $2,165 (Expedia) to $3,693 (Direct)!"},
        {"stay": "Conrad Fort Lauderdale Beach", "best": "Hilton Direct Honors Sale: 2BR+1BR ~$21,653 all-in (Non-Ref for Dec 26!) | Booking.com Free Dec 24: ~$26,878 ($0 down)", "alt": "Expedia 2×2BR $33,679–$34,018 | Hilton Direct 2×2BR ~$27,201", "delta": "Save ~$5,225 Direct (if ready to commit)"},
        {"stay": "Marlin Key 5BR (7 nts Dec 26–Jan 2)", "best": "Whimstay: $13,235 ALL-IN (24h free cancel)", "alt": "Latitude Key Direct $15,440 | Marriott H&V $15,964 | Airbnb ~$16,196", "delta": "Save $2,205 vs Direct / $2,961 vs Airbnb!"},
        {"stay": "The Alexander (2× 2BR ON SAND)", "best": "Vrbo (#1206 + #516): ~$12,994 true all-in ($12,343 + ~$651 resort fee, Non-Ref)", "alt": "Agoda ~$15,500 | Expedia $17,855", "delta": "Save ~$2,500 vs Agoda / $4,860 vs Expedia!"},
        {"stay": "Greek God / Casa Olympus (4BR No Pool)", "best": "Whimstay: $9,905 ALL-IN (6nt) / $10,505 (7nt) [24h] | Airbnb ~$11,654 ($0 down, Free Dec 25)", "alt": "Marriott H&V: $14,881 + $1k deposit", "delta": "Save ~$1,750 Whimstay (note 'work in progress')"},
        {"stay": "6BR Broadwalk House (320 Polk St)", "best": "Airbnb: $23,695 pre-tax (~$26.8k 6nt) / $26,761 (~$30.2k 7nt)", "alt": "Vrbo $28,141 all-in (6nt) / $31,477 (7nt) | KFE Direct $32,045 (7nt)", "delta": "Airbnb beats Vrbo by ~$1.3k & Direct by ~$1.8k"},
        {"stay": "Carillon Miami (2BR+1BR ON SAND)", "best": "Direct Dec 27–Jan 2: $19,528 (I Prefer) / $23,437 (Free Cancel Dec 20)", "alt": "Expedia Dec 26 $26,598 / Dec 27 $27,513 (50% refund only)", "delta": "Save $4k–$8k Direct + Free Dec 20!"},
        {"stay": "Solé Miami (2× 2BR City View ON SAND)", "best": "Synxis Direct: ~$14,069 Pay Now | ~$17,162 CHEERS Direct (Free Cancel Dec 23, 4 closed King BRs!)", "alt": "Agoda 2× 1BR Interconnecting ~$14.5k NR / $19k+ Flex", "delta": "2x more closed bedrooms Direct!"},
        {"stay": "The Palms Mid-Beach (3× City 2-Double)", "best": "Hotels.com: $14,952 ALL-IN (1st-nt penalty before Dec 19 4pm)", "alt": "Expedia $15,859 | Booking/Agoda immediate 1st-nt penalty", "delta": "Save $907 on Hotels.com (no free cancel)"},
        {"stay": "SaltAire Key 6BR Waterfront (7 nts)", "best": "Whimstay: $16,554 ALL-IN (Free Cancel Dec 19!)", "alt": "Airbnb $20,492 (mainland Coral Ridge)", "delta": "Save $3,938 + Free Dec 19"},
        {"stay": "BeachPlace Towers (Construction Note)", "best": "RedWeek Dec 26–Jan 2 (2BR+1BR): $5,124 pre-tax | Airbnb 2×2BR: $10,010", "alt": "Agoda 3×1BR: $14,709", "delta": "Save $4.7k–$9.6k (closed balconies!)"},
        {"stay": "Fontainebleau Miami Beach (ON SAND)", "best": "Synxis Direct 2× Tresor 1BR OV: $22,277 all-in (incl. $2,400 dining credit, Non-Ref)", "alt": "Standard 2BRs sold out (0/17 private multi-BRs open); Sorrento construction", "delta": "Verified live Synxis"},
    ]
    notes["botGateLog"] = [
        "✅ 7 OF 9 LOCAL PLATFORMS VERIFIED LIVE (Dec 12–13, 2026) + ALL REMOTE PLATFORMS: Marriott.com (W FLL + Homes & Villas), Vrbo (all 8+ targets + map sweep), Expedia, Hotels.com, Hilton.com (Conrad FLL), Whimstay, e-domizil.de & hometogo.com, By The Sea Realty + By The Sea Vacation Villas, Fontainebleau & Solé Direct Synxis, Ocean Miami Direct, Vacasa/Casago, Airbnb, Booking.com, Agoda, Google Hotels, RedWeek, Latitude Key Direct, Carillon Direct, LVS Direct, KFE Direct, Seacoast Direct, and 12+ local South FL property managers.",
        "🚨 2 PLATFORMS STILL BLOCKED / UNVERIFIED (Anti-Bot Gates — Never Bypassed; Tracked in GitHub Issue #1): (1) TripAdvisor / FlipKey (tripadvisor.com / flipkey.com) — re-triggered DataDome CAPTCHA HTTP 403 on the very first property click even while signed in; (2) Priceline (priceline.com) — re-triggered PerimeterX HTTP 403 'Press & Hold' immediately on Search click. Do not treat TripAdvisor or Priceline pricing as verified."
    ]

    all_opts = NEW_GEMS + base_opts
    out_dir = PUBLIC / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    payload = {
        "meta": {
            "readDate": "2026-12-13",
            "baselineDate": "2026-12-07",
            "party": "9 adults and 1 infant (1 yo)",
            "dates": "Dec 26, 2026 – Jan 1, 2027 (plus ±1 day & 7-night Dec 25–Jan 3 flex unlocks)",
            "totalOptions": len(all_opts),
            "newGemCount": len(NEW_GEMS),
            "profiledCount": sum(1 for x in all_opts if x.get("profiled")),
            "totalPhotos": sum(len(x.get("photos") or []) for x in all_opts),
            "verifiedLocalCount": 7,
            "totalLocalTargets": 9,
            "blockedPlatforms": [
                {"name": "TripAdvisor / FlipKey", "reason": "DataDome CAPTCHA (HTTP 403) re-triggered on first property click even while signed in"},
                {"name": "Priceline", "reason": "PerimeterX 'Press & Hold' (HTTP 403) re-triggered immediately on search"}
            ]
        },
        "options": all_opts,
        "foodPois": food_pois_all,
        "beachPolygons": beach_polys,
        "notes": notes,
        "editorial": EDITORIAL
    }
    out_file = out_dir / "site_data.json"
    out_file.write_text(json.dumps(payload, ensure_ascii=False))
    print(f"Built {out_file}: {payload['meta']}")

if __name__ == "__main__":
    main()
