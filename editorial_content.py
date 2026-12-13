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
            "desc": "Stay in **2 full-kitchen beachfront suites** with zero highway crossing, resort pools, and walkable cafes (**Seacoast `$9,200` Free Dec 22**, **Lyfe 4111 `$10,060` Direct / `$11,588` Free Dec 21**, **Carillon**, **Roami 250 Collins 5BR**).",
            "thumbIds": ["seacoast", "lyfe4111", "carillon"],
            "targetView": "resorts",
            "cta": "Browse Best Resorts & Condos"
        },
        {
            "kicker": "Path B · Recreating San Diego All Together",
            "title": "One-Roof Beach Houses (All 10 Together)",
            "desc": "Everyone shares one kitchen & living room so WFH + baby naps flow naturally (**6BR Broadwalk** Airbnb beats Vrbo/Direct, **Marlin Key `$13,235` 7nt Whimstay**, **Greek God**, **Vrbo `1939329` `$6.8k`**).",
            "thumbIds": ["bw6", "marlinkey", "greekgod"],
            "targetView": "houses",
            "cta": "Browse One-Roof Houses"
        },
        {
            "kicker": "Path C · Wife's Favorite — Final Marriott Direct Verdict",
            "title": "W Fort Lauderdale Rescue & Safe Holds",
            "desc": "Confirmed live on **Marriott.com**: W 2BRs are **100% sold out everywhere** — **BUT Marriott Direct `Member Linger Longer` drops 3× kitchen 1BR suites to `$14,481` all-in (`$0` deposit, Free Dec 23, WET Deck incl.!)** — saving `$4,519` vs Booking!",
            "thumbIds": ["w_rescue", "w", "conrad"],
            "targetView": "w_rescue",
            "cta": "Open W Rescue & Arbitrage"
        }
    ],

    "refundableHolds": [
        {
            "id": "seacoast",
            "title": "Seacoast Suites (2× Deluxe 2BR · ON SAND · Expedia / Hotels.com)",
            "dates": "Dec 26 – Jan 1 (6 nts)",
            "layout": "2 units · 4BR/4BA · 2,368 sqft · Free parking",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 22 11:59pm (85% after!)",
            "priceLabel": "$9,200 all-in",
            "depositNote": "Book 2 separate 1-unit searches (rm1=a4:c1 + rm1=a5)",
            "whyHold": "**#1 zero-risk value hold on the sand:** `$1,152` cheaper than Agoda's non-refundable `$10,352`, direct Mid-Beach boardwalk, AND **85% refund even after Dec 22!**",
            "url": "https://www.expedia.com/Miami-Hotels-Seacoast-Suites-On-Miami-Beach.h11533605.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1",
            "linkLabel": "Hold on Expedia ↗"
        },
        {
            "id": "lyfe4111",
            "title": "Lyfe Resort 4111 (2× 2BR · ON SAND · Expedia / Hotels.com)",
            "dates": "Dec 26 – Jan 1 (6 nts)",
            "layout": "2 units · 4BR/4BA · Full kitchens + W/D",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 21 4:00pm (50% Dec 23)",
            "priceLabel": "$11,588 all-in",
            "depositNote": "Beats Agoda ($13.8k) by $2,165 · Direct Ocean Miami $10,060!",
            "whyHold": "**Best modern W-twin hold ON THE SAND:** zero A1A crossing, 4 left on Expedia (note: west pool closed for maintenance; east oceanfront pool open). Switch to **Ocean Miami Direct (`$10,060` 6nt / `$10,962` 7nt)** if ready to commit!",
            "url": "https://www.expedia.com/Miami-Hotels-Lyfe-Resort-Residences.h134860381.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1&rm2=a5",
            "linkLabel": "Hold on Expedia ↗"
        },
        {
            "id": "w_rescue",
            "title": "W Fort Lauderdale Marriott Direct (3× Superior 1BR Residential)",
            "dates": "Dec 26 – Jan 1 (6 nts)",
            "layout": "3 kitchen suites · 2,412 sqft · WET Deck incl.",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 23 11:59pm ($0 down!)",
            "priceLabel": "$14,481 all-in",
            "depositNote": "Marriott Member Linger Longer ($4,827/rm × 3 · 3a/rm)",
            "whyHold": "**HUGE Marriott Direct win (`-$4,519` vs Booking!):** full kitchens + W/D + **WET Deck Pool included**, `$0` deposit. *Baby catch: Marriott states cribs not permitted (bring Pack 'n Play).*",
            "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/",
            "linkLabel": "Hold on Marriott ↗"
        },
        {
            "id": "carillon",
            "title": "Carillon Miami Wellness (2BR + 1BR · ON SAND)",
            "dates": "Dec 27 – Jan 2 (6 nts flex)",
            "layout": "2 luxury apts · 3BR/3BA · Chef kitchens",
            "cancelKind": "free",
            "cancelDeadline": "Free until Dec 20",
            "priceLabel": "$19.5k – $23.4k",
            "depositNote": "5th Night Free direct ($19.5k I Prefer · beats Expedia $27.5k)",
            "whyHold": "**Ultimate 5-star wife + baby + food combo:** 750 ft serene private sand, Publix + Buenos Aires & Moises Bakeries **120 m away**.",
            "url": "https://reservations.carillonhotel.com/?chain=10237&hotel=98273&arrive=2026-12-27&depart=2027-01-02&rooms=2&adult=5&child=0&adult2=4&child2=1&currency=USD",
            "linkLabel": "Hold Direct ↗"
        },
        {
            "id": "greekgod",
            "title": "Greek God / Casa Olympus (4BR/4.5BA One-Roof House)",
            "dates": "Dec 26 – Jan 1 or Jan 2",
            "layout": "1 house · 4BR/4.5BA · Baby-safe fenced yard",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 25 ($0 today)",
            "priceLabel": "~$11,654 Airbnb",
            "depositNote": "Pay $0 today on Airbnb (Whimstay $9,905 24h only)",
            "whyHold": "**Best zero-risk one-roof house backup:** fenced grassy yard with **NO open pool**, 4.5 baths, 5-min walk to beach. *Note: Whimstay warns it is 'still a work in progress' w/ strict rules.*",
            "url": "https://www.airbnb.com/rooms/1261895367842829565?check_in=2026-12-26&check_out=2027-01-02&adults=9&infants=1",
            "linkLabel": "Hold on Airbnb ↗"
        },
        {
            "id": "conrad",
            "title": "Conrad Fort Lauderdale (2BR Oceanfront + 1BR · Booking.com)",
            "dates": "Dec 26 – Jan 1 (6 nts)",
            "layout": "2 luxury suites · 3BR · 2,120 sqft",
            "cancelKind": "free",
            "cancelDeadline": "Free before Dec 24 ($0 today)",
            "priceLabel": "~$26,878 Booking",
            "depositNote": "Hilton Direct Honors ~$21,653 (-$5.2k!) but Non-Ref for Dec 26!",
            "whyHold": "**Only refundable Conrad hold:** Hilton Direct's 14-day cancel cutoff expired Dec 12 for Dec 26 arrival (Dec 27 expires Dec 13 11:59pm).",
            "url": "https://www.booking.com/hotel/us/conrad-fort-lauderdale-beach.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1",
            "linkLabel": "Hold on Booking ↗"
        }
    ],

    "topShortlist": [
        {
            "id": "lyfe4111",
            "tone": "emerald",
            "badge": "#1 Modern W-Twin ON SAND · $10,060 Direct | $11,588 Free Dec 21",
            "tagline": "Everything your wife loved about W (sleek glass condo-hotel, 2× 2BR = 4 closed bedrooms, full kitchens & laundry), now **`$3,300–$4,800` cheaper** AND **directly ON THE SAND** with zero A1A crossing.",
            "pros": [
                "**Double Dec 13 Arbitrage Win:** Hold risk-free on **Expedia/Hotels.com (`$11,588` all-in, Free Cancel Dec 21 4pm)** — OR book **Ocean Miami Direct (`$10,060` bank / `$10,345` card for 6 nts; `$10,962` bank for 7 nts!)** for units `3611 + 3711` 1 floor apart!",
                "**Directly on the sand** (4111 S Ocean Dr, east side of A1A — NOT Hyde 4010 across the highway!): effortless stroller rolls to the beach and baby naps.",
                "**4 closed bedrooms / 4 bathrooms** across just 2 modern ocean-view condos with full kitchens, balconies, and in-unit W/D.",
                "Walkable to **Terrazas** (on-site), **ETARU** beachfront Japanese, **Patagonia Nahuen Cafe**, **Crema Gourmet**, **Moises Bakery**, and **Cafe Landwer**."
            ],
            "catches": [
                "**NEW VERIFIED CATCH:** West-side pool is temporarily **closed for maintenance** (east-side oceanfront infinity pool & jacuzzi remain open).",
                "Ocean Miami Direct (`$10,060`) charges 100% upfront inside 30 days — **confirm written cancel cutoff via WhatsApp `+1 (786) 520-5000` before paying**, or hold Expedia (`$11,588`, Free Dec 21) first.",
                "Two separate condos in one tower (not a single house living room); valet `$35/day+tax` if driving."
            ]
        },
        {
            "id": "seacoast",
            "tone": "emerald",
            "badge": "#1 Zero-Risk Value Hold ON SAND · $9,200 FREE CANCEL DEC 22!",
            "tagline": "Huge Expedia/Hotels.com breakthrough: **2,368 sq ft directly on Mid-Beach sand & boardwalk**, 4 closed BRs, 4 baths, full kitchens & **free garage parking** for **`$9,200` all-in with Free Cancel before Dec 22 (85% refund even after!)**.",
            "pros": [
                "**Expedia / Hotels.com Arbitrage Bomb:** Booking 2 separate 1-unit searches (`rm1=a4:c1` + `rm1=a5`) beats Agoda's non-refundable `$10,352` by **`$1,152`** AND adds **Free Cancel Dec 22 (11:59pm) + 85% refund after!** (`$8,768` non-ref).",
                "**Direct on Mid-Beach sand & boardwalk** (5101 Collins Ave) — zero road crossing, wide flat stroller promenade.",
                "**4BR / 4BA** across 2 suites + full kitchens + **complimentary garage parking** + cribs & high chairs.",
                "**42 walkable Mid-Beach dining spots & 8 cafes** (Bon Bouquet Cafe, Crema Gourmet, il Merkato, Cachito Bakery)."
            ],
            "catches": [
                "**Classic older Mid-Beach condo-tower aesthetic** — clean & spacious, but less boutique/modern than W, Lyfe, or Carillon.",
                "**Booking trick required:** Expedia/Hotels.com 2-room search errors out — you MUST book **2 separate 1-unit reservations** (`rm1=a4:c1` + `rm1=a5`); `$500` refundable check-in deposit.",
                "If booking Direct (`$10,733`), MUST pick `Partial Ocean View 2BR` (Superior/Junior disallow infants)."
            ]
        },
        {
            "id": "w_rescue",
            "tone": "teal",
            "badge": "Wife's Favorite W · Marriott Direct $14,481 ($0 Down · Free Dec 23!)",
            "tagline": "Live `marriott.com` audit settled the W question: **2BRs are 100% sold out everywhere**, **BUT Marriott Direct `Member Linger Longer` drops 3× full-kitchen `Superior 1BR Residential` suites to `$14,481` all-in (`$0` deposit, Free Dec 23, WET Deck incl.!)**.",
            "pros": [
                "**Massive Marriott Direct Arbitrage:** `3 rms × 3 adults` (`Member Linger Longer`) = **`$4,827/rm × 3 = $14,481 all-in`** — **`$4,519` cheaper than Booking.com (`~$19k`)** and **`$3,906` cheaper than Expedia (`$18,387`)**, with **`$0` advance deposit & Free Cancel Dec 23 11:59pm!**",
                "**Includes main WET Deck Pool** (private Airbnb units charge **$125/person/day** extra for WET East!).",
                "**2,412 sq ft across 3 full-kitchen suites** with washer/dryer & ocean balconies right next to **43 restaurants & 9 cafes** (Steak 954, El Vez, Le Marche Gourmet)."
            ],
            "catches": [
                "**CRITICAL BABY CATCH (Verified on Marriott.com):** Marriott explicitly states **`cribs & rollaway beds NOT permitted`** in 1BR Residential Suites — bring your own travel Pack 'n Play!",
                {"text": "**2BRs 100% sold out** on Marriott.com (2–6 guests, all flex dates), Vrbo, Expedia, Hotels.com, Whimstay & 9/9 direct private managers. Lone Airbnb 2BR (`$9,345`) is 24h-cancel only & 0 reviews.", "photoIdx": 0, "photoLabel": "See lone 2BR"},
                {"text": "Splits across **3 separate 1BR suites** (3 closed Kings + 3 sofa beds) and crosses 4-lane **A1A** (3 min) to sand; valet ~$67/nt.", "photoIdx": 6, "photoLabel": "See 1BR suite"}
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
                "**Direct beats Expedia by `$4k–$8k`:** Free cancel until Dec 20 direct (`$23,437` all-in, or **`~$19,528`** w/ free I Prefer Member + City View 1BR vs Expedia's `$27,513` 50%-refund-only!)."
            ],
            "catches": [
                "Requires shifting dates +1 day to **Dec 27 – Jan 2** (2BR is sold out on Dec 26).",
                "3 closed bedrooms total across 2 units (1 King + 2 Queens in 2BR, King + sleeper in 1BR).",
                "Upper half of budget (`$19.5k–$23.4k`), though still `$3k–$7k` less than 6BR Broadwalk."
            ]
        },
        {
            "id": "bw6",
            "tone": "teal",
            "badge": "#1 One-Roof San Diego Vibe House · Airbnb Beats Vrbo & Direct!",
            "tagline": "Your heart pick is **still open Dec 13** and **Airbnb (`~$26.8k` 6nt / `~$30.2k` 7nt) beats BOTH Vrbo (`$28,141` / `$31,477`) and KFE Direct (`$32,045`)**: **6 closed bedrooms, 2 living rooms, game room, private pool**, 2 flat minutes from Hollywood Broadwalk.",
            "pros": [
                "**All 10 under one roof** with **6 closed bedrooms** (zero sofa beds needed!) plus 2 sitting areas and a pool-table game room for WFH separation.",
                "**2-minute flat residential walk** (130 m, no highway, no drawbridge) straight onto Hollywood Broadwalk & wide sand.",
                "**56 restaurants & 6 cafes within 10 min** (Broadwalk cafes & beachfront eateries steps away).",
                "**Verified Dec 13 lowest channel:** Airbnb (`$23,695` pre-tax 6nt / `$26,761` 7nt) beats **Vrbo (`$28,141` 6nt / `$31,477` 7nt, Non-Ref)** by `~$1,237–$1,366` AND **KFE Direct (`$32,045`)** by `~$1,800`!"
            ],
            "catches": [
                {"text": "**Unfenced backyard pool & raised spa** right outside the glass sliders — requires constant eyes on a newly walking 1-year-old.", "photoIdx": 1, "photoLabel": "See unfenced pool"},
                {"text": "**Open living-room staircase** with no baby gate shown.", "photoIdx": 2, "photoLabel": "See open stairs"},
                {"text": "Indoor dining table seats **~7** (not 9–10 at once), and front driveway fits **2 cars max**.", "photoIdx": 6, "photoLabel": "See dining table"},
                "Top of budget (`~$26.8k` 6nt / `~$30.2k` 7nt), **24-hour cancel only**, and **Love Buddha hookah lounge sits 27 m** away at the corner (confirm NYE noise)."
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
            "badge": "Best Direct Replacement for W · $10,060 Direct | $11,588 Free Dec 21",
            "tagline": "Modern oceanfront condo-hotel directly on the sand (`4111 S Ocean Dr`). **Expedia/Hotels.com = `$11,588` all-in (Free Cancel Dec 21)**, OR **Ocean Miami Direct (`3611+3711`) = `$10,060` bank (6nt) / `$10,962` (7nt!)**.",
            "pros": [
                "**Direct ON THE SAND** (zero A1A crossing — unlike Hyde Beach House 4010 across the street).",
                "**Massive Dec 13 price drop:** Expedia (`$11,588`, Free Cancel Dec 21 4pm) beats Agoda by `$2,165`; **Ocean Miami Direct** (`3611 + 3711` 1 floor apart) drops to **`$10,060` all-in (bank) / `$10,345` (card)** for 6 nts or **`$10,962` (bank)** for 7 nts!",
                "**4BR / 4BA** across 2 units with full kitchens, ocean balconies, in-unit W/D, east oceanfront infinity pool & 2 beach chairs/umbrella.",
                "Walk to **Terrazas** (on-site), **ETARU**, **Patagonia Nahuen Cafe**, **Moises Bakery**, **Crema Gourmet** & **Cafe Landwer**."
            ],
            "catches": [
                "**West-side pool temporarily closed for maintenance** (east oceanfront pool & jacuzzi remain open).",
                "Ocean Miami Direct charges 100% upfront <30d — confirm written cancel terms via WhatsApp `+1 (786) 520-5000` before paying (or hold Expedia `$11,588` Free Dec 21 first).",
                "Two separate condos in one tower; valet `$35/day+tax` if driving."
            ]
        },
        {
            "id": "seacoast",
            "tone": "emerald",
            "badge": "#1 Zero-Risk Value Hold ON SAND · $9,200 FREE CANCEL DEC 22!",
            "tagline": "**Expedia / Hotels.com breakthrough:** 2,368 sq ft directly on Mid-Beach sand & boardwalk with **4BR/4BA, full kitchens & FREE garage parking** for **`$9,200` all-in with Free Cancel before Dec 22 (85% refund after!)**.",
            "pros": [
                "**Direct on Mid-Beach sand** (5101 Collins Ave) — zero road crossing, wide boardwalk for strollers.",
                "**Beats Agoda's non-ref `$10,352` by `$1,152` AND adds Free Cancel Dec 22 11:59pm** (book as 2 separate 1-unit searches: `rm1=a4:c1` + `rm1=a5`; `$8,768` non-ref!).",
                "**42 walkable Mid-Beach spots & 8 cafes** (Bon Bouquet Cafe, Crema Gourmet, il Merkato, Cachito Bakery) + complimentary garage parking."
            ],
            "catches": [
                "Older classic Mid-Beach tower vibe (less sleek/modern than W, Carillon, or Lyfe).",
                "Must book **2 separate 1-unit reservations** on Expedia/Hotels.com (multi-room search errors out); `$500` refundable check-in deposit."
            ]
        },
        {
            "id": "carillon",
            "tone": "emerald",
            "badge": "5-Star Luxury + Best Walkable Cafes · Dec 27–Jan 2",
            "tagline": "Calm 5-star beachfront wellness resort directly on 750 ft of uncrowded sand. Unlocked by shifting +1 day (**Dec 27 – Jan 2**), with **free cancellation until Dec 20** (Direct beats Expedia by `$4k–$8k`!).",
            "pros": [
                "**Serene 750 ft private beach & boardwalk** — ideal for a 1-year-old (zero party vibe).",
                "**Publix + Cachito Coffee + Buenos Aires Bakery + Moises Bakery + The Corner Store** all 110–120 m away!",
                "Full chef's kitchens, spa tubs, 4 pools, cribs available — **$19.5k** (I Prefer Member w/ City 1BR) to **$23.4k** (Direct 5th Night Free vs Expedia `$27,513` 50%-refund-only).",
                "**Free cancel until Dec 20** direct."
            ],
            "catches": [
                "Requires **Dec 27 – Jan 2** flex dates (2BR sold out Dec 26).",
                "3 closed bedrooms across 2 luxury apartments (1,200 + 720 sq ft).",
                "Higher spend than Lyfe/Seacoast."
            ]
        },
        {
            "id": "roami250",
            "tone": "teal",
            "badge": "NEW GEM · 5BR/4BA South of Fifth · ~$10,126 Est. ($0 Resort Fee!)",
            "tagline": "Calm **South of Fifth** (`250 Collins Ave`, away from Ocean Dr NYE chaos!): **3BR/2BA + 2BR/2BA = 5BR/4BA** in one boutique building, **4-min flat walk to South Pointe sand & playground**, Pack-N-Play, rooftop pool & **`$0` resort fee**.",
            "pros": [
                "**5 closed bedrooms / 4 full baths** (Max 14) across 2 units in the exact same building — open ALL 4 flex windows (`$8,883` pre-tax 6nt / `$10,407` 7nt on Vacasa/Casago)!",
                "**Best walkable cafe & park paradise (Walk Score 94):** 4-min flat walk to South Pointe Beach, South Pointe Park playground, Pura Vida, Joe's Take Away & Publix.",
                "**Pack-N-Play included**, full kitchens, in-unit W/D, rooftop pool & **`$0` resort fee**!"
            ],
            "catches": [
                "**24-hour cancellation only** (non-refundable after 24h on Vacasa).",
                "4-min flat residential walk to sand (not direct oceanfront tower); paid nearby parking if renting cars."
            ]
        },
        {
            "id": "alexander",
            "tone": "teal",
            "badge": "Vrbo Arbitrage Win (-$2.5k!) · ~$12,994 True All-In ON SAND",
            "tagline": "Right next door to Seacoast (`5225 Collins Ave`, directly on sand): **Vrbo pair `#1206 + #516`** drops to **`~$12,994` true all-in** (`$12,343` Vrbo + `~$651` resort fees) — saving **`~$2,500` vs Agoda (`$15.5k`)** & **`$4,860` vs Expedia (`$17,855`)**!",
            "pros": [
                "**Direct on Mid-Beach sand** with waterfall pools & beach chair service.",
                "**2,497 sq ft** across 2 renovated 2BR/2BA condos (4BR/4BA & full kitchens; 6+ units open on Vrbo).",
                "Same walkable Mid-Beach cafe strip (**40 places, 8 cafes**)."
            ],
            "catches": [
                "**Non-refundable** on Vrbo, Agoda & Expedia (unlike Seacoast's `$9,200` Free Cancel Dec 22!).",
                "Booked as two separate Vrbo units (`5323099` + `5597592`) + `$48/day+tax` resort fee & `$250/unit` refundable deposit."
            ]
        },
        {
            "id": "sole_pair",
            "tone": "amber",
            "badge": "Synxis Direct Upgraded: TRUE 4 Closed King BRs ON SAND!",
            "tagline": "Solé Direct Synxis unlocks **2× `Two Bedroom City View Suites`** (4 closed King BRs total, ~1,910 sqft!) directly on Sunny Isles sand (`17315 Collins Ave`) for **`~$14,069` Pay Now** or **`~$17,162` Free Cancel Dec 23**!",
            "pros": [
                "**Direct on Sunny Isles sand** + **4 closed King bedrooms** across 2 suites via Synxis Direct (huge upgrade over Agoda's 2BR interconnecting pair!).",
                "**54 walkable food places & 5 cafes** (BALEENkitchen on-site, Wolsen Caffe, St Tropez French Bakery).",
                "**CHEERS Direct (`~$17,162`)** gives **Free Cancel 72h prior (Dec 23)** + 2 cocktails/day (1-night deposit)."
            ],
            "catches": [
                "City view (2BR Oceanfront sold out) and no in-unit washer/dryer.",
                "Costs `$2.5k–$5k` more than Seacoast (`$9,200` Free Dec 22) and Lyfe 4111 (`$11,588` Free Dec 21 / `$10,060` Direct)."
            ]
        }
    ],

    "resortsFll": [
        {
            "id": "w_rescue",
            "tone": "teal",
            "badge": "Wife's Favorite · Marriott Direct $14,481 ($0 Down · Free Dec 23!)",
            "tagline": "Live `marriott.com` check settled it: 2BRs are 100% sold out everywhere, **but Marriott Direct `Member Linger Longer` drops 3× `Superior 1BR Residential` kitchen suites to `$14,481` all-in (`$0` deposit, Free Dec 23, WET Deck incl.!)**.",
            "pros": [
                "**3× Marriott Direct `Superior 1BR Residential`** (`3 rms × 3 adults`, Member Linger Longer) = **`$14,481` all-in** (`$4,827/rm`, **`$0` deposit, Free Cancel Dec 23 11:59pm**) — saves **`~$4,519` vs Booking.com** & **`~$3,906` vs Expedia**!",
                "**2,412 sq ft, 3 full kitchens + W/Ds + WET Deck Pool INCLUDED!**",
                "**43 restaurants & 9 cafes** in 10 min (Steak 954, El Vez, Le Marche Gourmet, SoBe Vegan).",
                "See the **W Rescue & Holds** tab for the complete 35+ unit audit across Marriott, Vrbo, Expedia, Hotels.com, Whimstay & e-domizil!"
            ],
            "catches": [
                "**CRITICAL BABY CATCH:** Marriott.com explicitly states **`cribs & rollaway beds NOT permitted`** in 1BR suites (bring your own Pack 'n Play!).",
                {"text": "Only 1 private 2BR (`1643612657924138214`, $9,345) exists online — **non-refundable after 24h**, 0 reviews, WET West Pool only.", "photoIdx": 0, "photoLabel": "See lone 2BR"},
                "Splits into 3 units and crosses 4-lane **A1A** at the crosswalk (3 min) to reach Fort Lauderdale Beach."
            ]
        },
        {
            "id": "conrad",
            "tone": "teal",
            "badge": "5-Star Cousin 1 Block North of W · Hilton Direct ~$21.7k (-$5.2k!)",
            "tagline": "Warm 5-star coastal residences right next to W: **Hilton.com Honors Sale drops `2BR Oceanfront + 1BR` to `~$21,653` all-in (`-$5,225` vs Booking!)** — though **Booking.com (`~$26,878`)** remains the only Free-Cancel Dec 24 hold!",
            "pros": [
                "**Live Dec 13 Hilton Direct Arbitrage:** `2BR Oceanfront (5a)` + `1BR Residence (4a)` Honors Sale = **`~$21,653` all-in** (saves **`~$5,225`** vs Booking!), and even **`2× 2BR Oceanfront` (4BR!)** is **`~$27,201` all-in**!",
                "**Safe Refundable Hold:** Booking.com `2BR + 1BR` = `~$26,878` (`$0` down, **Free Cancel Dec 24**); Agoda `1,496 sqft` 2BR = `$2,285/nt` (Free Cancel Dec 24).",
                {"text": "Stunning 5-star waterfall marble kitchens, ocean dining terraces, and 45 walkable restaurants/cafes.", "photoIdx": 3, "photoLabel": "See kitchen island"}
            ],
            "catches": [
                "**CRITICAL HILTON DIRECT CANCEL CATCH:** Hilton's 14-day free cancel cutoff for **Dec 26 arrival expired Dec 12** (Dec 27 arrival expires tonight Dec 13 11:59pm)! Only book Hilton Direct if ready to commit.",
                {"text": "Crosses **A1A** via crosswalk (2–3 min) — not direct on the sand.", "photoIdx": 12, "photoLabel": "See A1A crossing"}
            ]
        },
        {
            "id": "roami_sunny",
            "tone": "teal",
            "badge": "NEW BUDGET GEM · 5BR/4BA Sunny Isles ~$7,399 Est. ($0 Resort Fee)",
            "tagline": "Cheapest modern 5BR/4BA twin-condo combo near the sand: `3BR/2BA + 2BR/2BA` in one Sunny Isles building (`Vacasa/Casago`), rooftop ocean-view pool, full kitchens, W/D & **Heritage Park playground 0.3 mi away** for **`~$7,399` est. all-in**.",
            "pros": [
                "**5 closed bedrooms / 4 baths** (Max 14) for **`$6,548` pre-tax (`~$7,399` est. w/ tax)** — **`$0` resort fee!**",
                "4-min walk to Sunny Isles Beach, 48 walkable Collins Ave dining spots & Heritage Park playground."
            ],
            "catches": [
                "**24-hour cancel only**, crosses Collins Ave to beach, and **6 nights max** (3BR booked Jan 1–2)."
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
            "badge": "Hotels.com $14,952 (-$907 vs Expedia) · Lush Mid-Beach Resort",
            "tagline": "Serene, family-owned tropical garden hotel directly on Mid-Beach sand & boardwalk (`3025 Collins Ave`): **Hotels.com 3× City 2-Double = `$14,952` all-in** (`$907` cheaper than Expedia `$15,859`!).",
            "pros": [
                "**Direct on Mid-Beach sand** with lush shaded palm gardens (much calmer & greener than giant towers).",
                "**6 official photos ingested** — renovated rooms + Essensia farm-to-table veranda restaurant.",
                "**Walkable Mid-Beach dining (30+ spots)** & boardwalk strolls; Hotels.com live rate **`$14,952` all-in** beats Expedia (`$15,859`)."
            ],
            "catches": [
                "**CANCELLATION CATCH (Verified Dec 13):** NO free cancellation anywhere — Hotels.com, Expedia, Booking & Agoda all charge an **immediate 1st-night penalty** (non-refundable after Dec 19 4pm!).",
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
        {"id": "bw6", "nights": "6nt Airbnb (beats Vrbo $28.1k!)", "poolSafety": "⚠ Unfenced Pool + Spa", "poolTone": "pill-warn", "stairs": "Open living-room stairs"},
        {"id": "marlinkey", "nights": "7nt Whimstay (-$2.2k vs Direct!)", "poolSafety": "⚠ Unfenced Pool + Spa", "poolTone": "pill-warn", "stairs": "Verify interior stairs"},
        {"id": "greekgod", "nights": "6nt Airbnb ($9.9k Whimstay)", "poolSafety": "✓ Baby-Safe Yard (No Pool!)", "poolTone": "pill-new", "stairs": "Step-free living room"},
        {"id": "vrbo1939329", "nights": "6nt Vrbo ($7.9k 7nt)", "poolSafety": "⚠ Pool Ambiguity! (Confirm)", "poolTone": "pill-warn", "stairs": "Upstairs 3rd master"},
        {"id": "mangokey", "nights": "7nt Direct (Dec 26–Jan 2)", "poolSafety": "⚠ Unfenced Pool + Tub", "poolTone": "pill-warn", "stairs": "2-story stairs"},
        {"id": "saltaire", "nights": "7nt Whimstay (Free Dec 19!)", "poolSafety": "✕ Unfenced Pool + Dock!", "poolTone": "pill-booked", "stairs": "4 compound suites"},
        {"id": "ocean", "nights": "7nt Booking.com", "poolSafety": "✓ No Pool (Hot Tub Only)", "poolTone": "pill-open", "stairs": "1-story / porch steps"},
        {"id": "surfside5br", "nights": "6nt ($16.4k 7nt)", "poolSafety": "✕ Unfenced Pool + Seawall!", "poolTone": "pill-booked", "stairs": "Verify"},
        {"id": "fllhouse", "nights": "6nt ($4.5k 7nt)", "poolSafety": "✓ No Pool Hazard", "poolTone": "pill-open", "stairs": "1-story ranch"},
        {"id": "bwv", "nights": "Vrbo confirmed booked!", "poolSafety": "⚠ Unfenced Pool", "poolTone": "pill-warn", "stairs": "Open stairs"}
    ],

    "housesBarrier": [
        {
            "id": "bw6",
            "tone": "teal",
            "badge": "#1 Overall One-Roof Beach House · Airbnb Beats Vrbo & Direct!",
            "tagline": "Closest thing to your San Diego beach-house dream with real cafes: **6 closed bedrooms, 2 living rooms, game room, private pool**, 2 flat minutes from Hollywood Broadwalk & **56 walkable dining spots**.",
            "pros": [
                "**Verified Dec 13 lowest channel:** Airbnb (`$23,695` pre-tax 6nt / `$26,761` 7nt) beats **Vrbo (`$28,141` all-in 6nt / `$31,477` 7nt, Non-Ref)** by `~$1,237–$1,366` AND **KFE Direct (`$32,045`)** by `~$1,800`!",
                "**6 true closed bedrooms** (everyone gets a real bed!) + 2 sitting areas + pool-table game room for WFH separation.",
                "**2-minute flat walk (130 m)** to wide Hollywood Beach — zero A1A crossing, zero drawbridge!",
                {"text": "**56 restaurants & 6 cafes within 10 min** right on the Broadwalk.", "photoIdx": 21, "photoLabel": "See Broadwalk dining"}
            ],
            "catches": [
                {"text": "**Unfenced backyard pool & raised spa** straight off the living-room glass doors — requires door alarms / constant supervision for a 1-year-old.", "photoIdx": 1, "photoLabel": "See unfenced pool"},
                {"text": "**Open staircase** right beside the main living room.", "photoIdx": 2, "photoLabel": "See open stairs"},
                {"text": "Dining table seats **~7** (not 9–10 at once), and driveway holds **2 cars max**.", "photoIdx": 6, "photoLabel": "See dining table"},
                "**24h cancel only**, built 1954 (renovated), and **Love Buddha hookah bar is 27 m away** on the corner (ask host about NYE noise)."
            ]
        },
        {
            "id": "marlinkey",
            "tone": "emerald",
            "badge": "HUGE WHIMSTAY WIN · $13,235 ALL-IN for 7 Nights (-$2,205 vs Direct!)",
            "tagline": "Unlocked by your 7-night flexibility (**Sat Dec 26 – Sat Jan 2**): spotless **5.0★ Guest Favorite (42 reviews)** 5BR Harbor Beach barrier-island home dropped to **`$13,235` ALL-IN on Whimstay** (less than half of 6BR Broadwalk!).",
            "pros": [
                "**Massive Whimstay Arbitrage (`$13,235` ALL-IN for 7 nights!):** beats **Latitude Key Direct (`$15,440`) by `$2,205`**, **Marriott H&V (`$15,964`) by `$2,729`**, and **Airbnb (`$16,196`) by `$2,961`!**",
                "**5.0★ across 42 reviews**, **3,155 sq ft**, **4 King beds + 1 Queen**, indoor pool table, heated backyard pool & spa, 4 bikes & beach gear.",
                "**East of the Intracoastal** in quiet upscale Harbor Beach (no drawbridge!)."
            ],
            "catches": [
                {"text": "**Unfenced backyard pool + spa** (needs baby watch).", "photoIdx": 0, "photoLabel": "See backyard pool"},
                "**~10–15 min walk** to FLL Beach & BeachPlace cafes (farther than Broadwalk's 2 min; ~18 dining spots / 2 cafes).",
                "**3 bathrooms** for 9 adults (tighter than Mango Key's 4.5 baths), and **24-hour free cancel only** on Whimstay."
            ]
        },
        {
            "id": "greekgod",
            "tone": "emerald",
            "badge": "Best Baby-Safe House · Airbnb Free Dec 25 | Whimstay $9,905",
            "tagline": "The **ONLY proven barrier-island house with a baby-safe fenced grassy yard (NO open pool!)**, 4.5–5 baths, 5-min walk to FLL Beach & **`$0` due today + Free Cancel Dec 25 on Airbnb** (or **`$9,905` all-in on Whimstay** — *read new catch!*).",
            "pros": [
                {"text": "**ZERO swimming-pool drowning anxiety:** fully fenced grassy yard + covered hot tub + outdoor kitchen where a 1-year-old can roam safely.", "photoIdx": 0, "photoLabel": "See baby-safe yard"},
                {"text": "**Step-free main living room** + **4.5–5 bathrooms** + 61 Airbnb reviews (4.67★).", "photoIdx": 1, "photoLabel": "See living room"},
                "**Dual-channel choice:** Hold risk-free on **Airbnb (`~$11,654`, `$0` today, Free Dec 25)** OR save `~$1,750` on **Whimstay (`$9,905` 6nt / `$10,505` 7nt, 24h cancel)**."
            ],
            "catches": [
                "**NEW DEC 13 CAVEAT (Whimstay / Marriott H&V `'Casa Olympus'`):** Full description explicitly warns the home is **`\"still a work in progress\"`** with limited/themed decor & strict host rules (mandatory towel wash load, 3-hr damage report window, `$150/hr` late checkout).",
                "**4 bedrooms** (King, 2 Queens, Queen, Queen + sofa bed); no swimming pool; ~5-min walk crosses A1A."
            ]
        },
        {
            "id": "vrbo1939329",
            "tone": "amber",
            "badge": "NEW VRBO DISCOVERY · $6,781 ALL-IN 5BR Barrier Island (Verify Flags!)",
            "tagline": "Wildly cheap **5BR/3BA barrier-island house** 2nd row off Fort Lauderdale Beach (`$6,781` all-in 6nt / `$7,851` 7nt, 2 min to sand, 6–9 min to cafes) — **DO NOT BOOK BLIND before messaging host Doug Waldbueser about 3 big red flags!**",
            "pros": [
                "**Unbelievable `$6,781.40` all-in (6nt) / `$7,850.80` (7nt)** for a 5BR/3BA barrier-island house (3 King masters + 2 double bunk-bed rooms, beach gear for 12).",
                "**2-min walk (<100 yds)** to Fort Lauderdale Beach + **6–9 min walk** to Galt Ocean Mile restaurants (Sushi Thai, Grateful Palate, Cafe Martorano, Patrizias, Shooters)."
            ],
            "catches": [
                {"text": "**RED FLAG #1 — Pool Ambiguity:** No pool is listed in amenities, **yet Aerial Photo 1 places the arrow on a house with a backyard pool** — confirm whether a pool exists & if it is fenced!", "photoIdx": 0, "photoLabel": "See aerial pool"},
                {"text": "**RED FLAG #2 — 0 Reviews + 2019 MLS Watermarks:** Several photos carry 2019 Coldwell Banker / Xome MLS watermarks and the listing has **0 Vrbo reviews**.", "photoIdx": 1, "photoLabel": "See 2019 watermark"},
                "**RED FLAG #3 — Non-Refundable + Baby Logistics:** Strictly non-refundable, 3rd master is upstairs (stairs), and no crib/high chair listed."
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
            "id": "saltaire",
            "badge": "NEW WHIMSTAY · $16.6k 7nt Free Dec 19 (Mainland)",
            "photoIdx": 0,
            "note": "6BR/5BA Coral Ridge waterfront compound across 4 suites (**`$16,554` all-in 7nt on Whimstay, `-$3,938` vs Airbnb, Free Cancel Dec 19!**) — but mainland (drive to beach/cafes) + unfenced pool & open canal dock."
        },
        {
            "id": "bwv",
            "badge": "11m Over Drawbridge · Confirmed Booked",
            "photoIdx": 0,
            "note": "Same house listed twice in your doc ('Luxury beach villa' = 'Hollywood VRBO'). Confirmed booked Dec 22–29 on Vrbo, plus **11–15 min over Intracoastal bridge** and **0 cafes in 10 min**."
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
        "headline": "W Fort Lauderdale Final Verdict (Marriott.com Live Verified Dec 13): 2BRs 100% Sold Out — BUT 3× 1BRs Dropped to $14,481 Direct!",
        "lead": "**Definitive answer after auditing 35+ W listings across Marriott.com, Airbnb, Vrbo, Booking.com, Expedia, Hotels.com, Agoda, Whimstay, e-domizil/HomeToGo, LVS, Suiteness & 4 direct managers:** **(1) 2BR Residential Suites are 100% SOLD OUT on Marriott.com** across all guest counts (2–6) & all flex windows (Google's `$909–$1,004/nt` feed was stale) — and **0/9** direct private W 2BRs & **0** Vrbo/Expedia/Whimstay 2BRs are open. **(2) HOWEVER — HUGE MARRIOTT DIRECT WIN:** **`3× Superior 1BR Residential Suites` (`Member Linger Longer`) = `$14,481 ALL-IN` (`$4,827/rm`, `$0` deposit, FREE CANCEL DEC 23 11:59PM, WET Deck Pool INCLUDED!)** — saving **`$4,519` vs Booking.com** and **`$3,906` vs Expedia**! *(Baby catch: Marriott states cribs not permitted — bring a Pack 'n Play.)*",
        "poolWarning": "**Critical Pool & Crib Rules Verified Live Dec 13:** Official hotel bookings (**Marriott.com / Expedia / Booking.com**) **INCLUDE the WET Deck rooftop pool** (`$55/nt` resort fee) — saving **`$125/person/day`** vs private Airbnb units (WET West only). **NEW BABY CATCH on Marriott.com:** `Superior 1BR Residential` explicitly states **\"cribs & rollaway beds NOT permitted\"** — plan to bring your own travel crib/Pack 'n Play.",
        "combos": [
            {
                "tag": "#1 W HOLD · MARRIOTT DIRECT (-$4.5k)",
                "highlight": True,
                "price": "$14,481 all-in",
                "title": "3× Official W Hotel Superior 1BR Residential (Marriott.com Member Linger Longer)",
                "cancel": "✓ Free cancel before Dec 23 11:59pm · $0 deposit",
                "cancelTone": "cancel-free",
                "details": "**Cheaper than the lost private pair (`$14,860`)!** Book **3 rooms × 3 adults** (`Member Linger Longer`, free Bonvoy signup): **`$4,827/room × 3 = $14,481 all-in`** (2,412 sq ft, 3 full kitchens + W/Ds + balconies, **WET Deck Pool INCLUDED!**). Flexible Member = `$5,857/rm` (`$17,571`). *Note: bring travel Pack 'n Play (no hotel cribs).*",
                "links": [
                    {"label": "Book Direct on Marriott.com ($14,481!)", "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/"},
                    {"label": "Expedia Backup ($18,387 Free Dec 23)", "url": "https://www.expedia.com/Fort-Lauderdale-Hotels-W-Fort-Lauderdale.h2335216.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a3:c1&rm2=a3&rm3=a3"}
                ]
            },
            {
                "tag": "REFUNDABLE W HYBRID · MARRIOTT",
                "highlight": False,
                "price": "~$13.5k–$14k",
                "title": "2× Superior 1BR Residential (4a) + 1× King Room (Marriott Direct)",
                "cancel": "✓ Free cancel before Dec 23 11:59pm · $0 deposit",
                "cancelTone": "cancel-free",
                "details": "On Marriott.com `Member Linger Longer`: **2× `Superior 1BR` at 4 adults = `$5,166 × 2 = $10,332 all-in`** + 1 standard King room (`~$461/nt+tax` ≈ `$3.2k–$3.6k`) — keeps **2 full-kitchen 804 sqft hangout suites** + WET Deck Pool included!",
                "links": [
                    {"label": "Check Marriott.com", "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/"},
                    {"label": "Booking.com Backup (~$17,050)", "url": "https://www.booking.com/hotel/us/w-fort-lauderdale.html?checkin=2026-12-26&checkout=2027-01-01&group_adults=4&no_rooms=1"}
                ]
            },
            {
                "tag": "2 UNITS ONLY · NON-REFUNDABLE",
                "highlight": False,
                "price": "~$14,172–$14,511",
                "title": "1× Airbnb Lone 2BR ($9,345) + 1× Marriott Direct 1BR ($4,827–$5,166)",
                "cancel": "⏱ 2BR is 24h ONLY! | 1BR Free Dec 23",
                "cancelTone": "cancel-24h",
                "details": "Only instant-book way to stay in **2 units** at W (`6 + 4 = 10 guests`). **TWO CATCHES:** (1) Airbnb 2BR (`$9,345`, 0 reviews) is **non-refundable after 24 hours**; (2) Airbnb 2BR gets WET West Pool (`$125/pp/day` extra for WET East) while Marriott 1BR gets WET Deck Pool.",
                "links": [
                    {"label": "Airbnb Lone 2BR ($9,345)", "url": "https://www.airbnb.com/rooms/1643612657924138214?check_in=2026-12-26&check_out=2027-01-01&adults=6"},
                    {"label": "Marriott Direct 1BR ($4,827)", "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/"}
                ]
            },
            {
                "tag": "INQUIRY ONLY · NOT INSTANT BOOK",
                "highlight": False,
                "price": "$2,970 + $373 fee?",
                "title": "HomeToGo / e-domizil 17th-Floor 2BR Arcade (`MXD0JPM`)",
                "cancel": "✕ nonRefund · Send Inquiry Only",
                "cancelTone": "cancel-none",
                "details": "Verified Dec 13: The `$495/nt` Google Travel VR feed is NOT an 18th-floor unit — it is **`Luxurious Beachfront 17th Floor Condo-Arcade`** on HomeToGo/e-domizil (`$2,970` + `$372.90` resort fee, max 6, WET West only, **`nonRefund`**). **Inquiry-only** (not instant book — likely stale/unconfirmed, worth an inquiry only if curious).",
                "links": [
                    {"label": "HomeToGo Inquiry Listing", "url": "https://www.hometogo.com/rental/f3fffc3d15f48a0c?arrival=2026-12-26&duration=6&persons=4"}
                ]
            }
        ],
        "inventory": [
            {
                "unit": "W Hotel — Superior 1BR Residential (BEST RATE!)",
                "channel": "Marriott.com Official Direct (Member Linger Longer)",
                "config": "1BR/1BA · 804–825 sqft · Full kitchen + W/D · Max 4",
                "status": "OPEN (3 rms OK!)", "statusTone": "pill-new",
                "price": "$4,827/rm all-in (3a) | $5,166 (4a) → $14,481 × 3!",
                "dates": "Dec 26–Jan 1 (Flex Member $5,857/rm)",
                "cancel": "Free cancel Dec 23 11:59pm · $0 deposit", "cancelTone": "cancel-free",
                "poolNote": "**WET Deck Pool INCLUDED** ($55/nt fee in total). **Catch:** `cribs & rollaways NOT permitted` (bring Pack 'n Play!).",
                "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/"
            },
            {
                "unit": "W Hotel — Superior 1BR Residential (5 left)",
                "channel": "Expedia / Hotels.com / Booking.com / Agoda",
                "config": "1BR/1BA · 804 sqft · Full kitchen + W/D · Max 4",
                "status": "OPEN (5 left)", "statusTone": "pill-open",
                "price": "Expedia $18,387 Ref ($16,760 NR) | Booking ~$19,000",
                "dates": "Dec 26–Jan 1 & Dec 27–Jan 2",
                "cancel": "Free cancel Dec 23 (Agoda Dec 24)", "cancelTone": "cancel-free",
                "poolNote": "**WET Deck Pool INCLUDED.** Marriott Direct (`$14,481`) saves **`$3,906–$4,519`** for the exact same suite!",
                "url": "https://www.expedia.com/Fort-Lauderdale-Hotels-W-Fort-Lauderdale.h2335216.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a3:c1&rm2=a3&rm3=a3"
            },
            {
                "unit": "Marriott Official — 2BR Residential Suites (Deluxe/Premier/Supreme)",
                "channel": "Marriott.com Direct (Tested 2, 3, 4, 5, 6 Adults!)",
                "config": "2BR Residential Suites (all tiers)",
                "status": "100% SOLD OUT", "statusTone": "pill-booked",
                "price": "Unavailable (Google $909–$1,004 feed was stale)",
                "dates": "Sold out ALL windows Dec 25–Jan 3",
                "cancel": "N/A", "cancelTone": "cancel-none",
                "poolNote": "Verified live on marriott.com Dec 13: 5–6 adults rejected; 2–4 adults show 0 2BR suites across all 5 flex windows.",
                "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/"
            },
            {
                "unit": "Airbnb Lone 2BR (Privé Village Group LLC)",
                "channel": "Airbnb #1643612657924138214",
                "config": "2BR/2BA · King + Queen · Max 6 · 0 reviews",
                "status": "ONLY INSTANT 2BR", "statusTone": "pill-warn",
                "price": "$9,345 (6nt) | $11,380 (7nt) | $8,390 (Dec 25–31)",
                "dates": "Open all 4 flex windows",
                "cancel": "24 hours ONLY (non-refundable after!)", "cancelTone": "cancel-24h",
                "poolNote": "WET West Pool only (+$62.15/nt fee); WET East = $125/pp/day. Exact unit assigned at check-in.",
                "url": "https://www.airbnb.com/rooms/1643612657924138214"
            },
            {
                "unit": "17th-Floor 2BR Condo-Arcade (`MXD0JPM`)",
                "channel": "HomeToGo.com / e-domizil.de ($495/nt feed)",
                "config": "2BR/2BA · 2 Kings + Sofa · Max 6",
                "status": "INQUIRY ONLY", "statusTone": "pill-warn",
                "price": "$2,970 + $373 resort fee (6nt) | $3,465 (7nt)",
                "dates": "Dec 26–Jan 1 (NOT instant book)",
                "cancel": "nonRefund (no free cancellation)", "cancelTone": "cancel-none",
                "poolNote": "Traced Google's '$495/nt 18th Fl' feed here — no 18th-fl unit exists; WET West only (`$125/pp/d` East).",
                "url": "https://www.hometogo.com/rental/f3fffc3d15f48a0c?arrival=2026-12-26&duration=6&persons=4"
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
                "unit": "Original Doc Pair (709 & 602) + Unit 1703",
                "channel": "Airbnb / Walker Vacation Rentals",
                "config": "2× 2BR/2BA + 1BR Superhost unit",
                "status": "ALL BOOKED", "statusTone": "pill-booked",
                "price": "709/602/1703 blocked Dec 25–Jan 4",
                "dates": "Unavailable all 5 flex windows",
                "cancel": "N/A", "cancelTone": "cancel-none",
                "poolNote": "Confirmed booked on both Airbnb and Walker Vacation Rentals direct calendar.",
                "url": ""
            },
            {
                "unit": "25+ Other Private W 2BRs Checked Across All Platforms",
                "channel": "Vrbo (3386100, 134865001 404, map=0) · Whimstay (1906) · Booking (8) · Short Stay (3) · Walker (4) · thewbeachresidence · FloridaRentals · LVS (1409) · Expedia · Hotels.com · Agoda · Suiteness",
                "config": "All private W Residences 2BRs",
                "status": "0 OPEN (ALL BOOKED)", "statusTone": "pill-booked",
                "price": "0 available across Dec 25–Jan 3",
                "dates": "All 5 flex windows",
                "cancel": "N/A", "cancelTone": "cancel-none",
                "poolNote": "Exhaustively verified live Dec 12–13 across 13 platforms & 4 direct managers. *(Note: TripAdvisor & Priceline remain bot-blocked.)*",
                "url": ""
            }
        ]
    },

    "wCards": [
        {
            "id": "w_rescue",
            "tone": "teal",
            "badge": "Live W Fort Lauderdale Options (Marriott Direct Verified Dec 13)",
            "tagline": "**Marriott.com Direct `Member Linger Longer`** drops 3× hotel-managed `Superior 1BR Residential` kitchen suites to **`$14,481` all-in (`$0` deposit, Free Cancel Dec 23 11:59pm, WET Deck Pool included!)** — saving `$4,519` vs Booking.com.",
            "pros": [
                "**Marriott.com Direct (`3 rms × 3 adults`, Member Linger Longer):** **`$4,827/rm × 3 = $14,481 all-in`**, `$0` deposit, **Free Cancel Dec 23 11:59pm**, full kitchen + W/D, **WET Deck Pool included**!",
                "Same iconic W location with **43 walkable restaurants & 9 cafes** (Steak 954, El Vez, Le Marche Gourmet).",
                "Expedia (`$18,387` Ref / `$16,760` NR) & Booking.com (`~$19k`) also confirm 5 suites open."
            ],
            "catches": [
                "**Baby Catch (Marriott.com):** `Superior 1BR Residential` explicitly states **`cribs & rollaway beds NOT permitted`** — bring your own Pack 'n Play!",
                {"text": "**2BRs 100% sold out** on Marriott.com, Vrbo, Expedia, Hotels.com, Whimstay & 9/9 direct private managers. Lone Airbnb 2BR (`$9,345`) is 24h-cancel only & WET West only.", "photoIdx": 0, "photoLabel": "See lone 2BR"}
            ]
        }
    ],

    "wLookalikes": [
        {
            "id": "lyfe4111",
            "badge": "Closest W Twin · ON SAND · $10.1k Direct / $11.6k Free Dec 21",
            "photoIdx": 0,
            "note": "**2× 2BR = 4BR/4BA directly ON THE SAND:** `$11,588` Free Cancel Dec 21 on Expedia OR **`$10,060` all-in (6nt) / `$10,962` (7nt)** via Ocean Miami Direct! *(West pool closed; east oceanfront pool open.)*"
        },
        {
            "id": "seacoast",
            "badge": "$9,200 FREE CANCEL DEC 22! · ON SAND · 4BR/4BA",
            "photoIdx": 0,
            "note": "**Expedia / Hotels.com breakthrough:** 2,368 sq ft directly on Mid-Beach sand, full kitchens, free garage parking, **85% refund even after Dec 22!**"
        },
        {
            "id": "carillon",
            "badge": "5-Star Upgrade · ON SAND · Free Dec 20",
            "photoIdx": 0,
            "note": "**Flex Dec 27–Jan 2:** 750 ft serene private beach, full chef's kitchens, **Publix + top bakeries 120 m away** (`$19.5k` I Prefer / `$23.4k` Direct — beats Expedia `$27.5k`!)."
        },
        {
            "id": "conrad",
            "badge": "Next Door to W · Hilton Direct ~$21.7k (-$5.2k!)",
            "photoIdx": 3,
            "note": "**1 block north of W:** Hilton Honors Sale drops 2BR+1BR to **`~$21,653`** (non-ref for Dec 26); Booking.com (`~$26.9k`, `$0` down) stays **Free Cancel Dec 24**."
        }
    ],

    "arbitrageVisual": [
        {
            "id": "w_rescue",
            "savingsBadge": "Save ~$4,519 on Marriott Direct!",
            "best": "Marriott Direct Member Linger Longer: $14,481 all-in ($0 down, Free Dec 23!)",
            "alt": "Booking.com ~$19,000 | Expedia/Hotels.com $18,387 (Free Dec 23)",
            "note": "Exact same 3× Superior 1BR kitchen suites w/ WET Deck Pool included! (Bring Pack 'n Play — no hotel cribs.)",
            "url": "https://www.marriott.com/en-us/hotels/fllwh-w-fort-lauderdale/overview/",
            "linkLabel": "Marriott Direct ↗"
        },
        {
            "id": "seacoast",
            "savingsBadge": "Save $1,152 + GAIN Free Cancel Dec 22!",
            "best": "Expedia / Hotels.com (2 separate 1-unit searches): $9,200 all-in Free Dec 22 (85% after!) | $8,768 NR",
            "alt": "Agoda $10,352 (Non-Ref) | Direct $10,733",
            "note": "Biggest risk-reduction win of the entire local sweep — turns Seacoast into a $9.2k zero-risk on-sand hold!",
            "url": "https://www.expedia.com/Miami-Hotels-Seacoast-Suites-On-Miami-Beach.h11533605.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1",
            "linkLabel": "Open Expedia ↗"
        },
        {
            "id": "lyfe4111",
            "savingsBadge": "Save $2,165–$3,693 vs Agoda!",
            "best": "Ocean Miami Direct: $10,060 bank (6nt) / $10,962 (7nt) | Expedia: $11,588 Free Cancel Dec 21!",
            "alt": "Vrbo ~$11,196 (Partial Dec 19) | Agoda ~$13,753 (Free Dec 19)",
            "note": "Hold Expedia ($11,588, Free Dec 21) first, then confirm Ocean Miami's written cancel terms for $10,060!",
            "url": "https://www.expedia.com/Miami-Hotels-Lyfe-Resort-Residences.h134860381.Hotel-Information?chkin=2026-12-26&chkout=2027-01-01&rm1=a4:c1&rm2=a5",
            "linkLabel": "Expedia Hold ↗"
        },
        {
            "id": "conrad",
            "savingsBadge": "Save ~$5,225 on Hilton Direct!",
            "best": "Hilton Honors Direct 2BR+1BR: ~$21,653 all-in (Non-Ref Dec 26!)",
            "alt": "Booking.com ~$26,878 (Free Dec 24) | Expedia 2×2BR $33,679–$34,018",
            "note": "Huge direct discount if committing today (Dec 27 arrival still Free Cancel until Dec 13 11:59pm); use Booking for Dec 24 flexibility.",
            "url": "https://www.hilton.com/en/hotels/fllcici-conrad-fort-lauderdale-beach/",
            "linkLabel": "Hilton Direct ↗"
        },
        {
            "id": "marlinkey",
            "savingsBadge": "Save $2,205 vs Direct on Whimstay!",
            "best": "Whimstay: $13,235 ALL-IN for 7 nights (24h free cancel)",
            "alt": "Latitude Key Direct $15,440 | Marriott H&V $15,964 | Airbnb ~$16,196",
            "note": "5.0★ Guest Favorite (42 reviews) one-roof barrier-island 5BR house at $1,891/night all-in!",
            "url": "https://www.whimstay.com/detail/walk-to-beach-heated-pool-ample-residence-marlin-key/bd6bbcbb305e17206c945003c97c6d06?check_in=2026-12-26&check_out=2027-01-02&adultsCount=9&allInPriceToggle=true",
            "linkLabel": "Open Whimstay ↗"
        },
        {
            "id": "alexander",
            "savingsBadge": "Save ~$2,500–$4,860 on Vrbo!",
            "best": "Vrbo (#1206 + #516): ~$12,994 true all-in ($12,343 + ~$651 resort fee, Non-Ref)",
            "alt": "Agoda ~$15,500 | Expedia $17,855",
            "note": "Big Vrbo undercut directly on Mid-Beach sand (6+ 2BR units open on Vrbo).",
            "url": "https://www.vrbo.com/5323099?chkin=2026-12-26&chkout=2027-01-01&adults=5",
            "linkLabel": "Open Vrbo ↗"
        },
        {
            "id": "bw6",
            "savingsBadge": "Airbnb Beats Vrbo & Direct!",
            "best": "Airbnb: $23,695 pre-tax (~$26.8k 6nt) | $26,761 (~$30.2k 7nt)",
            "alt": "Vrbo $28,141 (6nt) / $31,477 (7nt) | KFE Direct $32,045 (7nt)",
            "note": "Confirmed live on Vrbo: Airbnb saves ~$1,237–$1,366 vs Vrbo AND ~$1,800 vs KFE Direct!",
            "url": "https://www.airbnb.com/rooms/1461280248863573316?check_in=2026-12-26&check_out=2027-01-01&adults=9&infants=1",
            "linkLabel": "Open Airbnb ↗"
        },
        {
            "id": "greekgod",
            "savingsBadge": "Save ~$1,750 on Whimstay!",
            "best": "Whimstay ('Casa Olympus'): $9,905 (6nt) / $10,505 (7nt) [24h]",
            "alt": "Airbnb ~$11,654 ($0 down, Free Dec 25) | Marriott H&V $14,881 + $1k dep",
            "note": "Use Airbnb for risk-free Dec 25 hold; read the new 'work in progress' caveat before committing.",
            "url": "https://www.whimstay.com/detail/casa-olympus-in-fort-lauderdale-just-a-short-walk-to-the-beach/0071a57cb6138bf6dbf61095943f232c?check_in=2026-12-26&check_out=2027-01-01&adultsCount=9&allInPriceToggle=true",
            "linkLabel": "Open Whimstay ↗"
        },
        {
            "id": "lt_palms",
            "savingsBadge": "Save $907 on Hotels.com!",
            "best": "Hotels.com (3 rms): $14,952 all-in (1st-nt penalty before Dec 19 4pm)",
            "alt": "Expedia $15,859 | Booking/Agoda immediate 1st-nt penalty",
            "note": "Confirmed live Dec 13 on Hotels.com & Expedia — no free cancellation on any OTA.",
            "url": "https://www.hotels.com/ho106399/the-palms-hotel-spa-miami-beach-united-states-of-america/?chkin=2026-12-26&chkout=2027-01-01&rm1=a3:c1&rm2=a3&rm3=a3",
            "linkLabel": "Hotels.com ↗"
        }
    ]
}
