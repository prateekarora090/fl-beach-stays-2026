#!/usr/bin/env python3
"""
Merges all 49 baseline options from fl-beach-stays-2026.pplx.app (with full 403 photos,
captions, categories, walking routes, food counts, and Notes) + live Dec 12 updates +
10 newly verified live Dec 12 gems (with 60 downloaded photos) into public/data/site_data.json.
"""
import json
from pathlib import Path
from editorial_content import EDITORIAL

ROOT = Path("/home/antigravity/fl-beach-stays")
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
            "liveLabel": "Live Dec 12 · Open (6 & 7 nts)",
            "liveNote": "STILL AVAILABLE Dec 12 across all 5 flex windows (open Dec 24–Jan 13). Airbnb 6 nts (Dec 26–Jan 1) dropped to $23,695 pre-tax (~$26,775 w/ tax); 7 nts (Dec 26–Jan 2) is $26,761 pre-tax (~$30,240 est. w/ tax), beating KFE Management Direct ($32,045 all-in) by ~$1,800.",
            "sdVibe": 8.5, "wfh": 7.0, "baby": 6.0,
            "flags": ["One Roof", "Steps to Sand (2m)", "Unfenced Pool", "Open Stairs", "Hookah Bar 27m Away", "24h Cancel"],
            "visualSummary": "Strongest San Diego togetherness match on baseline list (6 closed BRs, 2 living rooms, games room, private pool/spa, 2-min flat walk to Broadwalk/sand). Photo catches: unfenced backyard pool right off glass doors, open living-room staircase, Love Buddha hookah bar 27 m at corner, round dining table seats ~6-7, built 1954."
        },
        "w": {
            "liveStatus": "booked",
            "liveLabel": "Confirmed Booked Dec 12 → See W Rescue!",
            "liveNote": "CONFIRMED UNAVAILABLE Dec 12: Unit 709 blocked Dec 26–31; Unit 602 blocked Dec 26–29. All 16+ other private W 2BRs on Airbnb, Booking.com, Agoda, LVS & Suiteness are also booked — HOWEVER Official W Hotel on Booking.com has 5 full-kitchen Superior 1BR Residential suites left with $0 prepayment & FREE CANCEL DEC 23 (WET East Pool included!): see 'W Fort Lauderdale Rescued'!",
            "sdVibe": 5.5, "wfh": 8.5, "baby": 6.5,
            "flags": ["Wife's Original Pick", "Booked Dec 12", "Rescued via Official Hotel Suites!"],
            "visualSummary": "Why your wife loved it: spotless modern navy-lacquer kitchens, floor-to-ceiling ocean glass, marble soaking tubs, sunlit WFH tables, in-unit W/D. Caveats: split on floors 6 & 7, across 4-lane A1A, $125/pp/day WET East pool surcharge for private-residence guests (waived for official hotel-managed suites!)."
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
            "liveLabel": "Live Dec 12 · Free Cancel Dec 24 ($0 Down!)",
            "liveNote": "LIVE DEC 12 VERIFIED (Booking.com & Agoda): 2BR Oceanfront Residence (1,200 sqft, $15,000 + 13% tax) + 1BR Residence (920 sqft, $8,862 + 13% tax) = ~$26,878 all-in with $0 PREPAYMENT & FREE CANCEL BEFORE DEC 24 (Dec 25 if Dec 27–Jan 2)! Agoda also has a LARGER 1,496 sqft 2BR Intra/Ocean (last room!) at $2,285/nt ($215/nt less) w/ Free cancel Dec 24 & $0 due until Dec 22!",
            "sdVibe": 6.0, "wfh": 8.0, "baby": 6.5,
            "flags": ["Luxury Cousin to W", "$0 Down · Free Cancel Dec 24", "Agoda 1,496 sqft 2BR Deal", "Across A1A"],
            "visualSummary": "Warm cream/taupe 5-star coastal luxury 1 block north of W with waterfall kitchen islands, sunlit ocean dining alcoves, and 9.2/10 service. Across A1A; Booking.com 2BR+1BR (~$26.9k) or Agoda's 1,496 sqft 2BR give zero-prepayment free cancellation until Dec 24."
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
            "liveLabel": "Live Dec 12 · Arbitrage $583/nt Super.com",
            "liveNote": "Live Dec 12 Google Hotels arbitrage (2 guests/nt w/ fees): Super.com $583/nt | Vio $599/nt | Best Hotel Deals $629/nt (free cancel Dec 13) vs Official Site $661/nt (~12% savings!).",
            "sdVibe": 4.0, "wfh": 4.0, "baby": 6.0,
            "flags": ["On the Sand", "72 Food Spots", "No Kitchen", "Split Rooms", "Loud Broadwalk"],
            "visualSummary": "True roll-out-to-sand Broadwalk resort (9.4/10, 72 food places), but separate small hotel rooms with no shared living/kitchen and loud resort/Broadwalk energy."
        },
        "harbor": {
            "liveStatus": "open",
            "liveLabel": "Live Dec 12 · Arbitrage $569/nt Super.com",
            "liveNote": "Live Dec 12 Google Hotels arbitrage (2 guests/nt w/ fees): Super.com $569/nt | KAYAK $591/nt | Expedia/Hotels.com $623/nt (free cancel Dec 12) vs Official/Booking $630/nt (free cancel Dec 18) & Agoda $641/nt.",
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
            "liveLabel": "Live Dec 12 · $698/nt Hotels.com (6 Photos Added!)",
            "liveNote": "LIVE DEC 12 VERIFIED (6 official photos added!): Hotels.com $698/nt | Official $719/nt | Booking.com $712/nt ($4,582 + 14% tax/rm) | Agoda $738/nt. IMPORTANT CANCELLATION CATCH: Booking.com & Agoda charge 1st-night penalty immediately (NO free cancellation); Hotels.com free-cancel cutoff was Dec 12.",
            "sdVibe": 6.5, "wfh": 5.5, "baby": 7.5,
            "flags": ["On the Sand", "Tropical Gardens", "6 Official Photos Added", "Booking/Agoda: 1st-Night Penalty!", "No Kitchen"],
            "visualSummary": "Lush, family-owned boutique resort directly on Mid-Beach sand & boardwalk (3025 Collins Ave) with shaded tropical gardens, Essensia farm-to-table dining, and renovated rooms — calmer than mega-towers, though separate hotel rooms with no kitchen and strict immediate cancellation penalties on Booking/Agoda."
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
                {"label": "Google Hotels ($698 Hotels.com)", "url": "https://www.google.com/travel/hotels?q=The+Palms+Hotel+and+Spa+Miami+Beach"},
                {"label": "Booking.com ($712/nt · 1st-nt penalty)", "url": "https://www.booking.com/hotel/us/the-palms-south-beach.html?checkin=2026-12-26&checkout=2027-01-01"}
            ]
        elif o["id"] == "conrad":
            o["quotes"][0]["total"] = 26878
            o["quotes"][0]["cmp"] = 26878
            o["quotes"][0]["cmpEst"] = True
            o["quotes"][0]["label"] = "Booking 2BR+1BR ($0 down, Free Dec 24)"
            o["quotes"][0]["cancel"] = {"kind": "date", "label": "Free before Dec 24 ($0 down)", "date": "2026-12-24"}
            o["quotes"][0]["note"] = "Live Dec 12 Booking.com: 2BR Oceanfront (1,200 sqft, $15,000+tax) + 1BR Residence (920 sqft, $8,862+tax) = ~$26,878 all-in ($0 prepayment, Free cancel Dec 24; Dec 25 if Dec 27–Jan 2). Agoda also has a 1,496 sqft 2BR Intra/Ocean at $2,285/nt (Free cancel Dec 24)."
            o["links"].insert(0, {"label": "Booking.com 2BR+1BR (Free Dec 24)", "url": "https://www.booking.com/hotel/us/conrad-fort-lauderdale-beach.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1"})
            o["links"].insert(1, {"label": "Agoda 1,496 sqft 2BR ($2,285/nt)", "url": "https://www.agoda.com/conrad-fortlauderdale-beach/hotel/fort-lauderdale-fl-us.html?checkIn=2026-12-26&los=6&rooms=1&adults=4"})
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
            o["quotes"][0]["note"] = "Dec 12 live: $23,695 pre-tax (~$26,775 w/ tax) for 6 nts Dec 26–Jan 1 | $26,761 pre-tax (~$30,240 w/ tax) for 7 nts Dec 26–Jan 2 (beats KFE Direct $32,045 all-in by ~$1,800)"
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
            "liveStatus": "open", "liveLabel": "NEW GEM · Live Dec 12 · Free Cancel Dec 19!",
            "liveNote": "EXCLUSIVE AGODA ARBITRAGE: Airbnb & Direct sold out Dec 26–Jan 1, but Agoda has 4 Ocean View 2BR units open at $6,636.58 all-in each = $13,273.16 (+ ~$480 resort fees = ~$13,753 total) with FREE CANCELLATION BEFORE DEC 19! Beats lost W by ~$1,100 AND sits DIRECTLY ON THE SAND!",
            "sdVibe": 8.0, "wfh": 8.0, "baby": 8.0,
            "flags": ["ON THE SAND", "Beats Lost W!", "Free Cancel Dec 19", "4BR / 2 Units", "Full Kitchens + W/D", "Exclusive Agoda Inventory"],
            "visualSummary": "Modern luxury beachfront condo-hotel (formerly Hyde Resort & Residences, 4111 S Ocean Dr — the ON-SAND sister tower across from Hyde Beach House 4010!). Sleek floor-to-ceiling ocean glass, full kitchens, in-unit W/D, oceanfront infinity pools, beach club service (2 chairs + umbrella incl.), zero A1A crossing for strollers/naps, and restaurants/cafes right on site & steps away.",
            "quotes": [{
                "key": "main", "label": "Agoda x 2 (Dec 26–Jan 1)", "total": 13753, "cmp": 13753, "cmpEst": True,
                "basis": "all-in est. ($13,273 Agoda + ~$480 resort fees)", "bedrooms": 4, "units": 2, "sqft": 2400,
                "cancel": {"kind": "date", "label": "Free before Dec 19", "date": "2026-12-19"},
                "src": "Agoda live Dec 12 (4 units left)",
                "url": "https://www.agoda.com/zen-2-bedroom-ocean-view-best-stay/hotel/all/fort-lauderdale-fl-us.html?countryId=181&finalPriceView=2&isShowMobileAppPrice=false&cid=-1&numberOfBedrooms=&familyMode=false&adults=8&children=1&rooms=2&maxRooms=0&checkIn=2026-12-26&isCalendarCallout=false&childAges=1&numberOfGuest=0&missingChildAges=false&travellerType=3&showReviewSubmissionEntry=false&currencyCode=USD&isFreeOccSearch=false&tspTypes=17%2C6&los=6",
                "note": "$6,636.58 x 2 = $13,273.16 all-in on Agoda + $40/day+tax resort fee/unit (~$480); valet $35/day+tax if driving; $250 refundable hotel deposit.",
                "nightly": 2292, "perBedNight": 573, "perSqft": 5.73
            }],
            "baths": 4, "sleeps": 12, "beds": ["2x 2BR/2BA Ocean View Residences (full kitchens, balconies, W/D)"], "bedCount": 6,
            "sqftStatus": "estimated (~1,200 sq ft/unit)",
            "together": {"units": 2, "label": "Two 2BR condos in one on-sand tower"},
            "living": "Two modern ocean-view living rooms, balconies & full kitchens", "kitchen": "full", "pool": "shared", "hotTub": True, "laundry": True,
            "parking": "Valet $35/day + tax", "crib": "Verify with building",
            "beach": {"cat": "sand", "catLabel": "On the sand", "catDesc": "No road to cross", "mins": 1, "walkEquiv": 1, "routedM": 45, "edgeM": 15, "crossing": "No road to cross — direct beachwalk onto Hollywood/Hallandale sand", "route": [[-80.11805, 25.98664], [-80.1176, 25.98664]]},
            "food": {"n5": 14, "n10": 32, "cafes10": 5, "cafe": {"n": "Patagonia Nahuen Cafe & Beach Cafe", "m": 180}, "grocery": {"n": "Publix (Hallandale Beach Blvd)", "m": 900}, "walkScore": 64, "walkScoreDesc": "Walkable (Terrazas on-site, ETARU, Moises Bakery, Crema Gourmet, Cafe Landwer, Padrino's)"},
            "rating": {"score": 8.4, "scale": 10, "count": 4158, "src": "Google/Agoda (Lyfe Resort)"},
            "verdict": "HOLD THIS NOW (free cancel until Dec 19): ~$1,100 less than the lost W pair, SAME 2-unit / 4BR modern condo-hotel setup your wife loved, AND upgraded to DIRECTLY ON THE SAND with zero A1A crossing!",
            "links": [
                {"label": "Hold 2× 2BR on Agoda (Free Cancel Dec 19)", "url": "https://www.agoda.com/zen-2-bedroom-ocean-view-best-stay/hotel/all/fort-lauderdale-fl-us.html?countryId=181&finalPriceView=2&isShowMobileAppPrice=false&cid=-1&numberOfBedrooms=&familyMode=false&adults=8&children=1&rooms=2&maxRooms=0&checkIn=2026-12-26&isCalendarCallout=false&childAges=1&numberOfGuest=0&missingChildAges=false&travellerType=3&showReviewSubmissionEntry=false&currencyCode=USD&isFreeOccSearch=false&tspTypes=17%2C6&los=6"}
            ],
            "sections": {
                "fit": "Direct upgrade over the lost W Residences: 2 ocean-view 2BR/2BA condos in one luxury beachfront tower directly ON THE SAND (east side of S Ocean Dr), zero A1A highway crossing, full kitchens, in-unit laundry, oceanfront infinity pools, and free cancellation until Dec 19.",
                "tradeoffs": "Two separate condos in one tower (not a single private house); $40/day+tax resort fee per unit + $35/day+tax valet paid at check-in; South Hollywood / Hallandale strip has ~32 walkable food/cafe spots (less dense than Mid-Beach/Broadwalk, though ETARU, Terrazas, Crema Gourmet, Moises Bakery, and Cafe Landwer are right nearby).",
                "booking": "Agoda currently holds exclusive Dec 26–Jan 1 inventory (4 units left) while Airbnb & Direct showed sold out. Free cancellation before Dec 19, 2026 makes this an immediate zero-risk hold."
            },
            "photos": new_photos.get("lyfe4111", [])
        },
        {
            "id": "w_rescue",
            "name": "W Fort Lauderdale RESCUED — Safe $0-Down Dec 23 Hold (3× Hotel 1BRs or 2BR+1BR)",
            "short": "W FLL Rescued (Free Dec 23!)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Fort Lauderdale", "area": "Fort Lauderdale Beach (401 N FLL Beach Blvd)",
            "type": "condo", "typeLabel": "2–3 W kitchen suites",
            "lat": 26.128536, "lng": -80.104156,
            "pin": "Building location (401 N Fort Lauderdale Beach Blvd)",
            "pinApprox": False, "inDoc": True, "docRef": "Rescues Doc #2: W Fort Lauderdale", "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "W RESCUED DEC 12 · $0 Down · Free Cancel Dec 23!",
            "liveNote": "EXHAUSTIVE DEC 12 W AUDIT (23+ listings checked): Unit 1703 just got booked (Dec 25–Jan 4) and NO second W 2BR exists online (the lone Airbnb 2BR #1643612657924138214 at $9,345 is 24h-cancel ONLY). HOWEVER Official W Hotel on Booking.com has 5 left of Superior 1BR Residential (804 sqft, full kitchen + W/D, WET East Hotel Pool INCLUDED!) with $0 PREPAYMENT & FREE CANCEL DEC 23: 3× 1BRs = ~$19,000 all-in (or 2× 1BR + 1 King = ~$17,050; or 1× Airbnb 2BR non-ref + 1× Booking 1BR = ~$15,804). HOT PHONE/LOCAL LEAD: Google Hotels showed Marriott Direct offering Deluxe 2BR Residential ($909–$1,004/nt, Free Dec 27) — call W at (954) 414-8200!",
            "sdVibe": 6.0, "wfh": 8.5, "baby": 6.5,
            "flags": ["W RESCUED!", "$0 Down · Free Cancel Dec 23", "WET East Pool Included!", "No 2nd 2BR Online", "Call Marriott Direct Lead!", "43 Food · 9 Cafes"],
            "visualSummary": "Exact same iconic W Fort Lauderdale tower your wife loved (43 walkable restaurants & 9 cafes: Steak 954, El Vez, Le Marche Gourmet, SoBe Vegan). Booking.com official hotel Superior 1BR Residential suites (804 sqft, full kitchen, washer/dryer, balcony, infants free) INCLUDE the main WET East Hotel Pool deck (saving $125/person/day vs private Airbnb units!) with $0 prepayment and free cancellation before Dec 23 (Agoda: free before Dec 24; Trip.com Spectacular Suite: $5,553 all-in!).",
            "quotes": [{
                "key": "main", "label": "Booking 3× Hotel 1BR Res (Free Dec 23)", "total": 19000, "cmp": 19000, "cmpEst": True,
                "basis": "all-in est. ($0 prepayment · WET East Pool incl.)", "bedrooms": 3, "units": 3, "sqft": 2412,
                "cancel": {"kind": "date", "label": "Free before Dec 23 ($0 today)", "date": "2026-12-23"},
                "src": "Booking.com Official W Hotel live Dec 12 (5 left)",
                "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1",
                "note": "3× Booking Superior 1BR Residential ($5,724 + 13% tax for 4 adults; $5,424 + 13% tax for 3 adults + infant) = ~$19,000 all-in ($0 down, Free Dec 23). Alternatives: 2× 1BR + 1 King = ~$17,050 (Free Dec 23) | 1× Airbnb lone 2BR ($9,345, 24h ONLY!) + 1× Booking 1BR = ~$15,804 (2 units) | Trip.com Spectacular Suite $5,553 all-in | Call W (954) 414-8200 re Marriott Direct 2BR ($909–$1,004/nt)!",
                "nightly": 3167, "perBedNight": 1056, "perSqft": 7.88
            }],
            "baths": 3, "sleeps": 12, "beds": ["3× Superior 1BR Residential: 1 King + 1 Sofa Bed + full kitchen + W/D each (2,412 sq ft total)", "OR 1× Airbnb 2BR (King + Queen, max 6, non-ref) + 1× Booking 1BR (King + sofa, max 4)"], "bedCount": 6,
            "sqftStatus": "official Booking spec (804 sq ft x 3 = 2,412 sq ft)",
            "together": {"units": 3, "label": "3 hotel-managed kitchen suites (or 2 units w/ non-ref Airbnb 2BR)"},
            "living": "3 ocean-view living rooms, full kitchens, balconies & W/D", "kitchen": "full", "pool": "shared", "hotTub": True, "laundry": True,
            "parking": "Valet $67.41/nt", "crib": "Free stay for infant; request crib via W Hotel",
            "beach": {"cat": "road", "catLabel": "Across A1A (3 min)", "catDesc": "Crosswalk over A1A", "mins": 3, "walkEquiv": 3, "routedM": 239, "edgeM": 81, "crossing": "North Fort Lauderdale Beach Blvd (A1A, main road)", "route": [[-80.104156, 26.128536], [-80.1033, 26.128536]]},
            "food": {"n5": 23, "n10": 43, "cafes10": 9, "cafe": {"n": "Le Marche Gourmet Market & Starbucks", "m": 248}, "grocery": {"n": "Publix", "m": 2199}, "walkScore": 57, "walkScoreDesc": "Walkable (Steak 954, El Vez, Lona, SoBe Vegan, 9 cafes in 10 min)"},
            "rating": {"score": 8.2, "scale": 10, "count": 5065, "src": "Google / Booking Official W Hotel"},
            "verdict": "SAFE $0-DOWN W HOLD FOUND: No second 2BR is open online, but Booking.com official W Hotel has 5 full-kitchen 1BR Residential suites left ($0 prepayment, Free cancel Dec 23, WET East Pool INCLUDED!) — plus call W (954-414-8200) re Marriott Direct's $909–$1,004/nt 2BR feed!",
            "links": [
                {"label": "Booking.com Hotel 1BR Res (Free Dec 23)", "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1"},
                {"label": "Agoda Hotel 1BR Res (Free Dec 24)", "url": "https://www.agoda.com/w-fort-lauderdale_7/hotel/fort-lauderdale-fl-us.html?checkIn=2026-12-26&los=6&rooms=1&adults=4"},
                {"label": "Airbnb Lone 2BR ($9,345 · 24h ONLY!)", "url": "https://www.airbnb.com/rooms/1643612657924138214?check_in=2026-12-26&check_out=2027-01-01&adults=6"},
                {"label": "Trip.com Suite ($5,553 All-In)", "url": "https://www.trip.com/hotels/fort-lauderdale-hotel-detail-2382540/w-fort-lauderdale/"}
            ],
            "sections": {
                "fit": "Direct live rescue of W Fort Lauderdale with ZERO cancellation risk: Booking.com official W Hotel Superior 1BR Residential suites (804 sqft, full kitchen, washer/dryer, balcony, max 4) include the main WET East Oceanfront Pool deck and require $0 prepayment with free cancellation until Dec 23 (Dec 24 on Agoda).",
                "tradeoffs": "No 2× 2BR pair is available online across Airbnb, Booking, Agoda, LVS, or Suiteness (Unit 1703 also just booked Dec 25–Jan 4). The lone Airbnb 2BR ($9,345, 0 reviews) is non-refundable after 24h and only includes WET West Pool ($125/pp/day extra for WET East). Official 3× 1BRs split into 3 separate units and still cross 4-lane A1A.",
                "booking": "Hold 2 or 3 Superior 1BR Residential suites on Booking.com ($0 today, free cancel before Dec 23) as a risk-free safety net, AND call W Fort Lauderdale directly at (954) 414-8200 (or check marriott.com locally) to ask about the Deluxe 2BR Residential Suite ($909–$1,004/nt) surfaced on Google Hotels!"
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
            "liveStatus": "open", "liveLabel": "NEW GEM · $10,352 All-In (Last 2 Rooms!)",
            "liveNote": "UNBEATABLE ON-SAND VALUE: 2 x 2BR/2BA Suites (4BR/4BA, 2,400 sq ft, 6 queen beds total + full kitchens + FREE garage parking + cribs/high chairs!) directly ON MID-BEACH SAND for $10,352.21 all-in on Agoda or $10,733.08 Direct! (Direct tip: book 'Partial Ocean View 2BR' — Superior/Junior 2BR disallow infants!)",
            "sdVibe": 7.5, "wfh": 7.5, "baby": 8.0,
            "flags": ["ON THE SAND", "$10.4k All-In Value!", "4BR / 4BA / 2,400 sqft", "Free Garage Parking", "Cribs & High Chairs", "Mid-Beach Cafes"],
            "visualSummary": "Spacious classic Mid-Beach oceanfront apartment-suites sitting directly on the sand & Miami Beach boardwalk. Less flashily trendy than W/Carillon, but 2,400 sq ft across 2 units (4BR/4BA, 6 queen beds!), full kitchens, free garage parking, cribs & high chairs, and walkable to Bon Bouquet Cafe, Crema Gourmet, il Merkato, and Cachito Coffee & Bakery — all for $10.4k!",
            "quotes": [{
                "key": "main", "label": "Agoda x 2 (Direct $10,733)", "total": 10352.21, "cmp": 10352.21, "cmpEst": False,
                "basis": "all-in", "bedrooms": 4, "units": 2, "sqft": 2400,
                "cancel": {"kind": "none", "label": "Agoda Non-Ref (verify Direct policy)"},
                "src": "Agoda & Direct live Dec 12",
                "url": "https://www.agoda.com/seacoast-by-miami-ambassadors/hotel/all/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=2&adults=8&children=1&childAges=1&finalPriceView=2",
                "note": "Agoda $10,352.21 all-in (last 2 rooms) | Direct direct-book.com $10,733.08 all-in (book Partial Ocean View 2BR for infant eligibility). Free garage parking included!",
                "nightly": 1725, "perBedNight": 431, "perSqft": 4.31
            }],
            "baths": 4, "sleeps": 14, "beds": ["Each 2BR suite: 3 Queen beds + full kitchen (6 queens total!)"], "bedCount": 6,
            "sqftStatus": "direct listing (1,200 sq ft x 2)",
            "together": {"units": 2, "label": "2 full 2BR/2BA suites in one on-sand tower"},
            "living": "2 spacious living/dining rooms & full kitchens", "kitchen": "full", "pool": "shared", "hotTub": False, "laundry": True,
            "parking": "Complimentary garage parking!", "crib": "Cribs & high chairs available (book Partial Ocean View direct)",
            "beach": {"cat": "sand", "catLabel": "On the sand", "catDesc": "Direct boardwalk & beach", "mins": 1, "walkEquiv": 1, "routedM": 40, "edgeM": 15, "crossing": "No road to cross — direct onto Mid-Beach sand & boardwalk", "route": [[-80.12122, 25.82868], [-80.1206, 25.82868]]},
            "food": {"n5": 15, "n10": 42, "cafes10": 8, "cafe": {"n": "Bon Bouquet Cafe & Crema Gourmet", "m": 320}, "grocery": {"n": "Mid-Beach markets / Publix 41st St", "m": 950}, "walkScore": 78, "walkScoreDesc": "Very Walkable (Bon Bouquet, Crema Gourmet, il Merkato, Cachito Bakery, Cafe Bernie, Bar Luca)"},
            "rating": {"score": 8.0, "scale": 10, "count": 920, "src": "Agoda/Booking"},
            "verdict": "BEST PURE VALUE ON THE SAND: 4BR/4BA, 2,400 sq ft, 6 queen beds, full kitchens, cribs, free garage parking, directly on Mid-Beach sand for $10,352 all-in — saving $16k+ vs the 6BR house!",
            "links": [
                {"label": "Agoda ($10,352 All-In)", "url": "https://www.agoda.com/seacoast-by-miami-ambassadors/hotel/all/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=2&adults=8&children=1&childAges=1&finalPriceView=2"},
                {"label": "Direct ($10,733 · Partial Ocean View)", "url": "https://direct-book.com/properties/SeacoastSuitesDIRECT?locale=en&checkInDate=2026-12-26&checkOutDate=2027-01-01&currency=USD&items[0][adults]=5&items[0][children]=0&items[0][infants]=0&items[1][adults]=4&items[1][children]=0&items[1][infants]=1"}
            ],
            "sections": {
                "fit": "Direct on-sand Mid-Beach boardwalk tower with 4 closed bedrooms, 4 bathrooms, 6 queen beds, full kitchens, complimentary garage parking, and cribs/high chairs for just $10,352–$10,733 all-in.",
                "tradeoffs": "Classic Mid-Beach condo tower aesthetic (less ultra-modern than W or Carillon); Agoda rate is non-refundable (and Direct's policy page restricts online cancellations — verify by phone). If booking Direct, MUST choose Partial Ocean View 2BR (Superior/Junior disallow infants).",
                "booking": "Agoda shows 'Our last 2 rooms at this price' ($10,352.21); Direct is $10,733.08 with 1st night charged 14 days prior."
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
            "liveStatus": "open", "liveLabel": "NEW GEM · 5.0★ · $15,440 All-In Direct (7 nts!)",
            "liveNote": "UNLOCKED BY YOUR 7-NIGHT FLEXIBILITY (Sat Dec 26 – Sat Jan 2)! Latitude Key Direct = $15,440 ALL-IN (beats Airbnb ~$16,196, Vrbo ~$16,243, Booking ~$15,980 by $540–$803!). 5BR/3BA, 3,155 sqft, 5.0★ Guest Favorite (42 reviews), east of Intracoastal (no bridge!).",
            "sdVibe": 7.5, "wfh": 8.5, "baby": 6.0,
            "flags": ["One Roof", "5.0★ (42 Reviews)", "Direct Arbitrage (-$803)", "7 Nights Dec 26–Jan 2", "East of Intracoastal", "Unfenced Pool"],
            "visualSummary": "Crisp, top-rated 5.0★ single-family coastal home (3,155 sq ft, 4 kings + 1 queen, indoor pool table, heated backyard pool + spa) on Fort Lauderdale's barrier island east of the Intracoastal. Saves ~$11k–$15k vs 6BR Broadwalk for 7 full nights! Trade-offs: ~10-min walk to FLL Beach & BeachPlace cafes (not 2 min), 3 bathrooms for 9 adults, unfenced pool, and non-refundable inside 60 days.",
            "quotes": [{
                "key": "main", "label": "Latitude Key Direct (7 nts Dec 26–Jan 2)", "total": 15440, "cmp": 15440, "cmpEst": False,
                "basis": "all-in (7 nights)", "bedrooms": 5, "units": 1, "sqft": 3155,
                "cancel": {"kind": "none", "label": "Non-refundable (<60 days)"},
                "src": "Latitude Key Direct live Dec 12",
                "url": "https://latitudekey.com/rentals/MarlinKey/?checkin=2026-12-26&checkout=2027-01-02&guests=10",
                "note": "$13,231 rent + $495 cleaning + $1,714 taxes = $15,440 all-in (beats Airbnb ~$16,196 & Vrbo ~$16,243). Requires 7-night NYE min.",
                "nightly": 2206, "perBedNight": 441, "perSqft": 4.89
            }],
            "baths": 3, "sleeps": 14, "beds": ["4 Kings, 1 Queen (up to 10 adults)"], "bedCount": 5,
            "sqftStatus": "property manager spec (3,155 sq ft)",
            "together": {"units": 1, "label": "One home (all under one roof)"},
            "living": "Open living room, indoor pool table, heated pool & spa", "kitchen": "full", "pool": "private", "hotTub": True, "laundry": True,
            "parking": "Free driveway parking", "crib": "Confirm with Latitude Key",
            "beach": {"cat": "walk", "catLabel": "Walk (~10 min)", "catDesc": "East of Intracoastal, no bridge", "mins": 10, "walkEquiv": 10, "routedM": 750, "edgeM": 480, "crossing": "Barrier island streets + A1A beach access (no bridge)", "route": [[-80.10955, 26.10885], [-80.1055, 26.1105]]},
            "food": {"n5": 4, "n10": 18, "cafes10": 2, "cafe": {"n": "Starbucks / Bahia Mar & BeachPlace cafes", "m": 750}, "grocery": {"n": "Publix (17th St Causeway)", "m": 1900}, "walkScore": 52, "walkScoreDesc": "Walkable to waterfront restaurants & ~10-12m to BeachPlace dining"},
            "rating": {"score": 5.0, "scale": 5, "count": 42, "src": "Airbnb Guest Favorite (31 LK reviews)"},
            "verdict": "BEST PROVEN 5-STAR ONE-ROOF VALUE HOUSE: $15,440 all-in for 7 FULL NIGHTS direct (half the cost of 6BR Broadwalk!), 4 kings + 1 queen, east of Intracoastal, just a 10-min walk (not 2 min) to sand & dining.",
            "links": [
                {"label": "Book Direct on Latitude Key ($15,440 All-In)", "url": "https://latitudekey.com/rentals/MarlinKey/?checkin=2026-12-26&checkout=2027-01-02&guests=10"},
                {"label": "View on Airbnb (~$16,196 w/ tax)", "url": "https://www.airbnb.com/rooms/1196370950784251877?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1"}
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
            "liveStatus": "open", "liveLabel": "NEW GEM · Live Dec 12 · 2,497 sq ft ON SAND",
            "liveNote": "Two private 2BR/2BA oceanfront condos (#516 at 1,098 sqft + #618 at 1,399 sqft = 4BR/4BA, 2,497 sq ft!) directly ON MID-BEACH SAND with beach service & pools. $12,570 combined pre-tax base on Agoda (~$15.5k est. w/ taxes/fees).",
            "sdVibe": 7.5, "wfh": 7.5, "baby": 7.5,
            "flags": ["ON THE SAND", "4BR / 4BA / 2,497 sqft", "Beach Service & Pools", "Mid-Beach Cafes", "Last Room Each"],
            "visualSummary": "Larger, upscale twin alternative right next door to Seacoast Suites: 2,497 sq ft across two renovated private 2BR/2BA condos on floors 5 & 6 directly on the Mid-Beach boardwalk & sand, with beach chairs/service, waterfall pools, and walkable Mid-Beach cafes.",
            "quotes": [{
                "key": "main", "label": "Agoda #516 + #618 (est. all-in)", "total": 15500, "cmp": 15500, "cmpEst": True,
                "basis": "est. all-in ($12,570 pre-tax base)", "bedrooms": 4, "units": 2, "sqft": 2497,
                "cancel": {"kind": "none", "label": "Pay-now / non-refundable"},
                "src": "Agoda live Dec 12",
                "url": "https://www.agoda.com/chic-ocean-view-condo-beach-service-balcony-pools-gym-516/hotel/all/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=1&adults=5&finalPriceView=2",
                "note": "Unit #516 ($985/nt = $5,910 pre-tax) + Unit #618 ($1,110/nt = $6,660 pre-tax) = $12,570 pre-tax (~$15k–$16.5k w/ tax/fees).",
                "nightly": 2583, "perBedNight": 646, "perSqft": 6.21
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
                {"label": "Unit #516 on Agoda ($985/nt base)", "url": "https://www.agoda.com/chic-ocean-view-condo-beach-service-balcony-pools-gym-516/hotel/all/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=1&adults=5&finalPriceView=2"},
                {"label": "Unit #618 on Agoda ($1,110/nt base)", "url": "https://www.agoda.com/2-bedroom-condo-with-resort-amenities-pool-and-gym-618/hotel/all/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=1&adults=4&children=1&childAges=1&finalPriceView=2"}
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
            "liveStatus": "open", "liveLabel": "NEW GEM · $0 Today · Free Cancel Dec 25!",
            "liveNote": "RARE BABY-SAFE ONE-ROOF HOUSE + FREE CANCEL DEC 25! 4BR/4.5BA, 4.67★ (61 reviews), NO SWIMMING POOL (fenced grassy yard + covered hot tub + step-free living room!), ~5 min walk to FLL Beach & cafes. $10,313 pre-tax (~$11.6k est. w/ tax, 6 nts) or $10,937 pre-tax (7 nts)!",
            "sdVibe": 7.5, "wfh": 7.5, "baby": 9.0,
            "flags": ["One Roof", "Baby-Safe Yard (No Pool!)", "Free Cancel Dec 25", "$0 Due Today", "4.5 Baths", "5m Walk to Beach"],
            "visualSummary": "Underrated gem for traveling with a 1-year-old: a fenced grassy yard with covered hot tub (ZERO unfenced swimming pool drowning worry!), step-free living room, 4.5 bathrooms (everyone gets their own bath!), outdoor kitchen, 61 solid reviews (4.67★), and $0 due today with free cancellation until Dec 25!",
            "quotes": [{
                "key": "main", "label": "Airbnb (Dec 26–Jan 1 est. w/ tax)", "total": 11654, "cmp": 11654, "cmpEst": True,
                "basis": "est. all-in ($10,313 pre-tax 6nt | $10,937 7nt)", "bedrooms": 4, "units": 1, "sqft": None,
                "cancel": {"kind": "date", "label": "Pay $0 today · Free before Dec 25", "date": "2026-12-25"},
                "src": "Airbnb live Dec 12",
                "url": "https://www.airbnb.com/rooms/1261895367842829565?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1",
                "note": "6 nts Dec 26–Jan 1 = $10,313 pre-tax (~$11,654 est. w/ 13% tax); 7 nts Dec 26–Jan 2 = $10,937 pre-tax (~$12,359 est.). Open all 5 flex windows!",
                "nightly": 1942, "perBedNight": 486, "perSqft": None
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
                {"label": "Hold on Airbnb ($0 Today · Free Cancel Dec 25)", "url": "https://www.airbnb.com/rooms/1261895367842829565?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1"}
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
            "name": "Solé Miami — 2× Interconnecting Kitchen Suites (ON SAND)",
            "short": "Solé Suites x 2 (ON SAND)",
            "tier": "new_gem", "tierLabel": "New Dec 12 Gem",
            "region": "Sunny Isles and Surfside", "area": "Sunny Isles Beach (17315 Collins Ave)",
            "type": "condo", "typeLabel": "2 interconnecting suites",
            "lat": 25.936525, "lng": -80.120964,
            "pin": "Exact beachfront tower (17315 Collins Ave — directly ON THE SAND)",
            "pinApprox": False, "inDoc": False, "available": True, "profiled": True,
            "liveStatus": "open", "liveLabel": "NEW GEM · Interconnecting · Free Cancel Dec 23 Opt",
            "liveNote": "DIRECT ON THE SAND in Sunny Isles (54 food places & 5 cafes on foot!): 2 interconnecting City View Suites (full kitchens, 1,292 sq ft combined) at $12,576 pre-tax non-ref (~$14.4k est.) OR $19,032 pre-tax with FREE CANCEL BEFORE DEC 23!",
            "sdVibe": 6.0, "wfh": 6.5, "baby": 7.0,
            "flags": ["ON THE SAND", "Interconnecting Suites", "Full Kitchens", "Free Cancel Dec 23 Opt", "54 Food Spots", "Only 2 Closed BRs"],
            "visualSummary": "Boutique on-the-sand Sunny Isles resort with interconnecting full-kitchen suites, on-site BALEENkitchen, and 54 walkable Collins Ave dining/cafe spots (Rose Cafe, Wolsen Caffe, St Tropez French Bakery). Main catch: only 2 closed king bedrooms total (1,292 sq ft combined), relying on sofa beds/rollaways for 9 adults.",
            "quotes": [{
                "key": "main", "label": "Agoda x 2 (Non-Ref est. | Flex $19k pre-tax)", "total": 14460, "cmp": 14460, "cmpEst": True,
                "basis": "est. all-in ($12,576 pre-tax non-ref)", "bedrooms": 2, "units": 2, "sqft": 1292,
                "cancel": {"kind": "date", "label": "Flex rate: Free before Dec 23", "date": "2026-12-23"},
                "src": "Agoda live Dec 12",
                "url": "https://www.agoda.com/sole-miami-a-noble-house-resort/hotel/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=2&adults=8&children=1&childAges=1&finalPriceView=2",
                "note": "Non-refundable: $12,576 pre-tax pair (~$14.5k est. w/ tax). Refundable before Dec 23: $19,032 pre-tax pair.",
                "nightly": 2410, "perBedNight": 1205, "perSqft": 11.19
            }],
            "baths": 2, "sleeps": 12, "beds": ["2 interconnecting suites: 1 King + sleeper each (only 2 closed BRs)"], "bedCount": 4,
            "sqftStatus": "listed (646 sq ft x 2)",
            "together": {"units": 2, "label": "2 interconnecting beachfront suites"},
            "living": "2 living rooms with full kitchens (interconnecting)", "kitchen": "full", "pool": "shared", "hotTub": False, "laundry": False,
            "parking": "Valet", "crib": "Verify with resort",
            "beach": {"cat": "sand", "catLabel": "On the sand", "catDesc": "No road to cross", "mins": 1, "walkEquiv": 1, "routedM": 45, "edgeM": 15, "crossing": "No road to cross — direct onto Sunny Isles beach", "route": [[-80.120964, 25.936525], [-80.1203, 25.936525]]},
            "food": {"n5": 12, "n10": 54, "cafes10": 5, "cafe": {"n": "Wolsen Caffe & St Tropez French Bakery", "m": 240}, "grocery": {"n": "Sunny Isles markets", "m": 450}, "walkScore": 78, "walkScoreDesc": "Very Walkable (BALEENkitchen, Rose Cafe, Wolsen Caffe, St Tropez Bakery)"},
            "rating": {"score": 8.6, "scale": 10, "count": 2194, "src": "Hotels.com/Agoda"},
            "verdict": "True on-sand interconnecting suites with kitchens and strong Sunny Isles dining — though tighter on closed bedrooms (2BR total) than Lyfe 4111 or Seacoast (4BR total).",
            "links": [
                {"label": "Open on Agoda (2 Interconnecting Suites)", "url": "https://www.agoda.com/sole-miami-a-noble-house-resort/hotel/miami-beach-fl-us.html?checkIn=2026-12-26&checkOut=2027-01-01&los=6&rooms=2&adults=8&children=1&childAges=1&finalPriceView=2"}
            ],
            "sections": {
                "fit": "Interconnecting full-kitchen beachfront suites directly on the sand in walkable Sunny Isles with a Dec 23 refundable rate option.",
                "tradeoffs": "Only 2 closed king bedrooms across 1,292 sq ft (tight for 4 couples compared to Seacoast or Lyfe 4111's 4 closed bedrooms)."
            },
            "photos": new_photos.get("sole_pair", [])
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

    # Enrich Notes with Live Dec 12 Arbitrage Ledger & Bot-Gate Log
    notes["dec12Arbitrage"] = [
        {"stay": "Lyfe Resort 4111 (2× 2BR ON SAND)", "best": "Agoda: $13,273 all-in (+ ~$480 resort fees, Free cancel Dec 19)", "alt": "Airbnb & Direct: Sold out Dec 26–Jan 1", "delta": "Exclusive 4-unit inventory"},
        {"stay": "W Fort Lauderdale Rescued (Official Hotel)", "best": "Trip.com Suite: $5,553 all-in Free Cancel | Booking 1BR Res: ~$6,086–$6,425 ($0 down, Free Dec 23, WET East Pool incl.)", "alt": "Hotels.com 5 standard rooms: $23,154+ | Airbnb lone 2BR: $9,345 (24h ONLY)", "delta": "Save ~$870/suite (Trip) + $125/pp/d East Pool"},
        {"stay": "W Fort Lauderdale Marriott Direct Lead", "best": "Google Hotels Marriott Sponsored: Deluxe 2BR Residential $909–$1,004/nt (Free Dec 27)", "alt": "Booking/Agoda/Airbnb: 0 second 2BRs available online", "delta": "Call W (954) 414-8200 / check locally!"},
        {"stay": "Conrad Fort Lauderdale Beach", "best": "Agoda 1,496 sqft 2BR Intra/Ocean: $2,285/nt (Free Dec 24) | Booking 2BR+1BR: ~$26,878 ($0 down, Free Dec 24)", "alt": "Oceanfront 2BR (1,200 sqft): $2,445–$2,500/nt", "delta": "Save $215/nt for +296 sqft!"},
        {"stay": "Seacoast Suites (2× 2BR ON SAND)", "best": "Agoda: $10,352 all-in (last 2 rooms)", "alt": "Direct: $10,733 all-in (book Partial Ocean View for infant)", "delta": "Save $381 (and $16k vs 6BR house)"},
        {"stay": "Carillon Miami (2BR+1BR ON SAND)", "best": "Direct Dec 27–Jan 2: $19,528 (I Prefer) / $23,437 (Free cancel Dec 20)", "alt": "Dec 26–Jan 1: 2BR Sold Out", "delta": "±1 day unlocks resort"},
        {"stay": "Marlin Key 5BR (7 nts Dec 26–Jan 2)", "best": "Latitude Key Direct: $15,440 all-in", "alt": "Airbnb ~$16,196 / Vrbo ~$16,243 / Booking ~$15,980", "delta": "Save $540–$803"},
        {"stay": "Mango Key 5BR/4.5BA (7 nts)", "best": "Latitude Key Direct: $16,669 all-in", "alt": "Airbnb ~$17,486 / Vrbo ~$17,536", "delta": "Save $817–$867"},
        {"stay": "6BR Broadwalk House (320 Polk St)", "best": "Airbnb: $23,695 pre-tax (6nt) / $26,761 pre-tax (7nt)", "alt": "KFE Management Direct: $32,045 all-in (7nt)", "delta": "Save ~$1,800 vs Direct"},
        {"stay": "BeachPlace Towers (Construction Note)", "best": "RedWeek Dec 26–Jan 2 (2BR+1BR): $5,124 pre-tax | Airbnb 2×2BR: $10,010", "alt": "Agoda 3×1BR: $14,709", "delta": "Save $4.7k–$9.6k"},
        {"stay": "Marriott Harbor Beach (Google Hotels)", "best": "Super.com: $569/nt | KAYAK: $591/nt", "alt": "Official/Booking: $630/nt | Agoda: $641/nt", "delta": "Save ~10% (~$1.8k on 5 rms)"},
        {"stay": "Margaritaville Hollywood (Google Hotels)", "best": "Super.com: $583/nt | Vio: $599/nt", "alt": "Official Site: $661/nt", "delta": "Save ~12% (~$2.3k on 5 rms)"},
        {"stay": "The Palms Mid-Beach (6 Photos Added!)", "best": "Hotels.com: $698/nt | Official: $719/nt", "alt": "Booking $712/nt & Agoda $738/nt (NO free cancel — 1st-nt penalty!)", "delta": "Save ~9% (watch cancel!)"},
        {"stay": "Hollywood Beach Marriott (Google Hotels)", "best": "KAYAK & momondo: $419/nt", "alt": "Official: $448/nt | Super.com: $453/nt", "delta": "Save ~7%"},
    ]
    notes["botGateLog"] = [
        "Verified live on Dec 12, 2026 via Airbnb, Booking.com (official hotels + 8 private W 2BRs), Agoda, Trip.com list feeds, Google Hotels / Google Vacation Rentals, Suiteness, Bluepillow, RedWeek, Koala, Latitude Key Direct, Luxury Vacation Stays Direct, KFE Management Direct, Carillon Synxis Direct, Seacoast Direct, Marenas Direct, Atlantic Hotel Direct, By The Sea Vacation Villas, Florida Luxury Rentals, Vacasa, and The Palms Official.",
        "Anti-bot / CAPTCHA gates encountered (strictly never bypassed — cataloged verbatim in HANDOFF.md for local/non-remote browser follow-up): Vrbo ('Bot or Not?' HTTP 429), Expedia ('Show us your human side' HTTP 429), TripAdvisor (DataDome CAPTCHA HTTP 403), Priceline (PerimeterX HTTP 403), Whimstay (HTTP 403), e-domizil.de & hometogo.com (Cloudflare 403), Marriott.com & Hilton.com (Akamai Access Denied), and Synxis WAF on Fontainebleau/Solé direct portals."
    ]

    all_opts = NEW_GEMS + base_opts
    out_dir = PUBLIC / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    payload = {
        "meta": {
            "readDate": "2026-12-12",
            "baselineDate": "2026-12-07",
            "party": "9 adults and 1 infant (1 yo)",
            "dates": "Dec 26, 2026 – Jan 1, 2027 (plus ±1 day & 7-night Dec 25–Jan 3 flex unlocks)",
            "totalOptions": len(all_opts),
            "newGemCount": len(NEW_GEMS),
            "profiledCount": sum(1 for x in all_opts if x.get("profiled")),
            "totalPhotos": sum(len(x.get("photos") or []) for x in all_opts),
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
