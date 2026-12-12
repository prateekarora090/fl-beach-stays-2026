"""
Curated editorial layer for Florida Beach Stays 2026.
Zero data duplication: references stay IDs in DATA.options (single source of truth)
and maps photo-verified catches directly to real photo indices in each stay's gallery.
"""

EDITORIAL = {
    "paths": [
        {
            "kicker": "Path A · Best Wife + Baby + Walkable Food Balance",
            "title": "On-the-Sand Condo Resorts (2 Units)",
            "desc": "Stay in **2 full-kitchen beachfront suites** with zero highway crossing, resort pools, beach service, and walkable cafes/bakeries (**Lyfe 4111**, **Carillon Miami**, **Seacoast Suites**).",
            "thumbIds": ["lyfe4111", "carillon", "seacoast"],
            "targetView": "resorts",
            "cta": "Browse Best Resorts & Condos"
        },
        {
            "kicker": "Path B · Recreating San Diego All Together",
            "title": "One-Roof Beach Houses (All 10 Together)",
            "desc": "Everyone shares one kitchen and living room so WFH + baby naps + family hangouts flow naturally (**6BR Broadwalk**, **Greek God baby-safe yard**, **Marlin Key 5.0★**, **Mango Key**).",
            "thumbIds": ["bw6", "greekgod", "marlinkey"],
            "targetView": "houses",
            "cta": "Browse One-Roof Houses"
        },
        {
            "kicker": "Path C · Wife's Favorite — Live Dec 12 Reality",
            "title": "W Fort Lauderdale Rescue & Safe Holds",
            "desc": "No second W 2BR is open online and Unit 1703 just booked — **BUT** official W Hotel has **5 kitchen 1BR suites left with $0 prepayment & free cancel Dec 23** (including WET East Pool!) + a Marriott direct 2BR phone/local lead.",
            "thumbIds": ["w_rescue", "w", "conrad"],
            "targetView": "w_rescue",
            "cta": "Open W Rescue & Arbitrage"
        }
    ],

    "refundableHolds": [
        {
            "id": "lyfe4111",
            "title": "Lyfe Resort 4111 (2× 2BR Ocean View · ON SAND)",
            "dates": "Dec 26 – Jan 1 (6 nts)",
            "layout": "2 units · 4BR/4BA · Full kitchens",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 19",
            "priceLabel": "~$13,753 all-in",
            "depositNote": "Agoda exclusive (4 left) + ~$480 resort fees",
            "whyHold": "**#1 risk-free hold right now:** direct ON THE SAND (ex-Hyde 4111, zero A1A crossing), 4 closed bedrooms, ~$1,100 cheaper than the lost W pair.",
            "url": "https://www.agoda.com/zen-2-bedroom-ocean-view-best-stay/hotel/all/fort-lauderdale-fl-us.html?countryId=181&finalPriceView=2&isShowMobileAppPrice=false&cid=-1&numberOfBedrooms=&familyMode=false&adults=8&children=1&rooms=2&maxRooms=0&checkIn=2026-12-26&isCalendarCallout=false&childAges=1&numberOfGuest=0&missingChildAges=false&travellerType=3&showReviewSubmissionEntry=false&currencyCode=USD&isFreeOccSearch=false&tspTypes=17%2C6&los=6",
            "linkLabel": "Hold on Agoda ↗"
        },
        {
            "id": "carillon",
            "title": "Carillon Miami Wellness (2BR + 1BR · ON SAND)",
            "dates": "Dec 27 – Jan 2 (6 nts flex)",
            "layout": "2 luxury apts · 3BR/3BA · Chef kitchens",
            "cancelKind": "free",
            "cancelDeadline": "Free until Dec 20",
            "priceLabel": "$19.5k – $23.4k",
            "depositNote": "5th Night Free direct ($19.5k I Prefer)",
            "whyHold": "**Ultimate 5-star wife + baby + food combo:** 750 ft serene private sand, Publix + Buenos Aires & Moises Bakeries **120 m away**.",
            "url": "https://reservations.carillonhotel.com/?chain=10237&hotel=98273&arrive=2026-12-27&depart=2027-01-02&rooms=2&adult=5&child=0&adult2=4&child2=1&currency=USD",
            "linkLabel": "Hold Direct ↗"
        },
        {
            "id": "w_rescue",
            "title": "W Fort Lauderdale Official Hotel (3× Superior 1BR Residential)",
            "dates": "Dec 26 – Jan 1 (6 nts)",
            "layout": "3 kitchen suites · 2,412 sqft · WET East Pool!",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 23 ($0 today)",
            "priceLabel": "~$19,000 all-in",
            "depositNote": "No prepayment — pay at property (5 left)",
            "whyHold": "**Only 100% risk-free W hold:** full kitchens + W/D, infants free, AND **includes WET East Hotel Pool** (saves $125/pp/day!). Or 2× 1BR + 1 King = ~$17.1k.",
            "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1",
            "linkLabel": "Hold on Booking ↗"
        },
        {
            "id": "conrad",
            "title": "Conrad Fort Lauderdale (2BR Oceanfront + 1BR Residence)",
            "dates": "Dec 26 – Jan 1 (6 nts)",
            "layout": "2 luxury suites · 3BR · 2,120 sqft",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 24 ($0 today)",
            "priceLabel": "~$26,878 all-in",
            "depositNote": "No prepayment on Booking.com (or Agoda 1,496 sqft 2BR)",
            "whyHold": "**5-star luxury twin 1 block north of W:** waterfall kitchen islands, 9.2/10 service, $0 down until Dec 24 (Dec 25 if Dec 27–Jan 2).",
            "url": "https://www.booking.com/hotel/us/conrad-fort-lauderdale-beach.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1",
            "linkLabel": "Hold on Booking ↗"
        },
        {
            "id": "greekgod",
            "title": "Greek God Mansion (4BR / 4.5BA One-Roof House)",
            "dates": "Dec 26 – Jan 1 or Jan 2",
            "layout": "1 house · 4BR/4.5BA · Baby-safe fenced yard",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 25 ($0 today)",
            "priceLabel": "~$11,654 est.",
            "depositNote": "Pay $0 today on Airbnb ($10,313 pre-tax 6nt)",
            "whyHold": "**Best zero-risk one-roof house backup:** fenced grassy yard with **NO open swimming pool**, 4.5 baths, 61 reviews (4.67★), 5-min walk to FLL Beach & cafes.",
            "url": "https://www.airbnb.com/rooms/1261895367842829565?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1",
            "linkLabel": "Hold on Airbnb ↗"
        }
    ],

    "topShortlist": [
        {
            "id": "lyfe4111",
            "tone": "emerald",
            "badge": "#1 Value On-Sand Upgrade Over W · Free Cancel Dec 19",
            "tagline": "Everything your wife loved about W (sleek glass condo-hotel, 2× 2BR = 4 closed bedrooms, full kitchens & laundry), **~$1,100 cheaper** AND **directly ON THE SAND** with zero A1A road crossing.",
            "pros": [
                "**Directly on the sand** (4111 S Ocean Dr, east side of A1A — NOT Hyde 4010 across the highway!): effortless stroller rolls to the beach and baby naps.",
                "**4 closed bedrooms / 4 bathrooms** across just 2 modern ocean-view condos with full kitchens, balconies, and in-unit W/D.",
                "**Free cancellation before Dec 19** on Agoda (4 units left while Airbnb & Direct are sold out).",
                "Walkable to **Terrazas** (on-site), **ETARU** beachfront Japanese, **Patagonia Nahuen Cafe**, **Crema Gourmet**, **Moises Bakery**, and **Cafe Landwer**."
            ],
            "catches": [
                "Two separate condos in one tower (not a single house living room for all 10 at once).",
                "Add ~$40/day+tax resort fee per unit (~$480 total) + $35/day+tax valet if driving (plus $250 refundable hotel deposit).",
                "South Hollywood/Hallandale strip has ~32 walkable dining spots — slightly quieter than Mid-Beach or central Broadwalk."
            ]
        },
        {
            "id": "carillon",
            "tone": "emerald",
            "badge": "#1 Luxury Wife + Baby + Cafes Pick · Flex Dec 27–Jan 2",
            "tagline": "Shifting arrival by just **1 day (Dec 27 – Jan 2)** unlocks 750 feet of calm private sand, 5-star chef's kitchens, **Publix + Buenos Aires & Moises Bakeries 120 m away**, and **free cancellation until Dec 20**.",
            "pros": [
                "**750 ft of uncrowded private beachfront & boardwalk** — serene wellness vibe, completely away from NYE South Beach noise.",
                "**Best grocery + bakery + cafe walkability of any calm beachfront resort:** Publix (6876 Collins), The Corner Store, Cachito Coffee, Buenos Aires Bakery & Moises Bakery are literally 2 minutes on foot.",
                "**5-star full kitchens & spa bathrooms** across 2 apartments (1,200 sqft Corner 2BR + 720 sqft 1BR), 4 pools, cribs available.",
                "**Free cancel until Dec 20** directly via Fifth Night Free rate ($23,437 all-in, or **~$19,528** w/ free I Prefer Member signup + City View 1BR!)."
            ],
            "catches": [
                "Requires shifting dates +1 day to **Dec 27 – Jan 2** (2BR is sold out on Dec 26).",
                "3 closed bedrooms total across 2 units (1 King + 2 Queens in 2BR, King + sleeper in 1BR) — one adult/couple shares the 2-Queen bedroom or uses the sleeper.",
                "Upper half of budget ($19.5k–$23.4k), though still $3k–$7k less than 6BR Broadwalk."
            ]
        },
        {
            "id": "bw6",
            "tone": "teal",
            "badge": "#1 One-Roof San Diego Vibe House · Open 6 or 7 Nights",
            "tagline": "Your heart pick is **still open Dec 12** and dropped to **~$26.8k** (6 nts) on Airbnb: **6 closed bedrooms, 2 living rooms, game room, private pool**, 2 flat minutes from Hollywood Broadwalk & 66 walkable restaurants.",
            "pros": [
                "**All 10 under one roof** with **6 closed bedrooms** (zero sofa beds needed!) plus 2 sitting areas and a pool-table game room for WFH separation.",
                "**2-minute flat residential walk** (130 m, no highway, no drawbridge) straight onto Hollywood Broadwalk & wide sand.",
                "**66 restaurants & 12 cafes within 10 min** (Broadwalk cafes & beachfront eateries steps away).",
                "Airbnb **beats KFE Management Direct by ~$1,800** ($23,695 pre-tax 6nt / $26,761 pre-tax 7nt vs $32,045 Direct)."
            ],
            "catches": [
                {"text": "**Unfenced backyard pool & raised spa** right outside the glass sliders — requires constant eyes on a newly walking 1-year-old.", "photoIdx": 1, "photoLabel": "See unfenced pool"},
                {"text": "**Open living-room staircase** with no baby gate shown.", "photoIdx": 2, "photoLabel": "See open stairs"},
                {"text": "Indoor dining table seats **~7** (not 9–10 at once), and front driveway fits **2 cars max**.", "photoIdx": 6, "photoLabel": "See dining table"},
                "Top of budget (~$26.8k 6nt / ~$30.2k 7nt), **24-hour cancel only**, and **Love Buddha hookah lounge sits 27 m** away at the corner (confirm NYE noise)."
            ]
        },
        {
            "id": "seacoast",
            "tone": "emerald",
            "badge": "#1 Pure On-Sand Value ($10.4k All-In!) · 4BR / 4BA",
            "tagline": "Half the price of almost every competitor: **2,400 sq ft directly on Mid-Beach sand & boardwalk**, 4 closed bedrooms, 4 baths, **6 queen beds**, full kitchens, **free garage parking**, and cribs/high chairs for **$10,352 all-in**.",
            "pros": [
                "**Direct on Mid-Beach sand & boardwalk** (5101 Collins Ave) — zero road crossing, stroll straight to beach & pools.",
                "**4BR / 4BA (2,400 sq ft) & 6 Queen beds** across 2 suites + full kitchens + **free garage parking** + cribs & high chairs.",
                "**42 walkable Mid-Beach dining spots & 8 cafes** (Bon Bouquet Cafe, Crema Gourmet, il Merkato, Cachito Bakery).",
                "**Saves $16,000+ vs 6BR Broadwalk** while staying directly on the sand!"
            ],
            "catches": [
                "**Classic older Mid-Beach condo-tower aesthetic** — clean & spacious, but not trendy/boutique like W or Carillon.",
                "**Non-refundable on Agoda** ($10,352 — 'last 2 rooms'); Direct ($10,733) also restricts online cancels (call to confirm terms).",
                "**CRITICAL Direct booking trap:** if booking Direct, you MUST pick **Partial Ocean View 2BR** (Superior & Junior 2BR explicitly disallow infants)."
            ]
        },
        {
            "id": "w_rescue",
            "tone": "teal",
            "badge": "Wife's Favorite W · Safe $0-Down Dec 23 Hold Found!",
            "tagline": "No second W 2BR is open online (and Unit 1703 just booked), **but W is NOT dead**: Booking.com official W Hotel has **5 full-kitchen 1BR Residential suites left with $0 prepayment & free cancel Dec 23** (including WET East Pool!).",
            "pros": [
                "**100% risk-free hold right now:** 3× Booking.com `Superior 1BR Residential` (804 sqft each = **2,412 sqft, 3 full kitchens, 3 W/Ds**) = **~$19,000 all-in, $0 down, free cancel Dec 23** (or 2× 1BR + 1 King = ~$17.1k).",
                "**Includes main WET East Hotel Pool** (private Airbnb/residence bookings charge **$125/person/day** extra for WET East!).",
                "**43 restaurants & 9 cafes in 10 min** right on Fort Lauderdale Beach (Steak 954, El Vez, Le Marche Gourmet, SoBe Vegan).",
                "**Hot local-browser / phone lead:** Google Hotels showed Marriott Direct offering a `Deluxe 2BR Residential Suite` ($909–$1,004/nt, free cancel Dec 27) — worth calling `(954) 414-8200`!"
            ],
            "catches": [
                {"text": "**No 2× 2BR pair online:** the lone open Airbnb 2BR (`1643612657924138214`, $9,345) has **0 reviews** and is **non-refundable after 24 hours**.", "photoIdx": 0, "photoLabel": "See lone 2BR"},
                {"text": "3× 1BR hotel suites split the group into **3 separate units** (3 closed BRs + 3 sofa beds) rather than 2× 2BR.", "photoIdx": 6, "photoLabel": "See 1BR suite"},
                "Still requires crossing 4-lane **A1A** at the crosswalk (3 min) to reach the sand, and valet parking is ~$67/nt."
            ]
        }
    ],

    "traps": [
        {
            "id": "bwv",
            "badge": "Doc Duplicate · Over Drawbridge",
            "photoIdx": 0,
            "note": "**'Luxury beach villa' & 'Hollywood VRBO' are the same house** — it's an **11–15 min walk over the Intracoastal drawbridge** with **0 cafes in 10 min** and an unfenced pool."
        },
        {
            "id": "bpA",
            "badge": "Closed Balconies · Facade Work",
            "photoIdx": 12,
            "note": "Wild price drop ($10k Airbnb / $5.1k RedWeek 7nt), **BUT active exterior painting closes balconies through Jan 2027** with daytime noise (tough for WFH & 1yo naps)."
        },
        {
            "id": "casa",
            "badge": "NYE Party Pad · No Pool",
            "photoIdx": 2,
            "note": "High raw score on paper, **but photos show a dark bachelor-party unit on loud NYE Ocean Drive** where the living room doubles as BR #7 and there's no pool."
        },
        {
            "id": "ocean",
            "badge": "0 Cafes · 3.0★ Only Review",
            "photoIdx": 1,
            "note": "Looks most like San Diego, **but Airbnb is booked**; Booking.com ($12.8k + tax + $2k bank deposit) has **0 reviews** (Airbnb's single **3.0★** is the only review) & **0 cafes within 1.5 mi**."
        },
        {
            "id": "surfside5br",
            "badge": "Baby Hazard · Unfenced Seawall",
            "photoIdx": 0,
            "note": "Great Surfside Harding Ave cafe village, **but explicitly flags unfenced pool + open bayfront seawall** (huge 1-year-old water danger) & 0 listing reviews."
        },
        {
            "id": "wf7",
            "badge": "15m Bridge · Open Canal Dock",
            "photoIdx": 0,
            "note": "Gorgeous 4,343 sqft mansion, **but 15 min across the drawbridge**, **0 food/cafes in 10 min**, AND both an unfenced pool and deep open boat canal."
        }
    ],

    "resortsOnSand": [
        {
            "id": "lyfe4111",
            "tone": "emerald",
            "badge": "Best Direct Replacement for W · ON SAND",
            "tagline": "Modern oceanfront condo-hotel directly on the sand (4111 S Ocean Dr — ex-Hyde Resort). 2× 2BR = 4 closed bedrooms, ~$13,753 all-in, **free cancellation before Dec 19**.",
            "pros": [
                "**Direct ON THE SAND** (zero A1A crossing — unlike Hyde Beach House 4010 across the street).",
                "**4BR / 4BA** across 2 units with full kitchens, ocean balconies, in-unit W/D, infinity pools & 2 beach chairs/umbrella.",
                "**Free cancel before Dec 19** on Agoda (exclusive 4-unit inventory; Airbnb & Direct sold out).",
                "Walk to **Terrazas** (on-site), **ETARU**, **Patagonia Nahuen Cafe**, **Moises Bakery**, **Crema Gourmet** & **Cafe Landwer**."
            ],
            "catches": [
                "Two separate condos in one building rather than one house.",
                "$40/day+tax resort fee per unit (~$480) + $35/day+tax valet paid at check-in.",
                "~32 walkable food spots (good, though less dense than Mid-Beach or Broadwalk)."
            ]
        },
        {
            "id": "carillon",
            "tone": "emerald",
            "badge": "5-Star Luxury + Best Walkable Cafes · Dec 27–Jan 2",
            "tagline": "Calm 5-star beachfront wellness resort directly on 750 ft of uncrowded sand. Unlocked by shifting +1 day (**Dec 27 – Jan 2**), with **free cancellation until Dec 20**.",
            "pros": [
                "**Serene 750 ft private beach & boardwalk** — ideal for a 1-year-old (zero party vibe).",
                "**Publix + Cachito Coffee + Buenos Aires Bakery + Moises Bakery + The Corner Store** all 110–120 m away!",
                "Full chef's kitchens, spa tubs, 4 pools, cribs available — **$19.5k** (I Prefer Member w/ City 1BR) to **$23.4k** (all-oceanfront 5th Night Free).",
                "**Free cancel until Dec 20** direct."
            ],
            "catches": [
                "Requires **Dec 27 – Jan 2** flex dates (2BR sold out Dec 26).",
                "3 closed bedrooms across 2 luxury apartments (1,200 + 720 sq ft).",
                "Higher spend than Lyfe/Seacoast."
            ]
        },
        {
            "id": "seacoast",
            "tone": "emerald",
            "badge": "Best On-Sand Value ($10.4k) · 4BR / 4BA / 6 Queens",
            "tagline": "2,400 sq ft directly on Mid-Beach sand & boardwalk with **4BR/4BA, 6 queen beds, full kitchens, cribs/high chairs & FREE garage parking** for **$10,352 all-in**.",
            "pros": [
                "**Direct on Mid-Beach sand** (5101 Collins Ave) — zero road crossing, wide boardwalk for strollers.",
                "**Huge capacity & comfort:** 6 queen beds across 4 closed BRs, 4 full baths, full kitchens & complimentary garage parking.",
                "**42 walkable Mid-Beach spots & 8 cafes** (Bon Bouquet Cafe, Crema Gourmet, il Merkato, Cachito Bakery).",
                "**Saves $16k+ vs 6BR Broadwalk** and $3.4k vs Lyfe 4111."
            ],
            "catches": [
                "Older classic Mid-Beach tower vibe (less sleek/modern than W, Carillon, or Lyfe).",
                "**Non-refundable on Agoda** ($10,352, last 2 rooms); verify phone cancel policy on Direct ($10,733).",
                "**Direct booking rule:** MUST pick `Partial Ocean View 2BR` (Superior/Junior disallow infants)."
            ]
        },
        {
            "id": "alexander",
            "tone": "teal",
            "badge": "Backup Mid-Beach On-Sand Twin · 2,497 sq ft",
            "tagline": "Right next door to Seacoast (`5225 Collins Ave`, directly on sand): two renovated private 2BR/2BA condos on **floors 5 & 6** totaling **2,497 sq ft** for ~$15.5k est. all-in.",
            "pros": [
                "**Direct on Mid-Beach sand** with waterfall pools & beach chair service.",
                "**2,497 sq ft** across adjacent floors 5 & 6 (#516 + #618) with 4BR/4BA & full kitchens.",
                "Same walkable Mid-Beach cafe strip (**40 places, 8 cafes**)."
            ],
            "catches": [
                "Booked as **two separate Agoda listings** (both show 'last room!') — book simultaneously.",
                "**Non-refundable pay-now** rate ($12,570 pre-tax base; final taxes/fees calculated at checkout)."
            ]
        },
        {
            "id": "sole_pair",
            "tone": "amber",
            "badge": "Interconnecting Kitchen Suites · Sunny Isles ON SAND",
            "tagline": "Two interconnecting full-kitchen suites directly on Sunny Isles sand (`17315 Collins Ave`) with **54 walkable dining spots** and a **Dec 23 refundable rate** option.",
            "pros": [
                "**Direct on Sunny Isles sand** + interconnecting interior doors between the 2 suites!",
                "**54 walkable food places & 5 cafes** (BALEENkitchen on-site, Wolsen Caffe, St Tropez French Bakery).",
                "Refundable option (**Free cancel before Dec 23**) available at $19,032 pre-tax (or ~$14.5k est. non-ref)."
            ],
            "catches": [
                "**Only 2 closed bedrooms total** (1,292 sq ft combined) — tight for 9 adults vs 4BR at Lyfe or Seacoast.",
                "Refundable rate ($19k+ pre-tax) costs more than Lyfe 4111's 4BRs."
            ]
        }
    ],

    "resortsFll": [
        {
            "id": "w_rescue",
            "tone": "teal",
            "badge": "Wife's Favorite · $0-Down Free Cancel Dec 23 Hold!",
            "tagline": "Live Dec 12 deep-dive: no second 2BR exists online, **but official W Hotel on Booking.com has 5 full-kitchen `Superior 1BR Residential` suites left ($0 down, Free Cancel Dec 23, WET East Pool INCLUDED!)**.",
            "pros": [
                "**3× Booking.com `Superior 1BR Residential`** = ~$19,000 all-in (**$0 prepayment, Free cancel Dec 23**), 2,412 sq ft, 3 full kitchens/W&Ds, **WET East Pool included**!",
                "**Or 2× 1BR Residential + 1 King** = ~$17,050 all-in ($0 down, Free cancel Dec 23).",
                "**43 restaurants & 9 cafes** in 10 min (Steak 954, El Vez, Le Marche Gourmet, SoBe Vegan).",
                "See the **W Rescue & Holds** tab for the complete 19-unit audit + Marriott Direct 2BR phone lead!"
            ],
            "catches": [
                {"text": "Only 1 private 2BR (`1643612657924138214`, $9,345) is open — **non-refundable after 24h**, 0 reviews, and uses WET West Pool ($125/pp/day extra for WET East).", "photoIdx": 0, "photoLabel": "See lone 2BR"},
                {"text": "Unit 1703 just got booked (Dec 25–Jan 4), and Booking.com `#1803` explicitly **disallows children**.", "photoIdx": 8, "photoLabel": "See #1803"},
                "Crosses 4-lane **A1A** at the crosswalk (3 min) to reach Fort Lauderdale Beach."
            ]
        },
        {
            "id": "conrad",
            "tone": "teal",
            "badge": "5-Star Luxury Cousin 1 Block North of W · Free Cancel Dec 24",
            "tagline": "Warm 5-star coastal residences right next to W with **waterfall kitchen islands**, 9.2/10 service, and **$0 prepayment + free cancellation until Dec 24** on Booking.com & Agoda.",
            "pros": [
                "**Live Dec 12 Booking.com ($0 down, Free cancel Dec 24):** `2BR Oceanfront Residence` (1,200 sqft) + `1BR Residence` (920 sqft) = **~$26,878 all-in** across 2 units!",
                "**Agoda arbitrage gem:** `1,496 sq ft` 2BR Intra/Ocean Residence (last room!) at **$2,285/nt** ($215/nt less than Oceanfront) w/ **Free cancel Dec 24 & $0 due until Dec 22**.",
                {"text": "Stunning 5-star marble kitchens, ocean dining terraces, and 45 walkable restaurants/cafes.", "photoIdx": 3, "photoLabel": "See kitchen island"}
            ],
            "catches": [
                {"text": "Crosses **A1A** via crosswalk (2–3 min) — not direct on the sand.", "photoIdx": 12, "photoLabel": "See A1A crossing"},
                "Two 2BR Oceanfront units jumped to **~$33.8k** (over budget), so 2BR + 1BR (~$26.9k) is the realistic combo.",
                "Steep budget compared to Carillon or Lyfe 4111 directly ON the sand."
            ]
        },
        {
            "id": "hyde",
            "tone": "amber",
            "badge": "Best WFH Desks — But Crosses Busy Highway (Use Lyfe 4111!)",
            "tagline": "Two joined condos on the 26th floor (5BR, 3,639 sq ft) with great bedroom work desks — **but crosses busy S Ocean Dr highway**; its on-sand sister tower **Lyfe 4111** is cheaper & on the beach!",
            "pros": [
                "**5 closed bedrooms** across 2 joined condos on the exact same floor (units 08 & 09).",
                "**Best dedicated WFH desks** inside the bedrooms.",
                "33 walkable dining spots nearby (same strip as Lyfe 4111)."
            ],
            "catches": [
                {"text": "**Crosses busy 4-lane S Ocean Dr highway** — its sister tower **Lyfe 4111** sits directly on the beach across the street for less!", "photoIdx": 13, "photoLabel": "See beach across highway"},
                "Only 24-hour free cancellation on Vrbo (bot-gated Dec 12; recheck in local browser)."
            ]
        },
        {
            "id": "bpA",
            "tone": "amber",
            "badge": "Extreme Price Drop ($10k / RedWeek $5.1k) · Construction Warning",
            "tagline": "Marriott timeshare villas dropped to **$10,010 all-in (2× 2BR on Airbnb)** and **$5,124 pre-tax on RedWeek (7 nts)** — **BUT exterior facade painting closes balconies through Jan 2027!**",
            "pros": [
                "**Wildest price arbitrage on the coast:** $10,010 for 2× 2BR (6 OR 7 nights on Airbnb), or $5,124 pre-tax for 2BR+1BR on RedWeek (Dec 26–Jan 2).",
                "**78 walkable restaurants & 11 cafes** right downstairs at Las Olas / BeachPlace.",
                "Full kitchens + in-unit laundry in both 2BR villas."
            ],
            "catches": [
                {"text": "**CRITICAL CATCH: Active facade painting closes balconies through Jan 2027** — expect daytime exterior noise/workers (rough for WFH calls & 1yo naps!).", "photoIdx": 12, "photoLabel": "See balcony warning"},
                {"text": "Dated 1990s timeshare interiors compared to W, Lyfe, or Carillon.", "photoIdx": 1, "photoLabel": "See interior"},
                "Crosses A1A; RedWeek/Airbnb rates are non-refundable."
            ]
        }
    ],

    "resortsHotels": [
        {
            "id": "harbor",
            "tone": "teal",
            "badge": "Best Pure Hotel for a 1-Year-Old · Arbitrage $569/nt Super",
            "tagline": "Marriott's private wide sand beach with **shaded kids' splash pad**, calm grounds, and real room work desks — **live Dec 12 Super.com arbitrage saves ~10%** vs Official Site.",
            "pros": [
                {"text": "**Best baby amenities of any hotel:** huge private sand beach (zero road), lagoon pool, and shaded children's splash pad.", "photoIdx": 10, "photoLabel": "See splash pad"},
                {"text": "Direct walk onto quiet private sand — zero Broadwalk/NYE party crowds.", "photoIdx": 5, "photoLabel": "See private beach"},
                "**Live Google Hotels arbitrage:** Super.com **$569/nt** | KAYAK **$591/nt** vs Official/Booking **$630/nt** (Free cancel Dec 18) — saves ~$1.8k across 5 rooms!"
            ],
            "catches": [
                "**Split into 3–5 separate hotel rooms** with **NO kitchen and NO shared living room**.",
                "**Only 9 food places (1 cafe) within 10 min on foot** — mostly resort dining unless you Uber/drive."
            ]
        },
        {
            "id": "marg",
            "tone": "teal",
            "badge": "Direct On Broadwalk + 72 Dining Spots · Arbitrage $583/nt",
            "tagline": "Roll straight out from the pool deck onto Hollywood Broadwalk & sand with **72 walkable restaurants/cafes** — **live Dec 12 Super.com ($583/nt) beats Official ($661/nt) by ~12%**.",
            "pros": [
                {"text": "**Direct roll-out onto Hollywood Broadwalk & sand** (9.4/10 rating, 3 pools, live music & kid-friendly boardwalk).", "photoIdx": 6, "photoLabel": "See Broadwalk deck"},
                "**72 restaurants & 12 cafes within 10 minutes** right out the front door.",
                "**Live arbitrage:** Super.com **$583/nt** | Vio **$599/nt** vs Official **$661/nt** (saves ~$2.3k on 5 rooms!)."
            ],
            "catches": [
                "**Separate small hotel rooms** — zero kitchen or shared indoor hangout space.",
                "Lively/loud resort & Broadwalk energy (harder for quiet WFH Zoom calls & daytime baby naps)."
            ]
        },
        {
            "id": "lt_palms",
            "tone": "teal",
            "badge": "NEWLY PHOTO-PROFILED · Lush Mid-Beach Boutique Resort",
            "tagline": "Serene, family-owned tropical garden hotel directly on Mid-Beach sand & boardwalk (`3025 Collins Ave`) with **Essensia farm-to-table dining** and **live $698/nt Hotels.com arbitrage**.",
            "pros": [
                "**Direct on Mid-Beach sand** with lush shaded palm gardens (much calmer & greener than giant towers).",
                "**6 official photos now ingested** — renovated Superior Oceanfront Kings with sleeper sofas + Essensia veranda restaurant.",
                "**Walkable Mid-Beach dining (30+ spots)** & boardwalk strolls; Hotels.com live rate **$698/nt** vs Agoda/Booking **$764/nt**."
            ],
            "catches": [
                "**CANCELLATION CATCH (Verified Dec 12):** Booking.com ($712/nt) & Agoda ($738/nt) have **NO free cancellation** (1st-night penalty charged immediately!). Hotels.com's free-cancel cutoff was Dec 12.",
                "**Separate hotel rooms only** — no kitchen or shared family living room."
            ]
        },
        {
            "id": "hbm",
            "tone": "amber",
            "badge": "Cheapest On-Sand Hotel · KAYAK $419/nt Arbitrage",
            "tagline": "Quieter north end of Hollywood Broadwalk right on the sand — **KAYAK/momondo $419/nt** saves ~7% vs Official ($448/nt), making 5 rooms ~$12.6k–$14.7k.",
            "pros": [
                "**Direct on the sand** on a much calmer stretch of Hollywood Broadwalk than Margaritaville.",
                "**Cheapest well-rated on-sand hotel** ($419/nt KAYAK live Dec 12)."
            ],
            "catches": [
                "Small **312 sq ft rooms**, no kitchen, no shared living room.",
                "**Only 9 food places within 10 min** on foot (quieter residential stretch)."
            ]
        }
    ],

    "houseMatrix": [
        {"id": "bw6", "nights": "6nt Airbnb ($30.2k 7nt)", "poolSafety": "⚠ Unfenced Pool + Spa", "poolTone": "pill-warn", "stairs": "Open living-room stairs"},
        {"id": "greekgod", "nights": "6nt ($12.4k 7nt)", "poolSafety": "✓ Baby-Safe Yard (No Pool!)", "poolTone": "pill-new", "stairs": "Step-free living room"},
        {"id": "marlinkey", "nights": "7nt Direct (Dec 26–Jan 2)", "poolSafety": "⚠ Unfenced Pool + Spa", "poolTone": "pill-warn", "stairs": "Verify interior stairs"},
        {"id": "mangokey", "nights": "7nt Direct (Dec 26–Jan 2)", "poolSafety": "⚠ Unfenced Pool + Tub", "poolTone": "pill-warn", "stairs": "2-story stairs"},
        {"id": "ocean", "nights": "7nt Booking.com", "poolSafety": "✓ No Pool (Hot Tub Only)", "poolTone": "pill-open", "stairs": "1-story / porch steps"},
        {"id": "surfside5br", "nights": "6nt ($16.4k 7nt)", "poolSafety": "✕ Unfenced Pool + Seawall!", "poolTone": "pill-booked", "stairs": "Verify"},
        {"id": "fllhouse", "nights": "6nt ($4.5k 7nt)", "poolSafety": "✓ No Pool Hazard", "poolTone": "pill-open", "stairs": "1-story ranch"},
        {"id": "bwv", "nights": "6nt Vrbo (recheck)", "poolSafety": "⚠ Unfenced Pool", "poolTone": "pill-warn", "stairs": "Open stairs"}
    ],

    "housesBarrier": [
        {
            "id": "bw6",
            "tone": "teal",
            "badge": "#1 Overall One-Roof Beach House · 2 Min to Sand",
            "tagline": "Closest thing to your San Diego beach-house dream with real cafes: **6 closed bedrooms, 2 living rooms, game room, private pool**, 2 flat minutes from Hollywood Broadwalk & **66 walkable dining spots**.",
            "pros": [
                "**Still OPEN Dec 12 across all 5 flex windows** — Airbnb dropped to **$23,695 pre-tax (~$26.8k w/ tax, 6nt)** / **$26,761 pre-tax (7nt)**, beating KFE Direct by ~$1,800.",
                "**6 true closed bedrooms** (everyone gets a real bed!) + 2 sitting areas + pool-table game room for WFH separation.",
                "**2-minute flat walk (130 m)** to wide Hollywood Beach — zero A1A crossing, zero drawbridge!",
                {"text": "**66 restaurants & 12 cafes within 10 min** right on the Broadwalk.", "photoIdx": 21, "photoLabel": "See Broadwalk dining"}
            ],
            "catches": [
                {"text": "**Unfenced backyard pool & raised spa** straight off the living-room glass doors — requires door alarms / constant supervision for a 1-year-old.", "photoIdx": 1, "photoLabel": "See unfenced pool"},
                {"text": "**Open staircase** right beside the main living room.", "photoIdx": 2, "photoLabel": "See open stairs"},
                {"text": "Dining table seats **~7** (not 9–10 at once), and driveway holds **2 cars max**.", "photoIdx": 6, "photoLabel": "See dining table"},
                "**24h cancel only**, built 1954 (renovated), and **Love Buddha hookah bar is 27 m away** on the corner (ask host about NYE noise)."
            ]
        },
        {
            "id": "greekgod",
            "tone": "emerald",
            "badge": "Best Baby-Safe House + $0 Today / Free Cancel Dec 25!",
            "tagline": "The **ONLY proven barrier-island house with a baby-safe fenced grassy yard (NO open swimming pool!)**, 4.5 bathrooms, 5-min walk to FLL Beach & cafes, AND **$0 due today with free cancel before Dec 25**!",
            "pros": [
                {"text": "**ZERO swimming-pool drowning anxiety:** fully fenced grassy yard + covered hot tub + outdoor kitchen where a 1-year-old can roam safely.", "photoIdx": 0, "photoLabel": "See baby-safe yard"},
                {"text": "**Step-free main living room** + **4.5 bathrooms** (every couple gets their own bath!) + 61 solid reviews (4.67★).", "photoIdx": 1, "photoLabel": "See living room"},
                "**$0 due today + Free cancellation before Dec 25** (~$11,654 est. w/ tax 6nt | ~$12,359 est. 7nt — **saves $15k+ vs 6BR Broadwalk!**).",
                "**~5-min walk** to Fort Lauderdale Beach & **42 restaurants / 4 cafes** around Las Olas / BeachPlace."
            ],
            "catches": [
                "**4 bedrooms** (King, 2 Queens, Queen, Queen + LR sofa bed) — 9th adult shares the 2-Queen bedroom or uses sofa bed.",
                "No swimming pool (covered hot tub only — great for baby safety, minus if adults want a pool).",
                "~5-min walk crosses A1A at a crosswalk rather than stepping straight onto dunes."
            ]
        },
        {
            "id": "marlinkey",
            "tone": "emerald",
            "badge": "Best 5.0★ 7-Night Direct Arbitrage House ($15.4k All-In!)",
            "tagline": "Unlocked by your 7-night flexibility (**Sat Dec 26 – Sat Jan 2**): spotless **5.0★ Guest Favorite (42 reviews)** 5BR Harbor Beach barrier-island home at **$15,440 ALL-IN Direct** (half the price of 6BR Broadwalk!).",
            "pros": [
                "**Direct arbitrage saves $756–$803** vs Airbnb ($16,196) & Vrbo ($16,243) — **$15,440 ALL-IN for 7 full nights**!",
                "**5.0★ across 42 reviews**, **3,155 sq ft**, **4 King beds + 1 Queen**, indoor pool table, heated backyard pool & spa.",
                "**East of the Intracoastal** in quiet upscale Harbor Beach (no drawbridge!)."
            ],
            "catches": [
                {"text": "**Unfenced backyard pool + spa** (needs baby watch).", "photoIdx": 0, "photoLabel": "See backyard pool"},
                "**~10-min walk** to FLL Beach & BeachPlace cafes (farther than Broadwalk's 2 min; ~18 dining spots / 2 cafes).",
                "**3 bathrooms** for 9 adults (tighter than Mango Key's 4.5 baths), and **non-refundable inside 60 days**."
            ]
        },
        {
            "id": "mangokey",
            "tone": "teal",
            "badge": "Marlin Key Sibling With 4.5 Baths · $16,669 All-In (7 nts)",
            "tagline": "Same Harbor Beach barrier-island neighborhood & Latitude Key Direct savings (~$867 below Vrbo/Airbnb), upgraded to **4.5 bathrooms** across 5 bedrooms for **$16,669 all-in (7 nights)**.",
            "pros": [
                "**5BR / 4.5BA** (fixes Marlin Key's 3-bath bottleneck for 9 adults!).",
                "**$16,669 ALL-IN for 7 nights Direct** (Dec 26–Jan 2) — beats Airbnb & Vrbo by $817–$867.",
                "Heated private pool + hot tub + bright modern 2-story coastal interiors."
            ],
            "catches": [
                {"text": "**Unfenced pool + 2-story interior stairs** for a 1-year-old.", "photoIdx": 0, "photoLabel": "See pool"},
                "~10-min walk to FLL Beach & dining; **non-refundable within 60 days**."
            ]
        },
        {
            "id": "ocean",
            "tone": "amber",
            "badge": "True San Diego Look — Heavy Caveats (3.0★ + 0 Cafes)",
            "tagline": "Physically looks **MOST like San Diego** (step straight off the ocean-view living room onto dunes, no pool hazard!), **BUT Airbnb is booked**, Booking.com has **0 reviews**, and there are **0 cafes within 1.5 miles**.",
            "pros": [
                {"text": "**Literal walk-out onto dunes & sand** (29 m, no road!) with panoramic ocean-view living/dining room.", "photoIdx": 1, "photoLabel": "See ocean sunroom"},
                {"text": "**No swimming pool hazard** (hot tub only) + crib on site + bikes provided.", "photoIdx": 20, "photoLabel": "See beach path"},
                "Still open on **Booking.com for Dec 26–Jan 2 (7 nts)** at $12,817 + taxes."
            ],
            "catches": [
                "**MAJOR RED FLAG #1 — Reviews:** Airbnb is booked; Booking.com has **0 reviews**, making Airbnb's single **3.0★ (1/5 cleanliness)** the ONLY guest review anywhere online.",
                "**MAJOR RED FLAG #2 — Zero walkable cafes:** Walk Score 23 — nearest coffee shop or restaurant is **1.5–1.8 miles away** (fails your walkable food priority!).",
                "**Non-refundable** + requires a **$2,000 bank transfer deposit**."
            ]
        },
        {
            "id": "surfside5br",
            "tone": "red",
            "badge": "Surfside Cafe Village — CRITICAL 1yo Water Warning",
            "tagline": "5BR/4.5BA barrier-island home steps from Surfside's Harding Ave bakeries & Publix (~$14.1k 6nt), **BUT unfenced pool + open bayfront seawall make it dangerous for a 1-year-old**.",
            "pros": [
                "**Ultra-walkable Surfside village:** 45 restaurants, 6 cafes & Publix (9400 Harding) within 5–7 min on foot.",
                "5BR / 4.5BA under one roof, open across all 5 flex windows ($12,500 pre-tax 6nt / $14,500 7nt)."
            ],
            "catches": [
                {"text": "**CRITICAL 1YO HAZARD:** listing explicitly warns **'pool/hot tub without a gate or lock' PLUS an open bayfront seawall/dock**.", "photoIdx": 0, "photoLabel": "See pool & seawall"},
                "**0 reviews on this listing** (host has 110 across portfolio) + **24h cancel only**."
            ]
        }
    ],

    "housesMainland": [
        {
            "id": "bwv",
            "badge": "11m Over Drawbridge · 0 Cafes",
            "photoIdx": 0,
            "note": "Same house listed twice in your doc ('Luxury beach villa' = 'Hollywood VRBO'). Nice pool, but **11–15 min over Intracoastal bridge**, **0 cafes in 10 min**, and only 3 baths."
        },
        {
            "id": "wf7",
            "badge": "15m Bridge · Open Canal + Pool",
            "photoIdx": 0,
            "note": "Huge 4,343 sq ft 7BR mansion, **but 15-min bridge walk**, **0 food in 10 min**, and double water hazard (unfenced pool + boat canal)."
        },
        {
            "id": "luxvilla",
            "badge": "15m Bridge · 1-Month Host",
            "photoIdx": 0,
            "note": "Modern 5BR/4BA with 12-seat table, **but 15 min over drawbridge**, **0 food in 10 min**, unfenced pool, and brand-new 1-review host."
        },
        {
            "id": "fllhouse",
            "badge": "Budget $4.3k Ranch · 0 Cafes",
            "photoIdx": 0,
            "note": "Dropped to **$4,253 pre-tax** on Airbnb (baby-safe, no pool!), **but only 2.5 baths for 9 adults**, 0 walkable cafes, and 4.27★ cleanliness."
        }
    ],

    "wPlaybook": {
        "headline": "W Fort Lauderdale Deep Dive: Can we get 2× 2BRs & a safe free cancellation?",
        "lead": "**Short, honest answer after sweeping 23+ W listings across Airbnb, Booking.com, Agoda, Luxury Vacation Stays, Suiteness & Google Travel on Dec 12:** **(1) NO second W 2BR is open online** (and earlier Unit 1703 just got booked Dec 25–Jan 4!). **(2) The lone open Airbnb 2BR (`$9,345`) is non-refundable after 24 hours.** **(3) HOWEVER — Official W Hotel on Booking.com has 5 full-kitchen `Superior 1BR Residential` suites left with `$0` prepayment & FREE CANCELLATION before Dec 23 (including WET East Pool!)**, PLUS Google Hotels revealed a hot **Marriott Direct `Deluxe 2BR Residential Suite` (`$909–$1,004/nt`) lead** to check in a local browser or by phone!",
        "poolWarning": "**Critical Pool Rule Verified Dec 12:** Official hotel-managed bookings (Booking.com / Agoda `W Fort Lauderdale Beach`) **INCLUDE the main WET East Oceanfront Pool deck** (`$55/nt` resort fee). Private residence bookings (Airbnb / private hosts at 3101 Bayshore) include the quieter 5th-floor **WET West Pool** (`$62.15/nt` fee) and W Hotel charges **$125/person/day** extra if private guests want WET East Pool!",
        "combos": [
            {
                "tag": "RECOMMENDED RISK-FREE W HOLD · $0 DOWN",
                "highlight": True,
                "price": "~$19,000 all-in",
                "title": "3× Official W Hotel Superior 1BR Residential Suites (Booking.com)",
                "cancel": "✓ Free cancel before Dec 23 · $0 prepayment",
                "cancelTone": "cancel-free",
                "details": "**5 suites left!** Each is **804 sq ft** with **full kitchen, washer/dryer, balcony, King + sofa bed** (2,412 sq ft total; 3+3+3 adults + infant = 10 guests). Infants stay free (`$5,424` + 13% tax for 3+1; `$5,724` + 13% tax for 4 adults). **WET East Hotel Pool INCLUDED!**",
                "links": [
                    {"label": "Hold on Booking.com (Free Dec 23)", "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1"},
                    {"label": "Agoda Option (Free Dec 24)", "url": "https://www.agoda.com/w-fort-lauderdale_7/hotel/fort-lauderdale-fl-us.html?checkIn=2026-12-26&los=6&rooms=1&adults=4"}
                ]
            },
            {
                "tag": "REFUNDABLE W BUDGET HYBRID · $0 DOWN",
                "highlight": False,
                "price": "~$17,050 all-in",
                "title": "2× Superior 1BR Residential + 1× Superior King Room (Booking.com)",
                "cancel": "✓ Free cancel before Dec 23 · $0 prepayment",
                "cancelTone": "cancel-free",
                "details": "Saves ~$2,000 vs 3× 1BRs while keeping **two full-kitchen 804 sqft hangout suites** + 1 King room for a couple. All 3 hotel-managed rooms include **WET East Pool** and `$0` prepayment.",
                "links": [
                    {"label": "Check Booking.com", "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1"},
                    {"label": "Trip.com Suite Arbitrage ($5,553!)", "url": "https://www.trip.com/hotels/fort-lauderdale-hotel-detail-2382540/w-fort-lauderdale/"}
                ]
            },
            {
                "tag": "2 UNITS ONLY — NON-REFUNDABLE RISK!",
                "highlight": False,
                "price": "~$15,804 all-in",
                "title": "1× Airbnb Lone 2BR + 1× Booking.com Hotel 1BR Residential",
                "cancel": "⏱ 2BR is 24h ONLY! | 1BR Free Dec 23",
                "cancelTone": "cancel-24h",
                "details": "Only way to stay in **2 units** at W right now (`6 + 4 = 10 guests`). **TWO CATCHES:** (1) Airbnb 2BR (`$9,345`, 0 reviews) is **non-refundable after 24 hours**; (2) Airbnb 2BR gets WET West Pool while Booking 1BR gets WET East Pool.",
                "links": [
                    {"label": "Airbnb Lone 2BR ($9,345)", "url": "https://www.airbnb.com/rooms/1643612657924138214?check_in=2026-12-26&check_out=2027-01-01&adults=6"},
                    {"label": "Booking.com 1BR (~$6,086)", "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=3&group_children=1&age=1&no_rooms=1"}
                ]
            },
            {
                "tag": "HOT LOCAL / PHONE LEAD — POSSIBLE 2BR!",
                "highlight": True,
                "price": "$909–$1,004/nt?",
                "title": "Call W Direct (954-414-8200) / Check Marriott.com Locally",
                "cancel": "✓ Google showed Free Cancel Dec 27",
                "cancelTone": "cancel-free",
                "details": "**Huge discovery:** Google Hotels' sponsored Marriott Official feed showed a **`Deluxe, 2 Bedroom Residential Suite`** (`$909/nt` 2g / `$959` 3g / `$1,004` Free cancel Dec 27). `marriott.com` is Akamai-blocked in this cloud VM — check in your local browser or call W reservations directly to see if 1 or 2 hotel-managed 2BRs can be booked!",
                "links": [
                    {"label": "Google Hotels W Feed", "url": "https://www.google.com/travel/hotels?q=W+Fort+Lauderdale"},
                    {"label": "See HANDOFF.md Checklist", "url": "https://github.com/prateekarora090/fl-beach-stays-2026/blob/main/HANDOFF.md"}
                ]
            }
        ],
        "inventory": [
            {
                "unit": "W Hotel — Superior 1BR Residential (5 left!)",
                "channel": "Booking.com Official Hotel",
                "config": "1BR/1BA · 804 sqft · Full kitchen + W/D · Max 4",
                "status": "OPEN (5 left)", "statusTone": "pill-new",
                "price": "$5,724 + 13% tax ($5,424 for 3+infant)",
                "dates": "Dec 26–Jan 1 (also Dec 25–31 & Dec 27–Jan 2)",
                "cancel": "Free cancel Dec 23 · $0 prepayment", "cancelTone": "cancel-free",
                "poolNote": "**WET East Hotel Pool INCLUDED** ($55/nt resort fee incl. in total). Infants free!",
                "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1"
            },
            {
                "unit": "W Hotel — Superior 1BR Residential (5 left!)",
                "channel": "Agoda Official Hotel",
                "config": "1BR/1BA · 807 sqft · Full kitchen · Max 4",
                "status": "OPEN (5 left)", "statusTone": "pill-new",
                "price": "$954/nt + taxes/fees ($874 NR)",
                "dates": "Dec 26–Jan 1 & Dec 27–Jan 2",
                "cancel": "Free before Dec 24 (Pay Dec 22)", "cancelTone": "cancel-free",
                "poolNote": "**WET East Hotel Pool INCLUDED.** Hotel-collect rate free before Dec 23.",
                "url": "https://www.agoda.com/w-fort-lauderdale_7/hotel/fort-lauderdale-fl-us.html"
            },
            {
                "unit": "W Hotel — Spectacular Suite (1 King + Sofa)",
                "channel": "Trip.com (List Feed)",
                "config": "1BR Suite · Max 4",
                "status": "OPEN (Arbitrage!)", "statusTone": "pill-open",
                "price": "$5,553 ALL-IN ($764/nt)",
                "dates": "Dec 26–Jan 1 & Dec 27–Jan 2",
                "cancel": "Free Cancellation (verify date on login)", "cancelTone": "cancel-free",
                "poolNote": "~$870 cheaper all-in than Booking.com! Sign in to Trip.com to confirm exact kitchen/bed spec.",
                "url": "https://www.trip.com/hotels/fort-lauderdale-hotel-detail-2382540/w-fort-lauderdale/"
            },
            {
                "unit": "Airbnb Lone 2BR (Privé Village Group LLC)",
                "channel": "Airbnb #1643612657924138214",
                "config": "2BR/2BA · King + Queen · Max 6 · 0 reviews",
                "status": "ONLY OPEN W 2BR", "statusTone": "pill-warn",
                "price": "$9,345 (6nt) | $11,380 (7nt) | $8,390 (Dec 25–31)",
                "dates": "Open all 4 flex windows",
                "cancel": "24 hours ONLY (non-refundable after!)", "cancelTone": "cancel-24h",
                "poolNote": "WET West Pool only (+$62.15/nt fee); WET East = $125/pp/day. Exact unit assigned at check-in.",
                "url": "https://www.airbnb.com/rooms/1643612657924138214"
            },
            {
                "unit": "Marriott Official — Deluxe 2BR Residential",
                "channel": "Google Hotels Sponsored Feed",
                "config": "2BR Residential Suite (shown for 2–3 guests)",
                "status": "LOCAL CHECK / CALL!", "statusTone": "pill-warn",
                "price": "$909–$1,004/nt (Marriott Direct)",
                "dates": "Dec 26–Jan 1",
                "cancel": "Shown Free Cancel Dec 27", "cancelTone": "cancel-free",
                "poolNote": "marriott.com Akamai-blocked in cloud VM — check locally or call W at **(954) 414-8200**!",
                "url": "https://www.google.com/travel/hotels?q=W+Fort+Lauderdale"
            },
            {
                "unit": "18th Floor 1BR #1803 (HomeStakes Stays)",
                "channel": "Airbnb #1678518207803044871 / Booking / Agoda",
                "config": "1BR/1BA · 804 sqft · 5.0★ (3 rev) · Max 4",
                "status": "OPEN (Strict Rules)", "statusTone": "pill-warn",
                "price": "$5,055 Airbnb | $4,772 Booking",
                "dates": "Dec 26–Jan 1",
                "cancel": "Airbnb: 24h ONLY | Booking: Free Dec 24", "cancelTone": "cancel-24h",
                "poolNote": "**Booking.com explicitly states 'Children not allowed'** (cannot host 1yo there!); WET West Pool only.",
                "url": "https://www.airbnb.com/rooms/1678518207803044871"
            },
            {
                "unit": "Unit 1703 1BR (Robert, 5.0★ Superhost)",
                "channel": "Airbnb #1542191486032917586",
                "config": "1BR/1BA · Max 4",
                "status": "JUST BOOKED!", "statusTone": "pill-booked",
                "price": "Booked Dec 25 – Jan 4",
                "dates": "Unavailable",
                "cancel": "Was 5-day free cancel", "cancelTone": "cancel-none",
                "poolNote": "Confirmed newly booked Dec 12 (next open Jan 5) — shows how fast W units are disappearing!",
                "url": "https://www.airbnb.com/rooms/1542191486032917586"
            },
            {
                "unit": "Original Doc Pair: Units 709 & 602 (Jeffrey)",
                "channel": "Airbnb (Original Baseline)",
                "config": "2× 2BR/2BA · $14,860 on Dec 7",
                "status": "BOOKED", "statusTone": "pill-booked",
                "price": "709 blocked Dec 26–31; 602 Dec 26–29",
                "dates": "Unavailable",
                "cancel": "N/A", "cancelTone": "cancel-none",
                "poolNote": "Confirmed unavailable across all 5 flex windows.",
                "url": ""
            },
            {
                "unit": "16+ Other Private W 2BRs Checked Today",
                "channel": "Booking (8 units) · Airbnb (6) · LVS (1409) · Agoda · Suiteness",
                "config": "HomeStakes 805/2108/2302/604, WVR 1707, IMD, LVS 1409, Endless Summer, etc.",
                "status": "ALL BOOKED", "statusTone": "pill-booked",
                "price": "0 available across Dec 25–Jan 3",
                "dates": "All 5 flex windows",
                "cancel": "N/A", "cancelTone": "cancel-none",
                "poolNote": "Exhaustively verified Dec 12. Only unverified lead: `e-domizil.de` / `hometogo` / Vrbo `134865001` ($495/nt, Cloudflare-blocked; Bluepillow showed booked).",
                "url": ""
            }
        ]
    },

    "wCards": [
        {
            "id": "w_rescue",
            "tone": "teal",
            "badge": "Live W Fort Lauderdale Options (Updated Dec 12)",
            "tagline": "Photos of the **exact live W units available right now**: the lone Airbnb 2BR (non-ref after 24h) + Booking.com's **hotel-managed Superior 1BR Residential suites ($0 down, Free cancel Dec 23, WET East Pool included!)**.",
            "pros": [
                "Booking.com Official W Hotel (`Superior 1BR Residential`, 5 left): **$0 prepayment, Free cancel Dec 23**, full kitchen + W/D, infants free, **WET East Pool included**.",
                "Same iconic W location with **43 walkable restaurants & 9 cafes** (Steak 954, El Vez, Le Marche Gourmet).",
                "Trip.com offers `Spectacular Suite` at **$5,553 all-in** with Free Cancellation."
            ],
            "catches": [
                {"text": "Only 1 private 2BR exists online (`1643612657924138214`, $9,345) — **24h cancel only, 0 reviews**, WET West Pool only.", "photoIdx": 0, "photoLabel": "See lone 2BR"},
                {"text": "3× 1BR suites mean 3 units (not 2× 2BR); check Marriott.com locally or call `(954) 414-8200` for `Deluxe 2BR Residential`!", "photoIdx": 5, "photoLabel": "See WET East Pool"}
            ]
        }
    ],

    "wLookalikes": [
        {
            "id": "lyfe4111",
            "badge": "Closest W Twin · ON SAND · Free Dec 19",
            "photoIdx": 0,
            "note": "**2× 2BR Ocean View = 4BR/4BA** directly ON THE SAND (~$13,753 all-in). Same modern glass tower aesthetic, ~$1,100 less than lost W, zero A1A crossing!"
        },
        {
            "id": "carillon",
            "badge": "5-Star Upgrade · ON SAND · Free Dec 20",
            "photoIdx": 0,
            "note": "**Flex Dec 27–Jan 2:** 750 ft serene private beach, full chef's kitchens, **Publix + top bakeries 120 m away** ($19.5k I Prefer / $23.4k flex)."
        },
        {
            "id": "conrad",
            "badge": "Next Door to W · Free Dec 24 ($0 Down)",
            "photoIdx": 3,
            "note": "**1 block north of W:** 5-star 2BR Oceanfront + 1BR (~$26.9k Booking, $0 prepayment) OR Agoda `1,496 sqft` 2BR ($2,285/nt, Free Dec 24)."
        },
        {
            "id": "seacoast",
            "badge": "$10.4k Value · ON SAND · 4BR/4BA",
            "photoIdx": 0,
            "note": "**2,400 sq ft directly on Mid-Beach sand** with 6 queen beds, full kitchens, cribs & free garage parking ($10,352 all-in Agoda)."
        }
    ],

    "arbitrageVisual": [
        {
            "id": "lyfe4111",
            "savingsBadge": "Exclusive Agoda Inventory",
            "best": "Agoda: ~$13,753 all-in (Free Cancel Dec 19)",
            "alt": "Airbnb & Direct: Sold Out Dec 26–Jan 1",
            "note": "4 Ocean View 2BR units still open ONLY on Agoda right now.",
            "url": "https://www.agoda.com/zen-2-bedroom-ocean-view-best-stay/hotel/all/fort-lauderdale-fl-us.html?countryId=181&finalPriceView=2&isShowMobileAppPrice=false&cid=-1&numberOfBedrooms=&familyMode=false&adults=8&children=1&rooms=2&maxRooms=0&checkIn=2026-12-26&isCalendarCallout=false&childAges=1&numberOfGuest=0&missingChildAges=false&travellerType=3&showReviewSubmissionEntry=false&currencyCode=USD&isFreeOccSearch=false&tspTypes=17%2C6&los=6",
            "linkLabel": "Open Agoda ↗"
        },
        {
            "id": "w_rescue",
            "savingsBadge": "Save ~$870/suite on Trip.com",
            "best": "Trip.com Suite: $5,553 all-in | Booking 1BR Res: ~$6,086–$6,425 ($0 down)",
            "alt": "Hotels.com 5 standard rooms: $23,154+",
            "note": "Also check Marriott Direct locally for the $909–$1,004/nt 2BR Residential feed spotted on Google Hotels!",
            "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1",
            "linkLabel": "Booking.com W ↗"
        },
        {
            "id": "bw6",
            "savingsBadge": "Save ~$1,800 vs Direct",
            "best": "Airbnb: $23,695 pre-tax (6nt) | $26,761 (7nt)",
            "alt": "KFE Management Direct: $32,045 all-in (7nt)",
            "note": "Rare case where Airbnb beats the property manager's direct site by ~$1,800.",
            "url": "https://www.airbnb.com/rooms/1461280248863573316?check_in=2026-12-26&check_out=2027-01-01&adults=9&infants=1",
            "linkLabel": "Open Airbnb ↗"
        },
        {
            "id": "marlinkey",
            "savingsBadge": "Save $756–$803 Direct",
            "best": "Latitude Key Direct: $15,440 all-in (7 nts)",
            "alt": "Airbnb ~$16,196 | Vrbo ~$16,243",
            "note": "Mango Key (4.5BA) also saves ~$867 direct ($16,669 vs $17,536).",
            "url": "https://latitudekey.com/rentals/MarlinKey/?checkin=2026-12-26&checkout=2027-01-02&guests=10",
            "linkLabel": "Latitude Key ↗"
        },
        {
            "id": "conrad",
            "savingsBadge": "Save $215/nt on Agoda 1,496 sqft",
            "best": "Agoda 2BR Intra/Ocean (1,496 sqft): $2,285/nt (Free Dec 24)",
            "alt": "Oceanfront 2BR (1,200 sqft): $2,445–$2,500/nt",
            "note": "Larger square footage for less money, plus $0 prepayment until Dec 22!",
            "url": "https://www.agoda.com/conrad-fortlauderdale-beach/hotel/fort-lauderdale-fl-us.html",
            "linkLabel": "Open Agoda ↗"
        },
        {
            "id": "bpA",
            "savingsBadge": "Save $4.7k–$9.6k (Construction!)",
            "best": "RedWeek 2BR+1BR (7nt): $5,124 pre-tax | Airbnb 2×2BR: $10,010",
            "alt": "Agoda 3×1BR: $14,709",
            "note": "Huge timeshare spread — only consider if closed balconies/painting through Jan 2027 are acceptable.",
            "url": "https://www.redweek.com/posting/R1552560",
            "linkLabel": "Open RedWeek ↗"
        },
        {
            "id": "marg",
            "savingsBadge": "Save ~12% (~$2.3k on 5 rms)",
            "best": "Super.com: $583/nt | Vio: $599/nt",
            "alt": "Official Margaritaville Site: $661/nt",
            "note": "Live Dec 12 Google Hotels spread across 5 rooms.",
            "url": "https://www.google.com/travel/hotels?q=Margaritaville+Hollywood+Beach+Resort",
            "linkLabel": "Google Hotels ↗"
        },
        {
            "id": "harbor",
            "savingsBadge": "Save ~10% (~$1.8k on 5 rms)",
            "best": "Super.com: $569/nt | KAYAK: $591/nt",
            "alt": "Official / Booking: $630/nt (Free Dec 18)",
            "note": "Best pure hotel for a 1-year-old; compare refundable Booking vs discount Super.com.",
            "url": "https://www.google.com/travel/hotels?q=Fort+Lauderdale+Marriott+Harbor+Beach",
            "linkLabel": "Google Hotels ↗"
        },
        {
            "id": "lt_palms",
            "savingsBadge": "Save ~9% (Watch Cancel!)",
            "best": "Hotels.com: $698/nt | Official: $719/nt",
            "alt": "Agoda/Booking: $738–$764/nt (NO free cancel!)",
            "note": "Booking & Agoda charge 1st night immediately if canceled.",
            "url": "https://www.google.com/travel/hotels?q=The+Palms+Hotel+and+Spa+Miami+Beach",
            "linkLabel": "Google Hotels ↗"
        }
    ]
}
